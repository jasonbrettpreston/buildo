/** @jest-environment node */
// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §0a principle 1 and §11b.2 (one props golden per state per target; refs only),
//            docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.31, fe.38, fe.39, fe.57.
//
// task-269 McApp card 3 (PLAN-269-v6 M2, M5, T5; RR-0536 :2766, RR-0538 :2775, RR-0539 :2780, RR-0542 :2795) · the mobile golden test of S-072
// `mobile_tracked_lots`, the Account golden test (accountScreens.golden.test.ts) on this surface: the committed goldens equal trackedProps(situation)
// exactly, one per declared state; every input is a golden or a named case; every content key is used by a golden; every component is in
// mapping.mobile.LIST; every Button is 44 px or more; no two siblings share a React key; every derived name is declared. The row rules: the lots golden
// shows per row, in order, the address, Max build, Max CoA build Not yet evaluated, Largest option, the nearby line and the mark with View report, one row
// reading "Largest option: Houseplex (4 Units)"; the edge rows show "Max build Not yet evaluated" with no option line and a heading "Address not published";
// Manage shows no View report and no chevron. The quoted words equal the content.
// MF-106 (task-484 commit 4, fold 8): the edge rows add Option 4 as the largest and the favourite rows (Your favourite: <name>, Options 2 and 5 to 8; with no
// stored size Max build reads Not yet evaluated), so every option name and tracked.favourite is used by a golden.
// Dated 2026-12-09 (task-531 C2, PLAN-531-v3 sections 2 and 4, T3; RR-0974 "Option C ... Approved", RR-0973 "the address needs to be bigger than the title"
// and "eliminate the MAX COA Build row", RR-0967 "A lot with no favorite is option 1", RR-0969 to RR-0971; the row text above is kept as history and the
// rows describe is replaced): each lot is one white box (frame option C, tracked-lots.html:42-62): the report line (the 14 px Lot Intelligence mark and
// "The Building Possibilities Report™"), the address (the biggest text), the option line (Your favourite: <name>, or Option 1 · <name>), Max build, and
// the nearby group; the chevron level with the address. No Max CoA build, Largest option or View report. Manage shows plain rows with no report line,
// mark or chevron. The goldens are the code's own output, so the new row is checked by the class pins below.
import fs from 'node:fs';
import path from 'node:path';
import { resolveValue } from '@/components/surfaces/SurfaceRenderer';
import { TRACKED_DERIVED_NAMES, TRACKED_SLICE, trackedData, trackedProps, type TrackedSituation } from '@/components/surfaces/TrackedBinding';
import type { PropsNode } from '@/components/surfaces/SearchBinding';
import { BUILD_LI_MARK } from '@/constants/buildAnimation';

type Json = Record<string, unknown>;
const MOBILE = path.resolve(__dirname, '..');
const REPO = path.resolve(MOBILE, '..');
const rj = (p: string): Json => JSON.parse(fs.readFileSync(p, 'utf8'));
const fixture = rj(path.join(__dirname, 'fixtures/tracked.situations.json')) as { goldens: Record<string, { state: string; situation: string }>; inputs: Record<string, TrackedSituation>; named: string[] };
const goldens = (rj(path.join(__dirname, 'fixtures/surfaces/mobile_tracked_lots.goldens.json')).goldens ?? {}) as Record<string, Json>;
const bindings = rj(path.join(REPO, 'scripts/surfaces/_schema/bindings.json')) as { mapping: { mobile: Record<string, string[]> } };
const descriptor = rj(path.join(REPO, 'scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.descriptor.json')) as { states: Array<{ name: string; golden: string }> };

