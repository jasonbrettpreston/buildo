-- 341: media_assets gains the picture role and the blueprint link; five lot-size band edges (MF-124, task-502; ledger claim ~/Buildo-scratch/ids/mig-341).
-- RR-0874: three kinds of picture: the main image of each section (role 'main', from the picture tuner), 3D concepts (role 'concept',
--   professional photos, kind 'report_image') and blueprints (kind and role 'blueprint') that go with some concepts: none, one or several, at most five.
-- RR-0632: blueprints belong to concept pictures only. RR-0873: concepts are stored apart from the main image (their own role), with the blueprint
--   link field. Each blueprint is its own row: concept_asset_id names its concept and position (1 to 5) is its place; scenario_key and rule are NULL.
--   It uses the existing path, alt, mime and bytes columns: no link table, no new RLS policy (the one admin-select policy of 300 stands).
-- The link is ON DELETE RESTRICT: nothing clears a link silently; task-485's delete route deletes a concept's blueprints before the concept.
-- The trigger refuses a link whose target is not a row of role 'concept' (a self-link too), and a linked concept leaving the role 'concept'.
-- media_assets_blueprint_order (concept_asset_id, position) enforces the maximum of five: a sixth blueprint has no free position.
-- media_assets_report_order is remade under the same name with role in its key, so a main picture and a concept may share a position.
-- Every existing row and every insert by today's upload route (route.ts names no role) reads role 'main'; no route can write kind 'blueprint'
--   (the request schema and KindSchema refuse it) until task-485.
-- IMG-1 b ("Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+"): six bands, five edges in m², each sq ft x 0.09290304 rounded
--   half-up to the cent (the numeric(12,2) scale of parcels.lot_size_sqm), a one-time derivation; no code reads the factor. Mirrors
--   scripts/seeds/logic_variables.json entry for entry (the seed is the test truth, src/tests/migration-341-media-assets-picture-role.infra.test.ts).
--   Idempotent: ON CONFLICT (variable_key) DO NOTHING keeps any operator-set value.
-- WRITTEN, NOT APPLIED here: the job MF124-341 rehearses it on the test stack with the real hooks; the operator's typed GO applies it on dev (RR-0709).
--
-- SPEC LINK: docs/specs/02-web-admin/126_maxbld_surface_standard.md 11a.7 (dated note 2026-12-07) and sections 6.1, 6.2, 6.5
-- SPEC LINK: docs/specs/00-architecture/114_rls_policy_catalog.md section 2
-- SPEC LINK: docs/specs/02-web-admin/86_control_panel.md section 5

-- UP
BEGIN;

ALTER TABLE media_assets ADD COLUMN role text NOT NULL DEFAULT 'main'
  CONSTRAINT media_assets_role_known CHECK (role IN ('main', 'concept', 'blueprint'));
ALTER TABLE media_assets ADD COLUMN concept_asset_id uuid NULL
  CONSTRAINT media_assets_concept_asset_fk REFERENCES media_assets(asset_id) ON DELETE RESTRICT;

-- The 300 kind CHECK is an inline column constraint: its name is read from pg_constraint, then it is replaced by the named one with 'blueprint'.
DO $kind$
DECLARE cname text;
BEGIN
  SELECT conname INTO cname FROM pg_constraint
   WHERE conrelid = 'public.media_assets'::regclass AND contype = 'c'
     AND pg_get_constraintdef(oid) LIKE '%kind%' AND pg_get_constraintdef(oid) LIKE '%ad_creative%';
  IF cname IS NULL THEN
    RAISE EXCEPTION '341: the 300 kind CHECK of media_assets was not found';
  END IF;
  EXECUTE format('ALTER TABLE media_assets DROP CONSTRAINT %I', cname);
END
$kind$;
ALTER TABLE media_assets ADD CONSTRAINT media_assets_kind_check CHECK (kind IN ('report_image', 'ad_creative', 'blueprint'));

ALTER TABLE media_assets ADD CONSTRAINT media_assets_role_kind_pair
  CHECK ((kind = 'blueprint') = (role = 'blueprint') AND (role <> 'concept' OR kind = 'report_image'));
