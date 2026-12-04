// SPEC LINK: docs/specs/00_engineering_standards.md (parameterised SQL); docs/specs/01-pipeline/69a_mcbylaw_register.md M-384 (read the stored Layer 3
//            rows, never recompute); docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.2 dated note 2026-11-11 (MF-48 D-4 a: never a second
//            resolver); docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05, FE-34.
//
// MB-44 W (task-123, 1.3) · the ONE stored read of a lot's report page, shared OUT of the admin preview producer so the customer read module
// (src/lib/parcels/report-page.ts) and the admin preview (src/lib/admin/report-preview-live/stored-page.ts) run the same SQL and the same
// projection without either importing the other (lock L1 in src/tests/admin-report-preview-live.logic.test.ts stays true: nothing outside the admin
// area imports the admin producer). Moved here unchanged from stored-page.ts (MB-93): the four statements, the K2 lineage CASE, the column check.
// Server only. No write, no meter, no entitlement, no usage, no user id: the caller decides who may read and what an absent lot means.
// ST.P1 (task-265; MORNING-DECISIONS.md:704; RR-0555 "A"; doc-16 P3, P4, P6, P8): the customer read and the Tracked Lots list read the RECORD table
// (parcel_report_records, one row per (parcel, option)) through readStoredRecord: one static statement that names every stamp column (CHK.5 reader rule),
// the rows expanded into the same StoredRow shape and projected by the same function with the record's own stamp check (recordStampsOf). The admin
// preview and the cohort keep the long form (readStoredPage, unchanged): one projection, two named reads, never one read function with a table switch.
import type { QueryResult, QueryResultRow } from 'pg';
import { CURRENT_SEED_SHAS, type SeedShas } from './seed-shas';
import { pageBindings, projectStoredPage, RECORD_SHAPE_SHA, type Lineage, type LotFacts, type LotStamp, type PageResponse, type RecordStamp, type StoredRow } from './project';
import { CURRENT_BUILDING_TYPES_SHA } from './settings-sha';

/** A pg Pool or PoolClient: anything exposing parameterised `query`. */
export interface Queryable {
  query<R extends QueryResultRow = QueryResultRow>(queryText: string, values?: unknown[]): Promise<QueryResult<R>>;
}

/** The parcels columns the page binds (declared `parcels:<column>` sources). The parcels read is ONE static statement (the src SQL ledger
 *  witnesses it; no interpolated text), so every bound column must be in its select list: a new parcels-sourced page field fails here at load. */
const PARCEL_COLUMNS: string[] = [...new Set(pageBindings().flatMap((b) => (b.source.kind === 'parcels' ? [b.source.column] : [])))];
/** task-484 (MF-106, FE-64): the by-law results columns the page binds (the footer's Data as of date), read inside the same parcels statement. */
const RESOLUTION_COLUMNS: string[] = [...new Set(pageBindings().flatMap((b) => (b.source.kind === 'bylaw_resolution_lots' ? [b.source.column] : [])))];
// K2: a heritage / ravine yes-no column is NOT NULL DEFAULT false, so a never-enriched lot would read "No"; the lineage column nulls it (the page then shows the dash).
// task-484 (MF-106): + the bare address number and street, frontage and depth (the report shell binds them; RR-0646).
// task-489 (MF-106): through lot (centreline lineage), irregular (frontage_m) and zoning ambiguous (zoning_base_source_id) are guarded the same way; the
// exception number is read as text (plain digits); sixplex, holding and on_policy_road are read bare (on_policy_road per RR-0742 item 1 and RR-0746).
const PARCEL_SQL = `SELECT id, parcel_id, zoning_zn_string, lot_size_sqm, is_corner_lot, frontage_m, depth_m, address_number, linear_name_full,
       CASE WHEN heritage_dataset_version_when_enriched IS NULL THEN NULL ELSE is_heritage_designated END AS is_heritage_designated,
       CASE WHEN ravine_dataset_version_when_enriched IS NULL THEN NULL ELSE is_in_ravine_protection_area END AS is_in_ravine_protection_area,
       CASE WHEN centreline_dataset_version_when_enriched IS NULL THEN NULL ELSE is_through_lot END AS is_through_lot,
       CASE WHEN frontage_m IS NULL THEN NULL ELSE is_irregular END AS is_irregular,
       CASE WHEN zoning_base_source_id IS NULL THEN NULL ELSE zoning_is_ambiguous END AS zoning_is_ambiguous,
       exception_number::text AS exception_number, in_sixplex_area, zoning_holding, on_policy_road,
       NULLIF(TRIM(COALESCE(address_number, '') || ' ' || COALESCE(linear_name_full, '')), '') AS address,
       (SELECT l.resolved_at FROM bylaw_resolution_lots l WHERE l.parcel_id = parcels.id) AS resolved_at
  FROM parcels WHERE parcel_id = $1 LIMIT 1`;
