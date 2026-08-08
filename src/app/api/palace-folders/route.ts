import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { getServerSessionSafe } from '@/lib/get-session';
import clientPromise from '@/lib/mongodb';
import { IPalaceFolder, PALACE_FOLDERS_COLLECTION, PALACES_COLLECTION } from '@/models/Palace';
import { ObjectId } from 'mongodb';
import { parseBody } from '@/lib/api-validation';

const CreateFolderSchema = z.object({
  name: z.string().min(1).max(200),
  color: z.string().max(50).optional(),
  parentId: z.string().max(200).nullable().optional(),
});

/**
 * GET /api/palace-folders
 * Fetch all folders for the authenticated user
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

    // Fetch all folders for this user
    const folders = await db
      .collection(PALACE_FOLDERS_COLLECTION)
      .find({ userId: user._id })
      .sort({ createdAt: -1 })
      .toArray();

    return NextResponse.json({ folders });
  } catch (error) {
    console.error('Error fetching folders:', error);
    return NextResponse.json(
      { error: 'Failed to fetch folders' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/palace-folders
 * Create a new folder for the authenticated user
 */
export async function POST(request: NextRequest) {
  try {
    const session = await getServerSessionSafe();
    
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const parsed = await parseBody(request, CreateFolderSchema);
    if ('response' in parsed) {return parsed.response;}
    const { name, color, parentId } = parsed.data;

    if (parentId && !ObjectId.isValid(parentId)) {
      return NextResponse.json({ error: 'Invalid parent folder ID' }, { status: 400 });
    }

    const client = await clientPromise;
    const db = client.db();

    // Get user ID from email
    const user = await db.collection('users').findOne({ email: session.user.email });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // If parentId is provided, verify it exists and belongs to the user
    if (parentId) {
      const parentFolder = await db.collection(PALACE_FOLDERS_COLLECTION).findOne({
        _id: new ObjectId(parentId),
        userId: user._id,
      });
      
      if (!parentFolder) {
        return NextResponse.json(
          { error: 'Parent folder not found' },
          { status: 404 }
        );
      }
    }

    // Create new folder
    const newFolder: Omit<IPalaceFolder, '_id'> = {
      userId: user._id,
      name,
      color: color || '#3b82f6',
      parentId: parentId || null,
      createdAt: new Date(),
    };

    const result = await db.collection(PALACE_FOLDERS_COLLECTION).insertOne(newFolder);

    return NextResponse.json({
      folder: { _id: result.insertedId, ...newFolder },
    }, { status: 201 });
  } catch (error) {
    console.error('Error creating folder:', error);
    return NextResponse.json(
      { error: 'Failed to create folder' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/palace-folders
 * Delete a folder and move its palaces to root
 */
export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSessionSafe();
    
    if (!session || !session.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const folderId = searchParams.get('id');

    if (!folderId) {
      return NextResponse.json(
        { error: 'Folder ID is required' },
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

    // Helper function to get all subfolder IDs recursively
    const getAllSubfolderIds = async (parentId: string): Promise<string[]> => {
      const subfolders = await db.collection(PALACE_FOLDERS_COLLECTION)
        .find({ userId: user._id, parentId })
        .toArray();
      
      let allIds: string[] = [parentId];
      for (const subfolder of subfolders) {
        const subIds = await getAllSubfolderIds(subfolder._id.toString());
        allIds = [...allIds, ...subIds];
      }
      return allIds;
    };

    // Get all folder IDs to delete (including subfolders)
    const folderIdsToDelete = await getAllSubfolderIds(folderId);

    // Move all palaces in these folders to root
    await db.collection(PALACES_COLLECTION).updateMany(
      { userId: user._id, folderId: { $in: folderIdsToDelete } },
      { $set: { folderId: null } }
    );

    // Delete all folders (parent and subfolders)
    const result = await db.collection(PALACE_FOLDERS_COLLECTION).deleteMany({
      _id: { $in: folderIdsToDelete.map(id => new ObjectId(id)) },
      userId: user._id,
    });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Folder not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting folder:', error);
    return NextResponse.json(
      { error: 'Failed to delete folder' },
      { status: 500 }
    );
  }
}
