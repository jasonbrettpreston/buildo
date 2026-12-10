// SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7 (dated note 2026-11-11, MF-38: single image per option;
//            dated note 2026-12-07, MF-124: the main and concept roles and the lot-size bands),
//            docs/specs/02-web-admin/128_surface_standard_policy.md Rule 16 (no maths; the FE-05 scan covers this directory).
//
// MF-38 · McFrontend queue · lane MF-38. The pure report image selection (operator 2026-11-09 "targeted scenario images": a closed selector list,
// most specific matching set wins, step-wise fallback to the scenario default; thresholds are logic_variables values, injected). O-1 b: the
// chosen main set yields ONE image, its lowest position. Comparisons only: no arithmetic, no threshold literal. No I/O. Not wired yet: the server
// read that loads media_assets sets and the lot facts is task-485's.
// MF-124 (task-502; RR-0874 three kinds of picture; RR-0877 "Corner lot would come first", concepts by corner lot, storeys, then size): a set
// carries a role, main (absent means main) or concept; any other role throws, blueprint included (blueprints hang off a concept row, never a set).
// Each function keeps only its own role's sets, then validates and deduplicates within that role. selectImage reads the main list
// (corner > storeys > frontage band); selectConcepts reads the concept list (corner > storeys > lot-size band) and returns every picture of the
// chosen set in position order (the pictures of one set may differ in style: styling is not a selector, RR-0877).
// task-485 (MF-130; RR-0986 (3), RR-0915 "just phone and desktop"): selectImage takes an optional frame (report-images.json frames). It first
// drops main sets that name another frame (a set naming no frame serves every frame; with no frame asked, only frame-less sets stay), then
// removes frame from the remaining rules before the role, selector, identical-rule and duplicate-position checks, so one place may hold a
// phone set and a desktop set with the same corner and storeys. An unknown frame throws. The frontage and its edges are read only when a main
// set names frontage_band (lazy edges, as the lot edges of selectConcepts).

/* eslint-disable @typescript-eslint/no-explicit-any -- the data file is committed JSON of a declared shape; the lock reads it */
type Json = Record<string, any>;
export type ImageRole = 'main' | 'concept';
export interface ImageRef { asset_id: string; alt: string; caption?: string; position: number }
export interface ImageSet { rule: Record<string, unknown> | null; images: ImageRef[]; role?: ImageRole }
export interface ImageFacts { storeys: number | null; corner: boolean | null; frontage_m: number | null; lot_size_m2?: number | null }
export interface FrontageEdges { narrow_max: number; wide_min: number }
/** The five lot-size band edges in m² (IMG-1 b), the logic_variables rows named in report-images.json bands.lot_size.edges, injected. */
export interface LotEdges { edge1: number; edge2: number; edge3: number; edge4: number; edge5: number }

export class ImageSelectError extends Error {
  constructor(message: string) { super(message); this.name = 'ImageSelectError'; }
}

const isNum = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);
const PLACEHOLDER = /[{}]/;

// The band of a frontage: < narrow_max narrow, >= wide_min wide, else standard (comparisons only).
const bandOf = (frontage: number | null, edges: FrontageEdges, ids: string[]): string | null => {
  if (frontage === null) return null;
  if (frontage < edges.narrow_max) return ids[0] as string;
  if (frontage >= edges.wide_min) return ids.at(-1) as string;
  return ids[1] as string;
};

/** The lot-size band (IMG-1 b): below the first edge the first band; at or above an edge the band above it (an exact edge goes up, as
 * frontage does). The edges must rise strictly; with five edges and six ids every lot lands in exactly one band. Comparisons only. */
export const lotBandOf = (lot: number | null, edgeValues: number[], ids: string[]): string | null => {
  if (lot === null) return null;
  const upper = ids.slice(1);
  let band = ids[0] as string;
  edgeValues.forEach((edge, i) => { if (lot >= edge) band = upper[i] as string; });
  return band;
};

// A rule in canonical form: its keys in the ordered selector list (so {a,b} and {b,a} are the same rule).
const canon = (rule: Record<string, unknown>, order: string[]): string => JSON.stringify(order.filter((k) => k in rule).map((k) => [k, rule[k]]));

