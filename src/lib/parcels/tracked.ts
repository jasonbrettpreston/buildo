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
// MF-106 (task-484 commit 4; RR-0641, RR-0652, RR-0661 A1, RR-0662 item 1; plan folds 8 and 9): the heart. setFavourite writes the caller's
// favourite_scenario_key (migration 335; the page option id, from the closed list FAVOURITE_OPTIONS = every option section of the page table) with one
// UPDATE ... RETURNING keyed by the session uid and the lot; no row returned = the caller does not track the lot ('not_found'). It never meters.
// The list sends each lot's favourite (null when unset or not a page option). The row's option (fold 8, RR-0539 Q-A, RR-0542): a favourite that is
// still drawn (any option the lineage does not mark hidden) is the row's option, with its stored size when the report formatter accepts it, else its
// id with no size (the row reads Not yet evaluated); a favourite on a later-hidden option falls back to the largest. The favourite is the caller's own
// Class B data: it is never put into the shared page response or the stored record.
// Dated 2026-12-09 (task-531 C1, PLAN-531-v3 section 3; RR-0967, operator, verbatim: "A lot with no favorite is option 1"; the two paragraphs above are
// kept as history: "the largest shown option ... a tie goes to the earlier option" and "a favourite on a later-hidden option falls back to the largest"
// are replaced): the row's option is the favourite's pick (favouritePick, unchanged), else Option 1 (OPTION_ONE, the first option in report order, o1;
// the phone's TRACKED_OPTION_ONE). Option 1 gives its size when it is shown with a computed size the report formatter accepts, else o1 with no size,
// also when a larger option is shown. With no lineage (switch off, a miss, a stale or gated record, an uncounted lot, a stored read that throws) the row
// is the favourite when it is a page option without a unit count, else o1, both with no size (noLineagePick). The largest pick is gone. A hearted option
// that cannot be drawn (hidden on its record, Option 3 with no usable unit count, or no page option) reads Option 1: the plan's reading of RR-0967,
// derived and not ruled.
// Dated 2026-12-22 (task-569, MF-157, PLAN-569-v3 sections 3.3 (b) and 3.4; RR-1268, operator, verbatim: "So when they come back to look again from the
// tracked lot - the favorite option and favorite 3D concept displays."; RR-1286 item 4): the saved concept (user_tracked_lots.saved_concept_asset_id,
// migration 349). setFavourite writes the option and the concept in the one UPDATE; a write that omits the concept clears it (one concept belongs to one
// option, so the option heart clears a saved concept; undo: one SQL CASE that keeps the concept while the option is unchanged); a concept with no option
// throws; a concept the FK refuses (23503, the asset was deleted) is 'bad_concept'. The list sends each lot's concept, null whenever its favourite is null.
// isTracked is the ownership read the PATCH makes before any record read. conceptServed checks a concept against the lot's CURRENT stored record only
// (readOrComputeLot with compute false: never computes, never meters): 'no_record' with no current record, 'not_served' when the record holds no picture
// facts for the option or the report's own selection (servedConceptIds, before signing) does not hold the asset, else 'served'. A thrown read propagates.
import { NORMALIZED_APPROVED_DECISIONS, NORMALIZED_FINAL_AND_BINDING_DECISIONS } from '@/lib/classification/lifecycle-phase';
import { readCountedParcelRefs, type Queryable } from '@/lib/entitlements';
import { logError, logWarn } from '@/lib/logger';
import { formatDateDmyFixed } from '@/lib/parcels/lot-size-entry';
import { pageForVerdict } from '@/lib/parcels/report-page';
import { ensureLotRecord, readOrComputeLot, type RecordOutcome } from '@/lib/parcels/report-record';
import type { ParcelToolAccess } from '@/lib/parcels/tool-gate';
import { lotAddress } from '@/lib/parcels/what-we-checked';
import { formatPageRule } from '@/lib/report-projection/format';
import { servedConceptIds } from '@/lib/report-projection/pictures';
import { pageBindings, pageOptionIds, pageOptions, pageReadyIds, SQFT_PER_M2, type Lineage } from '@/lib/report-projection/project';
import { readStoredRecord } from '@/lib/report-projection/read-stored';
import { readCurrentSettingsSha } from '@/lib/report-projection/settings-sha';
import { MAXBLD_REPORT_DATA_LIVE } from '@/lib/surfaces/maxbld-web'; // task-556 (RR-1259 item 3): the report data switch (prior: the web live switch)

