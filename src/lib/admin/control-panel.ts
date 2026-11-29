/**
 * Control Panel — shared types, Zod schemas, and DB query helpers.
 *
 * Single source of truth for the MarketplaceConfig interface used by:
 *   - API routes: src/app/api/admin/control-panel/**
 *   - Frontend:   src/features/admin-controls/lib/schemas.ts (re-exports)
 *
 * SPEC LINK: docs/specs/02-web-admin/86_control_panel.md
 *
 * DUAL PATH NOTE: scripts/lib/config-loader.js is the pipeline-side reader of
 * these same tables. Do NOT modify config-loader.js from this file. Schema
 * parity is enforced by src/tests/control-panel.logic.test.ts.
 */

import { z } from 'zod';
import type { Pool, PoolClient } from 'pg';
import _logicVarsJson from '../../../scripts/seeds/logic_variables.json';
import _textSettingsJson from './text-settings.json';

// ─────────────────────────────────────────────────────────────────────────────
// §1 — TypeScript interfaces (stable API field names — see §10.3)
// ─────────────────────────────────────────────────────────────────────────────

/** A single row from the logic_variables table. */
export interface LogicVariableRow {
  key: string;
  /** Numeric value (null if this is a JSON-type variable like income_premium_tiers) */
  value: number | null;
  /**
   * JSON value for non-numeric variables (null for numeric-only variables).
   * Two shapes share this column: a JSON object (`income_premium_tiers`) and a
   * bare JSON string (`pipeline_timezone`, S2 F3-2 — a string-typed variable
   * with a closed enum is a JSON-typed variable whose jsonValue is a string).
   */
  jsonValue: Record<string, number> | string | null;
  description: string | null;
  updatedAt: string;
}

/** A merged row from trade_configurations JOIN trade_sqft_rates. */
export interface TradeConfigRow {
  tradeSlug: string;
  // From trade_configurations:
  bidPhaseCutoff: string;
  workPhaseTarget: string;
  imminentWindowDays: number;
  allocationPct: number;
  multiplierBid: number;
  multiplierWork: number;
  // From trade_sqft_rates:
  baseRateSqft: number;
  structureComplexityFactor: number;
}

/** A single cell in the scope intensity matrix. */
export interface ScopeMatrixRow {
  permitType: string;
  structureType: string;
  gfaAllocationPercentage: number;
}

/**
 * A single row from archetype_cost_rates (migration 205 shape).
 *
 * SPEC LINK: docs/specs/01-pipeline/88_parcel_cost_model.md §2.3
 *            docs/specs/01-pipeline/124_step_standard_policy.md (R-AU)
 * Batch-2 row 2.5 — the PRICING DATA admin surface R-AU names as INTERIM until
 * this row lands. These are not scalar tunables (Rule 3 territory); they are a
 * rate table, administered here and never as logic variables.
 */
export interface PricingRateRow {
  archetype: string;
  costPerSqm: number;
  costAdjustmentFactor: number;
  escalationIndexBase: number;
  source: string | null;
  /** YYYY-MM-DD (the table column is DATE; the loader formats it, never a Date). */
  asOfDate: string;
}

/**
 * A single row from parcel_cost_lines (migration 248, batch-2 row 2.5) — the
 * editable half of the 13-line catalogue. The structural half (areaField,
 * scalar, scalarKind, fitField, isCoaLine) is NOT admin-editable: it is code
 * shape, not data, and PricingLineUpdateSchema refuses it outright.
 */
export interface PricingLineRow {
  id: string;
  archetype: string;
  baseConfidence: 'high' | 'medium' | 'low';
  fitPermittedValues: string[] | null;
}

/** Complete current state of all control-panel tables. */
export interface MarketplaceConfig {
  logicVariables: LogicVariableRow[];
  tradeConfigs: TradeConfigRow[];
  scopeMatrix: ScopeMatrixRow[];
  /**
   * REQUIRED (batch-2 row 2.5): the loader always returns both pricing
   * sections. Optional fields here would turn a missing SELECT into an
   * undefined array at the UI, which is silently indistinguishable from an
   * empty table — a missing READ must be loud, not hidden.
   */
  pricingRates: PricingRateRow[];
  pricingLines: PricingLineRow[];
}

