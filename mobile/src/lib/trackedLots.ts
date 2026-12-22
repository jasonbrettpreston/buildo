// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §4 (screens)
//            docs/specs/03-mobile/99_mobile_state_architecture.md §4 B1 (['parcel-tracked']), §6.5 (state from data and settled status, never isFetching)
//            docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.38, fe.39 (no legacy value; an empty field reads "Not yet evaluated")
//            Surface S-072 `mobile_tracked_lots` · contract `contract_parcels_tracked` (GET /api/parcels/tracked)
//
// Dated 2026-11-28 (task-269, McApp card 3, PLAN-269-v6 M1, M4; prior text kept as history: this file held the fixture-era projection, with
// maxBuildGfaSqm, maxCoaBuildGfaSqm and newNearbyCoaRuling, and the delete-then-undo helpers initialView, removeLot, undoRemoval, commitRemoval,
// setManageMode, removalToastLabel, trackedCountLabel, formatGfa and coaRulingLabel; the undo goes with D-9 a, "remove = DELETE at once, no undo"):
// the pure parts of the converted page, with no side-effect imports so a node test can load them. The row is the server's whitelist
// (src/app/api/parcels/tracked/types.ts TrackedLotSchema): every value is a server display string or a whole number; the phone does no maths.

/** The latest nearby CoA approval of a tracked lot (same neighbourhood, approved, newest decision; D-2 a). */
export type TrackedNearbyCoa = {
  /** found: an approval with its date; none: the lot has a neighbourhood and no approval; not_evaluated: the lot has no neighbourhood. */
  status: 'found' | 'none' | 'not_evaluated';
  /** coa_applications.street_num and street_name of the approval; null reads "Address not published". */
  address: string | null;
  /** coa_applications.decision_date as the server formats it ("14 Oct 2026"). */
  date: string | null;
};

/** One tracked lot as GET /api/parcels/tracked sends it. */
export type TrackedLot = {
  parcelId: string;
  /** The lot's stored address; null reads "Address not published" (RR-0542 item 2 b). */
  address: string | null;
  /** The report option the size belongs to (o1, o2, o3): the largest shown option of the lot's current stored report (RR-0538, RR-0542, RR-0543).
   *  Dated 2026-12-09 (task-531 C1; RR-0967 "A lot with no favorite is option 1"; the sentence above is kept as history): the favourite when it can be
   *  drawn, else Option 1 (TRACKED_OPTION_ONE); with no size it reads Not yet evaluated. */
  optionId: string | null;
  /** The stored unit count of that option (the houseplex only); fills {n} of its name. */
  optionUnits: number | null;
  /** The option's size as the report formats it ("2,670 sq ft · 248 m²"); null reads "Not yet evaluated". */
  maxBuild: string | null;
  /** The CoA size of the same option: no source yet (L.5, task-258), so always null and read "Not yet evaluated". */
  maxCoaBuild: null;
  nearbyCoa: TrackedNearbyCoa;
  /** MF-106 (task-484 commit 4): the caller's favourite option id (the heart), or null; optional so a list without it still reads. When it equals
   *  optionId the row's option is the favourite, which may have no size (maxBuild null: Not yet evaluated). */
  favourite?: string | null;
  /** MF-157 (task-569; RR-1268): the saved concept, an identity property: the media asset id (user_tracked_lots.saved_concept_asset_id) of the concept
   *  picture the caller saved with the favourite, or null; null whenever favourite is null; optional so a list without it still reads. */
  concept?: string | null;
};

export type TrackedList = { lots: TrackedLot[]; count: number; jurisdiction: string | null };

/** task-531 (RR-0967): Option 1's page option id, the row's option when there is no favourite (the server's pageOptionIds()[0], pinned equal in
 *  src/tests/parcels-tracked.infra.test.ts T1-O6). */
export const TRACKED_OPTION_ONE = 'o1';

/** The query key of the list (Spec 99 §4 B1). The caller's own rows, so no parameter; the cache is cleared at sign-out. */
export const TRACKED_QUERY_KEY = ['parcel-tracked'] as const;

/** The page state of the list read: from data presence and the settled status, never isFetching (Spec 99 §6.5). */
export type TrackedKind = 'loading' | 'list' | 'empty' | 'error' | 'offline';
export function trackedKind(read: { data: TrackedList | undefined; status: 'pending' | 'error' | 'success'; fetchStatus: 'fetching' | 'paused' | 'idle' }): TrackedKind {
  if (read.data !== undefined) return read.data.lots.length > 0 ? 'list' : 'empty';
  if (read.fetchStatus === 'paused') return 'offline';
  return read.status === 'error' ? 'error' : 'loading';
}

/** The list without one lot (a DELETE that answered 200): the cache is updated at once, before the refetch. */
export function withoutLot(list: TrackedList, parcelId: string): TrackedList {
  const lots = list.lots.filter((l) => l.parcelId !== parcelId);
  return { ...list, lots, count: lots.length };
}

/** MF-106 (task-484 commit 5): the list with one lot's favourite set (a PATCH that answered 200): the cache is written, then the list refetches.
 *  MF-157 (task-569, dated 2026-12-22): the favourite and the concept are set together (the write's pair); the same list is returned when the lot already
 *  holds that pair (Spec 99 6.3, the same value is not written back). */
export function withFavourite(list: TrackedList, parcelId: string, favourite: string | null, concept: string | null = null): TrackedList {
  const lot = list.lots.find((l) => l.parcelId === parcelId);
  if (lot === undefined) return list;
  if ((lot.favourite ?? null) === favourite && (lot.concept ?? null) === concept) return list;
  return { ...list, lots: list.lots.map((l) => (l.parcelId === parcelId ? { ...l, favourite, concept } : l)) };
}

/**
 * Where a row taps through to: the lot report in this same Stack. The report screen reads a PATH param ([parcelId].tsx), so this stays a path segment.
 */
export function trackedLotRoute(parcelId: string): string {
  return `/(app)/parcel-tool/${encodeURIComponent(parcelId)}`;
}
