// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.7 W3 (dated note 2026-11-28, MF-86: the plans, success and cancel pages),
//            docs/specs/02-web-admin/128_surface_standard_policy.md §4 (dated note 2026-11-28), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
//            FE-05 (the server formats every value), FE-37 (declared reads; a failed read leaves its part out), FE-54 (a visible state for every
//            failure), FE-59.
//
// task-466 T6 (MF-86 · McWeb card 7; PLAN-466-v1 section 5 T6; RR-0541, MORNING-DECISIONS.md:2791) · src/lib/surfaces/maxbld-subscribe.ts, the reads
// mocked (no DB): (a) the state of each stored status and of no row, on both pages; (b) the closed code table is total over the nine checkout codes
// and the stored status always wins over ?error=; an unknown ?error= falls to the stored state and is never echoed; (c) a read that throws gives
// degraded or miss, never an offer; (d) a missing amount drops its price, per and tax and keeps the box; a plan with no price id loses its box;
// both unset is degraded; (e) the success lines: a trial with no date drops the end-date line, admin_managed drops the next billing date,
// past_due reads the plan-started state; (f) the declared reads equal the page table's value names; every link is a host-table row with a page;
// each mount exports force-dynamic; web only, and no purchase link in the app. RED (planted): one code dropped from the table; a failed read
// falling to the offer.
import { beforeEach, describe, expect, it, vi } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const { usage, limits, priceIds, prices } = vi.hoisted(() => ({ usage: vi.fn(), limits: vi.fn(), priceIds: vi.fn(), prices: vi.fn() }));
vi.mock('@/lib/logger', () => ({ logError: vi.fn(), logInfo: vi.fn(), logWarn: vi.fn() }));
vi.mock('@/lib/entitlements', async (orig) => ({ ...(await orig<typeof import('@/lib/entitlements')>()), readParcelToolUsage: usage, readReportLimits: limits }));
vi.mock('@/lib/stripe/parcel-plans', async (orig) => ({ ...(await orig<typeof import('@/lib/stripe/parcel-plans')>()), readPlanPriceIds: priceIds, readPlanDisplayPrices: prices }));

import { CODE_STATE, checkoutCode, PLANS_READS, plansStateOf, readPlans, readSuccess, SUCCESS_READS, successStateOf, cancelPage, type ServedPage } from '@/lib/surfaces/maxbld-subscribe';
import { matchMaxbldRoute } from '@/lib/auth/host-policy';

type Json = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any -- JSON documents
const ROOT = process.cwd();
const rj = (p: string): Json => JSON.parse(fs.readFileSync(path.join(ROOT, p), 'utf8'));
const TABLE = rj('scripts/surfaces/_schema/static-page.json');
const UID = '11111111-2222-3333-4444-555555555555';
const IDS = { basic: 'price_b1', pro: 'price_p1' };
const ROW = (status: string | null, extra: Json = {}): Json => ({ status, reportsUsed: 0, reportsLimit: 10, reportsLeft: 10, reportsLimitReached: false, resetsOn: '2026-12-11T05:00:00Z', resetsOnDisplay: '11 Dec 2026', ...extra });
/** A db stand-in for the two direct reads of the module: the trial months and the plan key. */
const db = (planKey: string | null = 'basic', months: unknown = 1, fail = false) => ({
  query: vi.fn(async (sql: string) => {
    if (fail) throw new Error('db down');
    if (/FROM logic_variables/.test(sql)) return { rows: [{ variable_value: months }], rowCount: 1 };
    if (/SELECT plan_key FROM entitlements/.test(sql)) return { rows: planKey === null ? [] : [{ plan_key: planKey }], rowCount: 1 };
    throw new Error(`unexpected SQL ${sql}`);
  }),
});
const parts = (p: ServedPage): Json[] => p.page.sections.flatMap((s) => s.parts as Json[]);
const roles = (p: ServedPage, role: string): Json[] => parts(p).filter((x) => x.role === role);
const served = (r: Awaited<ReturnType<typeof readPlans>>): ServedPage => { if ('redirect' in r) throw new Error(`redirect ${r.redirect}`); return r; };

