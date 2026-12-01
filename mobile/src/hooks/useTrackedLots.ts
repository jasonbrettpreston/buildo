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
// It does not reuse the lead-gen save machinery (useSaveLead, admin_watchlist, /api/leads/save): MaxBLD is its own product (OD5).
import { useCallback } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import * as Sentry from '@sentry/react-native';
import { z } from 'zod';
import { fetchWithAuth } from '@/lib/apiClient';
import { logQueryInvalidate } from '@/lib/queryTelemetry';
import { useAuthStore } from '@/store/authStore';
import { ParcelLookupSchemaError, shouldRetryParcelLookup } from '@/hooks/useParcelLookup';
import { TRACKED_QUERY_KEY, withoutLot, type TrackedList } from '@/lib/trackedLots';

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
  })
  .strict()
  .refine((l) => l.maxBuild === null || l.optionId !== null, { message: 'maxBuild is null when optionId is null' })
  .refine((l) => l.optionId === null || l.maxBuild !== null || l.optionId === l.favourite, { message: 'an option with no size is the favourite only' })
  .refine((l) => l.optionId !== null || l.optionUnits === null, { message: 'optionUnits is null when optionId is null' });

export const TrackedListSchema = z
  .object({ lots: z.array(TrackedLotSchema), count: z.number().int().nonnegative(), jurisdiction: z.string().min(1).nullable() })
  .strict();

const TrackedWriteSchema = z.object({ parcelId: z.string().min(1), tracked: z.boolean() }).strict();

const PATH = '/api/parcels/tracked';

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

/** Track (POST) and remove (DELETE). Each resolves on a 200 and throws otherwise (the error goes to Sentry, never the token). */
export function useTrackedLotWrites(): { track: (parcelId: string) => Promise<void>; remove: (parcelId: string) => Promise<void> } {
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
  return { track, remove };
}
