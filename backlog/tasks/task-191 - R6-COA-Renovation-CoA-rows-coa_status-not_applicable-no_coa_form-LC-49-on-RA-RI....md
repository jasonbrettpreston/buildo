---
id: TASK-191
title: >-
  Option 7 best fit: the maximum distance back and the fitted Back (depth,
  width, footprint, rear yard, height, main wall), Back capped by the
  floor-space limits, the up part cut first in Back and up; Gut job and the
  basement sizes computed without the new-house size
status: BUILT
assignee:
  - '@lane-mcengine191'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-10T21:47:00Z'
due_date: '2026-11-26'
labels:
  - 6c
  - evidence:planned
  - comp:BLD
  - R09
  - LANE-ENGINE
  - comp:FIT
  - OPT(2026-12-09)
milestone: m-8
dependencies:
  - TASK-97
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#6c/R6-COA
  - >-
    docs/specs/01-pipeline/131_lot_configuration_policy.md#L78
    sha256=701807d428f8
  - ~/Buildo-scratch/mcbylaws/inc6/DECISIONS-v2.md#L322 sha256=1525f43c9fe3
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/6/BUILD-PASS.md#L1
    sha256=1f885a4c8126
  - docs/reports/reviews/task-191/GROUNDER-PLAN.md
  - docs/reports/reviews/task-191/TRIAGE-PLAN.md
  - docs/reports/reviews/task-191/seat-integration-1.md
  - docs/reports/reviews/task-191/seat-reality-check-1.md
  - docs/reports/reviews/task-191/seat-regression-1.md
  - compliance:bylaw-133 docs/specs/01-pipeline/133_bylaw_handbook.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - >-
    compliance:inc-6c backlog/docs/increments/doc-9 -
    Increment-6c-requirements.md
  - compliance:ms-6c backlog/milestones/m-8 - increment-6c-owner-inputs-[6c].md
  - docs/reports/lanes/2026-12-09/mcengine191/REPORT.md
  - docs/reports/lanes/2026-12-09/mcengine191/TRIAGE.md
  - docs/reports/lanes/2026-12-09/mcengine191/GROUNDER.md
documentation:
  - backlog/docs/increments/doc-9 - Increment-6c-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 2120
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
type: build

Option 7 best-fit engine card (increment 6c, Engine lane). Plan: PLAN-191-v3e (Implementation Plan field).

