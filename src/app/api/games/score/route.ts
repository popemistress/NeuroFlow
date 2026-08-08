import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getDatabase } from '@/lib/mongodb';
import { GameScore } from '@/models/GameScore';
import { getServerSessionSafe } from '@/lib/get-session';
import { parseBody } from '@/lib/api-validation';
import { checkRateLimit } from '@/lib/rate-limit';
import { trackEvent } from '@/lib/analytics';

const ScoreSchema = z.object({
  gameId: z.string().min(1).max(100),
  score: z.number().int().min(0).max(10_000_000),
  level: z.number().int().min(0).max(10_000),
  stars: z.number().int().min(0).max(10).optional(),
  streak: z.number().int().min(0).max(100_000).optional(),
  badges: z.array(z.string().max(100)).max(100).optional(),
  sessionId: z.string().max(200).optional(),
});

/**
 * POST /api/games/score
 * Save a game score to the database
 */
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSessionSafe();

    if (!session || !session.user) {
      return NextResponse.json(
        { error: 'Unauthorized - Please log in to save scores' },
        { status: 401 }
      );
    }

    const rl = await checkRateLimit('game-score', session.user.email || 'anonymous', {
      max: 60,
      windowMs: 60 * 1000,
    });
    if (!rl.allowed) {
      return NextResponse.json({ error: 'Too many score submissions — slow down.' }, { status: 429 });
    }

    const parsed = await parseBody(request, ScoreSchema);
    if ('response' in parsed) {return parsed.response;}
    const { gameId, score, level, stars, streak, badges, sessionId } = parsed.data;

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

    trackEvent('game_score_submitted', { gameId, score, level }, session.user.email);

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
 * GET /api/games/score?gameId=perilous-path&scope=mine|leaderboard
 * Get scores for a specific game. `scope=mine` (default) returns only the
 * signed-in caller's own scores; `scope=leaderboard` returns the public
 * top scores across all users (no per-user identifying data beyond what's
 * already shown on the public leaderboard UI).
 */
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSessionSafe();
    if (!session?.user?.email) {
      return NextResponse.json(
        { error: 'Unauthorized - Please log in to view scores' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const gameId = searchParams.get('gameId');
    const scope = searchParams.get('scope') === 'leaderboard' ? 'leaderboard' : 'mine';

    if (!gameId) {
      return NextResponse.json(
        { error: 'gameId parameter is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const scoresCollection = db.collection<GameScore>('gameScores');

    // 'mine' is always scoped to the authenticated caller — a user can
    // never fetch another user's scores through this endpoint.
    const query = scope === 'mine' ? { gameId, userId: session.user.email } : { gameId };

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
