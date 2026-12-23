---
id: TASK-126
title: >-
  GAP.2 Pictures in: the phone shows a stored report's pictures on the first
  open, a batch import loads a folder of named picture files, the From the side
  pictures come out of the tuner, an upload outside the storey sets is refused
status: LATER
assignee:
  - '@operator'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-23T02:42:00Z'
due_date: '2026-11-26'
labels:
  - '1'
  - plan:GAP.2
  - evidence:planned
  - unverified
  - LANE-REPORT
  - McAdopt
milestone: m-3
dependencies:
  - TASK-485
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1/GAP.2
  - >-
    ~/Buildo-scratch/mcfrontend/phase1/open-questions.md#L1150
    sha256=932a3124c51d
  - ~/Buildo-scratch/lanes-20261117/inc-plan/gaps/MBQ.md#L89 sha256=231be0ea41ef
  - docs/reports/reviews/task-126/GROUNDER-PLAN.md
  - docs/reports/reviews/task-126/TRIAGE-PLAN.md
  - docs/reports/reviews/task-126/seat-integration-1.md
  - docs/reports/reviews/task-126/seat-reality-check-1.md
  - docs/reports/reviews/task-126/seat-regression-1.md
documentation:
  - backlog/docs/increments/doc-4 - Increment-1-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 4010
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Widened 2026-12-11 (RR-1088, RR-1091, operator, verbatim: "start the fix widened TASK 126"); the earlier text is kept at the foot.

Dated note 2026-12-22 (Scope-Grounder-K3 for task-126; RR-1315, operator, verbatim: "they have not been exported smaller - we need a process for this"; RR-1316, operator, verbatim: "The filename also need to be updated."; RR-1321, operator, verbatim: "not every 3D concept needs a build prints."; RR-1323, operator, verbatim: "No it does not - just when it has build prints associated with it"; RR-1221, operator, verbatim: "all the tasks need to be done"): the scope ruling's replacements are applied below (What the operator sees; item 2's size sentence; Order; Not in scope; the first WHAT THE OPERATOR MUST PROVIDE bullet; the title; AC #18, #20, #21). The ids are MF-158 (MF-136 belongs to task-549). The export pass and the renaming are this card's tool (media-import.ts --export). Blueprints are optional and can be loaded later onto stored concepts. The six renovation From the side keys are in scope. The storey check refuses, through the contract enum [2,3,4]. The side pictures render at the tuner's default view, with the saved-values file optional. The test-stack load and the dev load are task-544's.

Why: On the operator's phone, the first open of a lot with a stored report shows no pictures. The fast read skips pictures (src/lib/parcels/lookup-flow.ts:160-184; test src/tests/parcels-lookup-page.logic.test.ts:249 pins the skip). The app stores a fast page as final and never sends the full read (mobile/src/hooks/useParcelLookup.ts:155-170, :190-195). The REPLAY-485 review rated it HIGH (S/process-review-20261211/REPLAY-485-handback.txt finding 1) and the grounder confirmed it (S/lanes-20261211/GROUNDER-FASTREAD-handback.txt). Separately, no pictures have been uploaded since 7 December (RR-1081 item 3, MD:5800), and the concept photos, blueprints and side pictures exist only as files.

What the operator sees: for Option 1 only (detached house, pitched roof), on his phone, the main picture, the 3D concepts window with the concepts the import loaded, and the From the side picture under his saved labels, on the first open of a lot with a stored report. No blueprints or build prints exist yet (RR-1315, RR-1321), so no See blueprint, Build chip or Blueprints shows. Option 2 (detached house, flat roof) shows its main picture and its From the side picture only; it has no concepts. A concept shows a Build chip only when build prints are associated with it (RR-1323).

