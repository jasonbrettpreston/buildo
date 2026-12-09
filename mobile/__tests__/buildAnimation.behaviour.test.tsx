// SPEC LINK: docs/specs/03-mobile/98_mobile_testing_protocol.md (behaviour tests under mobile/__tests__),
//            docs/specs/03-mobile/99_mobile_state_architecture.md (animation is client-side and never gates),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (the counter rests on the server's text), FE-54 (no blank failure)
//
// task-492 C2 (MF-111; PLAN-492-v1 section 4 C2 with folds F1, F3, F6, F17): the stage component BuildAnimation.tsx. BA1 the frame is cancelled on
// unmount; BA2b Reduce Motion turning on after mount cancels the loop and draws the still cover (F1); BA3 the stage is one image with one label;
// BA5 no frame in the background, t = now - mark on return; BA8 no frame after the story's end, the cover drawn.
// task-499 F (MF-114; PLAN-499-v4 section 6 F; the approved Mock 10, RR-0757): BA1b a throw in the frame calls onFailed once and draws nothing
// (RR-0769 (12)); BA2 Reduce Motion draws the still cover and the still list of 19 rows (RR-0771 B); BA4 the landed number is the server text with
// Achieved; BA6 a pending option lands on Achieved with no number; BA7 the xml sites; BA9 the cover reads Loading… while the page is out; BA10 the
// stage never draws a press (green at red); BA11 the list window under the stage holds only the fixed words (RR-0770); BA12 the MAXBLD mark at the
// bottom left with no second mark; BA13 no frame while the app is in the background at mount; BA14 the cover's house icon and address; BA15 one
// image node carries the label for the drawing and its list (RR-0771 A).
// task-510 C1 (MF-133; PLAN-510-v3b section D; RR-1017 "yes they shouldbe the same", RR-1018; Small Pages v8 and Mock 10, references never copied):
// the loading cover is the page's own cover tree. BA16 the fifteen cover keys are the page's classes by identity; BA16b the pending word takes the
// page's pending glance value class; BA17 the cover's nodes in the page's order, no heading; BA18 "Max build:" on its own line, the waiting words in
// the pending class; BA19 the scene box keeps its base box and holds the bottom-left mark while the stage grows; BA20 Reduce Motion: the stage is the
// cover plus 24 with every option, in the still scroll; BA21 the stage grows to the measured slot room and the cover is fitted whole at four phones;
// BA22 the cover's address is the page's once it is in, the stored match address before, no node when empty (the route parameter never).
require('react-native-css-interop/test');
import * as React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { AppState, StyleSheet } from 'react-native';
import { act, configure, fireEvent, render, screen, within } from '@testing-library/react-native';
import { BUILD_LIST, BUILD_OPTION_KEYS, BUILD_STAGE } from '@/constants/buildAnimation';
import { BUILD_STAGE_LAYOUT, REPORT_PAGE_LAYOUT, REPORT_PENDING } from '@/constants/reportPage';
import { REPORT_SLICE, reportProps, type CheckedView, type PageView, type PropsNode } from '@/components/surfaces/ReportBinding';
import { ReportPageHost, type StoryStage } from '@/components/surfaces/ReportPageHost';
import { landAt, marks, turnStart } from '@/lib/buildScene';
import * as frameLib from '@/lib/buildFrame';
import { BuildAnimation, type BuildAnimationProps } from '@/components/surfaces/BuildAnimation';

// task-510 BA22: the host's loading branch (no sheet drawn); the published mock has no __esModule flag (the reportPage.behaviour form)
jest.mock('@gorhom/bottom-sheet', () => ({ __esModule: true, ...jest.requireActual('@gorhom/bottom-sheet/mock') }));
jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View, useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }) };
});

