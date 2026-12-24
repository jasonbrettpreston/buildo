---
id: TASK-576
title: >-
  McAdopt card: the viewer's moves between options, the From above circle with
  its numbers, the hand-off from the loader, the hint and Reduce Motion
  (ADOPT.VIEWER-2; RR-1347, RR-1346)
status: LATER
assignee: []
created_date: '2026-12-23T14:50:00Z'
updated_date: '2026-12-24T19:39:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-575
  - TASK-566
priority: high
type: build
ordinal: 247210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the viewer's moves between options, the From above circle with its numbers, the hand-off from the loader, the hint and Reduce Motion, drawn by the one engine as the mock does (ADOPT.VIEWER-2; RR-1347, RR-1346, RR-1167, RR-1183, RR-1166)

This card is ADOPT.VIEWER-2, added to the McAdopt cards of the phone report adoption by the operator rulings RR-1344, RR-1346 and RR-1347 (card set: orchestrator decision RR-1348, scope grounder Scope-Grounder-V7).

Why: RR-1347 ("the overhead view in teh corner - the animation it makes when it completes").

What: the planner (planC, govPlan, planFrame), the overhead camera (planOv, ovBlend, planOvBack), the circle, the numbers on the model, the landing, the hint, the chip hold and Reduce Motion, ported typed or authored with RN components from the mock's behaviour.

Ruling: "Everything the 3D main viewer does? ie the overhead view in teh corner - the animation it makes when it completes" (RR-1347) and "we want to recreate the mock" (RR-1257). RR-1347, operator, verbatim: "Everything the 3D main viewer does? ie the overhead view in teh corner - the animation it makes when it completes - the app should mirror the mock 100% - hence the settings on the mock to ensure it looks good an works". RR-1221: nothing is cut. RR-1238: sized at registration. RR-1329: existing components are reused.

Not in scope: the resting scene (B); renovation (D); the loader's closing (task-572, built); the governed opening camera and stage-height gap (565 and 568); Build it (568).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock, pinned by sha at this card's plan.

Size: expected about 210,000 bytes of review diff, high about 253,000, stop 255,000. R 106k, D 8k, G 5k, F 44k, x1.08. Sized before the plan, RR-1238; RR-1270 item 1.

Order (RR-1348): A (ADOPT.LOTSET), task-565, B (ADOPT.VIEWER-1), task-566, C (ADOPT.VIEWER-2), task-567, task-568, D (ADOPT.VIEWER-3), task-537. Cards 565 to 568 and B and C share ReportBinding.tsx and ReportPageHost.tsx, so they run one after another, and each is planned only after the one before it folds.

Ids claimed in the ledger: MF-163, round-306. FE ids are claimed at plan time.

Draft paths, which the planner confirms (no Files line is written at registration): mobile/src/lib/scenePlan.ts (new: planner, overhead), mobile/src/lib/buildFrame.ts, mobile/src/components/surfaces/ReportModel.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/constants/buildAnimation.ts, the page-text keys, mobile/__tests__/ (parity and behaviour), mobile/src/constants/engine-port-record.json.

Source: the scope grounder texts ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/SCOPE-GROUNDER-V7.txt (the 38 viewer behaviours W1 to W38 and their card lines), SCOPE-GROUNDER-K4.txt and COMPONENT-CHECK.txt in the same folder.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).

