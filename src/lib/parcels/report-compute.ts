// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md §3.2 (the nullable `page`); docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.7,
//            §11b.2 dated note 2026-11-11 (never a second resolver); docs/specs/01-pipeline/69a_mcbylaw_register.md M-384 (Layer 3 is the step's own pure
//            core); docs/specs/00_engineering_standards.md (parameterised SQL; Standard 10.2: this file imports scripts/ code, it modifies none).
//
// LOAD.1 (task-266, Increment 1·B; operator "2. y", MORNING-DECISIONS.md:1061, RR-0271, and "task 341 approved", :1160) · the one-lot report compute at
// the lookup pick. When a user picks a lot and the stored read W (src/lib/parcels/report-page.ts) answers a miss (no stored record, or a stale one), the
// lookup route calls this entry, which computes THAT lot's rows in memory with the Layer 3 step's OWN pure core (materializeRows and buildSourceSql, the
// exports the pipeline step runs; never a copy of a formula), maps them to the stored-row shape and hands them to the shared projection
// (src/lib/report-projection/project.ts), then applies W's miss rule (pageForVerdict, one place). Nothing is written (the record write is ST.P1, task-265).
//
// THE GATE is the report-data switch alone, the first statement of the entry; RR-1259 item 3 (2026-12-21) is read as settling decision D-1 for the phone; no
// session gate and no admin condition. While the switch is false the entry answers null before any read and the core is never imported.
// Dated 2026-12-21 (task-556, MF-144, PLAN-556-v5 section 3.3; prior text kept): "THE GATE is the existing web live switch ALONE, the first statement of the
// entry: decision D-1 (who sees numbers before launch, task-348) is not ruled, so this adds no session gate, no admin condition and no new switch. While the
// switch is false the entry answers null before any read and the core is never imported: the compute is dark code at landing, as W is. A later ruling on
// D-1 changes that one expression and its one test (C1)."
// Null = a miss: the switch is off, no such parcel, no Layer 2 stamp for the lot, no batch row for it. A thrown query or a core error propagates (the
// route's error boundary makes it a 500 with no page and no meter); it is never read as a miss. No process cache: config and lookups are read per request.
// Server only: no meter, no entitlement, no usage, no user id, no write.
// Integrated with the board head (2026-11-19, merge ba7953933): the related run of the merge commit re-proves C1 to C9 on that head.
// ST.P1 (task-265; RR-0271 MD:1063 "ST.P1 at push 12 keeps the record write, read-before-compute and the stamp"; RR-0555 "A"): the entry is computeLot and
// it exposes its rows and stamp ONCE, with the page: the record writer (src/lib/parcels/report-record.ts, its one importer) builds the record from them
// and writes it after the meter (the route). This file still writes nothing. Before the compute it reads the DB clock and the lot's active owner entry
// stamp (readRecordInputs): the clock is the record's computed_at (the compute's start), the stamp the owner input the numbers are stamped with.
// Prior text: the entry was computeCustomerPageResponse and answered the page response only.
// task-501 Part A (PLAN-501-v3 section 3 A1; RR-0696 item 12, MORNING-DECISIONS.md:3589 "12 y", read at :3590 as "measure first"; RR-0749, MD:3887): the
// entry also returns where its time went (phases, whole ms; the lookup route logs them as compute_phases). The clocks start after the gate. Times only:
// no ref, q or address. core_ms is the core call alone; child_ms is null here (task-505, the child process, fills it). A miss returns null, as before.
// task-97 (MB-42, INC-6c; PLAN-97-v4 section 2.3): the entry also reads the lot-size read (readLotSizeRead, one statement) and sets two request fields on
// the one batch row it hands the core, never on another: owner_input (the typed house entries readRecordInputs returns, when there are any) and
// entered_lot_area_m2 (effectiveLotSize, the one FE-20 precedence, only when its provenance is user; a verified value is the City value). No second
// precedence is written; the batch runner never sets either field. With owner_input set the entry fails closed on a nonzero count of the census the
// core returns (numbers_without_trace, closure_violations, status_outside_closed_set, not_buildable_with_value). flags_missing is not read: the step
// descriptor rates it WARN, not blocking, and it is 0 to 3 on lots with no entry (lane correction under oracle ruling O97D point 4).
import { pool } from '@/lib/db/client';
import { pageForVerdict } from '@/lib/parcels/report-page';
import { projectStoredPage, type LotStamp, type StoredRow } from '@/lib/report-projection/project';
import { bylawResultsOrNone, houseInputOf, neighboursOrUnavailable, readBylawResults, readCoaNeighbours, readLotFacts, readRecordInputs, type RecordInputs } from '@/lib/report-projection/read-stored';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { MAXBLD_REPORT_DATA_LIVE } from '@/lib/surfaces/maxbld-web';
import { effectiveLotSize, readLotSizeRead } from '@/lib/parcels/lot-size-entry';

