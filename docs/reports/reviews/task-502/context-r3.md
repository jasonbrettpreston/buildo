# Review context for task-502 (no plan id) written 2026-12-07 by backlog-brief.mjs (round 3)

## Task
task-502 Pictures migration and selector (split from task-485): the stored picture rows the report page reads
status: RUNNING · milestone: m-3 · assignee: @lane-mcrecords502 · labels: LANE-RECORDS, McFrontend, R03

## Description
What it brings: the picture rows the report page will read. Under RR-0874 there are three kinds of picture: the main image of each section (from the picture tuner), 3D concepts (professional photos), and blueprints that go with some concepts. A concept has none, one or several blueprints, at most five. The picture table (media_assets, migration 300, applied on dev 2026-11-10) gains:
- a role: main, concept or blueprint;
- concept_asset_id, a link from each blueprint row to its concept, with the blueprint's place (1 to 5) in the existing position column.

The picture chooser reads the fitted storeys and the six lot-size bands. It picks main images by corner lot, then storeys, and concepts by corner lot, then storeys, then lot-size band (RR-0877). After this card, task-485 is page work only.

type: build

What a person sees:
- Nothing on the report page changes with this card; task-485 draws the pictures.
- The operator sees dev/PASS.txt of job MF124-341. It shows:
- media_assets with role and concept_asset_id;
- the row count before and after, every existing picture reading "main", 0 concept rows, 0 blueprint rows, 0 links;
- the five lot-size band settings with his values, with the sq ft figure next to each.

Scope:
1. Migration 341 makes these changes to media_assets, in one BEGIN ... COMMIT:
 - role: text, NOT NULL, DEFAULT 'main', CHECK in ('main','concept','blueprint'). Every existing row reads 'main', and so does every insert by today's upload route (route.ts:156 names no role).
 - The kind CHECK widens to add 'blueprint'.
 - One CHECK pairs kind and role: kind 'blueprint' exactly when role 'blueprint', and role 'concept' only on kind 'report_image'.
 - concept_asset_id: uuid NULL, REFERENCES media_assets(asset_id) ON DELETE RESTRICT.
 - One CHECK says a blueprint row has concept_asset_id set, scenario_key NULL, rule NULL and position 1 to 5.
 - One CHECK says concept_asset_id is NULL on every other kind.
 - A BEFORE INSERT OR UPDATE trigger refuses a link whose target is not a row of role 'concept' (this also refuses a self-link). It also refuses changing a concept that has blueprints away from role 'concept'.
 - A new unique index media_assets_blueprint_order on (concept_asset_id, position) WHERE kind = 'blueprint' enforces the maximum of five, since a sixth blueprint has no free position.
 - The unique index media_assets_report_order is dropped and remade under the same name on (scenario_key, rule, role, position) NULLS NOT DISTINCT WHERE kind = 'report_image', so a main and a concept may share a position.
 - Five logic_variables rows hold the lot-size band edges (IMG-1 b).
 - RLS is unchanged: one admin-select policy.
2. The chooser (report-images.json, select.ts):
 - The main list becomes corner, storeys, frontage_band (RR-0877: corner lot comes first for main images too; it was storeys, corner, frontage_band, MF-38). The storeys member becomes catalogue:storeys_fit, and a member_pitched catalogue:storeys_fit_pitched is added. A main set that names lot_size_band is refused.
 - A separate concept list, in the order corner, storeys, lot_size_band (RR-0877), never includes frontage. The lot_size_band member is parcels:lot_size_sqm.
 - "style" joins the deferred list and is refused.
 - Sets are filtered by role first. A role of main or concept is accepted; any other value throws.
 - selectImage keeps MF-38's one main image per option.
 - A new pure selectConcepts returns the best-matching concept set's pictures in position order. If no set matches it falls back to the concept default set, and if there is none it returns [].
3. schema.ts and relations.ts gain media_assets, hand-followed for that table only. The source is the test-stack introspect after the rehearsal, and dev c3 then confirms the same 13 columns after the GO.
4. A test-stack rehearsal with the job and the real hooks, then dev only on the operator's own typed GO.

Not in scope:
- The report page (task-485).
- The admin upload changes, which are task-485's "a place to load them" (task-485:29). These are route.ts, list.ts, the F08 descriptors, the admin tests and the census, plus the hand-offs listed in plan section 9.
- The witness catalogue recapture (task-485, with its own SQL).
- Scenario keys beyond the two Option 1 and 2 keys of row-presentation.json; each arrives with its option's card.
- A frame column, a side picture, and a stored style field.
- The picture files themselves: production and upload are task-485's, from dead task-126's text.
- Production.

The storage half of task-125's text is carried from a card labelled dead (task-125 :12-17, board edit 7c8ef50b9).

Dependencies:
- TASK-484 (BUILT).
- Order, not card edges: after task-496's GO-2, the task-503 fold and the push (RR-0762 D2, RR-0856 1 B), then after task-345 (RR-0863).
- task-485 waits on this card.
- This card does not wait for the operator's remaining tuner sets (RR-0868).

Element ids delivered: none on the page. This card supplies data for B4, GAL and BP; task-485 delivers them.

Files: backlog/tasks/task-502 - Pictures-migration-and-selector-split-from-task-485-the-stored-picture-rows-the-report-page-reads.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-124-1.json, docs/reports/panels/MF-124.json, migrations/341_media_assets_picture_role_blueprint.sql, src/tests/migration-341-media-assets-picture-role.infra.test.ts, src/tests/db/media-assets.db.test.ts, scripts/surfaces/_schema/report-images.json, src/lib/surfaces/report-images/select.ts, src/tests/surfaces/report-image-select.logic.test.ts, src/tests/surfaces/report-image-select.regression.test.ts, src/tests/property/report-image-lot-band.property.test.ts, scripts/seeds/logic_variables.json, docs/reference/logic-variables-registry.md, scripts/generate-logic-variable-groups.mjs, src/features/admin-controls/generated/logic-variable-groups.json, src/features/admin-controls/generated/logic-variable-effect.json, src/tests/control-panel.logic.test.ts, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/reports/generated/rule-lists-by-kind.md, src/lib/db/generated/schema.ts, src/lib/db/generated/relations.ts, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0628 (:3218): "the main images should reflect the typ of lot but also the size of the main building for the fitted structure - 2 stories vs 3 stories etc."
- RR-0652 (b) (:3336): "we also need a place to load these for specific - ie detached house - pitched roof, stories,  small lot size, corner lot, style - 4 dimensions (these are the concepts and then some of them may have linked blueprints."
- RR-0654 item 5 (:3344): "5. yes" (concept image dimensions roof form, storeys, lot-size band, corner, plus style; reading at :3345).
- IMG-1 b (:738): "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+".
- RR-0632 (:3235): "the see blueprints are only for the concept drawings in the main image."
- RR-0873 (:4611): "How we store the 3d concept images (with fields for blueprints associated) as different fromt the main image for each section.  Also selecting the right 3D concepts to go with the right Option matched with the right stories, option, corner vs interior lot etc.."
- RR-0874 (:4613): "The three images are the main image (generated from the picture tuner - creating now), 3D concepts - which will be professional photos and then the blueprints which may go with some of these 3D concepts. May have more than one blueprint with a #D concept photo or none. Maximum five"
- RR-0877 (:4619): "between size and corner lot.  Corner lot would come first. ... With the 3D concept - images it would be corner lot, X stories, this size and then styling (here we want to vary - to give the user different options)"
- RR-0477 (:2496): "Keep anything with a database step or its own operator question on its own card."
- RR-0731 (:3786): "all tasks should have lane labels".
- RR-0732 (:3792): "yes yes (RR-0693)".
- RR-0709 (:3654): the database run happens only on the operator's own typed GO.
- RR-0868 (:4601): "I need two more hours to finish the picture tuner images but can the planning begine for TASK 502 or should it wait until they are all selected". This was asked, not ruled. The grounder ruled that planning proceeds now: nothing in this card waits on the sets.

## Acceptance criteria
- #1 What the operator reads in dev/PASS.txt of MF124-341:
- #2 media_assets with role (default main) and concept_asset_id;
- #3 the row count before and after, every earlier row reading "main", and 0 concept rows, 0 blueprint rows and 0 links;
- #4 the five band settings: 92.90 (1,000 sq ft), 185.81 (2,000 sq ft), 278.71 (3,000 sq ft), 371.61 (4,000 sq ft) and 464.52 (5,000 sq ft).
- #5 What the lane reports from the tests:
- #6 The db test refuses a blueprint row whose target is a main picture, and accepts one on a concept. It refuses a sixth blueprint and refuses deleting a concept that has blueprints.
- #7 The chooser test picks main pictures by corner, then fitted storeys, and concepts by corner, then storeys, then lot-size band (RR-0877), at every band edge, and returns all of a chosen concept set's pictures in position order. It refuses "style" and a blueprint role.
- #8 Today's upload route still inserts a picture, and it reads "main".
- #9 schema.ts lists media_assets as both the rehearsal introspect and dev c3 report it.
- #10 The report page is unchanged.

## Implementation Plan
#### PLAN-502-v3 (task-502, lane mcrecords502)
Planner, read-only, 2026-12-07, board ad881c008. Every cite was re-read at this head. Nothing was run against any database. This plan folds the plan grounder's ruling (Plover-Rule-P502, F1 to F16 and points (a) to (h)) and the operator's RR-0877, which answers Q1.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

