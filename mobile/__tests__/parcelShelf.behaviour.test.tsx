// SPEC LINK: docs/specs/00-architecture/117_maxbld_brand.md §6.1 (Daylight tokens, 44 px targets), docs/specs/03-mobile/98_mobile_testing_protocol.md
//            (behaviour tests), task-479 (PLAN-479-phone-now commit 1; RR-0582, MORNING-DECISIONS.md:3006).
//
// The MaxBLD bottom shelf drawn as Small Pages v8 draws it (opening.html:100-103, icons search.html:270): white at 94 percent, a 1 px top line
// #e9e3d8, inactive tabs in the soft grey #655f55, the active tab in ink with a 2 px amber marker at the top from 30 to 30 percent (radius 0 0 2 2),
// labels 600 12/16, outline icons at stroke 1.75 (search glass, bookmark, person), side padding 8, gap 2. Kept: the height 82 plus max(24, inset)
// (departure D7: the shared height of the search and map pages), the labels, the test ids, the tab role and the spoken label.
require('react-native-css-interop/test');
import * as React from 'react';
import { StyleSheet } from 'react-native';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { Search, Bookmark, User } from 'lucide-react-native';

let mockInsets = { top: 0, bottom: 0, left: 0, right: 0 };
jest.mock('react-native-safe-area-context', () => ({ useSafeAreaInsets: () => mockInsets }));

import { ParcelShelf } from '@/components/parcel/ParcelShelf';
import { SHELF_HEX } from '@/constants/shelf';
import { PARCEL_SHELF_HEIGHT } from '@/constants/parcelSearch';

const flat = (s: unknown) => StyleSheet.flatten(s as never) as Record<string, unknown>;

describe('ParcelShelf in Daylight', () => {
  beforeEach(() => { mockInsets = { top: 0, bottom: 0, left: 0, right: 0 }; });

  it('the shelf values are the Small Pages v8 tokens', () => {
    expect(SHELF_HEX).toEqual({ screen: '#f4f1eb', shelf: 'rgba(255,255,255,0.94)', border: '#e9e3d8', inactive: '#655f55', active: '#1d1b18', marker: '#f59e0b' });
  });

  it('white 94 percent with a 1 px #e9e3d8 top line and 8 px side padding', () => {
    render(<ParcelShelf active="lookup" onSelect={jest.fn()} />);
    const s = flat(screen.getByTestId('parcel-shelf').props.style);
    expect(s.backgroundColor).toBe('rgba(255,255,255,0.94)');
    expect(s.borderTopWidth).toBe(1);
    expect(s.borderTopColor).toBe('#e9e3d8');
    expect(s.paddingHorizontal).toBe(8);
  });

  it('the total shelf is 82 plus max(24, inset), so the search and map bottom padding does not move', () => {
    const { rerender } = render(<ParcelShelf active="lookup" onSelect={jest.fn()} />);
    expect(PARCEL_SHELF_HEIGHT).toBe(82);
    expect(flat(screen.getByTestId('parcel-shelf').props.style).paddingBottom).toBe(24);
    expect(flat(screen.getByTestId('parcel-shelf-row').props.style).height).toBe(82);
    mockInsets = { top: 0, bottom: 34, left: 0, right: 0 };
    rerender(<ParcelShelf active="tracked" onSelect={jest.fn()} />);
    expect(flat(screen.getByTestId('parcel-shelf').props.style).paddingBottom).toBe(34);
  });

  it('labels are 600 12/16; inactive in the soft grey, active in ink', () => {
    render(<ParcelShelf active="tracked" onSelect={jest.fn()} />);
    for (const [label, color] of [['Lookup', '#655f55'], ['Tracked Lots', '#1d1b18'], ['Account', '#655f55']] as const) {
      const s = flat(screen.getByText(label).props.style);
      expect(s).toMatchObject({ color, fontSize: 12, lineHeight: 16, fontWeight: '600' });
    }
  });

  it('only the active tab carries the 2 px amber marker at the top, 30 to 30 percent, radius 0 0 2 2', () => {
    render(<ParcelShelf active="account" onSelect={jest.fn()} />);
    expect(screen.queryByTestId('parcel-shelf-marker-lookup')).toBeNull();
    expect(screen.queryByTestId('parcel-shelf-marker-tracked')).toBeNull();
    const m = flat(screen.getByTestId('parcel-shelf-marker-account').props.style);
    expect(m).toMatchObject({ position: 'absolute', top: 0, left: '30%', right: '30%', height: 2, backgroundColor: '#f59e0b', borderBottomLeftRadius: 2, borderBottomRightRadius: 2 });
  });

  it('tabs keep 44 px targets, gap 2, the tab role and the spoken label', () => {
    render(<ParcelShelf active="lookup" onSelect={jest.fn()} />);
    const t = screen.getByTestId('parcel-shelf-tab-lookup');
    expect(flat(t.props.style)).toMatchObject({ minHeight: 44, gap: 2 });
    expect(t.props.accessibilityRole).toBe('tab');
    expect(t.props.accessibilityLabel).toBe('Lookup tab, active');
    expect(screen.getByTestId('parcel-shelf-tab-account').props.accessibilityLabel).toBe('Account tab');
  });

  it('outline icons: search glass, bookmark, person at stroke 1.75, never filled', () => {
    render(<ParcelShelf active="lookup" onSelect={jest.fn()} />);
    const icons = [...screen.UNSAFE_getAllByType(Search), ...screen.UNSAFE_getAllByType(Bookmark), ...screen.UNSAFE_getAllByType(User)];
    expect(icons).toHaveLength(3);
    for (const i of icons) {
      expect(i.props.strokeWidth).toBe(1.75);
      expect(i.props.fill ?? 'none').toBe('none');
      expect(i.props.size).toBe(22);
    }
    expect(icons[0].props.color).toBe('#1d1b18');
    expect(icons[1].props.color).toBe('#655f55');
  });

  it('a press reports the tab', () => {
    const onSelect = jest.fn();
    render(<ParcelShelf active="lookup" onSelect={onSelect} />);
    fireEvent.press(screen.getByTestId('parcel-shelf-tab-tracked'));
    expect(onSelect).toHaveBeenCalledWith('tracked');
  });
});
