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
// Dated note 2026-12-04 (MF-110 · task-506 commit 1; RR-0667 ASK 1 and DEFAULTS Q7, read at open, never stored in the record): the stored neighbours
// read of "Did the neighbours build bigger?". REACH_SQL reads the seven neighbour settings, the DB date and the lot's centroid in one row;
// NEIGHBOURS_SQL reads the decided coa_applications rows in a lat/lng box around the centroid, each with its geography distance, its live notice
// variances and its linked permits. No count and no cap in SQL: selectNeighbours (neighbours.ts) applies the reach, the subject-lot, since and
// one-per-application rules and counts. No LIMIT: the counts cover every decided row in reach, so a LIMIT would falsify them; the read is bounded by
// the box (the largest family reach) and the decided pre-filter, and by the statement time limit of readCoaNeighbours.
import type { QueryResult, QueryResultRow } from 'pg';
import { pool } from '@/lib/db/client';
import { logError, logWarn } from '@/lib/logger';
import { readHouseDetailsSettings } from '@/lib/parcels/house-details-entry';
import neighboursContract from '../../../scripts/surfaces/_schema/coa-neighbours-contract.json';
import logicSeed from '../../../scripts/seeds/logic_variables.json';
import { NEIGHBOUR_REACH_KEYS, NEIGHBOUR_SETTING_KEYS, neighbourSettings, selectNeighbours, type NeighbourCondition, type NeighbourFamily, type NeighbourResult, type NeighbourRow, type NeighbourSettingRow } from './neighbours';
import { VERSION_RULE } from './format';
import { CURRENT_SEED_SHAS, type SeedShas } from './seed-shas';
import type { PictureFacts } from './pictures';
import { BYLAW_CONTRACT, houseDetailsPageFlags, pageBindings, pageOptions, projectStoredPage, RECORD_SHAPE_SHA, type BylawResultRow, type HouseInput, type CoaNeighboursRead, type Lineage, type LotFacts, type LotStamp, type PageResponse, type RecordStamp, type StoredRow } from './project';
import { CURRENT_BUILDING_TYPES_SHA } from './settings-sha';

/** A pg Pool or PoolClient: anything exposing parameterised `query`. */
export interface Queryable {
  query<R extends QueryResultRow = QueryResultRow>(queryText: string, values?: unknown[]): Promise<QueryResult<R>>;
}

/** The parcels columns the page binds (declared `parcels:<column>` sources). The parcels read is ONE static statement (the src SQL ledger
 *  witnesses it; no interpolated text), so every bound column must be in its select list: a new parcels-sourced page field fails here at load. */
const PARCEL_COLUMNS: string[] = [...new Set(pageBindings().flatMap((b) => (b.source.kind === 'parcels' ? [b.source.column] : [])))];
/** task-484 (MF-106, FE-64): the by-law results columns the page binds (the footer's Data as of date), read inside the same parcels statement. */
// task-522 (MF-127): the version line (rule version_line) reads both columns of the one row, so resolved_at is read whenever a version_line binding exists,
// even if the footer binding ever goes.
const RESOLUTION_COLUMNS: string[] = [...new Set(pageBindings().flatMap((b) => (b.source.kind === 'bylaw_resolution_lots' ? (b.rule === VERSION_RULE ? ['resolved_at', b.source.column] : [b.source.column]) : [])))];
/** task-574 (MF-161; RR-1346 answer 6, RR-0661 Q3): the parcels columns the picture and scene facts read that no page part binds (the held lot.laneway row
 *  keeps no binding), read inside the same parcels statement and copied into lot.columns beside the bound ones. */