type Json = Record<string, unknown>;

/** The declared step setting the core's batch statement writes in as its population ids (a validated config list of decimal strings). For one lot the
 *  list is that lot alone, so the keyset bind [id - 1, 1] returns exactly that lot (the core's own statement, unchanged). */
const POPULATION_SETTING = 'compute_maxbld_scenarios_population_parcel_ids';

/** The two role-lookup reads of the step descriptor, as static statements (the runner reads them once per run; here once per request). A drift from the
 *  descriptor's declared lookup tables and columns fails src/tests/customer-report-compute.logic.test.ts (C2). */
const UNITS_SQL = 'SELECT unit_key, unit_id FROM bylaw_resolution_units';
const TEXTS_SQL = 'SELECT text_key, text FROM bylaw_resolution_texts';

/** task-97: the census counts of the core's own output that close a one-lot run with owner input (the step descriptor's FAIL rows). */
const CENSUS_CLOSE = ['numbers_without_trace', 'closure_violations', 'status_outside_closed_set', 'not_buildable_with_value'] as const;

interface Core {
  materializeRows(sourceRows: Json[], ctx: { config: Json; lookups: Json }): { rows: { e1: Json[] }; matched?: Record<string, unknown> };
  buildSourceSql(descriptor: unknown, config: Json, opts: Json): { batch_sql: string; batch_binds: string[] };
}
type ConfigReader = { resolveConfig(db: unknown, descriptor: unknown): Promise<{ values: Json }> };

/** A CommonJS module's export under either interop shape (named on the namespace, or on `default`). */
function exported<T>(mod: unknown, key: string): T {
  const m = mod as Record<string, unknown> & { default?: Record<string, unknown> };
  const v = m[key] ?? m.default?.[key];
  if (v === undefined) throw new Error(`report-compute: the step module does not export ${key}`);
  return v as T;
}

/** One core row as the stored read returns it: the same columns, the jsonb `switches` parsed (the core hands it over as JSON text at its write boundary). */
function toStoredRow(r: Json): StoredRow {
  return {
    building_type: String(r.building_type),
    field_id: String(r.field_id),
    increment: (r.increment ?? null) as StoredRow['increment'],
    status: String(r.status),
    value: (r.value ?? null) as StoredRow['value'],
    unit: (r.unit ?? null) as string | null,
    reason: (r.reason ?? null) as string | null,
    flags: (r.flags ?? null) as string[] | null,
    content_sha: (r.content_sha ?? null) as string | null,
    catalogue_sha: (r.catalogue_sha ?? null) as string | null,
    switchboard_sha: (r.switchboard_sha ?? null) as string | null,
    settings_sha: (r.settings_sha ?? null) as string | null,
    layer2_table_version: (r.layer2_table_version ?? null) as string | null,
    switches: (typeof r.switches === 'string' ? JSON.parse(r.switches) : r.switches ?? null) as NonNullable<StoredRow['switches']> | null,
  };
}

/**
 * task-501 A1: where one compute's time went, in whole ms. read_ms the lot facts and the record inputs; config_ms the step modules' import (their cost is
 * on the first call), the config read and the batch statement build; lookups_ms the two lookup reads; batch_sql_ms the batch statement; core_ms the core
 * call alone; child_ms the spawn and JSON round trip of a child process (null: no child yet, task-505); project_ms the projection and the miss rule.
 */
export interface ComputePhases { read_ms: number; config_ms: number; lookups_ms: number; batch_sql_ms: number; core_ms: number; child_ms: number | null; project_ms: number }

/** One lot computed: the page response (null when the miss rule refuses it), the lot's integer id, its Layer 2 stamp, the core's rows, the inputs read before the compute and (task-501) its phases. */
// task-485 (MF-130): + picture_facts, the facts each option's main picture is chosen by (projectStoredPage, typed through it so this file keeps its import list), never stored or sent.
export interface ComputedLot { response: Json | null; parcel_pk: number; stamp: LotStamp; rows: StoredRow[]; inputs: RecordInputs; phases?: ComputePhases; picture_facts?: ReturnType<typeof projectStoredPage>['picture_facts'] }

/** The whole ms from one clock read to the next (never below 0: a wall clock may step back). */
const spanMs = (from: number, to: number): number => Math.max(0, Math.round(to - from));

/**
 * The customer page for a lot the stored read missed, computed now, with the rows it was built from. `parcelRef` is parcels.parcel_id. Null = a miss (see
 * the header); otherwise `response` is the page response ({page, values, hidden, not_evaluated}) the record read would return had the same rows been stored.
 */
