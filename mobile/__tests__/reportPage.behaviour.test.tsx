// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-33 (one render smoke per archetype per platform: the mobile REPORT case),
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.2, §11b.4 dated notes 2026-11-11 (MF-48: the host and the existing bottom
//            sheet), docs/specs/03-mobile/98_mobile_testing_protocol.md 98:79 dated note 2026-11-10 (H9: a render smoke is not a snapshot);
//            approved mock v21 behaviour (oq "mock v13 details panels": one panel open per option, "Hide details" while open; H0 the sheet).
//
// MF-48 · the mobile REPORT render smoke and behaviour (Stage A: the host mounted in the test, nowhere in the app). The page goldens render through
// ReportPageHost and the shared SurfaceRenderer without a throw; the panels, How?, the sheet and the read-only sheet controls behave as on the web
// (ReportPageToggles); the lifecycle states show their approved texts. @gorhom/bottom-sheet is its published jest mock (children always rendered),
// so the sheet's open state is read from its `index` prop (0 open, -1 closed).
require('react-native-css-interop/test');
import * as React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { BackHandler, ScrollView, StyleSheet, View } from 'react-native';
import BottomSheet, { BottomSheetBackdrop, type BottomSheetBackdropProps } from '@gorhom/bottom-sheet';
import { act, fireEvent, render, renderHook, screen, within } from '@testing-library/react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useHeart, useTrackedLotWrites } from '@/hooks/useTrackedLots';
import { ReportPageHost, REPORT_UI } from '@/components/surfaces/ReportPageHost';
import { SurfaceRenderer, type ReportActions, type SurfaceActions, type SurfaceTree } from '@/components/surfaces/SurfaceRenderer';
import { LIFECYCLE_CONTENT_KEYS, REPORT_SLICE, REPORT_UI_CLOSED, SCREEN_CONTENT_KEYS, categoryLoopProps, reportProps, type HeartState, type LifecycleState, type PageCount, type PageView, type PropsNode } from '@/components/surfaces/ReportBinding'; // task-564 C4: + CATEGORY_CHIP, categoryChipsProps, chipSelected, PageCount
import { REPORT_PAGE_LAYOUT as LAYOUT } from '@/constants/reportPage'; // task-564 C4 (T13, T15: the zero chip classes)
import { ReportPageViewSchema } from '@/lib/schemas';
import { REPORT_HEX } from '@/constants/reportPage';

// The published mock has no __esModule flag, so its `default` is spread under one for the default import.
jest.mock('@gorhom/bottom-sheet', () => ({ __esModule: true, ...jest.requireActual('@gorhom/bottom-sheet/mock') }));
// task-269 T8: the real tracked-lots write hook, over a mocked client (no network, no token).
const mockFetch = jest.fn();
jest.mock('@/lib/apiClient', () => ({ fetchWithAuth: (...a: unknown[]) => mockFetch(...a) }));
jest.mock('@/store/authStore', () => ({ useAuthStore: (sel: (s: unknown) => unknown) => sel({ accessToken: 't' }) }));
jest.mock('@sentry/react-native', () => ({ captureException: jest.fn(), addBreadcrumb: jest.fn() }));
// MF-106: the heart press haptics (mobile/src/lib/haptics.ts), observed, never fired.
const mockSuccess = jest.fn();
const mockError = jest.fn();
jest.mock('@/lib/haptics', () => ({ successNotification: () => mockSuccess(), errorNotification: () => mockError() }));
// task-532 (MF-131): the footer links open the MaxBLD pages through openMaxbldPage (the account screen's helper), observed, never opened.
const mockOpen = jest.fn();
jest.mock('@/lib/maxbldHelp', () => ({ ...jest.requireActual('@/lib/maxbldHelp'), openMaxbldPage: (...a: unknown[]) => mockOpen(...a) }));

type Json = Record<string, unknown>;
const REPO = path.resolve(__dirname, '..', '..');
const rj = (p: string): Json => JSON.parse(fs.readFileSync(path.join(REPO, p), 'utf8'));
const view = (state: string): PageView => rj(`src/tests/fixtures/report-page/props/${state}.mobile.json`).view as PageView;
const lifecycle = ((rj('scripts/surfaces/_schema/report-presentation.json').states as Json).lifecycle) as Record<string, string>;
const CONTENT: Record<string, string> = {
  ...Object.fromEntries(LIFECYCLE_CONTENT_KEYS.map((k) => [k, lifecycle[k.split('.')[2] as string] as string])),
  // MF-48 Stage B: the screen's own content file (Retry, Back), the source the generated slice copies.
  ...(rj('scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json') as Record<string, string>),
  // task-565 C5 (grounder ruling G-C5-null-mark): the page's null mark, emitted into the slice from its one home (report-presentation.json states.null_value)
  'states.null_value': (rj('scripts/surfaces/_schema/report-presentation.json').states as Json).null_value as string,
};
const NOOP = (): void => undefined;
// 2026-11-11 MF-62 follow-up: the legal line is the operator-ruled short disclaimer (open-questions.md; pre-approved decision D-45), read from the
// report presentation page texts the captured page views carry (`page["legal.line"]`), instead of the old by-law sentence.
const LEGAL_LINE = ((rj('scripts/surfaces/_schema/report-presentation.json').page as Json)['legal.line']) as string;
const show = (state: string) => render(<ReportPageHost view={view(state)} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />);
// task-578 P7 (MF-165, dated 2026-12-24): the page shows one option; a test reading another option shows it first by the card's own press paths (the
// category chips and the live rail chips), breadth first from the first drawn option. pathTo walks the same models the host draws (openTargetOf,
// railModelOf); withScenes plants each option's roof form as the rail list names it, so a roof target is live (the fixtures carry no scenes).
const { openTargetOf: openOf, railModelOf: railOf, shownOptionOf: firstOf } = jest.requireActual('@/hooks/useReportShell') as typeof import('@/hooks/useReportShell');
type RailRows = import('@/hooks/useReportShell').RailList;
const RAIL_LIST = (REPORT_SLICE as unknown as { rail: RailRows }).rail;
// The category chips are drawn only with the page's counts (categoryLoopProps); the golden views carry none, so the planted view adds one per category.
const PLANT_COUNTS: PageCount[] = [{ category: 'nb', word: 'New Build', count: 1, locked: false }, { category: 'ren', word: 'Renovate Existing', count: 1, locked: false }, { category: 'rent', word: 'Rental Build', count: 1, locked: false }];
const withScenes = (v0: PageView, lane = false, last = false): PageView => {
  const v = v0.counts ? v0 : { ...v0, counts: PLANT_COUNTS };
  if (v.scenes) return v;
  const roofs: Record<string, string> = {};
  for (const r of RAIL_LIST.rows) if (r.kind === 'toggle') for (const st of r.states) for (const t of Object.values(st.to)) if (t.roof !== undefined && (last || roofs[t.option] === undefined)) roofs[t.option] = t.roof;
  return { ...v, scenes: Object.fromEntries(v.sections.filter((x) => x.kind === 'option').map((x) => [x.id, { corner: false, lane, storeys: 2, roof: roofs[x.id] ?? null }])) } as PageView;
};
/** The planted view (lane 0 or 1, the first or last roof form the rail list names) on which the press path to id exists. */
const sceneFor = (v: PageView, id: string): PageView => {
  for (const [lane, last] of [[false, false], [false, true], [true, false], [true, true]] as const) for (const roof of [undefined, 'pitched', 'flat_or_shallow_roof']) {
    const b = withScenes(v, lane, last);
    const w = roof === undefined || !b.scenes?.[id] ? b : { ...b, scenes: { ...b.scenes, [id]: { ...b.scenes[id]!, roof } } } as PageView;
    try { pathTo(w, id); return w; } catch { /* the next planting */ }
  }
  throw new Error(`no press path to ${id}`);
};
const pathTo = (v: PageView, id: string): string[] => {
  const start = firstOf(v);
  const seen = new Map<string | null, string[]>([[start, []]]);
  const queue: (string | null)[] = [start];
  while (queue.length > 0) {
    const at = queue.shift()!;
    if (at === id) return seen.get(at)!;
    const edges: [string, string | null][] = [
      ...RAIL_LIST.open.map((o): [string, string | null] => [`report-cat-${o.category}`, openOf(v, RAIL_LIST, o.category)]),
      ...(railOf(v, RAIL_LIST, at)?.chips.filter((c) => c.state === 'live').map((c): [string, string | null] => [`report-rail-${c.key}`, c.to]) ?? []),
    ];
    for (const [tid, to] of edges) if (!seen.has(to)) { seen.set(to, [...seen.get(at)!, tid]); queue.push(to); }
  }
  throw new Error(`no press path to ${id}`);
};
const goTo = (v: PageView, id: string): void => { for (const tid of pathTo(v, id)) fireEvent.press(screen.getByTestId(tid)); };
const showAt = (v: PageView, id: string) => { const w = sceneFor(v, id); const r = render(<ReportPageHost view={w} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />); goTo(w, id); return r; };
const sheetIndex = (): unknown => screen.UNSAFE_getByType(BottomSheet).props.index;
const label = (id: string): string => within(screen.getByTestId(id)).getAllByText(/.+/).map((t) => String(t.props.children)).join('|');
// task-553 (MF-140, dated 2026-12-20): the Building bigger sheet words, as draft v4 candidate 5 holds them (:1840-1841).
const HOW_STEPS = ["You apply to the City's Committee of Adjustment for a minor variance.", 'Neighbours are notified and can comment at a public hearing.', 'The Committee decides. Its decision can be appealed.'];
const HOW_NOTE = 'Approval is not guaranteed.';
const BEST_FIT = 'The drawings on the card show the house that best fits this lot, not the most the rules allow.';
const isPropsNode = (c: unknown): c is PropsNode => typeof c === 'object' && c !== null && 'component' in c;
const propsNodes = (t: PropsNode): PropsNode[] => [t, ...t.children.filter(isPropsNode).flatMap(propsNodes)];
/** task-553: each listitem row of the How? steps list holds, in its first child (the circle), a glyph Svg (key ending -glyph) and the marker ref note.marker.<index>. */
const stepRowProblems = (detail: PropsNode): string[] => propsNodes(detail).filter((n) => n.props.role === 'listitem').flatMap((row, i) => {
  const circle = row.children[0];
  if (!isPropsNode(circle)) return [`${String(row.props.key)}: no circle`];
  const inside = propsNodes(circle);
  const out: string[] = [];
  if (!inside.some((n) => n.component === 'Svg' && String(n.props.key).endsWith('-glyph'))) out.push(`${String(row.props.key)}: no glyph`);
  if (!JSON.stringify(circle).includes(`{"content":"note.marker.${i}"}`)) out.push(`${String(row.props.key)}: no marker note.marker.${i}`);
  return out;
});

describe('MF-48 mobile REPORT render smoke (FE-33 mobile REPORT case)', () => {
  it.each(['page_v21', 'page_option_hidden', 'page_not_evaluated', 'page_no_ad', 'page_all_null'])('%s renders through the host with the legal line and the lot-size box', (s) => {
    show(s);
    expect(screen.getByTestId('report-page')).toBeTruthy();
    // task-132 (MF-119 C3, dated 2026-12-19; RR-1018, RR-1001 item 6): the legal line is drawn twice, in its own section and repeated in the footer (c5:1572,
    // :1601); prior form: expect(screen.getByText(LEGAL_LINE)).toBeTruthy() (one match).
    expect(screen.getAllByText(LEGAL_LINE)).toHaveLength(2);
    expect(screen.getByTestId('report-lot-size-open')).toBeTruthy();
    expect(screen.getByTestId('report-sheet')).toBeTruthy();
  });
  // task-578 P7 (dated 2026-12-24; prior: o1, o2 and o3 drawn together on one page): each of o1, o2 and o3 is drawn once shown by its press path; the ad
  // under o2 is read on o2's page.
  it('page_v21: three option cards, the Sponsored ad beside o2 with its disclosure as the label, the server-formatted value as sent', () => {
    for (const id of ['o1', 'o3', 'o2']) { showAt(view('page_v21'), id); expect(screen.getByTestId(`report-${id}`)).toBeTruthy(); if (id !== 'o2') screen.unmount(); }
    const ad = screen.getByTestId('report-ad_o2');
    expect(ad.props.accessibilityLabel).toBe('Sponsored');
    expect(within(ad).getByText('Get your lot surveyed')).toBeTruthy();
    screen.unmount();
    show('page_v21');
    expect(within(screen.getByTestId('report-o1-size-tile')).getByText('2,670')).toBeTruthy(); // MF-57 D-J: number and unit are two parts
    expect(within(screen.getByTestId('report-o1-size-tile')).getByText('sq ft')).toBeTruthy();
  });
  it('variants: a hidden option is absent; a not_evaluated option has no scenario ad; no ad value, no ad box; every null value is the dash', () => {
    show('page_option_hidden');
    expect(screen.queryByTestId('report-o1')).toBeNull();
    screen.unmount();
    // task-578 P7 (dated 2026-12-24): o2 is read on its own page (shown by its press path)
    showAt(view('page_not_evaluated'), 'o2');
    expect(screen.getByTestId('report-o2')).toBeTruthy();
    expect(screen.queryByTestId('report-ad_o2')).toBeNull();
    screen.unmount();
    showAt(view('page_no_ad'), 'o2');
    expect(screen.queryByTestId('report-ad_o2')).toBeNull();
    screen.unmount();
    show('page_all_null');
    expect(within(screen.getByTestId('report-o1-size-tile')).getAllByText('—').length).toBeGreaterThan(0);
  });
});

describe('MF-48 behaviour (parity with the web ReportPageToggles)', () => {
  it('See details opens its panel, the other panel of the option closes, the label flips, Hide details closes; o2 is not affected', () => {
    show('page_v21');
    expect(screen.queryByTestId('report-o1-size-panel')).toBeNull();
    // task-522 (MF-127 commit 2, dated 2026-12-07): the button carries the served count chip (17 rows and 4 notes on the v21 exception lot); prior pin 'See details'.
    // task-553 (MF-140 C1, dated 2026-12-20; RR-1198 item 2): the o1 sheet gains the best-fit note (sheet_o1 is true on the v21 lot), so the chip reads 22; prior pin 'See details|21'.
    expect(label('report-o1-size-open')).toBe('See details|22');
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    expect(screen.getByTestId('report-o1-size-panel')).toBeTruthy();
    expect(label('report-o1-size-open')).toBe('Hide details|22'); // task-522 commit 2 (dated 2026-12-07): + the chip; prior pin 'Hide details'. task-553 (dated 2026-12-20): 21 to 22; prior pin 'Hide details|21'
    expect(screen.getByTestId('report-o1-size-open').props.accessibilityState).toMatchObject({ expanded: true });
    fireEvent.press(screen.getByTestId('report-o1-cost-open'));
    expect(screen.queryByTestId('report-o1-size-panel')).toBeNull();
    expect(screen.getByTestId('report-o1-cost-panel')).toBeTruthy();
    expect(screen.queryByTestId('report-o2-size-panel')).toBeNull();
    expect(screen.queryByTestId('report-o2-cost-panel')).toBeNull();
    fireEvent.press(screen.getByTestId('report-o1-cost-hide'));
    expect(screen.queryByTestId('report-o1-cost-panel')).toBeNull();
    expect(label('report-o1-cost-open')).toBe('See details');
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    expect(screen.queryByTestId('report-o1-size-panel')).toBeNull();
  });
  it('How? toggles its steps in its own option only', () => {
    show('page_v21');
    expect(screen.queryByTestId('report-o1-how-steps')).toBeNull();
    fireEvent.press(screen.getByTestId('report-o1-how'));
    expect(screen.getByTestId('report-o1-how-steps')).toBeTruthy();
    expect(screen.queryByTestId('report-o2-how-steps')).toBeNull();
    fireEvent.press(screen.getByTestId('report-o1-how'));
    expect(screen.queryByTestId('report-o1-how-steps')).toBeNull();
  });
  // task-553 (MF-140 C1, dated 2026-12-20; RR-1192 item 3, RR-1195; draft v4 candidate 5 :1836-1841, RR-1070): How? opens the Building bigger sheet: the
  // bar heads with the sheet title, and the body holds the three numbered steps (marker in the dot, then the step) and the note. Prior pin: the steps node
  // only (one pending Text). Each step row holds its glyph Svg (by key) inside the circle and the marker ref note.marker.<index> in the dot.
  it('How? opens the Building bigger sheet: the bar reads Building bigger; the steps read 1. to 3. each before its step, then the note', () => {
    show('page_v21');
    fireEvent.press(screen.getByTestId('report-o1-how'));
    const t = within(screen.getByTestId('report-o1-how-steps')).getAllByText(/.+/).map((x) => String(x.props.children));
    expect(t).toEqual(['1.', HOW_STEPS[0], '2.', HOW_STEPS[1], '3.', HOW_STEPS[2], HOW_NOTE]);
    expect(within(screen.getByTestId('report-detail-bar')).getByText('Building bigger')).toBeTruthy();
  });
  it('each step row holds its glyph Svg and its marker ref; planted twin: a row with no glyph fails', () => {
    const detail = reportProps(view('page_v21'), { panel: {}, how: { o1: true } }).detail!;
    expect(propsNodes(detail).filter((n) => n.props.role === 'listitem')).toHaveLength(3);
    expect(stepRowProblems(detail)).toEqual([]);
    const planted = structuredClone(detail);
    const row = propsNodes(planted).find((n) => n.props.role === 'listitem')!;
    const circle = row.children[0] as PropsNode;
    circle.children = circle.children.filter((c) => !(typeof c === 'object' && c !== null && 'component' in c && (c as PropsNode).component === 'Svg'));
    expect(stepRowProblems(planted)).toEqual([`${String(row.props.key)}: no glyph`]);
  });
  it('Add lot size opens the sheet (index 0); Cancel closes it (index -1); the width and depth inputs are read-only and Recalculate, the link and the ft / m radios are disabled', () => {
    show('page_v21');
    expect(sheetIndex()).toBe(-1);
    fireEvent.press(screen.getByTestId('report-lot-size-open'));
    expect(sheetIndex()).toBe(0);
    const sheet = screen.UNSAFE_getByType(BottomSheet).props;
    expect([sheet.enablePanDownToClose, typeof sheet.onClose, typeof sheet.backdropComponent]).toEqual([true, 'function', 'function']);
    expect(screen.getByTestId('report-sheet-width').props.editable).toBe(false);
    expect(screen.getByTestId('report-sheet-depth').props.editable).toBe(false);
    expect(screen.getByTestId('report-sheet-link').props.accessibilityState).toMatchObject({ disabled: true });
    expect(screen.getByTestId('report-sheet-submit').props.accessibilityState).toMatchObject({ disabled: true });
    expect(screen.getByTestId('report-sheet-ft').props.accessibilityState).toMatchObject({ checked: true, disabled: true });
    fireEvent.press(screen.getByTestId('report-sheet-cancel'));
    expect(sheetIndex()).toBe(-1);
    fireEvent.press(screen.getByTestId('report-lot-size-open'));
    React.act(() => { (screen.UNSAFE_getByType(BottomSheet).props.onClose as () => void)(); }); // a swipe down or a backdrop tap
    expect(sheetIndex()).toBe(-1);
  });
  it('nav-audit #62: while the sheet is open, Android Back closes it and is consumed; closed, Back is not intercepted (the listener is removed)', () => {
    const handlers: (() => boolean)[] = [];
    const remove = jest.fn();
    const spy = jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_e, h) => { handlers.push(h as () => boolean); return { remove }; });
    show('page_v21');
    expect(handlers).toHaveLength(0);
    fireEvent.press(screen.getByTestId('report-lot-size-open'));
    expect(sheetIndex()).toBe(0);
    expect(handlers).toHaveLength(1);
    let consumed = false;
    React.act(() => { consumed = handlers[0]!(); });
    expect([consumed, sheetIndex()]).toEqual([true, -1]);
    expect(remove).toHaveBeenCalledTimes(1);
    spy.mockRestore();
  });
  it('the pure UI changes: one panel per option, the same opener closes, How? flips', () => {
    let u = REPORT_UI.togglePanel(REPORT_UI_CLOSED, 'o1', 'size');
    u = REPORT_UI.togglePanel(u, 'o2', 'cost');
    expect(u.panel).toEqual({ o1: 'size', o2: 'cost' });
    expect(REPORT_UI.togglePanel(u, 'o1', 'cost').panel).toEqual({ o1: 'cost', o2: 'cost' });
    expect(REPORT_UI.togglePanel(u, 'o1', 'size').panel).toEqual({ o1: null, o2: 'cost' });
    expect(REPORT_UI.toggleHow(REPORT_UI.toggleHow(REPORT_UI_CLOSED, 'o3'), 'o3').how).toEqual({ o3: false });
  });
});

