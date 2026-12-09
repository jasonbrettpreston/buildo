---
id: TASK-532
title: >-
  McApp card: the phone report shell is drawn as the approved mock draws it
  (cover card, top bar, option card frame, tiles, questions, sheets, footer),
  RR-0984
status: LATER
assignee: []
created_date: '2026-12-09T01:40:00Z'
updated_date: '2026-12-09T03:57:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McFrontend
milestone: m-3
dependencies:
  - TASK-485
priority: high
type: build
ordinal: 206210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Operator, verbatim (RR-0984, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): "If the phone lane needs a card its going to be the phone report shell looks nothing like the mock. That needs to be sorted". RR-0988: "agreed for the new card for the phone lane - add the right lane label and priority".

What it is: the phone report page is redrawn to match the approved report draft v3 at phone width (~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html; RR-0794 the approved version; RR-0533 mock from the approved artifact; RR-0545 Daylight everywhere, a dark element is a gap). The measured gap list is the starting input: ~/Buildo-scratch/lanes-20261209/phone-shell-gap/GAP-LIST.md (read from code and the mock, not from a running app; each row is re-measured by the planner).

In this card (rows of the gap list that no other card covers): the white cover card with the wordmark and house mark at the top of the page; the top bar shape; the option list as the mock draws it; the option card frame (corner radius, padding, title above the picture with the number badge); the tile look (alignment, border, number size, count chip); the questions without inner boxes; the sheet backdrop in the Daylight scrim colour (the report-scrim colour of mobile/tailwind.config.js is defined and unused); See details as the mock's full-height page; the footer links and the order of the legal line; the section gaps.

Not in this card (named so nothing is planned twice): the pictures in the option cards and the thumbnail tile (task-485); the carousel and See blueprint (task-525); roof forms and Options 3 and 4 (task-132); Options 5 to 8 content (task-135, task-138, task-186, task-187); the neighbours strip (task-519); the This lot box and the options sheet (task-521); the lot view drawings where no part kind is ruled.

Constraints: existing components, bindings and patterns only (RR-0978 item 1 closed the phone report host component list, fe.46; a new one needs a named reason and a ruling); the page binds to DB fields through the schema; no made-up content (RR-0964). Shares mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts and the report goldens with task-485, task-132, task-520 and task-525: the planner measures the overlap and names the order or the second-fold merge (Spec 137 section 7.4). Task-485's six named departures from draft v3 on the phone are open with the operator (RR-0988: why dropped, what is lost); the planner lists, per departure, which card draws the mock's form.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every row of the gap list in this card's scope is drawn as draft v3 draws it at phone width, or is listed with the rule that keeps it different
- [ ] #2 No dark element on the phone report page: the sheet backdrop uses the Daylight scrim colour
- [ ] #3 No new component, binding or pattern without a named reason and a ruling
- [ ] #4 The operator walks the phone report on his device against the mock and accepts it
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
Dated note 2026-12-08 (orchestrator; RR-0989, operator, verbatim: "Definetly, drop them from task 485 - it needs to match the most recent mock."; ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): task-485 drops its six named departures from draft v3; the planner of this card and the task-485 plan refresh agree, per departure, which card draws the mock's form (title above the picture and the summary layout are expected here; the picture box, caption and tiles on task-485), so nothing is planned twice and nothing is left out. The most recent mock is candidate 5 of lane report-draft-v4-c3 (~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html).

Dated note 2026-12-08 (orchestrator; RR-0989, operator, verbatim: "Definetly, drop them from task 485 - it needs to match the most recent mock."; PLAN-485-v7 section 6): each of the six mock items has one home. This card draws the phone title row above the picture with the number badge, and the phone summary layout (cover card and options at a glance). Task-485 draws the picture box, the caption and the small pictures on the phone, and all six on the web. This card runs after task-485 and is planned on its folded files (ReportBinding.tsx, reportPage.ts and the report goldens), so no item is planned twice.
<!-- SECTION:NOTES:END -->
