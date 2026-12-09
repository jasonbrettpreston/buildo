---
id: TASK-33
title: '6.16 UNCHANGED while D7 runs (caveat: lots 07bc0ba7b615, rows 70bcf4259d2d,...'
status: DONE
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-09T13:49:00Z'
due_date: '2026-11-26'
labels:
  - '6'
  - plan:6.16
  - plan:OPTA:d7-record-caveat
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:BLD
  - comp:HS
  - comp:DN
milestone: m-7
dependencies:
  - TASK-31
references:
  - >-
    docs/reports/plan-import/raw/2026-11-19/sequence.json#6/OPTA:d7-record-caveat
  - >-
    ~/Buildo-scratch/mcbylaws/inc6/recap/READY-OPTA-20261117.md#L56
    sha256=64ab2b9d4a60
  - ~/Buildo-scratch/inc6-guard/RULES.md#L8 sha256=cb54de861a9b
  - >-
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md#L553
    sha256=f619b2202bf3
documentation:
  - backlog/docs/increments/doc-8 - Increment-6-requirements.md
priority: low
type: record
project: McIncrement
ordinal: 8016
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: 6.16 UNCHANGED while D7 runs (caveat: lots 07bc0ba7b615, rows 70bcf4259d2d, READY-OPTA-20261117.md:57). ONLY IF 6.13a happens and the operator corrects ruling 2: rows carry the lot pair 07bc0ba7b615 and the caveat and Part B message are fixed to match

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: UNMEASURED

Plan text at the snapshot: WAITING on 6.13
planNote: 6: status WAITING on 6.13 (optimize-6/decisions-6-final.json 6.16)
planNote: 6: title UNCHANGED while D7 runs (caveat: lots 07bc0ba7b615, rows 70bcf4259d2d, READY-OPTA-20261117.md:57). ONLY IF 6.13a happens and the operator corrects ruling 2: rows carry the lot pair 07bc0ba7b615 and the caveat and Part B message are fixed to match (RECOVER.md section 3b; first commit message draft still reads rows 70bcf4259d2d (push6-review/MSG-C1-proposed.txt:8))
who (plan text): lane
plan source tags: ROW:OPTA:d7-record-caveat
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
Dated note 2026-12-09 (task-534 RECORDS.SWEEP, lane mcrecords534; RR-0997; evidence read on the current tree; prior text kept): DONE. The work landed in 517df6c22 (push 6 Part B commit; its message carries the caveat: "the Layer 3 rows carry the lots' Layer 2 night stamp 07bc0ba7b615") and a8ce7ad79 (push 6 records commit, the queue row), an ancestor of the board head. Landed line on the current tree: .cursor/MCBYLAWS-QUEUE.md:1364 "stamp label-only: lots keep 07bc0ba7b615, rows end on 70bcf4259d2d; the D7 record states the caveat".
<!-- SECTION:NOTES:END -->
