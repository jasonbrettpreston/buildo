// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (Tracked Lots), docs/specs/03-mobile/98_mobile_testing_protocol.md (behaviour tests),
//            docs/specs/03-mobile/99_mobile_state_architecture.md §6.5 and §8.3 (the same render with isFetching true and false),
//            docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.36 (a row is a route), docs/specs/00_engineering_standards.md §1.1 (44 px targets).
//
// task-269 McApp card 3 (PLAN-269-v6 M2, M4, T6; RR-0536 :2766, RR-0538 :2775, RR-0539 :2780, RR-0542 :2795; D-9 a) · the Tracked Lots tab
// (mobile/app/(app)/parcel-tool/tracked.tsx), rendered with expo-router and the two tracked-lots hooks mocked: the row is one button that pushes the report
// route and ends with "View report" with the mark hidden from the screen reader; Manage hides View report and shows Remove; Remove calls DELETE once and
// shows "Removed <address>"; a failed remove keeps the row and shows the RR-0536 sentence; the no-address words; an unknown option id; Dismiss; "1 tracked
// lot"; the empty page's button; the same render with isFetching true and false in every state; Manage, Done, Dismiss and Remove 44 px high.
// Dated 2026-12-09 (task-531 C2, T4; RR-0974 option C, RR-0973, RR-0967, RR-0971 "and that's it"; the text above is kept as history): the row is the white
// report box: the report line, the address as a heading, the option line (Your favourite or Option 1), Max build, the nearby group; no View report, no
// Max CoA build; Manage shows plain rows with Remove; the failure sentence is curly ("We couldn’t remove").
require('react-native-css-interop/test');
import * as React from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react-native';

jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View, useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }) };
});
const mockRouter = { push: jest.fn(), navigate: jest.fn(), back: jest.fn(), replace: jest.fn() };
jest.mock('expo-router', () => ({ useRouter: () => mockRouter }));
type Read = { data?: unknown; status: string; fetchStatus: string; isFetching: boolean; refetch: jest.Mock };
let mockRead: Read;
const mockRemove = jest.fn();
jest.mock('@/hooks/useTrackedLots', () => ({ useTrackedLots: () => mockRead, useTrackedLotWrites: () => ({ remove: mockRemove, track: jest.fn() }) }));

const Tracked = require('../app/(app)/parcel-tool/tracked').default as React.ComponentType;
const fixture = require('./fixtures/tracked.situations.json') as { inputs: Record<string, { kind: string; list: unknown }> };
const listOf = (k: string) => fixture.inputs[k]!.list as { lots: Array<Record<string, unknown>>; count: number; jurisdiction: string | null };

const READS: Record<string, Omit<Read, 'refetch' | 'isFetching'>> = {
  lots: { data: listOf('lots'), status: 'success', fetchStatus: 'idle' },
  edge_rows: { data: listOf('edge_rows'), status: 'success', fetchStatus: 'idle' },
  empty: { data: listOf('empty'), status: 'success', fetchStatus: 'idle' },
  loading: { data: undefined, status: 'pending', fetchStatus: 'fetching' },
  error: { data: undefined, status: 'error', fetchStatus: 'idle' },
  offline: { data: undefined, status: 'pending', fetchStatus: 'paused' },
};
const use = (k: string, isFetching = false) => { mockRead = { ...READS[k]!, isFetching, refetch: jest.fn(async () => undefined) }; };

beforeEach(() => { mockRouter.push.mockClear(); mockRouter.navigate.mockClear(); mockRemove.mockReset(); use('lots'); });

/** The host's 44 or 48 px floor: NativeWind keeps the class on the host in jest (no style is computed), so the class token is what is checked. */
const minHeight = (id: string): number => Number(/(?:^|\s)min-h-\[(\d+)px\]/.exec(String(screen.getByTestId(id).props.className ?? ''))?.[1] ?? 0);
const textOf = (v: unknown): string => (Array.isArray(v) ? v.map(textOf).join('') : typeof v === 'string' ? v : '');
/** task-531: the full text of a host Text with nested Text children (a value drawn in its own Text, frame .m b), read from the rendered instances. */
const full = (n: { children: unknown[] }): string => n.children.map((c) => (typeof c === 'string' ? c : full(c as { children: unknown[] }))).join('');
/** The outermost host Text nodes under a row, in tree order (a nested value Text is read through its parent). */
const hostTexts = (root: { findAll: (p: (n: { type: unknown; parent: { type: unknown } | null }) => boolean) => unknown[] }): Array<{ children: unknown[] }> =>
  root.findAll((n) => n.type === 'Text' && n.parent?.type !== 'Text') as Array<{ children: unknown[] }>;