Known failure points: the plan goes stale after the previous fold, so every cite is re-read on the folded tree (trap 4). A removed pin is re-pinned with its prior value kept in a dated comment. The first step runs node scripts/analysis/report-schema.mjs --check green. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies; the switch subset's evidence from ADOPT.COMPARE for every option is regenerated at the current page-table sha and green, each failed pair fixed or ruled; the evidence is generated at the six-lot subset and the viewer settings: storeys 1 (paired to 2), 2 and 3 with 4 by server and headless-engine frames, lot i and c, lane 0 and 1, phone height s, m and l, width 390 and 360, text 100 and 130 (200 cut text accepted, standard rule 2), and state 0, rm and the data-poor states (RR-1347).
- [ ] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the component draws.
- [ ] #4 M4: every field the component shows traces to the signed field table or a page-text key; no literal in a binding.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the per-option drawing code it replaces named as deleted and the existing components named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the component is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 A move between options runs the one planner under the motion rules (turn at most 55 degrees a second, no popping), by the shorter way round, and ends on the target's rest state.
- [ ] #9 One soft pulse ring marks the changed part after a move.
- [ ] #10 The hand-off: after the closing, the picture card cross-fades once (250 ms), the bubble, chips, row and panel settle to rest, and 700 ms later the hint or circle appears; the opening turn from the loader's last frame uses the same planner.
- [ ] #11 The first-visit hint shows about 6 s, once per session, and goes on the first chip tap.
- [ ] #12 Holding a chip lights the part it adds or changes.
- [ ] #13 Place markers are not drawn (the mock's switch is off, RR-1174 (5)); recorded.
- [ ] #14 Reduce Motion: a move is a 220 ms cross-fade; the overhead changes at once; no hint or pulse motion.
- [ ] #15 Parity: frames of three option moves and the overhead move at fixed times equal the mock's headless output (hash pins).
- [ ] #16 The compare evidence at the M2 settings (including state rm) is green or ruled.
- [ ] #17 New files are in engine-port-record.json; the FE-48 lock is green.
- [ ] #18 The hint 'Change options' (key, not a literal, M:6475) shows once per session in memory, goes on the first chip tap, the first user scroll of the rail or after 6 s, never at the renovation question or when the rail is off; the circle waits 260 ms after it goes (maybeShowHint M:7067-7073, hideHint M:7074-7078).
- [ ] #19 A hold on a rail chip fires at 350 ms and the following tap does not choose; the context menu is off (holdOn M:7346-7355, HOLD_MS M:7336).
- [ ] #20 On an option change the card height, panel, content cross-fade, rail and bubble numbers change together, and the pulse, circle, hold and cost note clear (choose M:6951-6972).
- [ ] #21 Skip shows from the first frame of the loader and replaces the gear; a press ends the story and cross-fades to the closing (skip M:8344-8356, ldUi M:7991) (DECISION D2).
- [ ] #22 The closing carries the sponsor line over the button only when per-user data names a sponsor (csp=2, spAdd/spPlace M:8460-8468; RR-1287); a tap elsewhere on the closing nudges the button, not under Reduce Motion (nudgeGo M:8470); nothing taps through.
- [ ] #23 Under Reduce Motion the report opens on the landing option, a move is a 220 ms cross-fade (moveTo M:6713-6722) (subject to OPERATOR Q3).
- [ ] #24 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
- [ ] #25 The checklist stages A to F are in the plan (RR-1242).
- [ ] #26 The loader's option-4 slot is played by the one planner as the mock's planP4 does (M:7763, M:7830-7831, V10S.planLoader M:6105-6112): the House + Secondary Suite move from the loader's own state, fitted to its slot, on the loader rows card 574 holds, with a parity pin.
- [ ] #27 The loader plays in the report's picture slot (the picture card task-565 sizes) and the opening's governed camera lands on the viewer's resting model (mock lStateG, LGOV, M:7836-7856; the note of Scope-Grounder-H5 moved here from 565); test: mock `ld=1&lt=<ms>` and the app at frozen times.
- [ ] #28 the roll window for the top bubble's numbers is passed from the move plan (setBubble roll M:6655-6674).
- [ ] #29 The v13-in landing fade (M:8522-8525): when the closing ends, the category chips and the rail that task-578 hides during the loader and the closing come back with the panel; test: the chips and rail are drawn and pressable after landing, and appear at once under Reduce Motion. Owed from task-578 #10 (Design ruling I1, RR-1018).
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
Dated note 2026-12-23 (orchestrator decision RR-1357 under RR-1292 and RR-1311, on Placement-Grounder-Q9, ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/PLACEMENT-GROUNDER-Q9.txt; operator rulings RR-1352, RR-1354, RR-1355, RR-1356): the From above circle, its overhead move and the numbers on the model move to the new card ADOPT.VIEWER-2B; the hint and hold details, the option-change choreography, Skip from the first frame, the closing sponsor line and nudge, and the Reduce Motion landing are added. Undo: restore the earlier lines from the board history before this card is planned.

Dated note 2026-12-23 (Plan-Grounder-J6 on the task-574 plan review, docs/reports/reviews/task-574/GROUNDER-PLAN.md; orchestrator decision RR-1359 under RR-1311): one acceptance line added for a part task-574 hands to this card. Undo: remove the line before this card is planned.

