// SPEC LINK: docs/specs/02-web-admin/mcadopt-standard.md (the McAdopt standard, M8: every mock behaviour of the area has a test that fails without it);
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (no maths in the host and the bindings), FE-45 (device state is host state);
//            docs/specs/03-mobile/99_mobile_state_architecture.md (ephemeral UI state stays local; never persisted);
//            docs/specs/03-mobile/98_mobile_testing_protocol.md (behaviour, not snapshots); task-578 Implementation Plan P3 to P7.
//
// task-578 (MF-165, ADOPT.NAV; RR-1350, RR-1349, RR-1382, RR-1352, RR-1354): the category chips, the option rail and the one-option page, through the real host
// (ReportPageHost) and the shared renderer, against the approved phone report mock v34 (report-phone-v34.html sha256 156fcf3517666d65...). Mock lines are
// cited as M:<line>. The render helpers are the reportShell.behaviour forms.
require('react-native-css-interop/test');
import * as React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { AccessibilityInfo } from 'react-native';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react-native';
import { ReportPageHost } from '@/components/surfaces/ReportPageHost';
import { LIFECYCLE_CONTENT_KEYS, REPORT_SLICE, REPORT_UI_CLOSED, type PageCount, type PageView } from '@/components/surfaces/ReportBinding';
import { openTargetOf, shownOptionOf, shownPairOf, type RailList } from '@/hooks/useReportShell';

jest.mock('@sentry/react-native', () => ({ captureException: jest.fn(), addBreadcrumb: jest.fn() }));
jest.mock('@gorhom/bottom-sheet', () => ({ __esModule: true, ...jest.requireActual('@gorhom/bottom-sheet/mock') }));
let mockWin = { width: 390, height: 844, fontScale: 1, scale: 3 };
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({ __esModule: true, default: () => mockWin }));
// task-578 P8: the harness route imports Redirect (its production branch); the router itself is not under test here
jest.mock('expo-router', () => ({ Redirect: () => null }));
jest.mock('@/lib/haptics', () => ({ lightImpact: jest.fn(), mediumImpact: jest.fn(), heavyImpact: jest.fn(), successNotification: jest.fn(), errorNotification: jest.fn() }));

type Json = Record<string, unknown>;
const REPO = path.resolve(__dirname, '..', '..');
const rj = (p: string): Json => JSON.parse(fs.readFileSync(path.join(REPO, p), 'utf8'));
const fixture = (state: string): PageView => rj(`src/tests/fixtures/report-page/props/${state}.mobile.json`).view as PageView;
const lifecycle = ((rj('scripts/surfaces/_schema/report-presentation.json').states as Json).lifecycle) as Record<string, string>;
const CONTENT: Record<string, string> = {
  ...Object.fromEntries(LIFECYCLE_CONTENT_KEYS.map((k) => [k, lifecycle[k.split('.')[2] as string] as string])),
  ...(REPORT_SLICE.content as Record<string, string>),
};
const RAIL = (REPORT_SLICE as unknown as { rail: RailList }).rail;
const NOOP = (): void => undefined;
const COUNTS: PageCount[] = [
  { category: 'nb', word: 'New Build', count: 4, locked: false }, { category: 'ren', word: 'Renovate Existing', count: 6, locked: false }, { category: 'rent', word: 'Rental Build', count: 1, locked: false },
];
const img = (o: string) => ({ asset_id: `00000000-0000-4000-8000-0000000000${o.slice(1).padStart(2, '0')}`, alt: o, caption: 'Not from a survey. Illustrative.', src: `https://store.test/${o}.png`, expires_at: '2099-01-01T00:00:00.000Z' });
const pictured = (v: PageView): PageView => ({ ...v, counts: COUNTS, images: Object.fromEntries(v.sections.filter((s) => s.kind === 'option').map((s) => [s.id, img(s.id)])) });
const host = (v: PageView | null, lotKey: string | null = 'PIN-A') => <ReportPageHost view={v} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} lotKey={lotKey} />;
const shownInCard = (): string | null => {
  const card = screen.queryByTestId('report-card');
  if (card === null) return null;
  const hit = within(card).queryAllByTestId(/^report-o\d+-image$/)[0];
  return hit ? String(hit.props.testID).replace(/^report-(o\d+)-image$/, '$1') : null;
};
const press = (testID: string): void => { fireEvent.press(screen.getByTestId(testID)); };
beforeEach(() => {
  mockWin = { width: 390, height: 844, fontScale: 1, scale: 3 };
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockImplementation(() => Promise.resolve(false));
  jest.spyOn(AccessibilityInfo, 'addEventListener').mockImplementation(() => ({ remove: NOOP }) as never);
});
afterEach(() => jest.restoreAllMocks());
const settle = async (): Promise<void> => { await act(async () => { await Promise.resolve(); }); };

describe('P3 the shown option is host state, driven by the chips (chipOpen M:6260, click M:7029-7032)', () => {
  it('the start value is the first drawn option in summary order (o1 on the v21 page, o3 when o1 and o2 are hidden)', async () => {
    render(host(pictured(fixture('page_v21'))));
    await settle();
    expect(shownInCard()).toBe('o1');
    const v = fixture('page_v21');
    expect(shownOptionOf({ ...v, sections: v.sections.filter((s) => s.id !== 'o1' && s.id !== 'o2') })).toBe('o3');
  });
  it('a press opens the category first option: Rental Build o3 (#26), New Build o1; the pressed chip follows the shown option; ui.chip is never written', async () => {
    render(host(pictured(fixture('page_v21'))));
    await settle();
    press('report-cat-rent');
    expect(shownInCard()).toBe('o3');
    expect(screen.getByTestId('report-cat-rent').props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));
    expect(screen.getByTestId('report-cat-nb').props.accessibilityState).toEqual(expect.objectContaining({ selected: false }));
    press('report-cat-nb');
    expect(shownInCard()).toBe('o1');
  });
  it('Renovate Existing opens o7 once house details are entered (#26), the question before (the house_details section, Renovate pressed), and nothing with entry off', async () => {
    const r = render(host(pictured(fixture('page_renovation'))));
    await settle();
    press('report-cat-ren');
    expect(shownInCard()).toBe('o7');
    r.rerender(host(pictured(fixture('page_house_details_open')), 'PIN-B'));
    press('report-cat-ren');
    expect(shownInCard()).toBeNull();
    expect(screen.queryByTestId('report-bubble-figs')).toBeNull();
    expect(screen.getByTestId('report-cat-ren').props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));
    r.rerender(host(pictured(fixture('page_v21')), 'PIN-C'));
    press('report-cat-ren');
    expect(shownInCard()).toBe('o1');
  });
  it('pressing the chip of the option already shown changes nothing (the re-sync, M:7031-7032)', async () => {
    render(host(pictured(fixture('page_v21'))));
    await settle();
    const before = JSON.stringify(screen.toJSON());
    press('report-cat-nb');
    expect(JSON.stringify(screen.toJSON())).toBe(before);
  });
  it('the lot key: lot A to lot B with no null view between resets the shown option; the same lot re-sent (re-signed pictures) and a null view during its reload keep it', async () => {
    const r = render(host(pictured(fixture('page_v21')), 'PIN-A'));
    await settle();
    press('report-cat-rent');
    expect(shownInCard()).toBe('o3');
    r.rerender(host(pictured(fixture('page_v21')), 'PIN-A'));
    expect(shownInCard()).toBe('o3');
    r.rerender(host(null, 'PIN-A'));
    r.rerender(host(pictured(fixture('page_v21')), 'PIN-A'));
    expect(shownInCard()).toBe('o3');
    r.rerender(host(pictured(fixture('page_v21')), 'PIN-B'));
    expect(shownInCard()).toBe('o1');
  });
  it('closing a detail sheet moves neither the shown option nor the pressed chip', async () => {
    render(host(pictured(fixture('page_v21'))));
    await settle();
    press('report-cat-rent');
    press('report-o3-size-open');
    fireEvent(screen.UNSAFE_getAllByType(require('@gorhom/bottom-sheet').default)[0], 'onClose');
    expect(shownInCard()).toBe('o3');
    expect(screen.getByTestId('report-cat-rent').props.accessibilityState).toEqual(expect.objectContaining({ selected: true }));
  });
  it('openTargetOf: the rail press of each category, a target that is not drawn is inert (null), the question when it is drawn', () => {
    const v21 = fixture('page_v21');
    expect([openTargetOf(v21, RAIL, 'nb'), openTargetOf(v21, RAIL, 'rent'), openTargetOf(v21, RAIL, 'ren')]).toEqual(['o1', 'o3', null]);
    expect(openTargetOf(fixture('page_renovation'), RAIL, 'ren')).toBe('o7');
    expect(openTargetOf(fixture('page_house_details_open'), RAIL, 'ren')).toBe('house_details');
    expect(openTargetOf({ ...v21, sections: v21.sections.filter((s) => s.id !== 'o3') }, RAIL, 'rent')).toBeNull();
    expect(openTargetOf(v21, RAIL, 'zz')).toBeNull();
  });
  it('shownPairOf: the shown option is the id plus the roof form read from scenes (null where none is stored or the section has none)', () => {
    const v = { ...fixture('page_v21'), scenes: { o3: { corner: false, lane: false, storeys: 2, roof: 'flat_or_shallow_roof' }, o1: { corner: false, lane: false, storeys: 2, roof: 'pitched' } } };
    expect(shownPairOf(v, 'o3')).toEqual({ id: 'o3', roof: 'flat_or_shallow_roof' });
    expect(shownPairOf(v, 'o4')).toEqual({ id: 'o4', roof: null });
    expect(shownPairOf(v, null)).toBeNull();
    expect(shownPairOf(fixture('page_v21'), 'o3')).toEqual({ id: 'o3', roof: null });
  });
  it('ReportUi gains no key (REPORT_UI_CLOSED unchanged; the shown option lives outside ui)', () => {
    expect(Object.keys(REPORT_UI_CLOSED).sort()).toEqual(['chip', 'how', 'panel', 'slide']);
  });
});

