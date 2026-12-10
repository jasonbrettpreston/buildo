# Review context for task-191 (no plan id) written 2026-12-10 by backlog-brief.mjs (round 3)

## Task
task-191 Option 7 best fit: the maximum distance back and the fitted Back (depth, width, footprint, rear yard, height, main wall), Back capped by the floor-space limits, the up part cut first in Back and up; Gut job and the basement sizes computed without the new-house size
status: RUNNING · milestone: m-8 · assignee: @lane-mcengine191 · labels: 6c, evidence:planned, comp:BLD, R09, LANE-ENGINE, comp:FIT, OPT(2026-12-09)

## Description
type: build

Option 7 best-fit engine card (increment 6c, Engine lane). Plan: PLAN-191-v3e (Implementation Plan field).

Operator RR-1001 item 4 (2026-12-09, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), verbatim: "back - the max distance back needs to be calculated and a best fit made - same for back and up. Basement and basement underpinning required no bylaw work - whatever the existing house is."
Operator RR-1022 (MD:5432), verbatim: "TASK 191 - approved - follow the standardized approach". He approved the five items as put (Q1 to Q5; the reading line at MD:5440 is the orchestrator's, grounded by Sonnet-Rule-PLANQ and Sonnet-Rule-P191). Q1 this is the engine card. Q2 the existing house depth is the entered footprint divided by the detached wall width, its front wall at the front setback used, the assumption shown by a flag. Q3 Back keeps its fitted size and the up part is cut when room is short. Q4 Back alone is capped by the floor-space limits: this moves the approved key's Back on 9 cases and the Back price (Spec 88 and Spec 78 dated notes in the same commit). Q5 Gut job and both basement sizes are computed even when the new-house size cannot be worked out.
Operator RR-1025, verbatim: "1. done 2, a 3, TASK 510 - there is no view report in the final approved mock (or if there is let me see it?)"; item 2 is this card: a Back shallower than 3 m reads No Back fits (option A).

What it builds, in the McIncrement recipe (Spec 08 section 11.8): the McProof key first, checked by two seats. Nine catalogue rows on renovation_addition: the existing depth, the maximum distance back, the fitted depth, width, footprint, rear yard, height and main wall of the Back addition, and the up part after Back. One revision of the Back size (increment 6b, its own switch, carrying the cap and the floor), four envelope facts from the detached house rows, the envelope refusal limited to Back/Back and up and Expand (as data), the reason words existing_depth_beyond_lot, no_back_room, back_below_min_depth and fit_inputs_missing, and the flag existing_depth_from_footprint_assumed. A Back shallower than 3 m (the plate minimum setting compute_maxbld_scenarios_plate_min_dimension_m) reads No Back fits, and Back and up then counts only the up part (option A, RR-1025); the floor sits inside the same revision and switch as the cap. Expand is unchanged. Back is priced at its capped size (parcel-cost.js comment and test R1b), which is 0 where no Back fits. Nothing is shown on the page until task-138 binds the rows. The renovation CoA row (LC-49) is not built here: it is carried by task-276; Option 7 reads "Not yet available" (RR-0762 D2). The gaps-table tag R+24 is retagged to task-138 (TG3). The test-stack witness re-capture is a second job on task-533, run after this card's build (RR-1018, RR-0477). No migration, no dev step.

Ids (claimed in ~/Buildo-scratch/ids): MB-121, MF-134, round-270, round-271, round-loop1-95.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MB-121-1.json, docs/reports/panels/MB-121.json, backlog/tasks/task-191 - R6-COA-Renovation-CoA-rows-coa_status-not_applicable-no_coa_form-LC-49-on-RA-RI....md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-134-1.json, docs/reports/panels/MF-134.json, scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/building-types.json, scripts/seeds/bylaw/switchboard.json, scripts/lib/compute/maxbld/renovation.js, scripts/lib/compute/compute-maxbld-scenarios.js, scripts/lib/parcel-cost.js, docs/specs/01-pipeline/78_optimal_lot_configuration.md, docs/specs/01-pipeline/88_parcel_cost_model.md, src/tests/fixtures/layer3/increment-6/examples.json, src/tests/steps/compute_maxbld_scenarios/increment6c-best-fit.logic.test.ts, src/tests/property/reno-best-fit.property.test.ts, src/tests/steps/compute_maxbld_scenarios/increment6-renovation-examples.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment6-owner-input.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment6c-owner-inputs.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-pitched.logic.test.ts, src/tests/parcel-cost-scenario.logic.test.ts, scripts/surfaces/_schema/report-page.json, src/tests/surfaces/report-page.logic.test.ts, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json, docs/reports/golden/compute_maxbld_scenarios/post/standalone.json, docs/reports/golden/compute_maxbld_scenarios/recapture.json, docs/reports/witness/compute_maxbld_scenarios/post/standalone.trace.json, docs/reports/loop-records/1/round-95.json, src/tests/steps/compute_maxbld_scenarios/coa-mechanism.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-walls.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment6-suite-size.logic.test.ts, src/features/admin-controls/generated/logic-variable-effect.json, src/tests/steps/compute_maxbld_scenarios/increment2-revisions.logic.test.ts

## Acceptance criteria
- #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)

## Implementation Plan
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

#### 0. Facts the earlier plans missed
1. **Witness capture.** Gate #44 refused task-97's build commit, so this card's capture joins task-533. It produces four files, including docs/reports/witness/compute_maxbld_scenarios/post/standalone.trace.json (witness.mjs:1032).
2. **R+24 retag under TG3.** report-page.logic.test.ts :185-205; PINNED_OWNERS at :196 and the title at :201; report-page.json :402; schema md :178.
3. **Pricing follows Q4 (F2).**
 - parcel-cost.js:416 prices reno_back_gfa_m2.
 - Its comment, R1b (parcel-cost-scenario.logic.test.ts:300) and Spec 88's "where a cap binds the back price is above what back and up shows" all state the uncapped basis.
 - RR-1022 Q4 overrules that basis. No uncapped row is kept; the three texts are edited in commit D.
4. **LC-49 stays as ruled text.** The renovation CoA row goes to task-276 (F12).

#### 1. Goal, in the operator's terms
After this card and task-138, on the Option 7 card of a lot with house details:
- **Back:** the main picture draws the best-fit Back addition (B5 :1414-1423): distance back, width, rear yard, footprint, storeys, height and main wall.
- Its size is never above the floor-space limits (Q4), and its price is that capped size.
- A Back shallower than 3 m reads No Back fits, and Back and up then counts only the up part (A, RR-1025).
- **Back and up:** keeps Back first and cuts the up part (Q3).
- **Gut job and both basements:** show even where the new-house size cannot be worked out (Q5).
- **Expand:** unchanged.

Before task-138 he sees nothing move.

#### 2. Rules quoted first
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

#### 3. McProof key (F4)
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

#### 4. Measured impact map
Unchanged from v3:
- F10 measure (the rows.js permission stop on N6-05-landed and N6-06-landed, and the suite cell there), recorded in the prereg.
- F3 re-pins and files.
- The task-188 analog files not needed: rows.js, the report-schema test and the work guard.
- E3 (:185) and E5 (:192) are the Back versus Back-and-up guards, unchanged under B. Under A, E3's Back reads 0 and its NUMBERS.RA pin moves with the key.
- The six legacy cases' NUMBERS.RA pins (N6-01-pool, N6-02-pool, N6-06-pool, N6-25-pool, N6-34-pool, F2-band-strict-lt5) also move with the key, to not_evaluated missing_input:env_wall_width_m (O-24).
- The nine rows are detail rows; their labels are owed.

#### 5. Decision list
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

#### 6. What is built (A, RR-1025)

#### 6.1 Formulas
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

#### 6.2 Files and code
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

#### 6.3 Final words (O-16), each with the case that produces it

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

#### 6.4 Design fit
Unchanged. Each designed figure has its row: Addition, Width, Rear, Footprint, storeys, Height, Main wall height and Back Size. The supporting rows are ex_depth, distance and up_fit.

#### 7. Tests written into the plan (A, RR-1025; 4 dp)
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

#### 8. Ids and Files
- Ids are claimed (header).
- Files are as v3, with the four capture files. A adds none.
- MB-121.json goes in commit D (F9). The MF pair goes in commit 0b.
- The task file name is the board's exact name: `task-191 - R6-COA-Renovation-CoA-rows-coa_status-not_applicable-no_coa_form-LC-49-on-RA-RI....md`. The four dots before `md` are part of the file name on disk (`ls` and `od -c` show "R A - R I . . . . m d"); they are not an abbreviation.

#### 9. Commits in order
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

#### 10. Size
- Part 1: about 68,000.
- Part 2: about 62,000.
- Total: about 130,000 (GUESS), in 2 parts.
- Risk: explained-diffs.json may need one size ruling.

#### 11. Collisions and launch preconditions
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

#### (d) What the close needs beyond the code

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

## Implementation Notes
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

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#6c/R6-COA
- docs/specs/01-pipeline/131_lot_configuration_policy.md#L78 sha256=701807d428f8
- ~/Buildo-scratch/mcbylaws/inc6/DECISIONS-v2.md#L322 sha256=1525f43c9fe3
- ~/Buildo-scratch/lanes-20261117/inc-plan/6/BUILD-PASS.md#L1 sha256=1f885a4c8126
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
- compliance:inc-6c backlog/docs/increments/doc-9 - Increment-6c-requirements.md
- compliance:ms-6c backlog/milestones/m-8 - increment-6c-owner-inputs-[6c].md

## Documents
- backlog/docs/increments/doc-9 - Increment-6c-requirements.md

## Decisions in force (titles; the ones this task names carry the operator's words)
- RR-0005 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0087 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0315 Plan: go on sections A and B; tasks added to Increment 1B
- RR-0316 Plan: close check folded as built
- RR-0317 Plan: review enforcement only
- RR-0318 Plan: section E accepted
- RR-0319 C2 failed compute: error screen with Try again, not counted
- RR-0320 C3 legal line at the bottom of the phone search page
- RR-0321 D13 semi page buttons 48 px is the operator ruling
- RR-0322 C5 engine numbers to every paying user at once
- RR-0323 D1 freshness compare left until stored records exist
- RR-0324 Semi page cache write accepted as built
- RR-0088 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0325 Phone keeps its 3 retries (reading)
- RR-0326 Web search legal line at the bottom (reading)
- RR-0327 Page structure to table-driven pages: the five items go ahead
- RR-0328 The app is not in use, in development
- RR-0329 Task 370 dropped from Increment 1B (reading of the answer)
- RR-0330 Six-row table as put, including task-348 answered (reading)
- RR-0331 Report meter stays in the lookup route
- RR-0332 A McFix task may file under the McFrontend row that built what it fixes
- RR-0333 A task is not complete until it works
- RR-0334 Five reviewer-input items agreed, existing mechanisms first
- RR-0092 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0335 Rule 3 two-commit close for lane build and fix tasks
- RR-0336 Items 0 to 8 approved for task-399 and task-375
- RR-0337 Two binding checks added to the existing tasks, full panel on them
- RR-0338 Low-priority findings go to a review pile; Reality-Check and Integration on the additions
- RR-0339 Hardening rounds are warranted and bounded
- RR-0340 Four uncovered parts of the six steps go into the plans, with a second pass
- RR-0341 Loading screen gives up after 60 seconds
- RR-0342 Regression and Reality-Check seats in the lane protocol, by their written triggers
- RR-0343 Compliance documents on a task are labelled as compliance
- RR-0344 Reviews re-run; BUILT needs an output review; seats on plans
- RR-0099 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0345 Pre-launch steps by hand for task-375 then scripted
- RR-0346 The lane fixes and closes a grounder verifies the orchestrator routes
- RR-0347 Reality-Check runs when it cannot be told that no figure changes
- RR-0348 The tool-having seats run on the plan only
- RR-0349 Starting shape compliance on plan and output
- RR-0350 Build authorized tonight open questions grounded and taken as approved
- RR-0351 The cross-read adversary pass is not needed
- RR-0352 Design gaps 1 and 2 resolved now, the plan reviewed first
- RR-0353 The 29 scorecards are resolved the right way
- RR-0354 The spec wording on the cross-read adversary is changed
- RR-0136 Operator: start Increment 1·A
- RR-0355 Scorecard plan agreed, push as soon as possible, gaps in parallel
- RR-0356 A plan for the output review of the built tasks, with a grounded recommendation
- RR-0357 GO for the scorecards, given in the chat before the rehearsal
- RR-0358 The scorecard rehearsal is waived if it gives no benefit
- RR-0359 Nothing is folded before the grounder has ruled
- RR-0360 CLAUDE.md loses the cross check; the wording 'stays available on request' is approved
- RR-0361 Built tasks: ground the old findings and include them in a new pass; plan not approved
- RR-0362 GO on the queue row for migration 334 so the push can be retried
- RR-0363 The protocol shape: rules for the reviewer; plan review, grounding, fold, build, output review, grounding, fold; no review of paperwork
- RR-0364 Medium and low findings recorded not fixed; paperwork tasks get a grounder check, no review
- RR-0137 Operator: completeness, holistic and per-increment optimisation
- RR-0365 Cut the task-423 plan to the five adjustments; panel review, ground, present with tasks ready
- RR-0366 The tasks of the task-423 plan are pre-approved; output reviews limited to something reasonable
- RR-0367 Paperwork yes; plan findings ruled once yes; fix-only re-review held; important medium findings are fixed
- RR-0368 Go on step 1 of the rules sections: the check plus Spec 137, Spec 08 and the engineering standards
- RR-0369 Output round 1 fixes mediums with highs and criticals; round 2 is highs and criticals only
- RR-0370 Task-419 closing round approved on condition; station option C plus the one line; spec rules sections as later board tasks
- RR-0371 Round caps: two rounds on the plan, then to the operator; three rounds on the output
- RR-0372 Task-423 fix round; per-document form stays the default; joining decided by a three-run measure in task-427
- RR-0373 RR-0372 is withdrawn: the operator did not approve it
- RR-0374 Task-423 fix round approved (step 1); rules sections approved when they arrive (step 2)
- RR-0139 Operator: push 6, re-sort, answer page
- RR-0375 Task-423 closes if it is verified
- RR-0376 Step 2 re-scoped: Spec 137 and Spec 08 left as they are; engineering standards rule list and handbook; a look at what front-end tasks attach beside Spec 136
- RR-0377 RR-0376 is planning only: nothing starts on the step 2 re-scope
- RR-0378 Review-inputs plan approved and running: handbook plus relevant engineering sections; fresh context; rules-checked line; tasks 427 and 425 removed
- RR-0379 Step 1 runs in parallel; handbook rules are added over time
- RR-0380 Plan 431 questions: surface specs dropped once the handbook holds the critical items; engineering sent by parts now; sections 8, 10, 12 to both sides; by-law tasks gain no engineering rules
- RR-0381 Task-433: the lane reviews with a copy of the launch-commit compliance template (grounded fix approved)
- RR-0382 Engineering standards get a dated note: UI library lines superseded by Spec 126 for the front end
- RR-0383 Plan 431 question 3: tasks that edit the surface specs keep those specs attached
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer)
- RR-0140 Operator: faster pushes and GOs asked
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus
- RR-0386 Task-367: gates parked, handbook tests start fresh; landing gates A and B is a later decision with its own card
- RR-0387 McFixReborn: each built task gets its own output review and confirmed findings are fixed by ordinary fix tasks; no new infrastructure; old findings dropped
- RR-0388 McFixReborn waits until the new tests are in place
- RR-0389 The model conflict is resolved by updating the key specs and docs themselves
- RR-0390 task-430 output review size: option A, one larger review message, tried once
- RR-0391 a card to widen the security lens; McFixReborn next once these close
- RR-0392 one push for all four; no other infrastructure beyond this
- RR-0393 McFixReborn next, continued after tasks 424 and 386
- RR-0394 security lens option A: API routes and library code
- RR-0141 Operator: Q-LT-1
- RR-0395 one small task adds the missing handbook lines before task-439 lands
- RR-0396 the handbook task adds the R-22 line only; no seam sentence on fe.49
- RR-0397 chain more pushes together: fewer, larger pushes
- RR-0398 the one-list task writes one Files entry with a star (option A)
- RR-0399 rule fe.36 is marked partly in the rule look
- RR-0400 R-22 only was not a limit; what is best governs
- RR-0401 investigate the typed 10 percent circulation text on the houseplex option
- RR-0402 circulation text: option A, drop the percent; card opened
- RR-0403 circulation text fix merged into task-442; no separate process for task-447
- RR-0404 planner redirect approved: task-447 planner returns a section for task-442
- RR-0143 Operator answer IMG-1: six lot-size bands
- RR-0405 houseplex size basis wording: the basement, not shared stairs and halls
- RR-0406 McFixReborn label on the tasks that process covers
- RR-0407 next push as soon as possible; does not wait for task-442
- RR-0408 McFixReborn in merged groups by shared files; map validated before anything proceeds
- RR-0409 McFixReborn map: the three hand-written schema files are reviewed; a plan is needed for the oversized files
- RR-0410 McFixReborn map: the script with no rule-list row is not reviewed
- RR-0411 McFixReborn label stays on task 349; merged groups move forward
- RR-0412 task 386 merged into McFixReborn; tasks 442 and 367 run once the push lands
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows
- RR-0414 task 442 re-makes only its three changed lists; five McFixReborn map decisions
- RR-0012 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0144 Operator answer PRG-1: purge rule
- RR-0415 McFixReborn group reviews outside a lane: liked, to be grounded; tasks 442 and 367 to be running
- RR-0416 Operator pre-approves removing lane work folders to free disk space
- RR-0417 FE-51 tab switch may read RULED with its two named owned exceptions
- RR-0418 Rule lists per task are cut down by turning lists off in the table
- RR-0419 The rule-list table edit is approved as one task
- RR-0421 Rule-list decisions 1 to 4: all four recommendations approved
- RR-0420 Review-cost problems join the rule-list plan: plan, ground, then recommend
- RR-0422 Review-cost task: Minimum package, decision 1 stays at a
- RR-0423 Review-cost task: two small fixes added, plan approved, move forward
- RR-0424 Task 448 also corrects the close check's refusal-message sentence
- RR-0145 Operator answer TRK-1: tracked lots refresh
- RR-0425 Push order: 442 and 367 first, task 448 later
- RR-0426 Task 448: stale launch-script comment fixed; by-law pre-registrations unchanged
- RR-0427 DONE record moves for the pushed tasks, as one batch
- RR-0428 The seven pushed tasks stay BUILT; no review for the DONE word
- RR-0429 Dated notes are kept short
- RR-0430 The six unlabelled running tasks join McFixReborn
- RR-0431 McFixReborn: each set of files reviewed once, output only
- RR-0432 McFixReborn: fold the six first; progress in the orchestrator's table
- RR-0433 The six fold as they are; the group review is their one output review
- RR-0434 McFixReborn proceeds as per the status table
- RR-0146 Operator answer PG-1: pushes and GOs
- RR-0435 The orchestrator may do the merge edits and the test fix for the six
- RR-0436 Option 1 confirmed for the remaining folds
- RR-0437 Task 388 left out of the folds; nine paperwork notes approved
- RR-0438 Task 349 D3: the public web report page is wired at launch
- RR-0439 McFixReborn review calls: 120,000 characters; each list reads only its own files
- RR-0440 plan to drop the planning and process lists from reviews
- RR-0441 McFixReborn reading seats: reality check and integration run, code review dropped
- RR-0442 the search opens a lot on an exact match
- RR-0443 report limit: top-up or higher-subscription screen; questions grounded before they reach the operator; partial address = pick from close addresses
- RR-0444 fold the McFixReborn findings
- RR-0147 Operator answer NAME-1
- RR-0445 limit and reactivate screens: mobile first, also on the web, follow the earlier process
- RR-0446 several-lots map stays as built; no-plan page joins the limit-screen task
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks
- RR-0448 the search-fix cards are created as 8 merged tasks
- RR-0450 queue rules and orchestrator note off for code reviews; step handbook for compute only; three questions replace the five principles
- RR-0452 tooling plan approved; the three questions are not added
- RR-0453 Real addresses stay in the task 449 test rows
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work
- RR-0455 Task 452: web waits for switch-on; card split; spring is one card in Increment 1·C
- RR-0456 Semi question page gets a time limit; a zero-second rate limit retries once
- RR-0149 Increment 1·A tooling location
- RR-0457 Output review shape agreed: code review, mechanical checks, one validating grounder; plan to follow
- RR-0458 Output review shape applies to all cards; plan shown against the agreed actions as one small task
- RR-0459 Smaller output review: no error-paths review at output; task created with label ProcessImprovement
- RR-0460 Phone tests local first; inline report it link accepted; proof for new phone tests
- RR-0461 Card 461 clean seat report: run a fresh integration seat
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead
- RR-0463 Task 458 haptic feedback moves to Increment 1C
- RR-0464 Task 460: no separate security review at output; the validating grounder reads the sensitive files
- RR-0465 task 455 (a confidence word per reading) moves to Increment 1·D beside task 76
- RR-0466 task 452 limit screen keeps the notice box, first line emphasised, new wording
- RR-0150 Infra freeze named list
- RR-0467 task 452 line three is wording A; station runs on the fix commit before the review
- RR-0468 task 452 failed-read notice on the limit screen: Something went wrong on our side. Please try again.
- RR-0469 task 452 the limit screen's own code file WallBinding.tsx is confirmed
- RR-0471 iPhone run: free Apple account, phone may reach the Mac on the home Wi-Fi, GO for a read-only test database check
- RR-0472 GO: bring the local test database up to the current migrations
- RR-0473 Yes: install CocoaPods and copy the Google settings file, local only
- RR-0474 External drive left alone; tasks 463, 456 and 454 worked overnight
- RR-0475 answers to the six morning questions
- RR-0476 phone test next; two process questions asked
- RR-0477 phone test now; batching rule adopted — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
- RR-0152 Increment 1·A re-use and drops
- RR-0478 sign-up allow-list entry confirmed (task-456)
- RR-0479 brief lines and the batching line, without the lane process
- RR-0480 phone test: onboarding flag for one test user on the local test database
- RR-0481 phone test: report switch on locally, onboarding flag for the at-limit test user
- RR-0482 phone walk findings: sort, rule, batch into larger cards; fold 454 and seed the test stack
- RR-0483 search box the Google way, Enter wired, a card for the report counter
- RR-0484 dev GO for the six task-454 settings rows
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot
- RR-0486 McFixV2: phone walk fixes go into five existing cards, relabelled; go given
- RR-0487 task-465 search box mock approved
- RR-0154 Work pulling
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split
- RR-0489 search proof reduced to four steps: phone walk, one database read, pointer to passing tests, known gaps list
- RR-0490 load failure: keep the built sentence; animation finishes before a failure shows; no-report screen with the address; give-up time pending a mock
- RR-0491 loading screen endings mock approved, loading line centred
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read)
- RR-0494 loading: a lot with no report shows the no-report screen at once
- RR-0495 search box: the type-more prompt line is dropped; a too-short entry on Enter shows No lot found
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A)
- RR-0504 stay with A: the MaxBLD app stays inside the one project
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A)
- RR-0506 McApp: the phone icon logo joins card 313; card 469 order: build, station, review, grounder, fold, close
- RR-0507 the phone icon is the approved House Mark with the MaxBLD brand name added at the top
- RR-0157 Push 6 R-MD
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508)
- RR-0510 card 313 title is stale; retitled to match RR-0499
- RR-0511 Review process trimmed: plan folds critical and high only; round 2 narrowed; generic plan review off; security on security items
- RR-0512 Fable is added as the planner; Opus stays the writer
- RR-0513 Review-trim plan approved, with suggestions A, B and C added
- RR-0514 Review-trim card 470: piece 2 deferred to task-414; mediums still fixed in the plan; contact files not personal data
- RR-0515 Start Increment 1C (McApp card 1) while the second phone walk findings are sorted
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now
- RR-0586 extra report cost removed; five web page decisions
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card — "all approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4080)
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
- RR-0167 Answer ONE-13
- RR-0168 Answer ONE-21
- RR-0169 Answer ONE-22
- RR-0028 open-questions.md:1088
- RR-0170 Answer ONE-35
- RR-0172 Search lot map street name
- RR-0174 Loading screen
- RR-0176 Loading screen
- RR-0178 MB-44 W timing
- RR-0179 Load-failure page
- RR-0180 Web recent-search chips
- RR-0182 Search identification and semi wiring
- RR-0184 Semi question page design
- RR-0186 Inc6 protection window
- RR-0044 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0188 Push 6 recapture
- RR-0190 Enforcement
- RR-0192 Operator oversight scope
- RR-0193 McRecommendations
- RR-0195 Push CHK.5/CHK.3
- RR-0196 Push CHK.5/CHK.3
- RR-0198 Push 6 recapture
- RR-0200 Recommendation tracking tools
- RR-0202 Backlog working board
- RR-0203 Backlog working board
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0205 Backlog home of the plan
- RR-0207 Backlog: use all features, bring content and process over, ensure use
- RR-0208 Gates: assess necessity; Backlog to make the process followed and reviews validated
- RR-0210 McLane is the lane policy name
- RR-0212 Backlog plan v8 scope: loader + three gates
- RR-0214 1·A not replaced; relevancy pass after the move
- RR-0215 Images round 4 directions
- RR-0217 Concept gallery scope
- RR-0219 Backlog plan v8 approved
- 2026-11-18 re-use ruling: drop INFRA.2 guard.mjs and CHK.4 (operator words)
- RR-0080 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- Q-H2 drop the J5 storeys backfill chain (7.7-7.9, 7.23)
- RR-0232 Open decisions: grounding and verified recommendation
- RR-0233 Operator expertise scope
- RR-0235 McLane brief: full context from milestone, reviews and decisions
- RR-0242 One-command lane launch
- RR-0248 Increment 1·A parallel lanes
- RR-0264 Semi page placeholder in 1·B
- RR-0270 Web search footer: once, approved
- RR-0273 Shared footer component
- RR-0271 LOAD.1 drives the report now, ST.P1 split
- RR-0081 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0277 Search fuzzy matching reuses the permit address spec
- RR-0278 Report meter counts on report production only
- RR-0281 No clear-search button (A.11 not required)
- RR-0282 Daylight restyle token substitutions stay as built
- RR-0284 Lot map: two data reads allowed (C.5 footprint, C.7 card line)
- RR-0299 SRCH.C12 support address is a placeholder until launch
- RR-0300 1·B blockers as OPERATOR tasks
- RR-0298 Status changes only by the launch script
- RR-0301 task-341 approved: run tasks 121, 122, 123 now, then LOAD.1, LOAD.2, LOAD.4
- RR-0302 Loose ends task per milestone
- RR-0086 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0303 design-elements file: produce now if not a big job
- RR-0306 task-342 answered: the proof tool does not wait for the design-fit check
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first
- RR-0308 Semi question mock approved (task-319)
- RR-0309 Regenerated semi mock approved (task-319 stage 2)
- RR-0310 A.6 reset date served as a Toronto-time label (task-320)
- RR-0311 A.6 zero reports left still shows the line (task-352 question 1)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3)
- RR-0314 Outside-Toronto notice stays

