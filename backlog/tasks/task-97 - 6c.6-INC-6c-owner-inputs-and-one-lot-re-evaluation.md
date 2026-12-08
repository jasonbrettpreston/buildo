---
id: TASK-97
title: 6c.6 INC-6c owner inputs and one-lot re-evaluation
status: WAITS
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-08T17:57:00Z'
due_date: '2026-11-26'
labels:
  - 6c
  - plan:6c.6
  - plan:INC-6c
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:MCP
  - comp:DDV
  - comp:FIT
  - comp:BLD
  - comp:HS
  - R09
  - LANE-ENGINE
  - PLAN-WRITTEN-NOT-REVIEWED
milestone: m-8
dependencies:
  - TASK-62
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#6c/INC-6c
  - >-
    ~/Buildo-scratch/lanes-20261117/ground-audit/REPORT.md#L58
    sha256=4128f2dc319d
  - >-
    ~/Buildo-scratch/lanes-20261117/owner-inputs/REPORT.md#L8
    sha256=335cecf3b966
  - >-
    ~/Buildo-scratch/lanes-20261117/owner-inputs/REPORT.md#L9
    sha256=7e9c3d23cf65
  - >-
    ~/Buildo-scratch/lanes-20261117/owner-inputs/REPORT.md#L10
    sha256=a2ea3a9f6e8e
documentation:
  - backlog/docs/increments/doc-9 - Increment-6c-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 2070
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: UNMEASURED

Plan text at the snapshot: WAITING on 6.43; the McProof key can start in scratch now
planNote: 6: dependsOn 6.43 (optimize-6c/decisions-6c-final.json 6c.6)
planNote: 6: status WAITING on 6.43; the McProof key can start in scratch now (optimize-6c/decisions-6c-final.json 6c.6)
note: D7-5 point: the 6c DB job (J6) is read as "after push 6", not "after the inc-6 recapture", unless its one-lot run needs current rows (then it waits for J9). Needs the INC-6c R1/R2/R4 ruling.
who (plan text): lane
element ids delivered: H0, C2
plan source tags: ROW:INC-6c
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
DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card is now the one card for Option 7 owner inputs. Joined into it: task-98 (each labelled dead). Source of the merge: ~/Buildo-scratch/lanes-20261202/OPT-LANE-ENGINE.md section 7, from line 339 (not yet plan reviewed). The planner reads the joined cards whole and carries their scope, acceptance lines and rulings; the Files line, the measured size and the conflict check against running lanes are set at the plan stage. No OPT label until the plan review passes (RR-0695).

Dated note 2026-12-08 (orchestrator, not a ruling): PLAN-97-v2 is written and re-pointed to board head 4bf47d38c (~/Buildo-scratch/lanes-20261208/planners/PLAN-97-v2.md; card setup items and owed notes in planner-97-v2-tail.txt beside it). Not yet on the card and not yet reviewed. The planner's launch condition: task-519 is folded first, because task-519 (RUNNING, lane mcreport519) changes read-stored.ts and project.ts, which this plan cites and edits (Spec 137 section 7.6 trap 4). The plan review runs when task-519 has folded, and the launch follows in the same sitting. Operator questions: none.
<!-- SECTION:NOTES:END -->
