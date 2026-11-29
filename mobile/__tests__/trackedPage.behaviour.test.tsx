// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (Tracked Lots), docs/specs/03-mobile/98_mobile_testing_protocol.md (behaviour tests),
//            docs/specs/03-mobile/99_mobile_state_architecture.md §6.5 and §8.3 (the same render with isFetching true and false),
//            docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.36 (a row is a route), docs/specs/00_engineering_standards.md §1.1 (44 px targets).
//
// task-269 McApp card 3 (PLAN-269-v6 M2, M4, T6; RR-0536 :2766, RR-0538 :2775, RR-0539 :2780, RR-0542 :2795; D-9 a) · the Tracked Lots tab
// (mobile/app/(app)/parcel-tool/tracked.tsx), rendered with expo-router and the two tracked-lots hooks mocked: the row is one button that pushes the report
// route and ends with "View report" with the mark hidden from the screen reader; Manage hides View report and shows Remove; Remove calls DELETE once and
// shows "Removed <address>"; a failed remove keeps the row and shows the RR-0536 sentence; the no-address words; an unknown option id; Dismiss; "1 tracked
// lot"; the empty page's button; the same render with isFetching true and false in every state; Manage, Done, Dismiss and Remove 44 px high.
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
const manage = () => fireEvent.press(screen.getByTestId('parcel-tracked-manage'));

describe('the Tracked Lots tab (T6)', () => {
  it('a row is one button that pushes the report route (fe.36)', () => {
    render(<Tracked />);
    fireEvent.press(screen.getByTestId('parcel-tracked-row-1'));
    expect(mockRouter.push).toHaveBeenCalledWith('/(app)/parcel-tool/P-17');
  });
  it('the row reads the address as a heading, then the lines, then "View report"; the mark is hidden from the screen reader', () => {
    render(<Tracked />);
    const row = within(screen.getByTestId('parcel-tracked-row-0'));
    expect(textOf(row.getByRole('header').props.children)).toBe('48 Larchmere Avenue');
    const texts = row.getAllByText(/./).map((n) => textOf(n.props.children));
    expect(texts.at(-1)).toBe('View report');
    expect(texts).toContain('Largest option: Detached House (Pitched Roof)');
    const hidden = screen.getByTestId('parcel-tracked-row-0').findAll((n: { props: Record<string, unknown> }) => n.props.accessibilityElementsHidden === true && n.props.importantForAccessibility === 'no-hide-descendants');
    expect(hidden.length).toBeGreaterThan(0);
  });
  it('focus order: Manage, then the rows in order', () => {
    render(<Tracked />);
    const ids = screen.getAllByRole('button').map((b) => b.props.testID);
    expect(ids.slice(0, 4)).toEqual(['parcel-tracked-manage', 'parcel-tracked-row-0', 'parcel-tracked-row-1', 'parcel-tracked-row-2']);
  });
  it('Manage hides View report and the rows as links, shows Done and Remove; Done goes back', () => {
    render(<Tracked />);
    manage();
    expect(screen.queryByText('View report')).toBeNull();
    expect(screen.getByText('Done')).toBeTruthy();
    // the visible word Remove is hidden from the screen reader (the button's label is Remove <address>), so the buttons are counted
    expect(['parcel-tracked-remove-0', 'parcel-tracked-remove-1', 'parcel-tracked-remove-2'].map((id) => !!screen.queryByTestId(id))).toEqual([true, true, true]);
    fireEvent.press(screen.getByTestId('parcel-tracked-manage'));
    expect(screen.getAllByText('View report').length).toBe(3);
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
    expect(screen.getByText("We couldn't remove 48 Larchmere Avenue. Try again.")).toBeTruthy();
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
    expect(screen.getByText("We couldn't remove Address not published. Try again.")).toBeTruthy();
  });
  it('an option id with no content name shows Not yet evaluated and no option line', () => {
    const one = listOf('lots');
    mockRead = { ...READS.lots!, data: { ...one, lots: [{ ...one.lots[0], optionId: 'o9' }], count: 1 }, isFetching: false, refetch: jest.fn() };
    render(<Tracked />);
    expect(screen.getByText('Max build Not yet evaluated')).toBeTruthy();
    expect(screen.queryByText(/Largest option/)).toBeNull();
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