What:
1. The phone fix. Option A of the grounder: the phone still sends the full read after the fast read when the fast page carries no pictures. In useParcelChecking, do not treat a picture-less fast page as final. Either skip the setQueryData write at :164 or make fastDone true at :194 once the fast read settles. A failing test goes first. Today's state: no test combines a stored fast page with pictures showing (grounder section 3). Tests to read and re-pin (the planner reads them; NOT VERIFIED beyond a grep): mobile/__tests__/useParcelLookup.test.ts (:133-146, :257-260, comment :298), reportScreen.mount, reportScreen.gateStability and reportChecked behaviour tests, reportPage.behaviour. The animation must not change. RR-0485 item 5 (MD:2532): "Always - except for a tracked/stored lot or one that has previously been opened". task-267 line 193 names the arms. The fast read still goes first and the lines still play (running/linesDone, useParcelLookup.ts:216-219). The server skip stays (RR-0485 reading, task-267 :153-154). Planner question: does the page data swapping when the full read lands matter to the screen?
2. The batch import. An admin-run tool, not a page (this card's note of 2026-12-10; RR-1066/1067). It reads a folder and writes one media_assets row plus one stored object per file. What a stored picture needs: table media_assets (migrations/300_media_assets_surface_media.sql, role and concept link in migrations/341_media_assets_picture_role_blueprint.sql:26-47), private bucket surface-media (media-contract.json:3-7 of the bucket block), path {kind}/{asset_id}.{ext} (png, jpg, webp), kinds report_image and blueprint, roles main (rule keys corner, storeys, frame) and concept (corner, storeys, optional lot_size_band) (media-contract.json:35-49). A blueprint needs concept_asset_id and position 1 to 5 (route.ts:149-156). Writing: INSERT, audit row, storage.upload in one transaction (route.ts:178-205). Duplicate key (scenario_key, rule, role, position) refused for report images (route.ts:158-163). File-name forms that already exist: concept names per the card note of 2026-12-10 (concept__o1__detached_house-pitched__interior__3storey__1000_2000__p3-traditional.jpeg); main pictures read scripts/surfaces/report-pictures.ts manifest.json (written at :271-272; Upload type :34, role main only, fields scenario_key, corner, storeys, frame, alt). NO file-name form or manifest exists for blueprints or side pictures: planner question, do not invent. Validation: the import must reuse the route's own validator (contract request schema, route.ts:136), data-URL decode (:140-146), size check (:147) and buildRule (:152, src/lib/media/rule.ts). Whether those are importable out of route.ts is NOT VERIFIED. The route needs an admin session (route.ts:110) and a session storage (:166), so a script cannot call it without a session: planner question (how the tool gets storage access). Size: seed media_upload_max_bytes default 2,000,000, max 3,000,000 (scripts/seeds/logic_variables.json:10379-10384). The limit is a database setting read by the route (route.ts:119). The tool's --export mode makes each Drive original a WebP of about 2000 px under 2,000,000 bytes and renames it to the current form (RR-1315, RR-1316); nothing needs the setting raised. A dry run prints what it would load and refuses a bad name, an option, house type, form, storeys or band outside report-images.json, and an oversize file, before any write.
3. The side pictures. They are stored as role main, kind report_image, scenario_key = the main key plus /side (e.g. o1/detached_house/pitched/side), with corner, storeys, frame. The eight side keys are already in the contract enum (media-contract.json scenario_key list, last eight) and in report-images.json picture_keys with view side (side_row 1 to 5, 5b). task-525 reads them through sideKeyOf and the storeys selector (src/lib/report-projection/pictures.ts:82-85, clampStoreys :36-43). No migration or contract change is needed to store one (role check migration 341 :26-27 allows main). What exists in the tuner (S/artifacts/picture-tuner): folders results (27 files, main sets, text), saved (5 files, all label places text, none image or position values), check (243 files). No side PNG or SVG file was found there. The tuner page draws and can download a side still: sideStill (MaxBLD-Picture-Tuner.html:2178), stillFile with a side branch at 1600 px (:1946-1950), SIDE_FRAME 400x206 (:2003). Its saved side rows live in the page's own state (side.rows, :2170-2175); where that state is kept on disk is NOT VERIFIED. scripts/surfaces/report-pictures.ts covers main only: its header (:6-18) and Upload type (role main) and no side code. Missing: (a) a way to render each side row to a file with the tool, (b) a manifest row with the /side key, (c) the saved side values as a file. Planner choice: extend report-pictures.ts to side rows (RR-0924 "same artifact") or have the operator download from the tuner by hand.
4. The storey check on upload. Contract accepts storeys 1 to 9 (media-contract.json:112-116); selection uses 2, 3, 4 (report-images.json:70-74) and clamps the lot (pictures.ts:36-43). An upload outside the sets is stored and never shown (REPLAY-485 finding 3). The upload refuses (planner chooses refuse or warn; the operator said "refuses or warns") a main, side or concept set whose storeys is not in storey_sets, in the route and in the import. Today's contract and rule checks do not test it (REPLAY-485 finding 3).

Ruling:
- RR-1067 (MD:5704), asked: "1. Build the batch import, to load a whole folder of named pictures in one run? ... 2. Add the option number to the concept file names? ... 3. Export copies under 3 MB to load now, and settle served sizes on task-525? ... 4. The reference only storage ...". Operator, verbatim: "yes,yes,yes". Item 4 not ruled; no reference column is built.
- RR-1066 (MD:5698): "Phot storage - yes but not phot uploader unless this allows us to batch photos to the cloud." (as quoted in this card's note; I did not re-read the RR-1066 body).
- RR-1065 (MD:5692), verbatim in part: "ensure that TASK 485 has the ability to read the nomenclature for the saved 3D concepts ... Each Image is currenly 4.1MB".
- RR-1088 (MD, 2026-12-11), verbatim: "1 - google drive you access them yesterday 2. yes made - the tuner laready created them - use the same artifact for this."
- RR-1091, verbatim: "start the fix widened TASK 126".
- RR-1086 (phone fix as a card): "the phone picture fix (found on task-485) ... go together on one card" (ruled summary, not his words).
- RR-1081 item 4 (MD:5800): "re-save the four interior-lot tuner sets"; not answered. RR-1044 (MD:5565) names the missing set (interior lot, 4 storeys, desktop, Options 1 to 8); RR-1045 (MD:5571) says he supplied it ("Here is the new 4 stories set for desktop -", file results/set3-interior-4storey-report-desktop-20261209.txt). So only the four re-saves of RR-1081 remain open; I did not verify which four.
- RR-0709 (MD:3654): "1 yes 2 yes" (test-stack rehearsals may run; dev only on his own typed GO). RR-0477 (MD:2495): "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card."
- RR-1043 (MD:5559): "Just updated some from the side view for 3 stories - flat roofs" (the label places).
- RR-1315, RR-1316, RR-1321, RR-1323, RR-1221: see the dated note at the head.

Order: (1) failing phone test, then the fix. (2) storey check with its tests. (3) import dry run, then its tests. (4) side rendering (or hand download). (5) test stack load, then the operator's typed GO for dev. Task-485 is BUILT (dependency met). Option 1 pictures (main, From the side, concepts) and Option 2 pictures (main and From the side) are the proof target.

Database: the import writes media_assets rows and storage objects. Test stack first (RR-0709), dev only on his typed GO in his terminal. Under RR-0477 the dev load is a database step and belongs on its own card: say so and let the planner decide how to split (the task-539 form). Raising media_upload_max_bytes is a seed plus migration step, also its own card. New migration for items 1 to 4: no (side keys already in media-contract.json enum; role main allowed by migration 341:26-27; the storey check is code).

Not in scope: roof binding for Options 3, 4, 8 (task-132, task-186); suite options (task-135); the walk findings of 2026-12-11 (formatting; separate cards after mock approval); a reference-only store (RR-1067 item 4); server-side resizing (the export pass is local, offline, on the operator's machine, never in the route); a default (rule NULL) concept set; concept pictures, blueprints or build prints for any option but Option 1.

WHAT THE OPERATOR MUST PROVIDE (the drafter's text):
- The Option 1 concept originals from Google Drive (MaxBLD_3DConcepts), copied to a folder outside the repo; the export mode converts and renames them. No blueprints or build prints exist (RR-1315); blueprint files may be loaded later, alone, onto stored concepts (RR-1321).
- The four interior-lot sets re-saved in the tuner (RR-1081 item 4, which of the four is NOT VERIFIED).
- Side pictures: the tuner's saved side rows, if the planner chooses the tool route; or the downloaded files by hand.
- His typed GO for the dev load.

Open questions for the planner and what the drafter did not verify (Sonnet-Draft-126, a read-only drafter; its text, not a ruling):
NOT VERIFIED: the content of reportPage.behaviour and the three report-screen behaviour tests; invalidateQueries outside useParcelLookup.ts; the device picture cache (task-525); the RR-1066 body; that route.ts helpers can be imported by a script; where the tuner keeps saved side values; which four sets RR-1081 item 4 means; the exact request-size limit (maxRequestBytes).
Planner questions: blueprint and side file-name forms; refuse or warn on storeys; how the tool gets storage access (the route needs an admin session); whether the 2 to 3 MB files wait for a settings card; whether the dev load is its own card (RR-0477 says yes); side rendering by tool or by hand.
Size: items 1 to 4 likely about 40,000 to 70,000 characters of hand-written diff (import tool and tests largest; phone fix and storey check small); borderline against the 80,000 bound (spec 137:208 section 7.1). If it runs over, I would split off the side rendering (item 3), not the phone fix. I did not measure. One card is drafted.

Earlier text of this card (kept):
Full title: GAP.2 Produce and upload the report image files in phases: first the standard main image and the side image per scenario (houseplex shows its units, suite house shows the suite in a second colour); then the 3 concept photos per scenario once the lot-size rule is ruled; uploaded through the admin media library (MF-37)

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: UNMEASURED

Plan text at the snapshot: READY after the dated note lifting R-IMG1..3 (operator 'yes' 2026-11-18); concept photos: 3 per scenario per lot-size band small / medium / large, with lot shape
landingPush: none (admin uploads, no commit)
slicePart: (3) page section and binding (the files)
planNote: gaps-r1: status READY after the dated note lifting R-IMG1..3 (operator 'yes' 2026-11-18); concept photos: 3 per scenario per lot-size band small / medium / large, with lot shape (Q-GAP-0 yes, Q-GAP-3 small/medium/large)
who (plan text): operator (lifts the image hold) + image production; upload via MF-37
element ids delivered: PIC, GAL, VIEW-S
Standard: docs/specs/02-web-admin/mcadopt-standard.md

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-158-1.json, docs/reports/panels/MF-158.json, docs/reports/red-evidence/MF-158/, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, mobile/src/hooks/useParcelLookup.ts, mobile/__tests__/useParcelLookup.test.ts, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportPage.behaviour.test.tsx, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json, scripts/surfaces/_schema/media-contract.json, scripts/surfaces/_schema/report-images.json, scripts/surfaces/_schema/report-side-labels.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json, src/tests/fixtures/surfaces/admin_media_upload/, src/tests/fixtures/surfaces/admin_media_delete/, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/media-contract.logic.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/admin-media.infra.test.ts, src/tests/migration-341-media-assets-picture-role.infra.test.ts, src/tests/db/media-assets.db.test.ts, src/lib/media/write.ts, src/app/api/admin/media/route.ts, scripts/steps/_schema/src-sql-ledger.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_upload.descriptor.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_delete.descriptor.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_list.descriptor.json, scripts/surfaces/_schema/census/contracts.json, docs/reports/generated/127-surface-registry.md, scripts/surfaces/media-import.ts, scripts/surfaces/media-import-rules.json, src/tests/surfaces/media-import.logic.test.ts, scripts/surfaces/report-pictures.ts, src/tests/surfaces/report-pictures-render.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- [ ] #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- [ ] #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- [ ] #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- [ ] #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- [ ] #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- [ ] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
- [ ] #9 A test written first, proven red then green: with the fast read returning a stored page with no images, the report read is sent and useReportScreen().data.page.images is filled.
- [ ] #10 The check lines and loading animation behave as before: the fast read is still first, and a cached or seeded lot still skips it (RR-0485 item 5; existing tests unchanged and green).
- [ ] #11 The server skip of pictures on the fast read is unchanged (src/tests/parcels-lookup-page.logic.test.ts:249 still passes).
- [ ] #12 The import has a dry-run mode that prints each file with the row it would write and loads nothing.
- [ ] #13 The import refuses, by file name and before any write: a name that does not parse, a key or band outside report-images.json, storeys outside 2, 3, 4, a file over media_upload_max_bytes, a duplicate place.
- [ ] #14 For the same file, the import's row (kind, role, scenario_key, rule, position, concept link, alt, mime, bytes) equals what POST /api/admin/media would write; one test proves it by calling the shared validator and buildRule.
- [ ] #15 An upload of storeys outside 2, 3, 4 is refused (or warned, as the planner rules) in the route and the import; a test for 1, 5 and 9.
- [ ] #16 Side picture files can be produced from the tuner as role main with the /side key, or the card states the by-hand route; the manifest names the key.
- [ ] #17 The import loads on the test stack first; the dev load runs only on the operator's typed GO.
- [ ] #18 Own open item, not closable by tests: the operator opens Option 1 on his phone for an interior lot of 2 storeys in a loaded band, with a stored report, and sees the main picture, the 3D concepts window and the From the side picture with his labels, and no See blueprint, Build chip or Blueprints; he opens Option 2 and sees its main picture and its From the side picture and no concepts window.
- [ ] #19 M1: this card's next plan review round carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [ ] #20 M2: applies to the first-open picture fix and the pictures: task-559 has folded, so the evidence for Option 1 (main, From the side) and Option 2 (main, From the side) on their switch subset is generated, current to the page-table sha and green, each failed pair fixed or ruled (RR-1266); the concepts window's own comparison belongs to task-567.
- [ ] #21 M3: report-schema.mjs --check green; RS-13 strict for Option 1 and Option 2 (RS-13 landed with task-560).
- [ ] #22 M4: picture places come from report-images.json keys and the concept words from the saved file names; no literal text or number in a binding.
- [ ] #23 M5: lines added and removed in mobile/src, src/lib and src/components are reported, with what was deleted and reused (the import reuses the admin upload validator and buildRule).
- [ ] #24 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- [ ] #25 M7: the diff holds no mock page file, mock-only text or trial data; picture files are loaded to storage, never committed.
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
PLAN-126-v3 (fresh, full; replaces PLAN-126-v2 of 2026-12-11; read-only planner for lane mcpictures126; every cite re-read at board head d7e09ba27bc81aee16794c1705b7deffebfe8c1e. The brief names 075690c06; the one commit after it adds only 26 task-557 review records under docs/reports/reviews/task-557 and moves no cited line). Corrected before review as PLAN-126-v1b under Remedy-Grounder-L2 (Remedy A: sharp is not declared). Re-checked 2026-12-22 at board head ef533b67a: the 17 commits after d7e09ba change no path on the Files line and no cited code file (only .cursor/MCFRONTEND-QUEUE.md and review and card records), so every cite stands; the ten open findings of the 2026-12-11 round are folded (Round-Close-Grounder-K3).

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f

0. WHAT THIS CARD BUILDS (the ruled 12-line scope, A4 section 1)
- (a) Phone fix: the stored fast page is written stale and the report read always follows. Three code lines in useParcelLookup.ts.
- (b) Storey enum [2,3,4] in media-contract.json. The route and the import both refuse a value outside it.
- (c) src/lib/media/write.ts takes the route's INSERT, audit and storage block, and gains the stored-concept read. The route calls it.
- (d) scripts/surfaces/media-import.ts with three modes: the dry run (default), --write, and --export (sharp, a WebP up to 2000 px on the long side, renamed by a rule taken from report-images.json). Rules data goes in media-import-rules.json.
- (e) Blueprints are optional. They can be loaded later onto a stored concept found by its key.
- (f) report-pictures.ts --side: default view, optional saved-values file, four uploads per still.
- (g) Six renovation From the side keys.
- (h) Dated notes on Spec 126 11a.7 and Spec 99 :245. No Spec 135 row.
- (i) No response, page-schema or migration change. The Build chip association is the existing blueprint row (blueprints.length > 0 on the concept).
- (j) The test-stack and dev loads belong to task-544.

1. CHECKLIST A TO F (mcadopt-standard.md section 4), each with the section that meets it and its result
- A1 (section 9): RESULT met. The sizing gave 154,100 / 210,000. The scope ruling re-priced it to 238,000 expected, STOP 294,000 and STOP-AND-REPORT 350,000, by the A1 dated-note method. This plan's bottom-up is about 208,000 / 273,000 (section 9, re-priced under Remedy A and for the folded 2026-12-11 findings).
- A2 (section 6): RESULT met at 075690c06 (A2-READERS-tool-ruled.out, 31 paths). It was owed again for the one path added here (src/tests/db/media-assets.db.test.ts), for the removal of package.json and package-lock.json from the line, for the two folders added to the line for the generated-output readers (plan-prep refusal of 2026-12-22, Remedy-Grounder-M5: src/tests/fixtures/report-page/ and src/tests/fixtures/surfaces/report/), and for the four paths added for the folded 2026-12-11 integration findings (contract_parcels_entitlement.descriptor.json, contract_admin_media_delete.descriptor.json, contract_admin_media_list.descriptor.json, docs/reports/generated/127-surface-registry.md). On 2026-12-22 the tool's own logic (readersOf and unexplainedReaders of scripts/analysis/plan-readers.mjs, at HEAD ef533b67a) returned 0 unexplained readers for the 36-path line and this plan. Run `node scripts/analysis/plan-readers.mjs --task task-126` again after the Files line is saved.
- A3 (section 7): RESULT met. MF-158 and round-299 were claimed by mkdir and are free at the head (scope ruling I).
- A4 (section 0, CONFLICTS): RESULT met. Scope-Grounder-K3 ruled A to J. The operator items in section 13 each have a reversible default. Remedy-Grounder-L2 ruled the sharp remedy (Remedy A).
- A5 (trap line above): RESULT UNVERIFIED at d7e09ba. The brief printed sha256:a3e9643dc17f at 075690c06, and the only later commit touches task-557 review records. The plan-prep review re-checks it.
- B1 (section 6): RESULT met in this plan. Every not-changed reader is traced. A folder line is used only where one reason holds for every file under it.
- B2 (section 8): RESULT planned. Each generated output has its writer, its run order and its flags. An off-list write is restored and named.
- B3 (Description Files line): RESULT met. Plain paths only. Generated outputs are on the line (goldens, ledger, surface registry). Not the queue file. No new spec path, so no system-map change.
- B4 (section 4): RESULT planned. Each id row, its test and its red evidence go in one commit. No MF, FE or round token appears in a commit message (trap 3).
- B5 (section 9): RESULT met. Size is given by group and by commit, with the registered figures and the stop. No split.
- B6 (section 11): RESULT met by handing off. The test-stack rehearsal and the dev GO are task-544's (RR-0709). This card writes no database.
- B7 (sections 2 and 3): RESULT met. The Known traps block and the failure-path block are in the tool's form.
- B8: RESULT met. This plan cites no queue file and no card file as a source line.
- B9 (section 7): RESULT met. The prereg rules[] is empty. No Spec 135 row is touched, and no OWED id is cited as a rule.
- B10: RESULT not applicable. There is no migration.
- C1: RESULT owed to the orchestrator. Measure the real lens prompt and set the bound once. Expect a plan of about 60,000 to 75,000 characters, raised by `--max-chars N --ruling`.
- C2: RESULT owed. Run plan-readers, then the plan-prep review dry run, then the real run.
- C3: RESULT owed. Ask both seats with the section 3 text unchanged. The integration seat covers every file and test in section 6.
- C4: RESULT owed. The grounder rules every finding before any fold.
- C5: RESULT owed. One planner fold. State the plan length before and after.
- C6: RESULT owed. A plan edit wipes the review block, so the post step runs again. A new round is owed, since the Dec 11 round-1 review was on v2.
- D1 to D6: RESULT owed to the orchestrator: the queue row (MF-158), card notes before the fold check, fold check and re-issue, name scan, the launch with one Agent call, and one Task trailer per card touched.
- E1 (section 4, step L1): RESULT planned. The lane copies this checklist into NEXT.md. Its first edit is preceded by a wide related run: `npx vitest related <every src path on the Files line> --run` plus `cd mobile && npx jest useParcelLookup reportChecked reportPage reportScreen`.
- E2 to E6: RESULT planned, as the standard says. An off-list path, a size over 294,000 or a contradiction goes to a grounder. Nothing is asked of the operator.
- F1: RESULT planned. Counts come from files. Each acceptance line has a result line (section 12). Unverified items are marked UNVERIFIED.

2. KNOWN TRAPS BLOCK
1: applies, section 4 C2 and C7 (both rewrite the 10 admin goldens through buildGoldens, and the fingerprint moves each time), C3 and C5 (both regenerate src-sql-ledger.json), C1 and C3 (both edit census/contracts.json and regenerate docs/reports/generated/127-surface-registry.md); each commit carries its own re-pin and regeneration
2: applies, section 8 (goldens, ledger, surface registry and census sentences, each with its writer, on the Files line; the outputs that must not move are checked by --check)
3: applies, section 4 commit rules (messages name rows in words; MF-158, round 299 and FE tokens appear only in the prereg, the panel and the evidence)
4: applies, every cite in this plan is read at d7e09ba and re-checked at ef533b67a; L1 re-reads the shifted test cites (reportChecked C12 :371-385, useParcelLookup.test.ts :133-146 :257-260 :300-338, media-contract.logic :183-222 :343-356, report-pictures.logic :517 :554); no cite falls on a task-557 path
5: not applicable, no page-table key is added or removed; the response, the page schema and report-page.json are untouched by this card
6: not applicable, write.ts, media-import.ts and media-import-rules.json sit outside the chk3 component globs (src/components/report, src/components/search, mobile/src/components, mobile/src/constants/report*); no package.json key is added, so chk3 (b) has nothing to flag
7: applies, section 5 and section 4 C1 (the numbered list names every red test and every count or exact-list pin: golden count 99 unchanged, help-line keys 26 to 32, side keys 8 to 14, KEPT_O7, label-file wording, routeCols, the migration-341 INSERT regex, the reportChecked C12 call count, and the six useParcelEntitlement line cites that fix-tune.logic.test.ts:92 and search-reports-left.logic.test.ts:138 compare)
8: applies, section 3c (fastDone reads checking.isError and checking.data from the fast query; the report entry's dataUpdatedAt is 0 from the fast write until the report read lands)
9: applies, section 8 (the 10 admin goldens are rewritten whole by buildGoldens, including members carried over unchanged; no hand edit)
10: applies, the Files line is written once, in the Description; this plan only refers to it
11: applies, section 3d run record (media-import writes its run report once, last; an export report likewise; a second run writes a new timestamped file)
12: applies, section 3c Layout line (at 375 px and on a tablet the From the side box and the picture caption appear below the main picture frame when the report read lands, with no reserved height; no other layout changes, and the admin form text is desktop-only)
13: applies, section 3d dry-run sentences (empty cell and short cell sentences cite the scope ruling's Drive section and select.ts:109-110; the no-blueprint line cites RR-1323)
14: applies, section 14 (not built: the default concept set, the 18 empty places, the held-out modern, the RR-1081 re-saves, task-543 sizes, engine build prints, the owed VIEW-S closure)
15: applies, sections 1 and 12 (mcadopt-standard.md applied whole: the mock pinned as the standard, both seat questions with their instruments, checklist A to F, M1 to M7)

3. DESIGN

3a. The mock and the rulings, quoted by script
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "if (!c.bp) return NEW ? null"
Ruling: RR-1323 "No it does not - just when it has build prints associated with it"
Ruling: RR-1321 "not every 3D concept needs a build prints."
Ruling: RR-1316 "The filename also need to be updated."
Ruling: RR-1315 "they have not been exported smaller - we need a process for this"
Ruling: RR-1221 "all the tasks need to be done"
Ruling: RR-0485 "Always - except for a tracked/stored lot or one that has previously been opened"
Ruling: RR-1088 "use the same artifact for this"
Ruling: RR-0709 "1 yes 2 yes"
- The mock is pinned at sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076 (re-hashed today; RR-1303). No mock text enters the repo (FE-48). This card adds no binding and no page text.

3b. Failure-path block
null: applies, section 3c (a fast read with page null keeps today's path, P8) and section 3d (a null corner or storeys in a parsed name is refused by name, I4)
link expired: applies, section 3c and P9 (a stored fast page whose signed picture links have lapsed, or lapse later while cached: liveDataOf drops them and the report read that now always follows brings fresh links)
request fails: applies, P5 (the report read fails after a stored fast page: the page stays drawn, no wall), S2 (the route answers 400 and writes nothing), I8 (a storage upload fails mid-run: that row is compensated, the run stops, and the rows written before stand)
row absent: applies, D3 (a blueprint whose concept is in neither the run nor the store is refused by name with zero writes) and K4 (a renovation side key with no stored row draws nothing, as today)
user not entitled: applies, I14 (--write by a signed-in user whose profiles.is_admin is false is refused before any write; the storage policies remain the gate); the phone entitlement path is untouched
Reduce Motion: applies, section 3c (the story latch and Reduce Motion read are unchanged; reportChecked W1 to W18 stay green unchanged in C1)
read error: applies, I4g (an unreadable input file is refused by name), R2 (an unreadable or unclean saved side-values file stops --side), I17 (a run-record write error exits 2 after printing the written rows)

3c. Phone fix (commit C1; useParcelLookup.ts)
- :164 becomes `if (r.page) queryClient.setQueryData(['parcel-lookup', parcelId], r, { updatedAt: 0 });`. In TanStack Query 5.100.6, successState uses `dataUpdatedAt ?? Date.now()`, so the entry is written with dataUpdatedAt 0 and isStaleByTime is true.
- :298 (storeAnsweredLookup, the report-entry write) gets the same `{ updatedAt: 0 }`. The checking-entry write at :297 is unchanged.
- :194 becomes `const fastDone = !sendFast || checking.isError || checking.data !== undefined;`. Once the fast read settles, the report read is always enabled. Because the entry is stale, enabling the observer fetches.
- Comments:
- :153-154 changes to say the found page is stored stale so the report read follows. The prior text is kept: "prior: so no report read is sent for it".
- The useReportScreen header sentence "the report read only after the fast read settles with no page (or fails)" becomes "the report read after the fast read settles (it always follows a stored fast page, which is written stale)". The prior text is kept in brackets.
- The storeAnsweredLookup header changes in the same way.
- All three changes are dated 2026-12-22 and cite task-126. They add lines above useParcelEntitlement (now :354), so C1 re-pins its six cites (section 4 C1).
- Data sources (trap 8):
- fastDone reads the fast query's isError and data.
- The report entry holds the fast page (dataUpdatedAt 0) from the fast write until the report read lands. The report read then replaces it whole with a fresh dataUpdatedAt.
- answeredThisVisit (dataUpdatedAt >= tryAt) is false for the stale fast page, so reportScreenState (ReportBinding.tsx:1253-1263) draws that page while the report read is in flight. When the report read lands with a page, that page replaces it. When the report read answers page null, answeredThisVisit becomes true with no page, and the screen ends on the miss screen (useParcelLookup.ts:217, ReportBinding.tsx:1261; test P11). When the report read fails, the drawn page stays, because the query keeps its data (P5). The host draws the wall only while view is null.
- Layout: the From the side box (about 175 px at 375 px) is inserted below the main picture when the report read lands, so content under the thumb moves down once; accepted, no height is reserved, and the AC 18 phone walk shows it. The main picture frame (ReportBinding.tsx:673) is drawn with or without an image, and the image and its caption line appear in it at the same moment.
- What stays:
- The cached lot (cachedPage true from a real earlier open) still skips the fast read. Its staleness is governed by LOOKUP_STALE_MS as today (RR-0485 item 5).
- The fast read still goes first, and the lines still play (running/linesDone).
- The server skip at lookup-flow.ts:173 is unchanged (AC #11).
- The planner question, answered: the page swap when the report read lands does matter, so P10 locks it. The same page re-renders with images added, keeps the shown section, and does not return to the story.
- Non-null assertions: any new `!` in a test gets a why comment on or above its line (rule 2.3). Only the full suite checks this, and src/tests/non-null-assertion-comment.logic.test.ts:40 pins useParcelLookup.ts at count 1. C1 adds no `!` to the hook, so the pin stays 1.

3d. write.ts, the route, and media-import.ts (commits C3, C4, C5)

write.ts (new, src/lib/media/write.ts; the one owner of media_assets SQL; fe.55):
- buildMediaRow(parsed, limits) is pure. It gives the row values exactly as route.ts:149-154 computes them: kind, role, scenario_key, rule via buildRule, position, concept link, alt, mime and bytes.
- checkPlace(db, row) holds the route's pre-checks in the same order and with the same answers: the blueprint place range, the concept check (NOT_A_CONCEPT), and the duplicate check (PLACE_TAKEN / POSITION_TAKEN). The constants move from route.ts:80-84.
- storeMediaAsset({ db, withTx, storage, adminUid, row, reason, tag }) is the route's :168-251 block moved whole:
- assetId, pathFor, then a transaction holding the INSERT, writeAdminAudit and storage.upload;
- compensation;
- the typed failures commit_failed, position_taken, not_a_concept, storage_session, storage_upload_failed and internal;
- the same log stages media_upload_commit, media_upload_compensate_failed, media_upload_check, storage_session, media_upload_storage and media_upload_timeout_orphan.
- findStoredConcept(db, { scenario_key, rule, position }) is added in C5. It runs `SELECT id, alt FROM media_assets WHERE role = 'concept' AND scenario_key = $1 AND rule IS NOT DISTINCT FROM $2 AND position = $3`.
- isAdminUser(db, uid) is added in C4 only if L1 finds no existing uid-based admin helper. If one exists (the helper behind verifyAdminAuth), it is reused and nothing is added. UNVERIFIED.

route.ts:
- The route keeps auth (verifyAdminAuth as its first line, pinned by admin-media.infra :570-583), 411/413, parse, the validator, decode, size, telemetry and the HTTP answers. It calls checkPlace and storeMediaAsset.
- The deleted block (:155-251, about 6,500 bytes) counts on both sides (section 9).

media-import.ts (new, run with `npx tsx scripts/surfaces/media-import.ts`):
- Dry run (the default). It reads --from (outside the repo, enforced with report-pictures.ts outsideRepo) and parses each name. It builds each row with buildMediaRow and requestValidator, so the storey enum applies (AC #15), and checks magic bytes with decodeDataUrl. It prints the lines shown in section 3f.
- It needs no database. A blueprint prints "concept to be resolved at write". The limit shown is the seed default of 2,000,000, with "the stored value is read at write".
- Exit 0 when clean, 1 on any refusal, 2 on usage or environment errors.
- --write.
- Sign-in through @supabase/supabase-js with NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (existing names; no new env names, no service key).
- The email comes from --admin-email. The password is read from the terminal with echo off.
- Then the profiles.is_admin check, readMediaLimits through the pool (it fails closed outside the seed bounds), and the full pre-pass: every file is parsed and validated, and every place goes through checkPlace. If anything is refused, the whole run is refused before any write.
- Then the files load in order: main and side, then concepts, then blueprints. Each file calls storeMediaAsset with reason 'admin media batch import' and createMediaStorage(signedInClient, timeoutMs). The pool and withTransaction come from src/lib/db/client.
- --skip-taken turns an already-taken place into a SKIP line and never overwrites. Without it, a re-run refuses taken places. Idempotency: a re-run after a mid-run stop is `--write --skip-taken`.
- The tool prints no credential value: not the key, the password, the token or the connection string.
- --export (C4).
- It takes --from and --out, both outside the repo.
- Per file, sharp does rotate() (EXIF), resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }) and webp({ quality: Q }). Q is a named constant in media-import-rules.json, picked by the lane from the two local originals (4,293,515 and 4,232,536 bytes) so that outputs aim at about 1,000,000 bytes or less, against the 2,000,000 cap.
- sharp is undeclared by design (Remedy-Grounder-L2, Remedy A). It is installed as next's optional dependency (0.34.5) and loaded with a computed specifier, as scripts/surfaces/brand-images.ts:141,149 already loads it. This is not a missing dependency.
- It prints the name, bytes before and after, and the new name. It writes export-report.json in --out, once, last.
- Source files are never touched.
- Rename rule (C4; data in media-import-rules.json; derived from report-images.json picture_keys, with no literal table):
- A legacy `concept__<house>-<form>__…` stem whose (house_type, form) matches exactly one key with no view gets `<option>__` inserted after `concept__`. Only o1 qualifies today.
- A stem matching 0 keys, or 2 or more, is refused. detached_houseplex + pitched is both o3 and o8.
- The extension becomes .webp. A doubled `.jpg.jpeg` is normalised.
- The same rule applies to blueprint stems.
- Name forms.
- Concept: `concept__<option>__<house>-<form>__<corner|interior>__<N>storey__<band>__p<position>-<style>.<ext>`.
- Blueprint: `blueprint__<concept stem without concept__ and extension>__b<1-5>.<ext>`.
- Main and side rows come from the report-pictures.ts manifest.json (main, plus `side` after C6).
- Main and side rows from the manifest are imported at position 0, as the admin help says (0 shows first), so a stored main at 0 for the same place refuses as taken; one picture per set.
- Any style word is accepted (RR-0877) and goes into the alt.
- Refusals, each by name. Export lists them and goes on, exiting non-zero. Import refuses the whole run before any write.
- (a) The name does not parse after the rename rule.
- (b) The unnamed "Pasted … .png" file (rename it by hand).
- (c) A "Copy of …" name.
- (d) A sha256 equal to another input's. The copy is refused, naming the plain file.
- (e) Two files at one place. Both are refused; the tool never guesses.
- (f) --from or --out inside the repo.
- (g) An unreadable file.
- (h) An output name that already exists, or two inputs mapping to one output.
- (i) An output still over the limit, or an import file over media_upload_max_bytes.
- (j) An option, house, form, storeys, band or key outside report-images.json. Storeys outside 2, 3, 4 is refused by the contract enum.
- (k) sharp missing (export only).
- (l) A blueprint position outside 1 to 5.
- (m) A taken place (import, unless --skip-taken).
- (n) A blueprint whose stored concept has role main (NOT_A_CONCEPT).
- (o) A blueprint style word that differs from the stored concept's alt.
- (p) A blueprint with its concept in neither the run nor the store.
- Later blueprint link (C5; scope ruling D).
- A blueprint takes the concept in the same run first.
- Otherwise it takes the stored concept found by findStoredConcept on (scenario_key, rule from corner, storeys and band, position).
- File names are not stored, so a lookup by name is impossible.
- The default run is concepts only and needs no blueprint.

3e. report-pictures.ts --side (C6) and the renovation side keys (C7)
- --side renders each tuner side row at the default view: zoom 1.00, move 0.0, 0.0 (sideDEF, MaxBLD-Picture-Tuner.html:2025-2030). The size is 1600x824 (SIDE_FRAME 400x206; the stillFile side branch :1946-1950), through the same Playwright path, with its computed-specifier import as today.
- The side mode adds no static import to report-pictures.ts (lock h, report-pictures-render.logic.test.ts:241): its parse and map functions live in the file and the browser is still loaded inside main.
- --side-values <file> is optional. It is parsed in the sideLine form (:2327) and checked with sideClean rules (:2160). Unclean or unreadable stops (R2).
- Rows map by side_row and roof text (roofText :2039) to picture_keys entries with view "side": rows 1, 2, 3 (x2 roofs), 4 (x2), 5 and 5b. After C7 they also map rows 7 and r1 to r5, at storeys 2, 3 and 4.
- Each still yields four uploads (corner true/false x frame phone/desktop) with role main and the /side key.
- A row with no key is listed "not made". An unknown roof stops. Storeys outside the sets stop.
- The manifest gains `side` rows in the same Upload form.
- The pure functions are exported for tests. The fixtures are tiny inline sideLine strings citing :2327. Tests never read the tuner file or any scratch folder.
- Renovation side keys (C7), six entries:
- In report-images.json picture_keys: `<main key>/side` for o7/renovation_addition/back, …/back_and_up, o7/renovation_expand, o7/renovation_interior, o7/renovation_basement_underpinned and o7/renovation_basement_finish.
- Each carries the same option (o7, o9, o10, o11, o12, o13), pick fixed, view side, side_row 7, r5, r4, r3, r2 or r1, words `<main words> · From the side`, and drawn_by "task-554" (the card whose flags side_o7 and side_o9 to side_o13 draw them).
- None carries tuner_row, so rowToUpload's main-row matching is unchanged.
- Six enum values go into media-contract.json scenario_key and six into report-side-labels.json `keys`. Its rows already hold sides 7 and r1 to r5.
- The help.scenario_key line in admin_media_upload.content.json (2,476 bytes, one line) is rewritten whole to name all 32 keys.
- No $comment line is edited in report-images.json (4,442 bytes), report-side-labels.json (1,723) or media-contract.json (1,456), to avoid double counts.
- pictures.ts is not changed: sideKeyOf is generic over SIDE_KEYS. If K4 shows otherwise, stop and hand back.

3f. The dry-run output the operator will read (export first, then import dry run)
```
media-import --export: from /Users/<you>/MaxBLD-originals  to /Users/<you>/MaxBLD-webp  (quality Q, long side 2000 px, limit 2,000,000 bytes)
OK     concept__detached_house-pitched__interior__2storey__1000_2000__p1-modern.jpeg 3,939,218 -> 8xx,xxx  concept__o1__detached_house-pitched__interior__2storey__1000_2000__p1-modern.webp
RENAME concept__detached_house-pitched__corner__2storey__2000_3000__p1-farmhouse.jpg.jpeg -> concept__o1__…__p1-farmhouse.webp (doubled extension normalised)
REFUSE Copy of concept__…5000_plus__p3-traditional.jpeg: a "Copy of" name is never loaded; same picture as concept__…5000_plus__p3-traditional.jpeg
REFUSE concept__…interior__2storey__2000_3000__p1-modern.jpeg and …p1-farmhouse.jpeg: two pictures at one place; rename one (for example to p4) and run again
Export: 43 written, 3 refused. Report: /Users/<you>/MaxBLD-webp/export-report.json. Exit 1.

media-import (dry run, nothing is written): from /Users/<you>/MaxBLD-webp, 42 files; limit 2,000,000 bytes (seed default; the stored value is read at write)
LOAD   concept__o1__…interior__2storey__1000_2000__p1-modern.webp -> report_image concept o1/detached_house/pitched {corner:false, storeys:2, lot_size_band:1000_2000} position 1, alt "…modern", image/webp 8xx,xxx bytes
Concept grid, Option 1 (detached house, pitched roof): cell | pictures
interior, 2 storeys, 1000_2000 | 3
interior, 3 storeys, 2000_3000 | 2  short: the concepts window shows the 2 it has
corner, 3 storeys, 1000_2000 | 0  empty: a lot in this cell shows no concepts window; its main and side pictures are untouched
(every 4-storey cell) | 0  empty: as above
Blueprints: 0. None is needed; a concept with none shows no Build chip (RR-1323).
Result: 42 to load, 0 refused. Run with --write to load (test stack first; dev only on the operator's typed GO, task-544). Exit 0.
```
- Figures marked x are filled by the real run. The 42 places and the held-out modern follow the scope ruling's Drive section.

4. COMMITS (tests first; red then green; each through the real hooks; every commit names Task: task-126)
- L1, before the first edit: re-read the trap-4 cites; the wide related run (E1); confirm the TanStack versions (root 5.100.6, mobile ^5.99.2); confirm the admin-helper question; confirm that report-page-capture.ts and report-capture.ts --check and generate-surface-registry.mjs --check are green at the base.
- C0: prereg-MF-158-1.json and the panel record MF-158.json, alone, with the card file.
- rules[] is empty. No by-law move. The CoA totals are copied by script from prereg-MF-157-1.json.
- Independent.
- C1: the phone fix. The three hook lines and their comments, P1 to P11, the C12 re-pin, the six entitlement cite re-pins and the registry regeneration.
- Red: P1, P2, P3, P7, P9 and P11 fail at the base. Green after the three lines. P4, P5, P6, P8 and P10 are locks, each proven red by a named temporary mutation recorded in the evidence.
- C1 re-pins the six cites of useParcelEntitlement (contract_parcels_entitlement.descriptor.json :364, :368, :404 and census/contracts.json :23365, :23369, :23405) to its new line, read from the hook, after the last edit above it.
- fix-tune.logic.test.ts:92-97 and search-reports-left.logic.test.ts:138-141 find that line by its text and compare it with the descriptor. The census mirror test of search-reports-left compares the census entry with the descriptor. All three are green after the re-pin, red without it.
- Then `node scripts/violations/generate-surface-registry.mjs`, then `--check` (the registry line that carries the :354 cite, now :1298). The pre-commit hook runs the same --check (.husky/pre-commit-checks.sh:31).
- Evidence: C1-red.txt and C1-green.txt.
- Stands alone; it depends on nothing in this card.
- C2: the storey enum.
- media-contract.json storeys becomes `{"type":"integer","enum":[2,3,4]}`.
- help.storeys becomes "The storeys of the house the picture shows: 2, 3 or 4, the storey sets the report selects from."
- The 10 admin goldens are rewritten by buildGoldens (the fingerprint moves; the upload goldens lose their "maximum" errors entry). content errors.maximum stays, unless the binding test reports an unused key; then it is removed in the same commit.
- S1 and S2 are red, then green.
- Then `npx tsx scripts/surfaces/report-page-capture.ts --check`. Expected: no change. If it writes, restore the file, name it, and stop-and-hand-back in the RR-0570 form. Whichever of task-126 and task-557 folds second re-runs --check.
- Independent of C1.
- C3: write.ts and the route move.
- Ledger: `node scripts/analysis/src-sql-ledger.mjs --write`, then `--check`. The route entry's statements move to write.ts.
- The upload descriptor and its census entry get the new sentence in the descriptor :59 form: "It reads media_assets (written only through src/lib/media/write.ts, by this library's routes and by scripts/surfaces/media-import.ts, never by a pipeline step) and the Admin Media logic_variables rows."
- The media sentence also stands in contract_admin_media_delete.descriptor.json and contract_admin_media_list.descriptor.json and in three census entries; C3 rewrites all of them, and both descriptors are on the Files line.
- The census entries are at census/contracts.json :32085, :32442 and :32794. The descriptors are at :59 of each. generate-surface-registry.mjs --check also proves each descriptor equals its census entry.
- Then `node scripts/violations/generate-surface-registry.mjs`, then `--check` (the registry rows at :4263, :4333 and :4403 carry the sentence).
- W1 to W4 and the migration-341 and db-test re-points (I2 and W3).
- From here commits depend on C2 being applied (the validator carries the enum).
- C4: the import tool with dry run, write, export and rename, plus media-import-rules.json. sharp is not declared: it is already installed as next's optional dependency (package-lock.json:21144, 0.34.5) and is loaded as scripts/surfaces/brand-images.ts:141,149 loads it.
- sharp is loaded with a computed specifier (`const spec = (n: string): string => n; await import(spec('sharp'))`, the form of scripts/surfaces/brand-images.ts:141,149). If it cannot be loaded, the tool stops with the message: sharp is not installed: run npm install sharp and try again (exit 2). package.json, package-lock.json and policy-ledger.json are not changed (Remedy A; plan-prep refused package-lock.json on 2026-12-22). Every export test runs and passes under the repo's install (`npm ci`, optional packages installed, .github/workflows/test.yml:57). Under `npm ci --omit=optional` they fail by name with the exit-2 stop; no workflow or hook does that.
- The tests load sharp in the same computed-specifier form or with a plain `import('sharp')` (sharp ships lib/index.d.ts). `npm run typecheck` in C4 decides which form; UNVERIFIED until then.
- I1 to I17 are red, then green. Depends on C3.
- C5: the later-blueprint link.
- findStoredConcept in write.ts. The ledger is regenerated again with --write and --check (trap 1).
- D1 to D10 are red, then green. Depends on C3 and C4.
- C6: the --side render.
- R1 to R8 are red, then green. Depends on nothing in C3 to C5, but its manifest feeds C4's reader. Ordered after C5 per lesson (f).
- C7: the renovation side keys.
- The data in three JSON files, the help line rewrite, and the 10 goldens rewritten again (the fingerprint moves; trap 1).
- K1 to K6 and R9 are red, then green, with the re-pins in section 5.
- Then report-page-capture.ts --check and `npx tsx scripts/surfaces/report-capture.ts --check`. The second reaches report-images.json through core.ts:20, which reads only max_blueprints, so no change is expected. If either writes: restore, name, stop-and-hand-back (RR-0570 form).
- Depends on C2 (enum shape) and C6 (R9).
- C8: specs.
- The Spec 99 :245 row gets a dated note inside its third cell, adding no pipe. The row is rewritten whole and counted twice.
- The Spec 126 11a.7 dated note is appended after :891 in the "> Dated note 2026-12-22 (M-246, prior text kept; MF-158 · McFrontend queue · lane mcpictures126, task-126; RR-1315 …)" form. It records the export pass, the rename rule, the later blueprint link, the side render and the storey enum.
- Docs only.
- Green evidence method:
- Web: `npx vitest run <file>`. Phone: `cd mobile && npx jest <file>`. Output goes to docs/reports/red-evidence/MF-158/<commit>-red.txt and -green.txt, each holding the command, the head sha and the pass/fail lines.
- Fallback: if the phone harness is blocked by the environment (no mobile/node_modules link in the worktree), run the same jest command in a worktree that has the link, or use the pre-push mobile-tests station output naming the tests. If neither runs, record NOT RUN TO A RESULT with the cause; nothing is called green without its output.
- The full `npm run test` runs at pre-push (it catches the non-null comment rule).
- Commit rules: no MF, FE, round, M-n or R-XX token in a message. Rows are named in words.

5. ONE NUMBERED TEST LIST (every promised red case; R = red first, L = lock proven by mutation)
Phone (C1):
- P1 R (useParcelLookup.test.ts). A fast read that returns a page writes ['parcel-lookup', id] with getQueryState().dataUpdatedAt === 0.
- P2 R (useParcelLookup.test.ts, storeAnsweredLookup describe :300-338). With a page, the report entry has dataUpdatedAt 0. The checking entry is written as before.
- P3 R (reportChecked). AC #9: the fast read returns a stored page with no images. The report read is sent (the calls counter goes 1 to 2) and useReportScreen().data.page.images is filled from the report read.
- P4 L (reportChecked). The stored fast page is drawn (view non-null) before the report read lands. Mutation: fastDone false until the report read lands.
- P5 L (reportChecked). The report read fails (500) after a stored fast page. The page stays, with no wall and no error screen. Mutation: the error arm clears view.
- P6 L (reportChecked). A lot opened before on this phone (cachedPage) sends no fast read and skips the lines (RR-0485 item 5). Mutation: sendFast true.
- P7 R (reportChecked). A seeded answered lot (storeAnsweredLookup with a page) sends no second fast read and sends exactly one report read. The seed page draws first.
- P8 L (reportChecked). A fast read with no page (the checked view) keeps today's order and lines. Mutation: the report read enabled before the fast read settles.
- P9 R (reportChecked). Link expired: the stored fast page carries image links already lapsed. After the report read lands, the images carry the fresh links. A cached link that lapses later is dropped by liveDataOf (existing behaviour) and refreshed by the same read.
- P10 L (reportPage.behaviour). The same page re-rendered with IMG added shows the picture parts, keeps the shown section, and does not return to the story. Mutation: remount the page on data change.
- P11 R (reportChecked). A fast read returns a page and the report read then answers page null: the screen ends on the miss screen with no crash; the latest server answer is shown, accepted by default and reversible.
- Re-pin: reportChecked C12 "stored" (:371-385). If it pins one call, it is re-pinned to two in C1, with the prior expectation kept in a dated comment. Existing W1 to W18 and C1 to C13 otherwise stay green unchanged.
- Cite re-pins (C1, no new test): fix-tune.logic.test.ts:92-97, search-reports-left.logic.test.ts:138-141 and its census mirror case stay green after the six cites move to the hook's new line, and are red if the cites are left at :354.
Storeys (C2):
- S1 R (media-contract.logic). The contract validator refuses storeys 1, 5 and 9 for a main key, a side key and a concept key, and accepts 2, 3 and 4. The task-485 rule-set case (storeys 3 and 2) still passes.
- S2 R (admin-media.infra). POST with storeys 5 answers 400 validation, with no INSERT, no audit and no storage call.
write.ts (C3):
- W1 (admin-media.infra). Every existing route case stays green after the move (unchanged assertions), including the first-line auth pin (:570-583).
- W2 R (admin-media.infra). storeMediaAsset with a failing storage upload logs ROLLBACK and the stage media_upload_storage, and returns storage_upload_failed. Called directly, not through the route.
- W3 R (db/media-assets.db.test.ts :196-197). routeCols reads the INSERT column list from write.ts. It is red once the INSERT leaves route.ts, and green after the re-point.
- W4 R (admin-media.infra). checkPlace answers PLACE_TAKEN, POSITION_TAKEN and NOT_A_CONCEPT with the route's exact bodies.
- I2 R (migration-341 :17 and :93). ROUTE re-pointed to src/lib/media/write.ts. The INSERT regex matches there.
- surface-registry.infra.test.ts:113 (no new test) stays green because C1 and C3 regenerate the registry. It is red if either commit leaves it.
Import (C4; media-import.logic.test.ts; tiny images generated in the test with the installed sharp 0.34.5, loaded as in section 4 C4; in-repo sample names; temporary folders from fs.mkdtemp under os.tmpdir, never ~/Buildo-scratch):
- I1 R. A current-form concept name parses to (option, house, form, corner, storeys, band, position, style).
- I2b R. A legacy name gains o1__. A detached_houseplex-pitched stem (o3 and o8) is refused. `.jpg.jpeg` is normalised.
- I3 R. Manifest main and side rows become report_image main rows with the right rule at position 0. A stored main at position 0 for the same place refuses that row as taken.
- I4 R. Each refusal by name with zero writes: (a) unparsable, (b) Pasted png, (c) Copy of, (d) same sha256 naming the plain file, (e) two at one place (both refused), (f) a --from inside the repo, (g) an unreadable file, (h) an existing output or a two-into-one output, (i) over the limit, (j) storeys 5 and a band outside the bands, (l) blueprint position 6.
- I5 R. The dry-run text: one LOAD line per file, the concept grid with the empty and short sentences, the Blueprints line, exit codes 0 and 1.
- I6 R. AC #14: for one file, the import's row equals the row the route builds (buildMediaRow through requestValidator and buildRule), field by field: kind, role, scenario_key, rule, position, concept link, alt, mime, bytes.
- I7 R. The --write pre-pass refuses the whole run on one bad file. The fake db and storage record zero calls.
- I8 R. Storage fails on file 3 of 5. Files 1 and 2 stand, file 3 is compensated, and the run stops and prints the re-run line.
- I9 R. Export: a generated 3000x1500 JPEG with EXIF orientation 6 becomes a WebP 1000x2000 (rotated, long side 2000). A 800x600 input is not enlarged. Its bytes are at or under the limit. The source is unchanged (sha256 before and after).
- I10 R. Export refusals: it exports the rest, lists the refusals and exits 1. sharp missing exits 2 with the stop text (module loader stubbed).
- I11 R. export-report.json and the run record are written once, last.
- I12 R. No credential value in stdout or stderr (a fake key, password and token are planted and searched for).
- I13 R. --out inside the repo is refused.
- I14 R. A non-admin sign-in is refused before any write.
- I15 R. --skip-taken prints SKIP for a taken place and writes the rest. Without it, the run is refused.
- I16 R. The rename rule data in media-import-rules.json matches picture_keys (one option for detached_house plus pitched).
- I17 R. A run-record write error exits 2 after printing the rows written.
Later blueprint (C5):
- D1 R. A concepts-only run needs no blueprint (the default).
- D2 R. A blueprint-only run resolves a stored concept. The INSERT carries that id.
- D3 R. A blueprint-only run with no stored concept is refused by name with zero writes.
- D4 R. A dry run with no db says "concept to be resolved at write" and exits 0.
- D5 R. A stored row of role main is refused (NOT_A_CONCEPT).
- D6 R. Place 6 is refused.
- D7 R. A taken blueprint place is refused.
- D8 R. A blueprint in the same run takes the run's concept id first.
- D9 R. A stem whose style word differs from the stored alt is refused.
- D10 R. A legacy-named blueprint stem resolves through the rename rule.
Side render (C6; report-pictures-render.logic.test.ts):
- R1 R. sideLine parsed (:2327 form).
- R2 R. An unclean or unreadable values file stops.
- R3 R. With no file, every row renders at zoom 1.00, move 0.0, 0.0.
- R4 R. One still gives four uploads with the /side key, role main, at 1600x824.
- R5 R. A row with no key is listed "not made".
- R6 R. An unknown roof stops.
- R7 R. Storeys outside 2, 3, 4 stops.
- R8 R. The manifest gains side rows.
- Existing rowToUpload pins (:167-188) stay unchanged. Lock (h) at :241 (the four node: static imports) stays green unchanged.
Renovation keys (C7):
- K1 R (report-pictures.logic :517). Side keys 8 to 14 (toHaveLength(14)). The :554 label-file pin changes from "names keys of Options 1 to 4 only" to Options 1 to 4 and 7.
- K2 R (media-contract.logic :213-222). The side keys equal the o1 to o5 mains plus the six o7 mains, each with /side, with their side_row list and words.
- K3 R (media-contract.logic :183-203). KEPT_O7 and the startsWith check include the six /side twins.
- K4 R (report-pictures.logic). sideKeyOf gives `<o7 key>/side` for each renovation option, with pictures.ts unchanged. A renovation side key with no stored row draws nothing.
- K5 R (media-contract.logic :343-356). The help line names all keys (PICTURE_KEYS.length 26 to 32; placeHelpOf).
- K6 R (report-pictures.logic). report-side-labels.json keys include the six, and each maps to an existing rows entry.
- R9 R (report-pictures-render). Rows 7 and r1 to r5 map to the six keys at storeys 2, 3 and 4.
Counts and pins that must NOT move: admin-media.golden count 99 (:44); the non-null pin for useParcelLookup.ts at 1; TG3 and TG4 in report-page.logic (557's; untouched); report-schema gap counts (557's; untouched).

6. READERS (plan-readers on the ruled line plus the one added path, with package.json and package-lock.json removed under Remedy A)
On the Files line or under a Files-line folder: mobile/src/hooks/useParcelLookup.ts; mobile/__tests__/useParcelLookup.test.ts; mobile/__tests__/reportChecked.behaviour.test.tsx; mobile/__tests__/reportPage.behaviour.test.tsx; src/tests/media-contract.logic.test.ts; src/tests/report-pictures.logic.test.ts; src/tests/admin-media.infra.test.ts; src/tests/migration-341-media-assets-picture-role.infra.test.ts; src/tests/db/media-assets.db.test.ts; src/tests/surfaces/report-pictures-render.logic.test.ts; scripts/surfaces/report-pictures.ts; src/tests/fixtures/surfaces/admin_media_upload/; src/tests/fixtures/surfaces/admin_media_delete/; docs/reports/red-evidence/MF-158/; src/tests/fixtures/report-page/ and src/tests/fixtures/surfaces/report/ (listed expected unchanged, see the section 8 line).
Not changed:
- mobile/app/(app)/parcel-tool/: not changed, the screens call the hook's exports whose names, arguments and return shapes stay the same
- mobile/app/(app)/parcel-tool/[parcelId].tsx: not changed, it imports useReportScreen (line 26), whose name, arguments and return shape stay the same; only when the report read is sent changes, and P3 to P10 test that
- mobile/app/(app)/parcel-tool/account.tsx: not changed, it imports only useParcelEntitlement (line 21), and the three edited hook lines 164, 194 and 298 are not in that function
- mobile/app/(app)/parcel-tool/delete-account.tsx: not changed, it imports only useParcelEntitlement (line 14), which the fast-read fix does not touch
- mobile/app/(app)/parcel-tool/disambiguate.tsx: not changed, it imports useParcelSearch and ParcelLookupSchemaError (line 16), neither of which the edited lines 164, 194 or 298 belong to
- mobile/app/(app)/parcel-tool/index.tsx: not changed, it imports useParcelEntitlement, useParcelSearch and ParcelLookupSchemaError (line 29), none of which the fast-read fix touches
- mobile/app/(app)/parcel-tool/semi-question.tsx: not changed, it calls useStoreAnsweredLookup and useParcelLookup with the same arguments; only the report entry's dataUpdatedAt becomes 0, which P2 and P7 test
- mobile/src/components/parcel/MaxbldAppGate.tsx: not changed, it imports hook exports whose signatures and return values the fix leaves the same
- mobile/src/hooks/useTrackedLots.ts: not changed, it imports from the hook but reads none of the three changed lines
- mobile/src/hooks/useWallState.ts: not changed, it reads hook exports whose signatures and wall behaviour the fix does not alter
- mobile/__tests__/accountPage.behaviour.test.tsx: not changed, it mocks or renders the hook for the account page and never sends a fast read
- mobile/__tests__/lotMapPage.behaviour.test.tsx: not changed, it renders the lot map, which does not use the report-screen reads
- mobile/__tests__/maxbldAppGate.behaviour.test.tsx: not changed, it tests the gate's entitlement path, not the fast or report read order
- mobile/__tests__/parcelSearchScreen.behaviour.test.tsx: not changed, it tests search and entitlement, which do not touch the report-entry writes
- mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx: not changed, its gate signals are timestamps and settled answers, which the stale write leaves stable; it is run in C1 as the proof
- mobile/__tests__/reportScreen.mount.behaviour.test.tsx: not changed, it pins the mount order, which is unchanged because the fast read still goes first; it is run in C1 as the proof
- mobile/__tests__/semiQuestionPage.behaviour.test.tsx: not changed, it pins the semi page's seeding calls, and storeAnsweredLookup keeps the same two writes, with one option added to the second
- mobile/__tests__/useAnswerParcelLookup.hook.test.tsx: not changed, it pins the answer mutation's calls, not the report entry's dataUpdatedAt
- mobile/__tests__/spec99.mandates.lint.test.ts: not changed, it lints the Spec 99 mandate lines; the :245 row keeps its four cells and only its third cell gains a note
- mobile/scripts/check-spec99-matrix.mjs: not changed, it reads only the §3.1 profile-field table, which this card does not touch
- mobile/__tests__/appIcon.test.ts: not changed, it reads mobile package names from package.json and the lockfile, neither of which this card changes
- mobile/__tests__/expoSdkPins.test.ts: not changed, it pins the Expo SDK package versions, and this card changes no package file
- mobile/__tests__/nitroJsiHook.test.ts: not changed, it reads the nitro package entries in package.json, which stay byte for byte the same
- mobile/scripts/safe-start.mjs: not changed, it reads package.json scripts only, and this card adds no script entry
- scripts/analysis/step-validate.mjs: not changed, it parses package.json scripts and the pre-push file, and neither gains an entry
- scripts/generate-step-handbook.mjs: not changed, it lists package.json scripts, and none is added or renamed by this card
- scripts/analysis/src-sql-ledger.mjs: not changed, it is the ledger's writer and is run with --write then --check in C3 and C5
- scripts/violations/generate-surface-registry.mjs: not changed, it reads Spec 126 headings for the registry; a dated note under 11a.7 adds no heading
- src/lib/media/contract.ts: not changed, it compiles the contract JSON through z.fromJSONSchema, which already allows the enum keyword
- src/lib/media/list.ts: not changed, it lists PICTURE_KEYS and admin_words generically, so six new keys appear as places with no code change
- src/lib/media/surfaces.ts: not changed, it reads the contract and content files generically by key, and no key it names is renamed
- src/lib/report-projection/pictures.ts: not changed, sideKeyOf is generic over the side keys and finds the six new ones from the data (K4 proves it)
- src/lib/surfaces/report/core.ts: not changed, it reads only max_blueprints from report-images.json, and that value does not move
- src/tests/admin-media.security.test.ts: not changed, it tests the route's auth and denial answers, which stay in route.ts unchanged
- src/tests/admin-report-preview-live.logic.test.ts: not changed, it reads package.json scripts, and this card adds no script entry
- src/tests/backlog/check-lane-close.logic.test.ts: not changed, it reads the lane-close rules naming these paths as text and checks no content of them
- src/tests/backlog/rule-lists-table.logic.test.ts: not changed, it reads these paths as rule-list sources; a moved INSERT breaks none of its rows, and no package file changes
- src/tests/backlog/rule-lists.logic.test.ts: not changed, it reads package.json script names for the rule tools, which are unchanged
- src/tests/consumer-parcel-lookup.infra.test.ts: not changed, it reads the parcels-lookup census entry, not the media upload entry this card edits
- src/tests/fix-tune.logic.test.ts: not changed, D15 (lines 92-97) finds useParcelEntitlement by its text and compares its line with the descriptor cites, which C1 re-pins to the new line; the tunables it reads are unchanged
- src/tests/gate-consumer-registry.infra.test.ts: not changed, it checks ledger rows against the consumer registry; the route row becomes a write.ts row with the same table
- src/tests/hooks-composition.infra.test.ts: not changed, it pins the hook command list in package.json and .husky, and neither changes
- src/tests/non-null-assertion-comment.logic.test.ts: not changed, the pin for useParcelLookup.ts stays 1, because the fix adds no non-null assertion to the hook
- src/tests/spec-notes-1b.logic.test.ts: not changed, it reads its own dated notes in Spec 126 and the census, and both are kept byte for byte
- src/tests/surfaces/contract-binding.logic.test.ts: not changed, it binds admin_media hit.web.json to the contract, and that golden does not fingerprint the edited files
- src/tests/surfaces/mcfront-proof.infra.test.ts: not changed, it reads package.json scripts and Spec 126 sections, which keep their headings and entries
- src/tests/surfaces/mcfrontend-status.infra.test.ts: not changed, it reads the Spec 126 status block and the 11b.3 pointer, which are not touched
- src/tests/surfaces/render-smoke.logic.test.ts: not changed, its pin row lists surfaces, and none is added or removed by this card
- src/tests/surfaces/report-image-select.logic.test.ts: not changed, it reads selectors, bands, frames and storey_sets, which stay unchanged; picture_keys is not read
- src/tests/surfaces/report-image-select.regression.test.ts: not changed, it reads the selector config of report-images.json, which this card leaves the same
- src/tests/surfaces/rules-acc-notes.logic.test.ts: not changed, it reads its own task-387 dated note in Spec 126, which is kept unchanged
- src/tests/surfaces/screen-fixture.ts: not changed, it uses the Spec 126 path as an identity string and never reads the spec body
- src/tests/surfaces/search-reports-left.logic.test.ts: not changed, it finds useParcelEntitlement by its text (lines 138-141) and compares the entitlement descriptor and its census mirror, whose cites C1 re-pins together to the new line
- src/tests/surfaces/surface-validate.logic.test.ts: not changed, it validates report fixtures against the contract's report shape; the storeys and enum changes touch only the upload request
- src/tests/test-db-setup-guard.logic.test.ts: not changed, it reads package.json test scripts, and no script entry is added or edited
- src/tests/verify-vercel-env.logic.test.ts: not changed, it reads package.json scripts and env names, and no env name is added by the import tool
- src/tests/web-library-css.logic.test.ts: not changed, pinProblems checks the PINNED and NOT_INSTALLED lists, and nothing is added to package.json
- src/tests/policy-checks-chk3.logic.test.ts: not changed, it builds its own ledger and package.json in a temporary folder and never reads the real ledger
- src/tests/policy-checks-chk5.logic.test.ts: not changed, it writes its own ledger rows into a temporary folder for each case
- scripts/analysis/policy-checks.mjs: not changed, it is the ledger's reader, and this card adds no ledger row and no dependency key
- scripts/analysis/policy-checks/lib.mjs: not changed, it loads the ledger rows generically, and this card adds no ledger row
- src/tests/bylaw-layer2-vocab.logic.test.ts: not changed, it reads package.json scripts for the by-law tools, which keep every entry
- src/tests/bylaw-lq1-sideyard-shift-survivor.logic.test.ts: not changed, it reads package.json scripts for the by-law tools, which keep every entry
- src/tests/bylaw-m435-blank-wall-emit.logic.test.ts: not changed, it reads package.json scripts for the by-law tools, which keep every entry
- src/tests/bylaw-m435-blank-wall-reach.logic.test.ts: not changed, it reads package.json scripts for the by-law tools, which keep every entry
- src/tests/bylaw-m72-forms.logic.test.ts: not changed, it reads package.json scripts for the by-law tools, which keep every entry
- src/tests/bylaw-mb27l2-mech-attic.logic.test.ts: not changed, it reads package.json scripts for the by-law tools, which keep every entry
- src/tests/bylaw-p3-dsl.logic.test.ts: not changed, it reads package.json scripts for the by-law tools, which keep every entry
- src/tests/bylaw-s8-check.infra.test.ts: not changed, it reads package.json scripts for the by-law tools, which keep every entry
- src/tests/bylaw-slice-crosscheck.infra.test.ts: not changed, it reads package.json scripts for the by-law tools, which keep every entry
- src/tests/bylaw-switchboard-confidence.logic.test.ts: not changed, it reads package.json scripts for the by-law tools, which keep every entry
- src/tests/compute-parcel-cost-scenario.logic.test.ts: not changed, it reads package.json scripts for the compute tools, which keep every entry
- src/tests/customer-report-compute.logic.test.ts: not changed, it reads package.json scripts for the compute tools, which keep every entry
- src/tests/cutover.infra.test.ts: not changed, it reads package.json scripts for the cutover tools, which keep every entry
- src/tests/deepseek-exec-fences.infra.test.ts: not changed, it reads package.json scripts for the exec tool, which keeps every entry
- src/tests/deepseek-exec-kill-tree.infra.test.ts: not changed, it reads package.json scripts for the exec tool, which keeps every entry
- src/tests/parcel-cost-scenario.logic.test.ts: not changed, it reads package.json scripts for the compute tools, which keep every entry
- src/tests/pipeline-observability.infra.test.ts: not changed, it reads package.json scripts for the pipeline tools, which keep every entry
- src/tests/policy-checks-chk3.logic.test.ts reads package.json in a temporary folder only; see its line above
- src/tests/property/: not changed, its two tests read package.json scripts for the compute tools, which keep every entry
- src/tests/report-compute-owner-input.logic.test.ts: not changed, it reads package.json scripts for the compute tools, which keep every entry
- src/tests/report-compute-phases.logic.test.ts: not changed, it reads package.json scripts for the compute tools, which keep every entry
- src/tests/steps/: not changed, every test under it reads package.json scripts or the vitest setup, and this card changes no package file
- src/tests/parcel-tool-meter.logic.test.ts: not changed, T14b (line 334) reads the identity, guards, metering, outputs and errors classes of the entitlement descriptor; C1 changes only the three sharing cites, which it does not read
- src/tests/surface-registry.infra.test.ts: not changed, it names the registry path (line 27) and checks it equals a fresh generator run (line 113); C1 and C3 regenerate the registry, so it stays green unchanged
- Golden and generated folders:
- docs/reports/golden/: not changed, these step goldens are reached only through package.json scripts in the step violation tests, and no script changes
- src/tests/fixtures/layer3/: not changed, these by-law fixtures reach this card only through package.json scripts, which are unchanged
- src/tests/fixtures/bylaw/: not changed, this by-law fixture reaches this card only through package.json scripts, which are unchanged
- src/tests/fixtures/cost/: not changed, these cost fixtures reach this card only through package.json scripts, which are unchanged
- scripts/steps/_schema/fixtures/: not changed, these step-schema fixtures reach this card only through package.json and the ledger schema, neither of which changes form
- mobile/__tests__/fixtures/: not changed, these situation and surface fixtures carry no fast-read timing and no media contract field
- scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json: not changed, task-557's path; report-page-capture.ts --check in C2 and C7 must leave it byte for byte the same
- The other folders under src/tests/fixtures/surfaces/ (admin_advertiser_entry, admin_lot_size_revert, admin_media, admin_offers, admin_placements, mobile_parcel_account, mobile_parcel_disambiguation_map, mobile_parcel_opening, mobile_parcel_search, mobile_parcel_semi_question, mobile_parcel_wall, mobile_tracked_lots, report_house_details_entry, report_lot_size_entry, report_lot_size_entry_area, web_account, web_account_delete, web_checkout_cancel, web_checkout_success, web_help, web_landing, web_maxbld_error, web_plans, web_privacy, web_terms): each not changed. Their fingerprints name none of the edited files (checked by grep: only admin_media_upload and admin_media_delete fingerprint media-contract.json or the upload content file). Each is written as its own line, "<folder>/: not changed, the goldens fingerprint none of the files this card edits, checked by grep", when the plan is saved.
- src/tests/fixtures/surfaces/admin_advertiser_entry/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); the tool links them only through the Spec 126 path string in screen-fixture.ts and the census copy in rule-lists-table.logic.test.ts:265
- src/tests/fixtures/surfaces/admin_lot_size_revert/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); they are reached only through screen-fixture.ts and the census copy in rule-lists-table.logic.test.ts:265
- src/tests/fixtures/surfaces/admin_media/: not changed, the list goldens fingerprint the list surface only and name no picture key and no storeys value; contract-binding.logic.test.ts:64 checks only the contract_admin_media_list refs in hit.web.json, which this card keeps
- src/tests/fixtures/surfaces/admin_offers/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); they are reached only through screen-fixture.ts and the census copy in rule-lists-table.logic.test.ts:265
- src/tests/fixtures/surfaces/admin_placements/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); they are reached only through screen-fixture.ts and the census copy in rule-lists-table.logic.test.ts:265
- src/tests/fixtures/surfaces/mobile_parcel_account/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); the census entries that rule-lists-table.logic.test.ts:265 and :593 read are not the upload entry this card edits
- src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); they are reached only through screen-fixture.ts and the census copy in rule-lists-table
- src/tests/fixtures/surfaces/mobile_parcel_opening/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); they are reached only through screen-fixture.ts and the census copy in rule-lists-table
- src/tests/fixtures/surfaces/mobile_parcel_search/: not changed, the search goldens hold no fast-read or report-entry value; search-reports-left.logic.test.ts:29 finds useParcelEntitlement in the hook by its text, and the fix does not touch that function
- src/tests/fixtures/surfaces/mobile_parcel_semi_question/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); they are reached only through screen-fixture.ts and the census copy in rule-lists-table
- src/tests/fixtures/surfaces/mobile_parcel_wall/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); the census entries that rule-lists-table.logic.test.ts:265 and :595 read are not the upload entry this card edits
- src/tests/fixtures/surfaces/mobile_tracked_lots/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); they are reached only through screen-fixture.ts and the census copy in rule-lists-table
- src/tests/fixtures/surfaces/report_house_details_entry/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); they are reached only through screen-fixture.ts and the census copy in rule-lists-table
- src/tests/fixtures/surfaces/report_lot_size_entry/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); they are reached only through screen-fixture.ts and the census copy in rule-lists-table
- src/tests/fixtures/surfaces/report_lot_size_entry_area/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); they are reached only through screen-fixture.ts and the census copy in rule-lists-table
- src/tests/fixtures/surfaces/web_account/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); they are reached only through screen-fixture.ts and the census copy in rule-lists-table
- src/tests/fixtures/surfaces/web_account_delete/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); they are reached only through screen-fixture.ts and the census copy in rule-lists-table
- src/tests/fixtures/surfaces/web_checkout_cancel/: not changed, this buildGoldens file names none of this card's edited files in its fingerprint (grep at d7e09ba); it is reached only through screen-fixture.ts and the census copy in rule-lists-table
- src/tests/fixtures/surfaces/web_checkout_success/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); they are reached only through screen-fixture.ts and the census copy in rule-lists-table
- src/tests/fixtures/surfaces/web_help/: not changed, this buildGoldens file names none of this card's edited files in its fingerprint (grep at d7e09ba); it is reached only through screen-fixture.ts and the census copy in rule-lists-table
- src/tests/fixtures/surfaces/web_landing/: not changed, these two landing goldens name none of this card's edited files in their fingerprints (grep at d7e09ba); the landing sample they draw from is checked with report-page-capture.ts --check in C2 and C7
- src/tests/fixtures/surfaces/web_maxbld_error/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); they are reached only through screen-fixture.ts and the census copy in rule-lists-table
- src/tests/fixtures/surfaces/web_plans/: not changed, these buildGoldens files name none of this card's edited files in their fingerprints (grep at d7e09ba); they are reached only through screen-fixture.ts and the census copy in rule-lists-table
- src/tests/fixtures/surfaces/web_privacy/: not changed, this buildGoldens file names none of this card's edited files in its fingerprint (grep at d7e09ba); it is reached only through screen-fixture.ts and the census copy in rule-lists-table
- src/tests/fixtures/surfaces/web_terms/: not changed, this buildGoldens file names none of this card's edited files in its fingerprint (grep at d7e09ba); it is reached only through screen-fixture.ts and the census copy in rule-lists-table
- On the Files line, expected unchanged: src/tests/fixtures/report-page/ (generated by report-page-capture.ts). The lane expects no diff there: report-page-capture.ts --check runs in C2 and C7 and must show none, because PAGE_FP_FILES (report-page-capture.ts:28) does not read media-contract.json. If --check shows a diff, the lane restores the files, names the diff and hands back (RR-0570 form); it does not commit them. The folder is on the line only so that the tool links it to media-contract.json, report-images.json and report-side-labels.json, and task-557 owns its changes.
- On the Files line, expected unchanged: src/tests/fixtures/surfaces/report/ (generated by report-capture.ts). The lane expects no diff there: report-capture.ts --check runs in C7 and must show none, because core.ts reads only max_blueprints from report-images.json and that value does not move. If --check shows a diff, the lane restores, names the diff and hands back, as above.
- scripts/surfaces/house-details-golden-capture.ts: not changed, it only reads page_house_details_open.mobile.json under src/tests/fixtures/report-page/props (lines 26 and 29), which this card leaves unchanged and never runs this script against
- scripts/surfaces/report-page-capture.ts: not changed, it reads loading_checked.mobile.json from src/tests/fixtures/surfaces/report (lines 229 and 253) as input; this card only runs it with --check and edits neither the script nor that golden
- src/app/admin/report-preview/goldens.ts: not changed, it imports permitted.web.json from src/tests/fixtures/surfaces/report (line 5) for the admin preview, and this card writes nothing under that folder
- src/lib/placements/preview.ts: not changed, it imports ad_slot_present.web.json from src/tests/fixtures/surfaces/report (line 15), which this card leaves unchanged since report-capture.ts runs only with --check
- src/tests/surfaces/report-compare.logic.test.ts: not changed, line 85 uses the report-page path only inside a string to prove routeProblems refuses a fixture import; it reads no golden that this card moves
- mobile/__tests__/reportScreens.golden.test.ts: not changed, line 888 reads page_house_details_open.mobile.json under src/tests/fixtures/report-page/props, which this card leaves unchanged (it runs --check only)
- src/tests/mctest/sweep.logic.test.ts: not changed, line 35 names page_v21.mobile.json under src/tests/fixtures/report-page/props as a sweep input, and this card commits nothing under that folder
- src/tests/parcels-lookup-page.logic.test.ts: not changed, line 73 reads page_v21.mobile.json (response_fixture and view) under src/tests/fixtures/report-page/props, which this card leaves unchanged; its :249 skip pin is AC #11
- src/tests/placements-preview.logic.test.ts: not changed, line 55 compares previewResponse keys with ad_slot_present.web.json under src/tests/fixtures/surfaces/report, which this card leaves unchanged
- src/tests/report-page-expiry-floor.logic.test.ts: not changed, its pin row (pin-tests.mjs:63) checks the expires_at floor of the src/tests/fixtures/report-page goldens, and this card writes none of them
- src/tests/surfaces/report-neighbourhood-source.logic.test.ts: not changed, line 125 clones the response_fixture of src/tests/fixtures/report-page/v21.web.json, which this card leaves unchanged
- src/tests/surfaces/report-projects-part.logic.test.ts: not changed, line 27 clones the response_fixture of src/tests/fixtures/report-page/v21.web.json, which this card leaves unchanged
- src/tests/surfaces/report-shell-fields.logic.test.ts: not changed, line 68 reads the response_fixture of src/tests/fixtures/report-page/v21.web.json, which this card leaves unchanged
- src/tests/surfaces/web-landing.logic.test.ts: not changed, line 453 reads the concepts key of src/tests/fixtures/report-page/gallery.web.json, which this card leaves unchanged (report-page-capture.ts runs --check only)

