---
id: TASK-567
title: >-
  McAdopt card: the 3D concepts window as the mock draws it, shown only where an
  option has its own pictures, counter and title swiped up, old gallery deleted
  (ADOPT.CONCEPTS; RR-1293, RR-1296, RR-1303, RR-1355)
status: LATER
assignee: []
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-24T13:41:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-566
  - TASK-544
  - TASK-126
priority: high
type: build
ordinal: 238210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the 3D concepts window as the mock draws it, shown on an option only when it has its own pictures, with the counter and title swiped up, and the old gallery deleted (ADOPT.CONCEPTS; RR-1293, RR-1296, RR-1303, RR-1355)

This card is ADOPT.CONCEPTS, card 9 of the 11 McAdopt cards.

What it builds:
1. The concepts window of the approved phone report mock. Concept pictures open at best fit (RR-1264).
2. The style of each concept comes from p<position>-<style> in its image file name, the naming form on task-126.
3. Swiped up, the title sits beneath the pictures in the BY-LAW SPECIFICATIONS type. The operator chose "Concepts Title - 1 Beneath the pictures" (RR-1286).
4. No counter. The earlier plan's count inside the window at top right is struck. The operator wrote "The counter for the 3D concepts is not needed - remove" (RR-1286 review item 1).
5. No heart on the resting concepts (RR-1286 review item 2).
6. The name bubble, three lines (RR-1268 item O, "1 Three lines"; RR-1272; RR-1274). The approved mock keeps the lines whole at 200%.
7. The old gallery is deleted: gallery() at mobile/src/components/surfaces/ReportBinding.tsx:468 onward, and selectSlide at mobile/src/components/surfaces/ReportPageHost.tsx:67.

Not on this card: the concept hearts, in the swiped-up view and in the builder's top bubble, and their write (ADOPT.BUILDIT, task-568); Build it and the Build chip (task-568); the stored saved concept (ADOPT.STORED, task-569); the image import and its naming form (task-126).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock, pinned by sha at this card's plan.

Size: expected about 270,000 bytes of review diff, high about 324,000, stop 325,000. R 135k, D 20k, G 10k, F 44k, x1.08. Sized before the plan, RR-1238; RR-1270 item 1.

Order and dependencies: it depends on ADOPT.OPTION (task-566), task-544 and task-126. Card zero (task-558) is built and folded. task-126 carries the older trap hash, so it needs a new plan review round with a 15: line when it is next taken. Cards 6 to 10 share ReportBinding.tsx and ReportPageHost.tsx, so they run one after another, and each is planned only after the one before it folds. ADOPT.BUILDIT (task-568) waits on this card.

Ids claimed in the ledger: MF-155, round-296. FE ids are claimed at plan time. No migration.

Named readers: every reader of gallery() and selectSlide; the many tests that read mobile/src/components/surfaces/ReportBinding.tsx and mobile/src/components/surfaces/ReportPageHost.tsx. The reader list comes first, at A2.

