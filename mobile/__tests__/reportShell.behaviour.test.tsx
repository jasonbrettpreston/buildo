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
import { AccessibilityInfo, LayoutAnimation, StyleSheet } from 'react-native';
import { act, fireEvent, render, screen, within } from '@testing-library/react-native';
import { ReportPageHost } from '@/components/surfaces/ReportPageHost';
import { LIFECYCLE_CONTENT_KEYS, type PageView } from '@/components/surfaces/ReportBinding';
import { reportSizing, type Size } from '@/lib/reportSizing';

jest.mock('@sentry/react-native', () => ({ captureException: jest.fn(), addBreadcrumb: jest.fn() }));
jest.mock('@/lib/apiClient', () => ({ fetchWithAuth: jest.fn() }));
jest.mock('@/store/authStore', () => ({ useAuthStore: (sel: (s: unknown) => unknown) => sel({ accessToken: 't' }) }));
jest.mock('@gorhom/bottom-sheet', () => ({ __esModule: true, ...jest.requireActual('@gorhom/bottom-sheet/mock') }));
let mockWin = { width: 390, height: 844, fontScale: 1, scale: 3 };
jest.mock('react-native/Libraries/Utilities/useWindowDimensions', () => ({ __esModule: true, default: () => mockWin }));

type Json = Record<string, unknown>;
const REPO = path.resolve(__dirname, '..', '..');
const rj = (p: string): Json => JSON.parse(fs.readFileSync(path.join(REPO, p), 'utf8'));
const view = (state: string): PageView => rj(`src/tests/fixtures/report-page/props/${state}.mobile.json`).view as PageView;
const lifecycle = ((rj('scripts/surfaces/_schema/report-presentation.json').states as Json).lifecycle) as Record<string, string>;
const CONTENT: Record<string, string> = {
  ...Object.fromEntries(LIFECYCLE_CONTENT_KEYS.map((k) => [k, lifecycle[k.split('.')[2] as string] as string])),
  ...(rj('scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json') as Record<string, string>),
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
  const run = async (read: () => Promise<boolean>): Promise<jest.SpyInstance> => {
    motion = read;
    const spy = jest.spyOn(LayoutAnimation, 'configureNext').mockImplementation(NOOP);
    const r = render(host(view('page_v21')));
    await settle();
    r.rerender(host(rentFirst()));
    return spy;
  };
  it('unresolved: no LayoutAnimation on a category change', async () => { expect((await run(() => new Promise<boolean>(NOOP))).mock.calls).toEqual([]); });
  it('on: no LayoutAnimation on a category change', async () => { expect((await run(() => Promise.resolve(true))).mock.calls).toEqual([]); });
  it('settled and off: one LayoutAnimation over cardEaseMs, and the card takes the rental height', async () => {
    const spy = await run(() => Promise.resolve(false));
    expect(spy.mock.calls.map((c) => (c[0] as { duration: number }).duration)).toEqual([300]);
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
