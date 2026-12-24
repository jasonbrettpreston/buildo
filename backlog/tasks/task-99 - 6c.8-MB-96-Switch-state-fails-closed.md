---
id: TASK-99
title: 6c.8 MB-96 Switch state fails closed
status: OPERATOR
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-24T22:41:00Z'
due_date: '2026-11-24'
labels:
  - 6c
  - plan:6c.8
  - plan:MB-96
  - queue-row
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:BLD
  - comp:HS
  - comp:BYL
  - comp:DN
  - McAdopt-SwitchOn
milestone: m-8
dependencies:
  - TASK-62
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#6c/MB-96
  - .cursor/MCBYLAWS-QUEUE.md#L881 sha256=529d4072b151 ROW:MB-96
  - >-
    ~/Buildo-scratch/queues-20261113/MB-REVIEW-20261117.md#L125
    sha256=b278a4f3dbeb
  - ~/Buildo-scratch/lanes-20261117/NOW-A/REPORT.md#L34 sha256=f0bfa5964029
  - >-
    ~/Buildo-scratch/lanes-20261117/ground-audit/REPORT.md#L58
    sha256=4128f2dc319d
  - ~/Buildo-scratch/lanes-20261117/repanel/REPORT.md#L16 sha256=f64116c78893
documentation:
  - backlog/docs/increments/doc-9 - Increment-6c-requirements.md
priority: low
type: build
project: McBylaws
ordinal: 9008
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: UNMEASURED

Plan text at the snapshot: WAITING on 6.43 (the staged tree is not the ruled option; it is recut in the build pass)
planNote: 6: status WAITING on 6.43 (the staged tree is not the ruled option; it is recut in the build pass) (optimize-6c/decisions-6c-final.json 6c.8)
who (plan text): lane
queue row: MB-96 (row status LATER · since 2026-11-17 · expires 2026-11-24 · next: Build red-first; the wait (inc 5 C2b Layer 3 landing) is met, D-78 landed 2026-11-16); the row stays the record (Spec 137 rule 2) and the lane edits the row and this task in the same commit (rule 3)

Grounded: the work is on origin at ccc6d122d (origin/wf1/mb-rulings 53cee2dbf); the close check refuses BUILT or DONE here: leg 1, a build card closes only with an @lane-<name> assignee and this card holds a bare @lane (check-lane-close.mjs:805-808); no dead label; see the dated note of 2026-12-24 (task-583).
Recommendation: leave at OPERATOR until task-583 operator point 1 is ruled (UNVERIFIED route, a grounder rules it under RR-0672).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- [ ] #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- [ ] #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- [ ] #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- [ ] #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- [ ] #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- [ ] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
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
Dated note 2026-12-24 (worktree audit, operator asked): the unfinished MB-96 work from the removed worktree Buildo-wt-mb96 (stateOf fails closed in maxbld/rows.js, one reader in the scenario step, test switch-state-fail-closed; staged 2026-11-17, never committed) is saved at ~/Buildo-scratch/worktree-saves-20261224/mb96.tracked.patch; small and probably still usable.

Dated note 2026-12-24 (RR-1376 item 1, orchestrator decision): place in the order: built on this card, small (about 10 lines, no database night), after the adoption cards and before the first switch-on card task-278, not during a by-law night or recapture.

Dated note 2026-12-24 (RR-1383, orchestrator decision under RR-1292): the row's Done when is already met at the board head by scripts/lib/compute/maxbld/catalogue.js:269 (commit ccc6d122d) and its test switch-state-closed.logic.test.ts. No build lane. The records card task-583 moves this card and the row MB-96 to BUILT. The saved November patch is a run-time variant no ruling names and is not built; it is kept.

Dated note 2026-12-24 (M-246, prior text kept; task-99 · Backlog card · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): the work landed at ccc6d122d, on origin. The card read LATER. It reads OPERATOR because the close check refuses BUILT or DONE here: leg 1, a build card closes only with an @lane-<name> assignee and this card holds a bare @lane (check-lane-close.mjs:805-808). The orchestrator decision RR-1383 (not an operator ruling) reads: "Decision: the row MB-96 and task-99 are trued up to BUILT by the records card task-583"; the evidence is scripts/lib/compute/maxbld/catalogue.js:269-272 (a switch state other than on or off is refused at load, commit ccc6d122d) and src/tests/steps/compute_maxbld_scenarios/switch-state-closed.logic.test.ts. The card cannot read BUILT, so it reads OPERATOR and the MB-96 row reads BUILT (expected DRIFT, design ruling D4). Run-time fail-closed is not built; the saved patch ~/Buildo-scratch/worktree-saves-20261224/mb96.tracked.patch is kept (RR-1383). The route is the operator's point 1 on task-583.
<!-- SECTION:NOTES:END -->
