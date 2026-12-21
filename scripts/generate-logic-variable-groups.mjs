#!/usr/bin/env node
// ---------------------------------------------------------------------------
// GlobalConfigCard GROUPS generator
//   → src/features/admin-controls/generated/logic-variable-groups.json
//
// WF2 "Admin Tunable Coverage" commit 3
// (.cursor/wf2_admin_tunable_coverage_active_task.md) — GlobalConfigCard's
// GROUPS array stops being a hand-maintained literal and becomes DERIVED
// from the seed's declared `admin.group` field (commit 1). The admin
// surface (which keys render, in which group) is now single-sourced from
// the seed declaration, closing the reverse-coverage gap structurally: a
// key can no longer be silently omitted from GROUPS while still being
// admin-editable, or vice versa.
//
// GROUP_ORDER below is a PINNED snapshot (both group label order AND
// within-group key order) taken verbatim from GlobalConfigCard.tsx's GROUPS
// array as it stood immediately before this commit. Order is a deliberate
// editorial/layout decision, not something that should silently re-derive
// from seed-file insertion order — 5 of the 21 groups (Coverage & Quality,
// CoA Matching, Source Ingestion, Scraper & Network Health, Lifecycle Phase
// Distribution Bands) do NOT match seed insertion order today, so a naive
// "group by admin.group, keep seed order" derivation would have silently
// reshuffled the rendered card — exactly what the "no layout change"
// Standards Compliance line promises against. Adding a NEW key to an
// EXISTING group requires appending it to that group's `keys` array here
// too — the generator THROWS (never silently drops or silently accepts) on
// any mismatch between GROUP_ORDER and the seed's admin.group declarations,
// in both directions:
//   - a GROUP_ORDER key that IS in the seed but whose admin.group does not
//     match the group it's pinned under (rename/typo/forgotten update)
//   - a seed key that declares admin.group = X but is absent from the
//     GROUP_ORDER entry for X (the coverage gap this whole plan closes)
// A GROUP_ORDER key ABSENT from the seed (income_premium_tiers, JSONB /
// migration-seeded, Cost Tuning group) is the one documented exception —
// JSONB/migration-only vars are out of scope for the seed-driven admin
// declaration (see "Not in Scope" in the active task); it renders via
// JSON_KEYS in GlobalConfigCard.tsx exactly as it always has.
//
// Usage:
//   npm run logic-var-groups           # regenerate the JSON
//   node scripts/generate-logic-variable-groups.mjs --check   # exit 1 if stale
// ---------------------------------------------------------------------------
import fs from 'fs';
import path from 'path';

const ROOT = path.resolve(import.meta.dirname, '..');
// BUILDO_LOGIC_VARS_SEED_PATH — test-only override (same shape as
// BUILDO_LOGIC_VAR_GROUPS_PATH below) so a RED fixture can point the
// GROUP_ORDER cross-validation (below) at a tampered temp seed file instead
// of mutating the real committed scripts/seeds/logic_variables.json.
const SEED_PATH = process.env.BUILDO_LOGIC_VARS_SEED_PATH
  ? path.resolve(ROOT, process.env.BUILDO_LOGIC_VARS_SEED_PATH)
  : path.join(ROOT, 'scripts', 'seeds', 'logic_variables.json');
// BUILDO_LOGIC_VAR_GROUPS_PATH — test-only override (mirrors
// BUILDO_CHURN_TABLE_PATH in scripts/analysis/step-churn-complexity.mjs) so
// the RED-fixture test can point --check at a tampered temp file instead of
// mutating the real committed artifact.
const OUTPUT = process.env.BUILDO_LOGIC_VAR_GROUPS_PATH
  ? path.resolve(ROOT, process.env.BUILDO_LOGIC_VAR_GROUPS_PATH)
  : path.join(ROOT, 'src', 'features', 'admin-controls', 'generated', 'logic-variable-groups.json');

