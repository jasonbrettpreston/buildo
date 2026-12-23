---
id: TASK-126
title: >-
  GAP.2 Pictures in: the phone shows a stored report's pictures on the first
  open, a batch import loads a folder of named picture files, the From the side
  pictures come out of the tuner, an upload outside the storey sets is refused
status: BUILT
assignee:
  - '@lane-mcreport126'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-23T07:19:00Z'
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
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-23/mcreport126/REPORT.md
  - docs/reports/lanes/2026-12-23/mcreport126/GROUNDER.md
  - docs/reports/lanes/2026-12-23/mcreport126/TRIAGE.md
  - docs/reports/lanes/2026-12-23/mcreport126/FIX-CHECK.md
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

Dated note 2026-12-22 (M-246, prior text kept; Size-Remedy-Grounder-V6, plan-prep review of task-126 refused three whole-context lens calls at 223,603 chars over the 200,000 ceiling, RR-0710, RR-0716; the operator's standing rulings RR-1292, RR-1311): the Description is shortened to the scope note above, what the operator sees, what the card builds in short, not in scope, the Standard line and the list of paths. The whole earlier Description (Why; What items 1 to 4; the Ruling list; Order; Database; WHAT THE OPERATOR MUST PROVIDE; the drafter's open questions and NOT VERIFIED lines; the Size line; and the Earlier text of this card block of November) stands in this card file at board commit 99014b2ef. The plan section of this card restates the scope, rulings, order, database steps and operator items. Nothing is cut or deferred (RR-1221).

What the operator sees: for Option 1 only (detached house, pitched roof), on his phone, the main picture, the 3D concepts window with the concepts the import loaded, and the From the side picture under his saved labels, on the first open of a lot with a stored report. No blueprints or build prints exist yet (RR-1315, RR-1321), so no See blueprint, Build chip or Blueprints shows. Option 2 (detached house, flat roof) shows its main picture and its From the side picture only; it has no concepts. A concept shows a Build chip only when build prints are associated with it (RR-1323).

What it builds, in short: (1) the phone fix: the phone does not treat a picture-less fast page as final, so the full read follows and the pictures show on the first open; a failing test first; the animation does not change. (2) The admin-run batch import (media-import.ts, with its --export pass that makes each original a WebP of about 2000 px under 2,000,000 bytes and renames it): one media_assets row and one stored object per file, a dry run first. (3) The From the side pictures, stored as role main with scenario_key the main key plus /side, the six renovation keys included. (4) The storey check on upload, which refuses a storeys count outside the contract enum [2,3,4].

