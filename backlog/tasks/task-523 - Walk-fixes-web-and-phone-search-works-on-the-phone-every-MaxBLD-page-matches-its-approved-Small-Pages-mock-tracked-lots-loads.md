---
id: TASK-523
title: >-
  Walk fixes, web and phone: search works on the phone, every MaxBLD page
  matches its approved Small Pages mock, tracked lots loads
status: LATER
assignee: []
created_date: '2026-12-07T20:35:00Z'
updated_date: '2026-12-07T21:49:00Z'
labels:
  - LANE-PHONE
  - McFrontend
milestone: m-3
dependencies: []
references:
  - >-
    decision:RR-0889 RR-0890 RR-0891
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
priority: high
type: fix
ordinal: 1013
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
type: fix

Opened on the operator's ask of 2026-12-07 after his web and phone walk on the pushed tip 5784c2010 (RR-0891, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, verbatim: 'organize a task to correct all the problems with the web and the phone so we can do actually test the main functionality search, animation and report - tracked lots are less important and get the basics right like the styling etc.'; and 'we need to mock options'). One larger card (RR-0544). His findings, word for word: RR-0889 (web) and RR-0890 (phone), also in ~/Buildo-scratch/lanes-20261207/walk/WALK-FINDINGS-20261207.md.

What it brings, in his order:
1. Search works on the phone. Typing an address showed a render error (Couldn't find a LinkingContext context) and no results. Measured in the walk: the server answered each lookup; the app fails while drawing the results (phone bundler log ~/Buildo-scratch/lanes-20261207/walk/phone-metro.log: SurfaceRenderer.tsx:241 under mobile/app/(app)/parcel-tool/index.tsx:155, thrown from the styling library's upgrade warning). Cause not yet found; the planner finds it.
2. The basics and styling match the approved mocks (Small Pages v8 Daylight, ~/Buildo-scratch/mcfrontend/small-pages-v8/; landing = the Lot Intelligence artifact). The planner's first step is a generated screen-by-screen list, built page beside its mock frame, web and phone, with pictures. Known items from the walk: the tab title on log in and create account reads 'MaxBLD - Lead Generation for Trades' (src/app/layout.tsx:6) and should say Lot Intelligence; the spacing between MaxBLD and Lot Intelligence on the phone opening and search screens is too great; the connecting screen shows a different logo from the downloading screen; the '9 of 10 reports' line may move to just above the estimate line; create account has one password box and no confirm box; the tick box colour; footer alignment; the Account page does not state the reports used; the support pages opened from the phone Account page go to sign in. Where the mock does not settle an item the operator picks from mock options (an options page is owed to him before the plan is final).
3. Tracked lots loads. In the walk it read 'We couldn't load your tracked lots': the local test database lacked migrations/335_user_tracked_lots.sql (a walk set-up gap, the orchestrator's to bring up to date); the planner checks whether anything in the app is also wrong.

Not in this card: the landing's sample report and animation (task-345, task-518, task-522), the report page itself, the loading animation (task-510).

Order: may run beside task-345 (RR-0863 holds report and engine work, not this). Files: not planned yet; the planner writes the Files line. MF queue id claimed: MF-128 (~/Buildo-scratch/ids/MF-128). Not planned yet: the plan gets its own plan review.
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
2026-12-07 evening: the operator's mock review is done and the hold of RR-0893 is lifted (RR-0907, his words: 'This should close the loop on the items you need my help on the walk-thru fix'). The plan takes in, from ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md: RR-0896 (splash: less space between MaxBLD and Lot Intelligence and Lot Intelligence slightly smaller; splash frame 2 exactly matches frame 1; the word Connecting at the mock's size, not the larger size seen on the phone; the search page did not look like the mock; the reports count, e.g. 9 of 10 reports, moves to the bottom of the search page above the This is an estimate line, in a pill, more visible than that line but not prominent) and RR-0901 (Connecting smaller on frame 2). The mocks as he accepted them are Small Pages Version 7 (https://claude.ai/artifact/8KLUsAtd4JN6r2j8CxZSU7; sources ~/Buildo-scratch/mcfrontend/small-pages-v8-additions/opening.html and search.html). Create account: no second confirm-password box is planned; the mock draws one Password box with Show (create-account.html) and the operator has not ruled otherwise (orchestrator's recommendation, put to him at RR-0907).
<!-- SECTION:NOTES:END -->
