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
updated_date: '2026-12-11T15:18:00Z'
due_date: '2026-11-26'
labels:
  - '1'
  - plan:GAP.2
  - evidence:planned
  - unverified
  - LANE-REPORT
milestone: m-3
dependencies:
  - TASK-485
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1/GAP.2
  - >-
    ~/Buildo-scratch/mcfrontend/phase1/open-questions.md#L1150
    sha256=932a3124c51d
  - ~/Buildo-scratch/lanes-20261117/inc-plan/gaps/MBQ.md#L89 sha256=231be0ea41ef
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

Why: On the operator's phone, the first open of a lot with a stored report shows no pictures. The fast read skips pictures (src/lib/parcels/lookup-flow.ts:160-184; test src/tests/parcels-lookup-page.logic.test.ts:249 pins the skip). The app stores a fast page as final and never sends the full read (mobile/src/hooks/useParcelLookup.ts:155-170, :190-195). The REPLAY-485 review rated it HIGH (S/process-review-20261211/REPLAY-485-handback.txt finding 1) and the grounder confirmed it (S/lanes-20261211/GROUNDER-FASTREAD-handback.txt). Separately, no pictures have been uploaded since 7 December (RR-1081 item 3, MD:5800), and the concept photos, blueprints and side pictures exist only as files.

What the operator sees: for Options 1 and 2 on his phone, the main picture, the 3D concepts in the carousel with See blueprint, and the From the side picture under his saved labels. He sees them on the first open of a lot with a stored report.

What:
1. The phone fix. Option A of the grounder: the phone still sends the full read after the fast read when the fast page carries no pictures. In useParcelChecking, do not treat a picture-less fast page as final. Either skip the setQueryData write at :164 or make fastDone true at :194 once the fast read settles. A failing test goes first. Today's state: no test combines a stored fast page with pictures showing (grounder section 3). Tests to read and re-pin (the planner reads them; NOT VERIFIED beyond a grep): mobile/__tests__/useParcelLookup.test.ts (:133-146, :257-260, comment :298), reportScreen.mount, reportScreen.gateStability and reportChecked behaviour tests, reportPage.behaviour. The animation must not change. RR-0485 item 5 (MD:2532): "Always - except for a tracked/stored lot or one that has previously been opened". task-267 line 193 names the arms. The fast read still goes first and the lines still play (running/linesDone, useParcelLookup.ts:216-219). The server skip stays (RR-0485 reading, task-267 :153-154). Planner question: does the page data swapping when the full read lands matter to the screen?
2. The batch import. An admin-run tool, not a page (this card's note of 2026-12-10; RR-1066/1067). It reads a folder and writes one media_assets row plus one stored object per file. What a stored picture needs: table media_assets (migrations/300_media_assets_surface_media.sql, role and concept link in migrations/341_media_assets_picture_role_blueprint.sql:26-47), private bucket surface-media (media-contract.json:3-7 of the bucket block), path {kind}/{asset_id}.{ext} (png, jpg, webp), kinds report_image and blueprint, roles main (rule keys corner, storeys, frame) and concept (corner, storeys, optional lot_size_band) (media-contract.json:35-49). A blueprint needs concept_asset_id and position 1 to 5 (route.ts:149-156). Writing: INSERT, audit row, storage.upload in one transaction (route.ts:178-205). Duplicate key (scenario_key, rule, role, position) refused for report images (route.ts:158-163). File-name forms that already exist: concept names per the card note of 2026-12-10 (concept__o1__detached_house-pitched__interior__3storey__1000_2000__p3-traditional.jpeg); main pictures read scripts/surfaces/report-pictures.ts manifest.json (written at :271-272; Upload type :34, role main only, fields scenario_key, corner, storeys, frame, alt). NO file-name form or manifest exists for blueprints or side pictures: planner question, do not invent. Validation: the import must reuse the route's own validator (contract request schema, route.ts:136), data-URL decode (:140-146), size check (:147) and buildRule (:152, src/lib/media/rule.ts). Whether those are importable out of route.ts is NOT VERIFIED. The route needs an admin session (route.ts:110) and a session storage (:166), so a script cannot call it without a session: planner question (how the tool gets storage access). Size: seed media_upload_max_bytes default 2,000,000, max 3,000,000 (scripts/seeds/logic_variables.json:10379-10384). The limit is a database setting read by the route (route.ts:119). Files of 2.0 to 3.0 MB need that value raised, which is a settings database step (the form of task-539), not part of this code card. Otherwise the operator exports under 2,000,000 bytes. A dry run prints what it would load and refuses a bad name, an option, house type, form, storeys or band outside report-images.json, and an oversize file, before any write.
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

Order: (1) failing phone test, then the fix. (2) storey check with its tests. (3) import dry run, then its tests. (4) side rendering (or hand download). (5) test stack load, then the operator's typed GO for dev. Task-485 is BUILT (dependency met). Option 1 and 2 pictures are the proof target.

Database: the import writes media_assets rows and storage objects. Test stack first (RR-0709), dev only on his typed GO in his terminal. Under RR-0477 the dev load is a database step and belongs on its own card: say so and let the planner decide how to split (the task-539 form). Raising media_upload_max_bytes is a seed plus migration step, also its own card. New migration for items 1 to 4: no (side keys already in media-contract.json enum; role main allowed by migration 341:26-27; the storey check is code).

Not in scope: roof binding for Options 3, 4, 8 (task-132, task-186); suite options (task-135); the walk findings of 2026-12-11 (formatting; separate cards after mock approval); a reference-only store (RR-1067 item 4); server-side resizing; converting concept photos to WebP (task-525 note).

Files: mobile/src/hooks/useParcelLookup.ts, mobile/__tests__/useParcelLookup.test.ts, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportPage.behaviour.test.tsx, src/app/api/admin/media/route.ts, src/lib/media/contract.ts, src/lib/media/rule.ts, scripts/surfaces/_schema/media-contract.json, scripts/surfaces/media-import.ts, scripts/surfaces/report-pictures.ts, src/tests/media-contract.logic.test.ts, src/tests/surfaces/media-import.logic.test.ts, src/tests/surfaces/report-pictures-render.logic.test.ts, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json

WHAT THE OPERATOR MUST PROVIDE (the drafter's text):
- Concept photos and blueprints from Google Drive (MaxBLD_3DConcepts), each exported under the limit (2,000,000 bytes today; up to 3,000,000 only after the setting is raised). RR-1067 says under 3 MB. Concept names in the form of the card note (with option number); blueprint name form to be ruled.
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
- [ ] #18 Own open item, not closable by tests: the operator opens Options 1 and 2 on his phone for a lot with a stored report and sees the main picture, the concept carousel with See blueprint, and the From the side picture with his labels.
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
<!-- SECTION:NOTES:END -->