Known failure points: an expired cached image link; a concept read error must not take down the main picture. The plan goes stale after the previous fold, so every cite is re-read on the folded tree (trap 4); the cites above are from b80c87129. The first step runs node scripts/analysis/report-schema.mjs --check green. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies; the concepts window's switch subset's evidence from ADOPT.COMPARE, text size and state included, is regenerated at the current page-table sha and green, each failed pair fixed or ruled.
- [ ] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option whose concepts it draws.
- [ ] #4 M4: the title, the style and the bubble lines trace to the signed field table, the image file name or a page-text key; no literal in a binding.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with gallery() and selectSlide named as deleted and the existing components named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the window is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 gallery() and selectSlide are deleted and every reader is changed or named not changed.
- [ ] #9 Concept pictures open at best fit and the style is read from the file name.
- [ ] #10 Swiped up, the title is DESIGN CONCEPTS above the pictures and the centre concept's name beneath (mock ctp=5, V34CT, RR-1303); the test sets ctp=5.
- [ ] #11 Swiped up, the counter N of M shows on every concept image and never at rest or in the main viewer (RR-1296); the concept heart shows swiped up only (the heart is SAVE's).
- [ ] #12 An expired cached link and a concept read error each show a visible state and leave the main picture drawn.
- [ ] #13 The checklist stages A to F are in the plan (RR-1242).
- [ ] #14 The concepts window above the stage reads the same source of corner and storeys as the viewer (ADOPT.LOTSET, task-574) and leaves the model's state at rest when closed; a missing concept set shows the nearest set (RR-1346 answer 8).
- [ ] #15 The window shows on an option only when that option has its own concept pictures, and then exactly as the mock's window does: form C wide spread, 4:3 photos, drag, arrow keys, dots, a press on a neighbour brings it to the centre (M:8874-9160, 9449-9460); an option with none shows no window (RR-1355, RR-1323); sets of one, two and three concepts are handled.
- [ ] #16 The concept set is the nearest declared set for the lot's corner or interior, storeys and lot-size band (SET stem M:8890: o1__detached_house-pitched__<corner|interior>__<n>storey__<band>__p<n>-<style>), nearest set when missing (RR-1346 answer 8).
- [ ] #17 A concept with no plan carries no label at all (labOf M:8946).
- [ ] #18 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (grounder, RR-1294, RR-1298): this card takes the Tracked Lots row showing the saved option and a small picture of the saved concept, signed through src/lib/media/storage.ts; it needs the next Small Pages round to draw frame 14 with that picture before this card's plan. Files add TrackedBinding.tsx, mobile_tracked_lots descriptor and content, tracked.ts, types.ts, trackedLots.ts, the fixtures. Size re-registered: expected about 326,000, stop 336,000. Operator ruling RR-1302 (2026-12-22), verbatim, the part on this: "2. yes add" (in reply to the proposal to join this work to this card with the raised stop). RR-1298: the row shows the saved option and a small picture of the saved concept.

Dated note 2026-12-22 (RR-1303, operator, verbatim: "Mock Review (1) concepts title (swiped up) - 5 DESgin Concepts above (2) Bubble heart - 1 Beside the title (3) Bold figure - Figure as the main bubble figures.  Only possible improvements - the heart colour - on brand for the report (b) add more trial material and concepts for the engine - can we also add this later.  Let's sign off on the mock - if you can just include a note to change the heart colour than we are good.  No new mock"): the signed mock is phone report mock v34 (report-phone-v34.html sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076) read with Concepts title 5, Bubble heart 1 and Bold figure 2. This card draws the concepts window as v34 shows it on every option (RR-1293, RR-1295, RR-1296): counter N of M swiped up on every concept image and never at rest; swiped up, DESIGN CONCEPTS above the pictures and the centre concept name beneath; an option shows the window only when its own concepts exist as data, never another option's pictures. Heart colour: every heart takes the report brand colour from the existing design tokens (his note; no new mock).

Dated note 2026-12-22 (RR-1304, operator, verbatim: "that the heart colur when it is pressed"): the heart colour note of RR-1303 is about the pressed (saved) heart only: its fill takes the report brand colour from the existing design tokens; the unpressed outline stays as mock v34 shows it.

Dated note 2026-12-22 (from task-560, folded at aae87bd62; output review by Output-Reviewer-R7; ruled list docs/reports/red-evidence/MF-148 and the lane report docs/reports/lanes/2026-12-22/mcadoptgen/REPORT.md): this card owns the 36 bubble rows the comparison ruled here (kind bubble, an unmapped group in scripts/analysis/report-compare.mjs), still on screen until this card draws the concepts window and its bubble.

