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
updated_date: '2026-12-22T15:00:00Z'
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

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-136-1.json, docs/reports/panels/MF-136.json, docs/reports/red-evidence/MF-136/, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, mobile/src/hooks/useParcelLookup.ts, mobile/__tests__/useParcelLookup.test.ts, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportPage.behaviour.test.tsx, scripts/surfaces/_schema/media-contract.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json, src/tests/fixtures/surfaces/admin_media_upload/, src/tests/fixtures/surfaces/admin_media_delete/, src/tests/media-contract.logic.test.ts, src/tests/admin-media.infra.test.ts, src/lib/media/write.ts, src/app/api/admin/media/route.ts, src/tests/migration-341-media-assets-picture-role.infra.test.ts, scripts/steps/_schema/src-sql-ledger.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_upload.descriptor.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/media-import.ts, src/tests/surfaces/media-import.logic.test.ts, scripts/surfaces/report-pictures.ts, src/tests/surfaces/report-pictures-render.logic.test.ts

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
Standard: docs/specs/02-web-admin/mcadopt-standard.md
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
- [ ] #19 M1: this card's next plan review round carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [ ] #20 M2: applies to the first-open picture fix and the concept pictures: once task-559 has folded, the evidence for Options 1 and 2 on their switch subset is generated, current and green; before that the plan says so.
- [ ] #21 M3: report-schema.mjs --check green; RS-13 strict for Options 1 and 2 once task-560 has landed RS-13.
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
PLAN-126-v2 (v1 with the three Known traps lines 5, 6 and 10 replaced by the planner; nothing else changed). Planner Opus-Plan-126, read-only, 2026-12-11. Every cite was read at board head 9a806961b447cbc3c93cb48872d741080d97931c. The picture tuner was read at ~/Buildo-scratch/artifacts/picture-tuner/MaxBLD-Picture-Tuner.html (2,346 lines). Nothing was run, no database was read and no file was written.
Known traps: Spec 137 §7.6 sha256:dd765dcdab10
Domain: Cross-Domain. The work covers the phone hook (mobile/), an admin API route and src/lib (Admin), and scripts/ (Backend/Pipeline, tools only, not a pipeline step).
The Files line is in the Description. This plan refers to it and does not repeat it (trap 10).

0. Order and launch gate
- task-485 is BUILT and folded (373e22aa7). task-525 is folded (3decb663a), including its side keys (media-contract.json :99-106) and its sides read (pictures.ts :204-233).
- No RUNNING lane's Files line may share a path with this card (Spec 137:218). This is checked at launch, not here (NOT VERIFIED: the tooling card 1 lane's Files line).
- Ids are claimed at launch with mkdir ~/Buildo-scratch/ids/<id> and an owner file: MF (GUESS MF-136) and the next prereg round. No FE row is added (section 3).
- Launch step L1: re-read every line cite of this plan at the launch head (trap 4).

1. The phone fix (item 1)

What happens today:
- useParcelChecking writes a fast page under the report key: useParcelLookup.ts:164 `if (r.page) queryClient.setQueryData(['parcel-lookup', parcelId], r);`.
- The report read stays gated because fastDone is false when the fast read returns a page: :194 `const fastDone = !sendFast || checking.isError || (checking.data !== undefined && !checking.data.page);`.
- The fast page carries no images, concepts or sides (lookup-flow.ts:173-184).
- The semi page has the same defect. storeAnsweredLookup :298 writes its fast answered page under the report key fresh. The report screen then has cachedPage or seeded set, so sendFast is false (:192) and fastDone is true, but the data is fresh within lookup_stale_ms (60 s), so enabling the query fetches nothing.

The change (three code lines and two comments, useParcelLookup.ts only):
(a) :164 becomes `if (r.page) queryClient.setQueryData(['parcel-lookup', parcelId], r, { updatedAt: 0 });`. The fast page is shown, but it is stored as already stale.
(b) :298 gets the same `{ updatedAt: 0 }` on the report-entry write. The checking-entry write at :297 is unchanged.
(c) :194 becomes `const fastDone = !sendFast || checking.isError || checking.data !== undefined;`. The report read is ungated once the fast read settles, page or not.
(d) The comments at :153-154 ("so no report read is sent for it") and :172-176 change to say the report read always follows the fast read and brings the pictures. The prior text is kept in the comment.

Why this is enough (TanStack Query 5.99, mobile/package.json:27):
- When the gate opens on an entry whose dataUpdatedAt is 0, the entry is stale, so the observer fetches once. This is the same path as the existing "a cached page shows at once and the refetch behind it is silent" (:122).
- No new query key, effect, invalidateQueries call or store is added (Spec 99 §7.2 does not fire).

