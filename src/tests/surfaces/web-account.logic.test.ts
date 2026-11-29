// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.7 W8 (A6 for the browser; Manage plan opens the Stripe portal directly),
//            docs/specs/02-web-admin/128_surface_standard_policy.md §4 (dated notes 2026-11-11 and 2026-11-28: a STATIC page reads declared stored
//            values on the server), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (the server formats every value), FE-18, FE-37
//            (declared reads; a failed read leaves its part out), FE-54 (a visible state for every failure), FE-60.
//
// task-468 T6 (MF-52 · McWeb card 8; PLAN-468-v1 section 5 T6; RR-0544 Q2 A "2. a", Q3 B; RR-0547; MORNING-DECISIONS.md:2809, :2830) ·
// src/lib/surfaces/maxbld-account.ts, the reads mocked (no DB):
//   (a) the state of each stored status, of no row, of a deleted profile and of a thrown read; a pending deletion with no date shows Log out alone;
//   (b) the billing rows: none without a stored Stripe customer, for a deleted account or for admin_managed; past_due with no customer shows the
//       banner sentence alone;
//   (c) the Profile: the sign-in email only to its owner; a null, empty or absent email leaves the row and the heading out; the email is never in
//       a logger call; the dev sentinel gives the empty state with no read;
//   (d) the plan name is the plans page's own word for the closed plan key; the count and reset lines are the phone templates filled on the server;
//   (e) the shared-wording lock: every key web_account shares with the phone Account and opening content has the same text; the excluded phone keys
//       are absent; RED (planted) one changed word;
//   (f) the closed code table is total over the six portal codes and SIGN_OUT; SIGN_OUT and a portal code draw the same neutral line, which names
//       neither billing nor sign-out; an unknown ?error= falls to the stored state and is never echoed;
//   (g) every read binds the session uid as its only parameter; the gate: no session to sign-in, no terms to the terms step, both with /account;
//   (h) the declared reads equal the page table's value names; every link is a host-table row with a page; the mount exports force-dynamic and reads
//       the session first; web only; the content file has no http, www, $ or digit.
// Fixtures are inline (the card 7 web-subscribe.logic pattern): src/tests/factories.ts is not on the card's Files line.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const { usage, log, auth } = vi.hoisted(() => ({
  usage: vi.fn(),
  log: { logError: vi.fn(), logInfo: vi.fn(), logWarn: vi.fn() },
  auth: { dev: false, claims: null as null | Record<string, unknown>, throws: false },
}));
vi.mock('@/lib/logger', () => log);
vi.mock('@/lib/db/client', () => ({ pool: { query: vi.fn(() => { throw new Error('no DB in this test'); }) } }));
vi.mock('@/lib/entitlements', async (orig) => ({ ...(await orig<typeof import('@/lib/entitlements')>()), readParcelToolUsage: usage }));
vi.mock('@/lib/auth/route-guard', async (orig) => ({ ...(await orig<typeof import('@/lib/auth/route-guard')>()), isDevMode: () => auth.dev }));
vi.mock('@/lib/supabase/server', () => ({
  createClient: async () => ({ auth: { getClaims: async () => { if (auth.throws) throw new Error('jwks'); return { data: auth.claims ? { claims: auth.claims } : null, error: null }; } } }),
}));

