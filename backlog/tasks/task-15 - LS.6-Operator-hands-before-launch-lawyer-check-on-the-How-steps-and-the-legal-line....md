---
id: TASK-15
title: >-
  LS.6 Operator hands before launch: lawyer check on the How? steps and the
  legal line...
status: LATER
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-20T02:31:00Z'
due_date: '2026-11-26'
labels:
  - 1-2
  - plan:LS.6
  - evidence:planned
  - unverified
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:BLD
  - comp:HS
milestone: m-13
dependencies: []
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1-2/LS.6
  - >-
    ~/Buildo-scratch/lanes-20261117/gap-register/SITTING.md#L8
    sha256=a4658bbb574e
  - >-
    ~/Buildo-scratch/lanes-20261117/gap-register/SITTING.md#L7
    sha256=748ad7716964
  - .cursor/MCFRONTEND-QUEUE.md#L498 sha256=2fccb3e82d5d
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/BUILD-PASS.md#L1
    sha256=f820d870862f
documentation:
  - backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
priority: low
type: build
project: McIncrement
ordinal: 3006
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: LS.6 Operator hands before launch: lawyer check on the How? steps and the legal line (MF-58, MF-72); support inbox address set; business details

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS operator time, unmeasured

Plan text at the snapshot: operator action, not started (lane word; no source states a status)
landingPush: launch (see PUSHES.md)
slicePart: launch: compliance record
planNote: integrate: status operator action, not started (lane word; no source states a status) (LS-F: PLAN word)
who (plan text): lane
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
Dated note 2026-11-19 (M-246, prior text kept; RR-0299 · task-15 · Backlog; operator, verbatim: "C12 - is a fake email address until launch")

2026-11-25 (RR-0501, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608): moved to the last increment (launch gate) by the operator's ruling on the Increment 1-C plan.

Dated note 2026-12-19 (orchestrator, records only; RR-1018, operator, verbatim: "When you say not in this card you ned to find an existing card and add"; RR-0544, larger cards; owed row iii of task-553, RR-1192 item 3 and RR-1195; placed by the route grounder Sonnet-Route-Owed-553): the wording the lawyer is to check on the How? sheet is now fixed and built on Options 1 to 4 by task-553. The title is "Building bigger". The three steps are "You apply to the City's Committee of Adjustment for a minor variance.", "Neighbours are notified and can comment at a public hearing." and "The Committee decides. Its decision can be appealed." The note is "Approval is not guaranteed." The check of these words before launch stays on this card (the How? steps part of its title). It adds no new card and changes no other item.
<!-- SECTION:NOTES:END -->
