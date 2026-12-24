---
id: TASK-568
title: >-
  McAdopt card: Build it on the one engine, the small Build chip that always
  lets the user build again, the concept heart, plan sheets and the returning
  open (ADOPT.BUILDIT; RR-1268, RR-1282, RR-1283, RR-1286, RR-1288, RR-1289)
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
  - TASK-567
  - TASK-563
  - TASK-569
priority: high
type: build
ordinal: 239210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: Build it on the one engine, the small Build chip that always lets the user build again, the concept heart, plan sheets and the returning open (ADOPT.BUILDIT; RR-1268, RR-1282, RR-1283, RR-1286, RR-1288, RR-1289)

This card is ADOPT.BUILDIT, card 10 of the 11 McAdopt cards.

What it builds:
1. Build it on the one shared engine. For an uploaded concept, Build it draws from a short data file of pre-built sections (RR-1289). The form of the concept data files is not ruled; the plan settles it as an open point.
2. The Build mark: the small chip, bottom left, reading Build with no arrow. The operator chose "Build  Mark - 1 Small Chip" (RR-1286; RR-1282 items a and h).
3. The chip always lets the user build again. The operator wrote "the chip must always remain - Build" (RR-1286 review item 3). From every state after a build, one press builds: at rest, swiped up, after viewing the image, after the blueprints, and after changing concept and coming back.
4. Written so either reading in RR-1286 fits with no scope change. The card builds a chip whose word per state is a page-text key chosen by one data value, and a small Blueprints mark that is drawn only when that value selects reading 1. Reading 1: the chip always reads Build, and Blueprints has its own mark. Reading 2: the chip reads Build while the concept image shows and Blueprints while the built model shows (RR-1283, "it should just say Blueprints"). The operator's pick sets the value; it is still open.
5. The concept heart. It shows in the swiped-up view only, one per concept (RR-1286 review item 2). It also goes in the builder's top bubble on the main viewer. The operator wrote "Actually one change for the mock - the heart for saving favorite 3d concepts should also go in the builder top bubble on the main viewer" (RR-1288). Both hearts save the same concept and stay in step. Neither shows on the small resting concepts. Each sits where it never meets the chip; the next mock round measures the least gap. The heart writes through the hook ADOPT.STORED (task-569) adds in mobile/src/hooks/useTrackedLots.ts. It follows the option heart's existing form: heartButton at mobile/src/components/surfaces/ReportBinding.tsx:414-427, a busy state, the heart.failed line, and the heart.mark and heart.marked keys at mobile/src/generated/surfaces/mobile_parcel_detail.json:17-19.
6. The window during Build it shows plan sheets. The operator wrote "1 plain sheets", ruled as 1 Plan sheets (RR-1286).
7. The returning open: opened from Tracked Lots, the report opens on the saved option with the saved concept first (RR-1268, "the favorite option and favorite 3D concept displays"; RR-1286 answer on the Returning test).
8. Blueprints are uploaded sheet images first (RR-1269 item 3).

The drawn blueprint form is H2 (RR-1290, the operator wrote "I like H2"); it applies where a concept has no uploaded sheet. Open with the operator, which the card fits either way: what the chip reads after a build; where blueprints open.

Not on this card: the stored column and its PATCH (ADOPT.STORED, task-569); the concepts window, title and bubble lines (ADOPT.CONCEPTS, task-567); the engine's motion (ADOPT.ENGINE-2, task-563); the pre-built sections code itself (ADOPT.ENGINE-1, task-562).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock, pinned by sha at this card's plan.

Size: expected about 212,000 bytes of review diff, high about 256,000, stop 260,000. R 111k, D 5k, G 3k, F 44k, x1.08. Sized before the plan, RR-1238; RR-1270 item 1.

Order and dependencies: it depends on ADOPT.CONCEPTS (task-567), ADOPT.ENGINE-2 (task-563) and ADOPT.STORED (task-569), whose saved-concept write it uses. Card zero (task-558) is built and folded. It is planned only after ADOPT.CONCEPTS folds.

