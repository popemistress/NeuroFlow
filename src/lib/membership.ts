import { ObjectId } from 'mongodb';
import { getDatabase } from './mongodb';
import { IUser, USERS_COLLECTION } from '@/models/User';

/**
 * Membership Management Utilities
 * Functions for managing user memberships and payments
 */

/**
 * Check if user has an active membership
 */
export async function hasActiveMembership(userId: string): Promise<boolean> {
  try {
    const db = await getDatabase();
    const user = await db.collection<IUser>(USERS_COLLECTION).findOne({
      _id: new ObjectId(userId),
    });

    if (!user || !user.membership) {
      return false;
    }

    const { status, endDate } = user.membership;

    // Check if membership is active
    if (status !== 'active') {
      return false;
    }

    // If there's an end date, check if it's still valid
    if (endDate && new Date(endDate) < new Date()) {
      // Membership has expired, update status
      await updateMembershipStatus(userId, 'expired');
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error checking membership:', error);
    return false;
  }
}

/**
 * Get user membership details
 */
export async function getMembershipDetails(userId: string) {
  try {
    const db = await getDatabase();
    const user = await db.collection<IUser>(USERS_COLLECTION).findOne(
      { _id: new ObjectId(userId) },
      { projection: { membership: 1, payments: 1 } }
    );

    return user?.membership || null;
  } catch (error) {
    console.error('Error fetching membership details:', error);
    return null;
  }
}

/**
 * Create or update user membership after successful payment
 */
export async function createMembership(
  userId: string,
  plan: 'basic' | 'premium' | 'pro',
  type: 'one-time' | 'subscription',
  paymentDetails: {
    orderId?: string;
    subscriptionId?: string;
    amount: number;
    currency: string;
  }
) {
  try {
    const db = await getDatabase();
    const now = new Date();

    // Calculate end date for one-time purchases (30 days)
    const endDate = type === 'one-time' 
      ? new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)
      : undefined;

    // Calculate next billing date for subscriptions (30 days)
    const nextBillingDate = type === 'subscription'
      ? new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000)
      : undefined;

    const membership = {
      status: 'active' as const,
      type,
      plan,
      startDate: now,
      endDate,
      autoRenew: type === 'subscription',
      paypalSubscriptionId: paymentDetails.subscriptionId,
      paypalOrderId: paymentDetails.orderId,
      lastPaymentDate: now,
      nextBillingDate,
    };

    const payment = {
      orderId: paymentDetails.orderId || paymentDetails.subscriptionId || '',
      subscriptionId: paymentDetails.subscriptionId,
      amount: paymentDetails.amount,
      currency: paymentDetails.currency,
      status: 'completed' as const,
      type,
      date: now,
    };

    await db.collection<IUser>(USERS_COLLECTION).updateOne(
      { _id: new ObjectId(userId) },
      {
        $set: {
          membership,
          updatedAt: now,
        },
        $push: {
          payments: payment,
        },
      }
    );

    return { success: true, membership };
  } catch (error) {
    console.error('Error creating membership:', error);
    return { success: false, error };
  }
}

/**
 * Update membership status
 */
export async function updateMembershipStatus(
  userId: string,
  status: 'active' | 'inactive' | 'cancelled' | 'expired'
) {
  try {
    const db = await getDatabase();
    await db.collection<IUser>(USERS_COLLECTION).updateOne(
      { _id: new ObjectId(userId) },
      {
        $set: {
          'membership.status': status,
          updatedAt: new Date(),
        },
      }
    );
    return { success: true };
  } catch (error) {
    console.error('Error updating membership status:', error);
    return { success: false, error };
  }
}

/**
 * Cancel user membership
 */
export async function cancelMembership(userId: string) {
  try {
    const db = await getDatabase();
    const user = await db.collection<IUser>(USERS_COLLECTION).findOne({
      _id: new ObjectId(userId),
    });

    if (!user?.membership) {
      return { success: false, error: 'No active membership found' };
    }

    // Update membership status to cancelled
    await db.collection<IUser>(USERS_COLLECTION).updateOne(
      { _id: new ObjectId(userId) },
      {
        $set: {
          'membership.status': 'cancelled',
          'membership.autoRenew': false,
          updatedAt: new Date(),
        },
      }
    );

    return { success: true };
  } catch (error) {
    console.error('Error cancelling membership:', error);
    return { success: false, error };
  }
}

/**
 * Renew subscription membership
 */
export async function renewMembership(
  userId: string,
  paymentDetails: {
    orderId: string;
    amount: number;
    currency: string;
  }
) {
  try {
    const db = await getDatabase();
    const now = new Date();
    const nextBillingDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

    const payment = {
      orderId: paymentDetails.orderId,
      amount: paymentDetails.amount,
      currency: paymentDetails.currency,
      status: 'completed' as const,
      type: 'subscription' as const,
      date: now,
    };

    await db.collection<IUser>(USERS_COLLECTION).updateOne(
      { _id: new ObjectId(userId) },
      {
        $set: {
          'membership.status': 'active',
          'membership.lastPaymentDate': now,
          'membership.nextBillingDate': nextBillingDate,
          updatedAt: now,
        },
        $push: {
          payments: payment,
        },
      }
    );

    return { success: true };
  } catch (error) {
    console.error('Error renewing membership:', error);
    return { success: false, error };
  }
}

/**
 * Get user by PayPal subscription ID
 */
export async function getUserBySubscriptionId(subscriptionId: string) {
  try {
    const db = await getDatabase();
    const user = await db.collection<IUser>(USERS_COLLECTION).findOne({
      'membership.paypalSubscriptionId': subscriptionId,
    });
    return user;
  } catch (error) {
    console.error('Error fetching user by subscription ID:', error);
    return null;
  }
}

/**
 * Get user payment history
 */
export async function getPaymentHistory(userId: string) {
  try {
    const db = await getDatabase();
    const user = await db.collection<IUser>(USERS_COLLECTION).findOne(
      { _id: new ObjectId(userId) },
      { projection: { payments: 1 } }
    );
    return user?.payments || [];
  } catch (error) {
    console.error('Error fetching payment history:', error);
    return [];
  }
}
