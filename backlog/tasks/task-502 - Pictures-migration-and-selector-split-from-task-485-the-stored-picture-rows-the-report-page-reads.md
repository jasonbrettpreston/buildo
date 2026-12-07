---
id: TASK-502
title: >-
  Pictures migration and selector (split from task-485): the stored picture rows
  the report page reads
status: LATER
assignee: []
created_date: '2026-12-03T21:21:00Z'
updated_date: '2026-12-07T16:57:00Z'
labels:
  - LANE-RECORDS
  - McFrontend
  - R03
milestone: m-3
dependencies:
  - TASK-484
priority: high
type: build
ordinal: 3990
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the picture rows the report page will read. The picture table (media_assets, migration 300, applied on dev 2026-11-10) gains:
- a role, main or concept;
- a blueprint link that only a concept may carry.

The picture chooser reads the fitted storeys and the six lot-size bands, so task-485 becomes page work only.

type: build

What a person sees:
- Nothing on the report page changes with this card; task-485 draws the pictures.
- The operator sees dev/PASS.txt of job MF124-341. It shows:
  - media_assets with role and blueprint link;
  - every existing picture reading "main";
  - the five lot-size band settings with his values.

Scope:
1. Migration 341 makes these changes to media_assets:
   - role: text, NOT NULL, DEFAULT 'main', CHECK in ('main','concept'). Every existing row, and every insert by today's upload route (route.ts:156 names no role), reads 'main'.
   - A check that only report_image rows may have role 'concept'.
   - blueprint_asset_id: uuid NULL, REFERENCES media_assets(asset_id) ON DELETE SET NULL. A CHECK allows it only on role 'concept' (RR-0632).
   - The kind CHECK widens to 'blueprint'. This kind is derived, not named by a ruling: it is the target row of the named link. Blueprints stay out of picture selection, because the selection index and the chooser read kind 'report_image' only.
   - The unique index media_assets_report_order is dropped and remade under the same name on (scenario_key, rule, role, position) NULLS NOT DISTINCT WHERE kind = 'report_image'.
   - Five logic_variables rows hold the lot-size band edges (IMG-1 b).
   - RLS is unchanged: one admin-select policy.
2. The chooser (report-images.json, select.ts):
   - The storeys member becomes catalogue:storeys_fit, the fitted storeys. This is a field id row of parcel_maxbld_scenarios, not a column. The caller passes the fitted storeys of the option's own roof form: storeys_fit, or storeys_fit_pitched for the pitched key.
   - A new selector, lot_size_band (member parcels:lot_size_sqm), comes after frontage_band.
   - "style" joins the deferred list and is refused until a source exists.
   - selectImage gains a role filter and keeps MF-38's one main image per option.
   - A new pure selectConcepts returns a chosen concept set's pictures in position order.
3. schema.ts and relations.ts gain media_assets, hand-followed for that table only. The source is the test-stack introspect after the rehearsal; dev c3 then confirms the same column set after the GO.
4. A test-stack rehearsal with the job and the real hooks, then dev only on the operator's own typed GO.

Not in scope:
- The report page (task-485).
- The admin upload changes, which are task-485's "a place to load them" (task-485:29): route.ts, list.ts, the F08 descriptors, the admin tests and the census.
- The witness catalogue recapture (task-485, with its own SQL).
- Scenario keys beyond the two Option 1 and 2 keys of row-presentation.json; each arrives with its option's card.
- A frame column.
- A side picture.
- The picture files themselves: production and upload are task-485's, from dead task-126's text.
- Production.

The storage half of task-125's text is carried from a card labelled dead (task-125 :12-17, board edit 7c8ef50b9).

Dependencies:
- TASK-484 (BUILT).
- Order, not card edges: after task-496's GO-2, the task-503 fold and the push (RR-0762 D2, RR-0856 1 B), then after task-345 (RR-0863).
- task-485 waits on this card.
- This card does not wait for the operator's remaining tuner sets (RR-0868).

Element ids delivered: none on the page. This card supplies data for B4, GAL and BP; task-485 delivers them.