ALTER TABLE media_assets ADD CONSTRAINT media_assets_blueprint_shape
  CHECK (kind <> 'blueprint' OR (concept_asset_id IS NOT NULL AND scenario_key IS NULL AND rule IS NULL AND position IS NOT NULL AND position BETWEEN 1 AND 5));
ALTER TABLE media_assets ADD CONSTRAINT media_assets_link_blueprint_only
  CHECK (kind = 'blueprint' OR concept_asset_id IS NULL);

CREATE OR REPLACE FUNCTION media_assets_blueprint_target_guard() RETURNS trigger
LANGUAGE plpgsql AS $guard$
BEGIN
  IF NEW.concept_asset_id IS NOT NULL AND NOT EXISTS (
       SELECT 1 FROM media_assets t
        WHERE t.asset_id = NEW.concept_asset_id AND t.asset_id <> NEW.asset_id AND t.role = 'concept') THEN
    RAISE EXCEPTION '341: a blueprint links only to a concept picture (asset %)', NEW.concept_asset_id USING ERRCODE = 'check_violation';
  END IF;
  IF TG_OP = 'UPDATE' AND OLD.role = 'concept' AND NEW.role <> 'concept'
     AND EXISTS (SELECT 1 FROM media_assets b WHERE b.concept_asset_id = OLD.asset_id) THEN
    RAISE EXCEPTION '341: concept % has blueprints and cannot leave the role concept', OLD.asset_id USING ERRCODE = 'check_violation';
  END IF;
  RETURN NEW;
END
$guard$;

CREATE TRIGGER media_assets_blueprint_target BEFORE INSERT OR UPDATE ON media_assets FOR EACH ROW EXECUTE FUNCTION media_assets_blueprint_target_guard();

-- At most five blueprints per concept: the shape CHECK keeps position 1 to 5 and this index keeps one blueprint per position.
CREATE UNIQUE INDEX media_assets_blueprint_order ON media_assets (concept_asset_id, position) WHERE kind = 'blueprint';

-- Justified read: MF-38's ordered fetch of one scenario key's pictures for one rule set and role (Spec 126 section 6.6).
DROP INDEX media_assets_report_order;
CREATE UNIQUE INDEX media_assets_report_order ON media_assets (scenario_key, rule, role, position) NULLS NOT DISTINCT WHERE kind = 'report_image';

