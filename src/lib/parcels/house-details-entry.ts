// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §11a.9 (user-input fields: form -> input contract -> stored, shared, provenance
//            source user and entered_at; entered once, a bad entry reverted), docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (the
//            server converts, checks and formats), FE-20 (history kept), FE-47 (tunables are data); migrations/342_parcel_owner_inputs.sql (the table),
//            migrations/347_house_details_entry_settings.sql (the five settings).
//
// MF-143 (task-555, PLAN-555-v4 sections 3.3 to 3.7; RR-1226, RR-1222 item 4, RR-1228) · the house-details entry, the server half, in the form of the
// sibling src/lib/parcels/lot-size-entry.ts:
//   readHouseDetailsSettings  the five logic variables in one read; the switch is OFF unless it reads exactly 1 inside the seed bounds (0-0 as seeded);
//                             the four limits are checked only while it is on and fail closed (a throw, a sanitised 500, nothing written).
//   houseDetailsFieldRefusal  the field answers in the fixed order footprint, basement, storeys: the parse's faulty fields first, then the settings
//                             range on a field the parse passed (the footprint in the typed square feet, the storeys maximum).
//   insertHouseDetailsEntry   inside the caller's transaction: 404 unknown lot, 409 entered (a full set with the stored view, a partial set with the
//                             stored keys), else ONE INSERT of the three rows (footprint_m2 converted on the server, storeys, basement) with entered_by
//                             the session uid, source and entered_at the column defaults. A 23505 on uq_parcel_owner_inputs_active is a lost race.
//   readStoredHouseDetails    the re-read after a lost race, through the pool: three rows are the 409 with the view, one or two the partial 409,
//                             none a throw (a sanitised 500).
// empty_lot and lawfully_existing_status are never written (RR-1222 item 4): an unanswered lawfully_existing_status reads as holding
// (scripts/lib/compute/maxbld/renovation.js) and an absent empty_lot is not true. Static parameterised SQL only.
import type { PoolClient } from 'pg';
import type { Queryable } from '@/lib/entitlements';
import { SQM_TO_SQFT } from '@/lib/parcels/geometry';
import { formatDateDmyFixed } from '@/lib/parcels/lot-size-entry';
import contractJson from '../../../scripts/surfaces/_schema/house-details-entry-contract.json';
import seedJson from '../../../scripts/seeds/logic_variables.json';
import { effectiveLotSize, readLotSizeRead } from '@/lib/parcels/lot-size-entry';
import { pinnedSetting } from '@/lib/report-projection/pinned-settings';

export const CONTRACT = contractJson;

/** The five keys, spelled out so the variable-effect scan sees them read here; they must equal the contract's settings. */
export const HOUSE_DETAILS_SETTING_KEYS = {
  enabled: 'house_details_entry_enabled',
  footprint_min_sqft: 'house_details_footprint_min_sqft',
  footprint_max_sqft: 'house_details_footprint_max_sqft',
  storeys_max: 'house_details_storeys_max',
  per_day: 'house_details_entries_per_day',
  // task-556 (MF-144, PLAN-556-v5 section 3.4; RR-1241, RR-1259 item 1): the wild-mistake ratio, migration 348.
  footprint_lot_ratio_max: 'house_details_footprint_lot_ratio_max',
} as const;
if (JSON.stringify(HOUSE_DETAILS_SETTING_KEYS) !== JSON.stringify(CONTRACT.settings)) {
  throw new Error('house-details-entry-contract.json settings differ from HOUSE_DETAILS_SETTING_KEYS in src/lib/parcels/house-details-entry.ts');
}

/** The three keys this entry writes, in the order of the one INSERT (migration 342 input_key). */
export const HOUSE_KEYS = ['footprint_m2', 'storeys', 'basement'] as const;
export type HouseKey = (typeof HOUSE_KEYS)[number];
export type HouseDetailsBasement = 'none' | 'unfinished' | 'finished';
export type HouseDetailsField = 'footprint_sqft' | 'storeys' | 'basement';
export interface HouseDetailsBody { parcel_id: string; footprint_sqft: number; storeys: number; basement: HouseDetailsBasement }
export interface HouseDetailsSettings { enabled: boolean; footprint_min_sqft: number; footprint_max_sqft: number; storeys_max: number; per_day: number; footprint_lot_ratio_max: number }

class HouseDetailsSettingsError extends Error {
  constructor(readonly bad: string[]) {
    super(`logic_variables missing, non-numeric or outside the seed bounds: ${bad.join(', ')}`);
    this.name = 'HouseDetailsSettingsError';
  }
}

