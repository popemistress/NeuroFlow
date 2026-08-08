import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getClientIp, checkRateLimit } from './rate-limit';

// Mock mongodb module
vi.mock('./mongodb', () => {
  const store = new Map<string, { count: number; expiresAt: Date }>();
  return {
    getDatabase: vi.fn().mockResolvedValue({
      collection: () => ({
        createIndex: vi.fn().mockResolvedValue(true),
        findOneAndUpdate: vi.fn().mockImplementation((filter: { _id: string }) => {
          const key = filter._id;
          const current = store.get(key) || { count: 0, expiresAt: new Date() };
          const updated = { count: current.count + 1, expiresAt: new Date() };
          store.set(key, updated);
          return Promise.resolve(updated);
        }),
      }),
    }),
  };
});

describe('rate-limit utility', () => {
  describe('getClientIp', () => {
    it('extracts first IP from x-forwarded-for header', () => {
      const req = new Request('http://localhost', {
        headers: { 'x-forwarded-for': '203.0.113.195, 70.41.3.18, 150.172.238.178' },
      });
      expect(getClientIp(req)).toBe('203.0.113.195');
    });

    it('extracts IP from x-real-ip if x-forwarded-for is missing', () => {
      const req = new Request('http://localhost', {
        headers: { 'x-real-ip': '198.51.100.1' },
      });
      expect(getClientIp(req)).toBe('198.51.100.1');
    });

    it('returns unknown if no IP headers are present', () => {
      const req = new Request('http://localhost');
      expect(getClientIp(req)).toBe('unknown');
    });
  });

  describe('checkRateLimit', () => {
    it('allows requests under the maximum threshold', async () => {
      const res1 = await checkRateLimit('test-scope', 'user-1', { max: 3, windowMs: 60000 });
      expect(res1.allowed).toBe(true);
      expect(res1.remaining).toBe(2);

      const res2 = await checkRateLimit('test-scope', 'user-1', { max: 3, windowMs: 60000 });
      expect(res2.allowed).toBe(true);
      expect(res2.remaining).toBe(1);
    });

    it('blocks requests once max limit is exceeded', async () => {
      await checkRateLimit('test-scope-2', 'user-2', { max: 1, windowMs: 60000 });
      const blocked = await checkRateLimit('test-scope-2', 'user-2', { max: 1, windowMs: 60000 });
      expect(blocked.allowed).toBe(false);
      expect(blocked.remaining).toBe(0);
    });
  });
});
