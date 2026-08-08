import { getDatabase } from './mongodb';

/**
 * Minimal, self-hosted product analytics and error tracking — no external
 * SaaS, no API keys to configure. Events land in MongoDB (`analyticsEvents`
 * / `errorLogs`) so the admin dashboard can compute real learner-outcome
 * metrics (lessons completed, active learners, revenue) instead of nothing
 * at all, which was the previous state: this app had zero analytics or
 * error tracking of any kind.
 *
 * Both functions are fire-and-forget by design — a tracking failure must
 * never break the user-facing request that triggered it.
 */

export type AnalyticsEventName =
  | 'lesson_completed'
  | 'game_score_submitted'
  | 'palace_created'
  | 'palace_deleted'
  | 'palace_restored'
  | 'ai_generation_used'
  | 'purchase_completed'
  | 'user_registered'
  | 'onboarding_completed';

export function trackEvent(
  name: AnalyticsEventName,
  properties: Record<string, unknown> = {},
  userEmail?: string
): void {
  getDatabase()
    .then((db) =>
      db.collection('analyticsEvents').insertOne({
        name,
        properties,
        userEmail,
        createdAt: new Date(),
      })
    )
    .catch((error) => {
      console.error('Failed to record analytics event:', name, error);
    });
}

export function logError(
  context: string,
  error: unknown,
  meta: Record<string, unknown> = {}
): void {
  const message = error instanceof Error ? error.message : String(error);
  const stack = error instanceof Error ? error.stack : undefined;

  console.error(`[${context}]`, message, meta);

  getDatabase()
    .then((db) =>
      db.collection('errorLogs').insertOne({
        context,
        message,
        stack,
        meta,
        createdAt: new Date(),
      })
    )
    .catch((loggingError) => {
      console.error('Failed to persist error log:', loggingError);
    });
}
