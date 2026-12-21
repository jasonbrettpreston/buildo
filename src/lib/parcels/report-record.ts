// SPEC LINK: backlog/docs/doc-16 - McStorage-policy-v2.md P2 (first open, track, owner input: one path), P3 (the stamp), P4 (a stale stamp is never
//            served and is recomputed), P6 (ONE record per (parcel, option); a recompute replaces the row; two equal writes change nothing), P7 (metric
//            numbers and codes only, no trace), P9 (no price); docs/specs/00-architecture/114_rls_policy_catalog.md section 2 (Class B);
//            docs/specs/00_engineering_standards.md (parameterised SQL; Standard 2.1: a failure is logged with logError).
//
// ST.P1 (task-265, the MB-38 record writer; operator rulings MORNING-DECISIONS.md:704 "computed when the lot is first opened from the search page ...,
// tracked, or given an owner input, and are then stored with their stamp ... a record whose stamp differs from the current one is never served and is
// recomputed; no record for lots nobody opened; no all-lot headline fill", RR-0271 MD:1063, RR-0555 MD:2870 "A") · store on first open, for ONE lot.
//   readOrComputeLot  the switch first (off: null before any read); the current record (report-page.ts readCustomerRecord: the settings read, then the
//                     record read); a current or gated record is served; a lot with no Layer 2 stamp computes nothing; otherwise (and only when the
//                     caller allows a compute) the one-lot compute (report-compute.ts computeLot) runs OUTSIDE any transaction and its rows come back
//                     as a PENDING write, written nowhere. The lookup flow calls it; the lookup route writes the pending record only after the meter
//                     answers counted, already_counted or unmetered (RR-0278: only a produced report counts; a refused open stores nothing).
//   writeLotRecord    ONE transaction per lot, after the compute: the transaction-local lock and statement time limits (the existing meter-transaction
//                     setting parcel_tool_meter_statement_timeout_ms, read here; no new setting), the lot lock pg_advisory_xact_lock(k1, parcel_pk),
//                     then one guarded upsert per stored option in key order. The guard: the stored row is replaced only when its computed_at is
//                     not newer than this compute's start AND its content or any stamp column differs (a newer record is never overwritten by an
//                     older compute; two equal writes change nothing). No row is deleted. It never throws: a failure is logged (stage record_write,
//                     the parcel id and the outcome only, never the ref or the address) and answers 'failed'; the page was produced and is served.
//   ensureLotRecord   readOrComputeLot then writeLotRecord, for the two callers that are not the lookup route (track, owner input). It never throws.
// Stored: for the types the compute returned among the two the page draws (project.ts RECORD_TYPES), only permitted and the fields the page binds
// (RECORD_FIELDS), each entry only when the core returned it, with the core's own status word. A row whose stamp has a null part is not stored.
// Every statement is static text. No meter, entitlement, usage or auth import; no user id in the record.
import { withTransaction } from '@/lib/db/client';
import { logError } from '@/lib/logger';
import { computeLot, type ComputedLot, type ComputePhases } from '@/lib/parcels/report-compute';
import { pageForVerdict, readCustomerRecord } from '@/lib/parcels/report-page';
import { RECORD_FIELDS, RECORD_SHAPE_SHA, RECORD_TYPES } from '@/lib/report-projection/project';
import type { Queryable, RecordEntry } from '@/lib/report-projection/read-stored';
import type { PictureFacts } from '@/lib/report-projection/pictures';
import { canonicalSha, CURRENT_BUILDING_TYPES_SHA } from '@/lib/report-projection/settings-sha';
import { MAXBLD_REPORT_DATA_LIVE } from '@/lib/surfaces/maxbld-web'; // task-556 (RR-1259 item 3): the report data switch (prior: the web live switch)
import seed from '../../../scripts/seeds/logic_variables.json';

type Json = Record<string, unknown>;
const TAG = '[parcels/report-record]';

/** The first key of the two-key advisory lock of this table (the migration number of parcel_report_records); the second is the lot's parcels.id. */
export const RECORD_LOCK_KEY = 337;
/** The existing setting that bounds the meter transaction (migration 322); the record transaction takes the same bound (no new setting). */
export const RECORD_TIMEOUT_SETTING = 'parcel_tool_meter_statement_timeout_ms';

