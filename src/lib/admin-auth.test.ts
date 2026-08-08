import { describe, it, expect, vi, beforeEach } from 'vitest';

const findOne = vi.fn();
const collection = vi.fn(() => ({ findOne }));
const getServerSessionSafe = vi.fn();

vi.mock('./mongodb', () => ({
  getDatabase: vi.fn(async () => ({ collection })),
}));
vi.mock('./get-session', () => ({
  getServerSessionSafe: (...args: unknown[]) => getServerSessionSafe(...args),
}));

import { isAdmin } from './admin-auth';

/**
 * Regression test for admin-route authorization: isAdmin() is the last
 * line of defense for every /api/admin/* route (see middleware.ts, which
 * only checks session-cookie presence, not role). It must fail closed —
 * no session, no matching user, or a non-admin role must all return false,
 * never throw in a way that could be misread as "authorized".
 */
describe('isAdmin', () => {
  beforeEach(() => {
    findOne.mockReset();
    getServerSessionSafe.mockReset();
  });

  it('returns false when there is no session', async () => {
    getServerSessionSafe.mockResolvedValueOnce(null);
    expect(await isAdmin()).toBe(false);
  });

  it('returns false when the session has no user email', async () => {
    getServerSessionSafe.mockResolvedValueOnce({ user: {} });
    expect(await isAdmin()).toBe(false);
  });

  it('returns false when the user does not exist in the database', async () => {
    getServerSessionSafe.mockResolvedValueOnce({ user: { email: 'ghost@example.com' } });
    findOne.mockResolvedValueOnce(null);
    expect(await isAdmin()).toBe(false);
  });

  it('returns false when the user exists but role is not admin', async () => {
    getServerSessionSafe.mockResolvedValueOnce({ user: { email: 'user@example.com' } });
    findOne.mockResolvedValueOnce({ email: 'user@example.com', role: 'user' });
    expect(await isAdmin()).toBe(false);
  });

  it('returns true only when the user exists with role admin', async () => {
    getServerSessionSafe.mockResolvedValueOnce({ user: { email: 'admin@example.com' } });
    findOne.mockResolvedValueOnce({ email: 'admin@example.com', role: 'admin' });
    expect(await isAdmin()).toBe(true);
  });

  it('fails closed (returns false) if the database lookup throws', async () => {
    getServerSessionSafe.mockResolvedValueOnce({ user: { email: 'admin@example.com' } });
    findOne.mockRejectedValueOnce(new Error('connection reset'));
    expect(await isAdmin()).toBe(false);
  });
});
