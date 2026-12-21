// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-73 (the house details input), FE-74 (the house details page);
//            docs/specs/03-mobile/99_mobile_state_architecture.md §7.2 (invalidate telemetry before the bare invalidate), §4 B1 (the lookup key);
//            docs/specs/03-mobile/90_mobile_engineering_protocol.md §7 (the dated offline exception of task-556: the submit is not queued).
//
// MF-144 (task-556, PLAN-556-v5 section 3.7; RR-1228, RR-1241, RR-1259 item 2) · the phone's house details POST. submit(form) reads the typed footprint
// text HERE only (commas and spaces removed, then Number; the bindings hold no maths, FE-05), checks it against the server's footprint minimum and the
// basement choice, then POSTs once to /api/parcels/house-details. useMutation with retry 0 and networkMode 'always' (the buildAnswerParcelLookupOptions
// form): a failed submit is never re-sent by the library. A 200 and a 409 call logQueryInvalidate('parcel-lookup') and invalidate ['parcel-lookup',
// parcelId] once (the 409 invalidate is a read of the stored entry, not a re-post); nothing else invalidates. A 409 and a 429 lock the form (never re-post).
// Each outcome is a line KEY the house details section's parts carry (never the server's words); haptics from mobile/src/lib/haptics.ts. Offline: the
// POST is attempted once, never queued or re-sent, and its network failure answers the offline line (a queued entry could land after the user left
// and spend one of the day's tries; pending the operator, plan section 14). A 200 also locks the form until the page re-read draws the entered state
// (task-556 output review round 1, review#1 and review#3, dated 2026-12-21). One submit at a time: a tap while one is in flight answers busy and sends nothing. Nothing is written to MMKV or a store.
import { useCallback, useRef } from 'react';
import { useMutation, useQueryClient, type QueryClient } from '@tanstack/react-query';
import { fetchWithAuth } from '@/lib/apiClient';
import { ApiError, HOUSE_DETAILS_HIT_CODE, HOUSE_DETAILS_PATH, HouseDetailsRefusalError, NetworkError, RateLimitError } from '@/lib/errors';
import { logQueryInvalidate } from '@/lib/queryTelemetry';
import { errorNotification, successNotification } from '@/lib/haptics';

export type HouseBasement = 'none' | 'unfinished' | 'finished';
/** The line keys of the house details section (its parts line.<key>). */
export type HouseLine = 'footprint' | 'basement' | 'too_large' | 'hit' | 'sign_in' | 'offline' | 'error' | 'rate_limited';
/** What the host holds: the typed text, the storeys value of the shown item, the chosen basement, and the server's footprint minimum. */
export type HouseForm = { text: string; storeys: number; basement: HouseBasement | null; minSqft: number };
/** line null: stored (the lookup is re-read). locked: the form takes no further submit (409, 429). busy: a submit was already in flight. */
export type HouseOutcome = { line: HouseLine | null; locked: boolean; busy?: boolean };
type HousePost = { parcel_id: string; footprint_sqft: number; storeys: number; basement: HouseBasement };

const STRIP = /[\s,]/g;
const PLAIN_NUMBER = /^\d+(\.\d+)?$/;
/** The typed footprint as a number: commas and spaces removed, then a plain decimal only (so 1.5.2, words and empty read null). */
export function parseFootprintText(text: string): number | null {
  const t = text.replace(STRIP, '');
  if (!PLAIN_NUMBER.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

/** The local checks, in the mock's order (footprint, then basement): the line, or null when the form may be sent. */
export function houseFormLine(f: HouseForm): 'footprint' | 'basement' | null {
  const n = parseFootprintText(f.text);
  if (n === null || n < f.minSqft) return 'footprint';
  if (f.basement === null) return 'basement';
  return null;
}

/** The 409 (the hit): the route's code, kept by apiClient. */
const isHit = (err: unknown): boolean => err instanceof HouseDetailsRefusalError && err.code === HOUSE_DETAILS_HIT_CODE;
/** The 401 apiClient throws after its one refresh (ApiError(401, 'Unauthorized'), apiClient.ts); matched by its message so this file holds no status number. */
const UNAUTHORIZED = 'Unauthorized';
const REFUSAL_LINE: Record<string, HouseLine> = { FOOTPRINT_NOT_ALLOWED: 'footprint', BASEMENT_REQUIRED: 'basement', FOOTPRINT_EXCEEDS_LOT: 'too_large' };
/** A failed POST to its outcome: 409 the hit line (locked), 429 the rate_limited line (locked), 401 sign_in, offline, the three field refusals their own
 *  lines, every other refusal and failure the error line. */
export function houseErrorOutcome(err: unknown): HouseOutcome {
  if (err instanceof RateLimitError) return { line: 'rate_limited', locked: true };
  if (err instanceof NetworkError) return { line: 'offline', locked: false };
  if (isHit(err)) return { line: 'hit', locked: true };
  if (err instanceof HouseDetailsRefusalError && REFUSAL_LINE[err.code] !== undefined) return { line: REFUSAL_LINE[err.code] as HouseLine, locked: false };
  if (err instanceof ApiError && err.message === UNAUTHORIZED) return { line: 'sign_in', locked: false };
  return { line: 'error', locked: false };
}

const reread = (qc: QueryClient, parcelId: string): void => {
  logQueryInvalidate('parcel-lookup');
  void qc.invalidateQueries({ queryKey: ['parcel-lookup', parcelId] });
};

/** The mutation options: one POST, no retry, sent whatever the network state (the offline answer is the hook's line, never a queued entry). */
export function buildHouseDetailsOptions(qc: QueryClient, parcelId: string) {
  return {
    mutationFn: (body: HousePost) => fetchWithAuth<unknown>(HOUSE_DETAILS_PATH, { method: 'POST', body: JSON.stringify(body) }),
    retry: false,
    networkMode: 'always',
    onSuccess: () => reread(qc, parcelId),
    onError: (err: unknown) => { if (isHit(err)) reread(qc, parcelId); },
  } as const;
}

/** The house details submit of one lot (the route passes it to the report host). */
export function useHouseDetails(parcelId: string): (f: HouseForm) => Promise<HouseOutcome> {
  const qc = useQueryClient();
  const { mutateAsync } = useMutation(buildHouseDetailsOptions(qc, parcelId));
  const inFlight = useRef(false);
  return useCallback(async (f: HouseForm): Promise<HouseOutcome> => {
    if (inFlight.current) return { line: null, locked: false, busy: true };
    const local = houseFormLine(f);
    const footprint = parseFootprintText(f.text);
    if (local !== null || footprint === null || f.basement === null) {
      errorNotification();
      return { line: local ?? 'footprint', locked: false };
    }
    inFlight.current = true;
    try {
      await mutateAsync({ parcel_id: parcelId, footprint_sqft: footprint, storeys: f.storeys, basement: f.basement });
      successNotification();
      return { line: null, locked: true };
    } catch (err) {
      errorNotification();
      return houseErrorOutcome(err);
    } finally {
      inFlight.current = false;
    }
  }, [mutateAsync, parcelId]);
}
