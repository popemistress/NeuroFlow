import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';
import { getDatabase } from '@/lib/mongodb';
import { IUser, USERS_COLLECTION } from '@/models/User';

/**
 * GET /api/admin/metrics
 * Fetch dashboard metrics and analytics
 */
export async function GET() {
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
    const usersCollection = db.collection<IUser>(USERS_COLLECTION);

    // Get all users for calculations
    const allUsers = await usersCollection.find({}).toArray();

    // Calculate metrics
    const totalUsers = allUsers.length;
    const activeMembers = allUsers.filter(
      (u) => u.membership?.status === 'active'
    ).length;
    const totalRevenue = allUsers.reduce((sum, user) => {
      return sum + (user.payments?.reduce((pSum, p) => pSum + (p.amount || 0), 0) || 0);
    }, 0);

    // Calculate total RECRAFT credits across all users
    const totalRecraftCredits = allUsers.reduce((sum, user) => {
      return sum + ((user.credits?.freeCredits || 0) + (user.credits?.paidCredits || 0));
    }, 0);

    // Calculate total images generated
    const totalImagesGenerated = allUsers.reduce((sum, user) => {
      return sum + (user.credits?.totalGenerated || 0);
    }, 0);

    // Get new users in last 30 days
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const newUsersLast30Days = allUsers.filter(
      (u) => new Date(u.createdAt) >= thirtyDaysAgo
    ).length;

    // Get membership breakdown
    const membershipBreakdown = {
      active: allUsers.filter((u) => u.membership?.status === 'active').length,
      inactive: allUsers.filter((u) => u.membership?.status === 'inactive').length,
      cancelled: allUsers.filter((u) => u.membership?.status === 'cancelled').length,
      expired: allUsers.filter((u) => u.membership?.status === 'expired').length,
      none: allUsers.filter((u) => !u.membership).length,
    };

    // Get plan breakdown
    const planBreakdown = {
      basic: allUsers.filter((u) => u.membership?.plan === 'basic').length,
      premium: allUsers.filter((u) => u.membership?.plan === 'premium').length,
      pro: allUsers.filter((u) => u.membership?.plan === 'pro').length,
    };

    // Get recent activity (last 10 users)
    const recentUsers = allUsers
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 10)
      .map((u) => ({
        id: u._id?.toString(),
        name: u.name,
        email: u.email,
        createdAt: u.createdAt,
        membership: u.membership?.status || 'none',
      }));

    // Get top revenue users
    const topRevenueUsers = allUsers
      .map((u) => ({
        id: u._id?.toString(),
        name: u.name,
        email: u.email,
        revenue: u.payments?.reduce((sum, p) => sum + (p.amount || 0), 0) || 0,
      }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10);

    // Get users with most RECRAFT usage
    const topRecraftUsers = allUsers
      .map((u) => ({
        id: u._id?.toString(),
        name: u.name,
        email: u.email,
        totalGenerated: u.credits?.totalGenerated || 0,
        freeCredits: u.credits?.freeCredits || 0,
        paidCredits: u.credits?.paidCredits || 0,
      }))
      .sort((a, b) => b.totalGenerated - a.totalGenerated)
      .slice(0, 10);

    return NextResponse.json({
      overview: {
        totalUsers,
        activeMembers,
        totalRevenue,
        totalRecraftCredits,
        totalImagesGenerated,
        newUsersLast30Days,
      },
      membershipBreakdown,
      planBreakdown,
      recentUsers,
      topRevenueUsers,
      topRecraftUsers,
    });
  } catch (error) {
    console.error('Error fetching metrics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch metrics' },
      { status: 500 }
    );
  }
}
