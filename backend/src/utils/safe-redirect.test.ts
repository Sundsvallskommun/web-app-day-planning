import { describe, expect, it, vi } from 'vitest';

import { getSafeRedirectUrl } from './safe-redirect';

vi.mock('@/config', () => ({ ORIGIN: 'http://localhost:3000, https://app.example.com' }));

describe('getSafeRedirectUrl', () => {
  it('keeps path, query and hash for an allowed origin', () => {
    expect(getSafeRedirectUrl('https://app.example.com/start?tab=1#top')?.toString()).toBe('https://app.example.com/start?tab=1#top');
  });

  it('accepts every origin in the list', () => {
    expect(getSafeRedirectUrl('http://localhost:3000/')?.origin).toBe('http://localhost:3000');
  });

  it.each([
    ['another host', 'https://evil.example.org/start'],
    ['an allowed host used as userinfo', 'https://app.example.com@evil.example.org/'],
    ['an allowed host as a subdomain prefix', 'https://app.example.com.evil.example.org/'],
    ['another port', 'http://localhost:3001/'],
    ['another scheme on an allowed host', 'http://app.example.com/'],
    ['a non-http scheme', 'javascript:alert(1)'],
    ['a relative path', '/start'],
    ['an empty string', ''],
  ])('rejects %s', (_description, candidate) => {
    expect(getSafeRedirectUrl(candidate)).toBeUndefined();
  });

  it('cannot be steered to another host through the path', () => {
    expect(getSafeRedirectUrl('https://app.example.com//evil.example.org/x')?.toString()).toBe('https://app.example.com//evil.example.org/x');
  });
});
