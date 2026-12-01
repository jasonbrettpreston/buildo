---
id: TASK-481
title: >-
  McApp walk-fix card 2: the loading animation for detached lots, the approved
  Processing demo with eight options and real numbers or none, and the cause of
  the ten-second wait
status: LATER
assignee: []
created_date: '2026-11-30T14:22:00Z'
updated_date: '2026-12-01T16:52:00Z'
labels:
  - McApp
milestone: m-2
dependencies:
  - TASK-480
type: build
ordinal: 175210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: the operator's phone walk of 2026-11-26 (~/Buildo-scratch/lanes-20261126/PHONE-WALK-FINDINGS-20261126.md:4 I only see the checks, :19) and his rulings at MORNING-DECISIONS.md:2681, :2685, :2689, :2693, :2747, :2756; put on the board by RR-0575 (2026-11-30). Seen again on 2026-11-30 on 41 Derwyn (only the check lines play). Content source: draft Card B-1, ~/Buildo-scratch/lanes-20261128/walk-fix/WALK-FIX-CARDS-v2-20261128.txt:65-82, all nine Done-when items: 1 one new animation component plays the approved demo (city, the lot lifts, each option builds on the turntable); 2 eight options in his order, both houseplexes; 3 one wheel under it carrying only this lot's real check lines, finished lines dim, no illustrated numbers; 4 the counter under each option reads Finding the max build and lands only on this lot's real number; 5 about 39 seconds, runs full length, View report appears only when the checks are done and the report is loaded; 6 it stops on the cover, the approved report's own top, with the options at a glance; RR-0575 item 3: the cover shows the six-unit houseplex and the report carries it as not yet evaluated; 7 the ready line carries the report name in brand style; 8 the turn never reverses and option six zooms out like the others; 9 plays for a lot not stored or opened before. Added by RR-0575: find and fix the cause of the ten-second spinner before the checks begin (walk finding L1, 17 Derwyn; his question Why is that is still owed an answer). Not here: semi lots (draft B-2 joins increment 7, when the semi report top exists; ~/Buildo-scratch/lanes-20261128/walk-fix/WALK-FIX-CARDS-v2-20261128.txt:84-98, :102); corner, through and ravine versions; the heart. Starts from: ~/Buildo-scratch/mcfrontend/small-pages-v8/what-we-checked-demo.html whole, the cover from ~/Buildo-scratch/mcfrontend/report-themes/pub/B.html. Follows walk-fix card 1 (both change the loading screen files). No plan yet.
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
2026-11-30 RR-0578 (operator, verbatim): "TASK 481 - Yes draw teh animation. That's correct, the report has only three options but we are creating the animation as previously stated for all the options. The report details are determined in 1D increment. Yes, all options will show on the report but will say not yet evalauted. that's fine if the report build takes less time - the animation is important to run anyways till its length." Reading (orchestrator): the animation is drawn (PLAN-v1 Q1, the SVG approach) for all eight options; cover rows for options the report does not hold read Not yet evaluated (Q2); it runs full length even when the report is ready early; the report's contents are increment 1D. Open: Q3, Q4, Q5, Q6 and the playing mock before the build (RR-0515). Plan: ~/Buildo-scratch/lanes-20261130/mcapp-481/PLAN-v1.md.

2026-11-30 RR-0579 (operator): the by-law card inside the animation keeps its regulation ids and titles as the approved demo draws them (what-we-checked-demo.html:318-321, real Zoning By-law 569-2013 ids from docs/reference/bylaw-provisions.json); they apply to all builds. PLAN-v1 Q3 is ruled: keep the numbers. All options play on the animation whatever the report holds; semi lots play their own animation (increment 7).

2026-11-30 RR-0580 (operator, verbatim): "I think it starts moving up slowly and keeps going until the number arrives like a roller on a pinball machine and it may need to rool back down". PLAN-v1 Q4 ruled: the counter rolls upward slowly like a pinball score roller until the lot's real number arrives, and rolls back down to it if it has passed it. The plan proposes, and the mock shows, what it does when an option's turn ends before the number arrives.

RR-0584/RR-0585 (2026-11-30): this card covers phone and web: the loading animation is also built for the web loading page.

2026-12-01 carried from task-480's output review (rounds 1 and 2; separate grounders Granite-Check-Q1 and Quartz-Check-R2). (1) out-code-review-p5#1 (MED, confirmed in both rounds): scripts/analysis/bylaw-validation/coa-expected/prereg-MF-102-1.json lines 40 to 45 carry a lot-size expected_other_moves block copied from prereg-MF-104-1.json; the card moves no lot-size or by-law path. Not edited on task-480: a prereg is one commit (M-321, docs/specs/01-pipeline/69a_mcbylaw_register.md:465); changing an existing prereg is an oracle-path change that needs a McBylaws loop record (scripts/analysis/mcbylaws-loop/loop-oracle.mjs:132-139) and the loop gate refused the edit (record_missing); nothing reads expected_other_moves, so no wrong pass or fail follows. This card decides how it is corrected lawfully (a loop record at the loop owner's seat, or an operator ruling that the block stays with this note). The withheld one-line edit is ~/Buildo-scratch/lanes-20261201/mcapp480/p5-1-prereg-withheld.patch. (2) Piled test items: out-code-review-p7#3 (src/tests/semi-question-design.logic.test.ts:89 loops five of the eight semi goldens; loop over the folder), out-code-review-p2#5 (quote style, reportChecked.behaviour.test.tsx:390), out-code-review-p7#6 (four copies of nodesOf in search-web-binding.ui.test.tsx), out-code-review-p7#7 (a second describe labelled g in the same file). (3) Stale comment at mobile/src/components/surfaces/ReportBinding.tsx:423 (the dates line no longer waits on delay_ms).
<!-- SECTION:NOTES:END -->