const LANE_COLUMNS: string[] = ['abuts_laneway'];
/** task-518 (MF-121, FE-66): the neighbourhoods columns the page binds (the About this lot Neighbourhood row), read inside the same parcels statement. */
const NEIGHBOURHOOD_COLUMNS: string[] = [...new Set(pageBindings().flatMap((b) => (b.source.kind === 'neighbourhoods' ? [b.source.column] : [])))];
// K2: a heritage / ravine yes-no column is NOT NULL DEFAULT false, so a never-enriched lot would read "No"; the lineage column nulls it (the page then shows the dash).
// task-484 (MF-106): + the bare address number and street, frontage and depth (the report shell binds them; RR-0646).
// task-489 (MF-106): through lot (centreline lineage), irregular (frontage_m) and zoning ambiguous (zoning_base_source_id) are guarded the same way; the
// exception number is read as text (plain digits); sixplex, holding and on_policy_road are read bare (on_policy_road per RR-0742 item 1 and RR-0746).
// task-522 (MF-127), dated 2026-12-07: corner lot (NOT NULL DEFAULT false, migration 174) is guarded by the centreline lineage too, the through-lot form, so a
// lot the centreline step has not enriched reads the dash on the size sheet and on About this lot (F7), never a false No. This ends the deferral of
// task-484 and task-489, which left the read bare as a scope call. The lot's by-law results table_version (bytea since migration 295) is read as hex
// from the same one row as resolved_at (parcel_id is the key of bylaw_resolution_lots) for the size sheet's version line.
// task-574 (MF-161, ADOPT.LOTSET; RR-1346 answer 6), dated 2026-12-23: abuts_laneway (migration 191, NOT NULL DEFAULT false) is read through the same
// centreline stamp, for the picture and scene facts only (LANE_COLUMNS); the held report row lot.laneway keeps no binding (RR-0661 Q3).
const PARCEL_SQL = `SELECT id, parcel_id, zoning_zn_string, lot_size_sqm, frontage_m, depth_m, address_number, linear_name_full,
       CASE WHEN centreline_dataset_version_when_enriched IS NULL THEN NULL ELSE is_corner_lot END AS is_corner_lot,
       CASE WHEN heritage_dataset_version_when_enriched IS NULL THEN NULL ELSE is_heritage_designated END AS is_heritage_designated,
       CASE WHEN ravine_dataset_version_when_enriched IS NULL THEN NULL ELSE is_in_ravine_protection_area END AS is_in_ravine_protection_area,
       CASE WHEN centreline_dataset_version_when_enriched IS NULL THEN NULL ELSE is_through_lot END AS is_through_lot,
       CASE WHEN centreline_dataset_version_when_enriched IS NULL THEN NULL ELSE abuts_laneway END AS abuts_laneway,
       CASE WHEN frontage_m IS NULL THEN NULL ELSE is_irregular END AS is_irregular,
       CASE WHEN zoning_base_source_id IS NULL THEN NULL ELSE zoning_is_ambiguous END AS zoning_is_ambiguous,
       exception_number::text AS exception_number, in_sixplex_area, zoning_holding, on_policy_road,
       NULLIF(TRIM(COALESCE(address_number, '') || ' ' || COALESCE(linear_name_full, '')), '') AS address,
       (SELECT l.resolved_at FROM bylaw_resolution_lots l WHERE l.parcel_id = parcels.id) AS resolved_at,
       (SELECT encode(l.table_version, 'hex') FROM bylaw_resolution_lots l WHERE l.parcel_id = parcels.id) AS table_version,
       (SELECT n.name FROM neighbourhoods n WHERE n.id = parcels.neighbourhood_id) AS neighbourhood_name
  FROM parcels WHERE parcel_id = $1 LIMIT 1`;
const PARCEL_SELECTED = ['lot_size_sqm', 'is_corner_lot', 'is_heritage_designated', 'is_in_ravine_protection_area', 'zoning_zn_string', 'frontage_m', 'depth_m', 'address_number', 'linear_name_full',
  'is_through_lot', 'is_irregular', 'in_sixplex_area', 'zoning_holding', 'exception_number', 'zoning_is_ambiguous', 'on_policy_road', 'abuts_laneway'];
for (const c of PARCEL_COLUMNS) if (!PARCEL_SELECTED.includes(c)) throw new Error(`MB-93: page field source parcels:${c} is not in the static parcels read`);
for (const c of LANE_COLUMNS) if (!PARCEL_SELECTED.includes(c)) throw new Error(`task-574: picture fact source parcels:${c} is not in the static parcels read`);
// task-484 (MF-106): the lot's by-law results row (bylaw_resolution_lots, keyed by parcels.id; at most one per lot) gives the footer date.
const RESOLUTION_SELECTED = ['resolved_at', 'table_version'];
for (const c of RESOLUTION_COLUMNS) if (!RESOLUTION_SELECTED.includes(c)) throw new Error(`MB-93: page field source bylaw_resolution_lots:${c} is not in the static parcels read`);
// task-518 (MF-121, FE-66; RR-0866): the lot's neighbourhood name, on the serial key neighbourhoods.id (migration 013:5) = parcels.neighbourhood_id (196:8; null
// outside every polygon, 196:23); at most one row (a primary key). Read as neighbourhood_name; the lot facts key it `neighbourhoods.name`.
const NEIGHBOURHOOD_SELECTED = ['name'];
for (const c of NEIGHBOURHOOD_COLUMNS) if (!NEIGHBOURHOOD_SELECTED.includes(c)) throw new Error(`MB-93: page field source neighbourhoods:${c} is not in the static parcels read`);
const STAMP_SQL = 'SELECT lot_gate, table_version, evaluator_version FROM bylaw_resolution_lot_stamps WHERE parcel_id = $1 LIMIT 1';
const TABLE_SQL = "SELECT to_regclass('public.parcel_maxbld_scenarios') IS NOT NULL AS present";
const ROWS_SQL = `SELECT building_type, field_id, increment, status, value, unit, reason, flags, content_sha,
       catalogue_sha, switchboard_sha, settings_sha, layer2_table_version, switches
  FROM parcel_maxbld_scenarios WHERE parcel_id = $1 ORDER BY building_type, field_id`;