const GROUP_ORDER = [
  {
    "label": "Lead Scoring",
    "keys": [
      "los_multiplier_bid",
      "los_multiplier_work",
      "los_penalty_tracking",
      "los_penalty_saving",
      "los_base_cap",
      "los_base_divisor",
      "los_decay_divisor"
    ]
  },
  {
    "label": "Scoring Tiers",
    "keys": [
      "score_tier_elite",
      "score_tier_strong",
      "score_tier_moderate"
    ]
  },
  {
    "label": "Timing & Staleness",
    "keys": [
      "stall_penalty_precon",
      "stall_penalty_active",
      "expired_threshold_days",
      "coa_stall_threshold"
    ]
  },
  {
    "label": "Forecast & Urgency",
    "keys": [
      "urgency_overdue_days",
      "urgency_upcoming_days",
      "calibration_default_median_days",
      "calibration_default_p25_days",
      "calibration_default_p75_days",
      "forecast_default_calibration_fail_pct",
      "forecast_default_calibration_warn_pct",
      "snowplow_buffer_days"
    ]
  },
  {
    "label": "Inspection & Closure",
    "keys": [
      "inspection_stall_days",
      "stale_closure_abort_pct",
      "pending_closed_grace_days"
    ]
  },
  {
    "label": "Pre-Permits",
    "keys": [
      "pre_permit_expiry_months",
      "pre_permit_stale_months"
    ]
  },
  {
    "label": "Coverage & Quality",
    "keys": [
      "urban_coverage_ratio",
      "suburban_coverage_ratio",
      "trust_threshold_pct",
      "calibration_min_sample_size",
      "centreline_propagation_coverage_min",
      "enrich_permits_centreline_coverage_min",
      "enrich_coa_zoning_centreline_coverage_min",
      "profiling_coverage_pass_pct",
      "profiling_coverage_warn_pct",
      "vocab_coverage_pass_pct",
      "vocab_coverage_warn_pct",
      "vocab_coverage_statement_timeout_minutes",
      "zoning_class_coverage_pass_pct",
      "zoning_class_coverage_warn_pct",
      "coa_neighbourhood_coverage_pass_pct",
      "coa_neighbourhood_coverage_warn_pct",
      "coa_structure_type_coverage_pass_pct",
      "coa_structure_type_coverage_warn_pct",
      "sources_zoning_class_coverage_pass_pct",
      "sources_zoning_class_coverage_warn_pct",
      "sources_maxbuild_coverage_pass_pct",
      "sources_maxbuild_coverage_warn_pct",
      "external_coverage_pass_pct",
      "external_coverage_warn_pct"
    ]
  },
  {
    "label": "Cost Tuning",
    "keys": [
      "liar_gate_threshold",
      "commercial_shell_multiplier",
      "placeholder_cost_threshold",
      "income_premium_tiers",
      "reno_coa_uplift_pct",
      "reno_kitchen_gfa_pct",
      "reno_bath_gfa_pct",
      "coa_cost_coverage_threshold_pct",
      "coa_cost_coverage_fail_pct",
      "compute_coa_cost_estimates_coverage_threshold_pct",
      "compute_coa_cost_estimates_coverage_fail_pct",
      "compute_coa_cost_estimates_batch_size",
      "compute_coa_cost_estimates_distribution_p25",
      "compute_coa_cost_estimates_distribution_p50",
      "compute_coa_cost_estimates_distribution_p75",
      "archetype_cost_enabled",
      "model_range_pct",
      "compute_coa_cost_estimates_model_range_pct",
      "fallback_range_pct",
      "compute_coa_cost_estimates_fallback_range_pct",
      "cost_est_legacy_cost_ceiling_cad",
      "cost_est_legacy_gfa_ceiling_sqm",
      "permit_declared_cost_ceiling",
      "cost_escalation_index",
      "cost_rates_stale_months",
      "cost_index_stale_months",
      "compute_parcel_cost_fsi_max_plausible",
      "compute_parcel_cost_escalation_min_multiplier",
      "compute_parcel_cost_escalation_fallback_multiplier",
      "compute_parcel_cost_premium_default",
      "compute_parcel_cost_adjustment_factor_default",
      "compute_parcel_cost_min_priceable_area_sqm"
    ]
  },
  {
    "label": "Archetype Cost Plausibility",
    "keys": [
      "archetype_t1_fsi_max",
      "archetype_t1_fsi_min",
      "archetype_t1_total_cap",
      "archetype_t2_build_line_cap",
      "archetype_t2_build_line_min",
      "archetype_t2_reno_line_cap",
      "archetype_t3_total_cap",
      "archetype_nofit_residential_warn_pct"
    ]
  },
  {
    "label": "Cost Audit Thresholds",
    "keys": [
      "cost_matrix_miss_fail_pct",
      "cost_matrix_miss_warn_pct",
      "cost_model_coverage_fail_pct",
      "cost_ptc_skipped_warn_pct",
      "cost_coverage_pass_pct",
      "cost_coverage_warn_pct",
      "cost_t4_matrix_miss_fail_pct",
      "cost_t4_matrix_miss_warn_pct",
      "parcel_cost_menu_coverage_pass_pct",
      "parcel_cost_menu_coverage_warn_pct"
    ]
  },
  {
    "label": "CoA Matching",
    "keys": [
      "coa_match_conf_high",
      "coa_match_conf_medium",
      "snapshot_coa_conf_high",
      "coa_freshness_warn_days",
      "assert_coa_freshness_warn_max_days",
      "coa_stall_threshold_p2_days",
      "coa_imminent_window_days",
      "coa_freshness_fail_days",
      "assert_coa_freshness_fail_max_days",
      "coa_parcel_conf_tier1a",
      "link_coa_to_parcels_conf_tier1a",
      "coa_parcel_conf_tier1b",
      "link_coa_to_parcels_conf_tier1b",
      "link_coa_to_parcels_neighbourhood_coverage_min_pct",
      "link_coa_to_parcels_centroid_outside_max_pct",
      "coa_inherit_from_permit_min_confidence",
      "coa_stall_threshold_postponed_days"
    ]
  },
  {
    "label": "CoA Scope & Trades",
    "keys": [
      "coa_scope_unmapped_threshold_pct",
      "classify_coa_scope_unmapped_max_pct",
      "classify_coa_scope_batch_size",
      "coa_trades_unmapped_threshold_pct",
      "coa_active_trades_warn_max",
      "classify_coa_trades_unmapped_threshold_pct",
      "classify_coa_trades_active_trades_warn_max",
      "classify_coa_trades_eligible_min_count",
      "classify_coa_trades_batch_size",
      "classify_coa_trades_max_detail_keys",
      "classify_coa_trades_tier",
      "classify_coa_trades_lead_score_scale",
      "classify_coa_trades_realtor_confidence"
    ]
  },
  {
    "label": "CoA Gates & Staleness",
    "keys": [
      "coa_gate_calibration_window_days",
      "coa_gate_force_active",
      "coa_lifecycle_transition_stale_days",
      "coa_forward_link_sub085_warn_pct",
      "coa_unmatched_threshold_pct",
      "link_coa_to_parcels_unmatched_threshold_pct",
      "coa_null_address_count_warn_max",
      "coa_ancient_hearing_count_warn_max",
      "coa_future_hearing_window_years",
      "coa_cost_gt_threshold_cad",
      "coa_cost_gt_threshold_warn_max",
      "coa_fsi_gt_threshold",
      "coa_gfa_over_lot_multiple",
      "coa_gfa_over_lot_warn_max",
      "coa_page_size",
      "coa_download_retries",
      "coa_download_retry_backoff_ms",
      "coa_skip_rate_max_pct",
      "coa_max_days_stale_warn"
    ]
  },
  {
    "label": "Spatial & Massing",
    "keys": [
      "massing_shed_threshold_sqm",
      "massing_garage_max_sqm",
      "massing_nearest_max_distance_m",
      "link_massing_bbox_degree_divisor",
      "link_massing_round_scale",
      "link_massing_link_rate_fail_pct",
      "link_massing_centroid_confidence",
      "link_massing_nearest_confidence",
      "link_massing_mass_retraction_ratio_fail_pct",
      "link_massing_rows_changed_ratio_warn_pct",
      "max_build_lot_min_sqm",
      "max_build_lot_max_sqm",
      "product_scope_max_existing_gfa_sqm",
      "max_build_min_dimension_m",
      "storey_height_m",
      "garage_min_lot_sqm",
      "garage_max_gfa_sqm",
      "garage_min_footprint_sqm",
      "accessory_max_coverage_pct",
      "car_footprint_sqm",
      "laneway_suite_max_gfa_sqm",
      "laneway_suite_min_lot_sqm",
      "laneway_suite_min_rear_yard_m",
      "min_soft_landscaping_pct",
      "laneway_suite_storeys",
      "garden_suite_storeys",
      "garden_suite_min_lot_sqm",
      "garden_suite_min_rear_yard_m",
      "garden_suite_max_gfa_sqm",
      "parcel_sanity_max_build_width_max_m",
      "parcel_sanity_max_build_length_max_m",
      "parcel_sanity_lowrise_opt_aor_gfa_max_sqm",
      "parcel_sanity_nonlowrise_opt_aor_gfa_max_sqm",
      "parcel_sanity_priced_newbuild_min_gfa_sqm",
      "parcel_sanity_lowrise_bylaw_height_max_m",
      "parcel_sanity_lowrise_maxbuild_height_max_m",
      "parcel_sanity_lowrise_maxbuild_stories_max",
      "parcel_sanity_rd_maxbuild_stories_max",
      "parcel_sanity_height_per_storey_min_m",
      "parcel_sanity_height_per_storey_max_m",
      "parcel_sanity_opt_storeys_max",
      "parcel_sanity_dim_lot_tolerance_m",
      "parcel_sanity_distribution_percentile",
      "parcel_sanity_distribution_median_multiplier",
      "parcel_sanity_distribution_median_floor",
      "enrich_ravines_distance_plausible_min_magnitude_m",
      "enrich_ravines_distance_plausible_max_m",
      "enrich_ravines_distance_collapse_floor_m"
    ]
  },
  {
    "label": "Neighbourhood Linking",
    "keys": [
      "link_neighbourhoods_link_rate_warn_pct",
      "link_neighbourhoods_link_rate_fail_pct",
      "link_neighbourhoods_no_match_warn_count",
      "link_neighbourhoods_loaded_warn_min"
    ]
  },
  {
    "label": "Parcel Linking",
    "keys": [
      "spatial_match_max_distance_m",
      "spatial_match_confidence",
      "link_parcels_confidence_address_points_exact",
      "link_parcels_confidence_exact_address",
      "link_parcels_confidence_spatial_polygon",
      "link_parcels_confidence_name_only",
      "link_parcels_link_rate_warn_pct",
      "link_parcels_retraction_ratio_fail_pct"
    ]
  },
  {
    "label": "WSIB Matching",
    "keys": [
      "wsib_fuzzy_match_threshold",
      "link_wsib_link_rate_warn_pct",
      "link_wsib_tier1_confidence",
      "link_wsib_tier2_confidence",
      "link_wsib_tier3_confidence",
      "link_wsib_entity_fanin_warn",
      "link_wsib_tier3_token_overlap_fail_pct",
      "link_wsib_mass_relink_max_pct",
      "link_wsib_exact_name_min_length",
      "link_wsib_fuzzy_name_min_length"
    ]
  },
  {
    "label": "WSIB Registry",
    "keys": [
      "load_wsib_unique_class_g_warn_min",
      "load_wsib_no_name_skip_warn_pct"
    ]
  },
  {
    "label": "Parcel-Address Bridge",
    "keys": [
      "link_parcel_addresses_batch_size",
      "link_parcel_addresses_no_address_warn_pct",
      "link_parcel_addresses_no_parcel_warn_pct",
      "link_parcel_addresses_fanout_warn_noncondo",
      "link_parcel_addresses_fanout_warn_condo",
      "link_parcel_addresses_structure_link_rate_warn_pct",
      "link_parcel_addresses_fanout_warn_rd_rs"
    ]
  },
  {
    "label": "Centroid Computation",
    "keys": [
      "compute_centroids_failed_geometries_warn",
      "compute_centroids_compute_rate_warn_pct",
      "compute_centroids_full_recompute_batch_size"
    ]
  },
  {
    "label": "Data Quality Thresholds",
    "keys": [
      "cost_outlier_ceiling_cad",
      "desc_null_rate_warn_pct",
      "builder_null_rate_warn_pct",
      "cost_est_null_rate_warn_pct",
      "cost_est_min_tiers",
      "calibration_freshness_warn_hours",
      "cost_model_coverage_warn_pct",
      "assert_schema_type_sample_rows",
      "assert_schema_csv_header_bytes",
      "assert_schema_geojson_probe_bytes",
      "enrich_parcels_zone_class_pct_pass_floor",
      "enrich_parcels_zone_class_pct_warn_floor",
      "enrich_parcels_major_street_res_pct_fail_floor",
      "enrich_parcels_major_street_res_pct_warn_ceiling",
      "enrich_parcels_pending_scope_warn_max",
      "enrich_parcels_ambiguous_zone_max_pct",
      "refresh_snapshot_updated_24h_window_hours",
      "refresh_snapshot_updated_7d_window_days",
      "refresh_snapshot_updated_30d_window_days",
      "refresh_snapshot_cost_oor_min_cad",
      "refresh_snapshot_cost_oor_max_cad",
      "assert_global_coverage_pre_permit_aged_months",
      "assert_global_coverage_engine_health_window_hours",
      "assert_global_coverage_forecast_lookback_years",
      "assert_data_bounds_recent_window_hours",
      "assert_data_bounds_ghost_last_seen_days",
      "assert_data_bounds_ancient_hearing_before_year",
      "assert_data_bounds_ancient_inspection_before_year",
      "assert_data_bounds_lot_size_max_sqm",
      "assert_data_bounds_max_height_max_m",
      "parcels_dead_tuple_ratio_warn_max",
      "building_footprints_dead_tuple_ratio_warn_max",
      "neighbourhoods_dead_tuple_ratio_warn_max",
      "coa_applications_dead_tuple_ratio_warn_max",
      "parcels_null_address_pct_max",
      "mislink_footprint_lot_tol",
      "coa_bylaw_max_fsi_null_warn_pct",
      "coa_bylaw_max_coverage_null_warn_pct",
      "permits_bylaw_max_coverage_null_warn_pct",
      "permits_bylaw_max_fsi_null_warn_pct",
      "enrich_permits_bylaw_max_fsi_null_warn_pct",
      "enrich_permits_bylaw_max_coverage_null_warn_pct",
      "enrich_coa_zoning_bylaw_max_fsi_null_warn_pct",
      "enrich_coa_zoning_bylaw_max_coverage_null_warn_pct",
      "enrich_permits_zoning_coverage_fail_pct",
      "enrich_permits_zoning_coverage_pass_min_pct",
      "enrich_coa_zoning_zoning_coverage_fail_pct",
      "enrich_coa_zoning_zoning_coverage_pass_min_pct",
      "cost_outlier_count_warn_max",
      "inspection_ancient_dates_count_warn_max",
      "engine_health_dead_tuple_ratio_warn_max",
      "engine_health_seq_scan_ratio_warn_max",
      "engine_health_seq_scan_min_rows",
      "engine_health_ping_pong_ratio_warn_max",
      "engine_health_insp_dead_tuple_fail_pct",
      "engine_health_insp_update_insert_fail_ratio",
      "engine_health_dead_tuple_min_rows",
      "admin_range_badge_borderline_margin_ratio",
      "parcel_sanity_lot_size_min_sqm",
      "parcel_sanity_lot_size_max_sqm",
      "parcel_sanity_lot_geom_tolerance_ratio",
      "parcel_sanity_comp_fsi_p50_max",
      "parcel_sanity_comp_fsi_p50_min",
      "parcel_sanity_lowrise_bylaw_fsi_max",
      "parcel_sanity_bylaw_fsi_max",
      "parcel_sanity_lowrise_coverage_max_pct",
      "parcel_sanity_footprint_coverage_max_ratio",
      "parcel_sanity_max_build_fsi_max",
      "parcel_sanity_coa_fsi_max",
      "parcel_sanity_newbuild_cost_per_sqm_min",
      "parcel_sanity_newbuild_cost_per_sqm_max",
      "parcel_sanity_lowrise_cost_fb_max_cad",
      "parcel_sanity_cost_addition_max_cad",
      "parcel_sanity_gfa_coherence_tolerance_sqm",
      "parcel_sanity_cost_coherence_tolerance_cad",
      "parcel_sanity_greenspace_tolerance_sqm",
      "parcel_sanity_realized_fsi_p90_min",
      "parcel_sanity_realized_fsi_p90_max",
      "enrich_ravines_distance_coverage_pass_pct",
      "enrich_ravines_distance_coverage_warn_pct",
      "enrich_ravines_producer_invalid_geom_max_pct",
      "enrich_heritage_address_levenshtein_threshold",
      "enrich_heritage_unlinked_point_warn_pct",
      "enrich_heritage_unlinked_point_fail_pct",
      "enrich_heritage_designated_min_count",
      "enrich_heritage_part_iv_min_count",
      "enrich_heritage_designated_share_plausible_max_pct",
      "enrich_heritage_designated_count_collapse_floor",
      "enrich_centreline_unlinked_warn_pct",
      "enrich_centreline_unlinked_fail_pct",
      "enrich_centreline_name_coverage_warn_min_pct",
      "enrich_centreline_intersection_null_warn_pct",
      "enrich_centreline_address_null_warn_pct",
      "enrich_centreline_proximity_m",
      "enrich_centreline_abut_m",
      "enrich_centreline_through_opposite_tol_deg",
      "enrich_centreline_pair_cap",
      "enrich_centreline_parallel_tol_deg",
      "enrich_centreline_azimuth_sample_m",
      "enrich_centreline_round_scale",
      "enrich_centreline_corner_share_plausible_min_pct",
      "enrich_centreline_corner_share_plausible_max_pct",
      "enrich_centreline_through_share_plausible_min_pct",
      "enrich_centreline_through_share_plausible_max_pct",
      "compute_parcel_cost_min_population",
      "compute_parcel_cost_engine_error_max",
      "compute_parcel_cost_menu_coverage_min_pct",
      "compute_parcel_cost_empty_menu_max_pct",
      "compute_parcel_cost_line_total_max_cad"
    ]
  },
  {
    "label": "Sources Catastrophic-Load Floors",
    "keys": [
      "sources_address_points_floor",
      "sources_parcels_floor",
      "sources_building_footprints_floor",
      "sources_neighbourhoods_floor",
      "sources_ravines_floor",
      "sources_heritage_properties_floor",
      "sources_heritage_districts_floor",
      "sources_centreline_floor"
    ]
  },
  {
    "label": "Scope Inference",
    "keys": [
      "p16_inference_layer_enabled",
      "inference_weight"
    ]
  },
  {
    "label": "Data Retention & Privacy",
    "keys": [
      "lead_view_retention_days"
    ]
  },
  {
    "label": "Source Ingestion",
    "keys": [
      "load_ravines_dataset_age_warn_years",
      "load_ravines_count_drift_fail_pct",
      "load_ravines_geometry_update_warn_pct",
      "load_ravines_invalid_geometry_fail_pct",
      "load_ravines_mass_delete_fail_pct",
      "load_ravines_rows_changed_ratio_warn_pct",
      "load_ravines_download_timeout_ms",
      "load_ravines_round_scale",
      "load_ravines_max_detail_keys",
      "road_overlay_distance_m",
      "geocode_permits_coverage_warn_pct",
      "geocode_permits_heartbeat_minutes",
      "geocode_permits_lock_timeout_ms",
      "classify_permit_phase_issued_date_floor_year",
      "classify_permit_phase_heartbeat_minutes",
      "classify_permit_phase_lock_timeout_ms",
      "enrich_parcels_heartbeat_minutes",
      "enrich_parcels_pass_statement_timeout_minutes",
      "enrich_parcels_lock_timeout_ms",
      "enrich_parcels_comp_lot_tol",
      "enrich_parcels_comp_knn_overfetch",
      "enrich_parcels_comp_top_n",
      "enrich_parcels_comp_over_capture_clamp",
      "enrich_parcels_comp_fsi_min_plausible",
      "enrich_parcels_comp_fsi_max_plausible",
      "enrich_parcels_comps_window_years",
      "enrich_parcels_optcfg_batch_size",
      "enrich_parcels_pass5_stream_batch_size",
      "enrich_parcels_bbox_degree_divisor",
      "enrich_parcels_sixplex_subdivide_max_vertices",
      "enrich_parcels_major_street_frontage_m",
      "enrich_parcels_major_street_flank_m",
      "enrich_parcels_pass5_timeout_minutes",
      "enrich_parcels_defer_threshold_rows",
      "enrich_parcels_scope_recovery_batch_size",
      "enrich_parcels_scope_retire_after_hours",
      "abut_touch_tolerance_m",
      "abut_min_shared_len_m",
      "abut_bbox_pad_deg",
      "abut_street_search_deg",
      "fya_est_min_m",
      "fya_est_max_m",
      "fya_porch_allowance_m",
      "fya_placeholder_street_radius_m",
      "fya_placeholder_street_min_n",
      "fya_placeholder_zone_radius_m",
      "fya_placeholder_zone_min_n",
      "abut_parcels_with_abutments_warn_pct",
      "parcels_maintenance_timeout_minutes",
      "refresh_snapshot_read_statement_timeout_minutes",
      "refresh_snapshot_phase_deadline_minutes",
      "enrich_ravines_heartbeat_minutes",
      "enrich_ravines_lock_timeout_ms",
      "enrich_ravines_phase_timeout_minutes",
      "enrich_heritage_heartbeat_minutes",
      "enrich_heritage_lock_timeout_ms",
      "enrich_heritage_phase_timeout_minutes",
      "enrich_centreline_heartbeat_minutes",
      "enrich_centreline_lock_timeout_ms",
      "enrich_centreline_phase_timeout_minutes",
      "compute_parcel_cost_heartbeat_minutes",
      "compute_parcel_cost_lock_timeout_ms",
      "compute_parcel_cost_phase_timeout_minutes",
      "compute_parcel_cost_batch_size",
      "compute_parcel_cost_stream_batch_size",
      "address_points_skip_rate_max_pct",
      "address_points_null_address_number_max_pct",
      "address_points_download_timeout_ms",
      "address_points_mass_retire_max_pct",
      "address_points_null_street_type_max_pct",
      "parcels_irregularity_threshold",
      "parcels_skip_rate_max_pct",
      "parcels_download_timeout_ms",
      "parcels_geom_change_tolerance_deg",
      "parcels_metres_per_degree_lat",
      "parcels_sqm_to_sqft",
      "parcels_m_to_ft",
      "load_centreline_dataset_age_warn_days",
      "load_centreline_count_drift_fail_pct",
      "load_centreline_invalid_geometry_fail_pct",
      "load_centreline_download_timeout_ms",
      "load_centreline_download_retries",
      "load_centreline_download_retry_backoff_ms",
      "load_centreline_round_scale",
      "load_centreline_max_detail_keys",
      "massing_skip_rate_max_pct",
      "massing_batch_error_rate_max_pct",
      "massing_story_height_m",
      "massing_download_timeout_ms",
      "building_footprints_maintenance_timeout_minutes",
      "neighbourhoods_download_timeout_ms",
      "neighbourhoods_maintenance_timeout_minutes",
      "load_heritage_dataset_age_warn_years",
      "load_heritage_count_drift_fail_pct",
      "load_heritage_invalid_geometry_fail_pct",
      "load_heritage_mass_delete_fail_pct",
      "load_heritage_geometry_update_warn_pct",
      "load_heritage_download_timeout_ms",
      "load_heritage_round_scale",
      "load_zoning_datastore_page_size",
      "load_zoning_http_timeout_ms",
      "load_zoning_orphan_warn_pct",
      "load_zoning_orphan_fail_pct",
      "load_zoning_loaded_pct_warn_below",
      "load_zoning_loaded_pct_fail_below",
      "load_zoning_dataset_age_warn_days",
      "load_zoning_dataset_age_fail_days",
      "load_zoning_force_reload_max_age_days",
      "load_zoning_null_count_warn_over_pct",
      "load_zoning_with_exceptions_warn_below_pct",
      "load_zoning_duration_warn_factor",
      "load_zoning_base_invalid_polygon_warn_max_count",
      "load_zoning_base_invalid_polygon_warn_max_pct",
      "load_zoning_distribution_top_n",
      "fya_placeholder_ring_depth",
      "fya_placeholder_ring_min_n",
      "s1_ceiling_min_m",
      "s1_floor_assembly_m",
      "s1_parapet_m",
      "s2_first_floor_above_grade_m",
      "compute_maxbld_scenarios_rafter_span_1_m",
      "compute_maxbld_scenarios_roof_assembly_depth_1_m",
      "compute_maxbld_scenarios_rafter_span_2_m",
      "compute_maxbld_scenarios_roof_assembly_depth_2_m",
      "compute_maxbld_scenarios_rafter_span_3_m",
      "compute_maxbld_scenarios_roof_assembly_depth_3_m",
      "compute_maxbld_scenarios_rafter_span_4_m",
      "compute_maxbld_scenarios_roof_assembly_depth_4_m",
      "compute_maxbld_scenarios_plate_min_dimension_m",
      "compute_maxbld_scenarios_suite_gfa_lt_main_margin_sqm",
      "compute_maxbld_scenarios_min_suite_gfa_m2",
      "compute_maxbld_scenarios_min_main_dwelling_gfa_m2",
      "compute_maxbld_scenarios_suite_interior_gfa_share",
      "compute_maxbld_scenarios_reno_basement_livable_share",
      "compute_maxbld_scenarios_relief_frontage_max_m",
      "footprint_shape_factor",
      "compute_maxbld_scenarios_bbox_degree_divisor",
      "compute_maxbld_scenarios_batch_size",
      "compute_maxbld_scenarios_max_detail_keys"
    ]
  },
  {
    "label": "Scraper & Network Health",
    "keys": [
      "scrape_early_phase_threshold_pct",
      "scrape_stale_days",
      "scraper_error_rate_warn_pct",
      "scraper_latency_p50_warn_ms",
      "scraper_empty_streak_warn",
      "lifecycle_unclassified_max",
      "assert_lifecycle_phase_distribution_unclassified_max"
    ]
  },
  {
    "label": "Pipeline Staleness Thresholds",
    "keys": [
      "staleness_max_stale_over_30d",
      "staleness_min_coverage_pct",
      "staleness_max_days_stale",
      "run_stranded_after_minutes",
      "run_heartbeat_fresh_minutes"
    ]
  },
  {
    "label": "Lifecycle Ledger",
    "keys": [
      "lifecycle_status_history_retention_days",
      "lifecycle_inspection_stall_days",
      "lifecycle_issued_stall_days",
      "lifecycle_orphan_stall_days",
      "lifecycle_p7a_max_days",
      "lifecycle_p7b_max_days"
    ]
  },
  {
    "label": "Lifecycle Phase Distribution Bands",
    "keys": [
      "lifecycle_seq_unclassified_max",
      "assert_lifecycle_phase_distribution_seq_unclassified_max",
      "lifecycle_live_status_null_warn_count",
      "assert_lifecycle_phase_distribution_live_status_null_warn_count",
      "lifecycle_seq_band_promote_to_fail_band_violation",
      "assert_lifecycle_phase_distribution_seq_band_promote_to_fail_band_violation",
      "lifecycle_seq_band_promote_to_fail_expected_data_missing",
      "assert_lifecycle_phase_distribution_seq_band_promote_to_fail_expected_data_missing",
      "lifecycle_seq_band_promote_to_fail_no_band_configured",
      "assert_lifecycle_phase_distribution_seq_band_promote_to_fail_no_band_configured",
      "assert_lifecycle_phase_distribution_max_detail_keys",
      "lifecycle_cross_stalled_threshold",
      "assert_lifecycle_phase_distribution_cross_stalled_threshold",
      "lifecycle_cross_active_inspection_threshold",
      "assert_lifecycle_phase_distribution_cross_active_inspection_threshold",
      "lifecycle_cross_issued_threshold",
      "assert_lifecycle_phase_distribution_cross_issued_threshold",
      "lifecycle_band_p3_min",
      "lifecycle_band_p3_max",
      "lifecycle_band_p4_min",
      "lifecycle_band_p4_max",
      "lifecycle_band_p5_min",
      "lifecycle_band_p5_max",
      "lifecycle_band_p6_min",
      "lifecycle_band_p6_max",
      "lifecycle_band_p7a_min",
      "lifecycle_band_p7a_max",
      "lifecycle_band_p7b_min",
      "lifecycle_band_p7b_max",
      "lifecycle_band_p7c_min",
      "lifecycle_band_p7c_max",
      "lifecycle_band_p7d_min",
      "lifecycle_band_p7d_max",
      "lifecycle_band_p8_min",
      "lifecycle_band_p8_max",
      "lifecycle_band_p18_min",
      "lifecycle_band_p18_max",
      "lifecycle_band_p19_min",
      "lifecycle_band_p19_max",
      "lifecycle_band_p20_min",
      "lifecycle_band_p20_max",
      "lifecycle_band_p9_p17_agg_min",
      "lifecycle_band_p9_p17_agg_max",
      "lifecycle_band_o1_min",
      "lifecycle_band_o1_max",
      "lifecycle_band_o2_min",
      "lifecycle_band_o2_max",
      "lifecycle_band_o3_min",
      "lifecycle_band_o3_max",
      "lifecycle_band_coa_p1_min",
      "lifecycle_band_coa_p1_max",
      "lifecycle_band_coa_p2_min",
      "lifecycle_band_coa_p2_max"
    ]
  },
  {
    "label": "Step Validator",
    "keys": [
      "invariants_every_run_budget_ms"
    ]
  },
  {
    "label": "Lifecycle Seq Bands",
    "keys": [
      "lifecycle_seq_band_1_min",
      "assert_lifecycle_phase_distribution_seq_band_1_min",
      "lifecycle_seq_band_1_max",
      "assert_lifecycle_phase_distribution_seq_band_1_max",
      "lifecycle_seq_band_2_min",
      "assert_lifecycle_phase_distribution_seq_band_2_min",
      "lifecycle_seq_band_2_max",
      "assert_lifecycle_phase_distribution_seq_band_2_max",
      "lifecycle_seq_band_3_min",
      "assert_lifecycle_phase_distribution_seq_band_3_min",
      "lifecycle_seq_band_3_max",
      "assert_lifecycle_phase_distribution_seq_band_3_max",
      "lifecycle_seq_band_4_min",
      "assert_lifecycle_phase_distribution_seq_band_4_min",
      "lifecycle_seq_band_4_max",
      "assert_lifecycle_phase_distribution_seq_band_4_max",
      "lifecycle_seq_band_5_min",
      "assert_lifecycle_phase_distribution_seq_band_5_min",
      "lifecycle_seq_band_5_max",
      "assert_lifecycle_phase_distribution_seq_band_5_max",
      "lifecycle_seq_band_6_min",
      "assert_lifecycle_phase_distribution_seq_band_6_min",
      "lifecycle_seq_band_6_max",
      "assert_lifecycle_phase_distribution_seq_band_6_max",
      "lifecycle_seq_band_7_min",
      "assert_lifecycle_phase_distribution_seq_band_7_min",
      "lifecycle_seq_band_7_max",
      "assert_lifecycle_phase_distribution_seq_band_7_max",
      "lifecycle_seq_band_8_min",
      "assert_lifecycle_phase_distribution_seq_band_8_min",
      "lifecycle_seq_band_8_max",
      "assert_lifecycle_phase_distribution_seq_band_8_max",
      "lifecycle_seq_band_9_min",
      "assert_lifecycle_phase_distribution_seq_band_9_min",
      "lifecycle_seq_band_9_max",
      "assert_lifecycle_phase_distribution_seq_band_9_max",
      "lifecycle_seq_band_10_min",
      "assert_lifecycle_phase_distribution_seq_band_10_min",
      "lifecycle_seq_band_10_max",
      "assert_lifecycle_phase_distribution_seq_band_10_max",
      "lifecycle_seq_band_11_min",
      "assert_lifecycle_phase_distribution_seq_band_11_min",
      "lifecycle_seq_band_11_max",
      "assert_lifecycle_phase_distribution_seq_band_11_max",
      "lifecycle_seq_band_12_min",
      "assert_lifecycle_phase_distribution_seq_band_12_min",
      "lifecycle_seq_band_12_max",
      "assert_lifecycle_phase_distribution_seq_band_12_max",
      "lifecycle_seq_band_13_min",
      "assert_lifecycle_phase_distribution_seq_band_13_min",
      "lifecycle_seq_band_13_max",
      "assert_lifecycle_phase_distribution_seq_band_13_max",
      "lifecycle_seq_band_14_min",
      "assert_lifecycle_phase_distribution_seq_band_14_min",
      "lifecycle_seq_band_14_max",
      "assert_lifecycle_phase_distribution_seq_band_14_max",
      "lifecycle_seq_band_15_min",
      "assert_lifecycle_phase_distribution_seq_band_15_min",
      "lifecycle_seq_band_15_max",
      "assert_lifecycle_phase_distribution_seq_band_15_max",
      "lifecycle_seq_band_16_min",
      "assert_lifecycle_phase_distribution_seq_band_16_min",
      "lifecycle_seq_band_16_max",
      "assert_lifecycle_phase_distribution_seq_band_16_max",
      "lifecycle_seq_band_17_min",
      "assert_lifecycle_phase_distribution_seq_band_17_min",
      "lifecycle_seq_band_17_max",
      "assert_lifecycle_phase_distribution_seq_band_17_max",
      "lifecycle_seq_band_18_min",
      "assert_lifecycle_phase_distribution_seq_band_18_min",
      "lifecycle_seq_band_18_max",
      "assert_lifecycle_phase_distribution_seq_band_18_max",
      "lifecycle_seq_band_19_min",
      "assert_lifecycle_phase_distribution_seq_band_19_min",
      "lifecycle_seq_band_19_max",
      "assert_lifecycle_phase_distribution_seq_band_19_max",
      "lifecycle_seq_band_20_min",
      "assert_lifecycle_phase_distribution_seq_band_20_min",
      "lifecycle_seq_band_20_max",
      "assert_lifecycle_phase_distribution_seq_band_20_max",
      "lifecycle_seq_band_21_min",
      "assert_lifecycle_phase_distribution_seq_band_21_min",
      "lifecycle_seq_band_21_max",
      "assert_lifecycle_phase_distribution_seq_band_21_max",
      "lifecycle_seq_band_22_min",
      "assert_lifecycle_phase_distribution_seq_band_22_min",
      "lifecycle_seq_band_22_max",
      "lifecycle_seq_band_23_min",
      "assert_lifecycle_phase_distribution_seq_band_23_min",
      "lifecycle_seq_band_23_max",
      "assert_lifecycle_phase_distribution_seq_band_23_max",
      "lifecycle_seq_band_24_min",
      "assert_lifecycle_phase_distribution_seq_band_24_min",
      "lifecycle_seq_band_24_max",
      "assert_lifecycle_phase_distribution_seq_band_24_max",
      "lifecycle_seq_band_25_min",
      "assert_lifecycle_phase_distribution_seq_band_25_min",
      "lifecycle_seq_band_25_max",
      "assert_lifecycle_phase_distribution_seq_band_25_max",
      "lifecycle_seq_band_26_min",
      "assert_lifecycle_phase_distribution_seq_band_26_min",
      "lifecycle_seq_band_26_max",
      "assert_lifecycle_phase_distribution_seq_band_26_max",
      "lifecycle_seq_band_27_min",
      "assert_lifecycle_phase_distribution_seq_band_27_min",
      "lifecycle_seq_band_27_max",
      "assert_lifecycle_phase_distribution_seq_band_27_max",
      "lifecycle_seq_band_28_min",
      "assert_lifecycle_phase_distribution_seq_band_28_min",
      "lifecycle_seq_band_28_max",
      "lifecycle_seq_band_29_min",
      "assert_lifecycle_phase_distribution_seq_band_29_min",
      "lifecycle_seq_band_29_max",
      "assert_lifecycle_phase_distribution_seq_band_29_max",
      "lifecycle_seq_band_30_min",
      "assert_lifecycle_phase_distribution_seq_band_30_min",
      "lifecycle_seq_band_30_max",
      "lifecycle_seq_band_31_min",
      "assert_lifecycle_phase_distribution_seq_band_31_min",
      "lifecycle_seq_band_31_max",
      "assert_lifecycle_phase_distribution_seq_band_31_max",
      "lifecycle_seq_band_32_min",
      "assert_lifecycle_phase_distribution_seq_band_32_min",
      "lifecycle_seq_band_32_max",
      "assert_lifecycle_phase_distribution_seq_band_32_max",
      "lifecycle_seq_band_33_min",
      "assert_lifecycle_phase_distribution_seq_band_33_min",
      "lifecycle_seq_band_33_max",
      "assert_lifecycle_phase_distribution_seq_band_33_max",
      "lifecycle_seq_band_34_min",
      "assert_lifecycle_phase_distribution_seq_band_34_min",
      "lifecycle_seq_band_34_max",
      "lifecycle_seq_band_35_min",
      "assert_lifecycle_phase_distribution_seq_band_35_min",
      "lifecycle_seq_band_35_max",
      "assert_lifecycle_phase_distribution_seq_band_35_max",
      "lifecycle_seq_band_36_min",
      "assert_lifecycle_phase_distribution_seq_band_36_min",
      "lifecycle_seq_band_36_max",
      "assert_lifecycle_phase_distribution_seq_band_36_max",
      "lifecycle_seq_band_37_min",
      "assert_lifecycle_phase_distribution_seq_band_37_min",
      "lifecycle_seq_band_37_max",
      "lifecycle_seq_band_38_min",
      "assert_lifecycle_phase_distribution_seq_band_38_min",
      "lifecycle_seq_band_38_max",
      "assert_lifecycle_phase_distribution_seq_band_38_max",
      "lifecycle_seq_band_39_min",
      "assert_lifecycle_phase_distribution_seq_band_39_min",
      "lifecycle_seq_band_39_max",
      "assert_lifecycle_phase_distribution_seq_band_39_max",
      "lifecycle_seq_band_40_min",
      "assert_lifecycle_phase_distribution_seq_band_40_min",
      "lifecycle_seq_band_40_max",
      "assert_lifecycle_phase_distribution_seq_band_40_max",
      "lifecycle_seq_band_41_min",
      "assert_lifecycle_phase_distribution_seq_band_41_min",
      "lifecycle_seq_band_41_max",
      "assert_lifecycle_phase_distribution_seq_band_41_max",
      "lifecycle_seq_band_42_min",
      "assert_lifecycle_phase_distribution_seq_band_42_min",
      "lifecycle_seq_band_42_max",
      "assert_lifecycle_phase_distribution_seq_band_42_max",
      "lifecycle_seq_band_43_min",
      "assert_lifecycle_phase_distribution_seq_band_43_min",
      "lifecycle_seq_band_43_max",
      "assert_lifecycle_phase_distribution_seq_band_43_max",
      "lifecycle_seq_band_44_min",
      "assert_lifecycle_phase_distribution_seq_band_44_min",
      "lifecycle_seq_band_44_max",
      "lifecycle_seq_band_45_min",
      "assert_lifecycle_phase_distribution_seq_band_45_min",
      "lifecycle_seq_band_45_max",
      "assert_lifecycle_phase_distribution_seq_band_45_max",
      "lifecycle_seq_band_46_min",
      "assert_lifecycle_phase_distribution_seq_band_46_min",
      "lifecycle_seq_band_46_max",
      "assert_lifecycle_phase_distribution_seq_band_46_max",
      "lifecycle_seq_band_47_min",
      "assert_lifecycle_phase_distribution_seq_band_47_min",
      "lifecycle_seq_band_47_max",
      "lifecycle_seq_band_48_min",
      "assert_lifecycle_phase_distribution_seq_band_48_min",
      "lifecycle_seq_band_48_max",
      "lifecycle_seq_band_49_min",
      "assert_lifecycle_phase_distribution_seq_band_49_min",
      "lifecycle_seq_band_49_max",
      "assert_lifecycle_phase_distribution_seq_band_49_max",
      "lifecycle_seq_band_50_min",
      "assert_lifecycle_phase_distribution_seq_band_50_min",
      "lifecycle_seq_band_50_max",
      "lifecycle_seq_band_51_min",
      "assert_lifecycle_phase_distribution_seq_band_51_min",
      "lifecycle_seq_band_51_max",
      "assert_lifecycle_phase_distribution_seq_band_51_max",
      "lifecycle_seq_band_52_min",
      "assert_lifecycle_phase_distribution_seq_band_52_min",
      "lifecycle_seq_band_52_max",
      "assert_lifecycle_phase_distribution_seq_band_52_max",
      "lifecycle_seq_band_53_min",
      "assert_lifecycle_phase_distribution_seq_band_53_min",
      "lifecycle_seq_band_53_max",
      "lifecycle_seq_band_54_min",
      "assert_lifecycle_phase_distribution_seq_band_54_min",
      "lifecycle_seq_band_54_max",
      "lifecycle_seq_band_55_min",
      "assert_lifecycle_phase_distribution_seq_band_55_min",
      "lifecycle_seq_band_55_max",
      "lifecycle_seq_band_56_min",
      "assert_lifecycle_phase_distribution_seq_band_56_min",
      "lifecycle_seq_band_56_max",
      "lifecycle_seq_band_57_min",
      "assert_lifecycle_phase_distribution_seq_band_57_min",
      "lifecycle_seq_band_57_max",
      "assert_lifecycle_phase_distribution_seq_band_57_max",
      "lifecycle_seq_band_58_min",
      "assert_lifecycle_phase_distribution_seq_band_58_min",
      "lifecycle_seq_band_58_max",
      "lifecycle_seq_band_59_min",
      "assert_lifecycle_phase_distribution_seq_band_59_min",
      "lifecycle_seq_band_59_max",
      "assert_lifecycle_phase_distribution_seq_band_59_max",
      "lifecycle_seq_band_60_min",
      "assert_lifecycle_phase_distribution_seq_band_60_min",
      "lifecycle_seq_band_60_max",
      "assert_lifecycle_phase_distribution_seq_band_60_max",
      "lifecycle_seq_band_61_min",
      "assert_lifecycle_phase_distribution_seq_band_61_min",
      "lifecycle_seq_band_61_max",
      "assert_lifecycle_phase_distribution_seq_band_61_max",
      "lifecycle_seq_band_62_min",
      "assert_lifecycle_phase_distribution_seq_band_62_min",
      "lifecycle_seq_band_62_max",
      "assert_lifecycle_phase_distribution_seq_band_62_max",
      "lifecycle_seq_band_63_min",
      "assert_lifecycle_phase_distribution_seq_band_63_min",
      "lifecycle_seq_band_63_max",
      "assert_lifecycle_phase_distribution_seq_band_63_max",
      "lifecycle_seq_band_64_min",
      "assert_lifecycle_phase_distribution_seq_band_64_min",
      "lifecycle_seq_band_64_max",
      "assert_lifecycle_phase_distribution_seq_band_64_max",
      "lifecycle_seq_band_65_min",
      "assert_lifecycle_phase_distribution_seq_band_65_min",
      "lifecycle_seq_band_65_max",
      "lifecycle_seq_band_66_min",
      "assert_lifecycle_phase_distribution_seq_band_66_min",
      "lifecycle_seq_band_66_max",
      "lifecycle_seq_band_67_min",
      "assert_lifecycle_phase_distribution_seq_band_67_min",
      "lifecycle_seq_band_67_max",
      "lifecycle_seq_band_68_min",
      "assert_lifecycle_phase_distribution_seq_band_68_min",
      "lifecycle_seq_band_68_max",
      "assert_lifecycle_phase_distribution_seq_band_68_max",
      "lifecycle_seq_band_69_min",
      "assert_lifecycle_phase_distribution_seq_band_69_min",
      "lifecycle_seq_band_69_max",
      "assert_lifecycle_phase_distribution_seq_band_69_max",
      "lifecycle_seq_band_70_min",
      "assert_lifecycle_phase_distribution_seq_band_70_min",
      "lifecycle_seq_band_70_max",
      "lifecycle_seq_band_71_min",
      "assert_lifecycle_phase_distribution_seq_band_71_min",
      "lifecycle_seq_band_71_max",
      "lifecycle_seq_band_72_min",
      "assert_lifecycle_phase_distribution_seq_band_72_min",
      "lifecycle_seq_band_72_max",
      "assert_lifecycle_phase_distribution_seq_band_72_max",
      "lifecycle_seq_band_73_min",
      "assert_lifecycle_phase_distribution_seq_band_73_min",
      "lifecycle_seq_band_73_max",
      "assert_lifecycle_phase_distribution_seq_band_73_max",
      "lifecycle_seq_band_74_min",
      "assert_lifecycle_phase_distribution_seq_band_74_min",
      "lifecycle_seq_band_74_max",
      "lifecycle_seq_band_75_min",
      "assert_lifecycle_phase_distribution_seq_band_75_min",
      "lifecycle_seq_band_75_max",
      "lifecycle_seq_band_76_min",
      "assert_lifecycle_phase_distribution_seq_band_76_min",
      "lifecycle_seq_band_76_max",
      "lifecycle_seq_band_77_min",
      "assert_lifecycle_phase_distribution_seq_band_77_min",
      "lifecycle_seq_band_77_max",
      "lifecycle_seq_band_78_min",
      "assert_lifecycle_phase_distribution_seq_band_78_min",
      "lifecycle_seq_band_78_max",
      "lifecycle_seq_band_79_min",
      "assert_lifecycle_phase_distribution_seq_band_79_min",
      "lifecycle_seq_band_79_max",
      "lifecycle_seq_band_80_min",
      "assert_lifecycle_phase_distribution_seq_band_80_min",
      "lifecycle_seq_band_80_max",
      "lifecycle_seq_band_81_min",
      "assert_lifecycle_phase_distribution_seq_band_81_min",
      "lifecycle_seq_band_81_max",
      "lifecycle_seq_band_82_min",
      "assert_lifecycle_phase_distribution_seq_band_82_min",
      "lifecycle_seq_band_82_max",
      "lifecycle_seq_band_83_min",
      "assert_lifecycle_phase_distribution_seq_band_83_min",
      "lifecycle_seq_band_83_max",
      "lifecycle_seq_band_84_min",
      "assert_lifecycle_phase_distribution_seq_band_84_min",
      "lifecycle_seq_band_84_max",
      "assert_lifecycle_phase_distribution_seq_band_84_max",
      "lifecycle_seq_band_85_min",
      "assert_lifecycle_phase_distribution_seq_band_85_min",
      "lifecycle_seq_band_85_max",
      "assert_lifecycle_phase_distribution_seq_band_85_max",
      "lifecycle_seq_band_86_min",
      "assert_lifecycle_phase_distribution_seq_band_86_min",
      "lifecycle_seq_band_86_max",
      "assert_lifecycle_phase_distribution_seq_band_86_max",
      "lifecycle_seq_band_87_min",
      "assert_lifecycle_phase_distribution_seq_band_87_min",
      "lifecycle_seq_band_87_max",
      "assert_lifecycle_phase_distribution_seq_band_87_max",
      "lifecycle_seq_band_88_min",
      "assert_lifecycle_phase_distribution_seq_band_88_min",
      "lifecycle_seq_band_88_max",
      "lifecycle_seq_band_89_min",
      "assert_lifecycle_phase_distribution_seq_band_89_min",
      "lifecycle_seq_band_89_max",
      "assert_lifecycle_phase_distribution_seq_band_89_max",
      "lifecycle_seq_band_90_min",
      "assert_lifecycle_phase_distribution_seq_band_90_min",
      "lifecycle_seq_band_90_max",
      "assert_lifecycle_phase_distribution_seq_band_90_max",
      "lifecycle_seq_band_91_min",
      "assert_lifecycle_phase_distribution_seq_band_91_min",
      "lifecycle_seq_band_91_max",
      "lifecycle_seq_band_92_min",
      "assert_lifecycle_phase_distribution_seq_band_92_min",
      "lifecycle_seq_band_92_max",
      "assert_lifecycle_phase_distribution_seq_band_92_max",
      "lifecycle_seq_band_93_min",
      "assert_lifecycle_phase_distribution_seq_band_93_min",
      "lifecycle_seq_band_93_max",
      "assert_lifecycle_phase_distribution_seq_band_93_max",
      "lifecycle_seq_band_94_min",
      "assert_lifecycle_phase_distribution_seq_band_94_min",
      "lifecycle_seq_band_94_max",
      "lifecycle_seq_band_95_min",
      "assert_lifecycle_phase_distribution_seq_band_95_min",
      "lifecycle_seq_band_95_max",
      "assert_lifecycle_phase_distribution_seq_band_95_max",
      "lifecycle_seq_band_96_min",
      "assert_lifecycle_phase_distribution_seq_band_96_min",
      "lifecycle_seq_band_96_max",
      "lifecycle_seq_band_97_min",
      "assert_lifecycle_phase_distribution_seq_band_97_min",
      "lifecycle_seq_band_97_max",
      "assert_lifecycle_phase_distribution_seq_band_97_max",
      "lifecycle_seq_band_98_min",
      "assert_lifecycle_phase_distribution_seq_band_98_min",
      "lifecycle_seq_band_98_max",
      "assert_lifecycle_phase_distribution_seq_band_98_max",
      "lifecycle_seq_band_99_min",
      "assert_lifecycle_phase_distribution_seq_band_99_min",
      "lifecycle_seq_band_99_max",
      "assert_lifecycle_phase_distribution_seq_band_99_max",
      "lifecycle_seq_band_100_min",
      "assert_lifecycle_phase_distribution_seq_band_100_min",
      "lifecycle_seq_band_100_max",
      "assert_lifecycle_phase_distribution_seq_band_100_max",
      "lifecycle_seq_band_101_min",
      "assert_lifecycle_phase_distribution_seq_band_101_min",
      "lifecycle_seq_band_101_max",
      "assert_lifecycle_phase_distribution_seq_band_101_max",
      "lifecycle_seq_band_102_min",
      "assert_lifecycle_phase_distribution_seq_band_102_min",
      "lifecycle_seq_band_102_max",
      "assert_lifecycle_phase_distribution_seq_band_102_max",
      "lifecycle_seq_band_103_min",
      "assert_lifecycle_phase_distribution_seq_band_103_min",
      "lifecycle_seq_band_103_max",
      "assert_lifecycle_phase_distribution_seq_band_103_max",
      "lifecycle_seq_band_104_min",
      "assert_lifecycle_phase_distribution_seq_band_104_min",
      "lifecycle_seq_band_104_max",
      "assert_lifecycle_phase_distribution_seq_band_104_max",
      "lifecycle_seq_band_105_min",
      "assert_lifecycle_phase_distribution_seq_band_105_min",
      "lifecycle_seq_band_105_max",
      "assert_lifecycle_phase_distribution_seq_band_105_max",
      "lifecycle_seq_band_106_min",
      "assert_lifecycle_phase_distribution_seq_band_106_min",
      "lifecycle_seq_band_106_max",
      "assert_lifecycle_phase_distribution_seq_band_106_max",
      "lifecycle_seq_band_107_min",
      "assert_lifecycle_phase_distribution_seq_band_107_min",
      "lifecycle_seq_band_107_max",
      "assert_lifecycle_phase_distribution_seq_band_107_max",
      "lifecycle_seq_band_108_min",
      "assert_lifecycle_phase_distribution_seq_band_108_min",
      "lifecycle_seq_band_108_max",
      "assert_lifecycle_phase_distribution_seq_band_108_max",
      "lifecycle_seq_band_109_min",
      "assert_lifecycle_phase_distribution_seq_band_109_min",
      "lifecycle_seq_band_109_max",
      "assert_lifecycle_phase_distribution_seq_band_109_max",
      "lifecycle_seq_band_110_min",
      "assert_lifecycle_phase_distribution_seq_band_110_min",
      "lifecycle_seq_band_110_max",
      "assert_lifecycle_phase_distribution_seq_band_110_max"
    ]
  },
  {
    "label": "CoA Decision Notices",
    "keys": [
      "coa_notices_fetch_pace_ms",
      "coa_notices_download_timeout_ms",
      "coa_notices_max_doc_bytes",
      "coa_notices_max_pages",
      "coa_notices_max_text_chars",
      "coa_notices_line_y_tolerance",
      "coa_notices_retire_max_pct",
      "coa_notices_pair_rate_warn_min",
      "coa_notices_pair_rate_fail_min",
      "coa_notices_no_section_warn_max_pct",
      "coa_notices_mail_lag_max_days",
      "coa_notices_mail_lag_viol_max",
      "coa_notices_unit_target_viol_max",
      "coa_notices_doc_pair_rate_floor",
      "coa_notices_doc_pair_rate_min_items",
      "coa_notices_items_min",
      "coa_notices_direction_viol_max_pct",
      "coa_notices_required_oob_max",
      "coa_notices_oob_sample_max",
      "coa_notices_req_side_setback_m_min",
      "coa_notices_req_side_setback_m_max",
      "coa_notices_req_front_setback_m_min",
      "coa_notices_req_front_setback_m_max",
      "coa_notices_req_rear_setback_m_min",
      "coa_notices_req_rear_setback_m_max",
      "coa_notices_req_height_m_min",
      "coa_notices_req_height_m_max",
      "coa_notices_req_main_wall_height_m_min",
      "coa_notices_req_main_wall_height_m_max",
      "coa_notices_req_building_length_depth_m_min",
      "coa_notices_req_building_length_depth_m_max",
      "coa_notices_req_lot_frontage_m_min",
      "coa_notices_req_lot_frontage_m_max",
      "coa_notices_req_lot_coverage_pct_min",
      "coa_notices_req_lot_coverage_pct_max",
      "coa_notices_req_lot_area_m2_min",
      "coa_notices_req_lot_area_m2_max",
      "coa_notices_req_fsi_min",
      "coa_notices_req_fsi_max",
      "coa_notices_precision_layer2_min",
      "coa_notices_precision_all_min",
      "coa_notices_link_precision_min"
    ]
  },
  {
    "label": "Layer 2 By-law Resolution",
    "keys": [
      "resolve_bylaws_batch_size",
      "resolve_bylaws_conflict_max",
      "resolve_bylaws_equivalence_every_nth",
      "resolve_bylaws_storage_budget_mb",
      "resolve_bylaws_class_cap",
      "resolve_bylaws_scenario_axis_warn_max",
      "resolve_bylaws_not_evaluated_warn_pct"
    ]
  },
  {
    "label": "Pipeline Clock",
    "keys": [
      "pipeline_timezone"
    ]
  },
  {
    "label": "Pipeline Runner",
    "keys": [
      "step_post_check_statement_timeout_minutes",
      "step_post_check_concurrency",
      "step_maintenance_default_timeout_minutes",
      "step_audit_value_max_chars",
      "step_acquire_pdf_pace_ms",
      "step_acquire_max_redirects",
      "step_phase_recancel_max_ms",
      "step_phase_recancel_min_ms",
      "step_phase_recancel_divisor",
      "step_stall_ticker_multiplier",
      "step_seam_chain_run_scan_limit"
    ]
  },
  {
    "label": "Admin Media",
    "keys": [
      "media_upload_max_bytes",
      "media_signed_url_ttl_seconds",
      "media_list_page_max",
      "media_list_cache_seconds",
      "media_storage_timeout_ms"
    ]
  },
  {
    "label": "Admin Placements",
    "keys": [
      "admin_placement_default_flight_days",
      "admin_placement_max_horizon_days"
    ]
  },
  {
    "label": "MaxBLD Plan",
    "keys": [
      "parcel_tool_report_limit_plan",
      "parcel_tool_report_limit_trial",
      "parcel_tool_report_limit_pro",
      "parcel_tool_trial_months",
      "stripe_tax_enabled",
      "parcel_tool_overage_enabled",
      "parcel_tool_overage_cap_default",
      "parcel_tool_meter_statement_timeout_ms"
    ]
  },
  {
    "label": "MaxBLD Report",
    "keys": [
      "report_check_min_ms",
      "report_check_skip_after_ms",
      "report_check_ready_hold_ms",
      "nearby_coa_reach_m_detached",
      "nearby_coa_reach_m_secondary_suite",
      "nearby_coa_reach_m_rear_suite",
      "nearby_coa_reach_m_houseplex",
      "nearby_coa_reach_m_renovation_expand",
      "nearby_coa_since_date",
      "nearby_coa_cards_max",
      "report_image_lot_size_edge1_m2",
      "report_image_lot_size_edge2_m2",
      "report_image_lot_size_edge3_m2",
      "report_image_lot_size_edge4_m2",
      "report_image_lot_size_edge5_m2",
      "house_details_footprint_min_sqft",
      "house_details_footprint_max_sqft",
      "house_details_storeys_max",
      "house_details_entries_per_day",
      "house_details_footprint_lot_ratio_max"
    ]
  },
  {
    "label": "Parcel Lookup",
    "keys": [
      "parcel_map_neighbour_radius_m",
      "parcel_map_neighbour_limit",
      "semi_doubt_enabled",
      "semi_doubt_max_link_parcels",
      "semi_doubt_min_shared_len_m",
      "semi_auto_max_shared_len_m",
      "lotview_require_convex",
      "lotview_convex_tol",
      "lotview_min_rectangularity",
      "lotview_front_max_angle_deg",
      "lotview_front_dist_tol_m",
      "lotview_rear_max_angle_deg",
      "lotview_run_max_turn_deg",
      "maxbld_page_debounce_ms",
      "maxbld_page_min_query_len",
      "maxbld_page_entitlement_stale_ms",
      "maxbld_page_lookup_retry_max",
      "maxbld_page_lookup_stale_ms",
      "maxbld_page_continue_wait_ms",
      "parcel_lookup_search_per_min",
      "parcel_lookup_detail_per_min",
      "parcel_entitlement_read_per_min",
      "parcel_lookup_slow_query_ms",
      "maxbld_page_candidate_cap",
      "maxbld_page_recent_max"
    ]
  },
  {
    "label": "MaxBLD Lot Size",
    "keys": [
      "user_lot_size_min_sqm",
      "user_lot_size_max_sqm",
      "user_lot_size_city_ratio_max",
      "user_lot_size_entries_per_day",
      "user_lot_size_side_min_m",
      "user_lot_size_side_max_m",
      "maxbld_report_lot_size_implausible_min_sqm",
      "maxbld_report_lot_size_implausible_max_sqm"
    ]
  },
  {
    "label": "MaxBLD Internal Preview",
    "keys": [
      "maxbld_internal_preview_enabled"
    ]
  }
];

