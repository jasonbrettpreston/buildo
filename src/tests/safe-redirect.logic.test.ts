// SPEC LINK: docs/specs/00-architecture/13_authentication.md §2, §3.3
//
// WF3 login open redirect (MF-46 plan security seat F1, HIGH). The ?redirect=
// target after sign-in must stay on the site. `/%09/evil.com` decodes to
// `/<TAB>/evil.com`; the WHATWG URL parser strips the tab, so the target
// resolves to `https://evil.com/` and Next's router (isExternalURL) does a
// full navigation there. One shared guard, `safeRedirectPath`, serves both
// callers: src/app/login/page.tsx and src/app/auth/callback/route.ts.
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { safeRedirectPath } from '@/lib/auth/safe-redirect';

const ORIGIN = 'https://buildo.com';

/** The value a caller reads: `new URLSearchParams(search).get('redirect')`. */
function fromQuery(encoded: string): string | null {
  return new URLSearchParams(`redirect=${encoded}`).get('redirect');
}

/** Where the browser lands for a guarded target (the router resolves against location). */
function landing(target: string): URL {
  return new URL(target, `${ORIGIN}/login`);
}

// Attack inputs as they appear in the query string (the caller decodes once).
const ATTACK_QUERIES = [
  '/%09/evil.com',
  '/%0a/evil.com',
  '/%0d/evil.com',
  '/%0A/evil.com',
  '/%00/evil.com',
  '/%7f/evil.com',
  '%09//evil.com',
  '/%09%09/evil.com',
  '/%20%09/evil.com',
  '//evil.com',
  '/%5Cevil.com',
  '/%5cevil.com',
  '/%2F%2Fevil.com',
  '/%2f%2fevil.com',
  '%2f%2fevil.com',
  '%2F%2Fevil.com',
  'https://evil.com',
  'HTTPS://EVIL.COM',
  'https:evil.com',
  'javascript:alert(1)',
  '%20//evil.com',
  '/%252F%252Fevil.com',
  '/%2509/evil.com',
  '/%255Cevil.com',
];

// Attack inputs as already-decoded values handed to the guard.
const ATTACK_VALUES = [
  '/\t/evil.com',
  '/\n/evil.com',
  '/\r/evil.com',
  '/\t\t/evil.com',
  '\t//evil.com',
  '/ \t/evil.com',
  '//evil.com',
  '//EVIL.com',
  '/\\evil.com',
  '/\\/evil.com',
  '\\\\evil.com',
  'https://evil.com',
  'HtTpS://evil.com',
  ' https://evil.com',
  ' //evil.com',
  '/%2F%2Fevil.com',
  '/%2f/evil.com',
  '/%5Cevil.com',
  '/%09/evil.com',
  '/%0a/evil.com',
  '/%E0%A4%A',
  '',
];

describe('safeRedirectPath: attack inputs fall back to /dashboard (RED before the fix)', () => {
  it.each(ATTACK_QUERIES)('query %s', (q) => {
    const out = safeRedirectPath(fromQuery(q));
    expect(out).toBe('/dashboard');
    expect(landing(out).origin).toBe(ORIGIN);
  });

  it.each(ATTACK_VALUES)('value %j', (v) => {
    const out = safeRedirectPath(v);
    expect(out).toBe('/dashboard');
    expect(landing(out).origin).toBe(ORIGIN);
  });

  it('null and undefined fall back', () => {
    expect(safeRedirectPath(null)).toBe('/dashboard');
    expect(safeRedirectPath(undefined)).toBe('/dashboard');
  });
});

// The middleware sets ?redirect=<pathname> (src/middleware.ts:126,144);
// these internal targets must come back byte-identical, as before the fix.
const VALID = [
  '/',
  '/dashboard',
  '/admin',
  '/admin/lead-feed/inspector',
  '/permits/24%20101234--01',
  '/permits/24 101234--01',
  '/search?q=main%20st&page=2',
  '/search?next=//not-a-host',
  '/map#zoom=14',
  '/onboarding/trade',
  '/a/b/c/',
  '/caf%C3%A9',
  '/café',
  '/%7Euser',
  '/.well-known/x',
  '/-/x',
  '/a//b',
  '/a?x=1&y=%2F%2F',
];

