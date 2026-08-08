import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSessionSafe } from '@/lib/get-session';
import clientPromise from '@/lib/mongodb';
import { IPalace, PALACES_COLLECTION } from '@/models/Palace';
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

const CreatePalaceSchema = z.object({
  name: z.string().min(1).max(200),
  matterportLink: z.string().max(2000).optional(),
  imgSrc: z.string().max(2000).optional(),
  folderId: z.string().max(200).nullable().optional(),
  rooms: z.array(RoomSchema).max(500).optional(),
  stations: z.array(StationSchema).max(500).optional(),
  type: z.string().max(100).optional(),
});

/**
 * GET /api/palaces
 * Fetch all palaces for the authenticated user
 */
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSessionSafe();
    
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const client = await clientPromise;
    const db = client.db();
    
    // Get user ID from email
    const user = await db.collection('users').findOne({ email: session.user.email });
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Fetch all non-trashed palaces for this user
    const palaces = await db
      .collection(PALACES_COLLECTION)
      .find({ userId: user._id, deletedAt: { $exists: false } })
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json({ palaces });
  } catch (error) {
    console.error('Error fetching palaces:', error);
    return NextResponse.json(
      { error: 'Failed to fetch palaces' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/palaces
 * Create a new palace for the authenticated user
 */
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSessionSafe();
    
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const parsed = await parseBody(request, CreatePalaceSchema);
    if ('response' in parsed) {return parsed.response;}
    const { name, matterportLink, imgSrc, folderId, rooms, stations, type } = parsed.data;

    const client = await clientPromise;
    const db = client.db();

    // Get user ID from email
    const user = await db.collection('users').findOne({ email: session.user.email });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Create new palace
    const newPalace: Omit<IPalace, '_id'> = {
      userId: user._id,
      name,
      matterportLink,
      imgSrc: imgSrc || '',
      folderId: folderId || null,
      rooms: rooms || [],
      stations: stations || [],
      type,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection(PALACES_COLLECTION).insertOne(newPalace);

    trackEvent('palace_created', { type, stationCount: stations?.length || 0 }, session.user.email);

    return NextResponse.json({
      palace: { _id: result.insertedId, ...newPalace },
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating palace:', error);
    return NextResponse.json(
      { error: 'Failed to create palace' },
      { status: 500 }
    );
  }
}
