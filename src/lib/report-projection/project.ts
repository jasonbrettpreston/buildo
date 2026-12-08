// SPEC LINK: docs/specs/02-web-admin/135_mcfrontend_decisions_register.md FE-05 (the server formats), FE-34 (the v21 page contract);
//            docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7; docs/specs/01-pipeline/69a_mcbylaw_register.md M-384 (Layer 3 is stored
//            tables: the preview reads them, never recomputes); Spec 78 section 6.6 rules 1, 5, 8 (hidden states are counted, never cards; null is "—").
//
// MB-93 · the internal preview producer, PURE core: one lot's stored rows -> the v21 page response (`page`, `values`, `hidden`, `not_evaluated`;
// never `synthetic`) plus the admin-only lineage. Operator 2026-11-11 "D-1 b and D-2 to D-8 a"; plan ~/Buildo-scratch/mcfrontend/PREVIEW/plan.md
// section 3 with the section 9 folds (which win).
// - Bindings are DATA: every value part of scripts/surfaces/_schema/report-page.json names a declared field of report-v2.decl.json, and the field's
//   declared `source` says where it is stored: `catalogue:<field_id>` -> parcel_maxbld_scenarios (building type = the option section's scenario
//   before "/", fold 9: no variant column, the variant is the field id), `parcels:<column>` -> the parcels row. A source of any other kind throws.
//   D-46 (orchestrator pre-approved 2026-11-11, option a; dated note, prior text kept): `user_input:<member>` (MF-19's Add lot size entry) is
//   accepted and projected as not evaluated: the preview reads no user input, so it never sends a value, and the lineage names the field.
// - Option visibility (report-presentation.json states): the stored `permitted` row of the type; `hidden` statuses hide the card; `permitted`
//   shows it; `not_evaluated`, `not_modelled` (D-4 a, preview only; customer wording via Spec 128 section 4), an unknown status, no row, the
//   table absent or a gated lot (fold 6) show it as not evaluated. Option numbers are sent only for a permitted card of an ungated lot.
// - A value is sent only for a stored `computed` number (or a finite parcels number) that the FE-05 formatter accepts; anything else is left out
//   and the page shows the ruled null dash. The admin lineage lists each bound field's true status and reason, so no dash is unexplained.
// - Freshness (D-7 a): current / out of date (naming what moved and what is lost) / not stored / gated, and the implausible lot-size flag (fold 7).
// - ST.P1 (task-265; MORNING-DECISIONS.md:704, :1404 D1 ruled c; doc-16 P3, P4): the customer read and the Tracked Lots list read the record table
//   (parcel_report_records), expanded into the same StoredRow shape, through this same projection; the record's own stamp (evaluator_version, settings
//   sha, building-types sha, the stored field set and the owner input stamp) is compared too (input.record), so a record whose stamp differs in any part
//   is out of date, never served. The admin preview and the cohort keep the long form through the same function with no record (doc-16 P8).
//   The stored set is the page table's own: the types its option sections draw and, per type, permitted plus the catalogue fields it binds.
import reportPage from '../../../scripts/surfaces/_schema/report-page.json';
import decl from '../../../scripts/surfaces/_schema/report-v2.decl.json';
import presentation from '../../../scripts/surfaces/_schema/report-presentation.json';
import { CONFIDENCE_ORDER, DATA_DATE_RULE, EXCEPTION_NOTE_RULE, exceptionNote, NEIGHBOURS_RULE, PAGE_RULES, VERSION_RULE, formatDataDate, formatPageRule, formatTextRule, TEXT_RULES, versionLine } from './format';
import neighboursContract from '../../../scripts/surfaces/_schema/coa-neighbours-contract.json';
import type { NeighbourResult } from './neighbours';
import { formatDateDmyFixed } from '@/lib/parcels/lot-size-entry';
// task-491 (MF-108; RR-0705, RR-0706): feet per metre for the length rule len_ft_m_paren, the pinned parcels_m_to_ft read once in geometry.ts (one reader, fe.44).
import { M_TO_FT } from '@/lib/parcels/geometry';
import seed from '../../../scripts/seeds/logic_variables.json';
import { pinnedSetting, pinnedWindow } from './pinned-settings';
import type { SeedShas } from './seed-shas';
import { canonicalSha } from './settings-sha';

/** One stored parcel_maxbld_scenarios row (migration 287 draft columns; NUMERIC arrives from pg as a string). */
export interface StoredRow {
  building_type: string;
  field_id: string;
  increment: number | string | null;
  status: string;
  value: number | string | null;
  unit: string | null;
  reason: string | null;
  flags: string[] | null;
  content_sha: string | null;
  catalogue_sha: string | null;
  switchboard_sha: string | null;
  settings_sha: string | null;
  layer2_table_version: string | null;
  /** The readings the row rests on (M-481): each `{id, state, confidence, evidence}`; optional so a row read before the column was selected still types. */
  switches?: Array<{ id?: string; confidence?: string | null }> | null;
}
/** The parcels row of the lot (integer parcels.id, the varchar lookup id, the parcels-sourced columns). */
export interface LotFacts { id: number; parcel_id: string; address: string | null; zoning: string | null; columns: Record<string, unknown> }
/** The lot's Layer 2 stamp (bylaw_resolution_lot_stamps), or null when the lot is not stamped. */
export interface LotStamp { lot_gate: string | null; table_version: string | null; evaluator_version: string | null }

