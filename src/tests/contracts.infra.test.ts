// 🔗 SPEC LINK: docs/specs/00-architecture/00_engineering_standards.md §11 (Plan Compliance)
//
// Spec-extracted contracts: this test is the enforcement layer for
// docs/specs/_contracts.json. Every numeric threshold that crosses the
// spec ↔ SQL ↔ Zod ↔ migration boundary lives in the JSON, and this test
// grep-asserts each value still appears in its declared consumer file.
//
// Why: prior holistic reviews caught ~5 bugs that were "spec said X, code
// did Y" drift (pillar bands 0-20 vs 0-30, fit_score max 23 vs 100,
// VARCHAR(100) vs (128), etc.). Mocked tests can't catch these because
// the mock returns whatever the test author told it to return. Locking
// the consumer files to the JSON via grep makes drift a CI failure.
//
// How to add a contract:
//   1. Add the value to docs/specs/_contracts.json under the right group.
//   2. Add a CONSUMER_RULES row below mapping JSON path → file:pattern.
//   3. Run `npx vitest run src/tests/contracts.infra.test.ts`.
//
// How to update a contract:
//   1. Bump the value in _contracts.json.
//   2. Update every consumer file referenced in CONSUMER_RULES.
//   3. Re-run the test. It will tell you exactly which file is out of sync.

import * as fs from 'node:fs';
import * as path from 'node:path';
import * as os from 'node:os';
import { describe, expect, it } from 'vitest';

interface Contracts {
  scoring: {
    permit_proximity_max: number;
    permit_timing_max: number;
    permit_value_max: number;
    permit_opportunity_max: number;
    permit_total_max: number;
    builder_proximity_max: number;
    builder_value_max: number;
    builder_opportunity_max: number;
    builder_total_max: number;
  };
  rate_limits: { feed_per_min: number; view_per_min: number; window_sec: number };
  geo: { max_radius_km: number; default_radius_km: number };
  feed: {
    max_limit: number;
    default_limit: number;
    forced_refetch_threshold_m: number;
    coord_precision: number;
  };
  schema: {
    // firebase_uid_max RETIRED 2026-07-18 (ADR-007 / D6, migration 229):
    // uid columns are uuid FKs now — no max-width concept survives.
    entitlement_products: string[];
    entitlement_statuses: string[];
    usage_events: { events: string[]; subject_kinds: string[] };
    // Spec 44 §3 (WF2 2026-07-31): the 8-outcome scrape-outcome vocabulary.
    scrape_outcomes: string[];
    trade_slug_max: number;
    permit_num_max: number;
    revision_num_max: number;
  };
  retention: { lead_views_days: number; grace_purge_days: number };
  zoning: {
    ambiguous_dominant_share_max: number;
    permits_zoning_class_coverage_fail: number;
    coa_zoning_class_coverage_fail: number;
  };
  build_norms: {
    window_years: number;
    min_sample_default: number;
    over_capture_clamp: number;
    build_ratio_null_rate_warn: number;
    fsi_plausibility_max: number;
    storeys_plausibility_max: number;
  };
  max_build: {
    min_dimension_m: number;
  };
  parcels_geom_change_tolerance_deg: {
    default: number;
    min: number;
    max: number;
  };
  optimal_config: {
    garden_footprint_rear_frac: number;
    garden_footprint_max_sqm: number;
    ancillary_coverage_max_frac: number;
    soft_landscape_wide_frac: number;
    soft_landscape_narrow_frac: number;
    garden_sep_low_m: number;
    garden_sep_high_m: number;
    laneway_footprint_max_sqm: number;
    laneway_abuts_min_m: number;
    garage_car_footprint_sqm: number;
  };
  parcel_cost_model: {
    rate_fb_sqm: number;
    rate_solar_sqm: number;
    rate_garden_suite_sqm: number;
    rate_laneway_suite_sqm: number;
    rate_kitchen_sqm: number;
    rate_bath_sqm: number;
    rate_garage_sqm: number;
    rate_basement_underpin_sqm: number;
    rate_basement_sqm: number;
    rate_gut_sqm: number;
    rate_addition_sqm: number;
    solar_adj_factor: number;
  };
  engine_health: {
    dead_tuple_ratio_warn_max: number;
    dead_tuple_min_rows: number;
    seq_scan_ratio_warn_max: number;
    seq_scan_min_rows: number;
    ping_pong_ratio_warn_max: number;
    insp_dead_tuple_fail_pct: number;
    insp_update_insert_fail_ratio: number;
  };
  p16_gate: {
    recall_floor: number;
    prec_floor: number;
    mean_lo: number;
    mean_hi: number;
    mean_warn: number;
    mean_fail: number;
  };
  // task-476 (MF-105; RR-0661 Q8): the one resend wait of the sign-in email states, web and phone.
  auth: { email_resend_wait_sec: number };
}

const REPO_ROOT = path.resolve(__dirname, '..', '..');
const CONTRACTS_PATH = path.join(REPO_ROOT, 'docs', 'specs', '_contracts.json');

const contracts: Contracts = JSON.parse(fs.readFileSync(CONTRACTS_PATH, 'utf8'));

// Each rule asserts a regex (built from the contract value) appears in the
// listed file. Multiple consumers per value are listed as multiple rows.
interface Rule {
  name: string;
  value: number;
  file: string;
  pattern: RegExp;
}

/**
 * Regex source matching the source-literal forms of a contract number.
 * `0.10` in a file parses back as `0.1`, and `3` may be written `3.0` — both
 * sides have to match without a hand-written pattern per value.
 */
function numericLiteral(value: number): string {
  const s = String(value).replace('.', '\\.');
  return s.includes('\\.') ? `${s}0*` : `${s}(\\.0+)?`;
}

