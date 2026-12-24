// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md §6.5 (dated note 2026-12-10, task-485) and 11a.7 (MF-38: one image per option);
//            Spec 135 FE-42 (dated note 2026-12-09, items (1), (4), (5)); docs/specs/00-architecture/114_rls_policy_catalog.md §6 (dated note 2026-12-10).
//
// task-485 (MF-130), the customer picture read (PLAN-485-v8 §3). Each option's main picture is the picture tuner's own still of a row the operator
// saved (RR-0985), filed by picture place (option, house type, roof form; RR-0991) and chosen by corner lot, then the storeys of the option's best-fit
// max build, the count the option states (RR-1044, RR-1045, RR-1049, RR-0632), in the phone and the desktop framing separately (RR-0986 (3)). A best fit
// below the lowest declared set takes the lowest and one above the highest takes the highest (RR-1047 item 2, RR-1071 item 1): comparisons only.
// One read of the stored rows, the choice through select.ts, one batch of short-lived signed links (RR-0923 (a)), all under one deadline
// (media_storage_timeout_ms). Pictures never fail the page (fe.54): an ImageSelectError empties that option, any other failure gives {}; each is logged
// by stage, counts and ids, never a URL.
// Dated 2026-12-22 (task-569, MF-157, PLAN-569-v3 section 3.4; RR-1268, RR-1286 item 4): the concept selection of chooseConcepts is extracted into
// pickConcepts (it throws on a read failure; chooseConcepts keeps its try/catch, logs report_concepts_read and gives no concepts, as before), and
// servedConceptIds gives the asset ids the report would select per option from one read of the concept role, before any signing: the tracked PATCH's
// served-concept check. Signing and whether the option is shown are not checked there (a selected but unsigned concept is accepted).
import cfg from '../../../scripts/surfaces/_schema/report-images.json';
import labelsCfg from '../../../scripts/surfaces/_schema/report-side-labels.json';
import pageTable from '../../../scripts/surfaces/_schema/report-page.json';
import { readMediaLimits } from '@/lib/media/contract';
import { logError, logWarn } from '@/lib/logger';
import { ImageSelectError, selectConcepts, selectImage, type ImageRef, type ImageRole, type ImageSet, type LotEdges } from '@/lib/surfaces/report-images/select';
import type { RoofFormsFacts } from './project';
import { MAX_BLUEPRINTS, type BlueprintView, type ConceptView, type SideLabel, type SideLabels, type SideView, type ViewImage } from '@/lib/surfaces/report/core';

const TAG = '[report-pictures]';

/** The facts one option's main picture is chosen by. roof is the stored headline roof word (o3, o4, o8), null until task-132 and task-186 bind it. */
/** task-574 (MF-161): + lane (abuts_laneway drawn: only a stored true) and entered (the raw entered house storeys for the renovation sections o7 and o9 to o13,
 *  null otherwise); corner is drawn the same way (RR-1040: an unknown corner reads interior), so it is a boolean from pictureFactsOf. */
/** task-586 (MF-171, ROOF.FORMS; plan Design 2, ruling C1; RR-1398 adds pitched B): + forms, both roof forms of a shown Option 3 or 4 (project.ts), present only where a member
 *  exists; the picture read never reads it (readAndSign, keyOf and sideOf are unchanged). */
export interface PictureFacts { corner: boolean | null; lane: boolean; entered: number | null; storeys: number | null; frontage_m: number | null; lot_size_m2: number | null; roof: string | null; forms?: RoofFormsFacts }
/**
 * task-574 (MF-161, ADOPT.LOTSET; RR-1346 answers 6 and 7, RR-1040): the lot facts every drawing reads, from the stamped parcels columns (is_corner_lot and
 * abuts_laneway, each nulled by the SQL CASE where centreline_dataset_version_when_enriched is NULL: read-stored.ts PARCEL_SQL, what-we-checked.ts LOT_SQL).
 * null means no centreline stamp; false includes the lots the centreline step matched to no road (the enrich step writes COALESCE(.., false)).
 */
export interface LotFacts { corner: boolean | null; lane: boolean | null }
/** The lot facts of already stamped columns: each flag a boolean or null (anything else reads null). Pure; it carries no stamp itself. */
export function lotFactsOf(columns: Record<string, unknown>): LotFacts {
  const flag = (v: unknown): boolean | null => (typeof v === 'boolean' ? v : null);
  return { corner: flag(columns.is_corner_lot), lane: flag(columns.abuts_laneway) };
}
/** What a drawing draws (RR-1040 "if no corner lot designation or unknow - run the interior lot"; RR-1346 answer 6: no lane where the flag is false or
 *  unknown): only a stored true draws the corner or the lane. */
