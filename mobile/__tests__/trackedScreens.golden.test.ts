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
import fs from 'node:fs';
import path from 'node:path';
import { resolveValue } from '@/components/surfaces/SurfaceRenderer';
import { TRACKED_DERIVED_NAMES, TRACKED_SLICE, trackedData, trackedProps, type TrackedSituation } from '@/components/surfaces/TrackedBinding';
import type { PropsNode } from '@/components/surfaces/SearchBinding';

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

describe('the Tracked Lots rows (T5)', () => {
  it('lots: per row, in order, the address, the two sizes, the option line and the nearby line, then View report', () => {
    const s = situation('lots');
    const t = trackedProps(s);
    expect(rowLines(t, 0, s)).toEqual(['48 Larchmere Avenue', 'Max build 2,670 sq ft · 248 m²', 'Max CoA build Not yet evaluated', 'Largest option: Detached House (Pitched Roof)',
      'Latest nearby CoA approval', '42 Larchmere Ave · 14 Oct 2026', 'View report']);
    expect(rowLines(t, 1, s)).toEqual(['17 Brindle Court', 'Max build 2,282 sq ft · 212 m²', 'Max CoA build Not yet evaluated', 'Largest option: Houseplex (4 Units)',
      '23 Brindle Ct · 3 Mar 2026', 'View report']);
    expect(rowLines(t, 2, s)).toEqual(['9 Oakhollow Crescent', 'Max build 2,002 sq ft · 186 m²', 'Max CoA build Not yet evaluated', 'Largest option: Detached House (Flat Roof)',
      'None on record', 'View report']);
    expect(textOf(byTestID(t, 'parcel-tracked-meta')!, s)).toBe('3 tracked lots · Toronto, ON');
    // the mark sits before View report and is hidden from the screen reader; the chevron closes the row
    const r = byTestID(t, 'parcel-tracked-row-0')!;
    const mark = nodes(r).find((n) => n.props.key === 'mark')!;
    expect([mark.props.importantForAccessibility, mark.props.accessibilityElementsHidden]).toEqual(['no-hide-descendants', true]);
    expect(nodes(mark).filter((n) => n.component === 'SvgPolygon').length).toBe(4);
    expect(nodes(r).some((n) => n.component === 'Icon' && n.props.icon === 'ChevronRight')).toBe(true);
    expect(r.props.onPress).toEqual({ action: 'push', route: '/(app)/parcel-tool/P-48' });
  });
  it('edge rows: no size reads Not yet evaluated with no option line; a null approval address and no address read Address not published', () => {
    const s = situation('edge_rows');
    const t = trackedProps(s);
    expect(rowLines(t, 0, s)).toEqual(['48 Larchmere Avenue', 'Max build 2,670 sq ft · 248 m²', 'Max CoA build Not yet evaluated', 'Largest option: Detached House (Pitched Roof)',
      'Latest nearby CoA approval', 'Address not published · 2 Sep 2026', 'View report']);
    expect(rowLines(t, 1, s)).toEqual(['17 Brindle Court', 'Max build Not yet evaluated', 'Max CoA build Not yet evaluated', 'Not checked for this lot', 'View report']);
    expect(rowLines(t, 2, s)).toEqual(['Address not published', 'Max build Not yet evaluated', 'Max CoA build Not yet evaluated', 'None on record', 'View report']);
  });
  it('MF-106 (task-484 commit 4, fold 8; RR-0539 Q-A, RR-0542): Option 4 as the largest; a favourite reads Your favourite, with its size or with Not yet evaluated', () => {
    const s = situation('edge_rows');
    const t = trackedProps(s);
    const tail = ['Max CoA build Not yet evaluated'];
    expect(rowLines(t, 3, s)).toEqual(['21 Brindle Court', 'Max build 4,306 sq ft · 400 m²', ...tail, 'Largest option: House with a Secondary Suite', 'None on record', 'View report']);
    expect(rowLines(t, 4, s)).toEqual(['22 Brindle Court', 'Max build 1,292 sq ft · 120 m²', ...tail, 'Your favourite: Detached House (Flat Roof)', 'None on record', 'View report']);
    // Dated 2026-12-01 (task-484; RR-0674 "Option 8 name: Houseplex (6 Units)", RR-0676): Option 8's name is the ruled name, no longer "Houseplex".
    // Dated 2026-12-06 (task-503, MF-113; RR-0777 a "task 503 a) yes", RR-0772 "yes Question: shall Option 6 become"; RR-0773 item 1 the phone keeps its own
    // copy, guarded here): prior pins 'Garden Suite + Detached house' and 'Laneway Suite'.
    const names = ['Garden Suite + Detached House', 'Laneway Suite + Detached House', 'Renovation (Expand Envelope)', 'Houseplex (6 Units)'];
    names.forEach((n, k) => expect(rowLines(t, 5 + k, s)).toEqual([`${23 + k} Brindle Court`, 'Max build Not yet evaluated', ...tail, `Your favourite: ${n}`, 'None on record', 'View report']));
  });
  it('an option id with no content name reads Not yet evaluated and draws no option line (never a number alone)', () => {
    const s = situation('unknown_option');
    expect(rowLines(trackedProps(s), 0, s)).toEqual(['48 Larchmere Avenue', 'Max build Not yet evaluated', 'Max CoA build Not yet evaluated', 'Latest nearby CoA approval',
      '42 Larchmere Ave · 14 Oct 2026', 'View report']);
  });
  it('manage: Done, the Removed notice and Dismiss, Remove on each row, no View report and no chevron', () => {
    const s = situation('manage');
    const t = trackedProps(s);
    expect(textOf(byTestID(t, 'parcel-tracked-manage')!, s)).toBe('Done');
    expect(textOf(byTestID(t, 'parcel-tracked-notice')!, s)).toBe('Removed 48 Larchmere AvenueDismiss');
    expect(textOf(byTestID(t, 'parcel-tracked-meta')!, s)).toBe('2 tracked lots · Toronto, ON');
    expect(refs(t, 'content')).not.toContain('tracked.view_report');
    expect(nodes(t).some((n) => n.props.icon === 'ChevronRight')).toBe(false);
    const rm = byTestID(t, 'parcel-tracked-remove-0')!;
    expect([resolveValue(rm.props.accessibilityLabel, ctxOf(s)), rm.props.onPress]).toEqual(['Remove 17 Brindle Court', { action: 'remove_lot', parcelId: { contract: 'contract_parcels_tracked.lots.0.parcelId' } }]);
  });
  it('remove failed for a lot with no address: the RR-0536 sentence with Address not published; one lot reads "1 tracked lot"', () => {
    const s = situation('remove_failed');
    const t = trackedProps(s);
    expect(textOf(byTestID(t, 'parcel-tracked-notice')!, s)).toBe("We couldn't remove Address not published. Try again.Dismiss");
    expect(byTestID(t, 'parcel-tracked-notice')!.props.role).toBe('alert');
    expect(textOf(byTestID(t, 'parcel-tracked-meta')!, s)).toBe('1 tracked lot · Toronto, ON');
    expect(resolveValue(byTestID(t, 'parcel-tracked-remove-0')!.props.accessibilityLabel, ctxOf(s))).toBe('Remove Address not published');
  });
  it('the empty, loading, error and offline pages draw no Manage; the empty page has the drawing and Search an address', () => {
    for (const k of ['empty', 'loading', 'error', 'offline']) expect([k, !!byTestID(trackedProps(situation(k)), 'parcel-tracked-manage')]).toEqual([k, false]);
    const t = trackedProps(situation('empty'));
    expect(byTestID(t, 'parcel-tracked-search')!.props.onPress).toEqual({ action: 'push', route: '/(app)/parcel-tool' });
    expect(nodes(byTestID(t, 'parcel-tracked-drawing')!).filter((n) => n.component === 'SvgPolygon').length).toBe(38);
  });
  // task-484 commit 5 fix (dated 2026-12-01; MF-106, plan fold 8): MF-55's heart is built (commit 4), so Your favourite is drawn on a favourite row and is
  // guarded by the fold 8 test above; it leaves this list (prior list: Your favourite, New, a dash, a 0 size).
  it('no row text reads New (MF-59), a dash or a 0 size', () => {
    for (const k of ALL) {
      const s = situation(k);
      const all = textOf(trackedProps(s), s);
      expect([k, /\bNew\b|—|Max build 0|Max CoA build 0/.test(all)]).toEqual([k, false]);
    }
  });
  it('the quoted words equal the content (RR-0536, RR-0538, RR-0539, RR-0542)', () => {
    expect([C['tracked.option_name_o1'], C['tracked.option_name_o2'], C['tracked.option_name_o3']]).toEqual(['Detached House (Pitched Roof)', 'Detached House (Flat Roof)', 'Houseplex ({n} Units)']);
    expect([C['tracked.not_evaluated'], C['tracked.address_not_published'], C['tracked.largest'], C['tracked.view_report']]).toEqual(['Not yet evaluated', 'Address not published', 'Largest option: {v}', 'View report']);
    expect([C['tracked.remove_failed'], C['tracked.meta_one']]).toEqual(["We couldn't remove {address}. Try again.", '1 tracked lot · {jurisdiction}']);
    expect(JSON.stringify(C)).not.toMatch(/http|www|\$|maxbld\.ca/);
  });
});
