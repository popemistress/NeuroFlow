/**
 * Membership Plans Configuration
 * Define your membership tiers and pricing
 * This file can be safely imported in client components
 */

export const MEMBERSHIP_PLANS = {
  basic: {
    id: 'basic',
    name: 'Basic Membership',
    description: 'Access to basic features',
    price: 9.99,
    currency: 'USD',
    features: [
      'Access to basic content',
      'Community support',
      'Monthly updates',
    ],
  },
  premium: {
    id: 'premium',
    name: 'Premium Membership',
    description: 'Access to all premium features',
    price: 19.99,
    currency: 'USD',
    features: [
      'All Basic features',
      'Priority support',
      'Advanced content',
      'Weekly updates',
      'Exclusive resources',
    ],
  },
  pro: {
    id: 'pro',
    name: 'Pro Membership',
    description: 'Complete access with all benefits',
    price: 49.99,
    currency: 'USD',
    features: [
      'All Premium features',
      '1-on-1 support',
      'Custom solutions',
      'Daily updates',
      'Early access to new features',
      'API access',
    ],
  },
} as const;

export type MembershipPlanId = keyof typeof MEMBERSHIP_PLANS;