export type Verdict = 'current' | 'out_of_date' | 'not_stored' | 'gated';
export interface Freshness { verdict: Verdict; moved: string[]; lost: string[]; gate: string | null; not_stored_reason: string | null }
export interface LineageField { building_type: string; field_id: string; status: string; value: number | null; unit: string | null; reason: string | null; flags: string[]; increment: string | null }
export interface Lineage {
  parcels_id: number;
  parcel_id: string;
  address: string | null;
  zoning: string | null;
  layer2_table_version: string | null;
  layer2_evaluator_version: string | null;
  layer3: { increments: string[]; catalogue_sha: string[]; switchboard_sha: string[]; settings_sha: string[]; rows: number };
  freshness: Freshness;
  lot_size_implausible: boolean;
  /** `reason` is set only for the closed reasons this producer itself decides (MB-94 (c): `not_in_engine_population`; task-74: `lot_size_implausible`,
   *  which wins); a stored row's own reason stays in `fields`. */
  options: Record<string, { building_type: string; stored_status: string | null; shown_as: 'shown' | 'hidden' | 'not_evaluated'; reason: string | null }>;
  unbound_types: string[];
  /** D-46: the page fields with a user_input source, projected as not evaluated (never a value). */
  user_inputs_not_evaluated: string[];
  /** task-506: why the neighbours answer shows or not: `not_read` (no read on this path), `read`, `bad` (the keys named), `unavailable` (thrown or timed out). */
  neighbours: { status: 'not_read' | 'read' | 'bad' | 'unavailable'; bad: string[] };
  fields: LineageField[];
}
/** ST.P1: one stored record row's own stamp parts (parcel_report_records), beyond the per-row shas the long form also carries. */
export interface RecordStamp { layer2_evaluator_version: string | null; settings_sha: string | null; building_types_sha: string | null; shape_sha: string | null; input_stamp: string | null }
/** ST.P1: the record stamps of one lot and the current value of each part (the evaluator version is the lot stamp's own). */
export interface RecordCheck { stamps: RecordStamp[]; current: { settings_sha: string; building_types_sha: string; shape_sha: string; input_stamp: string | null } }
/** task-484 (MF-106): `flags` carries the producer's page flags (most_space_<option id>, one per option section of the table). */
export interface PageResponse { page: string; values: Record<string, string>; hidden: string[]; not_evaluated: string[]; flags: Record<string, boolean> }
/** task-506 (MF-110 stage 2): one lot's neighbours read (read-stored.ts readCoaNeighbours, read at open, never stored). `read`: the family results with
 *  each family's reach in metres (by family id) and the since date (ISO, or null for all years); `bad`: the setting, centroid or pattern keys that are
 *  missing or out of bounds; `unavailable`: the read threw or passed its time limit (the caller logged it). */
export type CoaNeighboursRead =
  | { status: 'read'; result: NeighbourResult; reach_m: Record<string, number>; since: string | null }
  | { status: 'bad'; bad: string[] }
  | { status: 'unavailable' };
/** task-506: `neighbours` is absent on a read that takes none (the Tracked Lots list): every family option then reads Not yet available. */
export interface ProjectInput { lot: LotFacts; stamp: LotStamp | null; rows: StoredRow[] | null; current: SeedShas; record?: RecordCheck; neighbours?: CoaNeighboursRead }

type Json = Record<string, unknown>;
// task-484 (MF-106, FE-64): + bylaw_resolution_lots, a column of the lot's by-law results row (the footer's Data as of date), read with the parcels statement.
// task-506 (MF-110 stage 2, FE-65; RR-0667 ASK 1): + coa_neighbours, the neighbours answer, filled by the producer from the stored neighbours read.
// task-518 (MF-121, FE-66; RR-0866): + neighbourhoods, the lot's neighbourhood name (About this lot), read with the parcels statement.
type Source = { kind: 'catalogue'; field_id: string } | { kind: 'parcels'; column: string } | { kind: 'bylaw_resolution_lots'; column: string } | { kind: 'neighbourhoods'; column: string } | { kind: 'user_input'; member: string } | { kind: 'coa_neighbours'; member: string };
export interface Binding { section: string; building_type: string | null; key: string; unitPart: boolean; rule: string; field: string; source: Source }

/** Plausible lot size bounds in m² (operator D-7 a, reality F-3: 4,297 lots under 50 m², 1,923 over 5,000 m²; ONE-13 a); outside them the customer report
 *  shows every option that would show as Not yet evaluated with the reason LOT_SIZE_IMPLAUSIBLE and no number, the lot size included (task-74; RR-0612
 *  2a, 2b), and the admin lineage keeps the flag lot_size_implausible.
 *  FIX.PROJ (task-372, D9; core.8): two registered pinned logic variables, read from the seed by pinnedSetting. */
export const LOT_SIZE_PLAUSIBLE_M2 = Object.freeze(pinnedWindow(seed as unknown as Record<string, unknown>, 'maxbld_report_lot_size_implausible_min_sqm', 'maxbld_report_lot_size_implausible_max_sqm'));
/** Square feet per square metre: the pinned logic variable parcels_sqm_to_sqft (D2, fe.44, core.8), read once here and passed to the formatter. */
export const SQFT_PER_M2: number = pinnedSetting(seed as unknown as Record<string, unknown>, 'parcels_sqm_to_sqft');
const LOT_SIZE_COLUMN = 'lot_size_sqm';
/** task-484 (MF-106; plan question 4 default under RR-0612 2a "no number, lot size included"): the lot measurements withheld with the size on an
 *  implausible lot (frontage and depth); the zone string and the address stay shown. */
