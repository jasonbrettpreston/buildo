---
id: TASK-484
title: >-
  McReport card 1: the report shell (header, summary, About this lot, option
  card frame, footer, not-yet-available states, the heart on the option)
status: LATER
assignee: []
created_date: '2026-12-01T14:40:00Z'
labels:
  - McFrontend
milestone: m-3
dependencies:
  - TASK-75
  - TASK-76
  - TASK-127
  - TASK-128
  - TASK-129
  - TASK-455
references:
  - >-
    decision:RR-0646 RR-0652 RR-0653 RR-0654 RR-0655 RR-0656 RR-0657
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
ordinal: 178210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the shared report page in Daylight B with every shell value read from its stored field: address, lot facts, the summary's Max build per option (Options 1 to 4 stored today; Option 5 shows one total, house plus garden suite, RR-0655; Options 6, 7, 8 show not yet available), the option card frame, the footer data date, option titles and position label, the confidence word, the ads slot, and the favourite heart on the option, top right corner, not on the main image (RR-0652). Costs show not yet available until the cost run (RR-0656 item 2). Joins: task-75, task-76, task-127, task-128, task-129, task-455, task-216; task-74 is built. New here, no task today: the heart's write path (MF-55 is a queue row only), the not-yet-available display rule, the field-table check.

Approach ruled by the operator (RR-0653, RR-0656, verbatim: "Build the shell of the report and then move along option to option to make it operational"; "I like this approach - take on the shell and then we move through by option"). One larger card (RR-0544); the existing tasks named below JOIN this card and their text that contradicts later rulings is corrected as they join. The card opens with a field table: value drawn -> table.column or building_type/field_id -> stored, or missing and why (RR-0646: "the report should be a schema and match to the existing database fields"). A value with no stored field shows not yet available, never a sample number. The approved design is the round 4 report mock (RR-0634 frozen; filled from dev for lot 173273 at ~/Buildo-scratch/lanes-20261201/BL-REPORTFILL/B-filled.html, FILL-REPORT.md). Draft card list and field tables (read-only drafter, not re-checked): ~/Buildo-scratch/lanes-20261201/REPORT-CARDS/CARD-LIST-draft1.md; research: RESEARCH-engine-fields.md and RESEARCH-neighbours-coa.md in the same folder. Rulings file: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every value the shell draws is read from the stored field named in the card's field table, or shows not yet available
- [ ] #2 The heart sits on the option, top right, and writes the favourite
- [ ] #3 No sample number appears on a real lot's report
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