describe('MF-48 lifecycle states and the action table', () => {
  it.each(['loading', 'miss', 'error'])('%s shows its approved text (never a blank or the dash)', (s) => {
    render(<ReportPageHost view={null} lifecycle={s as LifecycleState} content={CONTENT} onRetry={NOOP} onBack={NOOP} />);
    expect(screen.getByText(lifecycle[s] as string)).toBeTruthy();
    expect(screen.queryByText('—')).toBeNull();
    expect(screen.queryByTestId('report-spinner') !== null).toBe(s === 'loading');
  });
  it('MF-48 Stage B: the generated slice holds exactly the lifecycle and screen content keys the host renders (REPORT_SLICE)', () => {
    expect(Object.keys(REPORT_SLICE.content).sort()).toEqual([...LIFECYCLE_CONTENT_KEYS, ...SCREEN_CONTENT_KEYS].sort());
    for (const k of Object.keys(CONTENT)) expect([k, (REPORT_SLICE.content as Record<string, string>)[k]]).toEqual([k, CONTENT[k]]);
  });
  it('T-B7 (MF-48 Stage B, B-4 b): only the error state has Retry, its text the approved "Try again", and a press calls onRetry once; Back is drawn in every state and calls onBack', () => {
    for (const s of ['loading', 'miss', 'error'] as LifecycleState[]) {
      const onRetry = jest.fn();
      const onBack = jest.fn();
      render(<ReportPageHost view={null} lifecycle={s} content={CONTENT} onRetry={onRetry} onBack={onBack} />);
      expect([s, screen.queryByTestId('report-retry') !== null]).toEqual([s, s === 'error']);
      if (s === 'error') {
        expect(label('report-retry')).toBe('Try again');
        fireEvent.press(screen.getByTestId('report-retry'));
        expect(onRetry).toHaveBeenCalledTimes(1);
      }
      // task-532 (MF-131, dated 2026-12-09; B5 and the approved loading mock draw an icon-only chevron; prior pin: label('report-back') equal to 'Back'): Back
      // is the round chevron button with no word, spoken as back.text.
      expect([screen.getByTestId('report-back').props.accessibilityLabel, within(screen.getByTestId('report-back')).queryAllByText(/.+/).length]).toEqual(['Back', 0]);
      fireEvent.press(screen.getByTestId('report-back'));
      expect([onBack.mock.calls.length, onRetry.mock.calls.length]).toEqual([1, s === 'error' ? 1 : 0]);
      screen.unmount();
    }
  });
  it('each REPORT action calls its callback with exactly its arguments; an unknown panel and an unknown action throw', () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    // task-521 (MF-126, dated 2026-12-08): + open_options and close_options (buttons g and h). task-578 P7 (dated 2026-12-24): both removed with the options
    // sheet; an unknown action throws (the existing check below).
    const a: jest.Mocked<ReportActions> = { toggle_panel: jest.fn(), toggle_how: jest.fn(), open_sheet: jest.fn(), close_sheet: jest.fn(), close_detail: jest.fn(), retry: jest.fn(), back: jest.fn(), picture_failed: jest.fn(), select_chip: jest.fn(), select_slide: jest.fn() }; // task-485: + picture_failed (the Image's failed load); task-520: + select_chip; task-525: + select_slide
    const data = { contract: {}, derived: {} };
    const btn = (onPress: Json, id: string): SurfaceTree => ({ component: 'Button', props: { key: id, testID: id, onPress }, children: [] });
    const tree: SurfaceTree = { component: 'View', props: {}, children: [
      btn({ action: 'toggle_panel', option: 'o2', panel: 'cost' }, 'a'), btn({ action: 'toggle_how', option: 'o3' }, 'b'), btn({ action: 'open_sheet' }, 'c'), btn({ action: 'close_sheet' }, 'd'), btn({ action: 'retry' }, 'e'), btn({ action: 'back' }, 'f'),
      btn({ action: 'select_chip', option: 'o1', category: 'setbacks' }, 'i'),
    ] };
    render(<SurfaceRenderer tree={tree} content={{}} data={data} actions={a} />);
    for (const id of ['a', 'b', 'c', 'd', 'e', 'f', 'i']) fireEvent.press(screen.getByTestId(id));
    // task-520 (MF-125 C2, dated 2026-12-11): + select_chip (button i), the By-laws that apply chip, with its option and category.
    expect(a.select_chip.mock.calls).toEqual([['o1', 'setbacks']]);
    expect([a.toggle_panel.mock.calls, a.toggle_how.mock.calls, a.open_sheet.mock.calls, a.close_sheet.mock.calls, a.retry.mock.calls, a.back.mock.calls]).toEqual([[['o2', 'cost']], [['o3']], [[]], [[]], [[]], [[]]]);
    screen.unmount();
    const r = (t: SurfaceTree) => () => render(<SurfaceRenderer tree={t} content={{}} data={data} actions={a} />);
    expect(r(btn({ action: 'toggle_panel', option: 'o1', panel: 'notes' }, 'x'))).toThrow('unknown panel "notes"');
    expect(r(btn({ action: 'open_options' }, 'z'))).toThrow('unknown action "open_options"'); // task-578 P7: the options sheet actions are gone
    expect(r(btn({ action: 'select', parcelId: 'P' }, 'y'))).toThrow('unknown action "select"'); // MF-48 Stage B: retry and back are REPORT actions now
  });
});

// task-452 SEARCHFIX.4 (AC2, AC3): the report screen draws the wall through ReportPageHost's `wall` prop ({ tree, content, data, actions }, all from
// useWallState: the host's own content lacks the wall keys and ReportActions lack push). It replaces the lifecycle only while no report is shown.
describe('task-452 the wall prop', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { WALL_SLICE, wallData, wallProps } = require('@/components/surfaces/WallBinding') as typeof import('@/components/surfaces/WallBinding');
  const limit = { kind: 'limit' as const, reportsLimit: 10, resetsOnDisplay: '9 Dec 2026' };
  const wallOf = (actions: SurfaceActions) => ({ tree: wallProps(limit) as SurfaceTree, content: WALL_SLICE.content, data: wallData(limit), actions });
  const navigate = jest.fn();
  const ACTIONS: SurfaceActions = { change_input: NOOP, set_input: NOOP, retry: NOOP, select: NOOP, back: NOOP, push: (route: string) => navigate(route) };
  beforeEach(() => navigate.mockClear());

  it('no view: the wall and Back show, not the lifecycle error; the read\'s count, date and plan line are drawn; Go to Tracked Lots calls push', () => {
    render(<ReportPageHost view={null} lifecycle="error" content={CONTENT} onRetry={NOOP} onBack={NOOP} wall={wallOf(ACTIONS)} />);
    expect(screen.getByTestId('report-back')).toBeTruthy();
    expect(screen.getByTestId('parcel-wall-limit')).toBeTruthy();
    expect(screen.queryByTestId('report-error')).toBeNull();
    expect(screen.queryByText(lifecycle.error as string)).toBeNull();
    expect(screen.getByText('You’ve used all 10 reports')).toBeTruthy();
    expect(screen.getByText('Your count resets on 9 Dec 2026.')).toBeTruthy();
    expect(screen.getByText('Your plan is managed on the web for changes.')).toBeTruthy();
    fireEvent.press(screen.getByTestId('parcel-wall-tracked'));
    expect(navigate).toHaveBeenCalledWith('/(app)/parcel-tool/tracked');
  });
  it('with a view the report stays: a shown report is never replaced by the wall', () => {
    render(<ReportPageHost view={view('page_v21')} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} wall={wallOf(ACTIONS)} />);
    expect(screen.getByTestId('report-page')).toBeTruthy();
    expect(screen.queryByTestId('parcel-wall-screen')).toBeNull();
  });
  it('a wall whose actions lack push throws on the wall tree (the renderer fence, SurfaceRenderer.tsx unknown action)', () => {
    jest.spyOn(console, 'error').mockImplementation(() => undefined);
    const { push: _push, ...noPush } = ACTIONS;
    expect(() => render(<ReportPageHost view={null} lifecycle="error" content={CONTENT} onRetry={NOOP} onBack={NOOP} wall={wallOf(noPush as unknown as SurfaceActions)} />)).toThrow('unknown action "push"');
  });
  it('no wall: on wait the route passes the loading lifecycle, which shows loading and not the error text', () => {
    render(<ReportPageHost view={null} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />);
    expect(screen.getByTestId('report-spinner')).toBeTruthy();
    expect(screen.queryByText(lifecycle.error as string)).toBeNull();
    expect(screen.queryByTestId('parcel-wall-screen')).toBeNull();
  });
});

