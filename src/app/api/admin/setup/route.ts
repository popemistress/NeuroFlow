import { NextRequest, NextResponse } from 'next/server';
import { grantAdminRole } from '@/lib/admin-auth';
import { getDatabase } from '@/lib/mongodb';
import { IUser, USERS_COLLECTION } from '@/models/User';

/**
 * POST /api/admin/setup
 * Initial setup endpoint to grant admin role to the first user
 * This should be secured or removed after initial setup
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { email, setupKey } = body;

    // Check if setup key matches (set this in your .env file)
    const expectedSetupKey = process.env.ADMIN_SETUP_KEY;
    
    if (!expectedSetupKey) {
      return NextResponse.json(
        { error: 'Admin setup is not configured. Set ADMIN_SETUP_KEY in environment variables.' },
        { status: 500 }
      );
    }

    if (setupKey !== expectedSetupKey) {
      return NextResponse.json(
        { error: 'Invalid setup key' },
        { status: 403 }
      );
    }

    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    // Check if user exists
    const db = await getDatabase();
    const user = await db.collection<IUser>(USERS_COLLECTION).findOne({ email });

    if (!user) {
      return NextResponse.json(
        { error: 'User not found. Please register first.' },
        { status: 404 }
      );
    }

    // Grant admin role
    const success = await grantAdminRole(email);

    if (success) {
      return NextResponse.json({
        success: true,
        message: `Admin role granted to ${email}`,
      });
    } else {
      return NextResponse.json(
        { error: 'Failed to grant admin role' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error in admin setup:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
