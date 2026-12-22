---
id: TASK-216
title: >-
  LINK.MF-61 Link to MF-61 (serve offers into reports: ad slots D1, D2): sole
  deliverer...
status: LATER
assignee:
  - '@lane-E'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-22T19:33:00Z'
due_date: '2026-11-26'
labels:
  - '1'
  - plan:LINK.MF-61
  - unverified
  - dead
milestone: m-3
dependencies:
  - TASK-123
  - TASK-215
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1/LINK.MF-61
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/gaps/MFQ.md#L458
    sha256=181b70a514fd
documentation:
  - backlog/docs/increments/doc-4 - Increment-1-requirements.md
priority: low
type: build
project: McIncrement
ordinal: 4019
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: LINK.MF-61 Link to MF-61 (serve offers into reports: ad slots D1, D2): sole deliverer of the two ad elements; MF-20 (the contract) is DONE; waits the MF-40 DB job after MB-86

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 0.5 day to land the row (the row's own build is tracked in the queue)

Plan text at the snapshot: PLANNED (approved: S1/S2/Q-H4 a, 2026-11-18)
landingPush: launch (with the public route)
slicePart: (3) page section and binding (link to a queue row the plan did not carry)
planNote: holistic-r1: status PLANNED (approved: S1/S2/Q-H4 a, 2026-11-18) (operator answers 2026-11-18 on the answer page (MORNING-DECISIONS.md, "Operator answers saved on the answer page": Q-H1 a, Q-H2 a, Q-H3 a, Q-H4 a, Q-H5 a, S1 a, S2 a))
who (plan text): McFrontend lane (E); the queue row stays the home of the work, this item only lets the plan schedule and prove it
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
Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1286 item 5, operator, verbatim: "(5) Can we add up to 3  more Ad slots beneath the one with today on each option - ideally - we have a land survey, validate plans/design architect, developer/contractor and a real estate agent. I just want to ability to add these - switch on and off."; RR-1287, operator, verbatim: "The linked accounts is not report adoption - agreed - when the ad slots are declared in the standard element set, each slot's sponsor should come from data per user, not per option."; RR-1018; RR-0544): task-560 (ADOPT.GEN-1) declares up to four ad positions on each option, each switched on or off and each with a kind, and task-569 (ADOPT.STORED) adds their slot vocabulary; neither serves an offer. This card stays the serving card. After task-560 folds, its dead label comes off and it is rescoped to: serve each declared ad position its sponsor per user, filled at request time after the record read, and rework the admin scenario_card targeting. It waits on a later product decision of what per-user data names a sponsor (RR-1287). It covers no linked accounts: no agent accounts, codes or billing. Status and labels are unchanged now, because the dead-example test in src/tests/surfaces/report-page.logic.test.ts reads this card until task-560 points it at a made-up card.

Dated note 2026-12-22 (plan grounder of task-560, MF-148): From task-560: the owed row ad_o2 D1 names this card in its why text only (TG3 and report-schema.logic :352 refuse a dead owner in the Task cell). On rescope move the name into the Task cell with the board edit, the :352 regex edit and PINNED_OWNERS 7. The per-user targeting key must be a declared database key (FE-22). Add an admin notice that scenario_card targeting does not serve until serving exists.
<!-- SECTION:NOTES:END -->
