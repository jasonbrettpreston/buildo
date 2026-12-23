# Review context for task-126 (GAP.2) written 2026-12-23 by backlog-brief.mjs (round 6)

## Task
task-126 GAP.2 Pictures in: the phone shows a stored report's pictures on the first open, a batch import loads a folder of named picture files, the From the side pictures come out of the tuner, an upload outside the storey sets is refused
status: RUNNING · milestone: m-3 · assignee: @lane-mcreport126 · labels: 1, plan:GAP.2, evidence:planned, unverified, LANE-REPORT, McAdopt

## Description
Widened 2026-12-11 (RR-1088, RR-1091, operator, verbatim: "start the fix widened TASK 126"); the earlier text is kept at the foot.

Dated note 2026-12-22 (Scope-Grounder-K3 for task-126; RR-1315, operator, verbatim: "they have not been exported smaller - we need a process for this"; RR-1316, operator, verbatim: "The filename also need to be updated."; RR-1321, operator, verbatim: "not every 3D concept needs a build prints."; RR-1323, operator, verbatim: "No it does not - just when it has build prints associated with it"; RR-1221, operator, verbatim: "all the tasks need to be done"): the scope ruling's replacements are applied below (What the operator sees; item 2's size sentence; Order; Not in scope; the first WHAT THE OPERATOR MUST PROVIDE bullet; the title; AC #18, #20, #21). The ids are MF-158 (MF-136 belongs to task-549). The export pass and the renaming are this card's tool (media-import.ts --export). Blueprints are optional and can be loaded later onto stored concepts. The six renovation From the side keys are in scope. The storey check refuses, through the contract enum [2,3,4]. The side pictures render at the tuner's default view, with the saved-values file optional. The test-stack load and the dev load are task-544's.

Dated note 2026-12-22 (M-246, prior text kept; Size-Remedy-Grounder-V6, plan-prep review of task-126 refused three whole-context lens calls at 223,603 chars over the 200,000 ceiling, RR-0710, RR-0716; the operator's standing rulings RR-1292, RR-1311): the Description is shortened to the scope note above, what the operator sees, what the card builds in short, not in scope, the Standard line and the list of paths. The whole earlier Description (Why; What items 1 to 4; the Ruling list; Order; Database; WHAT THE OPERATOR MUST PROVIDE; the drafter's open questions and NOT VERIFIED lines; the Size line; and the Earlier text of this card block of November) stands in this card file at board commit 99014b2ef. The plan section of this card restates the scope, rulings, order, database steps and operator items. Nothing is cut or deferred (RR-1221).

What the operator sees: for Option 1 only (detached house, pitched roof), on his phone, the main picture, the 3D concepts window with the concepts the import loaded, and the From the side picture under his saved labels, on the first open of a lot with a stored report. No blueprints or build prints exist yet (RR-1315, RR-1321), so no See blueprint, Build chip or Blueprints shows. Option 2 (detached house, flat roof) shows its main picture and its From the side picture only; it has no concepts. A concept shows a Build chip only when build prints are associated with it (RR-1323).

What it builds, in short: (1) the phone fix: the phone does not treat a picture-less fast page as final, so the full read follows and the pictures show on the first open; a failing test first; the animation does not change. (2) The admin-run batch import (media-import.ts, with its --export pass that makes each original a WebP of about 2000 px under 2,000,000 bytes and renames it): one media_assets row and one stored object per file, a dry run first. (3) The From the side pictures, stored as role main with scenario_key the main key plus /side, the six renovation keys included. (4) The storey check on upload, which refuses a storeys count outside the contract enum [2,3,4].

