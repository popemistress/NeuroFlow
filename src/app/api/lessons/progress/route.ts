import { NextRequest, NextResponse } from 'next/server';
import { getServerSessionSafe } from '@/lib/get-session';
import { getDatabase } from '@/lib/mongodb';
import { trackEvent } from '@/lib/analytics';

/**
 * GET /api/lessons/progress
 * List the current user's completed lesson slugs.
 */
export async function GET() {
  try {
    const session = await getServerSessionSafe();

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const entries = await db
      .collection('lesson_progress')
      .find({ email: session.user.email })
      .toArray();

    return NextResponse.json({
      completed: entries.map(e => ({
        lessonSlug: e.lessonSlug,
        completedAt: e.completedAt,
      })),
    });
  } catch (error) {
    console.error('Error loading lesson progress:', error);
    return NextResponse.json({ error: 'Failed to load progress' }, { status: 500 });
  }
}

/**
 * POST /api/lessons/progress
 * Mark a lesson as completed for the current user.
 * Body: { lessonSlug: string }
 */
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSessionSafe();

    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { lessonSlug } = body;

    if (!lessonSlug || typeof lessonSlug !== 'string') {
      return NextResponse.json({ error: 'lessonSlug is required' }, { status: 400 });
    }

    const db = await getDatabase();
    const result = await db.collection('lesson_progress').updateOne(
      { email: session.user.email, lessonSlug },
      { $setOnInsert: { email: session.user.email, lessonSlug, completedAt: new Date() } },
      { upsert: true }
    );

    if (result.upsertedCount > 0) {
      trackEvent('lesson_completed', { lessonSlug }, session.user.email);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error saving lesson progress:', error);
    return NextResponse.json({ error: 'Failed to save progress' }, { status: 500 });
  }
}
