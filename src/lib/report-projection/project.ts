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
import { BYLAWS_RULE, bylawValueText, type BylawValueTexts, CONFIDENCE_ORDER, DATA_DATE_RULE, EXCEPTION_NOTE_RULE, exceptionNote, formatCardValue, monthYear, NEIGHBOURS_CARDS_RULE, NEIGHBOURS_RULE, PAGE_RULES, VERSION_RULE, formatDataDate, formatPageRule, formatTextRule, TEXT_RULES, versionLine } from './format';
import { validBylaws, validProjects, type BylawRow, type OptionProjects, type ProjectCard, type ProjectCardLine } from '@/lib/surfaces/report/core';
import neighboursContract from '../../../scripts/surfaces/_schema/coa-neighbours-contract.json';
import bylawResultsContract from '../../../scripts/surfaces/_schema/bylaw-results-contract.json';
import type { NeighbourCard, NeighbourResult } from './neighbours';
import { formatDateDmyFixed } from '@/lib/parcels/lot-size-entry';
// task-491 (MF-108; RR-0705, RR-0706): feet per metre for the length rule len_ft_m_paren, the pinned parcels_m_to_ft read once in geometry.ts (one reader, fe.44).
import { M_TO_FT } from '@/lib/parcels/geometry';
import seed from '../../../scripts/seeds/logic_variables.json';
// task-132 (MF-119; RR-0746, RR-0799 ladder step 3, RR-0804): the roof pairing of Options 3 and 4 is by-law catalogue data (fitted_family.headline_pairing),
// read here as seed-shas.ts reads the catalogue; the building types give the types the houseplex unit floor applies to.
import catalogue from '../../../scripts/seeds/bylaw/layer3-catalogue.json';
import buildingTypes from '../../../scripts/seeds/bylaw/building-types.json';
import { pinnedSetting, pinnedWindow } from './pinned-settings';
import type { SeedShas } from './seed-shas';
import { canonicalSha } from './settings-sha';
import { pictureFactsOf, type PictureFacts } from './pictures';
import type { OwnerInput } from './read-stored';
import houseContract from '../../../scripts/surfaces/_schema/house-details-entry-contract.json';
// task-557 (MF-145, FE-75; PLAN-557-v2 section 2.4): the chip counts, made here over what the lot draws (the client counts nothing, FE-05).
import { categoryCounts, type CountItem, type CountsPage } from './counts';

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
   *  which wins), and, for a renovation option the other rules show, from the stored no_back_room or back_below_min_depth word of the row its
   *  `<option>.side.height` part binds (task-554, MF-142, FE-72, dated 2026-12-20; RR-1025: that option reads not evaluated, and No Back fits for
   *  back_below_min_depth); any other stored row's own reason stays in `fields`. Prior text (kept): "`reason` is set only for the closed reasons this
   *  producer itself decides (MB-94 (c): `not_in_engine_population`; task-74: `lot_size_implausible`, which wins); a stored row's own reason stays in
   *  `fields`." */
  options: Record<string, { building_type: string; stored_status: string | null; shown_as: 'shown' | 'hidden' | 'not_evaluated'; reason: string | null }>;
  unbound_types: string[];
  /** D-46: the page fields with a user_input source, projected as not evaluated (never a value). */
  user_inputs_not_evaluated: string[];
  /** task-506: why the neighbours answer shows or not: `not_read` (no read on this path), `read`, `bad` (the keys named), `unavailable` (thrown or timed out). */
  neighbours: { status: 'not_read' | 'read' | 'bad' | 'unavailable'; bad: string[] };
  /** task-519 (MF-122): what the project cards builder left off, per option with a read answer: cards (no address, or refused by validProjects), lines
   *  (an item decision unknown or pending, no target word, a value refused, equal from and to, a granted item on a Refused card) and dates (after the DB today). */
  projects: Record<string, { cards_dropped: number; lines_dropped: number; dates_dropped: number }>;
  fields: LineageField[];
}
/** ST.P1: one stored record row's own stamp parts (parcel_report_records), beyond the per-row shas the long form also carries. */
export interface RecordStamp { layer2_evaluator_version: string | null; settings_sha: string | null; building_types_sha: string | null; shape_sha: string | null; input_stamp: string | null }
/** ST.P1: the record stamps of one lot and the current value of each part (the evaluator version is the lot stamp's own). */
export interface RecordCheck { stamps: RecordStamp[]; current: { settings_sha: string; building_types_sha: string; shape_sha: string; input_stamp: string | null } }
/** task-484 (MF-106): `flags` carries the producer's page flags (most_space_<option id>, one per option section of the table). */
/** task-519 (MF-122; RR-0667 ASK 2): `projects` carries the neighbours project cards of each option that has 1 or more valid cards (sent only then). */
/** task-520 (MF-125, FE-68): `bylaws` carries the By-laws that apply rows of each option whose list has 1 or more valid rows (sent only then). */
/** task-557 (MF-145, FE-75): `counts` carries the three chip counts (categoryCounts), always sent by projectStoredPage; optional so an authored response types. */
export interface PageResponse { page: string; values: Record<string, string>; hidden: string[]; not_evaluated: string[]; flags: Record<string, boolean>; projects?: Record<string, OptionProjects>; bylaws?: Record<string, BylawRow[]>; house?: HouseResponse; counts?: CountItem[] }
/** task-506 (MF-110 stage 2): one lot's neighbours read (read-stored.ts readCoaNeighbours, read at open, never stored). `read`: the family results with
 *  each family's reach in metres (by family id), the since date (ISO, or null for all years) and the DB today (ISO; task-519: a card dated after it shows no date); `bad`: the setting, centroid or pattern keys that are
 *  missing or out of bounds; `unavailable`: the read threw or passed its time limit (the caller logged it). */
export type CoaNeighboursRead =
  | { status: 'read'; result: NeighbourResult; reach_m: Record<string, number>; since: string | null; today: string }
  | { status: 'bad'; bad: string[] }
  | { status: 'unavailable' };
/** task-520 (MF-125, FE-68): one row of the lot's stored by-law results (read-stored.ts BYLAW_RESULTS_SQL over the views bylaw_resolution_results and
 *  bylaw_resolution_option_results, migrations/329): option is null for a class-view row and the roof form for an option-view row. Read at page request,
 *  never stored. */
export interface BylawResultRow { class: string; structure: string; target: string; option: string | null; status: string; value_kind: string | null; value: number | string | null; evidence_ref: string | null; lot_gate: string | null }
/** task-506: `neighbours` is absent on a read that takes none (the Tracked Lots list): every family option then reads Not yet available.
 *  task-520 (MF-125): `bylaws` is absent on a read that takes none (the Tracked Lots list) and empty when the lot has no rows or the read failed: Sides then
 *  shows the dash. */
// task-556 (MF-144, PLAN-556-v5 section 3.2): + house, the lot's house-details input (the entry switch, the active owner rows, the live storeys maximum and
// footprint minimum); absent (the admin preview, the Tracked Lots list) both house flags are false and no house key is sent.
export interface HouseInput { enabled: boolean; owner: OwnerInput | null; storeys_max: number; footprint_min_sqft: number }
export interface ProjectInput { lot: LotFacts; stamp: LotStamp | null; rows: StoredRow[] | null; current: SeedShas; record?: RecordCheck; neighbours?: CoaNeighboursRead; bylaws?: BylawResultRow[]; house?: HouseInput }

