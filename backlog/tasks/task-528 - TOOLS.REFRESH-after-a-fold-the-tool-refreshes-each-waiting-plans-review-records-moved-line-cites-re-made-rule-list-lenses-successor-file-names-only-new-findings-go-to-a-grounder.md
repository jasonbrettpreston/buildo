---
id: TASK-528
title: >-
  TOOLS.REFRESH - after a fold the tool refreshes each waiting plan's review
  records (moved line cites, re-made rule list lenses, successor file names);
  only new findings go to a grounder
status: LATER
assignee: []
created_date: '2026-12-08T17:49:00Z'
updated_date: '2026-12-08T22:28:00Z'
labels:
  - LANE-RECORDS
dependencies:
  - TASK-527
priority: high
type: fix
ordinal: 3995
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Second tooling card of RR-0945 item 2 (2026-12-08). Operator, verbatim: "yes to all - oh god another tooling card" and "make sure you attach the right lane labels - and priority it needs to run behind the parent". Parent: task-527; this card runs behind it (depends on TASK-527) in the Records lane and lands right after it.
What it brings: after a fold, a waiting card whose plan was already reviewed can launch again without files placed by hand. On 2026-12-08 four folds made the launch check refuse tasks 519 (43 lines), 521 (48), 485 (32) and 132 (21); task-519's refresh took five files placed by the operator.
Type: fix
Scope ruled by the task-527 planner (PLAN-527-v2 sections 9 and 10 E2, ~/Buildo-scratch/lanes-20261208/planners/PLAN-527-v2.md) and route grounder Sonnet-Route-P519 (~/Buildo-scratch/queues-20261113/grounder-route519-1208.txt.last section 4): a plan-prep refresh step. Mechanical: a cite whose quote of 20 or more characters occurs exactly once at the new head is re-pointed; a lens whose rule list material changed is re-made; the Plan stamp is recomputed. Not mechanical, stays with a separate grounder: a quote not found or found twice; every finding of a re-made lens; the round-block lines. It reads the status file task-527 writes (E1) to know which cards to refresh. No placement of a review file needs a hand copy (E4, second part).
Rule changes this card needs, allowed by RR-0945 item 2: the tooling freeze is lifted for it; numbered successor file names in place of 'a name is written once' (Spec 137 137_mcqueue.md:212; trap 11).
Not in scope: ruling any finding; pushes; queue rows; the fold itself (task-527).
Files and acceptance are set at the plan stage. Planner's size estimate: about 80,000 to 100,000 characters, two review parts (UNVERIFIED, PLAN-527-v2 section 10).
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
Dated note 2026-12-08 (orchestrator; carried from task-527 by the size ruling of plan grounder Sonnet-Rule-PG527, ~/Buildo-scratch/lanes-20261208/planners/GROUNDER-PLAN-527.md, and PLAN-527-v3 section 11; operator RR-0946 item 2: E1 moves here with E3). This card also carries, beside the plan refresh with successor file names (RR-0945 item 2):
(1) E1, the fold's board status file. After each landing, --next and --lane call planGateAt (check-lane-close.mjs:897-909, dynamic import as backlog-next.mjs:59) on every LATER or WAITS card with docs/reports/reviews/<id>/GROUNDER-PLAN.md at HEAD, lane from its Lane header. The result is for the card as on disk and the review folder at HEAD (readItems). The fold rewrites ~/Buildo-scratch/backlog-pilot/BOARD-STATUS-FOLD.txt whole, through a temp name and a rename. It is not BOARD-STATUS.txt, which auto-board.zsh rewrites. The file holds a header line (board sha, time, push check) and one line per card (id, lane, gate ok or refused n, first refusal). A read error becomes that card's line, and the fold still exits 0. --dry-run writes nothing. Tests FQ-E1a to FQ-E1c. Spec 137 7.4 status-file clause.
(2) E3. The launch command (backlog-lane.mjs gate block :91-94) prints "push: ..." from a new pushState() export of backlog-fold.mjs (pushCheck untouched) and "waiting cards: ..." from the E1 file before the gate result. It prints no status for a missing or unparseable file and adds no refusal. Tests LE3a to LE3c. Spec 137 7.2 sentence.
(3) The real-history read-only tests FQ-D2r (13fcaa2b3/daae44441), FQ-D3r (ec9039cf9..daae44441 at head 8fe7d41a3: steps 5d95ed2b2, 1ef17af2d) and FQ-D4r (217f9d763/0dbc9a6cf), each it.skipIf the objects are absent, writing no object.
(4) plan-prep and save-report refuse during a live fold: rule-lists.mjs checks MERGE_HEAD and <board git dir>/backlog-fold.lock before any write or commit, not only index.lock (rule-lists.mjs:928).
(5) Next to move here if task-527's measured review stop trips: FQ-N3b, FQ-N10, then FC7 and FC8.
<!-- SECTION:NOTES:END -->
