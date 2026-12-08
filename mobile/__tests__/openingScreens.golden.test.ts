/** @jest-environment node */
// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §0a principle 1 and §11b.2 (one props golden per state per target; refs only; the page
//            structure is rows of the page table), docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.31, fe.57.
//
// task-313 McApp card 1 (PLAN-313-v1 M6, T6; RR-0499 "1a" own start-up screen; RR-0503 3 A) · the mobile golden test of S-097 `mobile_parcel_opening`, the
// Opening page of the MaxBLD front door. The wall's golden test (wallScreens.golden.test.ts) on this surface: the committed goldens equal
// openingProps(situation) exactly; every input is a golden or a named case; every content key is used by a golden; every component is in
// mapping.mobile.LIST; every Button is 44 px or more; no two siblings share a React key. The goldens assert states and content keys, not snapshots.
// task-271 McApp card 2 (PLAN-271-v2 M4, T10; RR-0523 Q2 A, MORNING-DECISIONS.md:2710): three more goldens, empty (no plan), miss (still no plan) and
// unauthorized (Keep your account?); their heads are the wordmark, the tagline, then the new header; the deleted notice reads the served date.
import fs from 'node:fs';
import path from 'node:path';
import { OPENING_SLICE, openingData, openingProps, type OpeningSituation } from '@/components/surfaces/OpeningBinding';
import type { PropsNode } from '@/components/surfaces/SearchBinding';
import { LOT_MAP_BOTTOM_PADDING, LOT_MAP_LAYOUT } from '@/constants/lotMap';
import { AUTH_PAGE, OPENING_LOCKUP } from '@/constants/authPage';

type Json = Record<string, unknown>;
const MOBILE = path.resolve(__dirname, '..');
const REPO = path.resolve(MOBILE, '..');
const rj = (p: string): Json => JSON.parse(fs.readFileSync(p, 'utf8'));
const fixture = rj(path.join(__dirname, 'fixtures/opening.situations.json')) as { goldens: Record<string, { state: string; situation: string }>; inputs: Record<string, OpeningSituation>; named: string[] };
const goldens = (rj(path.join(__dirname, 'fixtures/surfaces/mobile_parcel_opening.goldens.json')).goldens ?? {}) as Record<string, Json>;
const bindings = rj(path.join(REPO, 'scripts/surfaces/_schema/bindings.json')) as { mapping: { mobile: Record<string, string[]> } };
const descriptor = rj(path.join(REPO, 'scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_opening.descriptor.json')) as { states: Array<{ name: string; golden: string }> };