Files: backlog/tasks/task-502 - Pictures-migration-and-selector-split-from-task-485-the-stored-picture-rows-the-report-page-reads.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-124-1.json, docs/reports/panels/MF-124.json, .cursor/MCFRONTEND-QUEUE.md, migrations/341_media_assets_picture_role_blueprint.sql, src/tests/migration-341-media-assets-picture-role.infra.test.ts, src/tests/db/media-assets.db.test.ts, scripts/surfaces/_schema/report-images.json, src/lib/surfaces/report-images/select.ts, src/tests/surfaces/report-image-select.logic.test.ts, scripts/seeds/logic_variables.json, docs/reference/logic-variables-registry.md, scripts/generate-logic-variable-groups.mjs, src/features/admin-controls/generated/logic-variable-groups.json, src/features/admin-controls/generated/logic-variable-effect.json, src/tests/control-panel.logic.test.ts, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/reports/generated/rule-lists-by-kind.md, src/lib/db/generated/schema.ts, src/lib/db/generated/relations.ts, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0628 (:3218): "the main images should reflect the typ of lot but also the size of the main building for the fitted structure - 2 stories vs 3 stories etc."
- RR-0652 (b) (:3336): "we also need a place to load these for specific - ie detached house - pitched roof, stories,  small lot size, corner lot, style - 4 dimensions (these are the concepts and then some of them may have linked blueprints."
- RR-0654 item 5 (:3344): "5. yes" (concept image dimensions roof form, storeys, lot-size band, corner, plus style; reading at :3345).
- IMG-1 b (:738): "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+".
- RR-0632 (:3235): "the see blueprints are only for the concept drawings in the main image."
- RR-0477 (:2496): "Keep anything with a database step or its own operator question on its own card."
- RR-0731 (:3786): "all tasks should have lane labels".
- RR-0732 (:3792): "yes yes (RR-0693)".
- RR-0709 (:3654): the database run on the operator's own typed GO.
- RR-0868 (:4601): "I need two more hours to finish the picture tuner images but can the planning begine for TASK 502 or should it wait until they are all selected". This was asked, not ruled. The grounder ruled that planning proceeds now: nothing in this card waits on the sets.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 dev/PASS.txt of MF124-341 shows:
- [ ] #2 - media_assets with role (default main) and blueprint_asset_id;
- [ ] #3 - every earlier row reading "main" and 0 links;
- [ ] #4 - the five band settings 92.90, 185.81, 278.71, 371.61 and 464.52.
- [ ] #5 The db test refuses a blueprint link on a main picture and accepts one on a concept.
- [ ] #6 The chooser test:
- [ ] #7 - picks main pictures by fitted storeys and corner;
- [ ] #8 - picks concepts by lot-size band at every edge;
- [ ] #9 - refuses "style".
- [ ] #10 Today's upload route still inserts a picture, and it reads "main".
- [ ] #11 schema.ts lists media_assets as dev's c3 reports it.
- [ ] #12 The report page is unchanged.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [ ] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [ ] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-502-v2 (task-502, lane mcrecords502)
Planner, read-only, 2026-12-07, board 09f9783ec. Every cite was re-read at this head. Nothing was run against any database.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

## 0. Facts this plan rests on
- media_assets:
  - It is created by migration 300:20-34, applied on dev 2026-11-10 (MF-37 note).
  - It is in docs/reports/witness/_catalog.json:982-994 with 11 columns.
  - It is absent from schema.ts, whose last change is bd4cfbad8.
- The upload route never writes rule: the INSERT is at route.ts:156, and the duplicate check at :138 reads `rule IS NULL`.
- The chooser is select.ts. It is pure and not wired. Today's members are in report-images.json:4-15; the pins are in the test at :32 and :48.
- Migration numbers 339 and 340 are taken; 341 is free (~/Buildo-scratch/ids). The scorecards print "migrations count=322"; 341 moves it to 323.
- MF ids MF-120, MF-121 and MF-122 hold owner files in ~/Buildo-scratch/ids, and MF-123 is promised to task-188. The queue file's "next free" line (.cursor/MCFRONTEND-QUEUE.md:5) is behind. This card takes MF-124, claimed by the orchestrator before launch.
- Settings rules:
  - Every seed key needs an admin declaration (logic-var-admin-declarations.logic.test.ts :7-12).
  - A grouped key must be pinned in GROUP_ORDER (generate-logic-variable-groups.mjs :1395, :1405; run with --check at .husky/pre-commit:28).
  - The 340 precedent b10aeffc1 moved the groups json, the effect json and the control-panel pin.

