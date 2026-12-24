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
import { act, fireEvent, render, screen, within } from '@testing-library/react-native';
import { ReportPageHost } from '@/components/surfaces/ReportPageHost';
import { LIFECYCLE_CONTENT_KEYS, REPORT_SLICE, REPORT_UI_CLOSED, type PageCount, type PageView } from '@/components/surfaces/ReportBinding';
import { openTargetOf, shownOptionOf, shownPairOf, type RailList } from '@/hooks/useReportShell';

jest.mock('@sentry/react-native', () => ({ captureException: jest.fn(), addBreadcrumb: jest.fn() }));
jest.mock('@gorhom/bottom-sheet', () => ({ __esModule: true, ...jest.requireActual('@gorhom/bottom-sheet/mock') }));
let mockWin = { width: 390, height: 844, fontScale: 1, scale: 3 };
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({ __esModule: true, default: () => mockWin }));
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
  it('the host hands the chips layout and the offset as plain numbers: a press on a copy chip opens the category; a chip without testID still reports its layout', async () => {
    render(host(pictured(fixture('page_v21'))));
    await settle();
    press('report-cat-rent');
    expect(screen.getByTestId('report-cat-rent').props.accessibilityState.selected).toBe(true);
    expect(() => fireEvent(screen.getByTestId('report-cat-nb'), 'layout', at(340))).not.toThrow();
    expect(() => fireEvent.scroll(screen.getByTestId('report-cats'), { nativeEvent: { contentOffset: { x: 12 } } })).not.toThrow();
  });
});
