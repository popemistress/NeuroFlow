import { describe, it, expect, afterEach } from 'vitest';
import { isAuthDisabled } from './dev-session';

// NODE_ENV is typed read-only in @types/node; tests need to vary it.
function setNodeEnv(value: string | undefined) {
  (process.env as Record<string, string | undefined>).NODE_ENV = value;
}

/**
 * Regression test for the P0 finding: AUTH_DISABLED=true previously bypassed
 * every session check regardless of NODE_ENV. isAuthDisabled() must only
 * ever return true when BOTH AUTH_DISABLED=true AND NODE_ENV=development —
 * a leaked/misconfigured AUTH_DISABLED=true in a deployed environment must
 * never authenticate every request as the hardcoded dev user.
 */
describe('isAuthDisabled', () => {
  const originalAuthDisabled = process.env.AUTH_DISABLED;
  const originalNodeEnv = process.env.NODE_ENV;

  afterEach(() => {
    process.env.AUTH_DISABLED = originalAuthDisabled;
    setNodeEnv(originalNodeEnv);
  });

  it('returns true only when AUTH_DISABLED=true and NODE_ENV=development', () => {
    process.env.AUTH_DISABLED = 'true';
    setNodeEnv('development');
    expect(isAuthDisabled()).toBe(true);
  });

  it('returns false when AUTH_DISABLED=true but NODE_ENV=production', () => {
    process.env.AUTH_DISABLED = 'true';
    setNodeEnv('production');
    expect(isAuthDisabled()).toBe(false);
  });

  it('returns false when AUTH_DISABLED=true but NODE_ENV=test', () => {
    process.env.AUTH_DISABLED = 'true';
    setNodeEnv('test');
    expect(isAuthDisabled()).toBe(false);
  });

  it('returns false when AUTH_DISABLED is unset regardless of NODE_ENV', () => {
    delete process.env.AUTH_DISABLED;
    setNodeEnv('development');
    expect(isAuthDisabled()).toBe(false);
  });
});