Dated note 2026-12-22 (owed by the task-561 plan review, Plan-Grounder-V8 ruling Part 3, docs/reports/reviews/task-561/GROUNDER-PLAN.md): From task-561: the manifest has no per-option concept, model or plan-sheet rows; the pitched roof's concepts shown on other options are the stand-in (RR-1295, RR-1296). The concept-window words (v32.build, v30.count, v30.design_concepts, v27.build_this, v23.test_one_plan) are mock_only rows under concepts. To adopt one, add the page-text key exactly as the table's key and change its row from mock_only to table (owner null, source naming the table row) in the same commit as the key and the binding; do not invent another key. RS-14 refuses a binding to a mock_only row and a binding with no row. Its Files line gains the manifest, its test and docs/reference/maxbld-report-v2-schema.md, and the McFrontend-Task trailer applies.

Dated note 2026-12-22 (from task-563, folded at 912f1bfa0; lane report docs/reports/lanes/2026-12-22/mcadoptmotion/REPORT.md; evidence docs/reports/red-evidence/MF-151): the open comparison rows in the concepts and bubble groups at the task-563 head belong to this card.

Dated note 2026-12-22 (Scope-Grounder-K3 for task-126; RR-1323, operator, verbatim: "No it does not - just when it has build prints associated with it"; RR-1321, operator, verbatim: "we only have 3D concepts a full set for option 1 detached - pitched roof - and not every 3D concept needs a build prints."; RR-1315): a 3D concept shows the Build chip only when build prints are associated with it; the reading under RR-1322 is wrong and is not used. The association stored today is the blueprint row of media_assets (kind blueprint, concept_asset_id naming its concept row, migrations/341_media_assets_picture_role_blueprint.sql). The page already carries it with no change: the concepts key sends each concept with blueprints[] (src/lib/report-projection/pictures.ts conceptsOf; src/lib/surfaces/report/core.ts ConceptView) and core.ts draws the blueprint part only when blueprints.length is above 0. Read "build prints associated" as blueprints.length > 0 on that concept and add no field. task-126 and task-544 change no response and no schema. The signed mock v34 agrees (labOf returns no chip for a concept with no plan). Only Option 1 (detached house, pitched roof) has 3D concepts and none has blueprints yet, so no chip shows until a blueprint-only import loads them later. The loaded Option 1 set has gaps: no corner 3-storey, no 4-storey, three interior 3-storey places missing (2000_3000 p3, 3000_4000 p1 and p2), and the interior 2-storey 2000_3000 place 1 holds only the farmhouse picture (the modern is held out); a lot with no concept in its cell shows no concepts window, and the window must handle sets of one or two concepts. This card's AC #11 "No counter shows in any state" reads against RR-1296 (counter back in the swiped-up view): the planner reconciles it. Undo: the operator names another association.

Dated note 2026-12-23 (orchestrator; RR-1346, operator, verbatim, the part on this card: "the main loader, the renovation loader and the main viewer all draw this picture/ animation that matches this setup"; RR-1347, operator, verbatim: "the app should mirror the mock 100%"; orchestrator decision RR-1348, scope grounder Scope-Grounder-V7, text at ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/SCOPE-GROUNDER-V7.txt): one acceptance line added before this card's plan: the concepts window reads the same corner and storeys as the viewer, and a missing set shows the nearest set (RR-1346, operator, verbatim: "8. NEarest set"). Nothing else is added: this card is at its size limit. It follows ADOPT.VIEWER-2 (task-576). Undo: remove the line.

Dated note 2026-12-23 (orchestrator decision RR-1357 under RR-1292 and RR-1311, on Placement-Grounder-Q9, ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/PLACEMENT-GROUNDER-Q9.txt; operator rulings RR-1352, RR-1354, RR-1355, RR-1356): corrected to the signed mock v34: swiped up the title is DESIGN CONCEPTS above with the concept name beneath (RR-1303), the counter N of M shows swiped up on every concept image (RR-1296); the window shows only on an option that has its own concept pictures (RR-1355); the name bubble moves to task-568 and the Tracked Lots row and the hearts to the new card ADOPT.SAVE; any description sentence that says no counter or three lines is superseded by these lines. Undo: restore the earlier lines from the board history before this card is planned.

