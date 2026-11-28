-- 335_user_tracked_lots.sql
-- MF-51 (task-269, McApp card 3, "saving a lot"; PLAN-269-v6 section 4 D1): the Tracked Lots list of a signed-in MaxBLD user.
--   1. Own table (RR-0535, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2761, "Q0 A"): one row per (user, lot). user_id is a FK to
--      auth.users ON DELETE CASCADE, so the offboarding sweep's DELETE FROM auth.users removes the user's rows (Spec 115 offboarding_sweep_30day);
--      parcel_id is a FK to parcels(parcel_id) ON DELETE CASCADE (the lot key the app and the report use, parcels.parcel_id, UNIQUE NOT NULL).
--      jurisdiction carries the count line's place ("3 tracked lots · Toronto, ON"); the POST never sets it, so it takes the column default.
--      favourite_scenario_key is the place of the favourite (MF-55, next increment, RR-0537); nothing writes it in this card.
--   2. Class B (Spec 114 section 2: a table is Class A only if it is on the closed list; the precedent is parcel_user_inputs, migration 305):
--      RLS on, NO policy. Server-only through the owner connection, every statement scoped by the session uid; a client role reads nothing.
--   3. The list read: the caller's rows, newest first (idx_user_tracked_lots_user_created).
-- WRITTEN, NOT APPLIED here: the test-stack rehearsal (Spec 08 section 11.8) and then the operator's typed GO apply it; then npm run db:generate.
--
-- SPEC LINK: docs/specs/00-architecture/114_rls_policy_catalog.md section 2 (Class B), section 4
-- SPEC LINK: docs/specs/00-architecture/115_scheduling.md offboarding_sweep_30day
-- SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (Tracked Lots, MF-51)

-- UP
BEGIN;

CREATE TABLE user_tracked_lots (
  user_id                 UUID         NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  parcel_id               VARCHAR(20)  NOT NULL REFERENCES parcels(parcel_id) ON DELETE CASCADE,
  created_at              TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  jurisdiction            TEXT         NOT NULL DEFAULT 'Toronto, ON',
  favourite_scenario_key  TEXT             NULL,
  PRIMARY KEY (user_id, parcel_id)
);

-- The list read: one user's rows, newest first.
CREATE INDEX idx_user_tracked_lots_user_created
  ON user_tracked_lots (user_id, created_at DESC);
-- The parcels cascade looks rows up by lot. Precedent, not a written rule: migration 305:55 indexes the FK its delete action looks rows up by
-- ("-- The erasure path: ON DELETE SET NULL looks rows up by author."), and migration 109:66-69 adds an FK only where an index already covers
-- its lookups ("covers FK lookups ... No additional index needed"). The user_id FK is covered by the primary key prefix (user_id, parcel_id).
CREATE INDEX idx_user_tracked_lots_parcel
  ON user_tracked_lots (parcel_id);

ALTER TABLE user_tracked_lots ENABLE ROW LEVEL SECURITY;

-- No client grant (Class B; task-269 plan T1: "no policy and no client grant (Class B ...)"). The Supabase image grants anon and authenticated
-- rights on every new public table by default; the test-stack rehearsal of job MF51-335 found them (T1 case (d)). Pre-approved decision D-86
-- (~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md, 2026-11-28): revoke them, so the grant state matches the plan. RLS with no policy already denies both.
REVOKE ALL ON user_tracked_lots FROM anon, authenticated;

COMMIT;

-- DOWN — comment-only (lessons.md: migrate.js executes every uncommented line). Forward-fix is the normal path.
-- Runbook: dropping user_tracked_lots deletes every user's Tracked Lots (a human decision); export the table first.
-- BEGIN;
--   DROP TABLE IF EXISTS user_tracked_lots;
-- COMMIT;
