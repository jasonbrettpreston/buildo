---
id: TASK-537
title: >-
  McApp card: the renovation loading animation, picked by the entered storeys
  and the lot's corner flag, played by the running loader (RR-1035, RR-1039;
  approved mock v9)
status: LATER
assignee: []
created_date: '2026-12-09T21:05:00Z'
updated_date: '2026-12-24T13:41:00Z'
labels:
  - McApp
  - LANE-PHONE
  - McAdopt
milestone: m-8
dependencies:
  - TASK-138
  - TASK-510
  - TASK-563
  - TASK-564
priority: medium
ordinal: 208210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What the operator sees: when a user who entered the existing house details presses enter, the loading screen plays the renovation animation that matches the house: the 1, 2 or 3 storey version, on an interior or a corner lot (six versions), as the approved mock plays them.

Approved design (RR-1039, operator, verbatim: "The animation is approved."): mock v9, ~/Buildo-scratch/lanes-20261208/mock-animation-reno-v2/loading-animation-reno-mock-v9.html (sha256 b56c186c46eb...), with its REPORT-v9.md. The planner places the approved mock in the repo as the design source.

Selection (RR-1039): entered storeys 0.5 and 1 pick the 1 storey version; 1.5 and 2 pick 2; 2.5 and 3 pick 3; 4 or more picks 3 for now. Storeys come from the owner input (migrations/342_parcel_owner_inputs.sql:39,41). Corner or interior comes from the lot record (parcels.is_corner_lot), not the user. The choice is made as soon as enter is pressed.

Build rule (RR-1039, operator, verbatim: "We should have standardized approach to the loading do not re-create - we have the report loading already written and running - reference this for the build"): reuse the running loader (mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/lib/buildFrame.ts, tasks 492, 499, 510); no second loader, no new component without a named reason and a ruling.

Rulings: RR-0948 (renovation loader for users who enter house details), RR-1030, RR-1032, RR-1035, RR-1039 in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md. Depends on the entry sheet (task-138) for the storeys input. Not planned yet; not before the push (RR-1033).
Standard: docs/specs/02-web-admin/mcadopt-standard.md

Known failure points: the plan goes stale after the previous fold, so every cite is re-read on the folded tree (trap 4). A removed pin is re-pinned with its prior value kept in a dated comment. The first step runs node scripts/analysis/report-schema.mjs --check green. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [ ] #2 M2: applies: once task-559 has folded, the renovation loader's evidence on its switch subset is generated, current to the page-table sha and green.
- [ ] #3 M3: report-schema.mjs --check green; RS-13 strict for the renovation options it touches once task-560 has landed RS-13.
- [ ] #4 M4: the storeys and the corner choice come from stored fields; the loader words are page-text keys; no literal in a binding.
- [ ] #5 M5: lines added and removed in mobile/src, src/lib and src/components are reported; the running loader of task-564 is reused and no second loader is added.
- [ ] #6 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- [ ] #7 M7: the diff holds no mock page file, mock-only text or trial data; only the engine of task-563 draws the animation.
- [ ] #8 The renovation loader takes corner from the shared source of ADOPT.LOTSET (task-574), with an unknown corner playing the interior version (RR-1040), and its engine from that card's keyed getter.
- [ ] #9 It reads the shared renovation module of ADOPT.VIEWER-3 (task-577) and ports no renovation data of its own; the six versions (1, 2, 3 storeys by interior and corner) each have a frame test; an entered 3.5 plays the 3-storey version and 4 or more plays 3 (RR-1039).
- [ ] #10 The mirror test of ADOPT.LOTSET includes the renovation loader's version and the renovation picture storeys.
- [ ] #11 #11 The renovation loader hides chips, rail and panel and slides the panel off in 300 ms, the question screen gives way by one cross-fade, the opening 'Watch your house become options.' then the band The house / Ideas, the 4-row list with the head row pinned, Skip, the closing 'Six ideas. Tap to explore.' with the Unlocked chip and 'View ideas', landing on option-r1; it plays whole on the first Add details of a session and later answers do a short move (startReno M:8236-8343, answer M:6973-6982, sumHTML('reno') M:8398-8402).
- [ ] #12 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
- [ ] #13 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-09 (orchestrator; RR-1040, operator, verbatim: "if no corner lot designation or unknow - run the interior lot", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): when the lot record has no corner designation or it is unknown, the loader runs the interior lot version.

