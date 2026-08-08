/**
 * Ranking System for Memory Match Shift
 * Tracks scores, streaks, and provides percentile comparisons
 */

export interface PlayerStats {
  userId?: string;
  playerName: string;
  highScore: number;
  longestStreak: number;
  gamesPlayed: number;
  totalScore: number;
  averageScore: number;
  rank: string;
  percentile: number;
  lastPlayed: Date;
}

export interface GameSession {
  score: number;
  streak: number;
  level: number;
  correctAnswers: number;
  timestamp: Date;
}

// Rank thresholds based on high score
export const RANK_THRESHOLDS = {
  NOVICE: 0,
  BRONZE: 100,
  SILVER: 300,
  GOLD: 600,
  PLATINUM: 1000,
  DIAMOND: 1500,
  MASTER: 2500,
  GRANDMASTER: 4000,
} as const;

export type RankName = keyof typeof RANK_THRESHOLDS;

/**
 * Determine rank based on high score
 */
export function getRank(highScore: number): RankName {
  if (highScore >= RANK_THRESHOLDS.GRANDMASTER) {return 'GRANDMASTER';}
  if (highScore >= RANK_THRESHOLDS.MASTER) {return 'MASTER';}
  if (highScore >= RANK_THRESHOLDS.DIAMOND) {return 'DIAMOND';}
  if (highScore >= RANK_THRESHOLDS.PLATINUM) {return 'PLATINUM';}
  if (highScore >= RANK_THRESHOLDS.GOLD) {return 'GOLD';}
  if (highScore >= RANK_THRESHOLDS.SILVER) {return 'SILVER';}
  if (highScore >= RANK_THRESHOLDS.BRONZE) {return 'BRONZE';}
  return 'NOVICE';
}

/**
 * Get rank color for UI display
 */
export function getRankColor(rank: RankName): string {
  const colors: Record<RankName, string> = {
    NOVICE: '#94a3b8',      // slate-400
    BRONZE: '#cd7f32',      // bronze
    SILVER: '#c0c0c0',      // silver
    GOLD: '#ffd700',        // gold
    PLATINUM: '#e5e4e2',    // platinum
    DIAMOND: '#b9f2ff',     // diamond blue
    MASTER: '#a855f7',      // purple-500
    GRANDMASTER: '#ec4899', // pink-500
  };
  return colors[rank];
}

/**
 * Get rank icon/emoji
 */
export function getRankIcon(rank: RankName): string {
  const icons: Record<RankName, string> = {
    NOVICE: '🌱',
    BRONZE: '🥉',
    SILVER: '🥈',
    GOLD: '🥇',
    PLATINUM: '💎',
    DIAMOND: '💠',
    MASTER: '👑',
    GRANDMASTER: '🏆',
  };
  return icons[rank];
}

/**
 * Calculate percentile compared to other players at same rank
 */
export function calculatePercentile(
  playerStreak: number,
  allStreaksAtRank: number[]
): number {
  if (allStreaksAtRank.length === 0) {return 100;}
  
  const belowPlayer = allStreaksAtRank.filter(s => s < playerStreak).length;
  const percentile = (belowPlayer / allStreaksAtRank.length) * 100;
  
  return Math.round(percentile);
}

/**
 * Update player stats after a game session
 */
export function updatePlayerStats(
  currentStats: PlayerStats | null,
  session: GameSession,
  playerName: string = 'Anonymous'
): PlayerStats {
  if (!currentStats) {
    // First game
    const rank = getRank(session.score);
    return {
      playerName,
      highScore: session.score,
      longestStreak: session.streak,
      gamesPlayed: 1,
      totalScore: session.score,
      averageScore: session.score,
      rank,
      percentile: 50, // Default for first game
      lastPlayed: session.timestamp,
    };
  }

  // Update existing stats
  const newHighScore = Math.max(currentStats.highScore, session.score);
  const newLongestStreak = Math.max(currentStats.longestStreak, session.streak);
  const newGamesPlayed = currentStats.gamesPlayed + 1;
  const newTotalScore = currentStats.totalScore + session.score;
  const newAverageScore = Math.round(newTotalScore / newGamesPlayed);
  const newRank = getRank(newHighScore);

  return {
    ...currentStats,
    highScore: newHighScore,
    longestStreak: newLongestStreak,
    gamesPlayed: newGamesPlayed,
    totalScore: newTotalScore,
    averageScore: newAverageScore,
    rank: newRank,
    lastPlayed: session.timestamp,
  };
}

