# Review context for task-188 (CO.2) written 2026-12-07 by backlog-brief.mjs (round 1)

## Task
task-188 CO.2 CoA mechanism, built once: Layer 3 catalogue rows for the five fields (coa_form,...
status: LATER · milestone: m-3 · assignee: @lane · labels: 1, plan:CO.2, evidence:planned, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:AV3, comp:BYL, comp:RDG, comp:ID, comp:BLD, comp:HS, comp:FIT, R04, LANE-ENGINE

## Description
type: build

What a person sees:
- Nothing new on the report page.
- The engine stores the "Can you build bigger?" answer for every lot on these types:
  - the detached house, the houseplex and the house with a secondary suite (Options 1 to 4);
  - the garden suite's own suite (Option 5).
- Each answer is stored as "not evaluated, CoA factor not fitted" with its form word (single, multiplex, single_suite, suite). There is no number and never 0.
- The page keeps its current text: "not yet estimated" on Options 1 to 3 and "Not yet available" on Options 4 to 8.
  - This lasts until each section's page card binds the rows (lines on task-518, task-132, task-135 and task-138).
  - Those bindings are made as records after task-345 folds.
- After this card is pushed and before the dev recompute, stored lots read out of date, because the catalogue and switchboard stamps move (project.ts:333-334). The web is not live (MAXBLD_WEB_LIVE false, src/lib/surfaces/maxbld-web.ts:22).

Scope:
- Five catalogue rows on detached_house, detached_houseplex and house_with_secondary_suite: coa_form, coa_factor, coa_gfa_max_m2, coa_increment_sqm, coa_status (RR-0697).
- Three catalogue rows on the three garden-suite types: suite_coa_gfa_sqm, suite_coa_increment_sqm, suite_coa_status (Q-4; joined task-190).
- Two declared catalogue facts, coa_factor_u (ratio) and coa_unfitted_m2 (m2).
  - Each stores one value per building type in the catalogue: the object {not_evaluated: "coa_factor_unfitted:<form>"}.
  - rows.js injects them beside the existing building-type fact injection (the M-344 precedent, rows.js:357-360).
  - evaluate-l3.mjs:455-458 already turns that object into the exact reason. So every row reads not_evaluated:coa_factor_unfitted:<form> (LC-60, 131:90) with no grammar change.
- Locks:
  - INV-23: no as-of-right row reads a coa_ row, and the CoA size is gfa_max_m2 × u or NULL with its reason.
  - "applies" cannot be reached before the audit.
  - A reachability assertion, so a lock cannot pass over an unwired module.
- vocab.json gains layer3.not_applicable_reason = [no_coa_form, no_suite]. This is data only: no row emits these words yet (M-341, "build OWED", 69a:486).
- Named re-pins, including the work bound 1,870 → 2,184 by the test header's own rule (measured × 1.10). It is gated on task-496's 100-lot timing showing room under the 40-second line (RR-0707).

Not in scope:
- The page, its words and its bindings (task-518, task-132, task-135, task-138; task-124 keeps its own words).
- The u settings, their bound and their migration (task-276). The u fit (task-262).
- Renovation CoA rows (task-191). The sixplex row (task-195).
- The main-building CoA rows on the garden-suite types.
- Retiring the unused scripts/lib/maxbld-coa-tier.js (a line on task-276).
- Any grammar change, any migration, building-types.json, and Spec 133.
- The dev recompute (a line on the next database card).

Dependencies:
- TASK-345. This card launches on the board head after task-345 folds (RR-0863: task-345 "before any more report or engine work").
- The order before that is: task-496's GO-2, then task-503's fold (RR-0856 1B: no push before task-503 folds), then the push, then task-345.
- TASK-94: met (folded ee19516c3). TASK-62: met (DONE).
- TASK-187 is dropped. It is dead (RR-0852), and no CoA row reads the headline row.
- After task-345 this card may run beside a report card. The files they share are generated outputs, and folds go one at a time (Spec 137 §7.4).
- It may not run beside another engine card that adds catalogue rows (task-191, task-195, the Option 5 engine card). They share the catalogue, the switchboard, the sha pins and the count pins (trap 1).
- task-505 shares one test file, src/tests/customer-report-compute.logic.test.ts, on different lines (505 edits :239 and :245-248, this card :315). task-505 is held (RR-0761).

Element ids delivered: none (data only). B12 stays tagged NO TASK (data: task-188) on o1 to o5 until each section's card binds it.

Files: backlog/tasks/task-188 - CO.2-CoA-mechanism-built-once-Layer-3-catalogue-rows-for-the-five-fields-coa_form....md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-123-1.json, docs/reports/panels/MF-123.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-120-1.json, docs/reports/panels/MB-120.json, scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/switchboard.json, scripts/seeds/bylaw/vocab.json, scripts/lib/compute/maxbld/rows.js, scripts/surfaces/_schema/report-v2-seed/row-labels.json, docs/specs/01-pipeline/78_optimal_lot_configuration.md, docs/specs/01-pipeline/69a_mcbylaw_register.md, src/tests/steps/compute_maxbld_scenarios/coa-mechanism.logic.test.ts, src/tests/fixtures/layer3/increment-6/coa-rows.json, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/determinism.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-work-guard.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, docs/reports/loop-records/1/round-93.json

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0696 (:3588), "1y 2y 3y 4y 5y 6y 7y ...". Item 7 (Q-COA): build the CoA answer rows now, each option Not yet evaluated until the CoA factor is fitted. Item 4: a separate database card for a recompute.
- RR-0697 (:3592), "8. a 10 a". 8 (a) = Q-COAN: the size row is coa_gfa_max_m2; the other four keep the Spec 78 names.
- RR-0744 (card note), "Proceed with the big board optimization recommendation". The join of task-189 and task-190.
- RR-0863 (:4582), "We should do this before any more report or engine work".
- RR-0856 (:4538), "1 B ...". No push before task-503 folds.
- RR-0868 (:4601), "let's put TASK 132 behind TASK 345". Asked, not ruled: "can we do two engine lanes".
- RR-0707 (increment5-work-guard.logic.test.ts:3), "we still need the report to be calculated within 40 seconds".
- LC-60 (131:90), "Every CoA form ships coa_status = not_evaluated:coa_factor_unfitted:<form>".
- Q-4 (78:1259), "does the COA grant variances to these suites if so then we should keep it".

## Acceptance criteria
- #1 Eight new rows and two facts in the by-law catalogue. Every row reads "not evaluated, CoA factor not fitted, <form>" with no number.
- #2 The no-borrow, INV-23, unreachable-applies and reachability locks each go red on their planted case and green on the build.
- #3 Every count change is a named re-pin, including the work bound 2,184, gated on task-496's timing.
- #4 Every generator --check is green. Spec 133 is unchanged.
- #5 Nothing on the report page changes.

## Implementation Plan
#### PLAN-188-v2. task-188 (joined: task-189, task-190): the CoA answer rows per option, not evaluated until the factor is fitted
- Change note v2. Folds grounder items 1 to 9 (grounder-planner-check.txt):
  - the retirement is dropped;
  - route R2 is replaced by the fact pattern;
  - the size row is stated plainly;
  - Spec 133 is untouched;
  - the three sha pins are named;
  - the form word moves into the catalogue;
  - Part 0 is corrected;
  - the ids are real;
  - the vocab words are data only;
  - the four questions are dropped (zero to ask).
- Lane: engine. Type: build. Execution provider: claude.

#### 0. Head and order
- Launch on the board head after task-345 folds. The order before it is GO-2 (task-496), then task-503's fold, then the push, then task-345 (RR-0856 1B, RR-0863).
- Re-read every base at the launch head: rows 154, switchboard 200, determinism 373, the core rows 419, work measured 1,865, bound 1,870, and the three seed sha pins (layer3-catalogue.logic.test.ts:32). If any differs, STOP and re-derive §5.
- No running engine card may add catalogue rows at the same time (Dependencies).

#### 1. Rules quoted first
- LC-60 (131:90).
- M-65 form map (78:1246-1250): D single, H/S multiplex, 2 single_suite. The suite form is suite (78:1259, Q-4).
- INV-23 (78:1502, :1257).
- M-341 (69a:486).
- M-344 fact injection precedent (rows.js:357-360).
- R-KM no exception paths (124a:1029).
- Changing an oracle case is a ruling (MCBYLAWS-QUEUE.md:107).
- Size: Spec 137:209.

#### 2. What is built
#### 2.1 Facts (catalogue "facts", appended)
- coa_factor_u: unit ratio.
- coa_unfitted_m2: unit m2.
- Each fact carries a per-type value map in the catalogue:
  - detached_house {not_evaluated:"coa_factor_unfitted:single"};
  - detached_houseplex {…:multiplex};
  - house_with_secondary_suite {…:single_suite};
  - the three garden-suite types {…:suite}.
- The form word lives in the catalogue, not in building-types.json, so building_types_sha does not move.
- rows.js gains one generic line beside :360: a declared fact with a per-type map gets its value for inputs.buildingType. It names no CoA word.
- FIRST THING THE LANE PROVES, at commit C: validateCatalogue, the catalogue schema and lexicon checks and literal arm L accept the new fact key and the rows.js line. If any refuses: STOP. There is no other route without a ruling. A grammar change needs a register row, as M-480 had (69a:629).

#### 2.2 Rows
- Eight expr rows, increment "6", appended after row 153, one formula switch each.
- Rules: ["M-65","LC-60","INV-23"]. Clauses: 10.20.40.40(1), the AOR clause of gfa_max_m2. Whether the clause cell is accepted is proven at C, else STOP.
- example_ids come from the new key.

| id | types | unit | expression | what it reads |
|---|---|---|---|---|
| coa_form | 3 principal | ratio | coa_factor_u | the fact only |
| coa_factor | 3 principal | ratio | coa_factor_u | the fact only |
| coa_gfa_max_m2 | 3 principal | m2 | gfa_max_m2 × coa_factor_u | gfa_max_m2 AND the fact |
| coa_increment_sqm | 3 principal | m2 | coa_gfa_max_m2 − gfa_max_m2 | both |
| coa_status | 3 principal | ratio | coa_factor_u | the fact only |
| suite_coa_gfa_sqm | 3 garden | m2 | coa_unfitted_m2 | the fact only |
| suite_coa_increment_sqm | 3 garden | m2 | coa_unfitted_m2 | the fact only |
| suite_coa_status | 3 garden | ratio | coa_factor_u | the fact only |

- Item 3, said plainly:
  - The main size row READS gfa_max_m2. When gfa_max_m2 is computed, the row reads the fact's reason. When gfa_max_m2 is itself not_buildable or not_evaluated, the row carries that status: no AOR, no CoA (78:1257).
  - The suite size rows READ NOTHING but the fact. The suite AOR is the split output suite_gfa_sqm, which is not a catalogue row (building-types.json split.outputs). CO.6 rewrites them.
  - coa_status always reads the unfitted reason (LC-60).
- Storage: every row is status not_evaluated with a reason, value NULL. This satisfies 309:41-42 with no schema change.

#### 2.3 Switchboard
- +8 formula rows, appended at 200 to 207, state on, with the ruling field in the form at switchboard.json:74-76.

#### 2.4 vocab.json
- layer3.not_applicable_reason = [no_coa_form, no_suite]. Data only; no row emits them yet (M-341 build OWED; task-191 and later suite rows).
- coa_factor_unfitted is not added at field level: nothing reads vocab.json:474.

#### 2.5 Spec notes (prior text kept), in Spec 78 and 69a only
- Spec 78: one dated note after :1244. It records:
  - RR-0697 (the size row is coa_gfa_max_m2, the same quantity as coa_gfa_sqm);
  - the rows and facts as data;
  - the suite size rows reading only the fact until CO.6.
- Spec 69a: one `| | *Dated note …*` row under M-341, in the :702 form. M-341's own cells are not edited.
- Spec 133: node scripts/generate-bylaw-handbook.mjs --check must stay green with 0 bytes moved. It is at 139,949 against 140,000 (122_split_manifest.json:69). If it would move: STOP.

#### 3. Work guard (E2 folded as a plan item)
- +24 stored rows on A0175's six types (15 + 9): 373 → 397. W3b: 397 × 5 = 1,985.
- Named re-pin in increment5-work-guard.logic.test.ts:20: measured 1,865 → 1,985, bound 1,870 → 2,184, by the header's rule (:8-9, measured × 1.10; 1,985 × 1.10 = 2,183.5, rounded up).
- Gate: the lane reads task-496's recorded 100-lot timing at launch. If it shows no room under 40 s (RR-0707): STOP.

#### 4. Data source and when it holds a value (trap 8)
- The facts are catalogue data read at run time. They never hold a number until task-276 replaces them.
- coa_gfa_max_m2 and coa_increment_sqm also read gfa_max_m2 of the same run.
- On golden-25 and on dev after the recompute, every row reads not_evaluated (§2.2). Nothing is derived at read.

#### 5. Tests first (commit C red, then D green)
New test coa-mechanism.logic.test.ts (SPEC LINK Spec 78 P5.10a; 131 LC-60). Its fixture coa-rows.json is a hand key, never an engine run.
- K1: each principal type × 5 rows and each garden type × 3 rows read not_evaluated:coa_factor_unfitted:<own form>, value NULL. Never borrowed: a planted multiplex word on house_with_secondary_suite is red. A planted not_buildable gfa_max_m2 gives the size row that status and keeps coa_status unfitted.
- K2: task-189's key lines on golden-25, one per lot per principal type.
- L1 (INV-23, first half): no non-coa_ row expression in the real catalogue references a coa_* or suite_coa_* row, or either fact. A planted gfa_max_m2 copy reading coa_increment_sqm is red.
- L2 (INV-23, second half):
  - coa_gfa_max_m2's expression is exactly gfa_max_m2 × coa_factor_u. A planted addon_main_gfa_m2 × coa_factor_u, or a literal, is red.
  - suite_coa_gfa_sqm and suite_coa_increment_sqm reference only coa_unfitted_m2. This is a shape test only, stated as such: they read no AOR yet. A planted extra reference is red.
- L3 ("applies" unreachable): every per-type value of both facts is a {not_evaluated} object, and no row or revision reads lv(u_*). A planted number for one type's coa_factor_u turns that size row computed: red.
- R1 (reachability): every row L1 to L3 check is one runAllRows (rows.js) materialises for its types. A lock fed an id with no materialised row fails. Planted: delete one CoA row from the catalogue → red.
- V1: layer3.not_applicable_reason equals [no_coa_form, no_suite] (a data lock).
- C also holds the arm L and validator proof of §2.1. Save red.out.

Re-pins (named; bases re-read at launch, STOP if different):

| file | value |
|---|---|
| layer3-catalogue.logic.test.ts:126 | rows 154 → 162, plus a new index band i ≥ 154 (increment '6', the CoA rows) |
| layer3-catalogue.logic.test.ts:32 (three seed sha pins) | catalogue and switchboard re-computed; buildingTypes asserted unchanged |
| switchboard.logic.test.ts:41 and its title | 200 → 208 |
| determinism.logic.test.ts:76-77 and its title | 373 → 397 |
| customer-report-compute.logic.test.ts:315 | 419 → 443 |
| runner-plan.logic.test.ts:116, :143, :144 | 2 × 419 → 2 × 443 |
| runtime-loader.logic.test.ts:122 | 25 × 419 → 25 × 443 |
| increment5-work-guard.logic.test.ts:20 | §3 |

- Green by grep (any other red is a STOP): scenario-census (it reads permitted and the principal row only), golden-25, increment5-fitted-family, increment5-fitted-pitched P7 (appended rows), the D-3 scope guard, coa-tier.logic (untouched).

#### 6. Generated outputs
Each --write is followed by its --check. A non-zero exit restarts the sequence. One end gate runs before D.

| output | generator |
|---|---|
| bylaw-layer2-input.json | generate-bylaw-layer2-input.mjs |
| maxbld-amendment-index.json | phase3/generate-amendment-index.mjs |
| expected-172.json, expected-4d.json, MB-27L2-G-STOR.json | table_version re-bind |
| catalogue-fields.json, report-v2.decl.json | seed-report-v2.mjs (+8 fields; presentation and rulings byte-equal, else STOP) |
| schema md / json / types | report-schema.mjs |
| web_landing.sample.json, the 104 goldens | report-capture.ts and report-page-capture.ts (the named writers) |
| field inventory md / json | report-fields.mjs |
| maxbld-field-lineage.json | --check only |
| 133_bylaw_handbook.md | --check only, 0 bytes (§2.5) |
| loop record round-93 | loop-gate.mjs, written once, last |

- Witness: rows.js and the catalogue are in the descriptor's fingerprint_inputs (descriptor :145-156) but not among task-507's four witness-fingerprinted files (task-507 card §4). So no recapture is owed. The lane re-checks computeSourceFingerprint at launch; if a recapture is owed: STOP.

#### 7. Commits
- O1, the orchestrator: the Description; the queue rows MB-120 and MF-123; the claims (round ids for the MF and MB preregs, round-loop1-93); the dependency edits; plan review; then OPT (RR-0695).
- A: prereg-MF-123-1.json and MF-123.json, with the task file. `docs(135_mcfrontend_decisions_register): MF-123 prereg and panel record (task-188 commit A)`
- B: prereg-MB-120-1.json alone, with the task file. Its rules[] holds RULED rows only (R-KG). It carries the expected moves: K1, K2, the eight rows, the counts and the work bound. `docs(69a_mcbylaw_register): MB-120 prereg 1, committed alone with the task file (task-188)`
- C: the red tests, the fixture and the §2.1 proof. Refused at K1, L2, L3, R1 and V1.
- D: catalogue (facts, rows) → switchboard → rows.js → vocab → labels → Spec 78 and 69a → re-pins → generators → panel → loop record, last. `feat(78_optimal_lot_configuration): MB-120 the CoA answer rows per option, not evaluated until the factor is fitted (task-188)`
- No M-n, LC-n, R-XX, INV-n or BOOT-1 token in any subject or trailer.
- Then: the station suite (RR-0751), the output review, a separate grounder, close BUILT, fold.

#### 8. Report-line table

| id | read by | binding card |
|---|---|---|
| coa_status, coa_gfa_max_m2, coa_increment_sqm on detached_house | o1, o2 "Can you build bigger?" | task-518 |
| the same on detached_houseplex and house_with_secondary_suite | o3, o4 | task-132 |
| suite_coa_* on the garden types | o5 | task-135 |
| coa_form, coa_factor | the See details lineage only (payload) | the same cards |

#### 9. Size (GUESS; task-130 ran +5 to +15%)
- Part 1, about 61,000: seeds 13,500; rows.js 1,500; vocab 800; test and fixture 33,000; specs 10,500; labels 1,000.
- Part 2, about 54,000: re-pins and pins 24,000; declaration group 12,000; version-only 5,000; preregs and panels 13,000.
- Total about 115,000. STOP at D over 160,000.

#### 10. Carried from task-189 and task-190
- Carried: the per-form rows (never borrowed), the golden-25 key lines (K2), and the suite rows on the garden types with not_applicable:no_suite in the closed list. Their acceptance lines and DoD lines are the card's.
- Dropped, each to a named home:
  - the suite AOR read: task-276;
  - the page words: the section cards;
  - Spec 78 :1229 and :1237: stale against Q-4, so no edit, noted only.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: applies, §5: D moves every count once; a second engine card that moves the same counts may not run beside it (Dependencies); a moved base is a STOP.
2: applies, §6 and the Files line: every generated output with its writer.
3: applies, §7: ids MB-120 and MF-123 only; the token classes stated.
4: applies, §0: launch head after task-345 folds; every base re-read; no line cited in a running lane's file.
5: not applicable, this card adds catalogue rows only and no key to scripts/surfaces/_schema/report-page.json.
6: not applicable, this card adds and edits no client component file under any chk3 glob.
7: applies, §5 table and the green-by-grep list.
8: applies, §4.
9: applies, §6: the goldens and the landing sample are written by the two capture scripts.
10: applies, the Files line is in the Description only.
11: applies, §7: round-93 is written once, last.
12: not applicable, this card changes no page layout at 375px, tablet or desktop width.
13: applies, the Description: page text unchanged (RR-0762 D2 "Not yet available" o4-o8, "not yet estimated" o1-o3); stored reason LC-60.
14: applies, §10 and Not in scope (OPT-LANE-ENGINE.md §4 and §6 items).

Acceptance:
- Eight new rows and two facts in the by-law catalogue. Every row reads "not evaluated, CoA factor not fitted, <form>" with no number.
- The no-borrow, INV-23, unreachable-applies and reachability locks each go red on their planted case and green on the build.
- Every count change is a named re-pin, including the work bound 2,184, gated on task-496's timing.
- Every generator --check is green. Spec 133 is unchanged.
- Nothing on the report page changes.

Questions: none (grounder ruling: E1 by RR-0694, RR-0864, RR-0867; E2 a plan item; E3 by Spec 137 rule 9 and RR-0696 item 4; E4 by LC-60).

## Implementation Notes
2026-11-19 (BL-R7b, draft-20): self-fold resolved from the snapshot. sequence.json CO.2 entry reads 'Replaces SL-COA-LOCK' and the fold line 'FOLDED into CO.2 (coa: the lock is part of the mechanism build (red first))' is the fold of the lock item SL-COA-LOCK into CO.2; CO.2 is the target, not a folded task. CO.2 stays its own task (docs/reports/plan-import/raw/2026-11-19/sequence.json#CO.2; import report 2026-11-19-import-report.md:122).

DATED NOTE 2026-12-02 (board record by the orchestrator; RR-0667 DEFAULTS APPROVED, task-487 dated note on Joins): this card does NOT join task-487; it stays its own engine card with task-189. Until it lands the build-bigger field on the report shows Not yet available.

DATED NOTE 2026-12-02 (board record by the orchestrator): Q-COA and Q-COAN are RULED. RR-0696 item 7, operator, verbatim '7y': build the CoA answer rows now, each option showing Not yet evaluated until the CoA factor is fitted (~/Buildo-scratch/lanes-20261117/inc-plan/coa/SITTING.md:24 option (a)). RR-0697, verbatim '8. a 10 a': item 8 (a): the size row is coa_gfa_max_m2, the other four keep the Spec 78 names, and Spec 78 records the mapping to coa_gfa_sqm (SITTING.md:25 option (a)).

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card is now the one card for the Committee of Adjustment answer per option (the rest of task-124 is named beside it). Joined into it: task-189, task-190 (each labelled dead). Source of the merge: ~/Buildo-scratch/lanes-20261202/OPT-LANE-ENGINE.md sections 4 and 6, from lines 241 and 324 (not yet plan reviewed). The planner reads the joined cards whole and carries their scope, acceptance lines and rulings; the Files line, the measured size and the conflict check against running lanes are set at the plan stage. No OPT label until the plan review passes (RR-0695).

DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-188-v2 posted. The operator asked for planning of the next queued cards (2026-12-07: "let's start planning for the next queued tasks in addition to TASK 345 ... We can only plan these tasks"). The planner's first hand-back was checked by a read-only grounder before anything went to the operator (RR-0359): it ruled all four of the planner's questions answered or dropped (RR-0694, RR-0864, RR-0867; Spec 137 rule 9 and RR-0696 item 4; LC-60; RR-0839) and found nine plan defects, all folded in v2; the module retirement and the grammar route are out (~/Buildo-scratch/lanes-20261207/mcengine188/grounder-planner-check.txt, grounder-work-guard.txt and planner-handback-v2.txt). Planning only: this card launches after task-345 folds (RR-0863).

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#1/CO.2
- docs/specs/01-pipeline/131_lot_configuration_policy.md#L90 sha256=5a9a66acc6be
- docs/specs/01-pipeline/78_optimal_lot_configuration.md#L1192 sha256=5568c40b26a9
- docs/specs/01-pipeline/69a_mcbylaw_register.md#L480 sha256=038af3f9a3c7
- ~/Buildo-scratch/lanes-20261117/inc-plan/coa/BUILD-PASS.md#L1 sha256=d135bbb42913

## Documents
- backlog/docs/increments/doc-4 - Increment-1-requirements.md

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
- RR-0359 Nothing is folded before the grounder has ruled — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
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
- RR-0477 phone test now; batching rule adopted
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
- RR-0779 overnight re-capture: ten items approved, tracking card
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
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 1 adds the detached house core numbers only; cases are the 25 golden cases (origin:.cursor/MCBYLAWS-QUEUE.md:87) "Detached house, core numbers only"
- Increment 2 adds the clause-required refinements only (origin:.cursor/MCBYLAWS-QUEUE.md:88) "Detached house, clause-required refinements only"
- What the customer sees: Option 1 pitched roof and Option 2 flat roof (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3) "Detached house (Option 1 pitched roof, Option 2 flat roof)"
- The shared slice pieces are built once with this first slice (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "the route (MB-44 W), the headline table (MB-38), the text registry, the cost capture, the CoA mechanism, the check"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 1.6: Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a  (~/Buildo-scratch/plan-gen/out/finalplan.json:1363) "Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a "
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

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
- Spec 78 optimal lot configuration: origin:docs/specs/01-pipeline/78_optimal_lot_configuration.md (building-type rules and report fields)
- Spec 131 lot configuration policy (LC rules): origin:docs/specs/01-pipeline/131_lot_configuration_policy.md (CoA and renovation status rules)
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)
- McFrontend phase1 open-questions.md (report rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md (dated report rulings)
- REPORT-LAYOUT-BRIEF-v4.md (superseded where CHANGES.md differs): ~/Buildo-scratch/mcfrontend/fields/REPORT-LAYOUT-BRIEF-v4.md (B-sections per element)
- MF-83 plan (Daylight colour ruling D-1): ~/Buildo-scratch/mcfrontend/MF-83/plan.md (colour entry and condition at line 219)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- Daylight B Report Colours: https://claude.ai/artifact/N91HBpVkcX24DRcCMNVX4p (report colour keys)
- Fixed Image Candidates: https://claude.ai/artifact/RyQ7nMKmMXtdkzerixu8gQ (fixed option pictures)
- inc-plan/1-2 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/SITTING.md (the increment plan reviewed under the protocol)
- mcbylaws inc2 open-questions: ~/Buildo-scratch/mcbylaws/inc2/open-questions.md (increment 2 decisions)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 2 adds the main-wall share caps only (2026-11-03, Q1 option a); street-side yard and front-yard averaging were already in (origin:.cursor/MCBYLAWS-QUEUE.md:88) "increment 2 adds the main-wall share caps (x.40.10(2)) only"
- Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- Can you build bigger shows Not yet evaluated until MB-38/MB-44; no feeding of the legacy variance model (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1124) "numbers wait for MB-38/MB-44"
- Status word where no row is stored: Not yet estimated; never 0 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- FSI cap line stays in See details (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1145) "FSI cap line stays in See details"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"
- Open question 12 (ONE-SITTING.md): Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:22) "Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with"
- Open question 13 (ONE-SITTING.md): Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:23) "Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- Page parts shared by all scenarios (header, summary, About this lot, lot-size box, See details rows) are in the same record (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:700) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0028 undated: Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- RR-0044 2026-11-18: Search pages come first in the plan, before increment 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "the search pages should be even before the increment 1"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0165 2026-11-18: MB-44: T now, per-increment checks now, W built after J9 in increment 8, with the three dated notes (RESOLVE R10, R11, R12), as recommended (ONE-5 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-5 "y""
- RR-0167 2026-11-18: Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number (1.1) (ONE-13 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-13 a"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0178 2026-11-18: MB-44: T now, per-increment checks now, and the customer read module W (1.3) built NOW in Increment 1 (not after J9 in increment 8), because McStorage policy v2 computes at the search pick (MD:704). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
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
- RR-0215 2026-11-19: Images round 4: sets A and D only; every option and the corner/through lot variants; basement seen through the land; one rotation, one plane thickness, one palette across sets and options. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "Set A and Set D were the best overall"
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)

### Documents
- Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md#L34) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L109-L109 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#1

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### backlog/docs/increments/doc-4 - Increment-1-requirements.md lines 1-113 of 121 (cut at 12 KB)
~~~
---
id: doc-4
title: Increment 1 requirements
type: specification
created_date: '2026-11-19T04:56:00Z'
updated_date: '2026-11-19T04:56:00Z'
---
# Increment 1 requirements

Source: elements-by-inc.json, built.json (as of origin 154e7b13f), matrix-verified.json, current.json of the snapshot docs/reports/plan-import/raw/2026-11-19.

## Built state
The report page parts are built once and shared by every scenario: the REPORT core, the web v21 page (ReportPage, Daylight keys), the mobile binding and host, the summary, the See-details sheets, the lot-view drawing component, the picture and image selection, the ad slot, What we checked, Add lot size, the admin preview and the Daylight tokens. The two detached cards o1 and o2 bind the size, storeys, footprint and homes fields; every cost, CoA, neighbour, setback, coverage, FSI, height and wall-height part renders ruled pending text because no field is declared or served. The customer producer returns null for every lot until MB-44, so everything renders on goldens and the admin preview only. Not built: the gallery, the side view, summary photos, the units switch, the heart, share, the extra lot rows.
counts: {"BUILT":29,"BUILT-NO-DATA":38,"NOT BUILT":11}

- F-REPORT-CORE REPORT core: buildTree/assertTree/viewOf, buildPage/assertPage/pageViewOf, declaration and layout table: ON ORIGIN (origin/wf1/mb-rulings)
- F-REPORT-WEB ReportPage (web v21 report page, Daylight keys) + ReportPageToggles client island: ON ORIGIN (origin/wf1/mb-rulings)
- F-REPORT-MOBILE Mobile REPORT binding + host: reportProps, ReportPageHost (bottom sheet), lot route mount: ON ORIGIN (origin/wf1/mb-rulings); the customer producer answers null for every lot (miss text) until MB-44
- F-REPORT-TREE ReportView (admin and pdf tree renderer: field list, Picture figure, ad Slot, What we checked): ON ORIGIN (origin/wf1/mb-rulings)
- F-SUMMARY Options-at-a-glance summary (FE-41): heading + one linked item per option (label, title, Max build, value, unit): ON ORIGIN (origin/wf1/mb-rulings)
- F-LOTVIEW Lot view panel "From above" (drawing part, server-built 0..1000 frame) + eligibility rule + one-lot reader: PARTLY: drawing component, rule and reader are ON ORIGIN; the reader is not wired into any response and the table parcel_lot_view is the pipeline task MB-109 (absent)
- F-DETAILS-SHEET See details as a sheet with its own address (FE-43): Detail dialog, PanelLink, Back; layout key details_view: ON ORIGIN (origin/wf1/mb-rulings)
- F-IMAGES Report image selection and the option picture (one image per option; no gallery): PARTLY: selection logic and figure are ON ORIGIN; "Not wired yet" (the server read of media sets is deferred, default images only); no image asset is drawn
- F-ADSLOT Ad slot (R-17 disclosure, R-34 outside the card): root slots[], ad section, per-scenario slot key: PARTLY: slot and flat-roof section built; no live offers served; no houseplex slot
- F-CHECKED What we checked (loading state): checked tree, paced lines, Skip, ready line: PARTLY: web and admin renderer built; the mobile binding maps lifecycle loading to its approved text only (no checked lines in ReportBinding)
- F-LOTSIZE Add lot size: box C1, after-entry line C2, sheet H0 (width + depth, ft/m), POST /api/parcels/lot-size, FORM descriptors: ON ORIGIN, entry switch OFF (queue Status BUILT: the 324 DB job and the push are the next steps)
- F-PREVIEW Admin report preview (/admin/report-preview) + internal preview producer (stored rows -> v21 page payload): ON ORIGIN (origin/wf1/mb-rulings) (admin only)
- F-DAYLIGHT Daylight B tokens: named report-* keys on web (globals.css) and mobile (tailwind.config.js) + contrast test: ON ORIGIN (origin/wf1/mb-rulings)
- F-LOOKUP Lookup route page hand-off: /api/parcels/lookup returns parcel payload + `page` view + meter; web report route: PARTLY: route, whitelist and meter ON ORIGIN; page = null for every customer lot; web report route answers not found while MAXBLD_WEB_LIVE is false

## Scenario
Detached house (Option 1 pitched roof, Option 2 flat roof)

## Elements
| id | element | where | status | deliverers | built |
|---|---|---|---|---|---|
| SUM | Summary item at the top, one per option: smaller photo + option name + Max build estimate | main | NOT-BUILT | MF-83 GAP.1 | BUILT-NO-DATA |
| PIC | Main picture (fixed image chosen by scenario and lot type) | main | NOT-BUILT (GAP.2 READY) | MF-38 GAP.1 GAP.2 | BUILT-NO-DATA |
| GAL | Concept photo gallery behind the main picture | main | NOT-BUILT (GAP.2 READY) | MF-83 MF-38 GAP.1 GAP.2 | NOT BUILT |
| VIEW-A | From above (drawn from the real lot) | main | NOT-BUILT, STORED-NOT-SERVED, CONTENT-STATIC | L.12 MB-109 X:MB109-rehearse MB-88 MF-83 | BUILT-NO-DATA |
| VIEW-S | From the side (fixed image per scenario, labels from data) | main | NOT-BUILT (GAP.2 READY) | MB-88 MF-83 GAP.1 GAP.2 | NOT BUILT |
| B0 | Option card frame (one per visible option, fixed order) | main | text |  | BUILT |
| B1 | Option label on the picture | main | NOT-BUILT | GAP.4 | BUILT-NO-DATA |
| B2 | Option title on the picture | main | NOT-BOUND | MB-94 GAP.4 | BUILT-NO-DATA |
| B3 | "Most space" tag (every option; a tie goes to the lowest option number) | main | NOT-BUILT | 1.3 GAP.11 | BUILT-NO-DATA |
| B4 | Picture and its caption | main | not traced | MF-38 GAP.1 | BUILT-NO-DATA |
| B5 | BY-LAW SPECIFICATIONS label | main | text |  | BUILT |
| B6 | Max build size tile | main | STORED-NOT-SERVED, NOT-BUILT | 1.3 MB-44 MB-38 L.5b GAP.4 | BUILT |
| B7 | Cost to build tile | main | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 MB-38 | BUILT-NO-DATA |
| B9 | Max build size details panel (opens from B6 "See details") | details | NOT-BUILT, STORED-NOT-SERVED, NOT-BOUND | 1.3 MB-44 6c.8a GAP.4 | BUILT |
| B9.1 | Max build size | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B9.2 | Storeys | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B9.3 | Height | details | NOT-BOUND | 1.3 MB-44 | BUILT-NO-DATA |
| B9.11 | Footprint (detached) | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B9.12 | Lot coverage (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.13 | Floor space index (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.14 | Front setback (detached) | details | NOT-BOUND | 1.3 MB-44 | BUILT-NO-DATA |
| B9.15 | Rear setback (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.16 | Side setbacks (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.17 | Building depth (detached) | details | NOT-BOUND | 1.3 MB-44 | BUILT-NO-DATA |
| B9.18 | Main wall height (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.19 | Homes (detached) | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B10 | Cost to build details panel (opens from B7 "See details") | details | NOT-BUILT | 1.3 MB-44 MB-86 GAP.4 | BUILT-NO-DATA |
| B10.1 | Cost to build | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.2 | Cost per sq ft | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.3 | Area priced | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.4 | Area based on | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.5 | Confidence | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.6 | Not included | details | text |  | BUILT-NO-DATA |
| B11 | BY-LAW VARIANCES label | main | text |  | BUILT |
| B12 | "Can you build bigger?" question | main | NOT-BUILT | 1.3 MB-44 MB-38 CO.S123 CO.2 CO.3 CO.6 MB-94 | BUILT-NO-DATA |
| B13 | How? panel | details | text |  | BUILT-NO-DATA |
| B14 | "Did the neighbours build bigger?" question | main | NOT-BUILT | 1.3 7.2a MF-71 GAP.7 | BUILT-NO-DATA |
| B15 | MOST RECENT row and the project mini cards | main | NOT-BOUND | 1.3 GAP.7 | BUILT-NO-DATA |
| B16 | Option 2 neighbours pointer | main | text |  | BUILT-NO-DATA |
| R+18 | From above fallback line when the lot cannot be drawn (irregular shape, unclear edges, setbacks not evaluated) | main | ruled after the brief | MF-83 | BUILT |
| A0 | Page frame (page, every scenario) | main | text |  | BUILT |
| A1 | Page title (page, every scenario) | main | text |  | BUILT |
| A2 | Address (page, every scenario) | main | NOT-BOUND | 1.3 | BUILT-NO-DATA |
| C1 | Lot-size box (after the first visible option) (page, every scenario) | main | not traced | MF-19 | BUILT |
| C2 | After-entry line (replaces C1 once a lot size is entered) (page, every scenario) | main | USER-INPUT | 6c.7 6c.6 | BUILT |
| D1 | Ad after the flat-roof card (page, every scenario) | main | not traced | MF-61 MF-20 | BUILT-NO-DATA |
| D2 | Ad after the houseplex card (page, every scenario) | main | not traced | MF-61 | NOT BUILT |
| E1 | Coming soon (page, every scenario) | main | text |  | BUILT-NO-DATA |
| F1 | About this lot (heading) (page, every scenario) | main | text |  | BUILT |
| F2 | Lot size (page, every scenario) | main | AVAILABLE | 1.3 1.1 | BUILT |
| F3 | Frontage × depth (page, every scenario) | main | NOT-BOUND | GAP.5 | BUILT-NO-DATA |
| F4 | Zone (page, every scenario) | main | NOT-BOUND | GAP.5 | BUILT-NO-DATA |
| F5 | Heritage (page, every scenario) | main | STORED-NOT-SERVED | GAP.5 | BUILT |
| F6 | Ravine protection area (page, every scenario) | main | STORED-NOT-SERVED | GAP.5 | BUILT |
| F7 | Corner lot (page, every scenario) | main | STORED-NOT-SERVED | GAP.5 | BUILT |
| F8 | Backs onto a laneway (page, every scenario) | main | NOT-BOUND | GAP.5 | BUILT-NO-DATA |
| G1 | Not-legal-advice line (page, every scenario) | main | text |  | BUILT |
| G2 | Footer: sources and data date (page, every scenario) | main | NOT-BUILT | GAP.4 | BUILT-NO-DATA |
| G3 | Footer: by-laws change line (page, every scenario) | main | text |  | BUILT |
| G4 | Footer: copyright (page, every scenario) | main | text |  | BUILT-NO-DATA |
| H0 | Add lot size sheet (page, every scenario) | main | AVAILABLE, NOT-BUILT | 1.3 6c.7 6c.6 1.1 | BUILT |
| R+3 | Units switch (sq ft / m2 and ft / m), default imperial (page, every scenario) | main | ruled after the brief | MF-83 | NOT BUILT |
| R+4 | See details opens as its own sheet with its own address; Back closes (page, every scenario) | details | ruled after the brief | MF-83 | BUILT |
| R+5 | Processing screen before the report (thinking page) (page, every scenario) | main | ruled after the brief | MF-62 1.3 | BUILT |
| R+6 | Page states: loading, error, not found, rate limited, miss (page, every scenario) | main | ruled after the brief | MF-12 MF-14 MF-74 | BUILT |
| R+7 | Status word for a number with no row: "Not yet evaluated" (page, every scenario) | main | ruled after the brief | CO.3 | BUILT |
| R+8 | Lot rows under About this lot: through lot, irregular, sixplex area, holding zone, exception, zoning ambiguous (page, every scenario) | main | ruled after the brief | GAP.5 | NOT BUILT |
| R+9 | Lot rows: abuts a major street; neighbourhood details (page, every scenario) | main | ruled after the brief | GAP.5 | NOT BUILT |
| R+11 | Heart on the option picture (favourite option) (page, every scenario) | main | ruled after the brief | MF-55 LS.4 | NOT BUILT |
| R+12 | Share link button (page, every scenario) | main | ruled after the brief | MF-56 | NOT BUILT |
| R+13 | FSI cap line in See details (options with headline below the by-law shape) (page, every scenario) | details | ruled after the brief | MB-88 MF-83 | NOT BUILT |
| R+14 | See details opens with the settings note (page, every scenario) | details | ruled after the brief | MF-85 | BUILT |
| R+15 | Heritage, ravine, corner and confidence parts and the not-evaluated reason in See details (page, every scenario) | details | ruled after the brief | MF-85 | BUILT |
| R+16 | Gallery model slide carries no dimension labels (page, every scenario) | main | ruled after the brief |  | NOT BUILT |
| R+17 | App chrome: bottom tab bar (Lookup, Tracked Lots, Account) and Save / Track this lot (page, every scenario) | main | ruled after the brief | LS.3 LS.4 MF-49 | BUILT-NO-DATA |
| B9.20 | Storeys below the main walls | details | NOT-BUILT | 1.3 MB-44 |  |
| B9.21 | Buildable width | details | NOT-BUILT | 1.3 MB-44 |  |
~~~
(read the rest at backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0359 Nothing is folded before the grounder has ruled (names RR-0359) — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)

## Prior reviews and lane reports
### task-188 (this task)
- docs/reports/lanes/2026-11-19/BL-R7b/REPORT.md (lane report naming task-188)
### task-62 (dependency)
- docs/reports/lanes/2026-11-19/BL-R13/REPORT.md (lane report naming task-62)
- docs/reports/lanes/2026-11-19/BL-R14/REPORT.md (lane report naming task-62)
- docs/reports/lanes/2026-11-19/BL-R15/REPORT.md (lane report naming task-62)
### task-94 (dependency)
- docs/reports/reviews/task-94/FINDINGS-PLAN.md
- docs/reports/reviews/task-94/FOLD-CHECK.md
- docs/reports/reviews/task-94/GROUNDER-PLAN.md
- docs/reports/reviews/task-94/QUESTIONS-RULED.md
- docs/reports/reviews/task-94/TRIAGE-PLAN.md
- docs/reports/reviews/task-94/seat-integration-1.md
- docs/reports/reviews/task-94/seat-reality-check-1.md
- docs/reports/reviews/task-94/seat-regression-1.md
- docs/reports/lanes/2026-11-30/BL-MB94/REPORT.md (lane report naming task-94)
### task-187 (dependency)
- docs/reports/lanes/2026-12-01/mcreport484/REPORT.md (lane report naming task-187)

## Dependencies
- task-62 6.43 Push 6: the Part B commit, operator tty · status: DONE
  final summary: (none yet)
- task-94 CO.1 CoA records, one commit: land the owed Q-MF7 dated note (CoA rows after... · status: BUILT
  final summary: Landed: three dated notes (M-246, prior text kept) for CO.1: N1 the owed Q-MF7 note as a Record under Row NOT-DOING-coa-ufit (.cursor/MCBYLAWS-QUEUE.md:1388; Status line unchanged, row stays DROPPED); N2 the Q-4 stale-suite note in the Spec 78 rear-suite add-on cell (78_optimal_lot_configuration.md:1241); N3 the coa_gfa_max_m2 to coa_gfa_sqm name map as a reading (78:1234). Q-COA and Q-COAN stay open (built default, plan section 8 A). Lock: one describe block in src/tests/spec-notes-1b.logic.test.ts, red (pre-commit refused, 3 failed on the (b) checks) then green in work commit ba6cfbc78 (20 passed). No code, seed, catalogue, vocab or migration change. AC #1, #3, #7, #8 not applicable (plan premises 7 and 11; QUESTIONS-RULED.md point 1). Output review cdf0c9a21 (code-review lens run by the orchestrator, RR-0612 item 1).

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile, 3 rejected; grounder docs/reports/lanes/2026-11-30/BL-MB94/GROUNDER.md; triage docs/reports/lanes/2026-11-30/BL-MB94/TRIAGE.md
- task-187 8.19 MB-31 headline catalogue row only (fixtures per ruling) · status: RUNNING
  final summary: (none yet)
