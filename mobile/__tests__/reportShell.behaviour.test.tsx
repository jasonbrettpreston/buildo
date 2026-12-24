// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-76 (the shell sizing: one pure function, every size from the mock), FE-05 (no maths
//            in the host and the bindings: the sizes arrive as data.derived.shell), FE-45 (device state is host state);
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md (Cross-Spec Dependencies: the phone report frame); docs/specs/02-web-admin/mcadopt-standard.md;
//            docs/specs/03-mobile/90_mobile_engineering_protocol.md (Reduce Motion); docs/specs/03-mobile/98_mobile_testing_protocol.md (behaviour, not snapshots);
//            plan PLAN-565-v3 sections 3, 4, 5.4, 5.7, 5.10 and 7 (C2: T-F1 to T-F6, T-N1).
//
// task-565 (MF-153, ADOPT.SHELL): the mock's report frame on the phone, through the real host (ReportPageHost) and the shared renderer. The window and the text
// size come from a mocked useWindowDimensions; the Reduce Motion read from AccessibilityInfo; every expected size is reportSizing's for the same inputs, so
// the host is held to the one pure function (and reportSizing.logic holds that function to the mock capture).
require('react-native-css-interop/test');
import * as React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { AccessibilityInfo, BackHandler, LayoutAnimation, Platform, StyleSheet } from 'react-native';
import BottomSheet from '@gorhom/bottom-sheet';
import { act, fireEvent, render, screen, within } from '@testing-library/react-native';
import { ReportPageHost } from '@/components/surfaces/ReportPageHost';
import { LIFECYCLE_CONTENT_KEYS, bubbleProps, lifecycleProps, storyRowsOf, type HeartState, type PageView } from '@/components/surfaces/ReportBinding';
import { REPORT_PAGE_LAYOUT } from '@/constants/reportPage';
import { SurfaceRenderer, type SurfaceActions, type SurfaceTree } from '@/components/surfaces/SurfaceRenderer';
import { areaSplitOf } from '@/lib/buildFrame';
import { bubbleOf, bubbleTitleOf } from '@/hooks/useReportShell';
import { reportSizing, shellStylesOf, type Size } from '@/lib/reportSizing';

jest.mock('@sentry/react-native', () => ({ captureException: jest.fn(), addBreadcrumb: jest.fn() }));
jest.mock('@/lib/apiClient', () => ({ fetchWithAuth: jest.fn() }));
jest.mock('@/store/authStore', () => ({ useAuthStore: (sel: (s: unknown) => unknown) => sel({ accessToken: 't' }) }));
jest.mock('@gorhom/bottom-sheet', () => ({ __esModule: true, ...jest.requireActual('@gorhom/bottom-sheet/mock') }));
let mockWin = { width: 390, height: 844, fontScale: 1, scale: 3 };
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({ __esModule: true, default: () => mockWin }));
// task-565 C3: the route-level cases (T-B, T-K1) mount the real lot route with its reads mocked (the reportScreen.mount form); the host-level cases do not use them.
const mockReplace = jest.fn();
const mockBack = jest.fn();
let mockCanGoBack = true;
let mockParams: Record<string, string> = { parcelId: 'PIN-A', addr: '26 Hurlingham Cres, Toronto' };
jest.mock('expo-router', () => ({ useRouter: () => ({ replace: mockReplace, back: mockBack, push: jest.fn(), canGoBack: () => mockCanGoBack }), useLocalSearchParams: () => mockParams }));
let mockHook: Record<string, unknown> = { data: undefined, isError: false };
jest.mock('@/hooks/useParcelLookup', () => ({
  ...jest.requireActual('@/hooks/useParcelLookup'),
  useReportScreen: () => ({ checked: null, elapsedMs: 0, lineElapsedMs: 0, gaveUp: false, answeredThisVisit: true, opened: false, linesFull: false, open: jest.fn(), retry: jest.fn(), address: null, isError: false, isFetching: false, error: null, ...mockHook }),
  useParcelEntitlement: () => ({ data: undefined, isFetching: false, isError: false }),
}));
let mockList: { lots: Array<{ parcelId: string }> } | undefined;
const mockTrack = jest.fn();
const mockRemove = jest.fn();
jest.mock('@/hooks/useTrackedLots', () => ({ useTrackedLots: () => ({ data: mockList, isError: false }), useTrackedLotWrites: () => ({ track: mockTrack, remove: mockRemove, favourite: jest.fn() }), useHeart: () => null }));
jest.mock('@/store/semiAnswersStore', () => ({ useSemiAnswersStore: (sel: (s: { answers: Record<string, string> }) => unknown) => sel({ answers: {} }) }));
jest.mock('@/hooks/useHouseDetails', () => ({ useHouseDetails: () => jest.fn() }));
const mockHaptic: string[] = [];
jest.mock('@/lib/haptics', () => ({ lightImpact: () => mockHaptic.push('light'), mediumImpact: jest.fn(), heavyImpact: jest.fn(), successNotification: () => mockHaptic.push('success'), errorNotification: () => mockHaptic.push('error') }));

type Json = Record<string, unknown>;
const REPO = path.resolve(__dirname, '..', '..');
const rj = (p: string): Json => JSON.parse(fs.readFileSync(path.join(REPO, p), 'utf8'));
const view = (state: string): PageView => rj(`src/tests/fixtures/report-page/props/${state}.mobile.json`).view as PageView;
const lifecycle = ((rj('scripts/surfaces/_schema/report-presentation.json').states as Json).lifecycle) as Record<string, string>;
const CONTENT: Record<string, string> = {
  ...Object.fromEntries(LIFECYCLE_CONTENT_KEYS.map((k) => [k, lifecycle[k.split('.')[2] as string] as string])),
  ...(rj('scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json') as Record<string, string>),
  // task-565 C5: the slice's own keys beyond the content file (the null mark from report-presentation.json, the build words), as the route passes them
  ...(rj('mobile/src/generated/surfaces/mobile_parcel_detail.json').content as Record<string, string>),
};
const NOOP = (): void => undefined;
const IMG = { asset_id: '00000000-0000-4000-8000-000000000001', alt: 'Option 1', caption: 'Not from a survey. Illustrative.', src: 'https://store.test/o1.png', expires_at: '2099-01-01T00:00:00.000Z' };
const host = (v: PageView | null, lc: 'loading' | 'miss' | 'error' = 'loading') => <ReportPageHost view={v} lifecycle={lc} content={CONTENT} onRetry={NOOP} onBack={NOOP} />;
const styleOf = (id: string): Record<string, unknown> => StyleSheet.flatten(screen.getByTestId(id, { includeHiddenElements: true }).props.style) as Record<string, unknown>;
const win = (w: number, h: number, fontScale = 1): void => { mockWin = { width: w, height: h, fontScale, scale: 3 }; };
const sizingAt = (w: number, h: number, slot: Size | null = null, fontScale = 1) => reportSizing({ slot, window: { w, h }, fontScale });
/** A page whose first drawn option is a rental build (o1 and o2 left out of the v21 page). */
const rentFirst = (): PageView => { const v = view('page_v21'); return { ...v, sections: v.sections.filter((s) => s.id !== 'o1' && s.id !== 'o2') }; };

let motion: (() => Promise<boolean>) = () => Promise.resolve(false);
beforeEach(() => {
  win(390, 844);
  motion = () => Promise.resolve(false);
  jest.spyOn(AccessibilityInfo, 'isReduceMotionEnabled').mockImplementation(() => motion());
  jest.spyOn(AccessibilityInfo, 'addEventListener').mockImplementation(() => ({ remove: NOOP }) as never);
});
afterEach(() => jest.restoreAllMocks());
const settle = async (): Promise<void> => { await act(async () => { await Promise.resolve(); }); };

