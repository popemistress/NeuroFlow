import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { GameScore } from '@/models/GameScore';
import { getServerSession } from 'next-auth';

/**
 * POST /api/games/score
 * Save a game score to the database
 */
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession();
    
    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Unauthorized - Please log in to save scores' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { gameId, score, level, stars, streak, badges, sessionId } = body;

    // Validate required fields
    if (!gameId || score === undefined || level === undefined) {
      return NextResponse.json(
        { error: 'Missing required fields: gameId, score, level' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const scoresCollection = db.collection<GameScore>('gameScores');

    const gameScore: GameScore = {
      userId: session.user.email || 'anonymous',
      userEmail: session.user.email || 'anonymous',
      userName: session.user.name || 'Anonymous Player',
      gameId,
      score,
      level,
      stars: stars || 0,
      streak: streak || 0,
      badges: badges || [],
      completedAt: new Date(),
      sessionId: sessionId || new Date().getTime().toString(),
    };

    const result = await scoresCollection.insertOne(gameScore);

    return NextResponse.json({
      success: true,
      scoreId: result.insertedId,
      message: 'Score saved successfully',
    });
  } catch (error) {
    console.error('Error saving game score:', error);
    return NextResponse.json(
      { error: 'Failed to save score' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/games/score?gameId=perilous-path&userId=user@example.com
 * Get user's best scores for a specific game
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const gameId = searchParams.get('gameId');
    const userId = searchParams.get('userId');

    if (!gameId) {
      return NextResponse.json(
        { error: 'gameId parameter is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const scoresCollection = db.collection<GameScore>('gameScores');

    const query: any = { gameId };
    if (userId) {
      query.userId = userId;
    }

    const scores = await scoresCollection
      .find(query)
      .sort({ score: -1 })
      .limit(10)
      .toArray();

    return NextResponse.json({
      success: true,
      scores,
    });
  } catch (error) {
    console.error('Error fetching game scores:', error);
    return NextResponse.json(
      { error: 'Failed to fetch scores' },
      { status: 500 }
    );
  }
}