const TIMEOUT_READ_SQL = 'SELECT variable_value FROM logic_variables WHERE variable_key = $1';
const TIMEOUT_SET_SQL = "SELECT set_config('lock_timeout', $1, true), set_config('statement_timeout', $1, true)";
const LOCK_SQL = 'SELECT pg_advisory_xact_lock($1, $2)';
const UPSERT_SQL = `INSERT INTO parcel_report_records (parcel_pk, option_key, layer2_table_version, layer2_evaluator_version, settings_sha, catalogue_sha,
       switchboard_sha, building_types_sha, shape_sha, input_stamp, fields, content_sha, computed_at)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11::jsonb, $12, $13)
ON CONFLICT (parcel_pk, option_key) DO UPDATE SET
       layer2_table_version = EXCLUDED.layer2_table_version, layer2_evaluator_version = EXCLUDED.layer2_evaluator_version,
       settings_sha = EXCLUDED.settings_sha, catalogue_sha = EXCLUDED.catalogue_sha, switchboard_sha = EXCLUDED.switchboard_sha,
       building_types_sha = EXCLUDED.building_types_sha, shape_sha = EXCLUDED.shape_sha, input_stamp = EXCLUDED.input_stamp,
       fields = EXCLUDED.fields, content_sha = EXCLUDED.content_sha, computed_at = EXCLUDED.computed_at
 WHERE parcel_report_records.computed_at <= EXCLUDED.computed_at
   AND (parcel_report_records.content_sha, parcel_report_records.layer2_table_version, parcel_report_records.layer2_evaluator_version,
        parcel_report_records.settings_sha, parcel_report_records.catalogue_sha, parcel_report_records.switchboard_sha,
        parcel_report_records.building_types_sha, parcel_report_records.shape_sha, parcel_report_records.input_stamp)
       IS DISTINCT FROM
       (EXCLUDED.content_sha, EXCLUDED.layer2_table_version, EXCLUDED.layer2_evaluator_version, EXCLUDED.settings_sha, EXCLUDED.catalogue_sha,
        EXCLUDED.switchboard_sha, EXCLUDED.building_types_sha, EXCLUDED.shape_sha, EXCLUDED.input_stamp)`;

/** One option of a pending record: the row parcel_report_records gets. */
export interface PendingOption {
  option_key: string;
  layer2_table_version: string;
  layer2_evaluator_version: string;
  settings_sha: string;
  catalogue_sha: string;
  switchboard_sha: string;
  building_types_sha: string;
  shape_sha: string;
  input_stamp: string | null;
  fields: RecordEntry[];
  content_sha: string;
}
/** A computed lot's record, written nowhere until writeLotRecord. computed_at is the compute's start on the DB clock. */
export interface PendingRecord { parcel_pk: number; computed_at: string; options: PendingOption[] }

export type RecordWrite = 'written' | 'unchanged' | 'failed';
/** What one call did to the record: written, unchanged or failed (a write ran); current (a current record was served); none (nothing to store). */
export type RecordOutcome = RecordWrite | 'current' | 'none';
export type RecordTrigger = 'track' | 'owner_input';

/**
 * One lot through the store: the page response (null = no page), where it came from, the compute's time, the pending record (null = nothing to write)
 * and (task-501 A1, PLAN-501-v3; RR-0696 item 12, RR-0749) the compute's phases: non-null exactly when source is computed, null for NOTHING, a stored
 * page and a compute that ends in a miss (no compute ran to a page).
 */
// task-485 (MF-130): + picture_facts (optional), the facts the lookup chooses each option's main picture by; never stored.
export interface LotOutcome { response: Json | null; source: 'stored' | 'computed' | 'none'; computeMs: number | null; pending: PendingRecord | null; phases: ComputePhases | null; picture_facts?: Record<string, PictureFacts> }
const NOTHING: LotOutcome = Object.freeze({ response: null, source: 'none', computeMs: null, pending: null, phases: null }) as LotOutcome;

/**
 * The record of a computed lot (pure): per stored type in page order, its stored entries in field order, the stamp the core put on its rows plus the lot's
 * evaluator version, the building-types sha, the stored field set and the owner input stamp. A type with no stored entry is left out; a stamp with a null
 * part, or rows of one type that disagree on a stamp part, store nothing (null): never a record whose stamp cannot be checked.
 */
export function buildPendingRecord(c: ComputedLot): PendingRecord | null {
  const evaluator = c.stamp.evaluator_version;
  if (evaluator === null) return null;
  const options: PendingOption[] = [];
  for (const type of RECORD_TYPES) {
    const rows = c.rows.filter((r) => r.building_type === type && RECORD_FIELDS.includes(r.field_id)).sort((a, b) => (a.field_id < b.field_id ? -1 : a.field_id > b.field_id ? 1 : 0));
    if (rows.length === 0) continue;
    const part = (k: 'layer2_table_version' | 'settings_sha' | 'catalogue_sha' | 'switchboard_sha'): string | null => {
      const vals = new Set(rows.map((r) => r[k]));
      const v = rows[0]?.[k] ?? null;
      return vals.size === 1 && typeof v === 'string' && v !== '' ? v : null;
    };
    const l2 = part('layer2_table_version');
    const settings = part('settings_sha');
    const catalogueSha = part('catalogue_sha');
    const switchboardSha = part('switchboard_sha');
    if (l2 === null || settings === null || catalogueSha === null || switchboardSha === null || rows.some((r) => typeof r.content_sha !== 'string')) return null;
    const fields: RecordEntry[] = rows.map((r) => ({
      id: r.field_id,
      increment: r.increment ?? null,
      status: r.status,
      value: r.value ?? null,
      unit: r.unit ?? null,
      reason: r.reason ?? null,
      flags: Array.isArray(r.flags) ? [...r.flags] : [],
      switches: Array.isArray(r.switches) ? r.switches : [],
    }));
    options.push({
      option_key: type,
      layer2_table_version: l2,
      layer2_evaluator_version: evaluator,
      settings_sha: settings,
      catalogue_sha: catalogueSha,
      switchboard_sha: switchboardSha,
      building_types_sha: CURRENT_BUILDING_TYPES_SHA,
      shape_sha: RECORD_SHAPE_SHA,
      input_stamp: c.inputs.input_stamp,
      fields,
      content_sha: canonicalSha(rows.map((r) => ({ id: r.field_id, content_sha: r.content_sha }))),
    });
  }
  return options.length === 0 ? null : { parcel_pk: c.parcel_pk, computed_at: c.inputs.read_at, options };
}