describe('safeRedirectPath: valid internal paths are unchanged', () => {
  it.each(VALID)('%j', (p) => {
    expect(safeRedirectPath(p)).toBe(p);
    expect(landing(p).origin).toBe(ORIGIN);
  });

  it.each(VALID)('%j through the query round trip', (p) => {
    const qs = new URLSearchParams({ redirect: p }).toString().slice('redirect='.length);
    expect(safeRedirectPath(fromQuery(qs))).toBe(p);
  });
});

// ---------------------------------------------------------------------------
// The OAuth callback uses the same guard (one guard for every caller).
// ---------------------------------------------------------------------------
const mockExchange = vi.fn();
vi.mock('@/lib/supabase/server', () => ({
  createClient: vi.fn(async () => ({ auth: { exchangeCodeForSession: mockExchange } })),
}));
vi.mock('@/lib/logger', () => ({ logError: vi.fn(), logWarn: vi.fn(), logInfo: vi.fn() }));

async function callbackLocation(redirectQuery: string | null): Promise<string | null> {
  const { NextRequest } = await import('next/server');
  const { GET } = await import('@/app/auth/callback/route');
  const qs = redirectQuery === null ? 'code=abc' : `code=abc&redirect=${redirectQuery}`;
  const res = await GET(new NextRequest(`${ORIGIN}/auth/callback?${qs}`));
  return res.headers.get('location');
}

describe('auth/callback: redirect param goes through the shared guard', () => {
  beforeEach(() => {
    mockExchange.mockReset();
    mockExchange.mockResolvedValue({ error: null });
  });

  it.each(ATTACK_QUERIES)('query %s lands on /dashboard', async (q) => {
    expect(await callbackLocation(q)).toBe(`${ORIGIN}/dashboard`);
  });

  it.each(VALID)('valid %j is unchanged', async (p) => {
    const qs = new URLSearchParams({ redirect: p }).toString().slice('redirect='.length);
    expect(await callbackLocation(qs)).toBe(new URL(`${ORIGIN}${p}`).href);
  });

  it('no redirect param lands on /dashboard', async () => {
    expect(await callbackLocation(null)).toBe(`${ORIGIN}/dashboard`);
  });

  it('a failed exchange still goes to the login error page', async () => {
    mockExchange.mockResolvedValue({ error: new Error('bad code') });
    expect(await callbackLocation('/dashboard')).toBe(`${ORIGIN}/login?error=oauth_callback_failed`);
  });

  // task-476 commit 1: on the Buildo host the MaxBLD email-link targets change nothing (the expired branch is maxbld.ca only).
  it('task-476: on the Buildo host a failed exchange for a MaxBLD link target still goes to the login error page', async () => {
    mockExchange.mockResolvedValue({ error: new Error('bad code') });
    expect(await callbackLocation(encodeURIComponent('/signup?state=confirmed'))).toBe(`${ORIGIN}/login?error=oauth_callback_failed`);
  });
});

// ---------------------------------------------------------------------------
// task-476 commit 1 (MF-105; PLAN-476-v1 section 3 rows 4 and 5, fold 11; RR-0661 Q1): on maxbld.ca an email link whose code is missing or
// fails to exchange lands on its drawn Link expired page, only when the guarded redirect is EXACTLY one of the email-link targets:
// /signup?state=confirmed (the confirm link) or the old /terms-accept (confirm emails sent before this card) -> /signup?state=expired;
// /set-password (the reset link) -> /reset-password?state=expired. A request carrying an OAuth error param keeps the login error page, so a
// Google failure is never read as Link expired; an unrecognised or crafted redirect keeps it too. The one GoTrue email-link error the branch
// takes is error_code=otp_expired: the local-stack probe (PROBE-RESULTS.md, RR-0664) showed an expired or superseded email link reaches the
// callback with error=access_denied&error_code=otp_expired and no code (deviation D1 in the lane report: fold 11 read every error param as
// OAuth). The tests build their own request with the maxbld.ca host header.
// ---------------------------------------------------------------------------
const MAXBLD = 'https://maxbld.ca';

