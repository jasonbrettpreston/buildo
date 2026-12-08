// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md items 9 and 12 ("Did the neighbours build bigger?": the summary answer and the
//            cards use the same per-scenario set; "Decided" is keyed on the classified decision text only, never on decision_date);
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (counts are server counts), FE-06 (a line with no stored source is left off).
//
// MF-110 (task-487, Phase A parts A2a and A2b) · the pure neighbour selection of McReport card 4. It reads no database, formats nothing and holds no
// policy literal: every rule comes in as data (the families with their filters and reach_m, the approved and refused patterns, the since date,
// cardsMax and the subject lot's id), and each row carries its own distance_m. Rulings: decided applications only (RR-0655 item 1); the variance
// asked and allowed line only when a notice variance is stored (RR-0655 item 2); the floor area only from a linked City permit (RR-0657).
// The patterns are matched case-insensitively and the refused pattern is tested first, so a refused pattern that names Not Approved and Disapproved
// classes them refused (RR-0686 Q4, "Q4 approved"); the module adds no negation guard of its own (F8). A family may hold includeAny (at least one
// condition matches), so an OR across fields stays data (RR-0685 and RR-0686 Q3: the secondary-suite family is the tag OR 2 Unit - Detached).
// Dated note 2026-12-04 (MF-110 · task-500 commit 2, prior text kept; RR-0690, RR-0691): the secondary-suite family is also 2 Unit - Semi-detached
// or a linked permit's work Second Suite (New); a condition on permit_work matches the work of any linked permit, and a row with no permits array,
// or a permit with no work, gives no value. Converted House is not a way in. A pattern that does not compile gives bad, never a throw.
// The report's citywide count uses a different, narrower definition of decided (src/lib/parcels/what-we-checked.ts DECIDED_COA_PATTERN), which this
// module does not import (F15). It imports nothing and writes nothing (the report-projection fence, customer-report-read.logic.test.ts T6).
// A2b: the seven setting key names, their bounds (F11, mirroring the seed rows that migration 338 inserts) and neighbourSettings, the bounds check.

/** One coa_applications row as the neighbours read hands it over, with the distance from the subject lot's centroid and its linked evidence. */
export interface NeighbourRow {
  application_number: string;
  address: string | null;
  description: string | null;
  decision: string | null;
  decision_date: string | null;
  hearing_date: string | null;
  structure_type: string | null;
  scope_tags: string[] | null;
  project_type: string | null;
  coa_type_class: string | null;
  zoning_dominant_parcel_id: number | null;
  distance_m: number | null;
  variances: NeighbourVariance[];
  permits: NeighbourPermit[];
}

/** One coa_notice_variances item of the application (migrations/252_coa_notice_variances.sql). */
export interface NeighbourVariance {
  target: string;
  target_status: string;
  parse_status: string;
  decision: string;
  required_value: number | null;
  required_unit: string | null;
  proposed_value: number | null;
  proposed_unit: string | null;
  retired_at: string | null;
}

/** One permits row reached through coa_applications.linked_permit_num (permits.residential_sqm: new-build total / addition delta). */
export interface NeighbourPermit { permit_num: string; residential_sqm: number | null; work?: string | null }

/** The row fields a family filter may test; a list field (scope_tags) matches when any of its entries is in the list. permit_work is the work
 *  of the linked permits (permits.work), one value per permit. */
export type NeighbourFilterField = 'structure_type' | 'scope_tags' | 'project_type' | 'coa_type_class' | 'permit_work';
export interface NeighbourCondition { field: NeighbourFilterField; anyOf: string[] }

/** One family (data): a row belongs when every `include` condition matches, at least one `includeAny` condition matches (when it holds any) and
 *  no `exclude` condition does; reach_m is the family's setting. */
export interface NeighbourFamily { id: string; include: NeighbourCondition[]; includeAny?: NeighbourCondition[]; exclude: NeighbourCondition[]; reach_m: number | null | undefined }

export interface NeighbourInput {
  rows: NeighbourRow[];
  families: NeighbourFamily[];
  /** The approved and refused patterns, as S126 item 12 words them; matched case-insensitively. */
  approved: string;
  refused: string;
  /** ISO date (YYYY-MM-DD) or null for all years; when set, a row with no decision_date or one before it is left out. */
  since: string | null;
  cardsMax: number;
  subjectId: number | null;
}

export type NeighbourClass = 'approved' | 'refused';

