---
id: TASK-56
title: 6.39 Land M-211(1) FSI wording note in the Part B commit
status: DONE
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-09T13:49:00Z'
due_date: '2026-11-26'
labels:
  - '6'
  - plan:6.39
  - plan:RUL:18
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:DN
  - comp:REN
  - comp:BYL
milestone: m-7
dependencies:
  - TASK-34
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#6/RUL:18
  - >-
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md#L562
    sha256=c9847d60ff27
documentation:
  - backlog/docs/increments/doc-8 - Increment-6-requirements.md
priority: low
type: record
project: McIncrement
ordinal: 8039
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: UNMEASURED

Plan text at the snapshot: WAITING on 6.15
planNote: 6: dependsOn 6.15 (optimize-6/decisions-6-final.json 6.39)
planNote: 6: status WAITING on 6.15 (optimize-6/decisions-6-final.json 6.39)
note: text says it lands in the Part B commit (push 6). Source row: rulings-unlanded.md row 18.
who (plan text): lane
plan source tags: RUL:18
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The ruling is copied verbatim with date and row id, prior text kept — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #2 Entered the same day — "The orchestrator writes each ruling into the row's status line the same day." (docs/specs/00-architecture/137_mcqueue.md:87)
- [ ] #3 Where it is a register row, it cites its log entry and the log check is green — "RED (exit 1) when an approved decision has no citing register row" (scripts/analysis/decision-log.mjs:16)
- [ ] #4 The handbook line is cited, or a new register row is drafted — "every V3-step or by-law decision cites" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #5 The status line of the row changes in the same commit — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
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
Dated note 2026-12-09 (task-534 RECORDS.SWEEP, lane mcrecords534; RR-0997; evidence read on the current tree; prior text kept): DONE. The work landed in 517df6c22 (push 6 Part B commit; its message reads "Spec 69a and Spec 78: the FSI wording note for the 2026-11-16 ruling"), an ancestor of the board head. Landed lines on the current tree: docs/specs/01-pipeline/69a_mcbylaw_register.md:361 "M-211(1) y approve"; docs/specs/01-pipeline/78_optimal_lot_configuration.md:857 "M-211(1) y approve".
<!-- SECTION:NOTES:END -->