Dated note 2026-12-23 (orchestrator, RR-1357; learnings of the task-570 and task-574 plan reviews and of RR-1352, to be met in this card's plan, each with a result line): (1) the planner reads the mock's own code for every behaviour of this card's area, including what the mock sets on every frame and not only at set-up, and cites its lines (the task-574 plan ported the wrong loader neighbours from the set-up lines); (2) the integration seat is given the whole-mock lists in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (INVENTORY-S1-shell.txt, INVENTORY-P2-option-page.txt, SCOPE-GROUNDER-V7.txt, PLACEMENT-GROUNDER-Q9.txt) and asked whether every mock behaviour of the area is built here or owned by a named later card line; (3) a list or type the plan adds to is traced to how it is built first (a list derived from the page bindings cannot be added to by hand), and every test and fixture that builds or compares a changed type is on the Files line; (4) every cache or module-level value that depends on the lot or the option is keyed by it, with a test that draws two different lots in one process; (5) each generator's write and check commands are read from its own argument code, and every file it writes is on the Files line; (6) every new test is shown red before the change for the right reason, and a guard that is green before is named a guard with no red evidence claimed; (7) when the comparison's pairing changes, the set of settings it runs changes with it, and every pair that cannot be green on this card is ruled open with the card that closes it; (8) the size carries the standard's x1.08 and is re-priced at the plan fold by the grounder, never by a split; (9) quotes for review and triage files are copied from between backticks, never across them; (10) after the fold the operator is told what is newly visible on the phone and the mock setting to compare it with.

Dated note 2026-12-23 (Scope-Grounder-S5 on the pre-plan walk of task-565 against the mock, ~/Buildo-scratch/lanes-20261223/card565/SCOPE-GROUNDER-S5-part2.txt; orchestrator decision RR-1363 under RR-1311; undo: remove this line before the card is planned): one acceptance line added.

Dated note 2026-12-23 (Scope-Grounder-S5 on the pre-plan walk of task-565 against the mock, ~/Buildo-scratch/lanes-20261223/card565/SCOPE-GROUNDER-S5-part2.txt; orchestrator decision RR-1363 under RR-1311; undo: remove this line before the card is planned): one acceptance line added.

Dated note 2026-12-23 (orchestrator; station learnings of task-570 and task-574, to be met in this card's plan and by its lane, each with a result line): (S1) before the station, the lane runs the WHOLE property-test folder and every test file that reads a file on the Files line (the plan-readers list), not only the related run of the commit hook: both station failures of task-574 and the one of task-570 were tests ruled not changed at plan time that read a changed list or engine value; (S2) the plan's reader section opens each not-changed test that reads a changed file and names the value it reads; a folder-level reason is accepted only for tests that read no changed value; the integration seat is asked to check exactly this (RR-0570); (S3) nothing is committed or written in the lane worktree while its station run is live (task-574 lost a full passing run to a commit made during it: the station answers that the worktree changed during the run); the comparison and evidence commits come before the station starts; (S4) the lane links mobile/node_modules to the full phone install (~/Buildo-wt-mcadoptgen/mobile/node_modules, which holds the web package the comparison needs) at its first step; (S5) one suite at a time: a lane that finds the suite lock held waits and retries, and the orchestrator starts no long test-stack job while a lane is within two hours of its station run; (S6) a station failure is handled by the lane without the operator: read the fail file under ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one fix the grounder rules (test-only where the code is right), re-run the listed readers, then the station again.

Dated note 2026-12-23 (PLAN-565-v2): task-565 ships rollFrame in buildFrame.ts and a roll window prop as data [0, 900]. #20 here supplies the option-change trigger (the move window, the mock's pl.roll at M:6971), and #21 here owns Skip's first frame; task-565 hides the gear while Skip shows.

Dated note 2026-12-23 (from task-565 fold, RR-1363 item 3): the opening camera (M:7836-7856) is recorded as a ruled-open comparison row owned by task-576; the option-change roll trigger (#20) drives the useReportShell rAF hook and the roll-window prop task-565 adds, and clears the cost note.

Dated note 2026-12-24 (RR-1379, the task-565 learnings; the plan carries each as a checklist line with its result): L1 the station runs only when the card is finished: every build part committed, every acceptance line shown met with its evidence, the mock comparison run on that code. L2 comparison first, station second. L3 every ruled difference is narrow from its first commit: the exact measures it covers and a bound (the tool's fails list and centreMax); no entry without a key. L4 one fold for all review findings: fix all, the separate fix check reads the fixes and its notes are folded, then ONE station run; the fix check comes before that station, not after. L5 outcome forms: a MED or higher BUG closes only by fixed:<sha> <path> or the operator's own words recorded as a decision; task: is for DEFER lines only; wontfix and pile close only LOW and NIT; an orchestrator decision is never written ruling:. A row left for a later card is closed by an acceptance line added on the board to that card, named in the M2 evidence. L6 target two station runs (one before the review, one after all fixes); a third needs a stated reason to the operator. Size: task-565 was sized 330,000 and built about 557,000 (70 percent over); size this card at registration against that growth and split then, never after the plan (RR-1238). Tool-only changes: RR-1378.
<!-- SECTION:NOTES:END -->
