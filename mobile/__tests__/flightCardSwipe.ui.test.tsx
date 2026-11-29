// SPEC LINK: docs/specs/03-mobile/90_mobile_engineering_protocol.md §4 (the tech stack; dated note 2026-11-29: Expo SDK 58, react-native-gesture-handler 3),
//            docs/specs/03-mobile/77_mobile_crm_flight_board.md §3.2 (the card), §4.1 (swipe left to remove).
//
// task-467 McApp card 4 (PLAN-467-v2 section 4, T4): FlightCard (the lead app's flight board card) renders at a 375 px width inside its swipe
// wrapper, and the swipe action's Remove button fires onRemove. react-native-gesture-handler 3.3.0 has no root Swipeable export, so at hop 58 the
// card moves to ReanimatedSwipeable; this test is green on SDK 54 with Swipeable, red at hop 58 until the move, green after. The real gesture-handler
// is used with its own jest setup; reanimated (its native worklets part is absent under jest), react-native-mmkv and the haptics are mocked.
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