/**
 * Get progress to next rank
 */
export function getProgressToNextRank(highScore: number): {
  currentRank: RankName;
  nextRank: RankName | null;
  progress: number;
  pointsNeeded: number;
} {
  const currentRank = getRank(highScore);
  const ranks = Object.keys(RANK_THRESHOLDS) as RankName[];
  const currentIndex = ranks.indexOf(currentRank);
  
  if (currentIndex === ranks.length - 1) {
    // Already at max rank
    return {
      currentRank,
      nextRank: null,
      progress: 100,
      pointsNeeded: 0,
    };
  }

  const nextRank = ranks[currentIndex + 1];
  const currentThreshold = RANK_THRESHOLDS[currentRank];
  const nextThreshold = RANK_THRESHOLDS[nextRank];
  const range = nextThreshold - currentThreshold;
  const progress = ((highScore - currentThreshold) / range) * 100;
  const pointsNeeded = nextThreshold - highScore;

  return {
    currentRank,
    nextRank,
    progress: Math.min(100, Math.max(0, progress)),
    pointsNeeded: Math.max(0, pointsNeeded),
  };
}

/**
 * Format streak comparison message
 */
export function getStreakComparisonMessage(
  playerStreak: number,
  percentile: number,
  rank: RankName
): string {
  if (percentile >= 90) {
    return `🔥 Outstanding! Your streak is better than ${percentile}% of ${rank} players!`;
  } else if (percentile >= 75) {
    return `⭐ Great job! Your streak beats ${percentile}% of ${rank} players!`;
  } else if (percentile >= 50) {
    return `👍 Nice! Your streak is better than ${percentile}% of ${rank} players.`;
  } else if (percentile >= 25) {
    return `📈 Your streak is better than ${percentile}% of ${rank} players. Keep improving!`;
  } else {
    return `💪 Keep practicing! Your streak is better than ${percentile}% of ${rank} players.`;
  }
}

/**
 * Get achievement for reaching milestones
 */
export function checkAchievements(stats: PlayerStats): string[] {
  const achievements: string[] = [];

  // Streak achievements
  if (stats.longestStreak >= 50) {achievements.push('🔥 Streak Master: 50+ streak!');}
  else if (stats.longestStreak >= 30) {achievements.push('🔥 On Fire: 30+ streak!');}
  else if (stats.longestStreak >= 20) {achievements.push('🔥 Hot Streak: 20+ streak!');}
  else if (stats.longestStreak >= 10) {achievements.push('🔥 Streak Started: 10+ streak!');}

  // Score achievements
  if (stats.highScore >= 5000) {achievements.push('💯 Score Legend: 5000+ points!');}
  else if (stats.highScore >= 3000) {achievements.push('💯 High Scorer: 3000+ points!');}
  else if (stats.highScore >= 1000) {achievements.push('💯 Thousand Club: 1000+ points!');}

  // Games played achievements
  if (stats.gamesPlayed >= 100) {achievements.push('🎮 Dedicated: 100+ games!');}
  else if (stats.gamesPlayed >= 50) {achievements.push('🎮 Committed: 50+ games!');}
  else if (stats.gamesPlayed >= 10) {achievements.push('🎮 Getting Started: 10+ games!');}

  // Rank achievements
  if (stats.rank === 'GRANDMASTER') {achievements.push('👑 Grandmaster Achieved!');}
  else if (stats.rank === 'MASTER') {achievements.push('👑 Master Rank!');}
  else if (stats.rank === 'DIAMOND') {achievements.push('💎 Diamond Rank!');}

  return achievements;
}