export function drawLot(facts: LotFacts): { corner: boolean; lane: boolean } {
  return { corner: facts.corner === true, lane: facts.lane === true };
}
/** paths, the link lifetime in seconds and the time limit in ms -> one signed link per path, null where it could not be signed. */
export type Signer = (paths: string[], ttlSeconds: number, timeoutMs: number) => Promise<Array<string | null>>;
export interface PictureOpts { caption: string; labelOf: (option: string) => string; now: () => number }
interface Queryable { query: (sql: string, params?: unknown[]) => Promise<{ rows: unknown[] }> }
interface PictureKey { key: string; option: string; form?: string | null; pick: string | null; view?: string; side_row?: string }

/** The declared storey sets (report-images.json storey_sets), lowest to highest. */
export const STOREY_SETS: readonly number[] = Object.freeze([...(cfg.storey_sets as number[])].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)));
/** task-574 (MF-161, ADOPT.LOTSET): the page table's scene_facts member (report-page.json; fe.47 tunables as data): the fixed roof forms, the options whose
 *  roof is the stored word, the renovation minimum, the rounding and the Expand Envelope plus-one. The storeys bounds are not repeated there: the new-build
 *  bounds are the ends of STOREY_SETS, the renovation maximum BASE_STOREYS_MAX. */
interface SceneFactsTable { keys: string[]; fallback: string; forms: Record<string, string>; roof_flip: string[]; renovation_min: number; round: string; expand: { option: string; plus: number } }
const SCENE_FACTS = (pageTable as unknown as { scene_facts: SceneFactsTable }).scene_facts;
// task-525 (MF-135; plan C7 (b)): a key with view side is a From the side picture place; it is never a main key (mainKeyOf reads only keys with no view).
const KEYS = (cfg.picture_keys as PictureKey[]).filter((k) => k.view === undefined);
const SIDE_VIEW = 'side';
const SIDE_KEYS = (cfg.picture_keys as PictureKey[]).filter((k) => k.view === SIDE_VIEW);

/** The nearest declared set: below the lowest -> the lowest, above the highest -> the highest, otherwise unchanged; null stays null. */
export function clampStoreys(n: number | null): number | null {
  if (n === null) return null;
  const lo = STOREY_SETS[0] as number;
  const hi = STOREY_SETS[STOREY_SETS.length - 1] as number;
  if (n < lo) return lo;
  if (n > hi) return hi;
  return n;
}

const numOrNull = (v: unknown): number | null => {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};
/** A whole count, else null (the page's int rule prints nothing for a non-whole or non-finite value). */
const wholeOrNull = (v: unknown): number | null => {
  const n = numOrNull(v);
  return n !== null && Number.isInteger(n) ? n : null;
};

/**
 * The picture facts of every option section (pure). valueOf(<option>.side.storeys) is the raw stored value of the field that option's storeys part
 * binds, read through the page's own gates (the option shown, the row computed), else null; corner is parcels.is_corner_lot as read.
 * task-132 (MF-119; RR-0627, RR-0746): roofOf gives an option's roof form, the roof the producer reads from the stored headline word through the
 * catalogue pairing key (Options 3 and 4), else null; it defaults to null for every option (prior form: roof was null for every option).
 */
export function pictureFactsOf(lot: { columns: Record<string, unknown> }, valueOf: (key: string) => unknown, optionIds: readonly string[], roofOf: (option: string) => string | null = () => null, houseStoreys: number | null = null): Record<string, PictureFacts> {
  // task-574 (MF-161; RR-1040, RR-1346 answers 6 and 7): corner and lane through the one resolver: a stored true draws, null or anything else reads false.
  // Prior form: corner = the column when boolean, else null (a null corner then matched no corner rule, select.ts:104).
  const { corner, lane } = drawLot(lotFactsOf(lot.columns));
  const frontage = numOrNull(lot.columns.frontage_m);
  const size = numOrNull(lot.columns.lot_size_sqm);
  return Object.fromEntries(optionIds.map((o) => [o, { corner, lane, entered: RENOVATION_OPTIONS.includes(o) ? houseStoreys : null, storeys: ENTERED_STOREYS_OPTIONS.includes(o) ? renovationPictureStoreys(o, houseStoreys) : wholeOrNull(valueOf(`${o}.side.storeys`)), frontage_m: frontage, lot_size_m2: size, roof: roofOf(o) }]));
}

