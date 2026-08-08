import { ObjectId } from 'mongodb';

/**
 * User Model Interface
 * Represents a user in the database with authentication fields
 */
export interface IUser {
  _id?: ObjectId;
  name: string;
  email: string;
  password?: string; // Optional for OAuth users
  image?: string; // Profile picture URL
  provider: 'credentials' | 'google'; // Authentication provider
  googleId?: string; // Google OAuth ID
  emailVerified?: Date;
  role?: 'user' | 'admin'; // User role for admin access
  createdAt: Date;
  updatedAt: Date;
  
  // Membership fields
  membership?: {
    status: 'active' | 'inactive' | 'cancelled' | 'expired';
    type: 'one-time' | 'subscription';
    plan: 'basic' | 'premium' | 'pro'; // Membership tier
    startDate: Date;
    endDate?: Date; // For one-time purchases or trial periods
    autoRenew: boolean;
    paypalSubscriptionId?: string; // For subscription tracking
    paypalOrderId?: string; // For one-time purchase tracking
    lastPaymentDate?: Date;
    nextBillingDate?: Date;
  };
  
  // Payment history
  payments?: Array<{
    orderId: string;
    subscriptionId?: string;
    amount: number;
    currency: string;
    status: 'completed' | 'pending' | 'failed' | 'refunded';
    type: 'one-time' | 'subscription';
    date: Date;
  }>;
  
  // AI Image Generation Credits
  credits?: {
    freeCredits: number; // Daily free credits (resets daily)
    paidCredits: number; // Purchased credits (never expire)
    lastReset: Date; // Last time free credits were reset
    totalGenerated: number; // Total images generated (for analytics)
  };
}

/**
 * Collection name in MongoDB
 */
export const USERS_COLLECTION = 'users';
