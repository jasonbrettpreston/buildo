---
id: TASK-516
title: >-
  McFix rules: the lane runs the station (practice 4 as RR-0751 ruled);
  generated images are outside the review range; the fold window narrowed only
  on the operator's yes
status: LATER
assignee: []
created_date: '2026-12-06T16:56:00Z'
updated_date: '2026-12-06T16:59:00Z'
labels:
  - LANE-RECORDS
  - tooling
milestone: m-3
dependencies: []
priority: medium
type: fix
ordinal: 201210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened on the operator's rulings RR-0839 (verbatim 'There should be absolute clairty here.. a question shouldnt be asked and ruled if the protocol already covers it') and RR-0840 (verbatim 'how do we correct this? ... There should be no confusion.  Q1 yes Q2 Why haven't we narrowed the fold rule before and what are the implications - did the grounder recommend this as well. How will this be narrowed?'), ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md headings RR-0839 and RR-0840. Background and the grounded recommendation: ~/Buildo-scratch/lanes-20261206/process-rr0837/ (REGRESSION-Sanderling.md, RECOMMENDATION-draft1.md, GROUNDER-Turnstone.md).

What changes, three parts:
(A) Lane practice 4 says who runs the station, as the operator ruled. RR-0751 (2026-12-04, MORNING-DECISIONS.md:3898) ruled yes to 'lanes run the full station suite before their output review, not after'. task-498 wrote it as 'the orchestrator runs the station suite on the last work commit' (scripts/analysis/backlog-lane.mjs:174, PRACTICE_4; pinned at src/tests/backlog/backlog-lane.logic.test.ts:417; the dated practice 4 sentence in docs/specs/00-architecture/137_mcqueue.md). Correct the sentence in the brief, the Spec 137 dated sentence (prior text kept, one dated note) and the test pin so all three say the lane runs the station suite on its last work commit and makes its review inputs only after STATION PASS on that commit; the orchestrator writes nothing into a lane worktree while its run is live and reads station.sh status.
(B) Generated image files are outside the review range (RR-0840 Q1 yes). The review tool's own refusal names the remedy: 'a generated file may get an exempt row by the operator's ruling'. Add the exempt row(s) in scripts/analysis/rule-lists.json for the brand images the generator script writes (mobile/assets/icon.png, adaptive-icon.png, splash-icon.png; the planner confirms the exact list and the generator from task-512's files and says how the images stay guarded, e.g. the decoded-pixel tests), and whatever the table's own tests and generated page require.
(C) PENDING THE OPERATOR, not ruled (RR-0840: Q2 is asked, not answered): the fold tool's refusal R5 narrowed from 'any lane in the review-to-close window' to: a lane in the window whose covered paths the fold touches, OR a fold that changes any of the four close-check keys of scripts/analysis/rule-lists.json (base_ref, finished_statuses, protected_paths, exempt), OR a lane whose state cannot be read (fail closed, as today); no override flag; --dry-run refuses exactly what a live run refuses; the Spec 137 7.4 sentence edited in the same change, naming the rule intention kept (RR-0672); the push rule (7.5, --push-check) unchanged. The planner plans (C) as its own commit so it can be dropped whole, and states plainly why R5 was built blanket, what the narrowing gives up, and every harm a merge-commit fold can do to a lane in its window (grounder Turnstone-Rule-P837 Q4 is the starting list). (C) is built only if the operator rules yes before the launch; otherwise the card is planned and built as (A) and (B).

Order: part (B) changes the exempt key, one of the four keys a lane's close compares with the board's (scripts/hooks/check-lane-close.mjs:1013-1015, :1060), and Spec 137 is a whole-file review list, so this card folds only when no lane is between its review and its close.
Files: scripts/analysis/backlog-lane.mjs, docs/specs/00-architecture/137_mcqueue.md, src/tests/backlog/backlog-lane.logic.test.ts, scripts/analysis/rule-lists.json
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Lane practice 4 in every build and fix brief, the Spec 137 dated sentence and the test pin all say the lane runs the station suite on its last work commit and makes its review inputs only after STATION PASS; no line says the orchestrator runs it; prior spec text is kept with one dated note citing RR-0751 and RR-0839
- [ ] #2 The generated brand images are exempt from the review range by a row in scripts/analysis/rule-lists.json citing RR-0840, and the check-lane-close review diff of a card that changes them no longer counts them
- [ ] #3 Part (C) is built only if the card carries the operator's verbatim yes; if built, R5 refuses a fold only for a window lane whose covered paths the fold touches, a change to the four close-check keys, or an unreadable lane, with no override flag, and Spec 137 7.4 says the same
- [ ] #4 Red is shown before each change on the test that pins it and green after it; the push station suite passes on the lane tip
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
2026-12-06 Operator ruling RR-0842, verbatim: "Q2 yes" (asked: narrow the fold rule so it refuses only when the fold touches what the lane in review covers, or changes one of the four close-check settings, or the lane cannot be read; no override flag; the dry run equals the live run; Spec 137 7.4 changed in the same commit; the push rule untouched). Part (C) is ruled and is built. ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md heading RR-0842.
<!-- SECTION:NOTES:END -->