What stays the same (RR-0485 item 5, task-267):
- The fast read still goes first. The lines still play only when the fast read returns a checked view.
- A fresh cached page (a lot opened earlier whose full read landed) still sends nothing: cachedPage :188 is true and the data is fresh. C12 "stored" stays green, as do the "previously opened" and "tracked/stored lot" arms.
- running, linesDone, storyLatchOf and storyDoneOf are not edited.
- With a fast page, checked is null, so linesDone and storyDone are true and running is false (:216-219). The page draws at once, exactly as today. The tick interval does not start and the give-up cannot fire, because it needs running (:227).
- The server skip stays: lookup-flow.ts:165 and :173, and src/tests/parcels-lookup-page.logic.test.ts:249-255 is untouched.
- Meter: the second read of a lot the fast read already counted is `already_counted`. The meter is one row per new lot per billing month (lookup route.ts:13-24), so nothing is charged twice.
- Rate: a stored lot now uses two parcels-lookup bucket slots, the same as every computed lot (fast read plus report read) uses today. No setting moves.

What the user sees while the second read is in flight:
- The page draws at once with no lines, as today. Each option's picture box is the ruled MF-38 empty box (ReportBinding.tsx:596).
- When the full read lands (one stored read plus one sign batch under the picture deadline):
  - The main picture fills the fixed 204 px box (reportPage.ts:191). Nothing moves.
  - The concept chip, arrows and counter appear as absolute overlays inside the same box (reportPage.ts:197-204). Nothing moves.
  - The From the side box is inserted in the option body (ReportBinding.tsx:257-262; sideBox `w-full aspect-[400/206]`, reportPage.ts:159). It is about 175 px tall at 375 px. Content below it moves down. Content already on screen above it does not move. This is a layout jump, accepted as the minimum (decision D1).
- There is no flicker: the view object is replaced, not nulled (reportScreenState returns the page first, ReportBinding.tsx:1094-1100). ReportPageHost keeps its ui state (an open panel, the slide) because it is useState keyed to nothing (ReportPageHost.tsx:127-137).
- No animation is added. The images carry no transition prop (ReportBinding.tsx:413-416, :432-433), so Reduce Motion changes nothing.
- If the second read fails, it retries silently (shouldRetryParcelLookup, LOOKUP_RETRY_MAX). TanStack keeps the fast page. reportScreenState draws the page before the error branch (:1098 before :1101), so the page stays, without pictures, in the MF-38 empty boxes. That is fe.54's visible state, the same as today's "offline: an error with a cached page still shows the page" (reportScreen.mount :110).
- Edge, accepted: if the full read answers with page null (a lot held, or the web live switch turned off between the two reads), the screen shows "No report for this lot yet". This is the same as any refetch today.
- Persisted cache: ['parcel-lookup'] persists (persistFilter.ts:30 keeps parcel-checking only out). A fast page persisted with dataUpdatedAt 0 is refetched on the next open, which is an improvement.

Tests that pin today's behaviour, by grep:
- reportChecked C1 :133 (comment "once the fast read settles with no page"; unchanged and green).
- C12 "stored" :368-378 (a fresh full page seeded directly gives no read; unchanged and green: the lock that a fresh full page sends nothing).
- useParcelLookup.test.ts storeAnsweredLookup :300-338 (data equality only; green).
- mount :278 M2 and gateStability (mock the hook; green).
- parcels-lookup-page.logic :249 (server skip; green).
No existing test asserts "a fast page sends no report read". The grounder's section 3 is confirmed by this grep.

2. The storey check on upload (item 4)

Decision: refuse, by declaring it in the one contract.
- media-contract.json:112-116 `"storeys": {"type": "integer", "minimum": 1, "maximum": 9}` becomes `{"type": "integer", "enum": [2, 3, 4]}`. The $comment gains a dated note: task-126, REPLAY-485 finding 3, storey_sets.
- The route validator is built from this schema (contract.ts:99-100), so the route refuses with 400 through badRequestZod (route.ts:136-137) before any read or write. The import refuses through the same validator (section 3).
- The admin form validates against the same schema (FormBinding.tsx ERROR_KEYS :33-36). A wrong value shows the existing content line admin_media_upload.errors.enum "Choose one of the listed values." (content :16; source: the existing content file, MF-37).
- The help line admin_media_upload.help.storeys :35 becomes "The storeys of the house the picture shows: 2, 3 or 4." Source: report-images.json storey_sets :70-74 (RR-1044, RR-1045: the sets are the max-build storeys 2, 3, 4). Trap 13.
- With maximum gone, no request field uses `maximum`. If the admin form lock requires the content error keys to equal the keywords used (keywordsOf, FormBinding.tsx:41-46), the lane removes admin_media_upload.errors.maximum (content :44). This is found by the lane's first run of the admin golden test and recorded. census/admin-new.json does not hold that key (grep), so it does not move.
- Main, side and concept sets all carry storeys under this one field, so all three are covered. Blueprints and ads cannot carry storeys (roleIssues, contract.ts:83-86).
- Rows already stored outside the sets: none expected (RR-1081 item 3: no upload since 7 December). The orchestrator runs a read-only count on the test stack (section 8, O1). A non-zero count is told to the operator; no row is changed by this card.
- The widget stays a NumberInput: the descriptor names widget number and FormBinding takes the widget from the descriptor. The admin page's layout does not change.

