// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §3 (API), §2.6 (a miss is a valid 200), §3.2 (the whitelist, the nullable `page`)
// SPEC LINK: docs/specs/00_engineering_standards.md §10.3 (API routes are thin: business logic belongs in src/lib)
//
// STD.ROUTE (task-383, Increment 1·B) · the lookup flow moved out of src/app/api/parcels/lookup/route.ts (lines moved, no behaviour change):
// resolve (direct id bypasses address parsing) -> the map read (only on the resolver's own seed) -> the lot's row and its payload -> the lot form -> the page
// (held for an unsure lot until semi=answered; else the stored read W, else the one-lot compute LOAD.1) -> the response -> the boundary parse.
// WHAT STAYS IN THE ROUTE (RR-0331, operator 2026-11-20 "2. y", MORNING-DECISIONS.md:1432: the report meter stays in the lookup route): auth, the entitlement
// gate, the query parse, the two rate buckets, the meter decision and its openReport call, the log line, the refusal mapping and the error boundary.
// This module imports no meter, entitlement or usage code and writes nothing; a thrown read or compute error propagates to the route's catch (a 500: no page, no meter).
// task-267 LOAD.2 (PLAN-267-v2 step 1; RR-0485 MD:2533; the 2026-11-25 phone walk, findings 22, 23, 30 and M1): the search only FINDS the lot. On the q form
// (findOnly) neither the stored read nor the compute runs and page is null; the report is read or computed once, on the parcelId read the pick opens.
// The fast read (fast=1, step 2) is the parcelId form that never computes: the stored page if there is one, else the What we checked view
// (readFastChecked below, which takes the route's db handle), else nothing. A failed checked read or an unusable checked view is null, never a 500; its
// problem is returned to the route, which logs it (this module still imports no logger).
// Prior text: the q form read the stored page and ran the compute too (lookup-flow.ts:79-90 at 2fd2f6042).
// The raw q is never logged here or returned beyond the resolver's own fields (Spec 100 §2.8).
// task-454 SEARCHFIX.6 (MORNING-DECISIONS.md:1494; Spec 128 Rule 3): the route reads the search settings once (readSearchSettings, re-exported here so
// the route keeps importing no resolver module) and passes the candidate cap in; this module reads no setting.
// ST.P1 (task-265; RR-0271 MD:1063; RR-0555 "A"): the page comes from readOrComputeLot (src/lib/parcels/report-record.ts) in place of the stored read and
// the compute: the current record is served, else (not on the fast read) the one-lot compute runs and its record comes back as a PENDING write, returned
// to the route in LookupFlowResult.pendingRecord. This module still writes nothing and imports no logger: the route writes the record only after its
// meter answers counted, already_counted or unmetered. The held, q-form and fast guards stay in front of it; the fast read never computes, so a stale
// record there gives the What we checked view, never a stale page. Prior text: readCustomerPageResponse, then computeCustomerPageResponse on its miss.
import { resolveAddress, fetchParcelById, fetchCoaProjects } from '@/lib/admin/parcel-lookup';
export { readSearchSettings } from '@/lib/admin/parcel-lookup';
import { assembleConsumerPayload, assembleLotMap } from '@/lib/parcels/consumer-lookup';
import { resolveLotMap } from '@/lib/parcels/lot-map';
import { readLotForm } from '@/lib/parcels/lot-form';
import { mobilePageView } from '@/lib/parcels/report-page';
import { roofFormsOf } from '@/lib/parcels/report-page';
import { readOrComputeLot, type PendingRecord } from '@/lib/parcels/report-record';
import { readWhatWeChecked } from '@/lib/parcels/what-we-checked';
import type { Queryable } from '@/lib/parcels/report-check-pace';
import { buildTree, validScenes, viewOf } from '@/lib/surfaces/report/core';
import { pool } from '@/lib/db/client';
import { pictureLabelOf, readOptionPictureSet, REPORT_SIGNER, sceneFactsOf, type PictureFacts } from '@/lib/report-projection/pictures';
import { reportCtx } from '@/lib/surfaces/report/data';
import { CheckedViewSchema, ConsumerParcelLookupResponseSchema, type CheckedView, type ConsumerParcelLookupResponse } from '@/app/api/parcels/lookup/types';