7. RECORDS AND IDS
Ids claimed: MF-158
Database: adds no table, the import writes rows into the existing media_assets table and the surface-media bucket under migrations 300 and 341; no migration
- Prereg: prereg-MF-158-1.json, round 299. rules[] is empty: no Spec 135 row is cited, and the OWED scratch-mock and tunables rules are named in words only. Pre-registered by-law moves: none. The CoA totals are copied by script from prereg-MF-157-1.json. It is committed alone in C0.
- Panel: docs/reports/panels/MF-158.json, in C0, then updated with the OUTPUT panel record at close.

8. GENERATED OUTPUTS AND WRITERS (each regenerated only by its named writer)
- The 10 admin goldens: buildGoldens (src/tests/surfaces/surface-goldens.ts:106), with only the 10 on-line paths written, in C2 and C7. admin-media.golden.test.ts (not on the line) then passes at count 99. Any other path the build would change is restored and named.
- src-sql-ledger.json: `node scripts/analysis/src-sql-ledger.mjs --write`, then `--check`, in C3 and C5.
- docs/reports/generated/127-surface-registry.md is regenerated with node scripts/violations/generate-surface-registry.mjs and then --check, at the end of C1 (the cite useParcelLookup.ts:354) and of C3 (the media sentence, three times).
- The same plain run also writes docs/reports/generated/127-surface-review-queue.md. That file holds neither the media sentence nor the :354 cite (grep: 0), so it is expected byte for byte the same. If it moves, the lane restores it, names it and hands back (it is not on the Files line). The generator's --check also proves the descriptors equal their census entries.
- No lockfile, package.json or policy-ledger write: sharp 0.34.5 is already in the root lockfile at :21144 as next's optional dependency, and no dependency key is added (Remedy A).
- census/contracts.json and the descriptors: by hand. In C1, the three entitlement cites in each. In C3, one sentence in each of the three media descriptors and their three census entries.
- Must stay unchanged, checked: both folders are on the Files line only to satisfy the readers list, not as planned changes; web_landing.sample.json and src/tests/fixtures/report-page/ (report-page-capture.ts --check, C2 and C7); src/tests/fixtures/surfaces/report/ (report-capture.ts --check, C7); src/lib/report-projection/pictures.ts; admin-media.golden.test.ts.
- The lane's rule for src/tests/fixtures/report-page/ and src/tests/fixtures/surfaces/report/: it runs report-page-capture.ts and report-capture.ts with --check only, never in write mode. It commits nothing under either folder. On any diff it restores the files, names the diff and hands back (RR-0570 form).
- Shared path: task-126 now shares src/tests/fixtures/report-page/ and src/tests/fixtures/surfaces/report/ with task-557 on the Files line. Under the fold rule (Spec 137 §7.4 R5), whichever card closes first folds only when the other is not in output review or grounded. task-126 does not merge the board into its branch before its close (Remedy-Grounder-M5).
- If any of these changes: restore, name, and stop-and-hand-back (RR-0570 form).