// task-565 (MF-153 C3, dated 2026-12-23; plan 5.2, re-pin of reportPage.behaviour :299-320): Track this lot is the lot heart in the address pill. Prior: a
// worded button reading Track this lot, Tracked (disabled) or failed with the RR-0536 sentence under the bar; the sentence now sits in the toast's place
// (report-track-failed, same words) and a press while tracked removes (undo_track).
describe('T8 the lot heart in the bar (task-269, re-pinned by task-565 C3)', () => {
  type T = { state: { tracked: boolean | null; busy: boolean }; onTrack: () => void; onUntrack?: () => void; toast?: { kind: 'tracked' | 'track_failed' | 'untrack_failed'; key: string } | null };
  const host = (track: T | null, withView = true) =>
    render(<ReportPageHost view={withView ? view('page_v21') : null} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} track={track} address="26 Hurlingham Cres, Toronto" />);
  // re-title 2026-12-23 task-565 C9 (G-C9-HEART): the case is the loading screen (the miss and error screens keep the heart, T-N2). Prior: '...; with no page there is no heart'.
  it('on a drawn page the pill carries the heart, and a press calls onTrack once; on the loading screen there is no heart', () => {
    const onTrack = jest.fn();
    host({ state: { tracked: false, busy: false }, onTrack });
    fireEvent.press(screen.getByTestId('report-track'));
    expect(onTrack).toHaveBeenCalledTimes(1);
    expect(screen.queryByTestId('report-track-failed')).toBeNull();
    screen.unmount();
    host({ state: { tracked: false, busy: false }, onTrack }, false);
    expect(screen.queryByTestId('report-track')).toBeNull();
  });
  it('tracked: selected, a press calls onUntrack; failed: the RR-0536 sentence in the toast place, the heart off', () => {
    const onTrack = jest.fn();
    const onUntrack = jest.fn();
    host({ state: { tracked: true, busy: false }, onTrack, onUntrack });
    expect(screen.getByTestId('report-track').props.accessibilityState).toEqual(expect.objectContaining({ selected: true, disabled: false }));
    fireEvent.press(screen.getByTestId('report-track'));
    expect([onTrack.mock.calls.length, onUntrack.mock.calls.length]).toEqual([0, 1]);
    screen.unmount();
    host({ state: { tracked: false, busy: false }, onTrack, toast: { kind: 'track_failed', key: 'k' } });
    expect(screen.getByTestId('report-track').props.accessibilityState).toEqual(expect.objectContaining({ selected: false }));
    expect(screen.getByText("We couldn't track this lot. Try again.")).toBeTruthy();
  });
  it('useTrackedLotWrites.track posts { parcel_id } once and a 200 refreshes [\'parcel-tracked\']; a failure throws and refreshes nothing', async () => {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
    const spy = jest.spyOn(client, 'invalidateQueries');
    const wrapper = ({ children }: { children: React.ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>;
    const { result } = renderHook(() => useTrackedLotWrites(), { wrapper });
    mockFetch.mockResolvedValueOnce({ data: { parcelId: 'PIN-777', tracked: true } });
    await act(async () => { await result.current.track('PIN-777'); });
    expect(mockFetch.mock.calls).toEqual([['/api/parcels/tracked', { method: 'POST', body: JSON.stringify({ parcel_id: 'PIN-777' }) }]]);
    expect(spy.mock.calls).toEqual([[{ queryKey: ['parcel-tracked'] }]]);
    mockFetch.mockRejectedValueOnce(new Error('500'));
    await act(async () => { await expect(result.current.track('PIN-777')).rejects.toThrow('500'); });
    expect(spy).toHaveBeenCalledTimes(1);
  });
});

// MF-106 (task-484 commit 5, plan fold 10; RR-0652, RR-0661 A1, RR-0662): the favourite heart on each option frame, top right of the card, not on its
// picture. Drawn only when the host passes the heart state (a saved lot); a press sends the option id (the hearted option clears it); busy while the PATCH
// runs; a failed write shows the alert line and keeps the prior state; a failed Tracked Lots read draws one content line where the heart would be.
describe('T9 the favourite heart (MF-106)', () => {
  const heart = (state: Partial<HeartState>, onHeart: (o: string) => void = NOOP) =>
    ({ state: { favourite: null, busy: false, failed: null, unloaded: false, ...state }, onHeart });
  const host = (h: ReturnType<typeof heart> | null) =>
    render(<ReportPageHost view={view('page_v21')} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} heart={h} />);
  // task-578 P7 (dated 2026-12-24): each option's heart is read on that option's page, shown by its press path (the page shows one option)
  const hostAt = (h: ReturnType<typeof heart>, id: string) => { const w = sceneFor(view('page_v21'), id); const r = render(<ReportPageHost view={w} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} heart={h} />); goTo(w, id); return r; };
  const ids = (view('page_v21').sections as Json[]).filter((s) => s.kind === 'option').map((s) => s.id as string);
  it('no heart state from the host: no heart on any option', () => {
    host(null);
    for (const id of ids) expect(screen.queryByTestId(`report-${id}-heart`)).toBeNull();
  });
  it('one heart per option, outside the picture; the favourite is selected and named "Your favourite"; a press sends the option id', () => {
    const onHeart = jest.fn();
    for (const id of ids) {
      const r = hostAt(heart({ favourite: 'o2' }, onHeart), id);
      const h = screen.getByTestId(`report-${id}-heart`);
      expect([id, h.props.accessibilityState?.selected]).toEqual([id, id === 'o2']);
      expect(Boolean(within(screen.getByTestId(`report-${id}`)).getByTestId(`report-${id}-heart`))).toBe(true);
      if (id === 'o2') expect(h.props.accessibilityLabel).toBe('Your favourite, Option 2');
      if (id === 'o1') expect(h.props.accessibilityLabel).toBe('Mark as favourite, Option 1');
      r.unmount();
    }
    hostAt(heart({ favourite: 'o2' }, onHeart), 'o3');
    fireEvent.press(screen.getByTestId('report-o3-heart'));
    expect(onHeart.mock.calls).toEqual([['o3']]);
  });
  it('busy: every heart is disabled and a press sends nothing; failed: the alert line shows once, on the frame of the failed press', () => {
    const onHeart = jest.fn();
    host(heart({ busy: true }, onHeart));
    fireEvent.press(screen.getByTestId('report-o1-heart'));
    expect(onHeart).not.toHaveBeenCalled();
    expect(screen.getByTestId('report-o1-heart').props.accessibilityState?.busy).toBe(true);
    screen.unmount();
    hostAt(heart({ failed: 'o3', favourite: 'o1' }), 'o3');
    expect(screen.getAllByText(CONTENT['heart.failed'] as string).length).toBe(1);
    expect(within(screen.getByTestId('report-o3')).getByText(CONTENT['heart.failed'] as string)).toBeTruthy();
    screen.unmount();
    hostAt(heart({ failed: 'o3', favourite: 'o1' }), 'o1');
    expect(screen.getByTestId('report-o1-heart').props.accessibilityState?.selected).toBe(true);
  });
  // task-484 round 1 fix (grounder G7-2, dated 2026-12-01; plan fold 10 and Question 10 "one content line"): the unloaded line is drawn once, on the
  // first option frame, not on every frame.
  it('a failed Tracked Lots read: no heart, and one content line on the page, on the first option frame', () => {
    host(heart({ unloaded: true }));
    for (const id of ids) expect(screen.queryByTestId(`report-${id}-heart`)).toBeNull();
    expect(screen.getAllByText(CONTENT['heart.unloaded'] as string).length).toBe(1);
    expect(within(screen.getByTestId(`report-${ids[0]}`)).getByText(CONTENT['heart.unloaded'] as string)).toBeTruthy();
  });
  describe('useHeart (the screen\'s press: the Track pattern)', () => {
    const list = (favourite: string | null) => ({ lots: [{ parcelId: 'PIN-777', address: null, optionId: null, optionUnits: null, maxBuild: null, maxCoaBuild: null, nearbyCoa: { status: 'none', address: null, date: null }, favourite }], count: 1, jurisdiction: null });
    const setup = (favourite: string | null) => {
      const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
      client.setQueryData(['parcel-tracked'], list(favourite));
      const spy = jest.spyOn(client, 'invalidateQueries');
      const wrapper = ({ children }: { children: React.ReactNode }) => <QueryClientProvider client={client}>{children}</QueryClientProvider>;
      const r = renderHook(() => useHeart('PIN-777', { data: client.getQueryData(['parcel-tracked']), isError: false }, true), { wrapper });
      return { client, spy, r };
    };
    beforeEach(() => { mockFetch.mockReset(); mockSuccess.mockReset(); mockError.mockReset(); });
    it('not tracked: no heart; a failed read with no list: the unloaded line', () => {
      const wrapper = ({ children }: { children: React.ReactNode }) => <QueryClientProvider client={new QueryClient()}>{children}</QueryClientProvider>;
      expect(renderHook(() => useHeart('PIN-777', { data: undefined, isError: false }, false), { wrapper }).result.current).toBeNull();
      expect(renderHook(() => useHeart('PIN-777', { data: undefined, isError: true }, false), { wrapper }).result.current?.state.unloaded).toBe(true);
    });
    it('a press PATCHes the option once (a second press while it runs sends nothing); a 200 writes the cache, then the logged invalidate; success haptic', async () => {
      const { client, spy, r } = setup('o2');
      expect(r.result.current?.state.favourite).toBe('o2');
      let resolve: (v: unknown) => void = NOOP;
      mockFetch.mockReturnValueOnce(new Promise((res) => { resolve = res; }));
      act(() => { r.result.current?.onHeart('o1'); });
      act(() => { r.result.current?.onHeart('o3'); });
      expect(r.result.current?.state.busy).toBe(true);
      expect(mockFetch.mock.calls).toEqual([['/api/parcels/tracked', { method: 'PATCH', body: JSON.stringify({ parcel_id: 'PIN-777', favourite: 'o1' }) }]]);
      await act(async () => { resolve({ data: { parcel_id: 'PIN-777', favourite: 'o1' } }); });
      expect((client.getQueryData(['parcel-tracked']) as ReturnType<typeof list>).lots[0]?.favourite).toBe('o1');
      expect(spy.mock.calls).toEqual([[{ queryKey: ['parcel-tracked'] }]]);
      expect(mockSuccess).toHaveBeenCalledTimes(1);
      expect(r.result.current?.state.busy).toBe(false);
    });
    it('a press on the favourite clears it (null); a failure keeps the prior state, shows failed, error haptic; the next press sends a PATCH', async () => {
      const { client, r } = setup('o2');
      mockFetch.mockRejectedValueOnce(new Error('500'));
      await act(async () => { r.result.current?.onHeart('o2'); });
      expect(mockFetch.mock.calls[0]).toEqual(['/api/parcels/tracked', { method: 'PATCH', body: JSON.stringify({ parcel_id: 'PIN-777', favourite: null }) }]);
      expect(r.result.current?.state.failed).toBe('o2');
      expect(mockError).toHaveBeenCalledTimes(1);
      expect((client.getQueryData(['parcel-tracked']) as ReturnType<typeof list>).lots[0]?.favourite).toBe('o2');
      mockFetch.mockResolvedValueOnce({ data: { parcel_id: 'PIN-777', favourite: 'o4' } });
      await act(async () => { r.result.current?.onHeart('o4'); });
      expect(mockFetch).toHaveBeenCalledTimes(2);
      expect(r.result.current?.state.failed).toBeNull();
    });
  });
});

// task-518 (MF-121 commit 1b; RR-0866, RR-0867 item 1): About this lot and the footer on the phone. "City lot record" (F2.1, the page text sheet.now) is drawn
// after the Lot size value inside its row; the Neighbourhood row with no stored name shows the dash; the footer copyright is the content "© MaxBLD"
// (G4), no longer the pending "Not yet available" (mobile-90#1, mobile-99-p1#3).
describe('task-518 About this lot and the footer on the phone', () => {
  const PAGE_TEXT = (rj('scripts/surfaces/_schema/report-presentation.json').page as Record<string, string>);
  const lotTexts = (): string[] => within(screen.getByTestId('report-lot')).getAllByText(/.+/).map((n) => String(n.props.children));
  const partText = (state: string, brief: string, role: string): string => {
    const lot = view(state).sections.find((s) => s.id === 'lot');
    const part = lot?.parts.find((p) => p.brief === brief && p.role === role);
    if (part === undefined || part.text === undefined) throw new Error(`${state}: no lot part ${brief} ${role}`);
    return String(part.text);
  };
  it('page_v21: "City lot record" is drawn right after the Lot size value', () => {
    show('page_v21');
    const texts = lotTexts();
    const at = texts.indexOf(PAGE_TEXT['lot.size'] as string);
    expect(at).toBeGreaterThanOrEqual(0);
    expect(texts.slice(at, at + 3)).toEqual([PAGE_TEXT['lot.size'], partText('page_v21', 'F2', 'row.value'), 'City lot record']);
  });
  it('page_v21: the Neighbourhood row shows the stored name; page_all_null: it shows the dash', () => {
    show('page_v21');
    const label = PAGE_TEXT['lot.neighbourhood'] as string;
    let texts = lotTexts();
    let at = texts.indexOf(label);
    expect(at).toBeGreaterThanOrEqual(0);
    expect(texts[at + 1]).toBe(partText('page_v21', 'F16', 'row.value'));
    // task-552 (MF-139; RR-1198): the negative pin names Not yet evaluated (prior 'Not yet available') and the part is not of kind pending; planted twin below.
    expect(partText('page_v21', 'F16', 'row.value')).not.toBe('Not yet evaluated');
    const notPending = (p: { kind?: unknown } | undefined): void => expect(p?.kind).not.toBe('pending');
    notPending(view('page_v21').sections.find((x) => x.id === 'lot')?.parts.find((p) => p.brief === 'F16' && p.role === 'row.value'));
    expect(() => notPending({ kind: 'pending' })).toThrow();
    screen.unmount();
    show('page_all_null');
    texts = lotTexts();
    at = texts.indexOf(label);
    expect(at).toBeGreaterThanOrEqual(0);
    expect(texts[at + 1]).toBe('—');
  });
  it('the footer reads "© MaxBLD", with no pending text', () => {
    show('page_v21');
    const footer = within(screen.getByTestId('report-footer')).getAllByText(/.+/).map((n) => String(n.props.children));
    expect(footer).toContain('© MaxBLD');
    // task-552 (MF-139; RR-1198): the negative pin names Not yet evaluated (prior 'Not yet available') and no footer part is of kind pending; planted twin below.
    expect(footer).not.toContain('Not yet evaluated');
    const pendingOf = (ps: { kind?: unknown }[]): unknown[] => ps.filter((p) => p.kind === 'pending');
    expect(pendingOf(view('page_v21').sections.filter((x) => x.kind === 'footer').flatMap((x) => x.parts))).toEqual([]);
    expect(() => expect(pendingOf([{ kind: 'pending' }])).toEqual([])).toThrow();
  });
  it('375 px: the lot row holds "City lot record" inside the About this lot section', () => {
    render(<View style={{ width: 375 }}><ReportPageHost view={view('page_v21')} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} /></View>);
    // The Add lot size sheet also shows its own "City lot record" line (sheet.now, H0), so the About this lot one is found inside the lot section and
    // its row: the Text sits in the value column View, which sits in the row View, whose parent is the lot box.
    const src = within(screen.getByTestId('report-lot')).getByText('City lot record');
    let column = src.parent;
    while (column && !String(column.props.className ?? '').includes('items-end')) column = column.parent;
    expect(column).toBeTruthy();
    expect(within(column as never).getByText(partText('page_v21', 'F2', 'row.value'))).toBeTruthy();
  });
  // task-552 (MF-139; RR-1185 "smallest phone 360 x 667", "large text follows the phone's setting with no cap on the main figures"; RR-1200 "Large text
  // handling 1 follow fully."), dated 2026-12-19: the two texts that grow are whole Text nodes with no font-scale cap, at 360 and 375 px. A static pin: the
  // test runner does not lay out; the device look at 360 and 375 is the operator's (acceptance 10).
  // task-553 (MF-140 C1, dated 2026-12-20): whole() lifted one scope up unchanged (prior place: inside the task-552 describe), so the Building bigger
  // texts are held by the same fit lock.
  const whole = (node: { props: Record<string, unknown> }, text: string): void => {
    expect([node.props.children].flat()).toEqual([text]); // one string child (the host Text holds it as a one-item array)
    expect(node.props.maxFontSizeMultiplier).toBeUndefined();
    expect(node.props.allowFontScaling).not.toBe(false);
  };
  describe('task-552 fit at 360 and 375 px: Total build cost and View interactive report', () => {
    const READY = JSON.parse(fs.readFileSync(path.join(path.resolve(__dirname, '..', '..'), 'src/tests/fixtures/report-page/props/ready.mobile.json'), 'utf8')) as Json;
    for (const w of [360, 375]) {
      it(`${w} px: the o1 cost tile label "Total build cost" is one whole Text that follows the phone text size`, () => {
        render(<View style={{ width: w }}><ReportPageHost view={view('page_v21')} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} /></View>);
        whole(within(screen.getByTestId('report-o1-cost-tile')).getByText('Total build cost'), 'Total build cost');
      });
      it(`${w} px: the checked screen button "View interactive report" is one whole Text that follows the phone text size`, () => {
        render(<View style={{ width: w }}><ReportPageHost view={null} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} screen="ready"
          checked={READY.checked as Parameters<typeof ReportPageHost>[0]['checked']} /></View>);
        whole(within(screen.getByTestId('report-open')).getByText('View interactive report'), 'View interactive report');
      });
    }
    // task-552 review#1 (Sonnet-Review-552, LOW): planted twins, so the no-cap and font-scaling locks of whole() are seen to fail; the plain node passes.
    it('planted twins: whole() refuses a Text with maxFontSizeMultiplier 1.2 and one with allowFontScaling false', () => {
      const text = 'Total build cost';
      expect(() => whole({ props: { children: [text] } }, text)).not.toThrow();
      expect(() => whole({ props: { children: [text], maxFontSizeMultiplier: 1.2 } }, text)).toThrow();
      expect(() => whole({ props: { children: [text], allowFontScaling: false } }, text)).toThrow();
    });
  });
  // task-553 (MF-140 C1, dated 2026-12-20; RR-1185 the five responsive decisions, RR-1200 "Large text handling 1 follow fully."; acceptance 5): the three
  // steps, the note and the best-fit note are each one whole Text with no font cap, so they follow the phone text size, at 360 and 375 px.
  for (const w of [360, 375]) {
    it(`${w} px: the How? steps, the note and the o2 best-fit note are whole Texts that follow the phone text size`, () => {
      const pv = sceneFor(view('page_v21'), 'o2');
      render(<View style={{ width: w }}><ReportPageHost view={pv} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} /></View>);
      fireEvent.press(screen.getByTestId('report-o1-how'));
      for (const text of [...HOW_STEPS, HOW_NOTE]) whole(within(screen.getByTestId('report-o1-how-steps')).getByText(text), text);
      fireEvent.press(screen.getByTestId('report-o1-how'));
      goTo(pv, 'o2'); // task-578 P7 (dated 2026-12-24): o2 is read on its own page
      fireEvent.press(screen.getByTestId('report-o2-size-open'));
      whole(within(screen.getByTestId('report-o2-size-notes')).getByText(BEST_FIT), BEST_FIT);
    });
  }
  it('ReportPageViewSchema.parse keeps F2.1 with its role and brief', () => {
    const parsed = ReportPageViewSchema.parse(view('page_v21'));
    const lot = parsed.sections.find((s) => s.id === 'lot');
    expect(lot?.parts.filter((p) => p.brief === 'F2.1').map((p) => [p.role, p.kind, p.text])).toEqual([['row.source', 'content', 'City lot record']]);
  });
});

// task-522 (MF-127 commit 1, dated 2026-12-07; RR-0867 item 3 and RR-0794 as a Reading of draft v3): the Options 1 and 2 size sheet on the phone. The
// "(estimated)" sub part sits under the Front yard value in the same row (joined by brief only); the k-th label keeps the k-th value; the tiles read
// "Total build cost" and "(estimate)" (task-552, MF-139; prior "Cost to Build"); a closed panel with a sub part builds without throwing (the totality walk).
describe('task-522 the Options 1 and 2 size sheet rows (phone)', () => {
  const texts = (id: string): string[] => within(screen.getByTestId(id)).getAllByText(/.+/).map((t) => String(t.props.children));
  it('the tiles read Total build cost and (estimate)', () => {
    // the pending cost badge is drawn first; the label and its sub-line follow it. task-578 P7 (dated 2026-12-24): each option on its own page.
    for (const o of ['o1', 'o2']) { showAt(view('page_v21'), o); const t = texts(`report-${o}-cost-tile`); screen.unmount(); const i = t.indexOf('Total build cost'); expect(t.slice(i, i + 2)).toEqual(['Total build cost', '(estimate)']); }
  });
  it('the open sheet: the three lot rows first, Front yard then (estimated), Buildable width after Footprint, no Front setback, the version line', () => {
    show('page_v21');
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    const t = texts('report-o1-size-panel');
    const at = (s: string): number => t.indexOf(s);
    expect(at('Heritage')).toBeLessThan(at('Max build size'));
    expect([at('Heritage') < at('Ravine protection area'), at('Ravine protection area') < at('Corner lot')]).toEqual([true, true]);
    expect(t[at('Front yard') + 2]).toBe('(estimated)');
    expect(t[at('Footprint') + 2]).toBe('Buildable width');
    expect(t).not.toContain('Front setback');
    expect(t).toContain('Calculated 11 Nov 2026 · by-law data version 4e7ea5d1');
  });
  it('a sub part never shifts the k-th label and k-th value pairing of later rows', () => {
    show('page_v21');
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    const t = texts('report-o1-size-panel');
    // the row after Front yard (value, "(estimated)") is Rear setback with its own value, not "(estimated)"
    expect(t[at(t, 'Front yard') + 3]).toBe('Rear setback');
    expect(t[at(t, 'Rear setback') + 1]).not.toBe('(estimated)');
  });
  it('the closed panel with a sub part builds without throwing; the view schema keeps role and brief of the new parts', () => {
    expect(() => show('page_v21')).not.toThrow();
    const v = ReportPageViewSchema.parse(view('page_v21'));
    const o1 = (v.sections as Array<{ id: string; parts: Array<{ role: string; brief: string }> }>).find((s) => s.id === 'o1');
    expect(o1?.parts.filter((p) => p.role === 'size.row.sub').map((p) => p.brief)).toEqual(['B9.14.1']);
  });
});
const at = (t: string[], s: string): number => t.indexOf(s);

