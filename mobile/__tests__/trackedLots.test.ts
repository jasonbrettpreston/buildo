/** @jest-environment node */
// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (screens), docs/specs/03-mobile/99_mobile_state_architecture.md §6.5 (the page state from
//            data presence and the settled status, never isFetching), docs/specs/02-web-admin/126_maxbld_surface_standard.md §3.1 (LIST archetype).
//            Surface S-072 `mobile_tracked_lots` · contract `contract_parcels_tracked`
//
// Dated 2026-11-28 (task-269, McApp card 3, PLAN-269-v6 M1, M4; prior text kept as history: this file locked the fixture-era helpers, the pluralised header
// count, formatGfa, the YES / NO / "—" ruling label, manage mode and the delete-then-undo state machine, which go with D-9 a, "no undo"): the pure parts
// left in mobile/src/lib/trackedLots.ts: the page state, the cache update after a DELETE, and the report route.
import { trackedKind, trackedLotRoute, withoutLot, type TrackedList, type TrackedLot } from '@/lib/trackedLots';

const lot = (parcelId: string): TrackedLot => ({
  parcelId, address: `${parcelId} Street`, optionId: null, optionUnits: null, maxBuild: null, maxCoaBuild: null, nearbyCoa: { status: 'none', address: null, date: null },
});
const list = (ids: string[]): TrackedList => ({ lots: ids.map(lot), count: ids.length, jurisdiction: 'Toronto, ON' });

describe('trackedKind: data presence first, then the settled status; never isFetching', () => {
  it('data with rows is list, data with none is empty, whatever the fetch is doing', () => {
    for (const fetchStatus of ['fetching', 'paused', 'idle'] as const) {
      expect(trackedKind({ data: list(['A']), status: 'success', fetchStatus })).toBe('list');
      expect(trackedKind({ data: list([]), status: 'success', fetchStatus })).toBe('empty');
      // a failed refetch keeps the list it has
      expect(trackedKind({ data: list(['A']), status: 'error', fetchStatus })).toBe('list');
    }
  });
  it('no data: paused is offline, error is error, anything else is loading', () => {
    expect(trackedKind({ data: undefined, status: 'pending', fetchStatus: 'paused' })).toBe('offline');
    expect(trackedKind({ data: undefined, status: 'error', fetchStatus: 'idle' })).toBe('error');
    expect(trackedKind({ data: undefined, status: 'pending', fetchStatus: 'fetching' })).toBe('loading');
    expect(trackedKind({ data: undefined, status: 'pending', fetchStatus: 'idle' })).toBe('loading');
  });
});

describe('withoutLot: the cache after a DELETE that answered 200', () => {
  it('drops the lot, keeps the order of the others and sets the count to what is left', () => {
    expect(withoutLot(list(['A', 'B', 'C']), 'B')).toEqual({ lots: [lot('A'), lot('C')], count: 2, jurisdiction: 'Toronto, ON' });
  });
  it('an id not in the list changes nothing', () => {
    expect(withoutLot(list(['A']), 'Z')).toEqual(list(['A']));
  });
});

describe('trackedLotRoute: the report route (a path segment, as [parcelId].tsx reads it)', () => {
  it('encodes the id', () => {
    expect(trackedLotRoute('P-17')).toBe('/(app)/parcel-tool/P-17');
    expect(trackedLotRoute('a/b c')).toBe('/(app)/parcel-tool/a%2Fb%20c');
  });
});
