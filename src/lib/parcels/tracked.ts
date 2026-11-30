// SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (Tracked Lots, MF-51); docs/specs/02-web-admin/126_maxbld_surface_standard.md §11b.7
//            (the report meter stays in the lookup route, RR-0331); docs/specs/02-web-admin/136_mcfrontend_handbook.md fe.38, fe.39; backlog/docs/doc-16
//            (McStorage policy v2: "the list route and row bind the stored record"); docs/specs/00-architecture/114_rls_policy_catalog.md §2 (Class B).
//
// MF-51 (task-269, McApp card 3, "saving a lot"; PLAN-269-v6 S1) · the Tracked Lots list, add and remove, for the signed-in user only. Every statement
// is bound to the session uid the route passes in (user_tracked_lots is Class B: RLS on, no policy; the owner connection is the only path).
//
// Source C (RR-0543, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2802): the list reads STORED results only and never computes on load. Per lot
// it calls the one shared stored read (readStoredPage) and the one miss rule (pageForVerdict); only a current record gives a size. It imports no
// compute entry and no meter: a size shows only when the live switch is on, the lot is already counted in the caller's current report window
// (readCountedParcelRefs; the lead_gen_transitional arm is unmetered, as in the lookup route) and its stored record is current.
// The row's option (RR-0538 "1 A", RR-0542 "Largest option"): the largest shown option with a computed size the report formatter accepts; a tie goes
// to the earlier option in report order (pageOptions()). The size field of an option is the one its page part `<id>.size.value` binds (pageBindings()),
// never a field name typed here. The lineage is admin-only: it is read here and never sent; the list sends the option id, its size string and its
// stored unit count only. Fail closed on the name: an option that binds a unit count needs a computed whole count above zero, else the three fields
// are null (fe.39 "never 0"). A lot whose stored read throws sends null for that lot (logError) and the list still answers.
// Nearby approval (the old plan D-2 a, D-3 a, D-4 a): the newest approved or final-and-binding CoA decision in the lot's neighbourhood, decided and not
// future-dated (the rule of fetchCoaProjects: same neighbourhood_id; the decision words normalised as normalizeCoaDecision does), one lateral join.
// ST.P1 (task-265; RR-0555 "A"; doc-16 "the list route and row bind the stored record"): the list reads the RECORD table (readStoredRecord, one settings
// read per list) through the same miss rule; a lot with only long-form rows reads Not yet evaluated. Trigger 2 (track) is storeTrackedRecord, which the
// POST calls after the row is inserted (or found): it makes the record current (ensureLotRecord) only for a lot already counted in the caller's current
// report window (the list's own test; the unmetered arm as in the lookup route) and only while the live switch is on; any other lot is inserted and
// nothing is computed or stored, so the POST cannot be looped over lot ids to force records or compute. It never throws (a failed store is logged).
// Prior text: "The add function is the call point task-265 (ST.P1, trigger 2) fills with the record write; nothing is written there now."
import { NORMALIZED_APPROVED_DECISIONS, NORMALIZED_FINAL_AND_BINDING_DECISIONS } from '@/lib/classification/lifecycle-phase';
import { readCountedParcelRefs, type Queryable } from '@/lib/entitlements';
import { logError, logWarn } from '@/lib/logger';
import { formatDateDmyFixed } from '@/lib/parcels/lot-size-entry';
import { pageForVerdict } from '@/lib/parcels/report-page';
import { ensureLotRecord, type RecordOutcome } from '@/lib/parcels/report-record';
import type { ParcelToolAccess } from '@/lib/parcels/tool-gate';
import { lotAddress } from '@/lib/parcels/what-we-checked';
import { formatPageRule } from '@/lib/report-projection/format';
import { pageBindings, pageOptions, SQFT_PER_M2, type Lineage } from '@/lib/report-projection/project';
import { readStoredRecord } from '@/lib/report-projection/read-stored';
import { readCurrentSettingsSha } from '@/lib/report-projection/settings-sha';
import { MAXBLD_WEB_LIVE } from '@/lib/surfaces/maxbld-web';

const TAG = '[parcels/tracked]';
/** The mock's row form, "2,670 sq ft · 248 m²" (format.ts area_sqft_m2_dot). */
const ROW_RULE = 'area_sqft_m2_dot';
/** The page field that carries an option's unit count (report-page.json o3.row.units binds unit_count). */
const UNIT_COUNT_FIELD = 'unit_count';
const COMPUTED = 'computed';
const SHOWN = 'shown';
/** The approved decision words, normalised (lifecycle-phase.ts), passed to the SQL as one array parameter. */
export const APPROVED_DECISIONS: readonly string[] = Object.freeze([...NORMALIZED_APPROVED_DECISIONS, ...NORMALIZED_FINAL_AND_BINDING_DECISIONS]);

