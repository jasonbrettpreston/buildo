---
id: TASK-512
title: >-
  McApp card 10b: the Opening page with a larger MaxBLD, the house app icon with
  the MaxBLD brand beneath it, and the splash image, in Daylight (the later half
  of task-479)
status: LATER
assignee: []
created_date: '2026-12-04T20:08:00Z'
labels:
  - LANE-PHONE
  - McApp
dependencies:
  - TASK-479
  - TASK-499
priority: high
ordinal: 199210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: when someone opens the MaxBLD app, the first screen is the cream Opening page with a larger MaxBLD set close to "Lot Intelligence"; the home screen shows the new simple house icon with the MaxBLD brand beneath it as part of the icon; and the launch screen shows the MaxBLD splash image in place of plain white. This is the later half of task-479, which was closed with it unbuilt (RR-0782 item 4).

type: build

Scope (draft from the records pass of 2026-12-04; the planner confirms each line against the repo):
1. Opening page: the wordmark larger and its spacing to the tagline tightened, drawn to the approved Small Pages v8 Daylight opening frame (~/Buildo-scratch/mcfrontend/small-pages-v8/opening.html; RR-0575 (a)), through the existing page-table row for the opening screen and its existing binding and content file; goldens re-emitted and listed.
2. App icon: the house with the MaxBLD brand beneath it as part of the icon image, no border (RR-0575 (c); RR-0783). One still is shown to the operator for approval before the image files are replaced. The app's display name stays beneath the icon on the home screen.
3. Splash image: the image set in the splash plugin entry so the launch screen paints the paper colour and the mark, with a test lock.
4. The stale account-linking sheet descriptor, its census copy and the generated registry pages owed by task-479's hand-over note.
5. A measured list of MaxBLD phone files still not in Daylight, each with an owner; build only what is a MaxBLD page (RR-0545, RR-0546). Lead-app screens stay out (RR-0499).

Not in scope: the landing's three details and the red Delete account link (task-474, RR-0581); the update-app, ask-for-a-link and set-password phone pages (no owner: brought to the operator as a gap); web parts; the loading animation (task-499); the Log in and Create account pages (built in task-479).

Dependencies: task-479 (BUILT; supplies the shelf, theme, native colours and the splash plugin); task-499 (the running phone lane: this card launches after it folds; shared generated files are computed by the planner).

Queue row: MF-103, second pre-registration (the later half named in that row).

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0782: "4. 479 as a new card or this card - this is important and needs the next phone slot (you said they were all finished the phone tasks) either close and open a new one or complete this one - use the right labels on this one - high priority optimized since its lamost finished.  It's next in line ont he phone front - correct?" RR-0783: "The MaxBLD logo goes beneath it - this is the apple icon - the brand MAxBld will appear beneath the icon as part of it. As well as the name beneath the app itself." Also RR-0575 (a) and (c), RR-0545, RR-0546, RR-0533 (build from the approved artifact).

Order: next in the phone lane directly after task-499, ahead of task-510 (RR-0782, the orchestrator's reading of "next phone slot"). The OPT label is added only after its plan review passes (RR-0695).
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