/** ST.P1: the lot's record rows, every stamp column named (doc-16 P3), by the integer parcels.id (parcel_pk, Spec 128 R-04). */
const RECORD_SQL = `SELECT option_key, layer2_table_version, layer2_evaluator_version, settings_sha, catalogue_sha, switchboard_sha, building_types_sha,
       shape_sha, input_stamp, fields, content_sha
  FROM parcel_report_records WHERE parcel_pk = $1 ORDER BY option_key`;
/** ST.P1: the DB clock (a compute's start, the record's computed_at) and the lot's owner input, in one row.
 *  task-97 (MB-42, PLAN-97-v4 section 2.2): input_stamp is taken over EVERY row of the lot, active and reverted: each table (parcel_user_inputs for
 *  lot_area, migration 305; parcel_owner_inputs, migration 342) gives the greater of its newest entered_at and its newest reverted_at, and GREATEST
 *  skips NULL, so a revert of any entry, an older one included, moves the stamp. lot_area_sqm is the active lot_area value; owner_input the lot's
 *  active owner rows as one {input_key: text} map (NULL when none), typed by ownerInputOf. Prior text: input_stamp was the active lot_area
 *  entry's entered_at only. */
const RECORD_INPUT_SQL = `SELECT now() AS read_at,
       GREATEST(
         (SELECT GREATEST(max(u.entered_at), max(u.reverted_at)) FROM parcel_user_inputs u
           WHERE u.parcel_id = $1 AND u.input_key = 'lot_area'),
         (SELECT GREATEST(max(o.entered_at), max(o.reverted_at)) FROM parcel_owner_inputs o
           WHERE o.parcel_id = $1)) AS input_stamp,
       (SELECT u.value_sqm FROM parcel_user_inputs u
         WHERE u.parcel_id = $1 AND u.input_key = 'lot_area' AND u.status = 'active'
         ORDER BY u.entered_at DESC LIMIT 1) AS lot_area_sqm,
       (SELECT json_object_agg(o.input_key, COALESCE(o.value_num::text, o.value_word)) FROM parcel_owner_inputs o
         WHERE o.parcel_id = $1 AND o.status = 'active') AS owner_input`;

/** task-506: the seven neighbour settings ($2), the DB date (ISO) and the centroid of the lot whose parcels.id is $1 (null when none): always one row. */
const REACH_SQL = `SELECT to_char(CURRENT_DATE, 'YYYY-MM-DD') AS today,
       (SELECT p.centroid_lat::float8 FROM parcels p WHERE p.id = $1) AS centroid_lat,
       (SELECT p.centroid_lng::float8 FROM parcels p WHERE p.id = $1) AS centroid_lng,
       COALESCE((SELECT json_agg(json_build_object('variable_key', v.variable_key, 'variable_value', v.variable_value) ORDER BY v.variable_key)
                   FROM logic_variables v WHERE v.variable_key = ANY($2::text[])), '[]'::json) AS settings`;
/** task-506: the decided coa_applications rows in the box around the lot's centroid ($1 the parcels.id, $2 the largest family reach in metres,
 *  $3 and $4 the approved and refused patterns, a decided pre-filter only). The box half-spans use 110,000 m per degree, below the shortest degree
 *  of latitude (about 110,574 m) and, divided by cos(latitude), below the degree of longitude at every latitude, so the box always holds the reach
 *  circle; the exact reach test is selectNeighbours'. The distance is the geography distance (the get-lead-feed.ts form). */
