import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import clientPromise from '@/lib/mongodb';
import { IPalace, PALACES_COLLECTION } from '@/models/Palace';
import { ObjectId } from 'mongodb';

/**
 * GET /api/palaces
 * Fetch all palaces for the authenticated user
 */
export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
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

    // Fetch all palaces for this user
    const palaces = await db
      .collection(PALACES_COLLECTION)
      .find({ userId: user._id })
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
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { name, matterportLink, imgSrc, folderId, rooms } = body;

    if (!name || !matterportLink) {
      return NextResponse.json(
        { error: 'Name and Matterport link are required' },
        { status: 400 }
      );
    }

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
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const result = await db.collection(PALACES_COLLECTION).insertOne(newPalace);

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
