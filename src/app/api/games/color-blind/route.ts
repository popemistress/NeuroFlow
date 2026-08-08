import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSessionSafe } from '@/lib/get-session';
import { getDatabase } from '@/lib/mongodb';
import { recordBestScoreAndRank } from '@/lib/game-stats';
import { parseBody } from '@/lib/api-validation';

const GAME_ID = 'color-blind';

const ScoreSubmissionSchema = z.object({
  score: z.number().int().min(0).max(1_000_000),
  accuracy: z.number().min(0).max(100),
  averageReactionTime: z.number().min(0).max(60_000),
  difficulty: z.enum(['easy', 'medium', 'hard']),
});

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSessionSafe();
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized - Please log in to submit a score' }, { status: 401 });
    }

    const parsed = await parseBody(request, ScoreSubmissionSchema);
    if ('response' in parsed) {return parsed.response;}
    const body = parsed.data;

    const db = await getDatabase();
    const { bestScore, rank, percentile, globalRank, totalPlayers } = await recordBestScoreAndRank(db, {
      userId: session.user.email,
      userEmail: session.user.email,
      userName: session.user.name || 'Anonymous Player',
      gameId: GAME_ID,
      score: body.score,
      extra: {
        accuracy: body.accuracy,
        averageReactionTime: body.averageReactionTime,
        difficulty: body.difficulty,
      },
    });

    return NextResponse.json({
      success: true,
      globalRank,
      totalPlayers,
      rank,
      bestScore,
      percentile,
    });
  } catch (error) {
    console.error('Error submitting score:', error);
    return NextResponse.json({ error: 'Failed to submit score' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = Math.min(parseInt(searchParams.get('limit') || '10', 10) || 10, 100);

    const db = await getDatabase();
    const topScores = await db
      .collection('gameUserStats')
      .find({ gameId: GAME_ID })
      .sort({ bestScore: -1 })
      .limit(limit)
      .toArray();

    return NextResponse.json({
      leaderboard: topScores.map((entry, index) => ({
        rank: index + 1,
        score: entry.bestScore,
        accuracy: entry.accuracy,
        difficulty: entry.difficulty,
        playerName: entry.userName || 'Anonymous',
      })),
      totalPlayers: topScores.length,
    });
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    return NextResponse.json({ error: 'Failed to fetch leaderboard' }, { status: 500 });
  }
}