/** task-556 (MF-144, PLAN-556-v5 section 3.8): the renovation sections whose picture reads the entered house storeys (o7 keeps reno_back_storeys). */
const ENTERED_STOREYS_OPTIONS: readonly string[] = ['o9', 'o10', 'o11', 'o12', 'o13'];
/** task-574 (MF-161; fe.71): the renovation sections, whose scene reads the entered house storeys (o7 Addition Back included, RR-1346 answer 4; its saved
 *  picture keeps reno_back_storeys, the named exception). C8 (GROUNDER-STATION-9): read from the page table, the option sections whose scenario is a
 *  renovation one (o7 and o9 to o13), so no option literal is added (the option-literal scan, MF-148). Prior: the literal list ['o7', ...]. */
const RENOVATION_OPTIONS: readonly string[] = Object.freeze(
  (pageTable as unknown as { sections: { kind: string; id: string; scenario?: string }[] }).sections
    .filter((x) => x.kind === 'option' && typeof x.scenario === 'string' && x.scenario.startsWith('renovation'))
    .map((x) => x.id),
);
/** task-556: Expand Envelope, one storey more than the house (RR-1035). */
const EXPAND_OPTION = SCENE_FACTS.expand.option;
/** task-556: the base pictures take the 3-storey version for 3 storeys or more for now (RR-1039, pending the operator; one below the highest declared set,
 *  which Expand Envelope keeps). */
const BASE_STOREYS_MAX = STOREY_SETS[STOREY_SETS.length - 2] as number;
/**
 * task-556 (MF-144, PLAN-556-v5 section 3.8; RR-1039 "round up to the next whole storey", RR-1035, RR-1049): the picture storeys of o9 to o13 from the
 * entered storeys: o9, o11, o12 and o13 the entered storeys rounded up (at most the 3-storey base for now), o10 that number plus 1, each to the nearest
 * declared set. No entered storeys: null (no picture fact, as before the house details). Never through wholeOrNull (a half storey is a real entry).
 */
export function renovationPictureStoreys(option: string, entered: number | null): number | null {
  if (entered === null || !Number.isFinite(entered)) return null;
  const up = Math.ceil(entered);
  return clampStoreys(option === EXPAND_OPTION ? up + SCENE_FACTS.expand.plus : Math.min(up, BASE_STOREYS_MAX));
}

/** One option's scene facts (card 575 draws from them; RR-1348 item 2: a null storeys or roof keeps the saved picture). */
export interface SceneFact { corner: boolean; lane: boolean; storeys: number | null; roof: string | null }
const positiveOrNull = (v: unknown): number | null => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : null);
/** task-574 (RR-1344 "Beyond 4 stories always gets the 4 storey picture"): a new build's scene storeys, the nearest declared set (2 to 4); null for null,
 *  0, a negative or a non-finite value. */
export function newBuildStoreys(raw: unknown): number | null {
  const n = positiveOrNull(raw);
  return n === null ? null : clampStoreys(n);
}
/** task-574 (RR-1344, RR-1039 "round up to the next whole storey"): the renovation loader's and scenes' storeys from the entered house storeys: rounded up,
 *  at least the renovation minimum, at most BASE_STOREYS_MAX (the mock's storeysPick, M:6450, for every positive entry); null for no positive entry. */
export function renoLoaderStoreys(entered: unknown): number | null {
  const n = positiveOrNull(entered);
  return n === null ? null : Math.min(Math.max(Math.ceil(n), SCENE_FACTS.renovation_min), BASE_STOREYS_MAX);
}
/** task-574 (MF-161, A14): per option, the drawn corner and lane, the scene storeys (new builds newBuildStoreys of the side storeys, the renovations
 *  renoLoaderStoreys of the entered storeys; o10's extra storey is drawn by the engine, RR-1035) and the roof form (a fixed form, the stored word, or null). */
export function sceneFactsOf(facts: Record<string, PictureFacts>): Record<string, SceneFact> {
  return Object.fromEntries(Object.entries(facts).map(([o, f]) => {
    const reno = RENOVATION_OPTIONS.includes(o);
    const roof = reno ? null : SCENE_FACTS.forms[o] ?? (SCENE_FACTS.roof_flip.includes(o) ? f.roof : null);
    return [o, { corner: f.corner === true, lane: f.lane === true, storeys: reno ? renoLoaderStoreys(f.entered) : newBuildStoreys(f.storeys), roof }];
  }));
}