9. SIZE (bytes of review diff; tests x1.4 included; evidence about 2,000 per file; deleted lines counted in full; a long single line rewritten whole counted twice)
- Phone fix code (3 lines + 3 comment blocks): 1,500 / 2,500
- Entitlement cite re-pins (three lines in the descriptor and three in the census, each rewritten): 600 / 1,000
- Storey enum + help.storeys line: 800 / 1,800
- write.ts + route move (the route block :155-251, about 6,500, counted on both sides as about 13,000): 14,000 / 16,500
- findStoredConcept and its ledger regeneration (C5): 2,000 / 2,800
- media-import.ts, dry run, write, export, rename: 32,000 / 41,000
- media-import.ts, later link (C5): 8,000 / 11,000
- media-import-rules.json: 1,000 / 1,800
- report-pictures.ts --side: 10,000 / 13,500
- Ledger, upload descriptor (:59 is 143 bytes; the new sentence about 300) and census: 3,000 / 4,500
- Delete and list descriptor sentences (:59 of each, 144 bytes, rewritten) and their two census entries: 1,400 / 2,000
- Renovation keys data (six entries of about 210 bytes in report-images.json, six enum lines of about 50, six label keys of about 60): 2,000 / 3,500
- help.scenario_key rewritten whole (2,476 deleted + about 3,100 added): 5,600 / 6,200
- Tests P1 to P11 + C12 re-pin: 15,500 / 22,100
- Tests S1, S2: 5,500 / 8,000
- Tests W1 to W4, I2, the db re-point: 3,300 / 4,700
- Tests I1 to I17: 33,500 / 43,500
- Tests D1 to D10: 9,000 / 12,000
- Tests R1 to R8: 9,500 / 13,500
- Tests K1 to K6, R9: 6,500 / 9,500
- Generated: goldens x2 (about 1,200 each pass) and ledger x2: 3,000 / 4,000
- Generated: surface registry, line 1298 (338 bytes) in C1 and lines 4263, 4333 and 4403 (369 bytes each) in C3, each rewritten whole: 2,900 / 3,500
- Specs: the Spec 99 :245 row (399 deleted + about 1,000 added) and the Spec 126 note (about 1,800 to 3,000): 3,200 / 4,500
- Prereg and panel: 6,500 / 10,000
- Evidence: 2 files per code commit x 7 = 14 files: 28,000 / 30,000. The scope ruling priced 18,000 / 25,000. Included here at the measured file count.
- Bottom-up total: about 208,000 / 273,000 (the rows sum to 208,300 / 273,400; Remedy A removed package.json 300 / 500, the policy-ledger row 300 / 500 and the lockfile 1,500 / 5,000; the folded 2026-12-11 findings add 6,400 / 8,600). Registered (A1 method, scope ruling A): expected 238,000; STOP 294,000 (the lane halts and a grounder rules); STOP-AND-REPORT 350,000 (the review is divided into parts). The high stays under STOP by about 20,600.

