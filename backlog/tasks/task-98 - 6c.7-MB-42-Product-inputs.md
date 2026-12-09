---
id: TASK-98
title: 6c.7 MB-42 Product inputs
status: DROPPED
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-09T13:50:00Z'
due_date: '2026-11-26'
labels:
  - 6c
  - plan:6c.7
  - plan:MB-42
  - queue-row
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:BLD
  - comp:HS
  - comp:BYL
  - R09
  - LANE-ENGINE
  - dead
milestone: m-8
dependencies:
  - TASK-97
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#6c/MB-42
  - .cursor/MCBYLAWS-QUEUE.md#L757 sha256=3ae4bcf018a2 ROW:MB-42
  - >-
    ~/Buildo-scratch/queues-20261113/MB-REVIEW-20261117.md#L115
    sha256=a65e2776fb44
  - >-
    ~/Buildo-scratch/queues-20261113/MB-MERGE-PLAN-20261117.md#L38
    sha256=e1d25ba35968
  - >-
    ~/Buildo-scratch/lanes-20261117/owner-inputs/REPORT.md#L8
    sha256=335cecf3b966
  - >-
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md#L577
    sha256=c5ee7c2a2c4f
documentation:
  - backlog/docs/increments/doc-9 - Increment-6c-requirements.md
priority: high
type: build
project: McBylaws
ordinal: 2110
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: UNMEASURED

Plan text at the snapshot: BLOCKED by 6c.6 and 6c.3 (R4); WAITING on 6.43
planNote: 6: dependsOn 6c.6 (optimize-6c/decisions-6c-final.json 6c.7)
planNote: 6: status BLOCKED by 6c.6 and 6c.3 (R4); WAITING on 6.43 (optimize-6c/decisions-6c-final.json 6c.7)
who (plan text): lane
element ids delivered: H0, C2, R+24, R+25
queue row: MB-42 (row status WAITS · since 2026-11-17 · expires when INC-6c starts · next: placed in INC-6c (the non-shadow part, with MB-42(b)); the shadow-dependent part stays after MB-38 (waits: push 6 for INC-6c; MB-38 for the shadow part)); the row stays the record (Spec 137 rule 2) and the lane edits the row and this task in the same commit (rule 3)
merged-into: task-97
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
DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card joins task-97 (Option 7 owner inputs); it is labelled dead and is no longer its own work. Its scope, acceptance lines and rulings are carried into task-97's plan at the plan stage; nothing of it is dropped without a line in that plan saying so.

Dated note 2026-12-09 (task-534 RECORDS.SWEEP, lane mcrecords534; prior text kept): DROPPED. Ruling RR-0998 (2026-12-09, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5293), operator, verbatim: "For those labelled dead - I beleive they are all dead and can be removed from teh board with limited review. They are also in milestones that have for the most part been achieved". This card carries the dead label. Its scope was joined into task-97 under RR-0744 and RR-0544 (the task-97 card: "Joined into it: task-98 (each labelled dead)"; PLAN-97-v4 carries its items under "Carried from task-98"), so the line merged-into: task-97 is added at the end of the Description; no other Description text changes.
<!-- SECTION:NOTES:END -->