async function maxbldCallback(params: Record<string, string>): Promise<string | null> {
  const { NextRequest } = await import('next/server');
  const { GET } = await import('@/app/auth/callback/route');
  const qs = new URLSearchParams(params).toString();
  const res = await GET(new NextRequest(`${MAXBLD}/auth/callback?${qs}`, { headers: { host: 'maxbld.ca' } }));
  return res.headers.get('location');
}

describe('task-476: maxbld.ca email links that cannot sign in land on Link expired', () => {
  const FAILED = `${MAXBLD}/login?error=oauth_callback_failed`;
  beforeEach(() => {
    mockExchange.mockReset();
    mockExchange.mockResolvedValue({ error: new Error('code verifier missing') });
  });

  it('a failed exchange for the confirm link goes to /signup?state=expired', async () => {
    expect(await maxbldCallback({ code: 'abc', redirect: '/signup?state=confirmed' })).toBe(`${MAXBLD}/signup?state=expired`);
  });
  it('no code for the reset link goes to /reset-password?state=expired', async () => {
    expect(await maxbldCallback({ redirect: '/set-password' })).toBe(`${MAXBLD}/reset-password?state=expired`);
    expect(mockExchange).not.toHaveBeenCalled();
  });
  it('the old confirm target /terms-accept: success still lands there; failure goes to /signup?state=expired', async () => {
    expect(await maxbldCallback({ code: 'abc', redirect: '/terms-accept' })).toBe(`${MAXBLD}/signup?state=expired`);
    mockExchange.mockResolvedValue({ error: null });
    expect(await maxbldCallback({ code: 'abc', redirect: '/terms-accept' })).toBe(`${MAXBLD}/terms-accept`);
    expect(await maxbldCallback({ code: 'abc', redirect: '/signup?state=confirmed' })).toBe(`${MAXBLD}/signup?state=confirmed`);
  });
  it('GoTrue otp_expired on the confirm link (the probe answer) goes to /signup?state=expired', async () => {
    expect(await maxbldCallback({ redirect: '/signup?state=confirmed', error: 'access_denied', error_code: 'otp_expired', error_description: 'Email link is invalid or has expired' })).toBe(`${MAXBLD}/signup?state=expired`);
    expect(await maxbldCallback({ redirect: '/set-password', error: 'access_denied', error_code: 'otp_expired', error_description: 'Email link is invalid or has expired' })).toBe(`${MAXBLD}/reset-password?state=expired`);
  });
  it('an OAuth error or error_description param keeps the login error page, even on an exact target', async () => {
    expect(await maxbldCallback({ redirect: '/signup?state=confirmed', error: 'access_denied', error_description: 'The user denied the request' })).toBe(FAILED);
    expect(await maxbldCallback({ redirect: '/set-password', error_description: 'server_error' })).toBe(FAILED);
    expect(await maxbldCallback({ code: 'abc', redirect: '/terms-accept', error: 'server_error' })).toBe(FAILED);
  });
  it('a crafted, foreign or unrecognised redirect does not branch', async () => {
    for (const redirect of ['/signup?state=confirmed&x=1', '/signup?state=expired', '//evil.test/signup?state=confirmed', '/account', '/terms-accept?redirect=%2Fparcel-tool', '/set-password?x=1']) {
      expect([redirect, await maxbldCallback({ code: 'abc', redirect })]).toEqual([redirect, FAILED]);
    }
  });
  it('no redirect param and no error param keep today\'s login error page', async () => {
    expect(await maxbldCallback({ code: 'abc' })).toBe(FAILED);
    expect(await maxbldCallback({})).toBe(FAILED);
  });
});