const manage = () => fireEvent.press(screen.getByTestId('parcel-tracked-manage'));

describe('the Tracked Lots tab (T6)', () => {
  it('a row is one button that pushes the report route (fe.36)', () => {
    render(<Tracked />);
    fireEvent.press(screen.getByTestId('parcel-tracked-row-1'));
    expect(mockRouter.push).toHaveBeenCalledWith('/(app)/parcel-tool/P-17');
  });
  it('the row reads the report line, the address as a heading, then the lines in order, and no View report; the mark is hidden from the screen reader', () => {
    render(<Tracked />);
    const row = within(screen.getByTestId('parcel-tracked-row-0'));
    expect(textOf(row.getByRole('header').props.children)).toBe('48 Larchmere Avenue');
    const order = ['The Building Possibilities Report™', '48 Larchmere Avenue', 'Your favourite: Detached House · Pitched Roof', 'Max build 2,670 sq ft · 248 m²', 'Latest nearby CoA approval', '42 Larchmere Ave · 14 Oct 2026'];
    const read = (want: string[]): void => expect(hostTexts(screen.getByTestId('parcel-tracked-row-0')).map(full).filter((t) => want.includes(t))).toEqual(want);
    read(order);
    // plant twin (task-531 route ruling R531 item 2 (i)): the same reader against a wrong text (the retired Largest option line) must fail
    expect(() => read(order.map((t) => (t.startsWith('Your favourite') ? 'Largest option: Detached House · Pitched Roof' : t)))).toThrow();
    // task-552 (MF-139; RR-1178): any View report control is refused by pattern (the button now reads View interactive report); prior literal 'View report'.
    const VIEW_REPORT = /\bview\b.*\breport\b/i;
    for (const w of ['View report', 'View interactive report']) expect(w).toMatch(VIEW_REPORT); // planted twin: the pattern catches both texts
    expect(row.queryByText(VIEW_REPORT)).toBeNull();
    expect(row.queryByText(/Max CoA build|Largest option/)).toBeNull();
    expect(within(screen.getByTestId('parcel-tracked-row-1')).getByText('Option 1 · Detached House · Pitched Roof')).toBeTruthy();
    const hidden = screen.getByTestId('parcel-tracked-row-0').findAll((n: { props: Record<string, unknown> }) => n.props.accessibilityElementsHidden === true && n.props.importantForAccessibility === 'no-hide-descendants');
    expect(hidden.length).toBeGreaterThan(0);
  });
  it('focus order: Manage, then the rows in order', () => {
    render(<Tracked />);
    const ids = screen.getAllByRole('button').map((b) => b.props.testID);
    expect(ids.slice(0, 4)).toEqual(['parcel-tracked-manage', 'parcel-tracked-row-0', 'parcel-tracked-row-1', 'parcel-tracked-row-2']);
  });
  it('Manage hides the report line and the rows as links, shows Done and Remove; Done goes back', () => {
    render(<Tracked />);
    manage();
    expect(screen.queryByText('The Building Possibilities Report™')).toBeNull();
    expect(screen.getByText('Done')).toBeTruthy();
    // the visible word Remove is hidden from the screen reader (the button's label is Remove <address>), so the buttons are counted
    expect(['parcel-tracked-remove-0', 'parcel-tracked-remove-1', 'parcel-tracked-remove-2'].map((id) => !!screen.queryByTestId(id))).toEqual([true, true, true]);
    fireEvent.press(screen.getByTestId('parcel-tracked-manage'));
    expect(screen.getAllByText('The Building Possibilities Report™').length).toBe(3);
    // task-552 (MF-139; RR-1178): by pattern, prior literal 'View report'; planted twin as above.
    for (const w of ['View report', 'View interactive report']) expect(w).toMatch(/\bview\b.*\breport\b/i);
    expect(screen.queryByText(/\bview\b.*\breport\b/i)).toBeNull();
  });
  it('Remove calls DELETE once for the lot and shows "Removed <address>"; Dismiss clears it', async () => {
    mockRemove.mockResolvedValue(undefined);
    render(<Tracked />);
    manage();
    await act(async () => { fireEvent.press(screen.getByTestId('parcel-tracked-remove-0')); });
    expect(mockRemove.mock.calls).toEqual([['P-48']]);
    expect(screen.getByText('Removed 48 Larchmere Avenue')).toBeTruthy();
    fireEvent.press(screen.getByTestId('parcel-tracked-dismiss'));
    expect(screen.queryByTestId('parcel-tracked-notice')).toBeNull();
  });
  it('a second press while a remove runs sends nothing more', async () => {
    let done: () => void = () => undefined;
    mockRemove.mockImplementation(() => new Promise<void>((r) => { done = r; }));
    render(<Tracked />);
    manage();
    fireEvent.press(screen.getByTestId('parcel-tracked-remove-0'));
    fireEvent.press(screen.getByTestId('parcel-tracked-remove-1'));
    await act(async () => { done(); });
    expect(mockRemove.mock.calls).toEqual([['P-48']]);
  });
  it('a failed remove keeps the row and shows the RR-0536 sentence', async () => {
    mockRemove.mockRejectedValue(new Error('500'));
    render(<Tracked />);
    manage();
    await act(async () => { fireEvent.press(screen.getByTestId('parcel-tracked-remove-0')); });
    expect(screen.getByText('We couldn’t remove 48 Larchmere Avenue. Try again.')).toBeTruthy();
    expect(screen.getByText('48 Larchmere Avenue')).toBeTruthy();
  });
  it('a lot with no address: "Remove Address not published", "Removed Address not published", and the failure sentence with it', async () => {
    use('edge_rows');
    mockRemove.mockResolvedValueOnce(undefined).mockRejectedValueOnce(new Error('500'));
    render(<Tracked />);
    manage();
    expect(screen.getByTestId('parcel-tracked-remove-2').props.accessibilityLabel).toBe('Remove Address not published');
    await act(async () => { fireEvent.press(screen.getByTestId('parcel-tracked-remove-2')); });
    expect(screen.getByText('Removed Address not published')).toBeTruthy();
    await act(async () => { fireEvent.press(screen.getByTestId('parcel-tracked-remove-2')); });
    expect(screen.getByText('We couldn’t remove Address not published. Try again.')).toBeTruthy();
  });
  it('an option id with no content name shows Not yet evaluated and no option line', () => {
    const one = listOf('lots');
    // task-138 (MF-141 C1, dated 2026-12-20; plan 3.8): o9 is now Addition Back/Up, a named option, so the unknown option is o14; prior id 'o9'.
    mockRead = { ...READS.lots!, data: { ...one, lots: [{ ...one.lots[0], optionId: 'o14' }], count: 1 }, isFetching: false, refetch: jest.fn() };
    render(<Tracked />);
    expect(screen.getByText('Max build Not yet evaluated')).toBeTruthy();
    expect(screen.queryByText(/Largest option|Your favourite|Option 1 ·/)).toBeNull();
    expect(screen.getByText('1 tracked lot · Toronto, ON')).toBeTruthy();
  });
  it('the empty page: Search an address goes to the Lookup tab with navigate, not push (fe.51)', () => {
    use('empty');
    render(<Tracked />);
    expect(screen.getByText('No tracked lots yet')).toBeTruthy();
    fireEvent.press(screen.getByTestId('parcel-tracked-search'));
    expect(mockRouter.navigate).toHaveBeenCalledWith('/(app)/parcel-tool');
    expect(mockRouter.push).not.toHaveBeenCalled();
  });
  it('error: the line and Try again (refetch once); offline: the offline line', () => {
    use('error');
    render(<Tracked />);
    expect(screen.getByText('We couldn’t load your tracked lots.')).toBeTruthy();
    fireEvent.press(screen.getByTestId('parcel-tracked-retry'));
    expect(mockRead.refetch).toHaveBeenCalledTimes(1);
    use('offline');
    render(<Tracked />);
    expect(screen.getByText('You’re offline. Tracked Lots will load when you reconnect.')).toBeTruthy();
  });
  it('every state renders the same with isFetching true and false (Spec 99 §8.3)', () => {
    for (const k of Object.keys(READS)) {
      use(k, false);
      const a = JSON.stringify(render(<Tracked />).toJSON());
      use(k, true);
      const b = JSON.stringify(render(<Tracked />).toJSON());
      expect([k, a === b]).toEqual([k, true]);
    }
  });
  it('Manage, Done, Dismiss and Remove are at least 44 px high', async () => {
    mockRemove.mockResolvedValue(undefined);
    render(<Tracked />);
    expect(minHeight('parcel-tracked-manage')).toBeGreaterThanOrEqual(44);
    manage();
    expect(minHeight('parcel-tracked-manage')).toBeGreaterThanOrEqual(44);
    expect(minHeight('parcel-tracked-remove-0')).toBeGreaterThanOrEqual(44);
    await act(async () => { fireEvent.press(screen.getByTestId('parcel-tracked-remove-0')); });
    expect(minHeight('parcel-tracked-dismiss')).toBeGreaterThanOrEqual(44);
  });
});
