---
id: TASK-493
title: >-
  TOOLS.LANE-LIFE Spec 137 A lane's life section and the fold command, phone
  tests at commit, the Spec 135 short-notes form, and five lane-tool defects
status: LATER
assignee: []
created_date: '2026-12-03T14:17:00Z'
updated_date: '2026-12-03T14:22:00Z'
labels:
  - LANE-RECORDS
  - tooling
milestone: m-3
dependencies: []
priority: high
type: fix
ordinal: 186210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TOOLS.LANE-LIFE: the lane rules in one place in Spec 137 with a fold command that follows them, phone tests at commit, the Spec 135 short-notes form, and the lane-tool defects found on 2 and 3 December.

type: fix

Files: (set at the plan stage; planner block: ~/Buildo-scratch/lanes-20261202/OPT-LANE-PHONE-RECORDS.md, RECORDS 5)

Why (operator, verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0694 "yes to two cards for the tooling". RR-0698 "We should ride it on a tooling card - and add it to the spec". RR-0699 "Yes, add this. Just to confirm this will simplify teh rules but does it also contain launching a lane and generating a brief, what a clsoe must contain and what a session is refused outright.  Can we also clarify if this is accruate that SPEC 137 is the McLane policy". RR-0704 "4,. y 5. y 6. y". RR-0693 "2 yes" (keep the 33.2 s commit cap; re-measure, re-pin only if the fresh measure exceeds it). Earlier: "it seems like we are forgetting the basic rules of how to use the lanes effectively every session".

Scope:
1. Spec 137 gains one section, "A lane's life", stated as the McLane policy: launching a lane and generating its brief; what a close must contain; what a session is refused outright; fold (a merge commit on the board, board as first parent; close before fold; a running lane does not merge another lane's fold); push (no push while a lane is between its last review round and its close). No second copy of a rule that Spec 08 already holds: the section points to it.
2. A fold command in the repo that does the fold by those rules: names the lanes between a review and their close and refuses while any is; merges with no fast-forward; runs the generators for generated files; commits through the real hooks.
3. .husky/pre-commit runs the whole phone suite when phone files are staged, in the untimed tail (RR-0704 item 5); the cap stays 33.2 s; CLAUDE.md gains one dated sentence saying pre-commit also runs the phone tests (RR-0704 item 6).
4. Spec 135 short-notes form (RR-0704 item 4; RR-0681): line 17 keeps only the next id and the newest note; older notes move to a history section in the same file; Spec 136 regenerated.
5. Lane-tool defects, each with a red test first:
   - the close check asks for a false "Review round N+1" line when the round line was committed before a test-only close (check-lane-close.mjs, tasks 481 and 490);
   - the launcher's --main default points at a stale copy, so mobile/node_modules links old packages (backlog-lane.mjs);
   - plan-prep review refuses a second round with no stated way to re-make it (task-82, 2026-12-03);
   - the plan grounder may cite the card, whose path has spaces the gate cannot parse and whose text moves at the fold (task-82): the brief text and the check say code and rule lines only;
   - the grounder's file has no required validation section (task-481);
   - the loop-records comment in scripts/analysis/rule-lists.json (the ":39" cite and the "clean merge" wording, task-490 grounder notes); the sentence at backlog-lane.mjs:209.

Not in scope: any new rule not named above; a commit-cap change unless the fresh measure exceeds 33.2 s.

Size: the plan must measure it. If it is over two review parts (about 160,000 characters of diff), the plan says where it cuts into two cards and the orchestrator brings that to the operator.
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