/** Partial diff payload for PUT /api/admin/control-panel/configs */
export interface ConfigUpdatePayload {
  logicVariables?: Array<{
    key: string;
    /** Updated numeric value (null if updating a JSON variable) */
    value?: number | null;
    /** Updated JSON value (null to clear) — a JSON object, or a bare JSON string for a string-typed variable */
    jsonValue?: Record<string, number> | string | null;
  }>;
  tradeConfigs?: Array<{
    tradeSlug: string;
    bidPhaseCutoff?: string;
    workPhaseTarget?: string;
    imminentWindowDays?: number;
    allocationPct?: number;
    multiplierBid?: number;
    multiplierWork?: number;
    baseRateSqft?: number;
    structureComplexityFactor?: number;
  }>;
  scopeMatrix?: ScopeMatrixRow[];
  pricingRates?: Array<{
    archetype: string;
    costPerSqm?: number;
    costAdjustmentFactor?: number;
    escalationIndexBase?: number;
    source?: string | null;
    asOfDate?: string;
  }>;
  pricingLines?: Array<{
    id: string;
    archetype?: string;
    baseConfidence?: 'high' | 'medium' | 'low';
    fitPermittedValues?: string[] | null;
  }>;
}

/** GET /api/admin/control-panel/configs response shape */
export interface ConfigsGetResponse {
  data: MarketplaceConfig;
  meta: { fetched_at: string };
}

/** PUT /api/admin/control-panel/configs response shape */
export interface ConfigsPutResponse {
  data: { rows_updated: number };
  error: string | null;
  meta: { updated_at: string };
}

/** POST /api/admin/control-panel/resync response shape */
export interface ResyncPostResponse {
  data: { pipeline_run_ids: string[] };
  error: string | null;
  meta: { triggered_at: string; steps: string[] };
}

// ─────────────────────────────────────────────────────────────────────────────
// §2 — Zod schemas (validates inbound PUT payloads; enforce on both sides)
// ─────────────────────────────────────────────────────────────────────────────

// ── Text settings (task-71, MF-87; RR-0529 item 1) ──────────────────────────
// A text setting is a logic variable whose value is free text checked by an anchored pattern (the two MaxBLD
// plan price ids and the portal id). The keys, patterns and map product are data: ./text-settings.json.

interface TextSettingDecl {
  pattern: string;
  expected: string;
  map_product?: string;
  /** task-466 (MF-86 D-3 c): this key is the amount of the plan whose price id is this key. */
  amount_of?: string;
}

/** The group label and the declared text keys (src/lib/admin/text-settings.json). */
export const TEXT_SETTINGS_GROUP: string = _textSettingsJson.group;
const TEXT_SETTINGS: Readonly<Record<string, TextSettingDecl>> = _textSettingsJson.keys as Record<string, TextSettingDecl>;
/** Every key of the text kind. */
export const TEXT_SETTING_KEYS: ReadonlySet<string> = new Set(Object.keys(TEXT_SETTINGS));
/** The logic variable that maps a Stripe price id to its product (migration 228; read by resolvePriceProduct). */
export const PRICE_PRODUCT_MAP_KEY = 'stripe_price_product_map';

/**
 * Checks one value for a text key. The value is trimmed first; '' is the unset state (the migration's own
 * convention, 322:67-70). Answers null when the value may be stored, or a reason naming the expected form.
 * The reason never repeats the value, so a pasted secret never reaches a message, a toast or a log.
 */
export function checkTextSetting(key: string, value: unknown): string | null {
  const decl = TEXT_SETTINGS[key];
  if (!decl) return 'not a text setting';
  if (typeof value !== 'string') return 'expects a text value';
  const v = value.trim();
  if (v === '') return null;
  return new RegExp(decl.pattern).test(v) ? null : decl.expected;
}

/** A refused admin setting value: the route answers 400 with `<key>: <reason>` (Spec 86 §5 dated note 2026-11-26). */
export class ConfigValueRefusedError extends Error {
  readonly key: string;
  readonly reason: string;
  constructor(key: string, reason: string) {
    super(`${key}: ${reason}`);
    this.name = 'ConfigValueRefusedError';
    this.key = key;
    this.reason = reason;
  }
}

/** Validates a single logic_variable update in the diff payload. */
export const LogicVariableUpdateSchema = z.object({
  key: z.string().min(1).max(100),
  value: z.number().finite().nullable().optional(),
  jsonValue: z
    // min(0): '' is the unset state of a text key; the refine below keeps '' a 400 on every other key.
    .union([z.record(z.string(), z.number().finite()), z.string().min(0).max(64)])
    .nullable()
    .optional(),
}).refine(
  (d) => !(typeof d.value === 'number' && d.jsonValue !== null && d.jsonValue !== undefined),
  { message: 'Provide either value (numeric) or jsonValue (JSON object or string), not both' },
).refine(
  (d) => d.jsonValue !== '' || TEXT_SETTING_KEYS.has(d.key),
  { message: 'An empty string is only allowed on a text setting', path: ['jsonValue'] },
);

