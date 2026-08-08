import { describe, it, expect, vi, beforeEach } from 'vitest';

const insertOne = vi.fn();
const collection = vi.fn(() => ({ insertOne }));

vi.mock('./mongodb', () => ({
  getDatabase: vi.fn(async () => ({ collection })),
}));

import { claimPaymentOrder } from './payment-idempotency';

/**
 * Regression test for the P1 finding: payment capture endpoints previously
 * had no idempotency guard, so a retried/replayed capture call could grant
 * membership or credits twice for one payment. claimPaymentOrder relies on
 * MongoDB's unique index on orderId (see ensure-indexes.ts) to make double
 * granting impossible even under concurrent requests — this test verifies
 * the duplicate-key path is handled correctly (claim fails silently rather
 * than throwing or granting a second time).
 */
describe('claimPaymentOrder', () => {
  beforeEach(() => {
    insertOne.mockReset();
    collection.mockClear();
  });

  it('returns true (claimed) on first insert', async () => {
    insertOne.mockResolvedValueOnce({ insertedId: 'abc' });

    const claimed = await claimPaymentOrder('order-1', {
      userId: 'user-1',
      type: 'credits',
      amount: 9.99,
      currency: 'USD',
    });

    expect(claimed).toBe(true);
    expect(collection).toHaveBeenCalledWith('processedPayments');
  });

  it('returns false (already processed) on a duplicate key error', async () => {
    const duplicateKeyError = Object.assign(new Error('E11000 duplicate key'), { code: 11000 });
    insertOne.mockRejectedValueOnce(duplicateKeyError);

    const claimed = await claimPaymentOrder('order-1', {
      userId: 'user-1',
      type: 'credits',
      amount: 9.99,
      currency: 'USD',
    });

    expect(claimed).toBe(false);
  });

  it('rethrows non-duplicate-key errors instead of silently swallowing them', async () => {
    insertOne.mockRejectedValueOnce(new Error('connection reset'));

    await expect(
      claimPaymentOrder('order-1', { userId: 'user-1', type: 'membership', amount: 1, currency: 'USD' })
    ).rejects.toThrow('connection reset');
  });
});
