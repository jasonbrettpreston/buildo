/** @jest-environment node */
// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §0a principle 1 and §11b.2 (one props golden per state per target; refs only; the page
//            structure is rows of the page table), docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.31, fe.57.
//
// task-271 McApp card 2 (PLAN-271-v2 M5, M6, T10; RR-0498 item 3, MORNING-DECISIONS.md:2593; RR-0523 items 4 and 5, :2710; RR-0525, :2718) · the mobile
// golden test of S-073 `mobile_parcel_account` (the Account tab and the Delete account page), the Opening's golden test (openingScreens.golden.test.ts)
// on this surface: the committed goldens equal accountProps(situation) exactly; every input is a golden or a named case; every content key is used by a
// golden; every component is in mapping.mobile.LIST; every Button is 44 px or more; no two siblings share a React key; the quoted lines equal the content;
// the Delete account page's 30 days equal the server's window (src/lib/auth/account-deletion.ts DELETION_WINDOW_DAYS; task-474 D1 moved it there from
// src/app/api/parcels/entitlement/route.ts, dated 2026-11-29, D-98).
import fs from 'node:fs';
import path from 'node:path';
import { ACCOUNT_SLICE, accountData, accountKind, accountProps, type AccountSituation } from '@/components/surfaces/AccountBinding';
import type { PropsNode } from '@/components/surfaces/SearchBinding';

type Json = Record<string, unknown>;
const MOBILE = path.resolve(__dirname, '..');
const REPO = path.resolve(MOBILE, '..');
const rj = (p: string): Json => JSON.parse(fs.readFileSync(p, 'utf8'));
const fixture = rj(path.join(__dirname, 'fixtures/account.situations.json')) as { goldens: Record<string, { state: string; situation: string }>; inputs: Record<string, AccountSituation>; named: string[] };
const goldens = (rj(path.join(__dirname, 'fixtures/surfaces/mobile_parcel_account.goldens.json')).goldens ?? {}) as Record<string, Json>;
const bindings = rj(path.join(REPO, 'scripts/surfaces/_schema/bindings.json')) as { mapping: { mobile: Record<string, string[]> } };
const descriptor = rj(path.join(REPO, 'scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_account.descriptor.json')) as { states: Array<{ name: string; golden: string }> };

const situation = (name: string): AccountSituation => {
  const i = fixture.inputs[name];
  if (!i) throw new Error(`no input ${name}`);
  return i;
};
const isNode = (v: unknown): v is PropsNode => typeof v === 'object' && v !== null && 'component' in v;
const nodes = (t: PropsNode): PropsNode[] => [t, ...t.children.filter(isNode).flatMap(nodes)];
const refs = (v: unknown, kind: string): string[] => {
  if (Array.isArray(v)) return v.flatMap((x) => refs(x, kind));
  if (typeof v !== 'object' || v === null) return [];
  const o = v as Json;
  if (Object.keys(o).length === 1 && kind in o) return [String(o[kind])];
  return Object.values(o).flatMap((x) => refs(x, kind));
};
const ALL = [...Object.values(fixture.goldens).map((g) => g.situation), ...fixture.named];

/** task-523 (the Account commit, C3): the one derived name the page declares, the session email (descriptor deviations). Prior: none. */
const DERIVED = ['email'];
/** The layout rules on one tree: mapped components, keyed children, 44 px Buttons, no derived name the page does not declare (task-523: + email;
 *  prior: none). */
export function accountProblems(t: PropsNode): string[] {
  const out: string[] = [];
  const allowed = bindings.mapping.mobile.LIST!;
  const walk = (n: PropsNode, parent: PropsNode | null): void => {
    const at = String(n.props.key ?? n.props.testID ?? n.component);
    if (!allowed.includes(n.component)) out.push(`${at}: ${n.component} is not in mapping.mobile.LIST`);
    if (parent && n.props.key === undefined) out.push(`${at}: a child node without a key`);
    if (n.component === 'Button' && !String(n.props.className ?? '').split(/\s+/).some((c) => c === 'min-h-[44px]' || c === 'min-h-[48px]')) out.push(`${at}: Button without min-h-[44px] or min-h-[48px]`);
    for (const c of n.children) if (isNode(c)) walk(c, n);
  };
  walk(t, null);
  for (const name of refs(t, 'derived')) if (!DERIVED.includes(name)) out.push(`derived name ${name} is not declared`);
  return out;
}

