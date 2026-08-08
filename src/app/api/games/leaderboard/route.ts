import { NextRequest, NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { GameScore, LeaderboardEntry } from '@/models/GameScore';
import { getServerSessionSafe } from '@/lib/get-session';

/**
 * GET /api/games/leaderboard?gameId=perilous-path&limit=10&period=all
 * Get leaderboard for a specific game
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const gameId = searchParams.get('gameId');
    const limit = parseInt(searchParams.get('limit') || '10');
    const period = searchParams.get('period') || 'all'; // all, today, week, month

    if (!gameId) {
      return NextResponse.json(
        { error: 'gameId parameter is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const scoresCollection = db.collection<GameScore>('gameScores');

    // Build date filter based on period
    const dateFilter: any = {};
    const now = new Date();

    if (period === 'today') {
      const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      dateFilter.completedAt = { $gte: startOfDay };
    } else if (period === 'week') {
      const startOfWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      dateFilter.completedAt = { $gte: startOfWeek };
    } else if (period === 'month') {
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      dateFilter.completedAt = { $gte: startOfMonth };
    }

    // Get best scores from user stats
    const userStatsCollection = db.collection('gameUserStats');
    const leaderboard = await userStatsCollection
      .find({ gameId })
      .sort({ bestScore: -1 })
      .limit(limit)
      .toArray();

    // Add rank to each entry
    const leaderboardWithRank: LeaderboardEntry[] = leaderboard.map((entry, index) => ({
      rank: index + 1,
      userId: entry.userId,
      userName: entry.userName,
      userEmail: entry.userEmail,
      score: entry.bestScore,
      level: 12, // All completed games are 12 rounds
      stars: 3, // Placeholder
      completedAt: entry.lastPlayed,
    }));

    // Get current user's rank if authenticated
    const session = await getServerSessionSafe();
    let userRank = null;
    if (session?.user?.email) {
      const allUsers = await userStatsCollection
        .find({ gameId })
        .sort({ bestScore: -1 })
        .toArray();

      const userIndex = allUsers.findIndex(u => u.userId === session.user.email);
      if (userIndex !== -1) {
        userRank = {
          rank: userIndex + 1,
          score: allUsers[userIndex].bestScore,
          totalPlayers: allUsers.length,
        };
      }
    }

    return NextResponse.json({
      success: true,
      leaderboard: leaderboardWithRank,
      userRank,
      period,
    });
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    return NextResponse.json(
      { error: 'Failed to fetch leaderboard' },
      { status: 500 }
    );
  }
}