/** Validates a single trade_config update in the diff payload. */
export const TradeConfigUpdateSchema = z.object({
  tradeSlug: z.string().min(1).max(50),
  bidPhaseCutoff: z.string().min(2).max(10).optional(),
  workPhaseTarget: z.string().min(2).max(10).optional(),
  imminentWindowDays: z.number().int().min(0).max(365).optional(),
  allocationPct: z.number().finite().min(0).max(1).optional(),
  multiplierBid: z.number().finite().positive().max(10).optional(),
  multiplierWork: z.number().finite().positive().max(10).optional(),
  baseRateSqft: z.number().finite().positive().optional(),
  structureComplexityFactor: z.number().finite().min(0.5).max(3.0).optional(),
});

/** Validates a single scope_intensity_matrix update. */
export const ScopeMatrixUpdateSchema = z.object({
  permitType: z.string().min(1).max(100),
  structureType: z.string().min(1).max(100),
  gfaAllocationPercentage: z.number().finite().min(0.0001).max(1.0),
});

/**
 * Validates a single archetype_cost_rates patch. `archetype` is the PK; every
 * other field is an optional column edit.
 *
 * `.strict()` IS DELIBERATE — the ONLY two schemas in this module that set it
 * (everything else keeps Zod's default `.strip()`). Spec 124 R-AU / plan
 * Fold A5: pricing DATA is the one admin section whose payload carries a
 * STRUCTURAL half (parcel_cost_lines' `areaField`/`scalar`/`scalarKind`/
 * `fitField`/`isCoaLine`). A structural key arriving here is a caller bug, not
 * a harmless extra — stripping it would silently accept an edit the operator
 * believes landed. Refuse it (400 naming the key) instead. `as_of_date` is a
 * DATE column: the wire form is a strict gregorian YYYY-MM-DD string, never a
 * Date (a Date round-trips through toISOString with a time and silently
 * shifts the zone).
 */
export const PricingRateUpdateSchema = z.object({
  archetype: z.string().min(1),
  costPerSqm: z.number().positive().optional(),
  costAdjustmentFactor: z.number().positive().optional(),
  escalationIndexBase: z.number().positive().optional(),
  source: z.string().nullable().optional(),
  asOfDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
}).strict();

/**
 * Validates a single parcel_cost_lines patch. `id` is the PK; the three
 * editable columns are the whole admin surface. `.strict()` — see the R-AU /
 * Fold A5 note on PricingRateUpdateSchema above. `fitPermittedValues: null`
 * clears the column (NULL = the line takes no fit-permitted vocabulary); an
 * EMPTY array is refused, because "no values" and "not constrained" are
 * different facts and only one of them is representable in the column.
 */
export const PricingLineUpdateSchema = z.object({
  id: z.string().min(1),
  archetype: z.string().min(1).optional(),
  baseConfidence: z.enum(['high', 'medium', 'low']).optional(),
  fitPermittedValues: z.array(z.string().min(1)).min(1).nullable().optional(),
}).strict();

/**
 * The editable column sets for the two pricing tables — SPEC LINK: Spec 88
 * §2.3. Exported so `control-panel.logic.test.ts` (L4) can lock them 1:1
 * against the patch schemas: a field present in the schema but absent here
 * would build SQL for a column the payload never validated, and a column here
 * but absent from the schema would be silently un-editable. Keep them in
 * snake_case — these are COLUMN names, passed to the parameterised UPDATE.
 */
export const PRICING_RATE_FIELDS = [
  'cost_per_sqm',
  'cost_adjustment_factor',
  'escalation_index_base',
  'source',
  'as_of_date',
] as const;

export const PRICING_LINE_FIELDS = [
  'archetype',
  'base_confidence',
  'fit_permitted_values',
] as const;

/** Full PUT body schema. */
export const ConfigUpdatePayloadSchema = z.object({
  logicVariables: z.array(LogicVariableUpdateSchema).optional(),
  tradeConfigs: z.array(TradeConfigUpdateSchema).optional(),
  scopeMatrix: z.array(ScopeMatrixUpdateSchema).optional(),
  pricingRates: z.array(PricingRateUpdateSchema).optional(),
  pricingLines: z.array(PricingLineUpdateSchema).optional(),
});

// ─────────────────────────────────────────────────────────────────────────────
// §3 — System defaults (derived from scripts/seeds/logic_variables.json)
//
// Single source of truth: edit logic_variables.json to add/change defaults.
// These are the "ground truth" defaults the Delta Guard compares drafts against.
// Schema parity with config-loader.js FALLBACK_LOGIC_VARS is enforced by:
//   src/tests/control-panel.logic.test.ts — asserts both surfaces derive from
//   the same JSON (WF3-0 seed refactor).
// ─────────────────────────────────────────────────────────────────────────────

type _LogicVarEntry = {
  readonly default: number | string | readonly string[];
  readonly type: string;
  readonly description?: string;
  readonly min?: number;
  readonly max?: number;
  /** Closed value set for string-typed variables (S2 F3-2, e.g. pipeline_timezone). */
  readonly enum?: readonly string[];
};