describe('T-F1 the frame equals reportSizing (red: no report-card before C2)', () => {
  it.each([[390, 844], [768, 1024], [375, 812]])('at %ix%i: the card (x 16, width W - 32, height by category, radius 22) and the wordmark', async (w, h) => {
    win(w, h);
    render(host(view('page_v21')));
    await settle();
    const z = sizingAt(w, h);
    expect(styleOf('report-card')).toEqual(expect.objectContaining({ width: z.card.w, height: z.card.hBy.new, marginTop: 2, marginHorizontal: z.card.x, borderRadius: 22, maxWidth: z.colW }));
    expect(styleOf('report-wordmark')).toEqual(expect.objectContaining({ position: 'absolute', left: 16, bottom: 14, fontSize: 13, lineHeight: 16, opacity: 0.88 }));
    if (w === 375) expect(z.bubble.k).toBeCloseTo(0.96, 2); // the app-only phone (k about 0.96 at 812 high)
  });
  it('the card holds the gradient, the shown option picture and the wordmark; the wordmark is never pressable and a press on it changes nothing', async () => {
    render(host({ ...view('page_v21'), images: { o1: IMG } }));
    await settle();
    const card = screen.getByTestId('report-card');
    expect(within(card).getByTestId('report-o1-image')).toBeTruthy();
    const wm = screen.getByTestId('report-wordmark', { includeHiddenElements: true });
    expect([wm.props.pointerEvents, wm.props.onPress]).toEqual(['none', undefined]);
    const before = JSON.stringify(screen.toJSON());
    fireEvent.press(wm);
    expect(JSON.stringify(screen.toJSON())).toBe(before);
  });
});

describe('T-F2 a window change re-derives the frame with no remount (red)', () => {
  it('the card follows the new window and the open panel stays open', async () => {
    const r = render(host(view('page_v21')));
    await settle();
    fireEvent.press(screen.getByTestId('report-rail-flat')); // task-578 P7 (dated 2026-12-24): o2 is shown first (its own page)
    fireEvent.press(screen.getByTestId('report-o2-size-open'));
    expect(screen.getByTestId('report-o2-size-panel')).toBeTruthy();
    win(768, 1024);
    r.rerender(host(view('page_v21')));
    expect(styleOf('report-card').width).toBe(sizingAt(768, 1024).card.w);
    expect(screen.getByTestId('report-o2-size-panel')).toBeTruthy();
    win(360, 640, 1.3);
    r.rerender(host(view('page_v21')));
    expect(styleOf('report-card')).toEqual(expect.objectContaining({ width: sizingAt(360, 640, null, 1.3).card.w, height: sizingAt(360, 640, null, 1.3).card.hBy.new }));
  });
});

describe('T-F3 no card ease unless the Reduce Motion read is settled and off (red)', () => {
  type Read = { on: boolean; settled: boolean } | null;
  const at = (v: PageView, motion: Read) => <ReportPageHost view={v} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} motion={motion} />;
  const run = (motion: Read): jest.SpyInstance => {
    const spy = jest.spyOn(LayoutAnimation, 'configureNext').mockImplementation(NOOP);
    const r = render(at(view('page_v21'), motion));
    r.rerender(at(rentFirst(), motion));
    return spy;
  };
  it('unresolved (no read, or not settled): no LayoutAnimation on a category change', () => {
    expect(run(null).mock.calls).toEqual([]);
    screen.unmount();
    expect(run({ on: false, settled: false }).mock.calls).toEqual([]);
  });
  it('on: no LayoutAnimation on a category change', () => { expect(run({ on: true, settled: true }).mock.calls).toEqual([]); });
  it('settled and off: one LayoutAnimation over cardEaseMs, and the card takes the rental height', () => {
    const spy = run({ on: false, settled: true });
    // task-565 C5 (dated re-pin): the bubble pop (a create scale) joins on the option change; the card ease is the one update call
    expect(spy.mock.calls.filter((c) => (c[0] as { update?: unknown }).update !== undefined).map((c) => (c[0] as { duration: number }).duration)).toEqual([300]);
    expect(styleOf('report-card').height).toBe(sizingAt(390, 844).card.hBy.rent);
  });
});

describe('T-F4 with no layout event the first frame is the window slot (red)', () => {
  it('the card is sized from the window less the status strip and the tabs, then from the measured slot', async () => {
    win(390, 844);
    render(host(view('page_v21')));
    await settle();
    expect(styleOf('report-card')).toEqual(expect.objectContaining({ width: sizingAt(390, 844).card.w, height: sizingAt(390, 844).card.hBy.new }));
    fireEvent(screen.getByTestId('report-host'), 'layout', { nativeEvent: { layout: { x: 0, y: 0, width: 360, height: 600 } } });
    const z = sizingAt(390, 844, { w: 360, h: 600 });
    expect(styleOf('report-card')).toEqual(expect.objectContaining({ width: z.card.w, height: z.card.hBy.new }));
  });
});

describe('T-F5 the main picture in the card (guard, green both)', () => {
  it('a failed gallery slide never drops the main picture; a failed main picture removes the Image', async () => {
    const g = rj('src/tests/fixtures/report-page/props/page_gallery.mobile.json');
    const v: PageView = { ...(g.view as PageView), concepts: (g.response_fixture as Json).concepts as NonNullable<PageView['concepts']>, images: { o1: IMG } };
    render(host(v));
    await settle();
    fireEvent.press(screen.getByTestId('report-o1-gal-next'));
    act(() => { fireEvent(screen.getByTestId('report-o1-gal-image'), 'error', { nativeEvent: { error: 'load failed' } }); });
    expect(screen.getByTestId('report-o1-image')).toBeTruthy();
    act(() => { fireEvent(screen.getByTestId('report-o1-image'), 'error', { nativeEvent: { error: 'load failed' } }); });
    expect(screen.queryByTestId('report-o1-image')).toBeNull();
  });
});

describe('T-N1 the miss and error screens fill from under the bar to the tabs, at least 200 high (red)', () => {
  it.each(['miss', 'error'] as const)('%s: the state box holds the lifecycle tree; its height is max(200, slot height - bar)', async (lc) => {
    render(host(null, lc));
    await settle();
    const z = sizingAt(390, 844);
    expect(styleOf('report-state')).toEqual(expect.objectContaining({ minHeight: z.state.h, maxWidth: z.maxW }));
    expect(z.state.h).toBe(Math.max(200, z.H - 64));
    expect(within(screen.getByTestId('report-state')).getByText(lifecycle[lc] as string)).toBeTruthy();
  });
  it('a short window keeps the 667 floor: the host is at least 540 high and the state box at least 476', async () => {
    win(375, 600);
    render(host(null, 'miss'));
    await settle();
    expect(styleOf('report-host').minHeight).toBe(540);
    expect(styleOf('report-state').minHeight).toBe(476);
  });
  // task-565 C8 (grounder ruling G-M2-SHELL-REMAINDER item 3; mock .v23-state M:2061-2066, screen() M:9568-9570): one centred column, the button in it.
  it('the miss and error screens are one centred column: the 48 glyph, the heading, (the note,) the button under them, at least 200 wide', () => {
    type N = { props: { key?: string; className?: string }; children?: N[] };
    const keys = (n: N): Array<string | undefined> => (n.children ?? []).map((c) => c.props.key);
    const miss = lifecycleProps('miss') as unknown as N;
    const error = lifecycleProps('error') as unknown as N;
    expect([keys(miss), keys(miss.children![0]!)]).toEqual([['miss-centre'], ['miss-tile', 'message', 'miss-note', 'back-to-search']]);
    expect([keys(error), keys(error.children![0]!)]).toEqual([['error-centre'], ['error-tile', 'message', 'retry']]);
    const L = REPORT_PAGE_LAYOUT as Record<string, string>;
    for (const k of ['missBack', 'retry']) expect([k, /\bmin-w-\[200px\]/.test(L[k]!), /\bw-full\b/.test(L[k]!), /\bmt-\[8px\]/.test(L[k]!)]).toEqual([k, true, false, true]);
    expect([/\bjustify-center\b/.test(L.missScreen!), /\bflex-1\b/.test(L.missCentre!), /\bmax-w-\[340px\]/.test(L.missCentre!)]).toEqual([true, false, true]);
    expect(lifecycleProps('loading').props).toEqual(expect.objectContaining({ className: L.lifecycle }));
    // task-565 C9 (acceptance #27; mock .v23-state h2 and p M:2064-2065, nowrap with an ellipsis): the heading and the note keep one line
    const lines = (n: N): unknown => (n.props as Record<string, unknown>).numberOfLines;
    expect([lines(miss.children![0]!.children![1]!), lines(miss.children![0]!.children![2]!), lines(error.children![0]!.children![1]!)]).toEqual([1, 1, 1]);
  });
  // T-N2 task-565 C9 (grounder ruling G-C9-HEART; the mock keeps its bar on the state screens: #trk visible, only #chips and #gear hidden, M:2067)
  it.each(['miss', 'error'] as const)('T-N2 %s: the bar keeps the lot heart, as the mock', async (lc) => {
    render(<ReportPageHost view={null} lifecycle={lc} content={CONTENT} onRetry={NOOP} onBack={NOOP} address="306 Cranbrooke Ave" track={{ state: { tracked: false, busy: false }, onTrack: NOOP }} />);
    await settle();
    expect(within(screen.getByTestId('report-bar')).getByTestId('report-track')).toBeTruthy();
  });
  // T-N2b output review round 1 review#3 (RR-1373 item 3; grounder ruling G-R1-FOLD item 5: the mock's #trk click calls showSave on any screen, M:7017, M:7263):
  // a press on the state screens is never silent: the Tracked toast and the failure line draw there as on a page.
  it.each([['miss', 'tracked', 'report-toast'], ['error', 'track_failed', 'report-track-failed']] as const)('T-N2b %s: the %s toast draws on the state screen', async (lc, kind, id) => {
    render(<ReportPageHost view={null} lifecycle={lc} content={CONTENT} onRetry={NOOP} onBack={NOOP} address="306 Cranbrooke Ave" track={{ state: { tracked: kind === 'tracked', busy: false }, onTrack: NOOP, toast: { kind, key: 'k1' }, onToastDone: NOOP }} />);
    await settle();
    expect(screen.getByTestId(id)).toBeTruthy();
  });
  it('T-N2 guard: the loading screen draws no lot heart (unchanged)', async () => {
    render(<ReportPageHost view={null} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} address="306 Cranbrooke Ave" track={{ state: { tracked: false, busy: false }, onTrack: NOOP }} />);
    await settle();
    expect(screen.queryByTestId('report-track')).toBeNull();
  });
  it('guard: the loading state and a drawn page have no state box', async () => {
    render(host(null, 'loading'));
    await settle();
    expect(screen.queryByTestId('report-state')).toBeNull();
    screen.unmount();
    render(host(view('page_v21')));
    await settle();
    expect(screen.queryByTestId('report-state')).toBeNull();
  });
});

