import { headers } from 'next/headers';
import { auth } from './auth';
import { DEV_SESSION, isAuthDisabled } from './dev-session';

export type ServerSession = {
  user: {
    id: string;
    email: string;
    name: string;
    image?: string | null;
  };
  expires: string;
} | null;

/**
 * Drop-in replacement for next-auth's getServerSession, backed by Better Auth.
 * When AUTH_DISABLED=true, returns a mock dev session so that
 * API routes never see `null` and can proceed without login.
 *
 * Accepts (and ignores) a legacy `authOptions` argument so call sites
 * written against next-auth's signature don't need to change.
 */
export async function getServerSessionSafe(_legacyAuthOptions?: unknown): Promise<ServerSession> {
  if (isAuthDisabled()) {
    return DEV_SESSION;
  }

  const result = await auth.api.getSession({ headers: await headers() });
  if (!result) {
    return null;
  }

  return {
    user: {
      id: result.user.id,
      email: result.user.email,
      name: result.user.name,
      image: result.user.image,
    },
    expires: result.session.expiresAt.toISOString(),
  };
}
