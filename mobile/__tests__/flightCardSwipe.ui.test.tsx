// SPEC LINK: docs/specs/03-mobile/90_mobile_engineering_protocol.md §4 (the tech stack; dated note 2026-11-29: Expo SDK 58, react-native-gesture-handler 3),
//            docs/specs/03-mobile/77_mobile_crm_flight_board.md §3.2 (the card), §4.1 (swipe left to remove).
//
// task-467 McApp card 4 (PLAN-467-v2 section 4, T4): FlightCard (the lead app's flight board card) renders at a 375 px width inside its swipe
// wrapper, and the swipe action's Remove button fires onRemove. react-native-gesture-handler 3.3.0 has no root Swipeable export, so at hop 58 the
// card moves to ReanimatedSwipeable; this test is green on SDK 54 with Swipeable, red at hop 58 until the move, green after. The real gesture-handler
// is used with its own jest setup on SDK 54; reanimated (its native worklets part is absent under jest), react-native-mmkv and the haptics are mocked;
// on SDK 58 ReanimatedSwipeable is stood in for (below).
require('react-native-gesture-handler/jestSetup');
require('react-native-css-interop/test');
import * as React from 'react';
import { View } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';
import type { FlightBoardItem } from '@/lib/schemas';

jest.mock('react-native-reanimated', () => {
  const { View } = jest.requireActual('react-native');
  const id = (v: unknown) => v;
  const createAnimatedComponent = id;
  return {
    __esModule: true,
    default: { View, createAnimatedComponent },
    createAnimatedComponent,
    useSharedValue: (v: unknown) => ({ value: v }),
    useAnimatedStyle: () => ({}),
    withSequence: id, withTiming: id, withDelay: (_d: number, v: unknown) => v,
    runOnJS: (f: unknown) => f,
    Easing: { out: id, inOut: id, ease: undefined, cubic: undefined },
  };
});
// SDK 58 (task-467 hop 58): the card's ReanimatedSwipeable needs the native worklets runtime, which jest does not have, so it is
// stood in for by a wrapper that draws the card and its right actions and hands them the methods object (close). On SDK 54 the
// card used the root Swipeable and this stand-in was not read.
const mockClose = jest.fn();
jest.mock('react-native-gesture-handler/ReanimatedSwipeable', () => {
  const R = jest.requireActual('react');
  const { View } = jest.requireActual('react-native');
  const Swipeable = R.forwardRef((props: { children?: unknown; renderRightActions?: (p: unknown, t: unknown, m: unknown) => unknown }, ref: unknown) => {
    const methods = { close: mockClose, openLeft: jest.fn(), openRight: jest.fn(), reset: jest.fn() };
    R.useImperativeHandle(ref, () => methods);
    return R.createElement(View, null, props.children, props.renderRightActions?.({ value: 0 }, { value: 0 }, methods));
  });
  return { __esModule: true, default: Swipeable };
});
jest.mock('react-native-mmkv', () => ({ createMMKV: () => ({ getBoolean: () => true, set: jest.fn() }) }));
const mockHeavy = jest.fn();
jest.mock('@/lib/haptics', () => ({ heavyImpact: () => mockHeavy() }));

const { FlightCard } = require('@/components/feed/FlightCard') as typeof import('@/components/feed/FlightCard');

const ITEM = {
  permit_num: '24 123456 BLD',
  revision_num: '00',
  address: '12 Example Ave',
  lifecycle_phase: 'Framing',
  lifecycle_stalled: false,
  predicted_start: null,
  p25_days: null,
  p75_days: null,
  temporal_group: 'on_the_horizon',
  updated_at: '2026-11-01T00:00:00Z',
} as unknown as FlightBoardItem;

describe('FlightCard swipe wrapper (task-467 T4)', () => {
  it('renders its content at 375 px and the swipe action Remove fires onRemove', () => {
    const onRemove = jest.fn();
    const onPress = jest.fn();
    render(
      <View style={{ width: 375 }}>
        <FlightCard item={ITEM} index={1} onPress={onPress} onRemove={onRemove} />
      </View>,
    );
    expect(screen.getByText('12 Example Ave')).toBeTruthy();
    expect(screen.getByText('24 123456 BLD')).toBeTruthy();
    fireEvent.press(screen.getByTestId('flight-card-1'));
    expect(onPress).toHaveBeenCalledTimes(1);
    fireEvent.press(screen.getByLabelText('Remove from board'));
    expect(onRemove).toHaveBeenCalledTimes(1);
    expect(onRemove).toHaveBeenCalledWith(ITEM);
  });
});