export interface NeighbourCard {
  application_number: string;
  address: string | null;
  description: string | null;
  decision_class: NeighbourClass;
  decision_date: string | null;
  /** Each kept item carries its own decision (task-519: the card line reads allowed or asked by the item, not by the application). */
  variances: { target: string; required_value: number; proposed_value: number; unit: string; decision: string }[];
  floor_area_sqm: number | null;
}

export interface NeighbourFamilyResult { approved: number; refused: number; cards: NeighbourCard[] }
export type NeighbourResult = Record<string, NeighbourFamilyResult | { bad: string[] }>;

/** The variance items RR-0655 item 2 keeps: live, mapped to a target, a parsed pair in one unit, and the item granted (the migration 252 vocabulary).
 *  Dated note 2026-12-08 (MF-122 · task-519 C1, prior text kept; RR-0655 item 2 "Add it? if we have it", RR-0867 item 3 "scope - yes"): a refused
 *  item is kept too, so the card can print "<what> asked"; the old list (approved, approved_with_conditions) was task-487's reading of RR-0655
 *  item 2. An item whose decision is unknown or pending is still left off. */
const VARIANCE_KEEP = { targetStatus: 'mapped', parseStatus: 'pair', decisions: ['approved', 'approved_with_conditions', 'refused'] } as const;

/** The linked permits, or none when the row carries no permits array. */
function permitsOf(row: NeighbourRow): NeighbourPermit[] {
  return Array.isArray(row.permits) ? row.permits : [];
}

function fieldValues(row: NeighbourRow, field: NeighbourFilterField): string[] {
  if (field === 'permit_work') return permitsOf(row).flatMap((p) => (typeof p.work === 'string' ? [p.work] : []));
  const v = row[field];
  if (v === null || v === undefined) return [];
  return Array.isArray(v) ? v : [v];
}

function matches(row: NeighbourRow, c: NeighbourCondition): boolean {
  const vals = fieldValues(row, c.field);
  return vals.some((v) => c.anyOf.includes(v));
}

function inFamily(row: NeighbourRow, f: NeighbourFamily): boolean {
  const any = f.includeAny ?? [];
  return f.include.every((c) => matches(row, c)) && (any.length === 0 || any.some((c) => matches(row, c))) && !f.exclude.some((c) => matches(row, c));
}

/** Newest decision_date first, then newest hearing_date, then application_number; nulls last. For ordering only, never to decide a row. */
function newestFirst(a: NeighbourRow, b: NeighbourRow): number {
  for (const k of ['decision_date', 'hearing_date'] as const) {
    const x = a[k];
    const y = b[k];
    if (x === y) continue;
    if (x === null) return 1;
    if (y === null) return -1;
    return x < y ? 1 : -1;
  }
  return a.application_number < b.application_number ? -1 : a.application_number > b.application_number ? 1 : 0;
}

/** The kept items in read order. A duplicate item (the same target, values and units as an earlier kept item) is left off, the first kept: the
 *  read carries no item ordinal (task-519 point (f)). */
function keptVariances(row: NeighbourRow): NeighbourCard['variances'] {
  const out: NeighbourCard['variances'] = [];
  const seen = new Set<string>();
  for (const v of row.variances) {
    if (v.retired_at !== null) continue;
    if (v.target_status !== VARIANCE_KEEP.targetStatus || v.parse_status !== VARIANCE_KEEP.parseStatus) continue;
    if (!(VARIANCE_KEEP.decisions as readonly string[]).includes(v.decision)) continue;
    if (v.required_unit === null || v.required_unit !== v.proposed_unit) continue;
    if (v.required_value === null || v.proposed_value === null || !Number.isFinite(v.required_value) || !Number.isFinite(v.proposed_value)) continue;
    const key = JSON.stringify([v.target, v.required_value, v.required_unit, v.proposed_value, v.proposed_unit]);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ target: v.target, required_value: v.required_value, proposed_value: v.proposed_value, unit: v.required_unit, decision: v.decision });
  }
  return out;
}

/** The floor area of the linked City permit, or null: never estimated (RR-0657). The read hands the permit rows newest revision first; the first
 *  with residential_sqm above 0 is used. */
function floorArea(row: NeighbourRow): number | null {
  const p = permitsOf(row).find((x) => x.residential_sqm !== null && Number.isFinite(x.residential_sqm) && x.residential_sqm > 0);
  return p ? (p.residential_sqm as number) : null;
}

