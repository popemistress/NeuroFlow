import { NextRequest, NextResponse } from 'next/server';
import { getServerSessionSafe } from '@/lib/get-session';
import clientPromise from '@/lib/mongodb';
import { PALACES_COLLECTION, PALACE_HISTORY_COLLECTION } from '@/models/Palace';
import { ObjectId } from 'mongodb';

/**
 * DELETE /api/palaces/[id]/permanent
 * Permanently erase an already-trashed palace ("empty trash"). Only
 * operates on palaces that are already soft-deleted — use
 * DELETE /api/palaces/[id] to move a live palace to the trash first.
 */
export async function DELETE(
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

    const result = await db.collection(PALACES_COLLECTION).deleteOne({
      _id: new ObjectId(id),
      userId: user._id,
      deletedAt: { $exists: true },
    });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: 'Palace not found in trash' }, { status: 404 });
    }

    await db.collection(PALACE_HISTORY_COLLECTION).deleteMany({ palaceId: new ObjectId(id) });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error permanently deleting palace:', error);
    return NextResponse.json({ error: 'Failed to permanently delete palace' }, { status: 500 });
  }
}