// the drawing is hidden from the screen reader (BA15: the stage is one image), so the queries look inside hidden elements
configure({ defaultIncludeHiddenElements: true });
const { STORY_MS, T_FOLD } = marks();
const START = 1_800_000_000_000;
const OPTIONS = ['Detached House (Pitched Roof)', 'Detached House (Flat Roof)', 'Houseplex', 'House with a Secondary Suite', 'Garden Suite + Detached house', 'Laneway Suite', 'Renovation (Expand Envelope)', 'Houseplex (6 Units)']
  .map((title, i) => ({ label: `Option ${i + 1}`, title }));
const TEXTS = { title: 'The Building Possibilities Report', tm: '™', wordmark: 'MaxBLD', address: '306 Cranbrooke Ave', max: 'Max Build:', coverMax: 'Max build:', achieved: 'Achieved', unit: 'sq ft', loading: 'Loading…', notEvaluated: 'Not yet evaluated' };
const WORDS: frameLib.ListWords = {
  load: Object.fromEntries(BUILD_LIST.map((r) => [r.key, `Loading ${r.key}…`])),
  done: Object.fromEntries(BUILD_LIST.map((r) => [r.key, r.n !== undefined ? `{n} ${r.key}` : r.key])),
  count: '{k} of {total} · {name}', optionDone: 'Option {k} · {name}', checkOn: '{check}… {j} of {m}', checkDone: '{check} · {j} of {m}',
  checks: ['Height', 'Setbacks', 'Lot coverage', 'Building depth', 'Best build fit', '3D concepts', 'Blueprints'],
  names: OPTIONS.map((o) => o.title),
};
const ROWS = OPTIONS.map((_, i) => (i < 4 ? { value: '2,670', unit: 'sq ft', pending: false } : { value: null, unit: null, pending: true }));
const props = (over: Partial<BuildAnimationProps> = {}): BuildAnimationProps => ({ startAt: START, reduceMotion: false, options: OPTIONS, rows: ROWS, texts: TEXTS, words: WORDS, a11yLabel: 'Building your report', ...over });

let appStateHandler: ((s: string) => void) | null = null;
let raf: jest.SpyInstance;
let caf: jest.SpyInstance;
beforeEach(() => {
  jest.useFakeTimers();
  jest.setSystemTime(START);
  raf = jest.spyOn(global, 'requestAnimationFrame');
  caf = jest.spyOn(global, 'cancelAnimationFrame');
  jest.spyOn(AppState, 'addEventListener').mockImplementation(((_: string, h: (s: string) => void) => { appStateHandler = h; return { remove: jest.fn() }; }) as never);
});
afterEach(() => {
  jest.useRealTimers();
  jest.restoreAllMocks();
  appStateHandler = null;
});
/** Move the clock to story time t and let one frame run. */
const at = (t: number): void => { act(() => { jest.setSystemTime(START + t); jest.advanceTimersByTime(20); }); };

