---
id: TASK-189
title: >-
  CO.S123 S1 detached, S2 houseplex 2-4, S3 house with secondary suite: CoA rows
  per...
status: DROPPED
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-09T16:33:00Z'
due_date: '2026-11-26'
labels:
  - '1'
  - plan:CO.S123
  - evidence:planned
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:MCP
  - comp:DDV
  - comp:FIT
  - comp:BLD
  - comp:HS
  - R04
  - LANE-ENGINE
  - dead
milestone: m-3
dependencies:
  - TASK-188
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1/CO.S123
  - >-
    docs/specs/01-pipeline/78_optimal_lot_configuration.md#L1226
    sha256=3d28fb3827ab
  - >-
    docs/specs/01-pipeline/78_optimal_lot_configuration.md#L1227
    sha256=e3b0c44298fc
  - >-
    docs/specs/01-pipeline/78_optimal_lot_configuration.md#L1228
    sha256=9bbf2dbcb04d
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/coa/BUILD-PASS.md#L1
    sha256=d135bbb42913
documentation:
  - backlog/docs/increments/doc-4 - Increment-1-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 2040
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: CO.S123 S1 detached, S2 houseplex 2-4, S3 house with secondary suite: CoA rows per form in one table (D single, H multiplex, 2 single_suite never borrowed): coa_factor NULL, CoA size and increment NULL, coa_status = not_evaluated:coa_factor_unfitted:<form> with that scenario's own form word; McProof key lines per scenario on the golden-25 cases. Replaces SL-COA-S123

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 0.5 day

Plan text at the snapshot: WAITING CO.2
landingPush: push 9a
slicePart: SLICE (7); SUPPORT S3
who (plan text): lane
element ids delivered: B12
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
DATED NOTE 2026-12-02 (board record by the orchestrator; RR-0667 DEFAULTS APPROVED, task-487 dated note on Joins): this card does NOT join task-487; it stays with task-188 as the engine card.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card joins task-188 (the Committee of Adjustment answer per option (the rest of task-124 is named beside it)); it is labelled dead and is no longer its own work. Its scope, acceptance lines and rulings are carried into task-188's plan at the plan stage; nothing of it is dropped without a line in that plan saying so.

Dated note 2026-12-09 (orchestrator; operator RR-1019, verbatim: yes drop the dead engine cards - if they are dead; grounder route ruling ~/Buildo-scratch/lanes-20261209/route-engq.txt parts 1 and 5): checked dead (the dead label and the retiring ruling are on this card); status moved to DROPPED. No lane held this card.
<!-- SECTION:NOTES:END -->
