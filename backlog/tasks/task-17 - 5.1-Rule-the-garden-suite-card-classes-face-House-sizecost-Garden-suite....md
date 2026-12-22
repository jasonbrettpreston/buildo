---
id: TASK-17
title: >-
  5.1 Rule the garden-suite card classes: face = House size+cost, Garden
  suite...
status: WAITS
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-22T15:02:00Z'
due_date: '2026-11-26'
labels:
  - '5'
  - plan:5.1
  - evidence:planned
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:DN
  - comp:REN
  - R07
  - COST
  - LANE-RECORDS
milestone: m-6
dependencies: []
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#5/5.1
  - >-
    ~/Buildo-scratch/lanes-20261117/resolve-design/RESOLVE.md#L18
    sha256=42e42199ac8f
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/5/BUILD-PASS.md#L1
    sha256=1f5e65442637
documentation:
  - backlog/docs/increments/doc-7 - Increment-5-requirements.md
priority: low
type: decision
project: McIncrement
ordinal: 7001
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: 5.1 Rule the garden-suite card classes: face = House size+cost, Garden suite size+cost, gain off the card; classes A/B/C; 11 flag texts; 4 refuse texts; title Garden suite (A1a)

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS one sitting line

Plan text at the snapshot: WAITING operator ruling
landingPush: records commit riding push 7 (6c.37)
slicePart: (3)(4)
who (plan text): lane
element ids delivered: RULING
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 One decision list to the operator, rule quoted, compliant options only, recommendation — "One decision list. Every ruling the map needs goes to the operator at once." (docs/specs/00-architecture/08_agents.md:489)
- [ ] #2 No rule found means a card with the search shown, not a decision — "If it is not in a handbook or spec, STOP" (.cursor/MCBYLAWS-QUEUE.md:226)
- [ ] #3 Scope grows only by a ruling — "scope may expand only by a ruling" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #4 Before it reaches the operator the cited lines are opened and any no-rule claim is grep-checked — "before any recommendation reaches the operator, the orchestrator opens the cited source lines itself" (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)
- [ ] #5 The answer is recorded verbatim — "Operator, 2026-11-14, verbatim" (docs/specs/00-architecture/137_mcqueue.md:18)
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
Dated note 2026-12-08 (RR-0937; grounder Sonnet-Rule-COSTSET, ~/Buildo-scratch/queues-20261113/grounder-costset-1208.txt.last): the cost face is answered: House: Cost to Build and Garden suite: Cost to Build, as the approved draft v3 of 2026-11-30 draws them. The classes and the flag and refuse texts remain open.

Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1269, operator, verbatim: "4. yes", read as list B item 4 (close task-17 once his signed field table shows the garden-suite card's face) and confirmed by RR-1270, operator, verbatim: "1-4 yes"): this card closes, status DONE, when the operator's signed field table is recorded: the latest mock field table whose sha256 his sign-off ruling names. Until then it stays WAITS. task-134 depends on it.
<!-- SECTION:NOTES:END -->