const NEIGHBOURS_SQL = `WITH s AS (SELECT centroid_lat::float8 AS lat, centroid_lng::float8 AS lng FROM parcels WHERE id = $1 AND centroid_lat IS NOT NULL AND centroid_lng IS NOT NULL)
SELECT c.application_number, c.address, c.description, c.decision, to_char(c.decision_date, 'YYYY-MM-DD') AS decision_date,
       to_char(c.hearing_date, 'YYYY-MM-DD') AS hearing_date, c.structure_type, c.scope_tags, c.project_type, c.coa_type_class, c.zoning_dominant_parcel_id,
       ST_Distance(ST_MakePoint(c.longitude::float8, c.latitude::float8)::geography, ST_MakePoint(s.lng, s.lat)::geography)::float8 AS distance_m,
       COALESCE(nv.items, '[]'::json) AS variances, COALESCE(pm.items, '[]'::json) AS permits
  FROM s
  JOIN coa_applications c
    ON c.latitude BETWEEN s.lat - $2::float8 / 110000 AND s.lat + $2::float8 / 110000
   AND c.longitude BETWEEN s.lng - $2::float8 / (110000 * cos(radians(s.lat))) AND s.lng + $2::float8 / (110000 * cos(radians(s.lat)))
  LEFT JOIN LATERAL (
       SELECT json_agg(json_build_object('target', n.target, 'target_status', n.target_status, 'parse_status', n.parse_status, 'decision', n.decision,
              'required_value', n.required_value, 'required_unit', n.required_unit, 'proposed_value', n.proposed_value, 'proposed_unit', n.proposed_unit,
              'retired_at', n.retired_at) ORDER BY n.item_ordinal) AS items
         FROM coa_notice_variances n WHERE n.application_number = c.application_number AND n.retired_at IS NULL) nv ON true
  LEFT JOIN LATERAL (
       SELECT json_agg(json_build_object('permit_num', p.permit_num, 'residential_sqm', p.residential_sqm, 'work', p.work) ORDER BY p.revision_num DESC) AS items
         FROM permits p WHERE p.permit_num = c.linked_permit_num) pm ON true
 WHERE c.latitude IS NOT NULL AND c.longitude IS NOT NULL AND (c.decision ~* $3 OR c.decision ~* $4)`;
/** task-506: the existing setting that bounds the record and meter transactions (migration 322); the neighbours read takes the same bound (no new
 *  setting). The statements are the text report-record.ts uses (its readRecordTimeoutMs); read-stored.ts cannot import report-record.ts, which
 *  imports report-page.ts and report-compute.ts, both importers of this file. */
const NEIGHBOURS_TIMEOUT_SETTING = 'parcel_tool_meter_statement_timeout_ms';
const NEIGHBOURS_TIMEOUT_READ_SQL = 'SELECT variable_value FROM logic_variables WHERE variable_key = $1';
const NEIGHBOURS_TIMEOUT_SET_SQL = "SELECT set_config('lock_timeout', $1, true), set_config('statement_timeout', $1, true)";

/**
 * task-520 (MF-125, FE-68; RR-1068): the lot's stored by-law results, one static statement over the two views of migrations/329, by parcels.id ($1) and
 * the classes the page's option sections read ($2). Each target is read from exactly the one view the bylaw_results contract names for it: the class view
 * for the targets in $3, the option view for the targets in $4 (one row per roof form); so a target in both views never returns twice, and there is one
 * row per (class, structure, target, option). The projected columns are listed (the contract's columns); no select star. No LIMIT: the rows are bounded
 * by the members the contract lists. Read at page request, never stored.
 */
const BYLAW_RESULTS_SQL = `SELECT r.class, r.structure, r.target, NULL::text AS option, r.status, r.value_kind, r.value::float8 AS value, r.evidence_ref, r.lot_gate
  FROM bylaw_resolution_results r
 WHERE r.parcel_id = $1 AND r.class = ANY($2::text[]) AND (r.structure || '.' || r.target) = ANY($3::text[])
UNION ALL
SELECT o.class, o.structure, o.target, o.option, o.status, o.value_kind, o.value::float8 AS value, o.evidence_ref, o.lot_gate
  FROM bylaw_resolution_option_results o
 WHERE o.parcel_id = $1 AND o.class = ANY($2::text[]) AND (o.structure || '.' || o.target) = ANY($4::text[]) AND o.option IS NOT NULL`;
/** task-520: the classes the page's option sections read (each once, table order), and the contract targets of each view. */
const BYLAW_CLASSES: string[] = [...new Set(pageOptions().map((o) => o.building_type))];
const BYLAW_CLASS_TARGETS: string[] = Object.entries(BYLAW_CONTRACT.targets).filter(([, t]) => t.view === 'class').map(([m]) => m);
const BYLAW_OPTION_TARGETS: string[] = Object.entries(BYLAW_CONTRACT.targets).filter(([, t]) => t.view === 'option').map(([m]) => m);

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
/** task-97 (MB-42): the lot's active house entries (migration 342 keys), typed. An unanswered key is absent, never null. */
export interface OwnerInput {
  footprint_m2?: number;
  storeys?: number;
  basement?: 'none' | 'unfinished' | 'finished';
  empty_lot?: boolean;
  lawfully_existing_status?: 'yes' | 'no';
}
/** ST.P1: the DB clock now and the owner input stamp of one lot (ISO text); task-97: the active lot-size value and the typed house entries. */
export interface RecordInputs { read_at: string; input_stamp: string | null; lot_area_sqm: number | null; owner_input: OwnerInput | null }