// task-578 P4 (MF-165; catChip M:6454-6456, syncChips M:6857-6880, the hand-scroll settle M:6875-6880, the mask M:1437; Design rulings B1, E2, E8, H1;
// RR-1356 item 2): the three category chips as the mock's three-copy loop. Geometry for the hook: nine chips 100 wide, gap 8, padding 16, the loop 360 wide.
describe('P4 the category chip loop', () => {
  const { categoryLoopProps } = require('@/components/surfaces/ReportBinding') as typeof import('@/components/surfaces/ReportBinding');
  const { useChipLoop } = require('@/hooks/useReportShell') as typeof import('@/hooks/useReportShell');
  const { LOOP_COPIES, SCROLL_THROTTLE_MS, loopMaskXml } = require('@/lib/reportSizing') as typeof import('@/lib/reportSizing');
  const { REPORT_PAGE_LAYOUT: L, SHOW_CATEGORY_COUNTS } = require('@/constants/reportPage') as typeof import('@/constants/reportPage');
  const { renderHook } = require('@testing-library/react-native') as typeof import('@testing-library/react-native');
  type N = { component: string; props: Json; children: unknown[] };
  const flat = (n: N | null): N[] => (n === null ? [] : [n, ...n.children.flatMap((c) => (typeof c === 'object' && c !== null && 'component' in c ? flat(c as N) : []))]);
  const ORDER = RAIL.open.map((o) => o.category);
  const v = (counts: PageCount[]): PageView => ({ ...fixture('page_v21'), counts });
  const buttons = (t: unknown): N[] => flat(t as N).filter((n) => n.component === 'Button');
  const at = (x: number) => ({ nativeEvent: { layout: { x, width: 100 } } });
  const laid = (loop: ReturnType<typeof useChipLoop>): void => {
    loop.layout('view', 0, 360);
    loop.layout('row', 0, 996);
    LOOP_COPIES.forEach((k, ki) => ORDER.forEach((c, ci) => loop.layout(`${k}:${c}`, 16 + (ki * 3 + ci) * 108, 100)));
  };
  it('three copies in CAT_ORDER; the left and right copies are hidden from the screen reader and not focusable; only the middle copy has the report-cat ids', () => {
    expect(ORDER).toEqual(['nb', 'ren', 'rent']);
    const bs = buttons(categoryLoopProps(v(COUNTS), 'nb', ORDER));
    expect(bs.map((b) => b.props.key)).toEqual(['l', 'm', 'r'].flatMap((k) => ORDER.map((c) => (k === 'm' ? `report-cat-${c}` : `report-cat-${k}-${c}`))));
    expect(bs.filter((b) => b.props.testID !== undefined).map((b) => b.props.testID)).toEqual(['report-cat-nb', 'report-cat-ren', 'report-cat-rent']);
    for (const b of bs.filter((x) => x.props.testID === undefined)) expect([b.props.accessibilityElementsHidden, b.props.importantForAccessibility, b.props.focusable]).toEqual([true, 'no-hide-descendants', false]);
    for (const b of bs) expect(Object.keys(b.props.accessibilityState as Json).sort()).toEqual(['disabled', 'selected']);
    expect(bs.map((b) => (b.props.accessibilityState as Json).selected)).toEqual([true, false, false, true, false, false, true, false, false]);
    const sv = flat(categoryLoopProps(v(COUNTS), 'nb', ORDER) as N).find((n) => n.component === 'ScrollView')!;
    expect([sv.props.accessibilityLabel, sv.props.ref, sv.props.onScroll, sv.props.onLayout]).toEqual([{ content: 'shell.categories' }, { derived: 'loop.ref' }, { action: 'strip_scroll', id: 'cats' }, { action: 'strip_layout', id: 'cats', value: 'view' }]);
  });
  it('words and counts are read by category id, never by index (shuffled server order); the drawn middle copy reads the server words in CAT_ORDER', async () => {
    const shuffled = [COUNTS[2]!, COUNTS[0]!, COUNTS[1]!];
    const words = buttons(categoryLoopProps(v(shuffled), 'nb', ORDER)).slice(3, 6).map((b) => (b.children[0] as N).children[0]);
    expect(words).toEqual(ORDER.map((c) => ({ derived: `cats.${c}.word` })));
    render(host(pictured({ ...v(shuffled), counts: shuffled })));
    await settle();
    expect(ORDER.map((c) => [within(screen.getByTestId(`report-cat-${c}`)).getByText(/./).props.children].flat().join(''))).toEqual(['New Build', 'Renovate Existing', 'Rental Build']);
  });
  it('SHOW_CATEGORY_COUNTS (default false): plain words, no digit and no Lock; on: the count and the Lock on a locked chip; the hint stays either way', () => {
    expect(SHOW_CATEGORY_COUNTS).toBe(false);
    const locked = [COUNTS[0]!, { ...COUNTS[1]!, locked: true }, COUNTS[2]!];
    const off = buttons(categoryLoopProps(v(locked), 'nb', ORDER)).slice(3, 6);
    expect(off.map((b) => flat(b).filter((n) => n.component !== 'Button').length)).toEqual([1, 1, 1]);
    expect(off[1]!.props.accessibilityHint).toEqual({ content: 'house.form_h' });
    const on = buttons(categoryLoopProps(v(locked), 'nb', ORDER, true)).slice(3, 6);
    expect(on.map((b) => flat(b).slice(1).map((n) => n.component === 'Icon' ? n.props.icon : (n.children[0] as Json).derived))).toEqual([['cats.nb.word', 'cats.nb.count'], ['cats.ren.word', 'cats.ren.count', 'Lock'], ['cats.rent.word', 'cats.rent.count']]);
    expect(on[1]!.props.accessibilityHint).toEqual({ content: 'house.form_h' });
  });
  it('the zero rule (B1): a count of 0 or a category the server did not send is dimmed, disabled and opens nothing; a press on it changes nothing', async () => {
    const zero = [COUNTS[0]!, COUNTS[1]!, { ...COUNTS[2]!, count: 0 }];
    const bs = buttons(categoryLoopProps(v(zero), 'nb', ORDER)).slice(3, 6);
    expect(bs.map((b) => [b.props.disabled, b.props.onPress, String(b.props.className).includes(L.catChipOff)])).toEqual([[false, { action: 'open_category', value: 'nb' }, false], [false, { action: 'open_category', value: 'ren' }, false], [true, null, true]]);
    expect(buttons(categoryLoopProps(v([COUNTS[0]!, COUNTS[2]!]), 'nb', ORDER))[1]!.props.disabled).toBe(true);
    expect(buttons(categoryLoopProps(v(COUNTS.map((c) => ({ ...c, count: 0 }))), null, ORDER)).every((b) => b.props.disabled === true && b.props.onPress === null)).toBe(true);
    render(host({ ...pictured(fixture('page_v21')), counts: zero }));
    await settle();
    const before = shownInCard();
    press('report-cat-rent');
    expect([shownInCard(), screen.getByTestId('report-cat-nb').props.accessibilityState.selected]).toEqual([before, true]);
  });
  it('no chip tree while the loading branch shows (view null); a 375 wide loop never wraps: the row has no wrap and no full width, every chip shrink-0', async () => {
    render(host(null));
    await settle();
    expect(screen.queryByTestId('report-cats')).toBeNull();
    const t = categoryLoopProps(v(COUNTS), 'nb', ORDER) as N;
    const row = flat(t).find((n) => n.props.key === 'report-cats-row')!;
    expect([/flex-wrap|min-w-full|justify-center/.test(String(row.props.className)), /flex-row/.test(String(row.props.className))]).toEqual([false, true]);
    expect(buttons(t).every((b) => /\bshrink-0\b/.test(String(b.props.className)) && String(b.props.className).includes('min-h-[44px]'))).toBe(true);
    mockWin = { width: 375, height: 812, fontScale: 2, scale: 3 };
    render(host(pictured(fixture('page_v21'))));
    await settle();
    expect(screen.getAllByTestId(/^report-cat-(nb|ren|rent)$/).length).toBe(3);
  });
  it('the 18 px edge mask: the page colour clear from 18 px in to 18 px from the right end; drawn once the loop is laid out', async () => {
    expect(loopMaskXml(360, 56, '#f4f1eb')).toMatch(/offset="0" stop-color="#f4f1eb" stop-opacity="1".*offset="0\.05" [^>]*stop-opacity="0".*offset="0\.95" [^>]*stop-opacity="0".*offset="1" [^>]*stop-opacity="1"/);
    render(host(pictured(fixture('page_v21'))));
    await settle();
    expect(screen.queryByTestId('report-cats-mask')).toBeNull();
    fireEvent(screen.getByTestId('report-cats'), 'layout', { nativeEvent: { layout: { x: 0, width: 360 } } });
    expect(String(screen.getByTestId('report-cats-mask').props.xml)).toMatch(/width="360" height="56"/);
    expect(screen.getByTestId('report-cats').props.scrollEventThrottle).toBe(SCROLL_THROTTLE_MS);
  });
  it('placed at once; the 420 ms slide takes the shorter way to the nearest copy and settles on the middle copy; Reduce Motion (0 ms) is at once', () => {
    jest.useFakeTimers();
    const go = jest.fn();
    const h = renderHook(({ cat, ms }: { cat: string | null; ms: number }) => useChipLoop(cat, ms, '#f4f1eb'), { initialProps: { cat: 'nb' as string | null, ms: 420 } });
    h.result.current.ref.current = { scrollTo: go };
    act(() => laid(h.result.current));
    expect(go.mock.calls.map((c) => c[0])).toEqual([{ x: 210, animated: false }]);
    go.mockClear();
    h.rerender({ cat: 'rent', ms: 420 });
    act(() => { jest.advanceTimersByTime(200); });
    const mid = go.mock.calls.map((c) => (c[0] as { x: number }).x);
    expect(mid.length).toBeGreaterThan(2);
    expect(mid.every((x) => x <= 210 && x >= 102)).toBe(true);
    act(() => { jest.advanceTimersByTime(400); });
    expect(go.mock.calls.at(-1)![0]).toEqual({ x: 426, animated: false });
    go.mockClear();
    h.rerender({ cat: 'ren', ms: 0 });
    expect(go.mock.calls.map((c) => c[0])).toEqual([{ x: 318, animated: false }]);
    h.unmount();
    jest.useRealTimers();
  });
  it('a hand scroll that rests 140 ms steps back into the middle copy (same view); none before 140 ms; none during a slide; the timer is cleared on unmount', () => {
    jest.useFakeTimers();
    const go = jest.fn();
    const h = renderHook(() => useChipLoop('nb', 420, '#f4f1eb'));
    h.result.current.ref.current = { scrollTo: go };
    act(() => laid(h.result.current));
    go.mockClear();
    act(() => h.result.current.scroll(534));
    act(() => { jest.advanceTimersByTime(139); });
    expect(go).not.toHaveBeenCalled();
    act(() => { jest.advanceTimersByTime(1); });
    expect(go.mock.calls.map((c) => c[0])).toEqual([{ x: 210, animated: false }]);
    go.mockClear();
    act(() => h.result.current.scroll(400));
    h.unmount();
    act(() => { jest.advanceTimersByTime(500); });
    expect(go).not.toHaveBeenCalled();
    jest.useRealTimers();
  });
  // task-578 P8 (the comparison at text 130: the pressed chip 82 px off the centre after the text grew): a chip or row size change after the row is placed
  // places it again at once on the pressed chip's middle copy (the mock draws at its text size from the start); not during a slide
  it('P8 a chip size change after placing (the text grew) centres the pressed chip again at once', () => {
    const go = jest.fn();
    const h = renderHook(() => useChipLoop('nb', 420, '#f4f1eb'));
    h.result.current.ref.current = { scrollTo: go };
    act(() => laid(h.result.current));
    go.mockClear();
    act(() => { h.result.current.layout('row', 0, 1266); LOOP_COPIES.forEach((k, ki) => ORDER.forEach((c, ci) => h.result.current.layout(`${k}:${c}`, 16 + (ki * 3 + ci) * 138, 130))); });
    expect(go.mock.calls.at(-1)![0]).toEqual({ x: 315, animated: false });
    h.unmount();
  });
  // task-578 output review round 1 review#1 (Outcome-Grounder-R1; the mock click M:7029: chipOpen(cat) equal to the shown option only re-syncs, syncChips
  // M:6861): resync slides the shown category's chip back to the centre after a hand scroll; at once under Reduce Motion and within the snap distance
  it('review#1 resync after a hand scroll slides the shown chip back to the centre (420 ms), at once at 0 ms and within the snap distance', () => {
    jest.useFakeTimers();
    const go = jest.fn();
    const h = renderHook(({ ms }: { ms: number }) => useChipLoop('nb', ms, '#f4f1eb'), { initialProps: { ms: 420 } });
    h.result.current.ref.current = { scrollTo: go };
    act(() => laid(h.result.current));
    go.mockClear();
    act(() => h.result.current.scroll(400));
    act(() => h.result.current.resync());
    act(() => { jest.advanceTimersByTime(500); });
    const xs = go.mock.calls.map((c) => (c[0] as { x: number }).x);
    // the shorter way from 400 is to the right copy (534, not 210), then it settles on the middle copy (210)
    expect([xs.length > 2, xs.slice(0, -1).every((x) => x >= 400 && x <= 534), go.mock.calls.at(-1)![0]]).toEqual([true, true, { x: 210, animated: false }]);
    go.mockClear();
    h.rerender({ ms: 0 });
    act(() => h.result.current.scroll(400));
    act(() => h.result.current.resync());
    expect(go.mock.calls.map((c) => c[0])).toEqual([{ x: 210, animated: false }]);
    go.mockClear();
    h.rerender({ ms: 420 });
    act(() => h.result.current.scroll(210.5));
    act(() => h.result.current.resync());
    expect(go.mock.calls.map((c) => c[0])).toEqual([{ x: 210, animated: false }]);
    h.unmount();
    jest.useRealTimers();
  });
  it('review#1 a press on the chip of the option already shown re-syncs the loop and opens nothing; another category still opens', async () => {
    const { ScrollView } = require('react-native') as typeof import('react-native');
    const spy = jest.spyOn(ScrollView.prototype as unknown as { scrollTo: () => void }, 'scrollTo');
    render(host(pictured(fixture('page_v21'))));
    await settle();
    const before = shownInCard();
    // the loop laid out as the hook tests lay it (view 360, row 996, nine chips 100 wide from 16, step 108), so it places at once
    const sv = screen.getByTestId('report-cats');
    fireEvent(sv, 'layout', { nativeEvent: { layout: { x: 0, width: 360 } } });
    const parts = sv.findAll((n) => typeof n.type === 'string' && typeof n.props.onLayout === 'function');
    // parts: the ScrollView itself, the row, then the nine chips (l, m, r copies in CAT_ORDER)
    fireEvent(parts[1]!, 'layout', { nativeEvent: { layout: { x: 0, width: 996 } } });
    parts.slice(2, 11).forEach((n, i) => fireEvent(n, 'layout', { nativeEvent: { layout: { x: 16 + i * 108, width: 100 } } }));
    spy.mockClear();
    fireEvent(sv, 'scroll', { nativeEvent: { contentOffset: { x: 400, y: 0 } } });
    press('report-cat-nb');
    // the slide ends on the middle copy's centre (210); without the re-sync the 140 ms settle alone leaves the loop at 76 (400 less one period)
    await waitFor(() => expect((spy.mock.calls.at(-1) as unknown[] | undefined)?.[0]).toEqual({ x: 210, animated: false }), { timeout: 1500 });
    expect([shownInCard(), screen.getByTestId('report-cat-nb').props.accessibilityState.selected]).toEqual([before, true]);
    spy.mockClear();
    press('report-cat-rent');
    expect(shownInCard()).not.toBe(before);
    spy.mockRestore();
  });
  it('the host hands the chips layout and the offset as plain numbers: a press on a copy chip opens the category; a chip without testID still reports its layout', async () => {
    render(host(pictured(fixture('page_v21'))));
    await settle();
    press('report-cat-rent');
    expect(screen.getByTestId('report-cat-rent').props.accessibilityState.selected).toBe(true);
    expect(() => fireEvent(screen.getByTestId('report-cat-nb'), 'layout', at(340))).not.toThrow();
    expect(() => fireEvent.scroll(screen.getByTestId('report-cats'), { nativeEvent: { contentOffset: { x: 12 } } })).not.toThrow();
  });
});

