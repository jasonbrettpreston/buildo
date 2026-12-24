---
id: TASK-581
title: >-
  McAdopt card: saving and tracking as the mock does it: concept heart, heart
  rules, the Tracked Lots row with the saved option and concept, returning open
  (ADOPT.SAVE; RR-1286, RR-1294, RR-1298)
status: LATER
assignee: []
created_date: '2026-12-23T15:43:00Z'
updated_date: '2026-12-24T13:41:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-567
  - TASK-568
priority: high
type: build
ordinal: 252210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: saving and tracking as the mock does it: the concept heart, the heart rules, the Tracked Lots row with the saved option and concept picture, and the returning open (ADOPT.SAVE; RR-1286, RR-1294, RR-1298)

This card is ADOPT.SAVE, added to the McAdopt cards of the phone report adoption by the operator rulings RR-1352, RR-1354 and RR-1357 (card set: orchestrator decision RR-1357, Placement-Grounder-Q9), so that every behaviour of the approved mock sits on exactly one card.

Why: RR-1294 and RR-1298 are on notes only; the heart lines were split across 567 and 568.

Ruling: RR-1294: "if the user selects a heart for a 3D concepts but not the lot or the option - it is assumed that both are checked as well."; RR-1286: "(2) The heart for the 3D concepts should only appear in the swipe up version".

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock v34, pinned by sha at this card's plan; the mock's own code is the guide for the port, adapted to the phone and never pasted (RR-1354, RR-1278).

Size: R 135k, D 10k, G 5k, F 44k: expected about 253,000, high about 307,000, stop 310,000. Sized at registration, RR-1238; RR-1270 item 1.

Order (Placement-Grounder-Q9, orchestrator decision RR-1357): 574, 565, ADOPT.NAV, 575, 576, ADOPT.VIEWER-2B, 566, ADOPT.OPTPAGE, 567, 568, ADOPT.SHEETS, 577, 537, ADOPT.SAVE, then the switch-on cards. The cards share ReportBinding.tsx, ReportPageHost.tsx and reportPage.ts, so they run one after another, and each is planned only after the one before it folds.

Ids claimed in the ledger: MF-168, round-311. FE ids are claimed at plan time.

Source: the whole-mock inventories and the placement text in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (INVENTORY-S1-shell.txt, INVENTORY-P2-option-page.txt, SCOPE-GROUNDER-V7.txt, PLACEMENT-GROUNDER-Q9.txt); every planner and every integration seat is given them (RR-1357).

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).

