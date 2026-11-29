// 🔗 SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (Tracked Lots, MF-51); docs/specs/03-mobile/90_mobile_engineering_protocol.md §11
//              (the auth call is the first call); docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.7 (the meter stays in the lookup route).
//
// GET, POST, DELETE /api/parcels/tracked — MF-51 (task-269, McApp card 3; PLAN-269-v6 S2; RR-0535 "Q0 A", own table). The lot-size route pattern:
//   1. auth — getCurrentUserContext FIRST (401).
//   2. the parcel-tool gate — parcelToolAccess on every verb (403 before any parcel work; a no-plan and a cancelled_pending_deletion account both 403).
//   3. rate — the existing withRateLimit in its own bucket parcels-tracked:{uid}, a 60 s window, the limit from the existing setting
//      parcel_entitlement_read_per_min (readSearchSettings().entitlement_per_min); never the parcels-entitlement bucket -> 429.
//   4. the work — the list (src/lib/parcels/tracked.ts, stored results only, RR-0543), or the strict body { parcel_id } then add / remove.
// ST.P1 (task-265, trigger 2): after a POST adds or finds the row, storeTrackedRecord makes the lot's record current, only for a lot already counted in the
//   caller's report window while the live switch is on (src/lib/parcels/tracked.ts); a failed store is logged and the POST still answers.
// POST and DELETE never touch the report meter. POST twice is one row; POST of an unknown lot is 404; DELETE of an absent row is 200.
// Each handler sits in one try-catch that answers 500 without the raw error text (internalError logs it); one logInfo per call with uid, verb,
// outcome and duration_ms (never a lot list).
import type { NextRequest, NextResponse } from 'next/server';
import { withApiEnvelope } from '@/lib/api/with-api-envelope';
import { getCurrentUserContext } from '@/lib/auth/get-user-context';
import { withRateLimit } from '@/lib/auth/rate-limit';
import { pool } from '@/lib/db/client';
import { ok, err } from '@/features/leads/api/envelope';
import { badRequestZod, forbiddenSubscription, internalError, notFound, rateLimited, unauthorized } from '@/features/leads/api/error-mapping';
import { readSearchSettings } from '@/lib/admin/parcel-lookup';
import { logInfo } from '@/lib/logger';
import { parcelToolAccess, type ParcelToolAccess } from '@/lib/parcels/tool-gate';
import { addTrackedLot, listTrackedLots, removeTrackedLot, storeTrackedRecord } from '@/lib/parcels/tracked';
import { TrackedListResponseSchema, TrackedLotBodySchema, TrackedWriteResponseSchema } from './types';

const TAG = '[api/parcels-tracked]';
const RATE_WINDOW_SEC = 60; // "a minute"; the count is the setting parcel_entitlement_read_per_min

type Verb = 'GET' | 'POST' | 'DELETE';
type Gate = { ok: true; uid: string; access: ParcelToolAccess; done: (outcome: string, extra?: Record<string, unknown>) => void } | { ok: false; res: NextResponse };

/** Steps 1 to 3, in order. */
async function gate(request: NextRequest, verb: Verb): Promise<Gate> {
  const ctx = await getCurrentUserContext(request, pool, { needsTrade: false });
  if (!ctx) return { ok: false, res: unauthorized() };
  const t0 = Date.now();
  const done = (outcome: string, extra: Record<string, unknown> = {}) => logInfo(TAG, 'tracked lots', { uid: ctx.uid, verb, outcome, duration_ms: Date.now() - t0, ...extra });
  const access = await parcelToolAccess(pool, ctx);
  if (access === null) {
    done('forbidden');
    return { ok: false, res: forbiddenSubscription() };
  }
  const limit = (await readSearchSettings(pool)).entitlement_per_min;
  const rl = await withRateLimit(request, { key: `parcels-tracked:${ctx.uid}`, limit, windowSec: RATE_WINDOW_SEC });
  if (!rl.allowed) {
    done('rate_limited');
    return { ok: false, res: rateLimited(rl.remaining, RATE_WINDOW_SEC) };
  }
  return { ok: true, uid: ctx.uid, access, done };
}

/** The strict body { parcel_id }. */
async function parcelIdOf(request: NextRequest): Promise<{ ok: true; parcelId: string } | { ok: false; res: NextResponse }> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return { ok: false, res: err('INVALID_JSON', 'Request body is not valid JSON', 400) };
  }
  const parsed = TrackedLotBodySchema.safeParse(raw);
  return parsed.success ? { ok: true, parcelId: parsed.data.parcel_id } : { ok: false, res: badRequestZod(parsed.error) };
}

export const GET = withApiEnvelope(async function GET(request: NextRequest) {
  try {
    const g = await gate(request, 'GET');
    if (!g.ok) return g.res;
    const list = await listTrackedLots(pool, g.uid, { access: g.access });
    g.done('listed');
    return ok(TrackedListResponseSchema.parse(list));
  } catch (cause) {
    return internalError(cause, { route: 'GET /api/parcels/tracked' });
  }
});

export const POST = withApiEnvelope(async function POST(request: NextRequest) {
  try {
    const g = await gate(request, 'POST');
    if (!g.ok) return g.res;
    const body = await parcelIdOf(request);
    if (!body.ok) {
      g.done('bad_request');
      return body.res;
    }
    const outcome = await addTrackedLot(pool, g.uid, body.parcelId);
    if (outcome === 'not_found') {
      g.done(outcome);
      return notFound('Lot not found');
    }
    // ST.P1 trigger 2: the record write; it never throws, and its outcome is logged in the same line as the add.
    const record = await storeTrackedRecord(pool, g.uid, body.parcelId, { access: g.access });
    g.done(outcome, { record });
    return ok(TrackedWriteResponseSchema.parse({ parcelId: body.parcelId, tracked: true }));
  } catch (cause) {
    return internalError(cause, { route: 'POST /api/parcels/tracked' });
  }
});

export const DELETE = withApiEnvelope(async function DELETE(request: NextRequest) {
  try {
    const g = await gate(request, 'DELETE');
    if (!g.ok) return g.res;
    const body = await parcelIdOf(request);
    if (!body.ok) {
      g.done('bad_request');
      return body.res;
    }
    g.done(await removeTrackedLot(pool, g.uid, body.parcelId));
    return ok(TrackedWriteResponseSchema.parse({ parcelId: body.parcelId, tracked: false }));
  } catch (cause) {
    return internalError(cause, { route: 'DELETE /api/parcels/tracked' });
  }
});