beforeEach(() => {
  vi.clearAllMocks();
  usage.mockResolvedValue(ROW(null));
  limits.mockResolvedValue({ trial: 10, plan: 10, pro: 25 });
  priceIds.mockResolvedValue(IDS);
  prices.mockResolvedValue({ basic: '$9.99', pro: '$14.99' });
});

describe('(a) the state of each stored status and of no row', () => {
  it.each([
    [null, 'empty', 'loading'], ['expired', 'partial', 'miss'], ['trial', 'hit', 'hit'], ['active', 'hit', 'static'], ['past_due', 'hit', 'static'],
    ['admin_managed', 'hit', 'static'], ['cancelled_pending_deletion', 'unauthorized', 'miss'], ['something_new', 'degraded', 'miss'],
  ])('status %s: plans %s, after checkout %s', async (status, plans, success) => {
    expect(plansStateOf(status, undefined, IDS)).toBe(plans);
    expect(successStateOf(status)).toBe(success);
    usage.mockResolvedValue(ROW(status));
    expect(served(await readPlans(db() as never, UID, undefined)).state).toBe(plans);
    expect((await readSuccess(db() as never, UID)).state).toBe(success);
  });
  it('the cancel page is the one static state and reads nothing', () => {
    expect(cancelPage().state).toBe('static');
    expect(usage).not.toHaveBeenCalled();
  });
});