Known failure points: the plan goes stale after the previous fold, so every cite is re-read on the folded tree (trap 4). A removed pin is re-pinned with its prior value kept in a dated comment. The first step runs node scripts/analysis/report-schema.mjs --check green. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies; the switch subset's evidence from ADOPT.COMPARE for every option is regenerated at the current page-table sha and green, each failed pair fixed or ruled; the evidence is generated at the six-lot subset and the viewer settings: storeys 1 (paired to 2), 2 and 3 with 4 by server and headless-engine frames, lot i and c, lane 0 and 1, phone height s, m and l, width 390 and 360, text 100 and 130 (200 cut text accepted, standard rule 2), and state 0, rm and the data-poor states (RR-1347).
- [ ] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the saving rules touches.
- [ ] #4 M4: every field the saving rules shows traces to the signed field table or a page-text key; no literal in a binding.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the per-option drawing code it replaces named as deleted and the existing components named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the saving rules is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 A concept heart press saves that concept, clears other options' saved concept, hearts the option and tracks the lot; turning the option heart off clears the saved concept (V34SV.toggle, optOff M:9225-9236); the heart shows swiped up only and in the builder's top bubble, in step, never on the resting concepts, never meeting the Build chip; pressed fill takes the report brand colour (RR-1303, RR-1304).
- [ ] #9 The server write: the concept PATCH on an untracked lot tracks the lot, stores its record and writes the option and concept in one request (G1 of task-568's note); useConceptHeart draws on an untracked lot and refreshes tracked state (G2); a refused press leaves no tracked lot.
- [ ] #10 The Tracked Lots row shows the saved option and a small signed picture of the saved concept (RR-1298); this needs the next Small Pages round to draw frame 14 first.
- [ ] #11 Returning open: opened from Tracked Lots the report opens on the saved option with the saved concept first and no loader; the lot heart and the option heart are filled; a lot with nothing saved opens on option 1; tests ret=n, ret=a and ret=1 (V31SC M:9161-9170, start M:10192).
- [ ] #12 The option heart simply fills, no toast and no Undo (M:7015, RR-1185); the lot heart's Tracked toast with Undo is 565's.
- [ ] #13 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
- [ ] #14 The checklist stages A to F are in the plan (RR-1242).
- [ ] #15 The lot heart's untrack and the Tracked toast are task-565's; this card does not redo them (M:7017, 7014).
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
Dated note 2026-12-23 (orchestrator, RR-1357; learnings of the task-570 and task-574 plan reviews and of RR-1352, to be met in this card's plan, each with a result line): (1) the planner reads the mock's own code for every behaviour of this card's area, including what the mock sets on every frame and not only at set-up, and cites its lines (the task-574 plan ported the wrong loader neighbours from the set-up lines); (2) the integration seat is given the whole-mock lists in ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/ (INVENTORY-S1-shell.txt, INVENTORY-P2-option-page.txt, SCOPE-GROUNDER-V7.txt, PLACEMENT-GROUNDER-Q9.txt) and asked whether every mock behaviour of the area is built here or owned by a named later card line; (3) a list or type the plan adds to is traced to how it is built first (a list derived from the page bindings cannot be added to by hand), and every test and fixture that builds or compares a changed type is on the Files line; (4) every cache or module-level value that depends on the lot or the option is keyed by it, with a test that draws two different lots in one process; (5) each generator's write and check commands are read from its own argument code, and every file it writes is on the Files line; (6) every new test is shown red before the change for the right reason, and a guard that is green before is named a guard with no red evidence claimed; (7) when the comparison's pairing changes, the set of settings it runs changes with it, and every pair that cannot be green on this card is ruled open with the card that closes it; (8) the size carries the standard's x1.08 and is re-priced at the plan fold by the grounder, never by a split; (9) quotes for review and triage files are copied from between backticks, never across them; (10) after the fold the operator is told what is newly visible on the phone and the mock setting to compare it with.

Dated note 2026-12-23 (Scope-Grounder-S5 on the pre-plan walk of task-565 against the mock, ~/Buildo-scratch/lanes-20261223/card565/SCOPE-GROUNDER-S5-part2.txt; orchestrator decision RR-1363 under RR-1311; undo: remove this line before the card is planned): one acceptance line added.

Dated note 2026-12-23 (orchestrator; station learnings of task-570 and task-574, to be met in this card's plan and by its lane, each with a result line): (S1) before the station, the lane runs the WHOLE property-test folder and every test file that reads a file on the Files line (the plan-readers list), not only the related run of the commit hook: both station failures of task-574 and the one of task-570 were tests ruled not changed at plan time that read a changed list or engine value; (S2) the plan's reader section opens each not-changed test that reads a changed file and names the value it reads; a folder-level reason is accepted only for tests that read no changed value; the integration seat is asked to check exactly this (RR-0570); (S3) nothing is committed or written in the lane worktree while its station run is live (task-574 lost a full passing run to a commit made during it: the station answers that the worktree changed during the run); the comparison and evidence commits come before the station starts; (S4) the lane links mobile/node_modules to the full phone install (~/Buildo-wt-mcadoptgen/mobile/node_modules, which holds the web package the comparison needs) at its first step; (S5) one suite at a time: a lane that finds the suite lock held waits and retries, and the orchestrator starts no long test-stack job while a lane is within two hours of its station run; (S6) a station failure is handled by the lane without the operator: read the fail file under ~/Buildo-scratch/push-station/fail/, send the cause to a grounder, make the one fix the grounder rules (test-only where the code is right), re-run the listed readers, then the station again.

Dated note 2026-12-23 (from task-565 fold): the bubble option heart is drawn by task-565 on a tracked lot only, with its own testID and keys, onPress null and a disabled state, spoken shell.heart.save_named or saved_named with {name}; task-581 wires the press.

Dated note 2026-12-24 (RR-1379, the task-565 learnings; the plan carries each as a checklist line with its result): L1 the station runs only when the card is finished: every build part committed, every acceptance line shown met with its evidence, the mock comparison run on that code. L2 comparison first, station second. L3 every ruled difference is narrow from its first commit: the exact measures it covers and a bound (the tool's fails list and centreMax); no entry without a key. L4 one fold for all review findings: fix all, the separate fix check reads the fixes and its notes are folded, then ONE station run; the fix check comes before that station, not after. L5 outcome forms: a MED or higher BUG closes only by fixed:<sha> <path> or the operator's own words recorded as a decision; task: is for DEFER lines only; wontfix and pile close only LOW and NIT; an orchestrator decision is never written ruling:. A row left for a later card is closed by an acceptance line added on the board to that card, named in the M2 evidence. L6 target two station runs (one before the review, one after all fixes); a third needs a stated reason to the operator. Size: task-565 was sized 330,000 and built about 557,000 (70 percent over); size this card at registration against that growth and split then, never after the plan (RR-1238). Tool-only changes: RR-1378.
<!-- SECTION:NOTES:END -->