/**
 * The picture place an option reads: a fixed key (o1, o2, and each renovation section: o7 Addition Back and o9 to o13, task-138), the key of its roof form
 * (o3, o4, o8; a null or unknown roof reads none) and none for a suite place until task-135 binds the suite storeys. Only keys of the option itself.
 * task-138 (MF-141, dated 2026-12-20; RR-1049, RR-1163): prior text "a fixed key (o1, o2, o7's addition) ... and never a renovation scenario (task-138)".
 */
const keyIn = (keys: PictureKey[], option: string, facts: PictureFacts): string | null => {
  const own = keys.filter((k) => k.option === option);
  const fixed = own.find((k) => k.pick === 'fixed');
  if (fixed) return fixed.key;
  if (own.some((k) => k.pick === 'roof')) return own.find((k) => k.pick === 'roof' && facts.roof !== null && k.form === facts.roof)?.key ?? null;
  return null;
};
export function mainKeyOf(option: string, facts: PictureFacts): string | null {
  return keyIn(KEYS, option, facts);
}
/** task-138 (MF-141; PLAN-138-v2 section 3.5, T12): the label a picture carries: the option's label page text, else its title page text (a renovation option
 *  has no label), else the empty string. Pure and total: it never throws, so one option with neither text drops only its own picture (core.ts refuses an
 *  empty label) and never every picture of the lot. */
export function pictureLabelOf(option: string, texts: Readonly<Record<string, unknown>>): string {
  for (const k of [`option.${option}.label`, `option.${option}.title`]) { const t = texts[k]; if (typeof t === 'string' && t !== '') return t; }
  return '';
}
/** task-525 (MF-135; plan C7 (b)): the From the side picture place an option reads, by the same picks over the keys with view side only (o3 and o4 none
 *  until task-132 binds the roof, o5 none until task-135 binds the suite storeys). */
export function sideKeyOf(option: string, facts: PictureFacts): string | null {
  return keyIn(SIDE_KEYS, option, facts);
}

/** The one read: the main and concept rows of the report pictures under the keys the options name, in key, role and position order
 *  (media_assets_report_order). task-525 (MF-135; plan C2 (a)): + role in the select and role = ANY($2) (PICTURE_ROLES); prior: role = 'main' only,
 *  ORDER BY scenario_key, position. */
export const PICTURES_SQL = `SELECT asset_id, scenario_key, role, rule, position, alt, path FROM media_assets WHERE kind = 'report_image' AND role = ANY($2::text[]) AND scenario_key = ANY($1::text[]) ORDER BY scenario_key, role, position`;
/** The roles the one read takes: the main picture and the concept gallery (migration 341 roles; a blueprint is its own kind). */
export const PICTURE_ROLES: readonly string[] = Object.freeze(['main', 'concept']);
/** task-525: the five lot-size band edges by key name (report-images.json bands.lot_size.edges; logic_variables rows of migration 341). */
export const CONCEPT_EDGES_SQL = `SELECT variable_key, variable_value FROM logic_variables WHERE variable_key = ANY($1::text[])`;
/** task-525: the blueprints of the chosen concepts, in concept and position order (media_assets_blueprint_order; positions 1 to 5, migration 341). */
export const BLUEPRINTS_SQL = `SELECT asset_id, concept_asset_id, position, alt, path FROM media_assets WHERE kind = 'blueprint' AND concept_asset_id = ANY($1::uuid[]) ORDER BY concept_asset_id, position`;

interface MediaRow { asset_id: string; scenario_key: string; role?: string; rule: Record<string, unknown> | null; position: number; alt: string; path: string }
interface BlueprintRow { asset_id: string; concept_asset_id: string; position: number; alt: string; path: string }

/** Rows of one key grouped into sets by role and rule (a null rule is the place's default); each set carries its rows' role (task-525: a concept row
 *  never joins a main set). A row with no role read is a main row. */