// task-578 P5 (MF-165; railModel M:6766-6783, chipHTML M:6784-6789, railTarget M:6817-6834, railScrollTo M:6836, railFade M:6847, lockNote M:6855,
// lastChip M:6815, M:7027; RR-1356 item 1, RR-1388 item 3; Design rulings E3, E4, E6, H1): the New Build rail. Views: the v21 page with o5, o6 and o8
// hidden as today (planted o5 and o6 kept for the locks), scenes with each option's stored roof form and the lot's lane.
describe('P5 the New Build rail', () => {
  const { railModelOf, useRail } = require('@/hooks/useReportShell') as typeof import('@/hooks/useReportShell');
  const { railProps } = require('@/components/surfaces/ReportBinding') as typeof import('@/components/surfaces/ReportBinding');
  const { railTopOf, reportSizing, RAIL_H, RAIL_GAP, SIZING } = require('@/lib/reportSizing') as typeof import('@/lib/reportSizing');
  const { REPORT_PAGE_LAYOUT: L } = require('@/constants/reportPage') as typeof import('@/constants/reportPage');
  const { renderHook } = require('@testing-library/react-native') as typeof import('@testing-library/react-native');
  const { LayoutAnimation } = require('react-native') as typeof import('react-native');
  const P = 'pitched', F = 'flat_or_shallow_roof';
  const lot = (roofs: Record<string, string | null>, opts: { lane?: boolean; keep?: string[]; base?: string } = {}): PageView => {
    const v = pictured(fixture(opts.base ?? 'page_v21'));
    const hide = ['o5', 'o6', 'o8'].filter((o) => !(opts.keep ?? []).includes(o));
    const sections = v.sections.filter((s) => !hide.includes(s.id));
    const scenes = Object.fromEntries(sections.filter((s) => s.kind === 'option').map((s) => [s.id, { corner: false, lane: opts.lane === true, storeys: 2, roof: roofs[s.id] ?? null }]));
    return { ...v, sections, scenes } as PageView;
  };
  const chipsAt = (v: PageView, at: string) => railModelOf(v, RAIL, at)?.chips.map((c) => [c.key, c.on, c.state, c.to, c.text]) ?? null;
  const pill = (key: string) => screen.getByTestId(`report-rail-${key}-in`);
  it('o1 and o2 today: Flat roof live both ways; Secondary suite live only to o4 in the form it asks for (o1 asks pitched, o2 asks flat); the rear chip is not offered while o5 and o6 are hidden', () => {
    expect(chipsAt(lot({ o1: P, o2: F, o4: P }), 'o1')).toEqual([['flat', false, 'live', 'o2', 'report.flat_roof'], ['suite', false, 'live', 'o4', 'report.secondary_suite']]);
    expect(chipsAt(lot({ o1: P, o2: F, o4: F }), 'o1')).toEqual([['flat', false, 'live', 'o2', 'report.flat_roof'], ['suite', false, 'soon', 'o4', 'report.secondary_suite']]);
    expect(chipsAt(lot({ o1: P, o2: F, o4: F }), 'o2')).toEqual([['flat', true, 'live', 'o1', 'report.flat_roof'], ['suite', false, 'live', 'o4', 'report.secondary_suite']]);
    expect(chipsAt(lot({ o1: P, o2: F, o4: P }), 'o2')?.[1]).toEqual(['suite', false, 'soon', 'o4', 'report.secondary_suite']);
  });
  it('o4, one fixture per stored form: flat: Flat roof pressed with Coming soon, the suite on and live to o2; pitched: Flat roof the dashed soon, never on, the suite live to o1; none: Flat roof soon and off', () => {
    expect(chipsAt(lot({ o4: F }), 'o4')).toEqual([['flat', true, 'soon', 'o4', 'report.flat_roof'], ['suite', true, 'live', 'o2', 'report.secondary_suite']]);
    expect(chipsAt(lot({ o4: P }), 'o4')).toEqual([['flat', false, 'soon', 'o4', 'report.flat_roof'], ['suite', true, 'live', 'o1', 'report.secondary_suite']]);
    // grounder Rail-Rulings-Grounder point 1 (2026-12-24; prior pin: the suite live to o1): with the form unknown the suite's target is a guess (o1 or o2),
    // so it is soon and keeps its on; the unsure chips claim no checked state.
    expect(chipsAt(lot({ o4: null }), 'o4')).toEqual([['flat', false, 'soon', 'o4', 'report.flat_roof'], ['suite', true, 'soon', 'o1', 'report.secondary_suite']]);
    const u = railProps(railModelOf(lot({ o4: null }), RAIL, 'o4')) as unknown as { children: Array<{ children: Array<{ children: Array<{ props: Json }> }> }> };
    expect(u.children[0]!.children[0]!.children.map((b) => b.props.accessibilityState)).toEqual([{ disabled: true }, { disabled: true }]);
    expect(railModelOf(lot({ o4: P }), RAIL, 'o4')?.chips.map((c) => c.unsure)).toEqual([false, false]);
    const t = railProps(railModelOf(lot({ o4: F }), RAIL, 'o4')) as unknown as { children: Array<{ children: Array<{ children: Array<{ props: Json; children: Array<{ props: Json; component: string }> }> }> }> };
    const flat = t.children[0]!.children[0]!.children[0]!;
    expect([flat.props.onPress, flat.props.accessibilityState, flat.children[0]!.props.className]).toEqual([null, { checked: true, disabled: true }, L.railInOn]);
  });
  it('the planted o5 and o6 lot: the rear word by lane (Garden suite, Laneway suite on a lane lot to o6); the locks flatRear at o5 and rearFlat at o2', () => {
    expect(chipsAt(lot({ o1: P, o2: F, o4: P }, { keep: ['o5', 'o6'] }), 'o1')?.[2]).toEqual(['rear', false, 'live', 'o5', 'report.garden_suite']);
    expect(chipsAt(lot({ o1: P, o2: F, o4: P }, { keep: ['o5', 'o6'], lane: true }), 'o1')?.[2]).toEqual(['rear', false, 'live', 'o6', 'report.laneway_suite']);
    expect(railModelOf(lot({ o2: F }, { keep: ['o5', 'o6'] }), RAIL, 'o2')?.chips[2]).toEqual(expect.objectContaining({ key: 'rear', state: 'lock', why: 'report.rear_pitched_only' }));
    expect(railModelOf(lot({ o4: P, o5: P }, { keep: ['o5', 'o6'] }), RAIL, 'o5')?.chips.map((c) => [c.key, c.on, c.state, c.why])).toEqual([['flat', false, 'lock', 'report.flat_rear_not_offered'], ['suite', false, 'live', null], ['rear', true, 'live', null]]);
  });
  it('drawn: the pressed chip is the amber look with the Check glyph and checked; a live press opens its target; each chip is a named togglebutton with its state; the rail is named Options', async () => {
    render(host(lot({ o1: P, o2: F, o4: P })));
    await settle();
    expect(screen.getByTestId('report-rail').props.accessibilityLabel).toBe('Options');
    expect([pill('flat').props.className, screen.getByTestId('report-rail-flat').props.accessibilityState]).toEqual([expect.stringContaining('bg-report-card'), expect.objectContaining({ checked: false, disabled: false })]);
    press('report-rail-flat');
    expect(shownInCard()).toBe('o2');
    expect([String(pill('flat').props.className).includes('bg-report-rail-on'), screen.getByTestId('report-rail-flat').props.accessibilityState.checked]).toEqual([true, true]);
    expect(within(pill('flat')).getByText('Flat roof')).toBeTruthy();
    press('report-rail-flat');
    expect(shownInCard()).toBe('o1');
    expect(within(screen.getByTestId('report-rail-suite')).queryByText('Coming soon')).toBeNull();
  });
  it('the soon chip: the Coming soon tag, disabled, a press does nothing', async () => {
    render(host(lot({ o1: P, o2: F, o4: F })));
    await settle();
    expect(within(screen.getByTestId('report-rail-suite')).getByText('Coming soon')).toBeTruthy();
    expect([screen.getByTestId('report-rail-suite').props.accessibilityState, pill('suite').props.className]).toEqual([expect.objectContaining({ checked: false, disabled: true }), L.railInSoon]);
    press('report-rail-suite');
    expect(shownInCard()).toBe('o1');
  });
  it('the lock note: role status, the sentence with the rear word, held 2,600 ms then gone; a second locked tap restarts the hold; a lot change clears it', async () => {
    jest.useFakeTimers();
    const r = render(host(lot({ o1: P, o2: F, o4: P }, { keep: ['o5', 'o6'] })));
    await settle();
    press('report-rail-flat');
    press('report-rail-rear');
    const note = screen.getByTestId('report-rail-note');
    expect([note.props.role, [within(note).getByText(/pitched roof/).props.children].flat().join('')]).toEqual(['status', 'The garden suite comes with a pitched roof only.']);
    act(() => { jest.advanceTimersByTime(2000); });
    press('report-rail-rear');
    act(() => { jest.advanceTimersByTime(2000); });
    expect(screen.queryByTestId('report-rail-note')).not.toBeNull();
    act(() => { jest.advanceTimersByTime(600); });
    expect(screen.queryByTestId('report-rail-note')).toBeNull();
    press('report-rail-rear');
    r.rerender(host(lot({ o1: P, o2: F, o4: P }, { keep: ['o5', 'o6'] }), 'PIN-B'));
    expect(screen.queryByTestId('report-rail-note')).toBeNull();
    r.unmount();
    jest.useRealTimers();
  });
  it('the rail top per category is railTopOf (the card bottom plus 6); the rail box is RAIL_H high under the card; none at the question, on Renovate (task-585 rows) or while loading', async () => {
    const z = reportSizing({ slot: null, window: { w: 390, h: 844 }, fontScale: 1 });
    expect([railTopOf(z, 'new'), railTopOf(z, 'rent')]).toEqual([z.card.y + z.card.hBy.new + 6, z.card.y + z.card.hBy.rent + 6]);
    render(host(lot({ o1: P, o2: F, o4: P })));
    await settle();
    expect(StyleSheetFlat(screen.getByTestId('report-rail-box').props.style)).toEqual(expect.objectContaining({ height: RAIL_H, marginTop: RAIL_GAP }));
    const ren = lot({}, { base: 'page_renovation' });
    expect([railModelOf(ren, RAIL, 'o9'), railModelOf(fixture('page_house_details_open'), RAIL, 'house_details')]).toEqual([null, null]);
    screen.unmount();
    render(host(null));
    await settle();
    expect(screen.queryByTestId('report-rail')).toBeNull();
  });
  it('an all-hidden page: no rail and the three category chips still drawn', async () => {
    const v = lot({});
    render(host({ ...v, sections: v.sections.filter((s) => s.kind !== 'option') }));
    await settle();
    expect([screen.queryByTestId('report-rail'), screen.getAllByTestId(/^report-cat-(nb|ren|rent)$/).length]).toEqual([null, 3]);
  });
  it('a 375 wide rail never wraps (row flex-row, chips shrink-0 and 44 high); no numeric or string display prop in the rail tree', () => {
    const t = railProps(railModelOf(lot({ o1: P, o2: F, o4: P }), RAIL, 'o1'));
    const all = (n: unknown): Array<{ component: string; props: Json; children: unknown[] }> => (typeof n === 'object' && n !== null && 'component' in n ? [n as never, ...((n as unknown as { children: unknown[] }).children.flatMap(all))] : []);
    const row = all(t).find((n) => n.props.key === 'report-rail-row')!;
    expect([/flex-wrap/.test(String(row.props.className)), String(row.props.className).includes('flex-row')]).toEqual([false, true]);
    expect(all(t).filter((n) => n.component === 'Button').every((b) => String(b.props.className).includes('shrink-0') && String(b.props.className).includes('min-h-[44px]'))).toBe(true);
    const shown = all(t).flatMap((n) => n.children.filter((c) => typeof c === 'string' || typeof c === 'number'));
    expect(shown).toEqual([]);
  });
  // the hook with a rail 300 wide holding chips 100 and 140 wide at x 16 and 124 (content 280: fits) or 300 and 340 wide (content 680: scrolls)
  const geoOf = (h: { result: { current: ReturnType<typeof useRail> } }, wide: boolean): void => {
    h.result.current.layout('view', 0, 300);
    h.result.current.layout('row', 0, wide ? 680 : 280);
    h.result.current.layout('flat', 16, wide ? 300 : 100);
    h.result.current.layout('suite', wide ? 324 : 124, wide ? 340 : 140);
  };
  it('the centring: the last chip tapped when on, else the last chip on (lastChip); 380 ms inside a category, at once across categories and under Reduce Motion; the edge fades only where chips lie beyond', () => {
    jest.useFakeTimers();
    const go = jest.fn();
    const both = railModelOf(lot({ o4: F }), RAIL, 'o4')!;
    const flatOnly = railModelOf(lot({ o1: P, o2: F, o4: P }), RAIL, 'o2')!;
    const h = renderHook(({ m, s, ms }: { m: typeof both; s: string | null; ms: number }) => useRail(m, s, ms, '#f4f1eb'), { initialProps: { m: both, s: 'o4' as string | null, ms: 380 } });
    h.result.current.ref.current = { scrollTo: go };
    act(() => geoOf(h, true));
    expect(go.mock.calls.at(-1)![0]).toEqual({ x: 344, animated: false }); // the suite (last on) centred, clamped to the end 380 less the cut rule
    expect(String(h.result.current.mask)).toMatch(/offset="0" [^>]*stop-opacity="1"/);
    go.mockClear();
    act(() => { h.result.current.tapped('flat'); });
    h.rerender({ m: flatOnly, s: 'o2', ms: 380 });
    act(() => { jest.advanceTimersByTime(100); });
    expect(go.mock.calls.length).toBeGreaterThan(1);
    act(() => { jest.advanceTimersByTime(400); });
    expect(go.mock.calls.at(-1)![0]).toEqual({ x: 16, animated: false });
    go.mockClear();
    act(() => { h.result.current.tapped('suite'); });
    h.rerender({ m: both, s: 'o4', ms: 0 });
    expect(go.mock.calls.map((c) => c[0])).toEqual([{ x: 344, animated: false }]);
    h.unmount();
    const fit = renderHook(() => useRail(flatOnly, 'o2', 380, '#f4f1eb'));
    fit.result.current.ref.current = { scrollTo: go };
    act(() => geoOf(fit, false));
    expect(fit.result.current.mask).toBeNull();
    jest.useRealTimers();
  });
  // task-578 P8 (as the loop above): the rail is placed again at once when its chips change size after placing
  it('P8 a chip size change after placing centres the rail again at once', () => {
    const go = jest.fn();
    const both = railModelOf(lot({ o4: F }), RAIL, 'o4')!;
    const h = renderHook(() => useRail(both, 'o4', 380, '#f4f1eb'));
    h.result.current.ref.current = { scrollTo: go };
    act(() => geoOf(h, false));
    go.mockClear();
    act(() => geoOf(h, true));
    expect(go.mock.calls.at(-1)![0]).toEqual({ x: 344, animated: false });
    h.unmount();
  });
  it('the rail fades in over 250 ms when it appears with motion on, and not under Reduce Motion', async () => {
    for (const [on, want] of [[false, [SIZING.motion.railFadeMs]], [true, []]] as const) {
      const spy = jest.spyOn(LayoutAnimation, 'configureNext').mockImplementation(NOOP);
      const r = render(<ReportPageHost view={lot({ o1: P, o2: F, o4: P })} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} lotKey="PIN-A" motion={{ on, settled: true }} />);
      await settle();
      expect(spy.mock.calls.filter((c) => (c[0] as { create?: { property?: string } }).create?.property === 'opacity').map((c) => (c[0] as { duration: number }).duration)).toEqual(want);
      r.unmount();
      spy.mockRestore();
    }
  });
});
const StyleSheetFlat = (s: unknown): Json => (require('react-native') as typeof import('react-native')).StyleSheet.flatten(s as never) as Json;