describe('T-F6 the column cap is colW (red: the 430 class)', () => {
  it.each([[440, 430], [768, 720]])('at %i wide: the column, the chip band and the card cap at %i', async (w, cap) => {
    win(w, 1024);
    render(host(view('page_v21')));
    await settle();
    // the column is the page ScrollView's one capped box (the card and the chip band sit outside the page)
    const capped = screen.getByTestId('report-page').findAll((n) => typeof n.type === 'string' && (StyleSheet.flatten(n.props.style) as { maxWidth?: number } | undefined)?.maxWidth !== undefined);
    expect([...new Set(capped.map((n) => (StyleSheet.flatten(n.props.style) as { maxWidth: number }).maxWidth))]).toEqual([cap]);
    expect([styleOf('report-chip-band').maxWidth, styleOf('report-card').maxWidth]).toEqual([cap, cap]);
  });
});

// ---- task-565 C3: the bar and the lot heart (plan 4 and 5.1, 5.2; T-B1 to T-B10, T-K1) ----
// eslint-disable-next-line @typescript-eslint/no-require-imports
const Screen = require('../app/(app)/parcel-tool/[parcelId]').default as React.ComponentType;
const PAGE = view('page_v21');
const hitOf = (id: string, page: PageView | null) => ({ match: { parcelId: id, matchType: 'direct', address: '26 Hurlingham Cres' }, candidates: [], warnings: [], parcel: null, resolution: 'unique', map: null, page });
const drawn = (id = 'PIN-A') => { mockHook = { data: hitOf(id, PAGE), isError: false }; };
const heartSel = (): unknown => screen.getByTestId('report-track').props.accessibilityState?.selected;
const pending = (): { p: Promise<void>; ok: () => void; fail: () => void } => { let ok = (): void => undefined; let fail = (): void => undefined; const p = new Promise<void>((res, rej) => { ok = res; fail = () => rej(new Error('500')); }); return { p, ok, fail }; };
const flush = async (): Promise<void> => { await act(async () => { await Promise.resolve(); await Promise.resolve(); }); };
const routeReset = (): void => {
  mockReplace.mockClear(); mockBack.mockClear(); mockCanGoBack = true; mockHaptic.length = 0;
  mockParams = { parcelId: 'PIN-A', addr: '26 Hurlingham Cres, Toronto' };
  mockHook = { data: undefined, isError: false }; mockList = { lots: [] }; mockTrack.mockReset(); mockRemove.mockReset();
};