describe('task-492 C2 and task-499 F BuildAnimation', () => {
  it('BA1 the frame is cancelled on unmount', () => {
    const r = render(<BuildAnimation {...props()} />);
    at(500);
    expect(raf).toHaveBeenCalled();
    r.unmount();
    expect(caf).toHaveBeenCalled();
  });

  it('BA1b a throw inside the frame is logged and calls onFailed once; the stage draws nothing and no failure card shows', () => {
    const err = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    jest.spyOn(frameLib, 'frameOf').mockImplementation(() => { throw new Error('planted'); });
    const onFailed = jest.fn();
    render(<BuildAnimation {...props({ onFailed })} />);
    at(500);
    at(600);
    expect(err).toHaveBeenCalledWith('[BuildAnimation]', 'planted');
    expect(onFailed).toHaveBeenCalledTimes(1);
    expect(screen.queryByTestId('build-animation')).toBeNull();
    expect(screen.queryByText('planted')).toBeNull();
  });

  it('BA2 Reduce Motion requests no frame and draws the still cover with eight cells and the still list of 19 ticked rows', () => {
    render(<BuildAnimation {...props({ reduceMotion: true })} />);
    at(500);
    expect(raf).not.toHaveBeenCalled();
    expect(screen.getByTestId('build-cover')).toBeTruthy();
    expect(screen.getAllByTestId('build-cell')).toHaveLength(8);
    expect(screen.queryByTestId('build-label')).toBeNull();
    expect(screen.getByTestId('build-still-list')).toBeTruthy();
    expect(screen.getAllByTestId('build-list-row')).toHaveLength(19);
    expect(screen.queryByTestId('build-list')).toBeNull();
  });

  it('BA2b Reduce Motion turning on after mount cancels the loop and draws the still cover', () => {
    const r = render(<BuildAnimation {...props()} />);
    at(8000);
    expect(screen.getByTestId('build-label')).toBeTruthy();
    r.rerender(<BuildAnimation {...props({ reduceMotion: true })} />);
    expect(caf).toHaveBeenCalled();
    const calls = raf.mock.calls.length;
    at(9000);
    expect(raf.mock.calls.length).toBe(calls);
    expect(screen.getAllByTestId('build-cell')).toHaveLength(8);
  });

  it('BA3 the stage is one image with one label; the drawing inside is hidden from the screen reader', () => {
    render(<BuildAnimation {...props()} />);
    at(500);
    const stage = screen.getByTestId('build-animation');
    expect(stage.props.accessibilityRole).toBe('image');
    expect(screen.getAllByLabelText('Building your report')).toHaveLength(1);
  });

  it('BA4 the landed number is the server text verbatim, with Achieved', () => {
    render(<BuildAnimation {...props()} />);
    at(turnStart(3) + landAt(3) - 200);
    expect(screen.queryByText('Achieved')).toBeNull();
    at(turnStart(3) + landAt(3) + 50);
    expect(screen.getByText('2,670')).toBeTruthy();
    expect(screen.getByText('Achieved')).toBeTruthy();
    expect(screen.getByText('Max Build:')).toBeTruthy();
  });

  it('BA5 no frame is requested in the background; on return the frame draws at now - mark', () => {
    render(<BuildAnimation {...props()} />);
    at(500);
    act(() => appStateHandler?.('background'));
    const calls = raf.mock.calls.length;
    act(() => { jest.setSystemTime(START + turnStart(2) + 1500); jest.advanceTimersByTime(2000); });
    expect(raf.mock.calls.length).toBe(calls);
    act(() => appStateHandler?.('active'));
    at(turnStart(2) + 1600);
    expect(screen.getByText('Detached House (Flat Roof)')).toBeTruthy();
  });

  it('BA6 a pending option lands on Achieved with no number (the no-number form)', () => {
    render(<BuildAnimation {...props()} />);
    at(turnStart(5) + landAt(5) + 50);
    expect(screen.getByText('Garden Suite + Detached house')).toBeTruthy();
    expect(screen.getByText('Achieved')).toBeTruthy();
    expect(screen.queryByText('2,670')).toBeNull();
  });

  it('BA7 every xml the stage draws comes from buildFrame, never from a prop (a planted prop goes red)', () => {
    const src = fs.readFileSync(path.resolve(__dirname, '../src/components/surfaces/BuildAnimation.tsx'), 'utf8');
    const allowed = /^(cityXmlOf\(\)|f\.model\.xml|markXmlOf\(\)|TICK_XML|thumbXmls\(f\.cover\.thumbScale\)\[i\] \?\? '')$/; // task-499 lines re-pin: the pictures at the drawn scale (prior: thumbXmls())
    const bad = (s: string): string[] => [...s.matchAll(/xml=\{([^}]*)\}/g)].map((m) => m[1] ?? '').filter((e) => !allowed.test(e));
    expect([...src.matchAll(/xml=\{/g)]).toHaveLength(5);
    expect(bad(src)).toEqual([]);
    expect(bad(src.replace('xml={TICK_XML}', 'xml={texts.title}'))).toEqual(['texts.title']);
  });

  it('BA8 no frame after the story ends; the cover is drawn with the page\'s values', () => {
    render(<BuildAnimation {...props()} />);
    at(STORY_MS + 10);
    const calls = raf.mock.calls.length;
    act(() => { jest.advanceTimersByTime(1000); });
    expect(raf.mock.calls.length).toBe(calls);
    expect(screen.getByTestId('build-cover')).toBeTruthy();
    expect(screen.getAllByText('2,670')).toHaveLength(4);
    expect(screen.getAllByText('Not yet evaluated')).toHaveLength(4);
    expect(T_FOLD).toBeLessThan(STORY_MS);
  });

  it('BA9 five minutes in the background, then the end frame on return; the cover reads Loading… while the page is out', () => {
    render(<BuildAnimation {...props({ rows: null })} />);
    at(1000);
    act(() => appStateHandler?.('background'));
    act(() => { jest.setSystemTime(START + 300_000); });
    act(() => appStateHandler?.('active'));
    at(300_010);
    expect(screen.getByTestId('build-cover')).toBeTruthy();
    expect(screen.getAllByText('Loading…')).toHaveLength(8);
  });

  it('BA10 the stage never draws a press: View report is the host\'s', () => {
    render(<BuildAnimation {...props()} />);
    at(STORY_MS);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('BA11 the list window under the stage shows section one at 5 s from the fixed words only (RR-0770)', () => {
    render(<BuildAnimation {...props()} />);
    at(5000);
    expect(screen.getByTestId('build-list')).toBeTruthy();
    expect(screen.getByText('496,536 lots')).toBeTruthy();
    expect(screen.queryByText(/2,670/)).toBeNull();
  });

  it('BA12 the MAXBLD mark sits at the bottom left, BLD in its own text; no second mark', () => {
    render(<BuildAnimation {...props()} />);
    at(9000);
    expect(screen.getAllByTestId('build-wordmark')).toHaveLength(1);
    expect(screen.getByText('BLD')).toBeTruthy();
  });

  it('BA13 with the app in the background at mount no frame is requested until it is active', () => {
    const was = AppState.currentState;
    Object.defineProperty(AppState, 'currentState', { value: 'background', configurable: true });
    try {
      render(<BuildAnimation {...props()} />);
      at(500);
      expect(raf).not.toHaveBeenCalled();
      act(() => appStateHandler?.('active'));
      at(600);
      expect(raf).toHaveBeenCalled();
    } finally {
      Object.defineProperty(AppState, 'currentState', { value: was, configurable: true });
    }
  });

  it('BA14 the cover shows the house icon, the report name and the address', () => {
    render(<BuildAnimation {...props({ reduceMotion: true })} />);
    expect(screen.getByTestId('build-cover-mark')).toBeTruthy();
    expect(screen.getByText('306 Cranbrooke Ave')).toBeTruthy();
    expect(screen.getAllByText(/The Building Possibilities Report/).length).toBeGreaterThan(0);
  });

  it('BA15 one image node carries the label for the drawing and its list (RR-0771 A)', () => {
    render(<BuildAnimation {...props()} />);
    at(5000);
    const img = screen.getByTestId('build-animation');
    expect(img.props.accessibilityLabel).toBe('Building your report');
    expect(screen.getAllByRole('image')).toHaveLength(1);
    expect(screen.getByTestId('build-list')).toBeTruthy();
    expect(BUILD_OPTION_KEYS).toHaveLength(OPTIONS.length);
  });
});

// task-510 (MF-133): the loading cover is the page's cover tree (PLAN-510-v3b sections B, C and D).
const REPO = path.resolve(__dirname, '..', '..');
const fixture = (state: string): Record<string, unknown> => JSON.parse(fs.readFileSync(path.join(REPO, `src/tests/fixtures/report-page/props/${state}.mobile.json`), 'utf8')) as Record<string, unknown>;
const flat = (el: { props: { style?: unknown } }): Record<string, unknown> => (StyleSheet.flatten(el.props.style as never) ?? {}) as Record<string, unknown>;
const scaleOf = (el: { props: { style?: unknown } }): number => ((flat(el).transform as Record<string, number>[] | undefined) ?? []).reduce((a, t) => (t.scale === undefined ? a : t.scale), NaN);
const layout = (id: string, l: { x?: number; y?: number; width: number; height: number }): void => {
  act(() => { fireEvent(screen.getByTestId(id), 'layout', { nativeEvent: { layout: { x: 0, y: 0, ...l } } }); });
};
const kids = (id: string): string[] => React.Children.toArray(screen.getByTestId(id).props.children as React.ReactNode)
  .map((c) => (React.isValidElement(c) ? String((c.props as { testID?: string }).testID ?? '') : ''));
/** Every node of a props tree, depth first. */
const nodes = (n: PropsNode | unknown): PropsNode[] => {
  if (n === null || typeof n !== 'object' || !('component' in (n as object))) return [];
  const p = n as PropsNode;
  return [p, ...p.children.flatMap(nodes)];
};
const COVER_KEYS = ['cover', 'coverWordmark', 'coverWordmarkTail', 'coverHead', 'coverMark', 'title', 'titleTm', 'address', 'glanceList', 'glanceItem', 'glanceLabel', 'glanceTitle', 'glanceMax', 'glanceValueRow', 'glanceValue'] as const;

describe('task-510 the loading cover is the page cover (BA16-BA22)', () => {
  it('BA16 the fifteen cover keys are the page classes by identity (a 2-across cell, a written copy or the old small mark goes red)', () => {
    const stage = BUILD_STAGE_LAYOUT as unknown as Record<string, string>;
    const page = REPORT_PAGE_LAYOUT as unknown as Record<string, string>;
    expect(COVER_KEYS.filter((k) => stage[k] !== page[k])).toEqual([]);
    expect(stage.cellThumb).toBe('h-[56px] w-full overflow-hidden rounded-[10px] bg-report-sky');
    expect(Object.keys(stage)).not.toContain('cells');
    expect(Object.keys(stage)).not.toContain('cell');
  });

  it('BA16b the waiting word takes the page\'s pending glance value class (the page view with a pending option value)', () => {
    const v = JSON.parse(JSON.stringify(fixture('page_not_evaluated').view)) as PageView;
    const sum = v.sections.find((x) => x.kind === 'summary');
    const part = sum?.parts.find((x) => x.option === 'o2' && x.role === 'item.value');
    if (!part) throw new Error('no o2 value part');
    part.kind = 'pending';
    const tree = reportProps(v, { panel: {}, how: {} }, null).page;
    const cls = nodes(tree).find((n) => n.props.key === `${sum?.id}-o2-item.value`)?.props.className;
    expect(cls).toBe(`${REPORT_PAGE_LAYOUT.glanceValue} ${REPORT_PENDING}`);
    expect((BUILD_STAGE_LAYOUT as unknown as Record<string, string>).coverPending).toBe(cls);
  });

  it('BA17 the cover reads wordmark, title row (mark then title with the TM), address, then the eight options; no heading node', () => {
    render(<BuildAnimation {...props({ reduceMotion: true })} />);
    expect(kids('build-cover')).toEqual(['build-cover-wordmark', 'build-cover-head', 'build-cover-address', 'build-cover-list']);
    expect(kids('build-cover-head')).toEqual(['build-cover-mark', 'build-cover-title']);
    expect(within(screen.getByTestId('build-cover-title')).getByText('™')).toBeTruthy();
    expect(screen.getByTestId('build-cover-wordmark').props.children).toBeTruthy();
    expect(screen.queryByText(/options$/)).toBeNull();
    const cells = screen.getAllByTestId('build-cell');
    expect(cells).toHaveLength(8);
    expect(cells.map((c) => React.Children.toArray(c.props.children as React.ReactNode).map((k) => (React.isValidElement(k) ? String((k.props as { testID?: string }).testID ?? '') : '')))[0])
      .toEqual(['build-cell-thumb', 'build-cell-label', 'build-cell-title', 'build-cell-max', 'build-cell-value']);
    expect(screen.getAllByTestId('build-cell-title')[0]?.props.numberOfLines).toBe(2);
  });

  it('BA18 "Max build:" on its own line in every option; Loading… and Not yet evaluated in the pending class', () => {
    render(<BuildAnimation {...props({ reduceMotion: true })} />);
    expect(screen.getAllByText('Max build:')).toHaveLength(8);
    expect(screen.getAllByText('Not yet evaluated')).toHaveLength(4);
    expect(screen.getAllByTestId('build-cell-value')).toHaveLength(8);
    expect(screen.getAllByText('2,670')).toHaveLength(4);
    screen.unmount();
    render(<BuildAnimation {...props({ reduceMotion: true, rows: null })} />);
    expect(screen.getAllByText('Loading…')).toHaveLength(8);
  });

  it('BA19 the scene box keeps its base aspect at the top while the stage grows; the bottom-left mark is in it; the base box stays the frame size', () => {
    const real = frameLib.frameOf;
    const sizes: { w: number; h: number }[] = [];
    jest.spyOn(frameLib, 'frameOf').mockImplementation((t, card, size, ...rest) => { if (size) sizes.push(size); return real(t, card, size, ...rest); });
    render(<BuildAnimation {...props({ slotH: 695 })} />);
    layout('build-animation', { y: 103, width: 375, height: 700 });
    layout('build-scene', { width: 375, height: 461 });
    at(9000);
    expect(within(screen.getByTestId('build-scene')).getByTestId('build-wordmark')).toBeTruthy();
    at(STORY_MS);
    // the scene box: its own base aspect (a style) and anchored at the stage's top (its class; the test renderer does not resolve the class)
    expect(flat(screen.getByTestId('build-scene')).aspectRatio).toBe(frameLib.STAGE_ASPECT);
    expect(BUILD_STAGE_LAYOUT.scene.split(' ')).toEqual(expect.arrayContaining(['absolute', 'top-0', 'left-0', 'right-0']));
    expect(flat(screen.getByTestId('build-stage')).height).toBe(474);
    expect(sizes[sizes.length - 1]).toEqual({ w: 375, h: 461 });
  });

  it('BA20 Reduce Motion: the stage is the laid-out cover plus 24 with all eight options and their values, the still list under it, both in the still scroll', () => {
    render(<BuildAnimation {...props({ reduceMotion: true, slotH: 695 })} />);
    layout('build-animation', { y: 103, width: 375, height: 900 });
    layout('build-cover', { width: 343, height: 683 });
    expect(flat(screen.getByTestId('build-stage')).height).toBe(683 + 24);
    expect(scaleOf(screen.getByTestId('build-cover'))).toBe(1);
    const scroll = screen.getByTestId('build-still-scroll');
    expect(within(scroll).getAllByTestId('build-cell')).toHaveLength(8);
    expect(within(scroll).getAllByText('2,670')).toHaveLength(4);
    expect(within(scroll).getByTestId('build-still-list')).toBeTruthy();
    expect(flat(scroll).maxHeight).toBe(695 - 103 - BUILD_STAGE.endH);
  });

  it('BA21 the stage grows to the measured slot room (never below its base) and the cover is fitted whole at four phones', () => {
    const real = frameLib.frameOf;
    let last: frameLib.StageFrame | null = null;
    jest.spyOn(frameLib, 'frameOf').mockImplementation((...a) => { last = real(...a); return last; });
    const cases = [
      { w: 375, slotH: 695, rootY: 103, coverH: 683, stage: 474, fit: 0.66, end: true },
      { w: 375, slotH: 695, rootY: 103, coverH: 649, stage: 474, fit: 0.70, end: true },
      { w: 390, slotH: 727, rootY: 103, coverH: 683, stage: 506, fit: 0.71, end: true },
      { w: 375, slotH: 560, rootY: 76, coverH: 683, stage: 461, fit: 0.65, end: false },
      { w: 768, slotH: 917, rootY: 80, coverH: 683, stage: 944, fit: 1, end: false },
    ];
    for (const c of cases) {
      const base = (c.w * 440) / 358;
      const r = render(<BuildAnimation {...props({ slotH: c.slotH })} />);
      layout('build-animation', { y: c.rootY, width: c.w, height: 900 });
      layout('build-scene', { width: c.w, height: base });
      at(STORY_MS + 10);
      layout('build-cover', { width: Math.min(c.w, 430) - 32, height: c.coverH });
      at(STORY_MS + 20);
      const stageH = flat(screen.getByTestId('build-stage')).height as number;
      const fit = scaleOf(screen.getByTestId('build-cover'));
      expect([c.w, c.slotH, Math.round(stageH)]).toEqual([c.w, c.slotH, c.stage]);
      expect([c.w, c.coverH, Number(fit.toFixed(2))]).toEqual([c.w, c.coverH, c.fit]);
      expect(c.coverH * fit).toBeLessThanOrEqual(stageH - 20 + 0.01);
      const f = last as frameLib.StageFrame | null;
      expect(f).not.toBeNull();
      const tg = f?.cover.target ?? { x: -1, y: -1, scale: 0 };
      expect(tg.x > 0 && tg.x < c.w && tg.y > 0 && tg.y < stageH).toBe(true);
      expect(f?.cover.thumbScale).toBe(frameLib.coverPlaceOf(c.w, stageH, c.coverH).thumbScale);
      // the end area (ready line and View report) fits under the stage in the slot at 812 and 844; at 667 and on the tablet base stage it does not
      // (the known consequence of section F, pinned, not a pass condition)
      expect([c.w, c.slotH, stageH + BUILD_STAGE.endH <= c.slotH - c.rootY]).toEqual([c.w, c.slotH, c.end]);
      r.unmount();
    }
  });

  it('BA21b the room is the slot\'s, never the window\'s: with no slot measured the stage keeps its base box', () => {
    render(<BuildAnimation {...props()} />);
    layout('build-animation', { y: 103, width: 375, height: 900 });
    layout('build-scene', { width: 375, height: 461 });
    at(STORY_MS);
    expect(flat(screen.getByTestId('build-stage')).height).toBe(461);
  });

  it('BA22 the cover\'s address is the page\'s once it is in, the stored match address before it, never the route parameter; empty: no node', () => {
    const checked = fixture('ready').checked as CheckedView;
    const page = fixture('page_v21').view as PageView;
    const pageAddress = (page.sections.find((x) => x.kind === 'address')?.parts ?? []).map((x) => x.text).join('');
    const story = (over: Partial<StoryStage>): StoryStage => ({ key: 'k', startAt: START, reduceMotion: true, stage: true, stageFailed: false, page: null, address: 'Stored Match Address', onFailed: () => undefined, ...over });
    const host = (st: StoryStage) => render(
      <ReportPageHost view={null} lifecycle="loading" content={REPORT_SLICE.content} onRetry={() => undefined} onBack={() => undefined} screen="checking" checked={checked}
        address="Typed Route Param" story={st} />,
    );
    const r1 = host(story({}));
    expect(screen.getByTestId('build-cover-address').props.children).toBe('Stored Match Address');
    r1.unmount();
    const r2 = host(story({ page }));
    expect(screen.getByTestId('build-cover-address').props.children).toBe(pageAddress);
    r2.unmount();
    host(story({ address: null }));
    expect(screen.getByTestId('build-cover')).toBeTruthy();
    expect(screen.queryByTestId('build-cover-address')).toBeNull();
    // the page draws the same address text
    render(<ReportPageHost view={page} lifecycle="loading" content={REPORT_SLICE.content} onRetry={() => undefined} onBack={() => undefined} />);
    expect(screen.getAllByText(pageAddress).length).toBeGreaterThan(0);
  });
});