// ── Cross-validate GROUP_ORDER against the seed's admin.group declarations ──
const seed = JSON.parse(fs.readFileSync(SEED_PATH, 'utf-8'));

if (GROUP_ORDER.length === 0) {
  throw new Error('GROUP_ORDER is empty — vacuous generator, refusing to emit');
}

const pinnedLabelOf = new Map(); // key -> label (from GROUP_ORDER)
for (const group of GROUP_ORDER) {
  if (group.keys.length === 0) {
    throw new Error(`GROUP_ORDER entry ${JSON.stringify(group.label)} has zero keys — empty group`);
  }
  for (const key of group.keys) {
    if (pinnedLabelOf.has(key)) {
      throw new Error(`key ${JSON.stringify(key)} appears in TWO GROUP_ORDER groups (${pinnedLabelOf.get(key)}, ${group.label}) — a key belongs to exactly one group`);
    }
    pinnedLabelOf.set(key, group.label);

    const seedEntry = seed[key];
    if (seedEntry === undefined) {
      // Migration-only / JSONB var, out of scope for the seed-driven admin
      // declaration (Not in Scope, WF2 admin tunable coverage plan) — the
      // ONE documented exception is income_premium_tiers.
      if (key !== 'income_premium_tiers') {
        throw new Error(`GROUP_ORDER key ${JSON.stringify(key)} (group ${JSON.stringify(group.label)}) is absent from the seed and is not the documented income_premium_tiers exception`);
      }
      continue;
    }
    const declaredGroup = seedEntry.admin && 'group' in seedEntry.admin ? seedEntry.admin.group : undefined;
    if (declaredGroup !== group.label) {
      throw new Error(`GROUP_ORDER pins ${JSON.stringify(key)} under ${JSON.stringify(group.label)}, but its seed admin declaration says ${JSON.stringify(declaredGroup)} — update GROUP_ORDER (or the seed) to match`);
    }
  }
}