const setsOf = (rows: MediaRow[]): ImageSet[] => {
  const by = new Map<string, ImageSet>();
  for (const r of rows) {
    const role: ImageRole = r.role === 'concept' ? 'concept' : 'main';
    const id = role + (r.rule === null ? 'null' : JSON.stringify(Object.keys(r.rule).sort().map((k) => [k, (r.rule as Record<string, unknown>)[k]])));
    const set = by.get(id) ?? { rule: r.rule, images: [], role };
    set.images.push({ asset_id: r.asset_id, alt: r.alt, position: Number(r.position) });
    by.set(id, set);
  }
  return [...by.values()];
};

class PicturesDeadline extends Error { constructor() { super('report pictures deadline'); this.name = 'PicturesDeadline'; } }

interface Chosen { option: string; phone: { asset_id: string; alt: string } | null; desktop: { asset_id: string; alt: string } | null }

/** What one read gives: the main pictures, the concept galleries and (task-525 C7) the From the side pictures, by option section id. */
export interface PictureSet { images: Record<string, ViewImage>; concepts: Record<string, ConceptView[]>; sides: Record<string, SideView> }
// task-525 (MF-135 C7, the label commit; plan C7 (c); RR-1081 item 3; RR-1013): the saved label places of a side picture (report-side-labels.json), sent as strings.
type PlaceRow = { shown: boolean; across: string; down: string; line?: { from: { across: string; down: string }; to: { across: string; down: string } }; side?: string };
type LabelRow = { side: string; building: string; roof: string; storeys: number; labels: Partial<Record<'storeys' | 'height' | 'wall', PlaceRow>> };
const LABELS = labelsCfg as unknown as { anchors: Record<string, string>; keys: Record<string, { side: string; building: string; roof: string }>; rows: LabelRow[] };
/** The shown labels of the side picture under key at the chosen storeys set (the label row of that key's side, building and roof form): each label's place,
 *  its anchor and its leader line as strings; a label the saved row switches off is not sent; a key with no named rows (Option 5 until task-135) sends none. */
export function sideLabelsOf(key: string, storeys: number | null): SideLabels | null {
  const k = LABELS.keys[key];
  const row = k === undefined ? undefined : LABELS.rows.find((r) => r.side === k.side && r.building === k.building && r.roof === k.roof && r.storeys === storeys);
  if (!row) return null;
  const out: SideLabels = {};
  for (const name of ['storeys', 'height', 'wall'] as const) {
    const p = row.labels[name];
    if (!p || !p.shown) continue;
    const anchor = name === 'wall' ? LABELS.anchors[p.side === 'left' ? 'wall_left' : 'wall_right'] : LABELS.anchors[name];
    const label: SideLabel = { across: p.across, down: p.down, anchor: String(anchor) };
    if (p.line) Object.assign(label, { from_across: p.line.from.across, from_down: p.line.from.down, to_across: p.line.to.across, to_down: p.line.to.down });
    out[name] = label;
  }
  return Object.keys(out).length ? out : null;
}
const NO_PICTURES = (): PictureSet => ({ images: {}, concepts: {}, sides: {} });
interface ChosenConcepts { byOption: Map<string, ImageRef[]>; blueprints: BlueprintRow[] }
const NO_CONCEPTS = (): ChosenConcepts => ({ byOption: new Map(), blueprints: [] });

/**
 * MF-157 (task-569): the selection part of the concept stage, extracted from chooseConcepts: the five edges read by key name, then each option's concepts
 * under its key (an ImageSelectError gives none for that option, logged as report_concepts_read). A failure of the edges statement THROWS here; the
 * report read's chooseConcepts catches it.
 */
async function pickConcepts(db: Queryable, rows: MediaRow[], facts: Record<string, PictureFacts>, keyOf: Record<string, string>): Promise<Map<string, ImageRef[]>> {
  const concepts = rows.filter((r) => r.role === 'concept');
  const byOption = new Map<string, ImageRef[]>();
  if (concepts.length === 0) return byOption;
  const edgeNames = cfg.bands.lot_size.edges as Record<string, string>;
  const edgeRows = (await db.query(CONCEPT_EDGES_SQL, [Object.values(edgeNames)])).rows as Array<{ variable_key: string; variable_value: unknown }>;
  const valueOf = new Map(edgeRows.map((r) => [r.variable_key, numOrNull(r.variable_value)]));
  const edges = Object.fromEntries(Object.entries(edgeNames).map(([k, name]) => [k, valueOf.get(name) ?? undefined])) as unknown as LotEdges;
  for (const [option, key] of Object.entries(keyOf)) {
    const f = facts[option] as PictureFacts;
    const sets = setsOf(concepts.filter((r) => r.scenario_key === key));
    if (sets.length === 0) continue;
    try {
      const chosen = selectConcepts(sets, { storeys: clampStoreys(f.storeys), corner: f.corner, frontage_m: f.frontage_m, lot_size_m2: f.lot_size_m2 }, edges, cfg);
      if (chosen.length > 0) byOption.set(option, chosen);
    } catch (err) {
      if (!(err instanceof ImageSelectError)) throw err;
      logError(TAG, new Error(`report_concepts_read ${option}: ${err.message}`), { stage: 'report_concepts_read', option, sets: sets.length });
    }
  }
  return byOption;
}