## Milestone
m-8 Increment 6c: owner inputs [6c]

### Description

Increment 6c: owner inputs

### Problems
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:20736) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:20743) "Display-text registry empty, so the renderer throws"
- 80,682 addon_cand rows stored, never shown (~/Buildo-scratch/plan-gen/out/finalplan.json:20749) "80,682 addon_cand rows stored, never shown"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:20755) "CoA: no owner, no catalogue rows"
- Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:20761) "Cost lines exist for only 5 scenarios"
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). "Cost lines exist for only 5 scenarios" is overtaken: task-79 added the 16 new cost lines (fold c9fbc07ea). RR-1001, asked "4. Option 7: follow the mock and show "By-law variances: Not yet available"?", operator, verbatim: "What I told you about Option 7 earlier regarding the mock - the back option is shown in the summary and the main image - but is reported in its own box as well within the report as seen in the mock" and "4. I have a question about this because we need best fit here as well - expand envelope is the same as a new build, gut job - doesnt change any bylaws, back - the max distance back needs to be calculated and a best fit made - same for back and up.  Basement and basement underpinning required no bylaw work - whatever the existing house is.  Just two back and back up and envelope mirror deaaaaatched house.  We should be able to do this."

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Owner-input one-lot re-evaluation is the 6c work (MB-89, MB-42, MB-96) (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:27) "Owner-input one-lot re-evaluation (renovation, semi): MB-89 / INC-6c"
- ST-4: rows computed on demand when the owner enters the house; none stored for a lot without that input (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:112) "When the owner enters the house, the rows are computed on demand by the same pure core"
- The owner enters the existing house on the renovation cards, not on new-build cards (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:726) "the existing-house input belo"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: R6-CHECK: One measured page check for renovation: card bound, served, populated when an owner entry exists (ex (~/Buildo-scratch/plan-gen/out/finalplan.json:20709) "One measured page check for renovation: card bound, served, populated when an owner entry exists (ex"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:20736) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:20743) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: 80,682 addon_cand rows stored, never shown (~/Buildo-scratch/plan-gen/out/finalplan.json:20749) "80,682 addon_cand rows stored, never shown"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:20755) "CoA: no owner, no catalogue rows"
- Problem closed at the end of this group: Cost lines exist for only 5 scenarios (~/Buildo-scratch/plan-gen/out/finalplan.json:20761) "Cost lines exist for only 5 scenarios"