INSERT INTO logic_variables (variable_key, variable_value, variable_value_json, description) VALUES
  ('report_image_lot_size_edge1_m2', 92.90, NULL, '1,000 sq ft edge of the concept picture lot-size bands, in m² (MF-124, task-502; IMG-1 b: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+). A lot below this edge is in the under 1,000 sq ft band; a lot at or above it is in the 1,000-2,000 sq ft band or higher (an exact edge goes up). Starting value 92.90 (1,000 sq ft x 0.09290304, rounded to the cent, the scale of parcels.lot_size_sqm). Bounds 1 to 100000; the five edges must rise strictly. Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 341. Read by task-485 (the report page), which passes the five edges to selectConcepts (src/lib/surfaces/report-images/select.ts); until then no code reads it.'),
  ('report_image_lot_size_edge2_m2', 185.81, NULL, '2,000 sq ft edge of the concept picture lot-size bands, in m² (MF-124, task-502; IMG-1 b: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+). A lot below this edge is in the 1,000-2,000 sq ft band; a lot at or above it is in the 2,000-3,000 sq ft band or higher (an exact edge goes up). Starting value 185.81 (2,000 sq ft x 0.09290304, rounded to the cent, the scale of parcels.lot_size_sqm). Bounds 1 to 100000; the five edges must rise strictly. Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 341. Read by task-485 (the report page), which passes the five edges to selectConcepts (src/lib/surfaces/report-images/select.ts); until then no code reads it.'),
  ('report_image_lot_size_edge3_m2', 278.71, NULL, '3,000 sq ft edge of the concept picture lot-size bands, in m² (MF-124, task-502; IMG-1 b: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+). A lot below this edge is in the 2,000-3,000 sq ft band; a lot at or above it is in the 3,000-4,000 sq ft band or higher (an exact edge goes up). Starting value 278.71 (3,000 sq ft x 0.09290304, rounded to the cent, the scale of parcels.lot_size_sqm). Bounds 1 to 100000; the five edges must rise strictly. Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 341. Read by task-485 (the report page), which passes the five edges to selectConcepts (src/lib/surfaces/report-images/select.ts); until then no code reads it.'),
  ('report_image_lot_size_edge4_m2', 371.61, NULL, '4,000 sq ft edge of the concept picture lot-size bands, in m² (MF-124, task-502; IMG-1 b: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+). A lot below this edge is in the 3,000-4,000 sq ft band; a lot at or above it is in the 4,000-5,000 sq ft band or higher (an exact edge goes up). Starting value 371.61 (4,000 sq ft x 0.09290304, rounded to the cent, the scale of parcels.lot_size_sqm). Bounds 1 to 100000; the five edges must rise strictly. Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 341. Read by task-485 (the report page), which passes the five edges to selectConcepts (src/lib/surfaces/report-images/select.ts); until then no code reads it.'),
  ('report_image_lot_size_edge5_m2', 464.52, NULL, '5,000 sq ft edge of the concept picture lot-size bands, in m² (MF-124, task-502; IMG-1 b: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+). A lot below this edge is in the 4,000-5,000 sq ft band; a lot at or above it is in the 5,000+ sq ft band or higher (an exact edge goes up). Starting value 464.52 (5,000 sq ft x 0.09290304, rounded to the cent, the scale of parcels.lot_size_sqm). Bounds 1 to 100000; the five edges must rise strictly. Edited in the Admin Control Panel (group MaxBLD Report). Inserted by migration 341. Read by task-485 (the report page), which passes the five edges to selectConcepts (src/lib/surfaces/report-images/select.ts); until then no code reads it.')
ON CONFLICT (variable_key) DO NOTHING;

COMMIT;

-- DOWN — comment-only (lessons.md: migrate.js executes every uncommented line). Forward-fix is the normal path. The job's r-restore block refuses
-- while any row has role 'concept' or 'blueprint', kind 'blueprint' or a link. Deleting the five settings rows also removes any value the operator edited.
-- BEGIN;
--   DROP TRIGGER IF EXISTS media_assets_blueprint_target ON media_assets;
--   DROP FUNCTION IF EXISTS media_assets_blueprint_target_guard();
--   DROP INDEX IF EXISTS media_assets_blueprint_order;
--   ALTER TABLE media_assets DROP CONSTRAINT IF EXISTS media_assets_role_kind_pair;
--   ALTER TABLE media_assets DROP CONSTRAINT IF EXISTS media_assets_blueprint_shape;
--   ALTER TABLE media_assets DROP CONSTRAINT IF EXISTS media_assets_link_blueprint_only;
--   ALTER TABLE media_assets DROP CONSTRAINT IF EXISTS media_assets_kind_check;
--   ALTER TABLE media_assets ADD CONSTRAINT media_assets_kind_check CHECK (kind IN ('report_image', 'ad_creative'));
--   DROP INDEX IF EXISTS media_assets_report_order;
--   CREATE UNIQUE INDEX media_assets_report_order ON media_assets (scenario_key, rule, position) NULLS NOT DISTINCT WHERE kind = 'report_image';
--   ALTER TABLE media_assets DROP COLUMN IF EXISTS concept_asset_id;
--   ALTER TABLE media_assets DROP COLUMN IF EXISTS role;
--   DELETE FROM logic_variables WHERE variable_key IN ('report_image_lot_size_edge1_m2', 'report_image_lot_size_edge2_m2', 'report_image_lot_size_edge3_m2', 'report_image_lot_size_edge4_m2', 'report_image_lot_size_edge5_m2');
--   DELETE FROM schema_migrations WHERE filename = '341_media_assets_picture_role_blueprint.sql';
-- COMMIT;