const isoOrNull = (v: unknown): string | null => (v === null || v === undefined ? null : new Date(v as string).toISOString());

/**
 * task-97 (PLAN-97-v4 section 2.2): the TypeScript key map of migration 342's input_key CHECK. A key added by a later migration ships its entry here in
 * the same commit as that migration. Numbers are parsed; words stay words; empty_lot yes/no is a boolean.
 */
const OWNER_KEYS: Record<keyof OwnerInput, (text: string, key: string) => OwnerInput[keyof OwnerInput]> = {
  footprint_m2: (t, k) => numberOf(t, k),
  storeys: (t, k) => numberOf(t, k),
  basement: (t, k) => wordOf(t, k, BASEMENT_WORDS),
  empty_lot: (t, k) => {
    if (t === 'yes') return true;
    if (t === 'no') return false;
    throw new Error(`read-stored: the owner input ${k} is not yes or no`);
  },
  lawfully_existing_status: (t, k) => wordOf(t, k, LAWFUL_WORDS),
};
// task-97 review round 1 (p4#2, grounder Sonnet-Rule-O97): the word sets of migration 342's CHECKs; a word outside its set throws, naming the key only
const BASEMENT_WORDS = ['none', 'unfinished', 'finished'] as const;
const LAWFUL_WORDS = ['yes', 'no'] as const;
function wordOf<W extends string>(t: string, k: string, words: readonly W[]): W {
  if (!(words as readonly string[]).includes(t)) throw new Error(`read-stored: the owner input ${k} is not one of ${words.join(', ')}`);
  return t as W;
}
function numberOf(t: string, k: string): number {
  const n = Number(t);
  if (t === '' || !Number.isFinite(n)) throw new Error(`read-stored: the owner input ${k} is not a number`);
  return n;
}

/** The json_object_agg map of the active owner rows -> the typed owner input (null when none). An unknown key throws (fail closed): the message names
 *  the key and carries no row content, and the throw propagates to the caller. */
export function ownerInputOf(raw: unknown): OwnerInput | null {
  if (raw === null || raw === undefined) return null;
  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (!Object.prototype.hasOwnProperty.call(OWNER_KEYS, k)) throw new Error(`read-stored: unknown owner input key ${k}`);
    if (v === null || v === undefined) continue;
    out[k] = OWNER_KEYS[k as keyof OwnerInput](String(v), k);
  }
  return out as OwnerInput;
}

/** ST.P1: the DB clock and the owner input of the lot `parcelPk` (parcels.id). One static statement; a thrown query propagates. task-97: a scripted read
 *  row without the new keys still maps (an absent key reads null). */
export async function readRecordInputs(db: Queryable, parcelPk: number): Promise<RecordInputs> {
  const r = (await db.query<{ read_at: Date | string; input_stamp: Date | string | null; lot_area_sqm?: string | number | null; owner_input?: unknown }>(RECORD_INPUT_SQL, [parcelPk])).rows[0];
  if (!r) throw new Error('read-stored: the record input read returned no row');
  const area = r.lot_area_sqm === null || r.lot_area_sqm === undefined ? null : Number(r.lot_area_sqm);
  // task-97 review round 1 (p4#3, grounder Sonnet-Rule-O97): the numberOf guard, so a non-finite area never reaches the core
  if (area !== null && (String(r.lot_area_sqm) === '' || !Number.isFinite(area))) throw new Error('read-stored: the active lot area is not a number');
  return { read_at: new Date(r.read_at).toISOString(), input_stamp: isoOrNull(r.input_stamp), lot_area_sqm: area, owner_input: ownerInputOf(r.owner_input) };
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
  /** task-485 (MF-130): the facts each option's main picture is chosen by (projectStoredPage), never sent. */
  picture_facts?: Record<string, PictureFacts>;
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
  for (const c of [...PARCEL_COLUMNS, ...LANE_COLUMNS, ...RESOLUTION_COLUMNS]) columns[c] = p[c]; // task-574: + LANE_COLUMNS
  // task-518 (MF-121, FE-66): keyed with the table prefix, so it cannot collide with a parcels column of the same name.
  for (const c of NEIGHBOURHOOD_COLUMNS) columns[`neighbourhoods.${c}`] = p[`neighbourhood_${c}`];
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
  // task-506: the admin preview reads the neighbours on the Queryable it is given, with no statement time limit of its own (it cannot open a
  // transaction on it); the read stays bounded by the box of the largest reach and the decided pre-filter. Only this read is caught.
  const neighbours = await neighboursOrUnavailable(() => queryCoaNeighbours(db, lot), lot.parcel_id);
  // task-520 (MF-125): the by-law results on the same Queryable, with no time limit of its own (the neighbours form); only this read is caught.
  const bylaws = await bylawResultsOrNone(() => queryBylawResults(db, lot), lot.parcel_id);
  return projectStoredPage({
    lot,
    stamp,
    rows,
    current,
    neighbours,
    bylaws,
  });
}

