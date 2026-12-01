---
id: TASK-487
title: 'McReport card 4: CoA answer and the neighbours'' project cards, per option'
status: LATER
assignee: []
created_date: '2026-12-01T14:40:00Z'
updated_date: '2026-12-01T14:54:00Z'
labels:
  - McFrontend
milestone: m-3
dependencies:
  - TASK-218
  - TASK-219
references:
  - >-
    decision:RR-0646 RR-0652 RR-0653 RR-0654 RR-0655 RR-0656 RR-0657
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
type: build
ordinal: 181210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the build-bigger CoA answer and Did the neighbours build bigger, per option (Spec 126 items 9, 12, 13; operator 2026-11-11), with real project cards. A query takes one lot and one option and returns the decided CoA applications within that option's reach; the counts come from the same rows as the cards. Ruled: decided applications only (RR-0655 item 1); the variance asked and allowed line is shown when a notice variance is stored and left off when not (RR-0655 item 2); the floor-area line is shown only when a City permit is linked (RR-0657); the reaches 400, 400, 750 and 1,000 m are a starting point, not final (RR-0654); a one-lot pilot goes ahead before MB-94 e (RR-0654); Option 7 gets the same approach, scoped to applications that expand the envelope (RR-0656 item 3). The reach settings are a DB job (operator's typed GO). Joins: task-188, task-189, task-124, task-218, task-219 (the card rows fold into 219), task-263.

Approach ruled by the operator (RR-0653, RR-0656, verbatim: "Build the shell of the report and then move along option to option to make it operational"; "I like this approach - take on the shell and then we move through by option"). One larger card (RR-0544); the existing tasks named below JOIN this card and their text that contradicts later rulings is corrected as they join. The card opens with a field table: value drawn -> table.column or building_type/field_id -> stored, or missing and why (RR-0646: "the report should be a schema and match to the existing database fields"). A value with no stored field shows not yet available, never a sample number. The approved design is the round 4 report mock (RR-0634 frozen; filled from dev for lot 173273 at ~/Buildo-scratch/lanes-20261201/BL-REPORTFILL/B-filled.html, FILL-REPORT.md). Draft card list and field tables (read-only drafter, not re-checked): ~/Buildo-scratch/lanes-20261201/REPORT-CARDS/CARD-LIST-draft1.md; research: RESEARCH-engine-fields.md and RESEARCH-neighbours-coa.md in the same folder. Rulings file: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 For one lot and one option the page shows decided applications within the reach, and the summary counts equal the cards
- [ ] #2 A line with no stored source is left off, never estimated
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
