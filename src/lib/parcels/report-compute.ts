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
// THE GATE is the existing web live switch ALONE, the first statement of the entry: decision D-1 (who sees numbers before launch, task-348) is not ruled,
// so this adds no session gate, no admin condition and no new switch. While the switch is false the entry answers null before any read and the core is
// never imported: the compute is dark code at landing, as W is. A later ruling on D-1 changes that one expression and its one test (C1).
// Null = a miss: the switch is off, no such parcel, no Layer 2 stamp for the lot, no batch row for it. A thrown query or a core error propagates (the
// route's error boundary makes it a 500 with no page and no meter); it is never read as a miss. No process cache: config and lookups are read per request.
// Server only: no meter, no entitlement, no usage, no user id, no write.
// Integrated with the board head (2026-11-19, merge ba7953933): the related run of the merge commit re-proves C1 to C9 on that head.
// ST.P1 (task-265; RR-0271 MD:1063 "ST.P1 at push 12 keeps the record write, read-before-compute and the stamp"; RR-0555 "A"): the entry is computeLot and
// it exposes its rows and stamp ONCE, with the page: the record writer (src/lib/parcels/report-record.ts, its one importer) builds the record from them
// and writes it after the meter (the route). This file still writes nothing. Before the compute it reads the DB clock and the lot's active owner entry
// stamp (readRecordInputs): the clock is the record's computed_at (the compute's start), the stamp the owner input the numbers are stamped with.
// Prior text: the entry was computeCustomerPageResponse and answered the page response only.
import { pool } from '@/lib/db/client';
import { pageForVerdict } from '@/lib/parcels/report-page';
import { projectStoredPage, type LotStamp, type StoredRow } from '@/lib/report-projection/project';
import { readLotFacts, readRecordInputs, type RecordInputs } from '@/lib/report-projection/read-stored';
import { CURRENT_SEED_SHAS } from '@/lib/report-projection/seed-shas';
import { MAXBLD_WEB_LIVE } from '@/lib/surfaces/maxbld-web';

type Json = Record<string, unknown>;

/** The declared step setting the core's batch statement writes in as its population ids (a validated config list of decimal strings). For one lot the
 *  list is that lot alone, so the keyset bind [id - 1, 1] returns exactly that lot (the core's own statement, unchanged). */
const POPULATION_SETTING = 'compute_maxbld_scenarios_population_parcel_ids';

/** The two role-lookup reads of the step descriptor, as static statements (the runner reads them once per run; here once per request). A drift from the
 *  descriptor's declared lookup tables and columns fails src/tests/customer-report-compute.logic.test.ts (C2). */
const UNITS_SQL = 'SELECT unit_key, unit_id FROM bylaw_resolution_units';
const TEXTS_SQL = 'SELECT text_key, text FROM bylaw_resolution_texts';

interface Core {
  materializeRows(sourceRows: Json[], ctx: { config: Json; lookups: Json }): { rows: { e1: Json[] } };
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

/** One lot computed: the page response (null when the miss rule refuses it), the lot's integer id, its Layer 2 stamp, the core's rows and the inputs read before the compute. */
export interface ComputedLot { response: Json | null; parcel_pk: number; stamp: LotStamp; rows: StoredRow[]; inputs: RecordInputs }

/**
 * The customer page for a lot the stored read missed, computed now, with the rows it was built from. `parcelRef` is parcels.parcel_id. Null = a miss (see
 * the header); otherwise `response` is the page response ({page, values, hidden, not_evaluated}) the record read would return had the same rows been stored.
 */
export async function computeLot(parcelRef: string): Promise<ComputedLot | null> {
  if (!MAXBLD_WEB_LIVE) return null;
  const lot = await readLotFacts(pool, parcelRef);
  if (lot === null) return null;
  const inputs = await readRecordInputs(pool, lot.id);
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
  const lookups = {
    bylaw_resolution_units: (await pool.query<Json>(UNITS_SQL)).rows,
    bylaw_resolution_texts: (await pool.query<Json>(TEXTS_SQL)).rows,
  };
  const row = (await pool.query<Json>(plan.batch_sql, [lot.id - 1, 1])).rows[0];
  if (!row || Number(row.id) !== lot.id || !row.parcel || !row.lot) return null; // no batch row, another lot, no parcels row, or no Layer 2 stamp: a miss

  const out = materializeRows([row], { config, lookups });
  const raw = row.lot as { lot_gate?: string | null; table_version?: string | null; evaluator_version?: string | null };
  const stamp: LotStamp = { lot_gate: raw.lot_gate ?? null, table_version: raw.table_version ?? null, evaluator_version: raw.evaluator_version ?? null };
  const rows = out.rows.e1.map(toStoredRow);
  const stored = projectStoredPage({ lot, stamp, rows, current: CURRENT_SEED_SHAS });
  return { response: pageForVerdict(stored), parcel_pk: lot.id, stamp, rows, inputs };
}