Per commit (expected / high / own cap):
- C0: 6,500 / 10,000 / cap 10,000
- C1: 22,300 / 30,500 / cap 31,000
- C2: 11,500 / 16,300 / cap 17,000
- C3: 27,900 / 34,300 / cap 35,000
- C4: 72,500 / 92,300 / cap 100,000
- C5: 23,000 / 29,800 / cap 30,000
- C6: 23,500 / 31,000 / cap 31,000
- C7: 18,100 / 23,200 / cap 24,000
- C8: 3,200 / 4,500 / cap 5,000

The card is over about 150,000, so it is reviewed in parts:
- Part 1, C0 to C3: 68,200 / 91,100.
- Part 2, C4 and C5: 95,500 / 122,100.
- Part 3, C6 to C8: 44,800 / 58,700.

A commit over its cap halts that commit and goes to a grounder. The card over 294,000 halts the lane (STOP).

10. M5 REPORT METHOD
- Command: `git diff --numstat <C0 parent>..HEAD -- mobile/src src/lib src/components`.
- Expected: mobile/src about +8/-4 (hook lines and comments); src/lib about +200/0 (write.ts); src/components 0. route.ts (src/app) is reported apart, at about -100/+15.
- Deleted: the route's INSERT, audit and storage block, moved whole.
- Reused: requestValidator, decodeDataUrl, roleIssues, pathFor, readMediaLimits, buildRule, createMediaStorage, writeAdminAudit, withTransaction, pool, outsideRepo, and the report-pictures parse helpers.

