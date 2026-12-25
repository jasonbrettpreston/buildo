---
id: TASK-377
title: >-
  VERIFY.C Verify the four conflict recommendations C1 to C4 before the operator
  decides
status: DROPPED
assignee:
  - '@lane-BL-VERIFYC'
created_date: '2026-11-20T13:38:00Z'
updated_date: '2026-12-25T03:54:00Z'
labels:
  - dead
milestone: m-1
dependencies: []
references:
  - docs/reports/lanes/2026-11-20/BL-VERIFYC/VERIFY.md
  - docs/reports/lanes/2026-11-20/BL-VERIFYC/FINDINGS.md
  - docs/reports/lanes/2026-11-20/BL-VERIFYC/REPORT.md
type: build
ordinal: 77012
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Operator 2026-11-20 (verbatim): "Please verify" on the orchestrator recommendations for conflicts C1 to C4 (docs/reports/lanes/2026-11-20/BL-GROUND/VERDICTS-SUMMARY.md, CONFLICT list). Record: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, entry "Operator: doubts the enforcement approach". Scope now: test each recommendation against the rule lists whole, the operator rulings, the code and the approved designs; the lens set, then a separate grounder. Nothing built, no spec note written. Files: docs/reports/lanes/2026-11-20/BL-VERIFYC/VERIFY.md

ruling: 'approved' (operator, 2026-11-20, to 'Record 385, 397, 400 and 404 as dropped, and 371 and 377 as closed superseded. Recommended yes.'; MORNING-DECISIONS.md:1609-1610; decision-126 holds the same quote and cite for the loading-screen item).
Grounded: closed by that ruling; the landed part is 9dc3f9ee9 (evidence only), on origin; the open part (AC 3, a separate grounder verdict) was overtaken by the ruling; status DROPPED set by task-588 (lane mcold588).
Recommendation: none, closed; the parity lock that the checker names (report-compute.ts:146) is owed to task-379, not to this card; the earlier Recommendation (leave at OPERATOR until the close route is ruled) is prior text kept in the 2026-12-25 note of lane mcold588.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Each of C1 to C4: every source that bears on it quoted verbatim with file:line, including whether the operator ever approved the design page cited
- [ ] #2 Each recommendation gets the lens outputs for and against, and the alternatives it did not consider
- [ ] #3 A separate grounder verdict per recommendation: HOLDS, FAILS or NEEDS OPERATOR WORDS
- [ ] #4 No verdict by the authoring lane; nothing built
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

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. AC1: per conflict C1-C4 gather sources verbatim file:line (rule lists, register, MORNING-DECISIONS, increments docs, task texts, code); check assumed facts (operator approval of v8 page; later rulings; who wrote Spec 100:123; what phone shows; C1 field-by-field ctx list). 2. AC2: run lens set (compliance per rule list, ux, error-paths, code-review as templates exist) with rule lists whole and rulings pasted; findings by id. 3. AC3: no verdict by lane; grounder owed. 4. AC4: docs commit only, nothing built.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-20 taken on the board at lane launch (lane BL-VERIFYC, worktree /Users/brettpreston_macmini/Buildo-wt-verifyc, branch wf1/inc1b-verifyc), RR-0240

2026-11-20 lane BL-VERIFYC: evidence delivered, no verdict. VERIFY.md (C1 to C4 sources, assumed facts checked, alternatives, experience), FINDINGS.md (F-001 to F-102 by lens, untriaged), REPORT.md (four plain lines, C1 field list, UNVERIFIED). Task left RUNNING: grounder owed (AC3 not met by this lane; AC1 and AC2 evidence is in the files, to be checked by the grounder).

2026-11-20 operator ruling (M-246, prior text kept), ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1610, verbatim: "approved", to the list he pasted back; the item for this task as put to him: "Record 385, 397, 400 and 404 as dropped, and 371 and 377 as closed superseded. Recommended yes.". The decision record tool holds one record per quote and cite (decision-126, RR-0341, carries the same approval), so this note is the record on this task. No status is moved by hand.