/**
 * task-525 (MF-135; plan C2 (a)): the concept stage, inside the one deadline. Each option's concept key is its main key; the facts are the main
 * picture's (corner as read, the nearest declared set, the lot size), the five edges read by key name. A failure of the edges statement or the blueprint
 * read gives no concepts for any option; an ImageSelectError (a missing or non-rising edge set, twin sets) gives none for that option. Each is logged as
 * report_concepts_read with the option keys; the main pictures are untouched.
 */
async function chooseConcepts(db: Queryable, rows: MediaRow[], facts: Record<string, PictureFacts>, keyOf: Record<string, string>): Promise<ChosenConcepts> {
  if (!rows.some((r) => r.role === 'concept')) return NO_CONCEPTS();
  try {
    const byOption = await pickConcepts(db, rows, facts, keyOf);
    const ids = [...byOption.values()].flat().map((c) => c.asset_id);
    const blueprints = ids.length === 0 ? [] : ((await db.query(BLUEPRINTS_SQL, [ids])).rows as BlueprintRow[]);
    return { byOption, blueprints };
  } catch (err) {
    logError(TAG, new Error(`report_concepts_read: ${err instanceof Error ? err.name : 'unknown'}`), { stage: 'report_concepts_read', options: Object.keys(keyOf) });
    return NO_CONCEPTS();
  }
}

/** The main (or, task-525 C7, the From the side) picture of each option named in keyOf, phone and desktop chosen separately by the one storeys selector. */
const chooseFrames = (rows: MediaRow[], facts: Record<string, PictureFacts>, keyOf: Record<string, string>): Chosen[] => {
  const chosen: Chosen[] = [];
  for (const [option, key] of Object.entries(keyOf)) {
    const f = facts[option] as PictureFacts;
    const sets = setsOf(rows.filter((r) => r.scenario_key === key && r.role !== 'concept'));
    const asked = { storeys: clampStoreys(f.storeys), corner: f.corner, frontage_m: f.frontage_m, lot_size_m2: f.lot_size_m2 };
    try {
      const phone = selectImage(sets, asked, undefined, cfg, 'phone');
      const desktop = selectImage(sets, asked, undefined, cfg, 'desktop');
      if (phone || desktop) chosen.push({ option, phone, desktop });
    } catch (err) {
      if (!(err instanceof ImageSelectError)) throw err;
      logError(TAG, new Error(`report_pictures_select ${option}: ${err.message}`), { stage: 'report_pictures_select', option, key, sets: sets.length });
    }
  }
  return chosen;
};
const framePaths = (chosen: Chosen[], pathOf: Map<string, string>): string[] =>
  chosen.flatMap((c) => [c.phone, c.desktop]).filter((x): x is { asset_id: string; alt: string } => x !== null).map((x) => pathOf.get(x.asset_id) as string);

