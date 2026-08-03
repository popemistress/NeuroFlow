import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { isAdmin } from '@/lib/admin-auth';

// GET all users — admin only
export async function GET() {
  try {
    const adminStatus = await isAdmin();
    if (!adminStatus) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized. Admin access required.' },
        { status: 403 }
      );
    }

    const db = await getDatabase();
    // Exclude password from all returned documents
    const users = await db
      .collection('users')
      .find({}, { projection: { password: 0 } })
      .limit(100)
      .toArray();

    return NextResponse.json({
      success: true,
      data: users,
      count: users.length,
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}

// POST is not exposed publicly — use /api/auth/register for user sign-up
export async function POST(_request: NextRequest) {
  return NextResponse.json(
    { success: false, error: 'Method not allowed. Use /api/auth/register.' },
    { status: 405 }
  );
}