/**
 * Numeric defaults ONLY — every string-defaulted variable (`pipeline_timezone`) and every list-valued one
 * (`type: "list"`, Q-J: `resolve_bylaws_population_zone_classes`, hidden "internal") is filtered out here, so `deltaExceeds50pct` (which subtracts these) never
 * sees a string. NULL defaults are preserved verbatim (a seeded
 * `lifecycle_seq_band_*_max` with `default: null` still produces a key, exactly
 * as before). Rebuilt from the same seed JSON in one pass.
 */
export const LOGIC_VAR_DEFAULTS: Record<string, number> = Object.fromEntries(
  (Object.entries(_logicVarsJson) as Array<[string, _LogicVarEntry]>)
    .filter(([, v]) => typeof v.default !== 'string' && !Array.isArray(v.default))
    .map(([k, v]) => [k, v.default as number]),
);

/**
 * The declared closed enum for every string-typed logic variable (S2 F3-2).
 * e.g. `{ pipeline_timezone: ['UTC', 'America/Toronto'] }`. The GlobalConfigCard
 * renders a `<select>` from this map, and `applyConfigUpdate` enforces the same
 * closed set server-side — the UI is not the only guard.
 */
export const LOGIC_VAR_ENUMS: Record<string, readonly string[]> = Object.fromEntries(
  (Object.entries(_logicVarsJson) as Array<[string, _LogicVarEntry]>)
    .filter(([, v]) => v.type === 'string' && Array.isArray(v.enum) && v.enum.length > 0)
    .map(([k, v]) => [k, v.enum as readonly string[]]),
);

// ─────────────────────────────────────────────────────────────────────────────
// §4 — Delta Guard utility
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Returns true if the draft value deviates from the system default by more
 * than 50%. Used to trigger the amber warning UI in the Control Panel.
 *
 * @example deltaExceeds50pct('los_base_divisor', 4000, LOGIC_VAR_DEFAULTS) → true (10000 * 0.5 = 5000, 4000 < 5000)
 */
export function deltaExceeds50pct(
  key: string,
  draftValue: number,
  defaults: Record<string, number> = LOGIC_VAR_DEFAULTS,
): boolean {
  const defaultValue = defaults[key];
  if (defaultValue === undefined || defaultValue === 0) return false;
  const deviation = Math.abs(draftValue - defaultValue) / Math.abs(defaultValue);
  return deviation > 0.5;
}

// ─────────────────────────────────────────────────────────────────────────────
// §5 — DB query helper
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Loads the complete current state of all control-panel tables.
 * Issues 5 SELECTs (logic_variables, trade_configurations + trade_sqft_rates JOIN,
 * scope_intensity_matrix, archetype_cost_rates, parcel_cost_lines).
 *
 * @param pool - pg Pool instance (use src/lib/db/client.ts pool)
 */
