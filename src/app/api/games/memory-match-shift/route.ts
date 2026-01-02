import { NextRequest, NextResponse } from 'next/server';
import { getRank, calculatePercentile, type RankName } from '@/lib/rankingSystem';

// This endpoint handles score submission and leaderboard for Memory Match Shift
// In a production environment, this would connect to MongoDB

interface ScoreSubmission {
  score: number;
  level: number;
  correctAnswers: number;
  streak: number;
  playerName?: string;
}

interface PlayerData extends ScoreSubmission {
  id: string;
  timestamp: number;
  rank: RankName;
  longestStreak: number;
}

// In-memory storage (replace with MongoDB in production)
let playerData: PlayerData[] = [];

export async function POST(request: NextRequest) {
  try {
    const body: ScoreSubmission = await request.json();
    
    // Validate submission
    if (typeof body.score !== 'number' || typeof body.level !== 'number' || typeof body.streak !== 'number') {
      return NextResponse.json(
        { error: 'Invalid score submission' },
        { status: 400 }
      );
    }
    
    const playerId = body.playerName || 'Anonymous';
    const rank = getRank(body.score);
    
    // Find existing player or create new entry
    const existingPlayerIndex = playerData.findIndex(p => p.playerName === playerId);
    
    if (existingPlayerIndex >= 0) {
      // Update existing player - only update if new score is better
      const existing = playerData[existingPlayerIndex];
      const newBestScore = Math.max(existing.score, body.score);
      const newRank = getRank(newBestScore);
      
      playerData[existingPlayerIndex] = {
        ...existing,
        score: newBestScore,
        level: body.score > existing.score ? body.level : existing.level,
        correctAnswers: body.score > existing.score ? body.correctAnswers : existing.correctAnswers,
        streak: body.streak, // Current game streak
        timestamp: Date.now(),
        rank: newRank,
        longestStreak: Math.max(existing.longestStreak, body.streak),
        playerName: body.playerName || existing.playerName,
      };
    } else {
      // New player
      playerData.push({
        ...body,
        id: Math.random().toString(36).substring(7),
        timestamp: Date.now(),
        rank,
        longestStreak: body.streak,
      });
    }
    
    // Calculate percentile for this player's streak at their rank
    const playersAtSameRank = playerData.filter(p => p.rank === rank);
    const streaksAtRank = playersAtSameRank.map(p => p.longestStreak);
    const currentPlayer = playerData.find(p => p.playerName === playerId)!;
    const percentile = calculatePercentile(currentPlayer.longestStreak, streaksAtRank);
    
    // Get global rank
    const sortedByScore = [...playerData].sort((a, b) => b.score - a.score);
    const globalRank = sortedByScore.findIndex(p => p.playerName === playerId) + 1;
    
    return NextResponse.json({
      success: true,
      globalRank,
      totalPlayers: playerData.length,
      rank,
      longestStreak: currentPlayer.longestStreak,
      percentile,
      streakImprovement: body.streak > (currentPlayer.longestStreak - body.streak),
    });
  } catch (error) {
    console.error('Error submitting score:', error);
    return NextResponse.json(
      { error: 'Failed to submit score' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const limit = parseInt(searchParams.get('limit') || '10');
    const rankFilter = searchParams.get('rank') as RankName | null;
    
    // Filter by rank if specified
    let filteredData = rankFilter 
      ? playerData.filter(p => p.rank === rankFilter)
      : playerData;
    
    // Sort by score
    const sortedByScore = [...filteredData].sort((a, b) => b.score - a.score);
    
    // Return top scores
    const topScores = sortedByScore.slice(0, limit).map((entry, index) => ({
      rank: index + 1,
      score: entry.score,
      level: entry.level,
      correctAnswers: entry.correctAnswers,
      streak: entry.streak,
      longestStreak: entry.longestStreak,
      playerName: entry.playerName || 'Anonymous',
      playerRank: entry.rank,
    }));
    
    return NextResponse.json({
      leaderboard: topScores,
      totalPlayers: filteredData.length,
    });
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    return NextResponse.json(
      { error: 'Failed to fetch leaderboard' },
      { status: 500 }
    );
  }
}