describe('(b) the closed code table; the stored status wins', () => {
  const CODES = ['NOT_SIGNED_IN', 'INVALID_PLAN', 'ACCOUNT_PENDING_DELETION', 'ALREADY_SUBSCRIBED', 'STRIPE_NOT_CONFIGURED', 'STRIPE_PRICE_NOT_CONFIGURED', 'STRIPE_PRICE_NOT_MAPPED', 'TRY_AGAIN', 'UNEXPECTED'];
  /** The nine codes of the CheckoutErrorCode union, read from its source (one home, parcel-checkout.ts:45-54). */
  const unionCodes = (): string[] => {
    const src = fs.readFileSync(path.join(ROOT, 'src/lib/stripe/parcel-checkout.ts'), 'utf8');
    const block = /export type CheckoutErrorCode =([\s\S]*?);/.exec(src)?.[1] ?? '';
    return [...block.matchAll(/'([A-Z_]+)'/g)].map((m) => m[1] as string);
  };
  const totalProblems = (table: Record<string, string>): string[] => unionCodes().filter((c) => !Object.hasOwn(table, c)).map((c) => `no state for ${c}`);
  it('the table is total over the nine codes of CheckoutErrorCode, with the ruled states', () => {
    expect(unionCodes().sort()).toEqual([...CODES].sort());
    expect(totalProblems(CODE_STATE)).toEqual([]);
    expect(CODE_STATE).toEqual({
      NOT_SIGNED_IN: 'login', INVALID_PLAN: 'degraded', ACCOUNT_PENDING_DELETION: 'unauthorized', ALREADY_SUBSCRIBED: 'hit', STRIPE_NOT_CONFIGURED: 'degraded',
      STRIPE_PRICE_NOT_CONFIGURED: 'degraded', STRIPE_PRICE_NOT_MAPPED: 'degraded', TRY_AGAIN: 'error', UNEXPECTED: 'error',
    });
  });
  it('RED (planted): a table with one code dropped is caught', () => {
    const { TRY_AGAIN: _drop, ...short } = CODE_STATE;
    expect(totalProblems(short)).toEqual(['no state for TRY_AGAIN']);
  });
  it('a code is read only as an exact closed value; anything else is undefined and never echoed', () => {
    for (const c of CODES) expect(checkoutCode(c)).toBe(c);
    for (const bad of ['try_again', 'TRY_AGAIN ', '<script>alert(1)</script>', 'A'.repeat(5000), 'TRY%5FAGAIN', 'TRY_AGAIN\nX', ['TRY_AGAIN'], undefined, 7, 'toString', '__proto__']) expect(checkoutCode(bad)).toBeUndefined();
  });
  it('no row: the code picks the state (TRY_AGAIN error, ALREADY_SUBSCRIBED hit, NOT_SIGNED_IN the sign-in redirect); an unknown value falls to the stored state', async () => {
    expect(served(await readPlans(db() as never, UID, 'TRY_AGAIN')).state).toBe('error');
    expect(served(await readPlans(db() as never, UID, 'ALREADY_SUBSCRIBED')).state).toBe('hit');
    expect(served(await readPlans(db() as never, UID, 'STRIPE_PRICE_NOT_MAPPED')).state).toBe('degraded');
    expect(await readPlans(db() as never, UID, 'NOT_SIGNED_IN')).toEqual({ redirect: '/login?redirect=/subscribe' });
    const odd = served(await readPlans(db() as never, UID, '<b>hi</b>'));
    expect(odd.state).toBe('empty');
    expect(JSON.stringify(odd)).not.toContain('<b>hi</b>');
  });
  // task-474 session 15 (dated 2026-11-30; RR-0586 item 2 plans reachable signed out; RR-0594 only /subscribe goes public): signed out (no uid) the plans page is the static state: no status row and no plan key read, ?error= ignored, the trial, allowances,
  // prices and price ids read as for a first plan; both price ids unset is degraded; the header is the Log in link (Small Pages v8 plans.html:262).
  it('signed out: the static state, no status read, ?error= ignored, the first-plan boxes with the Log in header', async () => {
    const d = db();
    for (const code of [undefined, 'TRY_AGAIN', 'NOT_SIGNED_IN', 'ALREADY_SUBSCRIBED']) {
      const p = served(await readPlans(d as never, null, code));
      expect([code, p.state]).toEqual([code, 'static']);
      expect((p.page.sections[0]?.parts ?? []).map((x: Json) => [x.role, x.content, x.href])).toEqual([['wordmark', 'nav.home', '/'], ['nav', 'nav.sign_in', '/login']]);
      expect(roles(p, 'action').map((x) => x.plan)).toEqual(['basic', 'basic', 'pro']);
      expect([p.values.trial_length, p.values.price_basic, p.values.price_pro]).toEqual(['1 month', '$9.99', '$14.99']);
    }
    expect(usage).not.toHaveBeenCalled();
    expect(d.query.mock.calls.some(([sql]) => /entitlements/.test(String(sql)))).toBe(false);
    // Session 15 pair (dated 2026-11-30): signed out, the degraded page also draws Log in, never Account (seen on 3201, where both price ids are unset).
    const logIn = (p: ServedPage): unknown => (p.page.sections[0]?.parts ?? []).map((x: Json) => [x.role, x.content, x.href]);
    priceIds.mockResolvedValue({ basic: '', pro: '' });
    const none = served(await readPlans(db() as never, null, undefined));
    expect([none.state, logIn(none)]).toEqual(['degraded', [['wordmark', 'nav.home', '/'], ['nav', 'nav.sign_in', '/login']]]);
    expect(none.content['nav.sign_in']).toBe('Log in');
    priceIds.mockResolvedValue({ basic: 'price_b1', pro: '' });
    expect(roles(served(await readPlans(db() as never, null, undefined)), 'action').map((x) => x.plan)).toEqual(['basic', 'basic']);
    priceIds.mockRejectedValue(new Error('down'));
    const failed = served(await readPlans(db() as never, null, undefined));
    expect([failed.state, logIn(failed)]).toEqual(['degraded', [['wordmark', 'nav.home', '/'], ['nav', 'nav.sign_in', '/login']]]);
    usage.mockResolvedValue(ROW(null));
    priceIds.mockResolvedValue({ basic: '', pro: '' });
    expect(logIn(served(await readPlans(db() as never, UID, undefined)))).toEqual([['wordmark', 'nav.home', '/'], ['nav', 'nav.account', '/account']]); // signed in keeps Account
  });
  it('a stored plan holder with ?error=ACCOUNT_PENDING_DELETION still reads hit; a stored pending deletion with ?error=TRY_AGAIN still reads unauthorized', async () => {
    usage.mockResolvedValue(ROW('active'));
    expect(served(await readPlans(db() as never, UID, 'ACCOUNT_PENDING_DELETION')).state).toBe('hit');
    usage.mockResolvedValue(ROW('cancelled_pending_deletion'));
    expect(served(await readPlans(db() as never, UID, 'TRY_AGAIN')).state).toBe('unauthorized');
  });
  // task-468 B5 part 2 (MF-52 · McWeb card 8; dated 2026-11-28; PLAN-468-v1 B5, D-93; RR-0541, MORNING-DECISIONS.md:2791, the approved plans mock): the header gains the Account link on every plans page, and the hit page "Go to Account" under "You already have a plan" (plans.html:304).
  // Prior title and pin: '... no link but the footer and header', ['/', '/terms', '/privacy', '/help'].
  it('the hit and unauthorized pages carry no action; their links are the header (MaxBLD, Account), Go to Account on hit, and the footer', async () => {
    usage.mockResolvedValue(ROW('trial'));
    const hit = served(await readPlans(db() as never, UID, undefined));
    expect(roles(hit, 'action')).toEqual([]);
    expect(parts(hit).filter((p) => p.href !== undefined).map((p) => p.href)).toEqual(['/', '/account', '/account', '/terms', '/privacy', '/help']);
    expect(roles(hit, 'link').map((p) => p.content)).toEqual(['hit.account', 'footer.terms', 'footer.privacy', 'footer.help']);
    usage.mockResolvedValue(ROW('cancelled_pending_deletion'));
    const pending = served(await readPlans(db() as never, UID, undefined));
    expect(parts(pending).filter((p) => p.href !== undefined).map((p) => p.href)).toEqual(['/', '/account', '/terms', '/privacy', '/help']);
  });
});