export interface NearbyCoa { status: 'found' | 'none' | 'not_evaluated'; address: string | null; date: string | null }
export interface TrackedLot {
  parcelId: string;
  address: string | null;
  optionId: string | null;
  optionUnits: number | null;
  maxBuild: string | null;
  maxCoaBuild: null;
  nearbyCoa: NearbyCoa;
}
export interface TrackedList { lots: TrackedLot[]; count: number; jurisdiction: string | null }

/** The caller's rows, newest first, with the lot's address parts, neighbourhood and its newest nearby approval. $1 = uid, $2 = APPROVED_DECISIONS. */
export const TRACKED_LIST_SQL = `SELECT t.parcel_id, t.jurisdiction, t.favourite_scenario_key, p.address_number, p.linear_name_full, p.neighbourhood_id,
       c.address AS coa_address, c.decision_date::text AS coa_date
  FROM user_tracked_lots t
  JOIN parcels p ON p.parcel_id = t.parcel_id
  LEFT JOIN LATERAL (
    SELECT a.address, a.decision_date
      FROM coa_applications a
     WHERE a.neighbourhood_id = p.neighbourhood_id
       AND a.decision_date IS NOT NULL
       AND a.decision_date <= CURRENT_DATE
       AND lower(regexp_replace(btrim(a.decision), '\\s+', ' ', 'g')) = ANY($2::text[])
     ORDER BY a.decision_date DESC, a.application_number DESC
     LIMIT 1
  ) c ON true
 WHERE t.user_id = $1
 ORDER BY t.created_at DESC, t.parcel_id`;
const LOT_EXISTS_SQL = 'SELECT 1 FROM parcels WHERE parcel_id = $1';
const ADD_SQL = 'INSERT INTO user_tracked_lots (user_id, parcel_id) VALUES ($1, $2) ON CONFLICT DO NOTHING RETURNING parcel_id';
const REMOVE_SQL = 'DELETE FROM user_tracked_lots WHERE user_id = $1 AND parcel_id = $2';

interface ListRow {
  parcel_id: string;
  jurisdiction: string;
  favourite_scenario_key: string | null;
  address_number: string | null;
  linear_name_full: string | null;
  neighbourhood_id: string | number | null;
  coa_address: string | null;
  coa_date: string | null;
}

interface OptionSize { id: string; building_type: string; sizeField: string; unitsField: string | null }
/** Per option, in report order: the catalogue field its size part binds and, when it has one, the field its unit-count part binds. */
const OPTION_SIZES: OptionSize[] = (() => {
  const bindings = pageBindings();
  return pageOptions().map((o) => {
    const size = bindings.find((b) => b.key === `${o.id}.size.value` && b.source.kind === 'catalogue');
    if (!size || size.source.kind !== 'catalogue') throw new Error(`MF-51: option ${o.id} has no catalogue size binding`);
    const units = bindings.find((b) => b.section === o.id && b.field === UNIT_COUNT_FIELD && b.source.kind === 'catalogue');
    return { id: o.id, building_type: o.building_type, sizeField: size.source.field_id, unitsField: units && units.source.kind === 'catalogue' ? units.source.field_id : null };
  });
})();

const NO_SIZE = { optionId: null, optionUnits: null, maxBuild: null } as const;
type Pick = { optionId: string | null; optionUnits: number | null; maxBuild: string | null };

const computedValue = (lineage: Lineage, buildingType: string, fieldId: string): number | null => {
  const f = lineage.fields.find((x) => x.building_type === buildingType && x.field_id === fieldId && x.status === COMPUTED);
  return f && typeof f.value === 'number' && Number.isFinite(f.value) ? f.value : null;
};

/** The row's option from one lot's lineage (pure). `null` fields = no shown option with a size, or the picked option's count is not a whole number above zero. */
export function pickRowOption(lineage: Lineage, parcelId: string): Pick {
  let best: { o: OptionSize; m2: number; text: string } | null = null;
  for (const o of OPTION_SIZES) {
    if (lineage.options[o.id]?.shown_as !== SHOWN) continue;
    const m2 = computedValue(lineage, o.building_type, o.sizeField);
    if (m2 === null) continue;
    const text = formatPageRule(ROW_RULE, m2, SQFT_PER_M2)?.value;
    if (!text) continue;
    if (best === null || m2 > best.m2) best = { o, m2, text }; // strictly larger: a tie keeps the earlier option
  }
  if (best === null) return { ...NO_SIZE };
  if (best.o.unitsField === null) return { optionId: best.o.id, optionUnits: null, maxBuild: best.text };
  const units = computedValue(lineage, best.o.building_type, best.o.unitsField);
  if (units === null || !Number.isInteger(units) || units <= 0) {
    logWarn(TAG, 'picked option has no usable unit count; row shows no size', { parcel_id: parcelId, option: best.o.id, units });
    return { ...NO_SIZE };
  }
  return { optionId: best.o.id, optionUnits: units, maxBuild: best.text };
}