/** The sets of one role. Every set's role is checked first, whatever the caller asks for: an unknown role (blueprint included) throws. */
const ofRole = (sets: ImageSet[], role: ImageRole): ImageSet[] => {
  for (const s of sets) {
    const r: unknown = s.role ?? 'main';
    if (r !== 'main' && r !== 'concept') throw new ImageSelectError(`role ${String(r)}: a set is main or concept (a blueprint is never a set)`);
  }
  return sets.filter((s) => (s.role ?? 'main') === role);
};

type RuleCheck = (k: string, v: unknown) => void;

/** Validate one role's sets against its ordered list and return the chosen set: the most specific match, else the default, else null. */
const chooseSet = (sets: ImageSet[], value: Record<string, unknown>, order: string[], deferred: string[], check: RuleCheck): ImageSet | null => {
  const seen = new Set<string>();
  let fallback: ImageSet | null = null;
  for (const s of sets) {
    const rule = s.rule ?? {};
    for (const k of Object.keys(rule)) {
      if (deferred.includes(k)) throw new ImageSelectError(`rule key ${k}: a deferred selector has no resolver yet`);
      if (!order.includes(k)) throw new ImageSelectError(`rule key ${k}: not a selector (${order.join(', ')})`);
      check(k, rule[k]);
    }
    const key = canon(rule, order);
    if (seen.has(key)) throw new ImageSelectError(key === '[]' ? 'two default sets for one scenario key' : `two sets with identical rules: ${key}`);
    seen.add(key);
    const positions = new Set<number>();
    for (const im of s.images) {
      if (typeof im.alt !== 'string' || im.alt.trim() === '' || PLACEHOLDER.test(im.alt)) throw new ImageSelectError(`image ${String(im.asset_id)}: alt is required, non-blank and concrete`);
      if (positions.has(im.position)) throw new ImageSelectError(`image ${String(im.asset_id)}: duplicate position ${String(im.position)}`);
      positions.add(im.position);
    }
    if (key === '[]') fallback = s;
  }

  // Precedence is lexicographic over the ordered selector list: compare which selectors a rule names, most important first.
  const names = (s: ImageSet): boolean[] => order.map((k) => k in (s.rule ?? {}));
  const beats = (a: ImageSet, b: ImageSet): boolean => {
    const x = names(a);
    const y = names(b);
    const at = x.findIndex((v, i) => v !== y[i]);
    return at >= 0 && x[at] === true;
  };
  let best: ImageSet | null = null;
  for (const s of sets) {
    const rule = s.rule ?? {};
    if (Object.keys(rule).length === 0 || s.images.length === 0) continue;
    const match = Object.keys(rule).every((k) => value[k] !== null && value[k] !== undefined && value[k] === rule[k]);
    if (match && (best === null || beats(s, best))) best = s;
  }
  return best ?? (fallback && fallback.images.length ? fallback : null);
};

// OUTPUT panel fold (MF-38 code reviewer LOW-2): a rule value of the wrong type (or null) would never match and say nothing, so it throws.
const commonCheck = (k: string, v: unknown): void => {
  if (k === 'storeys' && !isNum(v)) throw new ImageSelectError(`rule storeys ${String(v)}: not a finite number`);
  if (k === 'corner' && typeof v !== 'boolean') throw new ImageSelectError(`rule corner ${String(v)}: not a boolean`);
};
const checkFacts = (facts: ImageFacts): void => {
  if (facts.storeys !== null && !isNum(facts.storeys)) throw new ImageSelectError(`storeys: ${String(facts.storeys)} is not a finite number or null`);
};