/** ST.P1: one lot's stored record page, with the lot's integer id (the record key). */
export interface StoredRecordPage extends StoredPage { parcel_pk: number }

/**
 * ST.P1: the lot by its parcel_id (varchar), its stamp, its owner input stamp and its RECORD rows, projected with the record's own stamp check against
 * `settingsSha` (the current settings sha, settings-sha.ts) and the committed seed shas. `null` = no such parcel; no record row = not stored (a miss).
 * A thrown query propagates: the caller decides (it is never read as a miss here).
 */
// task-556 (MF-144, PLAN-556-v5 section 3.3): + opts.house, the house-details read; only the customer read asks for it (report-page.ts); the Tracked Lots list
// and the admin preview never do, so their pages carry both house flags false and no house key.
export async function readStoredRecord(db: Queryable, parcelId: string, settingsSha: string, current: SeedShas = CURRENT_SEED_SHAS, opts: { neighbours?: boolean; bylaws?: boolean; house?: boolean } = {}): Promise<StoredRecordPage | null> {
  const lot = await readLotFacts(db, parcelId);
  if (lot === null) return null;
  const stamp = (await db.query<LotStamp>(STAMP_SQL, [lot.id])).rows[0] ?? null;
  const inputs = await readRecordInputs(db, lot.id);
  const rows = (await db.query<RecordRow>(RECORD_SQL, [lot.id])).rows;
  // task-506 (RR-0667 DEFAULTS Q7, read at open): only the customer read asks for the neighbours ({ neighbours: true }, report-page.ts); the Tracked
  // Lots list reads none. The read runs on its own client under the statement time limit (readCoaNeighbours); only it is caught.
  const neighbours = opts.neighbours === true ? await neighboursOrUnavailable(() => readCoaNeighbours(lot), lot.parcel_id) : undefined;
  // task-520 (MF-125): only the customer read asks for the by-law results ({ bylaws: true }, report-page.ts); the Tracked Lots list pays no query. The read
  // runs on its own client under the neighbours statement time limit (readBylawResults); only it is caught.
  const bylaws = opts.bylaws === true ? await bylawResultsOrNone(() => readBylawResults(lot), lot.parcel_id) : undefined;
  const house = opts.house === true ? await houseInputOf(db, lot.parcel_id, inputs.owner_input) : undefined;
  const stored = projectStoredPage({
    lot,
    stamp,
    rows: recordStoredRows(rows),
    current,
    record: { stamps: recordStampsOf(rows), current: { settings_sha: settingsSha, building_types_sha: CURRENT_BUILDING_TYPES_SHA, shape_sha: RECORD_SHAPE_SHA, input_stamp: inputs.input_stamp } },
    ...(neighbours !== undefined ? { neighbours } : {}),
    ...(bylaws !== undefined ? { bylaws } : {}),
    ...(house !== undefined ? { house } : {}),
  });
  return { ...stored, parcel_pk: lot.id };
}

/**
 * task-556 (MF-144, PLAN-556-v5 sections 3.2 and 3.3): the lot's house-details input for the projection, the one settings read (readHouseDetailsSettings)
 * beside the active owner rows the record inputs already hold. A thrown settings read is logged and read as closed (the switch off: no form; entered still
 * follows the stored rows), and the page is still served. A partial set (one or two of the three keys stored; unreachable through the route) is logged
 * once here and reads both flags false. Shared by the stored read and the one-lot compute (report-compute.ts).
 */
