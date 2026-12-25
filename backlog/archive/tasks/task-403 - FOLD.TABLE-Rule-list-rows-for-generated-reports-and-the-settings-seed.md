---
id: TASK-403
title: FOLD.TABLE Rule-list rows for generated reports and the settings seed
status: DROPPED
assignee: []
created_date: '2026-11-20T16:34:00Z'
updated_date: '2026-12-25T03:44:00Z'
labels:
  - dead
milestone: m-1
dependencies: []
type: build
ordinal: 103012
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Validated before writing by a separate read-only grounder (2026-11-20; verdict relayed to the operator; it ran no tests). Operator, 2026-11-20, verbatim: "Add this as Mcfix Z tasks - and show me that it works - ensure to validate it before you build these tasks" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, entry "Operator ORDERS the McFix Z tasks"). Why: on 2026-11-20 eight lane branches were folded onto the board by a raw fast-forward merge with reviews done as messages and no GROUNDER.md; the close check (scripts/hooks/check-lane-close.mjs) runs only when a task moves to finished, so it never ran. Two paths lanes touched on 2026-11-20 match no row of scripts/analysis/rule-lists.json, so a task naming them is refused at launch: docs/reports/generated/** and scripts/seeds/logic_variables.json. Scope: one row each, naming the rule lists that govern them (the generators own specs; Spec 132 core.8 for the seed). Data only. Acceptance: resolveTask no longer refuses those paths; the table test covers both. Files: scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists.logic.test.ts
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
McFix V2 review 2026-11-20 (orchestrator recommendation, not a ruling; status not changed by hand): SUPERSEDED by V2.LIST (its rows are part 2 there). Recommend DROPPED once V2.LIST is on the board.

Dated note 2026-12-25 (M-246, prior text kept; task-403 · Backlog card · task-588 · lane mcold588; RR-0998, operator, verbatim, quoted in the ruling line): status DROPPED set before archive under RR-0998 and RR-1405, route-rs1209 section D; archived in the same lane; restore with backlog task restore task-403. The approved cleanup plan's line for this card (MCFIX-CLEANUP-PLAN-v1.md:10, the orchestrator's plan line, not a ruling): '403 and 413 (done by the definitive list, task 406)'; no card is called done here.
<!-- SECTION:NOTES:END -->