#### 0. Facts this plan rests on
- media_assets:
- Migration 300:20-34 creates it, with 11 columns at :21-31. It was applied on dev 2026-11-10 (MF-37 note).
- The old index is already NULLS NOT DISTINCT (300:37-39).
- docs/reports/witness/_catalog.json:982-994 lists it.
- schema.ts does not list it; schema.ts was last changed in bd4cfbad8.
- The upload route:
- The report_image branch is at route.ts:136.
- The duplicate check at :138 reads `rule IS NULL` and ignores role.
- The INSERT at :156 names nine columns, neither role nor a link.
- Picture kinds in the code:
- MediaKind is 'report_image' | 'ad_creative' (contract.ts:15), and contract.ts:124 refuses an unknown kind.
- The admin list reads every row (list.ts:79).
- The path template is "{kind}/{asset_id}.{ext}" (media-contract.json:7).
- The chooser, select.ts:
- It is pure and not wired (select.ts:6-7).
- Frontage edges are always required (:39).
- A null fact never matches (:80).
- Duplicate rules and duplicate defaults throw (:56-57).
- Precedence follows list order (:69-75); RR-0877 puts corner first.
- report-images.json and its tests:
- Members are at report-images.json:4-8.
- Pins are at test :32-33 and :48, and the order cases b and c at :58-67, the resolver loop at :35-46, and EDGES and FACTS at :18-19.
- There are 40 existing calls: 39 calls to pick plus the one selectImage call at :22.
- Seed and catalogue:
- The frontage edge keys are not seeded (no report_image_frontage key in scripts/seeds/logic_variables.json).
- The fitted storeys are catalogue rows storeys_fit (scripts/seeds/bylaw/layer3-catalogue.json:286) and storeys_fit_pitched (:376), with fields at catalogue-fields.json:542 and :1425.
- Migration and ids:
- Migrations 339 and 340 are taken; ids/mig-341 is claimed.
- The scorecards print "migrations count=322" (pilot1 report :477) and registry row 53 "25 not read" (:515).
- The task-507 precedent dbb72f266 moved rows 1 and 53 in the 29 reports.
- ~/Buildo-scratch/ids holds MF-120 to MF-126, but the queue file's "Next free id" still reads MF-120. This card takes MF-124.
- Settings:
- logic-var-admin-declarations.logic.test.ts:7-12 checks every seed key's admin declaration.
- In scripts/generate-logic-variable-groups.mjs, GROUP_ORDER starts at :62, the "MaxBLD Report" group is at :1300, and the seed cross-validation locks are at :1365-1410. The check runs with --check at .husky/pre-commit:28.
- The control-panel key list holds the MaxBLD Report keys at control-panel.logic.test.ts:239-251.
- The 340 precedent b10aeffc1 moved the groups json, the effect json, the control-panel pin and both inventory files.
- The variable-effect gate gives unread keys the badge at variable-effect.mjs:34.
- Generated files:
- The surface registry generator reads schema.ts (generate-surface-registry.mjs:21-25) and writes both 127 files (generated-docs.mjs:49, :55). surface-registry.infra.test.ts:13 and :113 check them byte for byte.
- report-fields.mjs --write renders the inventory pair (report-fields.mjs:16) and reads the seed (:96).
- The stale-scorecard test is at step-conformance.infra.test.ts:2436.
- The queue check refuses a row at or above Next free id (mcbylaws-queue-check.mjs:308).
- The close enforces the lens set (scripts/hooks/check-lane-close.mjs:20-22, rule-lists.mjs lensSet).
- Precedents:
- Triggers: migrations 302:59-60 and 241:64.
- The one-transaction form and a comment-only DOWN: 338:17, :29 and :31.
- Gates: validate-migrations runs in .husky/pre-commit:51, and sql:lint is package.json:36.
- fast-check is package.json:149; property tests live in src/tests/property.

#### 1. The migration (341_media_assets_picture_role_blueprint.sql)
- Header: the Spec links; RR-0632, RR-0873, RR-0874 and IMG-1 b; and "written, not applied here; the operator's typed GO applies it".
- The body runs inside BEGIN; ... COMMIT; (the 338 form).
- Statements, in order:
- ALTER TABLE media_assets ADD COLUMN role text NOT NULL DEFAULT 'main', with CONSTRAINT media_assets_role_known CHECK (role IN ('main','concept','blueprint')).
- ADD COLUMN concept_asset_id uuid NULL REFERENCES media_assets(asset_id) ON DELETE RESTRICT. Nothing clears a link silently, so task-485's delete route must delete the blueprints first.
- Drop the 300 inline kind CHECK, using the name c1 reads from pg_constraint. Add CONSTRAINT media_assets_kind_check CHECK (kind IN ('report_image','ad_creative','blueprint')).
- CONSTRAINT media_assets_role_kind_pair CHECK ((kind = 'blueprint') = (role = 'blueprint') AND (role <> 'concept' OR kind = 'report_image')).
- CONSTRAINT media_assets_blueprint_shape CHECK (kind <> 'blueprint' OR (concept_asset_id IS NOT NULL AND scenario_key IS NULL AND rule IS NULL AND position IS NOT NULL AND position BETWEEN 1 AND 5)).
- CONSTRAINT media_assets_link_blueprint_only CHECK (kind = 'blueprint' OR concept_asset_id IS NULL).
- The function media_assets_blueprint_target_guard() and the trigger media_assets_blueprint_target BEFORE INSERT OR UPDATE ON media_assets FOR EACH ROW (precedent 302:59-60). The function raises check_violation when either of these holds:
  - NEW.concept_asset_id is set and no other row with that asset_id has role 'concept', which also refuses a self-link;
  - TG_OP = 'UPDATE', OLD.role = 'concept', NEW.role <> 'concept', and a blueprint row references OLD.asset_id (OLD is not set on INSERT).
- CREATE UNIQUE INDEX media_assets_blueprint_order ON media_assets (concept_asset_id, position) WHERE kind = 'blueprint'.
- DROP INDEX media_assets_report_order, then CREATE UNIQUE INDEX media_assets_report_order ON media_assets (scenario_key, rule, role, position) NULLS NOT DISTINCT WHERE kind = 'report_image'. The name is kept, so the F08 descriptor text still holds. Every row reads role 'main' at apply time, so the rebuild cannot fail on data.
- Five rows are inserted into logic_variables with ON CONFLICT DO NOTHING (the 301 and 338 form). Each value equals its seed default:

| Key | Value (m²) | Edge (sq ft) |
|---|---|---|
| report_image_lot_size_edge1_m2 | 92.90 | 1000 |
| report_image_lot_size_edge2_m2 | 185.81 | 2000 |
| report_image_lot_size_edge3_m2 | 278.71 | 3000 |
| report_image_lot_size_edge4_m2 | 371.61 | 4000 |
| report_image_lot_size_edge5_m2 | 464.52 | 5000 |

Rounding: each value is sq ft × 0.09290304, rounded half-up to 2 decimals, the scale of parcels.lot_size_sqm numeric(12,2). This is a one-time derivation; no code reads the factor.
- Storage form (RR-0874): each blueprint is its own row (kind 'blueprint', role 'blueprint') and uses the existing path, alt, mime and bytes columns. There is no link table, no new RLS policy, and no new descriptor or census row.
- The DOWN block is comment-only and writes out every reversal: drop the trigger and the function, drop media_assets_blueprint_order, drop the four new constraints and the kind CHECK, restore the 300 kind CHECK, drop and recreate the 300 media_assets_report_order, drop the two columns, delete the five settings rows and the ledger row.
- Blueprint rows can exist before task-485 only through SQL. No route can write the kind, because the request schema and KindSchema refuse it. No src guard is added here (point (b)).

#### 2. The chooser (report-images.json, select.ts)
- report-images.json:
- "selectors" (main) is reordered to [corner, storeys, frontage_band] (RR-0877; the MF-38 order was storeys, corner, frontage_band; frontage stays last).
  - corner → parcels:is_corner_lot.
  - storeys → member catalogue:storeys_fit, member_pitched catalogue:storeys_fit_pitched.
  - frontage_band → parcels:frontage_m (unchanged).
- "concept_selectors" is [corner, storeys, lot_size_band], the order RR-0877 rules: "corner lot, X stories, this size and then styling".
  - corner → parcels:is_corner_lot.
  - storeys → the same member and member_pitched as above.
  - lot_size_band → parcels:lot_size_sqm.
  - No frontage selector is in this list.
- bands.lot_size:
  - ids under_1000, 1000_2000, 2000_3000, 3000_4000, 4000_5000, 5000_plus;
  - edges edge1 to edge5 holding the five key names above.
- deferred becomes ["design_group","income_band","style"].
- The $comment states:
  - The ruled precedence order now reads (corner > storeys > frontage band), RR-0877, in place of "(storeys > corner > frontage band)".
  - The rule column carries a set's dimensions, and scenario_key carries the option and its roof form. A concept for pitched needs one set per scenario key.
  - The caller passes storeys_fit, or storeys_fit_pitched for the pitched key.
  - Styling is not a selector (RR-0877): a chosen concept set may hold several pictures that differ in style, and selectConcepts returns all of them. No style field is stored in this card.
- select.ts:
- Types:
  - ImageSet gains role?: 'main' | 'concept'. An absent role means main, so the 40 existing calls do not change.
  - Any other role value, 'blueprint' included, throws ImageSelectError.
  - ImageFacts gains an optional lot_size_m2?: number | null (so FACTS at :19 and the 40 existing calls need no change).
  - LotEdges holds five numbers.
- Role filter first: each function keeps only its role's sets, then validates and deduplicates within that role (regression#2).
  - A main set and a concept set with the same rule do not throw.
  - Two concept sets with identical rules throw, and so do two concept defaults.
- selectImage(sets, facts, edges, cfg):
  - It uses the main sets and cfg.selectors.
  - The frontage edges stay required as at :39.
  - A main set naming lot_size_band throws "not a selector".
  - Otherwise it is unchanged: the most specific match, else the main default, else null (MF-38 empty state).
- selectConcepts(sets, facts, lotEdges, cfg):
  - It uses the concept sets and cfg.concept_selectors. A concept set naming frontage_band throws.
  - It returns the most specific matching concept set's images in position order (all of them). If nothing matches it returns the concept default set (rule NULL) in position order, and if there is no default it returns [] (regression#7).
- Lazy edges: the lot edges and lot_size_m2 are validated only when a set in the chosen role names lot_size_band. When they are validated, the edges must be five finite numbers rising strictly, and lot_size_m2 must be finite or null; otherwise the call throws.
- A null or unmatched fact never matches (:80), so a less specific set or the default decides. This holds for null lot size, null storeys, and storeys 1 or 4 where only 2 and 3 sets exist.
- Comparisons only (FE-05).
- Boundary rule (F12):
- below edge1 is under_1000;
- at or above edge k and below edge k+1 is the band above edge k;
- at or above edge5 is 5000_plus.
- An exact edge goes to the upper band, the same side as select.ts:26-27. Exactly 185.81 m² is in 2000_3000.
- The values are stored to the cent. A lot just under 1000 sq ft whose area rounds up to 92.90 m² therefore lands in the upper band.
- Lots of exactly 3,000 or 5,000 sq ft sit on edges, so they are in 3000_4000 and 5000_plus.
- Who catches ImageSelectError: task-485 catches it, logs it, and draws the empty state (section 9).

