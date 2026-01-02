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
 * Deducts from free credits first, then paid credits
 */
export async function deductCredits(userId: ObjectId, amount: number = CREDIT_COST_PER_IMAGE) {
  const client = await clientPromise;
  const db = client.db();
  
  // Get current credits (with auto-reset if needed)
  const credits = await getUserCredits(userId);
  
  const totalCredits = credits.freeCredits + credits.paidCredits;
  
  if (totalCredits < amount) {
    return {
      success: false,
      error: 'Insufficient credits',
      remainingCredits: totalCredits,
    };
  }
  
  let newFreeCredits = credits.freeCredits;
  let newPaidCredits = credits.paidCredits;
  
  // Deduct from free credits first
  if (newFreeCredits >= amount) {
    newFreeCredits -= amount;
  } else {
    // Use all free credits and deduct remainder from paid
    const remainder = amount - newFreeCredits;
    newFreeCredits = 0;
    newPaidCredits -= remainder;
  }
  
  // Update database
  await db.collection(USERS_COLLECTION).updateOne(
    { _id: userId },
    {
      $set: {
        'credits.freeCredits': newFreeCredits,
        'credits.paidCredits': newPaidCredits,
      },
      $inc: {
        'credits.totalGenerated': 1,
      },
    }
  );
  
  return {
    success: true,
    remainingCredits: newFreeCredits + newPaidCredits,
    freeCredits: newFreeCredits,
    paidCredits: newPaidCredits,
  };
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