Not in scope: roof binding for Options 3, 4, 8 (task-132, task-186); suite options (task-135); the walk findings of 2026-12-11 (formatting; separate cards after mock approval); a reference-only store (RR-1067 item 4); server-side resizing (the export pass is local, offline, on the operator's machine, never in the route); a default (rule NULL) concept set; concept pictures, blueprints or build prints for any option but Option 1.

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-158-1.json, docs/reports/panels/MF-158.json, docs/reports/red-evidence/MF-158/, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, mobile/src/hooks/useParcelLookup.ts, mobile/__tests__/useParcelLookup.test.ts, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportPage.behaviour.test.tsx, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json, scripts/surfaces/_schema/media-contract.json, scripts/surfaces/_schema/report-images.json, scripts/surfaces/_schema/report-side-labels.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json, src/tests/fixtures/surfaces/admin_media_upload/, src/tests/fixtures/surfaces/admin_media_delete/, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/media-contract.logic.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/admin-media.infra.test.ts, src/tests/migration-341-media-assets-picture-role.infra.test.ts, src/tests/db/media-assets.db.test.ts, src/lib/media/write.ts, src/app/api/admin/media/route.ts, scripts/steps/_schema/src-sql-ledger.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_upload.descriptor.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_delete.descriptor.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_list.descriptor.json, scripts/surfaces/_schema/census/contracts.json, docs/reports/generated/127-surface-registry.md, scripts/surfaces/media-import.ts, scripts/surfaces/media-import-rules.json, src/tests/surfaces/media-import.logic.test.ts, scripts/surfaces/report-pictures.ts, src/tests/surfaces/report-pictures-render.logic.test.ts

## Acceptance criteria
- #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
- #9 A test written first, proven red then green: with the fast read returning a stored page with no images, the report read is sent and useReportScreen().data.page.images is filled.
- #10 The check lines and loading animation behave as before: the fast read is still first, and a cached or seeded lot still skips it (RR-0485 item 5; existing tests unchanged and green).
- #11 The server skip of pictures on the fast read is unchanged (src/tests/parcels-lookup-page.logic.test.ts:249 still passes).
- #12 The import has a dry-run mode that prints each file with the row it would write and loads nothing.
- #13 The import refuses, by file name and before any write: a name that does not parse, a key or band outside report-images.json, storeys outside 2, 3, 4, a file over media_upload_max_bytes, a duplicate place.
- #14 For the same file, the import's row (kind, role, scenario_key, rule, position, concept link, alt, mime, bytes) equals what POST /api/admin/media would write; one test proves it by calling the shared validator and buildRule.
- #15 An upload of storeys outside 2, 3, 4 is refused (or warned, as the planner rules) in the route and the import; a test for 1, 5 and 9.
- #16 Side picture files can be produced from the tuner as role main with the /side key, or the card states the by-hand route; the manifest names the key.
- #17 The import loads on the test stack first; the dev load runs only on the operator's typed GO.
- #18 Own open item, not closable by tests: the operator opens Option 1 on his phone for an interior lot of 2 storeys in a loaded band, with a stored report, and sees the main picture, the 3D concepts window and the From the side picture with his labels, and no See blueprint, Build chip or Blueprints; he opens Option 2 and sees its main picture and its From the side picture and no concepts window.
- #19 M1: this card's next plan review round carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- #20 M2: applies to the first-open picture fix and the pictures: task-559 has folded, so the evidence for Option 1 (main, From the side) and Option 2 (main, From the side) on their switch subset is generated, current to the page-table sha and green, each failed pair fixed or ruled (RR-1266); the concepts window's own comparison belongs to task-567.
- #21 M3: report-schema.mjs --check green; RS-13 strict for Option 1 and Option 2 (RS-13 landed with task-560).
- #22 M4: picture places come from report-images.json keys and the concept words from the saved file names; no literal text or number in a binding.
- #23 M5: lines added and removed in mobile/src, src/lib and src/components are reported, with what was deleted and reused (the import reuses the admin upload validator and buildRule).
- #24 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- #25 M7: the diff holds no mock page file, mock-only text or trial data; picture files are loaded to storage, never committed.

## Implementation Plan
PLAN-126-v3 is the one plan; the card note's PLAN-126-v1f and the v1b correction are drafts of it; replaces PLAN-126-v2 of 2026-12-11; cites re-read at board head 168d061f9. Lane mcreport126. Folded: Remedy-Grounder-L2 (Remedy A, sharp not declared), the ten 2026-12-11 findings (Round-Close-Grounder-K3) and round 2 (Plan-Grounder-Q9, 2026-12-22). The one later commit, 5b198afdc, adds review records only.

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
- (j) The test-stack and dev loads belong to task-544 (AC #17 re-pointed there by the card's dated note of 2026-12-22); this card folds WAITS.

1. CHECKLIST A TO F (mcadopt-standard.md section 4), each with the section that meets it and its result
- A1 (section 9): RESULT met. The sizing gave 154,100 / 210,000. The scope ruling re-priced it to 238,000 expected, STOP 294,000 and STOP-AND-REPORT 350,000, by the A1 dated-note method. This plan's bottom-up is about 218,000 / 290,000 (section 9, re-priced by Plan-Grounder-Q9).
- A2 (section 6): RESULT met. The tool's own logic (readersOf and unexplainedReaders of scripts/analysis/plan-readers.mjs) returned 0 unexplained readers for the 36-path line and this plan at HEAD 5b198afdc. Run `node scripts/analysis/plan-readers.mjs --task task-126` again after the Files line is saved.
- A3 (section 7): RESULT met. MF-158 and round-299 were claimed by mkdir and are free at the head (scope ruling I). A3 adds: admitted by convert-on-touch (fe.14: the admin media upload is touched) and the 2026-12-11 widening (RR-1088, RR-1091); D1 runs src/tests/surfaces/mcfrontend-queue.infra.test.ts before re-issue.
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
- C1: RESULT owed to the orchestrator. Measure the real lens prompt and set the bound once. The plan is under 87,800 bytes (RR-0716 budget), raised by `--max-chars N --ruling` if the bound needs it.
- C2: RESULT owed. Run plan-readers, then the plan-prep review dry run, then the real run.
- C3: RESULT owed. Ask both seats with the section 3 text unchanged. The integration seat covers every file and test in section 6.
- C4: RESULT owed. The grounder rules every finding before any fold.
- C5: RESULT owed. One planner fold. State the plan length before and after.
- C6: RESULT owed. Round 2 is folded here; a plan edit wipes the review block, so the post step runs again.
- D1 to D6: RESULT owed to the orchestrator: the queue row (MF-158), card notes before the fold check, fold check and re-issue, name scan, the launch with one Agent call, and one Task trailer per card touched.
- E1 (section 4, step L1): RESULT planned. The lane copies this checklist into NEXT.md. Its first edit is preceded by a wide related run: `npx vitest related <every src path on the Files line> --run` plus `cd mobile && npx jest useParcelLookup reportChecked reportPage reportScreen`.
- E2 to E6: RESULT planned, as the standard says. An off-list path, a size over 294,000 or a contradiction goes to a grounder. Nothing is asked of the operator.
- F1: RESULT planned. Counts come from files. Each acceptance line has a result line (section 12). Unverified items are marked UNVERIFIED.

2. KNOWN TRAPS BLOCK
1: applies, section 4 (C2 and C7 rewrite the 10 admin goldens through buildGoldens, the fingerprint moving each time; C3 and C5 regenerate src-sql-ledger.json; C1 and C3 edit census/contracts.json and regenerate the surface registry); each commit carries its own re-pin and regeneration
2: applies, section 8 (each generated output with its writer, on the Files line; outputs that must not move are checked by --check)
3: applies, section 4 commit rules (messages name rows in words; MF-158, round 299 and FE tokens appear only in the prereg, the panel and the evidence)
4: applies, every cite is read at d7e09ba and re-checked at ef533b67a and 168d061f9; L1 re-reads the shifted test cites (reportChecked C12 :371-385, useParcelLookup.test.ts :133-146 :257-260 :300-338, media-contract.logic :174 :199 :213-222 :343-356, report-pictures.logic :517 :558); a cite into a file task-557 also edits is by test name
5: not applicable, no page-table key is added or removed; the response, the page schema and report-page.json are untouched by this card
6: not applicable, write.ts, media-import.ts and media-import-rules.json sit outside the chk3 component globs; no package.json key is added, so chk3 (b) has nothing to flag
7: applies, section 5 and section 4 C1 (the numbered list names every red test and every count or exact-list pin: golden count 99 unchanged, help-line keys 26 to 32, side keys 8 to 14, KEPT_O7, label-file wording, routeCols, the migration-341 INSERT regex, the reportChecked C12 call count (unchanged), and the six useParcelEntitlement line cites that fix-tune.logic.test.ts:92 and search-reports-left.logic.test.ts:138 compare)
8: applies, section 3c Data sources (fastDone reads the fast query; the report entry holds dataUpdatedAt 0 until the report read lands)
9: applies, section 8 (buildGoldens rewrites the 10 admin goldens whole, members carried over included; no hand edit)
10: applies, the Files line is written once, in the Description; this plan only refers to it
11: applies, section 3d run record (media-import writes its run report once, last; an export report likewise; a second run writes a new timestamped file)
12: applies, section 3c Layout line (at 375 px and on a tablet the From the side box and the picture caption appear below the main picture frame when the report read lands, with no reserved height; no other layout changes, and the admin form text is desktop-only)
13: applies, section 3d dry-run sentences (empty cell and short cell sentences cite the scope ruling's Drive section and select.ts:104 and :107; the no-blueprint line cites RR-1323)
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
request fails: applies, P5 (the report read fails after a stored fast page: the page stays drawn, no wall), P5b (a 429 on the report read: the page stays, no retry), S2 (the route answers 400 and writes nothing), I8 (a storage upload fails mid-run: that row is compensated, the run stops, and the rows written before stand)
row absent: applies, D3 (a blueprint whose concept is in neither the run nor the store is refused by name with zero writes) and K4 (a renovation side key with no stored row draws nothing, as today)
user not entitled: applies, I14 (--write by a signed-in user whose isProfileAdmin answer is false is refused before any write; a guard against mistakes, section 3d trust model); the phone entitlement path is untouched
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
- P11 also holds with the page on screen (opened true). Ruled default (Plan-Grounder-Q9, pending operator item 13, RR-1292): the report read decides an ending, as the reportScreenState header of 2026-11-25 says (RR-0494: this visit's answer with no page is the miss); a stale cached page refetched behind itself ends the same way today (LOOKUP_STALE_MS). That header's line that a page kept from an earlier visit is a page holds until this visit's answer lands. A dated comment on the hook says so. Undo: return the held page from the queryFn when the answer has none.
- Layout: the From the side box (about 175 px at 375 px) is inserted below the main picture when the report read lands, so content under the thumb moves down once; accepted, no height is reserved, and the AC 18 phone walk shows it. The main picture frame (ReportBinding.tsx:673) is drawn with or without an image, and the image and its caption line appear in it at the same moment.
- What stays:
- The cached lot (cachedPage true from a real earlier open) still skips the fast read. Its staleness is governed by LOOKUP_STALE_MS as today (RR-0485 item 5).
- The fast read still goes first, and the lines still play (running/linesDone).
- The server skip at lookup-flow.ts:173 is unchanged (AC #11).
- Cost and meter: a stored-lot open now sends two reads on the parcels-lookup bucket (detail_per_min, src/app/api/parcels/lookup/route.ts:110). A 429 on the report read leaves the page drawn with no retry (shouldRetryParcelLookup refuses RateLimitError); P5b L (reportChecked) locks it, mutation: retry on 429. Entries the old code wrote fresh without images clear within LOOKUP_STALE_MS. A report read of a lot the fast read counted is a re-open and free (lookup descriptor: a re-open in the month is free); route and meter are unchanged. UNVERIFIED: whether semi=answered counts once when the report read follows a stored semi page; L1 names the existing meter case that pins it, or hands back.
- The planner question, answered: the page swap when the report read lands does matter, so P10 locks it. The same page re-renders with images added, keeps the shown section, and does not return to the story.
- Seam, dated 2026-12-22: after C1 the report can open on a picture-less page and the pictures land later, with no height reserved. Tasks 565 and 566 redraw that frame and reserve the picture height or hold the open for pictures; P4 and P10 are the locks they re-pin; the three hook lines stay the owner of when the report read is sent. Tasks 564, 567 and 572 need no rebuild from this (572 shares useParcelLookup.ts and re-reads the three lines).
- Non-null assertions: a new `!` in a test gets a why comment (rule 2.3); src/tests/non-null-assertion-comment.logic.test.ts:40 pins useParcelLookup.ts at 1, and C1 adds none to the hook.

3d. write.ts, the route, and media-import.ts (commits C3, C4, C5)

write.ts (new, src/lib/media/write.ts; the one owner of media_assets SQL; fe.55):
- buildMediaRow(parsed, limits) is pure. It gives the row values exactly as route.ts:149-154 computes them: kind, role, scenario_key, rule via buildRule, position, concept link, alt, mime and bytes.
- checkPlace holds the route's three pre-checks in order, with its answers: the blueprint place range, NOT_A_CONCEPT, and the report_image duplicate (POSITION_TAKEN). A taken blueprint place stays the 23505 answer inside storeMediaAsset (PLACE_TAKEN; index media_assets_blueprint_order). takenBlueprintPlace(db, row) is a second read used only by media-import's pre-pass; the route's pool calls and their order do not change. The constants move from route.ts:80-84.
- storeMediaAsset({ db, withTx, storage, adminUid, row, reason, tag }) is the route's :168-251 block moved, less the breadcrumb and track call that stay in the route:
- assetId, pathFor, then a transaction holding the INSERT, writeAdminAudit and storage.upload;
- compensation;
- the typed failures commit_failed, position_taken, not_a_concept, storage_session, storage_upload_failed and internal;
- the same log stages media_upload_commit, media_upload_compensate_failed, media_upload_check, storage_session, media_upload_storage and media_upload_timeout_orphan.
- findStoredConcept(db, { scenario_key, rule, position }) is added in C5. It runs SELECT asset_id, alt FROM media_assets WHERE role = 'concept' AND scenario_key = $1 AND rule IS NOT DISTINCT FROM $2::jsonb AND position = $3, the rule passed as JSON.stringify(rule) as the route does; the SQL is an exported constant. DB1 R (media-assets.db.test.ts, a read-only SELECT run under test:db by the orchestrator in its database turn; zero rows passes): runs the constant, red with the old column. D2 asserts the INSERT carries asset_id.
- Admin check: media-import --write calls isProfileAdmin(db, uid) (src/lib/auth/verify-admin.ts:240, the profiles.is_admin read verifyAdminAuth mirrors) and adds no helper (RR-1329). I14 R drives it with a fake db answering is_admin false: zero rows, zero uploads.

route.ts:
- The route keeps auth (first line, pinned :570-583), 411/413, parse, validator, decode, size, the Sentry breadcrumb and track call (Spec 35 7.1, after sessionMediaStorage, before storeMediaAsset), outcome(), the HTTP bodies, logInfo and MediaUploadResponseSchema.parse. storeMediaAsset returns { ok, assetId, path, mime, bytes } or { failure kind, cause, assetId }; the route maps it to err() with today's bodies (500, 409, 403, 502) and internalError, choosing PLACE_TAKEN or POSITION_TAKEN by body.kind. INSERT, audit and storage.upload stay in one withTx callback in that order; the uploaded flag, the remove after a failed COMMIT and the best-effort remove for a null-status timeout move unchanged. W5 R (admin-media.infra): commit_failed, called directly.
- The deleted block (:155-251, about 4,700 bytes) counts on both sides (section 9).

media-import.ts (new, run with `npx tsx scripts/surfaces/media-import.ts`):
- Dry run (the default). It reads --from (outside the repo, enforced with report-pictures.ts outsideRepo) and parses each name. It builds each row with buildMediaRow and requestValidator, so the storey enum applies (AC #15), and checks magic bytes with decodeDataUrl. It prints the lines shown in section 3f.
- It needs no database. A blueprint prints "concept to be resolved at write". The limit shown is the seed default read from scripts/seeds/logic_variables.json (media_upload_max_bytes, default; the file contract.ts imports), with the stored value read at write.
- Exit 0 when clean, 1 on any refusal, 2 on usage or environment errors.
- --write.
- Sign-in through @supabase/supabase-js with NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY (existing names; no new env names, no service key).
- The email comes from --admin-email. The password is read from the terminal with echo off.
- Then the isProfileAdmin check, readMediaLimits through the pool (it fails closed outside the seed bounds), and the full pre-pass: every file is parsed and validated, and every place goes through checkPlace. If anything is refused, the whole run is refused before any write.
- Then the files load in order: main and side, then concepts, then blueprints. Each file calls storeMediaAsset with reason 'admin media batch import' and createMediaStorage(signedInClient, timeoutMs). The pool and withTransaction come from src/lib/db/client.
- Trust model: --write runs on the owner connection (POSTGRES_URL or DATABASE_URL, src/lib/db/client.ts), which the operator running it already holds; the is_admin read guards against mistakes and is not a security gate; storage policies gate only the object. The audit row carries the signed-in uid. I18 R: with neither variable set --write refuses before sign-in, naming both, exit 2 (the pool would fall back to a local PG_HOST).
- Not bound: scripts/*.js pipeline rules (Spec 00 9.4) and the frontend-phase bar (10.2) do not reach scripts/surfaces, the McAdopt tooling folder (.ts, like report-pictures.ts); its pool is src/lib/db/client's, as the route's.
- write.ts and route.ts hold no quoted option id (option-literal-scan.logic.test.ts scans src/lib and src/app); L1 reads that scan. C4 exports sha256 from report-pictures.ts and media-import.ts takes it from there.
- --skip-taken turns an already-taken place into a SKIP line and never overwrites. Without it, a re-run refuses taken places. Idempotency: a re-run after a mid-run stop is `--write --skip-taken`.
- (Source: the 2026-12-11 round's fold of plan-error-paths#1, Round-Close-Grounder-K3; for a re-run after a stop; off by default, so AC 13's refusal stands; undo: drop the flag and I15. The sign-in is the operator's admin sign-in in his terminal, section 13.)
- The tool prints no credential value: not the key, the password, the token or the connection string.
- --export (C4).
- It takes --from and --out, both outside the repo.
- Per file, sharp does rotate() (EXIF), resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }) and webp({ quality: Q }). Q is a named constant in media-import-rules.json, picked by the lane from the two local originals (4,293,515 and 4,232,536 bytes) so that outputs aim at about 1,000,000 bytes or less, against the 2,000,000 cap.
- sharp is undeclared by design (Remedy-Grounder-L2, Remedy A): next's optional dependency 0.34.5, loaded as section 4 C4 says; not a missing dependency.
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
- (h) An output name that already exists, or two inputs mapping to one output; after a stop, the run prints remove them or use a new --out.
- (i) An output still over the limit, or an import file over media_upload_max_bytes.
- (j) An option, house, form, storeys, band or key outside report-images.json. Storeys outside 2, 3, 4 is refused by the contract enum.
- (k) sharp missing (export only).
- (l) A blueprint position outside 1 to 5.
- (m) A taken place (import, unless --skip-taken).
- (n) A blueprint whose stored concept has role main (NOT_A_CONCEPT).
- (o) A blueprint style word that differs from the stored concept's alt.
- (p) A blueprint with its concept in neither the run nor the store.
- (q) Bytes failing the magic-byte check for their extension.
- Later blueprint link (C5; scope ruling D).
- A blueprint takes the concept in the same run first.
- Otherwise it takes the stored concept found by findStoredConcept on (scenario_key, rule from corner, storeys and band, position).
- File names are not stored, so a lookup by name is impossible.
- The default run is concepts only and needs no blueprint.

3e. report-pictures.ts --side (C6) and the renovation side keys (C7)
- --side renders each tuner side row at the default view: zoom 1.00, move 0.0, 0.0, plus the r3 variant (sideDEF, MaxBLD-Picture-Tuner.html:2025-2030). The size is 1600x824 (SIDE_FRAME 400x206; the stillFile side branch :1946-1950), through the same Playwright path, with its computed-specifier import as today.
- The side mode adds no static import to report-pictures.ts (lock h, report-pictures-render.logic.test.ts:241): its parse and map functions live in the file and the browser is still loaded inside main.
- The side branch is a separate function called from main before the --set read; the main path is byte-identical without --side. R10 L: a run without --side keeps the same required args, stops and manifest keys (files[].tuner_row). Manifest side rows carry side: true. The default for row r3 includes the tuner's sideDEF variant (RN_GUT[0].key), carried through the saved-values and default paths; R3 and R9 assert it.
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
Not checked in a dry run: places taken in the store, stored concepts and the stored size limit; --write checks them for every file before any write and refuses the whole run (I5 asserts the line).
Result: 42 to load, 0 refused. Run with --write to load (test stack first; dev only on the operator's typed GO, task-544). Exit 0.
```
- Figures marked x are filled by the real run. The 42 places and the held-out modern follow the scope ruling's Drive section.

4. COMMITS (tests first; red then green; each through the real hooks; every commit names Task: task-126)
- L1, before the first edit: re-read the trap-4 cites; the wide related run (E1); confirm the TanStack versions (root 5.100.6, mobile ^5.99.2); confirm that report-page-capture.ts and report-capture.ts --check and generate-surface-registry.mjs --check are green at the base.
- C0 is prereg-MF-158-1.json alone; C0b is the panel record MF-158.json and the card file (records only).
- rules[] is empty. No by-law move. The CoA totals are copied by script from prereg-MF-157-1.json.
- Independent.
- C1: the phone fix. The three hook lines and their comments, P1 to P12 and P5b, the six entitlement cite re-pins, the registry regeneration and the Spec 99 note.
- Red: P1, P2, P3, P7, P9, P11 and P12 fail at the base. Green after the three lines. P4, P5, P5b, P6, P8 and P10 are locks, each proven red by a named temporary mutation recorded in the evidence.
- C1 re-pins the six cites of useParcelEntitlement (contract_parcels_entitlement.descriptor.json :364, :368, :404 and census/contracts.json :23365, :23369, :23405) to its new line, read from the hook, after the last edit above it.
- fix-tune.logic.test.ts:92-97 and search-reports-left.logic.test.ts:138-141 find that line by its text and compare it with the descriptor. The census mirror test of search-reports-left compares the census entry with the descriptor. All three are green after the re-pin, red without it.
- Then `node scripts/violations/generate-surface-registry.mjs`, then `--check` (the registry line that carries the :354 cite, now :1298). The pre-commit hook runs the same --check (.husky/pre-commit-checks.sh:31).
- Spec 99 :245 is the parcel-checking row in section 4 (B1), under section 10's amendment rule; the adversarial review is this plan's lens round and the OUTPUT panel (task-267 added its 2026-11-25 note in the same cell). In C1, not C8, the row gets, inside its third cell and adding no pipe: Dated 2026-12-22 (M-246, prior text kept; task-126): a page the fast read finds is stored with dataUpdatedAt 0 under the report key, so the report read follows and fills the pictures; the checking entry and the cachedPage skip are unchanged.
- Evidence: C1-red.txt and C1-green.txt.
- Stands alone; it depends on nothing in this card.
- C2: the storey enum.
- media-contract.json storeys becomes `{"type":"integer","enum":[2,3,4]}`.
- help.storeys becomes "The storeys of the house the picture shows: 2, 3 or 4, the storey sets the report selects from."
- The 10 admin goldens are rewritten by buildGoldens (the fingerprint moves; the upload goldens lose their "maximum" errors entry). content errors.maximum stays, unless the binding test reports an unused key; then it is removed in the same commit.
- S1 and S2 are red, then green.
- Then `npx tsx scripts/surfaces/report-page-capture.ts --check`. Expected: no change. If it writes, restore the file, name it, and stop-and-hand-back in the RR-0570 form.
- Independent of C1.
- C3: write.ts and the route move.
- Ledger: `node scripts/analysis/src-sql-ledger.mjs --write`, then `--check`. The route entry's statements move to write.ts.
- C3 sentence: inserted only through src/lib/media/write.ts (by this library's upload route and by scripts/surfaces/media-import.ts), deleted by the delete route, never written by a pipeline step; the prior sentence stays in the Spec 126 note; write.ts joins the upload descriptor's sources and its census entry together.
- The media sentence also stands in contract_admin_media_delete.descriptor.json and contract_admin_media_list.descriptor.json and in three census entries; C3 rewrites all of them, and both descriptors are on the Files line.
- The census entries are at census/contracts.json :32085, :32442 and :32794. The descriptors are at :59 of each. generate-surface-registry.mjs --check also proves each descriptor equals its census entry.
- Then `node scripts/violations/generate-surface-registry.mjs`, then `--check` (the registry rows at :4263, :4333 and :4403 carry the sentence).
- W1 to W5 and the migration-341 and db-test re-points (I2 and W3).
- From here commits depend on C2 being applied (the validator carries the enum).
- C4: the import tool with dry run, write, export and rename, plus media-import-rules.json; sharp is not declared (package-lock.json:21144 holds it as next's optional dependency 0.34.5).
- sharp loads by computed specifier (`const spec = (n: string): string => n; await import(spec('sharp'))`, as scripts/surfaces/brand-images.ts:141,149); if it cannot load, the tool stops: sharp is not installed: run npm install sharp and try again (exit 2). package.json, package-lock.json and policy-ledger.json are not changed (Remedy A). Export tests pass under the repo's `npm ci` (optional packages installed, .github/workflows/test.yml:57); under `npm ci --omit=optional` they fail by name with the exit-2 stop, which no workflow or hook runs.
- The tests load sharp in the same computed-specifier form or with a plain `import('sharp')` (sharp ships lib/index.d.ts). `npm run typecheck` in C4 decides which form; UNVERIFIED until then.
- I1 to I18 are red, then green. Depends on C3.
- C5: the later-blueprint link.
- findStoredConcept in write.ts. The ledger is regenerated again with --write and --check (trap 1).
- D1 to D10 are red, then green; DB1 is red, then green under test:db in the orchestrator's database turn. Depends on C3 and C4.
- C6: the --side render.
- R1 to R8 and R10 are red, then green. Depends on nothing in C3 to C5, but its manifest feeds C4's reader. Ordered after C5 per lesson (f).
- C7: the renovation side keys.
- The data in three JSON files, the help line rewrite, and the 10 goldens rewritten again (the fingerprint moves; trap 1).
- K1 to K6 and R9 are red, then green, with the re-pins in section 5.
- Then report-page-capture.ts --check and `npx tsx scripts/surfaces/report-capture.ts --check`. The second reaches report-images.json through core.ts:20, which reads only max_blueprints, so no change is expected. If either writes: restore, name, stop-and-hand-back (RR-0570 form).
- Depends on C2 (enum shape) and C6 (R9).
- C8: the Spec 126 note.
- The Spec 126 11a.7 dated note is appended after the last 11a.7 note in the "> Dated note 2026-12-22 (M-246, prior text kept; MF-158 · McFrontend queue · lane mcreport126, task-126; RR-1315 …)" form. It records the export pass, the rename rule, the later blueprint link, the side render and the storey enum.
- Docs only.
- C1 adds a dated 2026-12-22 note at useParcelLookup.ts:392 (cites re-pinned by task-126; prior text kept). Each re-pointed pin (I2, W3) keeps its prior route.ts target in a dated comment. The Spec 126 note names the prior storeys range 1 to 9 and goes after the last 11a.7 note, before the 11a.8 heading, read at L1.
- Green evidence method:
- Web: `npx vitest run <file>`. Phone: `cd mobile && npx jest <file>`. Output goes to docs/reports/red-evidence/MF-158/<commit>-red.txt and -green.txt, each holding the command, the head sha and the pass/fail lines.
- Fallback: if the phone harness is blocked by the environment (no mobile/node_modules link in the worktree), run the same jest command in a worktree that has the link, or use the pre-push mobile-tests station output naming the tests. If neither runs, stop and hand back: no phone commit lands and nothing is called green without its output.
- The full `npm run test` runs at pre-push (it catches the non-null comment rule).
- Commit rules: no MF, FE, round, M-n or R-XX token in a message. Rows are named in words.

5. ONE NUMBERED TEST LIST (every promised red case; R = red first, L = lock proven by mutation)
Phone (C1):
- P1 R (useParcelLookup.test.ts). A fast read that returns a page writes ['parcel-lookup', id] with getQueryState().dataUpdatedAt === 0.
- P2 R (useParcelLookup.test.ts, storeAnsweredLookup describe :300-338). With a page, the report entry has dataUpdatedAt 0. The checking entry is written as before.
- P3 R (reportChecked). AC #9: the fast read returns a stored page with no images. The report read is sent (the calls counter goes 1 to 2) and useReportScreen().data.page.images is filled from the report read.
- P4 L (reportChecked). The stored fast page is drawn (view non-null) before the report read lands. Mutation: fastDone false until the report read lands.
- P5 L (reportChecked). The report read fails (500) after a stored fast page. The page stays, with no wall and no error screen. Mutation: the error arm clears view.
- P5b L (reportChecked). A 429 on the report read after a stored fast page: the page stays drawn and the read is not retried (shouldRetryParcelLookup refuses RateLimitError). Mutation: retry on 429.
- P6 L (reportChecked). A lot opened before on this phone (cachedPage) sends no fast read and skips the lines (RR-0485 item 5). Mutation: sendFast true.
- P7 R (reportChecked). A seeded answered lot (storeAnsweredLookup with a page) sends no second fast read and sends exactly one report read. The seed page draws first.
- P8 L (reportChecked). A fast read with no page (the checked view) keeps today's order and lines. Mutation: the report read enabled before the fast read settles.
- P9 R (reportChecked). Link expired: the stored fast page carries image links already lapsed. After the report read lands, the images carry the fresh links. A cached link that lapses later is dropped by liveDataOf (existing behaviour) and refreshed by the same read.
- P10 L (reportPage.behaviour). The same page re-rendered with IMG added shows the picture parts, keeps the shown section, and does not return to the story. Mutation: remount the page on data change.
- P11 R (reportChecked). A fast read returns a page and the report read then answers page null: the screen ends on the miss screen with no crash; the latest server answer is shown, accepted by default and reversible. A second case holds with the page on screen (opened true).
- C12 stored (:371-385) seeds both entries fresh with setQueryData and pins no reads; no existing test is edited. P12 R (reportChecked): the same lot seeded through storeAnsweredLookup (stale) sends one report read. P7 also asserts the seeded lot shows no check lines (RR-0485 item 5).
- Cite re-pins (C1, no new test): the three tests named in section 4 C1 stay green after the re-pin and are red if the cites stay at :354.
Storeys (C2):
- S1 R (media-contract.logic). The contract validator refuses storeys 1, 5 and 9 for a main key, a side key and a concept key, and accepts 2, 3 and 4. The task-485 rule-set case (storeys 3 and 2) still passes.
- S2 R (admin-media.infra). POST with storeys 1, 5 and 9 each answers 400 validation, with no INSERT, no audit and no storage call.
write.ts (C3):
- W1 (admin-media.infra). Every existing route case stays green after the move (unchanged assertions), including the first-line auth pin (:570-583).
- W2 R (admin-media.infra). storeMediaAsset with a failing storage upload logs ROLLBACK and the stage media_upload_storage, and returns storage_upload_failed. Called directly, not through the route.
- W3 R (db/media-assets.db.test.ts :196-197). routeCols reads the INSERT column list from write.ts. It is red once the INSERT leaves route.ts, and green after the re-point.
- W4 R (admin-media.infra). checkPlace answers the range, NOT_A_CONCEPT and POSITION_TAKEN with the route's exact bodies; D7 takes PLACE_TAKEN from takenBlueprintPlace.
- W5 R (admin-media.infra). storeMediaAsset called directly with a COMMIT that fails after the upload removes the object and returns commit_failed; a failure before the upload returns the rollback answer.
- I2 R (migration-341 :17 and :93). ROUTE re-pointed to src/lib/media/write.ts. The INSERT regex matches there.
- surface-registry.infra.test.ts:113 (no new test) stays green because C1 and C3 regenerate the registry. It is red if either commit leaves it.
Import (C4; media-import.logic.test.ts; tiny images generated in the test with the installed sharp 0.34.5, loaded as in section 4 C4; in-repo sample names; temporary folders from fs.mkdtemp under os.tmpdir, never ~/Buildo-scratch):
- I1 R. A current-form concept name parses to (option, house, form, corner, storeys, band, position, style).
- I2b R. A legacy name gains o1__. A detached_houseplex-pitched stem (o3 and o8) is refused. `.jpg.jpeg` is normalised.
- I3 R. Manifest main and side rows become report_image main rows with the right rule at position 0. A stored main at position 0 for the same place refuses that row as taken.
- I4 R. Each refusal by name with zero writes: (a) unparsable, (b) Pasted png, (c) Copy of, (d) same sha256 naming the plain file, (e) two at one place (both refused), (f) a --from inside the repo, (g) an unreadable file, (h) an existing output or a two-into-one output, (i) over the limit, (j) storeys 1, 5 and 9 and a band outside the bands, (l) blueprint position 6, (q) bytes failing the magic-byte check for their extension.
- I5 R. The dry-run text: one LOAD line per file, the concept grid with the empty and short sentences, the Blueprints line, the Not checked line, exit codes 0 and 1.
- I6 R. AC #14: the real POST handler (admin-media.infra harness, fake pool and storage) runs for one file; its INSERT params, audit row and storage call are compared field by field with what storeMediaAsset receives from the import (kind, role, scenario_key, rule, position, concept link, alt, mime, bytes). Mutation proof: one field changed in buildMediaRow turns W1 and I6 red; the restore is recorded.
- I7 R. The --write pre-pass refuses the whole run on one bad file. The fake db and storage record zero calls.
- I8 R. Storage fails on file 3 of 5. Files 1 and 2 stand, file 3 is compensated, and the run stops and prints the re-run line.
- I9 R. Export: a generated 3000x1500 JPEG with EXIF orientation 6 becomes a WebP 1000x2000 (rotated, long side 2000). A 800x600 input is not enlarged. Its bytes are at or under the limit. The source is unchanged (sha256 before and after).
- I10 R. Export refusals: it exports the rest, lists the refusals and exits 1. sharp missing exits 2 with the stop text (module loader stubbed). A re-run after a stop lists present outputs as refused (h), prints remove them or use a new --out, and exits 1.
- I11 R. export-report.json and the run record are written once, last.
- I12 R. No credential value in stdout or stderr (a fake key, password and token are planted and searched for).
- I13 R. --out inside the repo is refused.
- I14 R. A non-admin sign-in (isProfileAdmin false on a fake db) is refused before any write: zero rows, zero uploads.
- I15 R. --skip-taken prints SKIP for a taken place and writes the rest. Without it, the run is refused.
- I16 R. The rename rule data in media-import-rules.json matches picture_keys (one option for detached_house plus pitched).
- I17 R. A run-record write error exits 2 after printing the rows written.
- I18 R. With neither POSTGRES_URL nor DATABASE_URL set, --write refuses before sign-in, naming both; exit 2.
Later blueprint (C5):
- D1 R. A concepts-only run needs no blueprint (the default).
- D2 R. A blueprint-only run resolves a stored concept; the INSERT carries asset_id.
- D3 R. A blueprint-only run with no stored concept is refused by name with zero writes.
- D4 R. A dry run with no db says "concept to be resolved at write" and exits 0.
- D5 R. A stored row of role main is refused (NOT_A_CONCEPT).
- D6 R. Place 6 is refused.
- D7 R. A taken blueprint place is refused.
- D8 R. A blueprint in the same run takes the run's concept id first.
- D9 R. A stem whose style word differs from the stored alt is refused.
- D10 R. A legacy-named blueprint stem resolves through the rename rule.
- DB1 R (db/media-assets.db.test.ts). The exported findStoredConcept SQL runs read-only under test:db; zero rows passes; red with the old id column.
Side render (C6; report-pictures-render.logic.test.ts):
- R1 R. sideLine parsed (:2327 form).
- R2 R. An unclean or unreadable values file stops.
- R3 R. With no file, every row renders at zoom 1.00, move 0.0, 0.0, and row r3 carries the sideDEF variant.
- R4 R. One still gives four uploads with the /side key, role main, at 1600x824.
- R5 R. A row with no key is listed "not made".
- R6 R. An unknown roof stops.
- R7 R. Storeys outside 2, 3, 4 stops.
- R8 R. The manifest gains side rows.
- R10 L. A run without --side keeps the same required args, stops and manifest keys (files[].tuner_row). Mutation: the side branch reads --set.
- Existing rowToUpload pins (:167-188) stay unchanged. Lock (h) at :241 (the four node: static imports) stays green unchanged.
Renovation keys (C7):
- K1 R (report-pictures.logic :517). Side keys 8 to 14 (toHaveLength(14)). The :558 label-file pin changes from "names keys of Options 1 to 4 only" to Options 1 to 4 and 7.
- K2 R (media-contract.logic :213-222). The side keys equal the o1 to o5 mains plus the six o7 mains, each with /side, with their side_row list and words.
- K3 R (media-contract.logic, KEPT_O7 at :174 and its pin at :199). KEPT_O7 and the startsWith check include the six /side twins.
- K4 R (report-pictures.logic). sideKeyOf gives `<o7 key>/side` for each renovation option, with pictures.ts unchanged. A renovation side key with no stored row draws nothing.
- K5 R (media-contract.logic :343-356). The help line names all keys (PICTURE_KEYS.length 26 to 32; placeHelpOf).
- K6 R (report-pictures.logic). report-side-labels.json keys include the six, and each maps to an existing rows entry.
- R9 R (report-pictures-render). Rows 7 and r1 to r5 map to the six keys at storeys 2, 3 and 4, with r3's variant.
Counts and pins that must NOT move: admin-media.golden count 99 (:44); the non-null pin for useParcelLookup.ts at 1; TG3 and TG4 in report-page.logic (557's; untouched); report-schema gap counts (557's; untouched).

6. READERS (plan-readers on the 36-path line)
On the Files line or under a Files-line folder (covered, no line needed): every path the Files line names, including the two fixture folders expected unchanged (section 8).
Not changed:
- mobile/app/(app)/parcel-tool/: not changed, the screens call the hook's exports whose names, arguments and return shapes stay the same
- mobile/app/(app)/parcel-tool/[parcelId].tsx: not changed, it imports useReportScreen (line 26), whose signature stays the same; only when the report read is sent changes (P3 to P12)
- mobile/app/(app)/parcel-tool/account.tsx: not changed, it imports only useParcelEntitlement (line 21), which holds none of the three edited hook lines
- mobile/app/(app)/parcel-tool/delete-account.tsx: not changed, it imports only useParcelEntitlement (line 14), which the fast-read fix does not touch
- mobile/app/(app)/parcel-tool/disambiguate.tsx: not changed, it imports useParcelSearch and ParcelLookupSchemaError (line 16), which hold none of the edited lines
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
- src/tests/bylaw-layer2-vocab.logic.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/bylaw-lq1-sideyard-shift-survivor.logic.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/bylaw-m435-blank-wall-emit.logic.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/bylaw-m435-blank-wall-reach.logic.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/bylaw-m72-forms.logic.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/bylaw-mb27l2-mech-attic.logic.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/bylaw-p3-dsl.logic.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/bylaw-s8-check.infra.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/bylaw-slice-crosscheck.infra.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/bylaw-switchboard-confidence.logic.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/compute-parcel-cost-scenario.logic.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/customer-report-compute.logic.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/cutover.infra.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/deepseek-exec-fences.infra.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/deepseek-exec-kill-tree.infra.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/parcel-cost-scenario.logic.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/pipeline-observability.infra.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/property/: not changed, its two tests read package.json scripts, unchanged here
- src/tests/report-compute-owner-input.logic.test.ts: not changed, it reads package.json scripts, unchanged here
- src/tests/report-compute-phases.logic.test.ts: not changed, it reads package.json scripts, unchanged here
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
- The 25 other surface folders follow, one line each; by grep only admin_media_upload and admin_media_delete fingerprint the edited files.
- src/tests/fixtures/surfaces/admin_advertiser_entry/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/admin_lot_size_revert/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/admin_media/: not changed, the list goldens fingerprint the list surface only and name no picture key and no storeys value; contract-binding.logic.test.ts:64 checks only the contract_admin_media_list refs in hit.web.json, which this card keeps
- src/tests/fixtures/surfaces/admin_offers/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/admin_placements/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/mobile_parcel_account/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/mobile_parcel_opening/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/mobile_parcel_search/: not changed, the search goldens hold no fast-read or report-entry value; search-reports-left.logic.test.ts:29 finds useParcelEntitlement in the hook by its text, and the fix does not touch that function
- src/tests/fixtures/surfaces/mobile_parcel_semi_question/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/mobile_parcel_wall/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/mobile_tracked_lots/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/report_house_details_entry/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/report_lot_size_entry/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/report_lot_size_entry_area/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/web_account/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/web_account_delete/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/web_checkout_cancel/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/web_checkout_success/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/web_help/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/web_landing/: not changed, these two landing goldens name none of this card's edited files in their fingerprints (grep at d7e09ba); the landing sample they draw from is checked with report-page-capture.ts --check in C2 and C7
- src/tests/fixtures/surfaces/web_maxbld_error/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/web_plans/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/web_privacy/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- src/tests/fixtures/surfaces/web_terms/: not changed, its fingerprints name no edited file (grep at d7e09ba)
- On the Files line, expected unchanged: src/tests/fixtures/report-page/ (written by report-page-capture.ts; PAGE_FP_FILES at :28 does not read media-contract.json). It is on the line only so the tool links it to media-contract.json, report-images.json and report-side-labels.json; task-557 owns its changes; the lane rule is in section 8.
- On the Files line, expected unchanged: src/tests/fixtures/surfaces/report/ (written by report-capture.ts; core.ts reads only max_blueprints from report-images.json, which does not move); the lane rule is in section 8.
- scripts/surfaces/house-details-golden-capture.ts: not changed, it only reads page_house_details_open.mobile.json in report-page/props (lines 26 and 29), which this card leaves unchanged and never runs this script against
- scripts/surfaces/report-page-capture.ts: not changed, it reads loading_checked.mobile.json in surfaces/report (lines 229 and 253) as input; this card only runs it with --check and edits neither the script nor that golden
- src/app/admin/report-preview/goldens.ts: not changed, it imports permitted.web.json in surfaces/report (line 5) for the admin preview, and this card writes nothing under that folder
- src/lib/placements/preview.ts: not changed, it imports ad_slot_present.web.json in surfaces/report (line 15), left unchanged since report-capture.ts runs only with --check
- src/tests/surfaces/report-compare.logic.test.ts: not changed, line 85 uses the report-page path only inside a string to prove routeProblems refuses a fixture import; it reads no golden that this card moves
- mobile/__tests__/reportScreens.golden.test.ts: not changed, line 888 reads page_house_details_open.mobile.json in report-page/props, left unchanged (it runs --check only)
- src/tests/mctest/sweep.logic.test.ts: not changed, line 35 names page_v21.mobile.json in report-page/props as a sweep input, and this card commits nothing under that folder
- src/tests/parcels-lookup-page.logic.test.ts: not changed, line 73 reads page_v21.mobile.json in report-page/props, left unchanged; its AC 11 test, the fast read and a lookup with no page read no pictures (:251, re-read at L1)
- src/tests/placements-preview.logic.test.ts: not changed, line 55 compares previewResponse keys with ad_slot_present.web.json under src/tests/fixtures/surfaces/report, left unchanged
- src/tests/report-page-expiry-floor.logic.test.ts: not changed, its pin row (pin-tests.mjs:63) checks the expires_at floor of the src/tests/fixtures/report-page goldens, and this card writes none of them
- src/tests/surfaces/report-neighbourhood-source.logic.test.ts: not changed, line 125 clones the response_fixture of report-page/v21.web.json, left unchanged
- src/tests/surfaces/report-projects-part.logic.test.ts: not changed, line 27 clones the response_fixture of report-page/v21.web.json, left unchanged
- src/tests/surfaces/report-shell-fields.logic.test.ts: not changed, line 68 reads the response_fixture of report-page/v21.web.json, left unchanged
- src/tests/surfaces/web-landing.logic.test.ts: not changed, line 453 reads the concepts key of report-page/gallery.web.json, left unchanged (report-page-capture.ts runs --check only)
- src/tests/surfaces/option-literal-scan.logic.test.ts: not changed, it scans src/lib and src/app for quoted option ids (line 15); write.ts and route.ts hold none

7. RECORDS AND IDS
Ids claimed: MF-158
Database: adds no table, the import writes rows into the existing media_assets table and the surface-media bucket under migrations 300 and 341; no migration
- Prereg: prereg-MF-158-1.json, round 299. rules[] is empty: no Spec 135 row is cited, and the OWED scratch-mock and tunables rules are named in words only. Pre-registered by-law moves: none. The CoA totals are copied by script from prereg-MF-157-1.json. It is committed alone in C0.
- Panel: docs/reports/panels/MF-158.json, in C0b, then updated with the OUTPUT panel record at close.

8. GENERATED OUTPUTS AND WRITERS (each regenerated only by its named writer)
- The 10 admin goldens: buildGoldens (src/tests/surfaces/surface-goldens.ts:106), with only the 10 on-line paths written, in C2 and C7. admin-media.golden.test.ts (not on the line) then passes at count 99. Any other path the build would change is restored and named.
- src-sql-ledger.json: `node scripts/analysis/src-sql-ledger.mjs --write`, then `--check`, in C3 and C5.
- docs/reports/generated/127-surface-registry.md is regenerated with node scripts/violations/generate-surface-registry.mjs and then --check, at the end of C1 (the cite useParcelLookup.ts:354) and of C3 (the media sentence, three times).
- The same plain run also writes docs/reports/generated/127-surface-review-queue.md. That file holds neither the media sentence nor the :354 cite (grep: 0), so it is expected byte for byte the same. If it moves, the lane restores it, names it and hands back (it is not on the Files line). The generator's --check also proves the descriptors equal their census entries.
- No lockfile, package.json or policy-ledger write; no dependency key is added (Remedy A).
- census/contracts.json and the descriptors: by hand. In C1, the three entitlement cites in each. In C3, one sentence in each of the three media descriptors and their three census entries.
- Must stay unchanged, checked by --check: web_landing.sample.json and src/tests/fixtures/report-page/ (report-page-capture.ts, C2 and C7); src/tests/fixtures/surfaces/report/ (report-capture.ts, C7). Also unchanged: src/lib/report-projection/pictures.ts and admin-media.golden.test.ts. If any changes: restore, name, and stop-and-hand-back (RR-0570 form).
- The lane's rule for the two fixture folders (on the Files line only for the readers list): report-page-capture.ts and report-capture.ts run with --check only, never in write mode; nothing under either folder is committed; on any diff, as above.
- Shared with task-557 (PLAN-557-v2): it changes no lookup descriptor, census entry or registry row, and the 115 names do not move (counts sits inside page; its edits to lookup types.ts :181 and :211 and lookup-flow.ts :185 sit below every cite in them, :149 and :79). R5 refuses 557's fold while this lane is in output review or grounded (this Files line covers the two fixture folders 557 regenerates); this lane's fold is not refused while its diff holds no path on 557's Files line. Whichever folds second finds the six census cites by text, never by the quoted line number, and re-runs generate-surface-registry.mjs --check, src-sql-ledger --check, report-page-capture.ts --check and the reportChecked, reportPage and useParcelLookup phone tests. P1 to P11 build every page by spreading VIEW or PAGE (the page_v21 fixture), never an inline page shape.
- task-126 does not merge the board into its branch before its close (Remedy-Grounder-M5).

9. SIZE (bytes of review diff; tests x1.4 included; evidence about 2,000 per file; deleted lines counted in full; a long single line rewritten whole counted twice)
- Phone fix code (3 lines + 3 comment blocks): 1,500 / 2,500
- Entitlement cite re-pins (three lines in the descriptor and three in the census): 600 / 1,000
- Storey enum + help.storeys line: 800 / 1,800
- write.ts + route move (the route block :155-251, about 4,700, counted on both sides): 10,500 / 13,000
- Typed result, the route's outcome mapping and W5: 2,100 / 2,900
- checkPlace narrowed and takenBlueprintPlace: 500 / 800
- findStoredConcept and its ledger regeneration (C5): 2,000 / 2,800
- DB1 and the exported SQL constant: 1,500 / 2,200
- isProfileAdmin reused, no helper: -300 / -500
- media-import.ts, dry run, write, export, rename: 32,000 / 41,000
- The connection check of the trust model and I18: 800 / 1,200
- The dry-run Not checked line and the seed read: 300 / 500
- media-import.ts, later link (C5): 8,000 / 11,000
- media-import-rules.json: 1,000 / 1,800
- report-pictures.ts --side: 10,000 / 13,500
- The separate side function, R10 and the r3 variant: 2,900 / 4,500
- Ledger, upload descriptor (:59 is 143 bytes; the new sentence about 300) and census: 3,000 / 4,500
- Delete and list descriptor sentences (:59 of each, 144 bytes) and their two census entries: 1,400 / 2,000
- Dated comments (:392, the I2 and W3 pins) and write.ts in the upload sources: 1,500 / 2,300
- Renovation keys data (six entries of about 210 bytes in report-images.json, six enum lines of about 50, six label keys of about 60): 2,000 / 3,500
- help.scenario_key rewritten whole (2,476 deleted + about 3,100 added): 5,600 / 6,200
- Tests P1 to P11 (priced before the C12 re-pin was dropped; kept): 15,500 / 22,100
- Tests P5b: 1,000 / 1,500
- Tests P12 and the P7 and P11 additions: 400 / 700
- Tests S1, S2: 5,500 / 8,000
- Tests I6 through the real POST handler, with its mutation proof: 2,000 / 3,000
- Tests S2 and I4j at storeys 1 and 9, I4q, the I10 re-run line: 900 / 1,500
- Tests W1 to W4, I2, the db re-point: 3,300 / 4,700
- Tests I1 to I17: 33,500 / 43,500
- Tests D1 to D10: 9,000 / 12,000
- Tests R1 to R8: 9,500 / 13,500
- Tests K1 to K6, R9: 6,500 / 9,500
- Generated: goldens x2 (about 1,200 each pass) and ledger x2: 3,000 / 4,000
- Generated: surface registry, line 1298 (338 bytes) in C1 and lines 4263, 4333 and 4403 (369 bytes each) in C3: 2,900 / 3,500
- Specs: the Spec 99 :245 row in C1 (399 deleted + about 1,000 added) and the Spec 126 note in C8 (about 1,800 to 3,000): 3,200 / 4,500
- Prereg and panel (C0, C0b): 6,500 / 10,000
- Evidence: 2 files per code commit x 7 = 14 files: 28,000 / 30,000 (the scope ruling priced 18,000 / 25,000)
- Rows are GUESS except measured line sizes; the x figures are placeholders for the real run.
- Bottom-up total: the rows sum to 218,400 / 290,500. Registered (A1 method, scope ruling A): expected 238,000; STOP 294,000 (the lane halts and a grounder rules a raise, never a split); STOP-AND-REPORT 350,000. The high stays under STOP by about 3,500 (thin).

Per commit (expected / high / own cap; caps raised by Plan-Grounder-Q9 under RR-1238, logged, no scope cut):
- C0 and C0b: 6,500 / 10,000 / cap 10,000 together
- C1: 25,300 / 34,500 / cap 35,500 (the Spec 99 note moves in from C8)
- C2: 11,800 / 17,200 / cap 18,000
- C3: 27,800 / 36,300 / cap 37,000
- C4: 75,400 / 98,600 / cap 100,000; C4 reports at 85,000, not at its cap
- C5: 24,500 / 32,000 / cap 33,000
- C6: 26,400 / 34,300 / cap 35,000
- C7: 18,900 / 24,400 / cap 26,000
- C8: 1,800 / 2,300 / cap 5,000
The per-commit highs sum to about 289,600.

The card is over about 150,000, so it is reviewed in parts:
- Part 1, C0 to C3: 71,400 / 98,000.
- Part 2, C4 and C5: 99,900 / 130,600.
- Part 3, C6 to C8: 47,100 / 61,000.

A commit over its cap halts that commit and goes to a grounder. The card over 294,000 halts the lane (STOP).

10. M5 REPORT METHOD
- Command: `git diff --numstat <C0 parent>..HEAD -- mobile/src src/lib src/components`.
- Expected: mobile/src about +8/-4 (hook lines and comments); src/lib about +200/0 (write.ts); src/components 0. route.ts (src/app) is reported apart, at about -100/+15.
- Deleted: the route's INSERT, audit and storage block, moved whole.
- Reused: requestValidator, decodeDataUrl, roleIssues, pathFor, readMediaLimits, buildRule, createMediaStorage, writeAdminAudit, withTransaction, pool, outsideRepo, isProfileAdmin, sha256 (from report-pictures.ts), and the report-pictures parse helpers.

11. STEPS OUTSIDE THE LANE (not this card's)
- task-544: the test-stack rehearsal load (its AC 3), then the dev load on the operator's typed GO in his terminal with his admin sign-in (its AC 4; RR-0709), and the phone walk (AC #18; its AC 5). Before the test-stack load the orchestrator runs DB1 on the test database.
- The orchestrator downloads the Drive originals to a scratch folder outside the repo (operator item 4 default) and runs --export. This card never opens Drive, and no test reads a scratch folder.
- The operator dry-run cross-check against the 60-prompt name list is an operator step, not a test.

12. ACCEPTANCE LINES WITH INSTRUMENTS
- #1 Prereg committed alone. Instrument: C0's git show --stat (the prereg alone; C0b holds the panel record and the card file). Planned.
- #2 Failing tests written into the plan. Instrument: section 5 (one list). Met in this plan.
- #3 write_scope in the brief. Instrument: the brief front matter equals the Files line. Owed at launch.
- #4 PLAN panel with the lens set. Instrument: docs/reports/reviews/task-126 round 2 files. Owed.
- #5 Fold grounder. Instrument: FOLD-CHECK.md. Owed.
- #6 Red first, then green. Instrument: MF-158/C1 to C7 -red and -green files. Planned.
- #7 OUTPUT panel record. Instrument: MF-158.json updated in the close commit. Planned.
- #8 Queue row first. Instrument: the MF-158 row in the McFrontend queue committed before the re-issue (D1). Owed to the orchestrator.
- #9 Instrument: P3 red, then green.
- #10 Instrument: P4, P5b, P6 and P8 locks and P12, plus reportChecked W1 to W18 and C1 to C13 and the reportScreen mount and gateStability tests, green unchanged. Met: C12 seeds fresh and pins no reads, so no existing test is edited; if L1 shows another existing expectation moves, the lane stops and hands back.
- #11 Instrument: src/tests/parcels-lookup-page.logic.test.ts, the fast read and a lookup with no page read no pictures (:251, re-read at L1), green, and lookup-flow.ts is untouched.
- #12 Instrument: I5 and D4.
- #12 met for every row; a blueprint's concept link prints concept to be resolved at write. #13's taken-place and stored-concept refusals run in the --write pre-pass before any write (I7, D3, D7). No --check-store mode (no ruling); a follow-up if wanted.
- #13 Instrument: I4 (a to q) and I7.
- #14 Instrument: I6.
- #15 Refuse, ruled. Instrument: S1 (validator), S2 (route) and I4j (import), each with storeys 1, 5 and 9.
- #16 Instrument: R1 to R8, the manifest side rows, and R9. The by-hand route stays as the fallback (download the stills from the tuner).
- #17 The import loads on the test stack first, and dev only on the typed GO. NOT MET on this card by design: the loads are task-544's (RR-0477, RR-0709). The tool writes only on --write with an admin sign-in. Re-pointed to task-544 (its AC 3 and 4, the typed GO and the walk) by the card's dated note of 2026-12-22 (orchestrator, D2, prior text kept). This card closes #17 as handed off and folds WAITS (TG3).
- #18 (rewritten) Own open item, not closable by tests: the operator opens Option 1 on his phone for an interior lot of 2 storeys in a loaded band, with a stored report, and sees the main picture, the 3D concepts window and the From the side picture with his labels, and no See blueprint, Build chip or Blueprints; he opens Option 2 and sees its main picture and its From the side picture and no concepts window. Instrument: the operator's walk after task-544's dev load. OPEN at fold, so the card folds with status WAITS (TG3 accepts a WAITS owner).
- Walk notes (AC 18; a lot whose corner, stored side.storeys or lot_size_sqm is null matches no set (select.ts:104), so a null fact is a known reason for no picture, and the import loads no default set): open the proof lot once first so a stored report exists; read its corner, lot_size_sqm and side.storeys from parcels and the scenario rows (read-stored.ts:56 serves corner, null until the centreline step has run; a null corner shows no picture at all, main pictures included, and no message says why; the operator may ask for a line). Dev shape on 2026-12-22: 0 stored records; of 1,921 lots with scenario rows, 3 have a null corner and 1,888 Option 1 lots are 2-storey (the 2-storey grid covers 98%). Also noted for the walk: content under the main picture moves down about 175 px once when the side box lands; the main frame is empty until the report read lands; corner, 3-storey, 4-storey and other-band cells are not walked (a known gap); the default-view side labels are checked against the saved positions; the storeys refusal sentence and the help line are read together at output review.
- #19 M1. Instrument: this plan's 15: line and sections 1 and 2. Met in this plan; the review round is owed.
- #20 (rewritten) M2: applies to the first-open picture fix and the pictures: task-559 has folded, so the evidence for Option 1 (main, From the side) and Option 2 (main, From the side) on their switch subset is generated as box pairs, current to the page-table sha and green, each failed pair fixed or ruled (RR-1266); the concepts window's own comparison belongs to task-567.
- Instrument: `node scripts/analysis/report-compare.mjs run --mock ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html --sha 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076 --out docs/reports/red-evidence/MF-158/compare --set subset --options o1,o2 --card task-126`, run after C7.
- The compare pairs the main picture frame (concepts, report-{o}-picture) and the side box (above_side, report-{o}-side) of o1 and o2 as boxes (report-compare.mjs:85-89); its app test pages carry no image content, so the picture content is covered by #18 and no fixture under src/tests/fixtures/report-page/ is edited to add pictures (task-557's path). #20 closes on the run's pairs, each green or ruled (RR-1266), plus #18. UNVERIFIED: that the run lists these pairs; L1 reads the first output and hands back if not.
- If the harness is blocked by the environment (as recorded for MF-151), the result is NOT RUN TO A RESULT with the cause, and #20 stays open with #18.
- #21 (rewritten) M3: report-schema.mjs --check green; RS-13 strict for Option 1 and Option 2 (RS-13 landed with task-560).
- Instrument: `node scripts/analysis/report-schema.mjs --check` after C7 (flags re-read at L1 from its header). Its RS-14 (task-561, the M3 dated note) is run as well. This card adds no binding, so RS-14 is expected unchanged. RS-13 for o1 and o2 is read from --dry-report; strict is the FAIL arm for an accepted option and accepted is empty (report-page.json:720), so --check exits 0 with RS-13 in its WARN state; this card switches nothing on.
- #22 M4. Instrument: the diff touches no binding file (none under src/components or mobile/src/components is on the line). Picture places come from report-images.json (K1 to K6). Concept words come from the file names into alt (I1, I6).
- #23 M5. Instrument: section 10.
- #24 M6. Instrument: the integration seat and reality-check seat finding lines and the grounder's ruling file. Owed.
- The reality-check seat's instrument is report-schema.mjs and its outputs. Stored data is read only. The cell grid of loaded concepts is read after task-544.
- #25 M7. Instrument:
- `git diff --name-only <C0 parent>..HEAD` shows no .png, .jpg, .jpeg, .webp or .html file.
- A grep of the diff for the mock file name and for v34 page text finds none.
- The tests make images in memory or in a temporary folder.
- #26 fe.15: the McFront proof canaries a to d pass in src/tests/surfaces/mcfront-proof.infra.test.ts (no edit; the station runs it); e and f are database tests not run here.
- DoD #1 to #10: as written. DoD #8 ("nothing added the card did not name") is met through the scope ruling for --export, the later link and the renovation keys. No dependency is added: sharp is loaded undeclared (Remedy A).
- Spec 132 core.8 does not bind the two export numbers (2000 px, quality Q): the scope ruling puts them in media-import-rules.json and line (i) allows no migration; the byte cap is media_upload_max_bytes. Undo: a later card registers them as tooling variables.

13. OPERATOR ITEMS (each with its reversible default; from the scope ruling section 6)
- The modern and farmhouse collision: default, export the farmhouse only.
- What "build prints associated" means: default, the stored blueprint row.
- The dev GO and the sign-in: needs him, on task-544.
- The Drive originals: default, the orchestrator downloads them to scratch.
- The side view: default, the default view with the tuner's r3 variant; the walk checks the labels against the saved positions, and the tuner export steps apply only if they look misaligned at #18.
- The RR-1081 re-saves: not blocking.
- The 18 empty places and the modern: default, not made.
- sharp: undeclared by design (Remedy-Grounder-L2, Remedy A). Declaring it later is operator-only and reversible, through a follow-up card only if he asks (RR-0693).
- The renovation side keys: default, in.
- The page-then-miss screen (P11): default, the latest server answer is shown. Reversible by keeping a drawn page when the report read answers page null.
- AC #17 re-point to task-544: a dated note by the orchestrator at D2, prior text kept. Undo: restore the AC text.

14. NOT BUILT, AND WHO OWNS IT
- A default (rule NULL) concept set: not built, owner none (Not in scope).
- Corner 3-storey, every 4-storey, and the three interior 3-storey concept places: a later concept-only run (operator item 7).
- The held-out modern at 2000_3000 interior 2-storey: a later run after a rename to p4.
- Concepts, blueprints or build prints for any option but Option 1: Not in scope.
- Engine-made build prints (RR-1317 to RR-1320): task-568's sized proposal.
- The concepts window and its comparison: task-567.
- Files over 2,000,000 bytes: task-543 (registered, off the path).
- The loads and the walk: task-544 (its AC 3, 4 and 5); AC #17 is re-pointed there.
- The six VIEW-S owed entries tagged task-126 in report-page.json, and their pins: task-564, after this card.
- task-564 closes the six VIEW-S owed entries (its AC 12), ruled under RR-1018 and RR-1221; a gated closure commit here is refused (it needs task-557's report-page.json).
- task-564 (narrowed, Scope-Grounder-N8, 2026-12-22) removes the six VIEW-S owed entries and re-pins TG3, TG4, the gallery pins and the gap pin. Until then task-126 stays WAITS, which TG3 accepts.
- Reserving the picture height or holding the open for pictures: tasks 565 and 566 (the seam line in section 3c).
- The RR-1081 item 4 re-saves: operator, open.
- Server-side resizing: never.
- A reference-only store: RR-1067 item 4, not ruled.

Superseded plan review round 1: 20 folded, 0 task, 0 ruling, 0 wontfix, 8 pile; grounder docs/reports/reviews/task-126/GROUNDER-PLAN.md; triage docs/reports/reviews/task-126/TRIAGE-PLAN.md
Superseded round 1 plan-compliance-inc-1#1 MED folded The card is over abo
Superseded round 1 plan-compliance-inc-1#2 MED folded The default run is c
Superseded round 1 plan-compliance-mobile-90#1 MED folded Files over 2,000,000
Superseded round 1 plan-compliance-mobile-99-p2#7 MED folded The side view: defau
Superseded round 1 plan-compliance-surface-136#8 MED folded A lot whose corner,
Superseded round 1 plan-error-paths#1 HIGH folded --skip-taken turns a
Superseded round 1 plan-error-paths#2 MED folded Otherwise it takes t
Superseded round 1 seat-integration#1 HIGH folded C1 re-pins the six c
Superseded round 1 seat-integration#2 HIGH folded docs/reports/generat
Superseded round 1 seat-integration#3 MED folded The media sentence a
Superseded round 1 seat-integration#4 MED folded The side mode adds n
Superseded round 1 seat-reality-check#1 MED folded The proof lot is che
Superseded round 1 seat-reality-check#2 MED folded The corner fact is t
Superseded round 1 seat-regression#2 MED folded P11 R (reportChecked
Superseded round 1 seat-regression#5 HIGH folded A blueprint takes th
Superseded round 1 seat-regression#6 MED folded storeMediaAsset({ db
Superseded round 1 seat-regression#8 MED folded Main and side rows f

Plan review round 1: 88 folded, 0 task, 0 ruling, 0 wontfix, 3 pile; grounder docs/reports/reviews/task-126/GROUNDER-PLAN.md; triage docs/reports/reviews/task-126/TRIAGE-PLAN.md
plan-compliance-inc-1#1 HIGH folded Re-pointed to task-5
plan-compliance-inc-1#2 MED folded Met: C12 seeds fresh
plan-compliance-inc-1#3 MED folded S1 (validator), S2 (
plan-compliance-inc-1#4 HIGH folded The compare pairs th
plan-compliance-mobile-90#1 HIGH folded so the picture conte
plan-compliance-mobile-90#2 MED folded plus reportChecked W
plan-compliance-mobile-90#3 MED folded This card closes #17
plan-compliance-mobile-98#1 MED folded C12 stored (:371-385
plan-compliance-mobile-98#2 HIGH folded The tool writes only
plan-compliance-mobile-98#3 HIGH folded UNVERIFIED: that the
plan-compliance-mobile-98#4 MED folded If neither runs, sto
plan-compliance-mobile-98#7 MED folded task-564 closes the
plan-compliance-mobile-99-p1#1 HIGH folded is generated as box
plan-compliance-mobile-99-p1#2 MED folded the same lot seeded
plan-compliance-mobile-99-p1#3 MED folded AC #17 re-point to t
plan-compliance-mobile-99-p2#1 MED folded C0 is prereg-MF-158-
plan-compliance-mobile-99-p2#2 HIGH folded #10 Instrument: P4,
plan-compliance-mobile-99-p2#3 HIGH folded and the side box (ab
plan-compliance-mobile-99-p2#4 HIGH folded Spec 99 :245 is the
plan-compliance-mobile-99-p2#5 MED folded the test-stack rehea
plan-compliance-ms-1#1 HIGH folded the result is NOT RU
plan-compliance-ms-1#2 MED folded if L1 shows another
plan-compliance-ms-1#3 MED folded The test-stack and d
plan-compliance-ms-1#4 MED folded PLAN-126-v3 is the o
plan-compliance-plan-protocol#1 HIGH folded its app test pages c
plan-compliance-plan-protocol#2 MED folded P1 to P12 and P5b, t
plan-compliance-plan-protocol#3 MED folded The loads and the wa
plan-compliance-step-132#1 MED folded the reportChecked C1
plan-compliance-step-132#2 HIGH folded of o1 and o2 as boxe
plan-compliance-step-132#3 MED folded Spec 132 core.8 does
plan-compliance-step-132#4 MED folded Not checked in a dry
plan-compliance-surface-136#1 MED folded Tests P1 to P11 (pri
plan-compliance-surface-136#2 MED folded A3 adds: admitted by
plan-error-paths#2 MED folded Cost and meter: a st
plan-security#1 MED folded Admin check: media-i
plan-security#2 MED folded A report read of a l
plan-ux#1 MED folded P11 also holds with
plan-ux#2 MED folded content under the ma
plan-ux#3 MED folded a null corner shows
plan-ux#4 MED folded the main frame is em
plan-ux#5 MED folded corner, 3-storey, 4-
plan-ux#6 MED folded the default-view sid
integration#1 MED folded src/lib/auth/verify-
integration#2 MED folded the real POST handle
integration#3 MED folded No --check-store mod
integration#5 MED folded Shared with task-557
integration#7 MED folded Seam, dated 2026-12-
reality-check#1 MED folded It runs SELECT asset
reality-check#4 MED folded The default for row
regression#1 MED folded the Sentry breadcrum
regression#2 MED folded the uploaded flag, t
regression#3 MED folded takenBlueprintPlace(
regression#4 MED folded Trust model: --write
regression#5 MED folded the report read deci
regression#6 MED folded P5b L (reportChecked
regression#8 MED folded inserted only throug
regression#9 MED folded The side branch is a

## Implementation Notes
Dated note 2026-12-22 (M-246, prior text kept; Size-Remedy-Grounder-V6; RR-0716; RR-1292; RR-1311): the dated notes of 2026-12-10 (two), 2026-12-11 (two), 2026-12-20 (two) and 2026-12-21 stand in this card file at board commit 99014b2ef; they are moved out of the card text so the plan review fits its size ceiling, and nothing in them is withdrawn.

Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1264, operator, verbatim: "they just need to be opened with the right best fit size"; RR-1269, operator, verbatim: "2. this will be the nomenclature for the saved iamge file names", read as list B item 2 and confirmed by RR-1270, operator, verbatim: "1-4 yes"; RR-1272, operator, verbatim: "the lot size doesnt make sense - but the current max build size for the option does"; RR-1274, operator, verbatim: "We are design the house from the image of the front - we just make the plans fit the max build or close to it.. with rules for decks etc. should be straightforward we drive the process"; RR-1267, operator, verbatim: "4. yes" (the label McAdopt); adoption plan revision 9, Part 2): this card is now a McAdopt card and applies docs/specs/02-web-admin/mcadopt-standard.md whole; it carries the Standard line in its Description and the acceptance lines M1 to M7, each answered for this card. The 3D concepts ship to the customer report and open at best fit (RR-1264). The concept naming form of this card's plan stays as written (concept__o<n>__<house_type>[-<form>]__<corner|interior>__<N>storey__<band>__p<position>-<style>), with no house-size part added: the engine fits a concept to the option's max build, so a concept has no size of its own (RR-1274). The style stays the last part of the name: the saved file names are the nomenclature (RR-1269), and the name bubble shows the option's max build, not the lot size (RR-1272). The adoption card task-567 (ADOPT.CONCEPTS) waits on this card. Its plan carries the older trap hash (Known traps: Spec 137 §7.6 sha256:dd765dcdab10) and trap 15 now exists (docs/specs/00-architecture/137_mcqueue.md:241), so its plan review needs a new round with a line for known trap 15 when it is next taken.

Dated note 2026-12-22 (M-246, prior text kept; Plan-Grounder-Q9, plan review round 2, the seven findings on acceptance line 17 and fold item F10; RR-1315, RR-1316; RR-1311): acceptance line 17 (the import loads on the test stack first; the dev load runs only on the operator's typed GO) is re-pointed to task-544, whose acceptance lines 3 and 4 hold the test-stack load, the typed GO and the walk. The line's text is kept as it stands. This card closes line 17 as handed off and folds with status WAITS. Undo: the load returns to this card by a note.

2026-12-23 taken on the board at lane launch (lane mcreport126, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport126, branch wf2/mcreport126), RR-0240

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#1/GAP.2
- ~/Buildo-scratch/mcfrontend/phase1/open-questions.md#L1150 sha256=932a3124c51d
- ~/Buildo-scratch/lanes-20261117/inc-plan/gaps/MBQ.md#L89 sha256=231be0ea41ef
- docs/reports/reviews/task-126/GROUNDER-PLAN.md
- docs/reports/reviews/task-126/TRIAGE-PLAN.md
- docs/reports/reviews/task-126/seat-integration-1.md
- docs/reports/reviews/task-126/seat-reality-check-1.md
- docs/reports/reviews/task-126/seat-regression-1.md
- docs/reports/reviews/task-126/seat-integration-2.md
- docs/reports/reviews/task-126/seat-regression-2.md
- docs/reports/reviews/task-126/seat-reality-check-2.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

## Documents
- backlog/docs/increments/doc-4 - Increment-1-requirements.md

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
- RR-0359 Nothing is folded before the grounder has ruled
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
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot — "We should not send a report without pricing - the report needs to be complete." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2533)
- RR-0486 McFixV2: phone walk fixes go into five existing cards, relabelled; go given
- RR-0487 task-465 search box mock approved
- RR-0154 Work pulling
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split
- RR-0489 search proof reduced to four steps: phone walk, one database read, pointer to passing tests, known gaps list
- RR-0490 load failure: keep the built sentence; animation finishes before a failure shows; no-report screen with the address; give-up time pending a mock
- RR-0491 loading screen endings mock approved, loading line centred
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read)
- RR-0494 loading: a lot with no report shows the no-report screen at once — "A" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2575)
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
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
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
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
- RR-1096 Migration 342: the measured rolled-back write is enough for the storage-sizing line
- RR-0167 Answer ONE-13
- RR-1135 task-550 lands as built; acceptance item 3 (the bottom checklist fully visible) closes as not met; a fit card follows if the phone look shows it still cut off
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
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "Customer report returns nothing (page:null until MB-44)" is overtaken: the report shell, task-484, is BUILT (fold 09b43367a). "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "Report declaration generated from the catalogue, not designed (design-fit)" is overtaken: task-345 built the report page table that gives every gap of the approved report its task (fold cf2f16acf). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). RR-1001, asked "5. Move the cost card from the launch milestone into 1·D?", operator, verbatim: "5. y": the cost card, task-277, belongs to 1·D (m-3), not to the launch gate (the card's own milestone field is not changed by this note). RR-1001 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), asked "1. Merge into the 12 cards above?", operator, verbatim: "As per teh Questions. yes - but which milestone do they go into and is this updated". The 12 cards are a proposal in ~/Buildo-scratch/lanes-20261209/COVERAGE-MAP-20261209.md, not built and not yet placed in milestones. RR-1005 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5333), operator, verbatim: "Well let's stick with the side view images and then get the picture tuner and use the picture tuner to create them now." RR-1006 (:5338), verbatim: "We need to record this stadnardization policy as well.  This should be held in McFrotnend or McReport as our standard and the Mcokc report should note this as well - so there is no confusion". RR-1007 (:5344), verbatim in part: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design." The side view is a saved image on every option, and the standard is to be held in the McFrontend handbook; neither is written yet.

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

### backlog/docs/increments/doc-4 - Increment-1-requirements.md lines 1-113 of 121 (cut at 12 KB)
~~~
---
id: doc-4
title: Increment 1 requirements
type: specification
created_date: '2026-11-19T04:56:00Z'
updated_date: '2026-11-19T04:56:00Z'
---
# Increment 1 requirements

Source: elements-by-inc.json, built.json (as of origin 154e7b13f), matrix-verified.json, current.json of the snapshot docs/reports/plan-import/raw/2026-11-19.

## Built state
The report page parts are built once and shared by every scenario: the REPORT core, the web v21 page (ReportPage, Daylight keys), the mobile binding and host, the summary, the See-details sheets, the lot-view drawing component, the picture and image selection, the ad slot, What we checked, Add lot size, the admin preview and the Daylight tokens. The two detached cards o1 and o2 bind the size, storeys, footprint and homes fields; every cost, CoA, neighbour, setback, coverage, FSI, height and wall-height part renders ruled pending text because no field is declared or served. The customer producer returns null for every lot until MB-44, so everything renders on goldens and the admin preview only. Not built: the gallery, the side view, summary photos, the units switch, the heart, share, the extra lot rows.
counts: {"BUILT":29,"BUILT-NO-DATA":38,"NOT BUILT":11}

- F-REPORT-CORE REPORT core: buildTree/assertTree/viewOf, buildPage/assertPage/pageViewOf, declaration and layout table: ON ORIGIN (origin/wf1/mb-rulings)
- F-REPORT-WEB ReportPage (web v21 report page, Daylight keys) + ReportPageToggles client island: ON ORIGIN (origin/wf1/mb-rulings)
- F-REPORT-MOBILE Mobile REPORT binding + host: reportProps, ReportPageHost (bottom sheet), lot route mount: ON ORIGIN (origin/wf1/mb-rulings); the customer producer answers null for every lot (miss text) until MB-44
- F-REPORT-TREE ReportView (admin and pdf tree renderer: field list, Picture figure, ad Slot, What we checked): ON ORIGIN (origin/wf1/mb-rulings)
- F-SUMMARY Options-at-a-glance summary (FE-41): heading + one linked item per option (label, title, Max build, value, unit): ON ORIGIN (origin/wf1/mb-rulings)
- F-LOTVIEW Lot view panel "From above" (drawing part, server-built 0..1000 frame) + eligibility rule + one-lot reader: PARTLY: drawing component, rule and reader are ON ORIGIN; the reader is not wired into any response and the table parcel_lot_view is the pipeline task MB-109 (absent)
- F-DETAILS-SHEET See details as a sheet with its own address (FE-43): Detail dialog, PanelLink, Back; layout key details_view: ON ORIGIN (origin/wf1/mb-rulings)
- F-IMAGES Report image selection and the option picture (one image per option; no gallery): PARTLY: selection logic and figure are ON ORIGIN; "Not wired yet" (the server read of media sets is deferred, default images only); no image asset is drawn
- F-ADSLOT Ad slot (R-17 disclosure, R-34 outside the card): root slots[], ad section, per-scenario slot key: PARTLY: slot and flat-roof section built; no live offers served; no houseplex slot
- F-CHECKED What we checked (loading state): checked tree, paced lines, Skip, ready line: PARTLY: web and admin renderer built; the mobile binding maps lifecycle loading to its approved text only (no checked lines in ReportBinding)
- F-LOTSIZE Add lot size: box C1, after-entry line C2, sheet H0 (width + depth, ft/m), POST /api/parcels/lot-size, FORM descriptors: ON ORIGIN, entry switch OFF (queue Status BUILT: the 324 DB job and the push are the next steps)
- F-PREVIEW Admin report preview (/admin/report-preview) + internal preview producer (stored rows -> v21 page payload): ON ORIGIN (origin/wf1/mb-rulings) (admin only)
- F-DAYLIGHT Daylight B tokens: named report-* keys on web (globals.css) and mobile (tailwind.config.js) + contrast test: ON ORIGIN (origin/wf1/mb-rulings)
- F-LOOKUP Lookup route page hand-off: /api/parcels/lookup returns parcel payload + `page` view + meter; web report route: PARTLY: route, whitelist and meter ON ORIGIN; page = null for every customer lot; web report route answers not found while MAXBLD_WEB_LIVE is false

## Scenario
Detached house (Option 1 pitched roof, Option 2 flat roof)

## Elements
| id | element | where | status | deliverers | built |
|---|---|---|---|---|---|
| SUM | Summary item at the top, one per option: smaller photo + option name + Max build estimate | main | NOT-BUILT | MF-83 GAP.1 | BUILT-NO-DATA |
| PIC | Main picture (fixed image chosen by scenario and lot type) | main | NOT-BUILT (GAP.2 READY) | MF-38 GAP.1 GAP.2 | BUILT-NO-DATA |
| GAL | Concept photo gallery behind the main picture | main | NOT-BUILT (GAP.2 READY) | MF-83 MF-38 GAP.1 GAP.2 | NOT BUILT |
| VIEW-A | From above (drawn from the real lot) | main | NOT-BUILT, STORED-NOT-SERVED, CONTENT-STATIC | L.12 MB-109 X:MB109-rehearse MB-88 MF-83 | BUILT-NO-DATA |
| VIEW-S | From the side (fixed image per scenario, labels from data) | main | NOT-BUILT (GAP.2 READY) | MB-88 MF-83 GAP.1 GAP.2 | NOT BUILT |
| B0 | Option card frame (one per visible option, fixed order) | main | text |  | BUILT |
| B1 | Option label on the picture | main | NOT-BUILT | GAP.4 | BUILT-NO-DATA |
| B2 | Option title on the picture | main | NOT-BOUND | MB-94 GAP.4 | BUILT-NO-DATA |
| B3 | "Most space" tag (every option; a tie goes to the lowest option number) | main | NOT-BUILT | 1.3 GAP.11 | BUILT-NO-DATA |
| B4 | Picture and its caption | main | not traced | MF-38 GAP.1 | BUILT-NO-DATA |
| B5 | BY-LAW SPECIFICATIONS label | main | text |  | BUILT |
| B6 | Max build size tile | main | STORED-NOT-SERVED, NOT-BUILT | 1.3 MB-44 MB-38 L.5b GAP.4 | BUILT |
| B7 | Cost to build tile | main | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 MB-38 | BUILT-NO-DATA |
| B9 | Max build size details panel (opens from B6 "See details") | details | NOT-BUILT, STORED-NOT-SERVED, NOT-BOUND | 1.3 MB-44 6c.8a GAP.4 | BUILT |
| B9.1 | Max build size | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B9.2 | Storeys | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B9.3 | Height | details | NOT-BOUND | 1.3 MB-44 | BUILT-NO-DATA |
| B9.11 | Footprint (detached) | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B9.12 | Lot coverage (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.13 | Floor space index (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.14 | Front setback (detached) | details | NOT-BOUND | 1.3 MB-44 | BUILT-NO-DATA |
| B9.15 | Rear setback (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.16 | Side setbacks (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.17 | Building depth (detached) | details | NOT-BOUND | 1.3 MB-44 | BUILT-NO-DATA |
| B9.18 | Main wall height (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.19 | Homes (detached) | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B10 | Cost to build details panel (opens from B7 "See details") | details | NOT-BUILT | 1.3 MB-44 MB-86 GAP.4 | BUILT-NO-DATA |
| B10.1 | Cost to build | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.2 | Cost per sq ft | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.3 | Area priced | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.4 | Area based on | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.5 | Confidence | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.6 | Not included | details | text |  | BUILT-NO-DATA |
| B11 | BY-LAW VARIANCES label | main | text |  | BUILT |
| B12 | "Can you build bigger?" question | main | NOT-BUILT | 1.3 MB-44 MB-38 CO.S123 CO.2 CO.3 CO.6 MB-94 | BUILT-NO-DATA |
| B13 | How? panel | details | text |  | BUILT-NO-DATA |
| B14 | "Did the neighbours build bigger?" question | main | NOT-BUILT | 1.3 7.2a MF-71 GAP.7 | BUILT-NO-DATA |
| B15 | MOST RECENT row and the project mini cards | main | NOT-BOUND | 1.3 GAP.7 | BUILT-NO-DATA |
| B16 | Option 2 neighbours pointer | main | text |  | BUILT-NO-DATA |
| R+18 | From above fallback line when the lot cannot be drawn (irregular shape, unclear edges, setbacks not evaluated) | main | ruled after the brief | MF-83 | BUILT |
| A0 | Page frame (page, every scenario) | main | text |  | BUILT |
| A1 | Page title (page, every scenario) | main | text |  | BUILT |
| A2 | Address (page, every scenario) | main | NOT-BOUND | 1.3 | BUILT-NO-DATA |
| C1 | Lot-size box (after the first visible option) (page, every scenario) | main | not traced | MF-19 | BUILT |
| C2 | After-entry line (replaces C1 once a lot size is entered) (page, every scenario) | main | USER-INPUT | 6c.7 6c.6 | BUILT |
| D1 | Ad after the flat-roof card (page, every scenario) | main | not traced | MF-61 MF-20 | BUILT-NO-DATA |
| D2 | Ad after the houseplex card (page, every scenario) | main | not traced | MF-61 | NOT BUILT |
| E1 | Coming soon (page, every scenario) | main | text |  | BUILT-NO-DATA |
| F1 | About this lot (heading) (page, every scenario) | main | text |  | BUILT |
| F2 | Lot size (page, every scenario) | main | AVAILABLE | 1.3 1.1 | BUILT |
| F3 | Frontage × depth (page, every scenario) | main | NOT-BOUND | GAP.5 | BUILT-NO-DATA |
| F4 | Zone (page, every scenario) | main | NOT-BOUND | GAP.5 | BUILT-NO-DATA |
| F5 | Heritage (page, every scenario) | main | STORED-NOT-SERVED | GAP.5 | BUILT |
| F6 | Ravine protection area (page, every scenario) | main | STORED-NOT-SERVED | GAP.5 | BUILT |
| F7 | Corner lot (page, every scenario) | main | STORED-NOT-SERVED | GAP.5 | BUILT |
| F8 | Backs onto a laneway (page, every scenario) | main | NOT-BOUND | GAP.5 | BUILT-NO-DATA |
| G1 | Not-legal-advice line (page, every scenario) | main | text |  | BUILT |
| G2 | Footer: sources and data date (page, every scenario) | main | NOT-BUILT | GAP.4 | BUILT-NO-DATA |
| G3 | Footer: by-laws change line (page, every scenario) | main | text |  | BUILT |
| G4 | Footer: copyright (page, every scenario) | main | text |  | BUILT-NO-DATA |
| H0 | Add lot size sheet (page, every scenario) | main | AVAILABLE, NOT-BUILT | 1.3 6c.7 6c.6 1.1 | BUILT |
| R+3 | Units switch (sq ft / m2 and ft / m), default imperial (page, every scenario) | main | ruled after the brief | MF-83 | NOT BUILT |
| R+4 | See details opens as its own sheet with its own address; Back closes (page, every scenario) | details | ruled after the brief | MF-83 | BUILT |
| R+5 | Processing screen before the report (thinking page) (page, every scenario) | main | ruled after the brief | MF-62 1.3 | BUILT |
| R+6 | Page states: loading, error, not found, rate limited, miss (page, every scenario) | main | ruled after the brief | MF-12 MF-14 MF-74 | BUILT |
| R+7 | Status word for a number with no row: "Not yet evaluated" (page, every scenario) | main | ruled after the brief | CO.3 | BUILT |
| R+8 | Lot rows under About this lot: through lot, irregular, sixplex area, holding zone, exception, zoning ambiguous (page, every scenario) | main | ruled after the brief | GAP.5 | NOT BUILT |
| R+9 | Lot rows: abuts a major street; neighbourhood details (page, every scenario) | main | ruled after the brief | GAP.5 | NOT BUILT |
| R+11 | Heart on the option picture (favourite option) (page, every scenario) | main | ruled after the brief | MF-55 LS.4 | NOT BUILT |
| R+12 | Share link button (page, every scenario) | main | ruled after the brief | MF-56 | NOT BUILT |
| R+13 | FSI cap line in See details (options with headline below the by-law shape) (page, every scenario) | details | ruled after the brief | MB-88 MF-83 | NOT BUILT |
| R+14 | See details opens with the settings note (page, every scenario) | details | ruled after the brief | MF-85 | BUILT |
| R+15 | Heritage, ravine, corner and confidence parts and the not-evaluated reason in See details (page, every scenario) | details | ruled after the brief | MF-85 | BUILT |
| R+16 | Gallery model slide carries no dimension labels (page, every scenario) | main | ruled after the brief |  | NOT BUILT |
| R+17 | App chrome: bottom tab bar (Lookup, Tracked Lots, Account) and Save / Track this lot (page, every scenario) | main | ruled after the brief | LS.3 LS.4 MF-49 | BUILT-NO-DATA |
| B9.20 | Storeys below the main walls | details | NOT-BUILT | 1.3 MB-44 |  |
| B9.21 | Buildable width | details | NOT-BUILT | 1.3 MB-44 |  |
~~~
(read the rest at backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0477 phone test now; batching rule adopted (names RR-0477) — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot (names RR-0485) — "We should not send a report without pricing - the report needs to be complete." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2533)
- RR-0494 loading: a lot with no report shows the no-report screen at once (names RR-0494) — "A" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2575)

## Prior reviews and lane reports
### task-126 (this task)
- docs/reports/reviews/task-126/FINDINGS-PLAN.md
- docs/reports/reviews/task-126/FOLD-CHECK-2.md
- docs/reports/reviews/task-126/FOLD-CHECK.md
- docs/reports/reviews/task-126/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-126/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-126/GROUNDER-PLAN-4.md
- docs/reports/reviews/task-126/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-126/GROUNDER-PLAN.md
- docs/reports/reviews/task-126/READERS-PLAN.md
- docs/reports/reviews/task-126/REFRESH-PLAN-1.md
- docs/reports/reviews/task-126/REFRESH-PLAN-2.md
- docs/reports/reviews/task-126/REFRESH-PLAN-3.md
- docs/reports/reviews/task-126/REFRESH-PLAN-4.md
- docs/reports/reviews/task-126/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-126/TRIAGE-PLAN.md
- docs/reports/reviews/task-126/seat-integration-1.md
- docs/reports/reviews/task-126/seat-integration-2.md
- docs/reports/reviews/task-126/seat-reality-check-1.md
- docs/reports/reviews/task-126/seat-reality-check-2.md
- docs/reports/reviews/task-126/seat-regression-1.md
- docs/reports/reviews/task-126/seat-regression-2.md
- docs/reports/lanes/2026-12-11/mcreport525/REPORT.md (lane report naming task-126)
- docs/reports/lanes/2026-12-20/mcreno138/REPORT.md (lane report naming task-126)
- docs/reports/lanes/2026-12-20/mcreno554/REPORT.md (lane report naming task-126)
### task-485 (dependency)
- docs/reports/reviews/task-485/FINDINGS-PLAN.md
- docs/reports/reviews/task-485/FOLD-CHECK-2.md
- docs/reports/reviews/task-485/FOLD-CHECK.md
- docs/reports/reviews/task-485/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-485/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-485/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-485/GROUNDER-PLAN.md
- docs/reports/reviews/task-485/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-485/TRIAGE-PLAN.md
- docs/reports/reviews/task-485/seat-integration-1.md
- docs/reports/reviews/task-485/seat-integration-2.md
- docs/reports/reviews/task-485/seat-reality-check-1.md
- docs/reports/reviews/task-485/seat-reality-check-2.md
- docs/reports/reviews/task-485/seat-regression-1.md
- docs/reports/reviews/task-485/seat-regression-2.md
- docs/reports/lanes/2026-12-07/mcrecords502/REPORT.md (lane report naming task-485)
- docs/reports/lanes/2026-12-09/mcphone510/REPORT.md (lane report naming task-485)
- docs/reports/lanes/2026-12-09/mcphone532/REPORT.md (lane report naming task-485)
- docs/reports/lanes/2026-12-10/mcreport485/REPORT.md (lane report naming task-485)
- docs/reports/lanes/2026-12-11/mctools541/REPORT.md (lane report naming task-485)
- docs/reports/lanes/2026-12-20/mcreport553/REPORT.md (lane report naming task-485)

## Dependencies
- task-485 McReport card 2: the main pictures from the picture tuner, drawn as the most recent mock draws them, and the place to load all three kinds of picture · status: BUILT
  final summary: task-485 (McReport card 2, MF-130), lane mcreport485. C0 a92783f26 (prereg-MF-130-1, round 272, and the MF-130 panel record). C2 165754ba6, 81c1b848f, e3aadd231, 29b5ba5cb: the place to load main pictures, 3D concepts and blueprints, keyed by picture place, with the frame filter. C4: f7d97c348 the customer picture read, its signer and the lookup wiring; 2e0dc9798 and 0d2eb3b4a the phone pictures with the Expo image component, the number badge and the tiles; 9654d94ba departure ruling 6; 8d51dcfc6 departure rulings 1 and 2; 0794f0c91 and 2bb73e205 the web drawing as candidate 5 draws it; 72a826a28 the page table and the three spec notes; 2ba265a60 the render tool scripts/surfaces/report-pictures.ts. 2993d6f86 the live-database picture store evidence. Round 1 fix 574db3e8f (out-code-review-p5#1); STATION PASS on 574db3e8f, the last work commit (STATION.pass). Status BUILT: AC 1, 3, 9 and 10 are met; AC 2, 4, 5, 6, 7, 8 and 11 stay open (the session 9 note names each reason). NOT VERIFIED: the storage bucket check (media-assets.db arm d) and the signer against real Storage; expo-image on a device; the web drawing and the landing sample in a real browser; the four interior option sets of 2026-12-06, which the tool cannot render until the operator re-saves them.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 25 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261210/mcreport485/GROUNDER-round1-as-committed-574db3e8f.md (round 1 as ruled, Sonnet-Out-G485, outputs at f95381ba5, fix 574db3e8f); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261210/mcreport485/TRIAGE-round1-as-committed-574db3e8f.md

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 25 pile; grounder docs/reports/lanes/2026-12-10/mcreport485/GROUNDER.md; triage docs/reports/lanes/2026-12-10/mcreport485/TRIAGE.md