const TAG = '[parcels/tracked]';
/** The mock's row form, "2,670 sq ft · 248 m²" (format.ts area_sqft_m2_dot). */
const ROW_RULE = 'area_sqft_m2_dot';
/** The page field that carries an option's unit count (report-page.json o3.row.units binds unit_count). */
const UNIT_COUNT_FIELD = 'unit_count';
const COMPUTED = 'computed';
const SHOWN = 'shown';
/** The approved decision words, normalised (lifecycle-phase.ts), passed to the SQL as one array parameter. */
export const APPROVED_DECISIONS: readonly string[] = Object.freeze([...NORMALIZED_APPROVED_DECISIONS, ...NORMALIZED_FINAL_AND_BINDING_DECISIONS]);
/** MF-106: the closed list a favourite may name: every option section id of the page table, in page order. */
export const FAVOURITE_OPTIONS: readonly string[] = Object.freeze(pageOptionIds());
/** task-560 (MF-148, plan 3.4a; RR-1270 item 4, RR-1301): the options the report draws (the page table's ready list). A favourite outside it is kept as
 *  stored (FAVOURITE_OPTIONS is unchanged) but not drawn: the row falls back to Option 1, and shows the favourite again once it joins ready. */
const READY: ReadonlySet<string> = new Set(pageReadyIds());
const HIDDEN = 'hidden';

export interface NearbyCoa { status: 'found' | 'none' | 'not_evaluated'; address: string | null; date: string | null }
export interface TrackedLot {
  parcelId: string;
  address: string | null;
  optionId: string | null;
  optionUnits: number | null;
  maxBuild: string | null;
  maxCoaBuild: null;
  nearbyCoa: NearbyCoa;
  /** MF-106: the caller's favourite option id, or null. */
  favourite: string | null;
  /** MF-157: the saved concept's media asset id (user_tracked_lots.saved_concept_asset_id), or null; null whenever favourite is null. */
  concept: string | null;
}
export interface TrackedList { lots: TrackedLot[]; count: number; jurisdiction: string | null }