const LOT_MEASURE_COLUMNS: readonly string[] = [LOT_SIZE_COLUMN, 'frontage_m', 'depth_m'];

/** task-506 (MF-110 stage 2): the coa_neighbours contract (scripts/surfaces/_schema/coa-neighbours-contract.json): its members and the family each option
 *  answers (o1 to o5 and o7; Options 6 and 8 have none, PLAN-487-v1 Q6 under RR-0667 DEFAULTS). */
const NEIGHBOUR_CONTRACT = neighboursContract as unknown as { members: string[]; options: Record<string, string> };
const NEIGHBOUR_MEMBERS: readonly string[] = NEIGHBOUR_CONTRACT.members;
/** task-506: the family options, the keys of the contract's option map, in its order: each gets the flag pair nbr_read_<o> / nbr_unread_<o>. */
export const NEIGHBOUR_OPTIONS: readonly string[] = Object.freeze(Object.keys(NEIGHBOUR_CONTRACT.options));
/** task-522 (MF-127): the options whose size sheet draws Front yard with "(estimated)": the flags yard_<o> of the page table's closed flag list, in its order. */
const flagOptions = (prefix: string): readonly string[] => Object.freeze(((reportPage as unknown as { flags: string[] }).flags).flatMap((f) => (f.startsWith(prefix) ? [f.slice(prefix.length)] : [])));
export const YARD_OPTIONS: readonly string[] = flagOptions('yard_');
/** task-522 (MF-127 commit 2): the options whose size sheet carries the notes list: the flags sheet_<o>, reason_<o> and exception_<o> of the page table's
 *  closed flag list, in its order; WIDTH_OPTIONS the options with the narrowest note (width_<o>: Option 2 only, draft v3 B-current.html:1845). */
export const SHEET_OPTIONS: readonly string[] = flagOptions('sheet_');
export const WIDTH_OPTIONS: readonly string[] = flagOptions('width_');

const declFields = (): Json[] => {
  const out: Json[] = [];
  const walk = (o: unknown): void => {
    if (Array.isArray(o)) o.forEach(walk);
    else if (o !== null && typeof o === 'object') {
      const r = o as Json;
      if (typeof r.name === 'string' && typeof r.source === 'string' && typeof r.path === 'string') out.push(r);
      Object.values(r).forEach(walk);
    }
  };
  walk(decl);
  return out;
};

/** The bindings of every value part of the page table, from the page table and the declaration only. Throws on an unknown source.
 *  The arguments default to the committed tables; a test passes its own to prove the refusal (D-46). */
export function pageBindings(page: unknown = reportPage, fields: Json[] = declFields()): Binding[] {
  const out: Binding[] = [];
  for (const s of (page as { sections: Json[] }).sections) {
    for (const p of (Array.isArray(s.parts) ? s.parts : []) as Json[]) {
      if (typeof p.field !== 'string') continue;
      const hits = fields.filter((f) => f.name === p.field);
      const src = String(hits[0]?.source ?? '');
      if (hits.length !== 1) throw new Error(`MB-93: page field ${p.field} is not declared exactly once`);
      const [kind, name] = src.split(':');
      if (!name || (kind !== 'catalogue' && kind !== 'parcels' && kind !== 'bylaw_resolution_lots' && kind !== 'neighbourhoods' && kind !== 'user_input' && kind !== 'coa_neighbours')) throw new Error(`MB-93: page field ${p.field} has a source the preview cannot read: ${src}`);
      const source: Source = kind === 'catalogue' ? { kind, field_id: name } : kind === 'parcels' || kind === 'bylaw_resolution_lots' || kind === 'neighbourhoods' ? { kind, column: name } : { kind, member: name };
      // task-518 (MF-121, FE-66): the neighbourhoods source binds the text rule and the name column only (the name as stored, never formatted otherwise).
      if (kind === 'neighbourhoods' && (p.rule !== 'text' || name !== 'name')) throw new Error(`MB-93: the neighbourhoods source binds the text rule and the name column only (${p.field})`);
      // task-506 (MF-110 stage 2, FE-65): the neighbours_answer rule and the coa_neighbours source go together, each only with the other (the data_date form).
      if ((kind === 'coa_neighbours') !== (p.rule === NEIGHBOURS_RULE)) throw new Error(`MB-93: the ${NEIGHBOURS_RULE} rule binds the coa_neighbours source only, and that source only that rule (${p.field})`);
      if (kind === 'coa_neighbours' && !NEIGHBOUR_MEMBERS.includes(name)) throw new Error(`MB-93: page field ${p.field} names a coa_neighbours member the contract does not hold: ${name}`);
      // task-484 (MF-106, FE-64): the data_date rule and the by-law results source go together, each only with the other.
      // task-522 (MF-127, FE-64 dated note: the second member table_version): the guard is dispatched on rule: the source binds data_date or version_line
      // only, data_date the column resolved_at only and version_line the column table_version only.
      if ((kind === 'bylaw_resolution_lots') !== (p.rule === DATA_DATE_RULE || p.rule === VERSION_RULE)) throw new Error(`MB-93: the ${DATA_DATE_RULE} and ${VERSION_RULE} rules bind the bylaw_resolution_lots source only, and that source only those rules (${p.field})`);
      if (p.rule === DATA_DATE_RULE && name !== 'resolved_at') throw new Error(`MB-93: the ${DATA_DATE_RULE} rule binds the column resolved_at only (${p.field})`);
      if (p.rule === VERSION_RULE && name !== 'table_version') throw new Error(`MB-93: the ${VERSION_RULE} rule binds the column table_version only (${p.field})`);
      // task-522 (MF-127 commit 2): the exception_note rule binds the parcels column exception_number only (the F13 value, filled into the note page text).
      if (p.rule === EXCEPTION_NOTE_RULE && (kind !== 'parcels' || name !== 'exception_number')) throw new Error(`MB-93: the ${EXCEPTION_NOTE_RULE} rule binds the parcels column exception_number only (${p.field})`);
      if (kind !== 'user_input') {
        const rule = String(p.rule);
        const known = (PAGE_RULES as readonly string[]).includes(rule) || (TEXT_RULES as readonly string[]).includes(rule) || rule === 'reason_text' || rule === DATA_DATE_RULE || rule === VERSION_RULE || rule === EXCEPTION_NOTE_RULE || rule === NEIGHBOURS_RULE;
        if (!known) throw new Error(`MB-93: page field ${p.field} has a rule the preview cannot format: ${rule}`);
        if (rule === 'reason_text' && p.field !== 'permitted') throw new Error(`MB-93: the reason_text rule binds the permitted field only (${p.field})`);
      }
      const scenario = typeof s.scenario === 'string' ? s.scenario : null;
      out.push({
        section: String(s.id),
        building_type: s.kind === 'option' && scenario ? (scenario.split('/')[0] as string) : null,
        key: String(p.key),
        unitPart: String(p.role).split('.').pop() === 'unit',
        rule: String(p.rule),
        field: p.field,
        source,
      });
    }
  }
  return out;
}