// Reverse direction: every seed key DECLARING a group must be pinned somewhere.
for (const [key, entry] of Object.entries(seed)) {
  const admin = entry.admin;
  if (admin && 'group' in admin) {
    if (pinnedLabelOf.get(key) !== admin.group) {
      throw new Error(`seed key ${JSON.stringify(key)} declares admin.group ${JSON.stringify(admin.group)} but is not pinned in GROUP_ORDER under that label — add it to the generator's GROUP_ORDER`);
    }
  }
}

// ── Emit / check ──────────────────────────────────────────────────────────
const OUT_JSON = JSON.stringify(GROUP_ORDER, null, 2) + '\n';
const CHECK = process.argv.includes('--check');
fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
if (CHECK) {
  const existing = fs.existsSync(OUTPUT) ? fs.readFileSync(OUTPUT, 'utf-8') : '';
  if (existing !== OUT_JSON) {
    console.error(`✗ ${path.relative(ROOT, OUTPUT)} is STALE — run \`npm run logic-var-groups\``);
    process.exitCode = 1;
  } else {
    console.log(`✔ ${path.relative(ROOT, OUTPUT)} is up to date`);
  }
} else {
  fs.writeFileSync(OUTPUT, OUT_JSON);
  console.log(`✔ Generated ${path.relative(ROOT, OUTPUT)}`);
  console.log(`  ${GROUP_ORDER.length} groups, ${GROUP_ORDER.reduce((a, g) => a + g.keys.length, 0)} keys`);

  // ── ADMIN-1 bookkeeping (commit 4) ─────────────────────────────────────
  // The generator "emits the live unclassified count" — refreshes the
  // ratchet (DOWNWARD only, never up) and programme-items.json's ADMIN-1
  // evidence text. Write-mode only; --check never mutates either file.
  const unclassifiedCount = Object.values(seed).filter(
    (v) => v && typeof v === 'object' && v.admin && 'hidden' in v.admin && v.admin.hidden === 'unclassified',
  ).length;
  const totalCount = Object.keys(seed).length;

  const RATCHET_PATH = path.join(ROOT, 'scripts', 'steps', '_schema', 'admin-unclassified-high-water-mark.json');
  if (fs.existsSync(RATCHET_PATH)) {
    const ratchetRaw = fs.readFileSync(RATCHET_PATH, 'utf-8');
    const ratchetUsesCRLF = ratchetRaw.includes('\r\n');
    const ratchet = JSON.parse(ratchetRaw);
    const newMark = Math.min(ratchet.high_water_mark, unclassifiedCount);
    if (newMark !== ratchet.high_water_mark) {
      ratchet.high_water_mark = newMark;
      ratchet.recorded_at = new Date().toISOString().slice(0, 10);
      let ratchetOut = JSON.stringify(ratchet, null, 2) + '\n';
      if (ratchetUsesCRLF) ratchetOut = ratchetOut.replace(/\n/g, '\r\n');
      fs.writeFileSync(RATCHET_PATH, ratchetOut);
      console.log(`  ratchet high_water_mark lowered to ${newMark}`);
    }
  }

  const PROGRAMME_ITEMS_PATH = path.join(ROOT, 'scripts', 'steps', '_schema', 'programme-items.json');
  if (fs.existsSync(PROGRAMME_ITEMS_PATH)) {
    const piRaw = fs.readFileSync(PROGRAMME_ITEMS_PATH, 'utf-8');
    const piUsesCRLF = piRaw.includes('\r\n');
    const piData = JSON.parse(piRaw);
    const admin1 = piData.items.find((i) => i.id === 'ADMIN-1');
    if (admin1) {
      const refreshed = admin1.evidence.replace(
        /^\d+ of \d+ scripts\/seeds\/logic_variables\.json keys carry admin\.hidden === "unclassified"/,
        `${unclassifiedCount} of ${totalCount} scripts/seeds/logic_variables.json keys carry admin.hidden === "unclassified"`,
      );
      if (refreshed !== admin1.evidence) {
        admin1.evidence = refreshed;
        let piOut = JSON.stringify(piData, null, 2) + '\n';
        if (piUsesCRLF) piOut = piOut.replace(/\n/g, '\r\n');
        fs.writeFileSync(PROGRAMME_ITEMS_PATH, piOut);
        console.log(`  programme-items.json ADMIN-1 evidence refreshed (${unclassifiedCount} of ${totalCount})`);
      }
    }
  }
}
