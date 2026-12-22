// SPEC LINK: docs/specs/02-web-admin/mcadopt-standard.md (rule 9: a concept is fitted by declared rules; rule 6: no number while a value is owed),
//            docs/specs/03-mobile/99_mobile_state_architecture.md (pure functions, no I/O)
//
// task-562 C3 (MF-150; PLAN-562-v4 section 3.5; RR-1274 "we just make the plans fit the max build or close to it.. with rules for decks etc."): concept
// fitting as declared rules. conceptFit is pure (no I/O, no clock, no module state): it reads the rules it is given, which the caller loads from
// mobile/src/constants/concept-fit-rules.json. The rule values are the operator's to give; while the file is unruled, or any value it needs is null,
// or the max build figure it is based on is missing, it returns exactly { evaluated: false } with no number, never a size of 0 or NaN (the shown
// state binds to the content key build.not_evaluated, task-568). The mock has no fit function, so this is written fresh from the plan's spec.
// No caller on this card: task-568 writes the two adapters (a concept to FitConcept, a FitResult to a fitted concept).

/** The fit-governed elements of a concept. */
export const ELEMENT_KEYS = ['deck', 'porch', 'steps', 'gutter', 'parapet', 'cornice'] as const;
export type ElementKey = (typeof ELEMENT_KEYS)[number];
/** The option's max build figures, named as the report schema names them; metres and square metres; null where the server has none. */
export type MaxBuild = {
  gfa_max_m2?: number | null; footprint_max_m2?: number | null; footprint_fit_m2?: number | null; footprint_fit_pitched_m2?: number | null;
  buildable_width_m?: number | null; depth_fit_m?: number | null; height_max_m?: number | null; height_fit_m?: number | null;
  height_fit_pitched_m?: number | null; wall_storeys?: number | null;
};
/** A concept as the fit sees it: its own base size and how many of each element it places (from the caller). */
export type FitConcept = { base_m2: number; elements: Partial<Record<ElementKey, number>> };
/** One element's rule: how many may be kept, the largest share of the fitted size they may take, and one element's size. */
export type ElementRule = { counts: number | null; maxShare: number | null; unit_m2: number | null };
/** The declared rules (concept-fit-rules.json). partElement maps a section part name to the element it is, or null for the body. */
export type FitRules = {
  schema: string; status: 'unruled' | 'ruled'; source: string;
  body: { basis: keyof MaxBuild | null; targetShare: number | null };
  elements: Record<ElementKey, ElementRule>;
  partElement: Record<string, ElementKey | null>;
};
/** The fit: not evaluated (no number), or the fitted size, its area ratio to the concept's base and the count kept of each element. */
export type FitResult = { evaluated: false } | { evaluated: true; fitted_m2: number; scale: number; elements: Record<ElementKey, number> };

const finitePositive = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x) && x > 0;

/** Fits a concept to the option's max build by the declared rules. fitted_m2 = targetShare x maxBuild[basis] (never above it); scale = fitted_m2 /
 *  base_m2 (an area ratio; a linear factor is its square root); each element keeps min(concept count, rule counts, floor(maxShare x fitted_m2 / unit_m2)). */
export function conceptFit(concept: FitConcept, maxBuild: MaxBuild, rules: FitRules): FitResult {
  if (!finitePositive(concept.base_m2)) throw new Error('fit: no base size');
  const present = ELEMENT_KEYS.filter((k) => concept.elements[k] !== undefined);
  for (const k of Object.keys(concept.elements)) if (!rules.elements[k as ElementKey]) throw new Error(`fit: no rule for element ${k}`);
  const { basis, targetShare } = rules.body;
  if (rules.status !== 'ruled' || basis === null || targetShare === null) return { evaluated: false };
  if (present.some((k) => { const r = rules.elements[k]; return r.counts === null || r.maxShare === null || r.unit_m2 === null; })) return { evaluated: false };
  if (!(targetShare > 0 && targetShare <= 1)) throw new Error('fit: bad rule targetShare');
  for (const k of present) {
    const r = rules.elements[k];
    if (!((r.counts as number) >= 0 && (r.maxShare as number) >= 0 && (r.maxShare as number) <= 1 && (r.unit_m2 as number) > 0)) throw new Error(`fit: bad rule ${k}`);
  }
  const figure = maxBuild[basis];
  if (!finitePositive(figure)) return { evaluated: false };
  const fitted_m2 = targetShare * figure;
  const elements = {} as Record<ElementKey, number>;
  for (const k of ELEMENT_KEYS) {
    const n = concept.elements[k];
    if (n === undefined) { elements[k] = 0; continue; }
    const r = rules.elements[k];
    elements[k] = Math.min(n, r.counts as number, Math.floor(((r.maxShare as number) * fitted_m2) / (r.unit_m2 as number)));
  }
  return { evaluated: true, fitted_m2, scale: fitted_m2 / concept.base_m2, elements };
}
