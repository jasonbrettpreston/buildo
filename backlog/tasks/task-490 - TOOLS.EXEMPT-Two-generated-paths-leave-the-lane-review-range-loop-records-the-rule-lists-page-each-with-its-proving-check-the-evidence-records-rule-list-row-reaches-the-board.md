---
id: TASK-490
title: >-
  TOOLS.EXEMPT Two generated paths leave the lane review range (loop records,
  the rule-lists page), each with its proving check; the evidence-records
  rule-list row reaches the board
status: LATER
assignee: []
created_date: '2026-12-02T16:51:00Z'
labels:
  - LANE-RECORDS
  - tooling
milestone: m-3
dependencies: []
priority: high
type: fix
ordinal: 3990
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TOOLS.EXEMPT: two generated paths leave the lane review range, each named with the check that proves it, and the evidence-records rule-list row reaches the board.

type: fix

Files: scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists-table.logic.test.ts

Why (operator, verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0690 "Decisions 1. yes 2. yes 3. yes 4. yes 5. yes 6. yes 7. yes 8. yes 9. yes 10. yes  - just validate that these will work" (decision 1: exempt the loop records; decision 6: exempt the generated rule-lists page). RR-0696 "3y" (this card also carries the evidence-records rule-list row of RR-0666 item 2, byte-identical to lane mcreport486 commit f5dab2670). RR-0687 "task 484 - session 15 is absurb".

What it fixes: task-486 cannot be reviewed while docs/reports/loop-records/1/round-86.json (456,271 characters, a generated loop record) is in its review range; task-484 was forced into a third review round because a board merge regenerated docs/reports/generated/rule-lists-by-kind.md after its bound round; task-484's close was refused because two red-evidence paths matched no rule-list row.

Scope (validated read-only in ~/Buildo-scratch/lanes-20261202/VALIDATION-TEN-DECISIONS-20261202.md decisions 1 and 6; planner block in ~/Buildo-scratch/lanes-20261202/OPT-LANE-PHONE-RECORDS.md, RECORDS 2):
1. scripts/analysis/rule-lists.json: the exempt list gains docs/reports/loop-records/** and docs/reports/generated/rule-lists-by-kind.md. Each gets one $comment line in the form the table test requires ("exempt <glob>: proved by <check> ..."). The loop-record line says it is proved by the loop gate's per-case fresh-run comparison (record_differs_from_run) plus the record shape, the binding hash and add-only; it must NOT say byte for byte. The page line names rule-lists.mjs page --check. The old $comment sentence saying exempt globs are always allowed by the commit hooks is corrected (it is true only for the lane and review folders).
2. The same file gains the rows[] entry loop-and-red-evidence-records with the exact text of f5dab2670 (globs docs/reports/loop-records/** and docs/reports/red-evidence/**, no lists), so that lane's fold merges identically.
3. src/tests/backlog/rule-lists-table.logic.test.ts in the same commit: the golden count 13 becomes 15; both check names are registered; the positive list gains a tracked loop record and the page; the page leaves the negative list and near-miss paths are added; one canary per new check with a planted defect.

Not in scope: any other exempt path; the fold command and the Spec 137 section (second tooling card, RR-0698); the round-numbering defect of the close check.

Order constraints the plan must state: scripts/analysis/rule-lists.json is a protected path, so the rows land in an earlier commit than the move to BUILT; the close check refuses a lane whose exempt list differs from the board's, so the work commit folds onto the board before this card's own close (the task-469, task-475 and task-477 order); a running lane whose bound review chunks hold a newly exempt path is forced into a new round, so this card's work folds only when no lane is between its review inputs and its close (task-476 holds the page in its round 1 inputs).

Size: about 10,000 characters of diff, 2 paths, one review part.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A lane review range no longer holds a path under docs/reports/loop-records/ or the generated rule-lists page; each new exempt glob names the check that proves it and that check is pinned by a canary
- [ ] #2 The rule-list row loop-and-red-evidence-records is on the board with the text of f5dab2670
- [ ] #3 No other path becomes exempt; the table test count and lists move in the same commit as the rows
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
