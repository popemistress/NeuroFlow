'use client';

import { authClient } from '@/lib/auth-client';

/**
 * Compatibility wrapper matching next-auth's useSession() shape,
 * backed by Better Auth's client session hook.
 */
export function useSession() {
  const { data, isPending } = authClient.useSession();

  return {
    data: data ? { user: data.user, expires: data.session.expiresAt } : null,
    status: isPending ? 'loading' : data ? 'authenticated' : 'unauthenticated',
  } as const;
}

export async function signOut(options?: { callbackUrl?: string }) {
  await authClient.signOut();
  if (options?.callbackUrl && typeof window !== 'undefined') {
    window.location.href = options.callbackUrl;
  }
}
