---
id: TASK-519
title: >-
  The neighbours' project strip on the report page: Most recent, Swipe and the
  project cards (Options 1 to 4)
status: LATER
assignee: []
created_date: '2026-12-07T15:46:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-345
priority: high
type: build
ordinal: 1008
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Card S, approved by the operator 2026-12-07 (RR-0867 item 2 and RR-0865, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md; RR-0693 met). The later card that task-500 and task-506 deferred to (task-506 card line 97 and its questions 2 to 4: the project cards strip, Most recent and Swipe, Option 2's pointer; task-132 card lines 179-180: unowned until the operator names a card).

What it brings: under "Did the neighbours build bigger?", the "Most recent" line, Swipe and the five project mini cards that the approved draft v3 draws on Options 1 to 4; Option 2's "Same projects as Option 1" pointer goes when the cards are drawn. Data stored: coa_applications (address, decision, decision_date, description) and coa_notice_variances by application number; the read from the lot is not built for the cards (the answer line's read exists: src/lib/report-projection/neighbours.ts, the coa_neighbours contract). Open with it: the variance words rule (open items 9, 10, 12), task-506's questions 3 (the phone's horizontal scroll as an existing component, default yes) and 4 (the landing's neighbours words follow the mock, default yes).

Not in this card: the "By-laws that apply" list (card F); the "Can you build bigger?" answer (task-188, engine data); the How? steps.

Dependencies: task-345 (the schema records the strip as owed with this card's tag first). Built cards it stands on: task-487, task-500, task-506, task-143. Order: after the push (RR-0762 D2); after card F in the report lane unless the operator reorders. Options 3 and 4: task-132 builds those sections; the planner settles which card draws the strip there so the two do not collide.
Size: not measured. Not planned yet: the planner writes the plan and the Files line; MF queue id claimed: MF-122.

Learnings of 2026-12-07 this card carries (operator, RR-0863, RR-0866 and his words "you need to use a generaotr or you will forget or miss some"):
- Update what exists; do not build a second structure. The page schema scripts/surfaces/_schema/report-page.json is the one registry (Spec 126:371).
- Start from generated lists, not from memory: the gap table that task-345 prints on the generated schema page (before task-345 lands: ~/Buildo-scratch/lanes-20261207/mcreport345/generated-gaps.tsv).
- Check the real schema (src/lib/db/generated/schema.ts) before writing "not stored": Neighbourhood and Backs onto a laneway were both wrongly called not stored on 2026-12-07.
- The approved design is draft v3, ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html (RR-0794); the mock's field tags are the old import, not the design.
- Every gap this card closes removes its NO TASK or task tag in the page schema in the same commit; a gap it does not close keeps a tag.
- A data-run card (task-214) or an engine card (task-188) is the data owner only; it does not wire the page or settle the wording.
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
