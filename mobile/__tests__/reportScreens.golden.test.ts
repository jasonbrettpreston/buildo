/** @jest-environment node */
// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.2 dated note 2026-11-11 (MF-48: the mobile REPORT binding, the part ref),
//            §11a.7 dated note 2026-11-11 (the three approved state texts), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05, FE-31,
//            FE-32; approved mock v21 (MF-57 D-E pending style).
//
// MF-48 · the mobile REPORT props goldens (src/tests/fixtures/report-page/props/<state>.mobile.json, read from the repo path as the MF-35 golden test
// reads bindings.json). Each page golden's `view` is MF-57's pageViewOf output (re-proved by the root test report-mobile.logic.test.ts); here:
// T1 reportProps(view) / lifecycleProps(state) equal the committed props; every part of a view is shown in some UI state or is a declared unshown
// role (totality); T2 every pending part carries the pending style last; T3 no literal display text, every ref kind declared, every part ref
// resolves; T4 the REPORT layout rules (mapping.mobile.REPORT, keyed children, Text size/weight/report colour, exactly min-h-[44px]); T5 the binding
// throws on an unknown section kind, an unplaced part, an ad section without its ad. Each rule has a planted case.
// task-267 + task-317 (dated 2026-11-25, PLAN-267-v2 section 5): + the five loading screen goldens (checking, ready, holding, error_lines, miss_lines): T1
// checkedProps(checked, elapsed_ms, screen) equals the committed props; every derived ref resolves to a text of the server's checked view; the miss state
// carries Back to search (RR-0490 4 B) and the label Checks for this lot is content (RR-0493).
import fs from 'node:fs';
import path from 'node:path';
import { backProps, checkedProps, houseSectionProps, HOUSE_STATES, lifecycleProps, reportProps, reportScreenState, REPORT_UI_CLOSED, UNSHOWN, type CheckedView, type HeartState, type LifecycleState, type PageView, type PropsNode, type ReportScreen, type ReportUi, type ScreenSignals } from '@/components/surfaces/ReportBinding';
import { ICONS, resolveValue, type SurfaceActions } from '@/components/surfaces/SurfaceRenderer'; // task-564 C4: + ICONS (T20)
import { categoryLoopProps, type PageCount } from '@/components/surfaces/ReportBinding'; // task-564 C4 (T20); task-578 P4: the loop
import { REPORT_PAGE_LAYOUT as L, REPORT_PENDING } from '@/constants/reportPage';

type Json = Record<string, unknown>;
const MOBILE = path.resolve(__dirname, '..');
const REPO = path.resolve(MOBILE, '..');
const rj = (p: string): Json => JSON.parse(fs.readFileSync(p, 'utf8'));
const DIR = path.join(REPO, 'src/tests/fixtures/report-page/props');
// task-525 (MF-135 C4, dated 2026-12-11): + page_gallery (the v21 response with the gallery concepts); prior list the five below without it.
// task-138 (MF-141 C1, dated 2026-12-20; RR-1228): + page_renovation (the hand-authored response with the six renovation options shown and the house details
// entered); prior list the six above without it.
// task-556 (MF-144 C1, dated 2026-12-21; PLAN-556-v5 section 3.11): + page_house_details_open (the v21 response with the house details form open: the switch
// on, nothing stored); prior list without it.
const PAGE_STATES = ['page_all_null', 'page_gallery', 'page_house_details_open', 'page_no_ad', 'page_not_evaluated', 'page_option_hidden', 'page_renovation', 'page_v21'];
// task-532 (MF-131; PLAN-532-v3 section E, trap 9): the committed, off-by-default write mode of the five page props goldens. With REPORT_PROPS_WRITE=1, at
// module load and before the goldens are read, each page golden's `props` member (and nothing else) is replaced by reportProps(view) and the file is
// written in the form report-page-capture.ts writes (two-space JSON and a newline); the member order is kept. Unset, nothing is written.
if (process.env.REPORT_PROPS_WRITE === '1') {
  for (const n of PAGE_STATES) {
    const f = path.join(DIR, `${n}.mobile.json`);
    const g = rj(f);
    g.props = reportProps(g.view as PageView);
    fs.writeFileSync(f, `${JSON.stringify(g, null, 2)}\n`);
  }
}
const goldens =Object.fromEntries(fs.readdirSync(DIR).filter((f) => f.endsWith('.mobile.json')).sort().map((f) => [f.slice(0, -'.mobile.json'.length), rj(path.join(DIR, f))]));
const bindings = rj(path.join(REPO, 'scripts/surfaces/_schema/bindings.json')) as { mapping: { mobile: Record<string, string[]> }; touch_targets: { mobile: Record<string, string[]> }; ref_kinds: string[]; non_display_keys: string[] };
const LIFE_STATES = ['error', 'loading', 'miss'];
const CHECKED_STATES = ['checking', 'error_lines', 'holding', 'miss_lines', 'ready'];
const viewOf = (n: string): PageView => goldens[n]!.view as PageView;
const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v));
/** The 40 report-* colour keys (MF-83: 31 re-valued + amber-ink, amber-soft, stage, field; task-474 D-95, dated 2026-11-29: + report-band, report-wordmark,
 * report-amber-hi, report-small, report-deep) of mobile/tailwind.config.js (membership, not a prefix). Prior pin 35. */
const REPORT_COLOURS = [...new Set([...fs.readFileSync(path.join(MOBILE, 'tailwind.config.js'), 'utf8').matchAll(/'(report-[a-z-]+)':/g)].map((m) => m[1]!))]; // a Set: boxShadow 'report-card' (MF-83 fix 5) shares a name with the colour

const isNode = (v: unknown): v is PropsNode => typeof v === 'object' && v !== null && 'component' in v;
const nodes = (t: PropsNode): PropsNode[] => [t, ...t.children.filter(isNode).flatMap(nodes)];
const refs = (v: unknown, kind: string): string[] => {
  if (Array.isArray(v)) return v.flatMap((x) => refs(x, kind));
  if (typeof v !== 'object' || v === null) return [];
  const o = v as Json;
  if (Object.keys(o).length === 1 && kind in o) return [String(o[kind])];
  return Object.values(o).flatMap((x) => refs(x, kind));
};
// task-521 (MF-126, dated 2026-12-08): + the options sheet tree, so T1 totality and T4 run over the page, sheet, detail and options trees.
// task-532 (MF-131, dated 2026-12-09): + the See details bar tree (detailBar), so T1 totality and T4 cover it.
const both = (r: { page: PropsNode; sheet: PropsNode | null; detail?: PropsNode | null; detailBar?: PropsNode | null; options?: PropsNode | null }): PropsNode[] => [r.page, ...(r.sheet ? [r.sheet] : []), ...(r.detail ? [r.detail] : []), ...(r.detailBar ? [r.detailBar] : []), ...(r.options ? [r.options] : [])]; // MF-83: + the See details sheet tree
const optionIds = (v: PageView): string[] => v.sections.filter((s) => s.kind === 'option').map((s) => s.id);
const uiAll = (v: PageView, panel: 'size' | 'cost' | null, how: boolean): ReportUi => ({
  panel: Object.fromEntries(optionIds(v).map((id) => [id, panel])), how: Object.fromEntries(optionIds(v).map((id) => [id, how])),
});

/** T2: a Text whose part is pending ends with the pending style. */
export function pendingProblems(t: PropsNode, v: PageView): string[] {
  const out: string[] = [];
  for (const n of nodes(t).filter((x) => x.component === 'Text')) {
    for (const r of refs(n.children, 'part')) {
      const [id, at] = r.split('.');
      const p = v.sections.find((s) => s.id === id)?.parts[at as unknown as number];
      if (p?.kind === 'pending' && !String(n.props.className).endsWith(REPORT_PENDING)) out.push(`${String(n.props.key)}: pending part ${r} without the pending style last`);
      if (p && p.kind !== 'pending' && String(n.props.className).includes(REPORT_PENDING)) out.push(`${String(n.props.key)}: ${p.kind} part ${r} in the pending style`);
    }
  }
  return out;
}

/** T3: under a display key only refs of a declared kind, nodes, lists or true/false/null; never a string or a number. */
export function textProblems(v: unknown, at: string): string[] {
  if (typeof v === 'string') return [`raw string at ${at}`];
  if (typeof v === 'number') return [`number at ${at}`];
  if (v === null || typeof v === 'boolean' || v === undefined) return [];
  if (Array.isArray(v)) return v.flatMap((x, i) => textProblems(x, `${at}/${i}`));
  const o = v as Json;
  const keys = Object.keys(o);
  if (keys.length === 1 && bindings.ref_kinds.includes(keys[0]!)) return typeof o[keys[0]!] === 'string' ? [] : [`ref value not a string at ${at}`];
  return keys.filter((k) => !bindings.non_display_keys.includes(k) || (o[k] !== null && typeof o[k] === 'object')).flatMap((k) => textProblems(o[k], `${at}/${k}`));
}

/** T4: the REPORT layout rules. */
export function reportLayoutProblems(t: PropsNode, archetype = 'REPORT'): string[] {
  const out: string[] = [];
  const allowed = bindings.mapping.mobile[archetype] ?? [];
  const touch = bindings.touch_targets.mobile;
  const walk = (n: PropsNode, parent: PropsNode | null): void => {
    const at = String(n.props.key ?? n.component);
    if (!allowed.includes(n.component)) out.push(`${at}: ${n.component} is not in mapping.mobile.${archetype}`);
    if (parent && n.props.key === undefined) out.push(`${at}: a child node without a key`);
    const tk = String(n.props.className ?? '').split(/\s+/).filter(Boolean);
    if (n.component === 'Text') {
      if (!tk.some((x) => /^text-(xs|sm|base|lg|xl|2xl|\[\d+px\])$/.test(x))) out.push(`${at}: Text without a size`);
      // task-565 (MF-153 C3, dated 2026-12-23; the mock's bar address 800, .v4-addr b M:925; RR-1347): + extrabold. Prior: normal|medium|semibold|bold.
      if (!tk.some((x) => /^font-(normal|medium|semibold|bold|extrabold)$/.test(x))) out.push(`${at}: Text without a weight`);
      if (!tk.some((x) => x.startsWith('text-') && REPORT_COLOURS.includes(x.slice('text-'.length)))) out.push(`${at}: Text without a report colour`);
    }
    if (touch[n.component]) {
      const mins = tk.filter((x) => /(^|:)min-h-/.test(x));
      if (!touch[n.component]!.some((x) => tk.includes(x)) || mins.length !== 1) out.push(`${at}: ${n.component} min-h tokens ${JSON.stringify(mins)} (need exactly one of ${touch[n.component]!.join('|')})`);
    }
    for (const c of n.children) if (isNode(c)) walk(c, n);
  };
  walk(t, null);
  return out;
}

const noActions = {} as unknown as SurfaceActions;
const ctxOf = (v: PageView) => ({ content: {}, data: { contract: {}, derived: {}, page: v }, actions: noActions });