### Specs
- Spec 08 agents (11.8 McIncrement recipe, 11.9 ticket header): origin:docs/specs/00-architecture/08_agents.md (process every increment follows)
- Spec 137 McQueue (status line, rules 1-12): origin:docs/specs/00-architecture/137_mcqueue.md (where each task lives and how its status is kept)
- Spec 122 pipeline step optimization: origin:docs/specs/01-pipeline/122_pipeline_step_optimization.md (step standard (Airtight V3))
- Spec 124 step standard policy and 124a appendix (Airtight V3 register rows): origin:docs/specs/01-pipeline/124_step_standard_policy.md (register rules every step change meets)
- Spec 132 step standard handbook: origin:docs/specs/01-pipeline/132_step_standard_handbook.md (the Airtight V3 handbook)
- Spec 133 by-law handbook: origin:docs/specs/01-pipeline/133_bylaw_handbook.md (by-law step rules)
- PROTOCOL.md research and build protocol: ~/Buildo-scratch/panel-tools/PROTOCOL.md (lenses 1-9, design fit, operating rules)
- PLAN-PROTOCOL.md scenario slices (done-definition, the 9 parts): ~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md (what done means for an increment)
- McSTORAGE-RULINGS.md (ST-1..ST-8): ~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md (storage rulings)
- SCENARIO-SLICES.md (section 0a re-cut, 0c checklist): ~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md (the nine slice parts per scenario)
- MORNING-DECISIONS.md: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (operator rulings, newest at the bottom)
- ONE-SITTING.md (open questions, numbered): ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md (every open ruling)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- optimize-6c DECISIONS-6c.md: ~/Buildo-scratch/lanes-20261117/optimize-6c/DECISIONS-6c.md (6c sitting)
- owner-inputs REPORT.md: ~/Buildo-scratch/lanes-20261117/owner-inputs/REPORT.md (owner input design)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- Semi Lot Check: https://claude.ai/artifact/Qkv5RrKC9yCPHD2oWa1ZKV (semi question page)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 6 list approved, 6c items included (2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:623) "APPROVED: all 59 increment 6 recommendations as resolved"
- MB-90 cost-rate sub-points R-1..R-4 are not in the plan now (2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:637) "LATER, no sitting now"
- Open question 9 (ONE-SITTING.md): Increment 6c groups 1-7 and call-out A: approve all seven group lines, with the 6c notes joining the push-6 records comm (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:19) "Increment 6c groups 1-7 and call-out A: approve all seven group lines, with the 6c notes joining the push-6 records comm"
- Open question 10 (ONE-SITTING.md): O-15 (e) (6c.4): is the keyed Drive set a candidate pool for the proof draw? (i) yes, with the three held map commits' l (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:20) "O-15 (e) (6c.4): is the keyed Drive set a candidate pool for the proof draw? (i) yes, with the three held map commits' l"
- Open question 11 (ONE-SITTING.md): Refresh lines (6c.23, 6c.24, 6c.26): six rows get status wording (MF-86, MF-66, MB-109, MF-87, MF-69, MB-74 read LATER w (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:21) "Refresh lines (6c.23, 6c.24, 6c.26): six rows get status wording (MF-86, MF-66, MB-109, MF-87, MF-69, MB-74 read LATER w"
- Open question 1 (ONE-SITTING.md): AL.9 (new, integration pass): fix the one rehearsal-script defect (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:11) "AL.9 (new, integration pass): fix the one rehearsal-script defect"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Renovation rows exist only where the owner has entered the house (ST-4); on entry they are computed and stored with the stamp for that lot; no screen covers it, the card shows "updating" (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:112) "undefined"
- ST-4 AMENDED (owner input is the third trigger, stored with stamp) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:105) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0162 2026-11-18: AL.9 (rehearsal-script fix) moves from After-launch into 6c, right after push 6 and before the first rehearsal (6c.9) (ONE-1 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-1 "y""
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0190 2026-11-18: Lane launches need an authorized plan for any repo worktree they write; every register row is marked operator words or orchestrator reading and only operator words feed reviews as rulings; orchestrator replies that recommend or name a ruling must cite file:line, an RR id or UNVERIFIED (enforced by hooks). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:813) "close the gap.  fix teh register"
- RR-0192 2026-11-18: Questions come to the operator only on database structure, the frontend, the user experience and storage; everything else is decided under the six-criteria rule, reviewed and logged as a McRecommendation card for audit. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:819) "I dont provide oversight on questions beyond the databse strcuture, the frontend the user experience and storage"
- RR-0193 2026-11-18: McRecommendations: every recommendation is a card in the repo decision log with customer / UX / space / DB-logic framing, options, rulings (operator words only), sources, research kept separate from the recommendation status (judgment only, reviewed, proven), five principles, what it serves, computed confidence and outcome. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:817) "the recommendation should be framed with an explanation that speaks to what I know"
- RR-0202 2026-11-18: The increment plan moves into the repo queue rows (Spec 137); the Backlog board generated from them is the working board, showing per task its increment, decisions and research (review/run) IDs. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:837) "I need to be able to see the board and the categories and the decisions and the research ids for each"
- RR-0203 2026-11-18: The move of the increment plan into the repo queues is done by a committed generator with --check, from a committed raw snapshot; nothing hand-copied. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:839) "use a generator"
- RR-0205 2026-11-18: The increment plan lives in Backlog.md in the repo (milestones = increments, assignees = lanes, priority/ordinal, dependencies, decision and research refs per task); the operator organises on the board; queue rows stay and are linked by id; loaded once by an import script. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:843) "yes of course"
- RR-0207 2026-11-19: Backlog: every feature is used; each increment's objectives, rulings, citations and storage objectives move over; the existing process (handbooks, Spec 08) is carried over; process documents are updated; the move is structured so the system is actually used. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:847) "Make sure opus actually uses the system"
- RR-0208 2026-11-19: The board data exists in the artifact and the procedures in Spec 08; the failure is scratch work, made-up responses and wrong reviewer context; hence the gates and full Backlog use. Each new gate is assessed as necessary or not, with how to do it right. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:848) "determine if the new gates etc are necessary and how to do this right"
- RR-0210 2026-11-19: The lane policy is named McLane in the Spec 08 and Spec 137 dated notes of the Backlog-home plan; McDecision is not adopted. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:852) "Let's stick with McLane for a name."
- RR-0212 2026-11-19: The Backlog-home plan is the loader plus the three enforcement pieces, with Backlog's own browser as the board; the v7 board job, mirror synchroniser, import verifier and structural gate are dropped (simple, no scope creep). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:867) "we needd the loader and the three gates"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- RH: Rehearse every DB job on the local test stack, with the real hooks, before the go (MCINC-7; Spec 137 rule 9) (origin:docs/specs/00-architecture/08_agents.md:495)
- GO: Operator-typed GO on dev, one DB job at a time (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:84)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- PUSH: Pushes are the operator only: own terminal y, one y and one suite per push; one push per landing set (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:83)
- MAP: McIncrement impact map measured on the current origin tip (MCINC-2) and one decision list (MCINC-3) (origin:docs/specs/00-architecture/08_agents.md:487)