const PARCEL_SELECTED = ['lot_size_sqm', 'is_corner_lot', 'is_heritage_designated', 'is_in_ravine_protection_area', 'zoning_zn_string', 'frontage_m', 'depth_m', 'address_number', 'linear_name_full',
  'is_through_lot', 'is_irregular', 'in_sixplex_area', 'zoning_holding', 'exception_number', 'zoning_is_ambiguous', 'on_policy_road'];
for (const c of PARCEL_COLUMNS) if (!PARCEL_SELECTED.includes(c)) throw new Error(`MB-93: page field source parcels:${c} is not in the static parcels read`);
// task-484 (MF-106): the lot's by-law results row (bylaw_resolution_lots, keyed by parcels.id; at most one per lot) gives the footer date.
const RESOLUTION_SELECTED = ['resolved_at'];
for (const c of RESOLUTION_COLUMNS) if (!RESOLUTION_SELECTED.includes(c)) throw new Error(`MB-93: page field source bylaw_resolution_lots:${c} is not in the static parcels read`);
const STAMP_SQL = 'SELECT lot_gate, table_version, evaluator_version FROM bylaw_resolution_lot_stamps WHERE parcel_id = $1 LIMIT 1';
const TABLE_SQL = "SELECT to_regclass('public.parcel_maxbld_scenarios') IS NOT NULL AS present";
const ROWS_SQL = `SELECT building_type, field_id, increment, status, value, unit, reason, flags, content_sha,
       catalogue_sha, switchboard_sha, settings_sha, layer2_table_version, switches
  FROM parcel_maxbld_scenarios WHERE parcel_id = $1 ORDER BY building_type, field_id`;

/** ST.P1: the lot's record rows, every stamp column named (doc-16 P3), by the integer parcels.id (parcel_pk, Spec 128 R-04). */
const RECORD_SQL = `SELECT option_key, layer2_table_version, layer2_evaluator_version, settings_sha, catalogue_sha, switchboard_sha, building_types_sha,
       shape_sha, input_stamp, fields, content_sha
  FROM parcel_report_records WHERE parcel_pk = $1 ORDER BY option_key`;
/** ST.P1: the DB clock (a compute's start, the record's computed_at) and the entered_at of the lot's active owner lot-size entry (null when none), in one row. */
const RECORD_INPUT_SQL = `SELECT now() AS read_at,
       (SELECT u.entered_at FROM parcel_user_inputs u
         WHERE u.parcel_id = $1 AND u.input_key = 'lot_area' AND u.status = 'active'
         ORDER BY u.entered_at DESC LIMIT 1) AS input_stamp`;

/** ST.P1: one stored field of one option inside a record's `fields` (metric numbers and codes only, doc-16 P7). */
export interface RecordEntry {
  id: string;
  increment: number | string | null;
  status: string;
  value: number | string | null;
  unit: string | null;
  reason: string | null;
  flags: string[];
  switches: NonNullable<StoredRow['switches']>;
}
/** ST.P1: one parcel_report_records row as read (input_stamp a timestamptz, fields the parsed jsonb). */
export interface RecordRow {
  option_key: string;
  layer2_table_version: string;
  layer2_evaluator_version: string;
  settings_sha: string;
  catalogue_sha: string;
  switchboard_sha: string;
  building_types_sha: string;
  shape_sha: string;
  input_stamp: Date | string | null;
  fields: RecordEntry[];
  content_sha: string;
}
/** ST.P1: the DB clock now and the active owner entry stamp of one lot (ISO text). */
export interface RecordInputs { read_at: string; input_stamp: string | null }

const isoOrNull = (v: unknown): string | null => (v === null || v === undefined ? null : new Date(v as string).toISOString());

/** ST.P1: the DB clock and the active owner lot-size entry of the lot `parcelPk` (parcels.id). One static statement; a thrown query propagates. */
export async function readRecordInputs(db: Queryable, parcelPk: number): Promise<RecordInputs> {
  const r = (await db.query<{ read_at: Date | string; input_stamp: Date | string | null }>(RECORD_INPUT_SQL, [parcelPk])).rows[0];
  if (!r) throw new Error('read-stored: the record input read returned no row');
  return { read_at: new Date(r.read_at).toISOString(), input_stamp: isoOrNull(r.input_stamp) };
}

/** ST.P1 (the read guard CHK.5 names): each record row's own stamp parts, for the projection's record check. */
export function recordStampsOf(rows: RecordRow[]): RecordStamp[] {
  return rows.map((r) => ({
    layer2_evaluator_version: r.layer2_evaluator_version ?? null,
    settings_sha: r.settings_sha ?? null,
    building_types_sha: r.building_types_sha ?? null,
    shape_sha: r.shape_sha ?? null,
    input_stamp: isoOrNull(r.input_stamp),
  }));
}