const MOBILE_TARGET = 'mobile';
/** task-485: a page text of the report (report-presentation.json page): the caption (picture.caption, departure ruling 5, the words B5:93 draws, 'Not from a survey. Illustrative.') and the option labels the pictures carry. */
const pageText = (key: string): string => String((reportCtx.content as { page: Record<string, unknown> }).page[key] ?? '');
/** task-501 A1: the compute phases as readOrComputeLot answers them (the type through the record writer, so report-compute.ts keeps its one importer and
 *  the import lines stay as pinned: customer-report-compute C6, parcels-lookup-page T-B3). */
type ComputePhasesOrNull = Awaited<ReturnType<typeof readOrComputeLot>>['phases'];

/** task-501 A2: the one form of the phone's send time the log keeps (an ISO UTC time, whole seconds or milliseconds). */
const CLIENT_SENT_AT_FORM = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d{3})?Z$/;

/**
 * task-501 A2 (PLAN-501-v3 section 3 A2; RR-0685 Q2, MORNING-DECISIONS.md:3533 "Q2 y", read at :3534 as: the worker card also logs the phone's send
 * time): the x-client-sent-at request header as the lookup log keeps it. Only the strict ISO form that Date.parse reads is kept, in the one ISO form;
 * anything else (no header, another form, an impossible date, an email, a raw q) is null, so the log never holds the header's own text. The phone and
 * server clocks differ: the value serves same-device ordering and a coarse clock check only, never a wait or a queueing delay.
 */
export function readClientSentAt(raw: string | null): string | null {
  if (raw === null || !CLIENT_SENT_AT_FORM.test(raw)) return null;
  const at = Date.parse(raw);
  return Number.isNaN(at) ? null : new Date(at).toISOString();
}

/**
 * task-267 LOAD.2 (PLAN-267-v2 step 2; X-4 a): the What we checked view of one lot for the fast read. readWhatWeChecked (MF-62) gives the paced lines or null;
 * the core builds them into a loading tree and projects the mobile view with no skip href (no Skip is drawn, RR-0176), and only `checked` is sent. Any
 * failure (a core refusal, a shape the strict schema refuses, a thrown read) is null with its problem named for the route's log: this screen never fails a
 * lookup. A producer null (unknown lot, unusable pace) is null with no problem (readWhatWeChecked logs its own).
 */
export async function readFastChecked(db: Queryable, parcelRef: string): Promise<{ checked: CheckedView | null; problem: string | null }> {
  try {
    const w = await readWhatWeChecked(db, parcelRef);
    if (w === null) return { checked: null, problem: null };
    // task-574 (MF-161; RR-1346): the lot facts leave before core (core refuses a stray key, core.ts CHECKED_KEYS) and ride in the checked view, parsed strict.
    const { lot, ...lines } = w;
    const view = viewOf(buildTree({ lifecycle: 'loading', what_we_checked: lines }, reportCtx), { target: MOBILE_TARGET }, reportCtx) as { checked?: unknown };
    return { checked: CheckedViewSchema.parse({ ...(view.checked as object), lot }), problem: null };
  } catch (err) {
    return { checked: null, problem: err instanceof Error ? err.name : 'unknown' };
  }
}

export interface LookupFlowResult {
  /** The assembled response before the boundary parse (the route logs from it, as before). */
  response: ConsumerParcelLookupResponse;
  /** The same shape after the .strict() boundary parse: what the route sends. A parse failure throws, before the meter. */
  body: ConsumerParcelLookupResponse;
  /** The matched parcels.parcel_id of the fetched row: the meter's subject_key (R-04 parcel_ref), never request text. Null on a miss. */
  parcelRef: string | null;
  /** LOAD.1: where the page came from (logged, never its content). */
  pageSource: 'stored' | 'computed' | 'none';
  /** LOAD.1: the compute entry's time when it ran (a compute that ends in a miss is timed too), null when W served the page or the lot was held. */
  computeMs: number | null;
  /** task-501 A1: where the compute's time went (logged as compute_phases, never sent); null unless the page was computed. */
  computePhases: ComputePhasesOrNull;
  /** task-267: the fast read's checked-view problem (an error name, never content), for the route's log; null when none. */
  checkedProblem: string | null;
  /** ST.P1: the computed lot's record, written by the route only after the meter answers counted, already_counted or unmetered; null when nothing was computed. */
  pendingRecord: PendingRecord | null;
}

/** The query schema (ConsumerParcelLookupQuerySchema) guarantees exactly one of q | parcelId, so q is set whenever parcelId is not; this narrows the type without a non-null assertion. */
function requireQ(q: string | undefined): string {
  if (q === undefined) throw new Error('lookup-flow: neither q nor parcelId (the query schema guarantees one)');
  return q;
}

