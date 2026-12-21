-- 348: the wild-mistake ratio of the house-details entry and the two footprint descriptions (MF-144, task-556, PLAN-556-v5 sections 3.4 and 8;
-- ledger claim ~/Buildo-scratch/ids/mig-348).
-- RR-1241 (operator, verbatim: "if this references the use - then I want to correct that - the user detail is always correct - unless they make a wild
-- mistake"), RR-1259 item 1 (the wild-mistake limit as built pending the operator's word, plan section 14 Q1).
--   house_details_footprint_lot_ratio_max  the most times the lot's effective area (in square metres) the entered footprint may be; above it
--                                          POST /api/parcels/house-details refuses with 400 FOOTPRINT_EXCEEDS_LOT. Default 3, seed bounds 1 to 10, in
--                                          the admin group "MaxBLD Report". A lot with no area, or one below the implausible minimum, is not checked.
--   house_details_footprint_min_sqft      the description gains the seed bounds 1 to 999 (the seed max bound moved; the value is unchanged).
--   house_details_footprint_max_sqft      the description names the ratio check (it read "No check against the City lot area is made").
-- Mirrors scripts/seeds/logic_variables.json; the descriptions are byte-identical to the seed (the seed is the test truth,
-- src/tests/migration-348-house-details-lot-ratio.infra.test.ts). Number row: variable_value_json NULL (the 347 form).
-- Idempotent: ON CONFLICT (variable_key) DO NOTHING keeps any operator-set value; each UPDATE is guarded with IS DISTINCT FROM, so a re-run writes
-- nothing. No value is set and the entry switch house_details_entry_enabled is not touched (it moves only at the turn-on, C3). Settings only: no table,
-- no column, no index, no policy. schema.ts does not move.
-- WRITTEN, NOT APPLIED here: the orchestrator's DB job MF144-348 rehearses it on the test stack with the real hooks before the output review;
-- the operator's typed GO applies it on dev.
--
-- SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md section 11a.9
-- SPEC LINK: docs/specs/02-web-admin/86_control_panel.md section 5

-- UP
BEGIN;

INSERT INTO logic_variables (variable_key, variable_value, variable_value_json, description) VALUES
  ('house_details_footprint_lot_ratio_max', 3, NULL, 'MF-144 (task-556; RR-1241 only a wild mistake is refused; RR-1259 item 1 the ratio 3; PLAN-556-v5 section 3.4): the wild-mistake check of the house-details entry. Inside the one transaction, after the 404, the 409 and the field checks, the entry is refused with 400 FOOTPRINT_EXCEEDS_LOT when the stored footprint in square metres is more than this many times the lot''s effective area (verified, then the user''s entry, then the City area; src/lib/parcels/lot-size-entry.ts effectiveLotSize). No check with no lot area, or with an effective area below maxbld_report_lot_size_implausible_min_sqm. A refusal uses one of the day''s entries. Starting value 3. Bounds 1 to 10. Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 348. CONSUMED by the house-details entry library (src/lib/parcels/house-details-entry.ts: readHouseDetailsSettings, footprintExceedsLot).')
ON CONFLICT (variable_key) DO NOTHING;

UPDATE logic_variables SET description = 'MF-143 (task-555; Spec 126 section 11a.9; RR-1226, RR-1222 item 4; PLAN-555-v4 section 3.5): the smallest house footprint a user may enter, in square feet (the unit the user types; the mock''s form: min 100). The typed value is checked against it before the server converts it to square metres for storage; below it the entry is refused with "Enter the footprint in square feet." Starting value 100. Bounds 1 to 999 (task-556: the max bound narrows from 1000 so it stays below the smallest bound of house_details_footprint_max_sqft); it must stay below house_details_footprint_max_sqft. Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 347; description updated by migration 348. CONSUMED by the house-details entry library (src/lib/parcels/house-details-entry.ts: readHouseDetailsSettings).' WHERE variable_key = 'house_details_footprint_min_sqft' AND description IS DISTINCT FROM 'MF-143 (task-555; Spec 126 section 11a.9; RR-1226, RR-1222 item 4; PLAN-555-v4 section 3.5): the smallest house footprint a user may enter, in square feet (the unit the user types; the mock''s form: min 100). The typed value is checked against it before the server converts it to square metres for storage; below it the entry is refused with "Enter the footprint in square feet." Starting value 100. Bounds 1 to 999 (task-556: the max bound narrows from 1000 so it stays below the smallest bound of house_details_footprint_max_sqft); it must stay below house_details_footprint_max_sqft. Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 347; description updated by migration 348. CONSUMED by the house-details entry library (src/lib/parcels/house-details-entry.ts: readHouseDetailsSettings).';
UPDATE logic_variables SET description = 'MF-143 (task-555; Spec 126 section 11a.9; RR-1226, RR-1222 item 4; PLAN-555-v4 section 3.5): the largest house footprint a user may enter, in square feet (the mock''s form: max 9999). Above it the entry is refused with "Enter the footprint in square feet." Inside this range, the entry is also refused with FOOTPRINT_EXCEEDS_LOT when the footprint in square metres is more than house_details_footprint_lot_ratio_max times the lot''s effective area (task-556; RR-1241, RR-1259 item 1). Starting value 9999. Bounds 1000 to 100000 (the input contract''s outer maximum). Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 347; description updated by migration 348. CONSUMED by the house-details entry library (src/lib/parcels/house-details-entry.ts: readHouseDetailsSettings).' WHERE variable_key = 'house_details_footprint_max_sqft' AND description IS DISTINCT FROM 'MF-143 (task-555; Spec 126 section 11a.9; RR-1226, RR-1222 item 4; PLAN-555-v4 section 3.5): the largest house footprint a user may enter, in square feet (the mock''s form: max 9999). Above it the entry is refused with "Enter the footprint in square feet." Inside this range, the entry is also refused with FOOTPRINT_EXCEEDS_LOT when the footprint in square metres is more than house_details_footprint_lot_ratio_max times the lot''s effective area (task-556; RR-1241, RR-1259 item 1). Starting value 9999. Bounds 1000 to 100000 (the input contract''s outer maximum). Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 347; description updated by migration 348. CONSUMED by the house-details entry library (src/lib/parcels/house-details-entry.ts: readHouseDetailsSettings).';

COMMIT;

-- DOWN
-- Data only, kept on purpose: the ratio row is left in place (the setting the entry route reads; deleting it would make the entry fail closed with a
-- settings error), and the two descriptions keep their new text. To undo by hand:
--   DELETE FROM logic_variables WHERE variable_key = 'house_details_footprint_lot_ratio_max';
--   and restore the two descriptions from migration 347.