export async function computeLot(parcelRef: string): Promise<ComputedLot | null> {
  if (!MAXBLD_REPORT_DATA_LIVE) return null;
  const tRead = Date.now();
  const lot = await readLotFacts(pool, parcelRef);
  if (lot === null) return null;
  const inputs = await readRecordInputs(pool, lot.id);
  const lotSize = await readLotSizeRead(pool, parcelRef);
  const tConfig = Date.now();
  const core = await import('../../../scripts/lib/compute/compute-maxbld-scenarios.js');
  const configReader = await import('../../../scripts/lib/step/config.js');
  const descriptorModule = await import('../../../scripts/compute-maxbld-scenarios.descriptor.json');
  const descriptor: unknown = (descriptorModule as { default?: unknown }).default ?? descriptorModule;
  const materializeRows = exported<Core['materializeRows']>(core, 'materializeRows');
  const buildSourceSql = exported<Core['buildSourceSql']>(core, 'buildSourceSql');
  const resolveConfig = exported<ConfigReader['resolveConfig']>(configReader, 'resolveConfig');
  const { values: config } = await resolveConfig(pool, descriptor);

  const plan = buildSourceSql(descriptor, { ...config, [POPULATION_SETTING]: [String(lot.id)] }, {});
  if (plan.batch_binds.join() !== 'last_key,batch_size') throw new Error('report-compute: the core batch statement no longer binds last_key and batch_size');
  const tLookups = Date.now();
  const lookups = {
    bylaw_resolution_units: (await pool.query<Json>(UNITS_SQL)).rows,
    bylaw_resolution_texts: (await pool.query<Json>(TEXTS_SQL)).rows,
  };
  const tBatch = Date.now();
  const row = (await pool.query<Json>(plan.batch_sql, [lot.id - 1, 1])).rows[0];
  if (!row || Number(row.id) !== lot.id || !row.parcel || !row.lot) return null; // no batch row, another lot, no parcels row, or no Layer 2 stamp: a miss

  // task-97: the two request fields of this one row (see the header)
  const effective = lotSize === null ? null : effectiveLotSize(lotSize);
  const request: Json = {
    ...row,
    ...(inputs.owner_input !== null ? { owner_input: inputs.owner_input } : {}),
    ...(effective !== null && effective.provenance === 'user' ? { entered_lot_area_m2: effective.sqm } : {}),
  };

  const tCore = Date.now();
  const out = materializeRows([request], { config, lookups });
  if (inputs.owner_input !== null) {
    // task-97 review round 1 (p4#1, grounder Sonnet-Rule-O97): no census counts at all is a contract drift, not a zero: fail closed
    if (out.matched === undefined || out.matched === null) throw new Error('report-compute: the one-lot run with owner input failed closed: the core output has no census counts');
    for (const k of CENSUS_CLOSE) {
      const n = Number(out.matched?.[k] ?? 0);
      if (n !== 0) throw new Error(`report-compute: the one-lot run with owner input failed closed on the census count ${k} = ${n}`);
    }
  }
  const tProject = Date.now();
  const raw = row.lot as { lot_gate?: string | null; table_version?: string | null; evaluator_version?: string | null };
  const stamp: LotStamp = { lot_gate: raw.lot_gate ?? null, table_version: raw.table_version ?? null, evaluator_version: raw.evaluator_version ?? null };
  const rows = out.rows.e1.map(toStoredRow);
  // task-506 (MF-110 stage 2): the neighbours answer, read at open as the stored read takes it (its own client, the statement time limit; only it is
  // caught, so a failed read shows Not yet available and the page still serves). Its time falls inside project_ms; the phase keys do not move.
  const neighbours = await neighboursOrUnavailable(() => readCoaNeighbours(lot), lot.parcel_id);
  // task-520 (MF-125, FE-68; grounder Sonnet-Files-G520 ask 2, a reader the plan missed): the lot's stored by-law results, read as the customer read takes
  // them (its own client, the neighbours time limit; only it is caught, zero rows on a failure), so the computed page carries Sides and the list as W does.
  const bylaws = await bylawResultsOrNone(() => readBylawResults(lot), lot.parcel_id);
  // task-556 (MF-144, PLAN-556-v5 section 3.3): the house-details read, as the customer read takes it (a thrown settings read is logged and read as closed).
  const house = await houseInputOf(pool, lot.parcel_id, inputs.owner_input);
  const stored = projectStoredPage({ lot, stamp, rows, current: CURRENT_SEED_SHAS, neighbours, bylaws, house });
  const response = pageForVerdict(stored);
  const tEnd = Date.now();
  const phases: ComputePhases = {
    read_ms: spanMs(tRead, tConfig), config_ms: spanMs(tConfig, tLookups), lookups_ms: spanMs(tLookups, tBatch), batch_sql_ms: spanMs(tBatch, tCore),
    core_ms: spanMs(tCore, tProject), child_ms: null, project_ms: spanMs(tProject, tEnd),
  };
  return { response, parcel_pk: lot.id, stamp, rows, inputs, phases, picture_facts: stored.picture_facts };
}