## 1. The migration (341_media_assets_picture_role_blueprint.sql)
- Header: the Spec links and rulings, and "written, not applied here; the operator's typed GO applies it".
- Statements:
  - ALTER TABLE media_assets ADD COLUMN role text NOT NULL DEFAULT 'main' CHECK (role IN ('main','concept')).
  - CONSTRAINT media_assets_concept_report_only CHECK (role = 'main' OR kind = 'report_image').
  - ADD COLUMN blueprint_asset_id uuid NULL REFERENCES media_assets(asset_id) ON DELETE SET NULL.
  - CONSTRAINT media_assets_blueprint_concept_only CHECK (blueprint_asset_id IS NULL OR role = 'concept').
  - The kind CHECK is dropped and remade with ('report_image','ad_creative','blueprint').
  - DROP INDEX media_assets_report_order, then CREATE UNIQUE INDEX media_assets_report_order ON media_assets (scenario_key, rule, role, position) NULLS NOT DISTINCT WHERE kind = 'report_image'. The name is kept, so the F08 descriptor text (:7) still holds.
- Five rows are inserted into logic_variables, ON CONFLICT DO NOTHING (the 301 and 338 form):

| Key | Value (m²) | Edge (sq ft) |
|---|---|---|
| report_image_lot_size_edge1_m2 | 92.90 | 1000 |
| report_image_lot_size_edge2_m2 | 185.81 | 2000 |
| report_image_lot_size_edge3_m2 | 278.71 | 3000 |
| report_image_lot_size_edge4_m2 | 371.61 | 4000 |
| report_image_lot_size_edge5_m2 | 464.52 | 5000 |

  Rounding: sq ft × 0.09290304, rounded half-up to 2 decimals, the scale of parcels.lot_size_sqm numeric(12,2).
- The DOWN block is commented (manual), in the 300 form.

## 2. The chooser (report-images.json, select.ts)
- Selectors keep one member each, as today:
  - storeys → catalogue:storeys_fit;
  - corner → parcels:is_corner_lot;
  - frontage_band → parcels:frontage_m (unchanged);
  - lot_size_band → parcels:lot_size_sqm.
- The $comment says the caller supplies the fitted storeys of the option's roof form: storeys_fit, or storeys_fit_pitched for detached_house/pitched. Both are catalogue-fields rows (:542, :1425). This keeps the test's single kind:ref split at :35-46.
- Precedence: storeys > corner > frontage_band > lot_size_band. Placing lot_size_band last is a choice: no ruling orders it, and the order of the first three is kept.
- bands.lot_size: ids under_1000, 1000_2000, 2000_3000, 3000_4000, 4000_5000 and 5000_plus, with the five key names above.
- Edge rule, the same as select.ts:24-29:
  - below edge1 is under_1000;
  - at or above edge k and below edge k+1 is band k+1;
  - at or above edge5 is 5000_plus.
  - Exactly 2000 sq ft (185.81 m²) is in 2000_3000.
- deferred becomes ["design_group","income_band","style"]. No equality with design_group is claimed.
- select.ts:
  - ImageSet gains role.
  - selectImage(sets, facts, edges, cfg) gains a role filter, default 'main'.
  - A new pure selectConcepts(...) returns the most specific matching concept set's images in position order, or [].
  - ImageFacts gains lot_size_m2.
  - The lot-size edges are injected and must be five finite numbers rising strictly, or the call throws.
  - Comparisons only (FE-05).

## 3. Settings group
- The five keys go in admin group "MaxBLD Report". This follows the MF-62 and MF-110 precedent for report settings shown in the existing Admin Control Panel; IMG-1 b's band limits are settings (MD:682).
- This moves:
  - GROUP_ORDER in scripts/generate-logic-variable-groups.mjs and its output logic-variable-groups.json;
  - logic-variable-effect.json (generate-logic-variable-effect.mjs);
  - the control-panel.logic.test.ts key list (a named re-pin);
  - the registry (generate-logic-vars-docs.mjs).

## 4. Tests first (red at the parent, then green)
- **T-M1** (migration-341 infra test, reads the file text):
  - role NOT NULL DEFAULT 'main' with the two-value CHECK;
  - the concept-only and blueprint-concept-only CHECKs;
  - the FK ON DELETE SET NULL;
  - the kind CHECK with blueprint;
  - the index dropped and remade under the same name with role;
  - the five keys with the values and rounding above;
  - no CREATE POLICY;
  - the seed holds the five keys with group "MaxBLD Report".
  - Red at the parent because the file is missing. Plants, each red: an index without role; a third role.
- **T-M2** (media-assets.db.test.ts on the pinned test image):
  - an insert without role reads 'main';
  - a concept with a blueprint is accepted;
  - a blueprint link on a main picture is refused;
  - role 'concept' on an ad_creative is refused;
  - the same (scenario_key, rule, role, position) twice is refused;
  - main and concept at the same position are accepted;
  - deleting the blueprint row sets the link to NULL.
