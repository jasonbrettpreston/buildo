// SPEC LINK: docs/specs/00_engineering_standards.md §5.2 (an auth-guarded, externally reachable page has a security test), docs/specs/02-web-admin/126_maxbld_surface_standard.md
//            §11b.7 W8 (the web Account page), docs/specs/00-architecture/13_authentication.md §3.3 (Server Actions) and §3.5 (the middleware is
//            presence-only; each page reads the session itself), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-54, FE-60.
//
// task-468 T10 (MF-52 · McWeb card 8; PLAN-468-v1 section 5 T10 and section 6) · maxbld.ca /account, its Log out and its three billing posts:
//   (a) signed out, at the middleware and again at the page itself (a foreign or expired cookie reads as no session), the visitor goes to sign-in
//       with /account as the return path, and no read runs; the sign-in guard keeps that path;
//   (b) a billing post with no session goes to sign-in with /account; Log out is a post (a Server Action), never a GET address;
//   (c) hostile ?error= values fall to the stored state, are never echoed into the page, its content or its values, and are never a redirect target;
//   (d) one user's email and plan never appear for another: the values come from the reads of the session uid and the session email only;
//   (e) the mount exports force-dynamic (per user, never cached).
// No DB, no Stripe, no network.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { NextRequest } from 'next/server';

const UID = '11111111-2222-4333-8444-555555555555';
const { session, usage, redirect, claims } = vi.hoisted(() => ({
  session: vi.fn<() => Promise<string | null>>(),
  usage: vi.fn(),
  redirect: vi.fn((to: string): never => { throw new Error(`NEXT_REDIRECT ${to}`); }),
  claims: { value: null as null | Record<string, unknown> },
}));
vi.mock('@/lib/supabase/middleware', async () => { const { NextResponse } = await import('next/server'); return { updateSession: vi.fn(async () => NextResponse.next()) }; });
vi.mock('next/navigation', async (orig) => ({ ...(await orig<typeof import('next/navigation')>()), redirect }));
vi.mock('next/cache', () => ({ revalidatePath: vi.fn() }));
vi.mock('@/lib/logger', () => ({ logError: vi.fn(), logInfo: vi.fn(), logWarn: vi.fn() }));
vi.mock('@/lib/auth/require-parcel-tool-page', () => ({ sessionUid: session }));
vi.mock('@/lib/supabase/server', () => ({ createClient: async () => ({ auth: { getClaims: async () => ({ data: claims.value ? { claims: claims.value } : null, error: null }), signOut: vi.fn(async () => ({ error: null })) } }) }));
const dbq = vi.hoisted(() => vi.fn(async (sql: string) => (/tos_accepted_at/.test(sql) ? { rows: [{ tos_accepted_at: '2026-11-01T00:00:00Z' }] }
  : /FROM user_profiles/.test(sql) ? { rows: [{ stripe_customer_id: 'cus_1', account_deleted_at: null }] } : { rows: [{ plan_key: 'basic' }] })));
vi.mock('@/lib/db/client', () => ({ pool: { query: dbq }, query: vi.fn(async () => []), withTransaction: vi.fn() }));
vi.mock('@/lib/entitlements', async (orig) => ({ ...(await orig<typeof import('@/lib/entitlements')>()), readParcelToolUsage: usage }));

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- element props
const ROW = (status: string | null): Json => ({ status, reportsUsed: 4, reportsLimit: 10, reportsLeft: 6, reportsLimitReached: false, resetsOn: null, resetsOnDisplay: '9 Dec 2026' });
const params = (error?: unknown) => ({ searchParams: Promise.resolve(error === undefined ? {} : { error }) as Promise<Record<string, string | string[] | undefined>> });
const accountPage = async () => (await import('@/app/(maxbld)/parcel-tool/(static)/account/page')).default;
const EMAIL_A = ['a', 'example.invalid'].join('@');

beforeEach(() => {
  vi.clearAllMocks();
  session.mockResolvedValue(UID);
  claims.value = { sub: UID, email: EMAIL_A };
  usage.mockResolvedValue(ROW('active'));
});

