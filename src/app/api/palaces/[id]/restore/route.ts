import { NextRequest, NextResponse } from 'next/server';
import { getServerSessionSafe } from '@/lib/get-session';
import clientPromise from '@/lib/mongodb';
import { PALACES_COLLECTION } from '@/models/Palace';
import { ObjectId } from 'mongodb';
import { trackEvent } from '@/lib/analytics';

/**
 * POST /api/palaces/[id]/restore
 * Undo a soft-delete, only while the palace is still in the 30-day trash
 * window (see ensureIndexes for the TTL that purges it after that).
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSessionSafe();

    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ error: 'Invalid palace ID' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();

    const user = await db.collection('users').findOne({ email: session.user.email });
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const result = await db.collection(PALACES_COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id), userId: user._id, deletedAt: { $exists: true } },
      { $unset: { deletedAt: '' } },
      { returnDocument: 'after' }
    );

    if (!result) {
      return NextResponse.json({ error: 'Palace not found in trash' }, { status: 404 });
    }

    trackEvent('palace_restored', {}, session.user.email);

    return NextResponse.json({ palace: result });
  } catch (error) {
    console.error('Error restoring palace:', error);
    return NextResponse.json({ error: 'Failed to restore palace' }, { status: 500 });
  }
}