describe('T-B the bar and the lot heart on the route (red: Track this lot was a worded button)', () => {
  beforeEach(routeReset);
  afterEach(() => jest.useRealTimers());
  it('T-B1 a press posts; a 200 fills the heart and shows Tracked with Undo, hidden after the hold (present at 3990 ms, gone at 4220); a second show clears the first timer', async () => {
    jest.useFakeTimers();
    drawn();
    mockTrack.mockResolvedValue(undefined);
    mockRemove.mockResolvedValue(undefined);
    render(<Screen />);
    await flush();
    fireEvent.press(screen.getByTestId('report-track'));
    await flush();
    expect([mockTrack.mock.calls, heartSel(), mockHaptic]).toEqual([[['PIN-A']], true, ['light', 'success']]);
    expect(within(screen.getByTestId('report-toast')).getByText('Tracked')).toBeTruthy();
    expect(screen.getByTestId('report-undo').props.accessibilityLabel).toBe('Undo');
    act(() => { jest.advanceTimersByTime(3990); });
    expect(screen.getByTestId('report-toast')).toBeTruthy();
    act(() => { jest.advanceTimersByTime(230); });
    expect(screen.queryByTestId('report-toast')).toBeNull();
    // a second show: track, Undo at 2000 (removed), track again; the first show's timer must not hide the second toast
    fireEvent.press(screen.getByTestId('report-track')); // tracked: removes
    await flush();
    fireEvent.press(screen.getByTestId('report-track')); // posts again
    await flush();
    act(() => { jest.advanceTimersByTime(2000); });
    fireEvent.press(screen.getByTestId('report-undo'));
    await flush();
    expect(screen.queryByTestId('report-toast')).toBeNull();
    fireEvent.press(screen.getByTestId('report-track'));
    await flush();
    act(() => { jest.advanceTimersByTime(2500); });
    expect(screen.getByTestId('report-toast')).toBeTruthy();
  });
  it('T-B2 a press while tracked sends a DELETE (no POST) and no Undo shows after an untrack (D3)', async () => {
    drawn();
    mockList = { lots: [{ parcelId: 'PIN-A' }] };
    mockRemove.mockResolvedValue(undefined);
    render(<Screen />);
    await act(async () => { fireEvent.press(screen.getByTestId('report-track')); });
    expect([mockTrack.mock.calls, mockRemove.mock.calls, heartSel(), screen.queryByTestId('report-toast')]).toEqual([[], [['PIN-A']], false, null]);
  });
  it('T-B3 a DELETE 500 shows untrack.failed with the full address, the heart stays on; with no address the F17 null-address wording', async () => {
    drawn();
    mockList = { lots: [{ parcelId: 'PIN-A' }] };
    mockRemove.mockRejectedValue(new Error('500'));
    render(<Screen />);
    await act(async () => { fireEvent.press(screen.getByTestId('report-track')); });
    expect(screen.getByText('We couldn’t remove 26 Hurlingham Cres, Toronto. Try again.')).toBeTruthy();
    expect([heartSel(), screen.getByTestId('report-untrack-failed').props.role, mockHaptic]).toEqual([true, 'alert', ['light', 'error']]);
    screen.unmount();
    mockParams = { parcelId: 'PIN-A' };
    render(<Screen />);
    await act(async () => { fireEvent.press(screen.getByTestId('report-track')); });
    expect(screen.getByText('We couldn’t remove Address not published. Try again.')).toBeTruthy();
  });
  it('T-B3b a POST 500 shows track.failed (the RR-0536 words, role alert) and the heart stays off', async () => {
    drawn();
    mockTrack.mockRejectedValue(new Error('500'));
    render(<Screen />);
    await act(async () => { fireEvent.press(screen.getByTestId('report-track')); });
    expect([screen.getByTestId('report-track-failed').props.role, heartSel()]).toEqual(['alert', false]);
    expect(screen.getByText("We couldn't track this lot. Try again.")).toBeTruthy();
  });
  it('T-B4 guard: the bar draws on loading, error, miss and a drawn page', () => {
    for (const h of [{ data: undefined, isError: false }, { data: undefined, isError: true }, { data: hitOf('PIN-A', null), isError: false }, { data: hitOf('PIN-A', PAGE), isError: false }]) {
      mockHook = h;
      render(<Screen />);
      expect(screen.getByTestId('report-bar')).toBeTruthy();
      screen.unmount();
    }
  });
  it('T-B5 guard: Back is live on the loading screen and goes back with history, else replaces with the Lookup route', () => {
    render(<Screen />);
    fireEvent.press(screen.getByTestId('report-back'));
    expect(mockBack).toHaveBeenCalledTimes(1);
    screen.unmount();
    mockCanGoBack = false;
    render(<Screen />);
    fireEvent.press(screen.getByTestId('report-back'));
    expect(mockReplace).toHaveBeenCalledTimes(1);
  });
  it('T-B6 the drawn Back is a 44 round in a 48 hit box, the pill 48, the heart and Skip hit boxes 48; the See details back stays 22', () => {
    drawn();
    render(<Screen />);
    const cls = (id: string): string => String(screen.getByTestId(id).props.className ?? '');
    expect([cls('report-back'), cls('report-back-round'), cls('report-pill'), cls('report-track')].map((c) => [c.includes('h-[48px]') || c.includes('h-[44px]'), c.match(/h-\[(\d+)px\]/)?.[1]])).toEqual([[true, '48'], [true, '44'], [true, '48'], [true, '48']]);
    const icon = screen.getByTestId('report-back-round').findAll((n) => n.props.size !== undefined)[0];
    expect(icon?.props.size).toBe(20);
    screen.unmount();
    render(<ReportPageHost view={{ ...PAGE, layout: { ...PAGE.layout, details_view: 'sheet' } }} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} />);
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    expect(screen.getByTestId('report-detail-back').findAll((n) => n.props.size !== undefined)[0]?.props.size).toBe(22);
  });
  // task-565 C7 (dated 2026-12-23; grounder ruling G-C7-shell-rows items 4, 5, 6, 8; plan section 8 'the hit rows of back, heart, gear, i and Undo'): the
  // T-B6 list gains the bubble's i (a 48 hit box, its vertical margin derived from the sized label line so it scales with k) and the error Retry (48); the
  // wordmark's BLD tail carries the wordmark's own sizes. Red before C7: the i was a 44 box with a fixed -15 margin, Retry 44, the tail 16/24.
  it('T-B6b the i is a 48 hit box whose vertical margin follows the label line (k 1 and k below 1); Retry is 48; the BLD tail is 13/16', () => {
    const { REPORT_PAGE_LAYOUT: PL } = require('@/constants/reportPage') as typeof import('@/constants/reportPage');
    expect([PL.bubbleInfo.match(/(?:^| )h-\[(\d+)px\]/)?.[1], PL.bubbleInfo.match(/w-\[(\d+)px\]/)?.[1], /-my-/.test(PL.bubbleInfo)]).toEqual(['48', '48', false]);
    const at = (w: number, h: number) => { const z = reportSizing({ slot: null, window: { w, h }, fontScale: 1 }); return [shellStylesOf(z).bubbleInfo?.marginVertical, z.bubble.label.line]; };
    const [m1, l1] = at(390, 844); const [m2, l2] = at(390, 667);
    expect([m1, l1]).toEqual([-17, 14]);
    expect(m2).toBe(Math.round((-(48 - (l2 as number)) / 2) * 100) / 100);
    expect(l2 as number).toBeLessThan(14);
    expect(PL.retry).toContain('min-h-[48px]');
    expect(PL.cardWordmarkTail.split(' ')).toEqual(expect.arrayContaining(['text-[13px]', 'leading-[16px]', 'tracking-[-0.39px]']));
  });
  it('T-B7 the pill: 48 high, the address without the city part in 800 16/20 on one line, the heart inside, labelled with the full address', () => {
    drawn();
    render(<Screen />);
    const pill = screen.getByTestId('report-pill');
    expect(within(pill).getByText('26 Hurlingham Cres')).toBeTruthy();
    const title = screen.getByTestId('report-title');
    expect([title.props.numberOfLines, String(title.props.className)]).toEqual([1, expect.stringContaining('font-extrabold')]);
    expect(within(pill).getByTestId('report-track').props.accessibilityLabel).toBe('Track this lot: 26 Hurlingham Cres, Toronto');
  });
  it('T-B8 a heart press while the POST runs and an Undo while the DELETE runs send nothing', async () => {
    drawn();
    const post = pending();
    mockTrack.mockImplementation(() => post.p);
    render(<Screen />);
    fireEvent.press(screen.getByTestId('report-track'));
    fireEvent.press(screen.getByTestId('report-track'));
    expect(mockTrack).toHaveBeenCalledTimes(1);
    await act(async () => { post.ok(); });
    const del = pending();
    mockRemove.mockImplementation(() => del.p);
    fireEvent.press(screen.getByTestId('report-undo'));
    fireEvent.press(screen.getByTestId('report-track'));
    expect(mockRemove).toHaveBeenCalledTimes(1);
    await act(async () => { del.ok(); });
    expect(heartSel()).toBe(false);
  });
  it('T-B9 the already answer: a lot the list holds opens with the heart on and never posts (no Undo); a POST answering the same body from heart-off shows Undo (grounder ruling)', async () => {
    drawn();
    mockList = { lots: [{ parcelId: 'PIN-A' }] };
    render(<Screen />);
    expect(heartSel()).toBe(true);
    expect(screen.queryByTestId('report-undo')).toBeNull();
    expect(mockTrack).not.toHaveBeenCalled();
    screen.unmount();
    mockList = { lots: [] };
    mockTrack.mockResolvedValue(undefined);
    render(<Screen />);
    await act(async () => { fireEvent.press(screen.getByTestId('report-track')); });
    expect(screen.getByTestId('report-undo')).toBeTruthy();
  });
  it('T-B10 with a failure line showing, the overlay sits at the toast top (absolute, top 70) and the bar does not move', async () => {
    drawn();
    mockTrack.mockRejectedValue(new Error('500'));
    render(<Screen />);
    const before = JSON.stringify([screen.getByTestId('report-bar').props.className, screen.getByTestId('report-bar').props.style ?? null]);
    await act(async () => { fireEvent.press(screen.getByTestId('report-track')); });
    expect(styleOf('report-toast-alert')).toEqual(expect.objectContaining({ position: 'absolute', top: 70 }));
    expect(JSON.stringify([screen.getByTestId('report-bar').props.className, screen.getByTestId('report-bar').props.style ?? null])).toBe(before);
  });
});

