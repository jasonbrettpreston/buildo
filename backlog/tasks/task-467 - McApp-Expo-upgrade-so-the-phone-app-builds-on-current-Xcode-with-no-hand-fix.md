---
id: TASK-467
title: 'McApp: Expo upgrade so the phone app builds on current Xcode with no hand fix'
status: LATER
assignee: []
created_date: '2026-11-25T19:41:00Z'
updated_date: '2026-11-28T14:56:00Z'
labels:
  - McApp
milestone: m-2
dependencies: []
type: build
ordinal: 161210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened by the operator's ruling RR-0499 item 10 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2598, verbatim '10. upgrade'). Phone-walk finding 10 (2026-11-25): on Xcode 27 the app needed a local hand patch (the scene set-up) to run on the operator's phone; the patch is on one Mac only and not in the project. Any TestFlight or store build would hit the same failure. Upgrade Expo to the version that builds on current Xcode and remove the need for the hand patch. Timing not ruled: needed before the first TestFlight or store build. Not planned yet: no plan, no Files line.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The phone app builds and runs on the operator's phone from the project with no local patch
- [ ] #2 Phone typecheck, phone tests and Mobile CI pass on the upgraded version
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
2026-11-25 (RR-0501, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608): McApp card 4 of 4 (Expo upgrade).

Dated note 2026-11-28 (M-246, prior text kept; RR-0544 · task-467 · Backlog; operator, verbatim: "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies")
<!-- SECTION:NOTES:END -->
