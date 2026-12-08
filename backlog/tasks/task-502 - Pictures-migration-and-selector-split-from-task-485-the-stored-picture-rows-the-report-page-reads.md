---
id: TASK-502
title: >-
  Pictures migration and selector (split from task-485): the stored picture rows
  the report page reads
status: BUILT
assignee:
  - '@lane-mcrecords502'
created_date: '2026-12-03T21:21:00Z'
updated_date: '2026-12-08T02:19:00Z'
labels:
  - LANE-RECORDS
  - McFrontend
  - R03
milestone: m-3
dependencies:
  - TASK-484
references:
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
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-07/mcrecords502/REPORT.md
  - docs/reports/lanes/2026-12-07/mcrecords502/GROUNDER.md
  - docs/reports/lanes/2026-12-07/mcrecords502/TRIAGE.md
priority: high
type: build
ordinal: 3990
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 What the operator reads in dev/PASS.txt of MF124-341:
- [x] #2 media_assets with role (default main) and concept_asset_id;
- [x] #3 the row count before and after, every earlier row reading "main", and 0 concept rows, 0 blueprint rows and 0 links;
- [x] #4 the five band settings: 92.90 (1,000 sq ft), 185.81 (2,000 sq ft), 278.71 (3,000 sq ft), 371.61 (4,000 sq ft) and 464.52 (5,000 sq ft).
- [x] #5 What the lane reports from the tests:
- [x] #6 The db test refuses a blueprint row whose target is a main picture, and accepts one on a concept. It refuses a sixth blueprint and refuses deleting a concept that has blueprints.
- [x] #7 The chooser test picks main pictures by corner, then fitted storeys, and concepts by corner, then storeys, then lot-size band (RR-0877), at every band edge, and returns all of a chosen concept set's pictures in position order. It refuses "style" and a blueprint role.
- [x] #8 Today's upload route still inserts a picture, and it reads "main".
- [x] #9 schema.ts lists media_assets as both the rehearsal introspect and dev c3 report it.
- [x] #10 The report page is unchanged.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-502-v3 (task-502, lane mcrecords502)
Planner, read-only, 2026-12-07, board ad881c008. Every cite was re-read at this head. Nothing was run against any database. This plan folds the plan grounder's ruling (Plover-Rule-P502, F1 to F16 and points (a) to (h)) and the operator's RR-0877, which answers Q1.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

## 0. Facts this plan rests on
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

## 1. The migration (341_media_assets_picture_role_blueprint.sql)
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

## 2. The chooser (report-images.json, select.ts)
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

## 3. Settings group and generated files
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

## 4. Tests first (red at the parent, then green)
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

## 5. Commits and parts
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

## 6. The job (~/Buildo-scratch/dbjobs/MF124-341; the MF51-335 _common form, built with _gen/build.zsh)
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

## 7. Size (×1.3 to ×1.8 on the hand-written part)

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

