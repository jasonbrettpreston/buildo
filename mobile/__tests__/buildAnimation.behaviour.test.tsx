// SPEC LINK: docs/specs/03-mobile/98_mobile_testing_protocol.md (behaviour tests under mobile/__tests__),
//            docs/specs/03-mobile/99_mobile_state_architecture.md (animation is client-side and never gates),
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (the counter rests on the server's text), FE-54 (no blank failure)
//
// task-492 C2 (MF-111; PLAN-492-v1 section 4 C2 with folds F1, F3, F6, F17): the stage component BuildAnimation.tsx. BA1 the frame is cancelled on
// unmount; BA1b a throw inside the frame callback is logged and the stage draws nothing, with no failure card (F3); BA2 Reduce Motion requests no frame
// and draws the still cover with eight rows (RR-0668 Q7); BA2b Reduce Motion turning on after mount cancels the loop and draws the still cover (F1);
// BA3 the stage is one image with one label; BA4 the resting counter is the server's text verbatim (RR-0704 item 2); BA5 no frame in the background,
// t = now - mark on return; BA6 Not yet evaluated at a pending option's landing with the page in (RR-0669 A); BA7 every xml the stage draws comes from
// buildFrame, never from a prop (F6); BA8 no frame after the story's end, the cover drawn; BA9 five minutes in the background, the end frame on return.
require('react-native-css-interop/test');
import * as React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { AppState } from 'react-native';
import { act, configure, render, screen } from '@testing-library/react-native';
import { landAt, marks, turnStart } from '@/lib/buildScene';
import * as frameLib from '@/lib/buildFrame';
import { BuildAnimation, type BuildAnimationProps } from '@/components/surfaces/BuildAnimation';

jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View, useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }) };
});

// the drawing is hidden from the screen reader (BA3: the stage is one image), so the queries look inside hidden elements
configure({ defaultIncludeHiddenElements: true });
const { STORY_MS, T_FOLD } = marks();
const START = 1_800_000_000_000;
const OPTIONS = ['Detached House (Pitched Roof)', 'Detached House (Flat Roof)', 'Houseplex (4 Units)', 'House with a Secondary Suite', 'Garden Suite', 'Laneway Suite', 'Renovation (Rear Addition)', 'Houseplex (6 Units)']
  .map((title, i) => ({ label: `Option ${i + 1}`, title }));
const BYLAWS = { roll: [{ id: '10.20.30.10', title: 'Lot Area' }, { id: '150.8.60.20', title: 'Setbacks' }], settled: [{ id: '10.20.40.10', title: 'Height' }] };
const TEXTS = { title: 'The Building Possibilities Report', tm: '™', wordmark: 'MaxBLD', address: '306 Cranbrooke Ave', max: 'Max build:', finding: 'Finding the max build…', notEvaluated: 'Not yet evaluated' };
const ROWS = OPTIONS.map((_, i) => (i < 4 ? { value: '2,670', unit: 'sq ft', pending: false } : { value: null, unit: null, pending: true }));
const props = (over: Partial<BuildAnimationProps> = {}): BuildAnimationProps => ({ startAt: START, reduceMotion: false, options: OPTIONS, bylaws: BYLAWS, rows: ROWS, texts: TEXTS, a11yLabel: 'stage label', ...over });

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

describe('task-492 C2 BuildAnimation', () => {
  it('BA1 the frame is cancelled on unmount', () => {
    const r = render(<BuildAnimation {...props()} />);
    at(500);
    expect(raf).toHaveBeenCalled();
    r.unmount();
    expect(caf).toHaveBeenCalled();
  });

  it('BA1b a throw inside the frame callback is logged; the stage draws nothing and no failure card shows', () => {
    const err = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    jest.spyOn(frameLib, 'frameOf').mockImplementation(() => { throw new Error('planted'); });
    render(<BuildAnimation {...props()} />);
    at(500);
    expect(err).toHaveBeenCalledWith('[BuildAnimation]', 'planted');
    expect(screen.queryByTestId('build-animation')).toBeNull();
    expect(screen.queryByText('Something went wrong')).toBeNull();
    expect(screen.queryByText('planted')).toBeNull();
  });

  it('BA2 Reduce Motion requests no frame and draws the still cover with all eight rows', () => {
    render(<BuildAnimation {...props({ reduceMotion: true })} />);
    at(500);
    expect(raf).not.toHaveBeenCalled();
    expect(screen.getByTestId('build-cover')).toBeTruthy();
    expect(screen.getAllByTestId('build-cell')).toHaveLength(8);
    expect(screen.queryByTestId('build-label')).toBeNull();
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
    expect(stage.props.accessibilityLabel).toBe('stage label');
    expect(screen.getAllByLabelText('stage label')).toHaveLength(1);
  });

  it('BA4 the resting counter is the server text verbatim', () => {
    render(<BuildAnimation {...props()} />);
    at(turnStart(3) + landAt(3) - 200);
    expect(screen.getByText('Finding the max build…')).toBeTruthy();
    at(turnStart(3) + landAt(3) + 50);
    expect(screen.getByText('2,670')).toBeTruthy();
    expect(screen.queryByText('Finding the max build…')).toBeNull();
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

  it('BA6 a pending option reads Not yet evaluated at its landing with the page in', () => {
    render(<BuildAnimation {...props()} />);
    at(turnStart(5) + landAt(5) + 50);
    expect(screen.getByText('Garden Suite')).toBeTruthy();
    expect(screen.getByText(/Not yet evaluated/)).toBeTruthy();
  });

  it('BA7 every xml the stage draws comes from buildFrame, never from a prop (a planted prop goes red)', () => {
    const src = fs.readFileSync(path.resolve(__dirname, '../src/components/surfaces/BuildAnimation.tsx'), 'utf8');
    const allowed = /^(cityXmlOf\(\)|f\.model\.xml|markXmlOf\(\)|TICK_XML|thumbXmls\(\)\[i\] \?\? '')$/;
    const bad = (s: string): string[] => [...s.matchAll(/xml=\{([^}]*)\}/g)].map((m) => m[1] ?? '').filter((e) => !allowed.test(e));
    expect([...src.matchAll(/xml=\{/g)]).toHaveLength(5);
    expect(bad(src)).toEqual([]);
    expect(bad(src.replace('xml={TICK_XML}', 'xml={texts.title}'))).toEqual(['texts.title']);
  });

  it('BA8 no frame after the story ends; the cover is drawn', () => {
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

  it('BA9 five minutes in the background, then the end frame on return', () => {
    render(<BuildAnimation {...props({ rows: null })} />);
    at(1000);
    act(() => appStateHandler?.('background'));
    act(() => { jest.setSystemTime(START + 300_000); });
    act(() => appStateHandler?.('active'));
    at(300_010);
    expect(screen.getByTestId('build-cover')).toBeTruthy();
    expect(screen.getAllByText('Finding the max build…')).toHaveLength(8);
  });
});