### Documents
- Requirements: backlog/docs/increments/doc-9 - Increment-6c-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-9 - Increment-6c-requirements.md#L15) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#6c
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L113-L113 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#6c

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### backlog/docs/increments/doc-9 - Increment-6c-requirements.md lines 1-21 of 21
~~~
---
id: doc-9
title: Increment 6c requirements
type: specification
created_date: '2026-11-19T04:56:00Z'
updated_date: '2026-11-19T04:56:00Z'
---
# Increment 6c requirements

Source: elements-by-inc.json, built.json (as of origin 154e7b13f), matrix-verified.json, current.json of the snapshot docs/reports/plan-import/raw/2026-11-19.

## Scenario
Owner inputs (cross-references: each element is shown in full under its own group; its owner-input task is in this group, 6c.6 and 6c.7)

## Elements
| id | element | where | status | deliverers | built |
|---|---|---|---|---|---|
| H0 | Cross-reference: Add lot size sheet (page, every scenario) | main | AVAILABLE, NOT-BUILT | 1.3 6c.7 6c.6 1.1 |  |
| C2 | Cross-reference: After-entry line (replaces C1 once a lot size is entered) (page, every scenario) | main | USER-INPUT | 6c.7 6c.6 |  |
| R+24 | Cross-reference: Existing-house input on the renovation cards | main | ruled after the brief | R6-CARD 6c.7 MF-19 |  |
| R+25 | Cross-reference: Owner question "lawfully existing" on the renovation card; unanswered = relief applies with disclosure | main | ruled after the brief | R6-CARD 6c.7 |  |
~~~
(read the rest at backlog/docs/increments/doc-9 - Increment-6c-requirements.md)