/** ST.P1: the record rows as the StoredRow shape the projection takes (one per stored field; the option's shas on each). */
export function recordStoredRows(rows: RecordRow[]): StoredRow[] {
  return rows.flatMap((r) => (Array.isArray(r.fields) ? r.fields : []).map((e) => ({
    building_type: r.option_key,
    field_id: String(e.id),
    increment: e.increment ?? null,
    status: String(e.status),
    value: e.value ?? null,
    unit: e.unit ?? null,
    reason: e.reason ?? null,
    flags: Array.isArray(e.flags) ? e.flags : [],
    content_sha: null,
    catalogue_sha: r.catalogue_sha ?? null,
    switchboard_sha: r.switchboard_sha ?? null,
    settings_sha: r.settings_sha ?? null,
    layer2_table_version: r.layer2_table_version ?? null,
    switches: Array.isArray(e.switches) ? e.switches : null,
  })));
}

/** One lot's stored page: the page response the renderer takes and the lineage (freshness verdict included). */
export interface StoredPage {
  response: PageResponse;
  lineage: Lineage;
}

/**
 * LOAD.1 (task-266): the parcels half of the read, shared OUT of readStoredPage so the one-lot compute (src/lib/parcels/report-compute.ts) builds the
 * same lot facts (the integer id, the address, the zoning and the page's parcels columns, the K2 lineage CASE included) from the same one static
 * statement, never a second parcels read. `null` = no such parcel.
 */
export async function readLotFacts(db: Queryable, parcelId: string): Promise<LotFacts | null> {
  const p = (await db.query<Record<string, unknown>>(PARCEL_SQL, [parcelId])).rows[0];
  if (!p) return null;
  const columns: Record<string, unknown> = {};
  for (const c of [...PARCEL_COLUMNS, ...RESOLUTION_COLUMNS]) columns[c] = p[c];
  return { id: Number(p.id), parcel_id: String(p.parcel_id), address: (p.address as string | null) ?? null, zoning: (p.zoning_zn_string as string | null) ?? null, columns };
}

/**
 * The lot by its parcel_id (varchar), its stamp and its stored scenario rows, projected. `null` = no such parcel. While parcel_maxbld_scenarios is
 * absent the read refuses cleanly through to_regclass and the projection takes the not-evaluated path ("a declared read that refuses cleanly").
 * A thrown query propagates: the caller logs it and decides (it is never read as a miss here).
 */
export async function readStoredPage(db: Queryable, parcelId: string, current: SeedShas = CURRENT_SEED_SHAS): Promise<StoredPage | null> {
  const lot = await readLotFacts(db, parcelId);
  if (lot === null) return null;
  const id = lot.id;
  const stamp = (await db.query<LotStamp>(STAMP_SQL, [id])).rows[0] ?? null;
  const present = Boolean((await db.query<{ present: boolean }>(TABLE_SQL)).rows[0]?.present);
  const rows = present ? (await db.query<StoredRow>(ROWS_SQL, [id])).rows : null;
  return projectStoredPage({
    lot,
    stamp,
    rows,
    current,
  });
}

/** ST.P1: one lot's stored record page, with the lot's integer id (the record key). */
export interface StoredRecordPage extends StoredPage { parcel_pk: number }

/**
 * ST.P1: the lot by its parcel_id (varchar), its stamp, its owner input stamp and its RECORD rows, projected with the record's own stamp check against
 * `settingsSha` (the current settings sha, settings-sha.ts) and the committed seed shas. `null` = no such parcel; no record row = not stored (a miss).
 * A thrown query propagates: the caller decides (it is never read as a miss here).
 */
export async function readStoredRecord(db: Queryable, parcelId: string, settingsSha: string, current: SeedShas = CURRENT_SEED_SHAS): Promise<StoredRecordPage | null> {
  const lot = await readLotFacts(db, parcelId);
  if (lot === null) return null;
  const stamp = (await db.query<LotStamp>(STAMP_SQL, [lot.id])).rows[0] ?? null;
  const inputs = await readRecordInputs(db, lot.id);
  const rows = (await db.query<RecordRow>(RECORD_SQL, [lot.id])).rows;
  const stored = projectStoredPage({
    lot,
    stamp,
    rows: recordStoredRows(rows),
    current,
    record: { stamps: recordStampsOf(rows), current: { settings_sha: settingsSha, building_types_sha: CURRENT_BUILDING_TYPES_SHA, shape_sha: RECORD_SHAPE_SHA, input_stamp: inputs.input_stamp } },
  });
  return { ...stored, parcel_pk: lot.id };
}
