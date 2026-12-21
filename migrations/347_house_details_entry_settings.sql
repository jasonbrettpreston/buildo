-- 347: the five settings of the house-details entry (MF-143, task-555, PLAN-555-v4 sections 3.5 and 3.10; ledger claim ~/Buildo-scratch/ids/mig-347).
-- RR-1226 (operator, verbatim: "great! splitting it is fine.. but you should just do it now"), RR-1222 item 4 (no lawfully-existing answer in the body).
--   house_details_entry_enabled      the switch, seeded 0 with seed bounds 0 to 0 and hidden: POST /api/parcels/house-details answers 403 ENTRY_OFF
--                                    on every database until task-556 raises the seed max under its five conditions (the admin revert of task-213
--                                    built and folded, this migration applied on dev by the operator's typed GO, the page of task-556 built, the
--                                    task-276 states settled, the footprint-against-lot limit decided).
--   house_details_footprint_min_sqft the two footprint bounds, in square feet (the unit the user types; the mock's form min 100, max 9999),
--   house_details_footprint_max_sqft checked on the typed value before the server converts it to square metres for storage.
--   house_details_storeys_max        the storeys maximum (the mock's stepper 0.5 to 4; half steps are the stored form of migration 342).
--   house_details_entries_per_day    the entries a day of the per-user bucket parcels-house-details:{uid} (a day window, the route's constant).
--   The four limits are in the admin group "MaxBLD Report"; the switch is not in the Admin Control Panel.
-- Mirrors scripts/seeds/logic_variables.json entry for entry; the descriptions are byte-identical to the seed (the seed is the test truth,
-- src/tests/migration-347-house-details-settings.infra.test.ts). Number rows: variable_value_json NULL (the 306, 312 and 338 form).
-- Idempotent: ON CONFLICT (variable_key) DO NOTHING keeps any operator-set value. Settings only: no table, no column, no index, no policy;
-- the entry itself is written to parcel_owner_inputs (migration 342). schema.ts does not move.
-- WRITTEN, NOT APPLIED here: the orchestrator's DB job MF143-347 rehearses it on the test stack with the real hooks before the output review;
-- the operator's typed GO applies it on dev.
--
-- SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md section 11a.9
-- SPEC LINK: docs/specs/02-web-admin/86_control_panel.md section 5

-- UP
BEGIN;

INSERT INTO logic_variables (variable_key, variable_value, variable_value_json, description) VALUES
  ('house_details_entry_enabled', 0, NULL, 'MF-143 (task-555; Spec 126 section 11a.9; RR-1226, RR-1222 item 4; PLAN-555-v4 section 3.5): the house-details entry switch. 0 = OFF: POST /api/parcels/house-details refuses with 403 ENTRY_OFF before any other read or write of the route and before the body. The bounds 0-0 keep it off: the reader treats any value other than 1 inside the seed bounds as off, so a DB value of 1 still reads off until task-556 raises max in this seed, only when the admin revert is built (task-213), migration 347 is applied on dev, the page of task-556 is built, the task-276 states are settled and the footprint-against-lot limit is decided. Not in the Admin Control Panel. Inserted by migration 347. CONSUMED by the house-details entry library (src/lib/parcels/house-details-entry.ts: readHouseDetailsSettings).'),
  ('house_details_footprint_min_sqft', 100, NULL, 'MF-143 (task-555; Spec 126 section 11a.9; RR-1226, RR-1222 item 4; PLAN-555-v4 section 3.5): the smallest house footprint a user may enter, in square feet (the unit the user types; the mock''s form: min 100). The typed value is checked against it before the server converts it to square metres for storage; below it the entry is refused with "Enter the footprint in square feet." Starting value 100. Bounds 1 to 1000; it must stay below house_details_footprint_max_sqft. Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 347. CONSUMED by the house-details entry library (src/lib/parcels/house-details-entry.ts: readHouseDetailsSettings).'),
  ('house_details_footprint_max_sqft', 9999, NULL, 'MF-143 (task-555; Spec 126 section 11a.9; RR-1226, RR-1222 item 4; PLAN-555-v4 section 3.5): the largest house footprint a user may enter, in square feet (the mock''s form: max 9999). Above it the entry is refused with "Enter the footprint in square feet." No check against the City lot area is made (the operator decides that limit before the switch is turned on). Starting value 9999. Bounds 1000 to 100000 (the input contract''s outer maximum). Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 347. CONSUMED by the house-details entry library (src/lib/parcels/house-details-entry.ts: readHouseDetailsSettings).'),
  ('house_details_storeys_max', 4, NULL, 'MF-143 (task-555; Spec 126 section 11a.9; RR-1226, RR-1222 item 4; PLAN-555-v4 section 3.5): the most storeys a user may enter, in half steps from 0.5 (the mock''s stepper: 0.5 to 4). Above it the entry is refused with STOREYS_NOT_ALLOWED. Starting value 4. Bounds 1 to 10 (the input contract''s outer maximum); it must be a multiple of the half step. Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 347. CONSUMED by the house-details entry library (src/lib/parcels/house-details-entry.ts: readHouseDetailsSettings).'),
  ('house_details_entries_per_day', 5, NULL, 'MF-143 (task-555; Spec 126 section 11a.9; RR-1226, RR-1222 item 4; PLAN-555-v4 section 3.5): house-details entries one user may submit in a day, through the existing withRateLimit (bucket parcels-house-details:{uid}, window 86400 s); a refused body is not counted. A whole number. Starting value 5. Bounds 1 to 100. Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 347. CONSUMED by the house-details entry route (src/app/api/parcels/house-details/route.ts).')
ON CONFLICT (variable_key) DO NOTHING;

COMMIT;

-- DOWN — comment-only (lessons.md: migrate.js executes every uncommented line). Forward-fix is the normal path.
-- BEGIN;
--   DELETE FROM logic_variables WHERE variable_key IN ('house_details_entry_enabled', 'house_details_footprint_min_sqft', 'house_details_footprint_max_sqft', 'house_details_storeys_max', 'house_details_entries_per_day');
-- COMMIT;
