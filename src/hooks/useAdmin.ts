import { useEffect, useState } from 'react';
import { useSession } from '@/hooks/use-session';

/**
 * Hook to check if the current user has admin access
 * @returns {boolean | null} true if admin, false if not admin, null if loading
 */
export function useAdmin() {
  const { data: session, status } = useSession();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAdminStatus = async () => {
      if (status === 'loading') {
        return;
      }

      if (status === 'unauthenticated') {
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      try {
        // Try to fetch admin metrics to verify admin access
        const response = await fetch('/api/admin/metrics');
        setIsAdmin(response.ok);
      } catch (error) {
        console.error('Error checking admin status:', error);
        setIsAdmin(false);
      } finally {
        setLoading(false);
      }
    };

    checkAdminStatus();
  }, [status]);

  return { isAdmin, loading };
}