describe('T-K1 per-lot state is keyed by the lot (red: one saved flag for the screen)', () => {
  beforeEach(routeReset);
  it('lot A tracked, then lot B: B draws off with its own label; an Undo for A after the switch sends nothing; track, untrack, track ends tracked', async () => {
    drawn('PIN-A');
    mockTrack.mockResolvedValue(undefined);
    mockRemove.mockResolvedValue(undefined);
    const r = render(<Screen />);
    await act(async () => { fireEvent.press(screen.getByTestId('report-track')); });
    expect(heartSel()).toBe(true);
    mockParams = { parcelId: 'PIN-B', addr: '10 Other St, Toronto' };
    drawn('PIN-B');
    r.rerender(<Screen />);
    await flush();
    expect([heartSel(), screen.getByTestId('report-track').props.accessibilityLabel, screen.queryByTestId('report-undo')]).toEqual([false, 'Track this lot: 10 Other St, Toronto', null]);
    expect(mockRemove).not.toHaveBeenCalled();
    await act(async () => { fireEvent.press(screen.getByTestId('report-track')); });
    await act(async () => { fireEvent.press(screen.getByTestId('report-track')); });
    await act(async () => { fireEvent.press(screen.getByTestId('report-track')); });
    expect([mockTrack.mock.calls, mockRemove.mock.calls, heartSel()]).toEqual([[['PIN-A'], ['PIN-B'], ['PIN-B']], [['PIN-B']], true]);
  });
  it('a press on lot B while the lot A POST is pending posts for B', async () => {
    drawn('PIN-A');
    const a = pending();
    mockTrack.mockImplementationOnce(() => a.p).mockResolvedValue(undefined);
    const r = render(<Screen />);
    fireEvent.press(screen.getByTestId('report-track'));
    mockParams = { parcelId: 'PIN-B', addr: '10 Other St, Toronto' };
    drawn('PIN-B');
    r.rerender(<Screen />);
    await act(async () => { fireEvent.press(screen.getByTestId('report-track')); });
    expect(mockTrack.mock.calls).toEqual([['PIN-A'], ['PIN-B']]);
    await act(async () => { a.ok(); });
    expect(heartSel()).toBe(true);
  });
  it('with the tracked list not loaded the heart is neutral (disabled, not selected) and no toast shows', () => {
    drawn();
    mockList = undefined;
    render(<Screen />);
    expect(screen.getByTestId('report-track').props.accessibilityState).toEqual(expect.objectContaining({ selected: false, disabled: true }));
    fireEvent.press(screen.getByTestId('report-track'));
    expect([mockTrack.mock.calls, screen.queryByTestId('report-toast')]).toEqual([[], null]);
  });
});

// task-565 C4 (plan 5.3, 5.8; acceptance #11, #12; the mock's gear and settings sheet M:6495, M:6503-6506, M:1046-1057, M:7042-7045). The line under the
// segment (shell.more_preferences_go_here) is not drawn: RR-1367 item 1, a ruled difference from the mock.
describe('T-U the gear and the settings sheet (red: no gear before C4)', () => {
  type SheetProps = { index: number; enablePanDownToClose: boolean; onClose: () => void; backdropComponent: unknown; animateOnMount: boolean; animationConfigs: { duration?: number }; handleIndicatorStyle: unknown };
  const sheetOf = (): SheetProps => {
    let n = screen.getByTestId('report-settings').parent;
    while (n && n.type !== BottomSheet) n = n.parent;
    if (!n) throw new Error('no sheet holds report-settings');
    return n.props as SheetProps;
  };
  const at = (props: Partial<React.ComponentProps<typeof ReportPageHost>> = {}) => (
    <ReportPageHost view={view('page_v21')} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} address="26 Hurlingham Cres, Toronto" {...props} />
  );
  beforeEach(() => { mockHaptic.length = 0; win(390, 844); });
  it('T-U1 the gear (a 44 round in a 48 hit box, spoken Preferences) opens the sheet with its grab bar, title, close X, Units label and segment; the X closes it', () => {
    render(at({ units: 'metric', onUnits: jest.fn() }));
    const gear = screen.getByTestId('report-gear');
    expect(gear.props.accessibilityLabel).toBe('Preferences');
    expect(String(gear.props.className)).toContain('min-h-[48px]');
    expect(String(screen.getByTestId('report-gear-round').props.className)).toMatch(/h-\[44px\] w-\[44px\][^]*rounded-full/);
    expect(screen.queryByTestId('report-settings')).toBeNull();
    fireEvent.press(gear);
    expect(mockHaptic).toEqual(['light']);
    const sh = sheetOf();
    expect([sh.index, sh.enablePanDownToClose, typeof sh.onClose, typeof sh.backdropComponent, sh.handleIndicatorStyle !== undefined]).toEqual([0, true, 'function', 'function', true]);
    const box = within(screen.getByTestId('report-settings'));
    expect(box.getByText('Preferences').props.role).toBe('header');
    expect(box.getByText('Units')).toBeTruthy();
    expect(screen.getByTestId('report-settings-close').props.accessibilityLabel).toBe('Close');
    expect(box.queryByText(/preferences go here/i)).toBeNull(); // RR-1367 item 1
    // re-pin 2026-12-24 task-565 review#21 (G-R1-FOLD item 10): the segment buttons are radios with checked. Prior: { selected }.
    expect([screen.getByTestId('report-units-imperial').props.accessibilityState, screen.getByTestId('report-units-metric').props.accessibilityState]).toEqual([{ checked: false }, { checked: true }]);
    expect(within(screen.getByTestId('report-units-imperial')).getByText('sq ft')).toBeTruthy();
    expect(within(screen.getByTestId('report-units-metric')).getByText('m²')).toBeTruthy();
    fireEvent.press(screen.getByTestId('report-settings-close'));
    expect(screen.queryByTestId('report-settings')).toBeNull();
  });
  it('T-U1 the scrim tap (the sheet onClose) closes it; a Units press calls onUnits once with lightImpact, the same unit does nothing', () => {
    const onUnits = jest.fn();
    render(at({ units: 'imperial', onUnits }));
    fireEvent.press(screen.getByTestId('report-gear'));
    mockHaptic.length = 0;
    fireEvent.press(screen.getByTestId('report-units-imperial'));
    expect([onUnits.mock.calls, mockHaptic]).toEqual([[], []]);
    fireEvent.press(screen.getByTestId('report-units-metric'));
    expect([onUnits.mock.calls, mockHaptic]).toEqual([[['metric']], ['light']]);
    act(() => sheetOf().onClose());
    expect(screen.queryByTestId('report-settings')).toBeNull();
  });
  it('T-U1 the gear shows on loading, error and miss too (the bar is on every state), and the sheet opens there', () => {
    for (const lc of ['loading', 'error', 'miss'] as const) {
      const r = render(at({ view: null, lifecycle: lc }));
      fireEvent.press(screen.getByTestId('report-gear'));
      expect([lc, screen.getByTestId('report-settings') !== null]).toEqual([lc, true]);
      r.unmount();
    }
  });
  // task-578 P4 guard table (dated 2026-12-24; MF-165): the options sheet leaves in P7, so T-U2 no longer opens it: the settings sheet alone: Back closes it
  // and nothing else (the page stays). The lot-size sheet's order (the detail closes first, the settings sheet stays) is T-U2b below. Prior pin: the settings
  // sheet ahead of the options sheet opened from the bar address.
  it('T-U2 Android Back closes the settings sheet and leaves the page', () => {
    const handlers: Array<() => boolean> = [];
    const spy = jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_e, h) => { handlers.push(h as () => boolean); return { remove: jest.fn() } as never; });
    render(at());
    fireEvent.press(screen.getByTestId('report-gear'));
    let held = false;
    act(() => { held = handlers[handlers.length - 1]!(); });
    expect([held, screen.queryByTestId('report-settings') !== null, screen.queryByTestId('report-host') !== null]).toEqual([true, false, true]);
    spy.mockRestore();
  });
  // T-U2b output review round 1 review#7 (RR-1373 item 2: Escape is the web's key and not built on the phone; Android Back runs the chain): with a detail
  // sheet open, Back closes the detail and the settings sheet stays (the detailOpen branch of the Back chain).
  it('T-U2b with a detail sheet open Back closes the detail first and leaves the settings sheet open', () => {
    const handlers: Array<() => boolean> = [];
    const spy = jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_e, h) => { handlers.push(h as () => boolean); return { remove: jest.fn() } as never; });
    const v = view('page_v21');
    render(at({ view: { ...v, layout: { ...v.layout, details_view: 'sheet' } } as PageView }));
    fireEvent.press(screen.getByTestId('report-gear'));
    fireEvent.press(screen.getByTestId('report-o1-size-open'));
    expect(screen.getByTestId('report-o1-size-panel')).toBeTruthy();
    let held = false;
    act(() => { held = handlers[handlers.length - 1]!(); });
    expect([held, screen.queryByTestId('report-o1-size-panel') === null, screen.queryByTestId('report-settings') !== null]).toEqual([true, true, true]);
    spy.mockRestore();
  });
  // output review round 1 review#21 (grounder ruling G-R1-FOLD item 10): the Units segment's two buttons are radios with a checked state.
  it('T-U1b the Units segment buttons are radios: role radio, checked on the chosen unit', () => {
    render(at());
    fireEvent.press(screen.getByTestId('report-gear'));
    const a11y = (id: string) => [screen.getByTestId(id).props.accessibilityRole, screen.getByTestId(id).props.accessibilityState?.checked];
    expect([a11y('report-units-imperial'), a11y('report-units-metric')]).toEqual([['radio', true], ['radio', false]]);
  });
  it('T-U4 the slide is sheetSlideMs (300) with motion, and none (0, no mount animation) under Reduce Motion or while the read is unresolved', () => {
    const r = render(at({ motion: { on: false, settled: true } }));
    fireEvent.press(screen.getByTestId('report-gear'));
    expect([sheetOf().animationConfigs.duration, sheetOf().animateOnMount]).toEqual([300, true]);
    r.unmount();
    for (const m of [{ on: true, settled: true }, null]) {
      const q = render(at({ motion: m }));
      fireEvent.press(screen.getByTestId('report-gear'));
      expect([sheetOf().animationConfigs.duration, sheetOf().animateOnMount]).toEqual([0, false]);
      q.unmount();
    }
  });
  it('T-H6 (host half) with no onUnits the host keeps its own choice: the units prop is the start, a press switches it, nothing is written', () => {
    render(at({ units: 'metric' }));
    fireEvent.press(screen.getByTestId('report-gear'));
    // re-pin 2026-12-24 task-565 review#21 (G-R1-FOLD item 10): the segment buttons are radios with checked. Prior: { selected }.
    expect(screen.getByTestId('report-units-metric').props.accessibilityState).toEqual({ checked: true });
    fireEvent.press(screen.getByTestId('report-units-imperial'));
    // re-pin 2026-12-24 task-565 review#21 (G-R1-FOLD item 10): the segment buttons are radios with checked. Prior: { selected }.
    expect([screen.getByTestId('report-units-imperial').props.accessibilityState, screen.getByTestId('report-units-metric').props.accessibilityState]).toEqual([{ checked: true }, { checked: false }]);
  });
});