async function readAndSign(db: Queryable, facts: Record<string, PictureFacts>, signer: Signer, opts: PictureOpts, keyOf: Record<string, string>, sideOf: Record<string, string>, ttl: number, timeoutMs: number): Promise<PictureSet> {
  // task-525 (MF-135; plan C7 (b)): the side keys are read in the same statement, after the main keys
  const keys = [...new Set([...Object.values(keyOf), ...Object.values(sideOf)])];
  const rows = (await db.query(PICTURES_SQL, [keys, PICTURE_ROLES])).rows as MediaRow[];
  const pathOf = new Map(rows.map((r) => [r.asset_id, r.path]));
  const chosen = chooseFrames(rows, facts, keyOf);
  const chosenSides = chooseFrames(rows, facts, sideOf);
  const mainPaths = framePaths(chosen, pathOf);
  const sidePaths = framePaths(chosenSides, pathOf);
  // concepts do not depend on a main picture: an option whose main box is empty still gets its concepts
  const picked = await chooseConcepts(db, rows, facts, keyOf);
  const bpOf = new Map<string, BlueprintRow[]>();
  for (const b of picked.blueprints) bpOf.set(b.concept_asset_id, [...(bpOf.get(b.concept_asset_id) ?? []), b]);
  const conceptPaths = [...picked.byOption.values()].flat().flatMap((c) => [pathOf.get(c.asset_id) as string, ...(bpOf.get(c.asset_id) ?? []).map((b) => b.path)]);
  const paths = [...mainPaths, ...sidePaths, ...conceptPaths];
  if (paths.length === 0) return NO_PICTURES();
  const links = await signer(paths, ttl, timeoutMs);
  const linkOf = new Map(paths.map((p, i) => [p, links[i] ?? null]));
  const expires_at = new Date(opts.now() + ttl * 1000).toISOString();
  const main = framesOf(chosen, pathOf, linkOf, opts, expires_at);
  const sides = framesOf(chosenSides, pathOf, linkOf, opts, expires_at);
  // task-525 C7 label commit: each side picture carries the shown labels of its key at the chosen storeys set (strings; the client does no maths).
  const sideOut: Record<string, SideView> = {};
  for (const [o, image] of Object.entries(sides.out)) {
    const labels = sideLabelsOf(sideOf[o] as string, clampStoreys((facts[o] as PictureFacts).storeys));
    sideOut[o] = labels ? { ...image, labels } : image;
  }
  const unsigned = main.unsigned + sides.unsigned;
  if (unsigned > 0) logWarn(TAG, 'pictures left out: not signed', { stage: 'report_pictures_sign', unsigned, signed: mainPaths.length + sidePaths.length - unsigned });
  return { images: main.out, concepts: conceptsOf(picked, bpOf, pathOf, linkOf, expires_at), sides: sideOut };
}

/** Each chosen option's picture with its signed links: each frame on its own, the option left out only when neither frame signed. */
const framesOf = (chosen: Chosen[], pathOf: Map<string, string>, linkOf: Map<string, string | null>, opts: PictureOpts, expires_at: string): { out: Record<string, ViewImage>; unsigned: number } => {
  const out: Record<string, ViewImage> = {};
  let unsigned = 0;
  for (const c of chosen) {
    // each frame on its own (departure ruling 6): a frame with no picture or no link is left out, and the option is left out only when both are
    const phoneSrc = c.phone ? linkOf.get(pathOf.get(c.phone.asset_id) as string) ?? null : null;
    const deskSrc = c.desktop ? linkOf.get(pathOf.get(c.desktop.asset_id) as string) ?? null : null;
    if (c.phone && phoneSrc === null) unsigned += 1;
    if (c.desktop && deskSrc === null) unsigned += 1;
    if (phoneSrc === null && deskSrc === null) continue;
    const image: ViewImage = { field: c.option, label: opts.labelOf(c.option), caption: opts.caption, expires_at };
    if (c.phone && phoneSrc !== null) Object.assign(image, { asset_id: c.phone.asset_id, alt: c.phone.alt, src: phoneSrc });
    if (c.desktop && deskSrc !== null) image.desktop = { asset_id: c.desktop.asset_id, alt: c.desktop.alt, src: deskSrc, expires_at };
    out[c.option] = image;
  }
  return { out, unsigned };
};
const conceptsOf = (picked: ChosenConcepts, bpOf: Map<string, BlueprintRow[]>, pathOf: Map<string, string>, linkOf: Map<string, string | null>, expires_at: string): Record<string, ConceptView[]> => {
  const concepts: Record<string, ConceptView[]> = {};
  for (const [option, list] of picked.byOption) {
    const leftConcepts: string[] = [];
    const leftBlueprints: string[] = [];
    const views: ConceptView[] = [];
    for (const c of list) {
      const src = linkOf.get(pathOf.get(c.asset_id) as string) ?? null;
      if (src === null) { leftConcepts.push(c.asset_id); continue; }
      const blueprints: BlueprintView[] = [];
      for (const b of (bpOf.get(c.asset_id) ?? []).slice(0, MAX_BLUEPRINTS)) {
        const bsrc = linkOf.get(b.path) ?? null;
        if (bsrc === null) leftBlueprints.push(b.asset_id);
        else blueprints.push({ asset_id: b.asset_id, alt: b.alt, src: bsrc, expires_at });
      }
      views.push({ asset_id: c.asset_id, alt: c.alt, src, expires_at, blueprints });
    }
    if (leftConcepts.length > 0 || leftBlueprints.length > 0) logWarn(TAG, 'concepts left out: not signed', { stage: 'report_concepts_sign', option, concepts: leftConcepts, blueprints: leftBlueprints });
    if (views.length > 0) concepts[option] = views;
  }
  return concepts;
};