export async function runLookupFlow(input: {
  q?: string | undefined; parcelId?: string | undefined; semi?: string | undefined; candidateCap: number;
  /** task-267: the fast read (fast=1) with the route's db handle for the checked read; absent on every other read. */
  fast?: { db: Queryable } | undefined;
}): Promise<LookupFlowResult> {
  const { q, parcelId, semi, candidateCap, fast } = input;
  // task-267 (PLAN-267-v2 step 1): the q form only finds the lot; the stored read and the compute run on the parcelId form only.
  const findOnly = parcelId === undefined;
  // Resolution: direct id (candidate click) bypasses address parsing.
  const resolved = parcelId
    ? { match: { parcelId, matchType: 'direct' as const, address: '' }, candidates: [], truncated: false, resolution: 'unique' as const, lotMap: null }
    : await resolveAddress(requireQ(q), { classifyUnlinked: true, matchMistyped: true, candidateCap });

  // The map read runs only on the resolver's own seed (never on the parcelId path).
  const map = resolved.lotMap ? assembleLotMap(await resolveLotMap(resolved.lotMap)) : null;

  let response: ConsumerParcelLookupResponse = {
    match: resolved.match,
    candidates: resolved.candidates,
    warnings: resolved.truncated ? ['more matches exist — refine the address (e.g. add a unit number)'] : [],
    parcel: null,
    resolution: resolved.resolution,
    map,
    page: null,
    lotForm: null,
    whatWeChecked: null,
  };

  let parcelRef: string | null = null;
  let pageSource: 'stored' | 'computed' | 'none' = 'none';
  let computeMs: number | null = null;
  let computePhases: ComputePhasesOrNull = null;
  let checkedProblem: string | null = null;
  let pendingRecord: PendingRecord | null = null;
  if (resolved.match) {
    const row = await fetchParcelById(resolved.match.parcelId);
    if (!row) {
      // An unknown parcelId (dangling id / direct path) is a 200 miss, NOT a 404 (§2.6).
      response = { match: null, candidates: [], warnings: [], parcel: null, resolution: 'no_match', map: null, page: null, lotForm: null, whatWeChecked: null };
    } else {
      const nbhdId = row.neighbourhood_id == null ? null : Number(row.neighbourhood_id);
      const coaProjects = await fetchCoaProjects(nbhdId); // NULL-neighbourhood → []
      const { payload, warnings } = assembleConsumerPayload(row, coaProjects);
      parcelRef = String(row.parcel_id);
      // MF-48 Stage B (B-3 a): the report page view from the lot's producer response, through MF-57's core; null while no producer has the lot.
      // LOAD.1 (task-266): W first; on its miss the one-lot compute (the same pure core the pipeline step runs; no write). It answers null while the web
      // live switch is off, for a lot with no Layer 2 stamp, and for no such parcel. A compute error throws to the route's catch (500): no page, no meter.
      // SEMI-B: the lot form from the view (one indexed read), so the app can ask the one question BEFORE the report shows when it is unsure.
      const lotForm = await readLotForm(parcelRef);
      let pageResponse: Record<string, unknown> | null = null;
      let pictureFacts: Record<string, PictureFacts> | undefined;
      // SRCH.METER-2 (task-360, RR-0278): an unsure lot's page is HELD until the semi answer (semi=answered, the task-319 flag): neither the stored read nor
      // the compute runs for a held lot (the compute can take many seconds) and `page` is null. `unsure` is the server's own read of the view, never request text.
      const held = lotForm?.unsure === true && semi !== 'answered';
      // task-267: findOnly (the q form) skips the stored read and the compute; the fast read skips the compute only.
      // ST.P1: one call for both (the current record, else the compute and its pending record); its compute time is logged even when it ends in a miss.
      if (!held && !findOnly) {
        const lot = await readOrComputeLot(parcelRef, { compute: fast === undefined });
        pageSource = lot.source;
        computeMs = lot.computeMs;
        computePhases = lot.phases;
        pendingRecord = lot.pending;
        pageResponse = lot.response;
        pictureFacts = lot.picture_facts;
      }
      // task-485 (MF-130; RR-0923 (a), fe.54): the options' main pictures, injected beside the tree by option id, only when a page exists; the fast read
      // skips them. The read never throws: a failure is logged and gives no pictures (the MF-38 empty state).
      // task-525 (MF-135; plan C2 (c)): the picture set (main pictures and concepts, one read, one sign batch, one deadline) is read BEFORE the page is built,
      // so buildPage sees the concepts key; the page is built from a request-scoped copy, and lot.response, the stored record and the pending record are never
      // mutated. With no concepts the page is task-485's, byte for byte.
      // task-586 (MF-171): the picture options in one const, so the roof forms' second picture read uses the same ones.
      const pictureOpts = { caption: pageText('picture.caption'), labelOf: (o: string) => pictureLabelOf(o, (reportCtx.content as { page: Record<string, unknown> }).page), now: Date.now };
      const set = pageResponse !== null && fast === undefined && pictureFacts !== undefined
        ? await readOptionPictureSet(pool, pictureFacts, REPORT_SIGNER, pictureOpts)
        : null;
      // task-525 (MF-135; plan C7 (b)): + sides, the From the side pictures, in the concepts form (in the copy only when not empty; on the page beside images).
      const concepts = set !== null && Object.keys(set.concepts).length > 0 ? set.concepts : null;
      const sides = set !== null && Object.keys(set.sides).length > 0 ? set.sides : null;
      const page = pageResponse === null ? null : mobilePageView(concepts === null && sides === null ? pageResponse : { ...pageResponse, ...(concepts !== null ? { concepts } : {}), ...(sides !== null ? { sides } : {}) });
      // task-574 (MF-161, A14; RR-1346, RR-1348 item 2): the per-option scene facts from the one resolver, whenever a page and its picture facts exist (the fast
      // stored read included); a bad entry is dropped (validScenes) and none left sends no key, so the saved picture stays.
      const scenes = page !== null && pictureFacts !== undefined ? validScenes(sceneFactsOf(pictureFacts)) : null;
      if (page !== null && scenes !== null) page.scenes = scenes;
      if (page !== null && set !== null) {
        if (Object.keys(set.images).length > 0) page.images = set.images;
        if (concepts !== null) page.concepts = concepts;
        if (sides !== null) page.sides = sides;
      }
      // task-586 (MF-171, ROOF.FORMS; RR-1393, RR-1350; plan rulings D1, H1): both roof forms of each shown roof option with a member, after the page, its
      // scenes and its pictures; never on the fast read. roofFormsOf never throws (it logs and drops a member); null sends no key, so the page is today's.
      const roofForms = page !== null && pageResponse !== null && fast === undefined && pictureFacts !== undefined
        ? await roofFormsOf(pageResponse, page, pictureFacts, set, { db: pool, signer: REPORT_SIGNER, opts: pictureOpts })
        : null;
      if (page !== null && roofForms !== null) page.roof_forms = roofForms as NonNullable<typeof page.roof_forms>;
      // task-556 (MF-144, PLAN-556-v5 section 3.3): the house details form's value, beside concepts and sides (validated by buildPage inside mobilePageView).
      const houseValue = (pageResponse as { house?: unknown } | null)?.house;
      if (page !== null && houseValue !== undefined) page.house = houseValue as NonNullable<typeof page.house>;
      // task-557 (MF-145, PLAN-557-v2 section 2.6): the chip counts, beside house (validated by buildPage inside mobilePageView).
      const countsValue = (pageResponse as { counts?: unknown } | null)?.counts;
      if (page !== null && countsValue !== undefined) page.counts = countsValue as NonNullable<typeof page.counts>;
      // task-267: the fast read sends the checked view only for a lot that is not held and has no stored page (the lines play while the report read computes).
      const fastChecked = fast !== undefined && page === null && !held ? await readFastChecked(fast.db, parcelRef) : null;
      const whatWeChecked = fastChecked?.checked ?? null;
      checkedProblem = fastChecked?.problem ?? null;
      response = {
        match: { ...resolved.match, address: resolved.match.address || String(row.__display_address ?? '') },
        candidates: [],
        warnings,
        parcel: payload,
        resolution: 'unique',
        map: null,
        page,
        lotForm,
        whatWeChecked,
      };
    }
  }

  // Boundary validation of OUR OWN assembled shape — the .strict() parse rejects any Tier-3 leak. It runs BEFORE the meter (the route's), so a response
  // that fails it charges nothing (MF-45 fold 3).
  const body = ConsumerParcelLookupResponseSchema.parse(response);
  return { response, body, parcelRef, pageSource, computeMs, computePhases, checkedProblem, pendingRecord };
}
