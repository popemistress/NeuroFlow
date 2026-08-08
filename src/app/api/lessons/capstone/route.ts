import { NextRequest, NextResponse } from 'next/server';
import { getServerSessionSafe } from '@/lib/get-session';
import { getDatabase } from '@/lib/mongodb';

/**
 * GET /api/lessons/capstone
 * Return the current user's capstone attempt history, most recent first.
 */
export async function GET() {
  try {
    const session = await getServerSessionSafe();

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const attempts = await db
      .collection('capstone_attempts')
      .find({ email: session.user.email })
      .sort({ completedAt: -1 })
      .limit(20)
      .toArray();

    return NextResponse.json({
      attempts: attempts.map(a => ({
        itemCount: a.itemCount,
        correctCount: a.correctCount,
        score: a.score,
        durationSeconds: a.durationSeconds,
        completedAt: a.completedAt,
      })),
    });
  } catch (error) {
    console.error('Error loading capstone attempts:', error);
    return NextResponse.json({ error: 'Failed to load attempts' }, { status: 500 });
  }
}

/**
 * POST /api/lessons/capstone
 * Record a completed capstone attempt.
 * Body: { itemCount: number, correctCount: number, durationSeconds: number }
 */
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSessionSafe();

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { itemCount, correctCount, durationSeconds } = body;

    if (
      typeof itemCount !== 'number' ||
      typeof correctCount !== 'number' ||
      typeof durationSeconds !== 'number' ||
      itemCount <= 0 ||
      correctCount < 0 ||
      correctCount > itemCount
    ) {
      return NextResponse.json({ error: 'Invalid attempt payload' }, { status: 400 });
    }

    const score = Math.round((correctCount / itemCount) * 100);

    const db = await getDatabase();
    await db.collection('capstone_attempts').insertOne({
      email: session.user.email,
      itemCount,
      correctCount,
      score,
      durationSeconds,
      completedAt: new Date(),
    });

    return NextResponse.json({ success: true, score });
  } catch (error) {
    console.error('Error saving capstone attempt:', error);
    return NextResponse.json({ error: 'Failed to save attempt' }, { status: 500 });
  }
}
