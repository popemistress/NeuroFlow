import type { Db } from 'mongodb';
import { getRank, calculatePercentile } from './rankingSystem';

/**
 * Shared "record a best score, compute rank + percentile" logic backed by
 * the persistent gameUserStats collection (the same collection perilous-path
 * already uses via /api/games/session). Previously color-blind,
 * memory-match-shift, and memory-scrape each kept their own in-process
 * `const playerData: PlayerData[] = []` array instead — scores vanished on
 * every restart/redeploy and were reset independently per server instance
 * in any multi-instance deployment. This makes all games persist the same
 * way and be comparable in one leaderboard/admin view.
 */
export async function recordBestScoreAndRank(
  db: Db,
  params: {
    userId: string;
    userEmail: string;
    userName: string;
    gameId: string;
    score: number;
    extra?: Record<string, unknown>;
  }
) {
  const collection = db.collection('gameUserStats');
  const existing = await collection.findOne({ userId: params.userId, gameId: params.gameId });
  const isNewBest = !existing || params.score > (existing.bestScore ?? 0);

  await collection.updateOne(
    { userId: params.userId, gameId: params.gameId },
    isNewBest
      ? {
          $set: {
            userId: params.userId,
            userEmail: params.userEmail,
            userName: params.userName,
            gameId: params.gameId,
            bestScore: params.score,
            lastPlayed: new Date(),
            ...params.extra,
          },
        }
      : { $set: { lastPlayed: new Date() } },
    { upsert: true }
  );

  const bestScore = isNewBest ? params.score : (existing?.bestScore ?? params.score);
  const rank = getRank(bestScore);

  const allStats = await collection
    .find({ gameId: params.gameId })
    .project({ bestScore: 1 })
    .toArray();
  const scores = allStats.map((s) => s.bestScore as number);
  const percentile = calculatePercentile(bestScore, scores);
  const globalRank = [...scores].sort((a, b) => b - a).filter((s) => s > bestScore).length + 1;

  return { bestScore, rank, percentile, globalRank, totalPlayers: scores.length };
}