/** The nearby approval of one row (the decision date is a DATE: read at noon UTC so the Toronto label is that calendar day). */
const nearbyOf = (r: ListRow): NearbyCoa => {
  if (r.neighbourhood_id === null) return { status: 'not_evaluated', address: null, date: null };
  if (r.coa_date === null) return { status: 'none', address: null, date: null };
  const address = (r.coa_address ?? '').trim();
  return { status: 'found', address: address === '' ? null : address, date: formatDateDmyFixed(new Date(`${r.coa_date}T12:00:00Z`)) };
};

/** One lot's size from its stored record, or no size (a miss, a stale record, or a gated lot). */
async function storedSize(db: Queryable, parcelId: string, settingsSha: string): Promise<Pick> {
  const stored = await readStoredRecord(db, parcelId, settingsSha);
  if (stored === null || pageForVerdict(stored) === null) return { ...NO_SIZE };
  return pickRowOption(stored.lineage, parcelId);
}

/**
 * The caller's Tracked Lots. A failure of the list query itself propagates (the route answers 500); a failing stored read costs only that lot its
 * size. The stored reads run one after another in list order; none is made while the live switch is off or for a lot outside the caller's window.
 */
export async function listTrackedLots(db: Queryable, uid: string, opts: { access: ParcelToolAccess }): Promise<TrackedList> {
  const rows = (await db.query<ListRow>(TRACKED_LIST_SQL, [uid, APPROVED_DECISIONS])).rows;
  const counted = MAXBLD_WEB_LIVE && opts.access === 'parcel_tool' ? await readCountedParcelRefs(db, uid) : null;
  // ST.P1: the current settings sha, read once for the list (a failed read costs every lot its size, logged once; the list still answers)
  let settingsSha: string | null = null;
  if (MAXBLD_WEB_LIVE && rows.length > 0) {
    try {
      settingsSha = await readCurrentSettingsSha(db);
    } catch (cause) {
      logError(TAG, cause, { stage: 'settings_read' });
    }
  }
  const lots: TrackedLot[] = [];
  for (const r of rows) {
    let size: Pick = { ...NO_SIZE };
    if (MAXBLD_WEB_LIVE && settingsSha !== null && (counted === null || counted.has(r.parcel_id))) {
      try {
        size = await storedSize(db, r.parcel_id, settingsSha);
      } catch (cause) {
        logError(TAG, cause, { parcel_id: r.parcel_id, stage: 'stored_read' });
      }
    }
    lots.push({ parcelId: r.parcel_id, address: lotAddress(r), ...size, maxCoaBuild: null, nearbyCoa: nearbyOf(r) });
  }
  return { lots, count: lots.length, jurisdiction: rows[0]?.jurisdiction ?? null };
}

/** Track a lot. 'already' = the row existed (ON CONFLICT DO NOTHING); 'not_found' = no such parcel, nothing written. The record write is storeTrackedRecord. */
export async function addTrackedLot(db: Queryable, uid: string, parcelId: string): Promise<'added' | 'already' | 'not_found'> {
  if ((await db.query(LOT_EXISTS_SQL, [parcelId])).rows.length === 0) return 'not_found';
  try {
    const r = await db.query(ADD_SQL, [uid, parcelId]);
    return r.rows.length > 0 ? 'added' : 'already';
  } catch (cause) {
    if ((cause as { code?: string }).code === '23503') return 'not_found'; // the lot was deleted between the two statements
    throw cause;
  }
}

/**
 * ST.P1 trigger 2 (track): after the POST inserted or found the row, make the lot's record current, only while the live switch is on and only for a lot
 * already counted in the caller's current report window (the unmetered arm: every lot, as the lookup route stores an unmetered open). 'skipped' = not
 * counted (or the switch is off): nothing computed, nothing stored. Never throws: ensureLotRecord logs its own failure; a failed window read is logged here.
 */
export async function storeTrackedRecord(db: Queryable, uid: string, parcelId: string, opts: { access: ParcelToolAccess }): Promise<RecordOutcome | 'skipped'> {
  if (!MAXBLD_WEB_LIVE) return 'skipped';
  try {
    const counted = opts.access === 'parcel_tool' ? await readCountedParcelRefs(db, uid) : null;
    if (counted !== null && !counted.has(parcelId)) return 'skipped';
  } catch (cause) {
    logError(TAG, cause, { stage: 'counted_read' });
    return 'failed';
  }
  return ensureLotRecord(parcelId, 'track');
}

/** Stop tracking a lot. Only the caller's own row can match; an absent row is 'absent', not an error. */
export async function removeTrackedLot(db: Queryable, uid: string, parcelId: string): Promise<'removed' | 'absent'> {
  const r = await db.query(REMOVE_SQL, [uid, parcelId]);
  return (r.rowCount ?? 0) > 0 ? 'removed' : 'absent';
}