const situation = (name: string): OpeningSituation => {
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

/** The layout rules on one tree: mapped components, keyed children, 44 px Buttons, no derived names (the Opening declares none). */
export function openingProblems(t: PropsNode): string[] {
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
  for (const name of refs(t, 'derived')) out.push(`derived name ${name} is not declared`);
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

describe('mobile_parcel_opening goldens (FE-31)', () => {
  const names = Object.keys(goldens);
  it('one committed golden per declared state, each equal to openingProps(situation) exactly', () => {
    expect(names.sort()).toEqual(descriptor.states.map((s) => s.golden).sort());
    for (const n of names) {
      const g = goldens[n] as { situation: string; props: PropsNode; target: string; surface: string; state: string };
      expect([n, g.surface, g.target, g.state, g.situation]).toEqual([n, 'mobile_parcel_opening', 'mobile', fixture.goldens[n]!.state, fixture.goldens[n]!.situation]);
      expect(openingProps(situation(g.situation))).toStrictEqual(g.props);
    }
  });
  it('every input is a golden or a named case (both directions)', () => {
    expect(Object.keys(fixture.inputs).filter((k) => !ALL.includes(k))).toEqual([]);
    expect(ALL.filter((k) => !(k in fixture.inputs))).toEqual([]);
  });
  it('every content key is used by a committed golden, and every content ref names a key', () => {
    const used = new Set(Object.values(goldens).flatMap((g) => refs(g.props, 'content')));
    expect(Object.keys(OPENING_SLICE.content).filter((k) => !used.has(k))).toEqual([]);
    expect([...used].filter((k) => !(k in OPENING_SLICE.content))).toEqual([]);
  });
  it('the layout rules hold on every golden (mapped components, keyed children, 44 px Buttons, no derived names)', () => {
    for (const k of ALL) expect([k, openingProblems(openingProps(situation(k)))]).toEqual([k, []]);
  });
  it('no two siblings of any Opening golden props tree share a React key', () => {
    for (const n of names) expect([n, duplicateSiblingKeys((goldens[n] as { props: PropsNode }).props)]).toEqual([n, []]);
    for (const k of ALL) expect([k, duplicateSiblingKeys(openingProps(situation(k)))]).toEqual([k, []]);
  });
  it('RED (planted): a Card, a Button under 44 px, a child without a key, a repeated sibling key and a derived name are each found', () => {
    const t = openingProps(situation('offline'));
    const col = nodes(t).find((n) => n.props.testID === 'parcel-opening-column')!;
    col.children.push({ component: 'Card', props: { key: 'c' }, children: [] });
    col.children.push({ component: 'Button', props: { key: 'small', className: 'min-h-[30px]' }, children: [{ derived: 'nearest_lot' }] });
    col.children.push({ component: 'View', props: {}, children: [] });
    col.children.push({ component: 'View', props: { key: 'c' }, children: [] });
    expect(openingProblems(t)).toEqual(expect.arrayContaining([
      'c: Card is not in mapping.mobile.LIST', 'small: Button without min-h-[44px] or min-h-[48px]', 'View: a child node without a key', 'derived name nearest_lot is not declared',
    ]));
    expect(duplicateSiblingKeys(t)).toEqual(['column: key c repeats']);
  });
});

describe('the Opening rules (named cases)', () => {
  const testIDs = (t: PropsNode): string[] => nodes(t).map((n) => String(n.props.testID ?? '')).filter(Boolean);
  it('every state opens with the two header lines: the two-tone wordmark and the tagline', () => {
    for (const k of ['loading', 'offline', 'error']) {
      const t = openingProps(situation(k));
      const heads = nodes(t).filter((n) => n.props.role === 'header').map((n) => refs(n, 'content')[0]);
      expect([k, heads]).toEqual([k, ['opening.wordmark', 'opening.tagline']]);
    }
    expect([OPENING_SLICE.content['opening.wordmark'], OPENING_SLICE.content['opening.tagline']]).toEqual(['MaxBLD', 'Lot Intelligence']);
  });
  it('loading: Connecting… and no notice and no button (RR-0503 3 A: for the whole loading state)', () => {
    const t = openingProps(situation('loading'));
    expect(refs(t, 'content')).toEqual(['opening.wordmark', 'opening.tagline', 'opening.connecting']);
    expect(nodes(t).filter((n) => n.component === 'Button')).toEqual([]);
    expect(OPENING_SLICE.content['opening.connecting']).toBe('Connecting…');
  });
  it('offline: one neutral notice and Try again (retry); no error copy', () => {
    const t = openingProps(situation('offline'));
    const notice = nodes(t).find((n) => n.props.testID === 'parcel-opening-offline')!;
    expect(refs(notice, 'content')).toEqual(['opening.offline.title', 'opening.offline.text']);
    expect(notice.props.className).toBe(LOT_MAP_LAYOUT.notice);
    expect(testIDs(t)).not.toContain('parcel-opening-error');
    const b = nodes(t).filter((n) => n.component === 'Button');
    expect(b.map((n) => [n.props.testID, n.props.onPress])).toEqual([['parcel-opening-retry_offline', { action: 'retry' }]]);
    expect([OPENING_SLICE.content['opening.offline.title'], OPENING_SLICE.content['opening.offline.text']]).toEqual(['Can\'t reach MaxBLD', 'Check your connection and try again.']);
  });
  it('error: one tone-error notice and Try again (retry); a 401, 429 or 500 is not called a connection problem', () => {
    const t = openingProps(situation('error'));
    const notice = nodes(t).find((n) => n.props.testID === 'parcel-opening-error')!;
    expect(refs(notice, 'content')).toEqual(['opening.error.title', 'opening.error.text']);
    expect([notice.props.icon, notice.props.className]).toEqual(['AlertTriangle', LOT_MAP_LAYOUT.noticeError]);
    expect(refs(t, 'content')).not.toContain('opening.offline.text');
    const b = nodes(t).filter((n) => n.component === 'Button');
    expect(b.map((n) => [n.props.testID, n.props.onPress])).toEqual([['parcel-opening-retry_error', { action: 'retry' }]]);
    expect([OPENING_SLICE.content['opening.error.title'], OPENING_SLICE.content['opening.error.text'], OPENING_SLICE.content['opening.retry']]).toEqual(['Something went wrong', 'Try again in a moment.', 'Try again']);
  });
  it('the rows read no contract value', () => {
    for (const k of ['loading', 'offline', 'error']) expect([k, refs(openingProps(situation(k)), 'contract')]).toEqual([k, []]);
    expect(openingData()).toEqual({ contract: { contract_parcels_entitlement: {} }, derived: {} });
  });
});

describe('task-271 the no-plan page and Keep your account? (PLAN-271-v2 M4, T10)', () => {
  const C = OPENING_SLICE.content;
  const heads = (t: PropsNode) => nodes(t).filter((n) => n.props.role === 'header').map((n) => refs(n, 'content')[0]);
  const buttons = (t: PropsNode) => nodes(t).filter((n) => n.component === 'Button').map((n) => [n.props.testID, n.props.onPress]);
  it('the heads of the three new goldens: the wordmark, the tagline, then the new header', () => {
    expect(heads(openingProps(situation('no_plan')))).toEqual(['opening.wordmark', 'opening.tagline', 'opening.no_plan.title']);
    expect(heads(openingProps(situation('none')))).toEqual(['opening.wordmark', 'opening.tagline', 'opening.no_plan.title']);
    expect(heads(openingProps(situation('deleted')))).toEqual(['opening.wordmark', 'opening.tagline', 'opening.deleted.title']);
  });
  it('no plan: the notice, I\'ve set up my plan (retry), its hint, Account (push to the Account tab) and Log out (sign_out); no sign-up way', () => {
    const t = openingProps(situation('no_plan'));
    expect(buttons(t)).toEqual([
      ['parcel-opening-check_plan', { action: 'retry' }],
      ['parcel-opening-account', { action: 'push', route: '/(app)/parcel-tool/account' }],
      ['parcel-opening-sign_out_no_plan', { action: 'sign_out' }],
    ]);
    expect(refs(t, 'content')).toContain('opening.no_plan.hint');
    expect(refs(t, 'content')).not.toContain('opening.no_plan.none');
    expect(Object.values(C).join(' ')).not.toMatch(/sign up/i);
    expect([C['opening.no_plan.title'], C['opening.no_plan.text'], C['opening.no_plan.small'], C['opening.no_plan.check'], C['opening.no_plan.hint'], C['opening.account'], C['opening.sign_out']])
      .toEqual(['Welcome back', 'This account has no active plan yet.', "Your plan is managed on the web. It's the same MaxBLD account.", "I've set up my plan", 'Tap after your plan is active.', 'Account', 'Log out']);
  });
  it('still no plan: the same plus the still-no-plan line', () => {
    const t = openingProps(situation('none'));
    expect(refs(t, 'content')).toContain('opening.no_plan.none');
    expect(C['opening.no_plan.none']).toBe("We couldn't find a plan yet. Try again in a minute.");
  });
  it('deleted: Keep your account?, the served date, Keep my account (keep_account) and Log out; keeping disables Keep', () => {
    const t = openingProps(situation('deleted'));
    expect(buttons(t)).toEqual([['parcel-opening-keep', { action: 'keep_account', keep: 'keep' }], ['parcel-opening-sign_out_deleted', { action: 'sign_out' }]]);
    expect(refs(t, 'contract')).toEqual(['contract_parcels_entitlement.errors.403.deletes_on_display']);
    expect(openingData(situation('deleted'))).toEqual({ contract: { contract_parcels_entitlement: { errors: { 403: { deletes_on_display: '20 Dec 2026' } } } }, derived: {} });
    const k = nodes(openingProps(situation('keeping'))).find((n) => n.props.testID === 'parcel-opening-keep')!;
    expect([k.props.disabled, k.props.onPress]).toEqual([true, null]);
    expect([C['opening.deleted.title'], C['opening.deleted.text'], C['opening.deleted.keep']]).toEqual(['Keep your account?', "It's set to be deleted on {date}.", 'Keep my account']);
  });
  it('the content holds no address, no price and no domain', () => {
    expect(JSON.stringify(C)).not.toMatch(/http|www|\$|maxbld\.ca/);
  });
});

// task-512 C1 (PLAN-512-v4 C1; RR-0785 items 1-2, MORNING-DECISIONS.md:4117; RR-0575 (1), :2971; Small Pages v8 opening.html:64-65, :84-87): the loading state
// draws the large two-tone lockup (44/50, Lot Intelligence 12 below, Connecting… 16 below, centred); every other state draws Log in's small lockup (24/28
// and 12/16, 4 apart). The wordmark row carries the two-tone tail in every state; rows and content are unchanged.
describe('task-512 the Opening lockup per state', () => {
  const byId = (t: PropsNode, id: string): PropsNode => nodes(t).find((n) => n.props.testID === `parcel-opening-${id}`)!;
  const scroll = (t: PropsNode): PropsNode => nodes(t).find((n) => n.component === 'ScrollView')!;
  const STATES: Array<[string, 'big' | 'small']> = [['loading', 'big'], ['offline', 'small'], ['error', 'small'], ['no_plan', 'small'], ['none', 'small'], ['deleted', 'small']];
  it('the six situations: the big lockup on loading, the small lockup on the rest, the two-tone tail on every wordmark', () => {
    for (const [k, size] of STATES) {
      const t = openingProps(situation(k));
      const [w, tg, col] = [byId(t, 'wordmark'), byId(t, 'tagline'), byId(t, 'column')];
      const want = size === 'big'
        ? [OPENING_LOCKUP.wordmarkBig, OPENING_LOCKUP.taglineBig, OPENING_LOCKUP.columnCentre]
        : [OPENING_LOCKUP.wordmark, OPENING_LOCKUP.tagline, LOT_MAP_LAYOUT.column];
      expect([k, w.props.className, tg.props.className, col.props.className]).toEqual([k, ...want]);
      expect([k, w.props.accentTail]).toEqual([k, OPENING_LOCKUP.tail]);
      expect([k, Object.hasOwn(tg.props, 'accentTail')]).toEqual([k, false]);
      const centred = size === 'big' ? { flexGrow: 1, justifyContent: 'center' } : {};
      expect([k, scroll(t).props.contentContainerStyle]).toEqual([k, { paddingBottom: expect.any(Number), alignItems: 'center', ...centred }]);
      // The column has no gap (PARCEL_SEARCH_LAYOUT.column), so each line carries its own top margin: small mt-6 (as before) then 4 px, big 0 then 12 px (opening.html:84-87); the new keys are px classes because NativeWind's rem is 14 here.
      const margins = (n: PropsNode) => String(n.props.className).split(/\s+/).filter((c) => /^-?m[tby]-/.test(c));
      expect([k, w.props.className === LOT_MAP_LAYOUT.semiHeading, margins(w), margins(tg)]).toEqual([k, false, size === 'big' ? ['mt-[36px]'] : ['mt-6'], [size === 'big' ? 'mt-[2px]' : 'mt-[4px]']]); // task-523 C2: big mt-[36px] then 2 px (prior: 0 then 12 px)
    }
  });
  it('the loading status node has the Opening status class (16 below the tagline)', () => {
    expect(nodes(openingProps(situation('loading'))).find((n) => n.props.role === 'status')!.props.className).toBe(OPENING_LOCKUP.status);
  });
  it('the third header of no plan, still no plan and deleted keeps L.semiHeading', () => {
    for (const k of ['no_plan', 'none', 'deleted']) {
      const third = nodes(openingProps(situation(k))).filter((n) => n.props.role === 'header')[2]!;
      expect([k, third.props.className]).toEqual([k, LOT_MAP_LAYOUT.semiHeading]);
    }
  });
  // task-523 C2 (dated 2026-12-07; RR-0896 item 2, the Connecting frame matches the native splash): in the loading state only, the lockup is centred on the
  // window: no top safe-area inset (edges {}) and no bottom padding; offline, error, no_plan and deleted keep LOT_MAP_BOTTOM_PADDING and the top edge. The
  // window centring is a derived departure from opening.html:62-65 (the mock's screen padding puts its lockup about 22 above the centre), not a mock number.
  it('task-523: loading has edges {} and paddingBottom 0; every other state keeps the top edge and LOT_MAP_BOTTOM_PADDING', () => {
    const scrollOf = (t: PropsNode): PropsNode => (t.children as PropsNode[]).find((c) => c.props.key === 'scroll') as PropsNode;
    const load = openingProps(situation('loading'));
    expect(load.props.edges).toEqual({});
    expect((scrollOf(load).props.contentContainerStyle as Record<string, unknown>).paddingBottom).toBe(0);
    for (const k of ['offline', 'error', 'no_plan', 'deleted']) {
      const t = openingProps(situation(k));
      expect([k, t.props.edges, (scrollOf(t).props.contentContainerStyle as Record<string, unknown>).paddingBottom]).toEqual([k, { top: 'additive' }, LOT_MAP_BOTTOM_PADDING]);
    }
  });
  it('the class strings: OPENING_LOCKUP as ruled; Log in\'s lockup, L.semiLoadingText and L.semiHeading unchanged', () => {
    expect(OPENING_LOCKUP).toEqual({
      wordmark: `mt-6 w-full ${AUTH_PAGE.wordmark}`,
      tagline: `mt-[4px] w-full ${AUTH_PAGE.tagline}`,
      // task-523 C2 (dated 2026-12-07; RR-0896 items 1 and 2, RR-0901 "reduce the font size of connecting"; Small Pages v7 opening.html:87 .wm.big gap 2,
      // .t 12/16 at .16em, :89 .lead.conn 13/20). Prior pins kept as text: wordmarkBig with no top margin; taglineBig 'mt-[12px] text-[14px] leading-[20px]
      // ... tracking-[2.24px]'; status 'mt-[16px] text-base'. wordmarkBig mt-[36px] equals the status block (16 + 20), so the wordmark sits on the window
      // centre as the native splash draws it; it holds only while the status line keeps its 20 pt line.
      wordmarkBig: 'w-full text-center mt-[36px] text-[44px] leading-[50px] font-extrabold tracking-[-1.32px] text-report-ink',
      taglineBig: 'w-full text-center mt-[2px] text-[12px] leading-[16px] font-semibold tracking-[1.92px] uppercase text-report-muted',
      status: 'mt-[16px] text-[13px] leading-[20px] font-normal text-report-muted',
      tail: 'font-black text-report-wordmark',
      columnCentre: 'w-full px-4 items-center',
    });
    expect(OPENING_LOCKUP.columnCentre).toBe(`${LOT_MAP_LAYOUT.column} items-center`);
    expect([AUTH_PAGE.lockup, AUTH_PAGE.wordmark, AUTH_PAGE.tagline]).toEqual([
      'items-start gap-[4px]',
      'text-[24px] leading-[28px] font-extrabold tracking-[-0.72px] text-report-ink',
      'text-[12px] leading-[16px] font-semibold tracking-[1.68px] uppercase text-report-muted',
    ]);
    expect([LOT_MAP_LAYOUT.semiLoadingText, LOT_MAP_LAYOUT.semiHeading]).toEqual(['mt-6 text-base font-normal text-report-muted', 'mt-6 w-full text-lg font-bold leading-6 text-report-ink']);
  });
});