Not in scope: roof binding for Options 3, 4, 8 (task-132, task-186); suite options (task-135); the walk findings of 2026-12-11 (formatting; separate cards after mock approval); a reference-only store (RR-1067 item 4); server-side resizing (the export pass is local, offline, on the operator's machine, never in the route); a default (rule NULL) concept set; concept pictures, blueprints or build prints for any option but Option 1.

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-158-1.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-158-2.json, docs/reports/panels/MF-158.json, docs/reports/red-evidence/MF-158/, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, mobile/src/hooks/useParcelLookup.ts, mobile/__tests__/useParcelLookup.test.ts, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportPage.behaviour.test.tsx, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_entitlement.descriptor.json, scripts/surfaces/_schema/media-contract.json, scripts/surfaces/_schema/report-images.json, scripts/surfaces/_schema/report-side-labels.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json, src/tests/fixtures/surfaces/admin_media_upload/, src/tests/fixtures/surfaces/admin_media_delete/, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/media-contract.logic.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/admin-media.infra.test.ts, src/tests/api.infra.test.ts, src/tests/migration-341-media-assets-picture-role.infra.test.ts, src/tests/db/media-assets.db.test.ts, src/lib/media/write.ts, src/app/api/admin/media/route.ts, scripts/steps/_schema/src-sql-ledger.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_upload.descriptor.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_delete.descriptor.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_list.descriptor.json, scripts/surfaces/_schema/census/contracts.json, docs/reports/generated/127-surface-registry.md, scripts/surfaces/media-import.ts, scripts/surfaces/media-import-rules.json, src/tests/surfaces/media-import.logic.test.ts, scripts/surfaces/report-pictures.ts, src/tests/surfaces/report-pictures-render.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- [x] #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- [x] #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- [x] #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- [x] #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- [x] #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- [x] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
- [x] #9 A test written first, proven red then green: with the fast read returning a stored page with no images, the report read is sent and useReportScreen().data.page.images is filled.
- [x] #10 The check lines and loading animation behave as before: the fast read is still first, and a cached or seeded lot still skips it (RR-0485 item 5; existing tests unchanged and green).
- [x] #11 The server skip of pictures on the fast read is unchanged (src/tests/parcels-lookup-page.logic.test.ts:249 still passes).
- [x] #12 The import has a dry-run mode that prints each file with the row it would write and loads nothing.
- [x] #13 The import refuses, by file name and before any write: a name that does not parse, a key or band outside report-images.json, storeys outside 2, 3, 4, a file over media_upload_max_bytes, a duplicate place.
- [x] #14 For the same file, the import's row (kind, role, scenario_key, rule, position, concept link, alt, mime, bytes) equals what POST /api/admin/media would write; one test proves it by calling the shared validator and buildRule.
- [x] #15 An upload of storeys outside 2, 3, 4 is refused (or warned, as the planner rules) in the route and the import; a test for 1, 5 and 9.
- [x] #16 Side picture files can be produced from the tuner as role main with the /side key, or the card states the by-hand route; the manifest names the key.
- [ ] #17 The import loads on the test stack first; the dev load runs only on the operator's typed GO.
- [ ] #18 Own open item, not closable by tests: the operator opens Option 1 on his phone for an interior lot of 2 storeys in a loaded band, with a stored report, and sees the main picture, the 3D concepts window and the From the side picture with his labels, and no See blueprint, Build chip or Blueprints; he opens Option 2 and sees its main picture and its From the side picture and no concepts window.
- [x] #19 M1: this card's next plan review round carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [ ] #20 M2: applies to the first-open picture fix and the pictures: task-559 has folded, so the evidence for Option 1 (main, From the side) and Option 2 (main, From the side) on their switch subset is generated, current to the page-table sha and green, each failed pair fixed or ruled (RR-1266); the concepts window's own comparison belongs to task-567.
- [x] #21 M3: report-schema.mjs --check green; RS-13 strict for Option 1 and Option 2 (RS-13 landed with task-560).
- [x] #22 M4: picture places come from report-images.json keys and the concept words from the saved file names; no literal text or number in a binding.
- [x] #23 M5: lines added and removed in mobile/src, src/lib and src/components are reported, with what was deleted and reused (the import reuses the admin upload validator and buildRule).
- [x] #24 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- [x] #25 M7: the diff holds no mock page file, mock-only text or trial data; picture files are loaded to storage, never committed.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (M-246, prior text kept; Size-Remedy-Grounder-V6; RR-0716; RR-1292; RR-1311): the dated notes of 2026-12-10 (two), 2026-12-11 (two), 2026-12-20 (two) and 2026-12-21 stand in this card file at board commit 99014b2ef; they are moved out of the card text so the plan review fits its size ceiling, and nothing in them is withdrawn.

Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1264, operator, verbatim: "they just need to be opened with the right best fit size"; RR-1269, operator, verbatim: "2. this will be the nomenclature for the saved iamge file names", read as list B item 2 and confirmed by RR-1270, operator, verbatim: "1-4 yes"; RR-1272, operator, verbatim: "the lot size doesnt make sense - but the current max build size for the option does"; RR-1274, operator, verbatim: "We are design the house from the image of the front - we just make the plans fit the max build or close to it.. with rules for decks etc. should be straightforward we drive the process"; RR-1267, operator, verbatim: "4. yes" (the label McAdopt); adoption plan revision 9, Part 2): this card is now a McAdopt card and applies docs/specs/02-web-admin/mcadopt-standard.md whole; it carries the Standard line in its Description and the acceptance lines M1 to M7, each answered for this card. The 3D concepts ship to the customer report and open at best fit (RR-1264). The concept naming form of this card's plan stays as written (concept__o<n>__<house_type>[-<form>]__<corner|interior>__<N>storey__<band>__p<position>-<style>), with no house-size part added: the engine fits a concept to the option's max build, so a concept has no size of its own (RR-1274). The style stays the last part of the name: the saved file names are the nomenclature (RR-1269), and the name bubble shows the option's max build, not the lot size (RR-1272). The adoption card task-567 (ADOPT.CONCEPTS) waits on this card. Its plan carries the older trap hash (Known traps: Spec 137 §7.6 sha256:dd765dcdab10) and trap 15 now exists (docs/specs/00-architecture/137_mcqueue.md:241), so its plan review needs a new round with a line for known trap 15 when it is next taken.

