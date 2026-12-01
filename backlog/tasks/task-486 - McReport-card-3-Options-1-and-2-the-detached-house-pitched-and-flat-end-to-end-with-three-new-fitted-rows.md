---
id: TASK-486
title: >-
  McReport card 3: Options 1 and 2, the detached house (pitched and flat), end
  to end with three new fitted rows
status: LATER
assignee: []
created_date: '2026-12-01T14:40:00Z'
updated_date: '2026-12-01T14:54:00Z'
labels:
  - McFrontend
milestone: m-3
dependencies: []
references:
  - >-
    decision:RR-0646 RR-0652 RR-0653 RR-0654 RR-0655 RR-0656 RR-0657
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
type: build
ordinal: 180210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: Options 1 and 2 on one card (RR-0656 item 1): sizes, From above, From the side, the size sheet and See details read stored rows. From above and From the side describe the FITTED house, not by-law maximums (Spec 78 fitted-house definition; RR-0619, RR-0652 f). Three new catalogue rows built here (RR-0654 item 1): the rear distance of the fitted house (lot depth minus front setback used minus fitted depth), the fitted main wall height (the parapet is NOT counted; the row follows and is validated against the by-law's own main wall height definition, RR-0654 item 2), and the fitted storeys below the main walls. The size sheet's Storeys row reads the fitted storeys or is relabelled as a by-law capacity. No migration (long-format table); the compute job re-run on dev is the operator's typed GO after a rehearsal. Costs show not yet available until task-214 runs.

Approach ruled by the operator (RR-0653, RR-0656, verbatim: "Build the shell of the report and then move along option to option to make it operational"; "I like this approach - take on the shell and then we move through by option"). One larger card (RR-0544); the existing tasks named below JOIN this card and their text that contradicts later rulings is corrected as they join. The card opens with a field table: value drawn -> table.column or building_type/field_id -> stored, or missing and why (RR-0646: "the report should be a schema and match to the existing database fields"). A value with no stored field shows not yet available, never a sample number. The approved design is the round 4 report mock (RR-0634 frozen; filled from dev for lot 173273 at ~/Buildo-scratch/lanes-20261201/BL-REPORTFILL/B-filled.html, FILL-REPORT.md). Draft card list and field tables (read-only drafter, not re-checked): ~/Buildo-scratch/lanes-20261201/REPORT-CARDS/CARD-LIST-draft1.md; research: RESEARCH-engine-fields.md and RESEARCH-neighbours-coa.md in the same folder. Rulings file: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every value in Options 1 and 2 is read from the stored field in the field table
- [ ] #2 The three new rows are stored, with worked examples, and validated against the by-law text
- [ ] #3 The storeys label, the drawing and the stored fitted storeys agree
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