// ---- task-556 (MF-144, PLAN-556-v5 sections 3.2 and 3.5; RR-1228 "the input are required to see any renovation option as per the mock") ----------------
/** The three owner keys of the house details (migration 342 input_key), in the order the entry writes them. */
const HOUSE_OWNER_KEYS = ['footprint_m2', 'storeys', 'basement'] as const;
export interface HousePageFlags { house_details_open: boolean; house_details_entered: boolean; partial: boolean }
/** The two page flags of the house details: open = the switch on and none of the three stored; entered = all three stored, whatever the switch says; any
 *  other case (a partial set, unreachable through the route and the task-213 revert) reads both false, with partial true for the caller's one log line. */
export function houseDetailsPageFlags(owner: OwnerInput | null, enabled: boolean): HousePageFlags {
  const stored = HOUSE_OWNER_KEYS.filter((k) => owner?.[k] !== undefined).length;
  const entered = stored === HOUSE_OWNER_KEYS.length;
  const none = stored === 0;
  return { house_details_open: enabled && none, house_details_entered: entered, partial: !entered && !none };
}
export interface HouseResponse { storeys: Array<{ value: number; label: string }>; start: number; footprint_min_sqft: number }
/** The house value sent while the form is open: the stepper list from the contract's half step up to the live storeys maximum, each label the server's
 *  own number text (0.5, 1, 1.5 ...); the start the index of the contract's storeys_start (2), else the last item; the footprint minimum as a value. */
export function houseResponseOf(s: { storeys_max: number; footprint_min_sqft: number }): HouseResponse {
  const step = (houseContract as unknown as { storeys_step: number }).storeys_step;
  const want = (houseContract as unknown as { storeys_start: number }).storeys_start;
  const storeys: HouseResponse['storeys'] = [];
  for (let k = 1; k * step <= s.storeys_max; k += 1) storeys.push({ value: k * step, label: String(k * step) });
  const at = storeys.findIndex((x) => x.value === want);
  return { storeys, start: at >= 0 ? at : storeys.length - 1, footprint_min_sqft: s.footprint_min_sqft };
}

type Json = Record<string, unknown>;
// task-484 (MF-106, FE-64): + bylaw_resolution_lots, a column of the lot's by-law results row (the footer's Data as of date), read with the parcels statement.
// task-506 (MF-110 stage 2, FE-65; RR-0667 ASK 1): + coa_neighbours, the neighbours answer, filled by the producer from the stored neighbours read.
// task-518 (MF-121, FE-66; RR-0866): + neighbourhoods, the lot's neighbourhood name (About this lot), read with the parcels statement.
// task-520 (MF-125, FE-68; RR-1068): + bylaw_results, a target of the lot's stored by-law results (Sides), read at page request by the option's class.
type Source = { kind: 'catalogue'; field_id: string } | { kind: 'parcels'; column: string } | { kind: 'bylaw_resolution_lots'; column: string } | { kind: 'neighbourhoods'; column: string } | { kind: 'user_input'; member: string } | { kind: 'coa_neighbours'; member: string } | { kind: 'bylaw_results'; member: string };
/** task-520: `roof` is the option section's roof form (its scenario after "/"), null when the scenario names none; an option-view target reads that form. */
export interface Binding { section: string; building_type: string | null; roof?: string | null; key: string; unitPart: boolean; rule: string; field: string; source: Source }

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
 *  answers (o1 to o5 and o7; Options 6 and 8 have none, PLAN-487-v1 Q6 under RR-0667 DEFAULTS). task-138 (MF-141, dated 2026-12-20): o7 is Addition Back and
 *  keeps its family; the five renovation sections o9 to o13 have none (their answer is pending, owed to task-276). */
const NEIGHBOUR_CONTRACT = neighboursContract as unknown as { members: string[]; options: Record<string, string> };
const NEIGHBOUR_MEMBERS: readonly string[] = NEIGHBOUR_CONTRACT.members;
/** task-520 (MF-125, FE-68): the bylaw_results contract (scripts/surfaces/_schema/bylaw-results-contract.json): each target ("<structure>.<target>") and the
 *  view it is read from (class or option). */
export const BYLAW_CONTRACT = bylawResultsContract as unknown as {
  targets: Record<string, { view: 'class' | 'option'; cat?: string; label?: string; unit?: string; form?: string }>;
  list_member?: string;
  overlays?: Array<{ id: string; column: string; label: string; clause_form?: string; value?: string; yes?: string; no?: string }>;
  values?: Record<keyof BylawValueTexts, string>;
};
/** task-506: the family options, the keys of the contract's option map, in its order: each gets the flag pair nbr_read_<o> / nbr_unread_<o>. */
export const NEIGHBOUR_OPTIONS: readonly string[] = Object.freeze(Object.keys(NEIGHBOUR_CONTRACT.options));
/** task-522 (MF-127): the options whose size sheet draws Front yard with "(estimated)": the flags yard_<o> of the page table's closed flag list, in its order. */
const flagOptions = (prefix: string): readonly string[] => Object.freeze(((reportPage as unknown as { flags: string[] }).flags).flatMap((f) => (f.startsWith(prefix) ? [f.slice(prefix.length)] : [])));
export const YARD_OPTIONS: readonly string[] = flagOptions('yard_');
/** task-554 (MF-142): the options whose size sheet marks the Addition row "(estimated)": the flags est_<o> of the closed flag list (Addition Back only). */
export const EST_OPTIONS: readonly string[] = flagOptions('est_');
/** task-522 (MF-127 commit 2): the options whose size sheet carries the notes list: the flags sheet_<o>, reason_<o> and exception_<o> of the page table's
 *  closed flag list, in its order; WIDTH_OPTIONS the options with the narrowest note (width_<o>: Option 2 only, draft v3 B-current.html:1845). */
export const SHEET_OPTIONS: readonly string[] = flagOptions('sheet_');
export const WIDTH_OPTIONS: readonly string[] = flagOptions('width_');
/** task-132 (MF-119; RR-0627, RR-0746, RR-0799, RR-0804): the options whose roof the stored gfa_max_m2 headline word names: the flags roof_flat_<o> of the
 *  page table's closed flag list, in its order (Options 3 and 4). */
export const ROOF_OPTIONS: readonly string[] = flagOptions('roof_flat_');
/** task-132: the catalogue pairing key (scripts/seeds/bylaw/layer3-catalogue.json fitted_family.headline_pairing): per bare best_of candidate id, the roof
 *  form it names and the fitted set that goes with it (base = the flat set, pitched = the pitched set, null = none, with its refuse reason). */
export interface HeadlinePairing { row: string; building_type: string[]; candidates: Record<string, { roof_form: string; fitted: 'base' | 'pitched' | null; reason?: string }> }
const FAMILY = (catalogue as unknown as { fitted_family?: { base?: { design_option?: { roof_form?: string } }; pitched?: { design_option?: { roof_form?: string } }; headline_pairing?: HeadlinePairing } }).fitted_family;
export const HEADLINE_PAIRING: HeadlinePairing | undefined = FAMILY?.headline_pairing;
/** task-132: the roof forms of the two fitted sets, as the family declares them (the flat set and the pitched set); a title reads one of these or none. */
const FLAT_ROOF_FORM: string | undefined = FAMILY?.base?.design_option?.roof_form;
const PITCHED_ROOF_FORM: string | undefined = FAMILY?.pitched?.design_option?.roof_form;
/** The prefix of the headline word the evaluator writes on the best_of row (scripts/analysis/bylaw/evaluate-l3.mjs: headline:<bare candidate id>). */
const HEADLINE_PREFIX = 'headline:';
export type RoofArm = { fit: 'flat' | 'pitched' | 'none'; title: 'flat' | 'pitched' | 'plain'; roof: string | null };
/** task-586 (MF-171, ROOF.FORMS; RR-1393, RR-1350; plan rulings A1, B1, F1, L1): a roof option's two forms, flat and pitched. */
export type RoofFormName = 'flat' | 'pitched';
/** task-586: the facts of one roof form of a shown roof option, derived at every read and never stored: stored (the form's footprint row and its own size
 *  row computed), its roof form and picture storeys, and the edits that turn the page response into that form's (the size values set from the form's own
 *  size row, the keys dropped: no size text, every by-law value and the shared unit area; the roof and title flags of the form, Most space false). */