/** React keys must be unique among siblings (a duplicate key reconciles wrongly on an update): every node's child keys, by parent. */
export function duplicateSiblingKeys(t: PropsNode): string[] {
  const out: string[] = [];
  for (const n of nodes(t)) {
    const keys = n.children.filter(isNode).map((c) => String(c.props.key));
    for (const k of new Set(keys)) if (keys.filter((x) => x === k).length > 1) out.push(`${String(n.props.key ?? n.props.testID ?? n.component)}: key ${k} repeats`);
  }
  return out;
}


describe('mobile_parcel_account goldens (FE-31)', () => {
  const names = Object.keys(goldens);
  it('one committed golden per declared state, each equal to accountProps(situation) exactly', () => {
    expect(names.sort()).toEqual(descriptor.states.map((s) => s.golden).sort());
    expect(names.length).toBe(7);
    for (const n of names) {
      const g = goldens[n] as { situation: string; props: PropsNode; target: string; surface: string; state: string };
      expect([n, g.surface, g.target, g.state, g.situation]).toEqual([n, 'mobile_parcel_account', 'mobile', fixture.goldens[n]!.state, fixture.goldens[n]!.situation]);
      expect(accountProps(situation(g.situation))).toStrictEqual(g.props);
    }
  });
  it('every input is a golden or a named case (both directions)', () => {
    expect(Object.keys(fixture.inputs).filter((k) => !ALL.includes(k))).toEqual([]);
    expect(ALL.filter((k) => !(k in fixture.inputs))).toEqual([]);
  });
  it('every content key is used by a committed golden, and every content ref names a key', () => {
    const used = new Set(Object.values(goldens).flatMap((g) => refs(g.props, 'content')));
    expect(Object.keys(ACCOUNT_SLICE.content).filter((k) => !used.has(k))).toEqual([]);
    expect([...used].filter((k) => !(k in ACCOUNT_SLICE.content))).toEqual([]);
  });
  it('the layout rules hold on every golden and named case; no two siblings share a React key', () => {
    for (const k of ALL) expect([k, accountProblems(accountProps(situation(k)))]).toEqual([k, []]);
    for (const k of ALL) expect([k, duplicateSiblingKeys(accountProps(situation(k)))]).toEqual([k, []]);
  });
});