Dated note 2026-12-22 (M-246, prior text kept; Plan-Grounder-Q9, plan review round 2, the seven findings on acceptance line 17 and fold item F10; RR-1315, RR-1316; RR-1311): acceptance line 17 (the import loads on the test stack first; the dev load runs only on the operator's typed GO) is re-pointed to task-544, whose acceptance lines 3 and 4 hold the test-stack load, the typed GO and the walk. The line's text is kept as it stands. This card closes line 17 as handed off and folds with status WAITS. Undo: the load returns to this card by a note.

2026-12-23 taken on the board at lane launch (lane mcreport126, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport126, branch wf2/mcreport126), RR-0240

2026-12-23 session 1 (lane mcreport126): C0 the pre-registration (round 299), with this card file as the commit hook demands (check-backlog-task).

C0b: the panel record and the launch review context (records only).

C1: the phone fix (three hook lines), P1 to P12 and P5b, the Spec 99 :245 note; useParcelEntitlement stays at :354 (the comment edits keep their line count), so the six cites need no re-pin and the registry does not move.

Dated note 2026-12-22 (lane mcreport126; orchestrator decision RR-1332 of 2026-12-22, not a ruling, basis RR-0570, the form of 29b5ba5cb (task-485, orchestrator decision 2026-12-10, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5759), precedents 5098d8863 and 961275052; ruling file Prereg-Remedy-Grounder-D2, ~/Buildo-scratch/lanes-20261222/card126/PREREG-REMEDY-RULING.txt; prior text kept): the C2 commit was refused by the commit gate, FAIL:C:no-rules (cite-arms.mjs runFrontend: the task's newest prereg must hold a non-empty rules[] of ruled register rows when a commit touches a frontend path; prereg 1 held rules[] empty as the plan wrote it). A second prereg file was refused by check-task-files: "is outside the Files: line of task-126 ... Declare it on the task or move it to its own task." Adding the rules to prereg 1 in place was refused by the loop gate: "loop: FAIL record_missing" (a modified prereg is not prereg-only). So commit 0c adds prereg-MF-158-2.json (round 301), prereg 1 plus three ruled register rows, alone with this card file, and the Files line gains that one path. Plan B9 ("The prereg rules[] is empty") and the plan sentences "rules[] is empty" (sections 4 and 7) are superseded by prereg 2; no owed row is cited and no register row is touched, so the intent of B9 is kept. prereg-MF-158-1.json is not edited; the CoA totals are unchanged. The storeys departure (plan section 4 C2, the contract line): the contract storeys field is the enum [2,3,4] with minimum 2 and maximum 4 kept beside it, so the admin form's errors.maximum sentence stays bound and the upload goldens keep their maximum errors entry (the plan said they lose it); without them the binding test names errors.maximum orphaned and two string-count pins off the Files line move (surface-validate.logic, surface-conformance.logic, 742 to 741). S1, S2 and acceptance line 15 hold either way (storeys 1, 5 and 9 refused, 2, 3 and 4 accepted). Accepted by the orchestrator as a recorded departure, named to the output review.

C2: the storey enum [2,3,4] in the media contract (minimum 2 and maximum 4 kept, the recorded departure above), S1 and S2; the 10 admin goldens re-stamped by buildGoldens.

C3: src/lib/media/write.ts takes the upload row, its place checks and its one transaction from the route (RR-1329); W2, W4 and W5 called directly, I2 and W3 re-pointed; the media sentence in three descriptors and their census entries; ledger and registry regenerated.

C3 departures (named to the output review): buildMediaRow(body, decoded) in place of the plan's buildMediaRow(parsed, limits) (card line 232): the row needs the decoded file's mime and bytes and no limit; storeMediaAsset takes { withTx, storage, adminUid, row, reason, tag } without the plan's db (card line 234): no statement inside it runs outside the transaction client. The board merge efab4de23 brought the task-573 linter fix (orchestrator's named commit 2c2cd0e3c).

C4: scripts/surfaces/media-import.ts (dry run, --export, --write, --skip-taken) with media-import-rules.json, I1, I2b and I3 to I18; report-pictures.ts exports sha256. C4 departures (named to the output review): the rename table is not written in media-import-rules.json but derived from report-images.json picture_keys at run time (card lines 270 and 446, I16 'the rename rule data in media-import-rules.json matches picture_keys'): I16 checks the derived table (detached_house plus pitched gives o1; detached_houseplex plus pitched gives o3 and o8); the concept grid calls a cell short when it holds fewer pictures than the fullest cell of the same picture place (card line 330, the 3f example, which gives no number): this reproduces the example's 3 and 2. Quality 85 from the two local originals (927,280 and 920,670 bytes).

C5: findStoredConcept and its exported SQL in write.ts; a blueprint whose concept is not in the run links to the stored concept at its place (style word checked against the stored alt, the concept check, a taken place refused or SKIP); D1 to D10, DB1 (arm (i), run by the orchestrator under the database suite); ledger regenerated. D1, D4, D6 and D8 already held on the C4 import and are locks; the red run shows D2, D5, D7, D9 and D10.

C6: report-pictures.ts --side (sideMain after main, called before the --set read; parseSideLine, sideDefault, sideValuesOf, sideRowToUploads, sideManifestFiles), R1 to R8 and R10; the import reads a side manifest as one row per upload (a side still serves four places, so manifest rows are not compared by sha256). Smoke run on the tuner (sha256 405fb8d9…): 24 stills, 96 uploads, the import dry run 96 to load, 0 refused. C6 departure (named to the output review): suite side rows are listed not made (plan section 3e says rows map by side_row; the suite rows share the option id with the house rows and their storeys 1 and 2 are outside the sets).

C7: the six renovation side twins in report-images.json (drawn_by task-554, side rows 7, r5, r4, r3, r2, r1), the media contract enum and report-side-labels.json keys; the admin help line rewritten whole from picture_keys (32 keys); the 10 admin goldens re-stamped by buildGoldens; K1 to K6 and R9. KEPT_O7 gains the five twins whose option is not o7 (the twin of o7's addition leads with its own o7, so the startsWith check names five, not six). report-page-capture.ts --check and report-capture.ts --check: no change.

C7 red: the planned refused attempt landed as e2e99447a (tests and card note only) because the data files were not set back first; the red is a direct run against C6 data, recorded in C7-red.txt (8 red). The data lands in the C7 commit after it.

C8: the Spec 126 11a.7 dated note of 2026-12-22 (export pass, rename rule, later blueprint link, side render, storey enum with the prior range 1 to 9), after the last 11a.7 note and before the 11a.8 heading. C7's green evidence lands here.

Dated note 2026-12-23 (lane mcreport126; orchestrator decision RR-1334 of 2026-12-23, not a ruling, basis RR-0570, the form of 29b5ba5cb; ruling file Prereg-Remedy-Grounder-D2, ~/Buildo-scratch/lanes-20261223/mcreport126/AUDIT-LOCK-RULING.txt; prior text kept): the station suite at f6fa4ddde failed one test: "FILE src/tests/api.infra.test.ts failed=1 - Admin mutations are audited (Spec 128 R-12 / Spec 33 §8.1) every mutating /api/admin/** export writes an admin_audit_log row: AssertionError: expected [ 'media/route.ts POST', …(1) ] to deeply equal [ 'security/mfa/route.ts POST' ]". A plan miss: the plan's reader check (A2) missed this file; C3 moved writeAdminAudit into storeMediaAsset as the plan says (card lines 129, 235, 243), so the lock's text scan no longer saw it in the route's POST body. C9 adds src/tests/api.infra.test.ts to the Files line through the backlog CLI and changes the lock: the writeAdminAudit( arm stays; a closed list AUDITED_HELPERS (one entry, storeMediaAsset in src/lib/media/write.ts) lets a handler pass only if its own file imports that name from that module and its body calls it; a second assertion pins storeMediaAsset's body (the transaction callback, then the INSERT INTO media_assets, then writeAdminAudit(..., client), then storage.upload); inverse arms on fixtures; AUDIT_GAPS_FILED unchanged; route.ts and write.ts untouched. A security lock was changed by a closed named list pinned by a second assertion, and the security lens is asked to read it. Two ruled slips, for the output reviewer: (i) the C7 red: e2e99447a was meant to be a refused attempt and landed because the loop that set the data files back did not run; C7-red.txt is a guarded direct run of the same three files with the data at that head (direct-run red evidence), 8 red: K1 (a side key is never a main key, 8 to 14), K1 (the label file names Options 1 to 4 and 7), K4, K6, the picture place list joins both ways (KEPT_O7, K3), K2 (the From the side keys), K5 (the help line, 26 to 32), R9. (ii) C3 went over its per-commit cap (39,338 against 37,000, about 2,300 over); the cause is the unplanned prereg 2 (7,169 in Part 1); report-only, the total stays under the 294,000 stop.

2026-12-23 STATION PASS on c67841e1a (~/Buildo-scratch/push-station/pass/c67841e1a42baba472f456234584226cd1548c89.pass, all 8 steps rc=0). Output review inputs: the single-form review diff (check-lane-close.mjs --review-diff task-126 at c67841e1a, 252,889 bytes over 50 files, within the 294,000-byte stop, exempt paths not counted, nothing cut; the plan's three parts are not a form of the tool, REVIEW_FORM single) saved once as docs/reports/lanes/2026-12-23/mcreport126/in-out-single.txt beside the TASK file. The lane stays on c67841e1a: task-557's fold 1272877f2 touches src/tests/fixtures/report-page/ and src/tests/fixtures/surfaces/report/, both on this Files line, so it is not merged before this close (Spec 137 section 7.4). For the reviewer: the nine departures with their plan lines (the C2, C3, C4 and C6 notes above; KEPT_O7 five twins in C7; the C3 per-commit cap); the C7 direct-run red; the C9 security lock change (RR-1334); prereg 2 (RR-1332); the DB1 arm not run (the orchestrator's test-database turn); AC 17 and AC 18 waiting (task-544 load, the phone walk).

2026-12-23 output review round 1 (Output-Grounder-M8, reviewed 71161cc0a): 4 findings, all LOW, all FIXED in one fix commit by the orchestrator's outcome (RR-1221, nothing deferred). review#1: listInputs refuses by name a manifest name that is not a plain file name and any file whose real path (a link followed) leaves the folder; nothing is read (I20). review#2: ManifestRow carries the sha256 and bytes the picture tool writes (report-pictures.ts main and --side both write them); planFiles refuses a file that differs; one still serving four rows still loads (I21; I3, I15 and R8 fixtures carry the real sha256 and bytes). review#3: I4 gains an unknown house-form, an unknown option and a legacy stem with no place. review#4: the audit body pin reads code with every comment and string blanked, needs statement-start await writeAdminAudit(..., client) and await storage.upload inside the withTx callback; new inverse arms (trailing comment, string, template, not a statement, after the callback, SQL in a comment). Also I19, the refused sign-in of --write (exit 2, nothing written). Red: docs/reports/red-evidence/MF-158/FIX-red.txt (nine planted runs, each restored). The fix changes non-test code (scripts/surfaces/media-import.ts), so the close needs FIX-CHECK.md signed by the reviewer.

2026-12-23 output review round 1 records: review#1 to review#4 fixed in bbea316de (TRIAGE.md, one line each naming a path the commit touches). STATION PASS on bbea316de (~/Buildo-scratch/push-station/pass/bbea316deaac378a2d93777e0526a790038a3be1.pass), copied as STATION.pass. check-lane-close.mjs --outcomes: checked 4 ids (single form), no outcome error; it also prints that the quotes of review#1, review#2 and review#4 are not on their cited lines at the tip, because the fix moved those lines; the close re-reads a fixed id's quote at the Reviewed commit (check-lane-close.mjs:965, task-540 E), which --outcomes does not. FIX-CHECK.md (the reviewer's signature on the non-test fix of scripts/surfaces/media-import.ts) is still to come from the orchestrator.

2026-12-23 FIX-CHECK.md (Output-Grounder-M8; five Fixed lines at bbea316de: media-import.ts:441 and :163, media-import.logic.test.ts:208, api.infra.test.ts:1060, FIX-red.txt:43) saved by save-report, dry run first, byte-identical: the reviewer checked the fix commit and signed it (all four fixes and I19 sound, no new defect). STATION.pass now writes the home folder as ~, as the precedent 9aaf87ae6 does (same sha and RESULT lines).

Dated note 2026-12-23 (lane mcreport126; decision RR-1335, close ruling Prereg-Remedy-Grounder-D2, ~/Buildo-scratch/lanes-20261223/mcreport126/CLOSE-RULING.txt; prior text kept): the instrument of #20 (card line 725, the report-compare run for Option 1 and Option 2) was not run "after C7", a lane slip. At the close it was attempted once with --out in the lane folder (docs/reports/lanes/2026-12-23/mcreport126/compare, not under red-evidence, so no covered path moves after Reviewed): NOT RUN TO A RESULT. The phone app on web at port 8099 served the Expo starter page ("Welcome to Expo"), so [data-testid="report-host"] never showed; 7 of 12 measures timed out at 120 s each and the 15-minute limit stopped the run; nothing was written to the --out folder; the run log is docs/reports/lanes/2026-12-23/mcreport126/compare-run.log; the dev server the run started was stopped and no process of the run is left. #20 stays open with #18, as card lines 726-727 say, owner task-544. #24 is met by docs/reports/reviews/task-126/seat-integration-2.md (11 findings) and seat-reality-check-2.md (7 findings), ruled in GROUNDER-PLAN-2.md (Seat lines :17 and :19, one verdict line per finding, e.g. :93-98). #21 is met by node scripts/analysis/report-schema.mjs --check at 4e4d65a3e: exit 0, "report-schema current; RS-0 PASS · RS-1 PASS · RS-2 PASS · RS-3 PASS · RS-4 PASS · RS-5 PASS · RS-6 PASS · RS-7 PASS · RS-8 PASS · RS-9 PASS · RS-11 PASS · RS-13 WARN (12) · RS-14 PASS · RS-15 PASS". #17 and #18 stay open, owned by task-544.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Built (lane mcreport126, MF-158, GAP.2 Pictures in): the phone stores a found fast page stale, so the report read follows and the pictures show on the first open; the media contract's storeys is the enum [2,3,4]; the admin upload's row, place checks and one transaction (INSERT, writeAdminAudit, storage.upload) live in src/lib/media/write.ts and the route calls it; scripts/surfaces/media-import.ts imports report pictures through the same write (dry run by default, --export to WebP with the rename rule, --write with an admin sign-in, a later blueprint linked to its stored concept); report-pictures.ts --side makes the From the side stills; the six renovation side places; the Spec 126 11a.7 note; the api.infra audit lock reads the one shared write (decision RR-1334). Prereg 2 (decision RR-1332).

M5: mobile/src/hooks/useParcelLookup.ts +8 -8; src/lib/media/write.ts +174 -0 (the route's write moved whole and reused by the import); src/components 0 (git diff --numstat d0954602f~1 bbea316de -- mobile/src src/lib src/components).
M3 (#21): report-schema.mjs --check exit 0, RS-13 WARN (12), RS-14 PASS.
Not met at the close: #17 and #18 (the test-stack load, the typed GO, the operator's phone walk), owner task-544; #20 open with #18 (decision RR-1335): the comparison was NOT RUN TO A RESULT (the phone app on web served the Expo starter page, report-host never showed; docs/reports/lanes/2026-12-23/mcreport126/compare-run.log), owed to task-544 after the load. The DB1 arm (src/tests/db/media-assets.db.test.ts arm (i)) not run: needs a test database; first proven by task-544's test-stack load.
Departures accepted by the reviewer: (1) storeys enum with minimum 2 and maximum 4 kept; (2) buildMediaRow(body, decoded) (card line 232); (3) storeMediaAsset takes withTx and storage (card line 234); (4) the rename table derived from picture_keys (card lines 270, 446); (5) "short" is fewer than the fullest cell (card line 330); (6) suite side rows not made; (7) one side PNG serves four manifest rows; (8) KEPT_O7 gains five twins; (9) C3 over its per-commit cap (prereg 2). Slips: the C7 red is a direct-run red (e2e99447a); the #20 run missed its slot after C7.
Decisions: RR-1332 (prereg 2), RR-1334 (the audit lock), RR-1335 (the close).
Validation (the reviewer's, GROUNDER.md "## Validation"):
- plan: every planned test present by file; DB1 present, not run.
- findings: media-import.ts:79, 145, 424; api.infra.test.ts:888-890, 1048-1131; write.ts:95-174; the route POST; useParcelLookup.ts:153-197, 291-300; the report-pictures.ts side functions.
- descriptors: the F08 media descriptors, census, ledger, report-images.json, report-side-labels.json, media-contract.json checked as generator outputs consistent with their sources.
- milestone: acceptance 9 to 16 met; 17 and 18 WAITS (task-544); 20 open with 18.
- exploit: the import's trust model (dry run default, admin sign-in, audit uid, no secret printed); the one gap (the manifest path read) fixed as review#1.
- red-green: the red and green evidence of C1 to C9 read; C7 a direct-run red; the fix's red in FIX-red.txt.

Review round 1: 4 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-23/mcreport126/GROUNDER.md; triage docs/reports/lanes/2026-12-23/mcreport126/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
