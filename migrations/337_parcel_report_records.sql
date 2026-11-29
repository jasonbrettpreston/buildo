-- 337_parcel_report_records.sql
-- ST.P1 (task-265, MB-38 record writer; RR-0555, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2870, operator verbatim "A"): the McStorage
-- opened-lot record table, created EMPTY. A lot's numbers are computed when it is first opened from the search page, tracked or given an owner input,
-- then stored with their stamp (MORNING-DECISIONS.md:704); no record for lots nobody opened; no all-lot fill (A-MB38, .cursor/MCBYLAWS-QUEUE.md:753).
--   1. ONE row per (parcel, option) (doc-16 P6): parcel_pk is parcels.id (Spec 128 R-04 parcel_pk, fe.52; FK ON DELETE CASCADE), option_key the engine
--      building type (the two types the page draws today: detached_house, detached_houseplex). A recompute replaces the row.
--   2. The stamp is columns (doc-16 P3, P4): the Layer 2 table_version and evaluator_version, the settings, catalogue, switchboard and building-types
--      hashes the core hashes into every row, shape_sha (the stored field set, so a widened page set is never served from a narrower record) and
--      input_stamp (the entered_at of the owner lot-size entry the numbers were stamped with; NULL when none). Hex text, as migrations 309 and 335.
--   3. fields: one entry per stored field of the option (id, increment, status, value, unit, reason, flags, switches); metric numbers and codes only,
--      no trace, no price, no user id (doc-16 P7, P9). content_sha is the sameness hash of the entries (P6); computed_at is the compute's start on the
--      DB clock (the stale-write guard of the upsert). No status or reason column: the option's `permitted` entry is the one source.
--   4. Class B (Spec 114 section 2: "everything else is Class B by default"): RLS on, NO policy, the client grants revoked (pre-approved D-86: the
--      Supabase image grants anon and authenticated rights on every new public table by default). Server only, through the owner connection.
--   5. No other index: the primary key serves the read by lot and the parcels cascade. No lz4 (ST-8).
-- WRITTEN, NOT APPLIED here: the DB job (hash-pinned blocks, rehearsal on the test stack, then the operator's typed GO on dev, task-274 L.5b) applies it.
--
-- SPEC LINK: docs/specs/00-architecture/114_rls_policy_catalog.md section 2 (Class B)
-- SPEC LINK: backlog/docs/doc-16 - McStorage-policy-v2.md (P2 to P9)
-- SPEC LINK: docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (the stored report record, ST.P1)

-- UP
BEGIN;

CREATE TABLE parcel_report_records (
  parcel_pk                 INTEGER      NOT NULL REFERENCES parcels(id) ON DELETE CASCADE,
  option_key                TEXT         NOT NULL,
  layer2_table_version      TEXT         NOT NULL,
  layer2_evaluator_version  TEXT         NOT NULL,
  settings_sha              TEXT         NOT NULL,
  catalogue_sha             TEXT         NOT NULL,
  switchboard_sha           TEXT         NOT NULL,
  building_types_sha        TEXT         NOT NULL,
  shape_sha                 TEXT         NOT NULL,
  input_stamp               TIMESTAMPTZ      NULL,
  fields                    JSONB        NOT NULL,
  content_sha               TEXT         NOT NULL,
  computed_at               TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  PRIMARY KEY (parcel_pk, option_key)
);

ALTER TABLE parcel_report_records ENABLE ROW LEVEL SECURITY;

-- No client grant (Class B; pre-approved decision D-86, ~/Buildo-scratch/DECISIONS-PREAPPROVED-20261108.md, the migration 335 precedent).
REVOKE ALL ON parcel_report_records FROM anon, authenticated;

COMMIT;

-- DOWN — comment-only (lessons.md: migrate.js executes every uncommented line). Forward-fix is the normal path.
-- Runbook: the DB job's r-restore block drops the table only while it holds no row (an empty table loses nothing).
-- BEGIN;
--   DROP TABLE IF EXISTS parcel_report_records;
-- COMMIT;