Dated note 2026-12-09 (orchestrator; RR-1048, operator, verbatim: "When the Option 7 user inputs are calculated we need also to select the main image and side images for the main option 7 and the others and draw the top views during the animation", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5592; RR-1018; RR-0544; the Reading at :5594 names this card; grounder Sonnet-Rule-PR485D): the top views drawn during the renovation animation, once the Option 7 user inputs are calculated, are this card's, in the running loader. The choice of the main and side pictures of Option 7 and r1 to r5 is not this card's: task-138 binds the storeys, task-485 serves the main pictures and task-525 the side pictures. Whether approved mock v9 already draws top views is not checked here; this card's planner reads the mock and asks the operator what he wants drawn if it does not (the build rule of RR-1039: no new component without a named reason and a ruling).

Dated note 2026-12-20 (orchestrator; RR-1018; PLAN-555-v3 section 9.2): task-555 stores the storeys a user enters in half steps from 0.5 to the setting house_details_storeys_max (seeded 4, the mock's maximum), as parcel_owner_inputs key storeys. This card's loader has 1, 2 and 3 storey versions; which version plays for 0.5, 1.5, 2.5, 3.5 and 4 is this card's to decide. The point task-138 left here (what the loader's Option 7 cell is called, shows and does for a user with no house details) is not answered by task-555: with no entry no renovation row is stored, as before.

Dated note 2026-12-21 (orchestrator; RR-1018; corrects the note of 2026-12-20 on this card; plan review round 1 of task-555, ruling Sonnet-Grounder-555, regression#6; PLAN-555-v4 section 9.2): the earlier note said which version plays for 0.5, 1.5, 2.5, 3.5 and 4 is this card's to decide. This card's body already rules it (RR-1039): entered storeys 0.5 and 1 pick the 1 storey version; 1.5 and 2 pick 2; 2.5 and 3 pick 3; 4 or more picks 3 for now. task-555 accepts exact half steps up to the setting house_details_storeys_max (seeded 4), so only 3.5 is open here.

Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1265, operator, verbatim: "we need to eliminate all tasks designed to do the same thing"; RR-1267, operator, verbatim: "3. yes" and "4. yes"; RR-1270, operator, verbatim: "1-4 yes"; adoption plan revision 9, Part 2): this card is now a McAdopt card and applies docs/specs/02-web-admin/mcadopt-standard.md whole; it carries the Standard line in its Description and the acceptance lines M1 to M7, each answered for this card. The design source moves from mock v9 to the approved phone report mock, drawn on the one shared engine: the renovation animation is played by the loader that task-564 (ADOPT.LOADER) builds on the engine that task-563 (ADOPT.ENGINE-2) lands, not by a second loader (the build rule of RR-1039 stands). Milestone m-8 (it had none). It now depends on task-563 and task-564 as well as task-138 and task-510. The selection rule of RR-1039 and the notes of 2026-12-09 to 2026-12-21 stay.

Dated note 2026-12-22 (task-562 plan PLAN-562-v2): the engine factory carries reno as a typed hook interface only (ostart, plan, flat, N, extra, spin, cammod), off by default, with no renovation data and no reno frames; this card wires it and adds its frames.