export async function loadAllConfigs(pool: Pool): Promise<MarketplaceConfig> {
  // 1. Logic variables (all rows, including new JSONB ones)
  const { rows: lvRows } = await pool.query<{
    variable_key: string;
    variable_value: string | null;
    variable_value_json: Record<string, number> | string | null;
    description: string | null;
    updated_at: Date;
  }>(
    `SELECT variable_key, variable_value, variable_value_json, description, updated_at
       FROM logic_variables
      ORDER BY variable_key`,
  );

  const logicVariables: LogicVariableRow[] = lvRows.map((r) => ({
    key: r.variable_key,
    value: r.variable_value !== null ? parseFloat(r.variable_value) : null,
    jsonValue: r.variable_value_json ?? null,
    description: r.description,
    updatedAt: r.updated_at.toISOString(),
  }));

  // 2. Trade configs — JOIN trade_configurations + trade_sqft_rates
  const { rows: tcRows } = await pool.query<{
    trade_slug: string;
    bid_phase_cutoff: string;
    work_phase_target: string;
    imminent_window_days: number;
    allocation_pct: string;
    multiplier_bid: string;
    multiplier_work: string;
    base_rate_sqft: string | null;
    structure_complexity_factor: string | null;
  }>(
    `SELECT tc.trade_slug,
            tc.bid_phase_cutoff,
            tc.work_phase_target,
            tc.imminent_window_days,
            tc.allocation_pct,
            tc.multiplier_bid,
            tc.multiplier_work,
            tsr.base_rate_sqft,
            tsr.structure_complexity_factor
       FROM trade_configurations tc
       LEFT JOIN trade_sqft_rates tsr ON tsr.trade_slug = tc.trade_slug
      ORDER BY tc.trade_slug`,
  );

  const tradeConfigs: TradeConfigRow[] = tcRows.map((r) => ({
    tradeSlug: r.trade_slug,
    bidPhaseCutoff: r.bid_phase_cutoff,
    workPhaseTarget: r.work_phase_target,
    imminentWindowDays: r.imminent_window_days,
    allocationPct: parseFloat(r.allocation_pct),
    multiplierBid: parseFloat(r.multiplier_bid),
    multiplierWork: parseFloat(r.multiplier_work),
    baseRateSqft: r.base_rate_sqft !== null ? parseFloat(r.base_rate_sqft) : 0,
    structureComplexityFactor: r.structure_complexity_factor !== null
      ? parseFloat(r.structure_complexity_factor)
      : 1.0,
  }));

  // 3. Scope intensity matrix
  const { rows: simRows } = await pool.query<{
    permit_type: string;
    structure_type: string;
    gfa_allocation_percentage: string;
  }>(
    `SELECT permit_type, structure_type, gfa_allocation_percentage
       FROM scope_intensity_matrix
      ORDER BY permit_type, structure_type`,
  );

  const scopeMatrix: ScopeMatrixRow[] = simRows.map((r) => ({
    permitType: r.permit_type,
    structureType: r.structure_type,
    gfaAllocationPercentage: parseFloat(r.gfa_allocation_percentage),
  }));

  // 4. archetype_cost_rates — the pricing rate table (Spec 88 §2.3, R-AU).
  // NUMERICs are cast to float8 in the SELECT (never returned as strings the
  // way allocation_pct is — a rate is read as a NUMBER by the cost model).
  const { rows: acrRows } = await pool.query<{
    archetype: string;
    cost_per_sqm: number;
    cost_adjustment_factor: number;
    escalation_index_base: number;
    source: string | null;
    as_of_date: string;
  }>(
    `SELECT archetype,
            cost_per_sqm::float8,
            cost_adjustment_factor::float8,
            escalation_index_base::float8,
            source,
            to_char(as_of_date, 'YYYY-MM-DD') AS as_of_date
       FROM archetype_cost_rates
      ORDER BY archetype`,
  );

  const pricingRates: PricingRateRow[] = acrRows.map((r) => ({
    archetype: r.archetype,
    costPerSqm: r.cost_per_sqm,
    costAdjustmentFactor: r.cost_adjustment_factor,
    escalationIndexBase: r.escalation_index_base,
    source: r.source,
    asOfDate: r.as_of_date,
  }));

  // 5. parcel_cost_lines — the editable half of the priced-line catalogue.
  const { rows: pclRows } = await pool.query<{
    id: string;
    archetype: string;
    base_confidence: 'high' | 'medium' | 'low';
    fit_permitted_values: string[] | null;
  }>(
    `SELECT id, archetype, base_confidence, fit_permitted_values
       FROM parcel_cost_lines
      ORDER BY id`,
  );

  const pricingLines: PricingLineRow[] = pclRows.map((r) => ({
    id: r.id,
    archetype: r.archetype,
    baseConfidence: r.base_confidence,
    fitPermittedValues: r.fit_permitted_values ?? null,
  }));

  return { logicVariables, tradeConfigs, scopeMatrix, pricingRates, pricingLines };
}

/**
 * Rebuilds stripe_price_product_map from the price ids now stored (task-71, RR-0529 item 2), inside the caller's
 * transaction, after every id UPDATE of the payload. `stored` holds the rows read FOR UPDATE before the first write.
 * Each id this save replaced or cleared, and no key holds now, loses its line; each id now stored is set to its
 * key's product. Refused (ConfigValueRefusedError, the caller rolls back) only when: the map row is missing or is
 * not an object, two keys would hold the same id (parcel-plans.ts:41 reads that as ambiguous), or an id is already
 * mapped to another product. An old id with no map line is a no-op. Returns the rows updated (0 or 1).
 */