describe('the Account rules (named cases)', () => {
  const C = ACCOUNT_SLICE.content;
  const buttons = (t: PropsNode) => nodes(t).filter((n) => n.component === 'Button').map((n) => [n.props.testID, n.props.onPress]);
  const LINKS = [
    ['parcel-account-help', { action: 'open_page', page: 'help' }],
    ['parcel-account-terms', { action: 'open_page', page: 'terms' }],
    ['parcel-account-privacy', { action: 'open_page', page: 'privacy' }],
    ['parcel-account-sign_out', { action: 'sign_out' }],
    ['parcel-account-delete', { action: 'push', route: '/(app)/parcel-tool/delete-account' }],
  ];
  it('in every state of the tab: Help & Support, Terms, Privacy, Log out and Delete account', () => {
    for (const k of ['loading', 'plan', 'plan_only', 'no_plan']) expect([k, buttons(accountProps(situation(k)))]).toEqual([k, LINKS]);
    expect(buttons(accountProps(situation('failed')))).toEqual([['parcel-account-retry', { action: 'retry' }], ...LINKS]);
  });
  // task-523 (the Account commit, C3; RR-0914, RR-0918; account.html:262-282): the plan state is the mock's rows, not the notice (prior: the served
  // count and date as one notice of three lines, "{used} of {limit} reports used", "Your count resets on {date}.", and the web line).
  const ids = (t: PropsNode): string[] => nodes(t).map((n) => String(n.props.testID ?? '')).filter((x) => x !== '');
  const contentOf = (t: PropsNode): string[] => refs(t, 'content');
  it('plan: the bar title, PROFILE with Email, PLAN rows in the mock order, the web line, HELP & LEGAL link rows, Log out text, Delete red text last', () => {
    const t = accountProps(situation('plan'));
    const bar = t.children[0] as PropsNode;
    expect([bar.props.key, (bar.children[0] as PropsNode).props.role, (bar.children[0] as PropsNode).children]).toEqual(['top', 'heading', [{ content: 'account.title' }]]);
    const col = nodes(t).find((n) => n.props.testID === 'parcel-account-column')!;
    expect(col.children.map((c) => (c as PropsNode).props.testID)).toEqual(['parcel-account-profile', 'parcel-account-plan_rows', 'parcel-account-links', 'parcel-account-sign_out', 'parcel-account-delete']);
    expect(ids(t).filter((x) => x.startsWith('parcel-account-row-'))).toEqual(['parcel-account-row-email', 'parcel-account-row-period_end', 'parcel-account-row-reports_used', 'parcel-account-row-tracked']);
    expect(refs(t, 'contract')).toEqual(['contract_parcels_entitlement.resetsOnDisplay', 'contract_parcels_entitlement.reportsUsed', 'contract_parcels_entitlement.reportsLimit', 'contract_parcels_tracked.count']);
    expect(refs(t, 'derived')).toEqual(['email']);
    expect(contentOf(t)).toEqual(expect.arrayContaining(['account.profile.heading', 'account.plan.heading', 'account.plan.managed', 'account.links.heading']));
    expect(contentOf(t)).not.toContain('account.plan.used');
    expect(Object.values(C).join(' ')).not.toMatch(/basic|pro plan|trial/i);
    expect(accountData(situation('plan'))).toEqual({
      contract: { contract_parcels_entitlement: { reportsUsed: 1, reportsLimit: 20, resetsOnDisplay: '5 Dec 2026' }, contract_parcels_tracked: { count: 3 } },
      derived: { email: 'owner@example.test' },
    });
  });
  // task-523 round-1 fix (out-code-review-p1#1, dated 2026-12-08): NativeWind's inlineRem is 14 (mobile/metro.config.js passes none; nativewind
  // metro default 14), so gap-8, px-4 and pt-6 drew 28, 14 and 21; the mock's px are written in brackets (the authPage.ts -my-[8px] form).
  // Prior pins, kept as text: toContain('gap-8') and the notice's '-mb-2'.
  it('sections are 32 apart (gap-[32px] on the column; mock .screen gap 24 + .section ~ .section 8, account.html:62, :67); the payment-failed notice sits 24 above the first section', () => {
    const t = accountProps(situation('past_due'));
    const col = nodes(t).find((n) => n.props.testID === 'parcel-account-column')!;
    expect(String(col.props.className).split(/\s+/)).toEqual(expect.arrayContaining(['gap-[32px]', 'px-[16px]', 'pt-[24px]']));
    const notice = col.children[0] as PropsNode;
    const nc = String(notice.props.className).split(/\s+/);
    expect([notice.props.testID, nc.includes('-mb-[8px]'), nc.includes('mt-3')]).toEqual(['parcel-account-past_due', true, false]); // 24 under the bar as the mock's first .banner
    const sec = nodes(t).find((n) => n.props.testID === 'parcel-account-plan_rows')!;
    expect(String(sec.props.className).split(/\s+/)).toContain('gap-[12px]');
    // every Account key draws the mock's px: no rem-scaled spacing or type token (gap-N, p*-N, m*-N, text-xs/sm/base, leading-N; a 0 is not scaled) is
    // left on the page except the two shared keys, named departures: the shared bar's px-4 (semiTop, 14) and the shared notice text's text-sm (12.25/17.5).
    const remScaled = /^-?(gap|p[xytblr]?|m[xytblr]?)-([1-9]\d*(\.\d+)?|0\.\d+)$|^text-(xs|sm|base|lg)$|^leading-\d+$/;
    const used = nodes(t).flatMap((n) => String(n.props.className ?? '').split(/\s+/)).filter((c) => remScaled.test(c));
    expect(used.sort()).toEqual(['px-4', 'text-sm']);
    expect(contentOf(t)).toContain('account.past_due');
    expect(C['account.past_due']).toBe('Payment failed. Update your card on the web. You keep access while we retry.');
  });
  it('the rows: label left, value right, one item each; the link rows carry ChevronRight and open their page; Log out is text and Delete red text', () => {
    const t = accountProps(situation('plan'));
    const row = nodes(t).find((n) => n.props.testID === 'parcel-account-row-reports_used')!;
    expect([row.component, row.props.accessible, row.children.map((c) => (c as PropsNode).component)]).toEqual(['View', true, ['Text', 'Text']]);
    expect((row.children[1] as PropsNode).children).toEqual([{ text: { content: 'account.plan.used_value' }, vars: { used: { contract: 'contract_parcels_entitlement.reportsUsed' }, limit: { contract: 'contract_parcels_entitlement.reportsLimit' } } }]);
    for (const id of ['help', 'terms', 'privacy']) {
      const b = nodes(t).find((n) => n.props.testID === `parcel-account-${id}`)!;
      expect([id, b.component, b.props.onPress, nodes(b).some((n) => n.component === 'Icon' && n.props.icon === 'ChevronRight')]).toEqual([id, 'Button', { action: 'open_page', page: id }, true]);
    }
    const out = nodes(t).find((n) => n.props.testID === 'parcel-account-sign_out')!;
    const del = nodes(t).find((n) => n.props.testID === 'parcel-account-delete')!;
    expect([out.props.variant, del.props.variant]).toEqual(['link', 'ghost']);
    expect(String((del.children[0] as PropsNode).props.className)).toContain('text-report-no');
    expect(String((out.children[0] as PropsNode).props.className)).toContain('underline');
  });
  it('a count of 0 draws the row with 0; used above limit prints as served; plan_only leaves out a null row and keeps the web line; no notice parts remain', () => {
    expect(accountData({ ...situation('plan'), trackedCount: 0 }).contract.contract_parcels_tracked).toEqual({ count: 0 });
    expect(ids(accountProps({ ...situation('plan'), trackedCount: 0 }))).toContain('parcel-account-row-tracked');
    expect(accountData({ ...situation('plan'), reportsUsed: 12, reportsLimit: 10 }).contract.contract_parcels_entitlement).toMatchObject({ reportsUsed: 12, reportsLimit: 10 });
    const po = accountProps(situation('plan_only'));
    expect(ids(po).filter((x) => x.startsWith('parcel-account-row-'))).toEqual(['parcel-account-row-email', 'parcel-account-row-tracked']);
    expect(refs(po, 'contract')).toEqual(['contract_parcels_tracked.count']);
    expect(contentOf(po)).toContain('account.plan.managed');
    expect(contentOf(po)).not.toContain('account.no_plan.text');
    expect(nodes(po).filter((n) => n.component === 'Alert').map((n) => n.props.testID)).toEqual(['parcel-account-past_due']); // only the payment-failed line; the old plan_only notice is gone
    const half = accountProps({ ...situation('plan_only'), resetsOnDisplay: '9 Dec 2026' });
    expect(ids(half).filter((x) => x.startsWith('parcel-account-row-'))).toEqual(['parcel-account-row-email', 'parcel-account-row-period_end', 'parcel-account-row-tracked']);
    const pdo = accountProps(situation('plan_only')); // the partial golden is a past_due plan_only
    expect((nodes(pdo).find((n) => n.props.testID === 'parcel-account-column')!.children[0] as PropsNode).props.testID).toBe('parcel-account-past_due');
    // task-523 round-1 fix (deviation 4 condition, dated 2026-12-08): the in-memory plan_only with no failed payment draws no notice and keeps the web line.
    const pon = accountProps({ ...situation('plan_only'), pastDue: false });
    expect([nodes(pon).filter((n) => n.component === 'Alert').length, contentOf(pon).includes('account.plan.managed')]).toEqual([0, true]);
  });
  it('no tracked read leaves out the Tracked Lots row; no email leaves out Email and PROFILE; no_plan keeps its sentence and draws no Tracked Lots row', () => {
    expect(ids(accountProps({ ...situation('plan'), trackedCount: null }))).not.toContain('parcel-account-row-tracked');
    const ne = accountProps({ ...situation('plan'), email: null });
    expect([ids(ne).includes('parcel-account-profile'), contentOf(ne).includes('account.profile.heading')]).toEqual([false, false]);
    const np = accountProps({ ...situation('no_plan'), trackedCount: 3 });
    expect([contentOf(np).includes('account.no_plan.text'), ids(np).includes('parcel-account-row-tracked'), ids(np).includes('parcel-account-plan_rows')]).toEqual([true, false, false]);
  });
  it('accountKind: loading, failed, no_plan (null and cancelled_pending_deletion), plan, plan_only', () => {
    const r = (o: Record<string, unknown>) => ({ status: 'active', reportsUsed: 1, reportsLimit: 20, resetsOnDisplay: '5 Dec 2026', ...o }) as never;
    expect(accountKind({ data: undefined, isError: false })).toBe('loading');
    expect(accountKind({ data: undefined, isError: true })).toBe('failed');
    expect(accountKind({ data: r({ status: null }), isError: false })).toBe('no_plan');
    expect(accountKind({ data: r({ status: 'cancelled_pending_deletion' }), isError: false })).toBe('no_plan');
    expect(accountKind({ data: r({}), isError: false })).toBe('plan');
    expect(accountKind({ data: r({ status: 'expired', reportsUsed: null, reportsLimit: null, resetsOnDisplay: null }), isError: false })).toBe('plan_only');
    expect(accountKind({ data: r({ resetsOnDisplay: null }), isError: true })).toBe('plan_only');
  });
  it('the Delete account page: a back bar, the header, the two lines, Delete account and Keep my account; deleting disables Delete', () => {
    const t = accountProps(situation('confirm'));
    expect(buttons(t)).toEqual([
      ['parcel-account-back', { action: 'back' }],
      ['parcel-account-delete_confirm', { action: 'delete_account', go: 'go' }],
      ['parcel-account-keep', { action: 'back' }],
    ]);
    expect(refs(t, 'content')).not.toContain('account.title');
    const d = nodes(accountProps(situation('deleting'))).find((n) => n.props.testID === 'parcel-account-delete_confirm')!;
    expect([d.props.disabled, d.props.onPress]).toEqual([true, null]);
    expect(refs(accountProps(situation('delete_failed')), 'content')).toContain('account.delete_page.failed');
  });
  it('the quoted lines equal the content', () => {
    // task-523 (the Account commit): the plan lines are the mock's rows (account.html:263-276); prior pin: account.plan.used '{used} of {limit} reports
    // used' and account.plan.resets 'Your count resets on {date}.', deleted with the notice that drew them.
    expect([C['account.title'], C['account.loading'], C['account.plan.managed'], C['account.no_plan.text']])
      .toEqual(['Account', 'Loading your plan…', 'Your plan is managed on the web.', 'This account has no active plan yet.']);
    expect([C['account.profile.heading'], C['account.profile.email'], C['account.plan.heading'], C['account.plan.period_end'], C['account.plan.period_end_value'], C['account.plan.used_label'], C['account.plan.used_value'], C['account.plan.tracked'], C['account.links.heading']])
      .toEqual(['Profile', 'Email', 'Plan', 'Current period ends', '{date}', 'Reports used', '{used} of {limit}', 'Tracked Lots', 'Help & legal']);
    expect([C['account.plan.used'], C['account.plan.resets']]).toEqual([undefined, undefined]);
    expect([C['account.help'], C['account.terms'], C['account.privacy'], C['account.sign_out'], C['account.delete']]).toEqual(['Help & Support', 'Terms of Service', 'Privacy Policy', 'Log out', 'Delete account']);
    expect([C['account.delete_page.what'], C['account.delete_page.window'], C['account.delete_page.failed'], C['account.delete_page.keep']])
      .toEqual(['This deletes your profile and Tracked Lots.', "Log back in within 30 days to keep it. After that it can't be undone.", "We couldn't delete your account. Try again.", 'Keep my account']);
  });
  it("the Delete account page's 30 days equal the server's window (T1's 30 days on)", () => {
    // task-474 (D-98, dated 2026-11-29): the window lives in src/lib/auth/account-deletion.ts since D1 (c3df174d0); prior read src/app/api/parcels/entitlement/route.ts.
    const lib = fs.readFileSync(path.join(REPO, 'src/lib/auth/account-deletion.ts'), 'utf8');
    const days = /(?:export )?const DELETION_WINDOW_DAYS = (\d+);/.exec(lib)?.[1];
    expect(days).toBeDefined(); // a future move fails here, loudly, never as "within undefined days"
    expect(C['account.delete_page.window']).toContain(`within ${days} days`);
  });
  it('neither content file contains http, www, $ or maxbld.ca', () => {
    const opening = rj(path.join(REPO, 'scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_opening.content.json'));
    for (const c of [C, opening]) expect(JSON.stringify(c)).not.toMatch(/http|www|\$|maxbld\.ca/);
  });
});