/**
 * Per family: the decided rows of that family within its reach, not the subject lot's own and not before `since`, one per application_number;
 * approved and refused are counted over those rows and the cards are the newest `cardsMax` of the same rows (so a count can exceed the cards).
 * A missing or non-finite reach returns `bad` for that family; a bad cardsMax returns `bad` for every family. Never throws.
 * A pattern that does not compile returns `bad` naming it (approved, refused) for every family.
 */
export function selectNeighbours(input: NeighbourInput): NeighbourResult {
  const { rows, families, approved, refused, since, cardsMax, subjectId } = input;
  const out: NeighbourResult = {};
  // A discriminated result: the pattern that does not compile is named back as bad, never swallowed.
  const compile = (name: string, src: string): { re: RegExp } | { bad: string } => {
    try { return { re: new RegExp(src, 'i') }; } catch { return { bad: name }; }
  };
  const a = compile('approved', approved);
  const r = compile('refused', refused);
  if ('bad' in a || 'bad' in r) {
    const patternBad = [a, r].flatMap((x) => ('bad' in x ? [x.bad] : []));
    for (const f of families) out[f.id] = { bad: [...patternBad] };
    return out;
  }
  const approvedRe = a.re;
  const refusedRe = r.re;
  const classOf = (d: string | null): NeighbourClass | null => {
    if (d === null) return null;
    if (refusedRe.test(d)) return 'refused';
    if (approvedRe.test(d)) return 'approved';
    return null;
  };
  const cardsOk = Number.isInteger(cardsMax) && cardsMax >= 1;
  for (const f of families) {
    if (!cardsOk) { out[f.id] = { bad: ['cards_max'] }; continue; }
    const reach = f.reach_m;
    if (reach === null || reach === undefined || !Number.isFinite(reach)) { out[f.id] = { bad: [`reach_m:${f.id}`] }; continue; }
    const kept: { row: NeighbourRow; cls: NeighbourClass }[] = [];
    for (const row of rows) {
      if (!inFamily(row, f)) continue;
      if (row.distance_m === null || !Number.isFinite(row.distance_m) || row.distance_m > reach) continue;
      if (subjectId !== null && row.zoning_dominant_parcel_id === subjectId) continue;
      if (since !== null && (row.decision_date === null || row.decision_date < since)) continue;
      const cls = classOf(row.decision);
      if (cls === null) continue;
      kept.push({ row, cls });
    }
    kept.sort((a, b) => newestFirst(a.row, b.row));
    const seen = new Set<string>();
    const one = kept.filter((k) => (seen.has(k.row.application_number) ? false : (seen.add(k.row.application_number), true)));
    out[f.id] = {
      approved: one.filter((k) => k.cls === 'approved').length,
      refused: one.filter((k) => k.cls === 'refused').length,
      cards: one.slice(0, cardsMax).map(({ row, cls }) => ({
        application_number: row.application_number,
        address: row.address,
        description: row.description,
        decision_class: cls,
        decision_date: row.decision_date,
        variances: keptVariances(row),
        floor_area_sqm: floorArea(row),
      })),
    };
  }
  return out;
}

/** The seven settings of the neighbours (scripts/seeds/logic_variables.json, admin group "MaxBLD Report"; inserted by migration 338). */
export const NEIGHBOUR_SETTING_KEYS = {
  reachDetached: 'nearby_coa_reach_m_detached',
  reachSecondarySuite: 'nearby_coa_reach_m_secondary_suite',
  reachRearSuite: 'nearby_coa_reach_m_rear_suite',
  reachHouseplex: 'nearby_coa_reach_m_houseplex',
  reachRenovationExpand: 'nearby_coa_reach_m_renovation_expand',
  sinceDate: 'nearby_coa_since_date',
  cardsMax: 'nearby_coa_cards_max',
} as const;

/** Each family id and the key of its reach, in the order the bad list names them. */
export const NEIGHBOUR_REACH_KEYS: Record<string, string> = {
  detached: NEIGHBOUR_SETTING_KEYS.reachDetached,
  secondary_suite: NEIGHBOUR_SETTING_KEYS.reachSecondarySuite,
  rear_suite: NEIGHBOUR_SETTING_KEYS.reachRearSuite,
  houseplex: NEIGHBOUR_SETTING_KEYS.reachHouseplex,
  renovation_expand: NEIGHBOUR_SETTING_KEYS.reachRenovationExpand,
};