// task-578 P6 (MF-165; RR-1350, RR-1382, RR-1388 item 3; Design rulings E3, E5, E10; .v4-chip.soon and .soon-t M:934-935): the Rental Build rail. 6 units is
// Coming soon and never on (its target o8 is not ready); Flat roof at o3 is pressed with the tag where o3 is stored flat, the dashed soon look elsewhere.
describe('P6 the Rental Build rail', () => {
  const { railModelOf } = require('@/hooks/useReportShell') as typeof import('@/hooks/useReportShell');
  const { RAIL_SOON_WHEN_HIDDEN, REPORT_PAGE_LAYOUT: L } = require('@/constants/reportPage') as typeof import('@/constants/reportPage');
  const rent = (roof: string | null, lane = false): PageView => {
    const v = pictured(fixture('page_v21'));
    const sections = v.sections.filter((s) => !['o5', 'o6', 'o8'].includes(s.id));
    const scenes = Object.fromEntries(sections.filter((s) => s.kind === 'option').map((s) => [s.id, { corner: false, lane, storeys: 2, roof: s.id === 'o3' ? roof : 'pitched' }]));
    return { ...v, sections, scenes } as PageView;
  };
  const at = (v: PageView) => railModelOf(v, RAIL, 'o3', RAIL_SOON_WHEN_HIDDEN)?.chips.map((c) => [c.key, c.on, c.state, c.text]);
  // grounder Rail-Rulings-Grounder point 2 (2026-12-24; prior title read pitched A and B as lane 0 and 1): the phone gets one roof word, so the fixtures are
  // flat, pitched and none; the lane loop is a lane-independence check.
  it('one fixture per stored form: flat (Flat roof pressed, soon), pitched (soon, off, at lane 0 and 1 alike), none (soon, off); 6 units soon and never on in each', () => {
    expect(at(rent('flat_or_shallow_roof'))).toEqual([['six', false, 'soon', 'report.6_units'], ['flat', true, 'soon', 'report.flat_roof']]);
    for (const lane of [false, true]) expect(at(rent('pitched', lane))).toEqual([['six', false, 'soon', 'report.6_units'], ['flat', false, 'soon', 'report.flat_roof']]);
    expect(at(rent(null))).toEqual([['six', false, 'soon', 'report.6_units'], ['flat', false, 'soon', 'report.flat_roof']]);
    expect(railModelOf(rent('pitched'), RAIL, 'o3')?.chips.map((c) => c.key)).toEqual(['flat']); // without the RR-1382 entry 6 units is not offered (RR-1356 item 1)
  });
  it('drawn at o3: the mock words, the Coming soon tag on both, disabled; the flat-stored Flat roof is the pressed look with the Check glyph', async () => {
    render(host(rent('flat_or_shallow_roof')));
    await settle();
    press('report-cat-rent');
    expect(shownInCard()).toBe('o3');
    for (const [k, word] of [['six', '6 units'], ['flat', 'Flat roof']] as const) {
      const chip = screen.getByTestId(`report-rail-${k}`);
      expect([within(chip).getByText(word), within(chip).getByText('Coming soon'), chip.props.accessibilityState.disabled]).toEqual([expect.anything(), expect.anything(), true]);
    }
    expect([screen.getByTestId('report-rail-six-in').props.className, screen.getByTestId('report-rail-flat-in').props.className, screen.getByTestId('report-rail-flat').props.accessibilityState.checked]).toEqual([L.railInSoon, L.railInOn, true]);
  });
  it('guard (no red claimed): a press on either Rental chip does nothing', async () => {
    render(host(rent('pitched')));
    await settle();
    press('report-cat-rent');
    press('report-rail-six');
    press('report-rail-flat');
    expect([shownInCard(), screen.getByTestId('report-rail-six').props.accessibilityState.checked]).toEqual(['o3', false]);
  });
});

