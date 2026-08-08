import { getDatabase } from './mongodb';

/**
 * Durable, multi-instance-safe rate limiter backed by MongoDB.
 *
 * Replaces the in-memory `Map`-based limiter pattern, which resets per
 * process — meaningless in any deployment with more than one server
 * instance (or any serverless/edge deployment, where a "process" is
 * ephemeral per request). This uses a fixed-window counter document per
 * (scope, identifier, window) with an atomic $inc, and a TTL index so old
 * windows clean themselves up.
 */

let ttlIndexReady: Promise<void> | null = null;

async function ensureTtlIndex(): Promise<void> {
  if (!ttlIndexReady) {
    ttlIndexReady = (async () => {
      const db = await getDatabase();
      await db.collection('rateLimits').createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
    })().catch((error) => {
      ttlIndexReady = null;
      console.error('Failed to ensure rate-limit TTL index:', error);
    });
  }
  await ttlIndexReady;
}

interface RateLimitDoc {
  _id: string;
  count: number;
  expiresAt: Date;
}

export async function checkRateLimit(
  scope: string,
  identifier: string,
  options: { max: number; windowMs: number }
): Promise<{ allowed: boolean; remaining: number }> {
  await ensureTtlIndex();

  const db = await getDatabase();
  const windowStart = Math.floor(Date.now() / options.windowMs) * options.windowMs;
  const key = `${scope}:${identifier}:${windowStart}`;

  const result = await db.collection<RateLimitDoc>('rateLimits').findOneAndUpdate(
    { _id: key },
    {
      $inc: { count: 1 },
      $setOnInsert: { expiresAt: new Date(windowStart + options.windowMs) },
    },
    { upsert: true, returnDocument: 'after' }
  );

  const count = result?.count ?? 1;
  return { allowed: count <= options.max, remaining: Math.max(0, options.max - count) };
}

/** Extracts a best-effort client IP from standard proxy headers. */
export function getClientIp(request: Request): string {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}
