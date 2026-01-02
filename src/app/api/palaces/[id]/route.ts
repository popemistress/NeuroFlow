import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import clientPromise from '@/lib/mongodb';
import { PALACES_COLLECTION } from '@/models/Palace';
import { ObjectId } from 'mongodb';

/**
 * PUT /api/palaces/[id]
 * Update a palace
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;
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

    // Build update object
    const updateFields: any = {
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

    // Update palace (only if it belongs to the user)
    const result = await db.collection(PALACES_COLLECTION).findOneAndUpdate(
      { _id: new ObjectId(id), userId: user._id },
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
    const session = await getServerSession(authOptions);
    
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { id } = await params;

    const client = await clientPromise;
    const db = client.db();
    
    // Get user ID from email
    const user = await db.collection('users').findOne({ email: session.user.email });
    
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Delete palace (only if it belongs to the user)
    const result = await db.collection(PALACES_COLLECTION).deleteOne({
      _id: new ObjectId(id),
      userId: user._id,
    });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: 'Palace not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting palace:', error);
    return NextResponse.json(
      { error: 'Failed to delete palace' },
      { status: 500 }
    );
  }
}