// task-565 C5 (plan 2 U1 to U5, 5.5, 5.6, 5.8; acceptance #12, #14, #15; the mock's bubble figOf, figsHTML, setBubble, openCostNote M:6318-6326, M:6640-6674,
// M:7267-7268). The bubble reads the shown option's own parts; the dash is the page's null mark (report-presentation.json states.null_value, emitted into the
// slice; grounder ruling G-C5-null-mark). page_option_hidden: the bubble is o2's, never the hidden o1's (grounder ruling G-C5-option-hidden).
describe('T-W the top bubble and the cost note (red: no bubble before C5)', () => {
  const textOf = (id: string): string => {
    const flat = (c: unknown): string => (Array.isArray(c) ? c.map(flat).join('') : typeof c === 'string' || typeof c === 'number' ? String(c) : '');
    return flat(screen.getByTestId(id, { includeHiddenElements: true }).props.children);
  };
  const only = (v: PageView, ids: string[]): PageView => ({ ...v, sections: v.sections.filter((s) => s.kind !== 'option' || ids.includes(s.id)) });
  const at = (props: Partial<React.ComponentProps<typeof ReportPageHost>> = {}) => (
    <ReportPageHost view={view('page_v21')} lifecycle="loading" content={CONTENT} onRetry={NOOP} onBack={NOOP} address="26 Hurlingham Cres, Toronto" {...props} />
  );
  const NULL_MARK = CONTENT['states.null_value'] as string;
  const LOADER_OPTIONS = ((rj('mobile/src/generated/surfaces/mobile_parcel_detail.json').loader as Array<{ option: string }>)).map((l) => l.option);
  beforeEach(() => { win(390, 844); mockHaptic.length = 0; });

  it('T-F1 (bubble part) the bubble sits round(10 k) under the card top, centred, the bubble width min(300, W - 60), radius 16', () => {
    render(at());
    const z = sizingAt(390, 844);
    expect(styleOf('report-bubble-box')).toEqual(expect.objectContaining({ position: 'absolute', top: 2 + z.bubble.top, alignItems: 'center' }));
    expect(styleOf('report-bubble')).toEqual(expect.objectContaining({ width: z.bubble.maxW, borderRadius: 16 }));
    expect([z.bubble.top, z.bubble.maxW]).toEqual([10, 300]);
  });
  it('T-W1 o1 shows 2,670 sq ft, then 248 m² after the Units switch; the labels are the screen keys; the title drops the roof word', () => {
    render(at());
    expect([textOf('report-bubble-title'), textOf('report-bubble-size'), textOf('report-bubble-size-unit')]).toEqual(['Detached House', '2,670', 'sq ft']);
    expect([textOf('report-bubble-size-label'), textOf('report-bubble-cost-label')]).toEqual(['Max build size', 'Total build cost']);
    fireEvent.press(screen.getByTestId('report-gear'));
    fireEvent.press(screen.getByTestId('report-units-metric'));
    expect([textOf('report-bubble-size'), textOf('report-bubble-size-unit')]).toEqual(['248', 'm²']);
  });
  it('T-W1 a renovation option reads its own size under the fixed label Max build size (its part label is Size)', () => {
    render(at({ view: only(view('page_renovation'), ['o7']) }));
    expect([textOf('report-bubble-title'), textOf('report-bubble-size'), textOf('report-bubble-size-label')]).toEqual(['Addition Back', '540', 'Max build size']);
  });
  it('T-W1 the metric loader rows read size.m2 through areaSplitOf with the m² word; a missing section, a dash or a pending summary row is pending', () => {
    const page = view('page_v21');
    const rows = storyRowsOf(page, 'm²') ?? [];
    const imperial = storyRowsOf(page) ?? [];
    expect(rows.length).toBe(imperial.length);
    LOADER_OPTIONS.forEach((o, i) => {
      const m2 = page.sections.find((s) => s.kind === 'option' && s.id === o)?.parts.find((p) => p.role === 'size.m2');
      const split = imperial[i]!.pending || m2 === undefined || m2.kind === 'pending' ? null : areaSplitOf(m2.text);
      expect([o, rows[i]]).toEqual([o, split === null ? { value: null, unit: null, pending: true } : { value: split.num, unit: 'm²', pending: false }]);
    });
    expect(rows.some((r) => !r.pending)).toBe(true);
    expect(rows.some((r) => r.pending)).toBe(true);
    expect(storyRowsOf(page, 'm²')?.find((_r, i) => LOADER_OPTIONS[i] === 'o1')).toEqual({ value: '248', unit: 'm²', pending: false });
  });
  it('T-W2 a pending size (o5) and a pending cost draw the null mark with no unit, spoken Not yet evaluated, and ONE Not yet evaluated line', () => {
    render(at({ view: only(view('page_v21'), ['o5']) }));
    expect([textOf('report-bubble-size-dash'), textOf('report-bubble-cost-dash')]).toEqual([NULL_MARK, NULL_MARK]);
    expect(screen.getByTestId('report-bubble-size-dash').props.accessibilityLabel).toBe('Not yet evaluated');
    expect([screen.queryByTestId('report-bubble-size-unit'), screen.getAllByTestId('report-bubble-nye').length, textOf('report-bubble-nye')]).toEqual([null, 1, 'Not yet evaluated']);
    expect(styleOf('report-bubble')).toEqual(expect.objectContaining({ paddingTop: 4, paddingBottom: 2 }));
  });
  it('T-W2 the page null mark as a value (o4, and the renovation o9) is the dash; a priced o1 has no line', () => {
    for (const [v, id] of [[only(view('page_v21'), ['o4']), 'o4'], [only(view('page_renovation'), ['o9']), 'o9']] as const) {
      const r = render(at({ view: v }));
      expect([id, textOf('report-bubble-size-dash'), screen.queryByTestId('report-bubble-size')]).toEqual([id, NULL_MARK, null]);
      r.unmount();
    }
    render(at({ view: view('page_v21') }));
    expect(screen.queryByTestId('report-bubble-size-dash')).toBeNull();
    expect(textOf('report-bubble-cost-dash')).toBe(NULL_MARK); // the cost is pending on every live option until task-277
  });
  it('T-W2b o4 is the dash in both units', () => {
    render(at({ view: only(view('page_v21'), ['o4']), units: 'metric' }));
    expect(textOf('report-bubble-size-dash')).toBe(NULL_MARK);
    fireEvent.press(screen.getByTestId('report-gear'));
    fireEvent.press(screen.getByTestId('report-units-imperial'));
    expect(textOf('report-bubble-size-dash')).toBe(NULL_MARK);
  });
  it('T-W3 the question screen reads Existing house with no figures and no heart', () => {
    const page = view('page_house_details_open');
    const b = bubbleOf(page, 'house_details', 'imperial', NULL_MARK);
    expect(b).toEqual({ option: 'house_details', none: true, title: '', size: null, cost: null });
    render(<SurfaceRenderer tree={bubbleProps({ option: 'house_details', none: true, sizeDash: true, costDash: true, metric: false, noteOpen: true }, { favourite: 'house_details', busy: false, unloaded: false } as HeartState) as SurfaceTree} content={CONTENT} data={{ contract: {}, derived: { shell: shellStylesOf(sizingAt(390, 844), 'q'), bubble: { title: '', size: null, cost: null } } }} actions={{} as SurfaceActions} />);
    expect(textOf('report-bubble-title')).toBe('Existing house');
    expect([screen.queryByTestId('report-bubble-figs'), screen.queryByTestId('report-bubble-heart'), screen.queryByTestId('report-bubble-nye'), screen.queryByTestId('report-cost-note')]).toEqual([null, null, null, null]);
  });
  // T-W2c output review round 1 review#8 (acceptance #14): a priced cost draws cost.value as sent, in imperial and in metric; T-W1c (review#18): metric draws
  // the server's size.m2 as sent (a figure no conversion of the sq ft text gives).
  const withPart = (role: string, text: string): PageView => { const v = view('page_v21'); return { ...v, sections: v.sections.map((s) => (s.kind !== 'option' || s.id !== 'o1' ? s : { ...s, parts: s.parts.map((p) => (p.role === role ? { ...p, kind: 'value', text } : p)) })) } as PageView; };
  it('T-W2c a priced cost draws cost.value as sent in both units', () => {
    render(at({ view: withPart('cost.value', '$1.78M') }));
    const before = textOf('report-bubble-cost');
    fireEvent.press(screen.getByTestId('report-gear'));
    fireEvent.press(screen.getByTestId('report-units-metric'));
    expect([before, textOf('report-bubble-cost')]).toEqual(['$1.78M', '$1.78M']);
  });
  it('T-W1c metric draws the server size.m2 as sent', () => {
    render(at({ view: withPart('size.m2', '123 m²') }));
    fireEvent.press(screen.getByTestId('report-gear'));
    fireEvent.press(screen.getByTestId('report-units-metric'));
    expect([textOf('report-bubble-size'), textOf('report-bubble-size-unit')]).toEqual(['123', 'm²']);
  });
  it('T-W4 the (i) opens the note 6 under the bubble (expanded), a second press closes it; Back closes the note before the settings sheet', () => {
    const handlers: Array<() => boolean> = [];
    const spy = jest.spyOn(BackHandler, 'addEventListener').mockImplementation((_e, h) => { handlers.push(h as () => boolean); return { remove: jest.fn() } as never; });
    render(at());
    const info = () => screen.getByTestId('report-cost-info');
    expect([info().props.accessibilityLabel, info().props.accessibilityState]).toEqual(['About the total build cost', expect.objectContaining({ expanded: false })]);
    fireEvent.press(info());
    expect([info().props.accessibilityState, styleOf('report-cost-note').marginTop]).toEqual([expect.objectContaining({ expanded: true }), 6]);
    expect(within(screen.getByTestId('report-cost-note')).getByText('The cost is an estimate.')).toBeTruthy(); // RR-1367 item 1
    fireEvent.press(info());
    expect(screen.queryByTestId('report-cost-note')).toBeNull();
    fireEvent.press(info());
    fireEvent.press(screen.getByTestId('report-gear'));
    act(() => { handlers[handlers.length - 1]!(); });
    expect([screen.queryByTestId('report-cost-note'), screen.getByTestId('report-settings') !== null]).toEqual([null, true]);
    act(() => { handlers[handlers.length - 1]!(); });
    expect(screen.queryByTestId('report-settings')).toBeNull();
    spy.mockRestore();
  });
  // T-W4c output review round 1 review#7 (grounder ruling G-R1-ESC; the mock's Escape, M:7042; acceptance #11, #23): where key events arrive (web), Escape
  // closes the cost note first, else the settings sheet; an open detail sheet ignores it; the panel step is task-578's. The listener goes on unmount, and a
  // platform without key events gets none.
  describe('T-W4c Escape (web)', () => {
    const P = Platform as { OS: string };
    const realOS = P.OS;
    const g = globalThis as { document?: unknown };
    const realDoc = g.document;
    let keys: Array<(e: { key: string }) => void> = [];
    let removed: unknown[] = [];
    const fakeDoc = (os: string) => {
      P.OS = os;
      keys = [];
      removed = [];
      g.document = { addEventListener: (t: string, h: (e: { key: string }) => void) => { if (t === 'keydown') keys.push(h); }, removeEventListener: (t: string, h: unknown) => { if (t === 'keydown') removed.push(h); } };
    };
    const key = (k: string) => { expect(['a keydown listener', keys.length > 0]).toEqual(['a keydown listener', true]); act(() => { keys[keys.length - 1]!({ key: k }); }); };
    afterEach(() => { P.OS = realOS; g.document = realDoc; });
    it('Escape closes the note, then the settings sheet; another key does nothing', () => {
      fakeDoc('web');
      render(at());
      fireEvent.press(screen.getByTestId('report-cost-info'));
      fireEvent.press(screen.getByTestId('report-gear'));
      key('Enter');
      expect([screen.queryByTestId('report-cost-note') !== null, screen.queryByTestId('report-settings') !== null]).toEqual([true, true]);
      key('Escape');
      expect([screen.queryByTestId('report-cost-note') !== null, screen.queryByTestId('report-settings') !== null]).toEqual([false, true]);
      key('Escape');
      expect(screen.queryByTestId('report-settings') !== null).toBe(false);
    });
    it('Escape is ignored while a detail sheet is open (the settings sheet and the detail stay)', () => {
      fakeDoc('web');
      const v = view('page_v21');
      render(at({ view: { ...v, layout: { ...v.layout, details_view: 'sheet' } } as PageView }));
      fireEvent.press(screen.getByTestId('report-gear'));
      fireEvent.press(screen.getByTestId('report-o1-size-open'));
      if (keys.length > 0) key('Escape');
      expect([screen.queryByTestId('report-o1-size-panel') !== null, screen.queryByTestId('report-settings') !== null]).toEqual([true, true]);
    });
    it('the keydown listener is removed on unmount', () => {
      fakeDoc('web');
      const r = render(at());
      fireEvent.press(screen.getByTestId('report-cost-info'));
      const h = keys[keys.length - 1];
      r.unmount();
      expect([h !== undefined, removed.includes(h)]).toEqual([true, true]);
    });
    it('a platform without key events (ios, android) adds no keydown listener', () => {
      for (const os of ['ios', 'android']) {
        fakeDoc(os);
        const r = render(at());
        fireEvent.press(screen.getByTestId('report-cost-info'));
        fireEvent.press(screen.getByTestId('report-gear'));
        expect([os, keys.length]).toEqual([os, 0]);
        r.unmount();
      }
    });
  });
  it('T-W4 an outside tap closes the note, and an option change closes it', () => {
    render(at());
    fireEvent.press(screen.getByTestId('report-cost-info'));
    fireEvent(screen.getByTestId('report-cost-note-away'), 'touchEnd');
    expect([screen.queryByTestId('report-cost-note'), screen.queryByTestId('report-cost-note-away')]).toEqual([null, null]);
    fireEvent.press(screen.getByTestId('report-cost-info'));
    screen.rerender(at({ view: rentFirst() }));
    expect(screen.queryByTestId('report-cost-note')).toBeNull();
  });
  it('T-W5 with motion on an option change rolls the size over the window by requestAnimationFrame, landing on the server text; unmount cancels it', () => {
    const frames: Array<(t: number) => void> = [];
    const raf = jest.spyOn(global, 'requestAnimationFrame').mockImplementation((cb) => { frames.push(cb as (t: number) => void); return frames.length; });
    const caf = jest.spyOn(global, 'cancelAnimationFrame').mockImplementation(NOOP);
    const motion = { on: false, settled: true };
    render(at({ motion }));
    expect(textOf('report-bubble-size')).toBe('2,670');
    screen.rerender(at({ motion, view: rentFirst() }));
    act(() => { frames[frames.length - 1]!(1000); });
    act(() => { frames[frames.length - 1]!(1450); });
    const mid = Number(textOf('report-bubble-size').replace(/,/g, ''));
    expect(mid).toBeGreaterThan(2670);
    expect(mid).toBeLessThan(4435);
    const before = frames.length;
    screen.unmount();
    expect(caf).toHaveBeenCalledWith(before);
    raf.mockRestore(); caf.mockRestore();
  });
  it('T-W5 the roll lands on the server text and stops; a new roll cancels the running one first', () => {
    const frames: Array<(t: number) => void> = [];
    const raf = jest.spyOn(global, 'requestAnimationFrame').mockImplementation((cb) => { frames.push(cb as (t: number) => void); return frames.length; });
    const caf = jest.spyOn(global, 'cancelAnimationFrame').mockImplementation(NOOP);
    const motion = { on: false, settled: true };
    render(at({ motion }));
    screen.rerender(at({ motion, view: rentFirst() }));
    act(() => { frames[frames.length - 1]!(0); });
    const running = frames.length;
    screen.rerender(at({ motion, view: view('page_v21') }));
    expect(caf).toHaveBeenCalledWith(running);
    act(() => { frames[frames.length - 1]!(0); });
    const n = frames.length;
    act(() => { frames[frames.length - 1]!(900); });
    expect([textOf('report-bubble-size'), frames.length]).toEqual(['2,670', n]);
    raf.mockRestore(); caf.mockRestore();
  });
  it('T-W5 under Reduce Motion (and while unresolved) no roll and no pop: the new figure at once', () => {
    for (const motion of [{ on: true, settled: true }, null]) {
      const raf = jest.spyOn(global, 'requestAnimationFrame');
      const la = jest.spyOn(LayoutAnimation, 'configureNext').mockImplementation(NOOP);
      const r = render(at({ motion }));
      r.rerender(at({ motion, view: rentFirst() }));
      expect([textOf('report-bubble-size'), raf.mock.calls.length, la.mock.calls.filter((c) => (c[0] as { create?: unknown }).create !== undefined).length]).toEqual(['4,435', 0, 0]);
      r.unmount(); raf.mockRestore(); la.mockRestore();
    }
  });
  // T-W5b output review round 1 review#9 (acceptance #21): the lot heart pop (popMs) and the toast fade (toastFadeMs) run with motion on and never under
  // Reduce Motion or while the read is unresolved.
  it('T-W5b the heart pop and the toast fade animate with motion on, and not under Reduce Motion or unresolved', () => {
    jest.useFakeTimers();
    const seen: Array<[string, number, number]> = [];
    for (const [name, motion] of [['on', { on: false, settled: true }], ['reduce', { on: true, settled: true }], ['unresolved', null]] as const) {
      const la = jest.spyOn(LayoutAnimation, 'configureNext').mockImplementation(NOOP);
      const tr = (tracked: boolean, toast: { kind: 'tracked'; key: string } | null) => ({ state: { tracked, busy: false }, onTrack: NOOP, toast, onToastDone: NOOP });
      const r = render(at({ motion, track: tr(false, null) }));
      r.rerender(at({ motion, track: tr(true, { kind: 'tracked', key: 'k1' }) }));
      act(() => { jest.advanceTimersByTime(4000); });
      const calls = la.mock.calls.map((c) => c[0] as { duration?: number; create?: unknown; delete?: unknown });
      seen.push([name, calls.filter((c) => c.create !== undefined && c.duration === 300).length, calls.filter((c) => c.delete !== undefined && c.duration === 220).length]);
      r.unmount(); la.mockRestore();
    }
    jest.useRealTimers();
    expect(seen).toEqual([['on', 1, 1], ['reduce', 0, 0], ['unresolved', 0, 0]]);
  });
  it('T-W6 the bubble steps down with k from the window and the text size: 360x667 and 360x600 at 100 % and 200 %, labels never under 10', () => {
    for (const [w, h, fs] of [[360, 667, 1], [360, 600, 1], [360, 667, 2], [360, 600, 2]] as const) {
      win(w, h, fs);
      const r = render(at());
      const z = sizingAt(w, h, null, fs);
      expect([w, h, fs, styleOf('report-bubble-title').fontSize, styleOf('report-bubble-size').fontSize, styleOf('report-bubble-size-label').fontSize]).toEqual([w, h, fs, z.bubble.title.size, z.bubble.fig.size, z.bubble.label.size]);
      expect(z.bubble.label.size).toBeGreaterThanOrEqual(10);
      r.unmount();
    }
    expect(sizingAt(360, 600).bubble.k).toBeLessThan(sizingAt(360, 667).bubble.k);
  });
  it('T-W7 the option heart sits beside the shown title on a tracked lot (selected for the saved option), absent on an untracked lot; a press writes nothing', () => {
    const onHeart = jest.fn();
    const r = render(at({ heart: { state: { favourite: 'o1', busy: false, unloaded: false } as HeartState, onHeart } }));
    const h = screen.getByTestId('report-bubble-heart');
    expect([h.props.accessibilityLabel, h.props.accessibilityState]).toEqual(['Saved option: Detached House', expect.objectContaining({ selected: true, disabled: true })]);
    fireEvent.press(h);
    expect(onHeart).not.toHaveBeenCalled();
    expect(screen.getAllByTestId('report-bubble-heart')).toHaveLength(1);
    r.unmount();
    render(at({ heart: null }));
    expect(screen.queryByTestId('report-bubble-heart')).toBeNull();
  });
  it('T-W8 page_option_hidden: the bubble is o2 (never the hidden o1); a page with no option section draws no bubble', () => {
    const r = render(at({ view: view('page_option_hidden') }));
    expect(textOf('report-bubble-title')).toBe('Detached House');
    expect(textOf('report-bubble-size')).toBe('2,885');
    r.unmount();
    render(at({ view: only(view('page_v21'), []) }));
    expect(screen.queryByTestId('report-bubble')).toBeNull();
  });
  it('T-W9 the title rule: o2 Detached House, o3 pitched Houseplex · 2–4 Units, o3 plain kept whole, o8 no roof word kept whole', () => {
    expect([bubbleTitleOf('Detached House · Flat Roof'), bubbleTitleOf('Houseplex · 2–4 Units · Pitched Roof'), bubbleTitleOf('Houseplex · 2–4 Units'), bubbleTitleOf('Houseplex · 6 Units'), bubbleTitleOf(' · Flat Roof')]).toEqual(['Detached House', 'Houseplex · 2–4 Units', 'Houseplex · 2–4 Units', 'Houseplex · 6 Units', ' · Flat Roof']);
    render(at({ view: only(view('page_v21'), ['o3']) }));
    expect(textOf('report-bubble-title')).toBe('Houseplex · 2–4 Units');
  });
});