async function writePriceProductMap(
  client: PoolClient,
  textValues: ReadonlyMap<string, string>,
  stored: ReadonlyMap<string, unknown>,
): Promise<number> {
  // The keys that carry a map product, with that product (the undefined check is the guard; no non-null assertion).
  const productOf = new Map<string, string>();
  for (const [k, decl] of Object.entries(TEXT_SETTINGS)) {
    if (decl.map_product !== undefined) productOf.set(k, decl.map_product);
  }
  const mapKeys = [...productOf.keys()];
  const touched = mapKeys.filter((k) => textValues.has(k));
  if (touched.length === 0) return 0;

  const rawMap = stored.get(PRICE_PRODUCT_MAP_KEY);
  if (rawMap === undefined) throw new ConfigValueRefusedError(PRICE_PRODUCT_MAP_KEY, 'its row is missing from this database');
  if (rawMap === null || typeof rawMap !== 'object' || Array.isArray(rawMap)) {
    throw new ConfigValueRefusedError(PRICE_PRODUCT_MAP_KEY, 'the stored map is not a JSON object');
  }
  const map: Record<string, string> = { ...(rawMap as Record<string, string>) };
  const storedId = (k: string): string => {
    const v = stored.get(k);
    return typeof v === 'string' ? v.trim() : '';
  };
  const now = new Map(mapKeys.map((k) => [k, textValues.get(k) ?? storedId(k)]));

  const holder = new Map<string, string>();
  for (const [k, id] of now) {
    if (id === '') continue;
    const other = holder.get(id);
    if (other !== undefined) {
      throw new ConfigValueRefusedError(textValues.has(k) ? k : other, `the same price id cannot be stored on ${other} and ${k}`);
    }
    holder.set(id, k);
  }
  for (const k of mapKeys) {
    const old = storedId(k);
    if (old !== '' && !holder.has(old) && map[old] === productOf.get(k)) delete map[old];
  }
  for (const [id, k] of holder) {
    const product = productOf.get(k);
    // holder holds only keys of productOf; a miss is a code fault, so it is a plain Error (the route's fixed 500)
    if (product === undefined) throw new Error(`text setting ${k} has no map product`);
    if (map[id] !== undefined && map[id] !== product) {
      throw new ConfigValueRefusedError(k, `this price id is already mapped to the product ${map[id]}`);
    }
    map[id] = product;
  }

  const { rowCount } = await client.query(
    `UPDATE logic_variables
        SET variable_value_json = $2::jsonb,
            updated_at          = NOW()
      WHERE variable_key = $1
        AND variable_value_json IS DISTINCT FROM $2::jsonb`,
    [PRICE_PRODUCT_MAP_KEY, JSON.stringify(map)],
  );
  return rowCount ?? 0;
}

/**
 * The plan amount pairing (task-466, MF-86 D-3 c; PLAN-466-v1 section 4 B1), inside the caller's transaction, after the lock read and before
 * the first write. For each amount key (amount_of in ./text-settings.json):
 *   - a non-blank amount is refused unless its plan's price id is set (the id carried in this save, else the stored id);
 *   - a blank amount is a clear and is always allowed;
 *   - a save that changes the price id while a non-blank amount is stored must carry the amount again, so an amount never sits beside an id
 *     whose Stripe price it was not checked against (the configs route checks each non-blank amount of the save with Stripe).
 * An id-only save with no amount stored is never refused here, and nothing here calls Stripe. A missing amount row reads as blank.
 */
function checkAmountPairs(textValues: ReadonlyMap<string, string>, stored: ReadonlyMap<string, unknown>): void {
  const storedText = (k: string): string => {
    const v = stored.get(k);
    return typeof v === 'string' ? v.trim() : '';
  };
  for (const [amountKey, decl] of Object.entries(TEXT_SETTINGS)) {
    const idKey = decl.amount_of;
    if (idKey === undefined) continue;
    const amount = textValues.get(amountKey);
    const idNow = textValues.get(idKey) ?? storedText(idKey);
    if (amount !== undefined && amount !== '' && idNow === '') {
      throw new ConfigValueRefusedError(amountKey, `set ${idKey} first (an amount is saved with its plan's price id)`);
    }
    const idChanged = textValues.has(idKey) && textValues.get(idKey) !== storedText(idKey);
    if (idChanged && amount === undefined && storedText(amountKey) !== '') {
      throw new ConfigValueRefusedError(idKey, `save ${amountKey} again in the same save (a new price id is checked with its amount)`);
    }
  }
}

/**
 * Applies a ConfigUpdatePayload diff to the database inside a single transaction.
 * Uses IS DISTINCT FROM guards to avoid touching unchanged rows (WAL health).
 *
 * @param pool - pg Pool instance
 * @param payload - Validated diff from ConfigUpdatePayloadSchema
 * @returns Total number of rows actually updated
 */
