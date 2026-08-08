'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useSession } from '@/hooks/use-session';

/**
 * Redirects a signed-in user who hasn't completed onboarding to /onboarding.
 * Silent no-op for logged-out visitors and anyone already past onboarding —
 * this only ever fires once per account (server tracks completion, not
 * localStorage, so it survives across devices/browsers).
 */
export function OnboardingGate() {
  const { data: session } = useSession();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!session?.user) {return;}
    if (pathname === '/onboarding') {return;}

    let cancelled = false;
    fetch('/api/onboarding/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && data.completed === false) {
          router.push('/onboarding');
        }
      })
      .catch(() => {
        // best-effort — never block navigation on this check failing
      });

    return () => {
      cancelled = true;
    };
  }, [session?.user, pathname, router]);

  return null;
}