describe('(c) a read that throws: degraded or miss, never an offer', () => {
  const offerProblems = (p: ServedPage): string[] => (roles(p, 'action').length > 0 ? [`${p.surface} ${p.state}: an offer drawn`] : []);
  it('the status read throws: the plans page is degraded and the page after checkout is miss', async () => {
    usage.mockRejectedValue(new Error('db down'));
    const plans = served(await readPlans(db() as never, UID, undefined));
    expect([plans.state, offerProblems(plans)]).toEqual(['degraded', []]);
    expect((await readSuccess(db() as never, UID)).state).toBe('miss');
  });
  it('the price id read throws: degraded, no offer', async () => {
    priceIds.mockRejectedValue(new Error('db down'));
    const p = served(await readPlans(db() as never, UID, undefined));
    expect([p.state, offerProblems(p)]).toEqual(['degraded', []]);
  });
  it('RED (planted): a failed read falling to the offer is caught', () => {
    const fake = { surface: 'web_plans', state: 'empty', page: { sections: [{ kind: 'plans', id: 'boxes', parts: [{ role: 'action', content: 'x.y', plan: 'basic' }] }] }, content: {}, values: {} } as unknown as ServedPage;
    expect(offerProblems(fake)).toEqual(['web_plans empty: an offer drawn']);
  });
  it('the trial months, the allowances and the amounts each failing leave only their own parts out', async () => {
    limits.mockRejectedValue(new Error('limits'));
    prices.mockRejectedValue(new Error('prices'));
    const p = served(await readPlans(db('basic', 99) as never, UID, undefined));
    expect(p.state).toBe('empty');
    expect(roles(p, 'price')).toEqual([]);
    expect(roles(p, 'per')).toEqual([]);
    expect(roles(p, 'tax')).toEqual([]);
    expect(parts(p).filter((x) => x.value !== undefined)).toEqual([]);
    expect(roles(p, 'action').map((x) => x.plan)).toEqual(['basic', 'basic', 'pro']);
  });
});

