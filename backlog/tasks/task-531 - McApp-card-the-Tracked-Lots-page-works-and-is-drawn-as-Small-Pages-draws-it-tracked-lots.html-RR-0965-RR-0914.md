---
id: TASK-531
title: >-
  McApp card: the Tracked Lots page works and is drawn as Small Pages draws it
  (tracked-lots.html), RR-0965, RR-0914
status: LATER
assignee: []
created_date: '2026-12-08T22:40:00Z'
labels:
  - LANE-PHONE
  - McApp
dependencies: []
type: build
ordinal: 205210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Scope: the Tracked Lots page in the app works and is drawn as Small Pages v8 Daylight draws it (~/Buildo-scratch/mcfrontend/small-pages-v8/tracked-lots.html, built by build.mjs beside it; content.json for its strings). Today, in the operator walk of 2026-12-07, the page did not work: his words 2026-12-08, "now nothing happens and nothing loads". First the page loads the signed-in user tracked lots and each row opens its report; then every state the frame draws is built from the existing content-and-binding pattern and existing components (RR-0667, build with existing components); nothing is invented outside the Small Pages frame and the schema (RR-0964).

Rulings (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0965, operator, verbatim: "Let's just build the page in the small pages. We can correct it later - now nothing happens and nothing loads". RR-0914 (walk finding: the tracked lot page did not work). The ruling of 2026-12-07 after it: task-523 proceeds without the Tracked Lots portion (:4730-4733), which left this page owed on a later card: this is that card. Rulings already made on the frame and to be carried where the planner confirms them in the record: RR-0537, RR-0538, RR-0539, RR-0542 (task-269). Daylight is law (RR-0545).

The planner finds first, by reading the code at the board head, why the page loads nothing (the route, the read, the entitlement or sign-in state, the binding) and states it with file:line; whether earlier Tracked Lots cards (task-269, task-484 and the LS cards) built parts that exist but are not reached; the Files line; the size; and which user states reach the page. Corrections to the design come later by his word and are not part of this card. Not in this card: Committee of Adjustment alerts (task-270); the web page unless the planner shows the same read serves both at no extra size.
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