## 8. Storage (estimate, Options 1 and 2 only)
- **Database:** two columns, four CHECKs, one trigger, one new index, one rebuilt index, five settings rows. Negligible (GUESS).
- **Bucket:**
- 12 main files; about 84 to 96 files in all (grounder F15 figure, GUESS);
- at up to 263 KB each (v2's measurement of check/r13/png, not re-measured here), about 25 MB at most.
- **Not stored here:** the picture tuner's camera values, the frame, the 5b and 6b pictures, and renovation pictures.

## 9. Not built here: task-485 hand-offs (the orchestrator also records them in a dated task-485 note, F10)
- Before the first blueprint row: the contract kinds and path template, KindSchema, MediaKind (contract.ts:15), list.ts (:79), the F08 descriptors and the census.
- The route's duplicate check gains AND role (route.ts:138). It is deliberately left alone here.
- The delete route deletes a concept's blueprints before the concept (ON DELETE RESTRICT).
- The style source, and a stored style field if one is ever needed (RR-0877 styling).
- Catching ImageSelectError, logging it, and drawing the empty state.
- The retired or unowned task-125 and task-126 items: irregular lots, through lots, lot shape, the side image and the summary photo.
- Also not built: the frame, the side picture, the admin upload, scenario keys for Options 3 to 8, and suite and renovation storeys.

## Known traps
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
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

2026-12-07 stage 6 (records only, no code change): the separate output grounder Sonnet-Rule-O502 ruled round 1 at 5d3386af0: 3 CONFIRMED, all LOW (out-code-review-p1#3 wontfix, p1#4 wontfix, p2#1 pile), 5 REJECTED (both MED rejected); no fix, so the job pin b8ccecc2a, rehearsal 4 and the job digest stand and no round 2 is owed. GROUNDER.md placed byte for byte (sha256 98af094d73d6...), TRIAGE.md holds the three outcome lines. The six deviations, all ACCEPT: (1) the media_assets index op-class labels drawn by the introspect are kept as committed; (2) relations.ts leaves out offers: many(offers), as bd4cfbad8 did; (3) programme-items.json stays at HEAD; (4) sql:lint was owed by the plan and not run: sqlfluff is absent on this host and no hook, station leg, close check or rehearsal gate runs it, so it blocks neither the dev run nor the close; the plan sentence 'validate-migrations and sql:lint are named and green on this commit.' (section 5 C2) is not met for sql:lint and the fold says so; that 341 passes sqlfluff is unverified; (5) the Spec 126 11a.7 note order is settled at the fold (the task-345 and task-503 notes are not on this tip; plan sentence 'placed after the notes of task-345 and task-503'); (6) EXPECT_SCHEMA empty with GENSCHEMA=1 is kept. Wording correction from re-run-safety seat addendum 3, recorded here: the job comment's 'j338/j339 form' is wrong in that those jobs set GENSCHEMA=0 while this job keeps 1; the job comment is left unedited, since an edit moves the blocks digest and voids rehearsal 4. The close waits for the dev run (dev/PASS.txt) on the operator's own typed GO.

2026-12-08 dated note (lane mcrecords502, the close; operator ruling RR-0920 (c), ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4751-4752): the operator, verbatim, "yes to both and dev Go for picutres and yes picture card concept carousel and see blueprint can move to a new card - ensure it runs right after and is labeled with the right lane and priority". Part (c) is his go-ahead for the dev run of job MF124-341; he then ran the job himself, in his own terminal, with his own typed GO, and wrote "command ran". The lane did not touch the dev database (no query, no connection).

2026-12-08 dated note (lane mcrecords502, the dev run evidence, read only): ~/Buildo-scratch/dbjobs/MF124-341/dev/job.log (sha256 69a61214cfcefb8dd3b497b3a9dad5cead7cca82b90b5a69ee0992b6b2b6db09). c1 PASS (preconditions: 300 and 301 present, 341 unapplied, the 11 baseline columns, the kind CHECK name, report_order_300, one policy; locks taken; copies media 0, ledger 317); c2 PASS (migrate.js --only=341: dry run, then "341_media_assets_picture_role_blueprint.sql applied", OK 46 ms, mig_recorded 1); c3 PASS, every POST check equal to its pinned want: cols (13: the 11, then role:text:NO:'main'::text, concept_asset_id:uuid:YES), col_count 13, the five CHECKs, the FK ON DELETE RESTRICT, the trigger, both indexes, one policy, every_row_main true, concept_rows 0, blueprint_rows 0, links 0, band_edges 92.90 (1,000 sq ft), 185.81 (2,000 sq ft), 278.71 (3,000 sq ft), 371.61 (4,000 sq ft), 464.52 (5,000 sq ft), json_null 5, mig_checksum_is_pin 53fbbcfe..., seedcheck 5/5; the line "media_assets rows before 0, after 0 (equal); every row reads main; 0 concept rows, 0 blueprint rows, 0 links; other rows unchanged (snap fields 5-11 equal)"; c4 released SUITE.lock and the dblock. dev media_assets holds 0 rows, so "every earlier row reads main" holds on no rows. There is NO dev/PASS.txt: no block writes one (the plan's "c4: writes PASS.txt" was not built; c4 releases the locks only, as the output grounder noted). What stands in for it: job.log and c1-copy-counts.txt, c1-snap.out, c2-mig-dry.out, c2-mig.out, c3-snap.out in the same dev folder. Acceptance 1 (the PASS.txt heading) is left unticked for that reason; 2, 3, 4 and 9 are ticked on job.log. Acceptance 9: the dev c3 cols line equals the 13 columns of schema.ts:1060-1073 in order, type, nullability and default (the index op-class labels are the accepted deviation 1).

2026-12-08 dated note (lane mcrecords502, deviations carried to the close, both accepted by the output grounder Sonnet-Rule-O502): (1) sql:lint was not run. The plan sentence "validate-migrations and sql:lint are named and green on this commit." (section 5, C2) is not met for sql:lint: sqlfluff is absent on this host and no hook, station leg, close check or rehearsal gate runs it. validate-migrations.sh and check-migration-down-comments.sh passed; 341 applied cleanly on the test stack four times and on dev once; that 341 passes sqlfluff is unverified. (2) Note order: the Spec 126 11a.7 dated note of this card sits after the task-267 note, the last 11a.7 note on this tip; the plan sentence "placed after the notes of task-345 and task-503" is settled at the fold, since those notes are not on this tip.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Landed on wf2/mcrecords502: 8cf4a2655 C0 (prereg-MF-124-1, round 254; panel MF-124.json); 43ce2f204 C2 (migration 341, report-images.json, select.ts with the role filter and selectConcepts, five lot-size band settings, the generated groups, effect, registry and inventory files, the Spec 126 11a.7 note, five tests; red-a.out and red-b.out before it); ee37b9e96 C2b (29 scorecards, rows 1 and 53); b8ccecc2a C3 (media_assets into schema.ts and relations.ts from the rehearsal introspect, the two 127 surface files, the db test inTxn claim fix); 170869f6a and 5d3386af0 output review round 1 records (code-review lens, two parts, 8 findings); dd3178217 GROUNDER.md, TRIAGE.md and the six deviation rulings. Every commit through the real hooks (GATE OK, POLICY CHECKS OK). Station PASS on b8ccecc2a; only records changed after it. Job MF124-341: rehearsal 4 PASSED on the test stack at b8ccecc2a (c1 to c3, introspect, step-validate --staged, gate --ci, live-DB tests 13 of 13 with arms f and g, r-restore); the dev run on the operator's own typed GO (RR-0920 (c)) passed c1, c2, c3 and released its locks (dev/job.log sha256 69a61214cfce). Grounder Sonnet-Rule-O502 (separate): 3 CONFIRMED (all LOW), 5 REJECTED, the six deviations accepted; outcomes check: 3 ids. Acceptance 2 to 10 ticked: 2, 3, 4 and 9 on dev/job.log; 5 to 8 on the db test (rehearsal 4) and the selector, regression and property tests (C2 hook, station); 10 no page path in the range, select.ts imported by tests only. DoD 1 plan section 0; 2 and 3 the red files and hook tails; 4 station PASS and rehearsal 4; 5 RR-0920 and the earlier rulings in the notes; 7 these shas. OPEN: acceptance 1, dev/PASS.txt does not exist (no block writes it; job.log and the dev folder files stand in); sql:lint not run (sqlfluff absent); the Spec 126 note order at the fold; DoD 9 (the card names no principles line); DoD 6 (the MF-124 queue row) left to the orchestrator on the board. Not folded.

Review round 1: 0 fixed, 0 task, 0 ruling, 2 wontfix, 1 pile; grounder docs/reports/lanes/2026-12-07/mcrecords502/GROUNDER.md; triage docs/reports/lanes/2026-12-07/mcrecords502/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