#### 3. Settings group and generated files
- The five keys go in admin group "MaxBLD Report" (the MF-62 and MF-110 precedent; IMG-1 b's band limits are settings, MD:682).
- Each seed row has:
- default as the table above, type number, min 1, max 100000. These bounds are derived, not ruled; code checks that the edges rise strictly.
- no on_invalid, as the 338 settings have none.
- admin.group "MaxBLD Report".
- a description that opens with the sq ft edge (for example "1,000 sq ft edge"), names migration 341, and names task-485 as the reader.
- Until task-485 reads them, the five show the derived badge "not read, scheduled for retirement" (variable-effect.mjs:34). The rules accept this: the gate derives the badge and fails only on a stale file. No list of key names is written to satisfy the scanner (RR-0672).
- This moves:
- GROUP_ORDER (generate-logic-variable-groups.mjs:62, the group at :1300) and its output logic-variable-groups.json;
- logic-variable-effect.json (generate-logic-variable-effect.mjs);
- the control-panel.logic.test.ts key list at :239-251 (a named re-pin);
- the registry (generate-logic-vars-docs.mjs);
- the inventory pair docs/reference/maxbld-report-field-inventory.json and .md (report-fields.mjs --write), in C2 because they read the seed;
- docs/reports/generated/127-surface-registry.md and 127-surface-review-queue.md (generate-surface-registry.mjs), in C3 because they read schema.ts;
- the 29 scorecards, rows 1 and 53, in C2b.

#### 4. Tests first (red at the parent, then green)
- **T-M1** (src/tests/migration-341-media-assets-picture-role.infra.test.ts, which reads file text):
- BEGIN and COMMIT.
- role NOT NULL DEFAULT 'main' with the three-value CHECK.
- concept_asset_id with REFERENCES media_assets(asset_id) ON DELETE RESTRICT, and no SET NULL on it.
- The kind CHECK with blueprint; the pairing, shape and link-only CHECKs.
- The guard function and the BEFORE INSERT OR UPDATE trigger.
- media_assets_blueprint_order; media_assets_report_order dropped and remade under the same name with role.
- The five keys with the values and rounding above, equal to the seed defaults; each seed row has min 1, max 100000, group "MaxBLD Report", no on_invalid, and a description that opens with the sq ft edge and names task-485.
- No CREATE POLICY.
- A comment-only DOWN naming every reversal.
- route.ts: the INSERT at :156 names neither role nor concept_asset_id (F9).
- It compares role and concept_asset_id by name.
- Red at the parent because the file is missing.
- Plants, one per new constraint, each red:
  - the role CHECK without 'blueprint';
  - the pairing CHECK removed;
  - shape position BETWEEN 1 AND 6;
  - shape without position IS NOT NULL;
  - the link-only CHECK removed;
  - the kind CHECK without 'blueprint';
  - the trigger removed;
  - ON DELETE SET NULL on the link;
  - media_assets_blueprint_order removed;
  - the report_order index without role.
- **T-M2** (src/tests/db/media-assets.db.test.ts on the pinned test image; every write inside BEGIN ... ROLLBACK):
- Re-pins in C1:
  - the :67 column list becomes 13 in ordinal order, ending 'role text NO', 'concept_asset_id uuid YES';
  - the :86 regex adds role: (scenario_key, rule, role, "?position"?);
  - arms at :60 goes from 5 to 7;
  - the header names migration 341.
- Case (b) is kept.
- New arm (f), roles and blueprints:
  - an insert without role reads 'main';
  - role 'concept' on an ad_creative is refused, and so is role 'blueprint' on a report_image;
  - rule NULL at two positions is accepted, rule NULL twice at one position is refused, and main and concept at one position are accepted;
  - a blueprint row linked to a concept is accepted;
  - a blueprint linked to a main picture, an ad_creative, a blueprint or itself is refused;
  - positions 1 to 5 are accepted; a sixth is refused at position 6 (CHECK) and at a taken position (index);
  - a blueprint with NULL position is refused;
  - a blueprint with a scenario_key is refused;
  - deleting a linked concept is refused (23503);
  - changing a linked concept's role to 'main' is refused.
- New arm (g), the route's insert: an insert with route.ts:156's exact column list reads back role 'main' and concept_asset_id NULL.
- **T-S** (src/tests/surfaces/report-image-select.logic.test.ts):
- Pins:
  - :32 is re-pinned to [corner, storeys, frontage_band]; cases b and c are re-pinned (b: corner beats storeys beats frontage; c second expectation: {corner, frontage_band} beats {storeys}, expect 'cf'); the :31 title and the test and select.ts header comments follow the new order;
  - :33 is re-pinned to deferred [design_group, income_band, style];
  - a new pin: concept_selectors ids are [corner, storeys, lot_size_band] (RR-0877);
  - :48 is kept, plus a new bands.lot_size check (six ids, five key names);
  - the :18-19 EDGES and FACTS are unchanged, and a new LOT_EDGES holds the five seed values.
- Resolvers: the :35-46 loop extends to concept_selectors and to member_pitched. The storeys member resolves to catalogue:storeys_fit and member_pitched to catalogue:storeys_fit_pitched through the RS-1 resolvers.
- Edges: each edge one cent below, at and above it (92.89, 92.90, 92.91, … 464.51, 464.52, 464.53).
- Roles:
  - main and concept sets with the same rule do not throw;
  - two identical concept rules throw, and so do two concept defaults;
  - a role 'blueprint' set throws;
  - selectImage never returns a concept.
- Lists: a main set naming lot_size_band throws, and a concept set naming frontage_band throws.
- selectConcepts:
  - corner beats storeys beats lot_size_band (RR-0877);
  - it returns all of a set's pictures in position order (several pictures differing in style);
  - it falls back to the concept default, else [].
- Null and unmatched: storeys null, 1 and 4; null lot_size_m2.
- Lazy edges: with no lot_size_band set, undefined lot edges do not throw; with one, edges out of order, non-finite or only four throw.
- Plants throw: a style rule ("deferred"), a third role value.
- **Regression** (src/tests/surfaces/report-image-select.regression.test.ts, new; F11):
- one main image per option at its lowest position, with concept sets present;
- a concept is never returned as the main picture;
- a blueprint-role set is never returned (it throws).
- **Property** (src/tests/property/report-image-lot-band.property.test.ts, new; F12), using fast-check over finite lots ≥ 0 and strictly rising edges:
- every lot falls in exactly one of the six bands (partition);
- a larger lot never falls in a lower band (monotonicity).
- **Kept green:**
- media-contract (no contract change);
- the admin-media infra and security tests;
- src-sql-ledger (no src SQL changes);
- control-panel after the re-pin;
- logic-var-admin-declarations;
- surface-registry.infra after C3;
- validate-migrations and sql:lint (sqlfluff) on 341.

#### 5. Commits and parts
- **C0:** prereg-MF-124-1.json and panel MF-124.json, alone with the card. The lane writes no queue line; that is the orchestrator's (section 6).
- C0 checks the chk3 component globs for the three new test files and adds a ledger row for each that matches.
- The orchestrator writes the dated task-485 note on the board in the commit that posts this plan (lane practice 1).
- **C1:** T-M1, T-M2 (re-pins and arms), T-S, the regression test and the property test, red.
- **C2:**
- the migration, report-images.json, select.ts and the seed;
- the groups generator and its json, the effect json, the control-panel re-pin, the registry and the inventory pair;
- the Spec 126 §11a.7 dated note (at most 600 characters), placed after the notes of task-345 and task-503;
- rule-lists-by-kind.md (rule-lists.mjs page --write), regenerated after task-345 has merged (F16).
- validate-migrations and sql:lint are named and green on this commit.
- **C2b:** the 29 scorecards, rows 1 and 53 only (two lines per file). Each is made with `node scripts/analysis/step-validate.mjs --step=<slug> --fast --write` after the effect json exists (the task-507 form, dbb72f266). Row 1 moves from 322 to 323 migrations; row 53's unread count moves by five.
- **C3** (after the test-stack rehearsal):
- schema.ts and relations.ts gain media_assets only (13 columns and its FKs), hand-followed from the rehearsal introspect;
- the two 127 surface files are regenerated;
- `npm run typecheck` runs on the commit.
- Then the station, the output review (the lens set scripts/hooks/check-lane-close.mjs:20-22 enforces, and a separate grounder), the GO, and the close.

#### 6. The job (~/Buildo-scratch/dbjobs/MF124-341; the MF51-335 _common form, built with _gen/build.zsh)
Steps:
1. **Orchestrator:** the plan review. It claims ids/mig-341 and MF-124. In one queue commit it writes the MF-124 row naming migration 341 and sets "Next free id" to MF-127, above every claimed id (F14). At the task-503 fold the larger value wins.
2. Launch only once the order in Dependencies is met.
3. **Lane:** C0 to C2b. It builds the job folder: j341.zsh with its pins and their sources, the blocks, RUN.md and BLOCKS.sha256.
 - j341.zsh sets GENSCHEMA=1 and EXPECT_SCHEMA="media_assets role concept_asset_id".
4. **Orchestrator:**
 - makes ~/Buildo-wt-dbj-341, detached at the C2b commit;
 - runs the re-run-safety seat (IDEMPOTENCY-LENS.md);
 - runs rehearse.zsh on the test stack with the real hooks; it introspects schema.ts and checks that the diff adds the EXPECT_SCHEMA names, then writes REHEARSAL.pass once, last;
 - keeps the rehearsal introspect of media_assets.
5. **Lane:** C3, then the station, the output review and the grounder.
6. **Operator** (present, readers stopped) types: `export JOB_TARGET=dev GO='OPERATOR-GO MF124-341' && zsh -f ~/Buildo-scratch/dbjobs/MF124-341/blocks/c1.zsh && … c2 … c3 … c4`
7. **Orchestrator** reads dev/PASS.txt. **Lane:** the close records, then the fold.
8. From launch to the fold the lane stays unfolded. No push runs meanwhile (Spec 137 §7.5).

Blocks:
- **c1** (no writes):
- the token and JOB_TARGET (no default), and the rehearsal gate;
- the pinned clean tree and the 341 blob sha;
- the host is loopback;
- 300 and 301 present, 341 absent;
- media_assets has exactly the 11 baseline names in order (asset_id, kind, path, mime, bytes, alt, scenario_key, position, rule, uploaded_by, created_at);
- the kind CHECK name is read from pg_constraint;
- the row count is printed and recorded;
- the five keys are absent;
- the suite and database locks are taken;
- a copy of the schema_migrations ledger;
- a fingerprint of media_assets: asset_id-keyed rows and the index definition.
- **c2:** migrate.js --only=341 --dry-run, then --only=341 (seconds).
- **c3** (no writes):
- a pinned literal 13-column listing (the 11 names, then role text NOT NULL DEFAULT 'main', then concept_asset_id uuid NULL);
- the four new CHECKs and the kind CHECK with blueprint;
- the FK with ON DELETE RESTRICT;
- the trigger;
- media_assets_report_order with role in its key, and media_assets_blueprint_order;
- one policy;
- it prints the rows before and after, which must be equal, the count reading role 'main' (equal to the rows), and 0 concept rows, 0 blueprint rows and 0 links;
- the five keys and their values;
- the ledger checksum equals the pinned sha;
- the column set equals C3's schema.ts listing. A mismatch is a job stop and a new round, never a quiet fix commit.
- No storage figure: that would be a new block feature, and no ruling covers it.
- **c4:** writes PASS.txt and releases the locks.
- **r-release:** used before any write.
- **r-restore:**
- It refuses if any row has role 'concept' or 'blueprint', kind 'blueprint', or a link.
- Otherwise it runs the DOWN reversals of section 1. Deleting the five settings rows also removes any value the operator edited; the block says so.
- The fingerprint is compared with c1's by asset_id. Rows inserted after c1 are left in place and listed.

MB119-GO2 steps that do not apply: p0, the compute poll, VACUUM FULL, the census, golden 25, lot 173273, the moves, and VERIFY_FAIL=keep.

#### 7. Size (×1.3 to ×1.8 on the hand-written part)

| Item | Characters |
|---|---|
| prereg and panel | 8,500 GUESS |
| T-M1 | 7,000 GUESS |
| T-M2 | 5,500 GUESS |
| T-S | 6,000 GUESS |
| regression and property tests | 3,000 GUESS |
| the migration | 6,500 GUESS |
| report-images.json | 2,000 GUESS |
| select.ts | 4,000 GUESS |
| the seed, 5 keys | 4,000 GUESS |
| the registry | 2,000 GUESS |
| groups, effect and control-panel | 1,700 GUESS |
| inventory pair | 1,000 GUESS |
| the Spec note and the rule-lists page | 1,800 GUESS |
| schema.ts and relations.ts | 2,500 GUESS |
| the two 127 surface files | 2,500 GUESS |
| Hand-written total | about 58,000 raw GUESS, so 75,000 to 104,000 |
| The 29 scorecards, rows 1 and 53 | about 55,000 MEASURED (task-507 dbb72f266 moved the same two rows: 54,799, RR-0858) |
| **Total** | **about 130,000 to 159,000 GUESS** |

- Part 1 is C0 to C2 and part 2 is C2b and C3.
- The upper end of part 1 is over 80,000 (Spec 137:209). If the measured size is over, stop and ask once.

#### 8. Storage (estimate, Options 1 and 2 only)
- **Database:** two columns, four CHECKs, one trigger, one new index, one rebuilt index, five settings rows. Negligible (GUESS).
- **Bucket:**
- 12 main files; about 84 to 96 files in all (grounder F15 figure, GUESS);
- at up to 263 KB each (v2's measurement of check/r13/png, not re-measured here), about 25 MB at most.
- **Not stored here:** the picture tuner's camera values, the frame, the 5b and 6b pictures, and renovation pictures.

#### 9. Not built here: task-485 hand-offs (the orchestrator also records them in a dated task-485 note, F10)
- Before the first blueprint row: the contract kinds and path template, KindSchema, MediaKind (contract.ts:15), list.ts (:79), the F08 descriptors and the census.
- The route's duplicate check gains AND role (route.ts:138). It is deliberately left alone here.
- The delete route deletes a concept's blueprints before the concept (ON DELETE RESTRICT).
- The style source, and a stored style field if one is ever needed (RR-0877 styling).
- Catching ImageSelectError, logging it, and drawing the empty state.
- The retired or unowned task-125 and task-126 items: irregular lots, through lots, lot shape, the side image and the summary photo.
- Also not built: the frame, the side picture, the admin upload, scenario keys for Options 3 to 8, and suite and renovation storeys.

#### Known traps
1: applies, section 5: the control-panel key list moves once in C2 and the scorecard rows 1 and 53 once in C2b; the db test pins at :60, :67 and :86 and the selector pin at :33 move once in C1, and :32 and cases b and c move once in C1 and :48 is kept.
2: applies, the Files line names each generated output, and section 3 names its generator: the scorecards (step-validate), the registry (generate-logic-vars-docs), the groups json (generate-logic-variable-groups), the effect json (generate-logic-variable-effect), the inventory pair (report-fields.mjs), the two 127 surface files (generate-surface-registry.mjs), and the rule-lists page (rule-lists.mjs page).
3: applies, every commit message names the queue row and the rulings in words.
4: applies, section 0: every cite is read at ad881c008. There is no line cite into report-page.json, Spec 126 or the McFrontend queue file, which running task-503 changes.
5: not applicable, this card adds or removes no page-table key, response fixture, golden or landing-sample fill; B4 stays.
6: applies, section 5 C0: the chk3 component globs are checked for the migration-341, regression and property test files, and a ledger row is added for each that matches.
7: applies, section 4: pins found by grep are the selector :32, :33 and :48 and cases b and c (:58-67), the db test :60, :67 and :86, the control-panel key list, scorecard rows 1 and 53, and the surface-registry byte test.
8: applies, section 2: storeys reads the field rows storeys_fit or storeys_fit_pitched (layer3-catalogue.json:286, :376) of parcel_maxbld_scenarios, which hold values on dev after task-496 GO-2. Corner and lot size come from parcels columns, and the band edges from logic_variables after 341 on dev. Nothing reads them until task-485.
9: not applicable, no capture runs in this card; every generated file is rewritten by its named generator listed in section 3.
10: applies, the Files line is set once in the Description.
11: applies, section 6: REHEARSAL.pass and dev/PASS.txt are each written once, last.
12: not applicable, there is no page or admin form change in this card, so no 375px or tablet layout moves.
13: not applicable, no placeholder copy is written: an empty choice returns null or [] and task-485 draws MF-38's empty state; the admin unread badge is derived by the gate (variable-effect.mjs:34).
14: applies, carried in: OPT RECORDS 3 (339 becomes 341, the file list), R5 answered by RR-0732, the storage half of dead task-125. Not built: section 9.

Acceptance:
- What the operator reads in dev/PASS.txt of MF124-341:
- media_assets with role (default main) and concept_asset_id;
- the row count before and after, every earlier row reading "main", and 0 concept rows, 0 blueprint rows and 0 links;
- the five band settings: 92.90 (1,000 sq ft), 185.81 (2,000 sq ft), 278.71 (3,000 sq ft), 371.61 (4,000 sq ft) and 464.52 (5,000 sq ft).
- What the lane reports from the tests:
- The db test refuses a blueprint row whose target is a main picture, and accepts one on a concept. It refuses a sixth blueprint and refuses deleting a concept that has blueprints.
- The chooser test picks main pictures by corner, then fitted storeys, and concepts by corner, then storeys, then lot-size band (RR-0877), at every band edge, and returns all of a chosen concept set's pictures in position order. It refuses "style" and a blueprint role.
- Today's upload route still inserts a picture, and it reads "main".
- schema.ts lists media_assets as both the rehearsal introspect and dev c3 report it.
- The report page is unchanged.

Questions: none for the operator: Q1 is answered by RR-0877. Later, only the operator's typed GO (RR-0709) and, if the measured size is over the bound, one size ruling.

Plan review round 1: 72 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-502/GROUNDER-PLAN.md; triage docs/reports/reviews/task-502/TRIAGE-PLAN.md
plan-compliance-inc-1#1 HIGH folded media_assets has exa
plan-compliance-inc-1#2 MED folded a member_pitched cat
plan-compliance-inc-1#3 MED folded A separate concept l
plan-compliance-inc-1#4 MED folded Any other role value
plan-compliance-inc-1#5 MED folded A mismatch is a job
plan-compliance-inc-1#6 MED folded route.ts: the INSERT
plan-compliance-ms-1#1 HIGH folded a pinned literal 13-
plan-compliance-ms-1#2 MED folded the most specific ma
plan-compliance-ms-1#3 MED folded rule NULL at two pos
plan-compliance-plan-protocol#1 HIGH folded the :67 column list
plan-compliance-plan-protocol#2 MED folded an insert with route
plan-compliance-step-132#1 HIGH folded dev c3 then confirms
plan-compliance-step-132#2 MED folded No frontage selector
plan-compliance-step-132#3 MED folded Sets are filtered by
plan-compliance-step-132#4 MED folded Today's upload route
plan-compliance-surface-136#1 MED folded A concept for pitche
plan-compliance-surface-136#4 MED folded New arm (g), the rou
plan-engineering-eng-all#4 MED folded src/tests/surfaces/r
plan-error-paths#3 HIGH folded The function media_a
plan-error-paths#4 MED folded Who catches ImageSel
plan-error-paths#5 MED folded A null or unmatched
plan-security#1 MED folded a role 'blueprint' s
plan-ux#1 MED folded a description that o
plan-ux#2 MED folded The delete route del
plan-ux#3 MED folded corner beats storeys
plan-ux#4 MED folded storeys null, 1 and
integration#1 HIGH folded the 11 names, then r
integration#2 HIGH folded docs/reports/generat
integration#3 HIGH folded the inventory pair d
integration#4 MED folded Until task-485 reads
integration#5 MED folded arms at :60 goes fro
integration#6 MED folded above every claimed
integration#7 MED folded j341.zsh sets GENSCH
integration#8 MED folded Before the first blu
integration#9 MED folded ImageFacts gains an
reality-check#1 HIGH folded NEW.concept_asset_id
reality-check#2 HIGH folded CONSTRAINT media_ass
reality-check#3 MED folded The caller passes st
reality-check#4 MED folded so a less specific s
reality-check#5 MED folded ending 'role text NO
reality-check#6 MED folded the picture tuner's
reality-check#7 MED folded at or above edge k a
reality-check#9 MED folded it prints the rows b
regression#1 HIGH folded list.ts (:79), the F
regression#2 HIGH folded each function keeps
regression#3 MED folded The route's duplicat
regression#4 MED folded refuses changing a c
regression#5 MED folded the :86 regex adds r
regression#6 MED folded It uses the concept
regression#7 MED folded falls back to the co
regression#10 MED folded The retired or unown

## Implementation Notes
2026-12-06 TKT-1 audit: 339 is taken (ids/mig-339, task-508); 340 is planned by task-507; this card's number is claimed at plan stage (341 or later).

DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-502-v2 posted. The operator asked for planning of the next queued cards and whether this card waits for his picture tuner sets (RR-0868, asked). The planner's first hand-back was checked by a read-only grounder before anything went to the operator (RR-0359): it ruled that planning proceeds now, that nothing in this card waits on the sets, zero operator questions, and cut the plan to what the rulings name (frame column, side role and the admin upload half struck; the upload half is task-485's); ten defects folded in v2 (~/Buildo-scratch/lanes-20261207/mcrecords502/grounder-planner-check.txt and planner-handback-v2b.txt). Queue id MF-124 (MF-121 and MF-122 are claimed; MF-123 is task-188's). Planning only: this card launches after task-345 folds (RR-0863).

DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-502-v3 posted, the fold of plan review round 1. The plan grounder Plover-Rule-P502 ruled 87 findings (69 confirmed, 3 conflict, 15 rejected; docs/reports/reviews/task-502/GROUNDER-PLAN.md). The planner folded them (F1 to F16) with the operator's rulings RR-0873, RR-0874 (three kinds of picture; none to five blueprints per concept) and RR-0877 (concepts by corner lot, then storeys, then lot size, then styling); the grounder's fold check step 1 passed all 72 folds with twelve sentence edits, applied (~/Buildo-scratch/lanes-20261207/mcrecords502/grounder-foldcheck-step1.txt, planner-handback-v3b.txt). Planning only: no build commit before the push (RR-0762 D2); this card launches after task-345 folds.

2026-12-07 taken on the board at lane launch (lane mcrecords502, worktree /Users/brettpreston_macmini/Buildo-wt-mcrecords502, branch wf2/mcrecords502), RR-0240

2026-12-07 commit 0 (lane mcrecords502): prereg-MF-124-1.json (round 254, claimed in ~/Buildo-scratch/ids/round-254 by mkdir; every CoA total copied by script from prereg-MB-119-2.json, round 252) and panel record MF-124.json, alone with this card, before any frontend path moves. chk3 component globs: the three new test files are tests (isTest) and the migration is no client component, so no ledger row is owed (chk3-nothing-new.mjs:23).

2026-12-07 C1 tests written first (plan section 4): T-M1 migration-341 text test with ten plants, T-M2 db test re-pins (13 columns, index with role, arms 7) and arms (f) and (g), T-S selector re-pins (main order corner, storeys, frontage_band; deferred adds style) and the concept, role, band-edge and lazy-edge cases, the regression test and the lot-band property test. Red is proven by refused commit attempts with only the tests and this card staged (docs/reports/lanes/2026-12-07/mcrecords502/red-*.out).

2026-12-07 C2 (build): red proven first by two refused commit attempts, tests and card only staged: red-a.out (the migration-341 text test refused at its assertions, 5 of 6 failing, the db test skipped with no DB harness in the related run) and red-b.out (the selector, regression and property tests refused at typecheck: selectConcepts, lotBandOf and ImageSet.role did not exist). The code lands here with the tests: migration 341 (written, not applied), report-images.json, select.ts, five seed rows (MaxBLD Report), the groups generator and json, the effect json (five not-read badges, derived), the control-panel re-pin, the registry, the inventory pair, the Spec 126 11a.7 dated note. rule-lists-by-kind.md regenerated with no change. Deviation: scripts/steps/_schema/programme-items.json, refreshed by the groups generator (its ADMIN-1 evidence key count), is left as at HEAD: it is not on the Files line and the 340 precedent b10aeffc1 did not move it. sqlfluff is not installed on this host, so sql:lint is owed to the station; validate-migrations.sh and check-migration-down-comments.sh pass.

2026-12-07 C2b: the 29 step scorecards regenerated, each alone with step-validate --step=<slug> --fast --write (no database), the task-507 form dbb72f266: every file moved two lines and no other (numstat 2/2): row 1, migrations count 322 -> 323 with migration 341, and registry row 53, VARIABLE-EFFECT, 25 -> 30 not read, from the five derived badges of the lot-size edges. No report hand-edited. green-c2.out holds the C2 hook tail (76 passed, 7 skipped: the db test without the harness). The DB job constants j341.zsh, snap341.sql and restore341.sql are in the lane folder (job/), for the orchestrator to place in _gen.

2026-12-07 C3 (after the third test-stack rehearsal of MF124-341: c1, c2, c3, introspect, step-validate --staged, gate --ci and the restore passed; the live-DB leg ran 11 of 13, arms (f) and (g) failed with invalid input syntax for type json at the inTxn profiles upsert; red evidence ~/Buildo-scratch/dbjobs/MF124-341/teststack/hooks-dbtests.log 657-690). Cause: arm (c) asUser(null) leaves request.jwt.claims as '' on the pooled connection after its rollback (a custom setting keeps its empty value), and the upsert that sets is_admin fires the migration 226 trigger prevent_is_admin_self_escalation, which casts current_setting('request.jwt.claims', true)::json; arms (a) to (c) ran before any claim was set, arm (d) returns early under BUILDO_TEST_DB_NO_STORAGE=1, so (f) is the first inTxn after (c). Fix: inTxn sets request.jwt.claims to '{}' locally before the inserts, the D-33 form of admin-placements.db.test.ts:50 (also parcel-user-inputs.db.test.ts:38 and user-tracked-lots.db.test.ts:36). The live-DB arms are UNVERIFIED until the next rehearsal (no DB in a lane). schema.ts and relations.ts hand-follow media_assets only from the rehearsal introspect (the MF51-335 precedent bd4cfbad8): the 44-line mediaAssets block verbatim after parcels, its relations block (self-link, usersInAuth) without offers: many(offers) since offers is not in this file, the many(mediaAssets) line on usersInAuth and the import; both MANUAL PATCH blocks kept; typecheck clean. The two 127 surface files regenerated: media_assets is now an existing table (55 existing, 21 net-new).

Stage 5 (2026-12-07), after rehearsal 4 of job MF124-341 PASSED on the test stack at b8ccecc2a (blocks digest 2bdb76e9b126; c1, c2, c3 PASS, introspect rc=0, step-validate --staged rc=0, gate --ci rc=0, live-DB tests 13 of 13 with arms (f) and (g) green for the first time, r-restore rc=0). Review material for the output grounder:
- OPEN ITEM OP-LABELS (lane finding, for the grounder to rule; schema.ts NOT changed, since a code change moves the job pin and voids the rehearsal). The hand check grep of teststack/schema.diff printed 4, not 0: lines 913-916 are the two media_assets index lines (src/lib/db/generated/schema.ts:1075 and :1076), which differ between the committed block (copied verbatim from the rehearsal 3 introspect) and the rehearsal 4 introspect ONLY in the .op() operator-class labels. Facts: (1) cause, drizzle-kit 0.31.10 node_modules/drizzle-kit/bin.cjs:17988-18017: the index query joins pg_opclass ON opc.oid = ANY(i.indclass), so every column row is paired with every opclass of the index, and DISTINCT ON (t.relname, ic.relname, k.i) with no ORDER BY keeps an arbitrary one; a multi-column index gets a label drawn from its own opclass set, not the one of its column. Committed: conceptAssetId int4_ops, position uuid_ops (swapped); scenarioKey, rule, role int4_ops. Rehearsal 4: conceptAssetId int4_ops, position int4_ops; scenarioKey, rule, role jsonb_ops. True opclasses (the column types at schema.ts:1063-1072): uuid_ops, int4_ops; text_ops, jsonb_ops, text_ops, int4_ops. Neither introspect is right. (2) With every .op("...") stripped the mediaAssets block is byte-equal in all three copies (committed, introspect-r3, rehearsal 4 hooks tree; sha256 prefix 18bc59c02f0ec754); raw prefixes 7eb7ecedf4af60b2 (committed = r3) and 649085e8407b6c5f (r4). (3) Between the two introspects of the same database the whole schema.ts differs only on those two lines (diff of introspect-r3/schema.ts and the hooks tree schema.ts: 4 changed lines), so other tables drew the same labels both times. (4) The same mislabel is already in the committed file on other tables: 23 multi-column index lines carry a label that does not fit the column type (e.g. schema.ts:442, :444, :2204, :3287). (5) Nothing reads the labels: drizzle-kit is used only as introspect (package.json:18 db:generate), never generate or push; the two schema.ts parsers read only the column object (scripts/violations/generate-surface-registry.mjs:131-153, scripts/analysis/bylaw/code-link.mjs:82-89); src-sql-ledger lists the file as never executed by the app (scripts/analysis/src-sql-ledger.mjs:71); the database side of the indexes is proven by the c3 POST indexes check, which deparses them from pg_indexes, and it passed in rehearsals 3 and 4. (6) Precedent: BL-MCAPP269 out-code-review-p9#3 (a timestamptz_ops label on a uuid column) was REJECTED by its grounder as the introspect own form, no SQL derived from it, overwritten by the next db:generate. Lane recommendation: keep the committed block as is (verbatim hand-follow of one introspect, as bd4cfbad8 did), with this note; a re-copy only draws another arbitrary label set and voids the rehearsal; a hand correction to the true opclasses departs from the verbatim hand-follow. The hand check after a GENSCHEMA=1 rehearsal compares the block with the .op labels stripped.
- Re-run-safety seat addendum 3 (~/Buildo-scratch/dbjobs/MF124-341/IDEMPOTENCY-LENS-ADDENDUM-3.md), its findings: LOW 1, the lane stage-4 wording called EXPECT_SCHEMA='' the j338/j339 form, but those jobs set GENSCHEMA=0; j341 keeps GENSCHEMA=1 (the introspect runs, schema.diff exists for the hand check), a form no earlier job used; the job.zsh comment should say it differs from j338/j339. LOW 2, arms (f) and (g) had never passed: closed by rehearsal 4 (13 of 13). The hand check is not recorded in REHEARSAL.pass (process gap, not a block defect). The earlier LOWs stand unchanged (signal windows c1.zsh:34-38 and SIGKILL, the non-atomic ledger window, rehearse.zsh fail exits leaving the stack post-341), all in shared blocks this lane may not change.

## References
- docs/reports/reviews/task-502/GROUNDER-PLAN.md
- docs/reports/reviews/task-502/TRIAGE-PLAN.md
- docs/reports/reviews/task-502/seat-integration-1.md
- docs/reports/reviews/task-502/seat-reality-check-1.md
- docs/reports/reviews/task-502/seat-regression-1.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

## Documents
- (none)

## Decisions in force (titles; the ones this task names carry the operator's words)
- RR-0005 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0087 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0315 Plan: go on sections A and B; tasks added to Increment 1B
- RR-0316 Plan: close check folded as built
- RR-0317 Plan: review enforcement only
- RR-0318 Plan: section E accepted
- RR-0319 C2 failed compute: error screen with Try again, not counted
- RR-0320 C3 legal line at the bottom of the phone search page
- RR-0321 D13 semi page buttons 48 px is the operator ruling
- RR-0322 C5 engine numbers to every paying user at once
- RR-0323 D1 freshness compare left until stored records exist
- RR-0324 Semi page cache write accepted as built
- RR-0088 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0325 Phone keeps its 3 retries (reading)
- RR-0326 Web search legal line at the bottom (reading)
- RR-0327 Page structure to table-driven pages: the five items go ahead
- RR-0328 The app is not in use, in development
- RR-0329 Task 370 dropped from Increment 1B (reading of the answer)
- RR-0330 Six-row table as put, including task-348 answered (reading)
- RR-0331 Report meter stays in the lookup route
- RR-0332 A McFix task may file under the McFrontend row that built what it fixes
- RR-0333 A task is not complete until it works
- RR-0334 Five reviewer-input items agreed, existing mechanisms first
- RR-0092 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0335 Rule 3 two-commit close for lane build and fix tasks
- RR-0336 Items 0 to 8 approved for task-399 and task-375
- RR-0337 Two binding checks added to the existing tasks, full panel on them
- RR-0338 Low-priority findings go to a review pile; Reality-Check and Integration on the additions
- RR-0339 Hardening rounds are warranted and bounded
- RR-0340 Four uncovered parts of the six steps go into the plans, with a second pass
- RR-0341 Loading screen gives up after 60 seconds
- RR-0342 Regression and Reality-Check seats in the lane protocol, by their written triggers
- RR-0343 Compliance documents on a task are labelled as compliance
- RR-0344 Reviews re-run; BUILT needs an output review; seats on plans
- RR-0099 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0345 Pre-launch steps by hand for task-375 then scripted
- RR-0346 The lane fixes and closes a grounder verifies the orchestrator routes
- RR-0347 Reality-Check runs when it cannot be told that no figure changes
- RR-0348 The tool-having seats run on the plan only
- RR-0349 Starting shape compliance on plan and output
- RR-0350 Build authorized tonight open questions grounded and taken as approved
- RR-0351 The cross-read adversary pass is not needed
- RR-0352 Design gaps 1 and 2 resolved now, the plan reviewed first
- RR-0353 The 29 scorecards are resolved the right way
- RR-0354 The spec wording on the cross-read adversary is changed
- RR-0136 Operator: start Increment 1·A
- RR-0355 Scorecard plan agreed, push as soon as possible, gaps in parallel
- RR-0356 A plan for the output review of the built tasks, with a grounded recommendation
- RR-0357 GO for the scorecards, given in the chat before the rehearsal
- RR-0358 The scorecard rehearsal is waived if it gives no benefit
- RR-0359 Nothing is folded before the grounder has ruled — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
- RR-0360 CLAUDE.md loses the cross check; the wording 'stays available on request' is approved
- RR-0361 Built tasks: ground the old findings and include them in a new pass; plan not approved
- RR-0362 GO on the queue row for migration 334 so the push can be retried
- RR-0363 The protocol shape: rules for the reviewer; plan review, grounding, fold, build, output review, grounding, fold; no review of paperwork
- RR-0364 Medium and low findings recorded not fixed; paperwork tasks get a grounder check, no review
- RR-0137 Operator: completeness, holistic and per-increment optimisation
- RR-0365 Cut the task-423 plan to the five adjustments; panel review, ground, present with tasks ready
- RR-0366 The tasks of the task-423 plan are pre-approved; output reviews limited to something reasonable
- RR-0367 Paperwork yes; plan findings ruled once yes; fix-only re-review held; important medium findings are fixed
- RR-0368 Go on step 1 of the rules sections: the check plus Spec 137, Spec 08 and the engineering standards
- RR-0369 Output round 1 fixes mediums with highs and criticals; round 2 is highs and criticals only
- RR-0370 Task-419 closing round approved on condition; station option C plus the one line; spec rules sections as later board tasks
- RR-0371 Round caps: two rounds on the plan, then to the operator; three rounds on the output
- RR-0372 Task-423 fix round; per-document form stays the default; joining decided by a three-run measure in task-427
- RR-0373 RR-0372 is withdrawn: the operator did not approve it
- RR-0374 Task-423 fix round approved (step 1); rules sections approved when they arrive (step 2)
- RR-0139 Operator: push 6, re-sort, answer page
- RR-0375 Task-423 closes if it is verified
- RR-0376 Step 2 re-scoped: Spec 137 and Spec 08 left as they are; engineering standards rule list and handbook; a look at what front-end tasks attach beside Spec 136
- RR-0377 RR-0376 is planning only: nothing starts on the step 2 re-scope
- RR-0378 Review-inputs plan approved and running: handbook plus relevant engineering sections; fresh context; rules-checked line; tasks 427 and 425 removed
- RR-0379 Step 1 runs in parallel; handbook rules are added over time
- RR-0380 Plan 431 questions: surface specs dropped once the handbook holds the critical items; engineering sent by parts now; sections 8, 10, 12 to both sides; by-law tasks gain no engineering rules
- RR-0381 Task-433: the lane reviews with a copy of the launch-commit compliance template (grounded fix approved)
- RR-0382 Engineering standards get a dated note: UI library lines superseded by Spec 126 for the front end
- RR-0383 Plan 431 question 3: tasks that edit the surface specs keep those specs attached
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer)
- RR-0140 Operator: faster pushes and GOs asked
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus
- RR-0386 Task-367: gates parked, handbook tests start fresh; landing gates A and B is a later decision with its own card
- RR-0387 McFixReborn: each built task gets its own output review and confirmed findings are fixed by ordinary fix tasks; no new infrastructure; old findings dropped
- RR-0388 McFixReborn waits until the new tests are in place
- RR-0389 The model conflict is resolved by updating the key specs and docs themselves
- RR-0390 task-430 output review size: option A, one larger review message, tried once
- RR-0391 a card to widen the security lens; McFixReborn next once these close
- RR-0392 one push for all four; no other infrastructure beyond this
- RR-0393 McFixReborn next, continued after tasks 424 and 386
- RR-0394 security lens option A: API routes and library code
- RR-0141 Operator: Q-LT-1
- RR-0395 one small task adds the missing handbook lines before task-439 lands
- RR-0396 the handbook task adds the R-22 line only; no seam sentence on fe.49
- RR-0397 chain more pushes together: fewer, larger pushes
- RR-0398 the one-list task writes one Files entry with a star (option A)
- RR-0399 rule fe.36 is marked partly in the rule look
- RR-0400 R-22 only was not a limit; what is best governs
- RR-0401 investigate the typed 10 percent circulation text on the houseplex option
- RR-0402 circulation text: option A, drop the percent; card opened
- RR-0403 circulation text fix merged into task-442; no separate process for task-447
- RR-0404 planner redirect approved: task-447 planner returns a section for task-442
- RR-0143 Operator answer IMG-1: six lot-size bands
- RR-0405 houseplex size basis wording: the basement, not shared stairs and halls
- RR-0406 McFixReborn label on the tasks that process covers
- RR-0407 next push as soon as possible; does not wait for task-442
- RR-0408 McFixReborn in merged groups by shared files; map validated before anything proceeds
- RR-0409 McFixReborn map: the three hand-written schema files are reviewed; a plan is needed for the oversized files
- RR-0410 McFixReborn map: the script with no rule-list row is not reviewed
- RR-0411 McFixReborn label stays on task 349; merged groups move forward
- RR-0412 task 386 merged into McFixReborn; tasks 442 and 367 run once the push lands
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows
- RR-0414 task 442 re-makes only its three changed lists; five McFixReborn map decisions
- RR-0012 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0144 Operator answer PRG-1: purge rule
- RR-0415 McFixReborn group reviews outside a lane: liked, to be grounded; tasks 442 and 367 to be running
- RR-0416 Operator pre-approves removing lane work folders to free disk space
- RR-0417 FE-51 tab switch may read RULED with its two named owned exceptions
- RR-0418 Rule lists per task are cut down by turning lists off in the table
- RR-0419 The rule-list table edit is approved as one task
- RR-0421 Rule-list decisions 1 to 4: all four recommendations approved
- RR-0420 Review-cost problems join the rule-list plan: plan, ground, then recommend
- RR-0422 Review-cost task: Minimum package, decision 1 stays at a
- RR-0423 Review-cost task: two small fixes added, plan approved, move forward
- RR-0424 Task 448 also corrects the close check's refusal-message sentence
- RR-0145 Operator answer TRK-1: tracked lots refresh
- RR-0425 Push order: 442 and 367 first, task 448 later
- RR-0426 Task 448: stale launch-script comment fixed; by-law pre-registrations unchanged
- RR-0427 DONE record moves for the pushed tasks, as one batch
- RR-0428 The seven pushed tasks stay BUILT; no review for the DONE word
- RR-0429 Dated notes are kept short
- RR-0430 The six unlabelled running tasks join McFixReborn
- RR-0431 McFixReborn: each set of files reviewed once, output only
- RR-0432 McFixReborn: fold the six first; progress in the orchestrator's table
- RR-0433 The six fold as they are; the group review is their one output review
- RR-0434 McFixReborn proceeds as per the status table
- RR-0146 Operator answer PG-1: pushes and GOs
- RR-0435 The orchestrator may do the merge edits and the test fix for the six
- RR-0436 Option 1 confirmed for the remaining folds
- RR-0437 Task 388 left out of the folds; nine paperwork notes approved
- RR-0438 Task 349 D3: the public web report page is wired at launch
- RR-0439 McFixReborn review calls: 120,000 characters; each list reads only its own files
- RR-0440 plan to drop the planning and process lists from reviews
- RR-0441 McFixReborn reading seats: reality check and integration run, code review dropped
- RR-0442 the search opens a lot on an exact match
- RR-0443 report limit: top-up or higher-subscription screen; questions grounded before they reach the operator; partial address = pick from close addresses
- RR-0444 fold the McFixReborn findings
- RR-0147 Operator answer NAME-1
- RR-0445 limit and reactivate screens: mobile first, also on the web, follow the earlier process
- RR-0446 several-lots map stays as built; no-plan page joins the limit-screen task
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks
- RR-0448 the search-fix cards are created as 8 merged tasks
- RR-0450 queue rules and orchestrator note off for code reviews; step handbook for compute only; three questions replace the five principles
- RR-0452 tooling plan approved; the three questions are not added
- RR-0453 Real addresses stay in the task 449 test rows
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work
- RR-0455 Task 452: web waits for switch-on; card split; spring is one card in Increment 1·C
- RR-0456 Semi question page gets a time limit; a zero-second rate limit retries once
- RR-0149 Increment 1·A tooling location
- RR-0457 Output review shape agreed: code review, mechanical checks, one validating grounder; plan to follow
- RR-0458 Output review shape applies to all cards; plan shown against the agreed actions as one small task
- RR-0459 Smaller output review: no error-paths review at output; task created with label ProcessImprovement
- RR-0460 Phone tests local first; inline report it link accepted; proof for new phone tests
- RR-0461 Card 461 clean seat report: run a fresh integration seat
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead
- RR-0463 Task 458 haptic feedback moves to Increment 1C
- RR-0464 Task 460: no separate security review at output; the validating grounder reads the sensitive files
- RR-0465 task 455 (a confidence word per reading) moves to Increment 1·D beside task 76
- RR-0466 task 452 limit screen keeps the notice box, first line emphasised, new wording
- RR-0150 Infra freeze named list
- RR-0467 task 452 line three is wording A; station runs on the fix commit before the review
- RR-0468 task 452 failed-read notice on the limit screen: Something went wrong on our side. Please try again.
- RR-0469 task 452 the limit screen's own code file WallBinding.tsx is confirmed
- RR-0471 iPhone run: free Apple account, phone may reach the Mac on the home Wi-Fi, GO for a read-only test database check
- RR-0472 GO: bring the local test database up to the current migrations
- RR-0473 Yes: install CocoaPods and copy the Google settings file, local only
- RR-0474 External drive left alone; tasks 463, 456 and 454 worked overnight
- RR-0475 answers to the six morning questions
- RR-0476 phone test next; two process questions asked
- RR-0477 phone test now; batching rule adopted — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
- RR-0152 Increment 1·A re-use and drops
- RR-0478 sign-up allow-list entry confirmed (task-456)
- RR-0479 brief lines and the batching line, without the lane process
- RR-0480 phone test: onboarding flag for one test user on the local test database
- RR-0481 phone test: report switch on locally, onboarding flag for the at-limit test user
- RR-0482 phone walk findings: sort, rule, batch into larger cards; fold 454 and seed the test stack
- RR-0483 search box the Google way, Enter wired, a card for the report counter
- RR-0484 dev GO for the six task-454 settings rows
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot
- RR-0486 McFixV2: phone walk fixes go into five existing cards, relabelled; go given
- RR-0487 task-465 search box mock approved
- RR-0154 Work pulling
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split
- RR-0489 search proof reduced to four steps: phone walk, one database read, pointer to passing tests, known gaps list
- RR-0490 load failure: keep the built sentence; animation finishes before a failure shows; no-report screen with the address; give-up time pending a mock
- RR-0491 loading screen endings mock approved, loading line centred
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read)
- RR-0494 loading: a lot with no report shows the no-report screen at once
- RR-0495 search box: the type-more prompt line is dropped; a too-short entry on Enter shows No lot found
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A)
- RR-0504 stay with A: the MaxBLD app stays inside the one project
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A)
- RR-0506 McApp: the phone icon logo joins card 313; card 469 order: build, station, review, grounder, fold, close
- RR-0507 the phone icon is the approved House Mark with the MaxBLD brand name added at the top
- RR-0157 Push 6 R-MD
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508)
- RR-0510 card 313 title is stale; retitled to match RR-0499
- RR-0511 Review process trimmed: plan folds critical and high only; round 2 narrowed; generic plan review off; security on security items
- RR-0512 Fable is added as the planner; Opus stays the writer
- RR-0513 Review-trim plan approved, with suggestions A, B and C added
- RR-0514 Review-trim card 470: piece 2 deferred to task-414; mediums still fixed in the plan; contact files not personal data
- RR-0515 Start Increment 1C (McApp card 1) while the second phone walk findings are sorted
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now
- RR-0586 extra report cost removed; five web page decisions
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0167 Answer ONE-13
- RR-0168 Answer ONE-21
- RR-0169 Answer ONE-22
- RR-0028 open-questions.md:1088
- RR-0170 Answer ONE-35
- RR-0172 Search lot map street name
- RR-0174 Loading screen
- RR-0176 Loading screen
- RR-0178 MB-44 W timing
- RR-0179 Load-failure page
- RR-0180 Web recent-search chips
- RR-0182 Search identification and semi wiring
- RR-0184 Semi question page design
- RR-0186 Inc6 protection window
- RR-0044 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0188 Push 6 recapture
- RR-0190 Enforcement
- RR-0192 Operator oversight scope
- RR-0193 McRecommendations
- RR-0195 Push CHK.5/CHK.3
- RR-0196 Push CHK.5/CHK.3
- RR-0198 Push 6 recapture
- RR-0200 Recommendation tracking tools
- RR-0202 Backlog working board
- RR-0203 Backlog working board
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0205 Backlog home of the plan
- RR-0207 Backlog: use all features, bring content and process over, ensure use
- RR-0208 Gates: assess necessity; Backlog to make the process followed and reviews validated
- RR-0210 McLane is the lane policy name
- RR-0212 Backlog plan v8 scope: loader + three gates
- RR-0214 1·A not replaced; relevancy pass after the move
- RR-0215 Images round 4 directions
- RR-0217 Concept gallery scope
- RR-0219 Backlog plan v8 approved
- 2026-11-18 re-use ruling: drop INFRA.2 guard.mjs and CHK.4 (operator words)
- RR-0080 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- Q-H2 drop the J5 storeys backfill chain (7.7-7.9, 7.23)
- RR-0232 Open decisions: grounding and verified recommendation
- RR-0233 Operator expertise scope
- RR-0235 McLane brief: full context from milestone, reviews and decisions
- RR-0242 One-command lane launch
- RR-0248 Increment 1·A parallel lanes
- RR-0264 Semi page placeholder in 1·B
- RR-0270 Web search footer: once, approved
- RR-0273 Shared footer component
- RR-0271 LOAD.1 drives the report now, ST.P1 split
- RR-0081 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0277 Search fuzzy matching reuses the permit address spec
- RR-0278 Report meter counts on report production only
- RR-0281 No clear-search button (A.11 not required)
- RR-0282 Daylight restyle token substitutions stay as built
- RR-0284 Lot map: two data reads allowed (C.5 footprint, C.7 card line)
- RR-0299 SRCH.C12 support address is a placeholder until launch
- RR-0300 1·B blockers as OPERATOR tasks
- RR-0298 Status changes only by the launch script
- RR-0301 task-341 approved: run tasks 121, 122, 123 now, then LOAD.1, LOAD.2, LOAD.4
- RR-0302 Loose ends task per milestone
- RR-0086 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0303 design-elements file: produce now if not a big job
- RR-0306 task-342 answered: the proof tool does not wait for the design-fit check
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first
- RR-0308 Semi question mock approved (task-319)
- RR-0309 Regenerated semi mock approved (task-319 stage 2)
- RR-0310 A.6 reset date served as a Toronto-time label (task-320)
- RR-0311 A.6 zero reports left still shows the line (task-352 question 1)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3)
- RR-0314 Outside-Toronto notice stays