3. The batch import (item 2)

Shape: scripts/surfaces/media-import.ts, run by tsx. It is an admin tool, not a page (RR-1066, RR-1067 item 1). Pure functions are exported for the test. main runs only when executed (the report-pictures.ts :280 form).

Inputs:
- --dir <folder outside the repo> holding concept and blueprint files.
- Optional repeated --manifest <dir>: an output folder of report-pictures.ts (manifest.json plus PNGs), for main and side pictures.
- --dry-run is the default. --write needs a database and storage (section 8).

Concept name: concept__o<n>__<house_type>[-<form>]__<corner|interior>__<N>storey__<band>__p<position>-<style>.<jpeg|jpg|png|webp>
- This is the card note of 2026-12-10 form, with png and webp added (RR-1080 item 1: the export is WebP).
- The key is the picture_keys entry with no view whose option, house_type and form (null when there is no hyphen) equal the name's.
- band must be one of report-images.json bands.lot_size.ids. storeys must be one of storey_sets.
- The body is {kind: 'report_image', role: 'concept', scenario_key, corner, storeys, lot_size_band, position, alt, file}.
- alt = `<key words> · <admin_words set.corner.*> · <N> <set.storeys> · <set.band.*> · <style>`. Style goes into the alt words, never into a selector (RR-0877).