// task-578 P7 (MF-165; RR-1350, RR-1386; Design rulings E1, E14; card #20 to #24, #27): the one-option page. With shown given, the page is the cover, the
// shown section, its ad run (ad_<id> or ad_<id>_p<K>), the lot size boxes, then the trailing sections; the summary is never drawn on the phone; the options
// sheet, its bar button and the glance are gone; the heart line follows the shown option.
describe('P7 the one-option page', () => {
  const rb = require('@/components/surfaces/ReportBinding') as Record<string, unknown> & typeof import('@/components/surfaces/ReportBinding');
  type N = { component: string; props: Record<string, unknown>; children: unknown[] };
  const all = (n: unknown): N[] => (typeof n === 'object' && n !== null && 'component' in n ? [n as N, ...((n as N).children.flatMap(all))] : []);
  const keysOf = (v: PageView, shown: string | null): string[] => {
    const page = rb.reportProps(v, REPORT_UI_CLOSED, null, shown).page;
    const col = (page.children[0] as N).children as N[];
    return col.flatMap((n) => (n.props.key === 'cover' ? ['cover'] : [String(n.props.key)]));
  };
  const plantAd = (v: PageView, id: string, after: string): PageView => {
    const ad = v.sections.find((s) => s.id === 'ad_o1')!;
    const i = v.sections.findIndex((s) => s.id === after);
    return { ...v, sections: [...v.sections.slice(0, i + 1), { ...ad, id }, ...v.sections.slice(i + 1)] } as PageView;
  };
  it('the run: ad_<id> and ad_<id>_p<K> by prefix; ad_o10 is not in the o1 run; ad_reno is in no run', () => {
    const inAdRun = rb.inAdRun as ((a: string, o: string) => boolean) | undefined;
    expect(typeof inAdRun).toBe('function');
    expect([inAdRun!('ad_o1', 'o1'), inAdRun!('ad_o1_p2', 'o1'), inAdRun!('ad_o10', 'o1'), inAdRun!('ad_o1', 'o10'), inAdRun!('ad_reno', 'o7'), inAdRun!('ad_reno', 'o1')]).toEqual([true, true, false, false, false, false]);
  });
  it('o1 shown on the v21 page: the cover, o1, ad_o1, lot_size, then legal, lot, footer; no other option, ad or summary; a planted ad_o1_p2 draws on o1 only', () => {
    const v = fixture('page_v21');
    expect(keysOf(v, 'o1')).toEqual(['cover', 'o1', 'ad_o1', 'lot_size', 'legal', 'lot', 'footer']);
    const p = plantAd(v, 'ad_o1_p2', 'o2');
    expect(keysOf(p, 'o1')).toEqual(['cover', 'o1', 'ad_o1', 'ad_o1_p2', 'lot_size', 'legal', 'lot', 'footer']);
    expect(keysOf(p, 'o2')).toEqual(['cover', 'o2', 'ad_o2', 'lot_size', 'legal', 'lot', 'footer']);
  });
  it('the lot size boxes follow the run at o1, o4 and a renovation option; o9 (not evaluated, no creative) draws no ad; ad_reno is drawn on no page and does not throw', () => {
    const r = fixture('page_renovation');
    expect(keysOf(r, 'o4')).toEqual(['cover', 'o4', 'ad_o4', 'lot_size', 'legal', 'lot', 'footer']);
    expect(keysOf(r, 'o10')).toEqual(['cover', 'o10', 'ad_o10', 'lot_size', 'legal', 'lot', 'footer']);
    expect(keysOf(r, 'o9')).toEqual(['cover', 'o9', 'lot_size', 'legal', 'lot', 'footer']);
    for (const s of r.sections.filter((x) => x.kind === 'option')) expect([s.id, keysOf(r, s.id).includes('ad_reno')]).toEqual([s.id, false]);
  });
  it('a shown option with no creative draws no ad (page_no_ad); a not_evaluated option draws none (page_not_evaluated o2)', () => {
    expect(keysOf(fixture('page_no_ad'), 'o1')).toEqual(['cover', 'o1', 'lot_size', 'legal', 'lot', 'footer']);
    expect(keysOf(fixture('page_not_evaluated'), 'o2')).toEqual(['cover', 'o2', 'lot_size', 'legal', 'lot', 'footer']);
  });
  it('house_details draws only as the question page; the summary is never drawn, with or without shown', () => {
    const h = fixture('page_house_details_open');
    expect(keysOf(h, 'house_details')).toEqual(['cover', 'house_details', 'lot_size', 'legal', 'lot', 'footer']);
    expect(keysOf(h, 'o1').includes('house_details')).toBe(false);
    const free = all(rb.reportProps(fixture('page_v21')).page).map((n) => n.props.key);
    expect([free.includes('summary'), free.includes('o2')]).toEqual([false, true]);
  });
  it('the heart line follows the shown option: with heart.unloaded and o4 shown it is drawn once, on o4', () => {
    const heart = { favourite: null, busy: false, failed: null, unloaded: true };
    const lines = all(rb.reportProps(fixture('page_v21'), REPORT_UI_CLOSED, heart, 'o4').page).filter((n) => String(n.props.testID ?? '').endsWith('-heart-unloaded'));
    expect(lines.map((n) => n.props.testID)).toEqual(['report-o4-heart-unloaded']);
  });
  it('no options tree; backProps(title, track, skip, gear): skip and gear land on their own props; no options button in any bar', () => {
    expect('options' in rb.reportProps(fixture('page_v21'))).toBe(false);
    const ids = (t: unknown) => all(t).map((n) => n.props.testID);
    const backProps = rb.backProps as (...a: unknown[]) => unknown;
    expect([ids(backProps(true, null, true)).includes('report-skip'), ids(backProps(true, null, false, true)).includes('report-gear')]).toEqual([true, true]);
    expect([true, false].flatMap((t) => ids(backProps(true, null, t, !t))).includes('report-options-open')).toBe(false);
    expect(Object.hasOwn(CONTENT, 'options.hint')).toBe(false);
  });
  it('the host: no options button, no glance; the pill holds the address and the heart only; a rail press changes the page at once (o1 and o2 are separate pages)', async () => {
    const P = 'pitched', F = 'flat_or_shallow_roof';
    const v0 = pictured(fixture('page_v21'));
    const v = { ...v0, scenes: Object.fromEntries(v0.sections.filter((s) => s.kind === 'option').map((s) => [s.id, { corner: false, lane: false, storeys: 2, roof: s.id === 'o2' ? F : P }])) } as PageView;
    render(<ReportPageHost view={v} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} lotKey="PIN-A" address="12 Main St" track={{ state: { tracked: false, busy: false }, onTrack: NOOP }} />);
    await settle();
    expect([screen.queryByTestId('report-options-open'), screen.queryByTestId('report-summary')].map(Boolean)).toEqual([false, false]);
    expect(within(screen.getByTestId('report-pill')).queryAllByRole('button').length).toBe(1); // the heart; the address is plain text
    expect([screen.queryByTestId('report-o1'), screen.queryByTestId('report-o2')].map(Boolean)).toEqual([true, false]);
    press('report-rail-flat');
    expect([screen.queryByTestId('report-o1'), screen.queryByTestId('report-o2'), screen.queryByTestId('report-ad_o2')].map(Boolean)).toEqual([false, true, true]);
  });
  it('the press paths: from option 1 the rail and the category chips reach o1, o2, o3 and o4 on the v21 page (lane 0 and 1), and Renovate reaches o7 on the renovation page; o9 to o13 are task-585 #19', async () => {
    for (const lane of [false, true]) {
      const v0 = pictured(fixture('page_v21'));
      const v = { ...v0, scenes: Object.fromEntries(v0.sections.filter((s) => s.kind === 'option').map((s) => [s.id, { corner: false, lane, storeys: 2, roof: s.id === 'o2' ? 'flat_or_shallow_roof' : 'pitched' }])) } as PageView;
      const r = render(host(v));
      await settle();
      const seen = [shownInCard()];
      press('report-rail-flat'); seen.push(shownInCard());
      press('report-rail-flat'); press('report-rail-suite'); seen.push(shownInCard());
      press('report-cat-rent'); seen.push(shownInCard());
      expect([lane, seen]).toEqual([lane, ['o1', 'o2', 'o4', 'o3']]);
      for (const id of seen) expect(Boolean(id)).toBe(true);
      r.unmount();
    }
    render(host(pictured(fixture('page_renovation'))));
    await settle();
    press('report-cat-ren');
    expect([shownInCard(), Boolean(screen.queryByTestId('report-o7')), Boolean(screen.queryByTestId('report-o1'))]).toEqual(['o7', true, false]);
  });
});