export async function houseInputOf(db: Queryable, parcelId: string, owner: OwnerInput | null): Promise<HouseInput> {
  let house: HouseInput;
  try {
    const s = await readHouseDetailsSettings(db);
    house = { enabled: s.enabled, owner, storeys_max: s.storeys_max, footprint_min_sqft: s.footprint_min_sqft };
  } catch (err) {
    logError('report-house-details', err, { parcel_id: parcelId, stage: 'settings' });
    house = { enabled: false, owner, storeys_max: 0, footprint_min_sqft: 0 };
  }
  if (houseDetailsPageFlags(owner, house.enabled).partial) logWarn('report-house-details', 'partial house set', { parcel_id: parcelId });
  return house;
}

/** task-506: one lot's neighbours read, the type the projection takes (project.ts). */
export type { CoaNeighboursRead };

/** Runs `fn` on one client inside one transaction (the shape of withTransaction, src/lib/db/client.ts). */
export type InTransaction = <T>(fn: (client: Queryable) => Promise<T>) => Promise<T>;

interface ContractFamily { id: string; include: NeighbourCondition[]; includeAny?: NeighbourCondition[]; exclude: NeighbourCondition[]; reach_key: string }
const CONTRACT = neighboursContract as unknown as { families: ContractFamily[]; patterns: { approved: string; refused: string } };
/** The seven setting keys the bounds check reads (neighbours.ts NEIGHBOUR_SETTING_KEYS). */
const SETTING_KEYS: string[] = Object.values(NEIGHBOUR_SETTING_KEYS);

interface ReachRow { today: string | null; centroid_lat: number | null; centroid_lng: number | null; settings: NeighbourSettingRow[] | null }

/**
 * task-506: the neighbours read on the client it is given, with no time limit of its own: the settings and centroid (REACH_SQL), the bounds check
 * (neighbourSettings), then the decided rows in the box (NEIGHBOURS_SQL) and the selection (selectNeighbours) with the families, reach keys and
 * patterns of the coa_neighbours contract. A bad setting, centroid or pattern is `bad` (no rows read); a thrown query propagates.
 */
export async function queryCoaNeighbours(db: Queryable, lot: LotFacts): Promise<CoaNeighboursRead> {
  const r = (await db.query<ReachRow>(REACH_SQL, [lot.id, SETTING_KEYS])).rows[0];
  const settings = neighbourSettings(Array.isArray(r?.settings) ? r.settings : [], {
    today: r?.today ?? '',
    centroid: r ? { lat: r.centroid_lat, lng: r.centroid_lng } : null,
  });
  if ('bad' in settings) return { status: 'bad', bad: settings.bad };
  const reachByKey = new Map(Object.entries(NEIGHBOUR_REACH_KEYS).map(([id, key]) => [key, settings.reach[id]]));
  const families: NeighbourFamily[] = CONTRACT.families.map((f) => ({ id: f.id, include: f.include, ...(f.includeAny ? { includeAny: f.includeAny } : {}), exclude: f.exclude, reach_m: reachByKey.get(f.reach_key) }));
  const reach_m: Record<string, number> = {};
  for (const f of families) if (typeof f.reach_m === 'number' && Number.isFinite(f.reach_m)) reach_m[f.id] = f.reach_m;
  const { approved, refused } = CONTRACT.patterns;
  const base = { families, approved, refused, since: settings.since, cardsMax: settings.cardsMax, subjectId: lot.id };
  const compiles = (src: string): boolean => { try { new RegExp(src, 'i'); return true; } catch { return false; } };
  // A pattern that does not compile is named back by selectNeighbours as bad for every family; the database is not asked.
  if (!compiles(approved) || !compiles(refused)) return { status: 'bad', bad: badOf(selectNeighbours({ ...base, rows: [] })) };
  const largest = Math.max(...Object.values(reach_m));
  const rows = (await db.query<NeighbourRow>(NEIGHBOURS_SQL, [lot.id, largest, approved, refused])).rows;
  const result = selectNeighbours({ ...base, rows });
  const bad = badOf(result);
  // task-519 (MF-122): the DB today the bounds check already read (REACH_SQL) travels with the read, so a card dated after it shows no date.
  return bad.length ? { status: 'bad', bad } : { status: 'read', result, reach_m, since: settings.since, today: r?.today ?? '' };
}

/** Every bad key a selection names, once each. */
function badOf(result: NeighbourResult): string[] {
  return [...new Set(Object.values(result).flatMap((v) => ('bad' in v ? v.bad : [])))];
}