const situation = (name: string): TrackedSituation => {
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
const C = TRACKED_SLICE.content;

/** The text one node draws, resolved as the renderer resolves it (content, contract, derived refs and templates). */
const ctxOf = (s: TrackedSituation) => ({ content: C, data: trackedData(s), actions: {} as never });
const textOf = (n: PropsNode, s: TrackedSituation): string =>
  n.children.map((c) => (isNode(c) ? textOf(c, s) : String(resolveValue(c, ctxOf(s)) ?? ''))).join('');
const byTestID = (t: PropsNode, id: string) => nodes(t).find((n) => n.props.testID === id);
/** The drawn lines of one row, in order (the Text nodes under its text column; the spoken-only label is not drawn). */
const rowLines = (t: PropsNode, i: number, s: TrackedSituation): string[] => {
  const r = byTestID(t, `parcel-tracked-row-${i}`)!;
  return nodes(r).filter((n) => n.component === 'Text' && n.props.className !== 'absolute h-px w-px overflow-hidden opacity-0'
    && !nodes(r).some((p) => p.component === 'Text' && p !== n && p.children.includes(n))).map((n) => textOf(n, s));
};

/** The layout rules on one tree: mapped components, keyed children, 44 px Buttons, declared derived names. */
export function trackedProblems(t: PropsNode): string[] {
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
  for (const name of refs(t, 'derived')) if (!TRACKED_DERIVED_NAMES.some((re) => re.test(name))) out.push(`derived name ${name} is not declared`);
  return out;
}

export function duplicateSiblingKeys(t: PropsNode): string[] {
  const out: string[] = [];
  for (const n of nodes(t)) {
    const keys = n.children.filter(isNode).map((c) => String(c.props.key));
    for (const k of new Set(keys)) if (keys.filter((x) => x === k).length > 1) out.push(`${String(n.props.key ?? n.props.testID ?? n.component)}: key ${k} repeats`);
  }
  return out;
}

describe('mobile_tracked_lots goldens (FE-31)', () => {
  const names = Object.keys(goldens);
  it('one committed golden per declared state, each equal to trackedProps(situation) exactly', () => {
    expect(names.sort()).toEqual(descriptor.states.map((s) => s.golden).sort());
    expect(names.length).toBe(8);
    for (const n of names) {
      const g = goldens[n] as { situation: string; props: PropsNode; target: string; surface: string; state: string };
      expect([n, g.surface, g.target, g.state, g.situation]).toEqual([n, 'mobile_tracked_lots', 'mobile', fixture.goldens[n]!.state, fixture.goldens[n]!.situation]);
      expect(trackedProps(situation(g.situation))).toStrictEqual(g.props);
    }
  });
  it('every input is a golden or a named case (both directions)', () => {
    expect(Object.keys(fixture.inputs).filter((k) => !ALL.includes(k))).toEqual([]);
    expect(ALL.filter((k) => !(k in fixture.inputs))).toEqual([]);
  });
  it('every content key is used by a committed golden, and every content ref names a key', () => {
    const used = new Set(Object.values(goldens).flatMap((g) => refs(g.props, 'content')));
    expect(Object.keys(C).filter((k) => !used.has(k))).toEqual([]);
    expect([...used].filter((k) => !(k in C))).toEqual([]);
  });
  it('the layout rules hold on every golden and named case; no two siblings share a React key', () => {
    for (const k of ALL) expect([k, trackedProblems(trackedProps(situation(k)))]).toEqual([k, []]);
    for (const k of ALL) expect([k, duplicateSiblingKeys(trackedProps(situation(k)))]).toEqual([k, []]);
  });
});

describe('the Tracked Lots rows: the white report box of option C (T3, task-531)', () => {
  const T = 'The Building Possibilities Report™';
  const O1 = 'Option 1 · Detached House · Pitched Roof';
  // task-549 (dated 2026-12-12; light path; RR-1090, RR-1101): every rem step of the page is the mock's px value (NativeWind's rem is 14 on the phone, so
  // gap-3 drew 10.5 px, not the mock's 12); tracked-lots.html:42 radius 12, gap 12, padding 16 16 16 12. Prior pin: gap-3 rounded-xl ... pt-4 pb-4 pl-4 pr-3.
  const BOX = 'h-auto sm:h-auto min-h-[44px] w-full flex-row items-start justify-between gap-[12px] rounded-[12px] border border-report-line bg-report-card dark:bg-report-card shadow-report-small pt-[16px] pb-[16px] pl-[16px] pr-[12px] active:bg-report-tile dark:active:bg-report-tile';
  const PILL = 'flex-row items-center gap-[6px] rounded-full border border-report-button-border bg-report-tile py-[3px] pl-[8px] pr-[10px]';
  const byKey = (n: PropsNode, key: string): PropsNode | undefined => nodes(n).find((x) => x.props.key === key);
  const classes = (n: PropsNode | undefined): string[] => String(n?.props.className ?? '').split(/\s+/);
  it('lots: per row, in order, the report line, the address, the option line, Max build and the nearby group', () => {
    const s = situation('lots');
    const t = trackedProps(s);
    expect(rowLines(t, 0, s)).toEqual([T, '48 Larchmere Avenue', 'Your favourite: Detached House · Pitched Roof', 'Max build 2,670 sq ft · 248 m²', 'Latest nearby CoA approval', '42 Larchmere Ave · 14 Oct 2026']);
    expect(rowLines(t, 1, s)).toEqual([T, '17 Brindle Court', O1, 'Max build 2,282 sq ft · 212 m²', '23 Brindle Ct · 3 Mar 2026']);
    expect(rowLines(t, 2, s)).toEqual([T, '9 Oakhollow Crescent', O1, 'Max build 2,002 sq ft · 186 m²', 'None on record']);
    expect(textOf(byTestID(t, 'parcel-tracked-meta')!, s)).toBe('3 tracked lots · Toronto, ON');
    const r = byTestID(t, 'parcel-tracked-row-0')!;
    expect(r.props.onPress).toEqual({ action: 'push', route: '/(app)/parcel-tool/P-48' });
  });
  it('the mark: a 14 px tile hidden from the screen reader holding four lines, the points of BUILD_LI_MARK, in its amber; the chevron in the mt-[23px] View', () => {
    const t = trackedProps(situation('lots'));
    const r = byTestID(t, 'parcel-tracked-row-0')!;
    const mark = byKey(r, 'mark')!;
    expect([mark.props.importantForAccessibility, mark.props.accessibilityElementsHidden]).toEqual(['no-hide-descendants', true]);
    expect(mark.props.className).toBe('h-[14px] w-[14px] rounded-[3px] border border-report-wordmark');
    const svg = nodes(mark).find((n) => n.component === 'Svg')!;
    expect([svg.props.viewBox, svg.props.width, svg.props.height]).toEqual(['2 2 24 24', '12', '12']);
    expect(BUILD_LI_MARK.d).toBe('M7 20V12l7-5 7 5v8');
    const lines = nodes(mark).filter((n) => n.component === 'SvgLine').map((n) => [n.props.x1, n.props.y1, n.props.x2, n.props.y2].join(','));
    expect(lines).toEqual(['7,20,7,12', '7,12,14,7', '14,7,21,12', '21,12,21,20']);
    for (const l of nodes(mark).filter((n) => n.component === 'SvgLine')) expect([l.props.stroke, l.props.strokeWidth]).toEqual([BUILD_LI_MARK.stroke, String(BUILD_LI_MARK.strokeWidth)]); // no strokeLinecap: not a non-display key of bindings.json (SV-SBIND)
    const chev = byKey(r, 'chevron')!;
    expect(chev.props.className).toBe('mt-[23px]');
    expect(chev.children.filter(isNode).map((n) => [n.component, n.props.icon])).toEqual([['Icon', 'ChevronRight']]);
  });
  it('the class pins of section 2: box, list, text column, head, report line, address, lines, nearby (8 px above, 4 px gap), pill margins', () => {
    const t = trackedProps(situation('lots'));
    const r0 = byTestID(t, 'parcel-tracked-row-0')!;
    const r1 = byTestID(t, 'parcel-tracked-row-1')!;
    expect(r0.props.className).toBe(BOX);
    expect(byTestID(t, 'parcel-tracked-rows')!.props.className).toBe('w-full gap-[12px] pt-[12px]');
    expect(byKey(r0, 'text')!.props.className).toBe('min-w-0 flex-1 gap-[12px]');
    expect(byKey(r0, 'head')!.props.className).toBe('gap-[2px]');
    expect(byKey(r0, 'report-line')!.props.className).toBe('flex-row items-center gap-[6px]');
    expect(byKey(r0, 'report-text')!.props.className).toBe('text-[12px] leading-[16px] font-semibold text-report-muted');
    expect(byKey(r0, 'report-word')!.props.className).toBe('text-report-amber-ink');
    const address = byKey(r0, 'address')!;
    expect([address.props.className, address.props.role]).toEqual(['text-[22px] leading-[28px] font-bold tracking-[-0.22px] text-report-ink', 'header']);
    expect(byKey(r0, 'lines')!.props.className).toBe('gap-[2px]');
    for (const k of ['option', 'max-build']) expect([k, byKey(r0, k)!.props.className]).toEqual([k, 'text-[13px] leading-[18px] font-normal text-report-muted']);
    expect(byKey(r0, 'option-value')!.props.className).toBe('font-semibold text-report-ink');
    expect(byKey(r0, 'nearby')!.props.className).toBe('mt-[8px] items-start gap-[4px]');
    expect(byKey(r0, 'nearby-pill')!.props.className).toBe(`${PILL} self-start`);
    expect(classes(byKey(r0, 'nearby-pill'))).not.toContain('mt-[4px]');
    expect(byKey(r1, 'nearby-pill')!.props.className).toBe(`${PILL} self-start mt-[4px]`);
  });
  it('task-549: the top bar (16 px sides, 8 px gap, the small report shadow), the title tracking, Manage (-12 px right, 12 px sides), the column and the meta line', () => {
    const t = trackedProps(situation('lots'));
    expect(byKey(t, 'top')!.props.className).toBe('min-h-[56px] w-full flex-row items-center gap-[8px] border-b border-report-line bg-report-page px-[16px] shadow-report-small');
    expect(byKey(t, 'title')!.props.className).toBe('flex-1 text-[22px] leading-[28px] font-bold tracking-[-0.22px] text-report-ink');
    expect(byTestID(t, 'parcel-tracked-manage')!.props.className).toBe('min-h-[44px] -mr-[12px] px-[12px] bg-transparent dark:bg-transparent active:bg-report-tile dark:active:bg-report-tile');
    expect(byTestID(t, 'parcel-tracked-column')!.props.className).toBe('w-full gap-[24px] px-[16px] pt-[24px]');
    expect(byTestID(t, 'parcel-tracked-meta')!.props.className).toBe('text-[12px] leading-[16px] font-semibold uppercase tracking-[0.72px] text-report-soft');
  });
  it('task-549: the Manage rows (12 px gap and padding, 4 px text gap, 8 px nearby gap) and the pill (8 px left)', () => {
    const t = trackedProps(situation('manage_plain'));
    const r0 = byTestID(t, 'parcel-tracked-row-0')!;
    expect(r0.props.className).toBe('w-full flex-row items-center justify-between gap-[12px] border-t border-report-line py-[12px]');
    expect(byKey(r0, 'text')!.props.className).toBe('min-w-0 flex-1 gap-[4px]');
    expect(byKey(r0, 'nearby')!.props.className).toBe('flex-row flex-wrap items-center gap-[8px]');
  });
  it('edge rows (frame state 3): Address not published, Not checked for this lot, None on record; Option 1 with no size; every favourite name', () => {
    const s = situation('edge_rows');
    const t = trackedProps(s);
    expect(rowLines(t, 0, s)).toEqual([T, '48 Larchmere Avenue', O1, 'Max build 2,670 sq ft · 248 m²', 'Latest nearby CoA approval', 'Address not published · 2 Sep 2026']);
    expect(rowLines(t, 1, s)).toEqual([T, '17 Brindle Court', O1, 'Max build 2,282 sq ft · 212 m²', 'Not checked for this lot']);
    expect(rowLines(t, 2, s)).toEqual([T, 'Address not published', O1, 'Max build 2,002 sq ft · 186 m²', 'None on record']);
    expect(rowLines(t, 3, s)).toEqual([T, '21 Brindle Court', O1, 'Max build Not yet evaluated', 'None on record']);
    expect(rowLines(t, 4, s)).toEqual([T, '22 Brindle Court', 'Your favourite: Detached House · Flat Roof', 'Max build 1,292 sq ft · 120 m²', 'None on record']);
    expect(rowLines(t, 5, s)).toEqual([T, '23 Brindle Court', 'Your favourite: Houseplex (4 Units)', 'Max build 3,229 sq ft · 300 m²', 'None on record']);
    expect(rowLines(t, 6, s)).toEqual([T, '24 Brindle Court', 'Your favourite: House + Secondary Suite', 'Max build 4,306 sq ft · 400 m²', 'None on record']);
    // task-138 (MF-141 C1, dated 2026-12-20; plan 3.8): + the favourites o9 to o13, one row each after Houseplex · 6 Units (29 to 33 Brindle Court), so every
    // new name key has a golden row; prior list the four names to Houseplex · 6 Units.
    const names = ['Garden Suite + House', 'Laneway Suite + House', 'Addition Back', 'Houseplex · 6 Units', 'Addition Back/Up', 'Expand Envelope · Full', 'Full Gut Job', 'Basement Reno · With Underpinning', 'Basement Reno · No Underpinning'];
    names.forEach((n, k) => expect(rowLines(t, 7 + k, s)).toEqual([T, `${25 + k} Brindle Court`, `Your favourite: ${n}`, 'Max build Not yet evaluated', 'None on record']));
  });
  it('an option id with no content name reads Not yet evaluated and draws no option line (never a number alone)', () => {
    const s = situation('unknown_option');
    // task-138 (MF-141 C1, dated 2026-12-20; plan 3.8): o9 is a named option now (Addition Back/Up), so the case names o14; prior fixture id o9.
    expect(JSON.stringify(s)).toContain('"optionId":"o14"');
    expect(rowLines(trackedProps(s), 0, s)).toEqual([T, '48 Larchmere Avenue', 'Max build Not yet evaluated', 'Latest nearby CoA approval', '42 Larchmere Ave · 14 Oct 2026']);
  });
  // task-552 (MF-139; RR-1178): View report is refused by pattern, so View interactive report is refused too; prior pattern /Max CoA build|Largest option|View report/.
  it('no drawn text in any golden or named case contains Max CoA build, Largest option or a View report control', () => {
    const BANNED = /Max CoA build|Largest option|\bview\b.*\breport\b/i;
    for (const w of ['View report', 'View interactive report']) expect(w).toMatch(BANNED); // planted twin
    for (const k of ALL) {
      const s = situation(k);
      expect([k, BANNED.test(textOf(trackedProps(s), s))]).toEqual([k, false]);
    }
  });
  it('manage: plain rows in the new order with Remove; no report line, mark or chevron; Done, the Removed notice and Dismiss', () => {
    const p = situation('manage_plain');
    const tp = trackedProps(p);
    expect(rowLines(tp, 0, p)).toEqual(['48 Larchmere Avenue', 'Your favourite: Detached House · Pitched Roof', 'Max build 2,670 sq ft · 248 m²', 'Latest nearby CoA approval', '42 Larchmere Ave · 14 Oct 2026', 'Remove']);
    expect(rowLines(tp, 1, p)).toEqual(['17 Brindle Court', O1, 'Max build 2,282 sq ft · 212 m²', '23 Brindle Ct · 3 Mar 2026', 'Remove']);
    expect(byKey(byTestID(tp, 'parcel-tracked-row-0')!, 'address')!.props.className).toBe('text-[18px] leading-[24px] font-bold text-report-ink');
    expect(byTestID(tp, 'parcel-tracked-rows')!.props.className).toBe('w-full border-b border-report-line');
    const s = situation('manage');
    const t = trackedProps(s);
    expect(textOf(byTestID(t, 'parcel-tracked-manage')!, s)).toBe('Done');
    expect(textOf(byTestID(t, 'parcel-tracked-notice')!, s)).toBe('Removed 48 Larchmere AvenueDismiss');
    expect(textOf(byTestID(t, 'parcel-tracked-meta')!, s)).toBe('2 tracked lots · Toronto, ON');
    for (const tree of [t, tp]) {
      expect(nodes(tree).some((n) => n.props.icon === 'ChevronRight' || n.props.key === 'mark' || n.props.key === 'report-line')).toBe(false);
      expect(refs(tree, 'content')).not.toContain('tracked.report_lead');
    }
    const rm = byTestID(t, 'parcel-tracked-remove-0')!;
    expect([resolveValue(rm.props.accessibilityLabel, ctxOf(s)), rm.props.onPress]).toEqual(['Remove 17 Brindle Court', { action: 'remove_lot', parcelId: { contract: 'contract_parcels_tracked.lots.0.parcelId' } }]);
  });
  it('remove failed for a lot with no address: the curly sentence with Address not published; one lot reads "1 tracked lot"', () => {
    const s = situation('remove_failed');
    const t = trackedProps(s);
    expect(textOf(byTestID(t, 'parcel-tracked-notice')!, s)).toBe('We couldn’t remove Address not published. Try again.Dismiss');
    expect(byTestID(t, 'parcel-tracked-notice')!.props.role).toBe('alert');
    expect(textOf(byTestID(t, 'parcel-tracked-meta')!, s)).toBe('1 tracked lot · Toronto, ON');
    expect(resolveValue(byTestID(t, 'parcel-tracked-remove-0')!.props.accessibilityLabel, ctxOf(s))).toBe('Remove Address not published');
    const one = situation('one_lot');
    expect(textOf(byTestID(trackedProps(one), 'parcel-tracked-meta')!, one)).toBe('1 tracked lot · Toronto, ON');
  });
  it('the empty, loading, error and offline pages draw no Manage; the empty page has the drawing and Search an address', () => {
    for (const k of ['empty', 'loading', 'error', 'offline']) expect([k, !!byTestID(trackedProps(situation(k)), 'parcel-tracked-manage')]).toEqual([k, false]);
    const t = trackedProps(situation('empty'));
    expect(byTestID(t, 'parcel-tracked-search')!.props.onPress).toEqual({ action: 'push', route: '/(app)/parcel-tool' });
    expect(nodes(byTestID(t, 'parcel-tracked-drawing')!).filter((n) => n.component === 'SvgPolygon').length).toBe(38);
  });
  it('no row text reads New (MF-59), a dash or a 0 size', () => {
    for (const k of ALL) {
      const s = situation(k);
      const all = textOf(trackedProps(s), s);
      expect([k, /\bNew\b|—|Max build 0/.test(all)]).toEqual([k, false]);
    }
  });
  it('the quoted words equal the content (RR-0967, RR-0973, RR-0974, RR-0542); the retired keys are gone', () => {
    expect([C['tracked.option_name_o1'], C['tracked.option_name_o2'], C['tracked.option_name_o3']]).toEqual(['Detached House · Pitched Roof', 'Detached House · Flat Roof', 'Houseplex ({n} Units)']);
    expect([C['tracked.option_one'], C['tracked.favourite'], C['tracked.max_build']]).toEqual(['Option 1 · ', 'Your favourite: ', 'Max build ']);
    expect([C['tracked.report_lead'], C['tracked.report_word']]).toEqual(['The Building Possibilities ', 'Report™']);
    expect([C['tracked.not_evaluated'], C['tracked.address_not_published']]).toEqual(['Not yet evaluated', 'Address not published']);
    expect([C['tracked.remove_failed'], C['tracked.meta_one']]).toEqual(['We couldn’t remove {address}. Try again.', '1 tracked lot · {jurisdiction}']);
    for (const k of ['tracked.largest', 'tracked.max_coa', 'tracked.view_report']) expect([k, k in C]).toEqual([k, false]);
    expect(JSON.stringify(C)).not.toMatch(/http|www|\$|maxbld\.ca/);
  });
});
