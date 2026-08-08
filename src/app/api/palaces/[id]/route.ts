import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSessionSafe } from '@/lib/get-session';
import clientPromise from '@/lib/mongodb';
import { IPalace, PALACES_COLLECTION, PALACE_HISTORY_COLLECTION } from '@/models/Palace';
import { ObjectId } from 'mongodb';
import { parseBody } from '@/lib/api-validation';
import { trackEvent } from '@/lib/analytics';

const RoomSchema = z.object({
  name: z.string().min(1).max(200),
  supportImageCount: z.number().int().min(0).max(1000),
});

const StationSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(1).max(5000),
  anchorIdea: z.string().max(500).optional(),
  imageUrl: z.string().max(2000).optional(),
});

const UpdatePalaceSchema = z.object({
  name: z.string().min(1).max(200),
  matterportLink: z.string().max(2000).optional(),
  imgSrc: z.string().max(2000).optional(),
  folderId: z.string().max(200).nullable().optional(),
  rooms: z.array(RoomSchema).max(500).optional(),
  stations: z.array(StationSchema).max(500).optional(),
  type: z.string().max(100).optional(),
});

/**
 * GET /api/palaces/[id]
 * Fetch a single palace (only if it belongs to the authenticated user)
 */
export async function GET(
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

    const palace = await db.collection(PALACES_COLLECTION).findOne({
      _id: new ObjectId(id),
      userId: user._id,
      deletedAt: { $exists: false },
    });

    if (!palace) {
      return NextResponse.json({ error: 'Palace not found' }, { status: 404 });
    }

    return NextResponse.json({ palace });
  } catch (error) {
    console.error('Error fetching palace:', error);
    return NextResponse.json({ error: 'Failed to fetch palace' }, { status: 500 });
  }
}

/**
 * PUT /api/palaces/[id]
 * Update a palace
 */
export async function PUT(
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

    const parsed = await parseBody(request, UpdatePalaceSchema);
    if ('response' in parsed) {return parsed.response;}
    const { name, matterportLink, imgSrc, folderId, rooms, stations, type } = parsed.data;

    const client = await clientPromise;
    const db = client.db();

    // Get user ID from email
    const user = await db.collection('users').findOne({ email: session.user.email });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Build update object
    const updateFields: Record<string, unknown> = {
      name,
      matterportLink,
      imgSrc: imgSrc || '',
      updatedAt: new Date(),
    };

    // Only update folderId if it's explicitly provided in the request
    if (folderId !== undefined) {
      updateFields.folderId = folderId;
    }

    // Update rooms if provided
    if (rooms !== undefined) {
      updateFields.rooms = rooms;
    }

    // Update stations if provided
    if (stations !== undefined) {
      updateFields.stations = stations;
    }

    if (type !== undefined) {
      updateFields.type = type;
    }

    // Snapshot the current content before it gets overwritten, so a bad
    // edit can be recovered. Best-effort: a snapshot failure shouldn't
    // block the user's actual save.
    const current = await db.collection<IPalace>(PALACES_COLLECTION).findOne({
      _id: new ObjectId(id),
      userId: user._id,
      deletedAt: { $exists: false },
    });

    if (!current) {
      return NextResponse.json({ error: 'Palace not found' }, { status: 404 });
    }

    try {
      const { _id, userId, ...snapshot } = current;
      await db.collection(PALACE_HISTORY_COLLECTION).insertOne({
        palaceId: current._id,
        userId: user._id,
        snapshot,
        snapshotAt: new Date(),
      });
    } catch (snapshotError) {
      console.error('Error snapshotting palace before update:', snapshotError);
    }

    // Update palace (only if it belongs to the user)
    const result = await db.collection(PALACES_COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id), userId: user._id, deletedAt: { $exists: false } },
      { $set: updateFields },
      { returnDocument: 'after' }
    );

    if (!result) {
      return NextResponse.json({ error: 'Palace not found' }, { status: 404 });
    }

    return NextResponse.json({ palace: result });
  } catch (error) {
    console.error('Error updating palace:', error);
    return NextResponse.json(
      { error: 'Failed to update palace' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/palaces/[id]
 * Delete a palace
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

    // Get user ID from email
    const user = await db.collection('users').findOne({ email: session.user.email });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Soft-delete (only if it belongs to the user and isn't already trashed).
    // Recoverable for 30 days via POST /api/palaces/[id]/restore, after
    // which a TTL index purges it permanently.
    const result = await db.collection(PALACES_COLLECTION).updateOne(
      { _id: new ObjectId(id), userId: user._id, deletedAt: { $exists: false } },
      { $set: { deletedAt: new Date() } }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Palace not found' }, { status: 404 });
    }

    trackEvent('palace_deleted', {}, session.user.email);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting palace:', error);
    return NextResponse.json(
      { error: 'Failed to delete palace' },
      { status: 500 }
    );
  }
}