/** MF-38: the one main image of an option (O-1 b): the lowest position of the chosen main set, or null (the MF-38 empty state). */
export const selectImage = (sets: ImageSet[], facts: ImageFacts, edges: FrontageEdges | undefined, cfg: Json, frame?: string): ImageRef | null => {
  const order: string[] = (cfg.selectors as Json[]).map((s) => String(s.id));
  const deferred: string[] = cfg.deferred ?? [];
  const bandIds: string[] = cfg.bands.frontage.ids;
  const frames: string[] = cfg.frames?.ids ?? [];
  if (frame !== undefined && !frames.includes(frame)) throw new ImageSelectError(`frame ${String(frame)}: not a declared frame (${frames.join(', ')})`);
  checkFacts(facts);

  // The frame filter: drop the main sets naming another frame, then strip frame from the rest (a copy; the caller's sets are not changed).
  const main = ofRole(sets, 'main').flatMap((s): ImageSet[] => {
    if (s.rule === null || !('frame' in s.rule)) return [s];
    const named = s.rule.frame;
    if (typeof named !== 'string' || !frames.includes(named)) throw new ImageSelectError(`rule frame ${String(named)}: not a declared frame`);
    if (named !== frame) return [];
    const { frame: _drop, ...rest } = s.rule; // eslint-disable-line @typescript-eslint/no-unused-vars -- frame is a filter, not a selector
    return [{ ...s, rule: Object.keys(rest).length === 0 ? null : rest }];
  });
  // Lazy edges: the frontage and the edges are read only when a main set names frontage_band.
  const needsFrontage = main.some((s) => s.rule !== null && 'frontage_band' in s.rule);
  let band: string | null = null;
  if (needsFrontage) {
    // narrow_max == wide_min is allowed (plan: narrow_max <= wide_min); the standard band is then empty, by design.
    if (!isNum(edges?.narrow_max) || !isNum(edges?.wide_min) || edges.wide_min < edges.narrow_max) throw new ImageSelectError('frontage edges: two numbers with narrow_max <= wide_min are required');
    if (facts.frontage_m !== null && !isNum(facts.frontage_m)) throw new ImageSelectError(`frontage_m: ${String(facts.frontage_m)} is not a finite number or null`);
    band = bandOf(facts.frontage_m, edges, bandIds);
  }
  const value: Record<string, unknown> = { storeys: facts.storeys, corner: facts.corner, frontage_band: band };
  const chosen = chooseSet(main, value, order, deferred, (k, v) => {
    commonCheck(k, v);
    if (k === 'frontage_band' && !bandIds.includes(String(v))) throw new ImageSelectError(`frontage_band ${String(v)}: not a declared band`);
  });
  if (!chosen) return null;
  let first = chosen.images[0] as ImageRef;
  for (const im of chosen.images) if (im.position < first.position) first = im;
  return first;
};

/** MF-124: the concept pictures of an option: every picture of the chosen concept set in position order, else the concept default's, else []. */
export const selectConcepts = (sets: ImageSet[], facts: ImageFacts, lotEdges: LotEdges | undefined, cfg: Json): ImageRef[] => {
  const order: string[] = (cfg.concept_selectors as Json[]).map((s) => String(s.id));
  const deferred: string[] = cfg.deferred ?? [];
  const lotIds: string[] = cfg.bands.lot_size.ids;
  const edgeKeys: string[] = Object.keys(cfg.bands.lot_size.edges);
  checkFacts(facts);

  const concepts = ofRole(sets, 'concept');
  // The lot edges and lot size are read only when a concept set names lot_size_band (a set list without one needs neither).
  const needsLot = concepts.some((s) => s.rule !== null && 'lot_size_band' in s.rule);
  let lotBand: string | null = null;
  if (needsLot) {
    const values = edgeKeys.map((k) => (lotEdges as unknown as Record<string, unknown> | undefined)?.[k]);
    const rising = values.slice(1).every((v, i) => isNum(v) && isNum(values[i]) && v > (values[i] as number));
    if (values.length !== lotIds.slice(1).length || !values.every(isNum) || !rising) throw new ImageSelectError('lot-size edges: five finite numbers rising strictly are required');
    const lot = facts.lot_size_m2 ?? null; // an absent lot size is unknown: it never matches
    if (lot !== null && !isNum(lot)) throw new ImageSelectError(`lot_size_m2: ${String(lot)} is not a finite number or null`);
    lotBand = lotBandOf(lot, values as number[], lotIds);
  }

  const value: Record<string, unknown> = { storeys: facts.storeys, corner: facts.corner, lot_size_band: lotBand };
  const chosen = chooseSet(concepts, value, order, deferred, (k, v) => {
    commonCheck(k, v);
    if (k === 'lot_size_band' && !lotIds.includes(String(v))) throw new ImageSelectError(`lot_size_band ${String(v)}: not a declared band`);
  });
  if (!chosen) return [];
  return [...chosen.images].sort((a, b) => (a.position < b.position ? -1 : a.position > b.position ? 1 : 0));
};