/** The caller's rows, newest first, with the lot's address parts, neighbourhood and its newest nearby approval. $1 = uid, $2 = APPROVED_DECISIONS. */
export const TRACKED_LIST_SQL = `SELECT t.parcel_id, t.jurisdiction, t.favourite_scenario_key, t.saved_concept_asset_id, p.address_number, p.linear_name_full, p.neighbourhood_id,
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
/** task-523 (the Account commit, C4; RR-0914, RR-0918; account.html:272 Tracked Lots | 3): the number of lots the uid tracks, for the web Account row.
 *  The primary key (user_id, parcel_id) and the parcels foreign key (migration 335) make COUNT(*) equal the phone list's length; no DISTINCT. A failed
 *  read throws (the caller leaves the row out and logs it). Nothing on the Tracked Lots page reads it. */
export const TRACKED_COUNT_SQL = 'SELECT COUNT(*)::text AS n FROM user_tracked_lots WHERE user_id = $1';
export async function countTrackedLots(db: Queryable, uid: string): Promise<number> {
  const res = await db.query<{ n: string }>(TRACKED_COUNT_SQL, [uid]);
  return Number(res.rows[0]?.n ?? '0');
}

/** MF-106: the favourite write. $1 = uid, $2 = parcel id, $3 = the option id or null. MF-157: $4 = the concept asset id or null, written together. */
export const FAVOURITE_SQL = 'UPDATE user_tracked_lots SET favourite_scenario_key = $3, saved_concept_asset_id = $4 WHERE user_id = $1 AND parcel_id = $2 RETURNING parcel_id, favourite_scenario_key, saved_concept_asset_id';
/** MF-157: the ownership read of a concept write. $1 = uid, $2 = parcel id. */
const IS_TRACKED_SQL = 'SELECT 1 FROM user_tracked_lots WHERE user_id = $1 AND parcel_id = $2';

interface ListRow {
  parcel_id: string;
  jurisdiction: string;
  favourite_scenario_key: string | null;
  saved_concept_asset_id: string | null;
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

type Pick = { optionId: string | null; optionUnits: number | null; maxBuild: string | null };
/** task-531 (RR-0967): Option 1, the first option in report order (pageOptionIds()[0], pinned to be o1 and to equal the phone's TRACKED_OPTION_ONE). */
const OPTION_ONE: OptionSize = (() => {
  const first = OPTION_SIZES[0];
  if (!first) throw new Error('MF-51: the page table has no option');
  return first;
})();

const computedValue = (lineage: Lineage, buildingType: string, fieldId: string): number | null => {
  const f = lineage.fields.find((x) => x.building_type === buildingType && x.field_id === fieldId && x.status === COMPUTED);
  return f && typeof f.value === 'number' && Number.isFinite(f.value) ? f.value : null;
};

/** MF-106 fold 8: the favourite's own pick, or null when there is none or it is hidden (the caller then picks Option 1, task-531). */
function favouritePick(lineage: Lineage, parcelId: string, favourite: string | null): Pick | null {
  if (favourite === null || !FAVOURITE_OPTIONS.includes(favourite) || !READY.has(favourite)) return null; // task-560: not ready, not drawn
  const state = lineage.options[favourite]?.shown_as;
  if (state === HIDDEN) return null;
  const o = OPTION_SIZES.find((x) => x.id === favourite);
  // task-484 round 1 fix (out-code-review-p4#1, dated 2026-12-01): an option whose name carries its unit count (Option 3, "Houseplex ({n} Units)") is
  // never drawn by name without a usable count: it gives null, so the caller picks Option 1 (task-531; prior: the largest), as for a hidden favourite.
  const nameOnly: Pick | null = o?.unitsField ? null : { optionId: favourite, optionUnits: null, maxBuild: null };
  if (!o || state !== SHOWN) return nameOnly; // an option with no stored rows (Options 5 to 8) or not evaluated: the name, no size
  const m2 = computedValue(lineage, o.building_type, o.sizeField);
  const text = m2 === null ? undefined : formatPageRule(ROW_RULE, m2, SQFT_PER_M2)?.value;
  if (!text) return nameOnly;
  if (o.unitsField === null) return { optionId: o.id, optionUnits: null, maxBuild: text };
  const units = computedValue(lineage, o.building_type, o.unitsField);
  if (units === null || !Number.isInteger(units) || units <= 0) {
    logWarn(TAG, 'favourite option has no usable unit count; the row falls back to Option 1', { parcel_id: parcelId, option: o.id, units });
    return nameOnly;
  }
  return { optionId: o.id, optionUnits: units, maxBuild: text };
}

/** The row's option from one lot's lineage (pure). MF-106: a favourite that is still drawn wins (favouritePick); else Option 1 (task-531, RR-0967):
 *  its size when it is shown with a computed size the report formatter accepts, else o1 with no size, also when a larger option is shown. */
export function pickRowOption(lineage: Lineage, parcelId: string, favourite: string | null = null): Pick {
  const fav = favouritePick(lineage, parcelId, favourite);
  if (fav !== null) return fav;
  const noSize: Pick = { optionId: OPTION_ONE.id, optionUnits: null, maxBuild: null };
  if (lineage.options[OPTION_ONE.id]?.shown_as !== SHOWN || OPTION_ONE.unitsField !== null) return noSize;
  const m2 = computedValue(lineage, OPTION_ONE.building_type, OPTION_ONE.sizeField);
  const text = m2 === null ? undefined : formatPageRule(ROW_RULE, m2, SQFT_PER_M2)?.value;
  return text ? { optionId: OPTION_ONE.id, optionUnits: null, maxBuild: text } : noSize;
}

/** task-531 (RR-0967): the row with no lineage: the favourite when it is a ready page option without a unit count (task-560, MF-148: ready added),
 *  else Option 1; both with no size. */
export function noLineagePick(favourite: string | null): Pick {
  const fav = favourite !== null && FAVOURITE_OPTIONS.includes(favourite) && READY.has(favourite) && !OPTION_SIZES.find((o) => o.id === favourite)?.unitsField;
  return { optionId: fav ? favourite : OPTION_ONE.id, optionUnits: null, maxBuild: null };
}

/** The nearby approval of one row (the decision date is a DATE: read at noon UTC so the Toronto label is that calendar day). */
const nearbyOf = (r: ListRow): NearbyCoa => {
  if (r.neighbourhood_id === null) return { status: 'not_evaluated', address: null, date: null };
  if (r.coa_date === null) return { status: 'none', address: null, date: null };
  const address = (r.coa_address ?? '').trim();
  return { status: 'found', address: address === '' ? null : address, date: formatDateDmyFixed(new Date(`${r.coa_date}T12:00:00Z`)) };
};

/** MF-106: a stored favourite key that is a page option id, else null (a key no page option carries is never sent). */
const favouriteOf = (key: string | null): string | null => (key !== null && FAVOURITE_OPTIONS.includes(key) ? key : null);

/** One lot's size from its stored record, or no size (a miss, a stale record, or a gated lot). */
async function storedSize(db: Queryable, parcelId: string, settingsSha: string, favourite: string | null): Promise<Pick> {
  const stored = await readStoredRecord(db, parcelId, settingsSha);
  if (stored === null || pageForVerdict(stored) === null) return noLineagePick(favourite);
  return pickRowOption(stored.lineage, parcelId, favourite);
}

/**
 * The caller's Tracked Lots. A failure of the list query itself propagates (the route answers 500); a failing stored read costs only that lot its
 * size. The stored reads run one after another in list order; none is made while the live switch is off or for a lot outside the caller's window.
 */
export async function listTrackedLots(db: Queryable, uid: string, opts: { access: ParcelToolAccess }): Promise<TrackedList> {
  const rows = (await db.query<ListRow>(TRACKED_LIST_SQL, [uid, APPROVED_DECISIONS])).rows;
  const counted = MAXBLD_REPORT_DATA_LIVE && opts.access === 'parcel_tool' ? await readCountedParcelRefs(db, uid) : null;
  // ST.P1: the current settings sha, read once for the list (a failed read costs every lot its size, logged once; the list still answers)
  let settingsSha: string | null = null;
  if (MAXBLD_REPORT_DATA_LIVE && rows.length > 0) {
    try {
      settingsSha = await readCurrentSettingsSha(db);
    } catch (cause) {
      logError(TAG, cause, { stage: 'settings_read' });
    }
  }
  const lots: TrackedLot[] = [];
  for (const r of rows) {
    const favourite = favouriteOf(r.favourite_scenario_key);
    let size: Pick = noLineagePick(favourite);
    if (MAXBLD_REPORT_DATA_LIVE && settingsSha !== null && (counted === null || counted.has(r.parcel_id))) {
      try {
        size = await storedSize(db, r.parcel_id, settingsSha, favourite);
      } catch (cause) {
        logError(TAG, cause, { parcel_id: r.parcel_id, stage: 'stored_read' });
      }
    }
    lots.push({ parcelId: r.parcel_id, address: lotAddress(r), ...size, maxCoaBuild: null, nearbyCoa: nearbyOf(r), favourite, concept: favourite === null ? null : r.saved_concept_asset_id });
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
  if (!MAXBLD_REPORT_DATA_LIVE) return 'skipped';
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

/**
 * MF-106: set (an option id) or clear (null) the caller's favourite on a lot they track. One UPDATE ... RETURNING keyed by the session uid and the lot,
 * so only the caller's own row can change; no row returned = 'not_found' (the lot is not tracked by the caller). A same-value write returns the row.
 * The option must be in FAVOURITE_OPTIONS (the route checks it first; checked again here so no other caller can store a key outside the list).
 */
export async function setFavourite(db: Queryable, uid: string, parcelId: string, option: string | null, concept: string | null = null): Promise<{ parcelId: string; favourite: string | null; concept: string | null } | 'not_found' | 'bad_concept'> {
  if (option !== null && !FAVOURITE_OPTIONS.includes(option)) throw new Error(`MF-106: ${option} is not a page option`);
  if (concept !== null && option === null) throw new Error('MF-157: a concept needs its option');
  try {
    const r = await db.query<{ parcel_id: string; favourite_scenario_key: string | null; saved_concept_asset_id: string | null }>(FAVOURITE_SQL, [uid, parcelId, option, concept]);
    const row = r.rows[0];
    return row ? { parcelId: row.parcel_id, favourite: row.favourite_scenario_key, concept: row.saved_concept_asset_id ?? null } : 'not_found';
  } catch (cause) {
    if ((cause as { code?: string }).code === '23503') return 'bad_concept'; // MF-157: the concept's media asset was deleted before the write
    throw cause;
  }
}

/** MF-157: whether the caller tracks the lot (the PATCH's ownership read before any record read). */
export async function isTracked(db: Queryable, uid: string, parcelId: string): Promise<boolean> {
  return (await db.query(IS_TRACKED_SQL, [uid, parcelId])).rows.length > 0;
}

/**
 * MF-157 (PLAN-569-v3 section 3.4): is assetId a concept the report selects for this option of the lot? Reads the lot's CURRENT stored record only
 * (readOrComputeLot with compute false: never computes, never meters), then the report's own concept selection for that option's picture facts
 * (servedConceptIds, no signing). 'no_record': no current stored record (missing, out of date, or a lookup whose record write was skipped);
 * 'not_served': the record holds no picture facts for the option, or the selection lacks the asset; 'served' otherwise. A thrown read propagates.
 */
export async function conceptServed(db: Queryable, parcelId: string, option: string, assetId: string): Promise<'served' | 'not_served' | 'no_record'> {
  const stored = await readOrComputeLot(parcelId, { compute: false });
  if (stored.source !== 'stored' || stored.response === null) return 'no_record';
  const facts = stored.picture_facts?.[option];
  if (!facts) return 'not_served';
  const ids = (await servedConceptIds(db, { [option]: facts }))[option] ?? [];
  return ids.includes(assetId) ? 'served' : 'not_served';
}