import {
  ACCOUNT_CODE_STATE, ACCOUNT_READS, accountCode, accountRedirect, accountSession, LOGIN_TO_ACCOUNT, readAccount, readSessionEmail, TERMS_TO_ACCOUNT,
} from '@/lib/surfaces/maxbld-account';
import type { ServedPage } from '@/lib/surfaces/maxbld-subscribe';
import { matchMaxbldRoute } from '@/lib/auth/host-policy';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON documents
const ROOT = process.cwd();
const rj = (p: string): Json => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const TABLE = rj('scripts/surfaces/_schema/static-page.json');
const WEB = rj('scripts/surfaces/parcel_product/F06/surfaces/web_account.content.json') as Record<string, string>;
const PHONE = rj('scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_account.content.json') as Record<string, string>;
const OPENING = rj('scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_opening.content.json') as Record<string, string>;
const UID = '11111111-2222-4333-8444-555555555555';
const OTHER = '99999999-2222-4333-8444-555555555555';
// A reserved test domain, joined at run time so no address is ever written into the repo.
const EMAIL = ['owner', 'example.invalid'].join('@');
const ROW = (status: string | null, extra: Json = {}): Json => ({ status, reportsUsed: 4, reportsLimit: 10, reportsLeft: 6, reportsLimitReached: false, resetsOn: '2026-12-09T05:00:00Z', resetsOnDisplay: '9 Dec 2026', ...extra });
const NO_COUNTS = { reportsUsed: null, reportsLimit: null, reportsLeft: null, reportsLimitReached: null, resetsOn: null, resetsOnDisplay: null };
type Profile = { stripe_customer_id: string | null; account_deleted_at: string | null } | null;
/** A db stand-in for the two direct reads of the module: the profile row and the plan key. */
const db = (profile: Profile = { stripe_customer_id: 'cus_1', account_deleted_at: null }, planKey: string | null = 'basic', fail: 'profile' | 'plan' | null = null) => ({
  query: vi.fn(async (sql: string, params: unknown[]) => {
    if (/FROM user_profiles/.test(sql)) {
      if (fail === 'profile') throw new Error('db down');
      return { rows: profile === null ? [] : [profile], rowCount: profile === null ? 0 : 1, params };
    }
    if (/SELECT plan_key FROM entitlements/.test(sql)) {
      if (fail === 'plan') throw new Error('db down');
      return { rows: planKey === null ? [] : [{ plan_key: planKey }], rowCount: 1 };
    }
    throw new Error(`unexpected SQL ${sql}`);
  }),
});
const served = (r: Awaited<ReturnType<typeof readAccount>>): ServedPage => { if ('redirect' in r) throw new Error(`redirect ${r.redirect}`); return r; };
const parts = (p: ServedPage): Json[] => p.page.sections.flatMap((s) => s.parts as Json[]);
const acts = (p: ServedPage): string[] => parts(p).filter((x) => x.role === 'action').map((x) => x.act as string);
const keys = (p: ServedPage): string[] => parts(p).map((x) => x.content as string);
const BILLING = ['manage_plan', 'payment_methods', 'invoices'];

beforeEach(() => {
  vi.clearAllMocks();
  usage.mockResolvedValue(ROW('active'));
  auth.dev = false;
  auth.claims = null;
  auth.throws = false;
});