## Milestone
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 1 adds the detached house core numbers only; cases are the 25 golden cases (origin:.cursor/MCBYLAWS-QUEUE.md:87) "Detached house, core numbers only"
- Increment 2 adds the clause-required refinements only (origin:.cursor/MCBYLAWS-QUEUE.md:88) "Detached house, clause-required refinements only"
- What the customer sees: Option 1 pitched roof and Option 2 flat roof (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3) "Detached house (Option 1 pitched roof, Option 2 flat roof)"
- The shared slice pieces are built once with this first slice (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "the route (MB-44 W), the headline table (MB-38), the text registry, the cost capture, the CoA mechanism, the check"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 1.6: Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a  (~/Buildo-scratch/plan-gen/out/finalplan.json:1363) "Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a "
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

### Specs
- Spec 08 agents (11.8 McIncrement recipe, 11.9 ticket header): origin:docs/specs/00-architecture/08_agents.md (process every increment follows)
- Spec 137 McQueue (status line, rules 1-12): origin:docs/specs/00-architecture/137_mcqueue.md (where each task lives and how its status is kept)
- Spec 122 pipeline step optimization: origin:docs/specs/01-pipeline/122_pipeline_step_optimization.md (step standard (Airtight V3))
- Spec 124 step standard policy and 124a appendix (Airtight V3 register rows): origin:docs/specs/01-pipeline/124_step_standard_policy.md (register rules every step change meets)
- Spec 132 step standard handbook: origin:docs/specs/01-pipeline/132_step_standard_handbook.md (the Airtight V3 handbook)
- Spec 133 by-law handbook: origin:docs/specs/01-pipeline/133_bylaw_handbook.md (by-law step rules)
- PROTOCOL.md research and build protocol: ~/Buildo-scratch/panel-tools/PROTOCOL.md (lenses 1-9, design fit, operating rules)
- PLAN-PROTOCOL.md scenario slices (done-definition, the 9 parts): ~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md (what done means for an increment)
- McSTORAGE-RULINGS.md (ST-1..ST-8): ~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md (storage rulings)
- SCENARIO-SLICES.md (section 0a re-cut, 0c checklist): ~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md (the nine slice parts per scenario)
- MORNING-DECISIONS.md: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (operator rulings, newest at the bottom)
- ONE-SITTING.md (open questions, numbered): ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md (every open ruling)
- Spec 78 optimal lot configuration: origin:docs/specs/01-pipeline/78_optimal_lot_configuration.md (building-type rules and report fields)
- Spec 131 lot configuration policy (LC rules): origin:docs/specs/01-pipeline/131_lot_configuration_policy.md (CoA and renovation status rules)
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)
- McFrontend phase1 open-questions.md (report rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md (dated report rulings)
- REPORT-LAYOUT-BRIEF-v4.md (superseded where CHANGES.md differs): ~/Buildo-scratch/mcfrontend/fields/REPORT-LAYOUT-BRIEF-v4.md (B-sections per element)
- MF-83 plan (Daylight colour ruling D-1): ~/Buildo-scratch/mcfrontend/MF-83/plan.md (colour entry and condition at line 219)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- Daylight B Report Colours: https://claude.ai/artifact/N91HBpVkcX24DRcCMNVX4p (report colour keys)
- Fixed Image Candidates: https://claude.ai/artifact/RyQ7nMKmMXtdkzerixu8gQ (fixed option pictures)
- inc-plan/1-2 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/SITTING.md (the increment plan reviewed under the protocol)
- mcbylaws inc2 open-questions: ~/Buildo-scratch/mcbylaws/inc2/open-questions.md (increment 2 decisions)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 2 adds the main-wall share caps only (2026-11-03, Q1 option a); street-side yard and front-yard averaging were already in (origin:.cursor/MCBYLAWS-QUEUE.md:88) "increment 2 adds the main-wall share caps (x.40.10(2)) only"
- Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- Can you build bigger shows Not yet evaluated until MB-38/MB-44; no feeding of the legacy variance model (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1124) "numbers wait for MB-38/MB-44"
- Status word where no row is stored: Not yet estimated; never 0 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- FSI cap line stays in See details (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1145) "FSI cap line stays in See details"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"
- Open question 12 (ONE-SITTING.md): Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:22) "Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with"
- Open question 13 (ONE-SITTING.md): Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:23) "Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- Page parts shared by all scenarios (header, summary, About this lot, lot-size box, See details rows) are in the same record (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:700) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0028 undated: Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- RR-0044 2026-11-18: Search pages come first in the plan, before increment 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "the search pages should be even before the increment 1"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0165 2026-11-18: MB-44: T now, per-increment checks now, W built after J9 in increment 8, with the three dated notes (RESOLVE R10, R11, R12), as recommended (ONE-5 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-5 "y""
- RR-0167 2026-11-18: Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number (1.1) (ONE-13 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-13 a"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0178 2026-11-18: MB-44: T now, per-increment checks now, and the customer read module W (1.3) built NOW in Increment 1 (not after J9 in increment 8), because McStorage policy v2 computes at the search pick (MD:704). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
- RR-0190 2026-11-18: Lane launches need an authorized plan for any repo worktree they write; every register row is marked operator words or orchestrator reading and only operator words feed reviews as rulings; orchestrator replies that recommend or name a ruling must cite file:line, an RR id or UNVERIFIED (enforced by hooks). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:813) "close the gap.  fix teh register"
- RR-0192 2026-11-18: Questions come to the operator only on database structure, the frontend, the user experience and storage; everything else is decided under the six-criteria rule, reviewed and logged as a McRecommendation card for audit. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:819) "I dont provide oversight on questions beyond the databse strcuture, the frontend the user experience and storage"
- RR-0193 2026-11-18: McRecommendations: every recommendation is a card in the repo decision log with customer / UX / space / DB-logic framing, options, rulings (operator words only), sources, research kept separate from the recommendation status (judgment only, reviewed, proven), five principles, what it serves, computed confidence and outcome. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:817) "the recommendation should be framed with an explanation that speaks to what I know"
- RR-0202 2026-11-18: The increment plan moves into the repo queue rows (Spec 137); the Backlog board generated from them is the working board, showing per task its increment, decisions and research (review/run) IDs. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:837) "I need to be able to see the board and the categories and the decisions and the research ids for each"
- RR-0203 2026-11-18: The move of the increment plan into the repo queues is done by a committed generator with --check, from a committed raw snapshot; nothing hand-copied. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:839) "use a generator"
- RR-0205 2026-11-18: The increment plan lives in Backlog.md in the repo (milestones = increments, assignees = lanes, priority/ordinal, dependencies, decision and research refs per task); the operator organises on the board; queue rows stay and are linked by id; loaded once by an import script. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:843) "yes of course"
- RR-0207 2026-11-19: Backlog: every feature is used; each increment's objectives, rulings, citations and storage objectives move over; the existing process (handbooks, Spec 08) is carried over; process documents are updated; the move is structured so the system is actually used. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:847) "Make sure opus actually uses the system"
- RR-0208 2026-11-19: The board data exists in the artifact and the procedures in Spec 08; the failure is scratch work, made-up responses and wrong reviewer context; hence the gates and full Backlog use. Each new gate is assessed as necessary or not, with how to do it right. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:848) "determine if the new gates etc are necessary and how to do this right"
- RR-0210 2026-11-19: The lane policy is named McLane in the Spec 08 and Spec 137 dated notes of the Backlog-home plan; McDecision is not adopted. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:852) "Let's stick with McLane for a name."
- RR-0212 2026-11-19: The Backlog-home plan is the loader plus the three enforcement pieces, with Backlog's own browser as the board; the v7 board job, mirror synchroniser, import verifier and structural gate are dropped (simple, no scope creep). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:867) "we needd the loader and the three gates"
- RR-0215 2026-11-19: Images round 4: sets A and D only; every option and the corner/through lot variants; basement seen through the land; one rotation, one plane thickness, one palette across sets and options. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "Set A and Set D were the best overall"
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)

