import type { Db } from 'mongodb';

/**
 * Creates all indexes the app relies on for correctness (uniqueness) and
 * query performance. Idempotent — safe to call on every cold start.
 * Memoized per-process so it only actually runs once (see mongodb.ts).
 */
export async function ensureIndexes(db: Db): Promise<void> {
  await Promise.all([
    db.collection('users').createIndex({ email: 1 }, { unique: true }),
    db.collection('users').createIndex({ googleId: 1 }, { unique: true, sparse: true }),

    // Idempotency ledger for PayPal captures/webhooks — the unique index is
    // what actually prevents double-crediting under concurrent/replayed
    // requests, not application-level "check then act" logic.
    db.collection('processedPayments').createIndex({ orderId: 1 }, { unique: true }),

    db.collection('gameScores').createIndex({ gameId: 1, score: -1 }),
    db.collection('gameScores').createIndex({ userId: 1, gameId: 1 }),

    db.collection('lesson_progress').createIndex({ email: 1, lessonSlug: 1 }, { unique: true }),
    db.collection('lesson_progress').createIndex({ email: 1 }),

    db.collection('palaces').createIndex({ userId: 1 }),
    db.collection('palace_folders').createIndex({ userId: 1 }),

    // Soft-deleted palaces are purged 30 days after deletion. Sparse-by-nature:
    // TTL indexes ignore documents where the field is absent, so live palaces
    // (no deletedAt) are never touched by this.
    db.collection('palaces').createIndex(
      { deletedAt: 1 },
      { expireAfterSeconds: 30 * 24 * 60 * 60 }
    ),

    // Pre-overwrite snapshots for palace recovery, pruned after the same
    // 30-day window.
    db.collection('palace_history').createIndex({ palaceId: 1, snapshotAt: -1 }),
    db.collection('palace_history').createIndex(
      { snapshotAt: 1 },
      { expireAfterSeconds: 30 * 24 * 60 * 60 }
    ),

    db.collection('analyticsEvents').createIndex({ name: 1, createdAt: -1 }),
    db.collection('analyticsEvents').createIndex({ userEmail: 1, createdAt: -1 }),
    // Keep raw event history bounded — 180 days is enough for the admin
    // dashboard's active-learner/trend metrics without unbounded growth.
    db.collection('analyticsEvents').createIndex(
      { createdAt: 1 },
      { expireAfterSeconds: 180 * 24 * 60 * 60 }
    ),

    db.collection('errorLogs').createIndex({ createdAt: -1 }),
    db.collection('errorLogs').createIndex(
      { createdAt: 1 },
      { expireAfterSeconds: 90 * 24 * 60 * 60 }
    ),
  ]);
}