// task-522 (MF-127 commit 2, dated 2026-12-07; RR-0794 and RR-0867 item 3 as a Reading of draft v3 B-current.html:1810 and :1845): the size sheet notes on
// the phone are a numbered list (markers 1. to N., in the v3 order; the list role and the listitem role), the chip reads the bare count, and a closed panel
// marks every note part (the totality walk).
describe('task-522 commit 2 the Options 1 and 2 notes and count (phone)', () => {
  const texts = (id: string): string[] => within(screen.getByTestId(id)).getAllByText(/.+/).map((t) => String(t.props.children));
  const withO1 = (f: (ps: PageView['sections'][number]['parts']) => PageView['sections'][number]['parts']): PageView => {
    const v = structuredClone(view('page_v21'));
    const s = v.sections.find((x) => x.id === 'o1');
    if (s) s.parts = f(s.parts);
    return v;
  };
  // task-553 (MF-140 C1, dated 2026-12-20; RR-1198 item 2; draft v4 candidate 5 note 1): the best-fit note leads the o2 notes, before the narrowest note.
  // Prior pin: 'Notes (5)', markers 1. to 5., the narrowest note first, the chip 22.
  it('the open o2 sheet: Notes (6), then markers 1. to 6. each before its note, the best-fit note first; the chip reads 23', () => {
    showAt(view('page_v21'), 'o2'); // task-578 P7 (dated 2026-12-24): o2 on its own page
    expect(texts('report-o2-size-open')).toContain('23');
    fireEvent.press(screen.getByTestId('report-o2-size-open'));
    const t = texts('report-o2-size-notes');
    expect(t.filter((x, i) => i % 2 === 0)).toEqual(['1.', '2.', '3.', '4.', '5.', '6.']);
    expect(t.filter((x, i) => i % 2 === 1)).toEqual([
      BEST_FIT, 'The front and rear walls are taken at the narrowest width of the lot.', 'The front yard depth is estimated; a survey confirms it.',
      'The house is worked out as a simple box on the lot.', 'Storeys are counted from the height and a minimum ceiling height.',
      'This lot is in zoning exception area x604; some of its rules may replace the base rules.',
    ]);
    expect(texts('report-o2-size-panel')).toContain('Notes (6)');
  });
  it('the notes container carries the role list and each note row the role listitem', () => {
    show('page_v21');
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    const list = screen.getByTestId('report-o1-size-notes');
    expect(list.props.role).toBe('list');
    // round 1 fix (2026-12-08, out-code-review-p1#4; prior pin: at least 4): exactly 4, measured (one composite per note row; Notes (4) on the v21 o1 sheet).
    // task-553 (MF-140 C1, dated 2026-12-20): 5, the best-fit note added (Notes (5) on the v21 o1 sheet); prior pin 4.
    expect(list.findAll((n) => n.props.role === 'listitem' && typeof n.type !== 'string').length).toBe(5);
  });
  // task-522 round 1 fix (dated 2026-12-08; output grounder Sonnet-Rule-O522, out-code-review-p1#1 and deviation 8): the binding header (every shown
  // text is a ref, never a string) and Spec 136 fe.33 hold on the open size sheets, the note markers included: each marker is the content ref
  // note.marker.<place>, and the six marker keys (the most notes one option carries is six) are in the slice with the texts 1. to 6.
  it('LOCK: no Text child of the open o1 and o2 size sheets is a string; the markers are the content refs note.marker.0 to N-1, whose six keys are in the slice', () => {
    const v = view('page_v21');
    const walk = (n: unknown, f: (x: PropsNode) => unknown[]): unknown[] => {
      if (typeof n !== 'object' || n === null || !('component' in n)) return [];
      const x = n as PropsNode;
      return [...f(x), ...(x.children as unknown[]).flatMap((c) => walk(c, f))];
    };
    const strings = (x: PropsNode): unknown[] => (x.component === 'Text' ? (x.children as unknown[]).filter((c) => typeof c === 'string') : []);
    const markers = (x: PropsNode): unknown[] => (x.children as unknown[]).flatMap((c) => (typeof c === 'object' && c !== null && 'content' in c && String((c as { content: string }).content).startsWith('note.marker.') ? [(c as { content: string }).content] : []));
    // task-553 (MF-140 C1, dated 2026-12-20): each list gains one marker (the best-fit note); prior pins o1 note.marker.0 to .3, o2 note.marker.0 to .4.
    const expected: Record<string, string[]> = {
      o1: ['note.marker.0', 'note.marker.1', 'note.marker.2', 'note.marker.3', 'note.marker.4'],
      o2: ['note.marker.0', 'note.marker.1', 'note.marker.2', 'note.marker.3', 'note.marker.4', 'note.marker.5'],
    };
    for (const id of ['o1', 'o2']) {
      const p = reportProps(v, { panel: { [id]: 'size' }, how: {} });
      const trees = [p.page, p.sheet, p.detail];
      expect([id, trees.flatMap((t) => walk(t, strings))]).toEqual([id, []]);
      expect([id, trees.flatMap((t) => walk(t, markers))]).toEqual([id, expected[id]]);
    }
    expect(Object.fromEntries(Object.entries(REPORT_SLICE.content as Record<string, string>).filter(([k]) => k.startsWith('note.marker.')))).toEqual({
      'note.marker.0': '1.', 'note.marker.1': '2.', 'note.marker.2': '3.', 'note.marker.3': '4.', 'note.marker.4': '5.', 'note.marker.5': '6.',
    });
  });
  it('RED: a closed panel with two notes builds without throwing (every note part is marked, not the first only)', () => {
    const v = withO1((ps) => ps.flatMap((p) => (p.role === 'size.panel.notes' ? [p, { ...p }] : [p])));
    expect(() => render(<ReportPageHost view={v} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />)).not.toThrow();
  });
  it('a not-evaluated option with no worded reason marks no Notes heading and draws no notes list', () => {
    const v = withO1((ps) => ps.filter((p) => p.role !== 'size.panel.notes' && p.role !== 'size.panel.notes_h'));
    render(<ReportPageHost view={v} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />);
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    expect(texts('report-o1-size-panel').some((x) => x.startsWith('Notes ('))).toBe(false);
    expect(screen.queryByTestId('report-o1-size-notes')).toBeNull();
  });
});

// task-519 (MF-122 C2; RR-0794 draft v3, the operator 2026-11-10 "swieable sideways will work better"): the neighbours project strip on the phone at 375 px. The
// strip is a horizontal ScrollView inside the option card (it scrolls sideways inside it); each card is a View of Text parts; a view whose strip flags are
// off draws no strip and no Swipe.
describe('task-519 the neighbours project strip (phone)', () => {
  const o1Text = (brief: string, role: string): string => String(view('page_v21').sections.find((x) => x.id === 'o1')?.parts.find((p) => p.brief === brief && p.role === role)?.text);
  it('375 px: the strip of Option 1 renders as a horizontal ScrollView inside the option card, its cards inside it, the address and the description shown', () => {
    render(<View style={{ width: 375 }}><ReportPageHost view={view('page_v21')} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} /></View>);
    const option = screen.getByTestId('report-o1');
    const strip = within(option).getByTestId('report-o1-nbr-strip');
    expect(strip.props.horizontal).toBe(true);
    const cards = within(strip).getAllByTestId(/^report-o1-nbr-card-B15\.\d+$/);
    expect(cards.length).toBeGreaterThan(1);
    expect(within(cards[0]!).getByText(o1Text('B15.1', 'nbr.card.address'))).toBeTruthy();
    expect(within(cards[0]!).getByText(o1Text('B15.1', 'nbr.card.desc')).props.numberOfLines).toBe(3);
    // the Swipe word sits in a View hidden from assistive tech, so it is found with the hidden elements included
    expect(within(option).getByText('Swipe', { includeHiddenElements: true })).toBeTruthy();
    expect(within(option).queryByText('Scroll', { includeHiddenElements: true })).toBeNull();
    expect(within(option).queryByText('Swipe')).toBeNull();
  });
  it('no strip without cards: the strip flags off draw no ScrollView strip and no Swipe', () => {
    const v = view('page_v21');
    const off = { ...v, sections: v.sections.map((s) => ({ ...s, parts: s.parts.filter((p) => !/^nbr\.(recent|swipe|scroll|region|card\.)/.test(p.role)) })) } as PageView;
    render(<ReportPageHost view={off} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />);
    expect(screen.queryByTestId('report-o1-nbr-strip')).toBeNull();
    expect(screen.queryByText('Swipe', { includeHiddenElements: true })).toBeNull();
  });
});

// task-521 (MF-126; RR-0867 item 3, RR-0794: draft v3 B-current.html:1079 the address button, :2079-2085 the 8 Possibilities sheet, :71 the 60 % list): the phone
// options sheet. The sheet is mounted only while open (the detail-sheet pattern) and found by its testID, never by its type.
// task-578 P7 (MF-165, dated 2026-12-24; prior: task-521 the phone options sheet, seven tests): the options sheet, its bar button and its tree are gone with
// the one-option page. Kept and retargeted: the Android Back test (now on the lot-size sheet; the detail-sheet half unchanged), the plain bar address on a
// drawn page and with no address, and the page tree placing no summary part.
describe('task-578 the options sheet is gone (task-521 retargeted)', () => {
  const host = (v: PageView | null = view('page_v21'), address: string | null = '12 Main St') =>
    render(<ReportPageHost view={v} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} address={address} />);
  it('the bar address is plain text on a drawn page, on loading and with no address; no options button, no options sheet', () => {
    host();
    expect([screen.queryByTestId('report-options-open'), screen.queryByTestId('report-options')].map(Boolean)).toEqual([false, false]);
    expect(screen.getByTestId('report-title').props.numberOfLines).toBe(1);
    screen.unmount();
    host(null);
    expect(Boolean(screen.queryByTestId('report-options-open'))).toBe(false);
    screen.unmount();
    host(view('page_v21'), null);
    expect(Boolean(screen.queryByTestId('report-options-open'))).toBe(false);
  });
  it('Android Back: closed, no listener; the lot-size sheet open, one listener that closes it and is consumed; with a detail sheet open Back closes only the detail', () => {
    const handlers: (() => boolean)[] = [];
    const remove = jest.fn();
    const spy = jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_e, h) => { handlers.push(h as () => boolean); return { remove }; });
    host();
    expect(handlers).toHaveLength(0);
    fireEvent.press(screen.getByTestId('report-lot-size-open'));
    expect(handlers).toHaveLength(1);
    let consumed = false;
    React.act(() => { consumed = handlers[0]!(); });
    expect([consumed, sheetIndex()]).toEqual([true, -1]);
    expect(remove).toHaveBeenCalledTimes(1);
    spy.mockRestore();
    screen.unmount();
    const hs: (() => boolean)[] = [];
    const spy2 = jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_e, h) => { hs.push(h as () => boolean); return { remove: jest.fn() }; });
    const v = view('page_v21');
    host({ ...v, layout: { ...v.layout, details_view: 'sheet' } } as PageView);
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    expect(screen.getByTestId('report-o1-size-panel')).toBeTruthy();
    let used = false;
    React.act(() => { used = hs.at(-1)!(); });
    expect([used, Boolean(screen.queryByTestId('report-o1-size-panel')), Boolean(screen.getByTestId('report-o1'))]).toEqual([true, false, true]);
    spy2.mockRestore();
  });
  it('the page tree places no summary part (the summary is never drawn on the phone)', () => {
    for (const n of ['page_v21', 'page_all_null']) {
      const t = reportProps(view(n));
      expect([n, propsNodes(t.page).some((x) => x.props.key === 'summary'), 'options' in t]).toEqual([n, false, false]);
    }
  });
});

describe('task-532 the phone report shell (MF-131)', () => {
  const SCRIM = '#1d1b1847';
  type SheetProps = { backdropComponent: (p: Record<string, unknown>) => React.ReactElement<{ style?: unknown; opacity?: number }>; snapPoints?: unknown; handleComponent?: unknown; onClose: () => void };
  /** The backdrop a sheet draws, as [colour, opacity]. */
  const scrimOf = (backdrop: SheetProps['backdropComponent']): [unknown, unknown] => {
    const el = backdrop({ style: undefined, animatedIndex: { value: 0 }, animatedPosition: { value: 0 } });
    return [StyleSheet.flatten(el.props.style as never)?.backgroundColor, el.props.opacity];
  };
  const sheetOf = (testID: string): SheetProps => {
    let n = screen.getByTestId(testID).parent;
    while (n && n.type !== BottomSheet) n = n.parent;
    if (!n) throw new Error(`no sheet holds ${testID}`);
    return n.props as SheetProps;
  };
  const plantDefault: SheetProps['backdropComponent'] = (p) => <BottomSheetBackdrop {...(p as unknown as BottomSheetBackdropProps)} />;
  const host = (v: PageView = view('page_v21')) => render(<ReportPageHost view={v} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} address="12 Main St" />);
  beforeEach(() => mockOpen.mockReset());
  // task-578 P7 (dated 2026-12-24; prior: + the options sheet): the options sheet is gone; the detail and lot-size sheets keep the check.
  it('the detail and lot-size sheets each draw the report-scrim backdrop at opacity 1; a planted default backdrop fails on each', () => {
    host();
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    const sheets = { detail: sheetOf('report-o1-size-panel'), lot: sheetOf('report-sheet') };
    for (const [name, sh] of Object.entries(sheets)) {
      expect([name, ...scrimOf(sh.backdropComponent)]).toEqual([name, SCRIM, 1]);
      expect([name, scrimOf(plantDefault)]).not.toEqual([name, [SCRIM, 1]]);
    }
  });
  // task-525 C5 part 2 (MF-135, dated 2026-12-11; grounder Sonnet-C5-G525 ruling 5; B5:225 .sheet radius 24 24 0 0, --sh-3): the Add lot size sheet only
  // takes radius 24 on top and the deep shadow (REPORT_SHEET, no number in the host); the detail and options sheets keep the library's background radius.
  // task-578 P7 (dated 2026-12-24; prior: the detail and options sheets do not): the options sheet is gone.
  it('the Add lot size sheet has radius 24 on top and the deep shadow; the detail sheet does not', () => {
    host();
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    type Styled = { backgroundStyle?: Record<string, unknown>; style?: Record<string, unknown> };
    const lot = sheetOf('report-sheet') as unknown as Styled;
    expect([lot.backgroundStyle?.borderTopLeftRadius, lot.backgroundStyle?.borderTopRightRadius]).toEqual([24, 24]);
    expect(lot.style).toEqual({ shadowColor: 'rgb(70,50,20)', shadowOffset: { width: 0, height: 24 }, shadowOpacity: 0.22, shadowRadius: 32, elevation: 24 });
    for (const id of ['report-o1-size-panel']) {
      const s = sheetOf(id) as unknown as Styled;
      expect([id, s.backgroundStyle?.borderTopLeftRadius, s.style]).toEqual([id, undefined, undefined]);
    }
  });
  it('See details is a full-height page: snap 100 %, no handle, the bar outside the scroll part, the body inside it; the bar back closes it; Android Back closes it', () => {
    const handlers: (() => boolean)[] = [];
    const spy = jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_e, h) => { handlers.push(h as () => boolean); return { remove: jest.fn() }; });
    host();
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    const sh = sheetOf('report-o1-size-panel');
    expect([sh.snapPoints, sh.handleComponent]).toEqual([['100%'], null]);
    const inScroll = (testID: string): boolean => {
      let n = screen.getByTestId(testID).parent;
      while (n && n.type !== BottomSheet) { if (n.type === ScrollView) return true; n = n.parent; }
      return false;
    };
    expect([inScroll('report-detail-back'), inScroll('report-o1-size-panel')]).toEqual([false, true]);
    expect(screen.getByTestId('report-detail-back').props.accessibilityLabel).toBe('Back to the report');
    fireEvent.press(screen.getByTestId('report-detail-back'));
    expect([screen.queryByTestId('report-o1-size-panel'), screen.queryByTestId('report-detail-back')]).toEqual([null, null]);
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    let used = false;
    React.act(() => { used = handlers.at(-1)!(); });
    expect([used, screen.queryByTestId('report-o1-size-panel')]).toEqual([true, null]);
    spy.mockRestore();
  });
  it('RED (planted): a detail bar drawn inside the scroll part is found', () => {
    const inside = <BottomSheet index={0}><ScrollView><View testID="planted-back" /></ScrollView></BottomSheet>;
    render(inside);
    let n = screen.getByTestId('planted-back').parent;
    let found = false;
    while (n && n.type !== BottomSheet) { if (n.type === ScrollView) found = true; n = n.parent; }
    expect(found).toBe(true);
  });
  it('the option title part shows in the detail bar and in the option card (the picker shows a part twice)', () => {
    host();
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    const title = 'Detached House · Pitched Roof';
    expect(within(screen.getByTestId('report-detail-bar')).getByText(title)).toBeTruthy();
    expect(within(screen.getByTestId('report-o1')).getByText(title)).toBeTruthy();
  });
  it('a view without details_view: sheet mounts no detail sheet and no bar', () => {
    const v = view('page_v21');
    host({ ...v, layout: { ...v.layout, details_view: 'inline' } } as PageView);
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    expect(screen.getByTestId('report-o1-size-panel')).toBeTruthy();
    expect(screen.queryByTestId('report-detail-back')).toBeNull();
  });
  it('the footer links: pressing Terms, Privacy and Help opens each page once, in that order', () => {
    host();
    for (const p of ['terms', 'privacy', 'help']) fireEvent.press(screen.getByTestId(`report-footer-${p}`));
    expect(mockOpen.mock.calls).toEqual([['terms'], ['privacy'], ['help']]);
    expect(within(screen.getByTestId('report-footer')).getByText('Terms of Service')).toBeTruthy();
  });
  it('the cover: the wordmark, the house mark (the host feeds derived.mark), the title with its TM and the address', () => {
    host();
    const cover = screen.getByTestId('report-cover');
    // the mark is hidden from assistive tech (aria-hidden, B5 .bpr-mark), so it is found with the hidden elements included
    expect(within(cover).getByTestId('report-cover-mark', { includeHiddenElements: true })).toBeTruthy();
    expect(within(cover).getByText(/The Building Possibilities Report/)).toBeTruthy();
    expect(Boolean(within(cover).queryByTestId('report-summary'))).toBe(false); // task-578 P7 (dated 2026-12-24; prior: the glance in the cover): no glance
  });
});