/**
 * One lot: the current record if there is one, else (when \`compute\` is true) the one-lot compute and its pending record. Null page = the switch is off,
 * no such parcel, a lot with no Layer 2 stamp, a stale or missing record with \`compute\` false, or a compute miss. A thrown read or compute propagates
 * (the caller's catch: the lookup route answers 500, nothing stored, nothing counted).
 */
export async function readOrComputeLot(parcelRef: string, opts: { compute: boolean }): Promise<LotOutcome> {
  if (!MAXBLD_REPORT_DATA_LIVE) return NOTHING;
  const stored = await readCustomerRecord(parcelRef);
  if (stored === null) return NOTHING;
  const served = pageForVerdict(stored);
  if (served !== null) return { response: served, source: 'stored', computeMs: null, pending: null, phases: null, ...(stored.picture_facts ? { picture_facts: stored.picture_facts } : {}) };
  const { verdict, not_stored_reason } = stored.lineage.freshness;
  if (!opts.compute || (verdict === 'not_stored' && not_stored_reason === 'no_layer2_stamp')) return NOTHING;
  const c0 = Date.now();
  const computed = await computeLot(parcelRef);
  const computeMs = Date.now() - c0; // the time of a compute that ends in a miss is logged too
  if (computed === null || computed.response === null) return { ...NOTHING, computeMs };
  return { response: computed.response, source: 'computed', computeMs, pending: buildPendingRecord(computed), phases: computed.phases ?? null, ...(computed.picture_facts ? { picture_facts: computed.picture_facts } : {}) };
}

/** The record transaction's time limit in ms: the existing setting, fail closed (missing, not an integer, outside the seed bounds). */
async function readRecordTimeoutMs(db: Queryable): Promise<number> {
  const b = (seed as Record<string, { min?: number; max?: number }>)[RECORD_TIMEOUT_SETTING];
  if (!b || typeof b.min !== 'number' || typeof b.max !== 'number') throw new Error(`report-record: the logic_variables seed has no bounds for ${RECORD_TIMEOUT_SETTING}`);
  const raw = (await db.query<{ variable_value: string | number | null }>(TIMEOUT_READ_SQL, [RECORD_TIMEOUT_SETTING])).rows[0]?.variable_value;
  const v = raw === undefined || raw === null ? Number.NaN : Number(raw);
  if (!Number.isInteger(v) || v < b.min || v > b.max) throw new Error(`report-record: ${RECORD_TIMEOUT_SETTING} is missing or outside its bounds`);
  return v;
}

/** Write one lot's pending record in one transaction (see the header). Never throws: a failure is logged and is 'failed'. */
export async function writeLotRecord(pending: PendingRecord): Promise<RecordWrite> {
  try {
    return await withTransaction(async (client) => {
      const ms = await readRecordTimeoutMs(client);
      await client.query(TIMEOUT_SET_SQL, [`${ms}ms`]);
      await client.query(LOCK_SQL, [RECORD_LOCK_KEY, pending.parcel_pk]);
      let changed = 0;
      for (const o of [...pending.options].sort((a, b) => (a.option_key < b.option_key ? -1 : a.option_key > b.option_key ? 1 : 0))) {
        const r = await client.query(UPSERT_SQL, [
          pending.parcel_pk, o.option_key, o.layer2_table_version, o.layer2_evaluator_version, o.settings_sha, o.catalogue_sha, o.switchboard_sha,
          o.building_types_sha, o.shape_sha, o.input_stamp, JSON.stringify(o.fields), o.content_sha, pending.computed_at,
        ]);
        changed += r.rowCount ?? 0;
      }
      return changed > 0 ? 'written' : 'unchanged';
    });
  } catch (cause) {
    logError(TAG, cause, { stage: 'record_write', parcel_pk: pending.parcel_pk, outcome: 'failed' });
    return 'failed';
  }
}

/** Track or owner input: make the lot's record current (compute and write only when it is not). Never throws: a failure is logged and is 'failed'. */
export async function ensureLotRecord(parcelRef: string, trigger: RecordTrigger): Promise<RecordOutcome> {
  try {
    const o = await readOrComputeLot(parcelRef, { compute: true });
    if (o.pending === null) return o.source === 'stored' ? 'current' : 'none';
    return await writeLotRecord(o.pending);
  } catch (cause) {
    logError(TAG, cause, { stage: 'record_ensure', trigger, outcome: 'failed' });
    return 'failed';
  }
}
