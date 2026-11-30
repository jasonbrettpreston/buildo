// SPEC LINK: docs/specs/03-mobile/99_mobile_state_architecture.md §7.1 (the boundary), docs/specs/00-architecture/117_maxbld_brand.md §6.1 (Daylight),
//            docs/specs/03-mobile/98_mobile_testing_protocol.md (behaviour tests), task-479 (PLAN-479-phone-now commit 3; RR-0546).
//
// The root ErrorBoundary in Daylight: a child that throws shows "Something went wrong" with the error message and a Try again button on the
// paper ground; Try again resets the boundary and renders the children again. Not capturable by hand on the simulator (plan section 4), so its
// look is asserted here class by class.
require('react-native-css-interop/test');
import * as React from 'react';
import { Text } from 'react-native';
import { fireEvent, render, screen } from '@testing-library/react-native';

jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View };
});
jest.mock('@/lib/debug/stateDebug', () => ({ dumpDiagnostics: () => '' }));

import { ErrorBoundary } from '@/components/ErrorBoundary';

let mockThrow = true;
function Child() {
  if (mockThrow) throw new Error('boom');
  return <Text>child ok</Text>;
}

describe('ErrorBoundary in Daylight', () => {
  let spy: jest.SpyInstance;
  beforeEach(() => { mockThrow = true; spy = jest.spyOn(console, 'error').mockImplementation(() => undefined); });
  afterEach(() => spy.mockRestore());

  it('a child that throws shows Something went wrong, the message and Try again on the paper ground', () => {
    render(<ErrorBoundary><Child /></ErrorBoundary>);
    expect(screen.getByText('Something went wrong')).toBeTruthy();
    expect(screen.getByText('boom')).toBeTruthy();
    const btn = screen.getByRole('button', { name: 'Try again' });
    expect(screen.getByText('Try again')).toBeTruthy();
    const root = screen.getByTestId('error-boundary');
    expect(String(root.props.className)).toContain('bg-report-page');
    expect(String(screen.getByText('Something went wrong').props.className)).toContain('text-report-ink');
    expect(String(screen.getByText('boom').props.className)).toContain('text-report-soft');
    expect(String(btn.props.className)).toEqual(expect.stringContaining('bg-report-button'));
    expect(String(btn.props.className)).toEqual(expect.stringContaining('border-report-button-border'));
    expect(String(btn.props.className)).toEqual(expect.stringContaining('min-h-[48px]'));
  });

  it('Try again resets the boundary and renders the children', () => {
    render(<ErrorBoundary><Child /></ErrorBoundary>);
    mockThrow = false;
    fireEvent.press(screen.getByRole('button', { name: 'Try again' }));
    expect(screen.getByText('child ok')).toBeTruthy();
    expect(screen.queryByText('Something went wrong')).toBeNull();
  });
});
