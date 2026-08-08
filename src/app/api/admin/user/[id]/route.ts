import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { isAdmin } from '@/lib/admin-auth';
import { getDatabase } from '@/lib/mongodb';
import { IUser, USERS_COLLECTION } from '@/models/User';
import { ObjectId } from 'mongodb';
import bcrypt from 'bcryptjs';
import { parseBody } from '@/lib/api-validation';

const UpdateUserSchema = z.object({
  role: z.enum(['user', 'admin']).optional(),
  name: z.string().min(2).max(100).optional(),
  email: z.string().email().max(320).optional(),
  password: z.string().min(8).max(200).optional(),
  credits: z
    .object({
      freeCredits: z.number().min(0).max(1_000_000).optional(),
      paidCredits: z.number().min(0).max(1_000_000).optional(),
    })
    .optional(),
});

/**
 * GET /api/admin/user/[id]
 * Fetch detailed information about a specific user
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Check if user is admin
    const adminStatus = await isAdmin();
    if (!adminStatus) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin access required.' },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: 'Invalid user ID' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const user = await db.collection<IUser>(USERS_COLLECTION).findOne(
      { _id: new ObjectId(id) },
      { projection: { password: 0 } } // Exclude password
    );

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Calculate additional metrics
    const totalRevenue = user.payments?.reduce((sum, p) => sum + (p.amount || 0), 0) || 0;
    const totalPayments = user.payments?.length || 0;

    return NextResponse.json({
      id: user._id?.toString(),
      name: user.name,
      email: user.email,
      provider: user.provider,
      role: user.role || 'user',
      image: user.image,
      emailVerified: user.emailVerified,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      membership: user.membership,
      credits: user.credits,
      payments: user.payments,
      metrics: {
        totalRevenue,
        totalPayments,
        totalImagesGenerated: user.credits?.totalGenerated || 0,
        totalCredits: (user.credits?.freeCredits || 0) + (user.credits?.paidCredits || 0),
      },
    });
  } catch (error) {
    console.error('Error fetching user details:', error);
    return NextResponse.json(
      { error: 'Failed to fetch user details' },
      { status: 500 }
    );
  }
}

/**
 * PATCH /api/admin/user/[id]
 * Update user details (admin only)
 */
export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Check if user is admin
    const adminStatus = await isAdmin();
    if (!adminStatus) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin access required.' },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: 'Invalid user ID' },
        { status: 400 }
      );
    }

    const parsed = await parseBody(request, UpdateUserSchema);
    if ('response' in parsed) {return parsed.response;}
    const { role, credits, name, email, password } = parsed.data;

    const updateFields: Record<string, unknown> = {
      updatedAt: new Date(),
    };

    if (role) {
      updateFields.role = role;
    }

    if (name) {
      updateFields.name = name.trim();
    }

    if (email) {
      // Check if email is already in use by another user
      const db = await getDatabase();
      const existingUser = await db.collection<IUser>(USERS_COLLECTION).findOne({
        email: email.toLowerCase(),
        _id: { $ne: new ObjectId(id) }
      });

      if (existingUser) {
        return NextResponse.json(
          { error: 'Email is already in use by another user' },
          { status: 400 }
        );
      }

      updateFields.email = email.toLowerCase();
    }

    // Update password (only for credentials provider)
    if (password) {
      const hashedPassword = await bcrypt.hash(password, 12); // Match cost factor used in auth.ts
      updateFields.password = hashedPassword;
    }

    // Update credits
    if (credits) {
      if (typeof credits.freeCredits === 'number') {
        updateFields['credits.freeCredits'] = credits.freeCredits;
      }
      if (typeof credits.paidCredits === 'number') {
        updateFields['credits.paidCredits'] = credits.paidCredits;
      }
    }

    const db = await getDatabase();
    const result = await db.collection<IUser>(USERS_COLLECTION).updateOne(
      { _id: new ObjectId(id) },
      { $set: updateFields }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'User updated successfully',
    });
  } catch (error) {
    console.error('Error updating user:', error);
    return NextResponse.json(
      { error: 'Failed to update user' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/admin/user/[id]
 * Delete a user (admin only)
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    // Check if user is admin
    const adminStatus = await isAdmin();
    if (!adminStatus) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin access required.' },
        { status: 403 }
      );
    }

    const { id } = await params;

    if (!ObjectId.isValid(id)) {
      return NextResponse.json(
        { error: 'Invalid user ID' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    
    // Check if user exists and is not an admin
    const user = await db.collection<IUser>(USERS_COLLECTION).findOne({
      _id: new ObjectId(id)
    });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Prevent deleting admin users
    if (user.role === 'admin') {
      return NextResponse.json(
        { error: 'Cannot delete admin users' },
        { status: 400 }
      );
    }

    // Delete the user
    const result = await db.collection<IUser>(USERS_COLLECTION).deleteOne({
      _id: new ObjectId(id)
    });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { error: 'Failed to delete user' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'User deleted successfully',
    });
  } catch (error) {
    console.error('Error deleting user:', error);
    return NextResponse.json(
      { error: 'Failed to delete user' },
      { status: 500 }
    );
  }
}
