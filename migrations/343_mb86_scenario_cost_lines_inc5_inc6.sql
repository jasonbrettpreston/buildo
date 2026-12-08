-- Migration 343: MB-86 scenario cost lines of increments 3 to 6 (task-79, joined task-208; MB-94) — 16 parcel_cost_lines rows.
--
-- SPEC LINK: docs/specs/01-pipeline/88_parcel_cost_model.md §2.3 / §2.4 (dated note 2026-12-08, task-79)
--   Part A, Option 5 (RR-0937): the house on main_gfa_with_suite_sqm and the garden suite on suite_gfa_sqm,
--   for each of the three garden-suite types. Part R, Option 7 (RR-0940, RR-0942, RR-0944): back, back and up,
--   expand envelope, gut job, basement renovation, basement underpinning; no new-basement line. Part H
--   (RR-0631, RR-0794): the other roof form of Options 3 and 4.
--
-- OPERATOR DB JOB. This file is committed, NOT applied by the lane. Until applied each new line states
-- `no_rate_line` (counted by the scenario_gfa_computed_cost_missing WARN); it never halts the step.
--
-- Every archetype is an existing archetype_cost_rates row (migration 205: FB, LANE_GARDEN, ADD, INT, BAS,
-- BAS_UNDERPIN; migration 298: HOUSEPLEX). No new rate, no new column. The price is computed at each open
-- and is not stored (task-277).
-- Rollback comments-only (Rule 6 — single-txn runner): delete the rows, then revert the code (an unknown
-- parcel_cost_lines id halts the step, scripts/lib/parcel-cost.js mergeScenarioLines).

-- UP
SET LOCAL lock_timeout = '5s';

INSERT INTO parcel_cost_lines (id, archetype, base_confidence, fit_permitted_values) VALUES
  ('scenario:detached_house_garden_suite/main_gfa_with_suite_sqm', 'FB', 'high', NULL),
  ('scenario:detached_house_garden_suite/suite_gfa_sqm', 'LANE_GARDEN', 'high', NULL),
  ('scenario:detached_houseplex_garden_suite/main_gfa_with_suite_sqm', 'HOUSEPLEX', 'low', NULL),
  ('scenario:detached_houseplex_garden_suite/suite_gfa_sqm', 'LANE_GARDEN', 'high', NULL),
  ('scenario:house_with_secondary_suite_garden_suite/main_gfa_with_suite_sqm', 'FB', 'high', NULL),
  ('scenario:house_with_secondary_suite_garden_suite/suite_gfa_sqm', 'LANE_GARDEN', 'high', NULL),
  ('scenario:renovation_addition/reno_back_gfa_m2', 'ADD', 'medium', NULL),
  ('scenario:renovation_addition/reno_addition_gfa_m2', 'ADD', 'medium', NULL),
  ('scenario:renovation_expand/reno_expand_gain_m2', 'ADD', 'medium', NULL),
  ('scenario:renovation_interior/reno_existing_gfa_m2', 'INT', 'low', NULL),
  ('scenario:renovation_basement_finish/reno_basement_finish_m2', 'BAS', 'medium', NULL),
  ('scenario:renovation_basement_underpinned/reno_basement_underpinned_m2', 'BAS_UNDERPIN', 'medium', NULL),
  ('scenario:detached_houseplex/gfa_flat_m2', 'HOUSEPLEX', 'low', NULL),
  ('scenario:detached_houseplex/gfa_pitched_m2', 'HOUSEPLEX', 'low', NULL),
  ('scenario:house_with_secondary_suite/gfa_flat_m2', 'FB', 'high', NULL),
  ('scenario:house_with_secondary_suite/gfa_pitched_m2', 'FB', 'high', NULL)
ON CONFLICT (id) DO NOTHING;

-- DOWN (comments-only — Rule 6, single-txn runner):
-- DELETE FROM parcel_cost_lines WHERE id IN (
--   'scenario:detached_house_garden_suite/main_gfa_with_suite_sqm',
--   'scenario:detached_house_garden_suite/suite_gfa_sqm',
--   'scenario:detached_houseplex_garden_suite/main_gfa_with_suite_sqm',
--   'scenario:detached_houseplex_garden_suite/suite_gfa_sqm',
--   'scenario:house_with_secondary_suite_garden_suite/main_gfa_with_suite_sqm',
--   'scenario:house_with_secondary_suite_garden_suite/suite_gfa_sqm',
--   'scenario:renovation_addition/reno_back_gfa_m2',
--   'scenario:renovation_addition/reno_addition_gfa_m2',
--   'scenario:renovation_expand/reno_expand_gain_m2',
--   'scenario:renovation_interior/reno_existing_gfa_m2',
--   'scenario:renovation_basement_finish/reno_basement_finish_m2',
--   'scenario:renovation_basement_underpinned/reno_basement_underpinned_m2',
--   'scenario:detached_houseplex/gfa_flat_m2',
--   'scenario:detached_houseplex/gfa_pitched_m2',
--   'scenario:house_with_secondary_suite/gfa_flat_m2',
--   'scenario:house_with_secondary_suite/gfa_pitched_m2'
-- );
