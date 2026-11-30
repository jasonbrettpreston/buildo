---
id: TASK-480
title: >-
  McApp walk-fix card 1: the search page and semi page fixes from the 26 Nov
  phone walk (fourteen items, with the server change for the semi check lines)
status: LATER
assignee: []
created_date: '2026-11-30T14:22:00Z'
updated_date: '2026-11-30T14:48:00Z'
labels:
  - McApp
milestone: m-2
dependencies: []
type: build
ordinal: 174210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: the operator's phone walk of 2026-11-26 (~/Buildo-scratch/lanes-20261126/PHONE-WALK-FINDINGS-20261126.md:4, :15) and his rulings RR-0516, RR-0527, RR-0528, RR-0532; put on the board by RR-0575 (2026-11-30: two larger cards; item 14 stays on this card; clock icon yes; content yes). Content source: draft Card A, ~/Buildo-scratch/lanes-20261128/walk-fix/WALK-FIX-CARDS-v2-20261128.txt:41-63, all fourteen Done-when items: 1 placeholder Search Toronto Addresses, lighter; 2 magnifying glass on the right; 3 logo larger, Lot Intelligence smaller, more space around the box; 4 reports-left line smaller and farther, still until {date}; 5 Recent searches title, each row a clock icon (new entry in the closed icon list, ruled yes RR-0575), the address, a thin line, newest first; 6 estimate line pinned above the navigation bar; 7 more space between the typed entry and the suggestions; 8 outside-Toronto message once a city is typed after a comma, and on Enter; 9 semi page: bigger gap, the address beside Back, no Continue, a tap moves on, a failed tap still offers Try again; 10 an answered lot reopened on the same phone is not asked again; 11 the report heading shows the address typed or tapped; 12 no-report screen: centred message, no check lines, address beside Back, button at the bottom above the navigation bar; 13 loading screen: View report always reachable above the navigation bar, the lines scroll, the by-law date line much smaller and under the button; 14 after a semi answer on a lot not yet stored the check lines play before the report, a stored lot opens at once (server change: lookup types and lookup flow). Not here: the loading animation and branding (walk-fix card 2); the reports counter (task-343); account-wide semi memory (increment 7). Starts from: the accepted search mock v2, screens 1, 2 and 4 (artifact link in the content source; the planner confirms the file before planning, RR-0533). No plan yet.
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
2026-11-30: the accepted mock (Search and Loading Mock v2, screens 1, 2 and 4) is now on disk at ~/Buildo-scratch/mcfrontend/search-loading-v2/index.html (sha256 addde2623a93, saved from its artifact link); the planner starts from it (RR-0533).

2026-11-30 rulings on PLAN-v1 section 7 (~/Buildo-scratch/lanes-20261130/mcapp-480/PLAN-v1.md). RR-0576: Q4 (the by-law date line appears only with View report) and Q5 (the heading fix covers the bar title; the address line in the report body goes to its own card) ruled fine. RR-0577: Q2 the mock's wording is approved: the estimate line reads This is an estimate, not 100% accurate. and the outside-Toronto line reads MaxBLD covers Toronto addresses only. (both replace ruled strings; the plan revises its section 7 Q2 and the pinned tests); the district line under each suggestion: he likes it, whether it is built on this card is asked once. Q3: 24 px between the semi question and the first answer, accepted. Q1 (placeholder grey) not answered.
<!-- SECTION:NOTES:END -->
