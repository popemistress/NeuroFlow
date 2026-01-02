import { NextRequest, NextResponse } from 'next/server';
import { getRank, calculatePercentile, type RankName } from '@/lib/rankingSystem';

// This endpoint handles score submission and leaderboard for Memory Scrape
// In a production environment, this would connect to MongoDB

interface ScoreSubmission {
  score: number;
  round: number;
  accuracy: number;
  gridSize: number;
  playerName?: string;
}

interface PlayerData extends ScoreSubmission {
  id: string;
  timestamp: number;
  rank: RankName;
  highestRound: number;
  bestAccuracy: number;
}

// In-memory storage (replace with MongoDB in production)
let playerData: PlayerData[] = [];

export async function POST(request: NextRequest) {
  try {
    const body: ScoreSubmission = await request.json();
    
    // Validate submission
    if (typeof body.score !== 'number' || typeof body.round !== 'number' || typeof body.accuracy !== 'number') {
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
        round: body.score > existing.score ? body.round : existing.round,
        accuracy: body.score > existing.score ? body.accuracy : existing.accuracy,
        gridSize: body.score > existing.score ? body.gridSize : existing.gridSize,
        timestamp: Date.now(),
        rank: newRank,
        highestRound: Math.max(existing.highestRound, body.round),
        bestAccuracy: Math.max(existing.bestAccuracy, body.accuracy),
        playerName: body.playerName || existing.playerName,
      };
    } else {
      // New player
      playerData.push({
        ...body,
        id: Math.random().toString(36).substring(7),
        timestamp: Date.now(),
        rank,
        highestRound: body.round,
        bestAccuracy: body.accuracy,
      });
    }
    
    // Calculate percentile for this player's score at their rank
    const playersAtSameRank = playerData.filter(p => p.rank === rank);
    const scoresAtRank = playersAtSameRank.map(p => p.score);
    const currentPlayer = playerData.find(p => p.playerName === playerId)!;
    const percentile = calculatePercentile(currentPlayer.score, scoresAtRank);
    
    // Get global rank
    const sortedByScore = [...playerData].sort((a, b) => b.score - a.score);
    const globalRank = sortedByScore.findIndex(p => p.playerName === playerId) + 1;
    
    return NextResponse.json({
      success: true,
      globalRank,
      totalPlayers: playerData.length,
      rank,
      highestRound: currentPlayer.highestRound,
      bestAccuracy: currentPlayer.bestAccuracy,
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
    
    // Sort by score
    const sortedByScore = [...filteredData].sort((a, b) => b.score - a.score);
    
    // Return top scores
    const topScores = sortedByScore.slice(0, limit).map((entry, index) => ({
      rank: index + 1,
      score: entry.score,
      round: entry.round,
      accuracy: entry.accuracy,
      gridSize: entry.gridSize,
      highestRound: entry.highestRound,
      bestAccuracy: entry.bestAccuracy,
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