Dated note 2026-12-24 (M-246, prior text kept; task-377 · Backlog card · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): the landed part is 9dc3f9ee9 (evidence only), on origin; open: AC3, a separate grounder verdict per recommendation; the operator's "approved" of 2026-11-20 (MORNING-DECISIONS.md:1610) to the pasted item "Record 385, 397, 400 and 404 as dropped, and 371 and 377 as closed superseded" is on this card and its status move is owed through the close path. The card read RUNNING. It reads OPERATOR because the close check refuses a finished word here: leg 3, no lane report folder holds a TASK file naming task-377 (check-lane-close.mjs:841; docs/reports/lanes/2026-11-20/BL-VERIFYC exists without one); leg 2 passes (launch commit 39f358286 on the board first-parent chain). Separate grounder owed (no GROUNDER.md in the lane folder). The route is the operator's point 1 on task-583.

Dated note 2026-12-25 (M-246, prior text kept; task-377 · Backlog card · task-588 · lane mcold588; RR-1403, operator, verbatim: 'need to review the 15 of the 22 old cards with a seperate checker', first clause of his message): separate checker Old-Card-Checker-B (read-only, ran no test, 2026-12-24; text unchanged at docs/reports/reviews/task-588/CHECKER-B.txt, sha256 b210856a4b75) rules SUPERSEDED. Consumed by the rulings at MORNING-DECISIONS.md:1397-1404 and by task-387's notes (126:814, 126:1025, 100:134). C1 is still true at src/lib/parcels/report-compute.ts:146 (two of four context keys); the parity lock is owed to task-379, not to this card. The approval covers the pasted text as a whole: 397 was named in it and its keeping was put to him again, so no status of 397 was moved on those words. AC1, AC2 and AC4 met; AC3 (a separate grounder verdict per recommendation) not met, overtaken by the operator's own rulings. Ruled by class, not one by one: the checker ruled the named, HIGH, MED and code-level findings against today's code; the other N lens findings of this card were ruled by class or not read (N = 102, docs/reports/lanes/2026-11-20/BL-VERIFYC/FINDINGS.md; VERIFY.md C2 to C4 were read only through REPORT.md, the rulings and the spec notes). Earlier review outside the repo: none found. Status DROPPED is set by this lane on its true basis: the operator's 'approved' of 2026-11-20 (MORNING-DECISIONS.md:1610) to the item as put to him, quoted in the ruling line; the approved cleanup plan (approved by 'Mcfix cleanup is approved', 2026-11-21, :1797) lists this card under verdict c, closed superseded, with the move to DROPPED; decision-126 (RR-0341) carries the word approved and the cite :1610 for the loading-screen item (task-267) and not the put-to text for this card; Spec 137 has no superseded word and DROPPED is the closed-by-ruling word (137_mcqueue.md:84), skipped by the close check (check-lane-close.mjs:1301); RR-1270 item 2 does not apply, because the three cards it names landed code and this card landed only evidence (9dc3f9ee9), and the operator ruled this exact card closed superseded; task-428 was the registered owner of this move, carried out here and said so in a note on task-428. The earlier claim that task-371 already read DROPPED on this approval is withdrawn: task-371 went DROPPED on its own later move under RR-0385 item 5. Prior text kept, the description lines before this change: Grounded: landed in part on origin at 9dc3f9ee9 (evidence only); refusing leg: leg 3, no TASK file names the card; carries dead (RR-0488: dead only for absorbed cards), label unchanged; the open part is in the dated note of 2026-12-24 (task-583). Recommendation: leave at OPERATOR until task-583 operator point 1 is ruled (UNVERIFIED route, a grounder rules it under RR-0672). The 'Separate grounder owed' of the task-583 note is answered in part by this separate checker; the close check's own GROUNDER.md is still absent. Cites read at board head 75455b5c5 (lane head fb0039071; no code file changed between); drift marked where a line moved. Status DROPPED, set last by this lane; this note does not mark the card BUILT or DONE.
<!-- SECTION:NOTES:END -->
