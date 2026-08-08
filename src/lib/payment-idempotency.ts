import { getDatabase } from './mongodb';

const DUPLICATE_KEY_ERROR_CODE = 11000;

/**
 * Atomically claims a PayPal order/capture ID so it can only ever be
 * processed (membership granted, credits added) once, even under
 * concurrent or replayed requests. Backed by a unique index on
 * processedPayments.orderId (see ensure-indexes.ts) — the database, not
 * application logic, is what enforces the guarantee.
 *
 * Returns true if this call is the first to claim the order (proceed with
 * granting the purchase), false if it was already claimed (no-op, return
 * success idempotently without re-granting anything).
 */
export async function claimPaymentOrder(
  orderId: string,
  meta: { userId: string; type: 'membership' | 'credits'; amount: number; currency: string }
): Promise<boolean> {
  const db = await getDatabase();
  try {
    await db.collection('processedPayments').insertOne({
      orderId,
      ...meta,
      processedAt: new Date(),
    });
    return true;
  } catch (error: unknown) {
    const mongoError = error as { code?: number };
    if (mongoError.code === DUPLICATE_KEY_ERROR_CODE) {
      return false;
    }
    throw error;
  }
}
