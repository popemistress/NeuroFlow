import { NextResponse } from 'next/server';
import { isAdmin } from '@/lib/admin-auth';
import { getDatabase } from '@/lib/mongodb';
import { IUser, USERS_COLLECTION } from '@/models/User';

/**
 * GET /api/admin/metrics
 * Fetch dashboard metrics and analytics.
 *
 * Rebuilt around real learner-outcome data (lessons completed, active
 * learners, palaces built, games played) instead of leading with AI-credit
 * usage — the previous dashboard's headline metric was "RECRAFT Usage"
 * (image-generation credits), which measures a secondary feature, not
 * whether the product is actually working for learners.
 */
export async function GET() {
  try {
    const adminStatus = await isAdmin();
    if (!adminStatus) {
      return NextResponse.json(
        { error: 'Unauthorized. Admin access required.' },
        { status: 403 }
      );
    }

    const db = await getDatabase();
    const usersCollection = db.collection<IUser>(USERS_COLLECTION);

    const allUsers = await usersCollection.find({}).toArray();

    const totalUsers = allUsers.length;
    const activeMembers = allUsers.filter((u) => u.membership?.status === 'active').length;
    const totalRevenue = allUsers.reduce((sum, user) => {
      return sum + (user.payments?.reduce((pSum, p) => pSum + (p.amount || 0), 0) || 0);
    }, 0);

    const totalAiCredits = allUsers.reduce((sum, user) => {
      return sum + ((user.credits?.freeCredits || 0) + (user.credits?.paidCredits || 0));
    }, 0);
    const totalAiGenerations = allUsers.reduce((sum, user) => {
      return sum + (user.credits?.totalGenerated || 0);
    }, 0);

    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    const newUsersLast30Days = allUsers.filter((u) => new Date(u.createdAt) >= thirtyDaysAgo).length;

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    // --- Real learner-outcome metrics, from analyticsEvents & system telemetry ---
    const [
      activeLearners7d,
      totalLessonsCompleted,
      totalPalacesCreated,
      totalGamesPlayed,
      totalAiUsesFromEvents,
      totalPurchases,
      recentEvents,
      rateLimitEntries,
    ] = await Promise.all([
      db.collection('analyticsEvents').distinct('userEmail', { createdAt: { $gte: sevenDaysAgo } }),
      db.collection('analyticsEvents').countDocuments({ name: 'lesson_completed' }),
      db.collection('analyticsEvents').countDocuments({ name: 'palace_created' }),
      db.collection('analyticsEvents').countDocuments({ name: 'game_score_submitted' }),
      db.collection('analyticsEvents').countDocuments({ name: 'ai_generation_used' }),
      db.collection('analyticsEvents').countDocuments({ name: 'purchase_completed' }),
      db.collection('analyticsEvents').find({}).sort({ createdAt: -1 }).limit(20).toArray(),
      db.collection('rateLimits').countDocuments({}),
    ]);

    const membershipBreakdown = {
      active: allUsers.filter((u) => u.membership?.status === 'active').length,
      inactive: allUsers.filter((u) => u.membership?.status === 'inactive').length,
      cancelled: allUsers.filter((u) => u.membership?.status === 'cancelled').length,
      expired: allUsers.filter((u) => u.membership?.status === 'expired').length,
      none: allUsers.filter((u) => !u.membership).length,
    };

    const planBreakdown = {
      basic: allUsers.filter((u) => u.membership?.plan === 'basic').length,
      premium: allUsers.filter((u) => u.membership?.plan === 'premium').length,
      pro: allUsers.filter((u) => u.membership?.plan === 'pro').length,
    };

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

    const topRevenueUsers = allUsers
      .map((u) => ({
        id: u._id?.toString(),
        name: u.name,
        email: u.email,
        revenue: u.payments?.reduce((sum, p) => sum + (p.amount || 0), 0) || 0,
      }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10);

    const topAiUsers = allUsers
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
        newUsersLast30Days,
        activeLearners7d: activeLearners7d.length,
        activeRateLimitWindows: rateLimitEntries,
      },
      learnerOutcomes: {
        totalLessonsCompleted,
        totalPalacesCreated,
        totalGamesPlayed,
        totalAiGenerations: Math.max(totalAiGenerations, totalAiUsesFromEvents),
        totalPurchases,
      },
      aiCredits: {
        totalAiCredits,
        totalAiGenerations,
      },
      membershipBreakdown,
      planBreakdown,
      recentUsers,
      topRevenueUsers,
      topAiUsers,
      recentEvents: recentEvents.map((e) => ({
        name: e.name,
        userEmail: e.userEmail,
        properties: e.properties,
        createdAt: e.createdAt,
      })),
    });
  } catch (error) {
    console.error('Error fetching metrics:', error);
    return NextResponse.json(
      { error: 'Failed to fetch metrics' },
      { status: 500 }
    );
  }
}
