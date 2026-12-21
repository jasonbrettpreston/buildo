// 🔗 SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.9 (user-input fields), §11b; docs/specs/00-architecture/90_auth_and_access.md §11
//
// MF-143 (task-555, PLAN-555-v4 section 3.1; RR-1226, RR-1222 item 4, RR-1228) · POST /api/parcels/house-details: a signed-in user enters the existing
// house of one lot (the footprint in square feet, the storeys, the basement) once; it is shared with every viewer of the lot. The order of the
// sibling /api/parcels/lot-size: (1) the session, the first await, 401; (2) the switch in the one settings read, 403 ENTRY_OFF before any other read
// or write and before the body; (3) the shared parcel_tool gate, 403; (4) the strict body (INVALID_JSON; an extra key or a bad parcel_id is the
// generic 400; else the field answers footprint, basement, storeys, the library's order); (5) the rate limit, only for a body that passed;
// (6) ONE transaction (404 unknown lot, 409 entered, task-556: then 400 FOOTPRINT_EXCEEDS_LOT, the footprint more than the ratio times the lot's effective
// area, RR-1241, RR-1259 item 1, else the three rows); a lost race on the active index is re-read through the pool and answered
// 409; (7) ensureLotRecord after the commit (its outcome joins the log; a failed store still answers 200). One log line per request, never the body.
import type { NextRequest } from 'next/server';
import { withApiEnvelope } from '@/lib/api/with-api-envelope';
import { getCurrentUserContext } from '@/lib/auth/get-user-context';
import { withRateLimit } from '@/lib/auth/rate-limit';
import { pool, withTransaction } from '@/lib/db/client';
import { ok, err } from '@/features/leads/api/envelope';
import { badRequestZod, forbiddenSubscription, internalError, rateLimited, unauthorized } from '@/features/leads/api/error-mapping';
import { logInfo } from '@/lib/logger';
import { parcelToolAccess } from '@/lib/parcels/tool-gate';
import {
  HouseDetailsRace,
  HouseDetailsRefusal,
  houseDetailsFieldRefusal,
  insertHouseDetailsEntry,
  readHouseDetailsSettings,
  readStoredHouseDetails,
} from '@/lib/parcels/house-details-entry';
import { ensureLotRecord } from '@/lib/parcels/report-record';
import { HouseDetailsEntryResponseSchema, parseHouseDetailsBody } from './types';

const TAG = '[api/parcel-house-details]';
const ROUTE = 'POST /api/parcels/house-details';
/** The log outcome per refusal code: each refusal is its own outcome word. */
const OUTCOME: Record<string, string> = {
  HOUSE_DETAILS_ALREADY_ENTERED: 'already_entered',
  PARCEL_NOT_FOUND: 'not_found',
  FOOTPRINT_NOT_ALLOWED: 'footprint_not_allowed',
  BASEMENT_REQUIRED: 'basement_required',
  STOREYS_NOT_ALLOWED: 'storeys_not_allowed',
  FOOTPRINT_EXCEEDS_LOT: 'footprint_exceeds_lot', // task-556 (MF-144, PLAN-556-v5 section 3.4): the wild-mistake refusal, inside the transaction
};
const RATE_WINDOW_SEC = 86_400; // "a day"; the count is the admin setting house_details_entries_per_day

export const POST = withApiEnvelope(async function POST(request: NextRequest) {
  // 1. Auth — the first call (Spec 90 §11).
  const ctx = await getCurrentUserContext(request, pool, { needsTrade: false });
  if (!ctx) return unauthorized();
  const t0 = Date.now();
  const done = (outcome: string, parcel_id: string | null, record: unknown = null) =>
    logInfo(TAG, 'house details entry', { user_id: ctx.uid, outcome, parcel_id, duration_ms: Date.now() - t0, record });
  const refuse = (r: HouseDetailsRefusal, parcel_id: string | null) => {
    done(OUTCOME[r.code] ?? r.code.toLowerCase(), parcel_id);
    return err(r.code, r.message, r.status, r.details);
  };

  try {
    // 2. The switch: OFF refuses before any other read or write.
    const settings = await readHouseDetailsSettings(pool);
    if (!settings.enabled) {
      done('entry_off', null);
      return err('ENTRY_OFF', 'House details entry is not open yet', 403);
    }

    // 3. Entitlement gate — before the body is read (the shared parcel_tool gate).
    if ((await parcelToolAccess(pool, ctx)) === null) {
      done('forbidden', null);
      return forbiddenSubscription();
    }

    // 4. Strict body parse, then the field answers in the library's order.
    let raw: unknown;
    try {
      raw = await request.json();
    } catch {
      done('bad_request', null);
      return err('INVALID_JSON', 'Request body is not valid JSON', 400);
    }
    const parsed = parseHouseDetailsBody(raw);
    if (!parsed.ok) {
      if (parsed.generic) {
        done('bad_request', null); // never the body
        return badRequestZod(parsed.zod);
      }
      const r = houseDetailsFieldRefusal(parsed.fields, parsed.raw, settings);
      if (!r) throw new Error('house details parse faulted with no field answer'); // a faulted parse always names a field
      return refuse(r, null);
    }
    const body = parsed.body;
    const rangeRefusal = houseDetailsFieldRefusal(new Set(), body as unknown as Record<string, unknown>, settings);
    if (rangeRefusal) return refuse(rangeRefusal, null);

    // 5. Rate: the admin-editable entries a day, through the existing limiter (a refused body is not counted).
    const rl = await withRateLimit(request, { key: `parcels-house-details:${ctx.uid}`, limit: settings.per_day, windowSec: RATE_WINDOW_SEC });
    if (!rl.allowed) {
      done('rate_limited', body.parcel_id);
      return rateLimited(rl.remaining, RATE_WINDOW_SEC);
    }

    // 6. One transaction.
    try {
      const house_details = await withTransaction((client) => insertHouseDetailsEntry(client, body, ctx.uid, settings));
      // After the insert has committed; never throws (a failed store is logged by the writer); its outcome joins the log line.
      const record = await ensureLotRecord(body.parcel_id, 'owner_input');
      done('stored', body.parcel_id, record);
      return ok(HouseDetailsEntryResponseSchema.parse({ house_details }));
    } catch (cause) {
      const refusal = cause instanceof HouseDetailsRace ? await readStoredHouseDetails(pool, body.parcel_id) : cause;
      if (refusal instanceof HouseDetailsRefusal) return refuse(refusal, body.parcel_id);
      throw cause;
    }
  } catch (cause) {
    return internalError(cause, { route: ROUTE, user_id: ctx.uid });
  }
});
