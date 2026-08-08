import clientPromise from '@/lib/mongodb';
import { USERS_COLLECTION } from '@/models/User';
import { ObjectId } from 'mongodb';

const DAILY_FREE_CREDITS = 15; // Updated to match pricing config (15/day = ~450/month)
const CREDIT_COST_PER_IMAGE = 1;

/**
 * Check if credits need to be reset (daily reset)
 */
function shouldResetCredits(lastReset: Date): boolean {
  const now = new Date();
  const lastResetDate = new Date(lastReset);
  
  // Reset if last reset was on a different day
  return (
    now.getDate() !== lastResetDate.getDate() ||
    now.getMonth() !== lastResetDate.getMonth() ||
    now.getFullYear() !== lastResetDate.getFullYear()
  );
}

/**
 * Initialize or reset user credits
 */
export async function initializeUserCredits(userId: ObjectId) {
  const client = await clientPromise;
  const db = client.db();
  
  const user = await db.collection(USERS_COLLECTION).findOne({ _id: userId });
  
  if (!user) {
    throw new Error('User not found');
  }
  
  // Initialize credits if they don't exist
  if (!user.credits) {
    await db.collection(USERS_COLLECTION).updateOne(
      { _id: userId },
      {
        $set: {
          credits: {
            freeCredits: DAILY_FREE_CREDITS,
            paidCredits: 0,
            lastReset: new Date(),
            totalGenerated: 0,
          },
        },
      }
    );
    return {
      freeCredits: DAILY_FREE_CREDITS,
      paidCredits: 0,
      totalGenerated: 0,
    };
  }
  
  // Check if we need to reset daily credits
  if (shouldResetCredits(user.credits.lastReset)) {
    await db.collection(USERS_COLLECTION).updateOne(
      { _id: userId },
      {
        $set: {
          'credits.freeCredits': DAILY_FREE_CREDITS,
          'credits.lastReset': new Date(),
        },
      }
    );
    return {
      freeCredits: DAILY_FREE_CREDITS,
      paidCredits: user.credits.paidCredits || 0,
      totalGenerated: user.credits.totalGenerated || 0,
    };
  }
  
  return {
    freeCredits: user.credits.freeCredits || 0,
    paidCredits: user.credits.paidCredits || 0,
    totalGenerated: user.credits.totalGenerated || 0,
  };
}

/**
 * Get user's current credit balance
 */
export async function getUserCredits(userId: ObjectId) {
  const client = await clientPromise;
  const db = client.db();
  
  const user = await db.collection(USERS_COLLECTION).findOne({ _id: userId });
  
  if (!user) {
    throw new Error('User not found');
  }
  
  // Initialize credits if they don't exist
  if (!user.credits) {
    return await initializeUserCredits(userId);
  }
  
  // Check if we need to reset daily credits
  if (shouldResetCredits(user.credits.lastReset)) {
    return await initializeUserCredits(userId);
  }
  
  return {
    freeCredits: user.credits.freeCredits || 0,
    paidCredits: user.credits.paidCredits || 0,
    totalGenerated: user.credits.totalGenerated || 0,
  };
}

/**
 * Deduct credits from user account
 * Deducts from free credits first, then paid credits.
 *
 * Atomic by construction: the match filter's $expr only matches a document
 * that currently has enough combined credits, and the update pipeline
 * computes the new balances from the document's *live* field values at
 * write time (not a value read earlier in JS). MongoDB evaluates the
 * filter and applies the update as a single atomic operation per document,
 * so two concurrent calls can never both succeed against the same balance
 * (no read-then-write race window, no risk of paidCredits going negative).
 */
export async function deductCredits(userId: ObjectId, amount: number = CREDIT_COST_PER_IMAGE) {
  const client = await clientPromise;
  const db = client.db();

  // Ensure credits exist / daily reset has happened before attempting the
  // atomic deduction below (reset is idempotent, so doing this non-atomically
  // first is safe — it never grants or removes credits, only initializes/resets).
  await getUserCredits(userId);

  const result = await db.collection(USERS_COLLECTION).findOneAndUpdate(
    {
      _id: userId,
      $expr: {
        $gte: [
          { $add: [{ $ifNull: ['$credits.freeCredits', 0] }, { $ifNull: ['$credits.paidCredits', 0] }] },
          amount,
        ],
      },
    },
    [
      {
        $set: {
          'credits.paidCredits': {
            $subtract: [
              '$credits.paidCredits',
              { $max: [{ $subtract: [amount, '$credits.freeCredits'] }, 0] },
            ],
          },
          'credits.freeCredits': {
            $max: [{ $subtract: ['$credits.freeCredits', amount] }, 0],
          },
          'credits.totalGenerated': { $add: [{ $ifNull: ['$credits.totalGenerated', 0] }, 1] },
        },
      },
    ],
    { returnDocument: 'after' }
  );

  if (!result) {
    // Either the user doesn't exist, or (far more likely) they didn't have
    // enough combined credits — the $expr filter above matched nothing.
    const current = await getUserCredits(userId);
    return {
      success: false,
      error: 'Insufficient credits',
      remainingCredits: current.freeCredits + current.paidCredits,
    };
  }

  const newFreeCredits = result.credits.freeCredits;
  const newPaidCredits = result.credits.paidCredits;

  return {
    success: true,
    remainingCredits: newFreeCredits + newPaidCredits,
    freeCredits: newFreeCredits,
    paidCredits: newPaidCredits,
  };
}

/**
 * Refunds a previously-deducted credit back to the user's free-credit pool.
 * Used when a credit is reserved before an AI call and the call then fails
 * (e.g. Ollama request error) — the user shouldn't pay for a generation
 * they never received. Atomic $inc, no read-then-write race.
 */
export async function refundCredits(userId: ObjectId, amount: number = CREDIT_COST_PER_IMAGE) {
  const client = await clientPromise;
  const db = client.db();

  await db.collection(USERS_COLLECTION).updateOne(
    { _id: userId },
    { $inc: { 'credits.freeCredits': amount } }
  );
}

/**
 * Add paid credits to user account
 */
export async function addPaidCredits(userId: ObjectId, amount: number) {
  const client = await clientPromise;
  const db = client.db();
  
  // Initialize credits if they don't exist
  await initializeUserCredits(userId);
  
  // Add paid credits
  await db.collection(USERS_COLLECTION).updateOne(
    { _id: userId },
    {
      $inc: {
        'credits.paidCredits': amount,
      },
    }
  );
  
  const updatedCredits = await getUserCredits(userId);
  return updatedCredits;
}

/**
 * Get credit pricing tiers from pricing config
 */
export async function getCreditPricingTiers() {
  try {
    // In production, this would be cached or loaded from a config file
    const pricingConfig = {
      addons: [
        { id: 'credit_pack_pro', name: 'Pro Pack - 500 Credits', price: 4.99, credits: 500, popular: true },
        { id: 'credit_pack_creator', name: 'Creator Pack - 2,000 Credits', price: 9.99, credits: 2000, popular: false },
        { id: 'credit_pack_business', name: 'Business Pack - 5,000 Credits', price: 19.99, credits: 5000, popular: false },
      ]
    };
    return pricingConfig.addons;
  } catch (error) {
    console.error('Error loading pricing config:', error);
    // Fallback pricing
    return [
      { id: 'credit_pack_pro', name: 'Pro Pack - 500 Credits', price: 4.99, credits: 500, popular: true },
      { id: 'credit_pack_creator', name: 'Creator Pack - 2,000 Credits', price: 9.99, credits: 2000, popular: false },
    ];
  }
}