Ids claimed in the ledger: MF-156, round-297. FE ids are claimed at plan time. No migration.

Named readers: the many tests that read mobile/src/components/surfaces/ReportBinding.tsx and mobile/src/components/surfaces/ReportPageHost.tsx; readers of useTrackedLots.ts and of the heart keys. The reader list comes first, at A2.

Known failure points: unverified at registration, whether the app already opens a tracked lot on its saved option. The plan goes stale after the previous fold, so every cite is re-read (trap 4); the cites above are from b80c87129. The first step runs node scripts/analysis/report-schema.mjs --check green. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies; the Build it switch subset's evidence from ADOPT.COMPARE, every state included, is regenerated at the current page-table sha and green, each failed pair fixed or ruled.
- [ ] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option where Build it draws.
- [ ] #4 M4: the chip words, the Blueprints mark and the heart words are page-text keys; no literal in a binding.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the heartButton form and the engine named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: Build it is rebuilt with existing components on the one engine; no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 For an uploaded concept, Build it draws from a short data file of pre-built sections; the plan records how it settled the concept data file form.
- [ ] #9 The chip is small, bottom left, and reads Build with no arrow.
- [ ] #10 One press builds again from every state after a build: at rest, swiped up, after viewing the image, after the blueprints, and after changing concept and coming back.
- [ ] #11 The chip word follows After a build 2 (abd=2, RR-1293): it reads Build whenever the concept image shows and Blueprints only while the built model is on the main picture and the panel is not full (labOf M:8946, V33AB.again M:9328-9330); a press builds again from every state after a build.
- [ ] #12 The checklist stages A to F are in the plan (RR-1242).
- [ ] #13 Build it's stage is the viewer's stage and the lot's corner, lane and real size drive its fit, never the mock's fixed sample lot.
- [ ] #14 Build it's turn by touch, its glide after release and the rotation control work as in the mock.
- [ ] #15 The name bubble after a build shows two lines (nbd=4): the style, then '{fitted} of {max} sq ft max build' with the fitted figure bold as the main bubble's figures (bfg=2) and the heart beside the title (nbh=1); three lines are earlier; fitted = floor(max x 0.97 / 10) x 10 by the sample rule; it reads the shown option's own max build (V30NB/V31NB/V32NB M:8744-8830); it steps the options bubble and wordmark aside and back (V29NB, V23LA.start M:9745).
- [ ] #16 From above in Build mode shows the concept's own dimensions and numbers, and the numbers leave with the card's fade (RR-1230: 'If this stays available during build mode it must reflect the actual dimesions from the 3D concept.'; ovPose, conceptNums M:9750-9770).
- [ ] #17 Under Reduce Motion Build it shows the finished still at the concept angle: no descent, no turn (M:9746).
- [ ] #18 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
- [ ] #19 the name bubble's sizes follow Units from served both-unit parts (M:8785-8789).
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (task-569, from its plan grounder's ruling: reality-check#1, #3, #4, ux#3): the concept heart writes through useConceptHeart, the hook task-569 adds in mobile/src/hooks/useTrackedLots.ts. A 409 REPORT_NOT_CURRENT from the concept save is a normal state: this card shows heart.failed and reopens the lookup so the record is written. Four states: 1 no concept saved (list concept null, option heart on); 2 concept saved (PATCH 200 echoes it, the list carries the id); 3 saved but no longer offered (the list still sends the id, the page's concepts lack it, this card falls back to the first concept); 4 signed out (the gate answers before any read, the hook returns null). Pressing the option heart clears the saved concept; this card's plan says whether a notice shows then.

Dated note 2026-12-22 (task-562 plan PLAN-562-v2): conceptFit returns { evaluated: false } while concept-fit-rules.json is unruled; this card binds that to the existing key build.not_evaluated. The sheets helpers of the v33 round (V33BX, the MKBP tone and texture edits at build-v33.mjs:73-78) and v29-parts.js inst and bp are this card's, not task-562's. This card's plan says where the fit runs under standard rule 5 (a fitted size computed on the phone is client maths).

