---
id: TASK-188
title: >-
  CO.2 CoA mechanism, built once: Layer 3 catalogue rows for the five fields
  (coa_form,...
status: LATER
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-07T16:57:00Z'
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
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Eight new rows and two facts in the by-law catalogue. Every row reads "not evaluated, CoA factor not fitted, <form>" with no number.
- [ ] #2 The no-borrow, INV-23, unreachable-applies and reachability locks each go red on their planted case and green on the build.
- [ ] #3 Every count change is a named re-pin, including the work bound 2,184, gated on task-496's timing.
- [ ] #4 Every generator --check is green. Spec 133 is unchanged.
- [ ] #5 Nothing on the report page changes.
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
# PLAN-188-v2. task-188 (joined: task-189, task-190): the CoA answer rows per option, not evaluated until the factor is fitted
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

## 0. Head and order
- Launch on the board head after task-345 folds. The order before it is GO-2 (task-496), then task-503's fold, then the push, then task-345 (RR-0856 1B, RR-0863).
- Re-read every base at the launch head: rows 154, switchboard 200, determinism 373, the core rows 419, work measured 1,865, bound 1,870, and the three seed sha pins (layer3-catalogue.logic.test.ts:32). If any differs, STOP and re-derive §5.
- No running engine card may add catalogue rows at the same time (Dependencies).

## 1. Rules quoted first
- LC-60 (131:90).
- M-65 form map (78:1246-1250): D single, H/S multiplex, 2 single_suite. The suite form is suite (78:1259, Q-4).
- INV-23 (78:1502, :1257).
- M-341 (69a:486).
- M-344 fact injection precedent (rows.js:357-360).
- R-KM no exception paths (124a:1029).
- Changing an oracle case is a ruling (MCBYLAWS-QUEUE.md:107).
- Size: Spec 137:209.

## 2. What is built
### 2.1 Facts (catalogue "facts", appended)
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

### 2.2 Rows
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

### 2.3 Switchboard
- +8 formula rows, appended at 200 to 207, state on, with the ruling field in the form at switchboard.json:74-76.

### 2.4 vocab.json
- layer3.not_applicable_reason = [no_coa_form, no_suite]. Data only; no row emits them yet (M-341 build OWED; task-191 and later suite rows).
- coa_factor_unfitted is not added at field level: nothing reads vocab.json:474.

### 2.5 Spec notes (prior text kept), in Spec 78 and 69a only
- Spec 78: one dated note after :1244. It records:
  - RR-0697 (the size row is coa_gfa_max_m2, the same quantity as coa_gfa_sqm);
  - the rows and facts as data;
  - the suite size rows reading only the fact until CO.6.
- Spec 69a: one `| | *Dated note …*` row under M-341, in the :702 form. M-341's own cells are not edited.
- Spec 133: node scripts/generate-bylaw-handbook.mjs --check must stay green with 0 bytes moved. It is at 139,949 against 140,000 (122_split_manifest.json:69). If it would move: STOP.

## 3. Work guard (E2 folded as a plan item)
- +24 stored rows on A0175's six types (15 + 9): 373 → 397. W3b: 397 × 5 = 1,985.
- Named re-pin in increment5-work-guard.logic.test.ts:20: measured 1,865 → 1,985, bound 1,870 → 2,184, by the header's rule (:8-9, measured × 1.10; 1,985 × 1.10 = 2,183.5, rounded up).
- Gate: the lane reads task-496's recorded 100-lot timing at launch. If it shows no room under 40 s (RR-0707): STOP.

## 4. Data source and when it holds a value (trap 8)
- The facts are catalogue data read at run time. They never hold a number until task-276 replaces them.
- coa_gfa_max_m2 and coa_increment_sqm also read gfa_max_m2 of the same run.
- On golden-25 and on dev after the recompute, every row reads not_evaluated (§2.2). Nothing is derived at read.

## 5. Tests first (commit C red, then D green)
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

## 6. Generated outputs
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

## 7. Commits
- O1, the orchestrator: the Description; the queue rows MB-120 and MF-123; the claims (round ids for the MF and MB preregs, round-loop1-93); the dependency edits; plan review; then OPT (RR-0695).
- A: prereg-MF-123-1.json and MF-123.json, with the task file. `docs(135_mcfrontend_decisions_register): MF-123 prereg and panel record (task-188 commit A)`
- B: prereg-MB-120-1.json alone, with the task file. Its rules[] holds RULED rows only (R-KG). It carries the expected moves: K1, K2, the eight rows, the counts and the work bound. `docs(69a_mcbylaw_register): MB-120 prereg 1, committed alone with the task file (task-188)`
- C: the red tests, the fixture and the §2.1 proof. Refused at K1, L2, L3, R1 and V1.
- D: catalogue (facts, rows) → switchboard → rows.js → vocab → labels → Spec 78 and 69a → re-pins → generators → panel → loop record, last. `feat(78_optimal_lot_configuration): MB-120 the CoA answer rows per option, not evaluated until the factor is fitted (task-188)`
- No M-n, LC-n, R-XX, INV-n or BOOT-1 token in any subject or trailer.
- Then: the station suite (RR-0751), the output review, a separate grounder, close BUILT, fold.

## 8. Report-line table

| id | read by | binding card |
|---|---|---|
| coa_status, coa_gfa_max_m2, coa_increment_sqm on detached_house | o1, o2 "Can you build bigger?" | task-518 |
| the same on detached_houseplex and house_with_secondary_suite | o3, o4 | task-132 |
| suite_coa_* on the garden types | o5 | task-135 |
| coa_form, coa_factor | the See details lineage only (payload) | the same cards |

## 9. Size (GUESS; task-130 ran +5 to +15%)
- Part 1, about 61,000: seeds 13,500; rows.js 1,500; vocab 800; test and fixture 33,000; specs 10,500; labels 1,000.
- Part 2, about 54,000: re-pins and pins 24,000; declaration group 12,000; version-only 5,000; preregs and panels 13,000.
- Total about 115,000. STOP at D over 160,000.

## 10. Carried from task-189 and task-190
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-19 (BL-R7b, draft-20): self-fold resolved from the snapshot. sequence.json CO.2 entry reads 'Replaces SL-COA-LOCK' and the fold line 'FOLDED into CO.2 (coa: the lock is part of the mechanism build (red first))' is the fold of the lock item SL-COA-LOCK into CO.2; CO.2 is the target, not a folded task. CO.2 stays its own task (docs/reports/plan-import/raw/2026-11-19/sequence.json#CO.2; import report 2026-11-19-import-report.md:122).

DATED NOTE 2026-12-02 (board record by the orchestrator; RR-0667 DEFAULTS APPROVED, task-487 dated note on Joins): this card does NOT join task-487; it stays its own engine card with task-189. Until it lands the build-bigger field on the report shows Not yet available.

DATED NOTE 2026-12-02 (board record by the orchestrator): Q-COA and Q-COAN are RULED. RR-0696 item 7, operator, verbatim '7y': build the CoA answer rows now, each option showing Not yet evaluated until the CoA factor is fitted (~/Buildo-scratch/lanes-20261117/inc-plan/coa/SITTING.md:24 option (a)). RR-0697, verbatim '8. a 10 a': item 8 (a): the size row is coa_gfa_max_m2, the other four keep the Spec 78 names, and Spec 78 records the mapping to coa_gfa_sqm (SITTING.md:25 option (a)).

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card is now the one card for the Committee of Adjustment answer per option (the rest of task-124 is named beside it). Joined into it: task-189, task-190 (each labelled dead). Source of the merge: ~/Buildo-scratch/lanes-20261202/OPT-LANE-ENGINE.md sections 4 and 6, from lines 241 and 324 (not yet plan reviewed). The planner reads the joined cards whole and carries their scope, acceptance lines and rulings; the Files line, the measured size and the conflict check against running lanes are set at the plan stage. No OPT label until the plan review passes (RR-0695).

DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-188-v2 posted. The operator asked for planning of the next queued cards (2026-12-07: "let's start planning for the next queued tasks in addition to TASK 345 ... We can only plan these tasks"). The planner's first hand-back was checked by a read-only grounder before anything went to the operator (RR-0359): it ruled all four of the planner's questions answered or dropped (RR-0694, RR-0864, RR-0867; Spec 137 rule 9 and RR-0696 item 4; LC-60; RR-0839) and found nine plan defects, all folded in v2; the module retirement and the grammar route are out (~/Buildo-scratch/lanes-20261207/mcengine188/grounder-planner-check.txt, grounder-work-guard.txt and planner-handback-v2.txt). Planning only: this card launches after task-345 folds (RR-0863).
<!-- SECTION:NOTES:END -->