type SeedRow = { min?: number; max?: number; default?: number };
const SEED = seedJson as unknown as Record<string, SeedRow>;
/** The seed bounds of one key, read per call (the seed is the bound authority; a missing bound throws). */
const boundsOf = (k: string): { min: number; max: number } => {
  const s = SEED[k];
  if (!s || typeof s.min !== 'number' || typeof s.max !== 'number' || typeof s.default !== 'number') throw new Error(`logic_variables seed has no bounds for ${k}`);
  return { min: s.min, max: s.max };
};
for (const k of Object.values(HOUSE_DETAILS_SETTING_KEYS)) boundsOf(k); // fail at load on a seed without bounds

/**
 * The six settings in ONE read (task-556: + the lot ratio; prior text: "The five settings"). The switch never throws: anything but exactly 1 inside its seed bounds reads OFF (an absent row too, before
 * migration 347 is applied). The four limits are checked only when the switch is on: missing, non-numeric, outside the seed bounds, a footprint
 * minimum not below the maximum, a storeys maximum off the half step or an entries-a-day that is not whole throws (fail closed, 500).
 */
export async function readHouseDetailsSettings(db: Queryable): Promise<HouseDetailsSettings> {
  const res = await db.query<{ variable_key: string; variable_value: string | number | null }>(
    'SELECT variable_key, variable_value FROM logic_variables WHERE variable_key = ANY($1::text[])',
    [Object.values(HOUSE_DETAILS_SETTING_KEYS)],
  );
  const raw = new Map(res.rows.map((r) => [r.variable_key, r.variable_value === null ? NaN : Number(r.variable_value)]));
  const sw = raw.get(HOUSE_DETAILS_SETTING_KEYS.enabled);
  const swb = boundsOf(HOUSE_DETAILS_SETTING_KEYS.enabled);
  const enabled = sw === 1 && sw >= swb.min && sw <= swb.max;
  const num = (k: string): number => raw.get(k) ?? NaN;
  const out: HouseDetailsSettings = {
    enabled,
    footprint_min_sqft: num(HOUSE_DETAILS_SETTING_KEYS.footprint_min_sqft),
    footprint_max_sqft: num(HOUSE_DETAILS_SETTING_KEYS.footprint_max_sqft),
    storeys_max: num(HOUSE_DETAILS_SETTING_KEYS.storeys_max),
    per_day: num(HOUSE_DETAILS_SETTING_KEYS.per_day),
    footprint_lot_ratio_max: num(HOUSE_DETAILS_SETTING_KEYS.footprint_lot_ratio_max),
  };
  if (!enabled) return out;
  const bad: string[] = [];
  for (const k of [HOUSE_DETAILS_SETTING_KEYS.footprint_min_sqft, HOUSE_DETAILS_SETTING_KEYS.footprint_max_sqft, HOUSE_DETAILS_SETTING_KEYS.storeys_max, HOUSE_DETAILS_SETTING_KEYS.per_day, HOUSE_DETAILS_SETTING_KEYS.footprint_lot_ratio_max]) {
    const v = num(k);
    const b = boundsOf(k);
    if (!Number.isFinite(v) || v < b.min || v > b.max) bad.push(k);
  }
  if (!Number.isInteger(out.per_day)) bad.push(HOUSE_DETAILS_SETTING_KEYS.per_day);
  if (!Number.isInteger(out.storeys_max / CONTRACT.storeys_step)) bad.push(HOUSE_DETAILS_SETTING_KEYS.storeys_max);
  if (bad.length === 0 && out.footprint_min_sqft >= out.footprint_max_sqft) bad.push(`${HOUSE_DETAILS_SETTING_KEYS.footprint_min_sqft} >= ${HOUSE_DETAILS_SETTING_KEYS.footprint_max_sqft}`);
  if (bad.length) throw new HouseDetailsSettingsError([...new Set(bad)]);
  return out;
}

// ---- the conversion and the server formatting (FE-05: the page never converts) ----------------------------------------------------------------

const round2 = (n: number): number => Math.round(n * 100) / 100;
/** The typed footprint in square feet to the stored square metres, two decimals (NUMERIC(12,2), migration 342). For storage only: the range is checked on the typed value. */
export const toFootprintM2 = (sqft: number): number => round2(sqft / SQM_TO_SQFT);
/** The stored footprint in whole square feet: "1,020 sq ft" from 94.76 (the sibling's whole-number form, lot-size-entry.ts). */
export const formatFootprintSqft = (m2: number): string => `${Math.round(m2 * SQM_TO_SQFT).toLocaleString('en-CA')} sq ft`;

// ---- the wild-mistake check (task-556, MF-144, PLAN-556-v5 section 3.4; RR-1241 "only a wild mistake is refused", RR-1259 item 1 the ratio 3) -----------