// task-485 (MF-130; RR-0922 (3), RR-0989, RR-1004, RR-1018; plan section 3 "Phone drawing" and section 4 "Phone"): the option's main picture with the Expo
// image component, its caption chip only with a picture, a failed load removing both and its tiles, the 28 px number badge, and a tile on every glance item
// (56 px, the loading cover's cellThumb) and every options sheet row (72 x 52). The red was run by the phone runner from mobile/ before the code.
describe('task-485 the main pictures on the phone (MF-130)', () => {
  const IMG = { asset_id: '00000000-0000-4000-8000-000000000001', alt: 'Option 1, a pitched-roof house on this lot', caption: 'Not from a survey. Illustrative.', src: 'https://store.test/o1.png', expires_at: '2099-01-01T00:00:00.000Z' };
  const withImg = (v: PageView = view('page_v21')): PageView => ({ ...v, images: { o1: IMG } });
  const tree = (n: PropsNode): PropsNode[] => [n, ...n.children.flatMap((c) => (typeof c === 'object' && c !== null && 'component' in c ? tree(c as PropsNode) : []))];
  const ids = (v: PageView): string[] => v.sections.filter((s) => s.kind === 'option').map((s) => s.id);
  it('the picture box is 204 high, radius 18, on the stage, with no ground strip, on every option', () => {
    const all = tree(reportProps(view('page_v21')).page);
    for (const o of ids(view('page_v21'))) expect([o, all.find((n) => n.props.key === `${o}-picture`)?.props.className]).toEqual([o, 'relative h-[204px] overflow-hidden rounded-[18px] bg-report-stage']);
    expect(all.some((n) => String(n.props.key).endsWith('-ground'))).toBe(false);
  });
  it('an option with a picture draws the contained Image spoken by its alt and the caption chip; an option without draws neither', () => {
    render(<ReportPageHost view={withImg()} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />);
    const img = screen.getByTestId('report-o1-image');
    expect([img.props.accessibilityLabel, img.props.contentFit]).toEqual([IMG.alt, 'contain']);
    expect(within(screen.getByTestId('report-o1-picture')).getByText(IMG.caption)).toBeTruthy();
    expect([screen.queryByTestId('report-o2-image'), screen.queryByTestId('report-o2-caption')]).toEqual([null, null]);
    // task-565 (MF-153 C2, dated 2026-12-23; plan 5.4): the shown option's picture (o1, the first in summary order) is drawn in the picture card, not in its section.
    expect(within(screen.getByTestId('report-card')).getByTestId('report-o1-image')).toBeTruthy();
    expect(within(screen.getByTestId('report-o1')).queryByTestId('report-o1-picture')).toBeNull();
  });
  // task-578 P7 (dated 2026-12-24; prior: + the glance tile picture, o2's picture in its section on the same page): the glance is gone and o2 is its own page;
  // the failed-picture guard is read on the shown option's picture card, and o2's picture on o2's page.
  it('a failed load removes the Image and its caption chip; the card keeps its box; o2 keeps its picture on its page', () => {
    const w = sceneFor({ ...withImg(), images: { o1: IMG, o2: { ...IMG, asset_id: '00000000-0000-4000-8000-000000000002', alt: 'Option 2' } } }, 'o2');
    render(<ReportPageHost view={w} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />);
    act(() => { fireEvent(screen.getByTestId('report-o1-image'), 'error', { nativeEvent: { error: 'load failed' } }); });
    expect([screen.queryByTestId('report-o1-image'), screen.queryByTestId('report-o1-caption')].map(Boolean)).toEqual([false, false]);
    // task-565 (MF-153 C2, dated 2026-12-23): the card keeps the picture box and the wordmark when its Image fails; o2's picture stays in its section.
    expect([within(screen.getByTestId('report-card')).getByTestId('report-o1-picture'), within(screen.getByTestId('report-card')).getByTestId('report-wordmark', { includeHiddenElements: true })].every(Boolean)).toBe(true);
    goTo(w, 'o2');
    expect(Boolean(screen.getByTestId('report-o2-image'))).toBe(true);
  });
  // task-578 P7 (dated 2026-12-24): the glance tile and options sheet row tile test is deleted with both; the gallery dock image keeps thumbImage (below).
  it('the gallery dock image still draws with thumbImage; only a pictured option holds an Image in the page tree', () => {
    const page = propsNodes(reportProps(withImg()).page);
    expect(page.filter((n) => n.component === 'Image').map((n) => n.props.key)).toEqual(['o1-image', 'o1-gal-dock-image'].filter((k) => page.some((n) => n.props.key === k)));
    expect(page.filter((n) => String(n.props.key).endsWith('-gal-dock-image')).every((n) => n.props.className === 'h-full w-full')).toBe(true);
  });

  it('with a number part the title row leads with the 28 px badge, spoken by the label part; the label is not drawn as text', () => {
    // task-485 page table (dated 2026-12-10): the page goldens now carry a number part on every option; o2's is taken away to keep the no-number case.
    const v = view('page_v21');
    const bare = v.sections.map((s) => ({ ...s, parts: s.parts.filter((p) => p.role !== 'number') }));
    const planted = { ...v, sections: bare.map((s) => (s.id === 'o1' ? { ...s, parts: [...s.parts, { role: 'number', brief: 'B0.N', kind: 'content' as const, text: '1' }] } : s)) };
    const pv = sceneFor(planted as PageView, 'o2');
    render(<ReportPageHost view={pv} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />);
    const badge = screen.getByTestId('report-o1-badge');
    expect(within(badge).getByText('1', { includeHiddenElements: true })).toBeTruthy(); // the number is hidden from assistive tech; the badge speaks the label
    expect(badge.props.accessibilityLabel).toBe('Option 1');
    expect(within(screen.getByTestId('report-o1-title-row')).queryByText('Option 1')).toBeNull();
    goTo(pv, 'o2'); // task-578 P7 (dated 2026-12-24): o2 on its own page
    expect(within(screen.getByTestId('report-o2-title-row')).getByText('Option 2')).toBeTruthy(); // no number part: the label stays
  });
  it('the phone schema keeps images and drops a bad entry, keeping the page', () => {
    const v = view('page_v21');
    const parsed = ReportPageViewSchema.parse({ ...v, images: { o1: IMG, o2: { alt: 'no link' } } });
    expect(parsed.images).toEqual({ o1: IMG });
    expect(parsed.sections.length).toBe(v.sections.length);
  });
  // departure ruling 6 (2026-12-10): a desktop-only entry (the desktop member and no phone fields) is for wide web screens; the phone drops it.
  // Green before and after the ruling 6 code: a survive-the-fix lock.
  it('the phone schema drops a desktop-only entry: the phone never shows the desktop-framed picture', () => {
    const desk = { field: 'o3', label: 'Option 3', caption: IMG.caption, expires_at: IMG.expires_at, desktop: { asset_id: IMG.asset_id, alt: IMG.alt, src: 'https://store.test/o3-desk.png', expires_at: IMG.expires_at } };
    expect(ReportPageViewSchema.parse({ ...view('page_v21'), images: { o1: IMG, o3: desk } }).images).toEqual({ o1: IMG });
  });
  // task-126 (C1, plan section 5 P10; dated 2026-12-22): after a stored fast page the report read lands with the pictures; the same page re-rendered with
  // IMG added shows the picture parts and keeps the open section (no remount, no return to the story). Lock: a remount (a new key) closes the section.
  it('P10 the same page re-rendered with its pictures shows them and keeps the shown section', () => {
    const page = (v: PageView) => <ReportPageHost view={v} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />;
    const r = render(page(view('page_v21')));
    const cardH = StyleSheet.flatten(screen.getByTestId('report-card').props.style).height;
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    expect(screen.getByTestId('report-o1-size-panel')).toBeTruthy();
    expect(screen.queryByTestId('report-o1-image')).toBeNull();
    r.rerender(page(withImg()));
    expect(screen.getByTestId('report-o1-image')).toBeTruthy();
    expect(within(screen.getByTestId('report-o1-picture')).getByText(IMG.caption)).toBeTruthy();
    expect(screen.getByTestId('report-o1-size-panel')).toBeTruthy();
    expect(screen.queryByTestId('build-animation')).toBeNull();
    // task-565 (MF-153 C2, dated 2026-12-23; plan C2 re-pin, K6): the shown option and the card height persist across the re-render: the picture is in the card and
    // the card's height is the one of the first draw (o1, a new build).
    expect(within(screen.getByTestId('report-card')).getByTestId('report-o1-image')).toBeTruthy();
    expect(StyleSheet.flatten(screen.getByTestId('report-card').props.style).height).toBe(cardH);
  });
});

// task-520 (MF-125 C2; RR-1070 draft v4 candidate 5 :1821; Spec 90 section 9, 44 px; FE-45 device state, Spec 99 nothing stored): the By-laws that apply list on
// the phone, in the size sheet: the chips in a horizontal ScrollView (the task-519 strip form), each a Button at least 44 px high; All selected on open; a chip
// choice shows only its group and changes no count; closing See details clears it.
describe('task-520 the By-laws that apply list on the phone (AC #6 and #7)', () => {
  const flat = (n: PropsNode | null): PropsNode[] => (n === null ? [] : [n, ...n.children.flatMap((c) => ('component' in (c as object) ? flat(c as PropsNode) : []))]);
  const nodesOf = (ui: Json): PropsNode[] => { const p = reportProps(view('page_v21'), ui as never); return [...flat(p.page), ...flat(p.detail)]; };
  const open = { ...REPORT_UI_CLOSED, panel: { o1: 'size' } };
  it('REPORT_UI: chip starts empty (All); selectChip sets and clears a category; closeDetail resets it', () => {
    expect(REPORT_UI_CLOSED.chip).toEqual({});
    const u = REPORT_UI.selectChip(REPORT_UI_CLOSED, 'o1', 'setbacks');
    expect(u.chip).toEqual({ o1: 'setbacks' });
    expect(REPORT_UI.selectChip(u, 'o1', 'all').chip).toEqual({});
    expect(REPORT_UI.closeDetail(u).chip).toEqual({});
  });
  it('the chips sit in a horizontal ScrollView, each a 44 px Button with select_chip; All selected on open; each row its label with the clause under it and the value right', () => {
    const ns = nodesOf(open);
    const strip = ns.find((n) => n.props.testID === 'report-o1-bylaws-chips') as PropsNode;
    expect([strip.component, strip.props.horizontal]).toEqual(['ScrollView', true]);
    const chips = ns.filter((n) => String(n.props.testID ?? '').startsWith('report-o1-bylaws-chip-'));
    expect(chips.map((c) => c.props.testID)).toEqual(['all', 'size', 'setbacks', 'coverage', 'units', 'overlays'].map((c) => `report-o1-bylaws-chip-${c}`));
    for (const c of chips) expect(String(c.props.className)).toContain('min-h-[44px]');
    expect(chips.map((c) => (c.props.accessibilityState as Json).selected)).toEqual([true, false, false, false, false, false]);
    expect(chips[2]?.props.onPress).toEqual({ action: 'select_chip', option: 'o1', category: 'setbacks' });
    const groups = ns.filter((n) => String(n.props.testID ?? '').startsWith('report-o1-bylaws-group-'));
    expect(groups).toHaveLength(5);
    const row = ns.find((n) => String(n.props.key ?? '').startsWith('o1-bylaws-row-') && n.component === 'View' && String(n.props.className).includes('flex-row')) as PropsNode;
    const [k, v] = row.children as PropsNode[];
    expect([k?.component, (k?.children as PropsNode[]).length >= 1, String(v?.props.className)]).toEqual(['View', true, expect.stringContaining('text-right')]);
  });
  it('a chip choice shows only its group, selected; the counts do not change', () => {
    // the count parts the chips show (their part refs), not the chip styles, which follow the selection
    const text = (ns: PropsNode[]): string => JSON.stringify(ns.flatMap((n) => n.children.filter((c) => 'part' in (c as object) && String((c as { part: string }).part).includes('.bylaws.chip_n.'))));
    const all = nodesOf(open);
    const one = nodesOf({ ...open, chip: { o1: 'setbacks' } });
    expect(one.filter((n) => String(n.props.testID ?? '').startsWith('report-o1-bylaws-group-')).map((n) => n.props.testID)).toEqual(['report-o1-bylaws-group-setbacks']);
    expect((one.find((n) => n.props.testID === 'report-o1-bylaws-chip-setbacks')?.props.accessibilityState as Json).selected).toBe(true);
    expect(text(all)).toContain('bylaws.chip_n.all');
    expect(text(one)).toBe(text(all));
  });
});