describe('(d) the boxes: a missing amount, a missing price id', () => {
  const box = (p: ServedPage, name: string): string[] => {
    const all = parts(p);
    const i = all.findIndex((x) => x.content === name);
    if (i < 0) return [];
    const j = all.findIndex((x, k) => k > i && (x.role === 'name' || x.role === 'foot'));
    return all.slice(i, j < 0 ? undefined : j).map((x) => x.role);
  };
  it('both amounts: Basic and Pro each draw name, price, per, tax, tick and action; the values are the server text', async () => {
    const p = served(await readPlans(db() as never, UID, undefined));
    expect(box(p, 'plans.basic.name')).toEqual(['name', 'price', 'per', 'tax', 'tick', 'action']);
    expect(box(p, 'plans.pro.name')).toEqual(['name', 'price', 'per', 'tax', 'tick', 'action']);
    expect([p.values.price_basic, p.values.price_pro, p.values.trial_length, p.values.trial_reports, p.values.pro_reports]).toEqual(['$9.99', '$14.99', '1 month', '10', '25']);
  });
  it('a missing Pro amount drops its price, per and tax together and keeps the box', async () => {
    prices.mockResolvedValue({ basic: '$9.99', pro: null });
    const p = served(await readPlans(db() as never, UID, undefined));
    expect(box(p, 'plans.pro.name')).toEqual(['name', 'tick', 'action']);
    expect(box(p, 'plans.basic.name')).toEqual(['name', 'price', 'per', 'tax', 'tick', 'action']);
  });
  it('a missing Basic amount also drops the trial box line "Then Basic, ..." and keeps the trial box', async () => {
    prices.mockResolvedValue({ basic: null, pro: '$14.99' });
    const p = served(await readPlans(db() as never, UID, undefined));
    // task-474 MF-100 (dated 2026-11-30; station fail on 9f09ffd89; prior pin ['name', 'note', 'tick', 'note', 'action']): 29139c13c (session 16, Small Pages v8
    // plans.html:265, :269) made plans.trial.card a tick and put plans.trial.email after the Then line, so the box is name, note, tick, tick, action, then, email; the
    // roles alone no longer show which note went, so the Then line's absence and the email note's presence are pinned by content.
    expect(box(p, 'plans.trial.name')).toEqual(['name', 'note', 'tick', 'tick', 'action', 'note']);
    expect([parts(p).some((x) => x.content === 'plans.trial.then'), parts(p).some((x) => x.content === 'plans.trial.email')]).toEqual([false, true]);
  });
  it('a plan with no price id loses its whole box (the trial box goes with Basic); both unset is degraded', async () => {
    priceIds.mockResolvedValue({ basic: 'price_b1', pro: '' });
    const p = served(await readPlans(db() as never, UID, undefined));
    expect(box(p, 'plans.pro.name')).toEqual([]);
    expect(roles(p, 'action').map((x) => x.plan)).toEqual(['basic', 'basic']);
    priceIds.mockResolvedValue({ basic: '', pro: 'price_p1' });
    const q = served(await readPlans(db() as never, UID, undefined));
    expect([box(q, 'plans.trial.name'), box(q, 'plans.basic.name'), roles(q, 'action').map((x) => x.plan)]).toEqual([[], [], ['pro']]);
    priceIds.mockResolvedValue({ basic: '', pro: '' });
    expect(served(await readPlans(db() as never, UID, undefined)).state).toBe('degraded');
  });
  it('had a plan before (expired): no trial box, Basic first', async () => {
    usage.mockResolvedValue(ROW('expired'));
    const p = served(await readPlans(db() as never, UID, undefined));
    expect(box(p, 'plans.trial.name')).toEqual([]);
    expect(roles(p, 'name')[0]?.content).toBe('plans.basic.name');
  });
});

describe('(e) the page after checkout', () => {
  it('a trial: the allowance, the end date and the plan amount; the use-the-app line', async () => {
    usage.mockResolvedValue(ROW('trial'));
    const p = await readSuccess(db('basic') as never, UID);
    expect(p.values).toEqual({ reports_limit: '10', period_end: '11 Dec 2026', plan_price: '$9.99' });
    expect(parts(p).map((x) => x.content)).toContain('app.line');
  });
  it('a trial row with no date value drops the end-date line; no amount drops the price line', async () => {
    usage.mockResolvedValue(ROW('trial', { resetsOnDisplay: null }));
    prices.mockResolvedValue({ basic: null, pro: null });
    const p = await readSuccess(db('basic') as never, UID);
    // task-468 B5 part 2 (MF-52 · McWeb card 8; dated 2026-11-28; PLAN-468-v1 B5, D-93; RR-0541, MORNING-DECISIONS.md:2791, the approved plans mock): + nav.account, the header Account link. Prior pin: the list without it.
    // task-474 session 15 (dated 2026-11-30): the one footer draws the legal line first (Small Pages v8 .wfoot: the line, the links, the copyright; the page table's footer order); this pin
    // still had footer.legal after footer.help and was not in the related run of the commit that moved it. Prior pin: ... 'footer.help', 'footer.legal', 'footer.copyright'.
    expect(parts(p).map((x) => x.content)).toEqual(['nav.home', 'nav.account', 'done.mark', 'trial.title', 'trial.reports', 'app.line', 'footer.legal', 'footer.terms', 'footer.privacy', 'footer.help', 'footer.copyright']); // task-474 (dated 2026-11-29, T8): + the © row of the one footer
  });
  it('active: the plan name of the plan box, the allowance and the next billing date', async () => {
    usage.mockResolvedValue(ROW('active', { reportsLimit: 25 }));
    const p = await readSuccess(db('pro') as never, UID);
    expect(p.state).toBe('static');
    expect(p.values).toEqual({ reports_limit: '25', plan_name: 'Pro', next_billing: '11 Dec 2026' });
  });
  it('admin_managed drops the next billing date; past_due reads the plan-started state with no extra copy', async () => {
    usage.mockResolvedValue(ROW('admin_managed'));
    const a = await readSuccess(db('pro') as never, UID);
    expect([a.state, a.values.next_billing]).toEqual(['static', undefined]);
    usage.mockResolvedValue(ROW('past_due'));
    const b = await readSuccess(db('basic') as never, UID);
    expect([b.state, b.values.next_billing, parts(b).length]).toEqual(['static', '11 Dec 2026', parts(a).length + 1]);
  });
  it('a plan key read that throws leaves the plan name and the amount out, never a 500', async () => {
    usage.mockResolvedValue(ROW('active'));
    const p = await readSuccess(db('basic', 1, true) as never, UID);
    expect([p.state, p.values.plan_name]).toEqual(['static', undefined]);
  });
  it('the page reads nothing from the URL: readSuccess takes the db and the uid only', () => {
    expect(readSuccess.length).toBe(2);
  });
});