export interface FormFacts { stored: boolean; roof: string | null; storeys: number | null; values: Record<string, string>; drop: string[]; flags: Record<string, boolean> }
/** task-586: both forms of a roof option, the fitted form the page shows (shown) and the roof word it draws (title). Dated 2026-12-24 (RR-1398; shape by
 *  Pitched-B-Shape-Grounder): shown none is a pitched B lot (title pitched, fit none), whose member carries the flat form only. Prior text: shown always flat
 *  or pitched, a member only on a fitted headline (plan ruling A1). */
export interface RoofFormsFacts { shown: RoofFormName | 'none'; title: RoofFormName; flat: FormFacts; pitched: FormFacts }
const ROOF_NONE: RoofArm = Object.freeze({ fit: 'none', title: 'plain', roof: null }) as RoofArm;
/**
 * task-132 (pure, total): the roof arms of one building type from its stored rows: the one headline word on the pairing row (gfa_max_m2) of a computed row,
 * looked up in the pairing key. fit is the fitted set the figures read (flat, pitched, or none: pitched B, RR-0741 (a)); title is the roof word of the title
 * and roof the roof form (the picture choice and the by-law list read it). No key, a type the key does not name, no row, a row not computed, null flags, no
 * word, two words or an unknown word gives none and plain (fail closed, never a guess).
 */
export function roofArmOf(rows: readonly StoredRow[], buildingType: string, pairing: unknown): RoofArm {
  const p = pairing as Partial<HeadlinePairing> | null | undefined;
  if (!p || typeof p !== 'object' || typeof p.row !== 'string' || !p.candidates || typeof p.candidates !== 'object' || !Array.isArray(p.building_type) || !p.building_type.includes(buildingType)) return ROOF_NONE;
  const r = rows.find((x) => x.building_type === buildingType && x.field_id === p.row);
  if (!r || r.status !== COMPUTED || !Array.isArray(r.flags)) return ROOF_NONE;
  const words = r.flags.filter((w) => typeof w === 'string' && w.startsWith(HEADLINE_PREFIX));
  if (words.length !== 1) return ROOF_NONE;
  const c = (p.candidates as HeadlinePairing['candidates'])[(words[0] as string).slice(HEADLINE_PREFIX.length)];
  if (!c || typeof c.roof_form !== 'string') return ROOF_NONE;
  const title = c.roof_form === FLAT_ROOF_FORM ? 'flat' : c.roof_form === PITCHED_ROOF_FORM ? 'pitched' : null;
  if (title === null) return ROOF_NONE;
  const fit = c.fitted === 'base' ? 'flat' : c.fitted === 'pitched' ? 'pitched' : 'none';
  return { fit, title, roof: c.roof_form };
}
/**
 * task-132 (pure, total): the twelve roof and title flags of the roof options, set at read time and never stored: roof_flat / roof_pitched / roof_none and
 * title_flat / title_pitched / title_plain per option, exactly one true per arm. An option not in shown reads none and plain.
 */