/**
 * task-484 (MF-106; task-129 "every option", a tie goes to the lowest option number; RR-0661 Q5: decided by the producer at read time from the stored
 * sizes): the option that has the most space, from the DISPLAYED sizes of the shown options in table order (so two sizes that read the same are a tie);
 * an option with no size takes no part; null when none has a size. Pure.
 */
export function mostSpaceOption(items: ReadonlyArray<{ id: string; size: number | null }>): string | null {
  let best: { id: string; size: number } | null = null;
  for (const x of items) if (x.size !== null && (best === null || x.size > best.size)) best = { id: x.id, size: x.size };
  return best?.id ?? null;
}

/** The option sections of the page table, in table order, with the building type they read. */
export function pageOptions(): Array<{ id: string; building_type: string }> {
  return (reportPage as unknown as { sections: Json[] }).sections
    .filter((s) => s.kind === 'option' && typeof s.scenario === 'string')
    .map((s) => ({ id: String(s.id), building_type: String(s.scenario).split('/')[0] as string }));
}

const BINDINGS = pageBindings();
const OPTIONS = pageOptions();
/** task-484: every option section of the table (those with no scenario too: they carry no stored rows and are never tagged). */
const ALL_OPTION_IDS: string[] = (reportPage as unknown as { sections: Json[] }).sections.filter((s) => s.kind === 'option').map((s) => String(s.id));
/** MF-106 (task-484 commit 4): every option section id of the page table, in page order (o1 to o8): the closed list a favourite may name. */
export function pageOptionIds(): string[] {
  return [...ALL_OPTION_IDS];
}
/** task-484: the displayed size of an area rule as a comparable number: whole square feet (area_sqft, the size tile) or whole square metres. */
const displayedSize = (rule: string, m2: number): number => (rule === 'area_m2' ? Math.round(m2) : Math.round(m2 * SQFT_PER_M2));
const HIDDEN_STATES: string[] = (presentation as unknown as { states: { hidden: string[] } }).states.hidden;
const PERMITTED = 'permitted';
const COMPUTED = 'computed';
const PERMITTED_FIELD = 'permitted';
const NOT_EVALUATED = 'not_evaluated';
/** MB-94 (c), Spec 126 11a.3 dated note 2026-11-12 (R-2): the reason of every option on a lot with no stored Layer 3 rows (never stored; the producer decides it). */
export const NOT_IN_ENGINE_POPULATION = 'not_in_engine_population';
/** task-74 (ONE-13 a, decision-37; RR-0612 2b), Spec 126 11a.3 dated note 2026-11-30: the reason of every option that would show on a lot whose stored size
 *  is outside LOT_SIZE_PLAUSIBLE_M2 (never stored; the producer decides it, and it wins over any other reason). */