describe('(f) the declared reads, the links, the mounts, web only', () => {
  const valuesOf = (id: string): string[] => [...new Set(Object.values(TABLE.pages[id] as Json).flatMap((p: Json) => p.sections.flatMap((s: Json) => s.parts.filter((x: Json) => x.value).map((x: Json) => x.value as string))))].sort();
  it('PLANS_READS and SUCCESS_READS equal the page table value names (FE-37: one declaration each side)', () => {
    expect(valuesOf('web_plans')).toEqual([...PLANS_READS].sort());
    expect(valuesOf('web_checkout_success')).toEqual([...SUCCESS_READS].sort());
    expect(valuesOf('web_checkout_cancel')).toEqual([]);
  });
  it('every link of the three pages is a maxbld.ca host-table row whose internal page exists', () => {
    const PAGES_ROOT = 'src/app/(maxbld)/parcel-tool';
    const pageExists = (internal: string): boolean => {
      const rel = internal.replace(/^\/parcel-tool/, '');
      return [path.join(ROOT, PAGES_ROOT, rel, 'page.tsx'), path.join(ROOT, PAGES_ROOT, '(static)', rel, 'page.tsx')].some((f) => fs.existsSync(f));
    };
    const hrefs = [...new Set(['web_plans', 'web_checkout_success', 'web_checkout_cancel'].flatMap((id) => Object.values(TABLE.pages[id] as Json).flatMap((p: Json) => p.sections.flatMap((s: Json) => s.parts.filter((x: Json) => x.href).map((x: Json) => x.href as string)))))].sort();
    // task-468 B5 part 2 (MF-52 · McWeb card 8; dated 2026-11-28; PLAN-468-v1 B5, D-93; RR-0541, MORNING-DECISIONS.md:2791, the approved plans mock): + '/account' (the header Account link and Go to Account). Prior pin: the list without it.
    // task-474 session 15 (dated 2026-11-30) (RR-0586 item 2): + '/login', the signed-out plans header Log in. Prior pin: the list without it.
    expect(hrefs).toEqual(['/', '/#sample', '/account', '/help', '/help#topic=enterprise', '/login', '/privacy', '/subscribe', '/subscribe/success', '/terms']);
    for (const h of hrefs) {
      const row = matchMaxbldRoute(h.replace(/#.*$/, ''));
      expect([h, typeof row?.internal === 'string' && pageExists(row.internal)]).toEqual([h, true]);
    }
  });
  // task-474 session 15 (dated 2026-11-30; RR-0586 item 2 plans reachable signed out; RR-0594 only /subscribe goes public): the plans page reads the session first but no longer redirects signed out (prior list: page.tsx, success/page.tsx, cancel/page.tsx).
  it('each mount exports force-dynamic and reads the session first; the plans page passes no session as null', () => {
    const plans = fs.readFileSync(path.join(ROOT, 'src/app/(maxbld)/parcel-tool/subscribe/page.tsx'), 'utf8');
    expect([/export const dynamic = 'force-dynamic';/.test(plans), /const uid = await sessionUid\(\);/.test(plans), /readPlans\(pool, uid \?\? null, /.test(plans), /if \(!uid\) redirect\(/.test(plans)]).toEqual([true, true, true, false]);
    for (const f of ['success/page.tsx', 'cancel/page.tsx']) {
      const text = fs.readFileSync(path.join(ROOT, 'src/app/(maxbld)/parcel-tool/subscribe', f), 'utf8');
      expect([f, /export const dynamic = 'force-dynamic';/.test(text), /const uid = await sessionUid\(\);\n\s*if \(!uid\) redirect\(/.test(text)]).toEqual([f, true, true]);
    }
  });
  it('web only: no mobile target, and no purchase link or checkout path anywhere in the app', () => {
    for (const id of ['web_plans', 'web_checkout_success', 'web_checkout_cancel']) expect(rj(`scripts/surfaces/parcel_product/F06/surfaces/${id}.descriptor.json`).identity.platforms).toEqual(['web']);
    const walk = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.name === 'node_modules' || e.name.startsWith('.') ? [] : e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
    const hits = [...walk(path.join(ROOT, 'mobile/app')), ...walk(path.join(ROOT, 'mobile/src'))].filter((f) => /\.(tsx?|json)$/.test(f) && /['"`/]subscribe(?:\/success|\/cancel)?['"`?]|checkout\.stripe\.com/.test(fs.readFileSync(f, 'utf8')));
    expect(hits.map((f) => path.relative(ROOT, f))).toEqual([]);
  });
});

// task-468 B5 part 2 (MF-52 · McWeb card 8; dated 2026-11-28; PLAN-468-v1 B5, D-93; RR-0541, MORNING-DECISIONS.md:2791, the approved plans mock): the three rows card 7 left to card 8. Every plans page draws the header Account link; the first-plan and had-a-plan pages draw
// "Cancel any time in Account > Manage plan." after the plans foot (plans.html:269); the ruled hit line replaces "Manage it in Account." (RR-0541 Q3),
// which is not built.
describe('task-468 the Account rows on the plans pages', () => {
  const pagesOf = (id: string): Array<[string, Json]> => Object.entries(TABLE.pages[id] as Json);
  // task-474 session 15 (dated 2026-11-30; RR-0586 item 2 plans reachable signed out; RR-0594 only /subscribe goes public): the signed-out plans state (web_plans static) draws Log in (/login) instead (plans.html:262); prior: every state, Account.
  it('every signed-in state of the three pages draws the header Account link to /account; the signed-out plans page draws Log in', () => {
    for (const id of ['web_plans', 'web_checkout_success', 'web_checkout_cancel']) for (const [st, p] of pagesOf(id)) {
      const top = (p as Json).sections[0];
      const nav = id === 'web_plans' && st === 'static' ? '/login' : '/account';
      expect([id, st, top.kind, top.parts.map((x: Json) => [x.role, x.href])]).toEqual([id, st, 'hero', [['wordmark', '/'], ['nav', nav]]]);
    }
  });
  it('the plans foot carries the cancel line on the first-plan and had-a-plan pages; no page says "Manage it in Account."', async () => {
    for (const st of ['empty', 'partial', 'static']) { // task-474 session 15 (dated 2026-11-30; RR-0586 item 2 plans reachable signed out; RR-0594 only /subscribe goes public): + static
      const foots = (TABLE.pages.web_plans[st] as Json).sections.flatMap((s: Json) => s.parts.filter((x: Json) => x.role === 'foot').map((x: Json) => x.content));
      expect([st, foots]).toEqual([st, ['plans.foot', 'plans.cancel']]);
    }
    const content = rj('scripts/surfaces/parcel_product/F06/surfaces/web_plans.content.json') as Record<string, string>;
    expect([content['plans.cancel'], content['hit.account']]).toEqual(['Cancel any time in Account > Manage plan.', 'Go to Account']);
    expect(Object.values(content).join('\n')).not.toContain('Manage it in Account.');
  });
});
