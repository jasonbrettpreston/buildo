// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md items 9 and 12 ("Did the neighbours build bigger?": the summary answer and the
//            cards use the same per-scenario set; "Decided" is keyed on the classified decision text only, never on decision_date);
//            docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (counts are server counts), FE-06 (a line with no stored source is left off).
//
// MF-110 (task-487, Phase A part A2a) · the pure neighbour selection of McReport card 4. It reads no database, formats nothing and holds no policy
// literal: every rule comes in as data (the families with their filters and reach_m, the approved and refused patterns exactly as S126 item 12 words
// them, the since date, cardsMax and the subject lot's id), and each row carries its own distance_m. Rulings: decided applications only (RR-0655 item 1);
// the variance asked and allowed line only when a notice variance is stored (RR-0655 item 2); the floor area only from a linked City permit (RR-0657).
// The patterns are matched case-insensitively with no negation guard of its own (plan fold F8, pending operator Question 4). The report's citywide count
// uses a different, narrower definition of decided (src/lib/parcels/what-we-checked.ts DECIDED_COA_PATTERN), which this module does not import (F15).
// It imports nothing and writes nothing (the report-projection fence, customer-report-read.logic.test.ts T6).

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
export interface NeighbourPermit { permit_num: string; residential_sqm: number | null }

/** The row fields a family filter may test; a list field (scope_tags) matches when any of its entries is in the list. */
export type NeighbourFilterField = 'structure_type' | 'scope_tags' | 'project_type' | 'coa_type_class';
export interface NeighbourCondition { field: NeighbourFilterField; anyOf: string[] }

/** One family (data): a row belongs when every `include` condition matches and no `exclude` condition does; reach_m is the family's setting. */
export interface NeighbourFamily { id: string; include: NeighbourCondition[]; exclude: NeighbourCondition[]; reach_m: number | null | undefined }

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
  variances: { target: string; required_value: number; proposed_value: number; unit: string }[];
  floor_area_sqm: number | null;
}

export interface NeighbourFamilyResult { approved: number; refused: number; cards: NeighbourCard[] }
export type NeighbourResult = Record<string, NeighbourFamilyResult | { bad: string[] }>;

/** The variance items RR-0655 item 2 keeps: live, mapped to a target, a parsed pair in one unit, and the item granted (the migration 252 vocabulary). */
const VARIANCE_KEEP = { targetStatus: 'mapped', parseStatus: 'pair', decisions: ['approved', 'approved_with_conditions'] } as const;

function fieldValues(row: NeighbourRow, field: NeighbourFilterField): string[] {
  const v = row[field];
  if (v === null || v === undefined) return [];
  return Array.isArray(v) ? v : [v];
}

function matches(row: NeighbourRow, c: NeighbourCondition): boolean {
  const vals = fieldValues(row, c.field);
  return vals.some((v) => c.anyOf.includes(v));
}

function inFamily(row: NeighbourRow, f: NeighbourFamily): boolean {
  return f.include.every((c) => matches(row, c)) && !f.exclude.some((c) => matches(row, c));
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

function keptVariances(row: NeighbourRow): NeighbourCard['variances'] {
  const out: NeighbourCard['variances'] = [];
  for (const v of row.variances) {
    if (v.retired_at !== null) continue;
    if (v.target_status !== VARIANCE_KEEP.targetStatus || v.parse_status !== VARIANCE_KEEP.parseStatus) continue;
    if (!(VARIANCE_KEEP.decisions as readonly string[]).includes(v.decision)) continue;
    if (v.required_unit === null || v.required_unit !== v.proposed_unit) continue;
    if (v.required_value === null || v.proposed_value === null || !Number.isFinite(v.required_value) || !Number.isFinite(v.proposed_value)) continue;
    out.push({ target: v.target, required_value: v.required_value, proposed_value: v.proposed_value, unit: v.required_unit });
  }
  return out;
}

/** The floor area of the linked City permit, or null: never estimated (RR-0657). The read hands the permit rows newest revision first; the first
 *  with residential_sqm above 0 is used. */
function floorArea(row: NeighbourRow): number | null {
  const p = row.permits.find((x) => x.residential_sqm !== null && Number.isFinite(x.residential_sqm) && x.residential_sqm > 0);
  return p ? (p.residential_sqm as number) : null;
}

/**
 * Per family: the decided rows of that family within its reach, not the subject lot's own and not before `since`, one per application_number;
 * approved and refused are counted over those rows and the cards are the newest `cardsMax` of the same rows (so a count can exceed the cards).
 * A missing or non-finite reach returns `bad` for that family; a bad cardsMax returns `bad` for every family. Never throws.
 */
export function selectNeighbours(input: NeighbourInput): NeighbourResult {
  const { rows, families, approved, refused, since, cardsMax, subjectId } = input;
  const out: NeighbourResult = {};
  const approvedRe = new RegExp(approved, 'i');
  const refusedRe = new RegExp(refused, 'i');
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
