// SPEC LINK: docs/specs/02-web-admin/86_control_panel.md §5
//            docs/specs/01-pipeline/88_parcel_cost_model.md §2.3
//            docs/specs/01-pipeline/124_step_standard_policy.md (R-AU)
import { describe, expect, it } from 'vitest';
import * as fs from 'node:fs';
import * as path from 'node:path';
import {
  deltaExceeds50pct,
  LOGIC_VAR_DEFAULTS,
  LOGIC_VAR_ENUMS,
  ConfigUpdatePayloadSchema,
  LogicVariableUpdateSchema,
  TradeConfigUpdateSchema,
  ScopeMatrixUpdateSchema,
  PricingRateUpdateSchema,
  PricingLineUpdateSchema,
  PRICING_RATE_FIELDS,
  PRICING_LINE_FIELDS,
} from '@/lib/admin/control-panel';
import { GROUPS, JSON_KEYS } from '@/features/admin-controls/components/GlobalConfigCard';

const REPO_ROOT = path.resolve(__dirname, '..', '..');

// ─────────────────────────────────────────────────────────────────────────────
// Delta Guard — pure function tests
// ─────────────────────────────────────────────────────────────────────────────

describe('deltaExceeds50pct — Delta Guard utility', () => {
  it('returns false when draft equals default', () => {
    expect(deltaExceeds50pct('los_base_divisor', 10000)).toBe(false);
  });

  it('returns false when draft deviates exactly 50% (boundary: not strictly greater)', () => {
    // Default = 10000; 50% of 10000 = 5000. 10000 - 5000 = 5000 → deviation = 0.5, not > 0.5
    expect(deltaExceeds50pct('los_base_divisor', 5000)).toBe(false);
  });

  it('returns true when draft deviates more than 50% below default', () => {
    // 4999 → deviation = 5001/10000 = 0.5001 > 0.5
    expect(deltaExceeds50pct('los_base_divisor', 4999)).toBe(true);
  });

  it('returns true when draft deviates more than 50% above default', () => {
    // Default = 10000; 15001 → deviation = 5001/10000 > 0.5
    expect(deltaExceeds50pct('los_base_divisor', 15001)).toBe(true);
  });

  it('returns false for unknown key (no default to compare against)', () => {
    expect(deltaExceeds50pct('nonexistent_key', 999)).toBe(false);
  });

  it('returns false when default is 0 (cannot compute ratio)', () => {
    const overrides = { some_key: 0 };
    expect(deltaExceeds50pct('some_key', 1000, overrides)).toBe(false);
  });

  it('handles negative defaults (expired_threshold_days = -90)', () => {
    // Default = -90; -135 → deviation = 45/90 = 0.5 → false
    expect(deltaExceeds50pct('expired_threshold_days', -135)).toBe(false);
    // -136 → deviation > 0.5 → true
    expect(deltaExceeds50pct('expired_threshold_days', -136)).toBe(true);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// LOGIC_VAR_DEFAULTS — verify all expected keys are present
// ─────────────────────────────────────────────────────────────────────────────

/** Q-J: list-typed seed variables (hidden "internal"): never in LOGIC_VAR_DEFAULTS or LOGIC_VAR_ENUMS, so they sit outside the expected numeric/enum set. */
const LIST_SEED_KEYS = ['resolve_bylaws_population_zone_classes', 'compute_maxbld_scenarios_population_parcel_ids', 'semi_detect_zone_classes', 'semi_ask_two_parcel_zone_classes'];

const EXPECTED_LOGIC_VAR_KEYS = [
  // batch-2 Phase 0.9 I5 (2026-09-16) — geocode_permits' three. THREE and not one: the
  // coverage bound is the step's only pre-conversion literal (Rule 3), and the other two are
  // REQUIRED on the ENRICHER profile by d7668b8a's x-profile amendment. Declaring the literal
  // "none" for either would have been legal and would have re-created the ER-D1 silence 0.10
  // had just paid to remove, so both name real, seeded, admin-visible variables.
  'geocode_permits_coverage_warn_pct', // I5 (2026-09-16) — the ONLY literal threshold the pre-conversion file contained (95, twice); shipped RED on purpose, ledgered GP-D1
  'geocode_permits_heartbeat_minutes', // I5 (2026-09-16) — execution.heartbeat_minutes_from_config; a non-finite resolution THROWS rather than silently disabling the ticker
  'geocode_permits_lock_timeout_ms', // I5 (2026-09-16) — execution.lock_timeout_ms_from_config; the shared txn holds a full re-join plus a destructive retraction on a table five steps read
  // C6-2 classify_permit_phase ② (2026-10-25, migration 291) — the epoch-default cutoff (CPP-D3, pinned 1970) and the
  // two ENRICHER-profile intervals, the geocode_permits form.
  'classify_permit_phase_issued_date_floor_year', // the legacy issued_date epoch-date literal as a pinned year (Spec 132 §core.8)
  'classify_permit_phase_heartbeat_minutes', // execution.heartbeat_minutes_from_config
  'classify_permit_phase_lock_timeout_ms', // execution.lock_timeout_ms_from_config
  'enrich_parcels_defer_threshold_rows', // Spec 43/47 §8.7 — B2 per-pass scope-defer threshold (R3-B8)
  'enrich_parcels_heartbeat_minutes', // WF3 cloud-parity FIX 3.2b (2026-09-03) — optimal-config stream progress heartbeat interval
  'enrich_parcels_pass_statement_timeout_minutes', // WF3 enrich_parcels stall commit 1 (2026-09-03) — bounded, LOUD SET LOCAL statement_timeout for passes 1-4
  'enrich_parcels_lock_timeout_ms', // WF3 enrich_parcels stall commit 1 (2026-09-03) — bounded, LOUD SET LOCAL lock_timeout for passes 1-4
  'enrich_parcels_scope_recovery_batch_size', // WF3 EP-D14 (2026-09-10) — pass-5 D4' recovery batch size (incremental mode; --full stamps set-based)
  'enrich_parcels_pending_scope_warn_max', // WF3 EP-D14 (2026-09-10) — pre_write WARN bound on pending pass-3 scope parcels before pass 5
  'enrich_parcels_ambiguous_zone_max_pct', // V3 ledger A8 (2026-10-17) — parcels_ambiguous_zone_count WARN bound, formerly the literal "pct <= 5"
  // V3 ledger E (2026-10-17) — refresh_snapshot's windows (pinned to their metric names) and cost_oor bounds.
  'refresh_snapshot_updated_24h_window_hours', 'refresh_snapshot_updated_7d_window_days', 'refresh_snapshot_updated_30d_window_days', 'refresh_snapshot_cost_oor_min_cad', 'refresh_snapshot_cost_oor_max_cad',
  // V3 ledger E (2026-10-17) — assert_global_coverage's three former SQL interval literals.
  'assert_global_coverage_pre_permit_aged_months', 'assert_global_coverage_engine_health_window_hours', 'assert_global_coverage_forecast_lookback_years',
  // V3 ledger E (2026-10-17) — assert_data_bounds' six former SQL literals.
  'assert_data_bounds_recent_window_hours', 'assert_data_bounds_ghost_last_seen_days', 'assert_data_bounds_ancient_hearing_before_year', 'assert_data_bounds_ancient_inspection_before_year', 'assert_data_bounds_lot_size_max_sqm', 'assert_data_bounds_max_height_max_m',
  'enrich_parcels_scope_retire_after_hours', // WF3 EP-PASS3-BACKLOG (2026-09-15) — retention window for a PRIOR run's unconsumed pass-3 scope rows, retired at step start
  // Batch-2 row 2.1 `enrich_ravines` (2026-09-18, commit 1) — 8 vars, seeded at commit 1 ahead of
  // the compute/shell landing at commit 2b (Rule 3 externalization; RV-L3 removed an 8th proposed
  // var — the invalid-geometry ratio stays a pinned literal, no contract_read hook can read config;
  // WF2 L1b, McDonald's Airtight, 2026-09-26, deferred it again pending a heavy DB run).
  'enrich_ravines_distance_coverage_pass_pct',
  'enrich_ravines_distance_coverage_warn_pct',
  'enrich_ravines_heartbeat_minutes',
  'enrich_ravines_lock_timeout_ms',
  'enrich_ravines_phase_timeout_minutes',
  'enrich_ravines_distance_plausible_min_magnitude_m',
  'enrich_ravines_distance_plausible_max_m',
  'enrich_ravines_distance_collapse_floor_m', // output-panel O4 (2026-09-18) — degrees-not-metres collapse floor
  // Batch-2 row 2.2 `enrich_heritage` (2026-09-20, commit 2) — 10 vars, Rule 3 externalization.
  'enrich_heritage_address_levenshtein_threshold',
  'enrich_heritage_unlinked_point_warn_pct',
  'enrich_heritage_unlinked_point_fail_pct',
  'enrich_heritage_designated_min_count',
  'enrich_heritage_part_iv_min_count',
  'enrich_heritage_heartbeat_minutes',
  'enrich_heritage_lock_timeout_ms',
  'enrich_heritage_phase_timeout_minutes',
  'enrich_heritage_designated_share_plausible_max_pct', // Reality-Check §7 — designated-share ceiling
  'enrich_heritage_designated_count_collapse_floor', // Reality-Check O4-class §7 — designated-count collapse floor
  // Batch-2 row 3.10 `enrich_centreline` (2026-10-01, commit ②) — 19 vars: 12 legacy literals (Rule 3) +
  // 3 ENRICHER runner knobs (D3) + 4 D4 corner/through share plausibility bounds.
  'enrich_centreline_unlinked_warn_pct',
  'enrich_centreline_unlinked_fail_pct',
  'enrich_centreline_name_coverage_warn_min_pct',
  'enrich_centreline_intersection_null_warn_pct',
  'enrich_centreline_address_null_warn_pct',
  'enrich_centreline_proximity_m',
  'enrich_centreline_abut_m',
  'enrich_centreline_through_opposite_tol_deg',
  'enrich_centreline_pair_cap',
  'enrich_centreline_parallel_tol_deg',
  'enrich_centreline_azimuth_sample_m',
  'enrich_centreline_round_scale',
  'enrich_centreline_heartbeat_minutes',
  'enrich_centreline_lock_timeout_ms',
  'enrich_centreline_phase_timeout_minutes',
  'enrich_centreline_corner_share_plausible_min_pct',
  'enrich_centreline_corner_share_plausible_max_pct',
  'enrich_centreline_through_share_plausible_min_pct',
  'enrich_centreline_through_share_plausible_max_pct',
  'step_post_check_statement_timeout_minutes', // WF3 EP-D17 (2026-09-10) — default ceiling for an every_run invariants[]/plausibility[] entry with no declared statement_timeout
  'parcels_dead_tuple_ratio_warn_max', // WF3 EP-D17 (2026-09-10) — WARN bound + execution.maintenance trigger threshold for parcels' pg_stat_user_tables dead_ratio
  'step_post_check_concurrency', // WF3 EP-D17 output-panel fix F7 (2026-09-10) — batch width cap for concurrent invariants[]/plausibility[] entries
  'parcels_maintenance_timeout_minutes', // WF3 EP-D17 output-panel fix F5 (2026-09-10) — declared ceiling for the execution.maintenance VACUUM statement
  'refresh_snapshot_read_statement_timeout_minutes', // WF3 wf3_deep_scrapes_failures (2026-09-18, cause B) — per-statement SET statement_timeout for runRecorderPhase's main + optional reads
  'refresh_snapshot_phase_deadline_minutes', // WF3 wf3_deep_scrapes_failures (2026-09-18, cause B) — wall-clock phase deadline over runRecorderPhase's main and optional read loops
  // Pilot 9 commit 7b (2026-09-04, Ask 5 externalization, Spec 78 §P3C.1/§P3C.2) — the 7 pass-4 comp literals.
  'enrich_parcels_comp_lot_tol',
  'enrich_parcels_comp_knn_overfetch',
  'enrich_parcels_comp_top_n',
  'enrich_parcels_comp_over_capture_clamp',
  'enrich_parcels_comp_fsi_min_plausible',
  'enrich_parcels_comp_fsi_max_plausible',
  'enrich_parcels_comps_window_years',
  // Pilot 9 commit 7b — OPTCFG_BATCH, pass-5 stream batchSize, the bbox degree divisor.
  'enrich_parcels_optcfg_batch_size',
  'enrich_parcels_pass5_stream_batch_size',
  'enrich_parcels_bbox_degree_divisor',
  'enrich_parcels_sixplex_subdivide_max_vertices', // Spec 65 §P2A A4 (2026-10-08) — ST_Subdivide vertex cap for the sixplex map-area point-on-surface test
  // Pilot 9 commit 7b (Spec 65 §3a DEC-4) — the zoning_class-coverage PASS/WARN floors (95/90).
  'enrich_parcels_zone_class_pct_pass_floor',
  'enrich_parcels_zone_class_pct_warn_floor',
  // Operator 2026-10-19 (Q-MS-1/Q-MS-2; Spec 65 §2 step 7; migration 277) — major-street membership distances and the residential-share bounds.
  'enrich_parcels_major_street_frontage_m',
  'enrich_parcels_major_street_flank_m',
  'enrich_parcels_major_street_res_pct_fail_floor',
  'enrich_parcels_major_street_res_pct_warn_ceiling',
  // Pilot 9 commit 7b — NEW: the pass-5 timeout bound (Ask 7). `enrich_parcels_comps_as_of_date`
  // (the comps clock-anchor override, Fold G3) was declared here too but REMOVED at commit
  // 7e/2 (2026-09-07): resolveConfig's invalidReason (scripts/lib/step/config.js:76-81) is
  // unconditionally numeric-only, so a nullable/string override throws on_invalid:"fail" on
  // every real invocation — found running this pilot's own G2' golden capture. The MANDATORY
  // seam (ctx.clock.asOfDate(), no bare now()::date literal) is unaffected; only the OPTIONAL
  // operator-override capability was dropped. See docs/reports/review_followups.md (MED).
  'enrich_parcels_pass5_timeout_minutes',
  // Spec 130 link_parcel_abutments (McBylaw Phase 2 inputs B, 2026-10-08) — admin group "Source Ingestion";
  // the 6 tunables read by scripts/lib/compute/link-parcel-abutments.js (Rule 3: nothing hidden).
  'abut_touch_tolerance_m',
  'abut_min_shared_len_m',
  'abut_bbox_pad_deg',
  'abut_street_search_deg',
  'fya_est_min_m',
  'fya_est_max_m',
  // Spec 134 resolve_bylaws (Layer 2, migration 282, 2026-10-22) — admin group "Layer 2 By-law Resolution"; the population list is a list-typed
  // variable (Q-J, seed loader type "list") hidden "internal" until the admin card renders lists.
  'resolve_bylaws_batch_size',
  'resolve_bylaws_conflict_max',
  'resolve_bylaws_equivalence_every_nth',
  'resolve_bylaws_storage_budget_mb',
  'resolve_bylaws_class_cap',
  'resolve_bylaws_scenario_axis_warn_max',
  'resolve_bylaws_not_evaluated_warn_pct',
  'fya_placeholder_street_radius_m', // front setback placeholder (operator ruling 2026-10-29, card FS-SB2)
  'fya_placeholder_street_min_n', // front setback placeholder (operator ruling 2026-10-29, card FS-SB2)
  'fya_placeholder_zone_radius_m', // front setback placeholder (operator ruling 2026-10-29, card FS-SB2)
  'fya_placeholder_zone_min_n', // front setback placeholder (operator ruling 2026-10-29, card FS-SB2)
  // Spec 131 compute_maxbld_scenarios (Layer 3, MB-31 increment 1, 2026-11-02) — admin group "Source Ingestion"; the population parcel-id list is a list-typed
  // variable (Q-J, seed loader type "list") hidden "internal" and sits in LIST_SEED_KEYS, not here (operator answer CARD-mb31-fullsuite-pins, pending).
  's1_ceiling_min_m',
  // MB-27 inc3 E8 (operator 2026-11-08 E8 5a: the circulation share 0.10 and the minimum unit size 30 m2 net registered now, DB mirror in the held migration, DL-10): +2 keys
  'houseplex_circulation_share',
  'houseplex_unit_min_net_m2',
  // MB-118 (task-508, RR-0758 A; LC-65): the pinned houseplex minimum, DB row by migration 339 (written, not applied): +1 key
  'houseplex_min_units',
  's1_floor_assembly_m',
  's1_parapet_m',
  's2_first_floor_above_grade_m',
  // MB-27 increment 2 (M-462, 69a:600): the cited rafter-span / roof-assembly-depth settings table, pinned min = max
  'compute_maxbld_scenarios_rafter_span_1_m',
  'compute_maxbld_scenarios_roof_assembly_depth_1_m',
  'compute_maxbld_scenarios_rafter_span_2_m',
  'compute_maxbld_scenarios_roof_assembly_depth_2_m',
  'compute_maxbld_scenarios_rafter_span_3_m',
  'compute_maxbld_scenarios_roof_assembly_depth_3_m',
  'compute_maxbld_scenarios_rafter_span_4_m',
  'compute_maxbld_scenarios_roof_assembly_depth_4_m',
  // MF-37 admin media library (Wave 1 decision batch items 2 and 4, 2026-11-09): admin group "Admin Media", migration 301
  'media_upload_max_bytes',
  'media_signed_url_ttl_seconds',
  'media_list_page_max',
  'media_list_cache_seconds',
  'media_storage_timeout_ms',
  // MF-40 admin ads and placements (operator "Mf-40 agreed", 2026-11-10; plan fold 7): admin group "Admin Placements", migration 302
  'admin_placement_default_flight_days',
  'admin_placement_max_horizon_days',
  // MF-45 the monthly report allowance (operator rulings 2026-11-10, plan 20 and trial 20; 2026-11-11 "change ... in the amdin"): admin group "MaxBLD Plan", migration 303
  'parcel_tool_report_limit_plan',
  'parcel_tool_report_limit_trial',
  // MF-47 the checkout row (RULED 2026-11-14): Pro allowance, trial months, tax switch, overage switch + default cap, meter time limit: group "MaxBLD Plan", migration 322
  'parcel_tool_report_limit_pro',
  'parcel_tool_trial_months',
  'stripe_tax_enabled',
  'parcel_tool_overage_enabled',
  'parcel_tool_overage_cap_default',
  'parcel_tool_meter_statement_timeout_ms',
  // MF-62 the report loading state pace (operator 2026-11-11 "Mf-62 - yes", D-2 a: minimum 6 s, skip after 2 s): admin group "MaxBLD Report", migration 306
  'report_check_min_ms',
  'report_check_skip_after_ms',
  // MF-62 follow-up (operator 2026-11-11, the processing sequence: a pause, the ready line, then the report): the ready-line hold, migration 312
  'report_check_ready_hold_ms',
  // MF-110 (task-487; RR-0667 ASK 3; RR-0686 Q2 and Q5) the neighbours settings: five reaches, the since date, the card count; admin group "MaxBLD Report", migration 338
  'nearby_coa_reach_m_detached',
  'nearby_coa_reach_m_secondary_suite',
  'nearby_coa_reach_m_rear_suite',
  'nearby_coa_reach_m_houseplex',
  'nearby_coa_reach_m_renovation_expand',
  'nearby_coa_since_date',
  'nearby_coa_cards_max',
  // MF-124 (task-502; IMG-1 b: six lot-size bands) the five concept picture lot-size band edges in m2: admin group "MaxBLD Report", migration 341
  'report_image_lot_size_edge1_m2',
  'report_image_lot_size_edge2_m2',
  'report_image_lot_size_edge3_m2',
  'report_image_lot_size_edge4_m2',
  'report_image_lot_size_edge5_m2',
  // MF-53 the choose-your-lot map neighbours (DECISIONS-v3 item 2, operator 2026-11-11 "b"): admin group "Parcel Lookup", migration 307
  'parcel_map_neighbour_radius_m',
  'parcel_map_neighbour_limit',
  // Spec 78 O-4 semi detector (operator "semi all y" 2026-11-13, D4): admin group "Parcel Lookup", migration 320
  'semi_doubt_enabled',
  'semi_doubt_max_link_parcels',
  'semi_doubt_min_shared_len_m',
  'semi_auto_max_shared_len_m',
  // MF-83 group 3 lot view eligibility and edge classes (plan-group3.md D-G3-3, operator "Accepted" 2026-11-15): admin group "Parcel Lookup", migration 325
  'lotview_require_convex',
  'lotview_convex_tol',
  'lotview_min_rectangularity',
  'lotview_front_max_angle_deg',
  'lotview_front_dist_tol_m',
  'lotview_rear_max_angle_deg',
  'lotview_run_max_turn_deg',
  // MF-19 Add lot size (operator 2026-11-11 D-1..D-8 "all as recommmended"): the switch (hidden internal, off) and the four
  // "MaxBLD Lot Size" settings (D-2 range, D-3 City ratio, D-4 entries a day), migration 305
  'user_lot_size_entry_enabled',
  'user_lot_size_min_sqm',
  'user_lot_size_max_sqm',
  'user_lot_size_city_ratio_max',
  'user_lot_size_entries_per_day',
  // MF-19 plan v3 (operator 2026-11-15 R-5 a): the side range of the width and depth entry, migration 324
  'user_lot_size_side_min_m',
  'user_lot_size_side_max_m',
  // task-555 (dated 2026-12-21; MF-143, PLAN-555-v4 section 5 pin 6; RR-1226): the house-details entry, migration 347: the switch (hidden internal, off,
  // seed bounds 0-0) and the four "MaxBLD Report" settings (the footprint bounds in sq ft, the storeys maximum, the entries a day). Prior pin: the list without them.
  'house_details_entry_enabled',
  'house_details_footprint_min_sqft',
  'house_details_footprint_max_sqft',
  'house_details_storeys_max',
  'house_details_entries_per_day',
  // task-556 (dated 2026-12-21; MF-144, PLAN-556-v5 section 3.4; RR-1241, RR-1259 item 1): the wild-mistake ratio, migration 348, group "MaxBLD Report".
  'house_details_footprint_lot_ratio_max',
  // FIX.PROJ (task-372, D9; core.8): the report projection's pinned lot-size window, group "MaxBLD Lot Size" (seed only)
  'maxbld_report_lot_size_implausible_min_sqm',
  'maxbld_report_lot_size_implausible_max_sqm',
  // MB-93 the internal preview switch (operator 2026-11-11 "D-1 b and D-2 to D-8 a", D-3 a): admin group "MaxBLD Internal Preview", migration 308
  'maxbld_internal_preview_enabled',
  'footprint_shape_factor',
  'fya_placeholder_ring_depth',
  'fya_placeholder_ring_min_n',
  'compute_maxbld_scenarios_bbox_degree_divisor', // MB-31 (e) / MB-35 D-4 (operator "a yes" 2026-11-11): the zone-pool bbox divisor, migration 310
  'compute_maxbld_scenarios_batch_size',
  'compute_maxbld_scenarios_max_detail_keys', // MB-119 (task-507, RR-0844 a): the cap of the scenario_census breakdowns, admin group Source Ingestion, migration 340
  'compute_maxbld_scenarios_min_main_dwelling_gfa_m2',
  'compute_maxbld_scenarios_suite_interior_gfa_share', // MB-27 increment 6 (migration 330): the renovation settings
  'compute_maxbld_scenarios_reno_basement_livable_share',
  'compute_maxbld_scenarios_relief_frontage_max_m', // 10.5.40.71(3) clause-cited setting (M-404) // MB-27 increment 5 Part B (migration 316): the four settings the garden-suite engine reads
  'compute_maxbld_scenarios_min_suite_gfa_m2',
  'compute_maxbld_scenarios_plate_min_dimension_m',
  'compute_maxbld_scenarios_suite_gfa_lt_main_margin_sqm',
  'fya_porch_allowance_m', // front-yard averaging porch allowance (operator ruling 2026-10-19; Spec 69a M-205(1) note; Spec 131 LC-58)
  'abut_parcels_with_abutments_warn_pct', // H6 QA ruling 2026-10-16 item 2 — the abutment-share WARN floor
  'centreline_propagation_coverage_min', // Spec 62 §8e L24c — enrich-permits propagation coverage gate
  'road_overlay_distance_m', // Spec 58 — seeded for WF2 enrich-parcels (F-C2)
  'reno_coa_uplift_pct', // Spec 65 §6 SC-3 — new-build CoA uplift over max-build GFA
  'reno_kitchen_gfa_pct', // Spec 65 §6 SC-3 — kitchen reno as %-of-footprint
  'reno_bath_gfa_pct', // Spec 65 §6 SC-3 — bath reno as %-of-footprint
  'mislink_footprint_lot_tol', // Spec 65 §5 (WF3-A) — mislink guard tolerance (footprint > lot)
  'max_build_lot_min_sqm', // Spec 65 §4 MB-2 (WF3 S0.1, Rule 3 / R-G) — promoted LOT_MIN_SQM literal (50 m²)
  'max_build_lot_max_sqm', // Spec 65 §4 MB-2 (WF3 S0.1, Rule 3 / R-G) — promoted LOT_MAX_SQM literal (2000 m²)
  // Spec 88 §2.1 / Spec 43 step #23 (WF3 S0.2, 2026-09-21/22) — the product-scope
  // cur_floor_gfa_sqm bound (compute_parcel_cost_estimates buildSourceSql/buildZoneSql).
  // Found MISSING here during the slice-0 peel (2026-09-22): declared in the S0.2 commit's
  // seed/descriptor/GROUP_ORDER but never added to this test's expected set — a
  // pre-existing S0.2 completeness gap, fixed here (not a peel finding of its own, but
  // required to keep this suite honest once the peel's own regeneration surfaced it).
  'product_scope_max_existing_gfa_sqm',
  'max_build_min_dimension_m', // Spec 65 §4 MB-3 (WF3 Phase 1 D-C) — viability floor for build dims
  'storey_height_m', // Spec 65 §6 SC-4 — residential storey-height (max-build derivation)
  // Spec 65 §7 (Phase 3) — accessory garage + laneway/garden rear-suite by-law constants.
  'garage_min_lot_sqm', 'garage_max_gfa_sqm', 'garage_min_footprint_sqm', 'accessory_max_coverage_pct',
  'car_footprint_sqm', 'laneway_suite_max_gfa_sqm', 'laneway_suite_min_lot_sqm', 'laneway_suite_min_rear_yard_m',
  'min_soft_landscaping_pct', 'laneway_suite_storeys', 'garden_suite_storeys',
  'garden_suite_min_lot_sqm', 'garden_suite_min_rear_yard_m', 'garden_suite_max_gfa_sqm',
  'los_multiplier_bid',
  'los_multiplier_work',
  'los_penalty_tracking',
  'los_penalty_saving',
  'los_base_cap',
  'los_base_divisor',
  'stall_penalty_precon',
  'stall_penalty_active',
  'expired_threshold_days',
  'liar_gate_threshold',
  'coa_stall_threshold',
  'inspection_stall_days',        // WF3-E1
  'stale_closure_abort_pct',      // WF3-E2
  'pending_closed_grace_days',    // WF3-E3
  'pre_permit_expiry_months',     // WF3-E4
  'pre_permit_stale_months',      // WF3-E4
  'coa_freshness_warn_days',          // WF3-E5 (legacy name; retires at the assert_coa_freshness ③ cutover)
  'assert_coa_freshness_warn_max_days', // WF3-E5 (step-owned copy, migration 270, R-DE (v))
  'scrape_early_phase_threshold_pct', // WF3-E6
  'scrape_stale_days',                // WF3-E6
  'calibration_min_sample_size',
  'urban_coverage_ratio',
  'suburban_coverage_ratio',
  'trust_threshold_pct',
  'commercial_shell_multiplier',
  'placeholder_cost_threshold',
  'cost_outlier_ceiling_cad',
  'desc_null_rate_warn_pct',
  'builder_null_rate_warn_pct',
  'cost_est_null_rate_warn_pct',
  'cost_est_min_tiers',
  'cost_est_legacy_cost_ceiling_cad', // WF2 P13-1/P13-2 — legacy cost magnitude ceiling
  'cost_est_legacy_gfa_ceiling_sqm',  // WF2 P13-1/P13-2 — legacy modeled-GFA magnitude ceiling
  'permit_declared_cost_ceiling',     // WF2 P13-2 — Liar's-Gate upper sentinel
  'calibration_freshness_warn_hours',
  'coa_forward_link_sub085_warn_pct', // WF2 P12-B2 — CoA forward-link sub-0.85 identity-floor share watch
  'lifecycle_unclassified_max',
  'lifecycle_live_status_null_warn_count', // WF2 P3 — WARN threshold for live_status_null_count + never_classified_count drain-lag breakouts
  'scraper_error_rate_warn_pct',
  'scraper_latency_p50_warn_ms',
  'scraper_empty_streak_warn',
  'urgency_overdue_days',
  'urgency_upcoming_days',
  'score_tier_elite',
  'score_tier_strong',
  'score_tier_moderate',
  'los_decay_divisor',              // WF1 spec 81 — asymptotic decay curve steepness
  'cost_model_coverage_warn_pct',
  // WF1 §3.A re-key tail (Task #89, mig 163) — cost-coverage gate FAIL pcts +
  // matrix-miss/PTC-skip telemetry thresholds for compute-cost-estimates +
  // compute-coa-cost-estimates audit gates.
  'cost_model_coverage_fail_pct',
  'cost_matrix_miss_warn_pct',
  'cost_matrix_miss_fail_pct',
  'cost_ptc_skipped_warn_pct',
  // WF2 §3-ARCHETYPE (2026-07-06) — the archetype cost ladder's tunable guards +
  // T4-scoped matrix-miss thresholds (compute-cost-estimates + compute-coa-cost-
  // estimates audit gates). Seeded in logic_variables.json Phase 0.
  'cost_t4_matrix_miss_warn_pct',
  'cost_t4_matrix_miss_fail_pct',
  'archetype_nofit_residential_warn_pct',
  'archetype_t1_fsi_min',
  'archetype_t1_fsi_max',
  'archetype_t1_total_cap',
  'archetype_t2_reno_line_cap',
  'archetype_t2_build_line_cap',
  'archetype_t2_build_line_min',
  'archetype_t3_total_cap',           // WF3 F2 — T3 per-unit absolute cap
  'coa_cost_coverage_fail_pct',
  'coa_match_conf_high',
  'coa_match_conf_medium',
  'snapshot_coa_conf_high',
  'spatial_match_max_distance_m',  // E18
  'spatial_match_confidence',      // E18
  'link_parcels_confidence_address_points_exact', // T1, pilot 7
  'link_parcels_confidence_exact_address',        // T2, pilot 7
  'link_parcels_confidence_spatial_polygon',      // T3, pilot 7
  'link_parcels_confidence_name_only',            // T4, pilot 7
  'link_parcels_link_rate_warn_pct',              // T5, pilot 7
  'link_parcels_retraction_ratio_fail_pct',       // WF2 L1 (McDonald's Airtight, 2026-09-26) — LP-D12, Rule 3
  'coa_unmatched_threshold_pct',   // WF2 R5.2 — day-1 unmatched threshold for link-coa-to-parcels
  'coa_parcel_conf_tier1a',        // WF2 R5.2 — Tier 1a parcel match confidence
  'coa_parcel_conf_tier1b',        // WF2 R5.2 — Tier 1b parcel match confidence
  'coa_scope_unmapped_threshold_pct',  // WF1 R5.3 — day-1 unmapped threshold for classify-coa-scope
  'coa_trades_unmapped_threshold_pct', // WF1 R5.4 — day-1 unmapped threshold for classify-coa-trades (R8 fold #1)
  'coa_cost_coverage_threshold_pct',   // WF1 R5.5 — day-1 coverage threshold for compute-coa-cost-estimates (review fold #13)
  'coa_inherit_from_permit_min_confidence', // WF1 R5.6 — fuzzy-match confidence floor for link-coa.js permit→CoA enrichment (Spec 42 §6.X)
  'massing_shed_threshold_sqm',    // E19
  'massing_garage_max_sqm',        // E19
  'massing_nearest_max_distance_m', // E19
  'link_massing_bbox_degree_divisor', 'link_massing_round_scale', // V3 ledger E (2026-10-17) — were DEGREES_PER_METRE_DIVISOR / ROUND_SCALE
  // ── Spec 122 §1.2a P4, LINK pilot (link_massing conversion, 2026-08-27) ────
  // The step declared three tunables and registered all three; its ONE verdict-bound
  // threshold and its two WRITTEN confidences were bare literals with zero registered
  // variables — the link-rate floor at two sites (the comparison and a duplicated
  // '>= 50%' render string), each confidence at two sites across two code paths that
  // had to agree by hand. Seeded (mig-099 seed contract, no migration), rendered under
  // GROUPS "Spatial & Massing". The link-rate floor is the verdict bound, reached
  // through `checks[].limit_from_config`.
  'link_massing_link_rate_fail_pct',
  'link_massing_centroid_confidence',
  'link_massing_nearest_confidence',
  'link_massing_mass_retraction_ratio_fail_pct', // WF2 L1 (McDonald's Airtight, 2026-09-26) — D-20, Rule 3
  'link_massing_rows_changed_ratio_warn_pct',    // WF2 L1 (McDonald's Airtight, 2026-09-26) — D-5, Rule 3
  // batch-2 I4 (link_neighbourhoods, LINK 3/3, 2026-09-16) — the same P4-externalization
  // class again: pre-conversion the WARN floor (95) and the FAIL floor (50) were bare
  // literals at scripts/link-neighbourhoods.js:346, each spelled TWICE (the comparison and
  // a duplicated render string), and the no-match population had no bound at all. All three
  // are seeded and rendered under a new GROUPS entry, "Neighbourhood Linking". The two rate
  // floors are verdict bounds reached through `checks[].limit_from_config` (declared
  // `pct >= N`, the direct floor form — NOT link_massing's/link_parcels' complement
  // encoding, which those rows use only because their own bounds predate `pct >=`).
  // The no-match ceiling bounds a WARN-only observational row and carries on_invalid
  // "clamp"; its default is 0 because 0 is what it MEASURES (every coordinate-bearing
  // permit is linked), never because zero was assumed.
  'link_neighbourhoods_link_rate_warn_pct',
  'link_neighbourhoods_link_rate_fail_pct',
  'link_neighbourhoods_no_match_warn_count',
  'link_neighbourhoods_loaded_warn_min', // V3 ledger A8 (2026-10-17) — neighbourhoods_loaded WARN floor, formerly the literal "value_min 1"
  'wsib_fuzzy_match_threshold',       // E20
  // C1 pilot 4 (link_wsib, MATCHER, 2026-08-28) — T2-T8. Same P4-externalization class
  // as link_massing's trio above: T2 is the verdict-bound link-rate floor (LW-D1, reached
  // through checks[].limit_from_config, pct >= form); T3-T5 are the three written
  // confidences (one per tier); T6 is the entity fan-in WARN; T7 (the tier-3-full
  // convergence-loop bound) was retired by O4 row 6; T8 (WF3-F, LW-D14) is the tier3_token_overlap FAIL floor. Seeded via
  // scripts/seeds/logic_variables.json, rendered under GROUPS "WSIB Matching".
  'link_wsib_link_rate_warn_pct',
  'link_wsib_tier1_confidence',
  'run_stranded_after_minutes', // one-reaper-rule WF2 (2026-09-29, 833caab4) — reconcile's stranded-run age floor (retired env RECONCILE_STRANDED_AFTER_MINUTES)
  'run_heartbeat_fresh_minutes', // one-reaper-rule WF2 (2026-09-29, 833caab4) — a live heartbeat younger than this spares a running row
  'link_wsib_tier2_confidence',
  'link_wsib_tier3_confidence',
  'link_wsib_entity_fanin_warn',
  'link_wsib_mass_relink_max_pct', // O4 row 6 (2026-10-03) — the mass-relink guard ceiling; replaced the retired T7
  'link_wsib_exact_name_min_length', 'link_wsib_fuzzy_name_min_length', // V3 ledger E (2026-10-17) — were EXACT/FUZZY_LENGTH_FLOOR
  'link_wsib_tier3_token_overlap_fail_pct',
  // C1 pilot 5 (link_parcel_addresses, MATERIALIZER, 2026-08-29) — T1-T5. T1 is the
  // batch-size pacing knob (not verdict-affecting); T2/T3 are the coverage-gap WARN
  // ceilings (pct <=, limit_from_config); T4/T5 are the non-CONDO/CONDO fan-out WARN
  // ceilings (Fold B's honest aggregate). Seeded via scripts/seeds/logic_variables.json,
  // rendered under GROUPS "Parcel-Address Bridge".
  'link_parcel_addresses_batch_size',
  'link_parcel_addresses_no_address_warn_pct',
  'link_parcel_addresses_no_parcel_warn_pct',
  'link_parcel_addresses_fanout_warn_noncondo',
  'link_parcel_addresses_fanout_warn_condo',
  'link_parcel_addresses_structure_link_rate_warn_pct', // LPA-D5 (WF3-B)
  'link_parcel_addresses_fanout_warn_rd_rs',            // LPA-D5 (WF3-B)
  'compute_centroids_failed_geometries_warn',           // C1 pilot 6 (BACKFILL), T1
  'compute_centroids_compute_rate_warn_pct',            // C1 pilot 6 (BACKFILL), T2
  'compute_centroids_full_recompute_batch_size',        // CC-D3 WF3 (2026-08-30), T3
  'calibration_default_median_days',  // E21
  'calibration_default_p25_days',     // E21
  'calibration_default_p75_days',     // E21
  'profiling_coverage_pass_pct',      // spec 49
  'profiling_coverage_warn_pct',      // spec 49
  'cost_coverage_pass_pct',           // WF3 F4 — archetype-era cost-coverage floor (Step-14 rows)
  'cost_coverage_warn_pct',           // WF3 F4
  'vocab_coverage_pass_pct',          // spec 49 §3 — vocabulary coverage
  'vocab_coverage_warn_pct',          // spec 49 §3 — vocabulary coverage
  'snowplow_buffer_days',             // WF3 spec 85 §3 — Historic Snowplow buffer (spec 47 §4.1)
  'lifecycle_issued_stall_days',      // WF2 — days since Permit Issued before stall flag (§4.1)
  'lifecycle_inspection_stall_days',  // WF2 — days since last inspection before stall flag (§4.1)
  'lifecycle_p7a_max_days',           // WF2 — max days for P7a bucket (§4.1)
  'lifecycle_p7b_max_days',           // WF2 — max days for P7b bucket (§4.1)
  'lifecycle_orphan_stall_days',      // WF3 B1-C2 — days for orphan O2→O3 degradation (§4.1)
  'lead_view_retention_days',         // D3: PIPEDA/GDPR retention window for lead_views purge

  // ── Lifecycle phase distribution bands (WF2 2026-05-07, migration 119) ──
  // Spec 47 §R4 + Spec 84 §3.4 + Spec 86 §1. Externalized from
  // scripts/quality/assert-lifecycle-phase-distribution.js EXPECTED_BANDS.
  'lifecycle_cross_stalled_threshold',
  'lifecycle_cross_active_inspection_threshold',
  'lifecycle_cross_issued_threshold',
  'lifecycle_band_p3_min', 'lifecycle_band_p3_max',
  'lifecycle_band_p4_min', 'lifecycle_band_p4_max',
  'lifecycle_band_p5_min', 'lifecycle_band_p5_max',
  'lifecycle_band_p6_min', 'lifecycle_band_p6_max',
  'lifecycle_band_p7a_min', 'lifecycle_band_p7a_max',
  'lifecycle_band_p7b_min', 'lifecycle_band_p7b_max',
  'lifecycle_band_p7c_min', 'lifecycle_band_p7c_max',
  'lifecycle_band_p7d_min', 'lifecycle_band_p7d_max',
  'lifecycle_band_p8_min',  'lifecycle_band_p8_max',
  'lifecycle_band_p18_min', 'lifecycle_band_p18_max',
  'lifecycle_band_p19_min', 'lifecycle_band_p19_max',
  'lifecycle_band_p20_min', 'lifecycle_band_p20_max',
  'lifecycle_band_p9_p17_agg_min', 'lifecycle_band_p9_p17_agg_max',
  'lifecycle_band_o1_min', 'lifecycle_band_o1_max',
  'lifecycle_band_o2_min', 'lifecycle_band_o2_max',
  'lifecycle_band_o3_min', 'lifecycle_band_o3_max',
  'lifecycle_band_coa_p1_min', 'lifecycle_band_coa_p1_max',
  'lifecycle_band_coa_p2_min', 'lifecycle_band_coa_p2_max',

  // ── Pipeline staleness thresholds (WF3 2026-05-08, migration 121) ──
  // Spec 47 §R4 + Spec 44 §4 + Spec 86 §1. Externalized from the
  // hardcoded `if (stale30d > 0)` gate in assert-staleness.js.
  'staleness_max_stale_over_30d',
  'staleness_min_coverage_pct',
  'staleness_max_days_stale',

  // ── Phase E.4 per-seq distribution bands (WF1 2026-05-16, migration 148) ──
  // Spec 47 §R4 + Spec 84 §3.4 + Spec 48 §3.2.
  // 220 keys: lifecycle_seq_band_<N>_min/_max for N in [1, 110] (Universal
  // Stream catalog seq range; mig 128/129 seed). Plus lifecycle_seq_unclassified_max.
  // Generated programmatically rather than 220 literals — the catalog seq range
  // is structural (per Spec 84 §2.5.h) and a single-line range matches the
  // catalog's contract.
  ...Array.from({ length: 110 }, (_, i) => i + 1).flatMap((n) => [
    `lifecycle_seq_band_${n}_min`,
    `lifecycle_seq_band_${n}_max`,
  ]),
  'lifecycle_seq_unclassified_max',

  // ── Phase E.5 per-kind posture flags (WF1 2026-05-XX, migration 150) ──
  // Spec 47 §R4 + Spec 84 §3.4 + Spec 48 §3.1.
  // 3 keys: lifecycle_seq_band_promote_to_fail_<kind> for each violation kind.
  // Operator-driven WARN→FAIL routing gate; default 0; values 0 or 1.
  'lifecycle_seq_band_promote_to_fail_band_violation',
  'lifecycle_seq_band_promote_to_fail_no_band_configured',
  'lifecycle_seq_band_promote_to_fail_expected_data_missing',
  // C6-1 ② (migration 288, R-DE (v)) — assert_lifecycle_phase_distribution's step-owned copies, values carried; the
  // legacy lifecycle_* names above retire at its ③. 9 scalars, 110 band minima, 77 band maxima (the 33 catalog
  // rows_count NULL/0 seqs below are unbounded: no _max, migration 148 :86) and the R-EP detail cap.
  ...[
    'unclassified_max', 'live_status_null_warn_count', 'seq_unclassified_max',
    'cross_stalled_threshold', 'cross_active_inspection_threshold', 'cross_issued_threshold',
    'seq_band_promote_to_fail_band_violation', 'seq_band_promote_to_fail_no_band_configured',
    'seq_band_promote_to_fail_expected_data_missing', 'max_detail_keys',
  ].map((k) => `assert_lifecycle_phase_distribution_${k}`),
  ...Array.from({ length: 110 }, (_, i) => i + 1).flatMap((n) => [
    `assert_lifecycle_phase_distribution_seq_band_${n}_min`,
    ...([22, 28, 30, 34, 37, 44, 47, 48, 50, 53, 54, 55, 56, 58, 65, 66, 67, 70, 71, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 88, 91, 94, 96].includes(n)
      ? []
      : [`assert_lifecycle_phase_distribution_seq_band_${n}_max`]),
  ]),
  // Phase F.1 (mig 152) — CoA forecast snowplow staleness gate + gate freshness window
  'coa_lifecycle_transition_stale_days',
  'coa_gate_calibration_window_days',
  // Spec 79 §7a WF3 #2 (mig 159) — operator force-active override for CoA audit-verdict gate
  'coa_gate_force_active',
  // Phase F.2 — CoA CRM assistant stall thresholds + imminent window (mig 136 + mig 154).
  // Note: coa_stall_threshold_p2_days + coa_imminent_window_days were seeded in DB by mig 136
  // but absent from seeds JSON until F.2 (v3 CRIT-4 gap discovery).
  'coa_stall_threshold_p2_days',
  'coa_imminent_window_days',
  'coa_stall_threshold_postponed_days',
  // WF2 Spec 80 P4 / D2a (mig 211 seed) — externalized compute-trade-forecasts.js
  // default_calibration_pct verdict thresholds (were hardcoded 50/20).
  'forecast_default_calibration_warn_pct',
  'forecast_default_calibration_fail_pct',
  // WF2 P6.5 — chain-honesty WARN/FAIL floors.
  'coa_freshness_fail_days',                 // assert-coa-freshness 3-tier FAIL (legacy name; retires at ③)
  'assert_coa_freshness_fail_max_days',      // assert-coa-freshness 3-tier FAIL (step-owned copy, migration 270, R-DE (v))
  // Phase-4 coa root ② (2026-10-19, migration 278) — load-coa.js's former literals (R-DF EXTERNALIZED, COA-D1).
  'coa_page_size', 'coa_download_retries', 'coa_download_retry_backoff_ms', 'coa_skip_rate_max_pct', 'coa_max_days_stale_warn', 'coa_applications_dead_tuple_ratio_warn_max',
  'coa_active_trades_warn_max',              // classify-coa-trades active fan-out WARN
  'permits_bylaw_max_fsi_null_warn_pct',     // enrich-permits bylaw NULL-rate floors
  'permits_bylaw_max_coverage_null_warn_pct',
  'coa_bylaw_max_fsi_null_warn_pct',
  'coa_bylaw_max_coverage_null_warn_pct',
  // phase-4 wave 4 lane B ② (migration 273) — the step-owned copies the converted enrich_permits / enrich_coa_zoning read
  // (Spec 124 R-DE (v)); the five legacy keys above stay until the ③ cutover retires the legacy shell.
  'enrich_permits_centreline_coverage_min',
  'enrich_coa_zoning_centreline_coverage_min',
  'enrich_permits_bylaw_max_fsi_null_warn_pct',
  'enrich_permits_bylaw_max_coverage_null_warn_pct',
  'enrich_coa_zoning_bylaw_max_fsi_null_warn_pct',
  'enrich_coa_zoning_bylaw_max_coverage_null_warn_pct',
  'enrich_permits_zoning_coverage_fail_pct',
  'enrich_permits_zoning_coverage_pass_min_pct',
  'enrich_coa_zoning_zoning_coverage_fail_pct',
  'enrich_coa_zoning_zoning_coverage_pass_min_pct',
  // phase-4 wave 4 lane C, full-form row 7 (migrations 274 / 275): classify_coa_trades and compute_coa_cost_estimates.
  // The copies (classify_coa_trades_unmapped_threshold_pct, …_active_trades_warn_max, compute_coa_cost_estimates_coverage_*,
  // …_model_range_pct, …_fallback_range_pct) sit beside legacy keys that stay until the cutover retires the legacy shell.
  'classify_coa_trades_batch_size',
  'classify_coa_trades_max_detail_keys',
  'classify_coa_trades_tier',
  'classify_coa_trades_lead_score_scale',
  'classify_coa_trades_realtor_confidence',
  'classify_coa_trades_unmapped_threshold_pct',
  'classify_coa_trades_active_trades_warn_max',
  'classify_coa_trades_eligible_min_count',
  'compute_coa_cost_estimates_batch_size',
  'compute_coa_cost_estimates_distribution_p25',
  'compute_coa_cost_estimates_distribution_p50',
  'compute_coa_cost_estimates_distribution_p75',
  'compute_coa_cost_estimates_coverage_threshold_pct',
  'compute_coa_cost_estimates_coverage_fail_pct',
  'compute_coa_cost_estimates_model_range_pct',
  'compute_coa_cost_estimates_fallback_range_pct',
  // The shared cost model (Q-C3 / Q-CE1): the archetype kill switch and the two legacy range keys the legacy script reads.
  'archetype_cost_enabled',
  'model_range_pct',
  'fallback_range_pct',
  // phase-4 wave 4 commit ② (migrations 271 / 272): classify_coa_scope and link_coa_to_parcels. The copies
  // (classify_coa_scope_unmapped_max_pct, link_coa_to_parcels_conf_tier1a/1b, …_unmatched_threshold_pct) sit beside
  // legacy keys that stay until the cutover retires the legacy shell.
  'classify_coa_scope_unmapped_max_pct',
  'classify_coa_scope_batch_size',
  'link_coa_to_parcels_conf_tier1a',
  'link_coa_to_parcels_conf_tier1b',
  'link_coa_to_parcels_unmatched_threshold_pct',
  'link_coa_to_parcels_neighbourhood_coverage_min_pct',
  'link_coa_to_parcels_centroid_outside_max_pct',
  // P16 §5.C [BUG-6] — hard gate for the lean scope-mapped inference layer (seeded OFF).
  'p16_inference_layer_enabled',
  // P16 16E — provenance weight for inference-basis forecast inputs (0.5× default).
  'inference_weight',
  // Spec 86 §1 — lifecycle_status_history ledger retention (mig 136, default 1825 = 5 years).
  // Added to seeds JSON in P20 GROUPS reconciliation (v3 CRIT-4 gap discovery).
  'lifecycle_status_history_retention_days',
  // Spec 122 §1.2a P4 (Pilot 1 P4 remediation, 2026-08-25) — assert_schema's three
  // externalized knobs: the CKAN cost-type sample size and the two ranged-read
  // windows. Seeded (mig-099 seed contract, no migration), declared in the step's
  // descriptor `config`, rendered under GROUPS "Data Quality Thresholds".
  'assert_schema_type_sample_rows',
  'assert_schema_csv_header_bytes',
  'assert_schema_geojson_probe_bytes',
  // Spec 122 §1.2a P4 (Pilot 2 INGESTOR conversion, 2026-08-25) — load_ravines' six
  // knobs, every one of which was a Zod `.default()` wearing a variable's name: the
  // ConfigSchema declared them and NOTHING registered them, so `loadMarketplaceConfigs`
  // always fell through to the literal. Four are verdict bounds bound to a declared
  // check via `checks[].limit_from_config`. Seeded (mig-099 seed contract, no
  // migration), rendered under GROUPS "Source Ingestion". Closes followup #421.
  'load_ravines_dataset_age_warn_years',
  'load_ravines_count_drift_fail_pct',
  'load_ravines_geometry_update_warn_pct',
  'load_ravines_invalid_geometry_fail_pct',
  'load_ravines_mass_delete_fail_pct',
  'load_ravines_rows_changed_ratio_warn_pct', // WF2 L1 (McDonald's Airtight, 2026-09-26) — D-13, Rule 3
  'load_ravines_download_timeout_ms',
  'load_ravines_round_scale', 'load_ravines_max_detail_keys', // V3 ledger E (2026-10-17) — were the ROUND_SCALE / MAX_DETAIL_KEYS compute literals
  // WF2 "Step Validator, Data-First" (Spec 124 §2 Rule 13 addendum, VAL-WF2, commit 1) —
  // the every_run/validate_only frequency-default budget for invariants[]/plausibility[]
  // candidates, rendered under GROUPS "Step Validator".
  'invariants_every_run_budget_ms',
  // C4 batch 1 I1 (2026-09-11, `assert_global_coverage` commit 7) — 7 pairs, the
  // per-field calibrated-coverage thresholds promoted off bare JS literals (report
  // §2.4 adjudication: IL-3/DEC-1, IL-8, IL-9, IL-10, IL-11 ×2, IL-12).
  'zoning_class_coverage_pass_pct', 'zoning_class_coverage_warn_pct',
  'coa_neighbourhood_coverage_pass_pct', 'coa_neighbourhood_coverage_warn_pct',
  'coa_structure_type_coverage_pass_pct', 'coa_structure_type_coverage_warn_pct',
  'sources_zoning_class_coverage_pass_pct', 'sources_zoning_class_coverage_warn_pct',
  'sources_maxbuild_coverage_pass_pct', 'sources_maxbuild_coverage_warn_pct',
  'parcel_cost_menu_coverage_pass_pct', 'parcel_cost_menu_coverage_warn_pct',
  'external_coverage_pass_pct', 'external_coverage_warn_pct',
  // C4 batch 1 I2 (2026-09-12, `assert_data_bounds` commit 7) — 18 new tunables
  // (report §2.4 adjudication: IL-2, IL-8, IL-9, IL-10 ×4, IL-11 ×5, + 8 more
  // promoted-in-full thresholds — scripts/lib/assert-data-bounds-fields.js
  // LOGIC_VAR_DEFS). calibration_freshness_warn_hours is NOT added here — it
  // already exists in this list from an earlier pilot and stays (a genuine
  // second consumer, scripts/compute-phase-calibration.js, was found this
  // session — not deleted).
  'cost_outlier_count_warn_max',
  'sources_address_points_floor', 'sources_parcels_floor', 'sources_building_footprints_floor',
  'sources_neighbourhoods_floor', 'sources_ravines_floor', 'sources_heritage_properties_floor',
  'sources_heritage_districts_floor', 'sources_centreline_floor',
  'coa_null_address_count_warn_max', 'coa_ancient_hearing_count_warn_max',
  'coa_future_hearing_window_years', 'coa_cost_gt_threshold_cad', 'coa_cost_gt_threshold_warn_max',
  'coa_fsi_gt_threshold', 'coa_gfa_over_lot_multiple', 'coa_gfa_over_lot_warn_max',
  'inspection_ancient_dates_count_warn_max',
  // C4 batch 1 I3 (2026-09-14, `assert_engine_health` commit 7) — 6 new tunables
  // (report §4.4 adjudication: 4 top-level thresholds + 2 per-audit-table AEH-IL-5
  // variables; the 6th check, coa_dead_tuple_pct, reuses engine_health_insp_dead_tuple_fail_pct
  // per AEH-IL-6 rather than declaring a 7th). Plus a 7th, added at commit 8's peel (R1,
  // report §9.6): the `live >= 1000` dead-tuple-check floor, previously a bare literal.
  'engine_health_dead_tuple_ratio_warn_max', 'engine_health_seq_scan_ratio_warn_max',
  'engine_health_seq_scan_min_rows', 'engine_health_ping_pong_ratio_warn_max',
  'engine_health_insp_dead_tuple_fail_pct', 'engine_health_insp_update_insert_fail_ratio',
  'engine_health_dead_tuple_min_rows',
  // Spec 124 R-DW (McDonald's Airtight V3, 2026-10-18, migration 266): the admin range-badge margin,
  // formerly getRangeStatus's bare 20% (src/lib/admin/funnel.ts), served by /api/quality.
  'admin_range_badge_borderline_margin_ratio',

  // batch2 P1.1 (2026-09-18, assert_parcel_sanity) — 36 new parcel_sanity_* variables
  // (+ parcel_sanity_lot_geom_tolerance_ratio, WF3 inert 2026-10-01)
  // (34 magnitude bounds/coherence tolerances + 3 distribution-scan constants), all
  // ported verbatim from the pre-conversion literal named in each var's own
  // logic_variables.json description (scripts/lib/assert-parcel-sanity-fields.js
  // LOGIC_VAR_DEFS). The 2 already-registered reused vars (max_build_min_dimension_m,
  // mislink_footprint_lot_tol) are NOT re-listed here — they are already present
  // above from enrich_parcels' own conversion, one copy of the policy (Ask A6(a)).
  'parcel_sanity_lot_size_min_sqm', 'parcel_sanity_lot_size_max_sqm', 'parcel_sanity_lot_geom_tolerance_ratio', 'parcel_sanity_max_build_width_max_m', 'parcel_sanity_max_build_length_max_m',
  'parcel_sanity_lowrise_opt_aor_gfa_max_sqm', 'parcel_sanity_nonlowrise_opt_aor_gfa_max_sqm', 'parcel_sanity_comp_fsi_p50_max', 'parcel_sanity_comp_fsi_p50_min',
  'parcel_sanity_priced_newbuild_min_gfa_sqm', 'parcel_sanity_lowrise_bylaw_fsi_max', 'parcel_sanity_bylaw_fsi_max', 'parcel_sanity_lowrise_coverage_max_pct',
  'parcel_sanity_lowrise_bylaw_height_max_m', 'parcel_sanity_footprint_coverage_max_ratio', 'parcel_sanity_max_build_fsi_max', 'parcel_sanity_coa_fsi_max',
  'parcel_sanity_lowrise_maxbuild_height_max_m', 'parcel_sanity_lowrise_maxbuild_stories_max', 'parcel_sanity_rd_maxbuild_stories_max', 'parcel_sanity_height_per_storey_min_m',
  'parcel_sanity_height_per_storey_max_m', 'parcel_sanity_opt_storeys_max', 'parcel_sanity_newbuild_cost_per_sqm_min', 'parcel_sanity_newbuild_cost_per_sqm_max',
  'parcel_sanity_lowrise_cost_fb_max_cad', 'parcel_sanity_cost_addition_max_cad', 'parcel_sanity_dim_lot_tolerance_m', 'parcel_sanity_gfa_coherence_tolerance_sqm',
  'parcel_sanity_cost_coherence_tolerance_cad', 'parcel_sanity_greenspace_tolerance_sqm', 'parcel_sanity_realized_fsi_p90_min', 'parcel_sanity_realized_fsi_p90_max',
  'parcel_sanity_distribution_percentile', 'parcel_sanity_distribution_median_multiplier', 'parcel_sanity_distribution_median_floor',
  // WF3 S0.3 (2026-09-21) declared existing_structure_onlot_share_low's zone-aware floors
  // here (parcel_sanity_onlot_share_rd_min / _attached_min) — RETIRED at the slice-0
  // output-panel peel (2026-09-22, finding O1): INVARIANT_ONLOT_SHARE_SQL never actually
  // consumed either value (executeEntry runs a source:"invariant" entry's sql VERBATIM,
  // no runtime config-substitution seam), so the declared variables were dead. 0.90/0.50
  // now live as documented, non-tunable literals in the SQL itself.
  // Batch-2 row 2.4 (2026-09-21, compute_parcel_cost_estimates) — 19 new vars: the 3 EXISTING
  // migration-205-seeded keys added to this seed file for the first time (§0.6 refutation —
  // they existed live but a fresh cloud seed apply would have left them unset) + 16 new
  // compute_parcel_cost_* keys (3 runner-profile, 4 shell/execution, 6 engine tunables threaded
  // through parcel-cost.js's REQUIRED opts.config, 3 plausibility, one dropped per FOLD-V1 —
  // see scripts/compute-parcel-cost-estimates.descriptor.json config.logic_variables[]).
  'cost_escalation_index', 'cost_rates_stale_months', 'cost_index_stale_months',
  'compute_parcel_cost_heartbeat_minutes', 'compute_parcel_cost_lock_timeout_ms', 'compute_parcel_cost_phase_timeout_minutes',
  'compute_parcel_cost_batch_size', 'compute_parcel_cost_stream_batch_size', 'compute_parcel_cost_min_population', 'compute_parcel_cost_engine_error_max',
  'compute_parcel_cost_fsi_max_plausible', 'compute_parcel_cost_escalation_min_multiplier', 'compute_parcel_cost_escalation_fallback_multiplier',
  'compute_parcel_cost_premium_default', 'compute_parcel_cost_adjustment_factor_default', 'compute_parcel_cost_min_priceable_area_sqm',
  'compute_parcel_cost_menu_coverage_min_pct', 'compute_parcel_cost_empty_menu_max_pct', 'compute_parcel_cost_line_total_max_cad',
  // batch-2 row 3.1 (2026-09-24) — address_points' own three (the shared
  // sources_address_points_floor is already listed above, under the
  // "Sources Catastrophic-Load Floors" group). A fourth (address_points_
  // progress_bytes_window et al., three display-only cadence variables) was
  // declared in the folded commit 6+7 and RETIRED at commit 9 as a dead
  // declaration (step-validate's §1.2a P4 conformance check) — never seeded,
  // so it never reached this list.
  'address_points_skip_rate_max_pct', 'address_points_null_address_number_max_pct', 'address_points_download_timeout_ms',
  'address_points_mass_retire_max_pct', // registry-truth fold 10 soft-retire mass guard (FLEET-2, default 0.02)
  'address_points_null_street_type_max_pct', // Spec 54 §3 level 0 (mig 257) — null_street_type_pct's ceiling (default 0.06)
  // batch-2 row 3.7 (2026-09-24) — parcels' own three (the shared
  // sources_parcels_floor is already listed above, under the "Sources
  // Catastrophic-Load Floors" group). The unit conversions are listed below
  // (operator 2026-10-14), pinned min = max so they are visible, not tunable.
  'parcels_irregularity_threshold', 'parcels_skip_rate_max_pct', 'parcels_download_timeout_ms',
  // WF3 parcels geom drift (migration 251, 2026-10-06) — the geometry material-change tolerance,
  // read by public.parcels_geom_materially_changed() (trigger now; load_parcels upsert in Commit 2).
  'parcels_geom_change_tolerance_deg',
  // Q1 (operator 2026-10-14) — the ring-projection factor, formerly the R-BZ physical_constant mPerDegLat literal.
  'parcels_metres_per_degree_lat',
  // H-Q1 (operator 2026-10-14) — unit definitions (were SQM_TO_SQFT / M_TO_FT consts), bounds pinned to the definition.
  'parcels_sqm_to_sqft', 'parcels_m_to_ft',
  // WF2 L1 (McDonald's Airtight, 2026-09-26) — Spec 124 Rule 3 externalizes parcels' own
  // null-address WARN (enrich_parcels' ambiguous-zone WARN deferred pending a heavy DB run).
  'parcels_null_address_pct_max',
  // batch-2 row 3.2 (2026-09-24) — load_centreline's own six (LC-D3); the shared
  // sources_centreline_floor is already listed above, and centrelineMinFeatureCount
  // is knowingly RETIRED, never seeded (assert_data_bounds owns the floor).
  'load_centreline_dataset_age_warn_days', 'load_centreline_count_drift_fail_pct', 'load_centreline_invalid_geometry_fail_pct',
  'load_centreline_download_timeout_ms', 'load_centreline_download_retries', 'load_centreline_download_retry_backoff_ms',
  // WF2 row 3.2 gate E (2026-09-26, McDonald's Airtight, engine brief c3e) — ROUND_SCALE and
  // MAX_DETAIL_KEYS moved out of the compute module to satisfy compute-no-module-numeric-const;
  // both are verdict-neutral display knobs (on_invalid: fail — gate B), never a pass/fail bound.
  'load_centreline_round_scale', 'load_centreline_max_detail_keys',
  // batch-2 row 3.6 (2026-09-24, Spec 124 Rule 3) — massing's own six: the shared
  // sources_building_footprints_floor is already listed above (Sources Catastrophic-Load
  // Floors), and the two `building_footprints_*` names are keyed by TABLE per the EP-D17
  // runMaintenance naming convention, not by the step prefix. The legacy STORY_HEIGHT_M = 3.0
  // IS a knob now (massing_story_height_m, below); the md5 key format and the *100/100 / *1e7/1e7
  // rounding are storage-format constants in compute (notes.json), and 10.7639104167 is a unit
  // constant in write.js — none of those is an admin knob, so none reaches this list.
  'massing_skip_rate_max_pct', 'massing_batch_error_rate_max_pct', 'massing_story_height_m',
  'massing_download_timeout_ms', 'building_footprints_dead_tuple_ratio_warn_max',
  'building_footprints_maintenance_timeout_minutes',
  // batch-2 row 3.8 neighbourhoods (Rule 3). The shared sources_neighbourhoods_floor is already
  // listed above; these are the three new neighbourhoods-owned knobs.
  'neighbourhoods_download_timeout_ms', 'neighbourhoods_dead_tuple_ratio_warn_max',
  'neighbourhoods_maintenance_timeout_minutes',
  // batch-2 row 3.5 load_wsib (Rule 3, 2026-09-29) — the two legacy audit literals
  // (110000 unique-Class-G floor, 1% no-name ceiling) externalized; admin group "WSIB Registry".
  'load_wsib_unique_class_g_warn_min', 'load_wsib_no_name_skip_warn_pct',
  // batch-2 row 3.4 load_heritage (Rule 3, 2026-09-30) — the six legacy Zod knobs + the round3
  // scale externalized (LH-D4); admin group "Source Ingestion".
  'load_heritage_dataset_age_warn_years', 'load_heritage_count_drift_fail_pct',
  'load_heritage_invalid_geometry_fail_pct', 'load_heritage_mass_delete_fail_pct',
  'load_heritage_geometry_update_warn_pct', 'load_heritage_download_timeout_ms',
  'load_heritage_round_scale',
  // batch-2 row 3.3 load_zoning (Rule 3, 2026-10-03) — the legacy threshold literals externalized
  // (LZ-D5; load_zoning_max_redirects struck, LZ-D14); admin group "Source Ingestion".
  'load_zoning_datastore_page_size', 'load_zoning_http_timeout_ms',
  'load_zoning_orphan_warn_pct', 'load_zoning_orphan_fail_pct',
  'load_zoning_loaded_pct_warn_below', 'load_zoning_loaded_pct_fail_below',
  'load_zoning_dataset_age_warn_days', 'load_zoning_dataset_age_fail_days',
  'load_zoning_force_reload_max_age_days', 'load_zoning_null_count_warn_over_pct',
  'load_zoning_with_exceptions_warn_below_pct', 'load_zoning_duration_warn_factor',
  'load_zoning_base_invalid_polygon_warn_max_count', 'load_zoning_base_invalid_polygon_warn_max_pct',
  'load_zoning_distribution_top_n',
  // WF1 load_coa_notices (Spec 129 §10, 2026-10-07) — every knob of the CoA decision-notice ingestor;
  // admin group "CoA Decision Notices".
  'coa_notices_fetch_pace_ms',
  'coa_notices_download_timeout_ms',
  'coa_notices_max_doc_bytes',
  'coa_notices_max_pages',
  'coa_notices_max_text_chars',
  'coa_notices_line_y_tolerance',
  'coa_notices_retire_max_pct',
  'coa_notices_pair_rate_warn_min',
  'coa_notices_pair_rate_fail_min',
  'coa_notices_no_section_warn_max_pct',
  'coa_notices_mail_lag_max_days',
  'coa_notices_mail_lag_viol_max',
  'coa_notices_unit_target_viol_max',
  'coa_notices_doc_pair_rate_floor',
  'coa_notices_doc_pair_rate_min_items',
  'coa_notices_items_min',
  'coa_notices_direction_viol_max_pct',
  'coa_notices_required_oob_max',
  'coa_notices_oob_sample_max',
  'coa_notices_req_side_setback_m_min',
  'coa_notices_req_side_setback_m_max',
  'coa_notices_req_front_setback_m_min',
  'coa_notices_req_front_setback_m_max',
  'coa_notices_req_rear_setback_m_min',
  'coa_notices_req_rear_setback_m_max',
  'coa_notices_req_height_m_min',
  'coa_notices_req_height_m_max',
  'coa_notices_req_main_wall_height_m_min',
  'coa_notices_req_main_wall_height_m_max',
  'coa_notices_req_building_length_depth_m_min',
  'coa_notices_req_building_length_depth_m_max',
  'coa_notices_req_lot_frontage_m_min',
  'coa_notices_req_lot_frontage_m_max',
  'coa_notices_req_lot_coverage_pct_min',
  'coa_notices_req_lot_coverage_pct_max',
  'coa_notices_req_lot_area_m2_min',
  'coa_notices_req_lot_area_m2_max',
  'coa_notices_req_fsi_min',
  'coa_notices_req_fsi_max',
  'coa_notices_precision_layer2_min',
  'coa_notices_precision_all_min',
  'coa_notices_link_precision_min',
  // Spec 124 R-CE (S2 F3-2, operator y 2026-10-13) — the first seeded STRING-typed var (closed enum).
  'pipeline_timezone',
  // Spec 124 R-CH (purity seam S2, operator y 2026-10-12) — the vocab READ ONLY snapshot bound.
  'vocab_coverage_statement_timeout_minutes',
  // S1-P (Spec 124 Rule 3) — the ravines producer invalid-geometry bound (was the 0.05 compute literal).
  'enrich_ravines_producer_invalid_geom_max_pct',
  // Spec 124 R-EB (b) / R-EC (migration 267) — pinned gate/tooling variables, admin.hidden "internal".
  'gate_f_score_floor', 'gate_notes_cap', 'gate_why_min_chars', 'gate_na_reason_min_chars', 'gate_red_evidence_min_name_chars',
  'tooling_spawn_max_buffer_mb', 'tooling_precommit_budget_docs_only_s', 'tooling_precommit_budget_registry_s',
  // Spec 124 R-EY E3 (migration 279) — the V3 hard gate switch, pinned 0 (off), admin.hidden "internal".
  'gate_v3_hard_gate_enabled',
  // Spec 124 R-EB (a) (migration 268) — runner-owned step_* variables, admin group "Pipeline Runner".
  'step_maintenance_default_timeout_minutes',
  'step_audit_value_max_chars',
  'step_acquire_pdf_pace_ms',
  'step_acquire_max_redirects',
  'step_phase_recancel_max_ms',
  'step_phase_recancel_min_ms',
  'step_phase_recancel_divisor',
  'step_stall_ticker_multiplier',
  'step_seam_chain_run_scan_limit',
  // task-395 FIX.CONFIG-BOUNDS: the six page settings, group "Parcel Lookup", seed rows only (no migration; apply-logic-variables inserts seed keys).
  'maxbld_page_debounce_ms', 'maxbld_page_min_query_len', 'maxbld_page_entitlement_stale_ms',
  'maxbld_page_lookup_retry_max', 'maxbld_page_lookup_stale_ms', 'maxbld_page_continue_wait_ms',
  // task-454 SEARCHFIX.6 (MORNING-DECISIONS.md:1494 "register them"; Spec 128 Rule 3): the search limits typed into the code, group "Parcel Lookup", seed rows only.
  'parcel_lookup_search_per_min', 'parcel_lookup_detail_per_min', 'parcel_entitlement_read_per_min',
  'parcel_lookup_slow_query_ms', 'maxbld_page_candidate_cap', 'maxbld_page_recent_max',
];

describe('LOGIC_VAR_DEFAULTS — complete key set', () => {
  it('contains all expected logic variable keys', () => {
    // R-CE (S2 F3-2): a string-typed key is in LOGIC_VAR_ENUMS, never the numeric defaults map.
    for (const key of EXPECTED_LOGIC_VAR_KEYS) {
      expect(key in LOGIC_VAR_ENUMS ? LOGIC_VAR_ENUMS : LOGIC_VAR_DEFAULTS).toHaveProperty(key);
    }
  });

  it('has no extra keys beyond the expected set', () => {
    const extra = Object.keys(LOGIC_VAR_DEFAULTS).filter(
      (k) => !EXPECTED_LOGIC_VAR_KEYS.includes(k) && !LIST_SEED_KEYS.includes(k),
    );
    expect(extra).toHaveLength(0);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// GROUPS reconciliation — GROUPS (numeric) ⊆ logic_variables.json
//
// Guards against the drift where a key is added to GlobalConfigCard's GROUPS
// but its default is never registered in seeds JSON (the SSoT for LOGIC_VAR_DEFAULTS).
// A missing seed default means the control-panel PUT would silently accept a
// draft value that has no registered baseline — the Delta Guard and fallback
// config-loader would both see an undefined default and produce incorrect guards.
// ─────────────────────────────────────────────────────────────────────────────

describe('GROUPS reconciliation — GlobalConfigCard GROUPS ⊆ logic_variables.json keys', () => {
  const jsonPath = path.join(REPO_ROOT, 'scripts', 'seeds', 'logic_variables.json');

  type LogicVarMeta = { default: number; type: string };
  let jsonData: Record<string, LogicVarMeta> = {};
  try {
    jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf-8')) as Record<string, LogicVarMeta>;
  } catch { /* handled by the readable test below */ }

  const allGroupNumericKeys = GROUPS.flatMap((g) => g.keys).filter((k) => !JSON_KEYS.has(k));

  it('all numeric GROUPS keys exist in logic_variables.json', () => {
    for (const key of allGroupNumericKeys) {
      expect(jsonData, `GROUPS key "${key}" missing from logic_variables.json`).toHaveProperty(key);
    }
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Schema parity test — LOGIC_VAR_DEFAULTS ↔ logic_variables.json ↔ config-loader
//
// After WF3-0 (seed refactor), both LOGIC_VAR_DEFAULTS (TS) and
// FALLBACK_LOGIC_VARS (JS) are derived from scripts/seeds/logic_variables.json.
// This test verifies:
//   1. The JSON exists and contains all expected keys.
//   2. LOGIC_VAR_DEFAULTS keys + values match the JSON (both directions).
//   3. config-loader.js derives FALLBACK_LOGIC_VARS from the JSON
//      (text check for the require statement — prevents manual drift).
// ─────────────────────────────────────────────────────────────────────────────

describe('Schema parity — LOGIC_VAR_DEFAULTS ↔ logic_variables.json ↔ config-loader', () => {
  const jsonPath = path.join(REPO_ROOT, 'scripts', 'seeds', 'logic_variables.json');
  const configLoaderPath = path.join(REPO_ROOT, 'scripts', 'lib', 'config-loader.js');

  type LogicVarMeta = { default: number; type: string; description?: string };
  let jsonData: Record<string, LogicVarMeta> = {};
  let configLoaderSource = '';

  try {
    jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf-8')) as Record<string, LogicVarMeta>;
  } catch { /* handled by the readable test below */ }

  try {
    configLoaderSource = fs.readFileSync(configLoaderPath, 'utf-8');
  } catch { /* handled by the readable test below */ }

  const jsonKeys = Object.keys(jsonData);

  it('logic_variables.json is readable and non-empty', () => {
    expect(jsonKeys.length).toBeGreaterThan(0);
  });

  it('logic_variables.json contains all expected keys', () => {
    for (const key of EXPECTED_LOGIC_VAR_KEYS) {
      expect(jsonData, `JSON missing key: ${key}`).toHaveProperty(key);
    }
  });

  it('logic_variables.json has no extra keys beyond the expected set', () => {
    const extra = jsonKeys.filter((k) => !EXPECTED_LOGIC_VAR_KEYS.includes(k) && !LIST_SEED_KEYS.includes(k));
    expect(extra).toHaveLength(0);
  });

  // R-CE (S2 F3-2): LOGIC_VAR_DEFAULTS is the NUMERIC defaults map (the Delta Guard compares numbers);
  // a string-typed seed entry lives in LOGIC_VAR_ENUMS instead. Together they cover the seed exactly.
  const numericKeys = jsonKeys.filter((k) => !['string', 'list'].includes((jsonData[k] as { type?: string }).type ?? ''));
  const stringKeys = jsonKeys.filter((k) => (jsonData[k] as { type?: string }).type === 'string');
  // Q-J: a THIRD seed kind, type "list" (the JSON array in variable_value_json, a closed list_of in the descriptor); not numeric, not an enum string.
  const listKeys = jsonKeys.filter((k) => (jsonData[k] as { type?: string }).type === 'list');

  it('every seed entry is numeric, a declared string enum, or a hidden list (no fourth kind)', () => {
    expect(numericKeys.length + stringKeys.length + listKeys.length).toBe(jsonKeys.length);
    for (const key of listKeys) expect((jsonData[key] as { admin?: { hidden?: string } }).admin?.hidden, `list variable ${key} is not rendered by the card`).toBe('internal');
    for (const key of listKeys) expect(LOGIC_VAR_DEFAULTS, `a list variable never enters the numeric defaults: ${key}`).not.toHaveProperty(key);
    for (const key of stringKeys) expect(LOGIC_VAR_ENUMS, `LOGIC_VAR_ENUMS missing string key: ${key}`).toHaveProperty(key);
    expect(Object.keys(LOGIC_VAR_ENUMS).sort()).toEqual([...stringKeys].sort());
  });

  it('LOGIC_VAR_DEFAULTS keys match the numeric logic_variables.json keys (both directions)', () => {
    for (const key of numericKeys) {
      expect(LOGIC_VAR_DEFAULTS, `LOGIC_VAR_DEFAULTS missing JSON key: ${key}`).toHaveProperty(key);
    }
    for (const key of Object.keys(LOGIC_VAR_DEFAULTS)) {
      expect(numericKeys, `LOGIC_VAR_DEFAULTS key not a numeric seed key: ${key}`).toContain(key);
    }
  });

  it('LOGIC_VAR_DEFAULTS values match logic_variables.json defaults', () => {
    for (const key of numericKeys) {
      expect(LOGIC_VAR_DEFAULTS[key]).toBe((jsonData[key] as { default: number | null }).default);
    }
  });

  it('config-loader.js derives FALLBACK_LOGIC_VARS from logic_variables.json', () => {
    expect(configLoaderSource.length).toBeGreaterThan(100);
    // After WF3-0, config-loader requires the seed JSON — no inline key list.
    expect(configLoaderSource).toMatch(/require.*seeds\/logic_variables/);
    // The derived assignment must still exist.
    expect(configLoaderSource).toMatch(/FALLBACK_LOGIC_VARS\s*=/);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// Zod schemas — unit validation
// ─────────────────────────────────────────────────────────────────────────────

describe('LogicVariableUpdateSchema', () => {
  it('accepts a valid numeric update', () => {
    const result = LogicVariableUpdateSchema.safeParse({ key: 'los_base_divisor', value: 5000 });
    expect(result.success).toBe(true);
  });

  it('accepts a JSON-type update (no numeric value)', () => {
    const result = LogicVariableUpdateSchema.safeParse({
      key: 'income_premium_tiers',
      value: null,
      jsonValue: { 100000: 1.2, 150000: 1.5 },
    });
    expect(result.success).toBe(true);
  });

  it('rejects an empty key', () => {
    const result = LogicVariableUpdateSchema.safeParse({ key: '', value: 5 });
    expect(result.success).toBe(false);
  });

  it('rejects a payload with both numeric value and jsonValue populated (XOR invariant)', () => {
    const result = LogicVariableUpdateSchema.safeParse({
      key: 'income_premium_tiers',
      value: 5,
      jsonValue: { 100000: 1.2 },
    });
    expect(result.success).toBe(false);
  });
});

describe('TradeConfigUpdateSchema', () => {
  it('accepts a valid partial trade config update', () => {
    const result = TradeConfigUpdateSchema.safeParse({
      tradeSlug: 'plumbing',
      multiplierBid: 3.0,
      imminentWindowDays: 21,
    });
    expect(result.success).toBe(true);
  });

  it('rejects allocationPct > 1', () => {
    const result = TradeConfigUpdateSchema.safeParse({
      tradeSlug: 'plumbing',
      allocationPct: 1.5,
    });
    expect(result.success).toBe(false);
  });

  it('rejects structureComplexityFactor below 0.5', () => {
    const result = TradeConfigUpdateSchema.safeParse({
      tradeSlug: 'framing',
      structureComplexityFactor: 0.4,
    });
    expect(result.success).toBe(false);
  });
});

describe('ScopeMatrixUpdateSchema', () => {
  it('accepts a valid cell update', () => {
    const result = ScopeMatrixUpdateSchema.safeParse({
      permitType: 'new building',
      structureType: 'sfd',
      gfaAllocationPercentage: 1.0,
    });
    expect(result.success).toBe(true);
  });

  it('rejects gfaAllocationPercentage of 0 (must be > 0)', () => {
    const result = ScopeMatrixUpdateSchema.safeParse({
      permitType: 'addition',
      structureType: 'sfd',
      gfaAllocationPercentage: 0,
    });
    expect(result.success).toBe(false);
  });
});

describe('ConfigUpdatePayloadSchema', () => {
  it('accepts an empty payload (no-op diff)', () => {
    const result = ConfigUpdatePayloadSchema.safeParse({});
    expect(result.success).toBe(true);
  });

  it('accepts a full multi-section payload', () => {
    const result = ConfigUpdatePayloadSchema.safeParse({
      logicVariables: [{ key: 'los_base_divisor', value: 8000 }],
      tradeConfigs: [{ tradeSlug: 'plumbing', multiplierBid: 3.0 }],
      scopeMatrix: [{ permitType: 'addition', structureType: 'sfd', gfaAllocationPercentage: 0.3 }],
    });
    expect(result.success).toBe(true);
  });

  it('rejects malformed tradeSlug in tradeConfigs array', () => {
    const result = ConfigUpdatePayloadSchema.safeParse({
      tradeConfigs: [{ tradeSlug: '', multiplierBid: 3.0 }],
    });
    expect(result.success).toBe(false);
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// §5 pricing sections — batch-2 row 2.5 (Spec 88 §2.3, Spec 124 R-AU)
//
// The payload's two pricing sections carry .strict() patch schemas. That is
// deliberate and ONLY on these two: `parcel_cost_lines` has a STRUCTURAL half
// (`areaField`, `scalar`, `scalarKind`, `fitField`, `isCoaLine`) that the admin
// editor must not silently round-trip — a structural key arriving here is a bug
// in the caller, and R-AU requires the API to REFUSE it with a 400 naming the
// key rather than strip it (plan Fold A5). The other sections keep Zod's
// default .strip() and are untouched.
// ─────────────────────────────────────────────────────────────────────────────

describe('PricingRateUpdateSchema / PricingLineUpdateSchema (.strict patches)', () => {
  // L1 — RED today: neither schema exists and ConfigUpdatePayloadSchema strips
  // unknown keys, so `safeParse({ pricingLines: [{ id, areaField }] })` SUCCEEDS.
  it('L1: a structural line key (areaField) is REFUSED, and the issue names it', () => {
    const lines = ConfigUpdatePayloadSchema.safeParse({
      pricingLines: [{ id: 'kitchen', areaField: 'x' }],
    });
    expect(lines.success).toBe(false);
    if (!lines.success) {
      const issue = lines.error.issues[0]!;
      expect(issue.code).toBe('unrecognized_keys');
      // Zod reports unrecognized keys on the OBJECT path (it names the key in
      // `keys`/`message`, not in the path), so the 400 the route builds from
      // `firstIssue.path.join('.') + ': ' + message` reads `pricingLines.0:
      // Unrecognized key: "areaField"` — the key IS named, to the caller.
      expect(issue.path.join('.')).toBe('pricingLines.0');
      expect(JSON.stringify(issue)).toContain('areaField');
    }

    const rates = ConfigUpdatePayloadSchema.safeParse({
      pricingRates: [{ archetype: 'KIT', foo: 1 }],
    });
    expect(rates.success).toBe(false);
    if (!rates.success) {
      expect(rates.error.issues[0]!.path.join('.')).toBe('pricingRates.0');
      expect(JSON.stringify(rates.error.issues[0])).toContain('foo');
    }
  });

  // L2 — the other direction: real patches parse.
  it('L2: valid pricing patches parse on ConfigUpdatePayloadSchema', () => {
    const result = ConfigUpdatePayloadSchema.safeParse({
      pricingLines: [{ id: 'kitchen', baseConfidence: 'low' }],
      pricingRates: [{ archetype: 'KIT', costPerSqm: 1200 }],
    });
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.pricingRates).toHaveLength(1);
      expect(result.data.pricingLines).toHaveLength(1);
    }
  });

  // L3 — value-level bounds, one per enum/regex/sign/array rule.
  it('L3: rejects bad enum/negative/malformed-date/empty-array; accepts null fitPermittedValues', () => {
    expect(PricingLineUpdateSchema.safeParse({ id: 'k', baseConfidence: 'urgent' }).success).toBe(false);
    expect(PricingRateUpdateSchema.safeParse({ archetype: 'KIT', costPerSqm: -1 }).success).toBe(false);
    expect(PricingRateUpdateSchema.safeParse({ archetype: 'KIT', asOfDate: '2026/01/01' }).success).toBe(false);
    expect(PricingLineUpdateSchema.safeParse({
      id: 'k',
      fitPermittedValues: [],
    }).success).toBe(false);
    expect(PricingLineUpdateSchema.safeParse({
      id: 'k',
      fitPermittedValues: null,
    }).success).toBe(true);
    // The empty-array rule also holds through the payload schema.
    expect(ConfigUpdatePayloadSchema.safeParse({
      pricingLines: [{ id: 'k', fitPermittedValues: [] }],
    }).success).toBe(false);
  });

  // L4 — the enumerated-column footgun, locked. A field added to the schema but
  // not to the editable set (or vice versa) would make applyConfigUpdate write a
  // column the payload never validated, or drop one silently.
  it('L4: editable column sets are exact and map 1:1 onto the patch schema keys', () => {
    expect(PRICING_RATE_FIELDS).toEqual([
      'cost_per_sqm',
      'cost_adjustment_factor',
      'escalation_index_base',
      'source',
      'as_of_date',
    ]);
    expect(PRICING_LINE_FIELDS).toEqual([
      'archetype',
      'base_confidence',
      'fit_permitted_values',
    ]);

    const camelToSnake = (s: string) => s.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`);

    const rateKeys = Object.keys(PricingRateUpdateSchema.shape).filter((k) => k !== 'archetype');
    // `archetype` is the rate PK, not an editable column — the guard says so.
    expect(Object.keys(PricingRateUpdateSchema.shape)).toContain('archetype');
    expect(rateKeys.map(camelToSnake).sort()).toEqual(
      (PRICING_RATE_FIELDS as readonly string[]).filter((f) => f !== 'archetype').sort(),
    );

    const lineKeys = Object.keys(PricingLineUpdateSchema.shape).filter((k) => k !== 'id');
    // `id` is the line PK, not an editable column.
    expect(Object.keys(PricingLineUpdateSchema.shape)).toContain('id');
    expect(lineKeys.map(camelToSnake).sort()).toEqual([...PRICING_LINE_FIELDS].sort());
  });
});
