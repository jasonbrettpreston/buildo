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
// task-550 (MF-137; light path, Spec 137 7.1; RR-1090, RR-1102, RR-1104, RR-1132; Mock 10 small-pages-v9/loading.html, a reference never copied): the
// stage set to Mock 10. BA23 the corner mark (:119); BA24 the top bubble (:120-125); BA25 the edges (:46, :52) and the still frame's width from the scene;
// BA26 the by-law card at the bottom in a white card (:135-143); BA27 the list rows, no shrinking text, 14 or 13 pt by the root width (:167, :303);
// BA28 the last screen: the grid, the title 18 pt on screen with the inline mark (:91, :350-358, :8769-8772), the card 340 wide. Re-pinned: BA16 (the
// loading cover keys are the plan's literals, six page references kept, REPORT_PAGE_LAYOUT's fifteen keys pinned at their values so the page cover
// cannot move; prior: the fifteen keys by identity), BA17 (the head holds the title with the mark inline, each item its picture and a text group;
// prior: the 54 px mark beside the title, five children per item), BA19, BA20, BA21 (the scene is the root less its 32 pt of padding and the room is
// less the list window's 16 pt gap; prior: the scene the root's width, the room slot - rootY - 118).
require('react-native-css-interop/test');
import * as React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { AppState, StyleSheet } from 'react-native';
import { act, configure, fireEvent, render, screen, within } from '@testing-library/react-native';
import { BUILD_LIST, BUILD_OPTION_KEYS, BUILD_STAGE, BUILD_TIMING } from '@/constants/buildAnimation';
// task-572: the intro, list and by-law timings the T7, T9 and T17 cases read
const BUILD_TIMING_INTRO = BUILD_TIMING.intro, BUILD_TIMING_LIST = BUILD_TIMING.list, BUILD_TIMING_FACT = BUILD_TIMING.factScroll, BUILD_TIMING_BYLAW_IN = BUILD_TIMING.bylaw.in;
import { BUILD_STAGE_LAYOUT, REPORT_PAGE_LAYOUT, REPORT_PENDING } from '@/constants/reportPage';
import { REPORT_SLICE, reportProps, type CheckedView, type PageView, type PropsNode } from '@/components/surfaces/ReportBinding';
import { ReportPageHost, type StoryStage } from '@/components/surfaces/ReportPageHost';
import { loaderEngine } from '@/lib/buildScene';
import { marks } from '@/lib/buildFrame';
import * as frameLib from '@/lib/buildFrame';
import { BuildAnimation, type BuildAnimationProps } from '@/components/surfaces/BuildAnimation';
// task-563 C2 (MF-151; PLAN-563-v4 P4): landings and turns from the one shared engine, the marks from the frame's thin layer
const { landAt, turnStart } = loaderEngine();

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

  // task-572 C3b re-pin (PLAN-572-v2 D3; mock v34 :7708-7712): the landed size row is the digits and unit only; prior: with Achieved and Max Build:
  it('BA4 the landed number is the server text verbatim, with its unit and no Achieved or Max Build', () => {
    render(<BuildAnimation {...props()} />);
    at(turnStart(3) + landAt(3) - 200);
    expect(screen.queryByText('Achieved')).toBeNull();
    at(turnStart(3) + landAt(3) + 50);
    expect(screen.getByText('2,670')).toBeTruthy();
    expect(screen.getByText('sq ft')).toBeTruthy();
    expect(screen.queryByText('Achieved')).toBeNull();
    expect(screen.queryByText('Max Build:')).toBeNull();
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

  // task-572 C3b re-pin (D3): a pending option lands on Not yet evaluated; prior: on Achieved with no number (the no-number form)
  it('BA6 a pending option lands on Not yet evaluated with no number', () => {
    render(<BuildAnimation {...props()} />);
    at(turnStart(5) + landAt(5) + 50);
    expect(screen.getByText('Garden Suite + Detached house')).toBeTruthy();
    expect(screen.getByText('Not yet evaluated')).toBeTruthy();
    expect(screen.queryByText('Achieved')).toBeNull();
    expect(screen.queryByText('2,670')).toBeNull();
  });

  it('BA7 every xml the stage draws comes from buildFrame, never from a prop (a planted prop goes red)', () => {
    const src = fs.readFileSync(path.resolve(__dirname, '../src/components/surfaces/BuildAnimation.tsx'), 'utf8');
    const allowed = /^(cityXmlOf\(\)|f\.model\.xml|markXmlOf\(\)|TICK_XML|thumbXmls\(f\.cover\.thumbScale\)\[i\] \?\? '')$/; // task-499 lines re-pin: the pictures at the drawn scale (prior: thumbXmls())
    const bad = (s: string): string[] => [...s.matchAll(/xml=\{([^}]*)\}/g)].map((m) => m[1] ?? '').filter((e) => !allowed.test(e));
    expect([...src.matchAll(/xml=\{/g)]).toHaveLength(6); // task-572 C3a re-pin: + the intro's brand mark (markXmlOf()); prior 5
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
  it('BA16 the loading cover keys are frame 11\'s literals; six page references kept; the page cover\'s fifteen keys unchanged (a page edit goes red)', () => {
    const stage = BUILD_STAGE_LAYOUT as unknown as Record<string, string>;
    const page = REPORT_PAGE_LAYOUT as unknown as Record<string, string>;
    // task-550: the six page references that still equal frame 11 (identity)
    for (const k of ['address', 'glanceLabel', 'glanceMax', 'glanceValueRow', 'glanceValue']) expect([k, stage[k]]).toEqual([k, page[k]]);
    expect(stage.coverPending).toBe(`${page.glanceValue} ${REPORT_PENDING}`);
    // the loading-only keys (PLAN-545-v1 Part C; Mock 10 :88-111, :350-358)
    expect({ loadCover: stage.loadCover, loadWordmark: stage.loadWordmark, loadHead: stage.loadHead, loadTitle: stage.loadTitle, loadMark: stage.loadMark,
      loadAddress: stage.loadAddress, loadGrid: stage.loadGrid, loadItem: stage.loadItem, loadText: stage.loadText, loadOptionTitle: stage.loadOptionTitle }).toEqual({
      loadCover: 'gap-[8px] rounded-[24px] bg-report-card px-[14px] pb-[16px] pt-[18px] shadow-report-card',
      loadWordmark: 'px-[4px] text-[16px] leading-[20px] font-extrabold tracking-[-0.48px] text-report-ink',
      loadHead: 'mt-[4px] px-[4px]',
      loadTitle: 'font-bold text-report-ink tracking-[-0.27px]',
      loadMark: '',
      loadAddress: `${page.address} px-[4px] pb-[8px]`,
      loadGrid: 'mt-[4px] flex-row flex-wrap justify-start gap-x-[8px] gap-y-[12px]',
      loadItem: 'w-[31.5%] gap-[4px] pb-[4px]',
      loadText: 'gap-[1px] px-[2px] pt-[2px]',
      loadOptionTitle: 'min-h-[32px] text-[12.5px] leading-[16px] font-semibold tracking-[-0.19px] text-report-ink',
    });
    // the old cover keys leave the stage table: no 54 px mark, no justify-between grid, no page title or wordmark sizes
    for (const k of ['cover', 'coverWordmark', 'coverWordmarkTail', 'coverHead', 'coverMark', 'title', 'titleTm', 'glanceList', 'glanceItem', 'glanceTitle']) expect(Object.keys(stage)).not.toContain(k);
    // task-572 C3a re-pin: the loader bubble label1's min-h-[54px] (mock bz1 :1807) is not the 54 px mark; prior /h-\[54px\]/ over every value
    expect(Object.values(stage).some((v) => /(?<!min-)h-\[54px\]/.test(v))).toBe(false);
    expect(stage.loadGrid).not.toMatch(/justify-between/);
    // REPORT_PAGE_LAYOUT's fifteen cover keys at their values (the report page's cover is not changed by this card)
    expect(Object.fromEntries(COVER_KEYS.map((k) => [k, page[k]]))).toEqual({
      cover: 'gap-[8px] rounded-[24px] bg-report-card px-[14px] pb-[16px] pt-[24px] shadow-report-card',
      coverWordmark: 'text-[24px] leading-[28px] font-bold text-report-ink',
      coverWordmarkTail: 'text-report-wordmark',
      coverHead: 'flex-row items-start gap-[10px]',
      coverMark: 'mt-[8px] h-[54px] w-[54px]',
      title: 'flex-1 text-[28px] leading-[34px] font-bold tracking-tight text-report-ink',
      titleTm: 'text-[28px] leading-[34px] font-bold text-report-ink',
      address: 'text-[17px] leading-[24px] font-medium text-report-muted',
      glanceList: 'flex-row flex-wrap justify-between gap-y-[12px]',
      glanceItem: 'w-[31.5%] gap-[2px]',
      glanceLabel: 'text-[13px] leading-[16px] font-semibold text-report-amber-ink',
      glanceTitle: 'min-h-[32px] text-[12px] leading-[16px] font-semibold text-report-ink',
      glanceMax: 'text-[13px] leading-[17px] font-normal text-report-soft',
      glanceValueRow: 'flex-row flex-wrap items-baseline gap-x-[4px]',
      glanceValue: 'text-[14px] leading-[18px] font-bold text-report-ink tabular-nums',
    });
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

  it('BA17 the cover reads wordmark, title row (the mark inline before the title, the TM), address, then the eight options; no heading node', () => {
    render(<BuildAnimation {...props({ reduceMotion: true })} />);
    expect(kids('build-cover')).toEqual(['build-cover-wordmark', 'build-cover-head', 'build-cover-address', 'build-cover-list']);
    // task-550 re-pin (RR-1132; Mock 10 :356-358): the 54 px mark leaves the head; the mark is the title's first child, inline before its first word
    expect(kids('build-cover-head')).toEqual(['build-cover-title']);
    expect(kids('build-cover-title')[0]).toBe('build-cover-mark');
    expect(within(screen.getByTestId('build-cover-title')).getByTestId('build-cover-mark')).toBeTruthy();
    expect(within(screen.getByTestId('build-cover-title')).getByText('™')).toBeTruthy();
    expect(screen.getByTestId('build-cover-wordmark').props.children).toBeTruthy();
    expect(screen.queryByText(/options$/)).toBeNull();
    const cells = screen.getAllByTestId('build-cell');
    expect(cells).toHaveLength(8);
    // task-550 re-pin (Mock 10 .rc-gi :93, .rc-gt :98): each item is its picture and a text group of label, title, max and value
    expect(cells.map((c) => React.Children.toArray(c.props.children as React.ReactNode).map((k) => (React.isValidElement(k) ? String((k.props as { testID?: string }).testID ?? '') : '')))[0])
      .toEqual(['build-cell-thumb', 'build-cell-text']);
    expect(React.Children.toArray(screen.getAllByTestId('build-cell-text')[0]?.props.children as React.ReactNode).map((k) => (React.isValidElement(k) ? String((k.props as { testID?: string }).testID ?? '') : '')))
      .toEqual(['build-cell-label', 'build-cell-title', 'build-cell-max', 'build-cell-value']);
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
    // task-550 re-pin: the scene is the root less its 32 pt of padding (343 at 375) and the room is less the list gap (695 - 103 - 16 - 118 = 458)
    render(<BuildAnimation {...props({ slotH: 695 })} />);
    layout('build-animation', { y: 103, width: 375, height: 700 });
    layout('build-scene', { width: 343, height: 421.56 });
    at(9000);
    expect(within(screen.getByTestId('build-scene')).getByTestId('build-wordmark')).toBeTruthy();
    at(STORY_MS);
    // the scene box: its own base aspect (a style) and anchored at the stage's top (its class; the test renderer does not resolve the class)
    expect(flat(screen.getByTestId('build-scene')).aspectRatio).toBe(frameLib.STAGE_ASPECT);
    expect(BUILD_STAGE_LAYOUT.scene.split(' ')).toEqual(expect.arrayContaining(['absolute', 'top-0', 'left-0', 'right-0']));
    // task-572 C3a re-pin: the room is less the band's row above the stage (BUILD_STAGE.band.h 28): 458 - 28 = 430; prior 458
    expect(flat(screen.getByTestId('build-stage')).height).toBe(458 - BUILD_STAGE.band.h);
    expect(sizes[sizes.length - 1]).toEqual({ w: 343, h: 421.56 });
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
    expect(flat(scroll).maxHeight).toBe(695 - 103 - BUILD_STAGE.listWin.gap - BUILD_STAGE.endH);
  });

  const FIT_REPIN = -1;
  it('BA21 the stage grows to the measured slot room (never below its base) and the cover is fitted whole at four phones', () => {
    const real = frameLib.frameOf;
    let last: frameLib.StageFrame | null = null;
    jest.spyOn(frameLib, 'frameOf').mockImplementation((...a) => { last = real(...a); return last; });
    // task-550 re-pin: the scene (the stage width) is the root less 32; the room is slot - rootY - 16 - 118 (prior stages 474, 474, 506, 461, 944 and
    // fits 0.66, 0.70, 0.71, 0.65, 1 with the scene at the root's width and no list gap)
    // task-572 C3a re-pin: the room is also less the band's row (28) where the room governs (prior stages 458, 458, 490 and fits 0.64, 0.67, 0.69)
    const cases = [
      { w: 375, slotH: 695, rootY: 103, coverH: 683, stage: 430, fit: 0.6, end: true },
      { w: 375, slotH: 695, rootY: 103, coverH: 649, stage: 430, fit: FIT_REPIN, end: true },
      { w: 390, slotH: 727, rootY: 103, coverH: 683, stage: 462, fit: FIT_REPIN, end: true },
      { w: 375, slotH: 560, rootY: 76, coverH: 683, stage: 422, fit: 0.59, end: false },
      { w: 768, slotH: 917, rootY: 80, coverH: 683, stage: 905, fit: 1, end: false },
    ];
    for (const c of cases) {
      const sw = c.w - 32, base = (sw * 440) / 358;
      const r = render(<BuildAnimation {...props({ slotH: c.slotH })} />);
      layout('build-animation', { y: c.rootY, width: c.w, height: 900 });
      layout('build-scene', { width: sw, height: base });
      at(STORY_MS + 10);
      layout('build-cover', { width: Math.min(sw, 340), height: c.coverH });
      at(STORY_MS + 20);
      const stageH = flat(screen.getByTestId('build-stage')).height as number;
      const fit = scaleOf(screen.getByTestId('build-cover'));
      expect([c.w, c.slotH, Math.round(stageH)]).toEqual([c.w, c.slotH, c.stage]);
      // task-572: the re-pinned rows' fit is the placement's own at the new stage (FIT_REPIN; the case is deleted with the cover at C4)
      const want = c.fit === FIT_REPIN ? Number(frameLib.coverPlaceOf(sw, c.stage, c.coverH).fit.toFixed(2)) : c.fit;
      expect([c.w, c.coverH, Number(fit.toFixed(2))]).toEqual([c.w, c.coverH, want]);
      expect(c.coverH * fit).toBeLessThanOrEqual(stageH - 20 + 0.01);
      const f = last as frameLib.StageFrame | null;
      expect(f).not.toBeNull();
      const tg = f?.cover.target ?? { x: -1, y: -1, scale: 0 };
      expect(tg.x > 0 && tg.x < sw && tg.y > 0 && tg.y < stageH).toBe(true);
      expect(f?.cover.thumbScale).toBe(frameLib.coverPlaceOf(sw, stageH, c.coverH).thumbScale);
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

// task-550 (MF-137; light path, Spec 137 7.1): the stage set to Mock 10 (small-pages-v9/loading.html; PLAN-545-v1 section 1.3 and Part C, loading parts).
const cls = (el: { props: { className?: unknown } }): string => String(el.props.className ?? '');
const L550 = BUILD_STAGE_LAYOUT as unknown as Record<string, string>;
/** The first story time the by-law card is fully in (from the frame, never typed). */
const bylawIn = (): number => { for (let t = 0; t < STORY_MS; t += 50) if (frameLib.frameOf(t).bylaw.opacity >= 0.99) return t; throw new Error('no by-law card'); };

describe('task-550 the loading stage to Mock 10 (BA23-BA28)', () => {
  it('BA23 the corner mark: 800 13/16 at -0.39 px in the ink, 14 from the bottom and 16 from the left; BLD 800 in the wordmark amber (Mock 10 :119)', () => {
    expect(L550.wordmark).toBe('absolute bottom-[14px] left-[16px] text-[13px] leading-[16px] font-extrabold tracking-[-0.39px] text-report-ink');
    expect(L550.wordmarkTail).toBe('font-extrabold text-report-wordmark');
    render(<BuildAnimation {...props()} />);
    at(9000);
    expect(cls(screen.getByTestId('build-wordmark'))).toBe(L550.wordmark);
    expect(BUILD_STAGE.cover.wordmark).toBe(0.88);
  });

  it('BA24 the top bubble: anchored 14 from the top and sides, a white box 300 wide at most; the option line not uppercase; the title two lines (Mock 10 :120-125)', () => {
    expect(L550.label).toBe('absolute top-[14px] left-[14px] right-[14px] items-start');
    // task-572 C3a re-pin (mock v34 bz1-bz3 :1806-1815): the box by size class, 292, 304 or 316 wide at most; the option line is the number badge; the
    // name on one line, its size a style (bubbleOf). Prior: labelText max-w-[300px], labelOption 12/16 not uppercase, labelTitle 18/24, two lines.
    expect([L550.label1, L550.label2, L550.label3].map((c) => /max-w-\[(\d+)px\]/.exec(c)?.[1])).toEqual(['292', '304', '316']);
    expect(L550.labelOption).toBeUndefined();
    expect(L550.labelTitle).toBe('flex-1 font-bold tracking-[-0.2px] text-report-ink');
    expect(L550.alert).toBe('items-start');
    expect(L550.label).not.toMatch(/bottom-/);
    render(<BuildAnimation {...props()} />);
    at(8000);
    const label = screen.getByTestId('build-label');
    expect(cls(label)).toBe(L550.label);
    expect(screen.getByTestId('build-label-title').props.numberOfLines).toBe(1); // task-572 re-pin: one line (RR-1198); prior 2
    expect(BUILD_STAGE.label.titleLines).toBe(1); // data, not a number in the binding (FE-05, report-no-maths)
    expect(cls(screen.getByTestId('build-label-box'))).toBe(L550[frameLib.bubbleOf(1334, 750).key]); // task-572 re-pin: the size class's box; prior labelText
  });

  it('BA25 the edges: the root 16 a side and 4 on top; the stage radius 22; the list 16 below the stage; the still card at the scene\'s width (Mock 10 :46, :52)', () => {
    expect(L550.root).toBe('w-full px-[16px] pt-[4px]');
    expect(L550.stage).toBe('relative w-full overflow-hidden rounded-[22px] bg-report-stage');
    expect(L550.listWin).toBe('mt-[16px] overflow-hidden rounded-[16px] border border-report-line bg-report-card px-[6px] py-[8px] shadow-report-small');
    render(<BuildAnimation {...props()} />);
    at(5000);
    expect(cls(screen.getByTestId('build-animation'))).toBe(L550.root);
    screen.unmount();
    // Reduce Motion: the stage width is the scene's measured width (343 at a 375 root), not the root's
    const still = jest.spyOn(frameLib, 'stillFrameOf');
    render(<BuildAnimation {...props({ reduceMotion: true })} />);
    layout('build-animation', { y: 103, width: 375, height: 900 });
    layout('build-scene', { width: 343, height: 421.56 });
    expect(still.mock.calls.some(([w]) => w === 343)).toBe(true);
    expect(still.mock.calls.some(([w]) => w === 375)).toBe(false);
    expect(flat(screen.getByTestId('build-cover')).width).toBe(340);
  });

  it('BA26 the by-law card: a white card at the bottom of the scene, 304 wide at most inside a 16 pt inset, no border; the id column 88 (Mock 10 :135-143)', () => {
    expect(L550.cardWrap).toBe('absolute left-[16px] right-[16px] bottom-[18px] items-center');
    expect(L550.card).toMatch(/\bw-full max-w-\[304px\] rounded-\[16px\] bg-report-card px-\[14px\] pt-\[14px\] pb-\[12px\] shadow-report-card\b/);
    expect(L550.card).not.toMatch(/\bborder\b|top-\[56px\]/);
    expect(L550.cardId).toBe('w-[88px] text-[13px] leading-[18px] font-medium text-report-soft tabular-nums');
    expect(L550.cardTitle).toBe('flex-1 text-[13px] leading-[18px] font-medium text-report-soft');
    render(<BuildAnimation {...props()} />);
    at(bylawIn());
    const card = screen.getByTestId('build-bylaw');
    expect(cls(card)).toBe(L550.card);
    expect(cls(screen.getByTestId('build-bylaw-wrap'))).toBe(L550.cardWrap);
    expect(within(screen.getByTestId('build-bylaw-wrap')).getByTestId('build-bylaw')).toBeTruthy();
  });

  it('BA27 the list rows: no shrinking text; 14/20 at -0.28 px above a 380 pt root, the 13/20 twins at 380 or less; rows 26 from the left (Mock 10 :167, :303)', () => {
    expect([L550.listText, L550.listTextOn]).toEqual(['flex-1 text-[14px] leading-[20px] font-normal tracking-[-0.28px] text-report-ink', 'flex-1 text-[14px] leading-[20px] font-normal tracking-[-0.28px] text-report-amber-ink']);
    expect([L550.listTextNarrow, L550.listTextOnNarrow]).toEqual(['flex-1 text-[13px] leading-[20px] font-normal tracking-[-0.26px] text-report-ink', 'flex-1 text-[13px] leading-[20px] font-normal tracking-[-0.26px] text-report-amber-ink']);
    for (const k of ['listRow', 'stillRow']) expect([k, L550[k]]).toEqual([k, expect.stringContaining('pl-[26px]')]);
    for (const k of ['listRowSub', 'stillRowSub']) expect([k, L550[k]]).toEqual([k, expect.stringContaining('pl-[56px]')]);
    for (const [w, text, on] of [[390, L550.listText, L550.listTextOn], [375, L550.listTextNarrow, L550.listTextOnNarrow], [360, L550.listTextNarrow, L550.listTextOnNarrow]] as const) {
      const r = render(<BuildAnimation {...props()} />);
      layout('build-animation', { y: 103, width: w, height: 900 });
      at(5000);
      const texts = screen.getAllByTestId('build-list-text');
      expect(texts.length).toBeGreaterThan(0);
      for (const t of texts) {
        expect(t.props.adjustsFontSizeToFit).toBeUndefined();
        expect([w, [text, on].includes(cls(t))]).toEqual([w, true]);
      }
      r.unmount();
    }
  });

  it('BA28 the last screen: three left-aligned columns; the title 18 pt on screen with the mark inline at 1 em; the card 340 wide at 390 and at 375', () => {
    for (const [w, slotH] of [[390, 727], [375, 695]] as const) {
      const sw = w - 32;
      const r = render(<BuildAnimation {...props({ slotH })} />);
      layout('build-animation', { y: 103, width: w, height: 900 });
      layout('build-scene', { width: sw, height: (sw * 440) / 358 });
      at(STORY_MS + 10);
      layout('build-cover', { width: 340, height: 640 });
      at(STORY_MS + 20);
      const cover = screen.getByTestId('build-cover');
      expect([w, flat(cover).width]).toEqual([w, 340]);
      expect(cls(cover)).toBe(L550.loadCover);
      expect(cls(screen.getByTestId('build-cover-list'))).toBe(L550.loadGrid);
      const fit = scaleOf(cover);
      const title = screen.getByTestId('build-cover-title');
      const size = flat(title).fontSize as number;
      expect([w, Math.abs(size * fit - 18) <= 0.5]).toEqual([w, true]);
      const mark = flat(screen.getByTestId('build-cover-mark'));
      expect([mark.width, mark.height]).toEqual([size, size]);
      expect(mark.marginRight as number).toBeCloseTo(size * 0.3, 1);
      r.unmount();
    }
  });
});

// task-564 (MF-152 C4; PLAN-564-v2 section 5 T18, durable: task-565 inherits it): no chip tree is mounted while the loading branch shows. The host returns
// the loading or ending tree before the chip mount, so a story page carrying counts in the checking, ready, holding or error screen draws no report-cats;
// with the view given, the row is present.
describe('task-564 T18 no chip tree while the loading branch shows', () => {
  const COUNTS = [
    { category: 'nb', word: 'New Build', count: 4, locked: false },
    { category: 'ren', word: 'Renovate Existing', count: 6, locked: true },
    { category: 'rent', word: 'Rental Build', count: 2, locked: false },
  ];
  it('view null with story.page carrying counts (checking, ready, holding, error) gives no report-cats; with view given it is present', () => {
    const checked = fixture('ready').checked as CheckedView;
    const page = { ...(fixture('page_v21').view as PageView), counts: COUNTS } as PageView;
    for (const scr of ['checking', 'ready', 'holding', 'error'] as const) {
      const st: StoryStage = { key: 'k', startAt: START, reduceMotion: true, stage: true, stageFailed: false, page, address: 'Stored Match Address', onFailed: () => undefined };
      const r = render(<ReportPageHost view={null} lifecycle="loading" content={REPORT_SLICE.content} onRetry={() => undefined} onBack={() => undefined} screen={scr} checked={checked} story={st} />);
      expect([scr, screen.queryByTestId('report-cats')]).toEqual([scr, null]);
      r.unmount();
    }
    render(<ReportPageHost view={page} lifecycle="loading" content={REPORT_SLICE.content} onRetry={() => undefined} onBack={() => undefined} />);
    expect(screen.getByTestId('report-cats')).toBeTruthy();
  });
});

// task-572 C3a (MF-159; PLAN-572-v2 section 5 T6, T7, T9, T17, T18, T42; the approved phone report mock v34, a reference never copied): the loader bubble by
// the window's size class, the starter, the list rows by phone height, the intro and the band, the working word's fit and the working words absent.
describe('task-572 the loader bubble, starter, list rows, intro, band and word (T6, T7, T9, T17, T18, T42)', () => {
  const { MapPin } = jest.requireActual('lucide-react-native') as { MapPin: unknown };
  const WD = jest.requireActual('react-native/Libraries/Utilities/useWindowDimensions') as { default: () => unknown };
  const win = (height: number, width = 390, fontScale = 1): void => { jest.spyOn(WD, 'default').mockReturnValue({ height, width, fontScale, scale: 3 }); };
  const TRADE = {
    pre: ['Finding the lot', 'Reading the by-laws', 'Measuring the lot', 'Measuring the house', 'Checking permits'],
    step: ['Checking zoning', 'Checking height', 'Checking setbacks', 'Checking coverage', 'Checking depth', 'Fitting the best build', 'Drawing the house', 'Drawing blueprints'],
    last: 'Finishing the model',
  };
  const T572 = { ...TEXTS, startUnit: 'by-laws', bandLot: 'The lot', bandLaws: 'The by-laws', barOptions: 'Options · {pct}% complete', intro1: 'Watch your lot become options.', intro2: 'Then tap to explore.' };
  const p572 = (over: Partial<BuildAnimationProps> = {}): BuildAnimationProps => props({ texts: T572, trade: TRADE, ...over });
  const E = loaderEngine();
  const name1 = E.turnStart(1) + frameLib.titleAt(1);
  const label1At = (): number => { for (let t = name1; t < name1 + 2000; t += 20) if (frameLib.frameOf(t).label) return t + 20; throw new Error('no label'); };

  it('T6 heights 700, 800 and 950 give label1, label2 and label3 with word fonts 12.5, 13 and 13.5; under 375 points the sizes x0.92 to the half point', () => {
    const tl = label1At();
    for (const [h, key, word, name] of [[700, 'label1', 12.5, 14], [800, 'label2', 13, 15.5], [950, 'label3', 13.5, 17]] as const) {
      win(h);
      const r = render(<BuildAnimation {...p572()} />);
      at(tl);
      expect([h, cls(screen.getByTestId('build-label-box'))]).toEqual([h, L550[key]]);
      expect([h, flat(screen.getByTestId('build-word-cur')).fontSize, flat(screen.getByTestId('build-label-title')).fontSize]).toEqual([h, word, name]);
      expect(cls(screen.getByTestId('build-word-cur'))).toBe(L550[`word${key.slice(-1)}`]);
      r.unmount();
    }
    win(800, 360);
    render(<BuildAnimation {...p572()} />);
    at(tl);
    // 13 x 0.92 = 11.96 -> 12; 15.5 x 0.92 = 14.26 -> 14.5 (SIZE.of's half-point rounding)
    expect([flat(screen.getByTestId('build-word-cur')).fontSize, flat(screen.getByTestId('build-label-title')).fontSize]).toEqual([12, 14.5]);
    expect(L550.word1).toMatch(/text-\[12\.5px\] leading-\[18px\]/);
    expect(L550.word3).toMatch(/text-\[13\.5px\] leading-\[19px\]/);
  });

  it('T7 before Option 1 the starter: the pin, the address, the count rolling to 4,356 by-laws; the address cut to one line and latched', () => {
    win(800);
    const r = render(<BuildAnimation {...p572()} />);
    at(BUILD_TIMING_INTRO.end - BUILD_TIMING_INTRO.labelLead - 60); // at() lets one frame run, up to 20 ms on
    expect(screen.queryByTestId('build-starter')).toBeNull();
    at(4000);
    const box = screen.getByTestId('build-starter');
    expect(within(box).UNSAFE_getAllByProps({ as: MapPin }).length).toBeGreaterThan(0);
    expect(screen.getByTestId('build-starter-address').props.children).toBe('306 Cranbrooke Ave');
    expect(screen.getByTestId('build-starter-address').props.numberOfLines).toBe(1);
    expect(screen.getByTestId('build-starter-address').props.ellipsizeMode).toBe('tail');
    expect(within(box).getByText('by-laws')).toBeTruthy();
    at(name1 - BUILD_TIMING_INTRO.countLead);
    expect(screen.getByTestId('build-starter-count').props.children).toBe('4,356');
    // the page's address arriving does not swap the starter's address
    r.rerender(<BuildAnimation {...p572({ texts: { ...T572, address: '306 Cranbrooke Avenue, Toronto, Ontario M5M 1L4' } })} />);
    at(name1 - 100);
    expect(screen.getByTestId('build-starter-address').props.children).toBe('306 Cranbrooke Ave');
    at(label1At());
    expect(screen.queryByTestId('build-starter')).toBeNull();
    r.unmount();
    // a long address at 320 wide and text scale 2 stays one line, cut
    win(700, 320, 2);
    render(<BuildAnimation {...p572({ texts: { ...T572, address: '1234 Long Street Name Boulevard West, Toronto, Ontario' } })} />);
    at(4000);
    expect([screen.getByTestId('build-starter-address').props.numberOfLines, screen.getByTestId('build-starter-address').props.ellipsizeMode]).toEqual([1, 'tail']);
  });

  it('T9 the list window holds 3 rows (102) or 2 (74), none below 700 with no throw; the newest row stays inside the window as it ticks', () => {
    for (const [h, fs0, n, H] of [[760, 1, 3, 102], [760, 1.5, 2, 74]] as const) {
      win(h, 390, fs0);
      const r = render(<BuildAnimation {...p572()} />);
      at(5000);
      expect([h, fs0, flat(screen.getByTestId('build-list')).height, flat(screen.getByTestId('build-list-clip')).height]).toEqual([h, fs0, H, n * BUILD_STAGE.listWin.rowH]);
      expect(L550.listClip).not.toMatch(/h-\[/);
      r.unmount();
      const keys = (t: number): string => frameLib.listAt(t, WORDS, false, n).map((x) => x.key).join();
      for (let t = 0; t <= BUILD_TIMING_LIST.end + BUILD_TIMING_LIST.beat; t += 100) {
        if (keys(t - BUILD_TIMING_FACT - 1) !== keys(t)) continue; // in motion only (as F24)
        const shown = frameLib.listAt(t, WORDS, false, n).filter((x) => x.opacity > 0.01);
        expect([n, t, shown.every((x) => x.y + BUILD_STAGE.listWin.rowH <= n * BUILD_STAGE.listWin.rowH + 0.01)]).toEqual([n, t, true]);
      }
    }
    win(650);
    const err = jest.spyOn(console, 'error');
    render(<BuildAnimation {...p572()} />);
    at(5000);
    expect(screen.queryByTestId('build-list')).toBeNull();
    expect(err).not.toHaveBeenCalled();
  });

  it('T17 the intro\'s lines fade in 140 ms apart and it is gone at 3,400; the band reads The lot, The by-laws, then Options with its percent', () => {
    win(800);
    render(<BuildAnimation {...p572()} />);
    at(0);
    const kids = (): number[] => [screen.getByTestId('build-intro-brand'), ...screen.getAllByTestId('build-intro-line')].map((e) => flat(e).opacity as number);
    expect(kids().every((o) => o < 0.3)).toBe(true); // the first frame runs up to 20 ms in
    expect(kids()[3]).toBe(0);
    expect(screen.getAllByTestId('build-intro-line').map((e) => e.props.children)).toEqual([T572.intro1, T572.intro2, 'Building your report']);
    at(BUILD_TIMING_INTRO.step + BUILD_TIMING_INTRO.in);
    expect(kids().slice(0, 2)).toEqual([1, 1]);
    at(BUILD_TIMING_INTRO.end);
    expect(screen.queryByTestId('build-intro')).toBeNull();
    expect(screen.getAllByTestId('build-band-seg').map((e) => flat(e).flex)).toEqual([1, 1, BUILD_STAGE.band.w]);
    at(BUILD_TIMING_INTRO.end - BUILD_TIMING_INTRO.labelLead);
    expect(screen.getByTestId('build-band-label').props.children).toBe('The lot');
    at(BUILD_TIMING_BYLAW_IN);
    expect(screen.getByTestId('build-band-label').props.children).toBe('The by-laws');
    at(name1 + 20);
    expect(screen.getByTestId('build-band-label').props.children).toMatch(/^Options · \d+% complete$/);
    at(frameLib.CLOSE_AT);
    expect(screen.getByTestId('build-band-label').props.children).toBe('Options · 100% complete'); // Complete is the closing's (C5)
    screen.unmount();
    render(<BuildAnimation {...p572({ reduceMotion: true })} />);
    expect([screen.queryByTestId('build-band'), screen.queryByTestId('build-intro')]).toEqual([null, null]);
  });

  it('T18 the word fits on one line: shrunk to word.minPx at text scale 1, cut with no shrink at text scale 2, at 320 and 430 for each class', () => {
    const tl = label1At();
    for (const w of [320, 430]) for (const h of [700, 800, 950]) for (const fsc of [1, 2]) {
      win(h, w, fsc);
      const r = render(<BuildAnimation {...p572()} />);
      at(tl);
      const cur = screen.getByTestId('build-word-cur');
      const size = flat(cur).fontSize as number;
      expect([w, h, fsc, cur.props.numberOfLines]).toEqual([w, h, fsc, 1]);
      if (fsc === 1) expect([cur.props.adjustsFontSizeToFit, cur.props.minimumFontScale]).toEqual([true, Number((10 / size).toFixed(2))]);
      else expect([cur.props.adjustsFontSizeToFit, cur.props.ellipsizeMode]).toEqual([undefined, 'tail']);
      r.unmount();
    }
  });

  it('T42 with the working words absent no word is drawn and nothing throws', () => {
    win(800);
    const err = jest.spyOn(console, 'error');
    const r = render(<BuildAnimation {...props({ texts: T572 })} />);
    at(label1At());
    expect(screen.queryByTestId('build-word')).toBeNull();
    r.unmount();
    render(<BuildAnimation {...p572({ trade: { pre: ['', '', '', '', ''], step: TRADE.step.map(() => ''), last: '' } })} />);
    at(4000);
    expect(screen.queryByTestId('build-word')).toBeNull();
    expect(screen.getByTestId('build-starter')).toBeTruthy();
    expect(err).not.toHaveBeenCalled();
  });
});

// task-572 C3b (MF-159; PLAN-572-v2 section 5 T36; mock v34 :8008 bubble 2 and :7708-7712): the size row as the mock.
describe('task-572 C3b the size row as the mock (T36)', () => {
  it('T36 after a landing: the digits, unit and word only, no Max Build, no tick, no Achieved; a row in after the landing reads Not yet evaluated, then its digits', () => {
    const r = render(<BuildAnimation {...props()} />);
    at(turnStart(3) + landAt(3) + 300);
    const box = screen.getByTestId('build-label-box');
    expect(within(box).getByText('2,670')).toBeTruthy();
    expect(within(box).getByText('sq ft')).toBeTruthy();
    for (const word of ['Max Build:', 'Achieved']) expect(within(box).queryByText(word)).toBeNull();
    expect(within(box).UNSAFE_queryAllByProps({ xml: frameLib.TICK_XML })).toHaveLength(0);
    r.unmount();
    // the page arrives after Option 2's landing: Not yet evaluated, then the late row's digits
    const k = 2, late = turnStart(k) + landAt(k) + 200;
    const r2 = render(<BuildAnimation {...props({ rows: null })} />);
    at(late - 100);
    expect(within(screen.getByTestId('build-label-box')).getByText('Not yet evaluated')).toBeTruthy();
    at(late);
    r2.rerender(<BuildAnimation {...props()} />);
    at(late + 60);
    expect(within(screen.getByTestId('build-label-box')).getByText('2,670')).toBeTruthy();
    expect(within(screen.getByTestId('build-label-box')).queryByText('Not yet evaluated')).toBeNull();
    // build.achieved and build.max stay in the slice, undrawn (D11)
    expect(REPORT_SLICE.content['build.achieved']).toBe('Achieved');
    expect(typeof REPORT_SLICE.content['build.max']).toBe('string');
  });
});
