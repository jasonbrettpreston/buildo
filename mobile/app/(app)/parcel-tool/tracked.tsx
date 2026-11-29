// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (screens)
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md §3.1 (LIST archetype)
//            docs/specs/00-architecture/116_multi_product_architecture.md (OD5 — MaxBLD is its own product; no reuse of the lead-gen save machinery)
//            docs/specs/03-mobile/99_mobile_state_architecture.md §6.5 (the page state from data and settled status, never isFetching)
//
// Surface S-072 `mobile_tracked_lots` — the Tracked Lots tab of the S-004 product shelf.
// Dated 2026-11-28 (task-269, McApp card 3, PLAN-269-v6 M4; RR-0535 "Q0 A Q1 A Q2 A", MORNING-DECISIONS.md:2761; prior text kept as history: this screen was
// hand-built over a fixture-backed stub, with TrackedLotRow, TrackedLotsHeader, a FlatList and an undo toast): a thin host, on the Account tab's shape. It reads
// the list (useTrackedLots), picks the state with trackedKind, holds Manage and the notice, and draws trackedProps through the shared SurfaceRenderer.
// Remove is a DELETE at once with no undo (D-9 a): a 200 shows "Removed <address>"; a failure keeps the row and shows "We couldn't remove <address>. Try
// again." (RR-0536). The shelf (Lookup · Tracked Lots · Account) is drawn by S-004; this screen renders no second nav.
import { useMemo, useRef, useState } from 'react';
import { useRouter } from 'expo-router';
import { SurfaceRenderer, type SurfaceActions, type SurfaceTree } from '@/components/surfaces/SurfaceRenderer';
import { TRACKED_SLICE, trackedData, trackedProps, type TrackedNotice } from '@/components/surfaces/TrackedBinding';
import { useTrackedLots, useTrackedLotWrites } from '@/hooks/useTrackedLots';
import { trackedKind } from '@/lib/trackedLots';
import { PARCEL_TAB_ROUTE } from '@/lib/parcelSearchMatch';

const NOOP = (): void => undefined;
const TAB_ROUTES = new Set(Object.values(PARCEL_TAB_ROUTE));

export default function TrackedLotsScreen() {
  const router = useRouter();
  const { data, status, fetchStatus, refetch } = useTrackedLots();
  const { remove } = useTrackedLotWrites();
  const [manageOn, setManage] = useState(false);
  const [notice, setNotice] = useState<TrackedNotice | null>(null);
  const removing = useRef(false);
  const kind = trackedKind({ data, status, fetchStatus });
  // Manage is drawn only while there are rows; removing the last lot leaves the empty page (mock state 6).
  const manage = manageOn && kind === 'list';
  const s = { kind, list: data ?? null, manage, notice: kind === 'list' || kind === 'empty' ? notice : null };
  const actions = useMemo<SurfaceActions>(
    () => ({
      change_input: NOOP, set_input: NOOP, select: NOOP, back: NOOP,
      retry: () => { void refetch(); },
      // fe.51 (126:82): a tab switch uses navigate, not push (Search an address goes to the Lookup tab); a lot's report is pushed.
      push: (route: string) => (TAB_ROUTES.has(route) ? router.navigate(route as never) : router.push(route as never)),
      toggle_manage: () => { setManage((m) => !m); setNotice(null); },
      dismiss_notice: () => setNotice(null),
      remove_lot: (parcelId: string) => {
        if (removing.current) return;
        const lot = data?.lots.find((l) => l.parcelId === parcelId);
        if (lot === undefined) return;
        removing.current = true;
        remove(parcelId)
          .then(() => setNotice({ kind: 'removed', address: lot.address }))
          .catch(() => setNotice({ kind: 'remove_failed', address: lot.address }))
          .finally(() => { removing.current = false; });
      },
    }),
    [data, refetch, remove, router],
  );
  return <SurfaceRenderer tree={trackedProps(s) as SurfaceTree} content={TRACKED_SLICE.content} data={trackedData(s)} actions={actions} />;
}