### Documents
- Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md#L34) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L109-L109 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#1

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0359 Nothing is folded before the grounder has ruled (names RR-0359) — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
- RR-0477 phone test now; batching rule adopted (names RR-0477) — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)

## Prior reviews and lane reports
### task-502 (this task)
- docs/reports/reviews/task-502/FINDINGS-PLAN.md
- docs/reports/reviews/task-502/FOLD-CHECK.md
- docs/reports/reviews/task-502/GROUNDER-PLAN.md
- docs/reports/reviews/task-502/TRIAGE-PLAN.md
- docs/reports/reviews/task-502/seat-integration-1.md
- docs/reports/reviews/task-502/seat-reality-check-1.md
- docs/reports/reviews/task-502/seat-regression-1.md
### task-484 (dependency)
- docs/reports/reviews/task-484/FINDINGS-PLAN.md
- docs/reports/reviews/task-484/FOLD-CHECK.md
- docs/reports/reviews/task-484/GROUNDER-PLAN.md
- docs/reports/reviews/task-484/TRIAGE-PLAN.md
- docs/reports/reviews/task-484/seat-integration-1.md
- docs/reports/reviews/task-484/seat-reality-check-1.md
- docs/reports/reviews/task-484/seat-regression-1.md
- docs/reports/lanes/2026-12-01/mcauth476/REPORT.md (lane report naming task-484)
- docs/reports/lanes/2026-12-01/mcreport484/REPORT.md (lane report naming task-484)

