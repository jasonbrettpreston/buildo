---
id: TASK-483
title: >-
  TOOLS.LATER Two lane tooling gaps found 2026-11-30: the brief's review diff
  misses generated files the close check counts; phone-only commits run neither
  the phone tests nor the web-side locks that read phone files
status: LATER
assignee: []
created_date: '2026-11-30T19:41:00Z'
updated_date: '2026-12-01T20:08:00Z'
labels:
  - McFixV2
dependencies: []
ordinal: 177210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened by the operator's ruling RR-0617 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, verbatim 'Add 2 and 3 to later tooling task not to be run now'). NOT to be run now. Two gaps, each seen on task-479 on 2026-11-30:
(2) The diff command the generated lane brief gives for the output review lists only Files-line paths, while scripts/hooks/check-lane-close.mjs counts every changed path of the task range except its exempt paths. A commit that regenerates docs/reports/generated/rule-lists-by-kind.md therefore closes with the refusal 'changed file(s) of the task range are in no chunk, so the review never saw them', after the review and the grounder have run (one chunk re-made, re-reviewed and re-ruled on task-479).
(3) .husky/pre-commit runs related tests only for staged src/ and scripts/ files, and lint-staged has no mobile entry: a commit of mobile/ files alone runs no phone test and none of the web-side locks that read phone files (src/tests/surfaces/nav-by-route.logic.test.ts). On task-479 three fixes passed their commit hook and failed the push station (the NAV lock, then one phone test).
No design is chosen here; the plan stage decides the smallest change for each.
Files: scripts/analysis/backlog-brief.mjs, .husky/pre-commit
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The review diff a lane brief gives covers every path the close check counts, proven on a commit that regenerates a generated page
- [ ] #2 A commit of phone files alone runs the web-side locks that read phone files and the related phone tests, or is refused with a line naming how to run them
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
2026-12-01 operator ruling RR-0672 (verbatim: "1 yes as long as these dont circumvent the interntion of the rules") and RR-0671 ("Move it to right after task 488"): this card runs right after task-488 and gains eight measured improvements (measurement: ~/Buildo-scratch/lanes-20261201/PROCESS-MEASUREMENT-20261201.md). (1) a station pass carries over when only records files changed since the passed commit [needs a ruling when planned]; (2) every later review round, plan and output, is given the earlier rejected findings with the grounder's evidence (scripts/lib/review-template.js CONTEXT_SECTIONS; scripts/analysis/backlog-brief.mjs Prior reviews); (3) a later round reviews only what changed since the last round [needs a ruling when planned]; (4) a plan-time preflight: from the Files line, print the generated files that will move and what the gates will require (trailers, preregs, panel, loop and ledger records, commit order, which ids a message may name); (5) a resolver for the card-file conflict on board merges and one owner per card file after launch; (6) the grounder file checked for citation format and a leading severity word when written, and a dry-run mode on check-lane-close; the card's own file out of the review binding; (7) the scheduled board commit (scripts/board/board-commit.zsh) pauses during a fold; (8) BOARD-STATUS built from the working board. Condition from the operator: the plan states, for each item, which rule's intention it keeps and how; none may circumvent a rule. Also carried from 2026-12-01: the plan's Files list kept in two places; the decision-record requirement; whether the citation gate may accept a commit naming a row it adds itself (an operator question).
<!-- SECTION:NOTES:END -->