### Requirements: backlog/docs/increments/doc-9 - Increment-6c-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-9 - Increment-6c-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-9 - Increment-6c-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-9 - Increment-6c-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0477 phone test now; batching rule adopted (names RR-0477) — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0779 overnight re-capture: ten items approved, tracking card (names RR-0779) — "all approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4080)

## Prior reviews and lane reports
### task-191 (this task)
- docs/reports/reviews/task-191/FINDINGS-PLAN.md
- docs/reports/reviews/task-191/FOLD-CHECK-2.md
- docs/reports/reviews/task-191/FOLD-CHECK-3.md
- docs/reports/reviews/task-191/FOLD-CHECK.md
- docs/reports/reviews/task-191/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-191/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-191/GROUNDER-PLAN-4.md
- docs/reports/reviews/task-191/GROUNDER-PLAN-5.md
- docs/reports/reviews/task-191/GROUNDER-PLAN.md
- docs/reports/reviews/task-191/REFRESH-PLAN-1.md
- docs/reports/reviews/task-191/TRIAGE-PLAN.md
- docs/reports/reviews/task-191/seat-integration-1.md
- docs/reports/reviews/task-191/seat-reality-check-1.md
- docs/reports/reviews/task-191/seat-regression-1.md
### task-97 (dependency)
- docs/reports/reviews/task-97/FINDINGS-PLAN.md
- docs/reports/reviews/task-97/FOLD-CHECK.md
- docs/reports/reviews/task-97/GROUNDER-PLAN.md
- docs/reports/reviews/task-97/TRIAGE-PLAN.md
- docs/reports/reviews/task-97/seat-integration-1.md
- docs/reports/reviews/task-97/seat-reality-check-1.md
- docs/reports/reviews/task-97/seat-regression-1.md
- docs/reports/lanes/2026-12-08/mcrecords79/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcengine97/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcphone532/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcrecords534/REPORT.md (lane report naming task-97)
- docs/reports/lanes/2026-12-09/mcreport535/REPORT.md (lane report naming task-97)

