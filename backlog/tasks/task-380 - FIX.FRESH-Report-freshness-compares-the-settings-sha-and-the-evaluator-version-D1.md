---
id: TASK-380
title: >-
  FIX.FRESH Report freshness compares the settings sha and the evaluator version
  (D1)
status: DROPPED
assignee: []
created_date: '2026-11-20T15:08:00Z'
updated_date: '2026-12-22T15:04:00Z'
labels:
  - McFix
  - McFix A
  - dead
milestone: m-13
dependencies: []
type: fix
ordinal: 80012
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Plan section A. Confirmed defect D1 (docs/reports/lanes/2026-11-20/BL-GROUND/VERDICTS-SUMMARY.md): freshnessOf compares table_version, catalogue_sha, switchboard_sha only. WAITS on the operator option (a), (b) or (c) in ~/Buildo-scratch/lanes-20261119/inc1b/fixproj/D1-OPERATOR-DRAFT.md. Operator 2026-11-20 (verbatim): "1. yes. add the tasks to incr 1b and remove the ones we dont need 2. fold ... d. just add the review enforcement not the others. e. fine". Plan: ~/Buildo-scratch/lanes-20261119/inc1b/enforce/PLAN-3-ONE-PLAN.md; reviewer evidence in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md entries of 2026-11-20 (plan grounder; page-runner measurement; page-by-page schema check). Each gate or scan: a committed planted-defect test, red first through the real hooks; a separate agent attacks it, results reported as refused or STILL OPEN. Lens set with the rule lists whole and the rulings pasted; grounder launched by the orchestrator, never the lane. Files: src/lib/report-projection/project.ts, src/lib/report-projection/read-stored.ts
merged-into: task-265
<!-- SECTION:DESCRIPTION:END -->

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
Operator ruling 2026-11-20, verbatim: "1 a 2 b 3 a 4 a 5 c 6 accept" (the six decisions; ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md entry "Operator RULES on the six decisions"). D1 RULED (c): leave the freshness compare until stored records exist; this task WAITS on the storage record write (ST.P1). Option (b) is not ruled.

Retro review by a separate grounder 2026-11-20 (task-405; file ~/Buildo-scratch/lanes-20261119/inc1b/retro/BL-FIXPROJ/RETRO-372-373.md), code as on the board: D1 is confirmed still open on the board (project.ts:185-187). The earlier stop reason ('no existing source') is contested: report-compute.ts:84 already calls resolveConfig and the maxbld core derives settings_sha. A grounder recommendation on the D1 option is owed before launch; UNVERIFIED whether evaluator_version is recoverable from stored rows.

2026-12-01 (RR-0660 item 3, operator verbatim: yes, to: move it out of 1-B to the launch milestone, where its dependency sits). Milestone m-1 to m-13.

Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1265, operator, verbatim: "we need to eliminate all tasks designed to do the same thing"; RR-1267, operator, verbatim: "2. yes"): this card is the same task as task-265 (src/lib/report-projection/project.ts:19, ST.P1, task-265: the customer read takes the record table and compares the record's whole stamp, settings sha and evaluator version included, which is this card's D1). MERGED into task-265. Carried: nothing; task-272, the on-read guard, stays its own card.
<!-- SECTION:NOTES:END -->
