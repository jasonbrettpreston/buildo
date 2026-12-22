-- 350_placements_ad_positions.sql
-- MF-157 (task-569, McAdopt card 11, ADOPT.STORED; PLAN-569-v3 section 3.2; RR-1286 item 5, RR-1287): the four ad positions as placement rows.
--   1. Slot vocabulary only: ad_position_1 to ad_position_4 (ad-contract.json slots and caller_resolved_slots; report-presentation.json ad_placements,
--      each max_slots 1, the Sponsored disclosure, on false). No sponsor and nothing serves (placements-serving-tripwire.logic.test.ts): the rows only
--      let the admin Placements page attach offers to the new keys.
--   2. Class E unchanged (302: placements one public select policy, no write policy). The column list and tuple form are migration 302's seed.
-- WRITTEN, NOT APPLIED here: the orchestrator's DB job MF157-349 rehearses it on the test stack; the operator's typed GO applies it on dev
-- Rollback: the commented DOWN and the job MF157-349 r-restore, which refuses a key an offer references
--
-- SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md section 6.3 rows 4-6
-- SPEC LINK: docs/specs/00-architecture/114_rls_policy_catalog.md section 2 (Class E)

-- UP
BEGIN;

INSERT INTO placements (placement_key, surface_archetype, max_slots, disclosure_required) VALUES
  ('ad_position_1', 'REPORT', 1, true),
  ('ad_position_2', 'REPORT', 1, true),
  ('ad_position_3', 'REPORT', 1, true),
  ('ad_position_4', 'REPORT', 1, true)
ON CONFLICT (placement_key) DO NOTHING;

COMMIT;

-- DOWN — comment-only (lessons.md: migrate.js executes every uncommented line). Forward-fix is the normal path.
-- Runbook: the DELETE refuses while an offer references a key (offers.placement_key REFERENCES placements, migration 302).
-- BEGIN;
--   DELETE FROM placements WHERE placement_key IN ('ad_position_1', 'ad_position_2', 'ad_position_3', 'ad_position_4');
-- COMMIT;