- **T-S** (report-image-select test):
  - :32 is re-pinned to [storeys, corner, frontage_band, lot_size_band] and deferred [design_group, income_band, style];
  - :48 is kept, plus a new bands.lot_size check;
  - each edge is tested one cent below, at and above it (92.89, 92.90, … 464.52);
  - role filter: a concept never comes back from selectImage;
  - selectConcepts returns position order, or [] when nothing matches;
  - plants throw: a style rule, a third role, edges out of order;
  - the storeys member resolves to catalogue:storeys_fit through the RS-1 resolvers.
- **Kept green:** media-contract (no contract change), the admin-media infra and security tests, src-sql-ledger (no src SQL changes), control-panel after the re-pin, and logic-var-admin-declarations.

## 5. Commits and parts
- **C0:** prereg-MF-124-1.json and panel MF-124.json, alone with the card and the queue status line.
- **C1:** T-M1, T-M2 and T-S, red.
- **C2:**
  - the migration, report-images.json, select.ts and the seed;
  - the groups generator and its json, the effect json, the control-panel re-pin and the registry;
  - the Spec 126 §11a.7 dated note (at most 600 characters) and rule-lists-by-kind.md (rule-lists.mjs page --write);
  - the 29 scorecards, row 1 only, each made with `node scripts/analysis/step-validate.mjs --step=<slug> --fast --write`, as in task-508.
- **C3** (after the test-stack rehearsal): schema.ts and relations.ts gain media_assets only (14 columns and its FKs), hand-followed from the test-stack introspect. Dev c3 checks the same column set after the GO.
- Then the station, the output review (the code lens and a separate grounder), the GO, and the close.

## 6. The job (~/Buildo-scratch/dbjobs/MF124-341; the MF51-335 _common form, built with _gen/build.zsh)
Steps:
1. **Orchestrator:** the plan review. It claims ids/mig-341 and MF-124 and writes the MF-124 queue row naming migration 341 (mcbylaws-id-ledger :101-108).
2. Launch only once the order in Dependencies is met.
3. **Lane:** C0 to C2. It builds the job folder: j341.zsh with its pins and their sources, the blocks, RUN.md and BLOCKS.sha256.
4. **Orchestrator:**
   - makes ~/Buildo-wt-dbj-341, detached at the C2 commit;
   - runs the re-run-safety seat (IDEMPOTENCY-LENS.md);
   - runs rehearse.zsh on the test stack with the real hooks, which writes REHEARSAL.pass once, last;
   - takes a read-only introspect of media_assets on the test stack.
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
  - media_assets has exactly its 11 columns; the row count is recorded; the five keys are absent;
  - the suite lock and the database lock are taken;
  - a copy of the schema_migrations ledger;
  - a fingerprint of media_assets (rows and the index definition).
- **c2:** migrate.js --only=341 --dry-run, then --only=341 (seconds).
- **c3** (no writes):
  - 14 columns; role NOT NULL DEFAULT 'main';
  - the CHECKs; kind includes blueprint; the FK;
  - media_assets_report_order with role in its key;
  - one policy;
  - the row count equals c1's, every row reads role 'main', and there are 0 blueprint links;
  - the five keys and their values;
  - the ledger checksum equals the pinned sha;
  - the column set equals C3's schema.ts listing.
  - No storage figure: that would be a new block feature, and no ruling covers it.
- **c4:** writes PASS.txt and releases the locks.
- **r-release:** used before any write.
- **r-restore:**
  - refuses if any row has role 'concept', a blueprint link or kind 'blueprint';
  - otherwise drops the two columns and constraints, restores the 300 kind CHECK and index, and deletes the five settings rows and the ledger row;
  - the fingerprint must equal c1's.

MB119-GO2 steps that do not apply: p0, the compute poll, VACUUM FULL, the census, golden 25, lot 173273, the moves, and VERIFY_FAIL=keep.

## 7. Size (estimate; ×1.3 to ×1.8 on the hand-written part)

| Item | Characters |
|---|---|
| prereg and panel | 8,500 |
| T-M1 | 5,000 |
| T-M2 | 3,000 |
| T-S | 4,500 |
| the migration | 4,500 |
| report-images.json | 1,500 |
| select.ts | 2,500 |
| the seed, 5 keys | 3,500 |
| the registry | 2,000 |
| groups, effect and control-panel | 1,700 |
| the Spec note and rule-lists page | 1,000 |
| the queue row | 800 |
| schema.ts and relations.ts | 2,500 |
| Hand-written total | about 41,000 raw, so 53,000 to 74,000 |
| The 29 scorecards (task-507 measured 54,799, RR-0858) | about 55,000 |
| **Total** | **about 108,000 to 129,000** |