/** The smallest plausible lot area in m2 (pinned, min = max; the report projection's LOT_SIZE_PLAUSIBLE_M2 reads the same key): a lot below it is never checked. */
const LOT_IMPLAUSIBLE_MIN_SQM = pinnedSetting(SEED as unknown as Record<string, unknown>, 'maxbld_report_lot_size_implausible_min_sqm');
/** True when the stored footprint (m2) is more than ratio times the effective lot area (m2). No area, a non-finite area or an area below the implausible
 *  minimum: never wild (a lot the system already calls implausible must not make a true entry look wild). */
export function footprintExceedsLot(footprintM2: number, lotSqm: number | null, ratio: number, implausibleMinSqm: number): boolean {
  if (lotSqm === null || !Number.isFinite(lotSqm) || lotSqm < implausibleMinSqm) return false;
  return footprintM2 > ratio * lotSqm;
}

// ---- the refusals ------------------------------------------------------------------------------------------------------------------------------

export class HouseDetailsRefusal extends Error {
  constructor(readonly status: 400 | 404 | 409, readonly code: string, message: string, readonly details?: unknown) {
    super(message);
    this.name = 'HouseDetailsRefusal';
  }
}
/** A 23505 on uq_parcel_owner_inputs_active inside the transaction: the route re-reads through the pool after the rollback. */
export class HouseDetailsRace extends Error {
  constructor() {
    super('house details entry lost a race on uq_parcel_owner_inputs_active');
    this.name = 'HouseDetailsRace';
  }
}

/** The field answers in the fixed order (the mock's submit rule gives footprint then basement; storeys last, the stepper cannot send a bad value). */
const FIELD_ORDER: readonly HouseDetailsField[] = ['footprint_sqft', 'basement', 'storeys'];
const fieldAnswer = (f: HouseDetailsField, s: HouseDetailsSettings): HouseDetailsRefusal => {
  if (f === 'footprint_sqft') return new HouseDetailsRefusal(400, 'FOOTPRINT_NOT_ALLOWED', 'Enter the footprint in square feet.', { min_sqft: s.footprint_min_sqft, max_sqft: s.footprint_max_sqft });
  if (f === 'basement') return new HouseDetailsRefusal(400, 'BASEMENT_REQUIRED', 'Choose the basement.');
  return new HouseDetailsRefusal(400, 'STOREYS_NOT_ALLOWED', 'Storeys must be in half steps up to the allowed maximum', { step: CONTRACT.storeys_step, max: s.storeys_max });
};
/** The settings range of a field the parse passed (its value is then a number of the schema's form). */
const outOfRange = (f: HouseDetailsField, v: unknown, s: HouseDetailsSettings): boolean => {
  if (f === 'footprint_sqft') return !(typeof v === 'number' && v >= s.footprint_min_sqft && v <= s.footprint_max_sqft);
  if (f === 'storeys') return !(typeof v === 'number' && v <= s.storeys_max);
  return false;
};

/** The first field, in the fixed order, that the parse faulted or that fails its settings range; null when all three pass. */
export function houseDetailsFieldRefusal(faulty: ReadonlySet<HouseDetailsField>, values: Readonly<Record<string, unknown>>, s: HouseDetailsSettings): HouseDetailsRefusal | null {
  for (const f of FIELD_ORDER) {
    if (faulty.has(f) || outOfRange(f, values[f], s)) return fieldAnswer(f, s);
  }
  return null;
}

// ---- the stored view ---------------------------------------------------------------------------------------------------------------------------

export interface HouseDetailsView { footprint_m2: number; footprint_display: string; storeys: number; basement: HouseDetailsBasement; entered_at: string; entered_at_display: string; source: 'user' }
type StoredRow = { input_key: string; value_num: unknown; value_word: unknown; entered_at: unknown };

/** The strict view from the three active rows (never entered_by, never the typed value); null unless all three are present. */
export function houseDetailsView(rows: ReadonlyArray<StoredRow>): HouseDetailsView | null {
  const by = new Map(rows.map((r) => [r.input_key, r]));
  const fp = by.get('footprint_m2');
  const st = by.get('storeys');
  const bs = by.get('basement');
  if (!fp || !st || !bs) return null;
  const at = new Date(String(fp.entered_at instanceof Date ? fp.entered_at.toISOString() : fp.entered_at));
  const footprint = Number(fp.value_num);
  return {
    footprint_m2: footprint,
    footprint_display: formatFootprintSqft(footprint),
    storeys: Number(st.value_num),
    basement: String(bs.value_word) as HouseDetailsBasement,
    entered_at: at.toISOString(),
    entered_at_display: formatDateDmyFixed(at),
    source: 'user',
  };
}

