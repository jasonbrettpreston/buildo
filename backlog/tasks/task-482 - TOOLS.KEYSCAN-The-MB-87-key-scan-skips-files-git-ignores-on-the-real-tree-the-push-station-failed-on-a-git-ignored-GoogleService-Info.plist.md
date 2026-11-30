---
id: TASK-482
title: >-
  TOOLS.KEYSCAN The MB-87 key scan skips files git ignores on the real tree (the
  push station failed on a git-ignored GoogleService-Info.plist)
status: DONE
assignee: []
created_date: '2026-11-30T19:40:00Z'
updated_date: '2026-11-30T21:19:00Z'
labels:
  - McFixV2
dependencies: []
ordinal: 176210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened by the operator's rulings RR-0616 and RR-0617 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, verbatim 'can you make this change without going through the lane process or adding it o a card that si almost completeing now' and 'a'). The push station's full suite failed on task-479's lane worktree: src/tests/streetview-key.infra.test.ts walks the disk and reported the git-ignored mobile/GoogleService-Info.plist a native build drops there (mobile/.gitignore:39; mobile/app.json:18 names the file). A file git ignores cannot be committed or pushed. One change in one test file, made by the orchestrator on the board, tests first, through the real hooks; no lane, no review round (RR-0616).
Files: src/tests/streetview-key.infra.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 On the real tree the scan leaves out files git ignores
- [x] #2 A new case proves a key in a git-ignored file is skipped and the same key in a file git does not ignore is reported, and that the scanner without the option sees every file
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [ ] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
The real-tree key scan (src/tests/streetview-key.infra.test.ts) skips files git ignores; case (e) proves a key in a git-ignored file is skipped and the same key in a file git does not ignore is reported. Red: ~/Buildo-scratch/lanes-20261130/keyscan-red.out (2 failed); green: keyscan-green2.out (4 passed, GATE OK). Committed 0e6dd3501 through the real hooks; the push station passed on board tip 4e697904e and the operator pushed it 2026-11-30. Done directly, no lane or review round, by RR-0616 and RR-0617.
<!-- SECTION:FINAL_SUMMARY:END -->