export function roofFlags(rows: readonly StoredRow[], pairing: unknown, shown: ReadonlySet<string>): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  for (const o of ROOF_OPTIONS) {
    const bt = OPTIONS.find((x) => x.id === o)?.building_type;
    const a = bt !== undefined && shown.has(o) ? roofArmOf(rows, bt, pairing) : ROOF_NONE;
    for (const fit of ['flat', 'pitched', 'none'] as const) out[`roof_${fit}_${o}`] = a.fit === fit;
    for (const title of ['flat', 'pitched', 'plain'] as const) out[`title_${title}_${o}`] = a.title === title;
  }
  return out;
}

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
      if (!name || (kind !== 'catalogue' && kind !== 'parcels' && kind !== 'bylaw_resolution_lots' && kind !== 'neighbourhoods' && kind !== 'user_input' && kind !== 'coa_neighbours' && kind !== 'bylaw_results')) throw new Error(`MB-93: page field ${p.field} has a source the preview cannot read: ${src}`);
      const source: Source = kind === 'catalogue' ? { kind, field_id: name } : kind === 'parcels' || kind === 'bylaw_resolution_lots' || kind === 'neighbourhoods' ? { kind, column: name } : { kind, member: name };
      // task-518 (MF-121, FE-66): the neighbourhoods source binds the text rule and the name column only (the name as stored, never formatted otherwise).
      if (kind === 'neighbourhoods' && (p.rule !== 'text' || name !== 'name')) throw new Error(`MB-93: the neighbourhoods source binds the text rule and the name column only (${p.field})`);
      // task-506 (MF-110 stage 2, FE-65): the neighbours_answer rule and the coa_neighbours source go together, each only with the other (the data_date form).
      // task-519 (MF-122, dated 2026-12-08; prior form: the one rule neighbours_answer): the source pairs with its two rules, neighbours_answer with the member
      // answer and neighbours_cards with the member projects, and each rule with that source only.
      if ((kind === 'coa_neighbours') !== (p.rule === NEIGHBOURS_RULE || p.rule === NEIGHBOURS_CARDS_RULE)) throw new Error(`MB-93: the ${NEIGHBOURS_RULE} rule binds the coa_neighbours source only (and ${NEIGHBOURS_CARDS_RULE} too), and that source only those rules (${p.field})`);
      if (kind === 'coa_neighbours' && !NEIGHBOUR_MEMBERS.includes(name)) throw new Error(`MB-93: page field ${p.field} names a coa_neighbours member the contract does not hold: ${name}`);
      if (kind === 'coa_neighbours' && (p.rule === NEIGHBOURS_CARDS_RULE) !== (name === 'projects')) throw new Error(`MB-93: the ${NEIGHBOURS_CARDS_RULE} rule binds the member projects only, and that member only that rule (${p.field})`);
      // task-520 (MF-125, FE-68): the bylaw_results source binds a contract target with the length rule len_ft_m_paren only (Sides); len_ft_m_paren stays
      // allowed on the other kinds.
      // task-520 C2 (dated 2026-12-11; prior form: a target with len_ft_m_paren only): the list member binds BYLAWS_RULE only, and BYLAWS_RULE binds that
      // member of bylaw_results only.
      if (kind === 'bylaw_results' && name !== BYLAW_CONTRACT.list_member && !Object.prototype.hasOwnProperty.call(BYLAW_CONTRACT.targets, name)) throw new Error(`MB-93: page field ${p.field} names a bylaw_results target the contract does not hold: ${name}`);
      if (kind === 'bylaw_results' && name !== BYLAW_CONTRACT.list_member && p.rule !== 'len_ft_m_paren') throw new Error(`MB-93: a bylaw_results target binds the rule len_ft_m_paren only (${p.field})`);
      if ((p.rule === BYLAWS_RULE) !== (kind === 'bylaw_results' && name === BYLAW_CONTRACT.list_member)) throw new Error(`MB-93: the ${BYLAWS_RULE} rule binds the bylaw_results list member only, and that member only that rule (${p.field})`);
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
        const known = (PAGE_RULES as readonly string[]).includes(rule) || (TEXT_RULES as readonly string[]).includes(rule) || rule === 'reason_text' || rule === DATA_DATE_RULE || rule === VERSION_RULE || rule === EXCEPTION_NOTE_RULE || rule === NEIGHBOURS_RULE || rule === NEIGHBOURS_CARDS_RULE || rule === BYLAWS_RULE;
        if (!known) throw new Error(`MB-93: page field ${p.field} has a rule the preview cannot format: ${rule}`);
        if (rule === 'reason_text' && p.field !== 'permitted') throw new Error(`MB-93: the reason_text rule binds the permitted field only (${p.field})`);
      }
      const scenario = typeof s.scenario === 'string' ? s.scenario : null;
      out.push({
        section: String(s.id),
        building_type: s.kind === 'option' && scenario ? (scenario.split('/')[0] as string) : null,
        roof: s.kind === 'option' && scenario && scenario.includes('/') ? (scenario.split('/')[1] as string) : null,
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
/** task-560 (MF-148, dated 2026-12-22; RR-1270 item 4, RR-1301): every option section of the table, in table order; an option not in the page table's
 *  ready list is hidden at every read and compute (projectStoredPage), o5, o6 and o8 among them. Prior: task-484: every option section of the table
 *  (those with no scenario too: they carry no stored rows and are never tagged). */
const ALL_OPTION_IDS: string[] = (reportPage as unknown as { sections: Json[] }).sections.filter((s) => s.kind === 'option').map((s) => String(s.id));
/** task-560 (MF-148, plan 3.4): the page table's ready list (the display switch, RR-1262), read once at load; report-schema RS-13 refuses a malformed list. */
const READY_IDS: ReadonlySet<string> = new Set((reportPage as unknown as { ready: string[] }).ready);
/** task-560 (MF-148): the ready option ids in table order (tracked.ts reads it so a favourite not ready is not drawn). */
export function pageReadyIds(): string[] {
  return ALL_OPTION_IDS.filter((id) => READY_IDS.has(id));
}
/** MF-106 (task-484 commit 4): every option section id of the page table, in page order (o1 to o8): the closed list a favourite may name. */
export function pageOptionIds(): string[] {
  return [...ALL_OPTION_IDS];
}
/** task-484: the displayed size of an area rule as a comparable number: whole square feet (area_sqft, the size tile) or whole square metres. */
const displayedSize = (rule: string, m2: number): number => (rule === 'area_m2' ? Math.round(m2) : Math.round(m2 * SQFT_PER_M2));
const HIDDEN_STATES: string[] = (presentation as unknown as { states: { hidden: string[] } }).states.hidden;
/** task-138 (MF-141; PLAN-138-v2 section 3.3; RR-1228): the renovation building types (building-types.json renovation.ids). They store only their size rows,
 *  never a permitted row (layer3-catalogue.json), so an option of one of them is shown, hidden or not evaluated by the stored row of its own size field. */
const RENOVATION_TYPES: ReadonlySet<string> = new Set((buildingTypes as unknown as { renovation: { ids: string[] } }).renovation.ids);
/** task-138: the field id of an option's own size value (the catalogue binding of its o<n>.size.value key; the lookup the Most space block makes). */
const sizeFieldOf = (section: string): string | null => {
  const b = BINDINGS.find((x) => x.section === section && x.key === `${section}.size.value` && x.source.kind === 'catalogue');
  return b && b.source.kind === 'catalogue' ? b.source.field_id : null;
};
/** task-554 (MF-142; PLAN-554-v4 sections 3.6 and 3.11): the field id a section's part of key `<section>.<suffix>` binds (a catalogue binding), or null. */
const boundFieldOf = (section: string, suffix: string): string | null => {
  const b = BINDINGS.find((x) => x.section === section && x.key === `${section}.${suffix}` && x.source.kind === 'catalogue');
  return b && b.source.kind === 'catalogue' ? b.source.field_id : null;
};
/** task-586 (MF-171; plan Design 1, Open choice 2): the roof form each form name stands for, as the fitted family declares it. */
const FORM_ROOF: Readonly<Record<RoofFormName, string | undefined>> = Object.freeze({ flat: FLAT_ROOF_FORM, pitched: PITCHED_ROOF_FORM });
/** task-586: the key suffix of a form's paired parts (the storeysOfArm form: <o>.side.storeys on the flat arm, <o>.side.storeys_pitched on the pitched). */
const FORM_SUFFIX: Readonly<Record<RoofFormName, string>> = Object.freeze({ flat: '', pitched: '_pitched' });
/** task-586: a form's own size row: the size.value field of the option section whose scenario names that roof form (page table data: o2 gives the flat
 *  size field, o1 the pitched one), or null. */
const formSizeField = (form: RoofFormName): string | null => {
  const b = BINDINGS.find((x) => typeof x.roof === 'string' && x.roof === FORM_ROOF[form] && x.key === `${x.section}.size.value` && x.source.kind === 'catalogue');
  return b ? sizeFieldOf(b.section) : null;
};
/** task-586 (plan ruling B1): the fields of a section's unit.value parts that carry no roof gate (when): one figure for both forms (o3's unit area), so
 *  the other form's copy sends none of their values (found by field in the page table, never by id; o4's suite parts are gated per form). */
const sharedUnitFields = (section: string): string[] => {
  const s = (reportPage as unknown as { sections: Json[] }).sections.find((x) => x.id === section);
  const parts = (Array.isArray(s?.parts) ? s.parts : []) as Json[];
  return parts.flatMap((p) => (p.role === 'unit.value' && p.when === undefined && typeof p.field === 'string' ? [p.field] : []));
};
type RenovationWords = { renovation: { words: { not_applicable_reasons: string[]; flag: { existing_depth_assumed: string } } } };
/** task-554 (RR-1025, FE-72): the stored height-row words that mean no Back fits (building-types.json renovation.words.not_applicable_reasons). */
const NO_BACK_REASONS: ReadonlySet<string> = new Set((buildingTypes as unknown as RenovationWords).renovation.words.not_applicable_reasons);
/** task-554 (RR-1022 Q2): the engine's word on a row whose existing depth was assumed from the footprint (building-types.json renovation.words.flag). */
const DEPTH_ASSUMED: string = (buildingTypes as unknown as RenovationWords).renovation.words.flag.existing_depth_assumed;
/** task-132 (MF-119; RR-0758, task-508): the types the houseplex unit floor applies to (more units than the pinned houseplex_min_units, the bt_units test of
 *  the gfa_max_m2 floor): a hidden state on their stored headline row hides the option whole (Option 3), as a hidden permitted row does. */
const HOUSEPLEX_MIN_UNITS: number = pinnedSetting(seed as unknown as Record<string, unknown>, 'houseplex_min_units');
const FLOOR_TYPES: ReadonlySet<string> = new Set(((buildingTypes as unknown as { rows: Array<{ id: string; units: number }> }).rows).filter((r) => r.units > HOUSEPLEX_MIN_UNITS).map((r) => r.id));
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
// task-557 (MF-145; PLAN-557-v2 section 2.4, the MF-110 form above): every category of the page table names a page text, else the module refuses to load
// (the category gate RS-16 refuses it first, at commit time).
const COUNTS_PAGE = reportPage as unknown as CountsPage;
for (const c of COUNTS_PAGE.categories) if (typeof PAGE_TEXT[c.text] !== 'string' || PAGE_TEXT[c.text] === '') throw new Error(`MF-145: the page text ${c.text} of category ${c.id} is missing`);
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
/** task-519 (MF-122): the options whose strip draws the project cards: the flags nbr_cards_<o> of the page table's closed flag list, in its order. */
export const CARD_OPTIONS: readonly string[] = flagOptions('nbr_cards_');
/** task-519: the card page texts the producer fills ({label} of the strip name; {what} of a variance line). */
const CARD_TEXT = { region: String(PAGE_TEXT['nbr.region'] ?? ''), allowed: String(PAGE_TEXT['nbr.var.allowed'] ?? ''), asked: String(PAGE_TEXT['nbr.var.asked'] ?? '') };
if (!CARD_TEXT.region.includes('{label}')) throw new Error('MF-122: the page text nbr.region has no {label}');
if (!CARD_TEXT.allowed.includes('{what}') || !CARD_TEXT.asked.includes('{what}')) throw new Error('MF-122: the page text nbr.var.allowed or nbr.var.asked has no {what}');
/** The decisions of a granted item and of a refused item (the migration 252 vocabulary); any other item decision (unknown, pending) gives no line. */
const GRANTED = ['approved', 'approved_with_conditions'];
const REFUSED_ITEM = 'refused';
/** One stored text, trimmed with every whitespace run made one space, or null when nothing is left. */
const clean = (v: unknown): string | null => {
  if (typeof v !== 'string') return null;
  const t = v.replace(/\s+/g, ' ').trim();
  return t === '' ? null : t;
};
type CardCounts = { cards_dropped: number; lines_dropped: number; dates_dropped: number };
/**
 * task-519 (pure, total: never throws): one neighbours card in the form the page sends, or null when it has no address. Each variance line is labelled by
 * the ITEM's own decision ("<what> allowed" for a granted item, "<what> asked" for a refused one; RR-0655 item 2) and kept only with a target word, both
 * values formatted and different; a granted item on a Refused card is left off (point (c)). The date is left off after `today`; the floor area of the linked
 * permit only when it rounds to 1 m² or more (RR-0657). Every line or date left off is counted.
 */
export function projectCard(card: NeighbourCard, today: string, counts: CardCounts): ProjectCard | null {
  const address = clean(card.address);
  if (address === null) return null;
  const out: ProjectCard = { address, decision: card.decision_class === 'approved' ? 'nbr.decision.approved' : 'nbr.decision.refused' };
  if (card.decision_date !== null) {
    if (card.decision_date > today) counts.dates_dropped += 1;
    else {
      // task-519 review round 1 fold (grounder Sonnet-Rule-OG519, p4#4): a value that is not a real day is left off and counted, as every date left off is.
      const d = monthYear(card.decision_date, formatDateDmyFixed);
      if (d !== null) out.date = d;
      else counts.dates_dropped += 1;
    }
  }
  const desc = clean(card.description);
  if (desc !== null) out.desc = desc;
  const lines: ProjectCardLine[] = [];
  for (const v of Array.isArray(card.variances) ? card.variances : []) {
    const granted = GRANTED.includes(v.decision);
    const word = PAGE_TEXT[`nbr.target.${v.target}`];
    const from = formatCardValue(v.unit, v.required_value, SQFT_PER_M2, M_TO_FT);
    const to = formatCardValue(v.unit, v.proposed_value, SQFT_PER_M2, M_TO_FT);
    const ok = (granted || v.decision === REFUSED_ITEM) && !(granted && card.decision_class === 'refused') && typeof word === 'string' && word !== '' && from !== null && to !== null && from !== to;
    if (!ok) { counts.lines_dropped += 1; continue; }
    lines.push({ label: fillText(granted ? CARD_TEXT.allowed : CARD_TEXT.asked, { what: word as string }), from: from as string, to: to as string });
  }
  if (lines.length) out.lines = lines;
  const area = card.floor_area_sqm !== null && Number.isFinite(card.floor_area_sqm) && Math.round(card.floor_area_sqm) >= 1 ? formatPageRule('area_sqft_m2_paren', card.floor_area_sqm, SQFT_PER_M2)?.value : undefined;
  if (typeof area === 'string') out.area = area;
  return out;
}
/** task-519: the option label text of the strip name (page text option.<o>.label). */
const optionLabel = (o: string): string => String(PAGE_TEXT[`option.${o}.label`] ?? '');
/**
 * task-519 (pure, total): the project cards of each strip option from one neighbours read, newest first as selectNeighbours keeps them (at most cards_max),
 * checked by validProjects (the same check buildPage runs), so the nbr_cards flags follow the list actually sent. An option with no read answer, or with no
 * valid card, has none; each card left off is counted in the lineage.
 */
function neighbourProjects(n: CoaNeighboursRead | undefined, answers: Record<string, string>): { projects: Record<string, OptionProjects>; counts: Lineage['projects'] } {
  const projects: Record<string, OptionProjects> = {};
  const counts: Lineage['projects'] = {};
  if (n?.status !== 'read') return { projects, counts };
  for (const o of CARD_OPTIONS) {
    const fr = n.result[NEIGHBOUR_CONTRACT.options[o] as string];
    if (answers[o] === undefined || !fr || 'bad' in fr) continue;
    const c: CardCounts = { cards_dropped: 0, lines_dropped: 0, dates_dropped: 0 };
    const cards = fr.cards.flatMap((x) => { const k = projectCard(x, n.today, c); if (k === null) c.cards_dropped += 1; return k === null ? [] : [k]; });
    const label = optionLabel(o);
    const v = label === '' ? null : validProjects({ region: fillText(CARD_TEXT.region, { label }), cards }, PAGE_TEXT);
    c.cards_dropped += cards.length - (v?.cards.length ?? 0);
    counts[o] = c;
    if (v) projects[o] = v;
  }
  return { projects, counts };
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
/** A number formatted by a binding's page rule (its unit half for a unit part), or undefined when there is no number or the rule gives no text. */
const numberText = (b: Binding, n: number | null): string | undefined => {
  if (n === null) return undefined;
  const f = formatPageRule(b.rule, n, SQFT_PER_M2, M_TO_FT);
  const text = f ? (b.unitPart ? f.unit : f.value) : undefined;
  return typeof text === 'string' && text !== '' ? text : undefined;
};
/** task-586 (MF-171; plan Design 1, ruling E1): the text a catalogue binding shows for one stored row: the confidence word of a text rule, else the number
 *  by the page rule; undefined for null or empty. It takes only a computed row of a shown option: the gates (the shown set, computed, the lot-measure skip)
 *  stay with the caller. The value loop and the other roof form's size values both call it. */
const catalogueText = (b: Binding, r: StoredRow): string | undefined => {
  if (isTextRule(b.rule)) {
    const t = formatTextRule(b.rule, weakestConfidence(r));
    return t === null || t === '' ? undefined : t;
  }
  return numberText(b, num(r.value));
};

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
  // task-97 (PLAN-97-v4 section 2.2): any owner entry (the lot size or the house details) or its revert moves the stamp; prior text: The owner lot-size entry changed ...
  input: 'The owner entry changed after these numbers were computed: the newer entry is not in them.',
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

/** task-520 (MF-125): the one stored by-law results row of a class and target ("<structure>.<target>"), from the view the contract names for it (the roof
 *  form for an option-view target); undefined when there is none. Pure. */
export function bylawRowOf(rows: readonly BylawResultRow[] | undefined, cls: string, member: string, roof: string | null): BylawResultRow | undefined {
  const t = BYLAW_CONTRACT.targets[member];
  if (!t || !rows) return undefined;
  const [structure, target] = member.split('.');
  const option = t.view === 'option' ? roof : null;
  if (t.view === 'option' && option === null) return undefined;
  return rows.find((r) => r.class === cls && r.structure === structure && r.target === target && (r.option ?? null) === option);
}

/** task-520 (MF-125): the value words of the list, resolved from the contract's content keys (FE-05: page texts the server fills). */
const BYLAW_VALUE_TEXTS = Object.fromEntries(Object.entries(BYLAW_CONTRACT.values ?? {}).map(([k, key]) => [k, String(PAGE_TEXT[key] ?? '')])) as unknown as BylawValueTexts;
for (const [k, v] of Object.entries(BYLAW_VALUE_TEXTS)) if (v === '') throw new Error(`MF-125: the by-law value text ${k} has no page text`);
/** task-520: the option sections whose size sheet carries the list (a bylaws part), with their class and roof form, in table order. */
const BYLAW_OPTIONS: ReadonlyArray<{ id: string; cls: string; roof: string | null }> = Object.freeze(BINDINGS
  .filter((b) => b.source.kind === 'bylaw_results' && b.source.member === BYLAW_CONTRACT.list_member && b.building_type !== null)
  .map((b) => ({ id: b.section, cls: b.building_type as string, roof: b.roof ?? null })));
/** The words of a yes-no overlay flag: null (the lot not enriched) reads Not yet evaluated and the row stays (fe.39). */
const flagWord = (v: unknown, yes: string, no: string): string => (v === true ? yes : v === false ? no : BYLAW_VALUE_TEXTS.not_evaluated);
/**
 * task-520 (pure, total): the By-laws that apply rows of one option from the lot's stored by-law rows, every target of the contract in its order, each from
 * the one view the contract names (the option's roof form for an option-view target): its label, its clause (the stored evidence_ref, or the empty string)
 * and its value words (bylawValueText); a row on a gated lot reads Not yet evaluated; a row the value refuses is left out. Then the three overlay rows from
 * the lot fields (RR-1076: no exception number, no exception row; a null ravine or heritage flag reads Not yet evaluated). No stored by-law row: no list.
 * The rows are checked by validBylaws, the check buildPage runs, so the list sent is the list drawn.
 */
export function bylawRowsOf(rows: readonly BylawResultRow[] | undefined, cls: string, roof: string | null, lot: LotFacts): BylawRow[] {
  const out: BylawRow[] = [];
  for (const [member, t] of Object.entries(BYLAW_CONTRACT.targets)) {
    if (!t.cat || !t.label || !t.unit) continue;
    const r = bylawRowOf(rows, cls, member, roof);
    if (!r) continue;
    const label = String(PAGE_TEXT[t.label] ?? '');
    const value = r.lot_gate ? BYLAW_VALUE_TEXTS.not_evaluated : bylawValueText(r, t.unit, t.form, BYLAW_VALUE_TEXTS, SQFT_PER_M2, M_TO_FT);
    if (label === '' || value === null) continue;
    out.push({ cat: t.cat, label, clause: typeof r.evidence_ref === 'string' ? r.evidence_ref.trim() : '', value });
  }
  if (out.length === 0) return [];
  for (const o of BYLAW_CONTRACT.overlays ?? []) {
    const v = lot.columns[o.column];
    const label = String(PAGE_TEXT[o.label] ?? '');
    if (o.id === 'exception') {
      const number = typeof v === 'string' || typeof v === 'number' ? String(v).trim() : '';
      if (number === '') continue;
      out.push({ cat: 'overlays', label: fillText(label, { number }), clause: fillText(o.clause_form ?? '', { number }), value: String(PAGE_TEXT[o.value ?? ''] ?? '') });
      continue;
    }
    out.push({ cat: 'overlays', label, clause: '', value: flagWord(v, String(PAGE_TEXT[o.yes ?? ''] ?? ''), String(PAGE_TEXT[o.no ?? ''] ?? '')) });
  }
  return validBylaws(out) ?? [];
}

/** One lot: stored rows -> the v21 page response and the admin lineage. Pure: no I/O, no clock. */
export function projectStoredPage(input: ProjectInput): { response: PageResponse; lineage: Lineage; picture_facts: Record<string, PictureFacts> } {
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
    // task-138 (MF-141; PLAN-138-v2 section 3.3; RR-1228): a renovation option reads the stored row of its own size field in place of the permitted row, and
    // computed plays the part permitted plays; with no such row (no house details entered) it is hidden whatever the lot's gate.
    const reno = RENOVATION_TYPES.has(o.building_type);
    const own = reno ? sizeFieldOf(o.id) : null;
    const status = (reno ? (own === null ? undefined : rowOf(o.building_type, own)) : rowOf(o.building_type, PERMITTED_FIELD))?.status ?? null;
    let shownAs: 'shown' | 'hidden' | 'not_evaluated' = 'not_evaluated';
    if (reno && status === null) shownAs = 'hidden';
    else if (!gated && status !== null && HIDDEN_STATES.includes(status)) shownAs = 'hidden';
    else if (!gated && status === (reno ? COMPUTED : PERMITTED)) shownAs = 'shown';
    // task-132 (MF-119): a below-floor houseplex stores its headline row in a hidden state (no word); the option is hidden whole by the same path.
    const headlineStatus = HEADLINE_PAIRING && FLOOR_TYPES.has(o.building_type) ? rowOf(o.building_type, HEADLINE_PAIRING.row)?.status ?? null : null;
    if (shownAs === 'shown' && headlineStatus !== null && HIDDEN_STATES.includes(headlineStatus)) shownAs = 'hidden';
    if (implausible && shownAs === 'shown') shownAs = 'not_evaluated'; // task-74: gated, then hidden (stays hidden, default i), then the lot-size rule
    // task-554 (MF-142, FE-72; PLAN-554-v4 section 3.11; RR-1025): a renovation option the lines above leave shown reads not evaluated when the stored row of
    // the field its <option>.side.height part binds is not_applicable with a no-Back word (its size row is computed 0 then, so the size rule alone shows
    // 0 sq ft); its reason is that word. An absent height row or any other status or word leaves the option as it is.
    let noBack: string | null = null;
    if (reno && shownAs === 'shown') {
      const hf = boundFieldOf(o.id, 'side.height');
      const h = hf === null ? undefined : rowOf(o.building_type, hf);
      if (h && h.status === 'not_applicable' && typeof h.reason === 'string' && NO_BACK_REASONS.has(h.reason)) { shownAs = 'not_evaluated'; noBack = h.reason; }
    }
    if (shownAs === 'hidden') hidden.push(o.id);
    if (shownAs === 'not_evaluated') notEvaluated.push(o.id);
    if (shownAs === 'shown') shownPermitted.add(o.id);
    const reason = shownAs !== 'not_evaluated' ? null : implausible ? LOT_SIZE_IMPLAUSIBLE : noEngineRows ? NOT_IN_ENGINE_POPULATION : noBack; // RR-0612 2b: lot size wins
    options[o.id] = { building_type: o.building_type, stored_status: status, shown_as: shownAs, reason };
  }
  // task-560 (MF-148, plan 3.4; RR-1262, RR-1270 item 4, RR-1301): every option not in ready is hidden, after the record's own hidden ids, in table order;
  // it leaves not_evaluated and the shown set, so no id sits in two lists. o5, o6 and o8 have no lineage entry and get none; a scenario option
  // outside ready would keep its lineage entry, marked hidden. Stored records are not rewritten: the rule applies at every read and compute.
  for (const id of ALL_OPTION_IDS) {
    if (READY_IDS.has(id) || hidden.includes(id)) continue;
    hidden.push(id);
    const at = notEvaluated.indexOf(id);
    if (at >= 0) notEvaluated.splice(at, 1);
    shownPermitted.delete(id);
    const entry = options[id];
    if (entry) options[id] = { ...entry, shown_as: 'hidden', reason: null };
  }

  // task-132 (MF-119): the roof arm of each roof option, read once from the stored headline word (none and plain when the option is not shown).
  const roofArms: Record<string, RoofArm> = Object.fromEntries(ROOF_OPTIONS.map((id) => {
    const bt = OPTIONS.find((x) => x.id === id)?.building_type;
    return [id, bt !== undefined && shownPermitted.has(id) ? roofArmOf(stored, bt, HEADLINE_PAIRING) : ROOF_NONE];
  }));
  /** The roof form a binding reads: the title arm's roof for a roof option (null when plain), else the binding's own scenario roof. */
  const roofFor = (section: string, own: string | null): string | null => (ROOF_OPTIONS.includes(section) ? roofArms[section]?.roof ?? null : own);
  const values: Record<string, string> = {};
  const answers = neighbourAnswers(input.neighbours);
  for (const b of BINDINGS) {
    if (b.source.kind === 'coa_neighbours') {
      // task-519 (MF-122): the member projects never takes a value (its cards travel under response.projects).
      if (b.source.member !== 'answer') continue;
      // task-506: the server-written answer of a family option; no answer sends no value, and the flag pair shows Not yet available instead.
      const a = answers[b.section];
      if (a !== undefined) values[b.key] = a;
      continue;
    }
    if (b.source.kind === 'bylaw_results') {
      // task-520 C2: the list member never takes a value (its rows travel under response.bylaws).
      if (b.source.member === BYLAW_CONTRACT.list_member) continue;
      // task-520 (MF-125, FE-68; RR-0705 item 1, RR-0706): the by-law's required value of a shown option, from the one row of its class (and, for an
      // option-view target, its roof form): an applies row with a number, formatted by the part's length rule. No row, a gated lot, a row that does not
      // apply or carries no number, or an option not shown sends no value: the page shows the dash, as Rear and Front show it.
      if (b.building_type === null || !shownPermitted.has(b.section)) continue;
      const r = bylawRowOf(input.bylaws, b.building_type, b.source.member, roofFor(b.section, b.roof ?? null));
      if (!r || r.lot_gate || r.status !== 'applies' || r.value_kind !== 'number') continue;
      const n = num(r.value);
      const f = n === null ? null : formatPageRule(b.rule, n, SQFT_PER_M2, M_TO_FT);
      const text = f ? (b.unitPart ? f.unit : f.value) : undefined;
      if (typeof text === 'string' && text !== '') values[b.key] = text;
      continue;
    }
    if (b.source.kind === 'user_input') continue; // D-46: never a value; named in lineage.user_inputs_not_evaluated
    if (implausible && b.source.kind === 'parcels' && LOT_MEASURE_COLUMNS.includes(b.source.column)) continue; // task-74, RR-0612 2a: no lot size number either (task-484: nor frontage and depth)
    if (b.rule === 'reason_text') {
      // Spec 78 6.6 rule 5: a not-evaluated option shows its stored reason in See details (the ruled status text), never on the face.
      // task-138 (MF-141; PLAN-138-v2 section 3.3): the part stays on field permitted (the load guard above); a renovation option reads the stored row of its
      // own size field (a renovation type stores no permitted row).
      const reasonField = b.building_type !== null && RENOVATION_TYPES.has(b.building_type) ? sizeFieldOf(b.section) ?? b.field : b.field;
      const r = b.building_type !== null && options[b.section]?.shown_as === 'not_evaluated' ? rowOf(b.building_type, reasonField) : undefined;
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
    // task-586 (MF-171; plan Design 1): the catalogue text and number branches are catalogueText (same output); the parcels branches stay here.
    if (b.source.kind === 'parcels') {
      const raw = lot.columns[b.source.column];
      if (isTextRule(b.rule)) {
        const t = formatTextRule(b.rule, raw);
        if (t !== null) values[b.key] = t;
        continue;
      }
      const text = numberText(b, num(raw));
      if (text !== undefined) values[b.key] = text;
      continue;
    }
    const r = b.building_type !== null && shownPermitted.has(b.section) ? rowOf(b.building_type, b.source.field_id) : undefined;
    const text = r && r.status === COMPUTED ? catalogueText(b, r) : undefined;
    if (text !== undefined) values[b.key] = text;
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
  // task-519 (MF-122; fe.41): the strip flag of Options 1 to 4, a total function of the cards actually sent: true only when the answer is read and the
  // validated card list of the option holds 1 or more cards. Nothing is stored.
  const nbr = neighbourProjects(input.neighbours, answers);
  for (const o of CARD_OPTIONS) flags[`nbr_cards_${o}`] = answers[o] !== undefined && (nbr.projects[o]?.cards.length ?? 0) > 0;
  // task-522 (MF-127; fe.41): the Front yard "(estimated)" flag of Options 1 and 2, a total function of the sent values: true only when the option's
  // Front yard value is sent (a null value sends no key, so a dash row gives false). Nothing is stored (Not in scope: a stored flag for a later card).
  for (const o of YARD_OPTIONS) flags[`yard_${o}`] = typeof values[`${o}.row.front`] === 'string' && values[`${o}.row.front`] !== '';
  // task-554 (MF-142; PLAN-554-v4 section 3.6; RR-1022 Q2, assumption shown): the Addition row "(estimated)" flag of the size sheet (est_<o>: Addition Back
  // only), a total function of the sent Addition value and the stored word: true only when <o>.row.addition is sent and the row of the field it binds carries
  // the engine's assumed-depth word. Nothing is stored. Footprint and Rear carry the same word and are not marked (plan ruling 3).
  for (const o of EST_OPTIONS) {
    const sentAdd = typeof values[`${o}.row.addition`] === 'string' && values[`${o}.row.addition`] !== '';
    const bt = OPTIONS.find((x) => x.id === o)?.building_type;
    const af = boundFieldOf(o, 'row.addition');
    const r = sentAdd && bt !== undefined && af !== null ? rowOf(bt, af) : undefined;
    flags[`est_${o}`] = Array.isArray(r?.flags) && (r?.flags ?? []).includes(DEPTH_ASSUMED);
  }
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
  // task-132 (MF-119; RR-0627, RR-0741 (a), RR-1170 (1a)): the roof and title flags of Options 3 and 4, read at response time from the stored headline word.
  Object.assign(flags, roofFlags(stored, HEADLINE_PAIRING, shownPermitted));
  // task-556 (MF-144, PLAN-556-v5 section 3.2): the two house-details flags, false with no house input (the admin preview, the Tracked Lots list).
  const house = input.house === undefined ? null : houseDetailsPageFlags(input.house.owner, input.house.enabled);
  flags.house_details_open = house?.house_details_open === true;
  flags.house_details_entered = house?.house_details_entered === true;
  // task-557 (MF-145, PLAN-557-v2 section 2.3; RR-1326, RR-1327 item 2): the server knows a lot is vacant only from a stored empty_lot; a lot with no owner
  // rows is not known to be vacant. The lock reads the house_details_entered flag just set (RR-1254).
  const vacant = input.house?.owner?.empty_lot === true;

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
    projects: nbr.counts,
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
  const response: PageResponse = { page: String((reportPage as unknown as { layout: string }).layout), values, hidden, not_evaluated: notEvaluated, flags };
  // task-557 (MF-145, PLAN-557-v2 section 2.4): the chip counts, always sent; never stored (the record shape does not move).
  response.counts = categoryCounts({ page: COUNTS_PAGE, hidden, not_evaluated: notEvaluated, flags, texts: PAGE_TEXT, vacant });
  if (Object.keys(nbr.projects).length) response.projects = nbr.projects;
  // task-556 (MF-144, PLAN-556-v5 sections 3.2 and 3.5): the house value, sent only while the form is open (the sides and concepts precedent).
  if (flags.house_details_open && input.house !== undefined) response.house = houseResponseOf(input.house);
  // task-520 (MF-125, FE-68; fe.41): the By-laws that apply rows of each list option, sent only when 1 or more valid rows are built; never stored.
  const lists: Record<string, BylawRow[]> = {};
  // task-132 (MF-119): a roof option's list reads the title arm's roof form; a plain title sends no list (fe.41).
  for (const o of BYLAW_OPTIONS) {
    const roof = roofFor(o.id, o.roof);
    if (ROOF_OPTIONS.includes(o.id) && roof === null) continue;
    const rs = bylawRowsOf(input.bylaws, o.cls, roof, lot);
    if (rs.length) lists[o.id] = rs;
  }
  if (Object.keys(lists).length) response.bylaws = lists;
  // task-485 (MF-130; RR-1044, RR-1045, RR-1049, RR-0632): the facts each option's main picture is chosen by. The storeys are the raw stored value of the
  // field the option's own <option>.side.storeys part binds, through the page's own gates (the option shown, the row computed), so the picture and the
  // count the page states read the same stored value. Beside the response, never in it (no response key moves).
  const storeysOf = (key: string): unknown => {
    const b = BINDINGS.find((x) => x.key === key && x.source.kind === 'catalogue');
    if (!b || b.source.kind !== 'catalogue' || b.building_type === null || !shownPermitted.has(b.section)) return null;
    const r = rowOf(b.building_type, b.source.field_id);
    return r && r.status === COMPUTED ? r.value : null;
  };
  // task-132 (MF-119): a roof option's storeys are those of the shown arm (<o>.side.storeys on the flat arm, <o>.side.storeys_pitched on the pitched arm,
  // null on roof_none) and its roof form the title arm's; every other option keeps its own storeys part and a null roof.
  const storeysOfArm = (key: string): unknown => {
    const o = key.split('.')[0] as string;
    if (!ROOF_OPTIONS.includes(o)) return storeysOf(key);
    const fit = roofArms[o]?.fit ?? 'none';
    return fit === 'flat' ? storeysOf(key) : fit === 'pitched' ? storeysOf(`${key}_pitched`) : null;
  };
  // task-556 (MF-144, PLAN-556-v5 section 3.8; RR-1039, RR-1035, RR-1049): with the house details entered, the five renovation sections o9 to o13 read the
  // entered storeys (pictures.ts renovationPictureStoreys); o7 keeps its own binding.
  const enteredStoreys = house?.house_details_entered === true ? input.house?.owner?.storeys ?? null : null;
  const pictureFacts = pictureFactsOf(lot, storeysOfArm, ALL_OPTION_IDS, (o) => (ROOF_OPTIONS.includes(o) ? roofArms[o]?.roof ?? null : null), enteredStoreys);
  // task-586 (MF-171, ROOF.FORMS; RR-1393, RR-1350; plan rulings A1, B1, K1, L1): both roof forms of each shown roof option, beside the response on its
  // picture facts (never in the response, never stored). A member exists only for an option in the shown set whose headline arm is flat or pitched and
  // whose shown form is stored; no word, two words, an unknown word and neither form stored give none (fail closed). The shown set is read, never
  // an id, so an option hidden by the ready rule has none until it is ready. Dated 2026-12-24 (RR-1398): a pitched B arm (fit none, title pitched) with the
  // flat form stored also gets one (shown none), its pitched form never stored (RR-0741 stands). Prior text: pitched B gives none.
  for (const id of ROOF_OPTIONS) {
    const forms = roofFormsFactsOf(id);
    const pf = pictureFacts[id];
    if (forms !== undefined && pf !== undefined) pictureFacts[id] = { ...pf, forms };
  }
  return { response, lineage, picture_facts: pictureFacts };

  function roofFormsFactsOf(id: string): RoofFormsFacts | undefined {
    const arm = roofArms[id];
    const bt = OPTIONS.find((x) => x.id === id)?.building_type;
    if (arm === undefined || bt === undefined || !shownPermitted.has(id) || (arm.fit === 'none' && arm.title !== 'pitched')) return undefined;
    const headField = sizeFieldOf(id);
    const unitFields = sharedUnitFields(id);
    const computedRow = (field: string | null): StoredRow | undefined => {
      const r = field === null || bt === undefined ? undefined : rowOf(bt, field);
      return r && r.status === COMPUTED ? r : undefined;
    };
    const formOf = (form: RoofFormName): FormFacts => {
      const sizeRow = computedRow(formSizeField(form));
      const stored = sizeRow !== undefined && computedRow(boundFieldOf(id, `row.footprint${FORM_SUFFIX[form]}`)) !== undefined;
      const values: Record<string, string> = {};
      const drop: string[] = [];
      for (const b of BINDINGS) {
        if (b.section !== id) continue;
        if (b.source.kind === 'bylaw_results') { if (b.source.member !== BYLAW_CONTRACT.list_member) drop.push(b.key); continue; }
        if (b.source.kind !== 'catalogue') continue;
        if (unitFields.includes(b.source.field_id)) { drop.push(b.key); continue; }
        if (headField === null || b.source.field_id !== headField) continue;
        const text = sizeRow === undefined ? undefined : catalogueText(b, sizeRow);
        if (text === undefined) drop.push(b.key);
        else values[b.key] = text;
      }
      const flags: Record<string, boolean> = { [`most_space_${id}`]: false };
      for (const fit of ['flat', 'pitched', 'none'] as const) flags[`roof_${fit}_${id}`] = fit === form;
      for (const title of ['flat', 'pitched', 'plain'] as const) flags[`title_${title}_${id}`] = title === form;
      const n = num(storeysOf(`${id}.side.storeys${FORM_SUFFIX[form]}`));
      return { stored, roof: FORM_ROOF[form] ?? null, storeys: n !== null && Number.isInteger(n) ? n : null, values, drop, flags };
    };
    const title: RoofFormName = arm.title === 'flat' ? 'flat' : 'pitched';
    const pitched = formOf('pitched');
    const forms: RoofFormsFacts = { shown: arm.fit, title, flat: formOf('flat'), pitched: arm.fit === 'none' ? { ...pitched, stored: false } : pitched };
    return (forms.shown === 'none' ? forms.flat.stored : forms[forms.shown].stored) ? forms : undefined;
  }
}
