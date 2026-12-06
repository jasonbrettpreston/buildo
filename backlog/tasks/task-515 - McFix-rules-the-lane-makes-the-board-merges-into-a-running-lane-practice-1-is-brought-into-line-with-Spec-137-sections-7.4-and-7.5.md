---
id: TASK-515
title: >-
  McFix rules: the lane makes the board merges into a running lane; practice 1
  is brought into line with Spec 137 sections 7.4 and 7.5
status: LATER
assignee: []
created_date: '2026-12-06T00:20:00Z'
labels:
  - LANE-RECORDS
  - tooling
milestone: m-3
dependencies: []
priority: medium
type: fix
ordinal: 200210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened on the operator's rulings RR-0819 (verbatim 'Can we run the small code fix for this?  What remains is that two written lines disagree: practice 1 says the orchestrator merges (docs/specs/00-architecture/137_mcqueue.md:154), and sections 7.4 and 7.5 say the lane does (137_mcqueue.md:218, :221).') and RR-0820 (verbatim 'frozen yes - lane merges yes'), by the small-fix path he ruled in RR-0539 ('A small fix card through a lane: the three one-line changes, the full suite'), which task-471 and task-513 ran. Grounded by the separate grounder Wren-Rule-T509 on 2026-12-05: practice 1 (docs/specs/00-architecture/137_mcqueue.md:154 and the brief sentence at scripts/analysis/backlog-lane.mjs:168) ends 'the orchestrator sends rulings as text and makes the board merges into the lane', while 137_mcqueue.md:218 says 'A running lane merges another lane's fold' and :221 'every running lane merges the pushed tip'. The commit check built on task-509 (3d41d1bb6) already refuses a wrong merge message whoever makes the merge, so only the text is left.

What changes: (1) scripts/analysis/backlog-lane.mjs, the practice 1 sentence said in every generated brief: its last clause says the lane makes the board merges into its own worktree, of a board commit the orchestrator names. (2) docs/specs/00-architecture/137_mcqueue.md: one dated note, prior text kept, stating the same and citing RR-0820. (3) Any test that pins the sentence is brought to the new wording. Nothing else: no fold code, no hook, no other practice.

Order: this card folds only after task-512, task-130 and task-503 have launched, because Spec 137 is a whole-file review list (scripts/analysis/rule-lists.json:54) and its change would send their reviewed plans back for a new round.
Files: scripts/analysis/backlog-lane.mjs, docs/specs/00-architecture/137_mcqueue.md, src/tests/backlog/backlog-lane.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The practice 1 sentence in every generated brief says the lane makes the board merges, of a board commit the orchestrator names, and no other brief text changes
- [ ] #2 Spec 137 carries one dated note with the same statement and RR-0820, prior text kept, and practice 1, section 7.4 and section 7.5 no longer disagree
- [ ] #3 Red is shown before the change on the test that pins the sentence and green after it; the push station suite passes on the lane tip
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