/** The 409 of a lot that already has house rows: the view for a full set, house_details null and the stored keys for a partial set. */
const enteredRefusal = (rows: ReadonlyArray<StoredRow>): HouseDetailsRefusal => {
  const view = houseDetailsView(rows);
  const details = view ? { house_details: view } : { house_details: null, present: HOUSE_KEYS.filter((k) => rows.some((r) => r.input_key === k)) };
  return new HouseDetailsRefusal(409, 'HOUSE_DETAILS_ALREADY_ENTERED', 'House details are already entered for this lot', details);
};

const isActiveIndexRace = (e: unknown): boolean =>
  typeof e === 'object' && e !== null && (e as { code?: string }).code === '23505' && (e as { constraint?: string }).constraint === 'uq_parcel_owner_inputs_active';

// ---- the write ---------------------------------------------------------------------------------------------------------------------------------

/**
 * The entry, once, inside the caller's transaction: 404 unknown lot; 409 when the lot already has any of the three active rows (nothing written);
 * the field answers again as a guard for a direct caller; else ONE INSERT of the three rows. A 23505 on the named index throws HouseDetailsRace;
 * any other error propagates (a sanitised 500).
 */
export async function insertHouseDetailsEntry(client: PoolClient, body: HouseDetailsBody, enteredBy: string, s: HouseDetailsSettings): Promise<HouseDetailsView> {
  const lot = await client.query<{ parcel_pk: number }>('SELECT p.id AS parcel_pk FROM parcels p WHERE p.parcel_id = $1', [body.parcel_id]);
  const pk = lot.rows[0]?.parcel_pk;
  if (pk === undefined) throw new HouseDetailsRefusal(404, 'PARCEL_NOT_FOUND', 'No lot has that parcel id');
  const active = await client.query<StoredRow>(
    "SELECT input_key, value_num, value_word, entered_at FROM parcel_owner_inputs WHERE parcel_id = $1 AND status = 'active' AND input_key = ANY($2::text[])",
    [pk, [...HOUSE_KEYS]],
  );
  if (active.rows.length > 0) throw enteredRefusal(active.rows);
  const refusal = houseDetailsFieldRefusal(new Set(), body as unknown as Record<string, unknown>, s);
  if (refusal) throw refusal;
  // task-556 (MF-144, PLAN-556-v5 section 3.4): the wild-mistake check, on the transaction client, after the field guard and before the INSERT. No details:
  // FOOTPRINT_NOT_ALLOWED already carries max_sqft, and a lot-derived value would reveal the lot area.
  const lotRead = await readLotSizeRead(client, body.parcel_id);
  const area = lotRead === null ? null : effectiveLotSize(lotRead)?.sqm ?? null;
  if (footprintExceedsLot(toFootprintM2(body.footprint_sqft), area, s.footprint_lot_ratio_max, LOT_IMPLAUSIBLE_MIN_SQM)) {
    throw new HouseDetailsRefusal(400, 'FOOTPRINT_EXCEEDS_LOT', 'Enter the footprint in square feet.');
  }
  try {
    const ins = await client.query<StoredRow>(
      `INSERT INTO parcel_owner_inputs (parcel_id, input_key, value_num, value_word, entered_by)
       VALUES ($1, 'footprint_m2', $2, NULL, $5), ($1, 'storeys', $3, NULL, $5), ($1, 'basement', NULL, $4, $5)
       RETURNING input_key, value_num, value_word, entered_at`,
      [pk, toFootprintM2(body.footprint_sqft), body.storeys, body.basement, enteredBy],
    );
    const view = houseDetailsView(ins.rows);
    if (!view) throw new Error('house details insert returned fewer than three rows');
    return view;
  } catch (e) {
    if (isActiveIndexRace(e)) throw new HouseDetailsRace();
    throw e;
  }
}

/** The re-read after a lost race (through the pool, after the rollback): the 409 for one to three stored rows; none is an error (a sanitised 500). */
export async function readStoredHouseDetails(db: Queryable, parcelRef: string): Promise<HouseDetailsRefusal> {
  const res = await db.query<StoredRow>(
    `SELECT o.input_key, o.value_num, o.value_word, o.entered_at
       FROM parcels p
       JOIN parcel_owner_inputs o ON o.parcel_id = p.id AND o.status = 'active' AND o.input_key = ANY($2::text[])
      WHERE p.parcel_id = $1`,
    [parcelRef, [...HOUSE_KEYS]],
  );
  if (res.rows.length === 0) throw new Error('house details race re-read found no stored row');
  return enteredRefusal(res.rows);
}