describe('MF-48 mobile REPORT props goldens', () => {
  // task-138 (MF-141 C1, dated 2026-12-20): + page_renovation; prior title '14 committed goldens: 6 page states (task-525: + page_gallery; prior 13 and 5), the 3
  // lifecycle states and the 5 loading screen states'.
  // task-556 (MF-144 C1, dated 2026-12-21): + page_house_details_open; prior title '15 committed goldens: 7 page states (task-138: + page_renovation; prior 14 and
  // 6), the 3 lifecycle states and the 5 loading screen states'.
  it('16 committed goldens: 8 page states (task-556: + page_house_details_open; prior 15 and 7), the 3 lifecycle states and the 5 loading screen states', () => {
    expect(Object.keys(goldens)).toEqual([...LIFE_STATES, ...PAGE_STATES, ...CHECKED_STATES].sort());
    // task-485 (dated 2026-12-10; MF-130, RR-0989): + report-stage-hi, report-stage-mid, report-stage-lo (the picture stage gradient stops, B5:88); prior 40.
    // task-578 P5 (dated 2026-12-24; MF-165): + report-rail-on, report-rail-ring, report-rail-check (the rail's pressed look, M:1398, M:1400); prior 43.
    expect(REPORT_COLOURS).toHaveLength(46); // task-474 D-95 (dated 2026-11-29): + report-band, report-wordmark, report-amber-hi, report-small, report-deep; prior 35
  });
  it('T1: reportProps(view) and lifecycleProps(state) equal the committed props exactly', () => {
    for (const n of PAGE_STATES) {
      const g = goldens[n]!;
      expect([n, g.target, g.surface, (g.view as PageView).target, (g.view as PageView).layout.details]).toEqual([n, 'mobile', 'mobile_parcel_detail', 'mobile', 'collapsed']);
      expect(reportProps(viewOf(n))).toStrictEqual(g.props);
    }
    for (const n of LIFE_STATES) expect(lifecycleProps(n as LifecycleState)).toStrictEqual(goldens[n]!.props);
    for (const n of CHECKED_STATES) {
      const g = goldens[n]!;
      expect(checkedProps(g.checked as CheckedView, g.elapsed_ms as number, g.screen as Exclude<ReportScreen, 'view'>)).toStrictEqual(g.props);
    }
  });
  it('task-267: every derived ref of a loading screen golden resolves to a text of its checked view; the screens draw their own end area and no Skip', () => {
    for (const n of CHECKED_STATES) {
      const g = goldens[n]!;
      const c = { content: {}, data: { contract: {}, derived: { checked: g.checked }, page: undefined }, actions: noActions };
      for (const r of refs(g.props, 'derived')) expect([n, r, typeof resolveValue({ derived: r }, c)]).toEqual([n, r, 'string']);
      const content = refs(g.props, 'content');
      expect([n, content[0]]).toEqual([n, n === 'miss_lines' ? 'states.lifecycle.miss' : 'checks.label']); // task-480 commit 7: a miss draws no label and no lines
      expect(JSON.stringify(g.props)).not.toContain('skip');
    }
    expect(refs(goldens.ready!.props, 'derived')).toEqual(expect.arrayContaining(['checked.ready.text', 'checked.open.text']));
    expect(refs(goldens.holding!.props, 'content')).toEqual(['checks.label', 'states.lifecycle.loading']);
    expect(refs(goldens.error_lines!.props, 'content')).toEqual(['checks.label', 'states.lifecycle.error', 'retry.text']);
    // Dated 2026-12-01 (task-480 commit 7, item 12; RR-0516 item 2, MORNING-DECISIONS.md:2677, operator verbatim "1 y 2 y ...", replaces RR-0492 item 2 for a
    // miss; the accepted mock screen 4, RR-0517 :2681; prior pin ['checks.label', 'states.lifecycle.miss', 'back_to_search.text']): a miss that arrives after
    // lines were shown draws the centred no-report screen, the same tree as the lifecycle miss, with no check lines.
    expect(refs(goldens.miss_lines!.props, 'content')).toEqual(['states.lifecycle.miss', 'miss.note', 'back_to_search.text']);
    expect(goldens.miss_lines!.props).toStrictEqual(lifecycleProps('miss'));
    expect(refs(goldens.checking!.props, 'content')).toEqual(['checks.label']);
    // the endings keep the lines as far as they got: the golden's lines are exactly those whose delay has come
    for (const n of CHECKED_STATES) {
      const g = goldens[n]!;
      const ck = g.checked as CheckedView;
      const shown = n === 'miss_lines' ? [] : ck.groups.flatMap((x) => x.lines.filter((l) => l.delay_ms <= (g.elapsed_ms as number)).map((l) => `line-${x.key}-${l.key}`)); // task-480 commit 7: a miss keeps no lines
      expect([n, nodes(g.props as unknown as PropsNode).map((x) => String(x.props.key)).filter((k) => k.startsWith('line-'))]).toEqual([n, shown]);
    }
  });
  // task-480 commit 7 (dated 2026-12-01; items 12 and 13; the phone walk PHONE-WALK-FINDINGS-20261126.md:4 "(c) ... the report ready button ... is hidden under
  // the naviational shell", "(d) Teh page is locked and you cant scroll", "(e) The bylaw results dated line needs to be much much smaller and located beneath
  // the button"; the accepted mock screens 3 (.pinned, .dates) and 4 (.centre), RR-0517 MD:2681; RR-0576 the dates line only with View report).
  it('task-480 item 13: the label and lines scroll; the end area is pinned after the scroll; the dates line only with View report, under it, at 10/14', () => {
    const kids = (n: string): PropsNode[] => (goldens[n]!.props as unknown as PropsNode).children as PropsNode[];
    expect(kids('checking').map((c) => [c.component, c.props.key])).toEqual([['ScrollView', 'checked-scroll']]);
    for (const [n, end] of [['ready', 'report-ready'], ['holding', 'report-holding'], ['error_lines', 'report-error']] as const) {
      expect([n, kids(n).map((c) => [c.component, c.props.key, c.props.testID ?? null])]).toEqual([n, [['ScrollView', 'checked-scroll', 'checked-scroll'], ['View', 'end', end]]]);
      expect([n, nodes(kids(n)[0]!).some((x) => x.props.key === 'end' || x.props.key === 'dates')]).toEqual([n, false]);
      expect([n, nodes(kids(n)[0]!).filter((x) => x.props.key === 'label' || String(x.props.key).startsWith('line-')).length > 0]).toEqual([n, true]);
    }
    const pinned = kids('ready')[1]!;
    expect(pinned.children.map((c) => (c as PropsNode).props.key)).toEqual(['ready', 'open', 'dates']);
    const dates = pinned.children[2] as PropsNode;
    expect(String(dates.props.className).split(' ')).toEqual(expect.arrayContaining(['text-[10px]', 'leading-[14px]', 'text-center']));
    expect(String(pinned.props.className).split(' ')).toEqual(expect.arrayContaining(['border-t', 'pt-[10px]', 'px-[20px]', 'pb-[12px]', 'gap-[6px]']));
    for (const n of ['checking', 'holding', 'error_lines']) expect([n, refs(goldens[n]!.props, 'derived').includes('checked.dates.text')]).toEqual([n, false]);
    const err = kids('error_lines')[1]!;
    expect(refs(err, 'content')).toEqual(['states.lifecycle.error', 'retry.text']);
  });
  // re-pin 2026-12-23 task-565 C8 (grounder ruling G-M2-SHELL-REMAINDER item 3; mock v34 .v23-state M:2061-2066, RR-1193 after RR-0517): Back to search is the
  // last child of the centred column, at least 200 wide; the 48 glyph with no tile ground; the heading 700 18/24; the note with no 260 cap; error has its own
  // column (T-N1). Prior: ['miss-centre', 'back-to-search'], the heading 20/26, the note max-w-[260px], the button border-report-field bg-transparent; error untouched.
  it('task-480 item 12: the miss is the centred screen: the glyph, the heading, the note, Back to search last at 48 px; loading untouched', () => {
    const m = lifecycleProps('miss');
    expect(m.children.map((c) => (c as PropsNode).props.key)).toEqual(['miss-centre']);
    const centre = m.children[0] as PropsNode;
    expect(centre.children.map((c) => (c as PropsNode).props.key)).toEqual(['miss-tile', 'message', 'miss-note', 'back-to-search']);
    expect(nodes(centre.children[0] as PropsNode).map((x) => x.component)).toEqual(['View', 'Svg', 'SvgPolygon', 'SvgLine', 'SvgLine']);
    expect(String((centre.children[1] as PropsNode).props.className).split(' ')).toEqual(expect.arrayContaining(['text-[18px]', 'leading-[24px]', 'font-bold']));
    expect(String((centre.children[2] as PropsNode).props.className).split(' ')).toEqual(expect.arrayContaining(['text-[14px]', 'leading-[20px]']));
    const back = centre.children[3] as PropsNode;
    expect([back.props.testID, back.props.onPress]).toEqual(['report-back-to-search', { action: 'back' }]);
    expect(String(back.props.className).split(' ')).toEqual(expect.arrayContaining(['min-h-[48px]', 'min-w-[200px]', 'rounded-[14px]', 'border-report-ink']));
    expect(checkedProps(goldens.miss_lines!.checked as CheckedView, 2500, 'miss')).toStrictEqual(m);
    for (const n of ['loading', 'error'] as const) expect(lifecycleProps(n)).toStrictEqual(goldens[n]!.props);
  });
  it('task-480 (Spec 99 8.3): the screen state reads no isFetching: the same signals with a refetch running give the same screen and pinned end', () => {
    const ck = goldens.ready!.checked as CheckedView;
    const base: ScreenSignals = { data: { page: null }, checked: ck, isError: false, elapsedMs: 30000, gaveUp: false, answeredThisVisit: false, opened: false, linesFull: false };
    for (const sig of [base, { ...base, data: { page: viewOf('page_v21') } }, { ...base, gaveUp: true }]) {
      expect(reportScreenState({ ...sig, isFetching: true } as ScreenSignals)).toEqual(reportScreenState({ ...sig, isFetching: false } as ScreenSignals));
    }
  });
  it('T1 totality: every part of every view is shown in some UI state (closed, a panel open, How? open) or is a declared unshown role', () => {
    for (const n of PAGE_STATES) {
      // task-525 (MF-135 C4, dated 2026-12-11): the gallery view is drawn with the concepts it was built from (the lookup hands them to the host), and every
      // gallery slide of every option is shown with its blueprint sheet open; prior form: viewOf(n) alone and the UI states below without the slides.
      // task-525 C7 label commit (dated 2026-12-11): and with the side pictures it was built from, so the From the side labels are drawn; prior form: concepts only.
      const v = n === 'page_gallery' ? { ...viewOf(n), concepts: (goldens[n]!.response_fixture as Json).concepts as PageView['concepts'], sides: (goldens[n]!.response_fixture as Json).sides as PageView['sides'] } : viewOf(n);
      const slides = v.sections.flatMap((s) => [...new Set(s.parts.filter((p) => p.role.startsWith('gal.')).map((p) => p.brief))].map((b): ReportUi => ({ ...REPORT_UI_CLOSED, slide: { [s.id]: b }, blueprint: { [s.id]: true } })));
      // MF-83: the sheet shows one panel at a time, so each option is opened on its own (size, How?, cost) as well as all at once
      const one = (id: string, panel: 'size' | 'cost' | null, how: boolean): ReportUi => ({ panel: { [id]: panel }, how: { [id]: how } });
      const uis = [REPORT_UI_CLOSED, uiAll(v, 'size', true), uiAll(v, 'cost', false), ...optionIds(v).flatMap((id) => [one(id, 'size', false), one(id, 'cost', false), one(id, null, true)]), ...slides];
      const shown = new Set(uis.flatMap((ui) => both(reportProps(v, ui)).flatMap((t) => refs(t, 'part'))));
      for (const s of v.sections) s.parts.forEach((p, i) => {
        const r = `${s.id}.${i}.${p.role}`;
        const unshown = (UNSHOWN[s.kind] ?? []).some((u) => u.role === p.role && (!u.whenPending || p.kind === 'pending'));
        expect([n, r, shown.has(r) || unshown]).toEqual([n, r, true]);
      });
      for (const s of v.sections.filter((x) => x.ad)) expect([...shown].filter((r) => r.startsWith(`${s.id}.ad.`)).sort()).toEqual([`${s.id}.ad.disclosure`, `${s.id}.ad.value`]);
    }
  });
  it('the variants: o1 hidden is absent, o2 not_evaluated has no scenario ad, page_no_ad has no ad ref, page_all_null shows the dash', () => {
    const ids = (n: string) => refs(both(reportProps(viewOf(n))), 'part').map((r) => r.split('.')[0]);
    expect(ids('page_v21')).toEqual(expect.arrayContaining(['o1', 'o2', 'o3', 'ad_o2']));
    expect(ids('page_option_hidden')).not.toContain('o1');
    expect(ids('page_not_evaluated')).not.toContain('ad_o2');
    expect(refs(both(reportProps(viewOf('page_no_ad'))), 'part').filter((r) => r.includes('.ad.'))).toEqual([]);
    const v = viewOf('page_all_null');
    expect(v.sections.flatMap((s) => s.parts).filter((p) => p.kind === 'value').every((p) => p.text === '—')).toBe(true);
  });
  it('T2: every pending part carries the pending style last, and no other part does (all goldens, every UI state)', () => {
    for (const n of PAGE_STATES) for (const ui of [REPORT_UI_CLOSED, uiAll(viewOf(n), 'size', true), uiAll(viewOf(n), 'cost', false)]) {
      for (const t of both(reportProps(viewOf(n), ui))) expect([n, pendingProblems(t, viewOf(n))]).toEqual([n, []]);
    }
  });
  it('T2 RED (planted): a pending part drawn in a value style, and a value part in the pending style', () => {
    const v = viewOf('page_v21');
    const t = reportProps(v).page;
    // task-484 commit 5 fix (dated 2026-12-01; MF-106): since commit 3 the option title is a page text, not a pending part, so the planted pending part is the
    // cost value (pending "available" until the cost run, RR-0656 item 2); prior plant: o1-title.
    const cost = nodes(t).find((x) => x.props.key === 'o1-cost-value')!;
    cost.props.className = String(cost.props.className).replace(REPORT_PENDING, '').trim();
    const value = nodes(t).find((x) => x.props.key === 'o1-size-value')!;
    value.props.className = `${String(value.props.className)} ${REPORT_PENDING}`;
    // task-497 (dated 2026-12-03; MF-113): the 22 face parts sit after the lot view and before the tiles, so each o1 tile part index moves up by 22; prior pins
    // o1.5.size.value, o1.13.cost.value (the same parts).
    // task-485 page table (dated 2026-12-10; MF-130): the number part sits after the label, so each o1 part index from the title on moves up by 1; prior pins
    // o1.27.size.value, o1.35.cost.value (the same parts).
    // task-132 (MF-119 C1a, dated 2026-12-18; RR-0997, RR-1016): the o1 cost badge before the cost value is removed, so the cost value index moves down by 1;
    // prior pin o1.36.cost.value (the same part).
    expect(pendingProblems(t, v)).toEqual(['o1-size-value: value part o1.28.size.value in the pending style', 'o1-cost-value: pending part o1.35.cost.value without the pending style last']); // tree order: the size tile, then the cost tile
  });
  it('T3: no literal display text in any tree; every ref kind is declared; every part ref resolves through SurfaceRenderer', () => {
    for (const n of Object.keys(goldens)) {
      const p = goldens[n]!.props as Json;
      expect([n, textProblems(p, n)]).toEqual([n, []]);
      if (PAGE_STATES.includes(n)) for (const r of refs(p, 'part')) expect(typeof resolveValue({ part: r }, ctxOf(viewOf(n)))).toBe('string');
    }
  });
  it('T3 RED (planted): a "2,670 sq ft" string, a number and an undeclared ref kind', () => {
    const t = clone(goldens.page_v21!.props) as { page: PropsNode };
    const value = nodes(t.page).find((x) => x.props.key === 'o1-size-value')!;
    value.children = ['2,670 sq ft' as unknown as PropsNode];
    value.props.accessibilityLabel = 42;
    value.props.accessibilityHint = { field: 'area_sqft' };
    const lines = textProblems(t, 'g');
    expect(lines).toHaveLength(3);
    expect(lines.filter((l) => /^raw string at g\/page\/.*\/children\/0$/.test(l))).toHaveLength(1);
    expect(lines.filter((l) => /^number at .*\/accessibilityLabel$/.test(l))).toHaveLength(1);
    expect(lines.filter((l) => /^raw string at .*\/accessibilityHint\/field$/.test(l))).toHaveLength(1);
  });
  it('T3 the part ref: a wrong index, a wrong role, ad.label, an unknown section and no page each throw', () => {
    const v = viewOf('page_v21');
    const c = ctxOf(v);
    // task-497 (dated 2026-12-03; MF-113): + 22 face parts before the tiles, so the o1 size parts are 27 and 28; prior pins o1.5, o1.6, and in the bad list
    // o1.6.size.value, o1.5.cost.value, o1.06.size.value (each the same wrong index, wrong role or padded index, moved by 22).
    // task-485 page table (dated 2026-12-10; MF-130): + the number part after the label, so the o1 size parts are 28 and 29; prior pins o1.27, o1.28.
    expect(resolveValue({ part: 'o1.28.size.value' }, c)).toBe('2,670'); // MF-57 D-J: the unit is its own part
    expect(resolveValue({ part: 'o1.29.size.unit' }, c)).toBe('sq ft');
    expect(resolveValue({ part: 'ad_o2.ad.disclosure' }, c)).toBe('Sponsored');
    // task-485 page table: the bad list moves by 1 as well (prior o1.28.size.value, o1.27.cost.value, o1.027.size.value)
    for (const bad of ['o1.29.size.value', 'o1.28.cost.value', 'ad_o2.ad.label', 'zz.0.title', 'o1.028.size.value', 'o1.x.size.value']) {
      expect(() => resolveValue({ part: bad }, c)).toThrow(`unresolved ref {"part":"${bad}"}`);
    }
    expect(() => resolveValue({ part: 'title.0.title' }, { ...c, data: { contract: {}, derived: {} } })).toThrow('unresolved ref');
  });
  it('T4: the REPORT layout rules hold on every golden tree and every UI state', () => {
    // MF-48 Stage B (dated 2026-11-12): + SafeAreaView, the Back bar's top safe area (the SEARCH and LIST form, edges {top: additive}).
    // task-492 C2 (dated 2026-12-03; fold F7; RR-0708 reading): + SvgXml, the loading animation's engine strings (prior pin ended at 'SvgLine').
    // task-521 (MF-126, dated 2026-12-08; RR-0922 item 2, the phone icon table gains the down chevron; draft v3 B-current.html:1079): + Icon, the bar chevron
    // beside the address (the closed Icon component SEARCH and LIST already map); prior pin ended at 'SvgXml'.
    // task-485 (MF-130, dated 2026-12-10; RR-0922 (3), the Expo image component): + Image, the option picture and its tiles; prior pin ended at 'Icon'.
    expect(bindings.mapping.mobile.REPORT).toEqual(['ScrollView', 'View', 'Text', 'Button', 'Input', 'ActivityIndicator', 'SafeAreaView', 'Svg', 'SvgPolygon', 'SvgLine', 'SvgXml', 'Icon', 'Image']);
    expect(['back', reportLayoutProblems(backProps()), textProblems(backProps(), 'back')]).toEqual(['back', [], []]);
    expect(['back+title', reportLayoutProblems(backProps(true)), textProblems(backProps(true), 'back')]).toEqual(['back+title', [], []]); // task-267: the bar names the lot
    // task-269 (PLAN-269-v6 M6): the bar's Track this lot in its three states keeps the REPORT layout rules (a 44 px Button, sized and coloured Text, refs only).
    // task-565 (MF-153 C3, dated 2026-12-23): the lot heart in its states (off, on, neutral, busy); prior states 'track', 'tracked', 'failed'.
    const heartStates = [{ tracked: false, busy: false }, { tracked: true, busy: false }, { tracked: null, busy: false }, { tracked: false, busy: true }];
    for (const t of heartStates) expect([t, reportLayoutProblems(backProps(true, t)), textProblems(backProps(true, t), 'back')]).toEqual([t, [], []]);
    // task-521 (MF-126): the address button (44 px, a hint ref, no literal text) and its chevron Icon node (RR-0922 item 2; the heart's form, ReportBinding.tsx).
    expect(['back+options', reportLayoutProblems(backProps(true, null, true)), textProblems(backProps(true, null, true), 'back')]).toEqual(['back+options', [], []]);
    expect(nodes(backProps(true, null, false)).some((n) => n.props.testID === 'report-options-open')).toBe(false);
    // task-572 C6 (T30; PLAN-572-v2 2.4): the Skip pill is off by default (byte-identical trees); on, one Button with the server's skip text, the page's
    // spoken label and the closed skip action, within the REPORT layout rules
    const calls: [boolean, Parameters<typeof backProps>[1], boolean][] = [[false, null, false], [true, null, false], [true, { tracked: false, busy: false }, true], [true, null, true]]; // task-565 C3: the heart state object (prior 'track')
    for (const [t, k, o] of calls) expect(backProps(t, k, o)).toStrictEqual(backProps(t, k, o, false));
    expect(nodes(backProps(true)).some((n) => n.props.testID === 'report-skip')).toBe(false);
    expect(['back+skip', reportLayoutProblems(backProps(true, null, false, true)), textProblems(backProps(true, null, false, true), 'back')]).toEqual(['back+skip', [], []]);
    const pill = nodes(backProps(true, null, false, true)).filter((n) => n.props.testID === 'report-skip');
    expect(pill).toHaveLength(1);
    expect(pill[0]!.props.accessibilityLabel).toEqual({ content: 'shell.skip_loading_animation' });
    expect(pill[0]!.props.onPress).toEqual({ action: 'skip' });
    expect(JSON.stringify(pill[0])).toContain('{"derived":"checked.skip.text"}');
    // review#9 (mock v34 :1573-1574): a 44 pt target holding a 32 pt visible pill: card fill, report-line border, the small shadow, muted 13/18 semibold
    // task-565 (MF-153 C3, dated 2026-12-23; M:1918-1920, every hit area at least 48): the target is 48 (prior min-h-[44px]).
    expect(String(pill[0]!.props.className)).toContain('min-h-[48px]');
    const inner = nodes(pill[0]!).find((n) => n.props.key === 'skip-pill');
    expect(String(inner?.props.className)).toBe('h-[32px] flex-row items-center rounded-full border border-report-line bg-report-card px-[14px] shadow-report-small');
    expect(String(nodes(pill[0]!).find((n) => n.props.key === 'skip-label')?.props.className)).toBe('text-[13px] leading-[18px] font-semibold text-report-muted');
    for (const n of Object.keys(goldens)) {
      const p = goldens[n]!.props as Json;
      for (const t of 'page' in p ? both(p as { page: PropsNode; sheet: PropsNode | null }) : [p as unknown as PropsNode]) expect([n, reportLayoutProblems(t)]).toEqual([n, []]);
    }
    for (const n of PAGE_STATES) for (const t of both(reportProps(viewOf(n), uiAll(viewOf(n), 'size', true)))) expect([n, reportLayoutProblems(t)]).toEqual([n, []]);
  });
  it('T4 RED (planted): a Card, a keyless child, a zinc colour, a Text without size, a Button min-h-11', () => {
    const t = reportProps(viewOf('page_v21')).page;
    const col = t.children[0] as PropsNode;
    col.children.push({ component: 'Card', props: {}, children: [] });
    const addr = nodes(t).find((x) => x.props.key === 'address-address')!;
    addr.props.className = 'text-[18px] font-semibold text-zinc-100';
    const legal = nodes(t).find((x) => x.props.key === 'legal-line')!;
    legal.props.className = 'font-normal text-report-muted';
    const btn = nodes(t).find((x) => x.props.key === 'o1-size-open')!;
    btn.props.className = String(btn.props.className).replace('min-h-[44px]', 'min-h-11');
    expect(reportLayoutProblems(t)).toEqual([
      'address-address: Text without a report colour',
      // Dated 2026-11-20 (task-354): the message names the whole list since 8a5387194 (2026-11-19, SUITE.FIX-2: touch_targets.mobile.Button lists 44 and 48 px).
      'o1-size-open: Button min-h tokens ["min-h-11"] (need exactly one of min-h-[44px]|min-h-[48px])',
      'legal-line: Text without a size',
      'Card: Card is not in mapping.mobile.REPORT',
      'Card: a child node without a key',
    ]);
    // A REPORT tree is not a SEARCH tree: the SEARCH list has no ScrollView-free REPORT allowance beyond its own parts.
    expect(reportLayoutProblems(t, 'SEARCH').some((l) => l.includes('is not in mapping.mobile.SEARCH'))).toBe(true);
  });
  it('T5: an unknown section kind, an unplaced part and an ad section without its ad throw', () => {
    const kind = clone(viewOf('page_v21'));
    kind.sections.push({ kind: 'carousel', id: 'x', parts: [] });
    expect(() => reportProps(kind)).toThrow('ReportBinding: unknown section kind carousel (x)');
    const extra = clone(viewOf('page_v21'));
    extra.sections.find((s) => s.id === 'legal')!.parts.push({ role: 'line2', brief: 'G1', kind: 'content', text: 'x' });
    expect(() => reportProps(extra)).toThrow('ReportBinding: part legal.1.line2 of a legal section is not placed');
    const shownCount = clone(viewOf('page_v21'));
    const o1 = shownCount.sections.find((s) => s.id === 'o1')!;
    const nbr = o1.parts.find((p) => p.role === 'nbr.swipe')!;
    nbr.role = 'nbr.carousel';
    expect(() => reportProps(shownCount)).toThrow(/part o1\.\d+\.nbr\.carousel of a option section is not placed/);
    const ad = clone(viewOf('page_v21'));
    delete ad.sections.find((s) => s.kind === 'ad')!.ad;
    expect(() => reportProps(ad)).toThrow('ReportBinding: ad section ad_o1 has no ad'); // task-560 (MF-148 C4, dated 2026-12-22; RR-1287, RR-1270 item 4): the first ad section is ad_o1; prior pin ad_o2
  });
  it('UI state (details_view inline, the in-place path): a size panel opens alone in its option; the opener label flips to the hide text; the expanded layout row opens all with no toggles', () => {
    const v0 = viewOf('page_v21');
    const v = { ...v0, layout: { ...v0.layout, details_view: 'inline' } };
    const keys = (ui: ReportUi): string[] => nodes(reportProps(v, ui).page).map((x) => String(x.props.key));
    const closed = keys(REPORT_UI_CLOSED);
    expect(closed.filter((k) => k.endsWith('-panel'))).toEqual([]);
    const open = reportProps(v, { panel: { o1: 'size' }, how: {} }).page;
    expect(nodes(open).map((x) => String(x.props.key)).filter((k) => k.endsWith('-panel'))).toEqual(['o1-size-panel']);
    const label = nodes(open).find((x) => x.props.key === 'o1-size-open-label')!;
    expect(refs(label.children, 'part')[0]).toMatch(/^o1\.\d+\.size\.panel\.hide$/);
    expect(nodes(open).find((x) => x.props.key === 'o1-size-open')!.props.accessibilityState).toEqual({ expanded: true });
    const wide = { ...v, layout: { ...v.layout, details: 'expanded' } };
    const ex = nodes(reportProps(wide).page).map((x) => String(x.props.key));
    // task-132 (MF-119 C2, dated 2026-12-19): Option 4 gains its size and cost panels; prior pin without o4-cost-panel and o4-size-panel.
    expect(ex.filter((k) => k.endsWith('-panel')).sort()).toEqual(['o1-cost-panel', 'o1-size-panel', 'o2-cost-panel', 'o2-size-panel', 'o3-cost-panel', 'o3-size-panel', 'o4-cost-panel', 'o4-size-panel']);
    expect(ex.filter((k) => /^o[0-9]+-.*(open|hide|how)$/.test(k))).toEqual([]); // the lot-size button stays (MF-57 D-K open)
  });
  // task-132 (MF-119 C2; RR-0632; plan 2.5): the Option 4 Suite Size box opens the size panel (toggle_panel, panel size) with the 44 px pill and is not wide;
  // the Option 3 unit tile stays wide with no opener; open, its label is the size panel's Hide.
  it('task-132: the o4 unit opener toggles the size panel, in the pill, and the box is not wide; o3 stays wide with none', () => {
    const v0 = viewOf('page_v21');
    const v = { ...v0, layout: { ...v0.layout, details_view: 'inline' } };
    const closed = nodes(reportProps(v, REPORT_UI_CLOSED).page);
    const u = closed.find((x) => x.props.key === 'o4-unit-open')!;
    expect(u.props.onPress).toEqual({ action: 'toggle_panel', option: 'o4', panel: 'size' });
    expect(u.props.testID).toBe('report-o4-unit-open');
    expect(u.props.className).toBe(L.pill);
    expect(closed.find((x) => x.props.key === 'o4-unit-tile')!.props.className).toBe(L.tile);
    expect(closed.find((x) => x.props.key === 'o3-unit-tile')!.props.className).toBe(L.tileWide);
    expect(closed.some((x) => x.props.key === 'o3-unit-open')).toBe(false);
    const open = nodes(reportProps(v, { panel: { o4: 'size' }, how: {} }).page);
    expect(refs(open.find((x) => x.props.key === 'o4-unit-open-label')!.children, 'part')[0]).toMatch(/^o4\.\d+\.size\.panel\.hide$/);
    expect(open.find((x) => x.props.key === 'o4-unit-open')!.props.accessibilityState).toEqual({ expanded: true });
  });
  it('MF-83 (FE-43) details_view sheet: the open panel or How? is the `detail` tree, never in the page; closed is null; the close action is close_detail', () => {
    const v = viewOf('page_v21');
    expect(v.layout.details_view).toBe('sheet');
    expect(reportProps(v).detail).toBeNull();
    const r = reportProps(v, { panel: { o1: 'size' }, how: {} });
    expect(nodes(r.page).map((x) => String(x.props.key)).filter((k) => k.endsWith('-panel'))).toEqual([]);
    expect(r.detail!.props.key).toBe('o1-size-panel');
    const h = reportProps(v, { panel: {}, how: { o1: true } });
    expect(h.detail!.props.key).toBe('o1-how-steps');
    expect(nodes(h.page).map((x) => String(x.props.key))).not.toContain('o1-how-steps');
    expect(() => reportProps({ ...v, layout: { ...v.layout, details_view: 'drawer' } })).toThrow('ReportBinding: unknown layout details_view drawer');
  });
  it('MF-83 group 2 (FE-42): a lot view in the view is drawn as Svg nodes from the sent coordinates (strings only, refs for texts); with no drawing nothing is drawn', () => {
    const fixture = (st: string): PageView => {
      const g = JSON.parse(fs.readFileSync(path.join(process.cwd(), '..', 'src/tests/fixtures/report-page', `${st}.mobile.json`), 'utf8'));
      return { target: 'mobile', layout: { details: 'collapsed', details_view: 'sheet' }, sections: g.rendered_tree.sections } as PageView;
    };
    const drawn = fixture('lot_view_drawn');
    const page = reportProps(drawn).page;
    expect(nodes(page).filter((x) => x.component === 'Svg')).toHaveLength(1);
    expect(nodes(page).filter((x) => x.component === 'SvgLine').map((x) => [x.props.stroke, x.props.x1])).toEqual([['#9a4a07', '100'], ['#1d1b18', '900'], ['#4d4841', '900'], ['#1d1b18', '100']]);
    expect(nodes(page).filter((x) => x.component === 'SvgPolygon').map((x) => x.props.points)).toEqual(['100,100 900,100 900,900 100,900', '200,200 800,200 800,800 200,800']);
    for (const r of refs(page, 'part')) expect(typeof resolveValue({ part: r }, ctxOf(drawn))).toBe('string');
    expect(nodes(reportProps(fixture('lot_view_shape')).page).filter((x) => x.component === 'SvgPolygon')).toHaveLength(1);
    // task-519 (MF-122; dated 2026-12-08): page_v21 now draws the strip chevron (an Svg) on Options 1 to 4, so the no-drawing case counts lot-view Svgs only;
    // prior pin: nodes(...).filter((x) => x.component === 'Svg') equal to [].
    expect(nodes(reportProps(viewOf('page_v21')).page).filter((x) => x.component === 'Svg' && String(x.props.key).endsWith('-lotview-svg'))).toEqual([]);
  });
  it('OUTPUT fold CR MED-1 / LOW-1: a served (not pending) notes count shows its chip when collapsed and none when expanded, without a throw; an unknown details value throws', () => {
    const v = clone(viewOf('page_v21'));
    const count = v.sections.find((s) => s.id === 'o1')!.parts.find((p) => p.role === 'size.count')!;
    count.kind = 'value';
    count.text = '3';
    // task-522 (MF-127 commit 2, dated 2026-12-07): Options 1 and 2 serve their filled count chip now, so the planted o1 chip is counted on o1 alone; prior pin:
    // every served size.count ref (only the planted one was served).
    expect(refs(reportProps(v).page, 'part').filter((r) => r.startsWith('o1.') && r.endsWith('.size.count'))).toHaveLength(1);
    const wide = { ...v, layout: { ...v.layout, details: 'expanded' } };
    expect(refs(reportProps(wide).page, 'part').filter((r) => r.endsWith('.size.count'))).toEqual([]);
    expect(() => reportProps({ ...v, layout: { ...v.layout, details: 'weird' } })).toThrow('ReportBinding: unknown layout details weird');
  });
  it('T9: the lifecycle trees show their approved content key, never a blank or the dash; loading has the spinner', () => {
    for (const n of LIFE_STATES) {
      const t = lifecycleProps(n as LifecycleState);
      // MF-48 Stage B (B-4 b): the error state also carries Retry, its text the content key retry.text ("Try again"). task-317 (RR-0490 4 B): the miss
      // state carries Back to search, its text the content key back_to_search.text.
      // task-480 commit 7 (dated 2026-12-01; item 12, the accepted mock screen 4): + miss.note on the miss (prior: the message and Back to search only).
      expect(refs(t, 'content')).toEqual([`states.lifecycle.${n}`, ...(n === 'error' ? ['retry.text'] : []), ...(n === 'miss' ? ['miss.note', 'back_to_search.text'] : [])]);
      expect(nodes(t).some((x) => x.component === 'ActivityIndicator')).toBe(n === 'loading');
    }
  });
});

