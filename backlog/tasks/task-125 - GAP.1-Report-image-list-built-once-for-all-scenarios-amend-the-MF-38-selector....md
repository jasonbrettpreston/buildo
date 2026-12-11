---
id: TASK-125
title: >-
  GAP.1 Report image list, built once for all scenarios: amend the MF-38
  selector...
status: DROPPED
assignee:
  - '@lane-E'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-11T14:16:00Z'
due_date: '2026-11-26'
labels:
  - '1'
  - plan:GAP.1
  - evidence:planned
  - unverified
  - dead
milestone: m-3
dependencies:
  - TASK-123
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1/GAP.1
  - >-
    ~/Buildo-scratch/mcfrontend/phase1/open-questions.md#L1149
    sha256=ca7c9f2ba669
  - ~/Buildo-scratch/lanes-20261117/inc-plan/gaps/MBQ.md#L89 sha256=231be0ea41ef
documentation:
  - backlog/docs/increments/doc-4 - Increment-1-requirements.md
priority: low
type: build
project: McIncrement
ordinal: 4009
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: GAP.1 Report image list, built once for all scenarios: amend the MF-38 selector (storeys/corner/frontage) to the R-IMG2 lot flags (corner, irregular, through; standard first, variant next, fallback standard); fixed side image per scenario; summary photo = the main image smaller; one scenario photo declared on every card including the renovation cards; shows nothing until files exist

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 1 day (no source figure; size at the build pass)

Plan text at the snapshot: PLANNED
landingPush: push 12 (L.11) with 1.3 / MB-44 F; no DB write
slicePart: (3) page section and binding
who (plan text): McFrontend lane (E); amends MF-38 (DONE) by dated note; no MF row covers the selector change
element ids delivered: SUM, PIC, GAL, VIEW-S, B4, RR.1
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
Dated note 2026-12-11 (orchestrator; prior text kept): DROPPED. Ruling RR-1088 (2026-12-11, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Please close or label dead the tasks that are no longer relevent"; and RR-0998, operator, verbatim: "For those labelled dead - I beleive they are all dead and can be removed from teh board with limited review." This card's work was done elsewhere: the picture store and the rule that picks a picture by task-502, the frame and the main pictures by task-485, whose card records the join ("task-125 is joined: its selector half is task-502's work plus the frame here"). merged-into: task-502, task-485. Not checked: whether any card covers picking by the irregular-lot or through-lot flags; no designed element asks for it today.
<!-- SECTION:NOTES:END -->
