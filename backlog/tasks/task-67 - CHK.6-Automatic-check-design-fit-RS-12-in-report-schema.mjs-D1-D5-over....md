---
id: TASK-67
title: 'CHK.6 Automatic check: design fit (RS-12 in report-schema.mjs: D1-D5 over...'
status: DROPPED
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-22T15:04:00Z'
due_date: '2026-11-26'
labels:
  - F
  - plan:CHK.6
  - evidence:planned
  - unverified
  - dead
milestone: m-0
dependencies:
  - TASK-62
  - TASK-345
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#F/CHK.6
  - >-
    ~/Buildo-scratch/lanes-20261117/checks/repo-drafts/DESIGN.md
    sha256=462d1a2c90fa
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/checks/PANEL.md#L2
    sha256=b30b7f626bca
documentation:
  - backlog/docs/increments/doc-1 - Increment-F-requirements.md
priority: low
type: build
project: McIncrement
ordinal: 1007
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: CHK.6 Automatic check: design fit (RS-12 in report-schema.mjs: D1-D5 over report-design-elements.json, each element with a design_ref; reuses RS-9); the elements file must be filled from the designed report; draft, lands after push 6

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: MEASURED under 0.1 s on fixtures; filling the elements file is a design task GUESS 0.5 d

Plan text at the snapshot: NOT COMPLETE: moves into the repo as RS-12 of report-schema.mjs; home check in the Increment 1·A panel
slicePart: measured check
planNote: reuse: status NOT COMPLETE: moves into the repo as RS-12 of report-schema.mjs; home check in the Increment 1·A panel ((operator 2026-11-18, MORNING-DECISIONS.md:744 "Add to the named list.." and :750 "yes to re-use obviosouly, yes drop"; shape decided by the Increment 1·A panel, lanes-20261117/inc1a-review/p1))
who (plan text): lane
merged-into: task-345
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
2026-11-19 relevancy pass (R7, RR-0214): KEPT: not replaced by BL.0 (.cursor/active_task.md planNote); moves into the repo as RS-12 of report-schema.mjs (plan text).

2026-11-19 relevancy pass 2 (R9, after R8, RR-0219 and RR-0214; review r1 triaged in docs/reports/lanes/2026-11-19/BL-R9/TRIAGE.md): KEPT, waiting: RS-12 in scripts/analysis/report-schema.mjs per the plan text; no R8 deliverable builds it. Blocked on two things: push 6 (task-62), and the report-design-elements file, which must be filled from the designed report (description); no task in the eleven produces that file.

Dated note 2026-11-19 (M-246, prior text kept; RR-0303 · task-67 · Backlog; operator, verbatim: "if it needs to be produced at some point - we should do it now - if it isnt a big job")

Dated note 2026-11-19 (M-246, prior text kept; RR-0306 · task-67 · Backlog; operator, verbatim: "I would agree")

2026-11-19 (R15, task-346): stays LATER by RR-0305 and RR-0306 (decision-91); task-68 no longer depends on it; tied up from the Loose ends task (task-343).

Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1265, operator, verbatim: "we need to eliminate all tasks designed to do the same thing"; RR-1267, operator, verbatim: "2. yes"): this card is the same task as task-345 (task-345's Description: "Task-67 is joined into this card."; queue row MF-120: task-67 joined; RR-0863). MERGED into task-345. Carried: nothing; its design-fit check is built on task-345.
<!-- SECTION:NOTES:END -->