describe('(a) the state of each stored status, no row, a deleted profile and a thrown read', () => {
  it.each([
    ['trial', 'hit'], ['active', 'hit'], ['admin_managed', 'hit'], ['past_due', 'partial'], ['expired', 'miss'], [null, 'empty'],
    ['cancelled_pending_deletion', 'unauthorized'], ['something_new', 'degraded'],
  ])('status %s reads %s', async (status, state) => {
    usage.mockResolvedValue(status === 'expired' || status === null || status === 'cancelled_pending_deletion' ? { status, ...NO_COUNTS } : ROW(status));
    expect(served(await readAccount(db() as never, UID, EMAIL, undefined)).state).toBe(state);
  });
  it('an active plan whose counts are unreadable reads miss: the plan heading and the billing rows, never "no active plan yet"', async () => {
    usage.mockResolvedValue({ status: 'active', ...NO_COUNTS });
    const p = served(await readAccount(db() as never, UID, EMAIL, undefined));
    expect(p.state).toBe('miss');
    expect(acts(p)).toEqual([...BILLING, 'sign_out']);
    expect(keys(p)).not.toContain('account.no_plan.text');
    expect(keys(p)).not.toContain('account.count');
  });
  it('a deleted profile reads unauthorized whatever the status, with the date line of the phone and Log out only; no billing row, no keep', async () => {
    usage.mockResolvedValue(ROW('active'));
    const p = served(await readAccount(db({ stripe_customer_id: 'cus_1', account_deleted_at: '2026-11-01T12:00:00Z' }) as never, UID, EMAIL, undefined));
    expect(p.state).toBe('unauthorized');
    expect(acts(p)).toEqual(['sign_out']);
    expect(p.values.deleted_line).toBe(OPENING['opening.deleted.text']?.replace('{date}', '1 Dec 2026'));
    expect(JSON.stringify(p.page)).not.toMatch(/keep_account|delete_account|delete_page|"account\.delete"/);
  });
  it('a pending-deletion status with no account_deleted_at: no date sentence, Log out alone', async () => {
    usage.mockResolvedValue({ status: 'cancelled_pending_deletion', ...NO_COUNTS });
    const p = served(await readAccount(db() as never, UID, EMAIL, undefined));
    expect([p.state, p.values.deleted_line, acts(p)]).toEqual(['unauthorized', undefined, ['sign_out']]);
    expect(keys(p)).not.toContain('account.deleted');
  });
  it('a usage read that throws, or a profile read that throws, is degraded: the failed line, Try again and Log out; never a 500, logged', async () => {
    usage.mockRejectedValue(new Error('db down'));
    const a = served(await readAccount(db() as never, UID, EMAIL, undefined));
    expect([a.state, acts(a)]).toEqual(['degraded', ['sign_out']]);
    expect(keys(a)).toEqual(expect.arrayContaining(['account.failed.text', 'account.retry']));
    usage.mockResolvedValue(ROW('active'));
    const b = served(await readAccount(db(undefined, 'basic', 'profile') as never, UID, EMAIL, undefined));
    expect(b.state).toBe('degraded');
    expect(log.logError).toHaveBeenCalled();
  });
  it('a plan key read that throws leaves only the plan name out', async () => {
    const p = served(await readAccount(db(undefined, 'basic', 'plan') as never, UID, EMAIL, undefined));
    expect([p.state, p.values.plan_name, p.values.count_line !== undefined]).toEqual(['hit', undefined, true]);
  });
});

describe('(b) the billing rows', () => {
  it('a stored Stripe customer: Manage plan, Payment methods and Invoices, then Log out', async () => {
    expect(acts(served(await readAccount(db() as never, UID, EMAIL, undefined)))).toEqual([...BILLING, 'sign_out']);
  });
  it.each([
    ['no stored customer', { stripe_customer_id: null, account_deleted_at: null }, 'active'],
    ['no profile row', null, 'active'],
    ['admin_managed', { stripe_customer_id: 'cus_1', account_deleted_at: null }, 'admin_managed'],
    ['a deleted account', { stripe_customer_id: 'cus_1', account_deleted_at: '2026-11-01T12:00:00Z' }, 'active'],
  ])('%s: no billing row', async (_l, profile, status) => {
    usage.mockResolvedValue(ROW(status));
    expect(acts(served(await readAccount(db(profile as Profile) as never, UID, EMAIL, undefined))).filter((a) => BILLING.includes(a))).toEqual([]);
  });
  it('admin_managed shows the plan name and the counts and no added sentence', async () => {
    usage.mockResolvedValue(ROW('admin_managed'));
    const p = served(await readAccount(db(undefined, 'pro') as never, UID, EMAIL, undefined));
    expect([p.state, p.values.plan_name, p.values.count_line]).toEqual(['hit', 'Pro', PHONE['account.plan.used']?.replace('{used}', '4').replace('{limit}', '10')]);
  });
  it('past_due: the payment-failed sentence and its Payment methods button with a customer; without one the sentence alone', async () => {
    usage.mockResolvedValue(ROW('past_due'));
    const a = served(await readAccount(db() as never, UID, EMAIL, undefined));
    expect(a.state).toBe('partial');
    expect(keys(a)).toContain('account.payment_failed');
    expect(acts(a)).toEqual(['payment_methods', 'manage_plan', 'invoices', 'sign_out']);
    const b = served(await readAccount(db({ stripe_customer_id: null, account_deleted_at: null }) as never, UID, EMAIL, undefined));
    expect(keys(b)).toContain('account.payment_failed');
    expect(acts(b)).toEqual(['sign_out']);
  });
});

