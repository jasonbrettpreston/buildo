-- 340: compute_maxbld_scenarios_max_detail_keys = 50, the cap of the two scenario_census breakdowns (MB-119, task-507; ledger claim ~/Buildo-scratch/ids/mig-340).
-- Spec 124a R-EP: telemetry whose keys are not known at declaration travels as the detail of the declared check row it explains, capped by a step-owned
-- <slug>_max_detail_keys logic variable, with a <key>_truncated flag; Spec 132 core.11. RR-0844 (MORNING-DECISIONS.md heading RR-0844, "a"): the full design
-- now, the five counters and the two breakdowns, with the setting and this migration. RR-0845 (heading RR-0845, "yes and yes"): the GO-2 dev session
-- applies this migration first, then the recompute, both rehearsed together on the test stack.
-- Mirrors the scripts/seeds/logic_variables.json entry; the description is byte-identical to the seed (the seed is the test truth,
-- src/tests/migration-340-compute-maxbld-scenarios-max-detail-keys.infra.test.ts). A number row: variable_value_json NULL (the 339 form). The bounds
-- [1, 200] live in the seed and the step descriptor (on_invalid fail); the runner refuses a null or out-of-range value.
-- Idempotent: ON CONFLICT (variable_key) DO NOTHING keeps any operator-set value. No table or column changes; schema.ts does not move.
-- WRITTEN, NOT APPLIED here: the capture job MB119-RECAP applies it on the test stack only (and undoes it after), and GO-2 (task-496) applies it on dev
-- as its first step, on the operator's own typed GO, before the recompute (the step, the web report compute and the cloud pre-dispatch refuse without it).
--
-- SPEC LINK: docs/specs/01-pipeline/78_optimal_lot_configuration.md P5.11
-- SPEC LINK: docs/specs/01-pipeline/124a_step_standard_policy_appendix.md R-EP

-- UP
BEGIN;

INSERT INTO logic_variables (variable_key, variable_value, variable_value_json, description) VALUES
  ('compute_maxbld_scenarios_max_detail_keys', 50, NULL, 'MB-119 (task-507; Spec 78 P5.11; Spec 132 core.11 and Spec 124a R-EP, a step-owned <slug>_max_detail_keys cap; RR-0844 a): how many keys each of the two scenario_census breakdowns (not_permitted_by_clause, not_evaluated_by_reason) carries in the detail of the scenario_census audit row of compute_maxbld_scenarios. Default 50 (the load_ravines_max_detail_keys form), bounds [1, 200]. A DISPLAY bound: the five scenario counts are always exact and each breakdown truncated flag says when it is a prefix (count desc, then key). Inserted by migration 340. CONSUMED by compute_maxbld_scenarios (scripts/lib/compute/compute-maxbld-scenarios.js, via ctx.config).')
ON CONFLICT (variable_key) DO NOTHING;

COMMIT;

-- DOWN — comment-only (lessons.md: migrate.js executes every uncommented line). Forward-fix is the normal path.
-- BEGIN;
--   DELETE FROM logic_variables WHERE variable_key = 'compute_maxbld_scenarios_max_detail_keys';
-- COMMIT;
