import { NextRequest, NextResponse } from 'next/server';
import { getRank, calculatePercentile, type RankName } from '@/lib/rankingSystem';

interface ScoreSubmission {
  score: number;
  accuracy: number;
  averageReactionTime: number;
  difficulty: 'easy' | 'medium' | 'hard';
  playerName?: string;
}

interface PlayerData extends ScoreSubmission {
  id: string;
  timestamp: number;
  rank: RankName;
  bestScore: number;
  bestAccuracy: number;
  fastestReaction: number;
}

// In-memory storage (replace with MongoDB in production)
let playerData: PlayerData[] = [];

export async function POST(request: NextRequest) {
  try {
    const body: ScoreSubmission = await request.json();
    
    // Validate submission
    if (typeof body.score !== 'number' || typeof body.accuracy !== 'number') {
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
      const newBestScore = Math.max(existing.bestScore, body.score);
      const newRank = getRank(newBestScore);
      
      playerData[existingPlayerIndex] = {
        ...existing,
        score: body.score,
        accuracy: body.accuracy,
        averageReactionTime: body.averageReactionTime,
        difficulty: body.difficulty,
        timestamp: Date.now(),
        rank: newRank,
        bestScore: newBestScore,
        bestAccuracy: Math.max(existing.bestAccuracy, body.accuracy),
        fastestReaction: Math.min(existing.fastestReaction, body.averageReactionTime),
        playerName: body.playerName || existing.playerName,
      };
    } else {
      // New player
      playerData.push({
        ...body,
        id: Math.random().toString(36).substring(7),
        timestamp: Date.now(),
        rank,
        bestScore: body.score,
        bestAccuracy: body.accuracy,
        fastestReaction: body.averageReactionTime,
      });
    }
    
    // Calculate percentile
    const playersAtSameRank = playerData.filter(p => p.rank === rank);
    const scoresAtRank = playersAtSameRank.map(p => p.bestScore);
    const currentPlayer = playerData.find(p => p.playerName === playerId)!;
    const percentile = calculatePercentile(currentPlayer.bestScore, scoresAtRank);
    
    // Get global rank
    const sortedByScore = [...playerData].sort((a, b) => b.bestScore - a.bestScore);
    const globalRank = sortedByScore.findIndex(p => p.playerName === playerId) + 1;
    
    return NextResponse.json({
      success: true,
      globalRank,
      totalPlayers: playerData.length,
      rank,
      bestScore: currentPlayer.bestScore,
      bestAccuracy: currentPlayer.bestAccuracy,
      fastestReaction: currentPlayer.fastestReaction,
      percentile,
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
    
    // Sort by best score
    const sortedByScore = [...filteredData].sort((a, b) => b.bestScore - a.bestScore);
    
    // Return top scores
    const topScores = sortedByScore.slice(0, limit).map((entry, index) => ({
      rank: index + 1,
      score: entry.bestScore,
      accuracy: entry.bestAccuracy,
      fastestReaction: entry.fastestReaction,
      difficulty: entry.difficulty,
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
