---
id: TASK-413
title: GOLDEN.EXEMPT generated golden before-images are exempt from review material
status: DROPPED
assignee: []
created_date: '2026-11-20T23:40:00Z'
updated_date: '2026-12-25T03:44:00Z'
labels:
  - dead
milestone: m-1
dependencies:
  - TASK-410
type: build
ordinal: 113012
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Card opened 2026-11-20 by the orchestrator from the plan of task-399 (section 9), Spec 137 rule 2. Operator approved the item (RR-0336, item 2 of the list put to him: exempt the 36 generated golden before-images). Covers the task-410 findings plan-error-paths#6 and plan-plan-review-deepseek#4 (a single file over the review bound; grounder file docs/reports/lanes/2026-11-20/BL-V2WHOLE/GROUNDER.md). Scope: exempt globs in the table, with its test. Not started; plan and panel before launch. Files: scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists-table.logic.test.ts
ruling: 'For those labelled dead - I beleive they are all dead and can be removed from teh board with limited review' (operator, RR-0998, 2026-12-09, MORNING-DECISIONS.md:5293); 'yes' (operator, RR-1405, 2026-12-24, MORNING-DECISIONS.md:7619, to 'Do you want me to add the archive of the safe dead cards to that records card, after a reader check?').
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
Dated note 2026-12-25 (M-246, prior text kept; task-413 · Backlog card · task-588 · lane mcold588; RR-0998, operator, verbatim, quoted in the ruling line): status DROPPED set before archive under RR-0998 and RR-1405, route-rs1209 section D; archived in the same lane; restore with backlog task restore task-413. The approved cleanup plan's line for this card (MCFIX-CLEANUP-PLAN-v1.md:10, the orchestrator's plan line, not a ruling): '403 and 413 (done by the definitive list, task 406)'; no card is called done here.
<!-- SECTION:NOTES:END -->
