import type { ServerSession } from './get-session';

/**
 * Dev-mode mock session returned when AUTH_DISABLED=true.
 * Uses the first user from the database (Don El).
 *
 * This is used by the patched getServerSession wrapper so that
 * API routes that gate on `session?.user?.email` continue to work
 * without a real login.
 */
export const DEV_SESSION: NonNullable<ServerSession> = {
    user: {
        id: '69a51f1cd56f7e00f2599455',
        name: 'Don El',
        email: 'dheard66@gmail.com',
        image: undefined,
    },
    expires: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(),
};

/**
 * Returns true when auth is disabled via environment variable.
 * Strictly gated to NODE_ENV=development so a leaked/misconfigured
 * AUTH_DISABLED=true can never bypass auth in a deployed environment.
 */
export function isAuthDisabled(): boolean {
    return process.env.AUTH_DISABLED === 'true' && process.env.NODE_ENV === 'development';
}