// task-525 (MF-135; plan section 7 (9); RR-1011 item 2, RR-1012 item 2, RR-1079 item 2; D4 no swipe): the concept gallery on the phone. The view is the
// page_gallery props golden (built by buildPage from the v21 response with the gallery fixture's concepts) and the concepts it was built from, as the lookup
// hands them to the host.
describe('task-525 the concept gallery on the phone (MF-135)', () => {
  const g = rj('src/tests/fixtures/report-page/props/page_gallery.mobile.json');
  const CONCEPTS = (g.response_fixture as Json).concepts as NonNullable<PageView['concepts']>;
  const galView = (): PageView => ({ ...(g.view as PageView), concepts: CONCEPTS });
  const host = (v: PageView = galView()) => render(<ReportPageHost view={v} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />);
  const count = (o = 'o1'): string => String(screen.getByTestId(`report-${o}-gal-count`).props.children);
  const tree = (n: PropsNode): PropsNode[] => [n, ...n.children.flatMap((c) => (typeof c === 'object' && c !== null && 'component' in c ? tree(c as PropsNode) : []))];
  it('slide 1: the main box, See concepts, Previous disabled, Next on, no inset; the counter 1 / 4 with its live region and spoken name', () => {
    host();
    expect(count()).toBe('1 / 4');
    const c = screen.getByTestId('report-o1-gal-count');
    expect([c.props.accessibilityLiveRegion, c.props.accessibilityLabel]).toEqual(['polite', '1 of 4: massing model']);
    expect(screen.getByTestId('report-o1-gal-prev').props.accessibilityState).toEqual({ disabled: true });
    expect(screen.getByTestId('report-o1-gal-next').props.accessibilityState).toEqual({ disabled: false });
    expect([screen.queryByTestId('report-o1-gal-dock'), screen.queryByTestId('report-o1-gal-image')]).toEqual([null, null]);
    expect(within(screen.getByTestId('report-o1-gal-concepts')).getByText('See concepts')).toBeTruthy();
  });
  it('select_slide moves the slide: Next, Previous, See concepts and the inset each go to their slide; the inset shows off slide 1', () => {
    const gv = sceneFor(galView(), 'o2');
    host(gv);
    fireEvent.press(screen.getByTestId('report-o1-gal-next'));
    expect(count()).toBe('2 / 4');
    expect(screen.getByTestId('report-o1-gal-dock')).toBeTruthy();
    expect(screen.queryByTestId('report-o1-gal-concepts')).toBeNull();
    fireEvent.press(screen.getByTestId('report-o1-gal-next'));
    expect(count()).toBe('3 / 4');
    fireEvent.press(screen.getByTestId('report-o1-gal-prev'));
    expect(count()).toBe('2 / 4');
    fireEvent.press(screen.getByTestId('report-o1-gal-dock'));
    expect(count()).toBe('1 / 4');
    fireEvent.press(screen.getByTestId('report-o1-gal-concepts'));
    expect(count()).toBe('2 / 4');
    goTo(gv, 'o2'); // task-578 P7 (dated 2026-12-24): o2 is read on its own page
    expect(count('o2')).toBe('1 / 2'); // each option keeps its own slide
  });
  it('each control carries select_slide with its target slide id; Next is disabled on the last slide; an unknown slide id draws slide 1', () => {
    const at = (slide: string | undefined) => tree(reportProps(galView(), { ...REPORT_UI_CLOSED, slide: slide === undefined ? {} : { o1: slide } }).page);
    const press = (n: PropsNode[], key: string): unknown => n.find((x) => x.props.key === key)?.props.onPress;
    expect(press(at(undefined), 'o1-gal-next')).toEqual({ action: 'select_slide', option: 'o1', slide: 'GAL.2' });
    expect(press(at(undefined), 'o1-gal-concepts')).toEqual({ action: 'select_slide', option: 'o1', slide: 'GAL.2' });
    expect(press(at(undefined), 'o1-gal-prev')).toBeUndefined();
    expect(press(at('GAL.3'), 'o1-gal-prev')).toEqual({ action: 'select_slide', option: 'o1', slide: 'GAL.2' });
    expect(press(at('GAL.3'), 'o1-gal-dock')).toEqual({ action: 'select_slide', option: 'o1', slide: 'GAL.1' });
    expect(press(at('GAL.4'), 'o1-gal-next')).toBeUndefined();
    expect(at('GAL.4').find((x) => x.props.key === 'o1-gal-next')?.props.disabled).toBe(true);
    expect(at('GAL.9').find((x) => x.props.key === 'o1-gal-count')?.children).toEqual(at(undefined).find((x) => x.props.key === 'o1-gal-count')?.children);
    const u = REPORT_UI.selectSlide(REPORT_UI_CLOSED, 'o1', 'GAL.2');
    expect(REPORT_UI.selectSlide(u, 'o1', 'GAL.2')).toBe(u); // unchanged: the same ui object (Spec 99 6.3)
  });
  it('See blueprint opens the blueprint sheet with the concept blueprints in order; closeDetail and hardware back clear it and keep the slide', () => {
    host();
    fireEvent.press(screen.getByTestId('report-o1-gal-next'));
    fireEvent.press(screen.getByTestId('report-o1-gal-bp'));
    const sheet = screen.getByTestId('report-o1-bp-sheet');
    expect(within(sheet).getAllByText(/floor plan/).map((t) => [t.props.children].flat().join(''))).toEqual(CONCEPTS.o1?.[0]?.blueprints.map((b) => b.alt));
    const u = REPORT_UI.selectSlide(REPORT_UI_CLOSED, 'o1', 'GAL.2', true);
    expect(REPORT_UI.closeDetail(u)).toEqual({ ...u, panel: {}, how: {}, chip: {}, blueprint: {} });
    expect(REPORT_UI.closeDetail(u).slide).toEqual({ o1: 'GAL.2' });
    fireEvent.press(screen.getByTestId('report-detail-back'));
    expect(screen.queryByTestId('report-o1-bp-sheet')).toBeNull();
    expect(count()).toBe('2 / 4');
  });
  it('slide 3 has no blueprints: no See blueprint there', () => {
    host();
    fireEvent.press(screen.getByTestId('report-o1-gal-next'));
    fireEvent.press(screen.getByTestId('report-o1-gal-next'));
    expect(screen.queryByTestId('report-o1-gal-bp')).toBeNull();
  });
  it('every Image carries its asset id as the cache key inside its source, with the memory-disk policy', () => {
    host({ ...galView(), images: { o1: { asset_id: 'main-1', alt: 'Option 1 main', caption: 'c', src: 'https://store.test/o1.png' } } });
    fireEvent.press(screen.getByTestId('report-o1-gal-next'));
    const img = screen.getByTestId('report-o1-gal-image');
    expect([[img.props.source].flat()[0], img.props.cachePolicy]).toEqual([{ uri: CONCEPTS.o1?.[0]?.src, cacheKey: CONCEPTS.o1?.[0]?.asset_id }, 'memory-disk']);
    expect([screen.getByTestId('report-o1-gal-dock-image').props.source].flat()[0]).toEqual({ uri: 'https://store.test/o1.png', cacheKey: 'main-1' });
    fireEvent.press(screen.getByTestId('report-o1-gal-bp'));
    expect([screen.getByTestId('report-o1-bp-0-image').props.source].flat()[0]).toEqual({ uri: CONCEPTS.o1?.[0]?.blueprints[0]?.src, cacheKey: CONCEPTS.o1?.[0]?.blueprints[0]?.asset_id });
  });
  it('each chip and arrow is a Button of at least 44 by 44', () => {
    const n = tree(reportProps(galView(), { ...REPORT_UI_CLOSED, slide: { o1: 'GAL.2' } }).page);
    for (const k of ['o1-gal-prev', 'o1-gal-next', 'o1-gal-dock', 'o1-gal-bp']) {
      const c = String(n.find((x) => x.props.key === k)?.props.className);
      expect([k, c.includes('min-h-[44px]'), c.includes('min-w-[44px]')]).toEqual([k, true, true]);
    }
  });
  it('a failed concept picture removes its slide and never the main picture; a failed last blueprint closes the sheet and takes See blueprint off', () => {
    // C4 ruling 2 (grounder Sonnet-C4-G525, 2026-12-11): the failed last blueprint also clears the blueprint state (closeDetail), so Back is not held.
    const remove = jest.fn();
    const spy = jest.spyOn(BackHandler, 'addEventListener').mockImplementation(() => ({ remove }));
    host({ ...galView(), images: { o1: { asset_id: 'main-1', alt: 'Option 1 main', caption: 'c', src: 'https://store.test/o1.png' } } });
    fireEvent.press(screen.getByTestId('report-o1-gal-next'));
    fireEvent.press(screen.getByTestId('report-o1-gal-next'));
    expect(count()).toBe('3 / 4');
    act(() => { fireEvent(screen.getByTestId('report-o1-gal-image'), 'error', { nativeEvent: { error: 'load failed' } }); });
    expect(count()).toBe('1 / 4'); // the slide is gone; the kept id is stale, so slide 1 shows
    expect(screen.getByTestId('report-o1-image')).toBeTruthy(); // the main picture stays
    // task-565 (MF-153 C2, dated 2026-12-23; plan C2 re-pin): o1 is the shown option, so its gallery and main picture are drawn in the picture card.
    expect([within(screen.getByTestId('report-card')).getByTestId('report-o1-image'), within(screen.getByTestId('report-card')).getByTestId('report-o1-gal-count')].every(Boolean)).toBe(true);
    fireEvent.press(screen.getByTestId('report-o1-gal-next'));
    fireEvent.press(screen.getByTestId('report-o1-gal-next'));
    expect(count()).toBe('4 / 4'); // slide 3 is skipped
    fireEvent.press(screen.getByTestId('report-o1-gal-bp'));
    act(() => { fireEvent(screen.getByTestId('report-o1-bp-0-image'), 'error', { nativeEvent: { error: 'load failed' } }); });
    expect([screen.queryByTestId('report-o1-bp-sheet'), screen.queryByTestId('report-o1-gal-bp')]).toEqual([null, null]);
    expect(remove).toHaveBeenCalledTimes(1); // the Back listener the blueprint sheet added is removed with it
    spy.mockRestore();
  });
  it('C4 ruling 5: See concepts and See blueprint end with the amber-ink chevron (B5 :1094-1095), hidden from assistive tech', () => {
    const n = tree(reportProps(galView(), { ...REPORT_UI_CLOSED, slide: { o1: 'GAL.2' } }).page);
    const n1 = tree(reportProps(galView(), REPORT_UI_CLOSED).page);
    for (const [t, k] of [[n, 'o1-gal-bp'], [n1, 'o1-gal-concepts']] as const) {
      const b = t.find((x) => x.props.key === k) as PropsNode;
      const svg = b.children[b.children.length - 1] as PropsNode;
      const line = svg.children[0] as PropsNode | undefined;
      expect([k, svg.component, svg.props.accessibilityElementsHidden, line?.props?.stroke]).toEqual([k, 'Svg', true, REPORT_HEX.amberInk]);
    }
  });
  it('the gallery parts with no concepts entry draw no gallery and are left out (fe.41)', () => {
    host(g.view as PageView);
    expect(screen.queryByTestId('report-o1-gal-count')).toBeNull();
    expect(screen.getByTestId('report-o1-picture')).toBeTruthy();
  });
  it('the phone schema keeps concepts leniently: a bad concept or blueprint is dropped, an option left with none is dropped, the page is kept', () => {
    const bad = { ...galView(), concepts: { o1: [CONCEPTS.o1?.[0], { asset_id: 'x' }], o2: [{ nope: true }], o3: 'no' } };
    const p = ReportPageViewSchema.parse(JSON.parse(JSON.stringify({ ...bad, concepts: { ...bad.concepts, o1: [{ ...CONCEPTS.o1?.[0], blueprints: [CONCEPTS.o1?.[0]?.blueprints[0], { src: 1 }] }, { asset_id: 'x' }] } })));
    expect(Object.keys(p.concepts ?? {})).toEqual(['o1']);
    expect(p.concepts?.o1?.map((c) => c.blueprints.length)).toEqual([1]);
    expect(p.sections.length).toBe(galView().sections.length);
  });
  it('select_slide calls its callback with the option, the slide and the blueprint flag', () => {
    const a = { select_slide: jest.fn() } as unknown as jest.Mocked<ReportActions>;
    render(<SurfaceRenderer tree={{ component: 'Button', props: { key: 'x', testID: 'x', onPress: { action: 'select_slide', option: 'o1', slide: 'GAL.2', blueprint: true } }, children: [] }} content={{}} data={{ contract: {}, derived: {} }} actions={a} />);
    fireEvent.press(screen.getByTestId('x'));
    expect(a.select_slide.mock.calls).toEqual([['o1', 'GAL.2', true]]);
  });
});

// task-525 (MF-135 C7, dated 2026-12-11; plan C7 (b) and (d), section 7 (16); RR-1018): the From the side picture on the phone. The side face draws the
// option's side picture (the phone frame, a contained Image with the memory-disk cache and its asset id as cacheKey) only with the server's view.picture part
// AND the side picture the host hands it; a failed load leaves the side picture out and never the main picture.
describe('task-525 C7 the From the side picture on the phone (MF-135)', () => {
  const g = rj('src/tests/fixtures/report-page/props/page_gallery.mobile.json');
  const SIDES = (g.response_fixture as Json).sides as Record<string, Json>;
  const v = (sides: Record<string, Json> | null = SIDES): PageView => ({ ...(g.view as PageView), ...(sides ? { sides } : {}) } as PageView);
  // task-578 P7 (dated 2026-12-24): the view is planted for the press paths and o2 is read on its own page (to2)
  let shown: PageView | null = null;
  const host = (view: PageView) => { shown = sceneFor(view, 'o2'); return render(<ReportPageHost view={shown} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />); };
  const to2 = (): void => goTo(shown!, 'o2');
  it('o1 and o2 draw their side picture inside the side face, sourced with the asset id as the cache key; no sides key draws none', () => {
    host(v());
    const img = screen.getByTestId('report-o1-side-image');
    expect([[img.props.source].flat()[0], img.props.cachePolicy]).toEqual([{ uri: SIDES.o1!.src, cacheKey: SIDES.o1!.asset_id }, 'memory-disk']);
    expect(img.props.accessibilityLabel).toBe(SIDES.o1!.alt);
    expect(within(screen.getByTestId('report-o1-side')).getByTestId('report-o1-side-image')).toBeTruthy();
    to2();
    expect(screen.getByTestId('report-o2-side-image')).toBeTruthy();
  });
  it('no sides key draws no side picture, and the side face is drawn as before', () => {
    host(v(null));
    expect([screen.queryByTestId('report-o1-side-image'), screen.queryByTestId('report-o2-side-image')]).toEqual([null, null]);
    expect(screen.getByTestId('report-o1-side')).toBeTruthy();
  });
  it('a failed side picture is left out and the main picture stays', () => {
    host({ ...v(), images: { o1: { asset_id: 'main-1', alt: 'Option 1 main', caption: 'c', src: 'https://store.test/o1.png' } } });
    act(() => { fireEvent(screen.getByTestId('report-o1-side-image'), 'error', { nativeEvent: { error: 'load failed' } }); });
    expect(screen.queryByTestId('report-o1-side-image')).toBeNull();
    expect(screen.getByTestId('report-o1-image')).toBeTruthy();
    to2();
    expect(screen.getByTestId('report-o2-side-image')).toBeTruthy();
  });
});

// task-525 (MF-135 C7, the label commit, dated 2026-12-11; RR-1081 item 3, card Q5; grounder Sonnet-PhoneLabel-G525, option (a)): the From the side labels on
// the phone. Each label is a View whose style object the host builds whole from the server's strings (absolute, left and top), anchored by its closed class,
// holding one accessible pill (Storeys: the bold number then the word); the leader lines are SvgLine with the server's percent strings inside a View hidden from
// assistive tech. Option 2 draws no Main wall height (saved off).
describe('task-525 C7 the From the side labels on the phone (MF-135)', () => {
  const g = rj('src/tests/fixtures/report-page/props/page_gallery.mobile.json');
  const SIDES = (g.response_fixture as Json).sides as Record<string, Json>;
  const VALUES = (g.response_fixture as Json).values as Record<string, string>;
  // task-578 P7 (dated 2026-12-24): o2's labels and lines are read on o2's page (to2)
  const sv = sceneFor({ ...(g.view as PageView), sides: SIDES } as PageView, 'o2');
  const host = () => render(<ReportPageHost view={sv} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />);
  const to2 = (): void => goTo(sv, 'o2');
  const lab = (o: string, k: string): Json => ((SIDES[o] as Json).labels as Json)[k] as Json;
  it('o1 draws three labels, each placed by the style object built from the sent strings, with its anchor class and one accessible pill', () => {
    host();
    for (const k of ['storeys', 'height', 'wall']) {
      const v = screen.getByTestId(`report-o1-side-label-${k}`);
      expect([v.props.style].flat()).toContainEqual({ position: 'absolute', left: lab('o1', k).across, top: lab('o1', k).down });
    }
    expect(String(screen.getByTestId('report-o1-side-label-storeys').props.className)).toContain('items-start');
    expect(String(screen.getByTestId('report-o1-side-label-height').props.className)).toContain('items-center');
    expect(within(screen.getByTestId('report-o1-side-label-storeys')).getByText(String(VALUES['o1.side.storeys']))).toBeTruthy();
    expect(within(screen.getByTestId('report-o1-side-label-storeys')).getByText('storeys')).toBeTruthy();
    expect(within(screen.getByTestId('report-o1-side-label-wall')).getByText('Main wall height')).toBeTruthy();
    to2();
    expect(screen.queryByTestId('report-o2-side-label-wall')).toBeNull();
    expect(screen.getByTestId('report-o2-side-label-height')).toBeTruthy();
  });
  it('the leader lines carry the sent percent strings; o2 has one (Height); the line layer is hidden from assistive tech', () => {
    host();
    expect(screen.queryByTestId('report-o1-side-line-height')).toBeNull(); // hidden from assistive tech
    const l = screen.getByTestId('report-o1-side-line-height', { includeHiddenElements: true });
    expect([l.props.x1, l.props.y1, l.props.x2, l.props.y2]).toEqual([lab('o1', 'height').from_across, lab('o1', 'height').from_down, lab('o1', 'height').to_across, lab('o1', 'height').to_down]);
    expect(screen.getByTestId('report-o1-side-line-wall', { includeHiddenElements: true })).toBeTruthy();
    to2();
    expect([screen.queryByTestId('report-o2-side-line-height', { includeHiddenElements: true }) !== null, screen.queryByTestId('report-o2-side-line-wall', { includeHiddenElements: true })]).toEqual([true, null]);
  });
});

// task-578 P7 (MF-165, dated 2026-12-24): the binding's one-option page of page_renovation (reportProps with shown) and its texts resolved from the view's
// parts and the content, for the options this card gives no press path (o9 to o13; task-585 #19).
const RV = view('page_renovation');
const pageAt = (id: string, h: HeartState | null = null): PropsNode[] => propsNodes(reportProps(RV, REPORT_UI_CLOSED, h, id).page);
const say = (r: unknown): string => {
  const x = r as { part?: string; text?: { content: string }; vars?: Record<string, unknown> };
  if ((x as { content?: string }).content !== undefined) return CONTENT[(x as { content: string }).content] as string;
  if (x.part !== undefined) { const [sid, at] = x.part.split('.'); return String((RV.sections.find((q) => q.id === sid)?.parts[Number(at)] as { text?: string } | undefined)?.text); }
  if (x.text !== undefined) return Object.entries(x.vars ?? {}).reduce((t, [k, v]) => t.replace(`{${k}}`, say(v)), CONTENT[x.text.content] as string);
  return '';
};
const textsIn = (ns: PropsNode[], key: string): string[] => propsNodes(ns.find((n) => n.props.key === key)!).flatMap((n) => n.children.filter((c) => !isPropsNode(c)).map(say));