/** task-506: the statement time limit in ms from the existing setting, fail closed (missing, not an integer, outside the seed bounds). */
async function readNeighboursTimeoutMs(db: Queryable): Promise<number> {
  const b = (logicSeed as Record<string, { min?: number; max?: number }>)[NEIGHBOURS_TIMEOUT_SETTING];
  if (!b || typeof b.min !== 'number' || typeof b.max !== 'number') throw new Error(`read-stored: the logic_variables seed has no bounds for ${NEIGHBOURS_TIMEOUT_SETTING}`);
  const raw = (await db.query<{ variable_value: string | number | null }>(NEIGHBOURS_TIMEOUT_READ_SQL, [NEIGHBOURS_TIMEOUT_SETTING])).rows[0]?.variable_value;
  const v = raw === undefined || raw === null ? Number.NaN : Number(raw);
  if (!Number.isInteger(v) || v < b.min || v > b.max) throw new Error(`read-stored: ${NEIGHBOURS_TIMEOUT_SETTING} is missing or outside its bounds`);
  return v;
}

/**
 * task-506: one client of the shared pool in one transaction (BEGIN, then COMMIT, or ROLLBACK on a failure; the client always released), the form of
 * withTransaction (src/lib/db/client.ts) and of the record write (report-record.ts writeLotRecord). The neighbours read takes its own client so its
 * transaction-local time limits bound only its own statements and never share a transaction with the record write.
 */
export const ownClientTransaction: InTransaction = async (fn) => {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const out = await fn(client);
    await client.query('COMMIT');
    return out;
  } catch (err) {
    try { await client.query('ROLLBACK'); } catch (rollbackErr) { logError('report-neighbours', rollbackErr, { phase: 'rollback_failed' }); }
    throw err;
  } finally {
    client.release();
  }
};

/**
 * task-506: the neighbours read on its own client, in one transaction, under the transaction-local lock and statement time limits of the existing
 * setting (the report-record.ts writeLotRecord form). A statement past the limit throws like any failed read: the caller logs it and shows Not yet
 * available. `inTx` defaults to ownClientTransaction on the shared pool (the pool the customer read and the one-lot compute use).
 */
export async function readCoaNeighbours(lot: LotFacts, inTx: InTransaction = ownClientTransaction): Promise<CoaNeighboursRead> {
  return inTx(async (client) => {
    const ms = await readNeighboursTimeoutMs(client);
    await client.query(NEIGHBOURS_TIMEOUT_SET_SQL, [`${ms}ms`]);
    return queryCoaNeighbours(client, lot);
  });
}

/**
 * task-506 (FE-54, "An unhandled state is a FAIL"): the neighbours read, with only its own failure caught. A thrown or timed-out read is logged
 * (logError, the lot's parcel_id only) and is `unavailable`, so the report still serves and the answer reads Not yet available. Every other read of
 * the page still propagates (readStoredPage, readStoredRecord).
 */
export async function neighboursOrUnavailable(read: () => Promise<CoaNeighboursRead>, parcelId: string): Promise<CoaNeighboursRead> {
  try {
    return await read();
  } catch (err) {
    logError('report-neighbours', err, { parcelId });
    return { status: 'unavailable' };
  }
}

/** task-520 (MF-125, FE-68): the lot's stored by-law results on the client it is given, with no time limit of its own (BYLAW_RESULTS_SQL). A thrown query
 *  propagates. */
export async function queryBylawResults(db: Queryable, lot: LotFacts): Promise<BylawResultRow[]> {
  return (await db.query<BylawResultRow>(BYLAW_RESULTS_SQL, [lot.id, BYLAW_CLASSES, BYLAW_CLASS_TARGETS, BYLAW_OPTION_TARGETS])).rows;
}

/** task-520 (MF-125): the by-law results on their own client, in one transaction, under the neighbours statement time limit (the existing setting
 *  parcel_tool_meter_statement_timeout_ms, readNeighboursTimeoutMs; no new setting). `inTx` defaults to ownClientTransaction on the shared pool. */
export async function readBylawResults(lot: LotFacts, inTx: InTransaction = ownClientTransaction): Promise<BylawResultRow[]> {
  return inTx(async (client) => {
    const ms = await readNeighboursTimeoutMs(client);
    await client.query(NEIGHBOURS_TIMEOUT_SET_SQL, [`${ms}ms`]);
    return queryBylawResults(client, lot);
  });
}

/**
 * task-520 (MF-125; FE-54, "An unhandled state is a FAIL"): the by-law results read, with only its own failure caught. A thrown or timed-out read is logged
 * (logError, the lot's parcel_id only) and gives zero rows, so the report still serves, the list gives no part and Sides shows the dash. Every other read
 * of the page still propagates.
 */
export async function bylawResultsOrNone(read: () => Promise<BylawResultRow[]>, parcelId: string): Promise<BylawResultRow[]> {
  try {
    return await read();
  } catch (err) {
    logError('report-bylaws', err, { parcelId });
    return [];
  }
}