/**
 * The main pictures of a lot's options: Record<option id, ViewImage>, the desktop framing riding on the phone one, or alone when only a desktop picture
 * fits (departure ruling 6). An option names no key, or no picture fits either frame, or no link could be signed: it is left out (the MF-38 empty
 * state). Never throws.
 */
export async function readOptionPictures(db: Queryable, facts: Record<string, PictureFacts>, signer: Signer, opts: PictureOpts): Promise<Record<string, ViewImage>> {
  return (await readOptionPictureSet(db, facts, signer, opts)).images;
}

/**
 * task-525 (MF-135; plan C2 (a)): the main pictures and the concept galleries of a lot's options from the one read, signed in the one batch under the
 * one deadline. The deadline gives no pictures and no concepts; any other failure of the main read gives none either. Never throws. task-525 C7 (plan C7 (b)):
 * + sides, each option's From the side picture under its side key (sideKeyOf), read, chosen and signed with the main pictures.
 */
export async function readOptionPictureSet(db: Queryable, facts: Record<string, PictureFacts>, signer: Signer, opts: PictureOpts): Promise<PictureSet> {
  const keyOf: Record<string, string> = {};
  for (const [option, f] of Object.entries(facts)) {
    const key = mainKeyOf(option, f);
    if (key !== null) keyOf[option] = key;
  }
  const sideOf: Record<string, string> = {};
  for (const [option, f] of Object.entries(facts)) {
    const key = sideKeyOf(option, f);
    if (key !== null) sideOf[option] = key;
  }
  if (Object.keys(keyOf).length === 0 && Object.keys(sideOf).length === 0) return NO_PICTURES();
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const limits = await readMediaLimits(db as never);
    const deadline = new Promise<never>((_, reject) => { timer = setTimeout(() => reject(new PicturesDeadline()), limits.storage_timeout_ms); });
    return await Promise.race([readAndSign(db, facts, signer, opts, keyOf, sideOf, limits.signed_url_ttl_seconds, limits.storage_timeout_ms), deadline]);
  } catch (err) {
    const stage = err instanceof PicturesDeadline ? 'report_pictures_deadline' : 'report_pictures_read';
    // the error is logged by its name only: a storage error message may carry a link
    logError(TAG, new Error(`${stage}: ${err instanceof Error ? err.name : 'unknown'}`), { stage, options: Object.keys(keyOf).length });
    return NO_PICTURES();
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}

/**
 * MF-157 (task-569, PLAN-569-v3 section 3.4): the concept asset ids the report selects per option for these picture facts, before signing: one read of
 * the concept role under each option's main key (mainKeyOf), then pickConcepts. An option with no key, no concept rows or no chosen set is absent. A
 * failed read throws (the caller answers its own error); the signer is never called and no blueprint is read.
 */
export async function servedConceptIds(db: Queryable, facts: Record<string, PictureFacts>): Promise<Record<string, string[]>> {
  const keyOf: Record<string, string> = {};
  for (const [option, f] of Object.entries(facts)) {
    const key = mainKeyOf(option, f);
    if (key !== null) keyOf[option] = key;
  }
  if (Object.keys(keyOf).length === 0) return {};
  const rows = (await db.query(PICTURES_SQL, [[...new Set(Object.values(keyOf))], CONCEPT_ROLE])).rows as MediaRow[];
  const byOption = await pickConcepts(db, rows, facts, keyOf);
  return Object.fromEntries([...byOption].map(([option, list]) => [option, list.map((c) => c.asset_id)]));
}
/** MF-157: the one role the served check reads. */
const CONCEPT_ROLE: readonly string[] = Object.freeze(['concept']);

/** The production signer, the report pictures' own (RR-0923 (a)); loaded on first use, so the pure facts above import no storage client. */
export const REPORT_SIGNER: Signer = async (paths, ttlSeconds, timeoutMs) => (await import('@/lib/supabase/report-media-signer')).signReportPaths(paths, ttlSeconds, timeoutMs);