// task-578 P8 (plan P8 'the harness input <id> in report-compare.tsx'): the one-option page draws only the shown option, so the comparison's harness route
// takes the option the job measures and draws the page at it (the page the host draws when that option is shown); without the input, the first drawn option.
describe('P8 the comparison harness draws the option it is given', () => {
  const Route = (require('../app/(auth)/report-compare') as { default: () => React.ReactElement }).default;
  const mount = (input: Record<string, unknown>): void => { globalThis.__REPORT_COMPARE__ = { view: pictured(fixture('page_v21')), lifecycle: 'loading', content: CONTENT, ...input }; render(<Route />); };
  afterEach(() => { globalThis.__REPORT_COMPARE__ = undefined; });
  it('option o4: the page is the o4 page (its section and its picture card), o1 is not drawn; the option input never reaches the host', async () => {
    mount({ option: 'o4' });
    await settle();
    expect([screen.queryByTestId('report-o4') !== null, screen.queryByTestId('report-o1') !== null, shownInCard()]).toEqual([true, false, 'o4']);
  });
  it('option o8 (Rental Build): the pressed category follows; no option: the first drawn option (o1)', async () => {
    mount({ option: 'o8' });
    await settle();
    expect([screen.queryByTestId('report-o8') !== null, shownInCard()]).toEqual([true, 'o8']);
    expect(screen.getByTestId('report-cat-rent').props.accessibilityState?.selected).toBe(true);
    screen.unmount();
    mount({});
    await settle();
    expect([screen.queryByTestId('report-o1') !== null, shownInCard()]).toEqual([true, 'o1']);
  });
  it('an option the page does not draw changes nothing: the first drawn option', async () => {
    mount({ option: 'o99' });
    await settle();
    expect(shownInCard()).toBe('o1');
  });
});