- Part 1 is the hand-written diff and part 2 is the 29 scorecards; each is under 80,000.
- If the measured size is over, stop and ask once (Spec 137:209).

## 8. Storage (estimate, Options 1 and 2 only)
- **Database:** two columns, one index and five settings rows. Negligible.
- **Bucket:**
  - main pictures: 2 options × storeys 2 to 4 × interior and corner = 12 files, or 24 if the phone and desktop pictures differ (RR-0831, unruled);
  - up to 36 concepts (3 × 6 bands × 2) and up to 36 blueprints;
  - at most about 100 files at up to 263 KB each (check/r13/png ranges from 4.8 KB to 263 KB), so about 26 MB at most.

## Known traps
1: applies, section 5: the control-panel key list and the 29 scorecard row 1 each move once, in C2; the selector pins at :32 and :48 are re-pinned in C1 only.
2: applies, the Files line names each generated output and its generator: the scorecards (step-validate), the registry (generate-logic-vars-docs), the groups json (generate-logic-variable-groups), the effect json (generate-logic-variable-effect), the rule-lists page (rule-lists.mjs page).
3: applies, every commit message names queue rows (MF-124) and rulings in words.
4: applies, section 0: every cite read at 09f9783ec; there is no line cite into report-page.json, which running task-503 changes.
5: not applicable, this card adds or removes no page-table key, response fixture, golden or landing-sample fill; B4 stays.
6: applies, C0 checks the chk3 component globs for the new migration-341 test file and adds its ledger row if one matches.
7: applies, section 4: pins found by grep (report-image-select :32 and :48, the control-panel key list, media-assets T5, the 29 scorecards); the id ledger does not pin 340.
8: applies, section 2: storeys reads field-id rows storeys_fit or storeys_fit_pitched of parcel_maxbld_scenarios, which hold values on dev after task-496 GO-2; corner and lot size come from parcels columns; the band edges from logic_variables after 341 on dev.
9: not applicable, no capture runs; the only generated files are the scorecards, the registry and the admin group outputs.
10: applies, the Files line is set once in the Description.
11: applies, section 6: REHEARSAL.pass and dev/PASS.txt are each written once, last.
12: not applicable, there is no page or admin form change in this card, so no 375px or tablet layout moves.
13: not applicable, there is no no-value or placeholder copy: an empty choice returns null or [] and task-485 draws MF-38's empty state.
14: applies, carried in: OPT RECORDS 3 (339 becomes 341, the file list), R5 answered by RR-0732, the storage half of dead task-125; not built: frame, side picture, admin upload, scenario keys for Options 3 to 8, suite and renovation storeys.

Acceptance:
- dev/PASS.txt of MF124-341 shows:
  - media_assets with role (default main) and blueprint_asset_id;
  - every earlier row reading "main" and 0 links;
  - the five band settings 92.90, 185.81, 278.71, 371.61 and 464.52.
- The db test refuses a blueprint link on a main picture and accepts one on a concept.
- The chooser test:
  - picks main pictures by fitted storeys and corner;
  - picks concepts by lot-size band at every edge;
  - refuses "style".
- Today's upload route still inserts a picture, and it reads "main".
- schema.ts lists media_assets as dev's c3 reports it.
- The report page is unchanged.

Questions: none from this card today (RR-0839; the grounder's ruling). Later, only the operator's typed GO (RR-0709) and, if the measured size is over the bound, one size ruling.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-06 TKT-1 audit: 339 is taken (ids/mig-339, task-508); 340 is planned by task-507; this card's number is claimed at plan stage (341 or later).

DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-502-v2 posted. The operator asked for planning of the next queued cards and whether this card waits for his picture tuner sets (RR-0868, asked). The planner's first hand-back was checked by a read-only grounder before anything went to the operator (RR-0359): it ruled that planning proceeds now, that nothing in this card waits on the sets, zero operator questions, and cut the plan to what the rulings name (frame column, side role and the admin upload half struck; the upload half is task-485's); ten defects folded in v2 (~/Buildo-scratch/lanes-20261207/mcrecords502/grounder-planner-check.txt and planner-handback-v2b.txt). Queue id MF-124 (MF-121 and MF-122 are claimed; MF-123 is task-188's). Planning only: this card launches after task-345 folds (RR-0863).
<!-- SECTION:NOTES:END -->