Blueprint name (proposed minimum, decision D3): blueprint__<the concept file's name without its "concept__" prefix and extension>__b<place 1-5>.<ext>
- Example: blueprint__o1__detached_house-pitched__interior__3storey__1000_2000__p3-traditional__b1.webp.
- It links to the concept with that stem in the same run. A blueprint whose concept is not in the run is refused.
- The body is {kind: 'blueprint', concept_asset_id: <that concept's new asset id>, position: <place>, alt: `<concept alt> · <admin_words role.blueprint> <place>`, file}.

Main and side rows:
- Each manifest files[] entry gives upload {kind, role main, scenario_key, corner, storeys, frame, alt}.
- The import adds position 1. One picture per set (O-1 b; selectImage takes the lowest position, select.ts:155-157).
- The file's sha256 must equal the manifest's, else the row is refused.

Every file, before any write and in both modes:
- The bytes are read and made into `data:<mime>;base64,` with the mime from the extension.
- The body goes through requestValidator (contract.ts:99), then decodeDataUrl (:140), which checks the strict decode and the magic bytes.
- The size is compared with max_bytes: in --write mode from readMediaLimits on the target database (:218); in a dry run from the seed default 2,000,000 (logic_variables.json:10379), and the dry run prints which source it used.
- roleOf and buildRule (rule.ts:9, :16) and pathFor (contract.ts:159) are used as-is.

Refused by name before any write (AC #13):
- a name that does not parse;
- an option, house type, form, band or storeys outside report-images.json;
- a mime or extension outside ext_by_mime;
- a file over the limit;
- two files for the same place in the run;
- a blueprint place outside 1 to 5, or one with no concept in the run.

In --write mode a read pass then runs the route's two pre-checks for every row (the duplicate place, and the concept check for blueprints) before the first write. Any taken place refuses the whole run.

Files of 2,000,000 to 3,000,000 bytes are refused with the limit printed. Raising media_upload_max_bytes up to its seed max 3,000,000 is a settings card in the task-539 form (seed plus migration, test stack, then the operator's typed GO). It is registered only if the operator asks for files over 2,000,000. RR-1080 item 1's WebP at about 2000 px is expected to be well under the limit.

Dry run output: one line per file with the row it would write (kind, role, scenario_key, rule, position, the concept link, alt, mime, bytes), then the refusals. It writes nothing anywhere (AC #12).

How it writes (one writer, fe.55):
- The INSERT, audit and upload transaction with its compensation (route.ts:176-251) and the two pre-check queries (:155-166) move into src/lib/media/write.ts:
  - checkPlace(db, row) returns ok, POSITION_TAKEN, NOT_A_CONCEPT or a place error.
  - storeMediaAsset({ db transaction runner, storage, adminUid, row, reason }) returns ok with { assetId, path } or a typed failure (position_taken, not_a_concept, commit_failed, storage_session, storage_upload_failed, internal). It keeps the logError stages and messages exactly.
- route.ts keeps auth, the 411 and 413 checks, parsing, telemetry, breadcrumbs and every response code and message. It calls these two functions in the same order.
- Why the move is needed: a Next route file may export only its handlers, and a second copy of the INSERT would be a second writer of media_assets.
- The route's behaviour is pinned unchanged by admin-media.infra.test.ts :132-478 and admin-media.security.test.ts, both green with no edit except the new cases of section 6.
- The ledger moves (src-sql-ledger.mjs --write, then --check). The import adds no SQL of its own.

Storage and session in --write mode:
- The import signs in as an admin user through the Supabase client and passes that client to createMediaStorage (storage.ts:50), so the three surface_media_*_admin storage policies stay the gate. No service key is used, as storage.ts:4-5 requires.
- uploaded_by and the audit admin_uid are that user's id. The audit reason is 'admin media batch import'.
- Connection values come from the process environment the orchestrator's wrapper (dbjobs/_common/tsenv.zsh) or the operator's terminal provides. The tool prints no value.

Order of writes: main and side rows, then concepts, then blueprints. Each file is its own transaction, as in the route. The first failure stops the run. The record lists every file written with its asset id and every file not written, so a re-run takes only the rest (the pre-pass refuses a taken place).

Lane, orchestrator, operator:
- The lane builds and tests the import with no database (fakes for db, storage and transaction).
- The orchestrator runs the dry run, the read-only checks (O1 to O3) and the test-stack write after the fold (RR-0709).
- The dev load is its own database card (RR-0477): "Pictures in: dev load of the batch import (rehearsed on the test stack first; dev on the operator's typed GO)", depending on task-126. It is registered by the orchestrator, not planned here.

4. The side pictures out of the tuner (item 3; RR-1088 "use the same artifact for this")

How a main still is made today:
- report-pictures.ts opens the tuner page in Chromium (:236-240).
- It loads the saved set through the tuner's own cleanOpt and openSet and takes stillFile(idOf(id)).text (:243-252).
- It checks that cleanOpt changed nothing (:254-255) and rasterises at PIXELS (:205, :258-267).
- It writes the PNGs and manifest.json outside the repo (:269-272).

What the tuner has for sides:
- SIDE_ROWS, one per option, building, roof form and storeys (tuner :2024-2026).
- side.rows[key] holds zoom, dx, dy, an optional variant and optional labels.
- These are stored in the browser only, localStorage key 'maxbld-picture-tuner-side-v1' (:2002, :2162-2168).
- sideClean (:2157) is the clean check. sideStill and stillFile have a side branch at 1600 × 824 (SIDE_FRAME 400:206; :1946-1947, :2003, :2178).
- "Copy results (text)" (:205, :1925) appends a "== From the side: side pictures ==" block with one line per saved side row (sideLine :2327-2328: id, name, building, roof form, storeys text, zoom, move across, move up/down, frame, saved), then the label places (:2329-2334).
- The files in saved/ hold only the label-places block (checked: from-the-side-label-places-2-3-4-storeys-20261209-update1.txt starts at "== From the side: label places =="). The zoom and move values are therefore not on disk. The operator must export them once (section 12 of this hand-back).

The change to report-pictures.ts: a new mode `--side <side results file>` beside the existing `--set`; main mode is unchanged.
- Pure parseSideResults(text) reads the side pictures block lines.
- Pure sideRowToUploads(row, keys, words) maps a line to the picture_keys entry with view side and side_row equal to the row id (report-images.json :258-342). Where a side row has two keys (side 3, side 4), it chooses by the roof text ("pitched…" to pitched, "flat" to flat_or_shallow_roof).
  - Rows with no side key (6, 6b, 7, 8, r1 to r5, and suite-building rows) are listed as "no picture place, not made". They do not stop the run.
  - An unknown roof text, or storeys outside storey_sets, stops the run.
- Each made still gives four uploads: corner true and false × frame phone and desktop. All are role main with scenario_key '<key>' (already '/side'), storeys = the row's storeys, and alt = `<key words> · <set words>`.
  - The selector needs corner, storeys and frame named together (contract.ts:91-94, select.ts:120-150), and the tuner says a side picture is the same for both lots and has one box (tuner :2297 note; SIDE_FRAME).
  - The four entries name one PNG file, in the existing file-name form plus __side (rowToUpload :190 form).
- In the page, through its own code: for each row it finds the SIDE_ROWS entry by id, building house, storeys and roofText, then sets side.rows[key] = sideClean(key, values) and stops if sideClean changed a value (the cleanOpt check, the diffPaths form). It sets state.pic = 'side' and state.sideSel = key and takes stillFile().text.
- The still is rasterised at the tuner's own side size of 1600 × 824 (stillFile :1947). The still carries no labels: the report draws them (RR-1013; sideDraw :2110-2114 draws only the building and the ground).
- The manifest gains `side: { path, sha256 }` beside `set`.

5. Data sources and when they hold a value (trap 8)
- media_assets rows of report pictures: written by the admin route or this import (after a load). None of roles main/side, concept or blueprint has been loaded since 7 December (RR-1081 item 3).
- Corner fact: parcels.is_corner_lot as read (pictures.ts:61-62). A null fact matches no corner set, so only a default (rule NULL) set can show (select.ts chooseSet :86-90). The import loads no default set. If the proof lots' fact is null, Option 1 and 2 pictures do not show even after the load (O3, operator question Q1).
- Storeys fact: the stored record's <o>.side.storeys, clamped to 2 to 4 (pictures.ts:36-43, :65).
- Limit: logic_variables media_upload_max_bytes, read at each run of --write (readMediaLimits). The dry run uses the seed default and says so.
- Side zoom and move: only in the operator's browser storage, until he exports them (section 12).
- The phone cache entry ['parcel-lookup', id]: written by the fast read (stale, after the change) and by the report read (fresh).

6. Tests, written first (each file by its own runner: the web test runner for src/tests, the phone runner from mobile/ for mobile/__tests__)

(P1) mobile/__tests__/reportChecked.behaviour.test.tsx, new C14 "a stored page from the fast read: the page at once, one report read, the pictures arrive". All of P1 to P7 are red on today's code at the calls and image assertions.
- Setup: fast = answer({page: VIEW}) (page_v21.mobile.json view, no images); report = after(300, answer({page: {...VIEW, images: {o1: IMG}}})). IMG is {asset_id, alt, caption, src, expires_at: '2099-01-01T00:00:00.000Z'} (the far-future form of RR-1087).
- After mount and tick(0): report-page is present; the checks label is absent; report-o1-image is absent; report-o1-picture (the empty box) is present.
- After tick(500): calls equal {fast: 1, report: 1}; report-o1-image is present.
- At every tick report-page is present: no loading or lifecycle screen between.
- Today's red: calls {fast: 1, report: 0}, and no image.
(P2) C14b, the second read fails (ApiError 500 on each try): the page stays, no error text (LIFE.error absent), the empty box is present, calls.report ≥ 1.
(P3) C14c, Reduce Motion on (isReduceMotionEnabled true): the same reads, the page at once, no story stage, no announcement.
(P4) C14d, the hook alone: renderHook(useReportScreen('PIN-777')) under the same harness. Once settled, result.current.data.page.images.o1 is defined (AC #9).
(P5) C15, the semi arm: storeAnsweredLookup(client, 'PIN-777', answer({page: VIEW, lotForm: UNSURE}).data, 'yes'), then mount with semi=answered. The page shows at once with no lines. The lookup urls equal ['/api/parcels/lookup?parcelId=PIN-777&semi=answered']. The image appears.
(P6) C16, reopened after the full read landed (unmount, remount within 60 s): calls.report stays 1 and no lines. This lock passes on both old and new code, so it is recorded as one that must survive the fix, never as red.
(P7) mobile/__tests__/useParcelLookup.test.ts, in the storeAnsweredLookup describe: with a page, the report entry's dataUpdatedAt is 0 and its data is the answer; the checking entry is unchanged.
(P8) mobile/__tests__/reportPage.behaviour.test.tsx, new case "a view gaining its pictures keeps the page state":
- Render the host with VIEW, open o1's size panel (toggle_panel), then re-render with {...VIEW, images: {o1: IMG}}.
- The panel is still open; report-o1-picture keeps class L.picture; report-o1-image appears.
- Passes on both old and new code (a lock that must survive the fix).
(S1) src/tests/media-contract.logic.test.ts:
- The storeys enum equals report-images.json storey_sets, both ways (the :166 form).
- Plant: a storey_sets with 5 added fails the join.
- requestValidator refuses storeys 1, 5 and 9 for role main and role concept, and accepts 2, 3 and 4.
- Red today: the schema has minimum and maximum.
(S2) src/tests/admin-media.infra.test.ts, a new case: POST a main set with storeys 5 gives 400 with no INSERT, no audit, no upload and no telemetry. Red today: it inserts.
(S3) src/tests/surfaces/admin-media.golden.test.ts, unchanged, stays at 93. It is red on the stale goldens after the contract change and green after the writer runs (C4).
(I1) src/tests/surfaces/media-import.logic.test.ts (new). All cases are red on stubs that keep the exports and throw 'not built':
- The concept name parses to the body above. Refused, each naming the file: a bad shape; o9; an unknown house type or form; band 9000_plus; 1storey, 5storey and 9storey; .gif.
- The blueprint name links to the concept stem in the run. Refused: b6, and a blueprint with no concept.
- Manifest: a row with a sha256 mismatch is refused; position 1 is added; a side manifest's four rows per still are accepted.
- Within-run duplicate place refused. A file of limit+1 bytes refused; exactly the limit accepted.
- The dry run lists rows and calls no db, storage or transaction fake.
- AC #14: for one file, the row the import passes to storeMediaAsset equals the INSERT values POST writes for the same body. Both are built by write.ts; the test calls POST with the infra mocks and the import with fakes, and compares the INSERT params arrays.
- --write: any taken place in the pre-pass refuses the run with zero writes. A blueprint gets the asset id of the concept written earlier in the run. A storage failure on the second file stops the run with the first kept and the record listing both.
(I2) src/tests/migration-341-media-assets-picture-role.infra.test.ts :17. ROUTE is re-pointed to src/lib/media/write.ts (the INSERT column list at :93). It is red when the INSERT leaves route.ts and green after the re-point, in the same commit.
(R1) src/tests/surfaces/report-pictures-render.logic.test.ts, new cases, red on stubs:
- parseSideResults reads the sideLine form.
- Side 1 at 2 storeys gives four uploads o1/detached_house/pitched/side (corner true and false × phone and desktop, storeys 2) with one file name.
- Side 3 with roof flat gives o3/detached_houseplex/flat_or_shallow_roof/side.
- Side 7 and r1 are listed as not made.
- A roof "gable" stops the run; storeys 5 stops the run.
- Every existing main-mode case stays green unchanged.

Guards kept green, not on the Files line:
- mobile: reportScreen.mount, reportScreen.gateStability, surfaceRenderer.smoke, reportScreens.golden, offline.test.ts :306;
- web: parcels-lookup-page.logic :249, admin-media.security, report-pictures.logic, customer-report-read.logic, surface-validate.logic.
Any of these found red at launch by grep joins the Files line (trap 7).

7. Commits (each stages only what it names, plus the card where the hook asks for it)
- C0: the prereg, the panel record and a card dated note quoting RR-1086, RR-1088 and RR-1091 verbatim. Committed alone.
- C1 red: P1 to P7 and their stub-free red. The phone runs from mobile/; the evidence file is c1-phone-red.txt.
- C2 green:
  - useParcelLookup.ts (a) to (d).
  - P8.
  - The Spec 99 dated note on row :243: "the fast read's page is stored stale, so the report read follows and brings the pictures". Prior text kept.
- C3 red: S1 and S2 (evidence c3-red.txt, the task-485 departures-3 stub method: stage only the tests, check git diff --cached --stat, refusal at an assertion).
- C4 green:
  - media-contract.json storeys enum and $comment note.
  - The content help line (and errors.maximum if the lock demands it).
  - The 10 admin goldens re-made by buildGoldens through the lane tool, checked by admin-media.golden.
- C5 red: I1 and I2 on stubs with real exports (c5-red.txt).
- C6 green:
  - write.ts; route.ts calls it.
  - media-import.ts.
  - src-sql-ledger --write, then --check.
  - The contract descriptor :59 and census/contracts.json (the same sentence: written by this library's routes and the batch import, through src/lib/media/write.ts).
  - The Spec 126 §6.5 dated note.
- C7 red: R1 (c7-red.txt).
- C8 green: the report-pictures.ts side mode.
- C9: records, station, close.
Re-pins: nothing is moved by two commits. The admin goldens and the content file move in C4 only; the ledger and the migration-341 pin in C6 only (trap 1).
Messages name MF-<n> and the rulings in words; no M-n, LC-n, R-XX, INV-n or BOOT-1 token (trap 3).

8. Steps outside the lane (the orchestrator; no lane touches a database)
- O1, read-only on the test stack: a count of media_assets rows with kind report_image whose rule storeys is outside 2 to 4. Expected 0. Not 0 goes to the operator; no change.
- O2, read-only on the test stack: whether the Storage schema exists (to_regclass('storage.objects')). If it is absent, the test-stack --write cannot store objects. The rehearsal of the dev-load card then needs a stack with Storage; this is told to the operator, nothing is worked around.
- O3, read-only: parcels.is_corner_lot for the two proof lots the operator walks (AC #18). If null, Q1.
- O4: the dry run on the operator's folder and manifests, then the test-stack --write (RR-0709). Its record goes to the lane folder of the dev-load card.
- O5: the side render run, node_modules/.bin/tsx scripts/surfaces/report-pictures.ts --tuner <tuner page> --side <his export> --out <scratch folder>, once he has exported (section 12 of this hand-back).
- O6: register the dev-load card (RR-0477). Register the settings card only if he asks for files over 2,000,000.

9. Size, GUESS per item (a notice)
| Item | Characters (GUESS) |
|---|---|
| Phone fix and its tests (C1-C2) | 12,000-18,000 |
| Storey check (C3-C4), 10 goldens included | 10,000-16,000 |
| Import, write.ts move, ledger, descriptor (C5-C6) | 60,000-85,000 |
| Side mode (C7-C8) | 20,000-30,000 |
| Records (C0, C9) | 10,000-15,000 |
| Total | 112,000-164,000 |
Two review parts at about 80,000 (Spec 137 §7.1; RR-0968). Stop rule: if the measured range after C6 plus the side guess passes 160,000, the lane stops before C7. C7 and C8 move to a new card (the side rendering split first). Otherwise the bound is raised per RR-0968 by the orchestrator.

10. Known traps
1: applies, section 7: no count or golden is moved by two commits. The admin goldens and the content file move in C4 only; the ledger and the migration-341 pin in C6 only. Each re-pin is named in its commit.
2: applies, the Files line and section 7: the 10 admin goldens (buildGoldens, lane tool) and src-sql-ledger.json (src-sql-ledger.mjs --write, then --check) are on the line with their writers. census/contracts.json is by hand.
3: applies, section 7: messages name MF-<n> by its pattern and every ruling in words.
4: applies, header and section 0: every cite read at 9a806961b. L1 re-reads at launch. No cite is in a file a running lane changes (NOT VERIFIED for tooling card 1, checked at launch).
5: not applicable, no page-table key is added or removed. The report response keys images, concepts and sides already exist from task-485 and task-525, and no report response fixture, page golden or landing-sample fill moves.
6: not applicable, no new file is added under a chk3 component glob (docs/reports/policy/policy-config.json chk3_component_globs: src/components/report, src/components/search, mobile/src/components, mobile/src/constants/report*). src/lib/media/write.ts sits under src/lib/media and the tool under scripts/surfaces.
7: applies, sections 1 and 6: tests turned red are grepped and listed (migration-341 :93 reads the route's INSERT; admin-media.golden; media-contract join). The guards are named. Anything found red at launch joins the line.
8: applies, section 5: each source and when it holds a value (rows after a load, the corner fact null until enrichment, the limit read per run, the side values only in the browser until exported).
9: applies, the Files line and section 6: the admin goldens are carried over by buildGoldens (named writer). The test IMG objects are written by the lane by hand.
10: applies, the Description: the Files list is written once there, and this plan only refers to it.
11: applies, sections 3 and 7: the import's load record is written once, last, per run; a second run writes the next numbered record. The red evidence and grounder files are written once; a second takes the next number.
12: applies, section 1: the phone at 375 px (the side box about 175 px tall, inserted below the main picture; main and concept overlays inside the fixed 204 px box) and on a tablet (the same single column at its width; no breakpoint in the phone report). The admin form at 375 px and tablet: no layout change, the storeys field stays a NumberInput.
13: applies, section 2: the refusal copy is the existing content key errors.enum, and the help line names 2, 3 or 4 from storey_sets (RR-1044, RR-1045). The MF-38 empty box is the no-picture state (task-485).
14: applies, section 11: task-485 and task-525 hand-offs (the batch import RR-1067 items 1 and 2; side pictures from the tuner RR-1088; the WebP conversion RR-1080 item 1, owed by the orchestrator; a reference-only store RR-1067 item 4) are built here or listed as not built.

11. Not built here
- The dev load (its own database card, RR-0477) and any raise of media_upload_max_bytes (a settings card, only on his ask).
- A default (rule NULL) set or any change to how a null corner fact is read (Q1).
- The conversion of existing photos to WebP (RR-1080 item 1, owed by the orchestrator; the import accepts WebP).
- A reference-only store (RR-1067 item 4, not ruled).
- Server-side resizing.
- Roof binding for Options 3, 4 and 8 (task-132, task-186) and suite options (task-135): their side keys stay unselected.
- The 2026-12-11 walk findings (RR-1090).
- A reserved height for the side box before the full read lands (D1).
- Side pictures for rows with no side key (6, 6b, 7, 8, r1 to r5).
- Band-less (default) concept names.

12. UNVERIFIED (also in hand-back section 7)

13. Stop rules
- The fixed size bound of section 9.
- The phone red does not fail at the designed assertion: stop.
- z.fromJSONSchema or the admin form does not accept an integer enum: stop and hand back. The fallback is a refusal in roleIssues, with the generic upload toast as the visible state, as a departure.
- Moving the route's SQL changes any response or log stage in admin-media.infra: stop.
- The tuner's sideClean changes a saved side value: the tool stops; this is not overridden.
- A path off the Files line is needed: stop and hand back (RR-0570 form).

Compliance, surface-136 (Spec 136 §2, every line):
- fe.01: Phase 1 and Phase 2 are open; in scope.
- fe.02: the storey rule is declared in the contract JSON, not coded.
- fe.03: locks are proven both ways (section 6).
- fe.04: no payload key is added; one extra stored read per stored-lot open (stated).
- fe.05: no maths on the client; the phone change is a cache flag.
- fe.06: the MF-38 honest empty state is kept.
- fe.07: the web is untouched; the phone gets the same server page.
- fe.08 to fe.10: no register row; contract and specs by dated note.
- fe.11: the admin converts on touch; no admin surface is added.
- fe.12: not touched.
- fe.13: surface-validate stays green.
- fe.14: reuses the existing machinery.
- fe.15: the canaries are unchanged.
- fe.16 to fe.17: not touched.
- fe.18: the help text binds content.
- fe.19 to fe.23: not touched.
- fe.24: no renderer change.
- fe.25: golden lots unchanged.
- fe.26: no admin error count change.
- fe.27: not touched.
- fe.28: not touched.
- fe.29: report-tree unchanged.
- fe.30: catalogue unchanged.
- fe.31: the admin goldens are re-made by their builder; every string comes from content.
- fe.32: the contract binding is unchanged.
- fe.33: the render smoke is unchanged.
- fe.34: report-page contract unchanged.
- fe.35: What we checked unchanged.
- fe.36: no navigation change.
- fe.37: not static.
- fe.38 to fe.39: not touched.
- fe.40: McTest: the test stack runs before dev (O4).
- fe.41: absent pictures leave their parts out, as built.
- fe.42 to fe.43: unchanged.
- fe.44: storeys is a count; no units.
- fe.45: the client stays glass; the cache staleness is device state.
- fe.46: no new library or component.
- fe.47: the limit is read from logic_variables; no typed number in src.
- fe.48: the tuner is opened, never copied into the repo.
- fe.49: scope fence kept.
- fe.50 to fe.52: not touched.
- fe.53: Spec 126 §11b.3 rows for the report and the admin media pages are read at launch (L1).
- fe.54: a failed second read keeps the page with empty boxes; an upload refusal shows errors.enum.
- fe.55: one writer for both callers (write.ts).
- fe.56: locks proven red.
- fe.57: no new target and no motion.
- fe.58: no RSC on mobile.
- fe.59 to fe.62: static pages, not touched.
- fe.63: heart unchanged.
- fe.64 to fe.68: not touched.
- fe.69: the concepts key is unchanged; the import fills its rows.

Compliance, step-132:
- core.1 to core.18, the archetype rows (ingestor, link, matcher, enricher, materializer, backfill, assert, recorder, effector, runner) and section 6 rows: not applicable. Both tools are admin-run tools outside the manifest and the chains, not steps. They have no descriptor, emits or chain.
- Where a rule speaks to tools:
  - core.8 (externalized numbers): the limit is from logic_variables; the 1600 × 824 size is the tuner's own (animation and frame geometry, as PIXELS :205).
  - core.9 (pure compute): parse and map functions are pure and tested.
  - The dry-run honesty of core.18: the dry run writes nothing, proven in I1.

Compliance, mobile-99:
- §4 B1: keys unchanged; dated note on the parcel-checking row.
- §6.5: signals stay stable (timestamps and settled answers; isFetching not read by the gate).
- §7.2: no invalidateQueries added.

Compliance, mobile-90:
- §13 Zod boundary unchanged.
- §14 silent refetch is the mechanism used.

Compliance, mobile-98: behaviour tests under a real QueryClient with only the network mocked (the reportChecked harness).

Compliance, eng-all:
- §2 and §6: the route's try-catch and logError are unchanged and moved whole. The import reports failures with their stage and exits non-zero, in the report-pictures.ts form.
- §4: the admin session gate is kept for storage. No service key. No value is printed.
- §5: unhappy paths are tested (section 6).
- §8: route exports only its handlers.
- §11 checklist: Database impact NO migration; writes only via the tool on its own card.

inc-1, ms-1, plan-protocol: the operator scenario (AC #18) stays an open item. Done is "the scenario works for the customer" (plan-protocol §1). The estimate is a GUESS, labelled.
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