11. STEPS OUTSIDE THE LANE (not this card's)
- task-544: the test-stack rehearsal load, then the dev load on the operator's typed GO in his terminal with his admin sign-in (RR-0709), and the phone walk (AC #18).
- The orchestrator downloads the Drive originals to a scratch folder outside the repo (operator item 4 default) and runs --export. This card never opens Drive, and no test reads a scratch folder.
- The operator dry-run cross-check against the 60-prompt name list is an operator step, not a test.

12. ACCEPTANCE LINES WITH INSTRUMENTS
- #1 Prereg committed alone. Instrument: C0's git show --stat. Planned.
- #2 Failing tests written into the plan. Instrument: section 5 (one list). Met in this plan.
- #3 write_scope in the brief. Instrument: the brief front matter equals the Files line. Owed at launch.
- #4 PLAN panel with the lens set. Instrument: docs/reports/reviews/task-126 round 2 files. Owed.
- #5 Fold grounder. Instrument: FOLD-CHECK.md. Owed.
- #6 Red first, then green. Instrument: MF-158/C1 to C7 -red and -green files. Planned.
- #7 OUTPUT panel record. Instrument: MF-158.json updated in the close commit. Planned.
- #8 Queue row first. Instrument: the MF-158 row in the McFrontend queue committed before the re-issue (D1). Owed to the orchestrator.
- #9 Instrument: P3 red, then green.
- #10 Instrument: P4, P6 and P8 locks, plus reportChecked W1 to W18 and C1 to C13 and the reportScreen mount and gateStability tests, green unchanged except the C12 re-pin. The C12 re-pin is named, so "existing tests unchanged" is NOT MET for C12 alone; the reason is that the report read now follows a stored page by design.
- #11 Instrument: src/tests/parcels-lookup-page.logic.test.ts:249 green, and lookup-flow.ts is untouched.
- #12 Instrument: I5 and D4.
- #13 Instrument: I4 (a to l) and I7.
- #14 Instrument: I6.
- #15 Refuse, ruled. Instrument: S1 (1, 5, 9 in the validator), S2 (route), I4j (import).
- #16 Instrument: R1 to R8, the manifest side rows, and R9. The by-hand route stays as the fallback (download the stills from the tuner).
- #17 The import loads on the test stack first, and dev only on the typed GO. NOT MET on this card by design: the loads are task-544's (RR-0477, RR-0709). The tool writes only on --write with an admin sign-in. The grounder rules whether to re-point the line to task-544 (CONFLICTS 7).
- #18 (rewritten) Own open item, not closable by tests: the operator opens Option 1 on his phone for an interior lot of 2 storeys in a loaded band, with a stored report, and sees the main picture, the 3D concepts window and the From the side picture with his labels, and no See blueprint, Build chip or Blueprints; he opens Option 2 and sees its main picture and its From the side picture and no concepts window. Instrument: the operator's walk after task-544's dev load. OPEN at fold, so the card folds with status WAITS (TG3 accepts a WAITS owner).
- A lot whose corner, stored side.storeys or lot_size_sqm is null matches no set (select.ts:104), so it shows no picture that needs it; the import loads no default set, and AC 18 states that a null fact is a known reason for no picture.
- The proof lot is checked for all three facts, the corner, the stored side.storeys of Option 1 or 2 and lot_size_sqm, read only, after task-544's load; any null is reported to the operator.
- The corner fact is the one the stored read serves (read-stored.ts:56, a CASE on centreline_dataset_version_when_enriched), null until the centreline step has run, and a null corner shows no picture at all, main pictures included.
- #19 M1. Instrument: this plan's 15: line and sections 1 and 2. Met in this plan; the review round is owed.
- #20 (rewritten) M2: applies to the first-open picture fix and the pictures: task-559 has folded, so the evidence for Option 1 (main, From the side) and Option 2 (main, From the side) on their switch subset is generated, current to the page-table sha and green, each failed pair fixed or ruled (RR-1266); the concepts window's own comparison belongs to task-567.
- Instrument: `node scripts/analysis/report-compare.mjs run --mock ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html --sha 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076 --out docs/reports/red-evidence/MF-158/compare --set subset --options o1,o2 --card task-126`, run after C7.
- The compare's app test pages carry no pictures. The picture parts are therefore NOT MEASURED by the tool and are covered only by #18. If the harness is blocked by the environment (as recorded for MF-151), the result is NOT RUN TO A RESULT with the cause, and #20 stays open with #18.
- #21 (rewritten) M3: report-schema.mjs --check green; RS-13 strict for Option 1 and Option 2 (RS-13 landed with task-560).
- Instrument: `node scripts/analysis/report-schema.mjs --check` after C7 (flags re-read at L1 from its header). Its RS-14 (task-561, the M3 dated note) is run as well. This card adds no binding, so RS-14 is expected unchanged.
- #22 M4. Instrument: the diff touches no binding file (none under src/components or mobile/src/components is on the line). Picture places come from report-images.json (K1 to K6). Concept words come from the file names into alt (I1, I6).
- #23 M5. Instrument: section 10.
- #24 M6. Instrument: the integration seat and reality-check seat finding lines and the grounder's ruling file. Owed.
- The reality-check seat's instrument is report-schema.mjs and its outputs. Stored data is read only. The cell grid of loaded concepts is read after task-544.
- #25 M7. Instrument:
- `git diff --name-only <C0 parent>..HEAD` shows no .png, .jpg, .jpeg, .webp or .html file.
- A grep of the diff for the mock file name and for v34 page text finds none.
- The tests make images in memory or in a temporary folder.
- DoD #1 to #10: as written. DoD #8 ("nothing added the card did not name") is met through the scope ruling for --export, the later link and the renovation keys. No dependency is added: sharp is loaded undeclared (Remedy A).

13. OPERATOR ITEMS (each with its reversible default; from the scope ruling section 6)
- The modern and farmhouse collision: default, export the farmhouse only.
- What "build prints associated" means: default, the stored blueprint row.
- The dev GO and the sign-in: needs him, on task-544.
- The Drive originals: default, the orchestrator downloads them to scratch.
- The side view: default, the default view. The tuner export steps apply only if the labels look misaligned at #18.
- The RR-1081 re-saves: not blocking.
- The 18 empty places and the modern: default, not made.
- sharp: undeclared by design (Remedy-Grounder-L2, Remedy A). Declaring it later is operator-only and reversible, through a follow-up card only if he asks (RR-0693).
- The renovation side keys: default, in.
- The page-then-miss screen (P11): default, the latest server answer is shown. Reversible by keeping a drawn page when the report read answers page null.

14. NOT BUILT, AND WHO OWNS IT
- A default (rule NULL) concept set: not built, owner none (Not in scope).
- Corner 3-storey, every 4-storey, and the three interior 3-storey concept places: a later concept-only run (operator item 7).
- The held-out modern at 2000_3000 interior 2-storey: a later run after a rename to p4.
- Concepts, blueprints or build prints for any option but Option 1: Not in scope.
- Engine-made build prints (RR-1317 to RR-1320): task-568's sized proposal.
- The concepts window and its comparison: task-567.
- Files over 2,000,000 bytes: task-543 (registered, off the path).
- The loads and the walk: task-544.
- The six VIEW-S owed entries tagged task-126 in report-page.json, and their pins: closed after this card on task-564 (CONFLICTS 1).
- task-564 (narrowed, Scope-Grounder-N8, 2026-12-22) removes the six VIEW-S owed entries and re-pins TG3, TG4, the gallery pins and the gap pin. Until then task-126 stays WAITS, which TG3 accepts.
- The RR-1081 item 4 re-saves: operator, open.
- Server-side resizing: never.
- A reference-only store: RR-1067 item 4, not ruled.

Plan review round 1: 20 folded, 0 task, 0 ruling, 0 wontfix, 8 pile; grounder docs/reports/reviews/task-126/GROUNDER-PLAN.md; triage docs/reports/reviews/task-126/TRIAGE-PLAN.md
plan-compliance-inc-1#1 MED folded The card is over abo
plan-compliance-inc-1#2 MED folded The default run is c
plan-compliance-mobile-90#1 MED folded Files over 2,000,000
plan-compliance-mobile-99-p2#7 MED folded The side view: defau
plan-compliance-surface-136#8 MED folded A lot whose corner,
plan-error-paths#1 HIGH folded --skip-taken turns a
plan-error-paths#2 MED folded Otherwise it takes t
seat-integration#1 HIGH folded C1 re-pins the six c
seat-integration#2 HIGH folded docs/reports/generat
seat-integration#3 MED folded The media sentence a
seat-integration#4 MED folded The side mode adds n
seat-reality-check#1 MED folded The proof lot is che
seat-reality-check#2 MED folded The corner fact is t
seat-regression#2 MED folded P11 R (reportChecked
seat-regression#5 HIGH folded A blueprint takes th
seat-regression#6 MED folded storeMediaAsset({ db
seat-regression#8 MED folded Main and side rows f
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-10 (orchestrator; RR-1066, operator, verbatim: "Phot storage - yes but not phot uploader unless this allows us to batch photos to the cloud.", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5700; RR-1067, operator, verbatim: "yes,yes,yes", :5706, to items 1 to 3 asked at :5705; RR-1065 :5694; RR-0544; RR-1018; PLAN-485-v11 sections 2 and 7): this card builds the batch import (RR-1067 item 1): one run loads a whole folder of named pictures into the picture store. It is an admin-run tool, not a page. It reads a local folder of files. For a concept photo it parses the name concept__o<option number>__<house type>-<form>__<corner|interior>__<N>storey__<lot-size band id>__p<position>-<style>.jpeg (.jpg also; the option part per RR-1067 item 2), for example concept__o1__detached_house-pitched__interior__3storey__1000_2000__p3-traditional.jpeg. For a main picture it reads the manifest.json that task-485's tool writes. Each file becomes one media_assets row through the same contract task-485 builds (role, picture key option / house type / form, rule corner, storeys, lot_size_band, position; style into the alt words, not a selector, RR-0877), and its bytes go into the store through the existing MediaStorage seam (storage.ts:50). It refuses, by name and before any write:
- a name that does not parse;
- an option, house type, form, storeys count or lot-size band not in the closed lists of report-images.json;
- a file over the upload limit.
A dry run lists what it would load. It loads the under-3 MB copies the operator exports (RR-1067 item 3); a copy above 2,000,000 bytes needs media_upload_max_bytes set to its bound, 3,000,000. Files named before the option part was added are renamed before loading. The store stays as it is (files copied in): whether a row holds only a reference to an outside location is not ruled (RR-1067 item 4 unanswered), so no reference column is built here.
The card for the batch import is the task-485 planner's placement (hand-back of 2026-12-10, ~/Buildo-scratch/lanes-20261209/plan485/PASS3-485-v11-handback.txt); the task-485 plan grounder confirms it.

Dated note 2026-12-10 (orchestrator; task-485 plan grounder, round 2, integration#7 and fold check point e; RR-1067 item 1): this card runs after task-485, because the batch import reads task-485 closed lists and its manifest; TASK-485 added to the dependencies, priority set high, label LANE-REPORT in place of dead. The card needs a Files line and a reviewed plan before any lane. Whether the TASK-125 dependency stays is not decided.

Dated note 2026-12-11 (orchestrator): the dependency on task-125 is removed; task-125 is DROPPED under RR-1088 (its work was done by task-502 and task-485). This card depends on task-485 only (BUILT). RR-1088, operator, verbatim: "1 - google drive you access them yesterday 2. yes made - the tuner laready created them - use the same artifact for this.": the concept pictures are on Google Drive; the side pictures are made by the picture tuner, the same artifact as the main pictures.

Dated note 2026-12-11 (orchestrator; RR-1088, RR-1091): the card is widened on the operator's word ("start the fix widened TASK 126") to hold the phone first-open picture fix, the batch import, the From the side pictures out of the tuner, and the storey check on upload; the Description is rewritten from the read-only drafter Sonnet-Draft-126's text (~/Buildo-scratch/lanes-20261211/cards/DRAFT-126-handback.txt), the earlier text kept at its foot; ten acceptance items are added after the eight it had. The plan is reviewed before any lane.

Dated note 2026-12-20 (orchestrator; RR-1018; RR-1225; plan ruling Sonnet-Pre-554; route ruling Sonnet-Route-138-C4 of task-138): item 3 also covers the six renovation sections o7, o9 to o13: a side picture place and key for each (pictures.ts sideKeyOf has none for them) and the view.label pills on the pictures; task-554 places the view.picture parts and the flags side_o7, side_o9 to side_o13, which draw nothing until a key exists. The admin words 'Option 7 · Renovation · ...' for the five renovation picture places (their stored o7/ keys are kept) and the admin upload help change here together.

Dated note 2026-12-20 (orchestrator; RR-1018; task-554 plan 3.7 and its Final Summary): still owed, the media-row read: whether any media row of key o7, renovation_addition, back carries a storeys rule (if none does, the o7 picture choice does not change; if one does, the choice follows the Back storeys). No lane may connect to a database; the read rides the orchestrator's next DB job with a dev read (the job MF143-347 of task-555 is a candidate) and its answer is written here.

Dated note 2026-12-21 (orchestrator; RR-1018; corrects the note of 2026-12-20 on this card; plan review round 1 of task-555, ruling Sonnet-Grounder-555, regression#5; PLAN-555-v4 section 9.6): the earlier note said the media-row read "rides the orchestrator's next DB job with a dev read (the job MF143-347 of task-555 is a candidate)". That job is a settings insert rehearsed on the test stack and holds no media read, and no lane or orchestrator runs a dev step: the dev read needs the operator's typed GO in his terminal (RR-0709) and a read block of its own in a DB job. The read itself is unchanged: whether any media row of key o7, renovation_addition, back carries a storeys rule.

Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1264, operator, verbatim: "they just need to be opened with the right best fit size"; RR-1269, operator, verbatim: "2. this will be the nomenclature for the saved iamge file names", read as list B item 2 and confirmed by RR-1270, operator, verbatim: "1-4 yes"; RR-1272, operator, verbatim: "the lot size doesnt make sense - but the current max build size for the option does"; RR-1274, operator, verbatim: "We are design the house from the image of the front - we just make the plans fit the max build or close to it.. with rules for decks etc. should be straightforward we drive the process"; RR-1267, operator, verbatim: "4. yes" (the label McAdopt); adoption plan revision 9, Part 2): this card is now a McAdopt card and applies docs/specs/02-web-admin/mcadopt-standard.md whole; it carries the Standard line in its Description and the acceptance lines M1 to M7, each answered for this card. The 3D concepts ship to the customer report and open at best fit (RR-1264). The concept naming form of this card's plan stays as written (concept__o<n>__<house_type>[-<form>]__<corner|interior>__<N>storey__<band>__p<position>-<style>), with no house-size part added: the engine fits a concept to the option's max build, so a concept has no size of its own (RR-1274). The style stays the last part of the name: the saved file names are the nomenclature (RR-1269), and the name bubble shows the option's max build, not the lot size (RR-1272). The adoption card task-567 (ADOPT.CONCEPTS) waits on this card. Its plan carries the older trap hash (Known traps: Spec 137 §7.6 sha256:dd765dcdab10) and trap 15 now exists (docs/specs/00-architecture/137_mcqueue.md:241), so its plan review needs a new round with a line for known trap 15 when it is next taken.
<!-- SECTION:NOTES:END -->