export const LOT_SIZE_IMPLAUSIBLE = 'lot_size_implausible';
const STATUS_TEXT = (presentation as unknown as { status_text: Record<string, string> }).status_text;
/** task-484 (MF-106): the footer's Data as of page text; the producer fills {date} (FE-05: the server formats). */
const DATA_AS_OF = String((presentation as unknown as { page: Record<string, string> }).page['footer.data_as_of'] ?? '');
if (!DATA_AS_OF.includes('{date}')) throw new Error('MF-106: the page text footer.data_as_of has no {date}');
/** task-522 (MF-127): the size sheet's version line page text; the producer fills {date} and {version} (FE-05: the server writes the line). */
const SIZE_VER = String((presentation as unknown as { page: Record<string, string> }).page['panel.size.ver'] ?? '');
if (!SIZE_VER.includes('{date}') || !SIZE_VER.includes('{version}')) throw new Error('MF-127: the page text panel.size.ver has no {date} or no {version}');
/** task-522 (MF-127 commit 2; v3 wording, the default pending RR-0742 item 3): the size sheet's exception note page text; the producer fills {number}. */
const NOTE_EXCEPTION = String((presentation as unknown as { page: Record<string, string> }).page['panel.note.exception'] ?? '');
if (!NOTE_EXCEPTION.includes('{number}')) throw new Error('MF-127: the page text panel.note.exception has no {number}');
/** task-506 (MF-110 stage 2; Spec 126 items 13, 17 and 18; RR-0667 DEFAULTS): the three answer sentences, the since slot and the family words, page
 *  texts the producer fills (FE-05: the server writes the sentence). Each sentence prints {reach} with {since} right after it (item 12: the reach and any
 *  date window are always printed). */
const PAGE_TEXT = (presentation as unknown as { page: Record<string, string> }).page;
const NBR_TEXT = {
  some: String(PAGE_TEXT['nbr.answer.some'] ?? ''),
  none_approved: String(PAGE_TEXT['nbr.answer.none_approved'] ?? ''),
  zero: String(PAGE_TEXT['nbr.answer.zero'] ?? ''),
  since: String(PAGE_TEXT['nbr.since'] ?? ''),
};
for (const k of ['some', 'none_approved', 'zero'] as const) if (!NBR_TEXT[k].includes('{reach}{since}')) throw new Error(`MF-110: the page text nbr.answer.${k} has no {reach}{since}`);
if (!NBR_TEXT.since.includes('{date}')) throw new Error('MF-110: the page text nbr.since has no {date}');
const fillText = (t: string, vars: Record<string, string>): string => t.replace(/\{(\w+)\}/g, (m, v: string) => vars[v] ?? m);

/**
 * task-506 (pure): the answer to "Did the neighbours build bigger?" for one family result, or null when it cannot be written (a count that is not a
 * whole number, a reach the length rule refuses, no family word, an unreadable since date). The sentence: some (approved 1 or more), none_approved
 * (approved 0, refused 1 or more), else zero; the reach is printed in every case, in both units (len_ft_m_paren); " since {date}" follows the reach
 * only when a since date is set (the D Mon YYYY form of the footer date).
 */
export function neighboursSentence(r: { approved: number; refused: number }, family: string, reachM: number, since: string | null): string | null {
  const approved = formatPageRule('int', r.approved, SQFT_PER_M2)?.value;
  const refused = formatPageRule('int', r.refused, SQFT_PER_M2)?.value;
  const reach = formatPageRule('len_ft_m_paren', reachM, SQFT_PER_M2, M_TO_FT)?.value;
  const familyWord = PAGE_TEXT[`nbr.family.${family}`];
  if (approved === undefined || refused === undefined || reach === undefined || typeof familyWord !== 'string' || familyWord === '') return null;
  let sinceText = '';
  if (since !== null) {
    const date = formatDataDate(`${since}T12:00:00Z`, formatDateDmyFixed); // midday UTC: the same calendar day in Toronto
    if (date === null) return null;
    sinceText = fillText(NBR_TEXT.since, { date });
  }
  const t = r.approved >= 1 ? NBR_TEXT.some : r.refused >= 1 ? NBR_TEXT.none_approved : NBR_TEXT.zero;
  return fillText(t, { approved, refused, reach, since: sinceText, family: familyWord });
}

/** task-506: the answer per family option from one neighbours read; an option whose family result is missing or bad, or whose sentence is refused, has none. */
function neighbourAnswers(n: CoaNeighboursRead | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (n?.status !== 'read') return out;
  for (const o of NEIGHBOUR_OPTIONS) {
    const family = NEIGHBOUR_CONTRACT.options[o] as string;
    const fr = n.result[family];
    const reach = n.reach_m[family];
    if (!fr || 'bad' in fr || typeof reach !== 'number') continue;
    const s = neighboursSentence(fr, family, reach, n.since);
    if (s !== null) out[o] = s;
  }
  return out;
}
const isTextRule = (r: string): boolean => (TEXT_RULES as readonly string[]).includes(r);
/** The weakest confidence word among a stored row's readings (M-481); null when no reading carries one (the page then shows the dash, never a guess). */
const weakestConfidence = (r: StoredRow): string | null => {
  const words: string[] = [];
  for (const s of Array.isArray(r.switches) ? r.switches : []) if (typeof s?.confidence === 'string') words.push(s.confidence); // a reading with no confidence word is not a witness
  if (words.some((w) => !(CONFIDENCE_ORDER as readonly string[]).includes(w))) return null; // a word the register does not know: fail closed, never show a stronger reading than the row rests on
  return CONFIDENCE_ORDER.find((w) => words.includes(w)) ?? null;
};
const BOUND_FIELDS = new Set(BINDINGS.flatMap((b) => (b.source.kind === 'catalogue' ? [b.source.field_id] : [])));