Dated note 2026-12-22 (from task-562's plan): task-562 frames corner true and no lane on the default and garden-back instances only; reno storeys and rows frames and the reno hook frames are this card's.

Dated note 2026-12-22 (from the plan grounder for task-563, PLAN-563-v2): ADOPT.ENGINE-2 builds one default engine, loaderEngine(), with no reno hook; the renovation loader of mock v34 (:3672, :4005) needs a second instance built with EngineReno (buildScene.ts:546-557) selected per lot, so loaderEngine() and the module constant E in buildFrame.ts must become a keyed getter; o9 to o13 draw the existing house until then.

Dated note 2026-12-22 (the task-557 planner fold PLAN-557-v2, on the plan grounder Plan-Grounder-T4's rulings under RR-1292 and RR-1311, reversible; RR-1312, operator, verbatim: 1. count roof forms; RR-1326, operator, verbatim: we assume if its not a vacant lot that an existing house has 6 removation options).

The closing's three numbers and the Renovate lock are the page response key `counts` that task-557 adds: three items {category, word, count, locked} in the order nb, ren, rent.

The Renovate count:
- Renovation is locked while the flag house_details_entered is not true.
- Its count is then the lot's ready renovation count: 6 on every lot not known to be vacant, which is every dev lot today.
- A lot with empty_lot stored reads 0, locked. This is the grounder default, pending the operator.
- After details it is unlocked, and the count is unchanged when no stored row hides one.
- The only after-details 0 is a failed record store, which is logged.

The other two numbers:
- Counts are roof-form rows, not cards: 6 / 6 / 4 with every option ready, 4 / 6 / 2 today.
- On real lots nb reads 4 against 3 cards and rent reads 2 against 1 card, or 0 where the engine hides the houseplex.
- The not-evaluated and plain-title cards count 2 each.

This card draws the numbers and the locked and unlocked words, computes nothing, and decides with task-564 how a zero is shown.

Update 2026-12-22 (RR-1327, operator, verbatim: 1 yes 2 yes 3 yes): the two items this note calls pending are ruled. A not yet evaluated card counts on its chip; a lot marked vacant reads Renovate 0, locked.

Dated note 2026-12-22 (Scope-Grounder-N8): the main closing's box, three numbers and Locked mark are built by ADOPT.LOADER-2 (task-572) with a locked/unlocked parameter; this card reuses it for the unlocked renovation closing and adds no second closing. It also depends on ADOPT.LOADER-2.

Dated note 2026-12-23 (Scope-Grounder-H5): the closing task-572 builds takes a kind parameter and carries the Unlocked word (build.close.unlocked) and mark; this card passes the unlocked kind and adds no second closing. Undo: delete this note.

Dated note 2026-12-23 (orchestrator; RR-1346, operator, verbatim, the part on this card: "the main loader, the renovation loader and the main viewer all draw this picture/ animation that matches this setup"; RR-1347, operator, verbatim: "the app should mirror the mock 100%"; orchestrator decision RR-1348, scope grounder Scope-Grounder-V7, text at ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/SCOPE-GROUNDER-V7.txt): three acceptance lines added before this card's plan. The renovation data port moves to ADOPT.VIEWER-3 (task-577), so this card's size is re-registered before its plan (RR-1238): expected about 192,000 (was 269,000), stop unchanged at 325,000 until the scope grounder of its own plan stage rules it. It runs last, after task-577. Open for the operator, not ruled: a 1 or 0.5 storey house plays the 1-storey loader while the saved pictures start at 2 storeys. Undo: remove the three lines and restore the size.

Dated note 2026-12-23 (orchestrator decision RR-1357 under RR-1292 and RR-1311, on Placement-Grounder-Q9, ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/PLACEMENT-GROUNDER-Q9.txt; operator rulings RR-1352, RR-1354, RR-1355, RR-1356): the renovation loader run is stated as the mock plays it (opening, band, 4-row list, Skip, closing Six ideas, lands on option-r1, whole once per session); size about 223,000 expected, stop 275,000, re-priced before the plan (RR-1238). Undo: restore the earlier lines from the board history before this card is planned.

Dated note 2026-12-23 (orchestrator, RR-1357; learnings of the task-570 and task-574 plan reviews and of RR-1352, to be met in this card's plan, each with a result line): (1) the planner reads the mock's own code for every behaviour of this card's area, including what the mock sets on every frame and not only at set-up, and cites its lines (the task-574 plan ported the wrong loader neighbours from the set-up lines); (2) the integration seat is given the whole-mock lists in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (INVENTORY-S1-shell.txt, INVENTORY-P2-option-page.txt, SCOPE-GROUNDER-V7.txt, PLACEMENT-GROUNDER-Q9.txt) and asked whether every mock behaviour of the area is built here or owned by a named later card line; (3) a list or type the plan adds to is traced to how it is built first (a list derived from the page bindings cannot be added to by hand), and every test and fixture that builds or compares a changed type is on the Files line; (4) every cache or module-level value that depends on the lot or the option is keyed by it, with a test that draws two different lots in one process; (5) each generator's write and check commands are read from its own argument code, and every file it writes is on the Files line; (6) every new test is shown red before the change for the right reason, and a guard that is green before is named a guard with no red evidence claimed; (7) when the comparison's pairing changes, the set of settings it runs changes with it, and every pair that cannot be green on this card is ruled open with the card that closes it; (8) the size carries the standard's x1.08 and is re-priced at the plan fold by the grounder, never by a split; (9) quotes for review and triage files are copied from between backticks, never across them; (10) after the fold the operator is told what is newly visible on the phone and the mock setting to compare it with.

Dated note 2026-12-23 (orchestrator; station learnings of task-570 and task-574, to be met in this card's plan and by its lane, each with a result line): (S1) before the station, the lane runs the WHOLE property-test folder and every test file that reads a file on the Files line (the plan-readers list), not only the related run of the commit hook: both station failures of task-574 and the one of task-570 were tests ruled not changed at plan time that read a changed list or engine value; (S2) the plan's reader section opens each not-changed test that reads a changed file and names the value it reads; a folder-level reason is accepted only for tests that read no changed value; the integration seat is asked to check exactly this (RR-0570); (S3) nothing is committed or written in the lane worktree while its station run is live (task-574 lost a full passing run to a commit made during it: the station answers that the worktree changed during the run); the comparison and evidence commits come before the station starts; (S4) the lane links mobile/node_modules to the full phone install (~/Buildo-wt-mcadoptgen/mobile/node_modules, which holds the web package the comparison needs) at its first step; (S5) one suite at a time: a lane that finds the suite lock held waits and retries, and the orchestrator starts no long test-stack job while a lane is within two hours of its station run; (S6) a station failure is handled by the lane without the operator: read the fail file under ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one fix the grounder rules (test-only where the code is right), re-run the listed readers, then the station again.

Dated note 2026-12-24 (RR-1379, the task-565 learnings; the plan carries each as a checklist line with its result): L1 the station runs only when the card is finished: every build part committed, every acceptance line shown met with its evidence, the mock comparison run on that code. L2 comparison first, station second. L3 every ruled difference is narrow from its first commit: the exact measures it covers and a bound (the tool's fails list and centreMax); no entry without a key. L4 one fold for all review findings: fix all, the separate fix check reads the fixes and its notes are folded, then ONE station run; the fix check comes before that station, not after. L5 outcome forms: a MED or higher BUG closes only by fixed:<sha> <path> or the operator's own words recorded as a decision; task: is for DEFER lines only; wontfix and pile close only LOW and NIT; an orchestrator decision is never written ruling:. A row left for a later card is closed by an acceptance line added on the board to that card, named in the M2 evidence. L6 target two station runs (one before the review, one after all fixes); a third needs a stated reason to the operator. Size: task-565 was sized 330,000 and built about 557,000 (70 percent over); size this card at registration against that growth and split then, never after the plan (RR-1238). Tool-only changes: RR-1378.
<!-- SECTION:NOTES:END -->
