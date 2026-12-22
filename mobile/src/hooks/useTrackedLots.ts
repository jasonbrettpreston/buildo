// SPEC LINK: docs/specs/03-mobile/99_mobile_state_architecture.md §4 B1 (['parcel-tracked']), §6.5 (state from data and settled status), §7.2 (a non-trivial
//            invalidate is logged), docs/specs/03-mobile/90_mobile_engineering_protocol.md §13 (Zod boundary)
//            Surface S-072 `mobile_tracked_lots` · contracts contract_parcels_tracked, contract_parcels_tracked_add, contract_parcels_tracked_remove
//
// Dated 2026-11-28 (task-269, McApp card 3, PLAN-269-v6 M1; prior text kept as history: this file was a fixture-backed stub, with isStub and a no-op untrack,
// "TODO(contract): /api/parcels/tracked DOES NOT EXIST YET"): the real reads and writes of Tracked Lots.
//   useTrackedLots      GET /api/parcels/tracked under ['parcel-tracked'], parsed by a strict schema (the server whitelist,
//                       src/app/api/parcels/tracked/types.ts): a drifted shape is an error, never drawn. Persisted like ['parcel-lookup'] (not in
//                       persistFilter.ts NOT_PERSISTED), so a phone with no network can draw the last list; the cache is cleared at sign-out.
//   useTrackedLotWrites POST (track) and DELETE (remove) with the body { parcel_id }. A 200 is the success signal: a removed lot leaves the cache at
//                       once, then the list refetches (logged). A failure throws to the caller, which shows the RR-0536 sentence; a refetch that fails
//                       afterwards is the list's own error state, never that sentence.
// MF-106 (task-484 commit 5, plan fold 10; RR-0652, RR-0661 A1, RR-0662 item 1, the Track pattern as a dated exception to Spec 90 sections 7 and 14):
//   writeFavourite      PATCH with the body { parcel_id, favourite } (an option section id, or null to clear); the 200 body must echo both.
//   useHeart            the report screen's heart: one press at a time (a ref cleared in a finally), busy while the PATCH runs, the cache written on 200
//                       (withFavourite) and then the logged refetch (Spec 99 B1); success and error haptics (mobile/src/lib/haptics.ts); a failure keeps
//                       the prior state and names the option whose press failed. No offline queue and no instant flip. A press on the favourite clears it.
// task-523 round-1 fix (out-code-review-p1#3, dated 2026-12-08): logTrackedReadFailure logs a failed read of this list for a screen that reads only part of
//   it (the Account tab's count), with the caller's read name and never a user field; it lives here because a mount file may not import the Sentry
//   library (C-2, the import boundary, scripts/surfaces/_schema/bindings.json mount_internal).
// task-531 C1 (dated 2026-12-09; RR-0967, operator, verbatim: "A lot with no favorite is option 1"): an option with no size parses as the favourite or
//   Option 1 (TRACKED_OPTION_ONE), as the server's TrackedLotSchema (src/app/api/parcels/tracked/types.ts) widens in the same commit; prior rule: the favourite only.
// MF-157 (task-569, PLAN-569-v3 section 3.5; RR-1268, RR-1286 item 4), dated 2026-12-22: the saved concept. Each lot gains concept (optional, null whenever
//   favourite is null); writeFavourite sends concept only when given and checks its echo (a missing echo reads null); useTrackedLotWrites.favourite passes
//   it through; useConceptHeart (beside useHeart, for task-568) saves a concept with its option, or clears it and keeps the option. One in-flight guard per
//   lot is shared by useHeart and useConceptHeart (a press while a write for that lot runs is ignored). The concept write takes the favourite heart's
//   exception to Spec 90 sections 7 and 14 (the Spec 99 note of 2026-12-22): the press waits for the server with a busy state.
// It does not reuse the lead-gen save machinery (useSaveLead, admin_watchlist, /api/leads/save): MaxBLD is its own product (OD5).
import { useCallback, useRef, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import * as Sentry from '@sentry/react-native';
import { z } from 'zod';
import { fetchWithAuth } from '@/lib/apiClient';
import { logQueryInvalidate } from '@/lib/queryTelemetry';
import { useAuthStore } from '@/store/authStore';
import { ParcelLookupSchemaError, shouldRetryParcelLookup } from '@/hooks/useParcelLookup';
import { errorNotification, successNotification } from '@/lib/haptics';
import { TRACKED_OPTION_ONE, TRACKED_QUERY_KEY, withFavourite, withoutLot, type TrackedList } from '@/lib/trackedLots';
import type { HeartState } from '@/components/surfaces/ReportBinding';

const NearbyCoaSchema = z
  .object({ status: z.enum(['found', 'none', 'not_evaluated']), address: z.string().min(1).nullable(), date: z.string().min(1).nullable() })
  .strict();

/** One row, strict: an unlisted key (a legacy size such as maxBuildGfaSqm, fe.38, EI-D1) is a break, not an extension. */
export const TrackedLotSchema = z
  .object({
    parcelId: z.string().min(1),
    address: z.string().min(1).nullable(),
    optionId: z.string().min(1).nullable(),
    optionUnits: z.number().int().positive().nullable(),
    maxBuild: z.string().min(1).nullable(),
    maxCoaBuild: z.null(),
    nearbyCoa: NearbyCoaSchema,
    favourite: z.string().min(1).nullable().optional(), // MF-106 (task-484 commit 4, fold 8, integration#11): the heart; optional so an older list still parses
    concept: z.string().min(1).nullable().optional(), // MF-157 (task-569): the saved concept's media asset id
  })
  .strict()
  .refine((l) => l.maxBuild === null || l.optionId !== null, { message: 'maxBuild is null when optionId is null' })
  .refine((l) => l.optionId === null || l.maxBuild !== null || l.optionId === l.favourite || l.optionId === TRACKED_OPTION_ONE, { message: 'an option with no size is the favourite or Option 1 only' })
  .refine((l) => l.optionId !== null || l.optionUnits === null, { message: 'optionUnits is null when optionId is null' })
  .refine((l) => (l.concept ?? null) === null || (l.favourite ?? null) !== null, { message: 'concept is null when favourite is null' });

export const TrackedListSchema = z
  .object({ lots: z.array(TrackedLotSchema), count: z.number().int().nonnegative(), jurisdiction: z.string().min(1).nullable() })
  .strict();

const TrackedWriteSchema = z.object({ parcelId: z.string().min(1), tracked: z.boolean() }).strict();
/** MF-106: the PATCH 200 body (the server's TrackedFavouriteResponseSchema). */
const TrackedFavouriteSchema = z.object({ parcel_id: z.string().min(1), favourite: z.string().min(1).nullable(), concept: z.string().min(1).nullable().optional() }).strict();

const PATH = '/api/parcels/tracked';

/** task-523: log a failed tracked read under the caller's read name (no user field). */
export function logTrackedReadFailure(error: unknown, context: string): void {
  Sentry.captureException(error, { extra: { context } });
}

export async function fetchTrackedLots(): Promise<TrackedList> {
  const raw = await fetchWithAuth<{ data: unknown }>(PATH);
  const parsed = TrackedListSchema.safeParse(raw.data);
  if (!parsed.success) {
    Sentry.captureException(parsed.error, { extra: { context: 'useTrackedLots Zod parse' } });
    throw new ParcelLookupSchemaError('Tracked lots response failed schema validation');
  }
  return parsed.data as TrackedList;
}

/** The caller's tracked lots. The page reads data, status and fetchStatus (trackedKind), never isFetching. */
export function useTrackedLots() {
  const accessToken = useAuthStore((s) => s.accessToken);
  return useQuery({
    queryKey: TRACKED_QUERY_KEY,
    queryFn: fetchTrackedLots,
    enabled: !!accessToken,
    retry: shouldRetryParcelLookup,
  });
}

async function write(method: 'POST' | 'DELETE', parcelId: string, tracked: boolean): Promise<void> {
  const raw = await fetchWithAuth<{ data: unknown }>(PATH, { method, body: JSON.stringify({ parcel_id: parcelId }) });
  const parsed = TrackedWriteSchema.safeParse(raw.data);
  if (!parsed.success || parsed.data.parcelId !== parcelId || parsed.data.tracked !== tracked) {
    throw new ParcelLookupSchemaError('Tracked lots write response failed schema validation');
  }
}

/** MF-106: set (an option id) or clear (null) the caller's favourite of one tracked lot. Resolves on a 200 echoing what was sent; throws otherwise.
 *  MF-157: concept (a media asset id, or null) is sent only when given; its echo must equal it (a missing echo and a missing argument both read null). */
export async function writeFavourite(parcelId: string, favourite: string | null, concept?: string | null): Promise<void> {
  const body = concept === undefined ? { parcel_id: parcelId, favourite } : { parcel_id: parcelId, favourite, concept };
  const raw = await fetchWithAuth<{ data: unknown }>(PATH, { method: 'PATCH', body: JSON.stringify(body) });
  const parsed = TrackedFavouriteSchema.safeParse(raw.data);
  if (!parsed.success || parsed.data.parcel_id !== parcelId || parsed.data.favourite !== favourite || (parsed.data.concept ?? null) !== (concept ?? null)) {
    throw new ParcelLookupSchemaError('Tracked lots favourite response failed schema validation');
  }
}

/** Track (POST) and remove (DELETE). Each resolves on a 200 and throws otherwise (the error goes to Sentry, never the token). */
export function useTrackedLotWrites(): { track: (parcelId: string) => Promise<void>; remove: (parcelId: string) => Promise<void>; favourite: (parcelId: string, option: string | null, concept?: string | null) => Promise<void> } {
  const queryClient = useQueryClient();
  const refresh = useCallback(async () => {
    logQueryInvalidate('parcel-tracked');
    await queryClient.invalidateQueries({ queryKey: TRACKED_QUERY_KEY });
  }, [queryClient]);
  const track = useCallback(async (parcelId: string) => {
    try {
      await write('POST', parcelId, true);
    } catch (err) {
      Sentry.captureException(err, { extra: { context: 'useTrackedLotWrites POST' } });
      throw err;
    }
    void refresh();
  }, [refresh]);
  const remove = useCallback(async (parcelId: string) => {
    try {
      await write('DELETE', parcelId, false);
    } catch (err) {
      Sentry.captureException(err, { extra: { context: 'useTrackedLotWrites DELETE' } });
      throw err;
    }
    queryClient.setQueryData<TrackedList>(TRACKED_QUERY_KEY, (prev) => (prev === undefined ? prev : withoutLot(prev, parcelId)));
    void refresh();
  }, [queryClient, refresh]);
  const favourite = useCallback(async (parcelId: string, option: string | null, concept?: string | null) => {
    try {
      await writeFavourite(parcelId, option, concept);
    } catch (err) {
      Sentry.captureException(err, { extra: { context: 'useTrackedLotWrites PATCH' } });
      throw err;
    }
    queryClient.setQueryData<TrackedList>(TRACKED_QUERY_KEY, (prev) => (prev === undefined ? prev : withFavourite(prev, parcelId, option, concept ?? null)));
    void refresh();
  }, [queryClient, refresh]);
  return { track, remove, favourite };
}

/** MF-157: the lots with a heart write in flight, shared by useHeart and useConceptHeart (one press at a time per lot). */
const inFlight = new Set<string>();

/** MF-106: the report screen's heart for one lot. null when the lot is not saved (the heart is drawn on a saved lot only); the unloaded line when the
 *  Tracked Lots read failed with nothing cached. `tracked` is the screen's own answer (the list, or a Track this lot that answered 200 this visit). */
export function useHeart(
  parcelId: string | undefined, list: { data?: TrackedList; isError: boolean }, tracked: boolean,
): { state: HeartState; onHeart: (option: string) => void } | null {
  const { favourite: write } = useTrackedLotWrites();
  const pressing = useRef(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const current = list.data?.lots.find((l) => l.parcelId === parcelId)?.favourite ?? null;
  const onHeart = useCallback((option: string) => {
    if (pressing.current || !parcelId || inFlight.has(parcelId)) return;
    pressing.current = true;
    inFlight.add(parcelId);
    setBusy(true);
    write(parcelId, current === option ? null : option)
      .then(() => { setFailed(null); successNotification(); })
      .catch(() => { setFailed(option); errorNotification(); })
      .finally(() => { pressing.current = false; setBusy(false); inFlight.delete(parcelId); });
  }, [parcelId, current, write]);
  if (!parcelId) return null;
  if (!tracked) return list.isError && list.data === undefined ? { state: { favourite: null, busy: false, failed: null, unloaded: true }, onHeart } : null;
  return { state: { favourite: current, busy, failed, unloaded: false }, onHeart };
}

/** MF-157 (task-569, PLAN-569-v3 section 3.5; RR-1268, RR-1286 item 4): the concept heart's state and press for one lot, for task-568 to draw. null when the lot
 *  is not saved or there is no lot (the useHeart form). A press on the saved concept clears it and keeps its option; a press on another concept saves it
 *  with its option. The stored concept is passed through as the list holds it (the fallback when the page no longer offers it is task-568's). */
export function useConceptHeart(
  parcelId: string | undefined, list: { data?: TrackedList; isError: boolean }, tracked: boolean,
): { state: { option: string | null; concept: string | null; busy: boolean; failed: string | null }; onConceptHeart: (option: string, assetId: string) => void } | null {
  const { favourite: write } = useTrackedLotWrites();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState<string | null>(null);
  const lot = list.data?.lots.find((l) => l.parcelId === parcelId);
  const option = lot?.favourite ?? null;
  const concept = lot?.concept ?? null;
  const onConceptHeart = useCallback((pressed: string, assetId: string) => {
    if (!parcelId || inFlight.has(parcelId)) return;
    inFlight.add(parcelId);
    setBusy(true);
    write(parcelId, pressed, concept === assetId && option === pressed ? null : assetId)
      .then(() => { setFailed(null); successNotification(); })
      .catch(() => { setFailed(pressed); errorNotification(); })
      .finally(() => { setBusy(false); inFlight.delete(parcelId); });
  }, [parcelId, option, concept, write]);
  if (!parcelId || !tracked) return null;
  return { state: { option, concept, busy, failed }, onConceptHeart };
}