/** [_contracts.json key, logic_variables.variable_key] for the engine-health family. */
const ENGINE_HEALTH_CONTRACT_KEYS: [keyof Contracts['engine_health'], string][] = [
  ['dead_tuple_ratio_warn_max', 'engine_health_dead_tuple_ratio_warn_max'],
  ['dead_tuple_min_rows', 'engine_health_dead_tuple_min_rows'],
  ['seq_scan_ratio_warn_max', 'engine_health_seq_scan_ratio_warn_max'],
  ['seq_scan_min_rows', 'engine_health_seq_scan_min_rows'],
  ['ping_pong_ratio_warn_max', 'engine_health_ping_pong_ratio_warn_max'],
  ['insp_dead_tuple_fail_pct', 'engine_health_insp_dead_tuple_fail_pct'],
  ['insp_update_insert_fail_ratio', 'engine_health_insp_update_insert_fail_ratio'],
];

const rules: Rule[] = [
  // ---- distance / radius ----
  {
    name: 'geo.max_radius_km → MAX_RADIUS_KM constant',
    value: contracts.geo.max_radius_km,
    file: 'src/features/leads/lib/distance.ts',
    pattern: new RegExp(`MAX_RADIUS_KM\\s*=\\s*${contracts.geo.max_radius_km}\\b`),
  },
  // ---- feed limits ----
  {
    name: 'feed.max_limit → MAX_FEED_LIMIT constant',
    value: contracts.feed.max_limit,
    file: 'src/features/leads/lib/get-lead-feed.ts',
    pattern: new RegExp(`MAX_FEED_LIMIT\\s*=\\s*${contracts.feed.max_limit}\\b`),
  },
  {
    name: 'feed.default_limit → DEFAULT_FEED_LIMIT constant',
    value: contracts.feed.default_limit,
    file: 'src/features/leads/lib/get-lead-feed.ts',
    pattern: new RegExp(`DEFAULT_FEED_LIMIT\\s*=\\s*${contracts.feed.default_limit}\\b`),
  },
  // feed.forced_refetch_threshold_m and feed.coord_precision were enforced
  // against src/features/leads/api/useLeadFeed.ts (deleted in Two-Client
  // Architecture purge 2026-04-22). These constants now belong to the Expo
  // mobile client. The contracts values are retained in _contracts.json for
  // when the mobile client enforces them.
  // ---- rate limits ----
  {
    name: 'rate_limits.feed_per_min → feed route RATE_LIMIT_PER_MIN',
    value: contracts.rate_limits.feed_per_min,
    file: 'src/app/api/leads/feed/route.ts',
    pattern: new RegExp(`RATE_LIMIT_PER_MIN\\s*=\\s*${contracts.rate_limits.feed_per_min}\\b`),
  },
  {
    name: 'rate_limits.view_per_min → view route RATE_LIMIT_PER_MIN',
    value: contracts.rate_limits.view_per_min,
    file: 'src/app/api/leads/view/route.ts',
    pattern: new RegExp(`RATE_LIMIT_PER_MIN\\s*=\\s*${contracts.rate_limits.view_per_min}\\b`),
  },
  {
    name: 'rate_limits.window_sec → feed route RATE_LIMIT_WINDOW_SEC',
    value: contracts.rate_limits.window_sec,
    file: 'src/app/api/leads/feed/route.ts',
    pattern: new RegExp(`RATE_LIMIT_WINDOW_SEC\\s*=\\s*${contracts.rate_limits.window_sec}\\b`),
  },
  {
    name: 'rate_limits.window_sec → view route RATE_LIMIT_WINDOW_SEC',
    value: contracts.rate_limits.window_sec,
    file: 'src/app/api/leads/view/route.ts',
    pattern: new RegExp(`RATE_LIMIT_WINDOW_SEC\\s*=\\s*${contracts.rate_limits.window_sec}\\b`),
  },
  // ---- scoring pillar maxes (permit, in get-lead-feed.ts header comment) ----
  {
    name: 'scoring.permit_value_max → permit value CASE max bucket',
    value: contracts.scoring.permit_value_max,
    file: 'src/features/leads/lib/get-lead-feed.ts',
    pattern: new RegExp(`WHEN 'mega'\\s+THEN ${contracts.scoring.permit_value_max}\\b`),
  },
  {
    name: 'scoring.permit_opportunity_max → permit opportunity CASE max bucket',
    value: contracts.scoring.permit_opportunity_max,
    file: 'src/features/leads/lib/get-lead-feed.ts',
    pattern: new RegExp(`WHEN 'Permit Issued' THEN ${contracts.scoring.permit_opportunity_max}\\b`),
  },
  // NOTE: scoring.builder_fit_max was removed 2026-04-09 when the
  // standalone builder-query.ts was deleted as dead code. The unified
  // feed in get-lead-feed.ts uses proximity/value/opportunity pillars
  // only — no separate "fit" cap. If a future standalone builder page
  // reintroduces a fit score, add the constant back and re-point this
  // check at the new consumer file.
  // ---- schema widths ----
  // schema.firebase_uid_max rows RETIRED 2026-07-18 (ADR-007 / D6): migration
  // 229 converted user_id/admin_uid to uuid FKs on auth.users, so the
  // VARCHAR-width locks against migrations 075/076 assert a shape that no
  // longer exists live. The entitlement_products/entitlement_statuses locks
  // below are the successors (array-valued, own describe block after `rules`).
  {
    name: 'schema.trade_slug_max → user_profiles trade_slug VARCHAR',
    value: contracts.schema.trade_slug_max,
    file: 'migrations/075_user_profiles.sql',
    pattern: new RegExp(`trade_slug\\s+VARCHAR\\(${contracts.schema.trade_slug_max}\\)`),
  },
  {
    name: 'schema.trade_slug_max → lead_views trade_slug VARCHAR',
    value: contracts.schema.trade_slug_max,
    file: 'migrations/070_lead_views_corrected.sql',
    pattern: new RegExp(`trade_slug\\s+VARCHAR\\(${contracts.schema.trade_slug_max}\\)`),
  },
  {
    name: 'schema.permit_num_max → lead_views permit_num VARCHAR',
    value: contracts.schema.permit_num_max,
    file: 'migrations/070_lead_views_corrected.sql',
    pattern: new RegExp(`permit_num\\s+VARCHAR\\(${contracts.schema.permit_num_max}\\)`),
  },
  {
    name: 'schema.revision_num_max → lead_views revision_num VARCHAR',
    value: contracts.schema.revision_num_max,
    file: 'migrations/070_lead_views_corrected.sql',
    pattern: new RegExp(`revision_num\\s+VARCHAR\\(${contracts.schema.revision_num_max}\\)`),
  },
  // ---- trade forecast grace-purge window (Spec 85) ----
  {
    name: 'retention.grace_purge_days → GRACE_PURGE_DAYS constant in compute-trade-forecasts',
    value: contracts.retention.grace_purge_days,
    file: 'scripts/compute-trade-forecasts.js',
    pattern: new RegExp(`GRACE_PURGE_DAYS\\s*=\\s*${contracts.retention.grace_purge_days}\\b`),
  },
  {
    name: 'retention.grace_purge_days → grace-purge SQL INTERVAL interpolation',
    value: contracts.retention.grace_purge_days,
    file: 'scripts/compute-trade-forecasts.js',
    pattern: /INTERVAL\s*'\$\{GRACE_PURGE_DAYS\} days'/,
  },
  // ---- control panel Zod constraints (Spec 86) ----
  {
    name: 'schema.trade_slug_max → TradeConfigUpdateSchema .max() constraint',
    value: contracts.schema.trade_slug_max,
    file: 'src/lib/admin/control-panel.ts',
    pattern: new RegExp(`tradeSlug.*max\\(${contracts.schema.trade_slug_max}\\)`),
  },
  // ---- max-build viability floor (Spec 65 §4 MB-3, WF3 Phase 1 D-C) ----
  {
    name: 'max_build.min_dimension_m → MAX_BUILD_MIN_DIMENSION_M_DEFAULT code default',
    value: contracts.max_build.min_dimension_m,
    file: 'scripts/lib/max-build.js',
    pattern: new RegExp(`MAX_BUILD_MIN_DIMENSION_M_DEFAULT\\s*=\\s*${contracts.max_build.min_dimension_m}(\\.0+)?\\b`),
  },
  {
    name: 'max_build.min_dimension_m → migration 239 seed literal',
    value: contracts.max_build.min_dimension_m,
    file: 'migrations/239_seed_max_build_min_dimension.sql',
    pattern: new RegExp(`'max_build_min_dimension_m',\\s*${contracts.max_build.min_dimension_m}\\b`),
  },
  {
    name: 'max_build.min_dimension_m → seed JSON default',
    value: contracts.max_build.min_dimension_m,
    file: 'scripts/seeds/logic_variables.json',
    pattern: new RegExp(`"max_build_min_dimension_m":[\\s\\S]{0,30}"default":\\s*${contracts.max_build.min_dimension_m}\\b`),
  },
  // ---- parcels geometry material-change tolerance (WF3 parcels geom drift, migration 251) ----
  {
    name: 'parcels_geom_change_tolerance_deg.default → migration 251 seed literal',
    value: contracts.parcels_geom_change_tolerance_deg.default,
    file: 'migrations/251_parcels_geom_material_change.sql',
    pattern: new RegExp(`'parcels_geom_change_tolerance_deg',\\s*${contracts.parcels_geom_change_tolerance_deg.default}\\b`),
  },
  {
    name: 'parcels_geom_change_tolerance_deg.min → migration 251 function bound check',
    value: contracts.parcels_geom_change_tolerance_deg.min,
    file: 'migrations/251_parcels_geom_material_change.sql',
    pattern: new RegExp(`tol < ${contracts.parcels_geom_change_tolerance_deg.min}\\b`),
  },
  {
    name: 'parcels_geom_change_tolerance_deg.max → migration 251 function bound check',
    value: contracts.parcels_geom_change_tolerance_deg.max,
    file: 'migrations/251_parcels_geom_material_change.sql',
    pattern: new RegExp(`tol > ${contracts.parcels_geom_change_tolerance_deg.max}\\b`),
  },
  {
    name: 'parcels_geom_change_tolerance_deg.default → seed JSON default',
    value: contracts.parcels_geom_change_tolerance_deg.default,
    file: 'scripts/seeds/logic_variables.json',
    pattern: new RegExp(`"parcels_geom_change_tolerance_deg":[\\s\\S]{0,30}"default":\\s*${contracts.parcels_geom_change_tolerance_deg.default}\\b`),
  },
  {
    name: 'parcels_geom_change_tolerance_deg.min → load_parcels descriptor config.logic_variables',
    value: contracts.parcels_geom_change_tolerance_deg.min,
    file: 'scripts/load-parcels.descriptor.json',
    pattern: new RegExp(`"name": "parcels_geom_change_tolerance_deg",\\s*"min": ${contracts.parcels_geom_change_tolerance_deg.min},`),
  },
  {
    name: 'parcels_geom_change_tolerance_deg.max → load_parcels descriptor config.logic_variables',
    value: contracts.parcels_geom_change_tolerance_deg.max,
    file: 'scripts/load-parcels.descriptor.json',
    pattern: new RegExp(`"name": "parcels_geom_change_tolerance_deg",\\s*"min": [^,]+,\\s*"max": ${contracts.parcels_geom_change_tolerance_deg.max}\\b`),
  },
  {
    name: 'parcels_geom_change_tolerance_deg.min → seed JSON min',
    value: contracts.parcels_geom_change_tolerance_deg.min,
    file: 'scripts/seeds/logic_variables.json',
    pattern: new RegExp(`"parcels_geom_change_tolerance_deg":[\\s\\S]{0,90}"min":\\s*${contracts.parcels_geom_change_tolerance_deg.min}\\b`),
  },
  {
    name: 'parcels_geom_change_tolerance_deg.max → seed JSON max',
    value: contracts.parcels_geom_change_tolerance_deg.max,
    file: 'scripts/seeds/logic_variables.json',
    pattern: new RegExp(`"parcels_geom_change_tolerance_deg":[\\s\\S]{0,120}"max":\\s*${contracts.parcels_geom_change_tolerance_deg.max}\\b`),
  },
  // ---- zoning ambiguity threshold (Spec 65 enrich-parcels) ----
  {
    name: 'zoning.ambiguous_dominant_share_max → AMBIGUOUS_DOMINANT_SHARE_MAX constant',
    value: contracts.zoning.ambiguous_dominant_share_max,
    file: 'scripts/lib/zoning-precedence.js',
    pattern: new RegExp(
      `AMBIGUOUS_DOMINANT_SHARE_MAX\\s*=\\s*${contracts.zoning.ambiguous_dominant_share_max}\\b`,
    ),
  },
  // ---- F-H12 zoning coverage gates (Spec 66 enrich-permits) ----
  {
    name: 'zoning.permits_zoning_class_coverage_fail → PERMITS_COVERAGE_FAIL constant',
    value: contracts.zoning.permits_zoning_class_coverage_fail,
    file: 'scripts/enrich-permits.js',
    pattern: new RegExp(`PERMITS_COVERAGE_FAIL\\s*=\\s*${contracts.zoning.permits_zoning_class_coverage_fail}\\b`),
  },
  {
    name: 'zoning.coa_zoning_class_coverage_fail → COA_COVERAGE_FAIL constant',
    value: contracts.zoning.coa_zoning_class_coverage_fail,
    file: 'scripts/enrich-permits.js',
    pattern: new RegExp(`COA_COVERAGE_FAIL\\s*=\\s*${contracts.zoning.coa_zoning_class_coverage_fail}\\b`),
  },
  // ---- neighbourhood build-norms constants (Spec 78 Phase 1) ----
  {
    name: 'build_norms.window_years → BUILD_NORM_WINDOW_YEARS constant',
    value: contracts.build_norms.window_years,
    file: 'scripts/lib/build-norms.js',
    pattern: new RegExp(`BUILD_NORM_WINDOW_YEARS\\s*=\\s*${contracts.build_norms.window_years}\\b`),
  },
  {
    name: 'build_norms.min_sample_default → BUILD_NORM_MIN_SAMPLE_DEFAULT constant',
    value: contracts.build_norms.min_sample_default,
    file: 'scripts/lib/build-norms.js',
    pattern: new RegExp(`BUILD_NORM_MIN_SAMPLE_DEFAULT\\s*=\\s*${contracts.build_norms.min_sample_default}\\b`),
  },
  {
    name: 'build_norms.over_capture_clamp → OVER_CAPTURE_CLAMP constant',
    value: contracts.build_norms.over_capture_clamp,
    file: 'scripts/lib/build-norms.js',
    pattern: new RegExp(`OVER_CAPTURE_CLAMP\\s*=\\s*${contracts.build_norms.over_capture_clamp}\\b`),
  },
  {
    name: 'build_norms.build_ratio_null_rate_warn → BUILD_RATIO_NULL_RATE_WARN constant',
    value: contracts.build_norms.build_ratio_null_rate_warn,
    file: 'scripts/lib/build-norms.js',
    pattern: new RegExp(`BUILD_RATIO_NULL_RATE_WARN\\s*=\\s*${contracts.build_norms.build_ratio_null_rate_warn}\\b`),
  },
  {
    name: 'build_norms.fsi_plausibility_max → FSI_PLAUSIBILITY_MAX constant',
    value: contracts.build_norms.fsi_plausibility_max,
    file: 'scripts/lib/build-norms.js',
    pattern: new RegExp(`FSI_PLAUSIBILITY_MAX\\s*=\\s*${contracts.build_norms.fsi_plausibility_max}\\b`),
  },
  {
    name: 'build_norms.storeys_plausibility_max → STOREYS_PLAUSIBILITY_MAX constant',
    value: contracts.build_norms.storeys_plausibility_max,
    file: 'scripts/lib/build-norms.js',
    pattern: new RegExp(`STOREYS_PLAUSIBILITY_MAX\\s*=\\s*${contracts.build_norms.storeys_plausibility_max}\\b`),
  },
  // ---- optimal-config by-law constants (Spec 78 Phase 2; 569-2013 Ch.150.7) ----
  {
    name: 'optimal_config.garden_footprint_rear_frac → GARDEN_FOOTPRINT_REAR_FRAC',
    value: contracts.optimal_config.garden_footprint_rear_frac,
    file: 'scripts/lib/optimal-config.js',
    pattern: new RegExp(`GARDEN_FOOTPRINT_REAR_FRAC:\\s*${contracts.optimal_config.garden_footprint_rear_frac}\\b`),
  },
  {
    name: 'optimal_config.garden_footprint_max_sqm → GARDEN_FOOTPRINT_MAX_SQM',
    value: contracts.optimal_config.garden_footprint_max_sqm,
    file: 'scripts/lib/optimal-config.js',
    pattern: new RegExp(`GARDEN_FOOTPRINT_MAX_SQM:\\s*${contracts.optimal_config.garden_footprint_max_sqm}\\b`),
  },
  {
    name: 'optimal_config.ancillary_coverage_max_frac → ANCILLARY_COVERAGE_MAX_FRAC',
    value: contracts.optimal_config.ancillary_coverage_max_frac,
    file: 'scripts/lib/optimal-config.js',
    pattern: new RegExp(`ANCILLARY_COVERAGE_MAX_FRAC:\\s*${contracts.optimal_config.ancillary_coverage_max_frac}\\b`),
  },
  {
    name: 'optimal_config.soft_landscape_wide_frac → SOFT_LANDSCAPE_WIDE_FRAC',
    value: contracts.optimal_config.soft_landscape_wide_frac,
    file: 'scripts/lib/optimal-config.js',
    pattern: new RegExp(`SOFT_LANDSCAPE_WIDE_FRAC:\\s*${contracts.optimal_config.soft_landscape_wide_frac}\\b`),
  },
  {
    name: 'optimal_config.soft_landscape_narrow_frac → SOFT_LANDSCAPE_NARROW_FRAC',
    value: contracts.optimal_config.soft_landscape_narrow_frac,
    file: 'scripts/lib/optimal-config.js',
    pattern: new RegExp(`SOFT_LANDSCAPE_NARROW_FRAC:\\s*${contracts.optimal_config.soft_landscape_narrow_frac}\\b`),
  },
  {
    name: 'optimal_config.garden_sep_low_m → GARDEN_SEP_LOW_M',
    value: contracts.optimal_config.garden_sep_low_m,
    file: 'scripts/lib/optimal-config.js',
    pattern: new RegExp(`GARDEN_SEP_LOW_M:\\s*${contracts.optimal_config.garden_sep_low_m}\\b`),
  },
  {
    name: 'optimal_config.garden_sep_high_m → GARDEN_SEP_HIGH_M',
    value: contracts.optimal_config.garden_sep_high_m,
    file: 'scripts/lib/optimal-config.js',
    pattern: new RegExp(`GARDEN_SEP_HIGH_M:\\s*${contracts.optimal_config.garden_sep_high_m}\\b`),
  },
  {
    name: 'optimal_config.laneway_footprint_max_sqm → LANEWAY_FOOTPRINT_MAX_SQM',
    value: contracts.optimal_config.laneway_footprint_max_sqm,
    file: 'scripts/lib/optimal-config.js',
    pattern: new RegExp(`LANEWAY_FOOTPRINT_MAX_SQM:\\s*${contracts.optimal_config.laneway_footprint_max_sqm}\\b`),
  },
  {
    name: 'optimal_config.laneway_abuts_min_m → LANEWAY_ABUTS_MIN_M',
    value: contracts.optimal_config.laneway_abuts_min_m,
    file: 'scripts/lib/optimal-config.js',
    pattern: new RegExp(`LANEWAY_ABUTS_MIN_M:\\s*${contracts.optimal_config.laneway_abuts_min_m}\\b`),
  },
  {
    name: 'optimal_config.garage_car_footprint_sqm → GARAGE_CAR_FOOTPRINT_SQM',
    value: contracts.optimal_config.garage_car_footprint_sqm,
    file: 'scripts/lib/optimal-config.js',
    pattern: new RegExp(`GARAGE_CAR_FOOTPRINT_SQM:\\s*${contracts.optimal_config.garage_car_footprint_sqm}\\b`),
  },
  // ---- parcel_cost_model (Spec 88): seed-migration literal lock. Each rate's
  // canonical $/m² must appear as the seed literal for its archetype key in
  // migration 205. Anchored by the quoted archetype key so 4306 (BTH vs ADD)
  // and 4844 (FB vs CoA) and 'BAS' vs 'BAS_UNDERPIN' don't cross-match. ----
  {
    name: 'parcel_cost_model.rate_fb_sqm → migration 205 FB seed',
    value: contracts.parcel_cost_model.rate_fb_sqm,
    file: 'migrations/205_archetype_cost_rates.sql',
    pattern: new RegExp(`'FB',\\s*${contracts.parcel_cost_model.rate_fb_sqm}\\b`),
  },
  {
    name: 'parcel_cost_model.rate_solar_sqm → migration 205 SOLAR seed',
    value: contracts.parcel_cost_model.rate_solar_sqm,
    file: 'migrations/205_archetype_cost_rates.sql',
    pattern: new RegExp(`'SOLAR',\\s*${contracts.parcel_cost_model.rate_solar_sqm}\\b`),
  },
  {
    name: 'parcel_cost_model.rate_garden_suite_sqm → migration 205 LANE_GARDEN seed',
    value: contracts.parcel_cost_model.rate_garden_suite_sqm,
    file: 'migrations/205_archetype_cost_rates.sql',
    pattern: new RegExp(`'LANE_GARDEN',\\s*${contracts.parcel_cost_model.rate_garden_suite_sqm}\\b`),
  },
  {
    name: 'parcel_cost_model.rate_laneway_suite_sqm → migration 205 LANE_LANEWAY seed',
    value: contracts.parcel_cost_model.rate_laneway_suite_sqm,
    file: 'migrations/205_archetype_cost_rates.sql',
    pattern: new RegExp(`'LANE_LANEWAY',\\s*${contracts.parcel_cost_model.rate_laneway_suite_sqm}\\b`),
  },
  {
    name: 'parcel_cost_model.rate_kitchen_sqm → migration 205 KIT seed',
    value: contracts.parcel_cost_model.rate_kitchen_sqm,
    file: 'migrations/205_archetype_cost_rates.sql',
    pattern: new RegExp(`'KIT',\\s*${contracts.parcel_cost_model.rate_kitchen_sqm}\\b`),
  },
  {
    name: 'parcel_cost_model.rate_bath_sqm → migration 205 BTH seed',
    value: contracts.parcel_cost_model.rate_bath_sqm,
    file: 'migrations/205_archetype_cost_rates.sql',
    pattern: new RegExp(`'BTH',\\s*${contracts.parcel_cost_model.rate_bath_sqm}\\b`),
  },
  {
    name: 'parcel_cost_model.rate_garage_sqm → migration 205 GAR seed',
    value: contracts.parcel_cost_model.rate_garage_sqm,
    file: 'migrations/205_archetype_cost_rates.sql',
    pattern: new RegExp(`'GAR',\\s*${contracts.parcel_cost_model.rate_garage_sqm}\\b`),
  },
  {
    name: 'parcel_cost_model.rate_basement_underpin_sqm → migration 205 BAS_UNDERPIN seed',
    value: contracts.parcel_cost_model.rate_basement_underpin_sqm,
    file: 'migrations/205_archetype_cost_rates.sql',
    pattern: new RegExp(`'BAS_UNDERPIN',\\s*${contracts.parcel_cost_model.rate_basement_underpin_sqm}\\b`),
  },
  {
    name: 'parcel_cost_model.rate_basement_sqm → migration 205 BAS seed',
    value: contracts.parcel_cost_model.rate_basement_sqm,
    file: 'migrations/205_archetype_cost_rates.sql',
    pattern: new RegExp(`'BAS',\\s*${contracts.parcel_cost_model.rate_basement_sqm}\\b`),
  },
  {
    name: 'parcel_cost_model.rate_gut_sqm → migration 205 INT seed',
    value: contracts.parcel_cost_model.rate_gut_sqm,
    file: 'migrations/205_archetype_cost_rates.sql',
    pattern: new RegExp(`'INT',\\s*${contracts.parcel_cost_model.rate_gut_sqm}\\b`),
  },
  {
    name: 'parcel_cost_model.rate_addition_sqm → migration 205 ADD seed',
    value: contracts.parcel_cost_model.rate_addition_sqm,
    file: 'migrations/205_archetype_cost_rates.sql',
    pattern: new RegExp(`'ADD',\\s*${contracts.parcel_cost_model.rate_addition_sqm}\\b`),
  },
  {
    name: 'parcel_cost_model.solar_adj_factor → migration 205 SOLAR cost_adjustment_factor seed',
    value: contracts.parcel_cost_model.solar_adj_factor,
    file: 'migrations/205_archetype_cost_rates.sql',
    pattern: new RegExp(
      `'SOLAR',\\s*${contracts.parcel_cost_model.rate_solar_sqm},\\s*${contracts.parcel_cost_model.solar_adj_factor.toFixed(3)}\\b`,
    ),
  },
  // ---- P16 lean-complement GO/NO-GO gate (Spec 80 §5.C) ----
  {
    name: 'p16_gate.recall_floor → eval harness gateThresholds.recallFloor',
    value: contracts.p16_gate.recall_floor,
    file: 'scripts/analysis/p14-trade-attachment-evaluation.js',
    pattern: new RegExp(`recallFloor:\\s*${contracts.p16_gate.recall_floor}\\b`),
  },
  {
    name: 'p16_gate.prec_floor → eval harness gateThresholds.precFloor',
    value: contracts.p16_gate.prec_floor,
    file: 'scripts/analysis/p14-trade-attachment-evaluation.js',
    pattern: new RegExp(`precFloor:\\s*${contracts.p16_gate.prec_floor}\\b`),
  },
  {
    name: 'p16_gate.mean_lo → eval harness gateThresholds.meanLo',
    value: contracts.p16_gate.mean_lo,
    file: 'scripts/analysis/p14-trade-attachment-evaluation.js',
    pattern: new RegExp(`meanLo:\\s*${contracts.p16_gate.mean_lo}\\b`),
  },
  {
    name: 'p16_gate.mean_hi → eval harness gateThresholds.meanHi',
    value: contracts.p16_gate.mean_hi,
    file: 'scripts/analysis/p14-trade-attachment-evaluation.js',
    pattern: new RegExp(`meanHi:\\s*${contracts.p16_gate.mean_hi}\\b`),
  },
  // ---- P16 16F D7 global band (classify-permits §R10 rows) ----
  {
    name: 'p16_gate.mean_warn → classify-permits INFERENCE_MEAN_WARN',
    value: contracts.p16_gate.mean_warn,
    file: 'scripts/classify-permits.js',
    pattern: new RegExp(`INFERENCE_MEAN_WARN\\s*=\\s*${contracts.p16_gate.mean_warn}\\b`),
  },
  {
    name: 'p16_gate.mean_fail → classify-permits INFERENCE_MEAN_FAIL',
    value: contracts.p16_gate.mean_fail,
    file: 'scripts/classify-permits.js',
    pattern: new RegExp(`INFERENCE_MEAN_FAIL\\s*=\\s*${contracts.p16_gate.mean_fail}\\b`),
  },
  // ---- sign-in email resend wait (task-476, MF-105; RR-0661 Q8: one shared setting, web and phone; Spec 93:295 the 30 s wait) ----
  {
    name: 'auth.email_resend_wait_sec → web RESEND_WAIT_S constant',
    value: contracts.auth.email_resend_wait_sec,
    file: 'src/lib/surfaces/maxbld-auth.ts',
    pattern: new RegExp(`RESEND_WAIT_S\\s*=\\s*${contracts.auth.email_resend_wait_sec}\\b`),
  },
  {
    name: 'auth.email_resend_wait_sec → phone CONTRACTS mirror',
    value: contracts.auth.email_resend_wait_sec,
    file: 'mobile/src/constants/contracts.ts',
    pattern: new RegExp(`email_resend_wait_sec:\\s*${contracts.auth.email_resend_wait_sec}\\b`),
  },
  // ---- engine health threshold family (Spec 26 §3.4 / POST-B1-2) ----
  // Two consumers per value: the seed the STEP ships with, and the admin's
  // missing-row fallback. They diverged silently before POST-B1-2; this makes
  // a future divergence a CI failure.
  ...ENGINE_HEALTH_CONTRACT_KEYS.flatMap(([contractKey, variableKey]) => {
    const value = contracts.engine_health[contractKey];
    return [
      {
        name: `engine_health.${contractKey} → ${variableKey} seed JSON default`,
        value,
        file: 'scripts/seeds/logic_variables.json',
        pattern: new RegExp(
          `"${variableKey}":[\\s\\S]{0,40}"default":\\s*${numericLiteral(value)}\\b`,
        ),
      },
      {
        name: `engine_health.${contractKey} → ENGINE_HEALTH_DEFAULTS.${variableKey}`,
        value,
        file: 'src/lib/quality/types.ts',
        pattern: new RegExp(`${variableKey}:\\s*${numericLiteral(value)}\\b`),
      },
    ];
  }),
];

