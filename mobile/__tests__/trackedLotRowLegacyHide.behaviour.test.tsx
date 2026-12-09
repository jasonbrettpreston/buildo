// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §3.2 (dated note 2026-11-12), §4 (screens)
//            docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.38 (legacy values are neither sent nor shown), fe.39 ("Not yet evaluated", never 0)
//
// EI-D1, operator 2026-11-12, verbatim: "D all as recommended - please ensure this is addedd to the McFrontend decisions" (Spec 135 FE-38; Spec 69a M-367
// dated note 2026-11-12). Dated 2026-11-28 (task-269, McApp card 3, PLAN-269-v6 T9; RR-0542 :2795; prior text kept as history: this lock rendered the
// hand-built TrackedLotRow with the two legacy values 4123 and 6317 and read "Max Build: Not yet evaluated" and "MAX COA BUILD: Not yet evaluated"): the
// lock now renders the converted page. A row with a size shows "Max build 2,670 sq ft · 248 m²" and "Largest option: <name>"; a row without reads "Max
// build Not yet evaluated" with no option line; "Max CoA build Not yet evaluated" always; never 0, a bare number or a dash; no "Your favourite" in this
// card. The EI-D1 lock stays: a payload still carrying maxBuildGfaSqm 4123 and maxCoaBuildGfaSqm 6317 is refused by the strict hook schema, and nothing
// matching 4,123 or 6,317 renders.
// Dated 2026-12-09 (task-531 C2, T5; RR-0973 "eliminate the MAX COA Build row", RR-0967 "A lot with no favorite is option 1"; the text above is kept as
// history): the sized row reads "Option 1 · Detached House (Pitched Roof)" and "Max build 2,670 sq ft · 248 m²"; the empty row (o1, no size) reads "Max
// build Not yet evaluated" with its Option 1 line; no Max CoA build row is drawn. The EI-D1 refusal is unchanged.
require('react-native-css-interop/test');
jest.mock('@sentry/react-native', () => ({ captureException: jest.fn(), addBreadcrumb: jest.fn() }));
jest.mock('@/lib/apiClient', () => ({ fetchWithAuth: jest.fn() }));
jest.mock('@/store/authStore', () => ({ useAuthStore: jest.fn() }));
import * as React from 'react';
import { render, screen } from '@testing-library/react-native';
import { SurfaceRenderer, type SurfaceActions, type SurfaceTree } from '@/components/surfaces/SurfaceRenderer';
import { TRACKED_SLICE, trackedData, trackedProps, type TrackedSituation } from '@/components/surfaces/TrackedBinding';
import { TrackedListSchema } from '@/hooks/useTrackedLots';

jest.mock('react-native-safe-area-context', () => {
  const { View } = jest.requireActual('react-native');
  return { SafeAreaView: View, useSafeAreaInsets: () => ({ top: 0, bottom: 0, left: 0, right: 0 }) };
});

const NOOP = (): void => undefined;
const actions: SurfaceActions = { change_input: NOOP, set_input: NOOP, retry: NOOP, select: NOOP, push: NOOP, back: NOOP, toggle_manage: NOOP, remove_lot: NOOP, dismiss_notice: NOOP };
const nearby = { status: 'none', address: null, date: null };
const sized = { parcelId: 'P-1', address: '26 Hurlingham Cres', optionId: 'o1', optionUnits: null, maxBuild: '2,670 sq ft · 248 m²', maxCoaBuild: null, nearbyCoa: nearby };
const empty = { ...sized, parcelId: 'P-2', address: '18 Wanless Ave', optionId: 'o1', maxBuild: null };
const legacy = { ...empty, parcelId: 'P-3', maxBuildGfaSqm: 4123, maxCoaBuildGfaSqm: 6317 };

const show = (lots: unknown[]) => {
  const parsed = TrackedListSchema.parse({ lots, count: lots.length, jurisdiction: 'Toronto, ON' });
  const s: TrackedSituation = { kind: 'list', list: parsed as TrackedSituation['list'], manage: false, notice: null };
  render(<SurfaceRenderer tree={trackedProps(s) as SurfaceTree} content={TRACKED_SLICE.content} data={trackedData(s)} actions={actions} />);
};

describe('EI-D1 and RR-0542: the Tracked Lots row shows no legacy value and reads "Not yet evaluated" where it has no size', () => {
  it('a row with a size shows it with Option 1; the empty Option 1 row reads Not yet evaluated with its Option 1 line; no Max CoA build row', () => {
    show([sized, empty]);
    expect(screen.getByText('Max build 2,670 sq ft · 248 m²')).toBeTruthy();
    expect(screen.getAllByText('Option 1 · Detached House (Pitched Roof)').length).toBe(2);
    expect(screen.getAllByText('Max build Not yet evaluated').length).toBe(1);
    expect(screen.queryByText(/Max CoA build|Largest option/)).toBeNull();
    expect(screen.queryByText(/Your favourite|—|Max build 0|^\d[\d,]*$/)).toBeNull();
  });
  it('a payload still carrying the two legacy keys is refused by the strict schema, and 4,123 and 6,317 never render', () => {
    expect(TrackedListSchema.safeParse({ lots: [legacy], count: 1, jurisdiction: 'Toronto, ON' }).success).toBe(false);
    expect(() => show([legacy])).toThrow();
    show([sized, empty]);
    expect(screen.queryByText(/4,123|6,317|4123|6317/)).toBeNull();
  });
});