## Dependencies
- task-97 6c.6 INC-6c owner inputs and one-lot re-evaluation · status: BUILT
  final summary: task-97 (MB-42, MF-129, joined task-98), lane mcengine97. Commit A b23849dd4 (prereg-MF-129-1 and the MF-129 panel record) and B 6dd806cd0 (prereg-MB-42-1, round 261); build commit C 0397d6e7b: migration 342 parcel_owner_inputs (written, not applied; J6 task-100 rehearsed it, task-163 applies it on dev after the fold, RR-1024), the record read of the owner entries and the active lot area, the one-lot run hands them to the core and fails closed on the census, renovation rows from the catalogue (reno_fsi_room_m2 reads l2(fsi) x lot_area_m2), the MB42-RECAP capture (task-97 and task-188's 46,104 rows) and the P7 re-pin; board merge 05d5e8dfb (queue row of 342); E 282a58d58 (29 scorecards, row 1 325); round 1 fix G 15af5a2b7 (the census close with no counts, the owner word sets, the lot area guard); J6 schema fix dfea56381 (the parcelOwnerInputs blocks verbatim from the J6 introspect; 342 rehearsal 3 PASS at that pin). Loop round 94: no scorer move (1194 cases). Station PASS on the last work commit dfea56381 (STATION.pass) and on the closing tip.

Review round 1: 3 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261209/mcengine97/GROUNDER-round1-as-committed-2f4c18cb3.md (round 1 as ruled, Sonnet-Rule-O97, outputs at ec75a5e54, re-cited at 15af5a2b7); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261209/mcengine97/TRIAGE-round1-as-committed-2f4c18cb3.md

Review round 2: 0 fixed, 0 task, 1 ruling, 0 wontfix, 10 pile; grounder docs/reports/lanes/2026-12-09/mcengine97/GROUNDER.md; triage docs/reports/lanes/2026-12-09/mcengine97/TRIAGE.md
out-code-review-p4#1 MED ruling RR-0385
