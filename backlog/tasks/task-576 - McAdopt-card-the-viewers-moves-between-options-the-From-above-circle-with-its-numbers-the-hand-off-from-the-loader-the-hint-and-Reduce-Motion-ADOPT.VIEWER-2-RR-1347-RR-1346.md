---
id: TASK-576
title: >-
  McAdopt card: the viewer's moves between options, the From above circle with
  its numbers, the hand-off from the loader, the hint and Reduce Motion
  (ADOPT.VIEWER-2; RR-1347, RR-1346)
status: LATER
assignee: []
created_date: '2026-12-23T14:50:00Z'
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

Size: R 137k (about 74k mock x 1.5 = 111k, wiring 12k, compare 14k), D 8k, G 5k, F 44k. Expected about 254,000; high about 309,000; stop 325,000. Sized at registration, RR-1238; RR-1270 item 1.

Order (RR-1348): A (ADOPT.LOTSET), task-565, B (ADOPT.VIEWER-1), task-566, C (ADOPT.VIEWER-2), task-567, task-568, D (ADOPT.VIEWER-3), task-537. Cards 565 to 568 and B and C share ReportBinding.tsx and ReportPageHost.tsx, so they run one after another, and each is planned only after the one before it folds.

Ids claimed in the ledger: MF-163, round-306. FE ids are claimed at plan time.

Draft paths, which the planner confirms (no Files line is written at registration): mobile/src/lib/scenePlan.ts (new: planner, overhead), mobile/src/lib/buildFrame.ts, mobile/src/components/surfaces/ReportModel.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/constants/buildAnimation.ts, the page-text keys, mobile/__tests__/ (parity and behaviour), mobile/src/constants/engine-port-record.json.

Source: the scope grounder texts ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/SCOPE-GROUNDER-V7.txt (the 38 viewer behaviours W1 to W38 and their card lines), SCOPE-GROUNDER-K4.txt and COMPONENT-CHECK.txt in the same folder.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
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
- [ ] #10 The From above circle sits at the bottom right of the card, rises in after rest (not at ren-0, not while moving or while the hint shows), draws the option from above, and its press state and label change (page-text keys).
- [ ] #11 A press runs the overhead move in (tilt 90, about 1.6 s) and back (about 2.6 s); a press during the move turns it round; choosing another option while overhead returns the camera and then plays the move.
- [ ] #12 The numbers on the model are exactly the From above labels from the server rows, in the chosen unit, upright, and never overlap one another, the bubble, the mark or the circle.
- [ ] #13 The overhead frame is 43 against 37 deep with a lane, and the corner plate pivot is used on a corner lot.
- [ ] #14 The hand-off: after the closing, the picture card cross-fades once (250 ms), the bubble, chips, row and panel settle to rest, and 700 ms later the hint or circle appears; the opening turn from the loader's last frame uses the same planner.
- [ ] #15 The first-visit hint shows about 6 s, once per session, and goes on the first chip tap.
- [ ] #16 Holding a chip lights the part it adds or changes.
- [ ] #17 Place markers are not drawn (the mock's switch is off, RR-1174 (5)); recorded.
- [ ] #18 Swiped up, the circle and numbers are hidden, and they return at rest.
- [ ] #19 Reduce Motion: a move is a 220 ms cross-fade; the overhead changes at once; no hint or pulse motion.
- [ ] #20 Parity: frames of three option moves and the overhead move at fixed times equal the mock's headless output (hash pins).
- [ ] #21 The compare evidence at the M2 settings (including state rm) is green or ruled.
- [ ] #22 New files are in engine-port-record.json; the FE-48 lock is green.
- [ ] #23 The checklist stages A to F are in the plan (RR-1242).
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