describe('(c) the Profile: the sign-in email', () => {
  it('the email shows on the Profile row of its owner', async () => {
    const p = served(await readAccount(db() as never, UID, EMAIL, undefined));
    expect(p.values.email).toBe(EMAIL);
    expect(keys(p)).toEqual(expect.arrayContaining(['account.profile_heading', 'account.email']));
  });
  it('a null email leaves the row and the Profile heading out', async () => {
    const p = served(await readAccount(db() as never, UID, null, undefined));
    expect(keys(p)).not.toContain('account.email');
    expect(keys(p)).not.toContain('account.profile_heading');
    expect(p.page.sections.map((s) => s.id)).not.toContain('profile');
  });
  it('readSessionEmail: the verified claim only; absent, empty, not a string, a phone sign-in, a throw or dev mode give null', async () => {
    auth.claims = { sub: UID, email: EMAIL };
    expect(await readSessionEmail()).toBe(EMAIL);
    for (const c of [{ sub: UID }, { sub: UID, email: '' }, { sub: UID, email: '   ' }, { sub: UID, email: 7 }, { sub: UID, phone: '+15550000000' }, null]) {
      auth.claims = c as Record<string, unknown> | null;
      expect(await readSessionEmail()).toBeNull();
    }
    auth.claims = { sub: UID, email: EMAIL };
    auth.throws = true;
    expect(await readSessionEmail()).toBeNull();
    auth.throws = false;
    auth.dev = true;
    expect(await readSessionEmail()).toBeNull();
  });
  it('the email is never in a logger call (a planted email, every logger call searched, a failing read included)', async () => {
    await readAccount(db(undefined, 'basic', 'plan') as never, UID, EMAIL, 'SIGN_OUT');
    usage.mockRejectedValue(new Error(`failed for ${EMAIL}`));
    await readAccount(db() as never, UID, EMAIL, undefined);
    auth.claims = { sub: UID, email: EMAIL };
    auth.throws = true;
    await readSessionEmail();
    const calls = JSON.stringify([...log.logError.mock.calls, ...log.logInfo.mock.calls, ...log.logWarn.mock.calls].map((c) => c.map((x) => (x instanceof Error ? 'Error' : x))));
    expect(calls).not.toContain(EMAIL);
    expect(log.logError).toHaveBeenCalled();
  });
  it('the dev sentinel (not a uuid) is the empty state with no read', async () => {
    const d = db();
    const p = served(await readAccount(d as never, 'dev-user', null, undefined));
    expect(p.state).toBe('empty');
    expect(d.query).not.toHaveBeenCalled();
    expect(usage).not.toHaveBeenCalled();
  });
  it('one user never sees another: the values come from the reads of the uid passed, the email from the caller', async () => {
    const d = db();
    await readAccount(d as never, OTHER, null, undefined);
    expect(usage).toHaveBeenCalledWith(d, OTHER);
    for (const c of d.query.mock.calls) expect(c[1]).toEqual([OTHER]);
  });
});