// task-138 (MF-141 C1; PLAN-138-v2 sections 3.1, 3.3 and 3.6, 4.1 T14 and T15; RR-1222, RR-1225, RR-1228): the six renovation options drawn by the host on the
// page_renovation golden (the house details entered), and none on the v21 lot (no stored renovation row).
describe('task-138 the six renovation options on the phone (MF-141)', () => {
  const SIX = ['o7', 'o9', 'o10', 'o11', 'o12', 'o13'];
  const TITLES: Record<string, string> = { o7: 'Addition Back', o9: 'Addition Back/Up', o10: 'Expand Envelope · Full', o11: 'Full Gut Job', o12: 'Basement Reno · With Underpinning', o13: 'Basement Reno · No Underpinning' };
  const SUFFIX: Record<string, string> = { o7: ': Back', o9: ': Back and up', o10: ': Expand to the full envelope', o11: ': Gut job (envelope unchanged)', o12: ': Basement underpinning', o13: ': Basement renovation (no underpinning)' };
  const heart = (favourite: string | null) => ({ state: { favourite, busy: false, failed: null, unloaded: false }, onHeart: NOOP });
  // task-578 P7 (MF-165, dated 2026-12-24; prior: the host drew all thirteen on one page): o7 is shown at the host by the Renovate press; o9 to o13 have no
  // press path on this card (their rows are task-585's; task-585 #19 owes the press-path walk), so they are read on the binding's one-option page
  // (reportProps with shown), each text resolved from the view's own parts; o8's badge likewise.
  const hostRen = (h: ReturnType<typeof heart> | null = null) => { render(<ReportPageHost view={withScenes(RV)} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} heart={h} />); fireEvent.press(screen.getByTestId('report-cat-ren')); };
  it('the phone shows no renovation option before house details (the v21 lot); page_renovation draws the six with their titles and no number', () => {
    const v21 = propsNodes(reportProps(view('page_v21')).page).map((n) => n.props.key);
    for (const id of SIX) expect([id, v21.includes(id)]).toEqual([id, false]);
    hostRen();
    const card = screen.getByTestId('report-o7');
    expect([Boolean(within(card).getByText(TITLES.o7 as string)), screen.queryByTestId('report-o7-badge') === null, within(card).queryByText(SUFFIX.o7 as string) === null]).toEqual([true, true, true]);
    for (const id of SIX) {
      const ns = pageAt(id);
      expect([id, textsIn(ns, id).includes(TITLES[id] as string), ns.some((n) => n.props.key === `${id}-badge`), textsIn(ns, id).includes(SUFFIX[id] as string)]).toEqual([id, true, false, false]);
    }
    expect(pageAt('o8').some((n) => n.props.key === 'o8-badge')).toBe(true); // o8 keeps its number badge
  });
  it('T14: the heart of each of the six is named by its title: Mark as favourite, Addition Back; the favourite reads Your favourite', () => {
    hostRen(heart('o12'));
    expect(screen.getByTestId('report-o7-heart').props.accessibilityLabel).toBe('Mark as favourite, Addition Back');
    const h = heart('o12').state;
    const name = (id: string): string => say(pageAt(id, h).find((n) => n.props.key === `${id}-heart`)?.props.accessibilityLabel);
    expect(name('o12')).toBe('Your favourite, Basement Reno · With Underpinning');
    for (const id of SIX) expect([id, propsNodes(pageAt(id, h).find((n) => n.props.key === id)!).some((n) => n.props.key === `${id}-heart`)]).toEqual([id, true]);
    expect(name('o1')).toBe('Mark as favourite, Option 1');
  });
  it('T15: both See details buttons of each of the six are spoken as See details and the option suffix; the visible text stays See details', () => {
    for (const id of SIX) for (const pre of ['size', 'cost']) {
      const b = pageAt(id).find((n) => n.props.key === `${id}-${pre}-open`)!;
      expect([id, pre, say(b.props.accessibilityLabel)]).toEqual([id, pre, `See details${SUFFIX[id]}`]);
      expect([id, pre, textsIn([b], `${id}-${pre}-open`)[0]]).toEqual([id, pre, 'See details']);
    }
  });
  it('the size sheet of Addition Back holds the Max build size row; the cost sheet opens (o11 on the binding with its cost panel open)', () => {
    hostRen();
    fireEvent.press(screen.getByTestId('report-o7-size-open'));
    expect(within(screen.getByTestId('report-o7-size-panel')).getByText('Max build size')).toBeTruthy();
    expect(within(screen.getByTestId('report-o7-size-panel')).getByText('540 sq ft (50 m²)')).toBeTruthy();
    // task-578 P7: the thirteen-in-the-options-sheet half is deleted with the options sheet
    const t = reportProps(RV, { ...REPORT_UI_CLOSED, panel: { o11: 'cost' } }, null, 'o11');
    expect(propsNodes(t.page).concat(t.detail ? propsNodes(t.detail) : []).some((n) => n.props.testID === 'report-o11-cost-panel')).toBe(true);
  });
});

// TA8 (task-554, MF-142 C1; PLAN-554-v4 sections 3.1 to 3.4, AC12; RR-1224, RR-1225): the host draws the From above and From the side faces on each of the six
// renovation options of page_renovation, o7 with its seven Back figures and the five waiting, and the seven Back rows in Addition Back's size sheet with
// "(estimated)" under Addition. Booleans and texts only (a found element is never pretty-printed).
describe('TA8 task-554 the two faces on the six renovation options (MF-142)', () => {
  const SIX = ['o7', 'o9', 'o10', 'o11', 'o12', 'o13'];
  // task-578 P7 (dated 2026-12-24; prior: all six on one host page): o7 at the host by the Renovate press; o9 to o13 on the binding's one-option page (no press
  // path on this card; task-585 #19 owes the walk).
  const hostRen = () => { render(<ReportPageHost view={withScenes(RV)} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />); fireEvent.press(screen.getByTestId('report-cat-ren')); };
  it('each of the six draws report-<id>-above and report-<id>-side; o7 shows its Back figures, the five read Not yet evaluated', () => {
    for (const id of SIX) for (const v of ['above', 'side']) expect([id, v, pageAt(id).some((n) => n.props.testID === `report-${id}-${v}`)]).toEqual([id, v, true]);
    hostRen();
    const above = screen.getByTestId('report-o7-above');
    for (const t of ['From above', 'Addition', '14.2 ft (4.32 m)', 'Width', '19.1 ft (5.81 m)', 'Rear', '19.9 ft (6.08 m)', 'Footprint', '270 sq ft · 25 m²']) expect([t, within(above).queryByText(t) !== null]).toEqual([t, true]);
    const side = screen.getByTestId('report-o7-side');
    for (const t of ['From the side', 'Storeys', '2', 'Height', '18.2 ft (5.54 m)', 'Main wall height', '17.2 ft (5.24 m)']) expect([t, within(side).queryByText(t) !== null]).toEqual([t, true]);
    const o12 = pageAt('o12');
    const nye = (face: string): number => propsNodes(o12.find((n) => n.props.testID === `report-o12-${face}`)!).flatMap((n) => n.children.filter((c) => !isPropsNode(c)).map(say)).filter((t) => t === 'Not yet evaluated').length;
    expect([nye('above'), nye('side')]).toEqual([4, 3]);
  });
  it('the Addition Back size sheet holds the seven Back rows with (estimated) under Addition', () => {
    hostRen();
    fireEvent.press(screen.getByTestId('report-o7-size-open'));
    const panel = screen.getByTestId('report-o7-size-panel');
    for (const t of ['Addition', '(estimated)', 'Width', 'Rear', 'Footprint', '270 sq ft (25 m²)', 'Storeys', 'Height', 'Main wall height']) expect([t, within(panel).queryAllByText(t).length > 0]).toEqual([t, true]);
  });
});

// task-556 (MF-144, PLAN-556-v5 sections 3.5 to 3.7 and 5 TC5; RR-1228, RR-1241): the house details form on page_house_details_open. The route composes
// useHouseDetails(parcelId) with the host (the house prop); the host holds the device state (the typed text, the storeys index, the basement, busy, the line),
// never in MMKV or a store. Every part of the section is placed; the touch floors; the stepper moves by index over the server's list; the local checks send
// no POST; the lines are the page's parts.
describe('TC5 task-556 the house details form', () => {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const { useHouseDetails } = require('@/hooks/useHouseDetails') as typeof import('@/hooks/useHouseDetails');
  const OK = { data: { house_details: { footprint_m2: 94.76, footprint_display: '1,020 sq ft', storeys: 2, basement: 'finished', entered_at: '2026-12-21T12:00:00.000Z', entered_at_display: '21 Dec 2026', source: 'user' } } };
  // The lookup attaches the response's house to the page view (lookup-flow.ts, beside concepts and sides), so the view is composed here as galView is.
  const HOUSE = (rj('src/tests/fixtures/report-page/props/page_house_details_open.mobile.json').response_fixture as Json).house as NonNullable<PageView['house']>;
  const v = (): PageView => withScenes({ ...view('page_house_details_open'), house: HOUSE }); // task-578 P7: + the planted counts and scenes (the Renovate press)
  const partText = (role: string): string => String((v().sections.find((s) => s.kind === 'house_details')?.parts.find((p) => p.role === role) as { text: string }).text);
  function Composed() {
    const submit = useHouseDetails('PCL-556');
    return <ReportPageHost view={v()} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} house={{ submit }} />;
  }
  const mount = () => {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
    const r = render(<QueryClientProvider client={client}><Composed /></QueryClientProvider>);
    // task-578 P7 (dated 2026-12-24): the question page is shown by the Renovate press (open target: the house details question while details are open)
    fireEvent.press(screen.getByTestId('report-cat-ren'));
    return r;
  };
  beforeEach(() => { mockFetch.mockReset(); mockSuccess.mockReset(); mockError.mockReset(); });
  const cls = (id: string): string => String(screen.getByTestId(id).props.className ?? '');
  const posted = (): Json => JSON.parse(String((mockFetch.mock.calls[0]?.[1] as { body: string }).body)) as Json;

  it('every part of the section is placed (the binding throws on an unplaced part), and the six renovation options are not drawn', () => {
    expect(() => reportProps(v())).not.toThrow();
    mount();
    expect(screen.getByTestId('report-house_details')).toBeTruthy();
    for (const o of ['o7', 'o9', 'o10', 'o11', 'o12', 'o13']) expect(screen.queryByTestId(`report-${o}`)).toBeNull();
    for (const role of ['heading', 'body', 'form.h', 'submit']) expect(screen.getAllByText(partText(role)).length).toBeGreaterThan(0);
  });
  it('the touch floors: Add details 48 by 44, the input 44 high, the stepper buttons and the three choices 44 by 44', () => {
    mount();
    expect(cls('report-house-submit')).toMatch(/min-h-\[48px\]/);
    expect(cls('report-house-submit')).toMatch(/min-w-\[44px\]/);
    expect(cls('report-house-footprint')).toMatch(/min-h-\[44px\]/);
    for (const id of ['report-house-fewer', 'report-house-more', 'report-house-basement-none', 'report-house-basement-unfinished', 'report-house-basement-finished']) {
      expect([id, cls(id)]).toEqual([id, expect.stringMatching(/min-h-\[44px\].*min-w-\[44px\]|min-w-\[44px\].*min-h-\[44px\]/)]);
    }
  });
  it('the start shows 2; Fewer storeys stops at the first item and More storeys at the last (disabled)', () => {
    mount();
    expect(label('report-house-storeys')).toBe('2');
    for (let k = 0; k < 3; k += 1) fireEvent.press(screen.getByTestId('report-house-fewer'));
    expect(label('report-house-storeys')).toBe('0.5');
    expect(screen.getByTestId('report-house-fewer').props.accessibilityState).toMatchObject({ disabled: true });
    for (let k = 0; k < 7; k += 1) fireEvent.press(screen.getByTestId('report-house-more'));
    expect(label('report-house-storeys')).toBe('4');
    expect(screen.getByTestId('report-house-more').props.accessibilityState).toMatchObject({ disabled: true });
    expect(screen.getByTestId('report-house-fewer').props.accessibilityState).toMatchObject({ disabled: false });
  });
  it('an empty footprint, or one below the minimum, shows the sentence and sends no POST; no basement shows its sentence', async () => {
    mount();
    await act(async () => { fireEvent.press(screen.getByTestId('report-house-submit')); });
    expect(label('report-house-line')).toBe(partText('line.footprint'));
    fireEvent.changeText(screen.getByTestId('report-house-footprint'), '99');
    await act(async () => { fireEvent.press(screen.getByTestId('report-house-submit')); });
    expect(label('report-house-line')).toBe(partText('line.footprint'));
    fireEvent.changeText(screen.getByTestId('report-house-footprint'), '1025');
    await act(async () => { fireEvent.press(screen.getByTestId('report-house-submit')); });
    expect(label('report-house-line')).toBe(partText('line.basement'));
    expect(mockFetch).not.toHaveBeenCalled();
  });
  it('1025 posts as 1025 with the shown storeys and the chosen basement; 1,020 is read as 1020', async () => {
    mockFetch.mockResolvedValue(OK);
    mount();
    fireEvent.changeText(screen.getByTestId('report-house-footprint'), '1025');
    fireEvent.press(screen.getByTestId('report-house-basement-unfinished'));
    await act(async () => { fireEvent.press(screen.getByTestId('report-house-submit')); });
    expect(posted()).toEqual({ parcel_id: 'PCL-556', footprint_sqft: 1025, storeys: 2, basement: 'unfinished' });
    // task-556 output review round 1 review#3 (dated 2026-12-21): a 200 locks the form, so a second tap after it sends nothing; prior form: the 1,020
    // case was a second submit on the same mount after the 200, now a fresh mount.
    mockFetch.mockClear();
    await act(async () => { fireEvent.press(screen.getByTestId('report-house-submit')); });
    expect(mockFetch).not.toHaveBeenCalled();
    screen.unmount();
    mount();
    fireEvent.changeText(screen.getByTestId('report-house-footprint'), '1,020');
    fireEvent.press(screen.getByTestId('report-house-basement-unfinished'));
    await act(async () => { fireEvent.press(screen.getByTestId('report-house-submit')); });
    expect(posted().footprint_sqft).toBe(1020);
  });
  it('the selected basement reads selected; a repeat tap on it changes nothing (the same state object)', () => {
    mount();
    fireEvent.press(screen.getByTestId('report-house-basement-finished'));
    expect(screen.getByTestId('report-house-basement-finished').props.accessibilityState).toMatchObject({ selected: true });
    expect(screen.getByTestId('report-house-basement-none').props.accessibilityState).toMatchObject({ selected: false });
    const s = { text: '', index: 3, basement: 'finished' as const, busy: false, line: null, locked: false };
    expect(REPORT_UI.houseBasement(s, 'finished')).toBe(s);
    expect(REPORT_UI.houseBasement(s, 'none')).toEqual({ ...s, basement: 'none' });
  });
  it('after a 400 the typed text, the storeys and the basement are unchanged; the line is the page part; two rapid taps send one POST', async () => {
    const { HouseDetailsRefusalError } = jest.requireActual('@/lib/errors') as typeof import('@/lib/errors');
    let reject!: (e: unknown) => void;
    mockFetch.mockImplementation(() => new Promise((_r, j) => { reject = j; }));
    mount();
    fireEvent.changeText(screen.getByTestId('report-house-footprint'), '99999');
    fireEvent.press(screen.getByTestId('report-house-more'));
    fireEvent.press(screen.getByTestId('report-house-basement-none'));
    await act(async () => {
      fireEvent.press(screen.getByTestId('report-house-submit'));
      fireEvent.press(screen.getByTestId('report-house-submit'));
    });
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('report-house-submit').props.accessibilityState).toMatchObject({ disabled: true, busy: true });
    await act(async () => { reject(new HouseDetailsRefusalError(400, 'FOOTPRINT_EXCEEDS_LOT')); });
    expect(label('report-house-line')).toBe(partText('line.too_large'));
    expect(screen.getByTestId('report-house-footprint').props.value).toBe('99999');
    expect(label('report-house-storeys')).toBe('2.5');
    expect(screen.getByTestId('report-house-basement-none').props.accessibilityState).toMatchObject({ selected: true });
  });
  it('a 429 locks the form (no re-post) with the too-many-attempts line', async () => {
    const { RateLimitError } = jest.requireActual('@/lib/errors') as typeof import('@/lib/errors');
    mockFetch.mockRejectedValueOnce(new RateLimitError(60));
    mount();
    fireEvent.changeText(screen.getByTestId('report-house-footprint'), '1025');
    fireEvent.press(screen.getByTestId('report-house-basement-none'));
    await act(async () => { fireEvent.press(screen.getByTestId('report-house-submit')); });
    expect(label('report-house-line')).toBe(partText('line.rate_limited'));
    expect(partText('line.rate_limited')).toBe('Too many attempts. Try again later.');
    await act(async () => { fireEvent.press(screen.getByTestId('report-house-submit')); });
    expect(mockFetch).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('report-house-submit').props.accessibilityState).toMatchObject({ disabled: true });
  });
  it('the storeys value and the line are polite live regions', () => {
    mount();
    expect(screen.getByTestId('report-house-storeys').props.accessibilityLiveRegion).toBe('polite');
    expect(screen.getByTestId('report-house-line').props.accessibilityLiveRegion).toBe('polite');
  });
});