describe('contracts.json — drift enforcement across spec/SQL/Zod/migration', () => {
  it('contracts JSON parses + has all required groups', () => {
    expect(contracts.scoring).toBeDefined();
    expect(contracts.rate_limits).toBeDefined();
    expect(contracts.geo).toBeDefined();
    expect(contracts.feed).toBeDefined();
    expect(contracts.schema).toBeDefined();
    expect(contracts.retention).toBeDefined();
    expect(contracts.zoning).toBeDefined();
    expect(contracts.build_norms).toBeDefined();
    expect(contracts.optimal_config).toBeDefined();
    expect(contracts.parcel_cost_model).toBeDefined();
    expect(contracts.engine_health).toBeDefined();
    expect(contracts.parcels_geom_change_tolerance_deg).toBeDefined();
    expect(contracts.auth).toBeDefined();
  });

  it('permit pillar maxes sum to permit_total_max (spec 70 §4 invariant)', () => {
    const sum =
      contracts.scoring.permit_proximity_max +
      contracts.scoring.permit_timing_max +
      contracts.scoring.permit_value_max +
      contracts.scoring.permit_opportunity_max;
    expect(sum).toBe(contracts.scoring.permit_total_max);
  });

  it('builder pillar maxes sum to builder_total_max (spec 70 §4 invariant)', () => {
    // Builder timing pillar in the feed CTE is currently a fixed mid-band
    // proxy (15) — see get-lead-feed.ts builder_candidates comment. The
    // spec 70 §4 builder formula uses Activity (0-30) for pillar 2.
    // We assert the spec total here, not the proxy total.
    const sum =
      contracts.scoring.builder_proximity_max +
      contracts.scoring.permit_timing_max + // activity_max == permit timing max per spec 70 §4
      contracts.scoring.builder_value_max +
      contracts.scoring.builder_opportunity_max;
    // Note: spec uses Contact + Fit (0-20 each); the contract uses
    // builder_value/builder_opportunity as the CTE's actual pillar names.
    // Total still equals 100.
    expect(sum).toBe(contracts.scoring.builder_total_max);
  });

  for (const rule of rules) {
    it(`${rule.name} — value ${rule.value} present in ${rule.file}`, () => {
      const filePath = path.join(REPO_ROOT, rule.file);
      const contents = fs.readFileSync(filePath, 'utf8');
      if (!rule.pattern.test(contents)) {
        throw new Error(
          `Drift detected: ${rule.file} does not contain pattern ${rule.pattern} ` +
            `for contract value ${rule.value}. Either update the consumer file ` +
            `or update docs/specs/_contracts.json (and every other consumer of ` +
            `this contract).`,
        );
      }
      expect(rule.pattern.test(contents)).toBe(true);
    });
  }

  // ---- entitlement enums (array-valued contracts, ADR-007 / Spec 116 N2) ----
  // Locks the two _contracts.json arrays against BOTH their DB truth
  // (migration 228's CHECK clauses) and their code consumer
  // (src/lib/entitlements/index.ts PRODUCTS / ENTITLEMENT_STATUSES), so a
  // product/status addition cannot drift between constraint, contract, and
  // the TypeScript union.
  const quotedList = (values: string[]) => values.map((v) => `'${v}'`).join(`,\\s*`);

  // MF-45 (Spec 116 §5 OD5 amendment; Spec 126 §6.3 row 3): a later migration re-defines the CHECK (228 cannot be
  // edited), so the contract follows the NEWEST migration that defines chk_entitlements_product (highest numeric
  // prefix, comment lines stripped so a commented DOWN's older text never matches), and 228 keeps its own frozen pin
  // to its historical two keys. Extended, not loosened: both pins are exact.
  const productCheck = (sql: string): string[] | null => {
    const live = sql.split('\n').filter((l) => !/^\s*--/.test(l)).join('\n');
    const m = /chk_entitlements_product\s*\n?\s*CHECK \(product IN \(([^)]*)\)\)/.exec(live);
    return m ? [...(m[1] ?? '').matchAll(/'([a-z_]+)'/g)].map((r) => r[1]!) : null;
  };
  const newestProductCheck = (dir: string): { file: string; keys: string[] } => {
    const hits = fs.readdirSync(dir).filter((f) => /^\d+_.*\.sql$/.test(f))
      .map((f) => ({ file: f, n: Number(f.split('_')[0]), keys: productCheck(fs.readFileSync(path.join(dir, f), 'utf8')) }))
      .filter((h): h is { file: string; n: number; keys: string[] } => h.keys !== null)
      .sort((a, b) => b.n - a.n);
    if (!hits[0]) throw new Error('no migration defines chk_entitlements_product');
    return { file: hits[0].file, keys: hits[0].keys };
  };

  it('schema.entitlement_products → the newest migration defining chk_entitlements_product CHECK', () => {
    const newest = newestProductCheck(path.join(REPO_ROOT, 'migrations'));
    expect(newest.file).not.toBe('228_entitlements.sql');
    expect(newest.keys).toEqual(contracts.schema.entitlement_products);
  });

  it('migration 228 keeps its historical two-key chk_entitlements_product CHECK (frozen pin)', () => {
    const sql = fs.readFileSync(path.join(REPO_ROOT, 'migrations/228_entitlements.sql'), 'utf8');
    expect(productCheck(sql)).toEqual(['lead_gen', 'flight_center']);
  });

  it('RED plant: a newer migration whose only two-key CHECK text sits in its commented DOWN is not read as the definition', () => {
    const tmp = fs.mkdtempSync(path.join(fs.realpathSync(os.tmpdir()), 'mf45-contracts-'));
    fs.writeFileSync(path.join(tmp, '228_entitlements.sql'), "CONSTRAINT chk_entitlements_product\n    CHECK (product IN ('lead_gen', 'flight_center'))");
    fs.writeFileSync(path.join(tmp, '303_x.sql'), "ALTER TABLE entitlements ADD CONSTRAINT chk_entitlements_product CHECK (product IN ('lead_gen', 'flight_center', 'parcel_tool', 'agent_reports'));\n-- DOWN\n--   ADD CONSTRAINT chk_entitlements_product CHECK (product IN ('lead_gen', 'flight_center'));");
    expect(newestProductCheck(tmp)).toEqual({ file: '303_x.sql', keys: ['lead_gen', 'flight_center', 'parcel_tool', 'agent_reports'] });
    fs.rmSync(tmp, { recursive: true, force: true });
  });

  // MF-45 (Spec 126 §7, R-04): the usage_events closed vocabularies, contract <-> migration CHECK <-> TS constants.
  it('schema.usage_events.{products,events,subject_kinds} → migration 303 CHECKs and the TS constants', async () => {
    const mod = await import('../lib/entitlements');
    const sql = fs.readFileSync(path.join(REPO_ROOT, 'migrations/303_parcel_tool_entitlement_usage.sql'), 'utf8');
    const ue = contracts.schema.usage_events;
    expect(sql).toMatch(new RegExp(`chk_usage_events_product\\s+CHECK \\(product IN \\(${quotedList(contracts.schema.entitlement_products)}\\)\\)`));
    expect(sql).toMatch(new RegExp(`chk_usage_events_event\\s+CHECK \\(event IN \\(${quotedList(ue.events)}\\)\\)`));
    expect(sql).toMatch(new RegExp(`chk_usage_events_subject_kind\\s+CHECK \\(subject_kind IN \\(${quotedList(ue.subject_kinds)}\\)\\)`));
    expect([...mod.USAGE_EVENTS]).toEqual(ue.events);
    expect([...mod.USAGE_SUBJECT_KINDS]).toEqual(ue.subject_kinds);
    // RED plant: dropping parcel_pk from the CHECK breaks the pin.
    expect(sql.replace("'parcel_pk', ", '')).not.toMatch(new RegExp(`chk_usage_events_subject_kind\\s+CHECK \\(subject_kind IN \\(${quotedList(ue.subject_kinds)}\\)\\)`));
  });

  it('schema.entitlement_statuses → migration 228 chk_entitlements_status CHECK', () => {
    const sql = fs.readFileSync(path.join(REPO_ROOT, 'migrations/228_entitlements.sql'), 'utf8');
    const pattern = new RegExp(
      `chk_entitlements_status\\s*\\n?\\s*CHECK \\(status IN \\(${quotedList(contracts.schema.entitlement_statuses)}\\)\\)`,
    );
    expect(sql).toMatch(pattern);
  });

  it('schema.entitlement_products → src/lib/entitlements PRODUCTS constant', async () => {
    const mod = await import('../lib/entitlements');
    expect([...mod.PRODUCTS]).toEqual(contracts.schema.entitlement_products);
  });

  it('schema.entitlement_statuses → src/lib/entitlements ENTITLEMENT_STATUSES constant', async () => {
    const mod = await import('../lib/entitlements');
    expect([...mod.ENTITLEMENT_STATUSES]).toEqual(contracts.schema.entitlement_statuses);
  });

  // ---- scrape-outcome vocabulary (Spec 44 §3, WF2 2026-07-31) ----
  // Triple agreement: _contracts.json <-> migration 236's named CHECK <->
  // the scraper's literal frozenset (first Python-side consumer — the
  // fs-read+regex mechanism handles .py exactly as it handles .sql). The
  // LIVE constraint is additionally pinned against the contract by
  // src/tests/db/236_permit_scrape_outcomes.db.test.ts, and the python
  // frozenset against the contract by scripts/tests/
  // test_scrape_outcome_persistence.py — an outcome addition cannot drift
  // between contract, CHECK, and writer.
  it('schema.scrape_outcomes → migration 236 chk_permit_scrape_outcomes_outcome CHECK', () => {
    const sql = fs.readFileSync(
      path.join(REPO_ROOT, 'migrations/236_permit_scrape_outcomes.sql'),
      'utf8',
    );
    const pattern = new RegExp(
      `chk_permit_scrape_outcomes_outcome CHECK \\(\\s*outcome IN \\(\\s*${quotedList(contracts.schema.scrape_outcomes)}\\s*\\)`,
    );
    expect(sql).toMatch(pattern);
  });

  it('schema.scrape_outcomes → aic-scraper-nodriver.py OUTCOME_VOCABULARY frozenset', () => {
    const py = fs.readFileSync(
      path.join(REPO_ROOT, 'scripts/aic-scraper-nodriver.py'),
      'utf8',
    );
    const pattern = new RegExp(
      `OUTCOME_VOCABULARY = frozenset\\(\\{\\s*${quotedList(contracts.schema.scrape_outcomes)},\\s*\\}\\)`,
    );
    expect(py).toMatch(pattern);
  });

  it('schema.scrape_outcomes carries exactly 8 distinct outcomes', () => {
    expect(contracts.schema.scrape_outcomes).toHaveLength(8);
    expect(new Set(contracts.schema.scrape_outcomes).size).toBe(8);
  });

  // ADR existence check: every accepted ADR in the docs/adr/ index must
  // exist as a non-empty file. Prevents accidental deletion that would
  // strand the source-file `// ADR:` header references.
  const adrs = [
    '001-dual-code-path.md',
    '002-polymorphic-lead-views.md',
    '003-on-delete-cascade-on-permits-fk.md',
    '004-manual-create-index-concurrently.md',
    '005-hardcoded-retry-after-60.md',
    '006-firebase-uid-not-fk.md',
    '007-supabase-auth-uuid-fk.md',
  ];
  for (const adr of adrs) {
    it(`ADR exists and is non-empty: docs/adr/${adr}`, () => {
      const p = path.join(REPO_ROOT, 'docs', 'adr', adr);
      const stats = fs.statSync(p);
      expect(stats.size).toBeGreaterThan(500);
    });
  }

  // Canary: prove the test would actually catch drift. Mutate a known
  // value in a copy of the contracts and confirm the rule fails.
  it('canary — fails when a contract value drifts (proves the assertion is real)', () => {
    const fakeValue = 999_999;
    const fakePattern = new RegExp(`MAX_RADIUS_KM\\s*=\\s*${fakeValue}\\b`);
    const filePath = path.join(REPO_ROOT, 'src/features/leads/lib/distance.ts');
    const contents = fs.readFileSync(filePath, 'utf8');
    expect(fakePattern.test(contents)).toBe(false);
  });
});