Operator RR-1001 item 4 (2026-12-09, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), verbatim: "back - the max distance back needs to be calculated and a best fit made - same for back and up. Basement and basement underpinning required no bylaw work - whatever the existing house is."
Operator RR-1022 (MD:5432), verbatim: "TASK 191 - approved - follow the standardized approach". He approved the five items as put (Q1 to Q5; the reading line at MD:5440 is the orchestrator's, grounded by Sonnet-Rule-PLANQ and Sonnet-Rule-P191). Q1 this is the engine card. Q2 the existing house depth is the entered footprint divided by the detached wall width, its front wall at the front setback used, the assumption shown by a flag. Q3 Back keeps its fitted size and the up part is cut when room is short. Q4 Back alone is capped by the floor-space limits: this moves the approved key's Back on 9 cases and the Back price (Spec 88 and Spec 78 dated notes in the same commit). Q5 Gut job and both basement sizes are computed even when the new-house size cannot be worked out.
Operator RR-1025, verbatim: "1. done 2, a 3, TASK 510 - there is no view report in the final approved mock (or if there is let me see it?)"; item 2 is this card: a Back shallower than 3 m reads No Back fits (option A).

What it builds, in the McIncrement recipe (Spec 08 section 11.8): the McProof key first, checked by two seats. Nine catalogue rows on renovation_addition: the existing depth, the maximum distance back, the fitted depth, width, footprint, rear yard, height and main wall of the Back addition, and the up part after Back. One revision of the Back size (increment 6b, its own switch, carrying the cap and the floor), four envelope facts from the detached house rows, the envelope refusal limited to Back/Back and up and Expand (as data), the reason words existing_depth_beyond_lot, no_back_room, back_below_min_depth and fit_inputs_missing, and the flag existing_depth_from_footprint_assumed. A Back shallower than 3 m (the plate minimum setting compute_maxbld_scenarios_plate_min_dimension_m) reads No Back fits, and Back and up then counts only the up part (option A, RR-1025); the floor sits inside the same revision and switch as the cap. Expand is unchanged. Back is priced at its capped size (parcel-cost.js comment and test R1b), which is 0 where no Back fits. Nothing is shown on the page until task-138 binds the rows. The renovation CoA row (LC-49) is not built here: it is carried by task-276; Option 7 reads "Not yet available" (RR-0762 D2). The gaps-table tag R+24 is retagged to task-138 (TG3). The test-stack witness re-capture is a second job on task-533, run after this card's build (RR-1018, RR-0477). No migration, no dev step.

Ids (claimed in ~/Buildo-scratch/ids): MB-121, MF-134, round-270, round-271, round-loop1-95.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MB-121-1.json, docs/reports/panels/MB-121.json, backlog/tasks/task-191 - R6-COA-Renovation-CoA-rows-coa_status-not_applicable-no_coa_form-LC-49-on-RA-RI....md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-134-1.json, docs/reports/panels/MF-134.json, scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/building-types.json, scripts/seeds/bylaw/switchboard.json, scripts/lib/compute/maxbld/renovation.js, scripts/lib/compute/compute-maxbld-scenarios.js, scripts/lib/parcel-cost.js, docs/specs/01-pipeline/78_optimal_lot_configuration.md, docs/specs/01-pipeline/88_parcel_cost_model.md, src/tests/fixtures/layer3/increment-6/examples.json, src/tests/steps/compute_maxbld_scenarios/increment6c-best-fit.logic.test.ts, src/tests/property/reno-best-fit.property.test.ts, src/tests/steps/compute_maxbld_scenarios/increment6-renovation-examples.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment6-owner-input.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment6c-owner-inputs.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-pitched.logic.test.ts, src/tests/parcel-cost-scenario.logic.test.ts, scripts/surfaces/_schema/report-page.json, src/tests/surfaces/report-page.logic.test.ts, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json, docs/reports/golden/compute_maxbld_scenarios/post/standalone.json, docs/reports/golden/compute_maxbld_scenarios/recapture.json, docs/reports/witness/compute_maxbld_scenarios/post/standalone.trace.json, docs/reports/loop-records/1/round-95.json, src/tests/steps/compute_maxbld_scenarios/coa-mechanism.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-walls.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment6-suite-size.logic.test.ts, src/features/admin-controls/generated/logic-variable-effect.json, src/tests/steps/compute_maxbld_scenarios/increment2-revisions.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- [x] #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- [x] #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- [x] #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- [x] #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- [x] #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- [x] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-191-v3e (task-191; lane mcengine191; board head 662598c72; task-97 lane head f5af9f59b, not yet folded)

This replaces PLAN-191-v3d in full. It makes the grounder's 11 text edits (GROUNDER-o22-o24-foldcheck-v3d-handback.txt, section 2) and nothing else. Read-only: I wrote nothing, used no database and opened no env file.

**Setting confirmed:** compute_maxbld_scenarios_plate_min_dimension_m = 3.
- scripts/seeds/bylaw/layer3-catalogue.json:223 (settings entry, "Spec 78 P5.9 re-seeded (C18; item 10 B; FD-5 a), migration 316")
- scripts/seeds/logic_variables.json:10905
- docs/reference/logic-variables-registry.md:397 (value 3, "Pinned: changes only by a ruling"; RR-1025 is that ruling for additions)

**A and its switch:** A rests on RR-1025 (verbatim "2, a"). Its single switch is ruled by O-22: formula:reno_back_gfa_m2:increment_6b carries both the cap and the floor, the two cannot be switched off separately, and the switch count stays 218.

**Cites.** Cites marked [97-tip] are read at wf2/mcengine97. The key author reports `git diff 2f4c18cb3 f5af9f59b2` is empty on every input the key reads, so every v3 [97-tip] cite still holds. They are re-read after the fold (trap 4). Other cites are at board head 662598c72. Lane: engine. Type: build. Provider: claude.

**Fold history**
- v3b folded the fold check and rulings O-14 to O-17 (GROUNDER-o14-o17-foldcheck-v3-handback.txt), its eight ordered changes, and key v5 (key-table-v5.md; key-author-v5-handback.txt). F2, F3 and F6 to F12 passed in v3 and are kept unchanged. F1, F4, F5 and F13 inc#5 are fixed.
- v3c folds the O-18 to O-21 rulings and the v3b fold check (GROUNDER-o18-o21-foldcheck-v3b-triage-handback.txt).
- v3d folds the operator's answer A (RR-1025).
- v3e folds O-22 to O-24 and the v3d fold check (GROUNDER-o22-o24-foldcheck-v3d-handback.txt).

**Ids:** MB-121, MF-134, round-270, round-271 and round-loop1-95 are claimed in ~/Buildo-scratch/ids. O1 only re-reads the ledger.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

Known traps
1: applies, section 4 and section 9 commit C: re-pins named once each: catalogue rows 162 to 171 and the new tail branch (layer3-catalogue :128-147), switchboard 208 to 218 (:41) and slice(200) (:44), PINNED_SHA x3, increment5-fitted-pitched PARENT_SHA (:328), EDGES 47 to 49, PINNED_OWNERS 10 to 9 and its title (:196, :201), R1b
2: applies, section 8 and section 9 commit D: every generated output with its writer, including the witness trace file and spec-split-check --refresh
3: applies, section 9: ids MB-121 and MF-134 only, rows named in words in every subject
4: applies, header: every [97-tip] cite is re-read after task-97's fold; the key inputs are unchanged 2f4c18cb3..f5af9f59b
5: not applicable, no page-table key is added or removed; the R+24 retag changes one tag value only and the goldens move by the decl fingerprint line only
6: not applicable, the only new files are two test files and chk3 exempts test files (chk3-nothing-new.mjs:23 isTest), so no chk3 ledger row is owed
7: applies, section 4: every red test and count or exact-list pin was found by grep and is on the Files line and re-pinned
8: applies, section 6: owner facts from parcel_owner_inputs through computeLot (no dev rows, web switch off); fit facts from the same run's detached_house rows; lot depth from geometry
9: applies, section 9 commit D: report-capture.ts and report-page-capture.ts write the goldens and landing sample under the one-line gate
10: applies, (b) and section 9 O1: the Files line is written once, in the Description, after the card file name is read back
11: applies, section 9 commit D: the loop record round-95 is written once, last
12: not applicable, engine-only card with no page, sheet or form change, so no 375px or tablet layout exists to state
13: applies, section 6.3: every reason word and the flag are named with the case that produces them; page text is task-138's
14: applies, section 0 and (c): PLAN-138 4.4 and 4.5, task-97 section 11, PLAN-124 B.1 step 2, the task-533 capture gap, and the orphan homes of F12

## 0. Facts the earlier plans missed
1. **Witness capture.** Gate #44 refused task-97's build commit, so this card's capture joins task-533. It produces four files, including docs/reports/witness/compute_maxbld_scenarios/post/standalone.trace.json (witness.mjs:1032).
2. **R+24 retag under TG3.** report-page.logic.test.ts :185-205; PINNED_OWNERS at :196 and the title at :201; report-page.json :402; schema md :178.
3. **Pricing follows Q4 (F2).**
 - parcel-cost.js:416 prices reno_back_gfa_m2.
 - Its comment, R1b (parcel-cost-scenario.logic.test.ts:300) and Spec 88's "where a cap binds the back price is above what back and up shows" all state the uncapped basis.
 - RR-1022 Q4 overrules that basis. No uncapped row is kept; the three texts are edited in commit D.
4. **LC-49 stays as ruled text.** The renovation CoA row goes to task-276 (F12).

## 1. Goal, in the operator's terms
After this card and task-138, on the Option 7 card of a lot with house details:
- **Back:** the main picture draws the best-fit Back addition (B5 :1414-1423): distance back, width, rear yard, footprint, storeys, height and main wall.
- Its size is never above the floor-space limits (Q4), and its price is that capped size.
- A Back shallower than 3 m reads No Back fits, and Back and up then counts only the up part (A, RR-1025).
- **Back and up:** keeps Back first and cuts the up part (Q3).
- **Gut job and both basements:** show even where the new-house size cannot be worked out (Q5).
- **Expand:** unchanged.

Before task-138 he sees nothing move.

## 2. Rules quoted first
**Kept from v3:**
- RR-1001 item 4 (MD:5309)
- RR-1022 (MD:5432), with the orchestrator's reading line (MD:5440)
- MCINC-1 to MCINC-8
- Spec 137 §7
- MCBYLAWS-QUEUE.md:83 and :96
- Design fit: MD:641; plan-protocol.md:21
- RR-1011 item 7; RR-0762 D2
- RR-0477, RR-0709, RR-1018, RR-0544, RR-0694, RR-0839
- M-385 (133:1362), M-169 (133:379), R3-02 (133:1365), 133:1257
- fe.06 (136:49); Spec 78:983
- 00_engineering_standards.md:465 and :379
- Item 8b and UB-6 (DECISIONS-v2.md:416)
- Spec 126 Option 7 row: read, nothing in it changes

**New in v3b, amended in v3d:**
- The 3 m plate floor (Spec 78:790, :1081) is written for new-building plates. The operator ruled it applies to the Back addition too (RR-1025, answer A to O-17), so it is built.
- Plan-protocol: keep it simple, no scope creep.

**Added in v3e:**
- RR-1025, verbatim: "1. done 2, a 3, TASK 510 - there is no view report in the final approved mock (or if there is let me see it?)" (item 2 is this card).
- M-378 (docs/specs/01-pipeline/69a_mcbylaw_register.md:525): "One switchboard turns clauses, formulas, scenarios, building types and readings on or off."
- M-476 (69a:625): "A switched-off increment-2 formula row reverts its target to the increment-1 formula".

## 3. McProof key (F4)
**Source and chain.**
- Key v5 gave the chain: handcalc-reno-v5.mjs, then build/mk-fixture6.landed4.mjs.
- The build key is now the A key, v7: out-v6/examples.candidate.A.json (sha256 2f47ddd7eeb3c0a275d3790a20b1524657641bd78b74fc6bffeb38f4d90b4ba1), corrected as key v7 below.
- Fit inputs: MB119-GO2 dev capture c3-rows.tsv.
- Rulings applied (GROUNDER-PLAN-r1b part B): O-1, O-2, O-4, O-5, O-10 and O-13; O-3, O-6 to O-9, O-11 and O-12 stand; O-14 to O-17 (fold check); O-18 to O-21 (v3b fold check); O-22 to O-24 (v3d fold check).

**Key v6: built and re-checked.**
- out-v6/examples.candidate.json (B), sha256 552f46e3620b84530df701a6de1bca220586964e7357b7c82960994c178470c5.
- out-v6/examples.candidate.A.json (A), sha256 2f47ddd7eeb3c0a275d3790a20b1524657641bd78b74fc6bffeb38f4d90b4ba1.
- Contents:
- A as the build values (RR-1025), with B recorded as the values with the switch off;
- the O-16 words;
- the flag on every computed row a, b, d, f, g, with per-row flags held as RA.row_flags (O-20);
- N6-40-height moved onto N6-13;
- N6-41-zero-width added;
- A computed with addition = min(raw up + Back, rooms).
- Second seat (second-seat-v6-handback.txt) AGREES on every re-derived B item:
- N6-13 values;
- N6-40-height, every value and both refusal words;
- N6-41's Back, up_fit, five not_evaluated fit_inputs_missing rows, height 10.56 and main wall 7.748, with no flag;
- N6-04-pool, all eight rows and words;
- N6-22, all values, words and flag placement;
- the 20 Back-0 cases with no_back_room;
- the flag counts.
- The one disagreement, N6-41's width, is ruled 0 (O-21), which is the key's value.
- The second seat re-derives A, N6-41 and the six legacy lots (O-24).

**Key v7, owed before commit 0 (the grounder's list):**
1. The 7 sliver cases' height and main wall reason changes from no_back_room to back_below_min_depth (O-23).
2. N6-41-zero-width under A:
 - Back, addition, up_fit, height, main wall and total_after all read not_evaluated fit_inputs_missing;
 - width stays 0 and the five fit rows stay as in v6;
 - binds is unchanged.
3. The six legacy lots with a capped Back above 0 (N6-01-pool, N6-02-pool, N6-06-pool, N6-25-pool, N6-34-pool, F2-band-strict-lt5): Back, addition, up_fit, height, main wall and total_after read not_evaluated missing_input:env_wall_width_m under A. The four zero-Back legacy lots (N6-04-pool, N6-05-pool, N6-26-pool, N6-27-pool) are unchanged.
4. The key author restates the counts (I3, cases moved) and the sha256; the prereg takes the v7 sha256.

The second seat re-derives items 1 to 3. The 12 key-case Back values (sliver and Q4) are already agreed.

**What moves against the approved key (build A):**
- **Q4:** back_gfa moves on 9 cases. With the floor, three of them read 0, and the floor also moves four Backs Q4 never capped:

| Case | Old | New (A) | Why |
|---|---|---|---|
| L-A0175 | 52.18 | 0 | Q4 then the floor |
| UB-A0175-FIN | 52.18 | 0 | Q4 then the floor |
| N6-13 | 113.6 | 72.396 | Q4 |
| N6-20 | 222.04 | 0 | Q4 |
| N6-25-pool | 432.5 | 219 under Q4; not_evaluated missing_input:env_wall_width_m under A (O-24) | Q4, then the floor test |
| N6-30 | 136.53 | 47.978 | Q4 |
| N6-31 | 222.04 | 0 | Q4 then the floor |
| N6-34 | 91.02 | 67.978 | Q4 |
| N6-34-base | 91.02 | 67.978 | Q4 |
| L-A0289 | 31.26 | 0 | floor only |
| V-A0289-NONE | 31.26 | 0 | floor only |
| UB-SHARE | 31.26 | 0 | floor only |
| E3 | 18.72 | 0 | floor only |

- 18 cases move on Back size: 12 key cases (L-A0175, UB-A0175-FIN, L-A0289, V-A0289-NONE, UB-SHARE, E3 and N6-31 read 0; N6-13, N6-20, N6-30, N6-34 and N6-34-base take their capped values) and the 6 legacy lots (N6-01-pool, N6-02-pool, N6-06-pool, N6-25-pool, N6-34-pool and F2-band-strict-lt5) that read not_evaluated missing_input:env_wall_width_m (O-24). N6-25-pool is one of the Q4 nine; its capped 219 is superseded by not_evaluated. With the 7 Q5 cases, 25 cases move. N6-41-zero-width is a new case.
- addition_gfa moves on N6-31 (27.978 → 0, because raw up is 0 with the house at its storeys limit; total_after 147.978 → 120; O-18), and reads not_evaluated missing_input:env_wall_width_m on the 6 legacy lots. It does not move on any other case.
- I3 holds on exactly 52 cases where Back, addition and up_fit are numeric: 59 with RA computed, minus N6-41 and the 6 legacy lots (key v7).
- N6-41-zero-width reads Back and up and total_after not_evaluated although raw up (120) is above the room (72.396): the evaluator's min returns not_evaluated when any argument is undecided (evaluate-l3.mjs minMax), the key follows it, and this is a stated fixture only.
- **Q5:** 7 cases move: N6-02-analog, N6-02-analog-b, N6-05-landed, N6-06-landed, N6-14, N6-14-analog and N6-32-amb.
- RA and RE keep the house-row refusal.
- RI, RF and UB are computed.
- RB reads not_applicable basement_exists.
- Units read the stored houseplex units row (O-2): N6-05-landed, N6-06-landed and N6-14 read 1, 1 and 4. They stay not_evaluated units_max_not_stored only where the stored cap is absent (N6-02-analog).
- **binds:** unchanged on all 73 cases, because it reads the uncapped sum. N6-20 and N6-31 stay fsi_room. The A key reads fsi_room on N6-31 too.
- **Back 0 (height and main wall not_applicable no_back_room), 20 cases:** E1, E2, E4, N6-04, N6-04-base, N6-04-pool, N6-05-pool, N6-08, N6-09-low, N6-09-high, N6-10, N6-19, N6-20, N6-22, N6-26, N6-26-pool, N6-27, N6-27-pool, P71-HOLD, P71-FAIL.
- **Beyond the lot:** N6-22 only. Its existing depth is 98.0392, against 34.71 of lot depth less front setback, so existing depth and rear yard read not_evaluated existing_depth_beyond_lot, with the flag.
- N6-19 is shown: rear yard 1.7006.
- E2 is shown with the excess disclosed: existing depth 17.7781, rear yard 13.8519.
- **Sliver Backs (measured, fitted depth above 0 and under 3 m), 7 cases (key v6):**
- L-A0175 and UB-A0175-FIN: 0.6792
- L-A0289, V-A0289-NONE and UB-SHARE: 1.9962
- E3: 2.2941
- N6-31: 1.3906
- N6-40-height was a sliver in v5. It now sits on N6-13 and is not one.
- Not slivers: N6-13 (3.4806), N6-30 (3.1795), N6-34 and N6-34-base (6.7573).
- Under A (built) each reads Back 0, with height and main wall not_applicable back_below_min_depth. The B values stay recorded in key-table-v6 as the values switched off.
- **Variant A figure for L-A0289, as ruled (O-18):** up_fit = min(raw up 156.64, room 117.312) = 117.312. Among the numeric cases under A, only N6-31's Back and up total moves, to 0.
- **Edges 47 → 49:**
- N6-40-height: N6-13 with a stated l2(height_m) of 10.5 and l2(main_wall_height_m) of 7.5. This gives fitted_height_above_max (10.56) and fitted_main_wall_above_max (7.748).
- N6-41-zero-width: N6-13 with a stated wall width of 0. This is the only fixture for fit_inputs_missing; on real data no divisor is at or below 0.

## 4. Measured impact map
Unchanged from v3:
- F10 measure (the rows.js permission stop on N6-05-landed and N6-06-landed, and the suite cell there), recorded in the prereg.
- F3 re-pins and files.
- The task-188 analog files not needed: rows.js, the report-schema test and the work guard.
- E3 (:185) and E5 (:192) are the Back versus Back-and-up guards, unchanged under B. Under A, E3's Back reads 0 and its NUMBERS.RA pin moves with the key.
- The six legacy cases' NUMBERS.RA pins (N6-01-pool, N6-02-pool, N6-06-pool, N6-25-pool, N6-34-pool, F2-band-strict-lt5) also move with the key, to not_evaluated missing_input:env_wall_width_m (O-24).
- The nine rows are detail rows; their labels are owed.

## 5. Decision list
**Ruled by RR-1022: Q1 to Q5 are his approved items. The reading line is the orchestrator's.**
- Q1 yes.
- Q2 yes.
- Q3 yes.
- **Q4 yes, listed plainly for the plan review:** Back alone is capped at min(FSI room, envelope room). This moves the approved key's Back on the 9 cases in §3 and moves the Back price.
- Q5 yes.

**Settled by rule or grounder:** O-1 to O-24, the existing-depth rule, increment 6b, no fitted_family copy, no uncapped row, task-276 for the CoA row, task-533 for the capture, and TASK-160 and TASK-188 dropped.

**The operator question (O-17), now ruled A (RR-1025, verbatim: "2, a").** The question as asked: "Some Back additions come out very shallow. On the sample lot, 306 Cranbrooke Ave, the floor-space limit leaves a Back only 0.7 m deep. On the lot we call A0289 the house sits within 2 m of the depth limit, so the Back is 2.0 m deep and 31 sq m, where the mock draws 4.5 m. Should the report show every such Back as computed (B), or show No Back fits for any Back under 3 m, which removes those Backs and can shrink Back and up (A)? Recommend B: it shows what the by-law allows and adds no rule of its own."

**What A adds to the build:**
- the floor term in reno_back_gfa_m2 (0 when the fitted depth is under lv(compute_maxbld_scenarios_plate_min_dimension_m));
- addition = min(raw up + Back, rooms);
- the word back_below_min_depth with its case.

The switch is one, ruled by O-22: the 6b switch carries both the cap and the floor. No operator question remains.

## 6. What is built (A, RR-1025)

### 6.1 Formulas
New rows are on renovation_addition, appended after catalogue row 161, increment '6', each with its own ON switch.

- **a. reno_ex_depth_m** = ex_footprint_m2 ÷ env_wall_width_m. It reads not_evaluated existing_depth_beyond_lot when greater than lot_depth_m − env_front_setback_m.
- **b. reno_back_distance_max_m** = max(0 m; env_buildable_depth_m − ex_footprint_m2 ÷ env_wall_width_m). It reads the facts directly, so it stays a decided 0 on N6-22.
- **c. reno_back_gfa_m2**, revision increment '6b' (switch formula:reno_back_gfa_m2:increment_6b). Write C = min(reno_back_footprint_m2 × reno_back_storeys; reno_fsi_room_m2; reno_envelope_room_m2). Then the value is:

if(C = 0 m2; 0 m2; if(C ÷ reno_back_storeys ÷ env_wall_width_m < lv(compute_maxbld_scenarios_plate_min_dimension_m); 0 m2; C))

- It tests decided zero first, then the floor (O-24).
- The floor term is inside the revision, in the buildable_width_m:increment_5 form (:236). The 6b switch carries both the cap and the floor (O-22).
- reno_addition_gfa_m2 keeps its text: min(reno_up_gfa_m2 + reno_back_gfa_m2; rooms) now reads the floored Back, which is A's addition = min(raw up + Back, rooms) with no row edit.
- Where the floor does not act, its value is unchanged, because min(up + min(b, R), R) = min(up + b, R).
- **d. reno_back_depth_fit_m** = reno_back_gfa_m2 ÷ reno_back_storeys ÷ env_wall_width_m.
- **e. reno_back_width_m** = env_wall_width_m.
- **f. reno_back_footprint_fit_m2** = reno_back_depth_fit_m × env_wall_width_m.
- **g. reno_back_rear_yard_m** = lot_depth_m − env_front_setback_m − ex_footprint_m2 ÷ env_wall_width_m − reno_back_depth_fit_m. It reads not_evaluated existing_depth_beyond_lot when the existing depth runs past lot_depth_m − env_front_setback_m.
- **h. reno_back_height_m**, one expression (O-23):

if(reno_back_gfa_m2 = 0 m2; not_applicable(if(C > 0 m2; back_below_min_depth; no_back_room)); <the height_fit_m form (:291) with reno_back_storeys and l2(height_m)>)

The catalogue holds no not_applicable() expression form today (layer3-catalogue.json has none; evaluate-l3.mjs:317 lists the status). The row's declared form is fixed at commit D and proven by validateCatalogue (T1) and T4.
- **i. reno_back_main_wall_m**: the same guard and word choice. Otherwise the main_wall_height_fit_m form (:362) with min(reno_back_storeys; env_wall_storeys) and l2(main_wall_height_m).
- **j. reno_up_fit_gfa_m2** = max(0 m2; reno_addition_gfa_m2 − reno_back_gfa_m2).

**Guards:**
- Any divisor at or below 0 (env_wall_width_m, reno_back_storeys) gives not_evaluated fit_inputs_missing, both in renovation.js and in the catalogue. That guard and the not_evaluated fact form carry the safety. No fact bound is declared: a bound is two setting ids (evaluate-l3.mjs:424-433), which no card names (O-21).
- O-24 (evaluate-l3.mjs:522: a not_evaluated condition is returned as it stands): a floor test that divides by a wall width that is 0 or missing is undecided. Where C is above 0:
- a wall width at or below 0 makes rows c, h, i and j, reno_addition_gfa_m2 and reno_total_after_m2 read not_evaluated fit_inputs_missing (N6-41-zero-width);
- a missing wall width makes them read not_evaluated missing_input:env_wall_width_m (the six legacy lots).

Where C is 0 the Back is a decided 0 and nothing is undecided (the four zero-Back legacy lots).
- Back storeys: R zones are capped at the house's storeys (Spec 78:1192); other zones use storeys_max. The main wall uses min(storeys, wall storeys).
- Identity I1 names the uncapped reno_back_footprint_m2.

### 6.2 Files and code
- **building-types.json `renovation`:**
- `fit_rows` {depth_m: buildable_depth_m, wall_width_m: front_rear_wall_width_m, front_setback_m: front_setback_used_m, wall_storeys: wall_storeys};
- four facts: env_buildable_depth_m, env_wall_width_m, env_front_setback_m, env_wall_storeys;
- `envelope_gated` [renovation_addition, renovation_expand];
- the §6.3 words and the flag.
- **renovation.js [97-tip]:**
- the :72 refusal applies to the gated types only;
- RA gains ex_depth, back_distance_max, back_depth_fit, back_width, back_footprint_fit, back_rear_yard, back_height, back_main_wall and up_fit_gfa;
- back_gfa is capped, then floored at the plate minimum read from the settings (arm L: no literal 3); binds stays on the raw sum;
- renovationInputs passes the fit facts, using the {not_evaluated} form for a non-number;
- arm L.
- **Compute step:** renovationOf (:457-485) reads R.fit_rows, with no status merge.
- **Catalogue:** the nine rows, the revision, four facts, two audit entries (the :145-146 form) and the declared words and flag (M-480).
- **switchboard.json:**
- ten switches, ON;
- the revision switch reason is "6b is the ordering slot after 6", plus "carries the cap (RR-1022 Q4) and the 3 m floor (RR-1025)";
- :161 ruling becomes "M-206; M-211(2) as amended by RR-1022 Q4; item 1".
- **report-page.json:402:** "task-138".

### 6.3 Final words (O-16), each with the case that produces it

| Word | Status | Rows | Producing case |
|---|---|---|---|
| existing_depth_beyond_lot | not_evaluated, carries the flag | a, g | N6-22 |
| no_back_room | not_applicable | h, i | N6-20, E2, and the other 18 Back-0 cases |
| back_below_min_depth (A, RR-1025) | not_applicable | h, i | L-A0175 (and the other 6 sliver cases) |
| fit_inputs_missing | not_evaluated | a, b, c, d, f, g, h, i, j and reno_addition_gfa_m2 | N6-41-zero-width |
| missing_input:<fact> (existing evaluator word, catalogue :107) | not_evaluated | a, b, d, e, f (env_wall_width_m; b env_buildable_depth_m), g (missing_input:lot_depth_m) | N6-04-pool |
| missing_input:env_wall_width_m (under A, capped Back above 0) | not_evaluated | c, h, i, j and reno_addition_gfa_m2 | N6-25-pool (and the other 5 legacy lots) |
| missing_input:env_wall_storeys | not_evaluated | i | H-A0097-1, H-A0097-2, COV-1, E5, N6-23 |
| fitted_height_above_max, fitted_main_wall_above_max (existing, :141-142) | not_evaluated | h, i | N6-40-height |
| units_max_not_stored (existing) | not_evaluated | RI units | N6-02-analog |

On N6-04-pool, rows h and i read not_applicable no_back_room (Back 0).

**Flag existing_depth_from_footprint_assumed (F6; M-386, R3-02):**
- It is declared by input_flags on env_wall_width_m in rows a, b, d, f and g only, not on e. It is carried on each of those rows wherever the row is computed.
- It rides with the reason only on existing_depth_beyond_lot values (N6-22 rows a and g). Values that are missing_input or fit_inputs_missing carry no flag, because nothing was assumed to produce them (O-19).

**Owed to task-138:**
- the page text of every word and of the flag;
- feet and metres (metric is stored);
- the B12 "Not yet available" text.

### 6.4 Design fit
Unchanged. Each designed figure has its row: Addition, Width, Rear, Footprint, storeys, Height, Main wall height and Back Size. The supporting rows are ex_depth, distance and up_fit.

## 7. Tests written into the plan (A, RR-1025; 4 dp)
**T1 (increment6c-best-fit.logic.test.ts), static:**
- 171 rows, with the nine ids at 162-170;
- 218 switches, with :44 slice(200);
- the four facts; envelope_gated;
- the words and flag declared; validateCatalogue returns [];
- revision increment '6b', whose expression reads lv(compute_maxbld_scenarios_plate_min_dimension_m);
- the flag present on rows a, b, d, f and g on every case where the row is computed (asserted case by case over the key), and present with the reason on N6-22 rows a and g;
- T1 compares each result row's flags array (renovation.js:47, :210) with the key's RA.row_flags {row: [flag]} for that case, for every case (O-20).

**T2, identities:**
- I1: unrounded distance × W = reno_back_footprint_m2 (48 cases).
- I2: depth_fit ≤ distance (48 cases).
- I3: up_fit + back = addition (52 cases; the key author states the exact number from v7).

**T3, from key-table-v6 A values (RR-1025) with the key v7 corrections; B values only where A equals B:**

| Case | back | depth | foot | ex_depth | dist | width | rear | height | wall | up_fit |
|---|---|---|---|---|---|---|---|---|---|---|
| L-A0175 | 0 | 0 | 0 | 12.5095 | 4.4905 | 5.81 | 16.6905 | NA back_below_min_depth | NA back_below_min_depth | 7.892 |
| L-A0289 | 0 | 0 | 0 | 15.0038 | 1.9962 | 5.22 | 12.5012 | NA back_below_min_depth | NA back_below_min_depth | 117.312 |
| E3 | 0 | 0 | 0 | 14.7059 | 2.2941 | 4.08 | 20.0041 | NA back_below_min_depth | NA back_below_min_depth | 37.044 |
| H-A0097-1 | 175.0734 | 6.1648 | 58.3578 | 10.8352 | 6.1648 | 9.4663 | 11.11 | 8.048 | NE missing_input:env_wall_storeys | 205.14 |
| N6-13 | 72.396 | 3.4806 | 18.099 | 11.5385 | 5.4615 | 5.2 | 12.531 | 10.56 | 7.748 | 0 |
| N6-31 | 0 | 0 | 0 | 5.9642 | 11.0358 | 5.03 | 28.1158 | NA back_below_min_depth | NA back_below_min_depth | 0 |
| N6-20 | 0 | 0 | 0 | 5.9642 | 11.0358 | 5.03 | 28.1158 | NA no_back_room | NA no_back_room | 0 |
| E2 | 0 | 0 | 0 | 17.7781 | 0 | 11.2498 | 13.8519 | NA no_back_room | NA no_back_room | 182.494 |
| N6-19 | 0 | 0 | 0 | 26.4094 | 0 | 9.4663 | 1.7006 | NA no_back_room | NA no_back_room | 0 |
| N6-22 | 0 | 0 | 0 | NE existing_depth_beyond_lot (flag) | 0 | 4.08 | NE existing_depth_beyond_lot (flag) | NA no_back_room | NA no_back_room | 0 |
| N6-04-pool | 0 | NE missing_input:env_wall_width_m | NE same | NE same | NE missing_input:env_buildable_depth_m | NE missing_input:env_wall_width_m | NE missing_input:lot_depth_m | NA no_back_room | NA no_back_room | 10.32 |
| N6-25-pool | NE missing_input:env_wall_width_m | NE missing_input:env_wall_width_m | NE same | NE same | NE missing_input:env_buildable_depth_m | NE missing_input:env_wall_width_m | NE missing_input:env_front_setback_m | NE missing_input:env_wall_width_m | NE missing_input:env_wall_width_m | NE missing_input:env_wall_width_m |
| N6-40-height | 72.396 | 3.4806 | 18.099 | 11.5385 | 5.4615 | 5.2 | 12.531 | NE fitted_height_above_max | NE fitted_main_wall_above_max | 0 |
| N6-41-zero-width | NE fit_inputs_missing | NE fit_inputs_missing | NE fit_inputs_missing | NE fit_inputs_missing | NE fit_inputs_missing | 0 | NE fit_inputs_missing | NE fit_inputs_missing | NE fit_inputs_missing | NE fit_inputs_missing |

Notes on T3:
- N6-31's addition reads 0 and its total_after 120 under A.
- On N6-25-pool, addition and total_after read NE missing_input:env_wall_width_m.
- On N6-41-zero-width, addition and total_after read NE fit_inputs_missing, and binds stays fsi_room.
- The second seat re-derives the A values before commit C (launch precondition 2).

T3 also carries the Q5 cases:
- **N6-02-analog:** RI 1/1/2; units NE units_max_not_stored; suite 22.95; RB NA basement_exists; RF 60; UB 60, gfa_after 60, storeys_after 1; RA and RE NE "house row exception_not_authored:900.5.10(122)".
- **N6-05-landed, N6-06-landed, N6-14:** units 1, 1 and 4 on RI, RF and UB.
- The key v6 author fills N6-41's values; the second seat re-derives them.

**T4:** one case per §6.3 row, asserting exact status and reason, through renovationResults and through the step with owner_input planted. The word choice in rows h and i is proven both ways: back_below_min_depth on L-A0175 and no_back_room on N6-20. fit_inputs_missing on rows c, h, i, j and the addition is proven on N6-41-zero-width, and missing_input:env_wall_width_m on the same rows on N6-25-pool.

**T5:** switch formula:reno_back_gfa_m2:increment_6b off on L-A0175. With the switch off, both the cap and the floor are removed:
- back 52.18, depth 4.4905, foot 26.09, rear 12.2, up_fit 0 (clamped), height 5.536, wall 5.236;
- the trace lists the switch off (rows.js:392).

**T6:** binds on all 73 cases equals the approved key; by name, N6-20 fsi_room and N6-31 fsi_room.

**T7:** token-equality lock. Rows h and i, without the Back-0 guard, equal height_fit_m and main_wall_height_fit_m after these substitutions:
- storeys_fit → reno_back_storeys
- height_max_m → l2(height_m)
- wall_storeys_fit → min(reno_back_storeys; env_wall_storeys)

**Property test (src/tests/property/reno-best-fit.property.test.ts, fast-check).** Over random inputs with W > 0:
- back ≤ min(raw, rooms);
- depth_fit ≤ distance at 4 dp;
- I1 and I3;
- rear + ex_depth + depth_fit + FS = lot depth when all rows are computed;
- no ±Infinity or NaN;
- back = 0 or depth_fit ≥ the plate minimum (A, RR-1025).

**Re-pins and edits:**
- the §4 F3 pins;
- increment6-renovation-examples: NUMBERS.RA; EDGES 47 → 49 (:114);
- increment6-owner-input :241-254: RA and RE refused, the rest computed;
- increment6c-owner-inputs MAP;
- R1b becomes: "R1b a cap binds (reno_back_gfa_m2 60 capped, reno_addition_gfa_m2 60): Back prices its capped 60 m2 = $258,360.00 (RR-1022 Q4)", with total 258360 and area 60 on both lines.

A moves no further pin: the switch count stays 218, and the PINNED_SHA values move with the catalogue and switchboard edits already listed.

## 8. Ids and Files
- Ids are claimed (header).
- Files are as v3, with the four capture files. A adds none.
- MB-121.json goes in commit D (F9). The MF pair goes in commit 0b.
- The task file name is the board's exact name: `task-191 - R6-COA-Renovation-CoA-rows-coa_status-not_applicable-no_coa_form-LC-49-on-RA-RI....md`. The four dots before `md` are part of the file name on disk (`ls` and `od -c` show "R A - R I . . . . m d"); they are not an abbreviation.

## 9. Commits in order
1. **O1 (orchestrator):**
 1. Re-read the ledger.
 2. Write the queue rows MB-121 and MF-134.
 3. Card-tool edits: title, dependencies, labels, and the RR-1022 note.
 4. Read the card file name back with `ls backlog/tasks | grep '^task-191 - '`. If the retitle renamed the file, use the new name.
 5. Write the Description (b) once, with that name on its Files line.
 6. Write the notes in (c).
 7. Make the plan-prep commit of the review folder.
 8. The operator's §5 question: done (RR-1025).
 9. Get the GROUNDER-PLAN-2 re-ruling, then OPT, then the dry run.
2. **Commit 0:** prereg-MB-121-1.json alone with the task file. It carries the ruled rules[], the §3 and §4 moves, the seven O-4 cases, the F10 result and the key v6 sha256 (the A key, v7).
3. **Commit 0b:** prereg-MF-134-1.json and panels/MF-134.json, with the task file.
4. **Commit C (red):**
 - examples.json (key v7, A);
 - increment6c-best-fit.logic.test.ts (T1 to T7);
 - the property test;
 - the §7 re-pins and edits;
 - red.out;
 - `npx vitest run` on the named files.
5. **Commit D:**
 - code, in order: building-types → switchboard (with :161) → catalogue → renovation.js → compute step → parcel-cost.js comment → report-page.json retag → Spec 78 and Spec 88 notes;
 - each generator `--write` then `--check`, in order:
   - generate-bylaw-layer2-input → generate-amendment-index → the table_version re-bind
   - seed-report-v2
   - report-schema
   - report-fields
   - report-capture.ts and report-page-capture.ts
   - generate-bylaw-handbook --check
   - spec-split-check --refresh, then --check
 - then: panels/MB-121.json; the four capture files from task-533; the PASS/FAIL list; round-95 last.
 - Subject: `feat(78_optimal_lot_configuration): MB-121 Option 7 best fit: the fitted Back and its distance back, Back capped by the floor-space limits and priced capped, the up part cut first, Gut job and basements without the new-house size (task-191)`.
6. **Then:** station, output review in 2 parts, a separate grounder, close, fold.

## 10. Size
- Part 1: about 68,000.
- Part 2: about 62,000.
- Total: about 130,000 (GUESS), in 2 parts.
- Risk: explained-diffs.json may need one size ruling.

## 11. Collisions and launch preconditions
**Collisions:**
- As in v2: the Report lane (132, 520, 485, 525, 277), task-138, and task-533/496 on the test stack.
- task-531 (BUILT, not folded): whichever lands second re-runs report-fields --write.

**Launch preconditions:**
1. task-97 folded.
2. Key v7, with the second seat's re-derivation of its items 1 to 3.
3. The impact map and F10.
4. The ledger re-read.
5. GROUNDER-PLAN-2, OPT and the dry run.
6. No Report card in its review window on a shared path.
7. His §5 answer: A, given (RR-1025). Before commit C: key v7 (the sliver reasons renamed to back_below_min_depth; N6-41 and the six legacy lots per O-24) and the second seat's A re-derivation.

## (d) What the close needs beyond the code

| # | What | Who | When |
|---|---|---|---|
| 1 | Key v6 (B default, O-16 words, flag on every computed a/b/d/f/g, N6-40-height on N6-13, N6-41-zero-width, A held); second seat re-derives N6-40, N6-41, N6-04-pool and the flag and word rows | key author lane, second seat | now, in scratch |
| 2 | GROUNDER-PLAN-2 at the v3b hash, OPT, dry run | orchestrator | now; dry run after task-97's fold |
| 3 | O1: ledger re-read, queue rows, card edits, file-name read-back, Description, notes in (c) | orchestrator | now |
| 4 | The §5 question, A or B | operator (typed); orchestrator asks | done: A, RR-1025 |
| 5 | Witness re-capture on task-533 (pin, builder lane, re-run seat, preflight, run, compare, four files) | orchestrator, builder lane, seat | job folder in parallel with the build; run after 191's build commit is staged and after task-533's task-97 job has PASSed |
| 6 | Start-time word for that test-stack run (task-533 step 5 form) | operator, typed | when item 5 is ready |
| 7 | Lane copies the four files, re-runs the step check and loop dry run, commits D; round-95 last | lane | after item 5 PASS |
| 8 | Station, output review in 2 parts (one size ruling only if a bound is exceeded), separate grounder, close BUILT | lane, then orchestrator | after item 7 |
| 9 | Fold, queue row, test-stack undo | orchestrator | after the close, outside a Report card's window |
| 10 | Key v7 (the grounder's items 1 to 4) and the second seat's re-derivation of items 1 to 3 | key author lane, second seat | now, in scratch; before commit C |

Not needed: migration, J6, dev GO, a Layer 2 night. The task-496 refresh is not a close condition. The push stays the operator's.

Plan review round 1: 60 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-191/GROUNDER-PLAN.md; triage docs/reports/reviews/task-191/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 MED folded one case per §6.3 ro
plan-compliance-agents-s5-1to3#4 MED folded the rows.js permissi
plan-compliance-bylaw-133-p2#6 MED folded in rows a, b, d, f a
plan-compliance-bylaw-133-p2#8 MED folded existing_depth_beyon
plan-compliance-bylaw-133-p3#2 MED folded MB-121.json goes in
plan-compliance-ms-6c#2 MED folded the F10 result and t
plan-compliance-ms-6c#6 MED folded Back is priced at it
plan-compliance-step-132#3 MED folded prereg-MF-134-1.json
plan-engineering-eng-all#1 MED folded src/tests/property/r
plan-engineering-eng-all#3 MED folded Spec 78 and Spec 88
plan-error-paths#1 MED folded N6-13 with a stated
plan-error-paths#4 MED folded up_fit 0 (clamped),
plan-ux#1 MED folded reno_back_gfa_m2 ÷ r
integration#1 HIGH folded parcel-cost.js comme
integration#2 HIGH folded src/tests/steps/comp
integration#3 HIGH folded 171 rows, with the n
integration#4 MED folded 218 switches, with :
integration#5 HIGH folded docs/reports/witness
integration#6 MED folded no fitted_family cop
integration#7 MED folded revision increment '
integration#8 MED folded task-531 (BUILT, not
reality-check#1 HIGH folded It reads not_evaluat
reality-check#2 MED folded Some Back additions
reality-check#3 MED folded N6-20 and N6-31 stay
regression#1 HIGH folded Back prices its capp
regression#2 MED folded M-206; M-211(2) as a
regression#3 HIGH folded The renovation CoA r
regression#4 MED folded TASK-160 and TASK-18
regression#5 MED folded task-276 for the CoA
regression#6 MED folded The task-496 refresh
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-09 (orchestrator; M-246, prior text kept; RR-1022, PLAN-191-v2): the card is retitled and its Description replaced from PLAN-191-v2. Prior title: R6-COA Renovation CoA rows: coa_status = not_applicable:no_coa_form (LC-49) on RA RI.... Prior Description, verbatim:
Full title: R6-COA Renovation CoA rows: coa_status = not_applicable:no_coa_form (LC-49) on RA RI RB now; RE RF UB after the Q6 approval (LC-49 names three rows, so six ids is an amendment, panel C); reuses the CoA mechanism of increment 1-2, renovation half only

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: [object Object]

Plan text at the snapshot: WAITING on inc1-2 CoA rows; RE RF UB part waits on R6-Q6 (no pack line supports a regression-pass hold)
landingPush: push 9a (8.20a, with CO.2)
slicePart: (7) CoA per option
planNote: coa: dependsOn ["CO.2","6c.6","7.20"] (alias SL-COA-S123 mechanism resolves to CO.2; the semi renovation line (SL-COA-S56) folds in and waits the 7.20 semi type (seat I, G: no separate task))
planNote: coa: landingPush push 9a (with CO.2) (the seed window, not push 9)
planNote: integrate: dependsOn ["CO.2","6c.6","7.20"] (lane patch intended set (inc-plan/*/seq-patch.json changes[]), not applied because merge-inc.mjs reads only "add ..." text, not a JSON array)
planNote: integrate: landingPush push 9a (8.20a, with CO.2) (coa/PUSHES.md: R6-COA rides 9a with CO.2; 6/PUSHES.md row "9" is superseded; 8.20a depends on R6-COA)
who (plan text): lane

Dated note 2026-12-09 (orchestrator; RR-1022, MORNING-DECISIONS.md:5432, operator, verbatim: "TASK 191 - approved - follow the standardized approach"; reading at :5440, the orchestrator's, grounded by Sonnet-Rule-PLANQ and Sonnet-Rule-P191): the five items put to him (Q1 to Q5, PLAN-138-191-handback.txt:267-271) are approved as recommended. Q4 (Back alone capped by the floor-space limits) moves the approved McProof key's Back on 9 cases (L-A0175, UB-A0175-FIN, N6-13, N6-20, N6-25-pool, N6-30, N6-31, N6-34, N6-34-base) and the Back price. One operator question is pending (O-17): whether a Back under 3 m reads No Back fits (A) or is shown as computed (B, recommended, built as the default); the floor is pending and not built. Prior Description kept as text (M-246).

Dated note 2026-12-09 (orchestrator; RR-1025, operator, verbatim: "1. done 2, a 3, TASK 510 - there is no view report in the final approved mock (or if there is let me see it?)"; item 2 is this card): this note supersedes the RR-1022 note of the same date above on one point only. The operator answered O-17 with A: a Back shallower than 3 m (compute_maxbld_scenarios_plate_min_dimension_m) reads No Back fits, and Back and up then counts only the up part. The floor is built inside the Back revision (switch formula:reno_back_gfa_m2:increment_6b). It moves the Back to 0 on 7 key cases (L-A0175, UB-A0175-FIN, L-A0289, V-A0289-NONE, UB-SHARE, E3, N6-31) and N6-31's Back and up to 0. The rest of the RR-1022 note stands.

2026-12-09 taken on the board at lane launch (lane mcengine191, worktree /Users/brettpreston_macmini/Buildo-wt-mcengine191, branch wf2/mcengine191), RR-0240

2026-12-09 taken on the board at lane launch (lane mcengine191, worktree /Users/brettpreston_macmini/Buildo-wt-mcengine191, branch wf2/mcengine191), RR-0240

2026-12-09 lane mcengine191, records commit (MF-134): prereg-MF-134-1.json (round 270) and docs/reports/panels/MF-134.json, CoA totals copied by script from prereg-MF-131-2.json (round 268). Order note: the MF records commit lands before the MB-121 prereg commit, because the loop gate joins the build commit to the prereg its parent adds (scripts/analysis/mcbylaws-loop/loop-gate-context.mjs findPreregFor, head-prereg; precedent task-97 b23849dd4 then 6dd806cd0); the plan's commit 0 and 0b swap places, nothing else changes. McProof key v7 verified at launch: sha256 8c39fad41accb311b6475abc2ab6f6b51bb308012ff7b98e75c40df50f876421.

2026-12-09 lane mcengine191, commit 0 (MB-121): prereg-MB-121-1.json (round 271) alone with the task file: rules[] M-169, M-192, M-196, M-206, M-211, M-378, M-385, M-386, M-415, M-476, M-480 (each RULED in Spec 69a, checked with cite-parse isRuled); the key v7 moves (25 cases), the O-4 cases, the F10 static measure (no renovation catalogue row is status-form, so the rows.js permission branch never reaches a renovation type; the suite cell is the declared cross-class read) and the key v7 sha256.

2026-12-09 lane mcengine191, commit C (red, session 2): the red tests written to PLAN-191-v3e section 7 (T1 to T7 in increment6c-best-fit.logic.test.ts, the property test reno-best-fit.property.test.ts, examples.json replaced by McProof key v7 sha256 8c39fad41accb311b6475abc2ab6f6b51bb308012ff7b98e75c40df50f876421, and the named re-pins: layer3-catalogue 162 to 171 and the 162-170 branch, switchboard 208 to 218 and slice(208), EDGES 47 to 49 and NUMBERS.RA, increment6-owner-input envelope refusal on RA and RE only (RR-1022 Q5), increment6c-owner-inputs MAP, PINNED_OWNERS 10 to 9, R1b capped). Red is the refused commit attempt (lane folder red.out); the tests land with the code in commit D, because the loop gate joins the build commit to the prereg its parent adds (loop-gate-context.mjs headPreregTask; task-97 precedent 0397d6e7b on 6dd806cd0). Rows h and i follow ruling Sonnet-Rule-D191 (route A): refuse words declared as not_applicable words in building-types.json renovation, the status restated by renovation.js notApplicableResult.

2026-12-09 deviation (plan correction ruled by the grounder Sonnet-Rule-D191; not an operator ruling; the Plan field is not edited): the plan's "A moves no further pin" missed four pins. The 6b revision of reno_back_gfa_m2 makes validateCatalogue(seeds, ['1', '2', '3', '4', '5', '6']) report "row reno_back_gfa_m2 revision 6b: increment 6b is not a known increment" (scripts/lib/compute/maxbld/catalogue.js:364), so five lines in four test files take the one-token re-pin ['1', '2', '3', '4', '5', '6', '6b'] with a dated comment: coa-mechanism.logic.test.ts:241, increment5-fitted.logic.test.ts:119 and :121, increment5-fitted-walls.logic.test.ts:194 and :198, increment6-suite-size.logic.test.ts:206 (all under src/tests/steps/compute_maxbld_scenarios/). The four files join the Files line through the backlog CLI. Basis: RR-0570 (every file that reads what the plan moves belongs on the list) and the task-130 ruling by Knot-Rule-S130 (commit a8d2dcaff, a named re-pin the plan missed, recorded as a deviation); this ruling by Sonnet-Rule-D191 (GROUNDER-D191-files-line-and-capture.txt). The other validateCatalogue callers were checked by a lane node check against the HEAD seeds (no argument: 0 violations now and at HEAD; the short lists ['1'], ['1','2'], ['1','2','3'] gain only increment-not-known lines, which those tests filter out or compare by length): no fifth path. To be told to the output review.

2026-12-09 deviation (plan correction ruled by the grounder Sonnet-Rule-D191, third ruling GROUNDER-D191-stale-generated-file.txt; not an operator ruling; the Plan field is not edited): the generated file src/features/admin-controls/generated/logic-variable-effect.json (writer scripts/generate-logic-variable-effect.mjs) is moved by this change: the 6b revision of reno_back_gfa_m2 and renovation.js now read the setting compute_maxbld_scenarios_plate_min_dimension_m, so its stale 'takes effect at cutover' badge entry is removed (7 lines; step check fast invariant #53 VARIABLE-EFFECT found it on the capture job's dry run). Regenerated, --check exit 0; the path joins the Files line through the backlog CLI. Basis: Spec 137:226 (every generated output the change moves is on the Files line with its generator), RR-0570, the task-130 ruling by Knot-Rule-S130 (commit a8d2dcaff), this ruling by Sonnet-Rule-D191. Every other generator's read form was re-run on the final tree and is current. To be told to the output review.

2026-12-09 lane mcengine191, build commit (commit D with the commit C tests): the work of PLAN-191-v3e sections 6 and 7 with the three Sonnet-Rule-D191 rulings (route A for rows h and i; the four validateCatalogue pins; the logic-variable-effect file). Test-stack witness re-capture DB job MB121-RECAP (task-533 form; test stack only): PASS 2026-12-09 18:08:51 (teststack/PASS.txt: rows 851003, lots 1921, 443 a lot, new rows 0; first run 1921|0|851003, rerun 1921|0|0; runs 4477 and 4478; checkrows PASS; golden-25 150/150; migrations applied by the job 339:0 340:0), taken on the pinned index (HEAD cb366e274, git diff --cached sha256 f3c8a995b5a48ffe8b905de75cb01b8822557b24210b215081f1e8825c1e916c, 144 files); hooks-only rehearsal on the same set passed (hooks-check.out: 148 staged files, step-validate --staged rc 0, gate --ci rc 0). The four capture files copied byte for byte; the witness _catalog.json stays out (RR-0779). Step check --fast on the final tree: 17/17, #44 WITNESS PASS. Loop record round-95 written last by the loop tool (revert; 1194 cases, 790 pass, 404 fail, every status and got_sha equal to round-94). Red: lane folder red.out (the refused commit C attempt).

2026-12-09 deviation (plan corrections ruled by the grounder Sonnet-Rule-D191, fourth ruling GROUNDER-D191-build-refused.txt; not an operator ruling; the Plan field is not edited; to be told to the output review). (1) After the first capture the build commit attempt was refused by the McBylaws gate literal scan (13 lines FAIL:L:string in renovation.js bestFit); its named remedy was applied (the fit input names from renovation.fit_rows and an object literal; the scan then 0 FAIL). Differential check, lane node tool tools/diffren.cjs: renovation.js of the captured tree (from MB121-RECAP lane-C-staged.patch) against the staged one, renovationResults and renovationInputs deep-equal on every value, word, flag and trace over 50,075 inputs (the 75 key cases and 50,000 fast-check inputs, seed 191, with missing, zero and negative fit inputs, envelopes not computed, all basement kinds and zones): 0 differences. (2) O2: increment2-revisions.logic.test.ts:53 V1 pins the list of rows carrying revisions; reno_back_gfa_m2 joins it (named re-pin with a dated comment, the a8d2dcaff precedent, RR-0570); the file joins the Files line. (3) O3: increment5-fitted-family.logic.test.ts:75 requires every row id with _fit to be declared by the fitted family; reno_back_depth_fit_m, reno_back_footprint_fit_m2 and reno_up_fit_gfa_m2 join layer3-catalogue.json fitted_family.outside (the existing outside precedent; no copy, no rename, no test-side list); catalogue PINNED_SHA re-pinned; table_version moved e51fd282eb53 to 5aeb0e68f3ba (Layer 2 input and amendment index rewritten, expected-172, expected-4d and the storage-gate record re-bound), report-v2.decl.json and the report and page goldens with the landing sample re-written (fingerprint lines); every other generator check current. (4) Because the catalogue change moves catalogue_sha in every stored row stamp, the committed capture is taken again once on this final staged tree (a second MB121-RECAP start, its own operator start word). (5) O1 (row i word on H-A0097-1, H-A0097-2, COV-1, E5: engine condition_unknown:flat_or_shallow_roof against key v7 missing_input:env_wall_storeys) is with the operator; the key, the row and the test are unchanged, and that one test still fails.

2026-12-09 key v9 and a pinned engine divergence (rulings Sonnet-Rule-D191 five and six, GROUNDER-D191-key-v9-and-order.txt and GROUNDER-D191-engine-word.txt; operator RR-1053 (four lots) and RR-1054 item 1 (N6-23); not an edit of the Plan field or the card body; to be told to the output review and the output grounder). (1) src/tests/fixtures/layer3/increment-6/examples.json is McProof key v9, sha256 a8143f986814c20c260bebfc8d68a6e0af7c05113b5ddaeaccc0441fb9832761 (replaces v7 8c39fad4...): the Back main wall of H-A0097-1, H-A0097-2, COV-1, E5 and N6-23 reads not_evaluated condition_unknown:flat_or_shallow_roof (was missing_input:env_wall_storeys); five lines differ, no status or number moves; no case now produces missing_input:env_wall_storeys. The prereg-MB-121-1.json o4_cases line is superseded by RR-1053 and RR-1054 item 1 for these five lots; the prereg file is not edited (it is pinned at HEAD by the round record). No capture input reads the fixture. (2) Map defect (Spec 08 section 11.8 MCINC-3): the plan has the engine (renovationResults) equal the key and the catalogue rows, but the engine has no Layer 2 cell input, so on these five lots it gives missing_input:env_wall_storeys while the catalogue rows (and so every stored row) read the cell's condition word. The engine's back_main_wall is dead output: the step reads the engine only through renovationInputs, which keeps each type's status, reason and flags (renovation.js:255-279; the core reads renovationInputs at compute-max...js:491), so the word reaches no stored row, flag, trace or page. No code change. (3) Tests: increment6c-best-fit and increment6-renovation-examples hold a named constant ENGINE_WALL (the five ids, the engine's own word, not derived from the key): the engine column asserts that word exactly on back_main_wall of those five only, and one test per file fails if the engine word ever equals the key word; the key and catalogue columns and the real step assert the v9 word (no skip). The catalogue harnesses of increment6c-best-fit and increment6c-owner-inputs feed the five lots a stored not_evaluated main_wall_height_m cell with reason condition_unknown:flat_or_shallow_roof (a named five-id table, never keyed on the key's word); increment6c-owner-inputs has no engine back_main_wall comparison (the engine is read there for refusal flags and units only), so it holds the cell table only. T3 (H-A0097-1) and T4 (E5) expected words are the v9 word. (4) Lane proofs, node and tsx scripts, not the test runner: catalogue path 75 cases 0 mismatches against v9 (values, words, flags); engine path 0 mismatches apart from the five pinned; real step on the 26 golden-lot examples, 312 row cells, 0 mismatches (the four golden five-lot cases read the v9 word). No seed, compute library, renovation.js, catalogue, step file, descriptor or notes byte changed, so the second capture (pin d11837bb) stands.

2026-12-10 deviation (ruling Sonnet-Rule-D191, seventh, GROUNDER-D191-attempt4.txt; not an operator ruling; Plan field and body not edited; to be told to the output review and the output grounder): commit attempt 4 was refused by the steps suite at increment6-owner-input.logic.test.ts:313 (its per-example engine loop compares every field with the key) on E5, COV-1, H-A0097-1 and H-A0097-2, Back main wall: engine missing_input:env_wall_storeys against key v9 condition_unknown:flat_or_shallow_roof. The sixth ruling's pinned-divergence form now also sits in that file (constant ENGINE_WALL for those four ids, the engine word written out; the engine word asserted exactly and asserted to differ from the key's); N6-23 is an edge case outside that loop. ENGINE_WALL is now in three files: increment6c-best-fit, increment6-renovation-examples, increment6-owner-input. Lane node check of that loop: 19 ids, 875 fields, 4 pinned, 0 mismatches. The build commit message drops three register ids from its text (the commit-msg gate refused them: owed and not in the MF prereg rules); the rules are read from the preregs. Capture: run 3, PASS MB121-RECAP3 2026-12-10 11:24:54, on staged tree 2084ec47; runs 1 and 2 superseded (rulings five and six).

2026-12-10 output review round 1 (grounder owed): after STATION PASS on the work commit ae587ec1e (~/Buildo-scratch/push-station/pass/ae587ec1ea11f5d667e416be5c5ff38643bf367e.pass), the whole-range diff (check-lane-close.mjs --review-diff task-191: 427,327 characters, 47 files) went through lens-input at --max 160000 (RR-1064, operator, for examples.json, 121,333 characters of diff) as four parts; the code-review lens ran once per part (deepseek-reasoner, --max-chars 160000 --ruling RR-1064, --context docs/reports/reviews/task-191/context-r3.md, five sections; the Implementation Notes section carries every deviation note, including the three-file ENGINE_WALL and the commit-message fix). 20 findings (MED 7, LOW 10, NIT 3) in docs/reports/lanes/2026-12-09/mcengine191/FINDINGS.md, untriaged; nothing fixed or folded before the separate grounder rules.

2026-12-10 correction to the note above: the 20 findings are MED 6, LOW 11, NIT 3 (counted from FINDINGS.md).

2026-12-10 output round 1 fix (test only, out-code-review-p3#1, grounder Sonnet-Out-G191): R1b in src/tests/parcel-cost-scenario.logic.test.ts now prices reno_back_gfa_m2 60 and reno_addition_gfa_m2 90 on their own rows (Back 60 m2 = $258,360.00, Back and up 90 m2 = $387,540.00), so the two lines can tell the rows apart; edited in place (title, the addition value and the Back and up assertion), no line added or removed, the cited BACK assertion line unchanged. No seed, compute or capture-input byte changes; the test-only skip applies (no round 2), with a STATION.pass on this commit.

2026-12-10 lane mcengine191: STATION PASS on the round 1 fix commit cd0d0377f (run cd0d0377f-20261210-130212; ~/Buildo-scratch/push-station/pass/cd0d0377f0db6240b76bad29a22ec02277ee04de.pass), copied into the lane folder as STATION.pass; TRIAGE.md gains out-code-review-p3#1 fixed:cd0d0377f; check-lane-close.mjs --outcomes: checked 15 ids, no refusal. Test-only fix with STATION.pass: no round 2 (task-470 form).

Dated note 2026-12-10 (orchestrator; RR-1079 item 1, operator, verbatim: "1 yes"; grounder Sonnet-Station-G539, ~/Buildo-scratch/lanes-20261210/mctools539/GROUNDER-STATION-handback.txt): this card's property test src/tests/property/reno-best-fit.property.test.ts failed once in the station run on the task-539 lane tip 58715c9e3 (fast-check seed -1410454861; line 75 compares two values each rounded to four decimals with a limit of exactly one rounding step). The grounder reproduced it and ruled it a test defect with no engine defect. The one test line is changed on task-539 (lane mctools539), test only, no code change (RR-1056 not touched).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-191 (MB-121, MF-134), lane mcengine191. Records 259cc7ed3 (prereg-MF-134-1, round 270) and commit 0 cb366e274 (prereg-MB-121-1, round 271); red by the refused commit attempt (red.out); build commit ae587ec1e: Option 7 best fit, nine renovation_addition rows (existing depth, maximum distance back, fitted Back depth, width, footprint, rear yard, height, main wall, the up part after Back), the 6b revision of reno_back_gfa_m2 (Back capped by the floor-space limits, RR-1022 Q4; no Back under the plate minimum, RR-1025 A), the envelope refusal on Back, Back and up and Expand only (Q5), Back priced at its capped size, McProof key v9 (RR-1053, RR-1054 item 1), the test-stack capture MB121-RECAP run 3 (PASS 2026-12-10 11:24:54); merge 8a3c602a1 of board commit 8d7690595 (task-538 note); round 1 fix cd0d0377f (test only); STATION PASS on ae587ec1e and on cd0d0377f. Deviations ruled by Sonnet-Rule-D191 (seven rulings) and recorded in the dated notes above.

Review round 1: 1 fixed, 1 task, 0 ruling, 0 wontfix, 13 pile; grounder docs/reports/lanes/2026-12-09/mcengine191/GROUNDER.md; triage docs/reports/lanes/2026-12-09/mcengine191/TRIAGE.md
out-code-review-p1#1 MED task task-538
out-code-review-p3#1 MED fixed cd0d0377f
<!-- SECTION:FINAL_SUMMARY:END -->