// task-564 (MF-152 C2; PLAN-564-v2 section 5 T2): the story's option keys move from code (the prior STORY_OPTION_KEYS and STORY_OPTION_IDS literal arrays
// at ReportBinding.tsx:1169 and :1172) into the page table's loader rows, emitted into the slice. The prior list is built here from literal arrays copied
// from ReportBinding.tsx:1169-1181 at the C2 parent, so the move keeps every key in its place; the plant swaps two loader rows in the slice.
describe('task-564 T2 STORY_CONTENT_KEYS survive the move of the option lists into the page table', () => {
  const PRIOR_OPTION_KEYS = ['detached_pitched', 'detached_flat', 'houseplex_4', 'secondary_suite', 'garden_suite', 'laneway_suite', 'renovation', 'houseplex_6'];
  const PRIOR_TEXT_KEYS = ['build.report_name', 'build.tm', 'build.wordmark', 'build.max', 'build.cover_max', 'build.achieved', 'build.unit', 'build.loading', 'build.not_evaluated'];
  const PRIOR_WORD_KEYS = ['build.count', 'build.option_done', 'build.check_on', 'build.check_done'];
  const PRIOR_CHECK_KEYS = ['height', 'setbacks', 'lot_coverage', 'building_depth', 'best_build_fit', 'concepts', 'blueprints'];
  const PRIOR_LIST_KEYS = ['lots', 'regulations', 'buildings', 'builds', 'mapAreas', 'ravine', 'heritage', 'decisions', 'lotArea', 'limits'];
  // task-572 (MF-159; PLAN-572-v2 T22, prior pin: PRIOR_TEXT_KEYS then 'build.a11y', 57 keys, the option keys at 21 to 36): the ten loader and closing texts
  // follow the nine texts and the fourteen Trade words are appended, 81 keys; the option keys now start at 31.
  const TASK572_TEXT_KEYS = ['build.now_s_yours_explore', 'build.close.locked', 'build.close.unlocked', 'build.lot', 'build.laws', 'build.complete',
    'build.watch_lot_become_options', 'build.then_tap_explore', 'build.bar.options', 'build.bubble.start.unit'];
  const TASK572_TRADE_KEYS = ['build.finding_lot', 'build.reading_laws_2', 'build.measuring_lot', 'build.measuring_house', 'build.checking_permits',
    'build.checking_zoning', 'build.checking_height', 'build.checking_setbacks', 'build.checking_coverage', 'build.checking_depth',
    'build.fitting_best_build', 'build.drawing_house', 'build.drawing_blueprints', 'build.finishing_model'];
  const PRIOR = [
    ...PRIOR_TEXT_KEYS, ...TASK572_TEXT_KEYS, 'build.a11y', ...PRIOR_WORD_KEYS, ...PRIOR_CHECK_KEYS.map((c) => `build.check.${c}`),
    ...PRIOR_OPTION_KEYS.flatMap((k) => [`build.option.${k}.label`, `build.option.${k}.title`]),
    ...PRIOR_LIST_KEYS.flatMap((k) => [`build.list.${k}.load`, `build.list.${k}.done`]),
    ...TASK572_TRADE_KEYS,
  ];
  it('T2 STORY_CONTENT_KEYS equals the prior literal list, 81 keys (19 texts, 1 a11y, 4 words, 7 checks, 16 option, 20 list, 14 Trade)', () => {
    const { STORY_CONTENT_KEYS } = jest.requireActual('@/components/surfaces/ReportBinding') as { STORY_CONTENT_KEYS: string[] };
    expect(PRIOR).toHaveLength(81);
    expect(STORY_CONTENT_KEYS).toEqual(PRIOR);
  });
  it('T2 planted: a slice with loader rows 3 and 4 swapped moves the option keys (the keys are read from the slice, not from code)', () => {
    const real = jest.requireActual('@/generated/surfaces/mobile_parcel_detail.json') as { loader?: { key: string; option: string }[] };
    const loader = [...(real.loader ?? [])];
    expect(loader).toHaveLength(8);
    [loader[2], loader[3]] = [loader[3]!, loader[2]!];
    let keys: string[] = [];
    jest.isolateModules(() => {
      jest.doMock('@/generated/surfaces/mobile_parcel_detail.json', () => ({ ...real, loader }));
      keys = (require('@/components/surfaces/ReportBinding') as { STORY_CONTENT_KEYS: string[] }).STORY_CONTENT_KEYS;
    });
    expect(keys).not.toEqual(PRIOR);
    expect(keys.slice(31, 35)).toEqual(['build.option.detached_pitched.label', 'build.option.detached_pitched.title', 'build.option.detached_flat.label', 'build.option.detached_flat.title']);
    expect(keys.slice(35, 39)).toEqual(['build.option.secondary_suite.label', 'build.option.secondary_suite.title', 'build.option.houseplex_4.label', 'build.option.houseplex_4.title']);
  });
});

// task-572 (MF-159; PLAN-572-v2 section 2.4 and T21; RR-1018 note of 2026-12-23): loaderOf takes the emit step's shape test: a slice whose loader holds a
// row that is not an object with a non-empty string key and option gives no rows, so the stage has no option and no list; the real slice keeps its eight.
describe('task-572 loaderOf refuses a bad loader row (T21)', () => {
  const storyOf = (loader: unknown): { keys: string[]; options: unknown[]; names: readonly string[]; rows: unknown } => {
    const real = jest.requireActual('@/generated/surfaces/mobile_parcel_detail.json') as Record<string, unknown>;
    let out = { keys: [] as string[], options: [] as unknown[], names: [] as readonly string[], rows: null as unknown };
    jest.isolateModules(() => {
      jest.doMock('@/generated/surfaces/mobile_parcel_detail.json', () => ({ ...real, loader }));
      const rb = require('@/components/surfaces/ReportBinding') as typeof import('@/components/surfaces/ReportBinding');
      const w = rb.storyWordsOf(CONTENT);
      out = { keys: rb.STORY_CONTENT_KEYS, options: w.options, names: w.words.names, rows: rb.storyRowsOf(view('page_v21')) };
    });
    return out;
  };
  it('T21 a planted row {key: 7} or a row with no option gives no option, no list name and no story row; the real rows give eight', () => {
    const real = (jest.requireActual('@/generated/surfaces/mobile_parcel_detail.json') as { loader: { key: string; option: string }[] }).loader;
    expect(storyOf(real).options).toHaveLength(8);
    for (const bad of [real.map((r, i) => (i === 2 ? { key: 7, option: 'o3' } : r)), real.map((r, i) => (i === 4 ? { key: r.key } : r))]) {
      const s = storyOf(bad);
      expect([s.options, s.names, s.rows]).toEqual([[], [], []]);
      expect(s.keys.some((k) => k.startsWith('build.option.'))).toBe(false);
    }
  });
});

// task-564 (MF-152 C4; PLAN-564-v2 sections 2.4 to 2.7 and 5 T3, T12 to T17, T19; RR-1254, RR-1326, RR-1327, RR-1329): the three category chips drawn from
// the server's counts as their own tree (categoryChipsProps): the word (counts[i].word) and the lock only, never the number; a zero chip is dimmed and
// disabled (zero wins over locked, D3); a locked chip with options draws Icon Lock and the hint house.form_h; with no counts there is no row. The selection
// half (ui.chip.report, chipSelected's default) is interim until task-565; the Button props, the counts reading, the zero look, the hint and the icon are
// durable. Inline views: the v21 props view plus a counts value (the server's own form, schemas.ts PageCountSchema).
// task-578 P4 guard table (dated 2026-12-24; MF-165 Design rulings B1, E2): categoryChipsProps is now categoryLoopProps (three copies; the tests read the
// middle copy, the one with the ids); words by category id (cats.<id>.word, prior counts.<i>.word); the Lock glyph only with SHOW_CATEGORY_COUNTS (prior:
// always on a locked chip); the press is open_category (prior: select_chip under CATEGORY_CHIP). chipSelected, CATEGORY_CHIP and ui.chip.report are retired
// with T17 (the shown option's category is pressed, reportNav P3 and P4); T13, T15 and the hint half of T14 are kept and retargeted; T16 stays.
describe('task-564 the three category chips from the server counts (T3, T12-T16, T19)', () => {
  const ORDER = ['nb', 'ren', 'rent'];
  const item = (category: string, word: string, count: number, locked: boolean): PageCount => ({ category, word, count, locked });
  const SAMPLE = [item('nb', 'New Build', 4, false), item('ren', 'Renovate Existing', 6, true), item('rent', 'Rental Build', 2, false)];
  const withCounts = (counts: PageCount[] | undefined): PageView => ({ ...view('page_v21'), ...(counts === undefined ? {} : { counts }) });
  const flat = (n: PropsNode | null): PropsNode[] => (n === null ? [] : [n, ...n.children.flatMap((c) => ('component' in (c as object) ? flat(c as PropsNode) : []))]);
  const chips = (counts: PageCount[] | undefined, pressed: string | null = 'nb', show = false): PropsNode[] => flat(categoryLoopProps(withCounts(counts), pressed, ORDER, show)).filter((n) => /^report-cat-[a-z]+$/.test(String(n.props.testID ?? '')));
  const chip = (cs: PropsNode[], cat: string): PropsNode => cs.find((n) => n.props.testID === `report-cat-${cat}`) as PropsNode;
  const icons = (n: PropsNode): PropsNode[] => flat(n).filter((x) => x.component === 'Icon');
  const pageText = (k: string): string => (((rj('scripts/surfaces/_schema/report-presentation.json').page as Json)[k]) as string);
  const mount = (counts: PageCount[] | undefined) => render(<ReportPageHost view={withCounts(counts)} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />);

  it('T3 the slice and the screen keys carry house.form_h, the page text copied into the content (Add house details to unlock)', () => {
    expect(SCREEN_CONTENT_KEYS).toContain('house.form_h');
    expect(REPORT_SLICE.content['house.form_h' as keyof typeof REPORT_SLICE.content]).toBe(pageText('house.form_h'));
    expect(CONTENT['house.form_h']).toBe('Add house details to unlock');
  });
  it('T12 chips from the server counts 4, 6 locked, 2: three Buttons nb, ren, rent with the server words, no number; ren has the hint (and the Lock icon only with the counts setting), nb and rent neither; all enabled', () => {
    const cs = chips(SAMPLE);
    expect(cs.map((n) => [n.component, n.props.testID])).toEqual([['Button', 'report-cat-nb'], ['Button', 'report-cat-ren'], ['Button', 'report-cat-rent']]);
    expect(cs.map((n) => flat(n).filter((x) => x.component === 'Text').map((t) => t.children))).toEqual(ORDER.map((c) => [[{ derived: `cats.${c}.word` }]]));
    expect(JSON.stringify(cs)).not.toMatch(/\.count"/);
    expect(cs.map((n) => n.props.disabled)).toEqual([false, false, false]);
    expect(chip(cs, 'ren').props.accessibilityHint).toEqual({ content: 'house.form_h' });
    expect([chip(cs, 'nb').props.accessibilityHint, chip(cs, 'rent').props.accessibilityHint]).toEqual([undefined, undefined]);
    expect(icons(chip(cs, 'ren'))).toEqual([]);
    const shown = chips(SAMPLE, 'nb', true);
    expect(icons(chip(shown, 'ren')).map((i) => [i.props.icon, i.props['aria-hidden']])).toEqual([['Lock', true]]);
    expect([icons(chip(shown, 'nb')), icons(chip(shown, 'rent'))]).toEqual([[], []]);
    // drawn: the words from counts, no number in the row, the hint read from the content
    mount(SAMPLE);
    expect(label('report-cats')).toBe('New Build|Renovate Existing|Rental Build'); // the copies are hidden from the screen reader, so only the middle reads
    expect(label('report-cats')).not.toMatch(/\d/);
    expect(screen.getByTestId('report-cat-ren').props.accessibilityHint).toBe('Add house details to unlock');
    // the shown option's category (o1, New Build) pressed at first view
    expect(cs.map((n) => (n.props.accessibilityState as Json).selected)).toEqual([true, false, false]);
  });
  it('T13 a zero chip is dimmed and disabled: rent {0, unlocked} takes the off look, onPress null, and a press changes nothing', () => {
    const cs = chips([SAMPLE[0]!, SAMPLE[1]!, item('rent', 'Rental Build', 0, false)]);
    const z = chip(cs, 'rent');
    expect([z.props.disabled, (z.props.accessibilityState as Json).disabled, z.props.onPress]).toEqual([true, true, null]);
    expect(String(z.props.className)).toContain(LAYOUT.catChipOff);
    expect(icons(z)).toEqual([]);
    mount([SAMPLE[0]!, SAMPLE[1]!, item('rent', 'Rental Build', 0, false)]);
    fireEvent.press(screen.getByTestId('report-cat-rent'));
    expect(screen.getByTestId('report-cat-nb').props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));
    expect(screen.getByTestId('report-cat-rent').props.accessibilityState).toEqual(expect.objectContaining({ selected: false, disabled: true }));
  });
  // task-578 P3 (dated 2026-12-24; RR-1350, chipOpen M:6260): the press opens its category (chooseOption) and the pressed chip is the shown option's category;
  // prior pin: the press selected ren (ui.chip.report). On the v21 page no renovation section and no question is drawn, so the locked press is inert; with the
  // question drawn it shows the question with Renovate pressed.
  it('T14 a locked chip is pressable and keeps the hint; its press opens the question when drawn, else nothing; an unlocked ren {5} with o7 hidden draws neither icon nor hint', () => {
    const cs = chips(SAMPLE);
    const r = chip(cs, 'ren');
    expect([r.props.disabled, r.props.onPress, r.props.accessibilityHint]).toEqual([false, { action: 'open_category', value: 'ren' }, { content: 'house.form_h' }]);
    const m = mount(SAMPLE);
    fireEvent.press(screen.getByTestId('report-cat-ren'));
    expect(screen.getByTestId('report-cat-nb').props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));
    m.rerender(<ReportPageHost view={{ ...view('page_house_details_open'), counts: SAMPLE }} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />);
    fireEvent.press(screen.getByTestId('report-cat-ren'));
    expect(screen.getByTestId('report-cat-ren').props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));
    expect(screen.getByTestId('report-cat-nb').props.accessibilityState).toEqual(expect.objectContaining({ selected: false }));
    const open = chip(chips([SAMPLE[0]!, item('ren', 'Renovate Existing', 5, false), SAMPLE[2]!]), 'ren');
    expect([icons(open), open.props.accessibilityHint, open.props.disabled]).toEqual([[], undefined, false]);
  });
  it('T15 a vacant lot reads Renovate 0, locked: zero wins over locked (disabled, off look, no hint, no icon, with the counts setting too); it is never pressed', () => {
    const vacant = [SAMPLE[0]!, item('ren', 'Renovate Existing', 0, true), SAMPLE[2]!];
    const z = chip(chips(vacant), 'ren');
    expect([z.props.disabled, z.props.onPress, z.props.accessibilityHint, icons(z)]).toEqual([true, null, undefined, []]);
    expect(String(z.props.className)).toContain(LAYOUT.catChipOff);
    expect(icons(chip(chips(vacant, 'ren', true), 'ren'))).toEqual([]);
    expect((chip(chips(vacant, 'ren'), 'ren').props.accessibilityState as Json).selected).toBe(false);
  });
  it('T16 no counts, no chip row: counts absent, counts [] and a parsed response with one bad item each draw no report-cats', () => {
    expect(categoryLoopProps(withCounts(undefined), 'nb', ORDER)).toBeNull();
    expect(categoryLoopProps(withCounts([]), 'nb', ORDER)).toBeNull();
    const parsed = ReportPageViewSchema.parse({ ...view('page_v21'), counts: [SAMPLE[0], { ...SAMPLE[1], count: 'six' }, SAMPLE[2]] }) as unknown as PageView;
    expect(categoryLoopProps(parsed, 'nb', ORDER)).toBeNull();
    mount(undefined);
    expect(screen.queryByTestId('report-cats')).toBeNull();
    mount(SAMPLE);
    expect(screen.getByTestId('report-cats')).toBeTruthy();
  });
  // task-578 P4 (dated 2026-12-24): + SvgXml, the loop's edge mask; the loop's own motion is pinned in reportNav P4 (instant with a zero loopMs)
  it('T19 Reduce Motion: a press re-renders the selected look at once; its components are within ScrollView, View, Button, Text, Icon and SvgXml', () => {
    const tree = categoryLoopProps(withCounts(SAMPLE), 'nb', ORDER, true);
    expect([...new Set(flat(tree).map((n) => n.component))].filter((c) => !['ScrollView', 'View', 'Button', 'Text', 'Icon', 'SvgXml'].includes(c))).toEqual([]);
    for (const reduce of [true, false]) {
      const spy = jest.spyOn((require('react-native') as typeof import('react-native')).AccessibilityInfo, 'isReduceMotionEnabled').mockResolvedValue(reduce);
      const r = mount(SAMPLE);
      fireEvent.press(screen.getByTestId('report-cat-rent'));
      expect(screen.getByTestId('report-cat-rent').props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));
      r.unmount();
      spy.mockRestore();
    }
  });
});