Dated note 2026-12-23 (orchestrator, RR-1357; learnings of the task-570 and task-574 plan reviews and of RR-1352, to be met in this card's plan, each with a result line): (1) the planner reads the mock's own code for every behaviour of this card's area, including what the mock sets on every frame and not only at set-up, and cites its lines (the task-574 plan ported the wrong loader neighbours from the set-up lines); (2) the integration seat is given the whole-mock lists in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (INVENTORY-S1-shell.txt, INVENTORY-P2-option-page.txt, SCOPE-GROUNDER-V7.txt, PLACEMENT-GROUNDER-Q9.txt) and asked whether every mock behaviour of the area is built here or owned by a named later card line; (3) a list or type the plan adds to is traced to how it is built first (a list derived from the page bindings cannot be added to by hand), and every test and fixture that builds or compares a changed type is on the Files line; (4) every cache or module-level value that depends on the lot or the option is keyed by it, with a test that draws two different lots in one process; (5) each generator's write and check commands are read from its own argument code, and every file it writes is on the Files line; (6) every new test is shown red before the change for the right reason, and a guard that is green before is named a guard with no red evidence claimed; (7) when the comparison's pairing changes, the set of settings it runs changes with it, and every pair that cannot be green on this card is ruled open with the card that closes it; (8) the size carries the standard's x1.08 and is re-priced at the plan fold by the grounder, never by a split; (9) quotes for review and triage files are copied from between backticks, never across them; (10) after the fold the operator is told what is newly visible on the phone and the mock setting to compare it with.

Dated note 2026-12-23 (orchestrator; station learnings of task-570 and task-574, to be met in this card's plan and by its lane, each with a result line): (S1) before the station, the lane runs the WHOLE property-test folder and every test file that reads a file on the Files line (the plan-readers list), not only the related run of the commit hook: both station failures of task-574 and the one of task-570 were tests ruled not changed at plan time that read a changed list or engine value; (S2) the plan's reader section opens each not-changed test that reads a changed file and names the value it reads; a folder-level reason is accepted only for tests that read no changed value; the integration seat is asked to check exactly this (RR-0570); (S3) nothing is committed or written in the lane worktree while its station run is live (task-574 lost a full passing run to a commit made during it: the station answers that the worktree changed during the run); the comparison and evidence commits come before the station starts; (S4) the lane links mobile/node_modules to the full phone install (~/Buildo-wt-mcadoptgen/mobile/node_modules, which holds the web package the comparison needs) at its first step; (S5) one suite at a time: a lane that finds the suite lock held waits and retries, and the orchestrator starts no long test-stack job while a lane is within two hours of its station run; (S6) a station failure is handled by the lane without the operator: read the fail file under ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one fix the grounder rules (test-only where the code is right), re-run the listed readers, then the station again.

Dated note 2026-12-24 (RR-1379, the task-565 learnings; the plan carries each as a checklist line with its result): L1 the station runs only when the card is finished: every build part committed, every acceptance line shown met with its evidence, the mock comparison run on that code. L2 comparison first, station second. L3 every ruled difference is narrow from its first commit: the exact measures it covers and a bound (the tool's fails list and centreMax); no entry without a key. L4 one fold for all review findings: fix all, the separate fix check reads the fixes and its notes are folded, then ONE station run; the fix check comes before that station, not after. L5 outcome forms: a MED or higher BUG closes only by fixed:<sha> <path> or the operator's own words recorded as a decision; task: is for DEFER lines only; wontfix and pile close only LOW and NIT; an orchestrator decision is never written ruling:. A row left for a later card is closed by an acceptance line added on the board to that card, named in the M2 evidence. L6 target two station runs (one before the review, one after all fixes); a third needs a stated reason to the operator. Size: task-565 was sized 330,000 and built about 557,000 (70 percent over); size this card at registration against that growth and split then, never after the plan (RR-1238). Tool-only changes: RR-1378.
<!-- SECTION:NOTES:END -->
