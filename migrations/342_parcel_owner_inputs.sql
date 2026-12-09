-- 342_parcel_owner_inputs.sql
-- MB-42 / MF-129 (task-97, INC-6c; PLAN-97-v4 section 2.1): the house details store, the owner input the renovation rows read (ST-4: no entry, no
-- renovation row). R4 / D-71 (DECISIONS-6c.md:98): "it needs a new table, not a wider check"; "one active row per lot and key, history and revert
-- fields as 305".
--   1. parcel_owner_inputs: one row per entry of one lot and one key (footprint_m2, storeys, basement, empty_lot, lawfully_existing_status), a number
--      (value_num) or a word (value_word), never both. Entered once (one ACTIVE row per lot and key, the partial unique index); history is kept (rows
--      are never deleted; a revert flips status). source is 'user' and entered_at is stamped (Spec 126 section 11a.4, FE-19). entered_by and
--      reverted_by follow the 305 convention: a uuid FK to auth.users ON DELETE SET NULL, so the offboarding sweep keeps the entry and empties
--      its author.
--   2. One named shape CHECK per key, in the 324 form: each value side is written with IS NOT NULL or IS NULL, so a NULL side is refused (a bare
--      "x > 0" is NULL, and a CHECK passes on NULL). Storeys move in half steps. The words equal the building-types.json renovation words
--      (words.basement, words.lawful); the migration 342 infra test asserts it.
--   3. Class B (Spec 114 section 2): RLS on, NO policy; server-only through the owner connection. The anon and authenticated rights the image grants
--      on a new public table are revoked (D-86; the 335 and 337 form).
--   No logic variable, no switch, no backfill, no row. The keys of a later increment (the semi answers, task-213) arrive with their own migration,
--   and a key added by a later migration ships its TypeScript key map (src/lib/report-projection/read-stored.ts OWNER_KEYS) in the same commit.
-- WRITTEN, NOT APPLIED here: J6 (task-100) rehearses it on the test stack with the real hooks (migrate.js --only=342, the introspect diff, the db
-- test); the operator's typed GO (task-163) applies it on dev. Nothing here names an object of migration 343, and 343 names none of this one.
--
-- SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md section 11a.9 (form -> input contract -> McBylaws re-evaluates -> stored results)
-- SPEC LINK: docs/specs/00-architecture/114_rls_policy_catalog.md section 2 (Class B), section 4
-- SPEC LINK: docs/specs/00-architecture/115_scheduling.md offboarding_sweep_30day (the two auth.users foreign keys)

-- UP
BEGIN;

CREATE TABLE parcel_owner_inputs (
  id           BIGSERIAL     PRIMARY KEY,
  parcel_id    INTEGER       NOT NULL REFERENCES parcels(id),
  input_key    TEXT          NOT NULL,
  value_num    NUMERIC(12,2) NULL,
  value_word   TEXT          NULL,
  source       TEXT          NOT NULL DEFAULT 'user',
  entered_at   TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
  entered_by   UUID          NULL REFERENCES auth.users(id) ON DELETE SET NULL,
  status       TEXT          NOT NULL DEFAULT 'active',
  reverted_at  TIMESTAMPTZ   NULL,
  reverted_by  UUID          NULL REFERENCES auth.users(id) ON DELETE SET NULL,
  CONSTRAINT chk_parcel_owner_inputs_key CHECK (input_key IN ('footprint_m2', 'storeys', 'basement', 'empty_lot', 'lawfully_existing_status')),
  CONSTRAINT chk_parcel_owner_inputs_footprint_m2 CHECK (input_key <> 'footprint_m2' OR (value_num IS NOT NULL AND value_num > 0 AND value_word IS NULL)),
  CONSTRAINT chk_parcel_owner_inputs_storeys CHECK (input_key <> 'storeys' OR (value_num IS NOT NULL AND value_num > 0 AND value_num * 2 = trunc(value_num * 2) AND value_word IS NULL)),
  CONSTRAINT chk_parcel_owner_inputs_basement CHECK (input_key <> 'basement' OR (value_word IS NOT NULL AND value_word IN ('none', 'unfinished', 'finished') AND value_num IS NULL)),
  CONSTRAINT chk_parcel_owner_inputs_empty_lot CHECK (input_key <> 'empty_lot' OR (value_word IS NOT NULL AND value_word IN ('yes', 'no') AND value_num IS NULL)),
  CONSTRAINT chk_parcel_owner_inputs_lawfully_existing_status CHECK (input_key <> 'lawfully_existing_status' OR (value_word IS NOT NULL AND value_word IN ('yes', 'no') AND value_num IS NULL)),
  CONSTRAINT chk_parcel_owner_inputs_source CHECK (source = 'user'),
  CONSTRAINT chk_parcel_owner_inputs_status CHECK (status IN ('active', 'reverted')),
  CONSTRAINT chk_parcel_owner_inputs_reverted CHECK ((status = 'reverted') = (reverted_at IS NOT NULL))
);

-- Entered once: at most one active entry per lot and key; a reverted row leaves room for a new entry.
CREATE UNIQUE INDEX uq_parcel_owner_inputs_active ON parcel_owner_inputs (parcel_id, input_key) WHERE status = 'active';
-- History per lot, newest first (the revert and the audit read).
CREATE INDEX idx_parcel_owner_inputs_history ON parcel_owner_inputs (parcel_id, input_key, entered_at DESC);
-- The erasure path: ON DELETE SET NULL looks rows up by author.
CREATE INDEX idx_parcel_owner_inputs_entered_by ON parcel_owner_inputs (entered_by) WHERE entered_by IS NOT NULL;

ALTER TABLE parcel_owner_inputs ENABLE ROW LEVEL SECURITY;

-- No client grant (Class B; pre-approved decision D-86, the 335 and 337 form): RLS with no policy already denies both roles.
REVOKE ALL ON parcel_owner_inputs FROM anon, authenticated;

COMMIT;

-- DOWN — comment-only (lessons.md: migrate.js executes every uncommented line). Forward-fix is the normal path.
-- Runbook: dropping parcel_owner_inputs deletes every house entry and its history (a human decision: the entries are facts other viewers rely on);
-- export the table first.
-- BEGIN;
--   DROP TABLE IF EXISTS parcel_owner_inputs;
-- COMMIT;
