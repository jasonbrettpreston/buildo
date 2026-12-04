---
id: TASK-188
title: >-
  CO.2 CoA mechanism, built once: Layer 3 catalogue rows for the five fields
  (coa_form,...
status: LATER
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-04T12:36:00Z'
due_date: '2026-11-26'
labels:
  - '1'
  - plan:CO.2
  - evidence:planned
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:AV3
  - comp:BYL
  - comp:RDG
  - comp:ID
  - comp:BLD
  - comp:HS
  - comp:FIT
  - R04
  - LANE-ENGINE
milestone: m-3
dependencies:
  - TASK-62
  - TASK-94
  - TASK-187
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1/CO.2
  - >-
    docs/specs/01-pipeline/131_lot_configuration_policy.md#L90
    sha256=5a9a66acc6be
  - >-
    docs/specs/01-pipeline/78_optimal_lot_configuration.md#L1192
    sha256=5568c40b26a9
  - docs/specs/01-pipeline/69a_mcbylaw_register.md#L480 sha256=038af3f9a3c7
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/coa/BUILD-PASS.md#L1
    sha256=d135bbb42913
documentation:
  - backlog/docs/increments/doc-4 - Increment-1-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 2030
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: CO.2 CoA mechanism, built once: Layer 3 catalogue rows for the five fields (coa_form, coa_factor as a present NULL row, the CoA size row, coa_increment_sqm, coa_status), status form as the permitted row and expr form for the rest, no number in an expression and u read through lv(); absent u gives not_evaluated:coa_factor_unfitted:<form>; closed list layer3.not_applicable_reason = [no_coa_form, no_suite] in vocab (M-341, build OWED; the word coa_factor_unfitted is already in vocab); the lock over the real catalogue: no as-of-right field reads a coa_* field AND the CoA size is main_gfa_sqm x u or NULL with a status reason (both halves of INV-23), and applies is unreachable before the audit; a reachability assertion so a lock cannot pass over an unwired module; the u bound is NOT coded here (CO.6). Replaces SL-COA-LOCK

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 1.5 days (a Layer 3 step change: descriptor, golden, witness; not measured)

Plan text at the snapshot: FOLDED into CO.2 (coa: the lock is part of the mechanism build (red first))
landingPush: push 9a (seed-window commit 8.20a) if Q-COA (a); else with L.6
slicePart: SLICE (7) CoA per option; SUPPORT S1, S3
planNote: coa: absorbs SL-COA-LOCK: CoA mechanism, built once: Layer 3 catalogue rows for the five fields (coa_form, coa_factor as a present NULL row, the CoA size row, coa_increment_sqm, coa_status), status form as the permitted row and expr form for the rest, no number in an expression and u read through lv(); absent u gives not_evaluated:coa_factor_unfitted:<form>; closed list layer3.not_applicable_reason = [no_coa_form, no_suite] in vocab (M-341, build OWED; the word coa_factor_unfitted is already in vocab); the lock over the real catalogue: no as-of-right field reads a coa_* field AND the CoA size is main_gfa_sqm x u or NULL with a status reason (both halves of INV-23), and applies is unreachable before the audit; a reachability assertion so a lock cannot pass over an unwired module; the u bound is NOT coded here (CO.6). Replaces SL-COA-LOCK
who (plan text): lane
element ids delivered: B12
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
2026-11-19 (BL-R7b, draft-20): self-fold resolved from the snapshot. sequence.json CO.2 entry reads 'Replaces SL-COA-LOCK' and the fold line 'FOLDED into CO.2 (coa: the lock is part of the mechanism build (red first))' is the fold of the lock item SL-COA-LOCK into CO.2; CO.2 is the target, not a folded task. CO.2 stays its own task (docs/reports/plan-import/raw/2026-11-19/sequence.json#CO.2; import report 2026-11-19-import-report.md:122).

DATED NOTE 2026-12-02 (board record by the orchestrator; RR-0667 DEFAULTS APPROVED, task-487 dated note on Joins): this card does NOT join task-487; it stays its own engine card with task-189. Until it lands the build-bigger field on the report shows Not yet available.

DATED NOTE 2026-12-02 (board record by the orchestrator): Q-COA and Q-COAN are RULED. RR-0696 item 7, operator, verbatim '7y': build the CoA answer rows now, each option showing Not yet evaluated until the CoA factor is fitted (~/Buildo-scratch/lanes-20261117/inc-plan/coa/SITTING.md:24 option (a)). RR-0697, verbatim '8. a 10 a': item 8 (a): the size row is coa_gfa_max_m2, the other four keep the Spec 78 names, and Spec 78 records the mapping to coa_gfa_sqm (SITTING.md:25 option (a)).

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card is now the one card for the Committee of Adjustment answer per option (the rest of task-124 is named beside it). Joined into it: task-189, task-190 (each labelled dead). Source of the merge: ~/Buildo-scratch/lanes-20261202/OPT-LANE-ENGINE.md sections 4 and 6, from lines 241 and 324 (not yet plan reviewed). The planner reads the joined cards whole and carries their scope, acceptance lines and rulings; the Files line, the measured size and the conflict check against running lanes are set at the plan stage. No OPT label until the plan review passes (RR-0695).
<!-- SECTION:NOTES:END -->
