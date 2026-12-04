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
require('react-native-css-interop/test');
import * as React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { AppState } from 'react-native';
import { act, configure, render, screen } from '@testing-library/react-native';
import { BUILD_LIST, BUILD_OPTION_KEYS } from '@/constants/buildAnimation';
import { landAt, marks, turnStart } from '@/lib/buildScene';
import * as frameLib from '@/lib/buildFrame';
import { BuildAnimation, type BuildAnimationProps } from '@/components/surfaces/BuildAnimation';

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
const TEXTS = { title: 'The Building Possibilities Report', tm: '™', wordmark: 'MaxBLD', address: '306 Cranbrooke Ave', max: 'Max Build:', achieved: 'Achieved', unit: 'sq ft', loading: 'Loading…', notEvaluated: 'Not yet evaluated' };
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
