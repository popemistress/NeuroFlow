import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDatabase } from '@/lib/mongodb';
import { getServerSessionSafe } from '@/lib/get-session';
import { calculateRank, checkPromotion, UserRank } from '@/lib/ranks';
import { parseBody } from '@/lib/api-validation';

const SessionSchema = z.object({
  sessionId: z.string().min(1).max(200),
  gameId: z.string().min(1).max(100),
  totalScore: z.number().int().min(0).max(10_000_000),
  roundsCompleted: z.number().int().min(0).max(10_000),
  roundScores: z.array(z.number()).max(10_000).optional(),
  successfulRounds: z.number().int().min(0).max(10_000).optional(),
  streak: z.number().int().min(0).max(100_000).optional(),
  completed: z.boolean().optional(),
});

/**
 * POST /api/games/session
 * Create or update a game session
 */
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSessionSafe();
    
    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Unauthorized - Please log in' },
        { status: 401 }
      );
    }

    const parsed = await parseBody(request, SessionSchema);
    if ('response' in parsed) {return parsed.response;}
    const { sessionId, gameId, totalScore, roundsCompleted, roundScores, successfulRounds, streak, completed } = parsed.data;

    const db = await getDatabase();
    const sessionsCollection = db.collection('gameSessions');

    const sessionData: any = {
      sessionId,
      userId: session.user.email || 'anonymous',
      userEmail: session.user.email || 'anonymous',
      userName: session.user.name || 'Anonymous Player',
      gameId,
      totalScore,
      roundsCompleted,
      roundScores,
      successfulRounds: successfulRounds || roundsCompleted,
      streak: streak || 0,
      updatedAt: new Date(),
    };

    if (completed) {
      sessionData.completedAt = new Date();
    }

    // Upsert session
    await sessionsCollection.updateOne(
      { sessionId, userId: session.user.email },
      { 
        $set: sessionData,
        $setOnInsert: { startedAt: new Date() }
      },
      { upsert: true }
    );

    // If completed, update user's best score
    if (completed) {
      const userStatsCollection = db.collection('gameUserStats');
      const existingStats = await userStatsCollection.findOne({
        userId: session.user.email,
        gameId,
      });

      const successRate = (successfulRounds ?? roundsCompleted) / roundsCompleted;
      const newGamesCompleted = (existingStats?.gamesCompleted || 0) + 1;
      
      // Calculate wins (games with 70%+ success rate)
      const isWin = successRate >= 0.7;
      const totalWins = (existingStats?.totalWins || 0) + (isWin ? 1 : 0);
      const totalGamesPlayed = (existingStats?.totalGamesPlayed || 0) + 1;
      const overallWinRate = totalWins / totalGamesPlayed;
      
      // Calculate new rank
      const newRank = calculateRank(totalWins, overallWinRate);
      const previousRank: UserRank | undefined = existingStats?.currentRank;
      
      // Check for promotion
      let promotion = null;
      if (previousRank) {
        const promotionCheck = checkPromotion(previousRank, newRank);
        if (promotionCheck.promoted) {
          promotion = {
            newTier: promotionCheck.newTier,
            newSubTier: promotionCheck.newSubTier,
            timestamp: new Date(),
          };
        }
      }
      
      const newLongestStreak = Math.max(existingStats?.longestStreak || 0, streak || 0);
      
      if (!existingStats || totalScore > (existingStats.bestScore || 0)) {
        await userStatsCollection.updateOne(
          { userId: session.user.email, gameId },
          {
            $set: {
              userId: session.user.email,
              userEmail: session.user.email,
              userName: session.user.name || 'Anonymous Player',
              gameId,
              bestScore: totalScore,
              lastPlayed: new Date(),
              gamesCompleted: newGamesCompleted,
              lastSuccessRate: successRate,
              totalWins,
              totalGamesPlayed,
              overallWinRate,
              currentRank: newRank,
              lastPromotion: promotion,
              longestStreak: newLongestStreak,
            },
          },
          { upsert: true }
        );
      } else {
        // Update games completed even if not a new best score
        await userStatsCollection.updateOne(
          { userId: session.user.email, gameId },
          {
            $set: {
              gamesCompleted: newGamesCompleted,
              lastSuccessRate: successRate,
              lastPlayed: new Date(),
              totalWins,
              totalGamesPlayed,
              overallWinRate,
              currentRank: newRank,
              lastPromotion: promotion,
              longestStreak: newLongestStreak,
            },
          },
          { upsert: true }
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: completed ? 'Session completed' : 'Session updated',
      promotion: completed && sessionData.promotion ? sessionData.promotion : null,
    });
  } catch (error) {
    console.error('Error saving game session:', error);
    return NextResponse.json(
      { error: 'Failed to save session' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/games/session?gameId=perilous-path
 * Get user's best score and stats
 */
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSessionSafe();
    
    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const gameId = searchParams.get('gameId');

    if (!gameId) {
      return NextResponse.json(
        { error: 'gameId parameter is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const userStatsCollection = db.collection('gameUserStats');

    const stats = await userStatsCollection.findOne({
      userId: session.user.email,
      gameId,
    });

    return NextResponse.json({
      success: true,
      stats: stats || {
        bestScore: 0,
        gamesCompleted: 0,
        lastPlayed: null,
      },
    });
  } catch (error) {
    console.error('Error fetching user stats:', error);
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/games/session?gameId=perilous-path
 * Reset user's progress for a game
 */
export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSessionSafe();
    
    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const gameId = searchParams.get('gameId');

    if (!gameId) {
      return NextResponse.json(
        { error: 'gameId parameter is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const userStatsCollection = db.collection('gameUserStats');
    const sessionsCollection = db.collection('gameSessions');

    // Delete user stats
    await userStatsCollection.deleteOne({
      userId: session.user.email,
      gameId,
    });

    // Delete all sessions
    await sessionsCollection.deleteMany({
      userId: session.user.email,
      gameId,
    });

    return NextResponse.json({
      success: true,
      message: 'Progress reset successfully',
    });
  } catch (error) {
    console.error('Error resetting progress:', error);
    return NextResponse.json(
      { error: 'Failed to reset progress' },
      { status: 500 }
    );
  }
}