/** Mirrors scripts/seeds/logic_variables.json min/max for the seven keys (pinned equal by report-neighbours.logic.test.ts test (i); F11, the
 *  REPORT_CHECK_BOUNDS form). The since date is a number written YYYYMMDD, 0 = all years (RR-0686 Q2); cards_max 1 to 10 (RR-0686 Q5). */
export const NEIGHBOUR_SETTING_BOUNDS: Record<string, { min: number; max: number }> = {
  nearby_coa_reach_m_detached: { min: 50, max: 3000 },
  nearby_coa_reach_m_secondary_suite: { min: 50, max: 3000 },
  nearby_coa_reach_m_rear_suite: { min: 50, max: 3000 },
  nearby_coa_reach_m_houseplex: { min: 50, max: 3000 },
  nearby_coa_reach_m_renovation_expand: { min: 50, max: 3000 },
  nearby_coa_since_date: { min: 0, max: 99991231 },
  nearby_coa_cards_max: { min: 1, max: 10 },
};

/** One logic_variables row as read (variable_value is numeric; the driver may hand it over as text). */
export interface NeighbourSettingRow { variable_key: string; variable_value: string | number | null }
export interface NeighbourCentroid { lat: number | null; lng: number | null }
export interface NeighbourSettings { reach: Record<string, number>; since: string | null; cardsMax: number }

const pad2 = (n: number): string => String(n).padStart(2, '0');

/** The ISO date (YYYY-MM-DD) of a whole number written YYYYMMDD when it names a real calendar day, else null. */
function isoOfNumber(n: number): string | null {
  if (n < 10000101 || n > 99991231) return null;
  const y = Math.floor(n / 10000);
  const m = Math.floor(n / 100) % 100;
  const d = n % 100;
  const t = new Date(Date.UTC(y, m - 1, d));
  if (t.getUTCFullYear() !== y || t.getUTCMonth() !== m - 1 || t.getUTCDate() !== d) return null;
  return `${y}-${pad2(m)}-${pad2(d)}`;
}

/** True when s is an ISO date (YYYY-MM-DD) naming a real calendar day. */
function isIsoDate(s: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  return isoOfNumber(Number(s.replace(/-/g, ''))) === s;
}

/**
 * The bounds check of the seven settings before the neighbours read: each reach a whole number of metres within its bounds, the since date 0 (all
 * years) or a real YYYYMMDD date not after `today` (ISO), cards_max within its bounds, and a finite centroid for the subject lot. A missing or bad
 * value is reported back as `key:reason` (missing, not_whole, out_of_bounds, not_a_date, after_today; centroid:missing; today:not_a_date), never thrown.
 */
export function neighbourSettings(rows: NeighbourSettingRow[], ctx: { today: string; centroid: NeighbourCentroid | null }): NeighbourSettings | { bad: string[] } {
  const byKey = new Map(rows.map((r) => [r.variable_key, r.variable_value === null ? Number.NaN : Number(r.variable_value)]));
  const bad: string[] = [];
  const read = (k: string): number => {
    const v = byKey.get(k);
    const b = NEIGHBOUR_SETTING_BOUNDS[k];
    if (v === undefined) { bad.push(`${k}:missing`); return Number.NaN; }
    if (!Number.isInteger(v)) { bad.push(`${k}:not_whole`); return Number.NaN; }
    if (!b || v < b.min || v > b.max) { bad.push(`${k}:out_of_bounds`); return Number.NaN; }
    return v;
  };
  const reach: Record<string, number> = {};
  for (const [id, k] of Object.entries(NEIGHBOUR_REACH_KEYS)) reach[id] = read(k);
  const todayOk = isIsoDate(ctx.today);
  const sinceNum = read(NEIGHBOUR_SETTING_KEYS.sinceDate);
  let since: string | null = null;
  if (Number.isInteger(sinceNum) && sinceNum !== 0) {
    since = isoOfNumber(sinceNum);
    if (since === null) bad.push(`${NEIGHBOUR_SETTING_KEYS.sinceDate}:not_a_date`);
    else if (todayOk && since > ctx.today) bad.push(`${NEIGHBOUR_SETTING_KEYS.sinceDate}:after_today`);
  }
  const cardsMax = read(NEIGHBOUR_SETTING_KEYS.cardsMax);
  const c = ctx.centroid;
  if (c === null || c.lat === null || c.lng === null || !Number.isFinite(c.lat) || !Number.isFinite(c.lng)) bad.push('centroid:missing');
  if (!todayOk) bad.push('today:not_a_date');
  return bad.length ? { bad } : { reach, since, cardsMax };
}
