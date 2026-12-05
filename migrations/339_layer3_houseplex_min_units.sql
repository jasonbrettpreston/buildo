-- 339: houseplex_min_units = 2, the stored houseplex minimum (MB-118, task-508; ledger claim ~/Buildo-scratch/ids/mig-339).
-- Spec 131 LC-65: "houseplex_min_units = 2 is a pinned logic variable"; RR-0758 A (MORNING-DECISIONS.md:3945, :3947): a new stored setting under a
-- non-retired key, with its migration, seed row and admin declaration; RR-0763 (MORNING-DECISIONS.md:3975): the floor and its migration are their own
-- card, and one typed GO may cover migration 338 and this one. The old slug-form key of migration 286 stays retired (migration 313 deleted it); this
-- migration does not name it.
-- Mirrors the scripts/seeds/logic_variables.json entry; the description is byte-identical to the seed (the seed is the test truth,
-- src/tests/migration-339-houseplex-min-units.infra.test.ts). A number row: variable_value_json NULL (the 338 form).
-- Idempotent: ON CONFLICT (variable_key) DO NOTHING keeps any operator-set value. No table or column changes; schema.ts does not move.
-- WRITTEN, NOT APPLIED here: the database card task-143 rehearses it on the test stack with the real hooks, then the operator's typed GO on dev,
-- before or with the deploy of the code that declares the setting (the step, the web report compute and the cloud pre-dispatch refuse without it).
--
-- SPEC LINK: docs/specs/01-pipeline/131_lot_configuration_policy.md LC-65
-- SPEC LINK: docs/specs/01-pipeline/78_optimal_lot_configuration.md P5.10

-- UP
BEGIN;

INSERT INTO logic_variables (variable_key, variable_value, variable_value_json, description) VALUES
  ('houseplex_min_units', 2, NULL, 'MB-118 (task-508; Spec 131 LC-65, "houseplex_min_units = 2 is a pinned logic variable"; RR-0758 A, a new stored setting under a non-retired key with its migration, seed row and admin declaration): the fewest dwelling units a detached houseplex may hold, from the houseplex definition 800.50(181) and (181)(D) ("A houseplex needs at least 2 units", Spec 78:852). Pinned at 2 (min = max = 2, on_invalid fail). Read by the catalogue setting houseplex_min_units through lv() in the increment 3 revision of the headline floor area gfa_max_m2, behind formula:unit_count:increment_3: a houseplex type whose unit count is computed below 2 reads not_buildable 800.50(181). Inserted by migration 339. CONSUMED by the Layer 3 compute_maxbld_scenarios catalogue.')
ON CONFLICT (variable_key) DO NOTHING;

COMMIT;

-- DOWN — comment-only (lessons.md: migrate.js executes every uncommented line). Forward-fix is the normal path.
-- BEGIN;
--   DELETE FROM logic_variables WHERE variable_key = 'houseplex_min_units';
-- COMMIT;