Dated note 2026-12-22 (from task-562's plan): bind the result evaluated false of conceptFit to the existing key build.not_evaluated (copy Not yet evaluated; task-562 asserts the key); that is AC10's showing half of task-562. Write the two adapters (ConceptData to FitConcept using concept-fit-rules.json partElement; FitResult to a fitted ConceptData). MaxBuild uses the report schema's field names and units. Your plan answers where the shown fitted size is computed under standard rule 5: from the server, or a deviations row with adjudicator and date. task-562's join fixture types compile output into EngineConfig with a trivial rows callback; extend it with rows, neighbours and overlays, and if compile's shape must change, change the sections' typed return and the fixture together.

Dated note 2026-12-22 (grounder, RR-1294, RR-1298): this card takes G1 and G2 of the heart rule. G1: the concept PATCH, when the lot is not tracked, tracks the lot, stores its record, then writes the option and the concept in one request, and a refused press leaves no tracked lot; the 404 at route.ts:158 and its test at parcels-tracked.infra.test.ts:763 change; Files add src/app/api/parcels/tracked/route.ts, src/lib/parcels/tracked.ts and their tests. G2: useConceptHeart draws on an untracked lot and refreshes the tracked state after the 200. Size re-registered: expected about 227,000, stop 240,000 (G1 about 40,000, G2 about 5,000); the stop is accepted by the operator. Operator ruling RR-1302 (2026-12-22), verbatim, the part on this: "2. yes add" (in reply to the proposal to join this work to this card with the raised stop). Also RR-1302 item 1 with RR-1299: the first figure of the Build bubble middle line is the actual built area of the design (body plus the by-law-allowed extras), which can be less than max build; the fit aims at 100 percent of the option max build figure the report shows, read from the server; the by-law rule shape for the extras is sized before this card is planned (RR-1238).

Dated note 2026-12-22 (RR-1303, operator, verbatim: "Mock Review (1) concepts title (swiped up) - 5 DESgin Concepts above (2) Bubble heart - 1 Beside the title (3) Bold figure - Figure as the main bubble figures.  Only possible improvements - the heart colour - on brand for the report (b) add more trial material and concepts for the engine - can we also add this later.  Let's sign off on the mock - if you can just include a note to change the heart colour than we are good.  No new mock"): the signed mock is phone report mock v34 (report-phone-v34.html sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076) read with Concepts title 5, Bubble heart 1 and Bold figure 2. This card draws the Build bubble as v34 shows it: the heart beside the title in the main bubble's form, the figure in the main bubble figures' weight, After a build 2, blueprints H2 in the concepts window. Heart colour: every heart takes the report brand colour from the existing design tokens (his note; no new mock). More trial material and concepts for the engine may be added later (not this card).

Dated note 2026-12-22 (RR-1304, operator, verbatim: "that the heart colur when it is pressed"): the heart colour note of RR-1303 is about the pressed (saved) heart only: its fill takes the report brand colour from the existing design tokens; the unpressed outline stays as mock v34 shows it.

Dated note 2026-12-22 (from the scope grounder for task-563): ADOPT.ENGINE-2 keeps eight model rows and draws nothing for o9 to o13 (hasModel); the report's 13 options against the engine's 8 rows, and the stage-height gap (camAt4 takes the live Hn), are task-568's.

Dated note 2026-12-22 (from the plan grounder for task-563, PLAN-563-v2): ADOPT.ENGINE-2 keeps eight model rows and draws nothing for o9 to o13 (hasModel reads MODEL_ROWS); the report's 13 options against the engine's 8 rows, and the stage-height gap (camAt4 takes Hn; the loader and the landing pass the constant 440), are task-568's.

Dated note 2026-12-22 (from task-560, folded at aae87bd62; output review by Output-Reviewer-R7; ruled list docs/reports/red-evidence/MF-148 and the lane report docs/reports/lanes/2026-12-22/mcadoptgen/REPORT.md): review finding carried here: the ready gate on the concept heart, and the write route that today accepts an option that is not ready. The plan for this card rules both against the ready list of the standard block.

Dated note 2026-12-22 (owed by the task-561 plan review, Plan-Grounder-V8 ruling Part 3, docs/reports/reviews/task-561/GROUNDER-PLAN.md): From task-561: the manifest has no per-option concept, model or plan-sheet rows; the pitched roof's concepts shown on other options are the stand-in (RR-1295, RR-1296). The concept-window words (v32.build, v30.count, v30.design_concepts, v27.build_this, v23.test_one_plan) are mock_only rows under concepts. To adopt one, add the page-text key exactly as the table's key and change its row from mock_only to table (owner null, source naming the table row) in the same commit as the key and the binding; do not invent another key. RS-14 refuses a binding to a mock_only row and a binding with no row. Its Files line gains the manifest, its test and docs/reference/maxbld-report-v2-schema.md, and the McFrontend-Task trailer applies.

Dated note 2026-12-22 (Scope-Grounder-K3 for task-126; RR-1323, operator, verbatim: "No it does not - just when it has build prints associated with it"; RR-1321; RR-1315; RR-1317 to RR-1320): the Build chip is drawn for a 3D concept only when build prints are associated with it; "always lets the user build again" (RR-1282, RR-1286) means the chip stays after a build, not that it shows on every concept. Read the association as blueprints.length > 0 on the concept in the concepts key (pictures.ts conceptsOf; core.ts ConceptView); no page field is added and task-126 changes no response or schema. The signed mock v34 shows the same (labOf: no chip when the concept has no plan; the Blueprints mark only on a built concept). Engine-made build prints from the stored CoA plans (RR-1317, RR-1318, RR-1320) are later: whether a build print the engine makes counts as "associated" is for this card's sized proposal; until then only stored blueprint rows do. Only Option 1 has concepts and none has blueprints yet. Undo: the operator names another association.

Dated note 2026-12-23 (Scope-Grounder-H5): with task-565 it owns the governed opening camera and the stage height gap; task-572 leaves camAt4's constant 440 as it is. Undo: delete this note.

Dated note 2026-12-23 (orchestrator; RR-1346, operator, verbatim, the part on this card: "the main loader, the renovation loader and the main viewer all draw this picture/ animation that matches this setup"; RR-1347, operator, verbatim: "the app should mirror the mock 100%"; orchestrator decision RR-1348, scope grounder Scope-Grounder-V7, text at ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/SCOPE-GROUNDER-V7.txt): three acceptance lines added before this card's plan (Build it on the viewer's stage with the lot's real corner, lane and size; turn by touch; hearts and top bubble). The report's 13 options against the engine's 8 rows moves to ADOPT.VIEWER-1 (task-575) and ADOPT.VIEWER-3 (task-577). Size re-registered before the plan (RR-1238): expected about 238,000, stop 255,000 (was 227,000 and 240,000). It follows ADOPT.VIEWER-2 (task-576). Undo: remove the three lines and restore the size.

Dated note 2026-12-23 (orchestrator decision RR-1357 under RR-1292 and RR-1311, on Placement-Grounder-Q9, ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/PLACEMENT-GROUNDER-Q9.txt; operator rulings RR-1352, RR-1354, RR-1355, RR-1356): the chip word follows After a build 2 (RR-1293): the both-readings line is replaced; the name bubble (two lines, RR-1293), the Build-mode From above and the Reduce Motion still are added; the plan sheets and the window own back control move to the new card ADOPT.SHEETS; the hearts and the returning open move to the new card ADOPT.SAVE; any description sentence that calls the chip reading open is superseded. Undo: restore the earlier lines from the board history before this card is planned.

Dated note 2026-12-23 (orchestrator, RR-1357; learnings of the task-570 and task-574 plan reviews and of RR-1352, to be met in this card's plan, each with a result line): (1) the planner reads the mock's own code for every behaviour of this card's area, including what the mock sets on every frame and not only at set-up, and cites its lines (the task-574 plan ported the wrong loader neighbours from the set-up lines); (2) the integration seat is given the whole-mock lists in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (INVENTORY-S1-shell.txt, INVENTORY-P2-option-page.txt, SCOPE-GROUNDER-V7.txt, PLACEMENT-GROUNDER-Q9.txt) and asked whether every mock behaviour of the area is built here or owned by a named later card line; (3) a list or type the plan adds to is traced to how it is built first (a list derived from the page bindings cannot be added to by hand), and every test and fixture that builds or compares a changed type is on the Files line; (4) every cache or module-level value that depends on the lot or the option is keyed by it, with a test that draws two different lots in one process; (5) each generator's write and check commands are read from its own argument code, and every file it writes is on the Files line; (6) every new test is shown red before the change for the right reason, and a guard that is green before is named a guard with no red evidence claimed; (7) when the comparison's pairing changes, the set of settings it runs changes with it, and every pair that cannot be green on this card is ruled open with the card that closes it; (8) the size carries the standard's x1.08 and is re-priced at the plan fold by the grounder, never by a split; (9) quotes for review and triage files are copied from between backticks, never across them; (10) after the fold the operator is told what is newly visible on the phone and the mock setting to compare it with.

Dated note 2026-12-23 (Scope-Grounder-S5 on the pre-plan walk of task-565 against the mock, ~/Buildo-scratch/lanes-20261223/card565/SCOPE-GROUNDER-S5-part2.txt; orchestrator decision RR-1363 under RR-1311; undo: remove this line before the card is planned): one acceptance line added.

Dated note 2026-12-23 (orchestrator; station learnings of task-570 and task-574, to be met in this card's plan and by its lane, each with a result line): (S1) before the station, the lane runs the WHOLE property-test folder and every test file that reads a file on the Files line (the plan-readers list), not only the related run of the commit hook: both station failures of task-574 and the one of task-570 were tests ruled not changed at plan time that read a changed list or engine value; (S2) the plan's reader section opens each not-changed test that reads a changed file and names the value it reads; a folder-level reason is accepted only for tests that read no changed value; the integration seat is asked to check exactly this (RR-0570); (S3) nothing is committed or written in the lane worktree while its station run is live (task-574 lost a full passing run to a commit made during it: the station answers that the worktree changed during the run); the comparison and evidence commits come before the station starts; (S4) the lane links mobile/node_modules to the full phone install (~/Buildo-wt-mcadoptgen/mobile/node_modules, which holds the web package the comparison needs) at its first step; (S5) one suite at a time: a lane that finds the suite lock held waits and retries, and the orchestrator starts no long test-stack job while a lane is within two hours of its station run; (S6) a station failure is handled by the lane without the operator: read the fail file under ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one fix the grounder rules (test-only where the code is right), re-run the listed readers, then the station again.

Dated note 2026-12-24 (RR-1379, the task-565 learnings; the plan carries each as a checklist line with its result): L1 the station runs only when the card is finished: every build part committed, every acceptance line shown met with its evidence, the mock comparison run on that code. L2 comparison first, station second. L3 every ruled difference is narrow from its first commit: the exact measures it covers and a bound (the tool's fails list and centreMax); no entry without a key. L4 one fold for all review findings: fix all, the separate fix check reads the fixes and its notes are folded, then ONE station run; the fix check comes before that station, not after. L5 outcome forms: a MED or higher BUG closes only by fixed:<sha> <path> or the operator's own words recorded as a decision; task: is for DEFER lines only; wontfix and pile close only LOW and NIT; an orchestrator decision is never written ruling:. A row left for a later card is closed by an acceptance line added on the board to that card, named in the M2 evidence. L6 target two station runs (one before the review, one after all fixes); a third needs a stated reason to the operator. Size: task-565 was sized 330,000 and built about 557,000 (70 percent over); size this card at registration against that growth and split then, never after the plan (RR-1238). Tool-only changes: RR-1378.
<!-- SECTION:NOTES:END -->
