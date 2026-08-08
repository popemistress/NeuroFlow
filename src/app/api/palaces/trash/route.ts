import { NextResponse } from 'next/server';
import { getServerSessionSafe } from '@/lib/get-session';
import clientPromise from '@/lib/mongodb';
import { PALACES_COLLECTION } from '@/models/Palace';

/**
 * GET /api/palaces/trash
 * List soft-deleted palaces for the authenticated user, most recently
 * deleted first. Palaces here are recoverable until the 30-day TTL purges
 * them (see ensureIndexes).
 */
export async function GET() {
  try {
    const session = await getServerSessionSafe();

    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db();

    const user = await db.collection('users').findOne({ email: session.user.email });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const palaces = await db
      .collection(PALACES_COLLECTION)
      .find({ userId: user._id, deletedAt: { $exists: true } })
      .sort({ deletedAt: -1 })
      .toArray();

    return NextResponse.json({ palaces });
  } catch (error) {
    console.error('Error fetching trashed palaces:', error);
    return NextResponse.json({ error: 'Failed to fetch trashed palaces' }, { status: 500 });
  }
}
