-- 349_user_tracked_lots_saved_concept.sql
-- MF-157 (task-569, McAdopt card 11, ADOPT.STORED; PLAN-569-v3 section 3.1; RR-1268, RR-1286 item 4): the saved 3D concept on the lot heart's row.
--   1. One nullable column on user_tracked_lots (migration 335): saved_concept_asset_id, the media asset id of the concept picture the caller saved
--      with the favourite option (a concept is identified by its media asset, ConceptView.asset_id; offers already reference media_assets(asset_id),
--      migration 302). One saved concept per lot, and it belongs to its option: the server writes it with favourite_scenario_key in one UPDATE.
--   2. ON DELETE SET NULL, a stated departure from migration 341, whose concept link is ON DELETE RESTRICT so that "nothing clears a link silently":
--      a user's heart must not block an admin delete of a picture. Clearing writes no audit row and no log (accepted; undo: count cleared hearts in the
--      delete route in a later card). The list read and task-568's fallback accept a null or a stale id. The database does not tie a concept to its
--      favourite (no CHECK): that rule lives in the server code (src/lib/parcels/tracked.ts, src/app/api/parcels/tracked/route.ts).
--   3. Class B is unchanged (335: RLS on, REVOKE ALL from anon and authenticated; adding a column grants nothing). No index (the table is small).
-- WRITTEN, NOT APPLIED here: the orchestrator's DB job MF157-349 rehearses it on the test stack; the operator's typed GO applies it on dev
-- Rollback: the commented DOWN and the job MF157-349 r-restore, which refuses a non-NULL column
--
-- SPEC LINK: docs/specs/00-architecture/114_rls_policy_catalog.md section 2 (Class B)
-- SPEC LINK: docs/specs/03-mobile/99_mobile_state_architecture.md section 4 B1 (['parcel-tracked'])

-- UP
BEGIN;

ALTER TABLE user_tracked_lots ADD COLUMN IF NOT EXISTS saved_concept_asset_id uuid NULL REFERENCES media_assets(asset_id) ON DELETE SET NULL;

COMMIT;

-- DOWN — comment-only (lessons.md: migrate.js executes every uncommented line). Forward-fix is the normal path.
-- Runbook: dropping the column loses every saved concept (a human decision); export the column first.
-- BEGIN;
--   ALTER TABLE user_tracked_lots DROP COLUMN IF EXISTS saved_concept_asset_id;
-- COMMIT;
