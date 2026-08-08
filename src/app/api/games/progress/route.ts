import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSessionSafe } from '@/lib/get-session';
import { getDatabase } from '@/lib/mongodb';
import { parseBody } from '@/lib/api-validation';

const ProgressSchema = z.object({
  game: z.string().min(1).max(100),
  level: z.number().int().min(0).max(10_000).optional(),
  score: z.number().int().min(0).max(10_000_000).optional(),
  round: z.number().int().min(0).max(10_000).optional(),
  attempts: z.number().int().min(0).max(1_000_000).optional(),
  streak: z.number().int().min(0).max(100_000).optional(),
  data: z.record(z.string(), z.unknown()).optional(),
});

/**
 * GET /api/games/progress?game=game-name
 * Load user's game progress
 */
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSessionSafe();
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const game = searchParams.get('game');

    if (!game) {
      return NextResponse.json({ error: 'Game parameter is required' }, { status: 400 });
    }

    const db = await getDatabase();
    const progress = await db.collection('game_progress').findOne({
      email: session.user.email,
      game
    });

    if (!progress) {
      return NextResponse.json({ 
        level: 1, 
        score: 0,
        round: 1,
        attempts: 0,
        streak: 0
      });
    }

    return NextResponse.json({
      level: progress.level || 1,
      score: progress.score || 0,
      round: progress.round || 1,
      attempts: progress.attempts || 0,
      streak: progress.streak || 0,
      data: progress.data || {}
    });
  } catch (error) {
    console.error('Error loading game progress:', error);
    return NextResponse.json({ error: 'Failed to load progress' }, { status: 500 });
  }
}

/**
 * POST /api/games/progress
 * Save user's game progress
 */
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSessionSafe();
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const parsed = await parseBody(request, ProgressSchema);
    if ('response' in parsed) {return parsed.response;}
    const { game, level, score, round, attempts, streak, data } = parsed.data;

    const db = await getDatabase();
    
    const updateData: any = {
      email: session.user.email,
      game,
      updatedAt: new Date()
    };

    // Only update fields that are provided
    if (level !== undefined) {updateData.level = level;}
    if (score !== undefined) {updateData.score = score;}
    if (round !== undefined) {updateData.round = round;}
    if (attempts !== undefined) {updateData.attempts = attempts;}
    if (streak !== undefined) {updateData.streak = streak;}
    if (data !== undefined) {updateData.data = data;}

    await db.collection('game_progress').updateOne(
      {
        email: session.user.email,
        game
      },
      {
        $set: updateData,
        $setOnInsert: {
          createdAt: new Date()
        }
      },
      { upsert: true }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving game progress:', error);
    return NextResponse.json({ error: 'Failed to save progress' }, { status: 500 });
  }
}

/**
 * DELETE /api/games/progress?game=game-name
 * Reset user's game progress
 */
export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSessionSafe();
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const game = searchParams.get('game');

    if (!game) {
      return NextResponse.json({ error: 'Game parameter is required' }, { status: 400 });
    }

    const db = await getDatabase();
    await db.collection('game_progress').deleteOne({
      email: session.user.email,
      game
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error resetting game progress:', error);
    return NextResponse.json({ error: 'Failed to reset progress' }, { status: 500 });
  }
}