## Dependencies
- task-484 McReport card 1: the report shell (header, summary, About this lot, option card frame, footer, not-yet-available states, the heart on the option) · status: BUILT
  final summary: Review round 1: 7 fixed, 0 task, 0 ruling, 5 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261201/mcreport484/grounder-r1/GROUNDER.md (round 1 as ruled, outputs at 407af8040); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261201/mcreport484/grounder-r1/TRIAGE.md

out-code-review-p4#1 MED fixed 37a98fa

Review round 2: 4 fixed, 1 task, 0 ruling, 9 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261201/mcreport484/grounder-r2/GROUNDER.md (round 2 as ruled, outputs at 98142aac6); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261201/mcreport484/grounder-r2/TRIAGE.md

out-code-review-p3#2 MED fixed f1f6e68

Review round 3: 1 fixed, 1 task, 0 ruling, 6 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-01/mcreport484/GROUNDER.md; triage docs/reports/lanes/2026-12-01/mcreport484/TRIAGE.md

Closing summary (2026-12-02, lane mcreport484, session 16). What landed: commit 0 0181cc35d (MF-106/MF-107 rows, prereg, panel); commit 1 795bc0810 (shell dated notes); commit 2 ded8f47f9 (address and lot facts declared); commit 3 265e79167 (page table and projection: eight option frames, Not yet available, Most space); commit 4 d574dd410 (PATCH /api/parcels/tracked favourite write path, Tracked Lots row shows it); commit 5 884ce675b (the heart on each option frame, phone and web) with station fixes e549652e2, 72ec9fa89, 5546f81d8; footer date 8bfca734b with 22579e62d; Option 8 name bc0f6a0b3 (RR-0674, RR-0676). Review: round 1 (42 findings, grounder Cedar-Rule-H9) fixes 237292361 and 37a98fa65; round 2 (40 findings, grounder Alder-Rule-J7) fixes c4d1813df and f1f6e6862; round 3 (34 findings, grounder Birch-Rule-K3, 8 confirmed, no MED) test-only fix f4f5949ab, no round 4 (test-only skip; STATION.pass of f4f5949ab committed). Follow-up card task-489 (out-code-review-p6#1: the MB-44 web mount maps the empty favourite to null). Owed: the six OPERATOR QUESTIONS above (defaults built); the MF-106 queue Status line, which the orchestrator moves on the board at the fold; AC #2 stays open until the live web mount of the heart (MB-44 / MF-44) - the phone writes the favourite today.