describe('(d) the plan name and the two count lines', () => {
  it('the plan name is the plans page word for the closed plan key; no other key gives a name; no capital typed in code', async () => {
    const plans = rj('scripts/surfaces/parcel_product/F06/surfaces/web_plans.content.json') as Record<string, string>;
    expect(served(await readAccount(db(undefined, 'basic') as never, UID, EMAIL, undefined)).values.plan_name).toBe(plans['plans.basic.name']);
    expect(served(await readAccount(db(undefined, 'pro') as never, UID, EMAIL, undefined)).values.plan_name).toBe(plans['plans.pro.name']);
    for (const k of ['enterprise', null, 'BASIC', '__proto__']) expect(served(await readAccount(db(undefined, k) as never, UID, EMAIL, undefined)).values.plan_name).toBeUndefined();
    const src = fs.readFileSync(path.join(ROOT, 'src/lib/surfaces/maxbld-account.ts'), 'utf8');
    expect(src).not.toMatch(/['"`](Basic|Pro)['"`]|toUpperCase|charAt\(0\)/);
  });
  it('the count line equals the phone template filled with the same numbers; the reset line the phone reset template', async () => {
    usage.mockResolvedValue(ROW('trial', { reportsUsed: 1234, reportsLimit: 2500 }));
    const p = served(await readAccount(db() as never, UID, EMAIL, undefined));
    expect(p.values.count_line).toBe(PHONE['account.plan.used']?.replace('{used}', '1,234').replace('{limit}', '2,500'));
    expect(p.values.reset_line).toBe(PHONE['account.plan.resets']?.replace('{date}', '9 Dec 2026'));
  });
  it('no reset date: the reset line is left out; the count line stays', async () => {
    usage.mockResolvedValue(ROW('active', { resetsOnDisplay: null }));
    const p = served(await readAccount(db() as never, UID, EMAIL, undefined));
    expect([p.values.reset_line, keys(p).includes('account.reset'), keys(p).includes('account.count')]).toEqual([undefined, false, true]);
  });
  it('no word is typed in the module: every display string comes from a content file', () => {
    const src = fs.readFileSync(path.join(ROOT, 'src/lib/surfaces/maxbld-account.ts'), 'utf8').replace(/\/\/.*$|\/\*[\s\S]*?\*\//gm, '');
    expect(src).not.toMatch(/['"`][A-Z][a-z]+ [a-z]+ [a-z]+/);
    expect(src).not.toMatch(/reports used|resets on|set to be deleted/);
  });
});

describe('(e) the shared-wording lock and the excluded phone keys', () => {
  const sharedProblems = (web: Record<string, string>): string[] => {
    const phone = { ...PHONE, ...OPENING };
    return Object.keys(web).filter((k) => Object.hasOwn(phone, k) && phone[k] !== web[k]).map((k) => `${k}: "${web[k]}" is not the phone's "${phone[k]}"`);
  };
  it('every key web_account shares with the phone Account and opening has the same text, and the shared set is the ruled one', () => {
    expect(sharedProblems(WEB)).toEqual([]);
    expect(Object.keys(WEB).filter((k) => Object.hasOwn(PHONE, k) || Object.hasOwn(OPENING, k)).sort()).toEqual(
      ['account.failed.text', 'account.no_plan.text', 'account.retry', 'account.sign_out', 'account.title'],
    );
  });
  it('RED (planted): one changed word is caught', () => {
    expect(sharedProblems({ ...WEB, 'account.sign_out': 'Sign out' })).toEqual(['account.sign_out: "Sign out" is not the phone\'s "Log out"']);
  });
  it('the excluded phone keys are absent (delete, the delete page, back, "managed on the web")', () => {
    expect(Object.keys(WEB).filter((k) => k === 'account.delete' || k.startsWith('account.delete_page.') || k === 'account.back' || k === 'account.plan.managed')).toEqual([]);
    expect(Object.values(WEB).join('\n')).not.toMatch(/managed on the web|Delete account|Keep my account/);
  });
  it('the content file has no http, www, $ or digit (the shared footer keeps the ruled legal line L-R3, pinned in static-page.logic T3)', () => {
    expect(Object.entries(WEB).filter(([k, v]) => !k.startsWith('footer.') && /http|www|\$|\d/.test(v))).toEqual([]);
  });
});

describe('(f) the closed code table and the neutral line', () => {
  const CODES = ['NOT_SIGNED_IN', 'ACCOUNT_PENDING_DELETION', 'NO_CUSTOMER', 'STRIPE_NOT_CONFIGURED', 'PORTAL_NOT_CONFIGURED', 'UNEXPECTED'];
  /** The six codes of the PortalErrorCode union, read from its source (one home, parcel-checkout.ts). */
  const unionCodes = (): string[] => {
    const src = fs.readFileSync(path.join(ROOT, 'src/lib/stripe/parcel-checkout.ts'), 'utf8');
    const block = /export type PortalErrorCode =([\s\S]*?);/.exec(src)?.[1] ?? '';
    return [...block.matchAll(/'([A-Z_]+)'/g)].map((m) => m[1] as string);
  };
  const totalProblems = (table: Record<string, string>): string[] => [...unionCodes(), 'SIGN_OUT'].filter((c) => !Object.hasOwn(table, c)).map((c) => `no state for ${c}`);
  it('the table is total over the six portal codes and SIGN_OUT, with the planned states', () => {
    expect(unionCodes().sort()).toEqual([...CODES].sort());
    expect(totalProblems(ACCOUNT_CODE_STATE)).toEqual([]);
    expect(ACCOUNT_CODE_STATE).toEqual({
      NOT_SIGNED_IN: 'login', ACCOUNT_PENDING_DELETION: 'unauthorized', NO_CUSTOMER: 'error', STRIPE_NOT_CONFIGURED: 'error', PORTAL_NOT_CONFIGURED: 'error', UNEXPECTED: 'error', SIGN_OUT: 'error',
    });
  });
  it('RED (planted): a table with one code dropped is caught', () => {
    const { SIGN_OUT: _drop, ...short } = ACCOUNT_CODE_STATE;
    expect(totalProblems(short)).toEqual(['no state for SIGN_OUT']);
  });
  it('SIGN_OUT and a portal code draw the same neutral line; it names neither billing nor sign-out; Log out is still there', async () => {
    const a = served(await readAccount(db() as never, UID, EMAIL, 'SIGN_OUT'));
    const b = served(await readAccount(db() as never, UID, EMAIL, 'PORTAL_NOT_CONFIGURED'));
    expect([a.state, b.state]).toEqual(['error', 'error']);
    expect(keys(a)).toContain('account.action_failed');
    expect(keys(a)).toEqual(keys(b));
    expect(WEB['account.action_failed']).not.toMatch(/bill|plan|portal|stripe|card|sign|log|out/i);
    expect(acts(a)).toContain('sign_out');
  });
  it('NOT_SIGNED_IN sends to sign-in with /account; ACCOUNT_PENDING_DELETION reads unauthorized', async () => {
    expect(await readAccount(db() as never, UID, EMAIL, 'NOT_SIGNED_IN')).toEqual({ redirect: LOGIN_TO_ACCOUNT });
    expect(served(await readAccount(db() as never, UID, EMAIL, 'ACCOUNT_PENDING_DELETION')).state).toBe('unauthorized');
  });
  it('a code is read only as an exact closed value; anything else falls to the stored state and is never echoed', async () => {
    for (const c of [...CODES, 'SIGN_OUT']) expect(accountCode(c)).toBe(c);
    for (const bad of ['sign_out', 'SIGN_OUT ', '<script>x</script>', 'A'.repeat(5000), ['SIGN_OUT'], undefined, 7, 'toString', '__proto__', 'https://evil.example']) expect(accountCode(bad)).toBeUndefined();
    const p = served(await readAccount(db() as never, UID, EMAIL, '<b>hi</b>'));
    expect(p.state).toBe('hit');
    expect(JSON.stringify(p)).not.toContain('<b>hi</b>');
  });
});

describe('(g) the reads bind the session uid only; the gate', () => {
  it('every direct read binds the uid as its only parameter', async () => {
    const d = db();
    await readAccount(d as never, UID, EMAIL, undefined);
    expect(d.query.mock.calls.length).toBeGreaterThanOrEqual(2);
    for (const c of d.query.mock.calls) expect(c[1]).toEqual([UID]);
    expect(usage).toHaveBeenCalledWith(d, UID);
  });
  it('no session: sign-in with /account; no recorded terms: the terms step with /account; terms recorded: no redirect; dev sentinel: no terms read', async () => {
    const terms = (accepted: boolean) => ({ query: vi.fn(async () => ({ rows: accepted ? [{ tos_accepted_at: '2026-11-01T00:00:00Z' }] : [{ tos_accepted_at: null }] })) });
    expect(await accountRedirect(terms(true) as never, null)).toBe(LOGIN_TO_ACCOUNT);
    expect(await accountRedirect(terms(false) as never, UID)).toBe(TERMS_TO_ACCOUNT);
    expect(await accountRedirect(terms(true) as never, UID)).toBeNull();
    const t = terms(false);
    expect(await accountRedirect(t as never, 'dev-user')).toBeNull();
    expect(t.query).not.toHaveBeenCalled();
    expect([LOGIN_TO_ACCOUNT, TERMS_TO_ACCOUNT]).toEqual(['/login?redirect=/account', '/terms-accept?redirect=/account']);
  });
  it('accountSession: the session uid first (signed out: sign-in with /account), then the terms gate', async () => {
    const accepted = { query: vi.fn(async (_sql: string, _params: unknown[]) => ({ rows: [{ tos_accepted_at: '2026-11-01T00:00:00Z' }] })) };
    auth.claims = null;
    expect(await accountSession(accepted as never)).toEqual({ redirect: LOGIN_TO_ACCOUNT });
    expect(accepted.query).not.toHaveBeenCalled();
    auth.claims = { sub: UID };
    expect(await accountSession(accepted as never)).toEqual({ uid: UID });
    expect(accepted.query.mock.calls[0]?.[1]).toEqual([UID]);
  });
});

describe('(h) the declared reads, the links, the mount, web only', () => {
  const pagesOf = (): Json[] => Object.values(TABLE.pages.web_account as Json);
  it('ACCOUNT_READS equals the page table value names; the seven planned states', () => {
    const names = [...new Set(pagesOf().flatMap((p: Json) => p.sections.flatMap((s: Json) => s.parts.filter((x: Json) => x.value).map((x: Json) => x.value as string))))].sort();
    expect(names).toEqual([...ACCOUNT_READS].sort());
    expect(Object.keys(TABLE.pages.web_account).sort()).toEqual(['degraded', 'empty', 'error', 'hit', 'miss', 'partial', 'unauthorized']);
    // task-474 (FE-61, dated 2026-11-29): the page key look is retired; prior pin read each state's look as daylight.
    for (const p of pagesOf()) expect(Object.keys(p)).toEqual(['sections']);
  });
  it('every state draws Log out; no state draws a delete or keep control', () => {
    for (const [st, p] of Object.entries(TABLE.pages.web_account as Json)) {
      const ps = (p as Json).sections.flatMap((s: Json) => s.parts);
      expect([st, ps.filter((x: Json) => x.act === 'sign_out').length]).toEqual([st, 1]);
      expect(JSON.stringify(p)).not.toMatch(/keep_account|delete_account|delete_page|"account\.delete"/);
    }
  });
  it('every link is a maxbld.ca host-table row whose internal page exists', () => {
    const PAGES_ROOT = 'src/app/(maxbld)/parcel-tool';
    const pageExists = (internal: string): boolean => {
      const rel = internal.replace(/^\/parcel-tool/, '');
      return [path.join(ROOT, PAGES_ROOT, rel, 'page.tsx'), path.join(ROOT, PAGES_ROOT, '(static)', rel, 'page.tsx')].some((f) => fs.existsSync(f));
    };
    const hrefs = [...new Set(pagesOf().flatMap((p: Json) => p.sections.flatMap((s: Json) => s.parts.filter((x: Json) => x.href).map((x: Json) => x.href as string))))].sort();
    expect(hrefs).toEqual(['/', '/account', '/help', '/privacy', '/subscribe', '/terms']);
    for (const h of hrefs) {
      const row = matchMaxbldRoute(h);
      expect([h, typeof row?.internal === 'string' && pageExists(row.internal)]).toEqual([h, true]);
    }
  });
  it('the mount exports force-dynamic, reads the session first, then the gate; it passes the four actions', () => {
    const text = fs.readFileSync(path.join(ROOT, 'src/app/(maxbld)/parcel-tool/(static)/account/page.tsx'), 'utf8');
    expect(text).toMatch(/export const dynamic = 'force-dynamic';/);
    // The session and the terms gate come first (accountSession: sessionUid, then accountRedirect), before any read.
    expect(text).toMatch(/const session = await accountSession\(pool\);\n\s*if \('redirect' in session\) redirect\(session\.redirect\);/);
    expect(text.indexOf('accountSession(pool)')).toBeLessThan(text.indexOf('readAccount('));
    expect(text).toMatch(/actions=\{\{ signOut: maxbldSignOutAction, managePlan, paymentMethods, invoices \}\}/);
  });
  it('web only: the descriptor targets the web', () => {
    expect(rj('scripts/surfaces/parcel_product/F06/surfaces/web_account.descriptor.json').identity.platforms).toEqual(['web']);
  });
});
