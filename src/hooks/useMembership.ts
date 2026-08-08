'use client';

import { useEffect, useState } from 'react';
import { useSession } from '@/hooks/use-session';

/**
 * Membership Hook
 * Provides easy access to user membership status and details
 */

interface Membership {
  status: 'active' | 'inactive' | 'cancelled' | 'expired';
  type: 'one-time' | 'subscription';
  plan: 'basic' | 'premium' | 'pro';
  startDate: Date;
  endDate?: Date;
  autoRenew: boolean;
  paypalSubscriptionId?: string;
  paypalOrderId?: string;
  lastPaymentDate?: Date;
  nextBillingDate?: Date;
}

interface UseMembershipReturn {
  membership: Membership | null;
  isActive: boolean;
  isLoading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}

export function useMembership(): UseMembershipReturn {
  const { data: session, status } = useSession();
  const [membership, setMembership] = useState<Membership | null>(null);
  const [isActive, setIsActive] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchMembership = async () => {
    if (!session?.user) {
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);

      const response = await fetch('/api/membership/status');
      
      if (!response.ok) {
        throw new Error('Failed to fetch membership status');
      }

      const data = await response.json();
      setMembership(data.membership);
      setIsActive(data.isActive);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setMembership(null);
      setIsActive(false);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (status === 'authenticated') {
      fetchMembership();
    } else if (status === 'unauthenticated') {
      setMembership(null);
      setIsActive(false);
      setIsLoading(false);
    }
  }, [session, status]);

  return {
    membership,
    isActive,
    isLoading,
    error,
    refetch: fetchMembership,
  };
}

/**
 * Helper hook to check if user has a specific membership plan
 */
export function useHasPlan(planId: 'basic' | 'premium' | 'pro'): boolean {
  const { membership, isActive } = useMembership();
  return isActive && membership?.plan === planId;
}

/**
 * Helper hook to check if user has at least a certain plan level
 */
export function useHasMinimumPlan(minPlan: 'basic' | 'premium' | 'pro'): boolean {
  const { membership, isActive } = useMembership();
  
  if (!isActive || !membership) {return false;}

  const planHierarchy = { basic: 1, premium: 2, pro: 3 };
  const userPlanLevel = planHierarchy[membership.plan];
  const minPlanLevel = planHierarchy[minPlan];

  return userPlanLevel >= minPlanLevel;
}
