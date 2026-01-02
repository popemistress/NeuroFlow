import { NextRequest, NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';
import { getDatabase } from '@/lib/mongodb';
import { IUser, USERS_COLLECTION } from '@/models/User';

/**
 * GET /api/admin/users
 * Fetch all users with their details
 */
export async function GET(request: NextRequest) {
  try {
    // Check if user is admin
    const adminStatus = await isAdmin();
    if (!adminStatus) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin access required.' },
        { status: 403 }
      );
    }

    const db = await getDatabase();
    
    // Get query parameters for pagination and filtering
    const searchParams = request.nextUrl.searchParams;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    const search = searchParams.get('search') || '';
    const membershipStatus = searchParams.get('membershipStatus') || '';
    
    const skip = (page - 1) * limit;

    // Build query
    const query: any = {};
    
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }
    
    if (membershipStatus) {
      query['membership.status'] = membershipStatus;
    }

    // Fetch users with pagination
    const users = await db
      .collection<IUser>(USERS_COLLECTION)
      .find(query, {
        projection: {
          password: 0, // Exclude password from results
        },
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .toArray();

    // Get total count for pagination
    const totalUsers = await db.collection<IUser>(USERS_COLLECTION).countDocuments(query);

    // Transform data for response
    const usersData = users.map((user) => ({
      id: user._id?.toString(),
      name: user.name,
      email: user.email,
      provider: user.provider,
      role: user.role || 'user',
      createdAt: user.createdAt,
      membership: user.membership,
      credits: user.credits,
      totalPayments: user.payments?.length || 0,
      totalRevenue: user.payments?.reduce((sum, p) => sum + (p.amount || 0), 0) || 0,
    }));

    return NextResponse.json({
      users: usersData,
      pagination: {
        page,
        limit,
        total: totalUsers,
        pages: Math.ceil(totalUsers / limit),
      },
    });
  } catch (error) {
    console.error('Error fetching users:', error);
    return NextResponse.json(
      { error: 'Failed to fetch users' },
      { status: 500 }
    );
  }
}