/** ST.P1: the option types the record stores (the page table's option sections, in table order, each once). */
export const RECORD_TYPES: readonly string[] = Object.freeze([...new Set(OPTIONS.map((o) => o.building_type))]);
/** ST.P1: the field ids the record stores per type: permitted plus every catalogue field the page table binds (the projection's own set). */
export const RECORD_FIELDS: readonly string[] = Object.freeze([...new Set([PERMITTED_FIELD, ...BOUND_FIELDS])].sort());
/** ST.P1: the sha of the stored field set; a widened page set moves it, so a narrower record is recomputed, never served. */
export const RECORD_SHAPE_SHA: string = canonicalSha({ types: RECORD_TYPES, fields: RECORD_FIELDS });

const num = (v: unknown): number | null => {
  if (v === null || v === undefined || v === '') return null;
  const n = typeof v === 'number' ? v : Number(v);
  return Number.isFinite(n) ? n : null;
};
/** The distinct non-null stamps of the rows, sorted (a null stamp is not a value to list; the rows themselves are all kept in `fields`). */
const distinct = (xs: Array<string | null>): string[] => {
  const out = new Set<string>();
  for (const x of xs) if (typeof x === 'string') out.add(x);
  return [...out].sort();
};

const LOST: Record<string, string> = {
  layer2: 'Layer 2 moved after these numbers were computed: what the newer Layer 2 night added (for increment 4, the disclosure words and the suite rows) is not in them.',
  catalogue: 'The formula catalogue changed after these numbers were computed: newer formula rows are not in them.',
  switchboard: 'The switchboard changed after these numbers were computed: rows switched on or off since are not reflected.',
  evaluator: 'The Layer 2 evaluator changed after these numbers were computed: the newer evaluator readings are not in them.',
  settings: 'A catalogue setting changed after these numbers were computed: the newer setting values are not in them.',
  building_types: 'The building types changed after these numbers were computed: newer building-type rows are not in them.',
  shape: 'The report shows more fields than these numbers were stored for: the newer fields are not in them.',
  input: 'The owner lot-size entry changed after these numbers were computed: the newer entry is not in them.',
};

/**
 * ST.P1 (pure): which record stamp parts differ from the current ones, in a fixed order. A record row with any part different is out of date; an unknown
 * (null) stored part never equals a current value. The input stamp compares the owner entry the numbers were stamped with (null = none) to the active one.
 */
export function recordMoved(stamps: RecordStamp[], evaluatorVersion: string | null, current: RecordCheck['current']): string[] {
  const moved: string[] = [];
  if (stamps.some((s) => s.layer2_evaluator_version === null || s.layer2_evaluator_version !== evaluatorVersion)) moved.push('evaluator');
  if (stamps.some((s) => s.settings_sha !== current.settings_sha)) moved.push('settings');
  if (stamps.some((s) => s.building_types_sha !== current.building_types_sha)) moved.push('building_types');
  if (stamps.some((s) => s.shape_sha !== current.shape_sha)) moved.push('shape');
  if (stamps.some((s) => (s.input_stamp ?? null) !== (current.input_stamp ?? null))) moved.push('input');
  return moved;
}

function freshnessOf(stamp: LotStamp | null, rows: StoredRow[] | null, current: SeedShas, record?: RecordCheck): Freshness {
  const base = { moved: [] as string[], lost: [] as string[], gate: null as string | null, not_stored_reason: null as string | null };
  if (stamp?.lot_gate) return { ...base, verdict: 'gated', gate: stamp.lot_gate };
  // an unstamped lot names that first (reality OUTPUT LOW): it has no Layer 3 rows whether or not the table exists
  if (stamp === null) return { ...base, verdict: 'not_stored', not_stored_reason: 'no_layer2_stamp' };
  if (rows === null) return { ...base, verdict: 'not_stored', not_stored_reason: 'table_absent' };
  if (rows.length === 0) return { ...base, verdict: 'not_stored', not_stored_reason: 'no_rows' };
  const moved: string[] = [];
  if (rows.some((r) => r.layer2_table_version !== stamp.table_version)) moved.push('layer2');
  if (rows.some((r) => r.catalogue_sha !== current.catalogue_sha)) moved.push('catalogue');
  if (rows.some((r) => r.switchboard_sha !== current.switchboard_sha)) moved.push('switchboard');
  if (record) moved.push(...recordMoved(record.stamps, stamp.evaluator_version, record.current));
  if (moved.length === 0) return { ...base, verdict: 'current' };
  return { ...base, verdict: 'out_of_date', moved, lost: moved.map((m) => LOST[m] as string) };
}