// task-497 (MF-113; RR-0652 (f); RR-0703 items 2 and 4): the From above and From the side faces on the phone, the lot view's frame and the size-sheet row form
// reused. T8: in Options 1 and 2 each face is one View (testID report-<id>-above / -side) holding its label then its rows in the table order; the 375 px case
// (engineering standards; fold F20): the face View carries no fixed width, so the label wraps (flex-1) and the value keeps its width.
describe('task-497 the two faces on the phone (T8)', () => {
  const ROWS: Record<string, number> = { above: 6, side: 4 };
  it('page_v21: report-o1-above, report-o1-side, report-o2-above and report-o2-side, every face part placed in order; no fixed width', () => {
    const v = viewOf('page_v21');
    const all = nodes(reportProps(v).page);
    for (const id of ['o1', 'o2']) for (const view of ['above', 'side']) {
      const face = all.find((n) => n.props.testID === `report-${id}-${view}`);
      const parts = v.sections.find((x) => x.id === id)?.parts ?? [];
      const want = parts.flatMap((p, i) => (p.role.startsWith(`${view}.`) ? [`${id}.${i}.${p.role}`] : []));
      expect([id, view, want.length]).toEqual([id, view, 1 + 2 * (ROWS[view] as number)]);
      expect([id, view, face ? refs(face.children, 'part') : 'no face node']).toEqual([id, view, want]);
      const wide = face ? nodes(face).map((n) => String(n.props.className ?? '')).filter((c) => /(^|\s)(w-\[|min-w-|md:)/.test(c)) : [];
      expect([id, view, wide]).toEqual([id, view, []]);
    }
  });
});

// task-519 (MF-122 C2; RR-0794 draft v3, the operator 2026-11-10 "swieable sideways will work better"; RR-0667 ASK 2, existing pieces only): the neighbours
// project strip on the phone. A horizontal ScrollView (the REPORT set's ScrollView) named by the nbr.region part, of View and Text cards, one per brief B15.n;
// the card is 80% of the screen with v3's 280 px cap and the row's gap and end padding leave the next card in view; the description Text holds the whole City
// text on three lines with no added label; Swipe and its Svg chevron are hidden from assistive tech; nbr.scroll (the pointer word) is marked, not drawn.
describe('T8 task-519 the neighbours project strip', () => {
  const v = viewOf('page_v21');
  const page = reportProps(v).page;
  const partOf = (r: unknown): { role: string; text: string } | undefined => {
    const ref = (r as { part?: string } | null)?.part;
    if (typeof ref !== 'string') return undefined;
    const [id, at] = ref.split('.');
    return v.sections.find((x) => x.id === id)?.parts[Number(at)];
  };
  const byTest = (t: string): PropsNode | undefined => nodes(page).find((n) => n.props.testID === t);
  it('Options 1 to 4: a horizontal ScrollView named by nbr.region, holding one View row of View cards, one per B15.n', () => {
    for (const id of ['o1', 'o2', 'o3', 'o4']) {
      const sv = byTest(`report-${id}-nbr-strip`);
      expect(sv?.component).toBe('ScrollView');
      expect(sv?.props.horizontal).toBe(true);
      expect(partOf(sv?.props.accessibilityLabel)).toEqual(expect.objectContaining({ role: 'nbr.region', text: `Most recent nearby projects, Option ${id.slice(1)}` }));
      const row = sv?.children[0] as PropsNode;
      expect([row.component, String(row.props.className).split(' ')]).toEqual(['View', expect.arrayContaining(['flex-row', 'gap-[10px]', 'pr-[24px]'])]);
      const briefs = [...new Set((v.sections.find((x) => x.id === id)?.parts ?? []).filter((p) => p.role.startsWith('nbr.card.')).map((p) => p.brief))];
      expect(row.children.map((c) => (c as PropsNode).props.testID)).toEqual(briefs.map((b) => `report-${id}-nbr-card-${b}`));
      for (const c of row.children as PropsNode[]) expect(String(c.props.className).split(' ')).toEqual(expect.arrayContaining(['w-[80vw]', 'max-w-[280px]']));
    }
    // task-138 (MF-141 C1, dated 2026-12-20; RR-1228): Option 7 is hidden on a lot with no house details, so the v21 page holds o5, o6 and o8 after the strip
    // options; prior list ['o5', 'o6', 'o7', 'o8'].
    for (const id of ['o5', 'o6', 'o8']) expect([id, byTest(`report-${id}-nbr-strip`)]).toEqual([id, undefined]);
  });
  it('the description Text holds the raw City text, numberOfLines 3 and no added accessibilityLabel', () => {
    const descs = nodes(page).filter((n) => n.component === 'Text' && partOf(n.children[0])?.role === 'nbr.card.desc');
    expect(descs.length).toBeGreaterThan(0);
    for (const d of descs) {
      expect(d.props.numberOfLines).toBe(3);
      expect(d.props.accessibilityLabel).toBeUndefined();
      expect(partOf(d.children[0])?.text).toMatch(/^Construct /);
    }
  });
  it('Swipe sits beside an Svg chevron of two SvgLines, the pair hidden from assistive tech; the arrow is read as its word', () => {
    const row = nodes(page).find((n) => n.props.key === 'o1-nbr-swipe-row') as PropsNode;
    expect([row.props.accessibilityElementsHidden, row.props.importantForAccessibility]).toEqual([true, 'no-hide-descendants']);
    const [word, svg] = row.children as PropsNode[];
    expect([partOf(word?.children[0])?.text, svg?.component, (svg?.children as PropsNode[]).map((c) => c.component)]).toEqual(['Swipe', 'Svg', ['SvgLine', 'SvgLine']]);
    const arrows = nodes(page).filter((n) => n.component === 'Text' && partOf(n.children[0])?.role === 'nbr.card.row.arrow');
    expect(arrows.length).toBeGreaterThan(0);
    for (const a of arrows) expect(partOf(a.props.accessibilityLabel)).toEqual(expect.objectContaining({ role: 'nbr.card.row.arrow_sr', text: 'to' }));
  });
  it('the binding throws nothing on v21 and places every strip part (nbr.scroll marked, nbr.region consumed, every B15.n placed); no strip parts on a view without them', () => {
    expect(() => reportProps(v)).not.toThrow();
    expect(nodes(page).some((n) => n.component === 'Text' && partOf(n.children[0])?.role === 'nbr.scroll')).toBe(false);
    expect(UNSHOWN.option).toContainEqual({ role: 'nbr.scroll', whenPending: false });
    expect(UNSHOWN.option).toContainEqual({ role: 'bp.back', whenPending: false }); // task-525 C4 ruling 1: the web blueprint sheet's Back words, not drawn on the phone
    const planted = clone(v);
    const o1 = planted.sections.find((x) => x.id === 'o1')!;
    o1.parts.push({ role: 'nbr.card.address', brief: 'B15.99', kind: 'value', text: 'x' });
    o1.parts = o1.parts.filter((p) => p.role !== 'nbr.region');
    expect(() => reportProps(planted)).toThrow(/part o1\.\d+\.nbr\.card\.address of a option section is not placed/);
  });
});

// task-521 (MF-126): the This lot box parts are wide web only, so the phone lists them as not drawn; list.heading and close are placed by the options sheet.
describe('task-521 the summary box parts on the phone', () => {
  it('UNSHOWN.summary lists lot.heading, lot.label, lot.value and lot.all, never when pending only', () => {
    expect(UNSHOWN.summary).toEqual([{ role: 'lot.heading', whenPending: false }, { role: 'lot.label', whenPending: false }, { role: 'lot.value', whenPending: false }, { role: 'lot.all', whenPending: false }]);
  });
  it('every page state builds an options tree whose refs resolve, and the page tree places no box part', () => {
    for (const n of PAGE_STATES) {
      const r = reportProps(viewOf(n));
      expect([n, r.options === null]).toEqual([n, false]);
      for (const ref of refs(r.options as PropsNode, 'part')) expect(typeof resolveValue({ part: ref }, ctxOf(viewOf(n)))).toBe('string');
      expect(refs(r.page, 'part').filter((x) => /^summary\.\d+\.(lot\.|list\.heading|close)/.test(x))).toEqual([]);
    }
  });
});

// task-532 (MF-131; RR-0984 "the phone report shell looks nothing like the mock. That needs to be sorted", RR-1004 phone files only, RR-1009 and RR-1010 the
// cover house mark as the mock draws it; PLAN-532-v3 sections C and D): the phone report shell as B5 (B-draft-v4-candidate-5.html) draws it at phone width.
// The checks are functions (shellProblems below) so each has a planted case that must fail: a bordered tile, the label drawn inside the picture, a footer
// link without the 44 px floor, and the mark after the title.
const cls = (n: PropsNode | undefined): string[] => String(n?.props.className ?? '').split(/\s+/).filter(Boolean);
const kidNodes = (n: PropsNode | undefined): PropsNode[] => (n?.children ?? []).filter(isNode);
const roleOf = (v: PageView, r: string): string => { const [id, at] = r.split('.'); return v.sections.find((s) => s.id === id)?.parts[Number(at)]?.role ?? ''; };
const partRoles = (v: PageView, n: PropsNode | undefined): string[] => (n ? refs(n.children.filter((c) => !isNode(c)), 'part').map((r) => roleOf(v, r)) : []);
const byKey = (t: PropsNode, k: string): PropsNode | undefined => nodes(t).find((x) => x.props.key === k);
/** The shell rows of one page tree: each line a row that is not drawn as B5 draws it. */
export function shellProblems(t: PropsNode, v: PageView): string[] {
  const out: string[] = [];
  const col = kidNodes(t)[0];
  const cover = kidNodes(col)[0];
  if (cover?.props.testID !== 'report-cover') out.push('the cover is not the first child of the column');
  const row = byKey(t, 'title');
  const [mark, title] = kidNodes(row);
  if (mark?.props.testID !== 'report-cover-mark' || title?.component !== 'Text') out.push('the mark is not before the title in the title row');
  for (const o of v.sections.filter((s) => s.kind === 'option')) {
    const opt = byKey(t, o.id);
    if (!opt) continue;
    const kids = kidNodes(opt);
    if (kids[0]?.props.key !== `${o.id}-title-row`) out.push(`${o.id}: the title row is not the first child of the option`);
    const pic = byKey(opt, `${o.id}-picture`);
    if (pic && nodes(pic).some((n) => partRoles(v, n).some((r) => r === 'label' || r === 'title'))) out.push(`${o.id}: the label or the title is drawn inside the picture`);
    for (const k of nodes(opt).filter((n) => String(n.props.key).endsWith('-tile'))) if (cls(k).some((c) => c === 'border' || c.startsWith('border-report'))) out.push(`${String(k.props.key)}: a bordered tile`);
  }
  for (const b of nodes(t).filter((n) => String(n.props.testID ?? '').startsWith('report-footer-'))) if (!cls(b).includes('min-h-[44px]')) out.push(`${String(b.props.testID)}: a footer link under 44 px`);
  return out;
}

describe('task-532 the phone report shell as B5 draws it (MF-131)', () => {
  const v = viewOf('page_v21');
  const r = reportProps(v);
  const col = kidNodes(r.page)[0]!;
  const cover = kidNodes(col)[0]!;
  // task-565 (MF-153 C2, dated 2026-12-23; Spec 135 FE-76): the 430 px class is retired; the width cap is the host-only derived style shell.column (maxWidth colW,
  // reportShell.behaviour T-F6). Prior: 'column: max 430 centred, ...' with 'max-w-[430px]' in the list.
  it('column: centred, no fixed width cap class, 32 between sections, 16 sides, 24 top, 48 bottom; the host-only width style', () => {
    expect(cls(col)).toEqual(expect.arrayContaining(['mx-auto', 'w-full', 'gap-[32px]', 'px-[16px]', 'pt-[24px]', 'pb-[48px]']));
    expect(cls(col).filter((c) => c.startsWith('max-w-'))).toEqual([]);
    expect(col.props.style).toBeUndefined();
    expect(kidNodes(reportProps(v, undefined, null, 'o1').page)[0]!.props.style).toEqual({ derived: 'shell.column' });
  });
  it('cover: the white card first in the column holding the wordmark, the title row (mark then title with the nested TM), the address and the glance', () => {
    expect([cover.props.testID, cls(cover)]).toEqual(['report-cover', expect.arrayContaining(['rounded-[24px]', 'bg-report-card', 'px-[14px]', 'pt-[24px]', 'pb-[16px]', 'gap-[8px]'])]);
    expect(kidNodes(col).slice(1).map((n) => String(n.props.key)).filter((k) => ['title', 'address', 'summary'].includes(k))).toEqual([]);
    const [wm, row, addr, glance] = kidNodes(cover);
    expect([wm?.component, wm?.children, wm?.props.accentTail]).toEqual(['Text', [{ content: 'build.wordmark' }], 'text-report-wordmark']);
    expect(cls(wm)).toEqual(expect.arrayContaining(['text-[24px]', 'leading-[28px]', 'font-bold']));
    expect([row?.props.key, cls(row)]).toEqual(['title', expect.arrayContaining(['flex-row', 'items-start', 'gap-[10px]'])]);
    const [mark, title] = kidNodes(row);
    expect([mark?.props.testID, mark?.props['aria-hidden'], cls(mark)]).toEqual(['report-cover-mark', true, expect.arrayContaining(['h-[54px]', 'w-[54px]', 'mt-[8px]'])]);
    expect(kidNodes(mark).map((n) => [n.component, n.props.xml])).toEqual([['SvgXml', { derived: 'mark' }]]);
    expect([title?.props.role, cls(title)]).toEqual(['header', expect.arrayContaining(['flex-1', 'text-[28px]', 'leading-[34px]', 'font-bold'])]);
    expect(partRoles(v, title)).toEqual(['title']);
    // task-132 (MF-119 C3, dated 2026-12-19; RR-1018): the amber Report (title.accent, its own part, nested Text with titleAccent) comes before the TM; prior pin: the TM only.
    expect(kidNodes(title).map((n) => [n.component, n.children])).toEqual([['Text', [{ part: expect.stringMatching(/^title\.\d+\.title\.accent$/) }]], ['Text', [{ content: 'build.tm' }]]]);
    expect(cls(kidNodes(title)[0])).toEqual(expect.arrayContaining(['text-[28px]', 'leading-[34px]', 'font-bold', 'text-report-amber-ink']));
    const addrText = kidNodes(addr)[0];
    expect(cls(addrText)).toEqual(expect.arrayContaining(['text-[17px]', 'leading-[24px]', 'font-medium', 'text-report-muted']));
    expect(cls(addrText)).not.toContain('-mt-[16px]');
    expect(glance?.props.key).toBe('summary');
  });
  it('glance: three across on the page (31.5 %), no box; label, title on two lines over 32, max, then value and unit in one bold block; the options sheet keeps its rows', () => {
    const glance = kidNodes(cover)[3]!;
    const [heading, list] = kidNodes(glance);
    expect(partRoles(v, heading)).toEqual(['heading']);
    expect(cls(list)).toEqual(expect.arrayContaining(['flex-row', 'flex-wrap', 'justify-between', 'gap-y-[12px]']));
    const items = kidNodes(list);
    // task-138 (MF-141 C1, dated 2026-12-20; RR-1228): the six renovation options are hidden on the v21 lot (no stored renovation row), so seven items; prior pin 8.
    expect(items.length).toBe(7);
    for (const it of items) {
      expect([it.props.key, cls(it)]).toEqual([it.props.key, expect.arrayContaining(['w-[31.5%]'])]);
      expect(cls(it).some((c) => c === 'border' || c.startsWith('bg-'))).toBe(false);
      // task-485 (MF-130, dated 2026-12-10; RR-1004, RR-1018; B5 :375): the 56 px tile (BUILD_STAGE_LAYOUT.cellThumb) leads each item; prior: label first.
      const [tile, label, title, max, block] = kidNodes(it);
      expect([it.props.key, cls(tile)]).toEqual([it.props.key, ['h-[56px]', 'w-full', 'overflow-hidden', 'rounded-[10px]', 'bg-report-sky']]);
      expect([partRoles(v, label), cls(label)]).toEqual([['item.label'], expect.arrayContaining(['text-[13px]', 'leading-[16px]', 'font-semibold', 'text-report-amber-ink'])]);
      expect([partRoles(v, title), title?.props.numberOfLines, cls(title)]).toEqual([['item.title'], 2, expect.arrayContaining(['min-h-[32px]', 'text-[12px]', 'leading-[16px]', 'font-semibold'])]);
      expect([partRoles(v, max), cls(max)]).toEqual([['item.max'], expect.arrayContaining(['text-[13px]', 'leading-[17px]', 'text-report-soft'])]);
      const blockRoles = kidNodes(block).map((n) => partRoles(v, n)[0]);
      expect([it.props.key, blockRoles[0], blockRoles.every((x) => x === 'item.value' || x === 'item.unit')]).toEqual([it.props.key, 'item.value', true]); // Options 5 to 8 carry no unit part
      for (const n of kidNodes(block)) expect(cls(n)).toEqual(expect.arrayContaining(['text-[14px]', 'leading-[18px]', 'font-bold', 'text-report-ink']));
    }
    const sheetItems = kidNodes(byKey(r.options!, 'options-list'));
    expect(sheetItems.length).toBe(7); // task-138 (MF-141 C1, dated 2026-12-20): seven drawn options on the v21 lot; prior pin 8
    for (const it of sheetItems) {
      expect(cls(it)).toEqual(expect.arrayContaining(['border', 'rounded-[12px]', 'bg-report-card']));
      expect(cls(it)).not.toContain('w-[31.5%]');
    }
  });
  // task-565 (MF-153 C3, dated 2026-12-23; the mock's .v4-top, .v4-rb, .v4-addr M:919-925): re-pinned. Prior: 'bar: 56 high with the hairline and the small
  // shadow; Back is a 44 px round button ...' with min-h-[56px], border-b, shadow-report-small, pl-[4px], pr-[16px]; Back min-h-[44px] holding the icon; the
  // title 16/24 semibold.
  it('bar: 64 high on the paper with no hairline and no shadow; Back a 44 round card in a 48 hit Button holding ChevronLeft at 20; the title 800 16/20 in the pill', () => {
    const top = backProps(true, { tracked: false, busy: false });
    const bar = kidNodes(top)[0]!;
    expect(cls(bar)).toEqual(expect.arrayContaining(['h-[64px]', 'gap-[10px]', 'px-[16px]', 'bg-report-page']));
    expect(cls(bar).filter((c) => c === 'border-b' || c.startsWith('shadow-'))).toEqual([]);
    const back = byKey(top, 'back')!;
    expect([back.props.accessibilityLabel, cls(back)]).toEqual([{ content: 'back.text' }, expect.arrayContaining(['min-h-[48px]', 'h-[48px]', 'w-[48px]'])]);
    const round = kidNodes(back)[0]!;
    expect(cls(round)).toEqual(expect.arrayContaining(['h-[44px]', 'w-[44px]', 'rounded-full', 'border', 'bg-report-card']));
    expect(kidNodes(round).map((n) => [n.component, n.props.icon, n.props.size])).toEqual([['Icon', 'ChevronLeft', 20]]);
    const pill = byKey(top, 'pill')!;
    // re-pin 2026-12-24 task-565 C9 (mock .v15-app .v4-addr padding 0 6 0 14, M:1692). Prior: 'px-[18px]'.
    expect(cls(pill)).toEqual(expect.arrayContaining(['h-[48px]', 'rounded-full', 'pl-[14px]', 'pr-[6px]', 'flex-1']));
    expect(kidNodes(pill).map((n) => n.props.key)).toEqual(['title', 'track']);
    // task-565 C11 (mock .v15-trk margin-right -14, M:1609; set shell at C10: -16 overlapped the gear by 1 px and cut the heart's reach to 47)
    expect(cls(byKey(top, 'track'))).toEqual(expect.arrayContaining(['-mr-[14px]']));
    expect(cls(byKey(top, 'title'))).toEqual(expect.arrayContaining(['text-[16px]', 'leading-[20px]', 'font-extrabold']));
    expect([byKey(top, 'title')!.props.numberOfLines, byKey(top, 'title')!.children]).toEqual([1, [{ derived: 'address_short' }]]);
  });
  it('option: the card at radius 24 and padding 8 with no border; the title row first (label, title as header, then the heart), above the picture; no picture head', () => {
    const heart: HeartState = { favourite: null, busy: false, failed: null, unloaded: false };
    const withHeart = reportProps(v, REPORT_UI_CLOSED, heart);
    for (const id of optionIds(v)) {
      for (const [t, h] of [[r.page, false], [withHeart.page, true]] as const) {
        const opt = byKey(t, id)!;
        expect([id, cls(opt)]).toEqual([id, expect.arrayContaining(['rounded-[24px]', 'p-[8px]', 'bg-report-outer'])]);
        expect([id, cls(opt).includes('border')]).toEqual([id, false]);
        const kids = kidNodes(opt);
        const row = kids[0]!;
        expect([id, row.props.key, cls(row)]).toEqual([id, `${id}-title-row`, expect.arrayContaining(['flex-row', 'items-start', 'gap-[12px]', 'px-[12px]', 'pt-[12px]', 'pb-[16px]'])]);
        expect([id, kids.findIndex((k) => k.props.key === `${id}-picture`) > 0]).toEqual([id, true]);
        // task-485 page table (dated 2026-12-10; MF-130; RR-1018 item 3): every option now carries its number part, so the row leads with the 28 px badge
        // (the label part its spoken name) and the text column holds the title only; prior: the text column held the label and the title.
        const [badge, text, ...rest] = kidNodes(row);
        expect([id, badge?.props.key, partRoles(v, kidNodes(badge!)[0]!)[0]]).toEqual([id, `${id}-badge`, 'number']);
        expect([id, kidNodes(text).map((n) => partRoles(v, n)[0])]).toEqual([id, ['title']]);
        expect([id, kidNodes(text)[0]?.props.role, cls(kidNodes(text)[0])]).toEqual([id, 'header', expect.arrayContaining(['text-[22px]', 'leading-[28px]', 'font-bold'])]);
        expect([id, rest.map((n) => n.props.testID)]).toEqual([id, h ? [`report-${id}-heart`] : []]);
        expect([id, nodes(opt).some((n) => n.props.key === `${id}-heart-row` || n.props.key === `${id}-head`)]).toEqual([id, false]);
      }
    }
    expect(shellProblems(r.page, v)).toEqual([]);
    expect(shellProblems(withHeart.page, v)).toEqual([]);
  });
  it('tiles: left aligned, no border, radius 16, value 30/36; the badge across the top edge at 13/18; the pill radius 12 with the small shadow; the count chip amber-soft 13/20', () => {
    const t = byKey(r.page, 'o1-size-tile')!;
    expect(cls(t)).toEqual(expect.arrayContaining(['flex-1', 'items-start', 'rounded-[16px]', 'bg-report-tile', 'pt-[24px]', 'pr-[12px]', 'pb-[12px]', 'pl-[16px]']));
    expect(cls(t).some((c) => c === 'border' || c === 'items-center' || c === 'text-center')).toBe(false);
    expect(cls(byKey(r.page, 'o1-size-label'))).not.toContain('text-center');
    expect(cls(byKey(r.page, 'o1-size-value'))).toEqual(expect.arrayContaining(['text-[30px]', 'leading-[36px]', 'font-bold']));
    expect(cls(byKey(r.page, 'o1-size-unit'))).toEqual(expect.arrayContaining(['text-[14px]', 'leading-[20px]', 'font-semibold', 'text-report-muted']));
    expect(cls(byKey(r.page, 'o1-size-badge'))).toEqual(expect.arrayContaining(['absolute', '-top-[12px]', 'left-[12px]', 'text-[13px]', 'leading-[18px]']));
    const pill = byKey(r.page, 'o1-size-open')!;
    expect(cls(pill)).toEqual(expect.arrayContaining(['rounded-[12px]', 'shadow-report-small', 'min-h-[44px]']));
    expect(cls(pill)).not.toContain('rounded-full');
    expect(cls(byKey(r.page, 'o1-size-open-label'))).toEqual(expect.arrayContaining(['text-[14px]', 'leading-[20px]']));
    expect(cls(byKey(r.page, 'o1-size-count'))).toEqual(expect.arrayContaining(['bg-report-amber-soft', 'text-report-amber-ink', 'text-[13px]', 'leading-[20px]', 'font-bold', 'h-[20px]', 'min-w-[20px]', 'px-[6px]']));
  });
  it('questions: one divider above the block, no inner boxes; a hairline between questions; question 18/24, answer 17/28', () => {
    const vars = byKey(r.page, 'o1-vars')!;
    expect(cls(vars)).toEqual(expect.arrayContaining(['mt-[32px]', 'pt-[32px]', 'border-t', 'border-report-line', 'gap-[12px]']));
    const big = byKey(r.page, 'o1-bigger')!;
    expect(cls(big).some((c) => c === 'border' || c.startsWith('bg-') || /^p[xytb]?-/.test(c))).toBe(false);
    expect(cls(byKey(r.page, 'o1-nbr'))).toEqual(expect.arrayContaining(['border-t', 'border-report-line', 'pt-[24px]', 'mt-[16px]']));
    expect(cls(big)).not.toContain('border-t');
    expect(cls(byKey(r.page, 'o1-bigger-q'))).toEqual(expect.arrayContaining(['text-[18px]', 'leading-[24px]', 'font-semibold']));
    expect(cls(byKey(r.page, 'o1-bigger-answer'))).toEqual(expect.arrayContaining(['text-[17px]', 'leading-[28px]', 'font-normal']));
  });
  it('footer: the three links first (Terms, Privacy, Help: open_page, 44 px), then change, sources (the dated part, not pending), the legal sentence, the Sources line, copyright', () => {
    const f = byKey(r.page, 'footer')!;
    expect(cls(f)).toEqual(expect.arrayContaining(['border-t', 'border-report-button-border', 'pt-[24px]', 'gap-[8px]']));
    const [links, ...texts] = kidNodes(f);
    expect(cls(links)).toEqual(expect.arrayContaining(['flex-row', 'flex-wrap', 'gap-x-[24px]']));
    expect(kidNodes(links).map((b) => [b.component, b.props.testID, b.props.onPress, cls(b).includes('min-h-[44px]'), refs(b, 'content')])).toEqual(
      (['terms', 'privacy', 'help'] as const).map((p) => ['Button', `report-footer-${p}`, { action: 'open_page', page: p }, true, [`footer.${p}`]]),
    );
    for (const b of kidNodes(links)) expect(cls(kidNodes(b)[0])).toEqual(expect.arrayContaining(['text-[13px]', 'leading-[18px]', 'font-normal', 'text-report-muted']));
    // task-132 (MF-119 C3, dated 2026-12-19; RR-1001 item 6, RR-1016): + the legal sentence and the Sources line before the copyright; prior pin: change, sources, copyright.
    expect(texts.map((n) => partRoles(v, n)[0])).toEqual(['change', 'sources', 'legal', 'sources.text', 'copyright']);
    for (const n of texts) expect(cls(n)).toEqual(expect.arrayContaining(['text-[13px]', 'leading-[18px]', 'text-report-soft']));
    const src = v.sections.find((s) => s.kind === 'footer')!.parts.find((p) => p.role === 'sources')!;
    expect(src.kind).not.toBe('pending');
  });
  it('See details bar: a separate tree (back to close_detail spoken as detail.back, the option title part, the panel heading part); none while closed; How? heads with its sheet title', () => {
    expect(r.detailBar).toBeNull();
    const open = reportProps(v, { panel: { o1: 'size' }, how: {} });
    const bar = open.detailBar!;
    const back = nodes(bar).find((n) => n.props.testID === 'report-detail-back')!;
    expect([back.component, back.props.onPress, back.props.accessibilityLabel, kidNodes(back).map((n) => n.props.icon)]).toEqual(['Button', { action: 'close_detail' }, { content: 'detail.back' }, ['ChevronLeft']]);
    const texts = nodes(bar).filter((n) => n.component === 'Text').map((n) => partRoles(v, n)[0]);
    expect(texts).toEqual(['title', 'size.panel.h']);
    expect(nodes(bar).filter((n) => n.component === 'Text').map((n) => cls(n).slice(0, 2))).toEqual([['text-[13px]', 'leading-[18px]'], ['text-[17px]', 'leading-[22px]']]);
    // the picker shows a part twice: the option title is in the bar and in the option card
    const titleRef = refs(bar, 'part').find((x) => roleOf(v, x) === 'title');
    expect(refs(open.page, 'part')).toContain(titleRef);
    // task-553 (MF-140 C1, dated 2026-12-20; RR-1192 item 3, RR-1195; draft v4 candidate 5 :1837 "Building bigger</h2>"): How? heads with its sheet title
    // part bigger.how.h on Options 1 to 4; prior pin ['title', 'bigger.q'] on o1. The open How? detail tree passes the layout and text rules (the 375 px check).
    for (const o of ['o1', 'o2', 'o3', 'o4']) {
      const h = reportProps(v, { panel: {}, how: { [o]: true } });
      expect([o, nodes(h.detailBar!).filter((n) => n.component === 'Text').map((n) => partRoles(v, n)[0])]).toEqual([o, ['title', 'bigger.how.h']]);
      expect([o, reportLayoutProblems(h.detail!), textProblems(h.detail!, 'detail')]).toEqual([o, [], []]);
    }
    // planted: an option with How? and no title part still heads with its question (the bigger.q fallback stays for a later option binding the link alone).
    const untitled = clone(v);
    const o1 = untitled.sections.find((x) => x.id === 'o1')!;
    o1.parts = o1.parts.filter((p) => p.role !== 'bigger.how.h');
    expect(nodes(reportProps(untitled, { panel: {}, how: { o1: true } }).detailBar!).filter((n) => n.component === 'Text').map((n) => partRoles(untitled, n)[0])).toEqual(['title', 'bigger.q']);
    expect([reportLayoutProblems(bar), textProblems(bar, 'detailBar')]).toEqual([[], []]);
    const inline = { ...v, layout: { ...v.layout, details_view: 'inline' } };
    expect(reportProps(inline, { panel: { o1: 'size' }, how: {} }).detailBar).toBeNull();
  });
  it('RED (planted): a bordered tile, the label drawn inside the picture, a footer link under 44 px, the mark after the title each fail', () => {
    const plant = (f: (t: PropsNode) => void): string[] => { const t = clone(r.page); f(t); return shellProblems(t, v); };
    expect(plant((t) => { const k = byKey(t, 'o1-size-tile')!; k.props.className = `${String(k.props.className)} border border-report-line`; })).toEqual(['o1-size-tile: a bordered tile']);
    expect(plant((t) => {
      const opt = byKey(t, 'o1')!;
      const row = opt.children.shift() as PropsNode;
      const pic = byKey(opt, 'o1-picture')!;
      pic.children.push(...row.children);
      opt.children.unshift({ component: 'View', props: { key: 'x' }, children: [] });
    })).toEqual(['o1: the title row is not the first child of the option', 'o1: the label or the title is drawn inside the picture']);
    expect(plant((t) => { const b = nodes(t).find((n) => n.props.testID === 'report-footer-help')!; b.props.className = String(b.props.className).replace('min-h-[44px]', 'min-h-[40px]'); })).toEqual(['report-footer-help: a footer link under 44 px']);
    expect(plant((t) => { const row = byKey(t, 'title')!; row.children.reverse(); })).toEqual(['the mark is not before the title in the title row']);
  });
});

// task-138 (MF-141 C1; PLAN-138-v2 sections 3.1, 3.6, 4.1 T9, T14, T15 and 4.4; RR-1222, RR-1225, RR-1228): the six renovation options on the phone, read from
// the page_renovation golden (the six shown with the house details entered; Addition Back/Up waits, as the mock's Back and up draws it).
const SIX = ['o7', 'o9', 'o10', 'o11', 'o12', 'o13'];
const SUFFIX: Record<string, string> = { o7: ': Back', o9: ': Back and up', o10: ': Expand to the full envelope', o11: ': Gut job (envelope unchanged)', o12: ': Basement underpinning', o13: ': Basement renovation (no underpinning)' };
/** T15: the problems of one tree: a Text node that draws a tile suffix part (the suffix is the spoken name inside See details, never drawn). */
export function suffixDrawn(t: PropsNode, v: PageView): string[] {
  return nodes(t).filter((n) => n.component === 'Text').flatMap((n) => partRoles(v, n).filter((r) => r === 'size.suffix' || r === 'cost.suffix').map((r) => `${String(n.props.key)}: draws ${r}`));
}
describe('task-138 (MF-141) the six renovation options on the phone', () => {
  const v = (): PageView => viewOf('page_renovation');
  const sec = (id: string) => v().sections.find((s) => s.id === id)!;
  it('page_renovation holds thirteen option sections in page order, the six with no label or number part; the v21 page holds none of the six', () => {
    expect(optionIds(v())).toEqual(['o1', 'o2', 'o3', 'o4', 'o5', 'o6', 'o7', 'o9', 'o10', 'o11', 'o12', 'o13', 'o8']);
    for (const id of SIX) expect([id, sec(id).parts.filter((p) => p.role === 'label' || p.role === 'number').length]).toEqual([id, 0]);
    expect(optionIds(viewOf('page_v21')).filter((id) => SIX.includes(id))).toEqual([]);
  });
  it('T9 totality: every part of the six is placed or marked in the closed tree and with each sheet open; planted: an unplaced role throws', () => {
    const one = (id: string, panel: 'size' | 'cost' | null): ReportUi => ({ panel: { [id]: panel }, how: {} });
    for (const id of SIX) {
      const shown = new Set([REPORT_UI_CLOSED, one(id, 'size'), one(id, 'cost')].flatMap((ui) => both(reportProps(v(), ui)).flatMap((t) => refs(t, 'part'))));
      sec(id).parts.forEach((p, i) => {
        const unshown = (UNSHOWN.option ?? []).some((u) => u.role === p.role && (!u.whenPending || p.kind === 'pending'));
        expect([id, i, p.role, shown.has(`${id}.${i}.${p.role}`) || unshown]).toEqual([id, i, p.role, true]);
      });
    }
    const planted = clone(v());
    planted.sections.find((s) => s.id === 'o11')!.parts.push({ role: 'bigger.how.h', brief: 'B12', kind: 'content', text: 'x' });
    expect(() => reportProps(planted)).toThrow(/part o11\.\d+\.bigger\.how\.h of a option section is not placed/);
  });
  it('no number badge on the six: the title row holds the title (no line cap, no font cap) then the heart; Option 8 keeps its badge', () => {
    const heart: HeartState = { favourite: null, busy: false, failed: null, unloaded: false };
    const t = reportProps(v(), REPORT_UI_CLOSED, heart).page;
    for (const id of SIX) {
      const row = byKey(t, `${id}-title-row`)!;
      expect([id, byKey(t, `${id}-badge`)]).toEqual([id, undefined]);
      const [text, ...rest] = kidNodes(row);
      expect([id, kidNodes(text).map((n) => partRoles(v(), n)[0])]).toEqual([id, ['title']]);
      const title = kidNodes(text)[0]!;
      expect([id, title.props.numberOfLines, title.props.maxFontSizeMultiplier]).toEqual([id, undefined, undefined]);
      expect([id, rest.map((n) => n.props.testID)]).toEqual([id, [`report-${id}-heart`]]);
    }
    expect(partRoles(v(), kidNodes(byKey(t, 'o8-badge'))[0])).toEqual(['number']);
  });
  it('T14: the heart of a section with no label is named by its title; planted: a section with neither a label nor a title part is refused', () => {
    const heart: HeartState = { favourite: 'o9', busy: false, failed: null, unloaded: false };
    const t = reportProps(v(), REPORT_UI_CLOSED, heart).page;
    const name = (id: string) => byKey(t, `${id}-heart`)!.props.accessibilityLabel as { text: unknown; vars: { label: { part: string } } };
    expect(name('o7').text).toEqual({ content: 'heart.mark' });
    expect(roleOf(v(), name('o7').vars.label.part)).toBe('title');
    expect(resolveValue(name('o7').vars.label, ctxOf(v()))).toBe('Addition Back');
    expect(name('o9').text).toEqual({ content: 'heart.marked' });
    expect(resolveValue(name('o13').vars.label, ctxOf(v()))).toBe('Basement Reno · No Underpinning');
    expect(roleOf(v(), name('o1').vars.label.part)).toBe('label');
    const planted = clone(v());
    const o10 = planted.sections.find((s) => s.id === 'o10')!;
    o10.parts = o10.parts.filter((p) => p.role !== 'title');
    expect(() => reportProps(planted, REPORT_UI_CLOSED, heart)).toThrow(/o10.*neither a label nor a title part/);
  });
  it('T15: each See details button of the six is spoken as See details and the option suffix, from its suffix part; the suffix is never drawn; planted: a drawn suffix fails', () => {
    const t = reportProps(v()).page;
    for (const id of SIX) for (const pre of ['size', 'cost']) {
      const b = byKey(t, `${id}-${pre}-open`)!;
      const ref = (b.props.accessibilityLabel as { part: string }).part;
      expect([id, pre, roleOf(v(), ref)]).toEqual([id, pre, `${pre}.suffix`]);
      expect([id, pre, resolveValue({ part: ref }, ctxOf(v()))]).toEqual([id, pre, `See details${SUFFIX[id]}`]);
    }
    for (const ui of [REPORT_UI_CLOSED, uiAll(v(), 'size', false), uiAll(v(), 'cost', false)]) for (const tr of both(reportProps(v(), ui))) expect(suffixDrawn(tr, v())).toEqual([]);
    expect(byKey(reportProps(viewOf('page_v21')).page, 'o1-size-open')!.props.accessibilityLabel).toBeUndefined();
    // task-138 (MF-141 C2, dated 2026-12-20; route ruling Sonnet-Route-138-C2, correction 1): the open button reads its visible Hide details, so it carries no suffix label; the part stays placed.
    for (const id of SIX) for (const pre of ['size', 'cost'] as const) {
      const open = reportProps(v(), { panel: { [id]: pre }, how: {} }).page;
      expect([id, pre, byKey(open, `${id}-${pre}-open`)!.props.accessibilityLabel]).toEqual([id, pre, undefined]);
    }
    const planted = clone(t);
    const tile = byKey(planted, 'o7-size-tile')!;
    const ref = (byKey(planted, 'o7-size-open')!.props.accessibilityLabel as { part: string }).part;
    tile.children.push({ component: 'Text', props: { key: 'x' }, children: [{ part: ref } as unknown as PropsNode] });
    expect(suffixDrawn(planted, v())).toEqual(['x: draws size.suffix']);
  });
  it('the tiles of the six: Size (up to) and Total build cost (estimate); Addition Back/Up waits with the dash and the waiting phrase', () => {
    const t = reportProps(v()).page;
    const text = (k: string) => { const n = byKey(t, k); return n ? resolveValue(n.children[0], ctxOf(v())) : undefined; };
    for (const id of SIX) expect([id, text(`${id}-size-label`), text(`${id}-size-sub`), text(`${id}-cost-label`), text(`${id}-cost-sub`)]).toEqual([id, 'Size', '(up to)', 'Total build cost', '(estimate)']);
    expect(text('o7-size-value')).toBe('540');
    expect([text('o9-size-value'), text('o9-cost-value')]).toEqual(['—', 'Not yet evaluated']);
  });
  it('4.4 the 375 px layout check: the open size and cost sheets of the six and their bars pass the layout and text rules', () => {
    for (const id of SIX) for (const panel of ['size', 'cost'] as const) {
      const r = reportProps(v(), { panel: { [id]: panel }, how: {} });
      expect([id, panel, reportLayoutProblems(r.detail!), textProblems(r.detail!, 'detail'), reportLayoutProblems(r.detailBar!), textProblems(r.detailBar!, 'bar')]).toEqual([id, panel, [], [], [], []]);
    }
    expect([reportLayoutProblems(reportProps(v()).page), shellProblems(reportProps(v()).page, v())]).toEqual([[], []]);
  });
  it('the glance and the options sheet list thirteen items; the six items carry no label', () => {
    const r = reportProps(v());
    const items = kidNodes(kidNodes(kidNodes(kidNodes(kidNodes(r.page)[0])[0])[3])[1]); // the column, the cover, the glance, its list (the task-532 glance test form)
    expect(items.map((n) => n.props.testID)).toEqual(optionIds(v()).map((id) => `report-summary-${id}`));
    for (const it of items) {
      const id = String(it.props.testID).slice('report-summary-'.length);
      expect([id, nodes(it).some((n) => partRoles(v(), n).includes('item.label'))]).toEqual([id, !SIX.includes(id)]);
    }
    expect(kidNodes(byKey(r.options!, 'options-list')).length).toBe(13);
  });
});

// TA8 (task-554, MF-142 C1; PLAN-554-v4 sections 3.1 to 3.4 and AC12; RR-1224, RR-1225): the faces of the six renovation options on the phone, from the same
// parts the web draws (no renderer edit). Each face is one View (report-<id>-above / -side) holding its label then its rows in table order (the task-497 T8 form);
// no fixed width (375 px); a Rear value with nothing stored reads the dash and the rows after it keep their own figures.
describe('TA8 task-554 the two faces on the six renovation options (page_renovation)', () => {
  const v = (): PageView => viewOf('page_renovation');
  const ROWS: Record<string, number> = { above: 4, side: 3 };
  it('report-<id>-above and report-<id>-side on each of the six, every face part placed in order; no fixed width', () => {
    const all = nodes(reportProps(v()).page);
    for (const id of SIX) for (const view of ['above', 'side']) {
      const face = all.find((n) => n.props.testID === `report-${id}-${view}`);
      const parts = v().sections.find((x) => x.id === id)?.parts ?? [];
      const want = parts.flatMap((p, i) => (p.role.startsWith(`${view}.`) ? [`${id}.${i}.${p.role}`] : []));
      expect([id, view, want.length]).toEqual([id, view, 1 + 2 * (ROWS[view] as number)]);
      expect([id, view, face ? refs(face.children, 'part') : 'no face node']).toEqual([id, view, want]);
      const wide = face ? nodes(face).map((n) => String(n.props.className ?? '')).filter((c) => /(^|\s)(w-\[|min-w-|md:)/.test(c)) : [];
      expect([id, view, wide]).toEqual([id, view, []]);
    }
  });
  it('o7 face texts are its Back figures; the five read the waiting phrase on every row value', () => {
    const texts = (id: string, role: string): string[] => (v().sections.find((x) => x.id === id)?.parts ?? []).filter((p) => p.role === role).map((p) => p.text);
    expect(texts('o7', 'above.row.label')).toEqual(['Addition', 'Width', 'Rear', 'Footprint']);
    expect(texts('o7', 'above.row.value')).toEqual(['14.2 ft (4.32 m)', '19.1 ft (5.81 m)', '19.9 ft (6.08 m)', '270 sq ft · 25 m²']);
    expect(texts('o7', 'side.row.value')).toEqual(['2', '18.2 ft (5.54 m)', '17.2 ft (5.24 m)']);
    for (const id of SIX.slice(1)) expect([id, [...texts(id, 'above.row.value'), ...texts(id, 'side.row.value')]]).toEqual([id, Array(7).fill('Not yet evaluated')]);
  });
  it('a Rear value with nothing stored reads the dash and Footprint keeps its figure (the k-th label beside the k-th value)', () => {
    const planted = clone(v());
    const o7 = planted.sections.find((x) => x.id === 'o7')!;
    const rear = o7.parts.filter((p) => p.role === 'above.row.value')[2]!;
    rear.text = '—';
    const face = nodes(reportProps(planted).page).find((n) => n.props.testID === 'report-o7-above')!;
    const rows = face.children.filter(isNode).slice(1).map((row) => refs(row.children, 'part').map((r) => o7.parts[Number(r.split('.')[1])]!.text));
    expect(rows).toEqual([['Addition', '14.2 ft (4.32 m)'], ['Width', '19.1 ft (5.81 m)'], ['Rear', '—'], ['Footprint', '270 sq ft · 25 m²']]);
  });
});

// task-556 (MF-144; route ruling Sonnet-Route-556-C2 amendment A1; FE-07): the F02 report_house_details_entry surface declares the mobile platform. Its six
// mobile goldens (src/tests/fixtures/surfaces/report_house_details_entry/<state>.mobile.json, written by scripts/surfaces/house-details-golden-capture.ts and
// copied by emit-mobile-surfaces.mjs) are the report page's house_details section drawn in each F02 state from the page table's parts (houseSectionProps
// over the page_house_details_open view, with the house value the lookup attaches); no form renderer of its own. Every part ref resolves to a string.
describe('task-556 report_house_details_entry mobile goldens (the house details section in each F02 state)', () => {
  const copy = rj(path.join(__dirname, 'fixtures/surfaces/report_house_details_entry.goldens.json'));
  const f02 = copy.goldens as Record<string, Json>;
  const desc = rj(path.join(REPO, 'scripts/surfaces/parcel_product/F02/surfaces/report_house_details_entry.descriptor.json')) as { identity: { platforms: string[] }; states: Array<{ name: string; golden: string }> };
  const page = rj(path.join(REPO, 'src/tests/fixtures/report-page/props/page_house_details_open.mobile.json'));
  const hv = { ...(page.view as PageView), house: (page.response_fixture as Json).house } as PageView;
  const lineOf = (n: PropsNode): unknown[] => {
    if (n.props.testID === 'report-house-line') return n.children as unknown[];
    for (const c of n.children) if (isNode(c)) { const r = lineOf(c); if (r.length) return r; }
    return [];
  };
  it('the descriptor declares web and mobile; one mobile golden per F02 state, each equal to the section drawn in that state', () => {
    expect(desc.identity.platforms).toEqual(['web', 'mobile']);
    expect(Object.keys(f02).sort()).toEqual(desc.states.map((s) => s.golden).sort());
    for (const s of desc.states) expect([s.name, (f02[s.golden] as Json).props]).toEqual([s.name, houseSectionProps(hv, s.name)]);
    for (const s of desc.states) for (const r of refs((f02[s.golden] as Json).props as PropsNode, 'part')) expect(typeof resolveValue({ part: r }, ctxOf(hv))).toBe('string');
  });
  it('the line of each state is its page part (error, hit, sign_in, offline); static and loading show none; loading is busy; hit is locked', () => {
    const line = (s: string): string => JSON.stringify(lineOf(houseSectionProps(hv, s)));
    expect([line('static'), line('loading')]).toEqual(['[]', '[]']);
    for (const [s, role] of [['error', 'line.error'], ['hit', 'line.hit'], ['unauthorized', 'line.sign_in'], ['offline', 'line.offline']]) expect([s, line(s as string)]).toEqual([s, expect.stringContaining(`.${role}"`)]);
    expect([HOUSE_STATES.loading?.busy, HOUSE_STATES.hit?.locked]).toEqual([true, true]);
  });
  it('UNSHOWN.house_details lists the eight line roles, never when pending only', () => {
    expect(UNSHOWN.house_details).toEqual(['footprint', 'basement', 'too_large', 'hit', 'sign_in', 'offline', 'error', 'rate_limited'].map((l) => ({ role: `line.${l}`, whenPending: false })));
  });
  it('RED: a state with no house form state throws; a view with no house details section throws', () => {
    expect(() => houseSectionProps(hv, 'rate_limited')).toThrow('no house form state rate_limited');
    expect(() => houseSectionProps(viewOf('page_v21'), 'static')).toThrow('draws no house details section');
  });
});

// task-564 (MF-152 C4; PLAN-564-v2 section 5 T20): the category chip row (categoryChipsProps) in every state: for each of the 8 page props views with counts
// absent, the sample (4, 6 locked, 2), a zero chip, the vacant reading (Renovate 0, locked) and the unlocked reading (Renovate 5), nothing throws, every
// derived ref resolves to a server word, every Icon name is in the closed ICONS table, and the T3 and T4 rules hold (no literal display text, keyed
// children, exactly one min-h token on each Button, sized and report-coloured Text).
// task-578 P4 (dated 2026-12-24): the chips are the three-copy loop (categoryLoopProps); the word refs are by category id (cats.<id>.word, prior
// counts.<i>.word), so each server word is read three times in CAT_ORDER; the loop's ref and mask refs resolve to the host's objects.
describe('task-564 T20 the category chips in every state', () => {
  const ORDER = ['nb', 'ren', 'rent'];
  const item = (category: string, word: string, count: number, locked: boolean): PageCount => ({ category, word, count, locked });
  // The press data { action, option, category } is action data, not display text: the select_chip argument category is not in bindings.json
  // non_display_keys (the By-laws chips carry it too, and no committed golden draws a pressed chip), so T3's text rule reads each tree with onPress
  // removed; the press data itself is pinned by the behaviour test (T14).
  const noPress = (t: PropsNode): PropsNode => ({ ...t, props: Object.fromEntries(Object.entries(t.props).filter(([k]) => k !== 'onPress')), children: t.children.map((c) => (isNode(c) ? noPress(c) : c)) });
  const nb = item('nb', 'New Build', 4, false);
  const rent = item('rent', 'Rental Build', 2, false);
  const CASES: Array<[string, PageCount[] | undefined]> = [
    ['absent', undefined],
    ['sample', [nb, item('ren', 'Renovate Existing', 6, true), rent]],
    ['zero', [nb, item('ren', 'Renovate Existing', 6, true), item('rent', 'Rental Build', 0, false)]],
    ['vacant', [nb, item('ren', 'Renovate Existing', 0, true), rent]],
    ['unlocked', [nb, item('ren', 'Renovate Existing', 5, false), rent]],
  ];
  it('T20 every state draws the chips without a throw; refs resolve, icons are in ICONS, the layout rules hold, no literal text', () => {
    for (const n of PAGE_STATES) for (const [label, counts] of CASES) {
      const v = { ...viewOf(n), ...(counts === undefined ? {} : { counts }) } as PageView;
      let tree: PropsNode | null = null;
      expect(() => { tree = categoryLoopProps(v, 'nb', ORDER); }).not.toThrow();
      if (counts === undefined) { expect([n, label, tree]).toEqual([n, label, null]); continue; }
      const t = tree as unknown as PropsNode;
      const ctx = { content: {}, data: { contract: {}, derived: { cats: Object.fromEntries(counts.map((c) => [c.category, c])), loop: { ref: { current: null }, mask: null }, shell: { loopMask: {} } }, page: v }, actions: noActions };
      const words = refs(t, 'derived').filter((r) => r.startsWith('cats.'));
      for (const r of words) expect([n, label, typeof resolveValue({ derived: r }, ctx)]).toEqual([n, label, 'string']);
      expect(words.map((r) => resolveValue({ derived: r }, ctx))).toEqual([0, 1, 2].flatMap(() => ORDER.map((c) => counts.find((x) => x.category === c)!.word)));
      expect(refs(t, 'derived').filter((r) => !r.startsWith('cats.')).map((r) => typeof resolveValue({ derived: r }, ctx))).toEqual(['object', 'object', 'object']);
      for (const i of nodes(t).filter((x) => x.component === 'Icon')) expect(Object.keys(ICONS)).toContain(String(i.props.icon));
      expect([n, label, reportLayoutProblems(t), textProblems(noPress(t), label)]).toEqual([n, label, [], []]);
    }
  });
  it('T20 planted: a chip Text with a literal string fails the no-literal rule', () => {
    const t = clone(categoryLoopProps({ ...viewOf('page_v21'), counts: CASES[1]![1] } as PageView, 'nb', ORDER)) as unknown as PropsNode;
    const text = nodes(t).find((x) => x.component === 'Text')!;
    text.children = ['New Build' as unknown as PropsNode];
    expect(textProblems(noPress(t), 'p')).toEqual(['raw string at p/children/0/children/0/children/0/children/0/children/0']); // task-578 P4: one level deeper (the loop wrapper)
  });
});

// task-578 (MF-165 P2, ADOPT.NAV; RR-1350, RR-1382, RR-1388 item 3): the words of the category nav, the option rail, the lock sentences and the Coming soon
// tag are screen content keys with the approved mock v34 values (LABELS M:3284; shell.categories from the nav aria-label M:6495; report.rear_pitched_only
// from the rearFlat literal M:6761, its rear word a {rear} placeholder as report.flat_rear_not_offered has). The values are quoted from the mock, never read.
describe('task-578 P2 the rail and nav words', () => {
  const SCREEN = require('@/components/surfaces/ReportBinding') as { SCREEN_CONTENT_KEYS: readonly string[]; REPORT_SLICE: { content: Record<string, string> } };
  const MOCK: Record<string, string> = {
    'report.flat_roof': 'Flat roof', 'report.6_units': '6 units', 'report.secondary_suite': 'Secondary suite', 'report.garden_suite': 'Garden suite',
    'report.laneway_suite': 'Laneway suite', 'report.add': 'Add on', 'report.inside': 'Inside', 'report.back_up': 'Back + up', 'report.envelope': 'Envelope',
    'report.gut_job': 'Gut job', 'row.basement': 'Basement', 'report.underpinning': 'Underpinning',
    'report.flat_rear_not_offered': 'Flat roof is not offered with the {rear}.', 'report.rear_pitched_only': 'The {rear} comes with a pitched roof only.',
    'shell.options': 'Options', 'shell.categories': 'Categories', 'soon.h': 'Coming soon',
  };
  it('P2 every new key is a screen content key and the slice holds the mock value', () => {
    expect(Object.keys(MOCK).filter((k) => !SCREEN.SCREEN_CONTENT_KEYS.includes(k))).toEqual([]);
    expect(Object.fromEntries(Object.keys(MOCK).map((k) => [k, SCREEN.REPORT_SLICE.content[k]]))).toEqual(MOCK);
  });
  it('P2 every content key the rail list names is a key of the slice', () => {
    const rail = rj(path.join(REPO, 'scripts/surfaces/_schema/report-page.json')).rail as { rows: { chips?: { text: string; lane_text?: string }[]; states?: { to: Record<string, { lock?: string }> }[]; groups?: { text: string; chips: { text: string }[] }[] }[] };
    const keys = new Set<string>();
    for (const r of rail.rows) {
      for (const c of r.chips ?? []) { keys.add(c.text); if (c.lane_text) keys.add(c.lane_text); }
      for (const s of r.states ?? []) for (const t of Object.values(s.to)) if (t.lock) keys.add(t.lock);
      for (const g of r.groups ?? []) { keys.add(g.text); for (const c of g.chips) keys.add(c.text); }
    }
    expect([...keys].filter((k) => typeof SCREEN.REPORT_SLICE.content[k] !== 'string')).toEqual([]);
  });
});
