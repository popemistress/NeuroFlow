import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ObjectId } from 'mongodb';

const { findOne, findOneAndUpdate } = vi.hoisted(() => ({
  findOne: vi.fn(),
  findOneAndUpdate: vi.fn(),
}));

vi.mock('@/lib/mongodb', () => {
  const collection = () => ({ findOne, findOneAndUpdate });
  const db = { collection };
  const client = { db: () => db };
  return { default: Promise.resolve(client) };
});

import { deductCredits } from './credits';

/**
 * Regression test for the P1 finding: deductCredits previously read the
 * balance, computed new values in JS, then wrote them back — a classic
 * TOCTOU race where two concurrent requests could both pass the balance
 * check and double-spend credits. The fix moved the balance check into the
 * MongoDB query itself ($expr in the filter) so the filter+update happen
 * as one atomic operation per document. This test verifies deductCredits
 * builds that atomic filter/pipeline shape rather than reverting to a
 * read-then-write pattern, and handles both outcomes MongoDB can return.
 */
describe('deductCredits', () => {
  const userId = new ObjectId();
  const today = new Date();

  beforeEach(() => {
    findOne.mockReset();
    findOneAndUpdate.mockReset();
    // getUserCredits() path: user already has credits, no reset needed.
    findOne.mockResolvedValue({
      _id: userId,
      credits: { freeCredits: 5, paidCredits: 2, lastReset: today, totalGenerated: 3 },
    });
  });

  it('succeeds and returns new balances when findOneAndUpdate matches (sufficient credits)', async () => {
    findOneAndUpdate.mockResolvedValueOnce({
      credits: { freeCredits: 4, paidCredits: 2, lastReset: today, totalGenerated: 4 },
    });

    const result = await deductCredits(userId, 1);

    expect(result).toEqual({
      success: true,
      remainingCredits: 6,
      freeCredits: 4,
      paidCredits: 2,
    });

    // The filter must gate on combined credits via $expr, not a value read
    // earlier in JS — that's what makes the whole operation atomic.
    const [filter] = findOneAndUpdate.mock.calls[0];
    expect(filter._id).toEqual(userId);
    expect(filter.$expr).toBeDefined();
  });

  it('fails without mutating anything when findOneAndUpdate matches nothing (insufficient credits)', async () => {
    // MongoDB returns null when the filter (including the $expr balance
    // check) matches no document — this is how "insufficient credits" is
    // detected atomically, with no separate read-then-compare in JS.
    findOneAndUpdate.mockResolvedValueOnce(null);

    const result = await deductCredits(userId, 100);

    expect(result.success).toBe(false);
    expect(result).toHaveProperty('error', 'Insufficient credits');
  });
});