/** One lot: stored rows -> the v21 page response and the admin lineage. Pure: no I/O, no clock. */
export function projectStoredPage(input: ProjectInput): { response: PageResponse; lineage: Lineage } {
  const { lot, stamp, rows, current, record } = input;
  const stored = rows ?? [];
  const gated = Boolean(stamp?.lot_gate);
  // R-2 literal: per LOT, whatever its stamp or gate (the freshness verdict keeps naming those); a lot with some rows keeps per-option states
  const noEngineRows = stored.length === 0;
  const rowOf = (bt: string, field: string): StoredRow | undefined => stored.find((r) => r.building_type === bt && r.field_id === field);
  // task-74: one window test for the whole lot (inclusive; a lot with no recorded size is not implausible, default v)
  const lotSize = num(lot.columns[LOT_SIZE_COLUMN]);
  const implausible = lotSize !== null && (lotSize < LOT_SIZE_PLAUSIBLE_M2.min || lotSize > LOT_SIZE_PLAUSIBLE_M2.max);

  const hidden: string[] = [];
  const notEvaluated: string[] = [];
  const options: Lineage['options'] = {};
  const shownPermitted = new Set<string>();
  for (const o of OPTIONS) {
    const status = rowOf(o.building_type, PERMITTED_FIELD)?.status ?? null;
    let shownAs: 'shown' | 'hidden' | 'not_evaluated' = 'not_evaluated';
    if (!gated && status !== null && HIDDEN_STATES.includes(status)) shownAs = 'hidden';
    else if (!gated && status === PERMITTED) shownAs = 'shown';
    if (implausible && shownAs === 'shown') shownAs = 'not_evaluated'; // task-74: gated, then hidden (stays hidden, default i), then the lot-size rule
    if (shownAs === 'hidden') hidden.push(o.id);
    if (shownAs === 'not_evaluated') notEvaluated.push(o.id);
    if (shownAs === 'shown') shownPermitted.add(o.id);
    const reason = shownAs !== 'not_evaluated' ? null : implausible ? LOT_SIZE_IMPLAUSIBLE : noEngineRows ? NOT_IN_ENGINE_POPULATION : null; // RR-0612 2b: lot size wins
    options[o.id] = { building_type: o.building_type, stored_status: status, shown_as: shownAs, reason };
  }

  const values: Record<string, string> = {};
  const answers = neighbourAnswers(input.neighbours);
  for (const b of BINDINGS) {
    if (b.source.kind === 'coa_neighbours') {
      // task-506: the server-written answer of a family option; no answer sends no value, and the flag pair shows Not yet available instead.
      const a = answers[b.section];
      if (a !== undefined) values[b.key] = a;
      continue;
    }
    if (b.source.kind === 'user_input') continue; // D-46: never a value; named in lineage.user_inputs_not_evaluated
    if (implausible && b.source.kind === 'parcels' && LOT_MEASURE_COLUMNS.includes(b.source.column)) continue; // task-74, RR-0612 2a: no lot size number either (task-484: nor frontage and depth)
    if (b.rule === 'reason_text') {
      // Spec 78 6.6 rule 5: a not-evaluated option shows its stored reason in See details (the ruled status text), never on the face.
      const r = b.building_type !== null && options[b.section]?.shown_as === 'not_evaluated' ? rowOf(b.building_type, b.field) : undefined;
      const reason = options[b.section]?.reason ?? (r && r.status === NOT_EVALUATED ? r.reason : null); // MB-94 (c): the producer's own reason first (no stored rows at all), else the stored row's
      const sentence = reason ? STATUS_TEXT[`not_evaluated:${reason}`] : undefined;
      if (typeof sentence === 'string' && sentence !== '') values[b.key] = sentence;
      continue;
    }
    if (b.source.kind === 'bylaw_resolution_lots') {
      if (b.rule === VERSION_RULE) {
        // task-522 (MF-127): the size sheet's version line reads both columns of the lot's one by-law results row; either absent sends no value (the dash).
        const line = versionLine(lot.columns.resolved_at, lot.columns.table_version, SIZE_VER, formatDateDmyFixed);
        if (line !== null) values[b.key] = line;
        continue;
      }
      // task-484 (MF-106, FE-64; RR-0661 Q2): the lot's by-law results date in the footer; no results row (null) sends no value (the ruled dash).
      const date = formatDataDate(lot.columns[b.source.column], formatDateDmyFixed); // task-484 round 1 fix (G8-2): the report's D Mon YYYY form
      if (date !== null) values[b.key] = DATA_AS_OF.replace('{date}', () => date);
      continue;
    }
    if (b.rule === EXCEPTION_NOTE_RULE && b.source.kind === 'parcels') {
      // task-522 (MF-127 commit 2): the size sheet's exception note from the lot's exception number as stored, sent for a shown option only (a gated or
      // not-evaluated option shows no note but its reason); none sends no value (the flag leaves it out).
      const note = shownPermitted.has(b.section) ? exceptionNote(lot.columns[b.source.column], NOTE_EXCEPTION) : null;
      if (note !== null) values[b.key] = note;
      continue;
    }
    if (b.source.kind === 'neighbourhoods') {
      // task-518 (MF-121, FE-66; RR-0866): the lot's neighbourhood name as stored; null (outside every polygon), empty or whitespace sends no value (the dash).
      const text = formatTextRule('text', lot.columns[`neighbourhoods.${b.source.column}`]);
      if (text !== null) values[b.key] = text;
      continue;
    }
    if (isTextRule(b.rule)) {
      let raw: unknown = null;
      if (b.source.kind === 'parcels') raw = lot.columns[b.source.column];
      else if (b.building_type !== null && shownPermitted.has(b.section)) {
        const r = rowOf(b.building_type, b.source.field_id);
        if (r && r.status === COMPUTED) raw = weakestConfidence(r);
      }
      const text = formatTextRule(b.rule, raw);
      if (text !== null) values[b.key] = text;
      continue;
    }
    let n: number | null = null;
    if (b.source.kind === 'parcels') n = num(lot.columns[b.source.column]);
    else if (b.building_type !== null && shownPermitted.has(b.section)) {
      const r = rowOf(b.building_type, b.source.field_id);
      if (r && r.status === COMPUTED) n = num(r.value);
    }
    if (n === null) continue;
    const f = formatPageRule(b.rule, n, SQFT_PER_M2, M_TO_FT);
    const text = f ? (b.unitPart ? f.unit : f.value) : undefined;
    if (typeof text === 'string' && text !== '') values[b.key] = text;
  }

  // task-484: the Most space flag, one per option section of the table; true only on the shown option with the largest displayed size (the size tile's rule).
  const sized = OPTIONS.filter((o) => shownPermitted.has(o.id)).map((o) => {
    const b = BINDINGS.find((x) => x.section === o.id && x.key === `${o.id}.size.value` && x.source.kind === 'catalogue');
    const r = b && b.source.kind === 'catalogue' ? rowOf(o.building_type, b.source.field_id) : undefined;
    const n = r && r.status === COMPUTED ? num(r.value) : null;
    const f = b && n !== null ? formatPageRule(b.rule, n, SQFT_PER_M2, M_TO_FT) : null;
    return { id: o.id, size: f && b ? displayedSize(b.rule, n as number) : null };
  });
  const most = mostSpaceOption(sized);
  const flags: Record<string, boolean> = Object.fromEntries(ALL_OPTION_IDS.map((id) => [`most_space_${id}`, id === most]));
  // task-506: the neighbours flag pair of each family option, a total function of one answer: read when the answer is written, unread otherwise.
  for (const o of NEIGHBOUR_OPTIONS) {
    flags[`nbr_read_${o}`] = answers[o] !== undefined;
    flags[`nbr_unread_${o}`] = answers[o] === undefined;
  }
  // task-522 (MF-127; fe.41): the Front yard "(estimated)" flag of Options 1 and 2, a total function of the sent values: true only when the option's
  // Front yard value is sent (a null value sends no key, so a dash row gives false). Nothing is stored (Not in scope: a stored flag for a later card).
  for (const o of YARD_OPTIONS) flags[`yard_${o}`] = typeof values[`${o}.row.front`] === 'string' && values[`${o}.row.front`] !== '';
  // task-522 (MF-127 commit 2; RR-0794, draft v3 B-current.html:1810 and :1845): the notes flags of the size sheet, each a total function of the option's
  // shown_as and the sent values (nothing is stored): sheet when the option is shown; reason when its not-evaluated reason sentence is sent; exception when
  // shown and the exception note is sent; width (Option 2) when its Buildable width value is sent (a null value sends no key, so a dash row gives false).
  const sent = (o: string, rule: string): boolean => BINDINGS.some((b) => b.section === o && b.rule === rule && typeof values[b.key] === 'string' && values[b.key] !== '');
  for (const o of SHEET_OPTIONS) {
    flags[`sheet_${o}`] = options[o]?.shown_as === 'shown';
    flags[`reason_${o}`] = sent(o, 'reason_text');
    flags[`exception_${o}`] = flags[`sheet_${o}`] === true && sent(o, EXCEPTION_NOTE_RULE);
  }
  for (const o of WIDTH_OPTIONS) flags[`width_${o}`] = typeof values[`${o}.row.buildable_width`] === 'string' && values[`${o}.row.buildable_width`] !== '';

  const boundTypes = new Set(OPTIONS.map((o) => o.building_type));
  const lineage: Lineage = {
    parcels_id: lot.id,
    parcel_id: lot.parcel_id,
    address: lot.address,
    zoning: lot.zoning,
    layer2_table_version: stamp?.table_version ?? null,
    layer2_evaluator_version: stamp?.evaluator_version ?? null,
    layer3: {
      increments: distinct(stored.map((r) => (r.increment === null ? null : String(r.increment)))),
      catalogue_sha: distinct(stored.map((r) => r.catalogue_sha)),
      switchboard_sha: distinct(stored.map((r) => r.switchboard_sha)),
      settings_sha: distinct(stored.map((r) => r.settings_sha)),
      rows: stored.length,
    },
    freshness: freshnessOf(stamp, rows, current, record),
    lot_size_implausible: implausible,
    options,
    unbound_types: distinct(stored.map((r) => (boundTypes.has(r.building_type) ? null : r.building_type))),
    user_inputs_not_evaluated: distinct(BINDINGS.map((b) => (b.source.kind === 'user_input' ? b.field : null))),
    neighbours: input.neighbours === undefined ? { status: 'not_read', bad: [] } : input.neighbours.status === 'bad' ? { status: 'bad', bad: [...input.neighbours.bad] } : { status: input.neighbours.status, bad: [] },
    fields: stored
      .filter((r) => r.field_id === PERMITTED_FIELD || BOUND_FIELDS.has(r.field_id))
      .map((r) => ({
        building_type: r.building_type,
        field_id: r.field_id,
        status: r.status,
        value: num(r.value),
        unit: r.unit,
        reason: r.reason,
        flags: Array.isArray(r.flags) ? [...r.flags] : [],
        increment: r.increment === null ? null : String(r.increment),
      })),
  };
  return { response: { page: String((reportPage as unknown as { layout: string }).layout), values, hidden, not_evaluated: notEvaluated, flags }, lineage };
}