export async function applyConfigUpdate(
  pool: Pool,
  payload: z.infer<typeof ConfigUpdatePayloadSchema>,
): Promise<number> {
  const client = await pool.connect();
  let rowsUpdated = 0;

  try {
    await client.query('BEGIN');

    // ── text settings (task-71, MF-87; RR-0529 items 1 and 2) ────────
    // Every text value is checked before any statement touches a row; the trimmed value is what is stored.
    const textValues = new Map<string, string>();
    for (const lv of payload.logicVariables ?? []) {
      if (!TEXT_SETTING_KEYS.has(lv.key)) continue;
      const reason = checkTextSetting(lv.key, lv.jsonValue);
      if (reason) throw new ConfigValueRefusedError(lv.key, reason);
      textValues.set(lv.key, (lv.jsonValue as string).trim());
    }
    // The text rows and the map row are read FOR UPDATE before the first write, so a double click or a second
    // tab queues behind this transaction (one lock order: sorted keys).
    let storedText: Map<string, unknown> | null = null;
    if (textValues.size > 0) {
      const { rows } = await client.query<{ variable_key: string; variable_value_json: unknown }>(
        `SELECT variable_key, variable_value_json
           FROM logic_variables
          WHERE variable_key = ANY($1::text[])
          ORDER BY variable_key
            FOR UPDATE`,
        [[...TEXT_SETTING_KEYS, PRICE_PRODUCT_MAP_KEY].sort()],
      );
      storedText = new Map((rows ?? []).map((r) => [r.variable_key, r.variable_value_json]));
      for (const key of textValues.keys()) {
        if (!storedText.has(key)) throw new ConfigValueRefusedError(key, 'its row is missing from this database');
      }
      checkAmountPairs(textValues, storedText);
    }

    // ── logic_variables updates ──────────────────────────────────────
    if (payload.logicVariables?.length) {
      for (const lv of payload.logicVariables) {
        // A text setting was checked above; it stores its trimmed string and never touches variable_value.
        const text = textValues.get(lv.key);
        // S2 F3-2 — a string-typed variable's value is a closed enum. The
        // <select> constrains the UI, but the DB write must refuse an
        // out-of-set value too (the API is reachable without the UI).
        if (text === undefined && typeof lv.jsonValue === 'string') {
          const allowed = LOGIC_VAR_ENUMS[lv.key];
          if (!allowed || !allowed.includes(lv.jsonValue)) {
            throw new Error(
              `logic_variables.${lv.key}: "${lv.jsonValue}" is not one of its declared enum values`,
            );
          }
        }
        const { rowCount } = await client.query(
          `UPDATE logic_variables
              SET variable_value      = COALESCE($2, variable_value),
                  variable_value_json = $3,
                  updated_at          = NOW()
            WHERE variable_key = $1
              AND (
                (variable_value IS DISTINCT FROM $2 AND $2 IS NOT NULL)
                OR (variable_value_json IS DISTINCT FROM $3)
              )`,
          [
            lv.key,
            text !== undefined ? null : (lv.value ?? null),
            // A bare JS string sent to a jsonb column is not valid JSON text
            // (`UTC` is invalid; `"UTC"` is). Stringify BOTH shapes — node-pg
            // already stringified objects, so object behaviour is unchanged.
            text !== undefined ? JSON.stringify(text) : lv.jsonValue == null ? null : JSON.stringify(lv.jsonValue),
          ],
        );
        rowsUpdated += rowCount ?? 0;
      }
    }

    // ── the price-to-product map (RR-0529 item 2), once per save, after every id UPDATE ──
    if (storedText !== null) {
      rowsUpdated += await writePriceProductMap(client, textValues, storedText);
    }

    // ── trade_configurations updates ─────────────────────────────────
    if (payload.tradeConfigs?.length) {
      for (const tc of payload.tradeConfigs) {
        // Update trade_configurations fields
        const tcFields: { col: string; val: unknown }[] = [];
        if (tc.bidPhaseCutoff !== undefined) tcFields.push({ col: 'bid_phase_cutoff', val: tc.bidPhaseCutoff });
        if (tc.workPhaseTarget !== undefined) tcFields.push({ col: 'work_phase_target', val: tc.workPhaseTarget });
        if (tc.imminentWindowDays !== undefined) tcFields.push({ col: 'imminent_window_days', val: tc.imminentWindowDays });
        if (tc.allocationPct !== undefined) tcFields.push({ col: 'allocation_pct', val: tc.allocationPct });
        if (tc.multiplierBid !== undefined) tcFields.push({ col: 'multiplier_bid', val: tc.multiplierBid });
        if (tc.multiplierWork !== undefined) tcFields.push({ col: 'multiplier_work', val: tc.multiplierWork });

        if (tcFields.length > 0) {
          const setClauses = tcFields
            .map((f, i) => `${f.col} = $${i + 2}`)
            .join(', ');
          // IS DISTINCT FROM guard: skip rows where all payload fields already match
          // (consistent with logic_variables and scope_intensity_matrix — prevents WAL bloat)
          const distinctClauses = tcFields
            .map((f, i) => `${f.col} IS DISTINCT FROM $${i + 2}`)
            .join(' OR ');
          const params = [tc.tradeSlug, ...tcFields.map((f) => f.val)];
          const { rowCount } = await client.query(
            `UPDATE trade_configurations
                SET ${setClauses}, updated_at = NOW()
              WHERE trade_slug = $1
                AND (${distinctClauses})`,
            params,
          );
          rowsUpdated += rowCount ?? 0;
        }

        // Update trade_sqft_rates fields
        const tsrFields: { col: string; val: unknown }[] = [];
        if (tc.baseRateSqft !== undefined) tsrFields.push({ col: 'base_rate_sqft', val: tc.baseRateSqft });
        if (tc.structureComplexityFactor !== undefined) tsrFields.push({ col: 'structure_complexity_factor', val: tc.structureComplexityFactor });

        if (tsrFields.length > 0) {
          const setClauses = tsrFields
            .map((f, i) => `${f.col} = $${i + 2}`)
            .join(', ');
          const distinctClauses = tsrFields
            .map((f, i) => `${f.col} IS DISTINCT FROM $${i + 2}`)
            .join(' OR ');
          const params = [tc.tradeSlug, ...tsrFields.map((f) => f.val)];
          const { rowCount } = await client.query(
            `UPDATE trade_sqft_rates
                SET ${setClauses}, updated_at = NOW()
              WHERE trade_slug = $1
                AND (${distinctClauses})`,
            params,
          );
          rowsUpdated += rowCount ?? 0;
        }
      }
    }

    // ── scope_intensity_matrix upserts ───────────────────────────────
    if (payload.scopeMatrix?.length) {
      for (const cell of payload.scopeMatrix) {
        const { rowCount } = await client.query(
          `INSERT INTO scope_intensity_matrix (permit_type, structure_type, gfa_allocation_percentage, updated_at)
               VALUES ($1, $2, $3, NOW())
           ON CONFLICT (permit_type, structure_type)
           DO UPDATE SET
               gfa_allocation_percentage = EXCLUDED.gfa_allocation_percentage,
               updated_at = NOW()
             WHERE scope_intensity_matrix.gfa_allocation_percentage IS DISTINCT FROM EXCLUDED.gfa_allocation_percentage`,
          [cell.permitType, cell.structureType, cell.gfaAllocationPercentage],
        );
        rowsUpdated += rowCount ?? 0;
      }
    }

    // ── archetype_cost_rates updates (batch-2 row 2.5, Spec 88 §2.3) ──
    // Same txn, same enumerated IS DISTINCT FROM guard as every other section.
    // `updated_at` is bumped ONLY when the guard matches: a replayed identical
    // PUT writes 0 rows and leaves as_of_date/updated_at freshness untouched
    // (the cost model reads both — see spec 88 §2.3 stale-index checks).
    // A patch carrying only its PK issues no statement at all.
    if (payload.pricingRates?.length) {
      for (const rate of payload.pricingRates) {
        const rateFields: { col: string; val: unknown }[] = [];
        if (rate.costPerSqm !== undefined) rateFields.push({ col: 'cost_per_sqm', val: rate.costPerSqm });
        if (rate.costAdjustmentFactor !== undefined) rateFields.push({ col: 'cost_adjustment_factor', val: rate.costAdjustmentFactor });
        if (rate.escalationIndexBase !== undefined) rateFields.push({ col: 'escalation_index_base', val: rate.escalationIndexBase });
        if (rate.source !== undefined) rateFields.push({ col: 'source', val: rate.source });
        if (rate.asOfDate !== undefined) rateFields.push({ col: 'as_of_date', val: rate.asOfDate });

        if (rateFields.length > 0) {
          const setClauses = rateFields.map((f, i) => `${f.col} = $${i + 2}`).join(', ');
          const distinctClauses = rateFields.map((f, i) => `${f.col} IS DISTINCT FROM $${i + 2}`).join(' OR ');
          const params = [rate.archetype, ...rateFields.map((f) => f.val)];
          const { rowCount } = await client.query(
            `UPDATE archetype_cost_rates
                SET ${setClauses}, updated_at = now()
              WHERE archetype = $1
                AND (${distinctClauses})`,
            params,
          );
          rowsUpdated += rowCount ?? 0;
        }
      }
    }

    // ── parcel_cost_lines updates (batch-2 row 2.5) ───────────────────
    if (payload.pricingLines?.length) {
      for (const line of payload.pricingLines) {
        const lineFields: { col: string; val: unknown }[] = [];
        if (line.archetype !== undefined) lineFields.push({ col: 'archetype', val: line.archetype });
        if (line.baseConfidence !== undefined) lineFields.push({ col: 'base_confidence', val: line.baseConfidence });
        if (line.fitPermittedValues !== undefined) lineFields.push({ col: 'fit_permitted_values', val: line.fitPermittedValues });

        if (lineFields.length > 0) {
          const setClauses = lineFields.map((f, i) => `${f.col} = $${i + 2}`).join(', ');
          const distinctClauses = lineFields.map((f, i) => `${f.col} IS DISTINCT FROM $${i + 2}`).join(' OR ');
          const params = [line.id, ...lineFields.map((f) => f.val)];
          const { rowCount } = await client.query(
            `UPDATE parcel_cost_lines
                SET ${setClauses}, updated_at = now()
              WHERE id = $1
                AND (${distinctClauses})`,
            params,
          );
          rowsUpdated += rowCount ?? 0;
        }
      }
    }

    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }

  return rowsUpdated;
}