describe('(a) signed out, at the middleware and at the page', () => {
  it('the middleware sends maxbld.ca /account to /login with /account as the return path', async () => {
    const { middleware } = await import('@/middleware');
    const res = await middleware(new NextRequest('https://maxbld.ca/account', { headers: { host: 'maxbld.ca' } }));
    const loc = new URL(res.headers.get('location') ?? '');
    expect([loc.host, loc.pathname, loc.searchParams.get('redirect')]).toEqual(['maxbld.ca', '/login', '/account']);
  });
  it('the page itself: no session (a foreign or expired cookie reads as none) goes to sign-in with /account; no read runs', async () => {
    session.mockResolvedValue(null);
    const Page = await accountPage();
    await expect(Page(params())).rejects.toThrow('NEXT_REDIRECT /login?redirect=/account');
    expect(usage).not.toHaveBeenCalled();
    expect(dbq).not.toHaveBeenCalled();
  });
  it('the sign-in guard keeps /account as the return path (a host-table row)', async () => {
    const { safeRedirectPath } = await import('@/lib/auth/safe-redirect');
    expect(safeRedirectPath('/account', { maxbld: true })).toBe('/account');
  });
});

describe('(b) the posts', () => {
  it('a billing post with no session goes to sign-in with /account (the real portal lib answers NOT_SIGNED_IN for no uid)', async () => {
    session.mockResolvedValue(null);
    const { managePlan, paymentMethods, invoices } = await import('@/app/(maxbld)/parcel-tool/(static)/account/actions');
    for (const fn of [managePlan, paymentMethods, invoices]) await expect(fn()).rejects.toThrow('NEXT_REDIRECT /login?redirect=/account');
  });
  it("Log out is a Server Action ('use server', a post), and no page or route under maxbld.ca serves a sign-out GET", () => {
    const src = fs.readFileSync(path.join(process.cwd(), 'src/lib/supabase/maxbld-actions.ts'), 'utf8');
    expect(src.split('\n').find((l) => l.trim() !== '')).toBe("'use server';");
    const routes = fs.readFileSync(path.join(process.cwd(), 'src/lib/auth/host-policy.ts'), 'utf8');
    expect(routes).not.toMatch(/path: '\/(logout|sign-out|signout)'/);
  });
});

describe('(c) hostile ?error= values', () => {
  it.each(['<script>alert(1)</script>', 'A'.repeat(5000), 'SIGN%5FOUT', 'SIGN_OUT\nX', 'Sign_Out', ['SIGN_OUT'], 'https://evil.example/', '//evil.example'])('%s falls to the stored state, is not echoed and is not a redirect target', async (bad) => {
    const Page = await accountPage();
    const el = await Page(params(bad));
    const text = JSON.stringify(el);
    expect(text).not.toContain(String(Array.isArray(bad) ? (bad[0] ?? '') : bad).slice(0, 40));
    expect(text).not.toContain('{"content":"account.action_failed"}'); // the stored state, never the error state a closed code would pick
    expect(redirect).not.toHaveBeenCalled();
    expect((el as { props: Json }).props.tree.props.testID).toBe('static-page');
  });
});

describe('(d) one user never sees another', () => {
  it('the values come from the session uid and the session email only', async () => {
    const OTHER = '99999999-2222-4333-8444-555555555555';
    session.mockResolvedValue(OTHER);
    claims.value = { sub: OTHER, email: ['b', 'example.invalid'].join('@') };
    const Page = await accountPage();
    const el = (await Page(params())) as { props: Json };
    expect(JSON.stringify(el.props.values)).not.toContain(EMAIL_A);
    expect(usage).toHaveBeenCalledWith(expect.anything(), OTHER);
    for (const c of dbq.mock.calls as unknown as Array<[string, unknown[]]>) expect(c[1]).toEqual([OTHER]);
  });
});

describe('(e) the mount', () => {
  it('exports force-dynamic', async () => {
    expect((await import('@/app/(maxbld)/parcel-tool/(static)/account/page')).dynamic).toBe('force-dynamic');
  });
});