// task-578 P8 (the comparison at o1, 390, text 100: app chip gaps 40 against the mock's 8): the rail chip is the shared Button, whose defaults (px-4, h-10,
// the primary fill, rounded-md, a shadow, disabled opacity) must be cleared as every report Button clears them (REPORT_PAGE_LAYOUT.back); the mock's .oc
// is padding 0, border 0, background none, height 44 (M:1395).
describe('P8 the rail chip clears the Button defaults', () => {
  it('railChip: no padding, no fill, no shadow, full opacity, 44 high', () => {
    const { REPORT_PAGE_LAYOUT: L } = require('@/constants/reportPage') as typeof import('@/constants/reportPage');
    const words = L.railChip.split(' ');
    expect(['px-0', 'bg-transparent', 'shadow-none', 'opacity-100', 'h-[44px]', 'min-h-[44px]', 'rounded-none'].map((w) => words.includes(w))).toEqual([true, true, true, true, true, true, true]);
  });
});

// task-578 P8 (the comparison at o1, 390 and 360: the chip strip 60 high from y 106 with chips at 114, x -2 and 394 wide, against the mock's 56 from 108
// with chips at 110, 0 and 390; each rail pill 2 px wider): the mock strip is 56 high with 2 px above its row (.v4-chips M:928, .v11-chips.ctr M:1381,
// .v11-ccrow M:1383) and spans the column; the mock pill rings with an inset shadow (.oc-in M:1396-1398), so a bordered pill's padding gives back the border.
describe('P8 the chip strip and the rail pill as the mock measures them', () => {
  const { REPORT_PAGE_LAYOUT: L } = require('@/constants/reportPage') as typeof import('@/constants/reportPage');
  const has = (cls: string, words: string[]): boolean[] => words.map((w) => cls.split(' ').includes(w));
  it('catRow: 56 high, 2 px above the chips, no 8 px band; the strip spans the column (no negative margin)', async () => {
    expect([...has(L.catRow, ['h-[56px]', 'pt-[2px]', 'items-start']), L.catRow.includes('py-[8px]')]).toEqual([true, true, true, false]);
    render(host(pictured(fixture('page_v21'))));
    await settle();
    expect(String(screen.getByTestId('report-cats').props.className ?? '').includes('mx-[-2px]')).toBe(false);
  });
  it('the rail pills give back their border in the padding: 1 px rings 13, the 1.5 px pressed ring 12.5', () => {
    expect([has(L.railIn, ['px-[13px]']), has(L.railInLock, ['px-[13px]']), has(L.railInSoon, ['px-[13px]']), has(L.railInOn, ['px-[12.5px]'])]).toEqual([[true], [true], [true], [true]]);
  });
});
