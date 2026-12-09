---
id: TASK-188
title: >-
  CO.2 CoA mechanism, built once: Layer 3 catalogue rows for the five fields
  (coa_form,...
status: BUILT
assignee:
  - '@lane-mcengine188'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-12-09T17:46:00Z'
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
  - docs/reports/reviews/task-188/GROUNDER-PLAN.md
  - docs/reports/reviews/task-188/TRIAGE-PLAN.md
  - docs/reports/reviews/task-188/seat-integration-1.md
  - docs/reports/reviews/task-188/seat-reality-check-1.md
  - docs/reports/reviews/task-188/seat-regression-1.md
  - compliance:bylaw-133 docs/specs/01-pipeline/133_bylaw_handbook.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-07/mcengine188/REPORT.md
  - docs/reports/lanes/2026-12-07/mcengine188/GROUNDER.md
  - docs/reports/lanes/2026-12-07/mcengine188/TRIAGE.md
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
- What each answer stores:
- coa_form, coa_factor, coa_status and the three suite rows always store status not_evaluated, reason coa_factor_unfitted:<form> (composite not_evaluated:coa_factor_unfitted:<form>), value NULL.
- coa_gfa_max_m2 and coa_increment_sqm store that only where gfa_max_m2 is computed. Otherwise they carry the status of gfa_max_m2 (78:1257).
- Never a number, zero or a negative.
- The form words are single, multiplex, single_suite and suite.
- The page keeps its current text: "Not yet available" on Options 4 to 8 (RR-0762 D2), and "not yet estimated" on Options 1 to 3 (the page's current text, not ruled at RR-0762 D2).
- This lasts until each section's page card binds the rows (lines on task-518, task-132 and task-135).
- Those bindings are made as records after task-345 folds.
- After this card is pushed and until the dev recompute, stored records become out_of_date. That is a miss and is never served (src/lib/parcels/report-page.ts:40-50). Page text is unchanged.
- The stamps that move are catalogue and switchboard (src/lib/report-projection/project.ts:333-334), plus the shape and layer2 parts if they change.
- Lots compute live at open while the web is off (MAXBLD_WEB_LIVE false, src/lib/surfaces/maxbld-web.ts:22). The 100-lot first-open timing (task-524, owed before reports are switched on) is the measure of that live compute with 24 more rows; this card does not measure it.

Scope:
- Five catalogue rows on detached_house, detached_houseplex and house_with_secondary_suite: coa_form, coa_factor, coa_gfa_max_m2, coa_increment_sqm, coa_status (RR-0697).
- Three catalogue rows on the three garden-suite types: suite_coa_gfa_sqm, suite_coa_increment_sqm, suite_coa_status (Q-4, answered at 131:78 and 78:1202-1203; joined task-190).
- Two declared catalogue facts, coa_factor_u (ratio) and coa_unfitted_m2 (m2).
- Each stores, under the key by_type, one value per building type: the object {not_evaluated: "coa_factor_unfitted:<form>"}. The facts hold no number until task-276.
- rows.js injects them beside the existing building-type fact injection (the M-344 precedent, rows.js:357-360). The new line uses property access only.
- evaluate-l3.mjs:455-458 already turns that object into the exact reason. No grammar change is needed.
- seed-report-v2.mjs gains a small named list of text rows, so the three word rows (coa_form, coa_status, suite_coa_status) are typed text, not number.
- Locks:
- INV-23: no as-of-right row reads a coa_ row, and the CoA size is gfa_max_m2 × u or NULL with its reason.
- Neither "applies" nor a stored number can be reached while u is unfitted.
- A reachability assertion, so a lock cannot pass over an unwired module.
- vocab.json gains layer3.not_applicable_reason = [no_coa_form, no_suite]. This is data only: no row emits these words yet (M-341, "build OWED", 69a:486).
- Named re-pins, including the work bound 1,870 → 2,190 (§3), set without a recorded timing (RR-0906, with RR-0904); the 100-lot first-open timing is owed to task-524 before reports are switched on; the 40-second rule RR-0707 stays.

Not in scope:
- The page, its words and its bindings (task-518, task-132, task-135, task-138; task-124 keeps its own words).
- The u settings, their bound and their migration (task-276). The u fit (task-262).
- Renovation CoA rows (task-191) and the sixplex row (task-195). Renovation rows read not_applicable:no_coa_form (78:1202, LC-49).
- The main-building CoA rows on the garden-suite types.
- Retiring the unused scripts/lib/maxbld-coa-tier.js (a line on task-276).
- Any grammar change, any migration, building-types.json, Spec 69a, and Spec 133 (0 bytes).
- The dev recompute. Its owner is a line on task-504 (the dev re-run card) or a new database card in task-504's form (RR-0709 item 2), named when O1 writes the queue rows. Task-496's recompute is not re-run for this card.

Dependencies:
- TASK-345. This card launches on the board head after task-345 folds (RR-0863: task-345 "before any more report or engine work").
- The order before that is: task-496's GO-2, then task-503's fold (RR-0856 1B: no push before task-503 folds), then the push, then task-345.
- TASK-94: met (folded ee19516c3). TASK-62: met (DONE).
- TASK-187 is dropped. RR-0852 (MD:4515), operator, verbatim: "just label then as dead. In milestone 1C and 1D  list the tasks remaining and do all have a lane label, priority and dependancy - also are they still relevant". No CoA row reads the headline row (INV-23).
- After task-345 this card may run beside a report card. The files they share are generated outputs, and folds go one at a time (Spec 137 §7.4).
- It may not run beside another engine card that adds catalogue rows (task-191, task-195, the Option 5 engine card). They share the catalogue, the switchboard, the sha pins and the count pins (trap 1).
- task-505 shares one test file, src/tests/customer-report-compute.logic.test.ts, on different lines (505 edits :239 and :245-248, this card :315). task-505 is held (RR-0761).

Element ids delivered: none (data only). B12 stays tagged NO TASK (data: task-188) on o1 to o5 until each section's card binds it.

Files: backlog/tasks/task-188 - CO.2-CoA-mechanism-built-once-Layer-3-catalogue-rows-for-the-five-fields-coa_form....md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-123-1.json, docs/reports/panels/MF-123.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-120-1.json, docs/reports/panels/MB-120.json, scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/switchboard.json, scripts/seeds/bylaw/vocab.json, scripts/lib/compute/maxbld/rows.js, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2-seed/row-labels.json, docs/specs/01-pipeline/78_optimal_lot_configuration.md, src/tests/steps/compute_maxbld_scenarios/coa-mechanism.logic.test.ts, src/tests/fixtures/layer3/increment-6/coa-rows.json, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/determinism.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-work-guard.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, docs/reports/loop-records/1/round-93.json, scripts/analysis/report-schema.mjs, src/tests/report-schema.logic.test.ts, scripts/surfaces/_schema/report-v2-seed/text-rows.json, src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0696 (:3588), "1y 2y 3y 4y 5y 6y 7y ...". Item 7 (Q-COA): build the CoA answer rows now, each option Not yet evaluated until the CoA factor is fitted. Item 4: a separate database card for a recompute.
- RR-0697 (:3592), "8. a 10 a". 8 (a) = Q-COAN: the size row is coa_gfa_max_m2; the other four keep the Spec 78 names.
- RR-0744 (card note), "Proceed with the big board optimization recommendation". The join of task-189 and task-190.
- RR-0863 (:4582), "We should do this before any more report or engine work".
- RR-0856 (:4538), "1 B ...". No push before task-503 folds.
- RR-0868 (:4601), "let's put TASK 132 behind TASK 345". Asked, not ruled: "can we do two engine lanes".
- RR-0707 (increment5-work-guard.logic.test.ts:3), "we still need the report to be calculated within 40 seconds".
- RR-0904 (:4700), "1". RR-0906 (:4704), confirming it: "1 was for task 188 - selecting option one". Ruled: task-188 proceeds now and raises the work bound without the recorded 100-lot first-open figure; the timing becomes a check that must pass before reports are switched on (task-524 carries it, on the real route). RR-0707 stands.
- RR-0906 replaces RR-0902's parking of task-188 (RR-0902 is at :4696).
- RR-0852 (:4515), "just label then as dead. ..." (task-187).
- LC-60 (131:90), "Every CoA form ships coa_status = not_evaluated:coa_factor_unfitted:<form>".
- Q-4 (131:78; 78:1202-1203), operator 2026-10-20: "does the COA grant variances to these suites if so then we should keep it" (answered: keep the rear-suite CoA).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Eight new rows and two facts in the by-law catalogue.
- [x] #2 coa_form, coa_factor, coa_status and the three suite rows always store status not_evaluated, reason coa_factor_unfitted:<form>, value NULL.
- [x] #3 coa_gfa_max_m2 and coa_increment_sqm store that only where gfa_max_m2 is computed. Otherwise they carry the status of gfa_max_m2 (78:1257).
- [x] #4 Never a number, zero or a negative.
- [x] #5 The no-borrow, INV-23, unfitted-state (never computes), reachability and text-type locks each go red on their planted case and green on the build.
- [x] #6 Every count change is a named re-pin. The work bound becomes 2,190 by the header's derivation (397 × 5 = 1,985, × 1.10 = 2,183.5, rounded up to the next ten), set without a recorded timing (RR-0906, with RR-0904). The 100-lot first-open p95 is owed to task-524: it must be recorded on a head holding task-495 and be under 30 s (a derived figure) before reports are switched on; RR-0707's 40-second rule stays. No p95 is claimed here.
- [x] #7 Every generator --check is green. Spec 133 is unchanged.
- [x] #8 Nothing on the report page changes: each golden and the landing sample moves by the decl-fingerprint line only.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-188-v4. task-188 (joined: task-189, task-190): the CoA answer rows per option, not evaluated until the factor is fitted
- Change note v4 (RR-0906, with RR-0904; the operator's word after launch, while lane mcengine188 had built nothing): the work bound 1,870 → 2,190 is set without a recorded timing; the §3 gate with its absent, stale and 30 s branches is removed; the 100-lot first-open timing is owed to task-524 before reports are switched on; the 40-second rule RR-0707 stays. Changed: Description :89, :104 and the rulings list; acceptance #6 and its repeat; §3; §4; the §5 table row; the §7 B bullet; the Questions line; one round-block line with its triage quote. Change note v3 is kept below as written.
- Change note v3. Folds the plan grounder's round-1 ruling, docs/reports/reviews/task-188/GROUNDER-PLAN.md (Dunlin-Rule-P188). The fold check is recorded in docs/reports/reviews/task-188/FOLD-CHECK.md. The main changes:
- the 69a note is dropped, and Spec 133 stays at 0 bytes;
- the goldens get a one-line gate;
- the acceptance wording now covers the inherited gfa status;
- the suite rows have one status, and the no_suite carry is struck;
- the word rows are typed text and are locked against ever computing;
- the rows.js line adds no literal (by_type);
- the catalogue bands are split;
- the work bound is 2,190 under a gate with its absent, stale and 30 s branches (the gate is removed in v4 by RR-0906);
- cites are corrected, and exact commands are given.
- Change note v2 (kept): folded grounder items 1 to 9. The retirement was dropped. Route R2 was replaced by the fact pattern. The size row was stated plainly. The three sha pins were named. The form word moved into the catalogue. Part 0 was corrected. The ids are real. The vocab words are data only.
- Lane: engine. Type: build. Execution provider: claude.

## 0. Head and order
- Launch on the board head after task-345 folds. The order before it is GO-2 (task-496), then task-503's fold, then the push, then task-345 (RR-0856 1B, RR-0863).
- Re-read every base at the launch head: rows 154, switchboard 200, determinism 373, the core rows 419, work measured 1,865, bound 1,870, the three seed sha pins (layer3-catalogue.logic.test.ts:32), and W1 (evaluated_per_lot 1,100, runner_calls_per_lot 5,000; increment5-work-guard.logic.test.ts:19), which is reported at launch. If any differs, STOP and re-derive §5.
- Re-read each cited rule line at launch: 131:78, 131:90, 78:1198-1205, 78:1244, 78:1246-1251, 78:1257, 78:1259, 78:1502 and 69a:486. Differing text is a STOP.
- At launch, regenerate the shared generated outputs from the board head (each --check of §6 green at launch). A fold that finds them moved restarts §6.
- No running engine card may add catalogue rows at the same time (Dependencies).

## 1. Rules quoted first
All line hints are at board head ad881c008.
- RR-0696 item 7: "build the CoA answer rows now, each option Not yet evaluated until the CoA factor is fitted". This supersedes the one-increment-at-a-time order of plan-protocol.md:32 for these rows.
- LC-60 (131:90): "Every CoA form ships coa_status = not_evaluated:coa_factor_unfitted:<form>". LC-60 rules coa_status only. Extending it to coa_form and coa_factor is this plan's own reading of RR-0696 item 7 and 78:1198 (derived).
- M-65 form map (78:1198, 78:1246-1250). The letters are D detached_house → single; H and S, the houseplex → multiplex; 2 house_with_secondary_suite → single_suite.
- The suite form word is suite. The authority is 131:78 and 78:1202-1203 (Q-4 answered 2026-10-20), not the question text at 78:1259. It is a ruled word, not a letter of the M-65 map.
- The kept Spec 78 names:
- coa_form, "text single / single_suite / multiplex" (78:1198);
- coa_factor (78:1199);
- coa_increment_sqm (78:1201);
- coa_status (78:1202);
- registry list "coa_form, coa_factor, coa_gfa_sqm, coa_increment_sqm, coa_status" (78:1244).
- INV-23 (78:1257, :1502): "no coa_* field feeds total_gfa_sqm, is_headline or any as-of-right field".
- M-341 (69a:486): "Layer 3 not-applicable reasons are a closed list." RULED 2026-10-22, build OWED.
- M-344 fact injection precedent (rows.js:357-360), a precedent and not a licence. The new facts hold no number until task-276.
- R-KM no exception paths (124a:1029).
- Changing an oracle case is a ruling (MCBYLAWS-QUEUE.md:107).
- Size: Spec 137:209.

## 2. What is built
### 2.1 Facts (catalogue "facts", appended)
- coa_factor_u: unit ratio.
- coa_unfitted_m2: unit m2.
- Each fact carries a per-type value map under the named key by_type:
- detached_house {not_evaluated:"coa_factor_unfitted:single"};
- detached_houseplex {…:multiplex};
- house_with_secondary_suite {…:single_suite};
- the three garden-suite types {…:suite}.
- No existing fact carries a per-type key. The existing fact keys are id, unit, source, flags, bounds_lv and needs_l2. So the generic line changes no stored value of any existing row.
- validateCatalogue reads a fact only for its name and unit (catalogue.js:57) and for bounds_lv and needs_l2 (catalogue.js:368-373), so an extra by_type key passes.
- The form word lives in the catalogue, not in building-types.json, so building_types_sha does not move.
- The rows.js line, written beside :360:
- Property access only. It adds no string and no number literal: arm L counts each repeat against the 68-string baseline (literal-scan.mjs:102-108). It adds no typeof test.
- It uses the existing isObject (rows.js:25) and has (rows.js:29) helpers and the named decl key by_type.
- A declared fact whose by_type is an object holding an object for inputs.buildingType gets that value.
- For an unmapped type or a non-object value, the line leaves the fact absent. An absent fact reads missing_input and fails closed, and the evaluator already fails closed on a null reason (evaluate-l3.mjs:457).
- Spread order lets the map override a caller facts entry.
- It names no CoA word.
- literal-allow.json is not edited.
- FIRST THING THE LANE PROVES, at commit C:
- The proof checks that validateCatalogue, the catalogue schema and lexicon checks, and literal arm L accept the new fact key and the rows.js line. Arm L shows zero excess on rows.js.
- The probe is a throwaway edit, reverted before C commits.
- It adds one test with a numeric stub fact: ratio × m2 gives m2 (dsl.mjs:521). This is a test only. The product is never run until task-276, because the evaluator returns the not_evaluated reason before combining units.
- If any check refuses: STOP. There is no other route without a ruling.

### 2.2 Rows
- Eight expr rows, increment "6", appended after row 153, one formula switch each.
- Rules: ["M-65","LC-60","INV-23"]. Clauses: 10.20.40.40(1), the AOR clause of gfa_max_m2. Whether the clause cell is accepted is proven at C, else STOP.
- example_ids come from the new key.

| id | types | unit | expression | what it reads |
|---|---|---|---|---|
| coa_form | 3 principal | ratio (typed text in the report, §2.6) | coa_factor_u | the fact only |
| coa_factor | 3 principal | ratio | coa_factor_u | the fact only |
| coa_gfa_max_m2 | 3 principal | m2 | gfa_max_m2 × coa_factor_u | gfa_max_m2 AND the fact |
| coa_increment_sqm | 3 principal | m2 | coa_gfa_max_m2 − gfa_max_m2 | both |
| coa_status | 3 principal | ratio (typed text, §2.6) | coa_factor_u | the fact only |
| suite_coa_gfa_sqm | 3 garden | m2 | coa_unfitted_m2 | the fact only |
| suite_coa_increment_sqm | 3 garden | m2 | coa_unfitted_m2 | the fact only |
| suite_coa_status | 3 garden | ratio (typed text, §2.6) | coa_factor_u | the fact only |

- What each row stores (note (c)):
- coa_form, coa_factor, coa_status and the three suite rows always store status not_evaluated, reason coa_factor_unfitted:<form> (composite not_evaluated:coa_factor_unfitted:<form>), value NULL.
- coa_gfa_max_m2 and coa_increment_sqm store that only where gfa_max_m2 is computed. Otherwise they carry the status of gfa_max_m2 (78:1257).
- The propagated status wins. arith ranks not_buildable first, then not_evaluated (evaluate-l3.mjs:66-71). A non-positive gfa becomes not_buildable on an envelope row (rows.js:415).
- Never a number, zero or a negative.
- The stored columns are status and reason without a prefix (rows.js:153-157). coa_form carries its word only in the reason. This is a recorded limit; it does not mean the form is unknown.
- The suite size rows READ NOTHING but the fact. The suite AOR is the split output suite_gfa_sqm, which is not a catalogue row (building-types.json split.outputs). Task-276 (CO.6) rewrites them.
- suite_coa_status stores not_evaluated:coa_factor_unfitted:suite. This is the single suite status (LC-60, 131:78). no_suite stays data only.
- The word rows (coa_form, coa_factor, coa_status, suite_coa_status) and the suite rows read only the facts.
- Task-276 and CO.6 replace these expressions in the same commit that fits u.
- The same line is repeated in the MB-120 prereg and in the Spec 78 note.
- Storage:
- Every row has value NULL with status and reason. A computed gfa_max_m2 gives not_evaluated with a reason, and an inherited not_buildable needs no reason. This satisfies 309:28 (value) and 309:41-42 (checks) with no schema change.

### 2.3 Switchboard
- +8 formula rows, appended at 200 to 207, state on, with the ruling field in the form at switchboard.json:74-76.

### 2.4 vocab.json
- layer3.not_applicable_reason = [no_coa_form, no_suite].
- Data only: M-341 (69a:486) names the words and the key. It is RULED, build OWED.
- No row emits them yet. The no_suite emission is homed on task-276 (an orchestrator line, see Orchestrator items).
- coa_factor_unfitted is already carried at vocab.json:473 (scenario_not_evaluated_reason). It is not added at field level, since nothing reads vocab.json:474.

### 2.5 Spec note (prior text kept), in Spec 78 only
- Spec 78: one dated note, a separate line after :1244. The lines at :1244 and the rear-suite row that spec-notes-1b.logic.test.ts:196-217 reads are not edited. The note records:
- RR-0697: the size row is coa_gfa_max_m2, the same quantity as coa_gfa_sqm. RR-0697 covers the five principal rows. The suite names suite_coa_gfa_sqm, suite_coa_increment_sqm and suite_coa_status are Spec 78's own (78:1203-1205).
- The kept names are quoted from 78:1198-1202 and :1244.
- The rows and facts are data. The facts' source text is "catalogue per-type map (task-188)", recorded beside the M-344 precedent (rows.js:357-360).
- The suite size rows read only the fact until CO.6.
- Task-276 and CO.6 replace the word-row and suite-row expressions in the same commit that fits u.
- 78:1251 and :1259 are stale against 131:78; the note records them and edits neither.
- M-341 stays build OWED. A 69a note is made by the card that emits the words.
- The display word for no_coa_form and no_suite is owed by whichever row first emits them.
- Spec 69a is not edited. A 69a note would move Spec 133: generate-bylaw-handbook.mjs:128 prints the dated-note count on each rule line, and M-341 carries none at 133:1264. If the lane finds a gate that requires a 69a note: STOP.
- Spec 133:
- It is unchanged, 0 bytes moved. It is at 139,949 against 140,000 (122_split_manifest.json:69).
- The generator reads the registers 69a and 131 and only checks that Spec 78 exists (generate-bylaw-handbook.mjs:136-147).
- Its --check runs as the last generator of D, after the Spec 78 edit. If it would move: STOP.

### 2.6 Word-row typing (seed-report-v2.mjs)
- The generator types a non-status row by its unit (seed-report-v2.mjs:75-76, :114, and rowType :127-130). So the ratio rows coa_form, coa_status and suite_coa_status would publish as number, against 78:1198 and :1202, which say text.
- Add a small named text-row list, read by both typeOfRow and rowType, holding those three ids.
- coa_factor stays payload only (PAYLOAD_ONLY, seed-report-v2.mjs:142).
- The :235-237 pending suite_coa_* entries stay as they are. The seed-report-v2 --check at B and at the end gate proves it; any move is a STOP.

## 3. Work guard (note (a))
- +24 stored rows on A0175's six types (5 × 3 + 3 × 3): 373 → 397. W3b: 397 × 5 = 1,985.
- Quote the header at launch (increment5-work-guard.logic.test.ts:8-9: "1,695 x 1.10 = 1,864.5, rounded up" to 1,870). If the rule is not × 1.10: STOP.
- No timing is read to set the bound, so a missing or stale timing record has no path in this card. By the operator's word (RR-0906, with RR-0904) the bound is re-set now, without a recorded 100-lot first-open timing; RR-0906 replaces RR-0902's parking of task-188.
- The re-pin, counts and not time (increment5-work-guard.logic.test.ts:3):
- bound = measured stored rows × runs × 1.10, rounded up to the next ten (the header form: 1,864.5 gave 1,870);
- 397 × 5 = 1,985, 1,985 × 1.10 = 2,183.5, so 2,190;
- measured text 1,985; room 205 row-runs (41 stored rows).
- The room is written in the header with the old and new bound and the derivation, in the MB-117 form (:12-13), and the re-pin comment at :20 records them too.
- The 100-lot first-open timing is owed to task-524 and is not done here: before reports are switched on it must be recorded, on the real route, on a head holding task-495, and be under 30 s (the derived figure below). RR-0707's 40-second rule stays named.
- What the lane writes at commit D in increment5-work-guard.logic.test.ts. A new header entry after :13, in the MB-117 form: MB-120 (task-188, named re-pin; RR-0906, with RR-0904) · measured text refreshed: 397 x 5 = 1,985 (+24: the eight CoA rows on A0175's six types); bound 1,870 -> 2,190 (1,985 x 1.10 = 2,183.5, rounded up to the next ten; 205 row-runs of room, which is 41 more stored rows on A0175's six types); counts, not time: set WITHOUT a recorded 100-lot first-open timing; that timing is owed to task-524 (it carries O3; task-496 never did), to be recorded on a head holding task-495 and under 30 s (derived: RR-0750 item 2's 35 s less 5 s) before reports are switched on; RR-0707's 40 s stays. The :20 line becomes W3 = { runs: 5, rows_times_runs: 2_190, measured: 1_985 }, and its comment starts with the short form, followed by the existing history: 397 stored rows (A0175, six types) x 5 runs after MB-120 (+24: the eight CoA rows; bound 1,870 -> 2,190 set without a recorded first-open timing, owed to task-524 before reports are switched on; RR-0906). Neither line claims a p95; the word measured is used only for stored-row counts. The MB-116 entry at :10-11 stays as history.
- If task-524's p95 is 30 s or more, the orchestrator reports it as a report-speed question against the 40 s line (RR-0707) before reports are switched on; this card does not wait for it.
- Decision, logged under the six-criteria rule and not asked (MORNING-DECISIONS.md:820, RR-0839): the 30 s figure is derived, not ruled. The check list ends at 35 s (RR-0750 item 2), less a 5 s margin. It is now the pass line of task-524's timing; the timing's place before reports are switched on is the operator's word (RR-0906, with RR-0904).

## 4. Data source and when it holds a value (trap 8)
- The facts are catalogue data, read at run time from layer3-catalogue.json through the rows.js by_type line. They never hold a number until task-276 replaces them, in the same commit that fits u.
- coa_gfa_max_m2 and coa_increment_sqm also read gfa_max_m2 of the same run. Where it is computed, they store not_evaluated:coa_factor_unfitted:<form>. Otherwise they store its status (§2.2).
- The other six rows always store not_evaluated:coa_factor_unfitted:<form>, value NULL. Nothing is derived at read.
- Until the dev recompute, stored records are out_of_date. That is a miss, never served (report-page.ts:40-50). The page text is unchanged. Lots compute live at open while the web is off (maxbld-web.ts:22).
- The stamps that move are catalogue and switchboard (project.ts:333-334), plus the shape and layer2 parts if they change. The 100-lot first-open timing (task-524, owed before reports are switched on) is the measure of the live compute with 24 more rows; this card does not measure it.
- The recompute owner is a line on task-504 or a new database card in its form, named at O1 (Not in scope).

## 5. Tests first (commit C red, then D green)
New test coa-mechanism.logic.test.ts (SPEC LINK Spec 78 P5.10a; 131 LC-60). Its fixture coa-rows.json is a hand key, never an engine run.
- K1, the hand key, per note (c). Each principal type × 5 rows and each garden type × 3 rows store status not_evaluated, reason coa_factor_unfitted:<own form>, value NULL.
- Never borrowed: a planted multiplex word on house_with_secondary_suite is red.
- For both coa_gfa_max_m2 and coa_increment_sqm there are three planted gfa_max_m2 cases: not_buildable, not_evaluated and computed. Each gives its exact stored status, value NULL, never 0, and coa_status stays unfitted.
- coa_form, coa_factor, coa_status and suite_coa_status never store status computed or a non-NULL value.
- K2 runs runAllRows on the real catalogue over golden-25. It covers at least one lot per principal type and one per garden type.
- It asserts status not_evaluated, the exact reason coa_factor_unfitted:<form>, and value NULL wherever gfa_max_m2 is computed.
- It lists the size-row status per lot and type.
- It includes at least one principal lot whose gfa_max_m2 is not_buildable. The lane names that lot from the golden-25 key at C.
- The garden key lines: suite_coa_status per garden type reads the suite word.
- L1 (INV-23, first half): no non-coa_ row expression in the real catalogue references a coa_* or suite_coa_* row, or either fact. A planted gfa_max_m2 copy reading coa_increment_sqm is red.
- L2 (INV-23, second half):
- coa_gfa_max_m2's expression is exactly gfa_max_m2 × coa_factor_u. A planted addon_main_gfa_m2 × coa_factor_u, or a literal, is red.
- suite_coa_gfa_sqm and suite_coa_increment_sqm reference only coa_unfitted_m2. This is a shape test only, stated as such: they read no AOR yet. A planted extra reference is red.
- L3 (the unfitted state; "applies" and any number unreachable):
- Every by_type value of both facts on the real catalogue is a {not_evaluated} object (the object-shape lock), and no row or revision reads lv(u_*).
- The three suite rows and the four word rows reference only the facts.
- A planted number for one type's coa_factor_u turns that size row computed: red.
- L3 is scoped to the unfitted state. Task-276 amends L3 in the same commit that fits u.
- R1 (reachability):
- Every row L1 to L3 check is one that runAllRows (rows.js) materialises for its types. A lock fed an id with no materialised row fails. Planted: delete one CoA row from the catalogue → red.
- R1 also checks that a caller-supplied coa_factor_u is ignored (the map overrides it), and that an unmapped type reads missing_input (planted: a type with no map entry, red).
- V1: layer3.not_applicable_reason equals [no_coa_form, no_suite] (a data lock).
- T1, the generated-type lock: in the generated catalogue-fields.json, coa_form, coa_status and suite_coa_status have type text.
- C also holds the §2.1 proof: the validator and arm L zero-excess on rows.js, the throwaway probe reverted, and the stub-fact ratio × m2 test.
- C is refused at K1, L1, L2, L3, R1, V1 and T1. Save red.out.
- Exact command, for C and again at D: npx vitest run src/tests/steps/compute_maxbld_scenarios/coa-mechanism.logic.test.ts. At C, red.out keeps the failing lines. At D, the PASS line to capture is "Test Files  1 passed (1)".

Re-pins (named; bases re-read at launch, STOP if different):

| file | value |
|---|---|
| layer3-catalogue.logic.test.ts:126 | rows 154 → 162 (154 + 8) |
| layer3-catalogue.logic.test.ts:129-131 (bands) | keep the i ≥ 150 band bounded to i < 154 (exactly house_with_secondary_suite); new band rows 154-158 = coa_form, coa_factor, coa_gfa_max_m2, coa_increment_sqm, coa_status on the three principal types; new band rows 159-161 = suite_coa_gfa_sqm, suite_coa_increment_sqm, suite_coa_status on the three garden types; each asserts exact ids, increment '6' and its own type list |
| layer3-catalogue.logic.test.ts:32 (three seed sha pins) | catalogue and switchboard re-computed; buildingTypes asserted unchanged |
| switchboard.logic.test.ts:41 and its title | 200 → 208; the 208 switchboard ids asserted by name |
| determinism.logic.test.ts:76-77 and its title | 373 → 397 (5 × 3 + 3 × 3 = 24) |
| customer-report-compute.logic.test.ts:315 | 419 → 443 (+24) |
| runner-plan.logic.test.ts:116, :143, :144 | 2 × 419 → 2 × 443 |
| runtime-loader.logic.test.ts:122 | 25 × 419 → 25 × 443 |
| increment5-work-guard.logic.test.ts:8-13, :20 | §3 (2,190, set without a recorded timing; timing owed to task-524) |

- Green by grep (any other red is a STOP):
- scenario-census (it reads permitted and the principal row only);
- golden-25;
- increment5-fitted-family;
- increment5-fitted-pitched P7 (appended rows);
- the D-3 scope guard;
- coa-tier.logic (untouched);
- src/tests/spec-notes-1b.logic.test.ts (the Spec 78 note is a separate line after :1244);
- src/tests/surfaces/new-row-zero-code.golden.test.ts (FE-24). The rows reach the page only when task-518, task-132 or task-135 declares them.
- Exact command at D: npx vitest run followed by the files of the table above and the green-by-grep list. PASS line: "Test Files  N passed (N)" with no failed.

## 6. Generated outputs
Each --write is followed by its --check. A non-zero exit restarts the sequence. One end gate runs all checks once more before the loop record.

| output | generator and exact command |
|---|---|
| bylaw-layer2-input.json | node scripts/generate-bylaw-layer2-input.mjs --write, then --check |
| maxbld-amendment-index.json | node scripts/analysis/phase3/generate-amendment-index.mjs --write, then --check |
| expected-172.json, expected-4d.json, MB-27L2-G-STOR.json | hand-edit of inputs.table_version only (the tree hash checked at coa-scorecard.mjs:558-574), every other byte equal, else STOP; then the --check commands |
| catalogue-fields.json, report-v2.decl.json | node scripts/surfaces/_schema/seed-report-v2.mjs --write, then --check (+8 fields; presentation and rulings byte-equal, else STOP) |
| schema md / json / types | node scripts/analysis/report-schema.mjs --write, then --check |
| web_landing.sample.json and the 104 goldens | npx tsx scripts/surfaces/report-capture.ts and npx tsx scripts/surfaces/report-page-capture.ts (the named writers), each then with --check; gated below |
| field inventory md / json | listed, expected unchanged: node scripts/analysis/report-fields.mjs --check only; non-zero is a STOP |
| maxbld-field-lineage.json | expected unchanged: node scripts/analysis/bylaw/generate-maxbld-lineage.mjs --check only; non-zero is a STOP |
| row-labels.json | listed, expected unchanged (an authored input; labels owed are not a finding) |
| 133_bylaw_handbook.md | node scripts/generate-bylaw-handbook.mjs --check only, 0 bytes, the last generator of D (§2.5) |
| loop record round-93 | loop-gate.mjs, written once, last |

- The table_version order (integration#3):
- catalogue, switchboard, vocab final;
- --write and --check of layer2-input and amendment-index;
- the hand re-bind of the three files;
- the --check commands.
- The coa-expected files match mcbylaws/protected-paths.json:38 (coa-expected/**). Their edit needs the owner's y. protected-paths.json has no entry naming docs/reports/storage-gates/MB-27L2-G-STOR.json at the head; the lane re-checks the list at launch.
- Declared fields:
- The eight rows are switched on, so they are declared fields now (136:121).
- They enter catalogue-fields.json as status planned (seed-report-v2.mjs:114), as detail rows. None is listed in row-presentation.json; the lists ship empty for them.
- The seed-report-v2 --check is the GEN-ROW-NO-LABEL run. Labels owed are not a finding.
- The end gate runs the report-field arm if the loop gate carries it.
- Golden gate (the two writers kept):
- Each golden and the landing sample moves by exactly one line, the scripts/surfaces/_schema/report-v2.decl.json fingerprint (the line that moved in commit 7441fe00f; e.g. entered.admin.json:3248, web_landing.sample.json:5822).
- Any other changed line is a STOP and a page change against acceptance #5.
- The lane checks this with git diff --stat and git diff on the fixture dirs and the sample before the --check runs.
- Witness chain only:
- rows.js and the catalogue are in the descriptor's fingerprint_inputs (descriptor :145-156) but not among task-507's four witness-fingerprinted files (task-507 card §4). So no witness recapture is owed.
- The goldens' decl-fingerprint line is a separate matter, covered by the golden gate above.
- The lane re-checks computeSourceFingerprint at launch. If a witness recapture is owed: STOP.

## 7. Commits
- O1, the orchestrator: the Description; the queue rows MB-120 and MF-123; the claims (round ids for the MF and MB preregs, and round-loop1-93 before launch); the recompute owner line (task-504 or a new database card); the dependency edits; plan review; then OPT (RR-0695).
- A: prereg-MF-123-1.json and MF-123.json, with the task file. `docs(135_mcfrontend_decisions_register): MF-123 prereg and panel record (task-188 commit A)`
- B: prereg-MB-120-1.json alone, with the task file.
- Its rules[] holds RULED rows only (R-KG).
- It carries the expected moves: K1, K2, the eight rows, the counts and the work bound 2,190, set without a recorded timing, with the 100-lot first-open timing owed to task-524 before reports are switched on. It also carries the line that task-276 and CO.6 replace the word-row and suite-row expressions in the same commit that fits u.
- The seed-report-v2 --check runs green here.
- `docs(69a_mcbylaw_register): MB-120 prereg 1, committed alone with the task file (task-188)`
- C: the red tests, the fixture and the §2.1 proof. Refused at K1, L1, L2, L3, R1, V1 and T1; red.out saved.
- D, in this order:
- catalogue (facts, rows) → switchboard → rows.js → vocab → seed-report-v2.mjs text-row list;
- the Spec 78 note → re-pins;
- the §6 generators in order;
- the lane writes a 5-10 item PASS or FAIL list against the actual diff (00_engineering_standards.md:288);
- the end gate (all --check once more, the green run);
- the Spec 133 --check, the last generator;
- the panel → the loop record, last.
- `feat(78_optimal_lot_configuration): MB-120 the CoA answer rows per option, not evaluated until the factor is fitted (task-188)`
- No M-n, LC-n, R-XX, INV-n or BOOT-1 token in any subject or trailer.
- The process lines of task-189 and task-190 (acceptance #1 to #8 of each) are covered here:
- #1 prereg committed alone: B.
- #2 failing tests in the plan: §5.
- #3 write_scope in the brief: O1.
- #4 plan panel with the lens set: O1 plan review.
- #5 fold validated by a grounder: O1 plan review and FOLD-CHECK.md.
- #6 red first, then green: C then D.
- #7 output panel record with the work: D panel and the output review.
- #8 McFrontend queue row first: O1 (MF-123) and A.
- Pushes are not this card's. They are the operator's and the push station's (Spec 137 §7.5).
- Then: the station suite (RR-0751), the output review, a separate grounder, close BUILT, fold.

## 8. Report-line table

| id | read by | binding card |
|---|---|---|
| coa_status, coa_gfa_max_m2, coa_increment_sqm on detached_house | o1, o2 "Can you build bigger?" | task-518 |
| the same on detached_houseplex and house_with_secondary_suite | o3, o4 | task-132 |
| suite_coa_* on the garden types | o5 | task-135 |
| coa_form, coa_factor | the See details lineage only (payload) | the same cards |
| renovation options o6 to o8 | none: renovation rows are task-191 | task-138 binds nothing from this card |

- All eight are detail rows; none is a headline row.
- The per-form display words are owned by task-518, task-132 and task-135. report-presentation.json status_text carries the bare key and the suite key only (:25, :28). It is not edited now.

## 9. Size (GUESS; task-130 ran +5 to +15%)
- Part 1, about 63,000: seeds 13,500; rows.js 1,500; seed-report-v2.mjs 1,000; vocab 800; test and fixture 38,000; Spec 78 note 8,000; labels 0 (listed only).
- Part 2, about 54,000: re-pins and pins 24,000; declaration group 12,000; version-only 5,000; preregs and panels 13,000.
- Total about 117,000. STOP at D over 160,000.

## 10. Carried from task-189 and task-190
- Carried:
- the per-form rows (never borrowed);
- the golden-25 key lines (K2), including the garden-type lines;
- the suite rows on the garden types, storing not_evaluated:coa_factor_unfitted:suite (§2.2).
- Their acceptance lines are the card's. Their process lines are covered by §7.
- Dropped, each to a named home:
- the suite AOR read and the no_suite emission: task-276 (CO.6; an orchestrator line on task-276);
- the page words: the section cards;
- Spec 78 :1251 and :1259 are stale against 131:78. They are not edited; the Spec 78 note records them.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: applies, §5: D moves every count once; a second engine card that moves the same counts may not run beside it (Dependencies); a moved base is a STOP.
2: applies, §6 and the Files line: every generated output with its writer and exact command; seed-report-v2.mjs itself is on the Files line.
3: applies, §7: ids MB-120 and MF-123 only; the token classes stated.
4: applies, §0: launch head after task-345 folds; every base and cited rule line re-read; no line cited in a running lane's file.
5: not applicable, this card adds catalogue rows only and no key to scripts/surfaces/_schema/report-page.json.
6: not applicable, this card adds and edits no client component file under any chk3 glob.
7: applies, §5 table and the green-by-grep list (spec-notes-1b, new-row-zero-code).
8: applies, §4.
9: applies, §6: the goldens and the landing sample are written by the two capture scripts under the one-line golden gate.
10: applies, the Files line is in the Description only.
11: applies, §7: round-93 is written once, last.
12: not applicable, this card changes no page layout at 375px, tablet or desktop width.
13: applies, the Description: page text unchanged ("Not yet available" on o4-o8 by RR-0762 D2; "not yet estimated" on o1-o3 is the page's current text); stored reason LC-60.
14: applies, §10 and Not in scope (OPT-LANE-ENGINE.md §4 and §6 items).

Acceptance:
- Eight new rows and two facts in the by-law catalogue.
- coa_form, coa_factor, coa_status and the three suite rows always store status not_evaluated, reason coa_factor_unfitted:<form>, value NULL.
- coa_gfa_max_m2 and coa_increment_sqm store that only where gfa_max_m2 is computed. Otherwise they carry the status of gfa_max_m2 (78:1257).
- Never a number, zero or a negative.
- The no-borrow, INV-23, unfitted-state (never computes), reachability and text-type locks each go red on their planted case and green on the build.
- Every count change is a named re-pin. The work bound becomes 2,190 by the header's derivation (397 × 5 = 1,985, × 1.10 = 2,183.5, rounded up to the next ten), set without a recorded timing (RR-0906, with RR-0904). The 100-lot first-open p95 is owed to task-524: it must be recorded on a head holding task-495 and be under 30 s (a derived figure) before reports are switched on; RR-0707's 40-second rule stays. No p95 is claimed here.
- Every generator --check is green. Spec 133 is unchanged.
- Nothing on the report page changes: each golden and the landing sample moves by the decl-fingerprint line only.

Questions: none (grounder ruling Dunlin-Rule-P188, note (i): the 30 s figure under MD:820 and RR-0839, now task-524's pass line; the bound set without a recorded timing by the operator's word RR-0906, with RR-0904, which replaces RR-0902's parking of task-188; Q-4 answered at 131:78; the rounding by the header form; Spec 133 choice (a); word-row typing by 78:1198 and :1202).

Plan review round 1: 73 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-188/GROUNDER-PLAN.md; triage docs/reports/reviews/task-188/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 HIGH folded Any other changed li
plan-compliance-agents-s5-1to3#2 MED folded Re-read each cited r
plan-compliance-agents-s5-1to3#4 MED folded Task-496's recompute
plan-compliance-bylaw-133-p1#2 MED folded The propagated statu
plan-compliance-bylaw-133-p1#3 MED folded Each golden and the
plan-compliance-bylaw-133-p1#5 MED folded no_suite stays data
plan-compliance-bylaw-133-p2#2 HIGH folded Spec 69a is not edit
plan-compliance-bylaw-133-p2#5 MED folded 397 × 5 = 1,985, 1,9
plan-compliance-bylaw-133-p3#1 HIGH folded the suite rows on th
plan-compliance-bylaw-133-p3#2 MED folded Where it is computed
plan-compliance-inc-1#1 HIGH folded Golden gate (the two
plan-compliance-inc-1#2 HIGH folded the suite AOR read a
plan-compliance-inc-1#3 MED folded The recompute owner
plan-compliance-ms-1#1 HIGH folded This is the single s
plan-compliance-ms-1#4 MED folded Quote the header at
plan-compliance-ms-1#5 MED folded - [ ] #8 Nothing on
plan-compliance-plan-protocol#3 MED folded At C, red.out keeps
plan-compliance-step-132#1 HIGH folded The generator reads
plan-compliance-step-132#3 HIGH folded (the line that moved
plan-compliance-step-132#4 MED folded The dev recompute. I
plan-compliance-step-132#5 MED folded - [ ] #3 coa_gfa_max
plan-compliance-surface-136#1 MED folded The eight rows are s
plan-engineering-eng-all#2 MED folded K2 runs runAllRows o
plan-error-paths#1 MED folded For both coa_gfa_max
plan-error-paths#2 MED folded It asserts status no
plan-error-paths#3 MED folded an unmapped type rea
plan-error-paths#5 MED folded No timing is read to
integration#1 HIGH folded It is unchanged, 0 b
integration#2 MED folded arm L counts each re
integration#3 MED folded hand-edit of inputs.
integration#4 MED folded arith ranks not_buil
integration#5 MED folded So the ratio rows co
reality-check#1 HIGH folded T1, the generated-ty
reality-check#2 HIGH folded coa_form, coa_factor
reality-check#3 MED folded The stored columns a
reality-check#4 MED folded A non-positive gfa b
reality-check#5 MED folded That is a miss and i
regression#1 HIGH folded The room is written
regression#2 HIGH folded It includes at least
regression#3 MED folded Spread order lets th
regression#4 MED folded keep the i ≥ 150 ban
regression#5 MED folded M-341 stays build OW
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-19 (BL-R7b, draft-20): self-fold resolved from the snapshot. sequence.json CO.2 entry reads 'Replaces SL-COA-LOCK' and the fold line 'FOLDED into CO.2 (coa: the lock is part of the mechanism build (red first))' is the fold of the lock item SL-COA-LOCK into CO.2; CO.2 is the target, not a folded task. CO.2 stays its own task (docs/reports/plan-import/raw/2026-11-19/sequence.json#CO.2; import report 2026-11-19-import-report.md:122).

DATED NOTE 2026-12-02 (board record by the orchestrator; RR-0667 DEFAULTS APPROVED, task-487 dated note on Joins): this card does NOT join task-487; it stays its own engine card with task-189. Until it lands the build-bigger field on the report shows Not yet available.

DATED NOTE 2026-12-02 (board record by the orchestrator): Q-COA and Q-COAN are RULED. RR-0696 item 7, operator, verbatim '7y': build the CoA answer rows now, each option showing Not yet evaluated until the CoA factor is fitted (~/Buildo-scratch/lanes-20261117/inc-plan/coa/SITTING.md:24 option (a)). RR-0697, verbatim '8. a 10 a': item 8 (a): the size row is coa_gfa_max_m2, the other four keep the Spec 78 names, and Spec 78 records the mapping to coa_gfa_sqm (SITTING.md:25 option (a)).

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Proceed with the big board optimization recommendation"; RR-0544 (larger cards)): this card is now the one card for the Committee of Adjustment answer per option (the rest of task-124 is named beside it). Joined into it: task-189, task-190 (each labelled dead). Source of the merge: ~/Buildo-scratch/lanes-20261202/OPT-LANE-ENGINE.md sections 4 and 6, from lines 241 and 324 (not yet plan reviewed). The planner reads the joined cards whole and carries their scope, acceptance lines and rulings; the Files line, the measured size and the conflict check against running lanes are set at the plan stage. No OPT label until the plan review passes (RR-0695).

DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-188-v2 posted. The operator asked for planning of the next queued cards (2026-12-07: "let's start planning for the next queued tasks in addition to TASK 345 ... We can only plan these tasks"). The planner's first hand-back was checked by a read-only grounder before anything went to the operator (RR-0359): it ruled all four of the planner's questions answered or dropped (RR-0694, RR-0864, RR-0867; Spec 137 rule 9 and RR-0696 item 4; LC-60; RR-0839) and found nine plan defects, all folded in v2; the module retirement and the grammar route are out (~/Buildo-scratch/lanes-20261207/mcengine188/grounder-planner-check.txt, grounder-work-guard.txt and planner-handback-v2.txt). Planning only: this card launches after task-345 folds (RR-0863).

DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-188-v3 posted, the fold of plan review round 1 (docs/reports/reviews/task-188/GROUNDER-PLAN.md). The plan grounder's fold check step 1 passed on conditions B1 to B8, all applied by the planner; no question for the operator. Posted on the operator's word of 2026-12-07 (RR-0894 list, 'Do all these tasks'). Next: the grounder's triage, the round record, the fold check on the posted text. Launch order unchanged: after task-345 folds unless the operator rules otherwise; the 100-lot timing check on dev with the operator present comes before the build.

DATED NOTE 2026-12-07 (board record by the orchestrator): the dependency edge to task-187 is removed; task-187 carries the dead label (RR-0852) and the plan's Dependencies text already says it is dropped. Flagged by the plan grounder Dunlin-Rule-P188 at the triage step as the orchestrator's edit.

2026-12-07 taken on the board at lane launch (lane mcengine188, worktree /Users/brettpreston_macmini/Buildo-wt-mcengine188, branch wf2/mcengine188), RR-0240

DATED NOTE 2026-12-07 evening (board record; RR-0904, operator, verbatim: "1"; RR-0906, operator, verbatim, confirming it: "1 was for task 188 - selecting option one"): task-188 proceeds now and raises the work bound 1,870 → 2,190 without the recorded 100-lot first-open figure. The timing becomes a check that must pass before reports are switched on; task-524 carries it, measured on the real route. RR-0906 replaces RR-0902's parking of task-188; the 40-second rule RR-0707 stands. The §3 gate and acceptance #6 of PLAN-188-v3 are set aside by this word (PLAN-188-v4). The grounder's note (a) at docs/reports/reviews/task-188/GROUNDER-PLAN.md:114 stays as history. Lane mcengine188 had built nothing. Next: a grounder re-read of the changed text and a re-stamp of GROUNDER-PLAN.md and FOLD-CHECK.md (RR-0359), then the lane merges this named board commit.

2026-12-07 lane mcengine188, session 2 (stage 2): board commit ec9039cf9 merged (28e059388, plan v4). Launch bases re-read at 28e059388 and equal to the plan: catalogue rows 154 (facts 27), switchboard 200, determinism 373, customer compute 419, runner-plan 2 x 419, runtime-loader 25 x 419, work guard W3 runs 5, bound 1,870, measured 1,865, W1 evaluated_per_lot 1,100 and runner_calls_per_lot 5,000, header :8-9 '1,695 x 1.10 = 1,864.5, rounded up'; the cited rule lines 131:78, 131:90, 78:1198-1205, :1244, :1246-1251, :1257, :1259, :1502 and 69a:486 read as the plan quotes them; every section 6 --check green at launch; coa-expected/** protected (mcbylaws/protected-paths.json:38), no entry names MB-27L2-G-STOR.json; the witness fingerprint reads the step, descriptor, notes and compute files only (witness-chain.mjs:170-181), so rows.js and the catalogue owe no recapture. Commit A: prereg-MF-123-1.json (round 256, claimed in ~/Buildo-scratch/ids/round-256) and docs/reports/panels/MF-123.json.

2026-12-07 commit B: prereg-MB-120-1.json (round 257, claimed in ~/Buildo-scratch/ids/round-257), increment 1 (the revert-round increment, as prereg-MB-119-2.json), rules M-65, LC-60 and M-341 (RULED register rows only; the Spec 78 invariant 23 is carried by the rows, the card and the tests, not as a rules token: not a register row, the prereg-MB-117-2.json lesson). Every CoA total copied by script from prereg-MB-119-2.json. It carries the expected moves (K1, K2, the eight rows, the counts, the work bound 2,190 set without a recorded timing, the timing owed to task-524 before reports are switched on) and the line that task-276 and CO.6 replace the word-row and suite-row expressions in the same commit that fits u. Deviation recorded for the output grounder (plan section 5 K2, prior plan text kept): no golden-25 principal line has a not_buildable gfa_max_m2 (an engine probe over the 25 lots and three principal types: 72 computed, 3 not_evaluated on A0166 unlimited_in_arithmetic; expected.jsonl holds no not_buildable), so the K2 not_buildable line is A0175 with its frontage planted at 3 m, which the engine turns not_buildable on all three principal types; A0166 is the K2 not_evaluated line.

2026-12-07 commit C (red attempt): the new test coa-mechanism.logic.test.ts (K1, K2, L1, L2, L3, R1, V1, T1, the catalogue checks and the stub product) and its hand key src/tests/fixtures/layer3/increment-6/coa-rows.json, staged alone with the task file before any seed or code edit; the section 2.1 proof was run first as a throwaway: the build files staged and the McBylaws gate run with --staged gave no arm L verdict on rows.js (zero excess) and failed only on the loop record not yet written; validateCatalogue on the edited seeds returned [] (lane folder probe/armL-staged.out); the files were then restored from HEAD by git show for the red attempt.

2026-12-07 STOP at commit D (lane mcengine188, stage 2; prior plan text kept): the red attempt C was refused by the related run, 14 failed and 2 passed of 16 (the L1 no-read lock and one more are green on the parent by design; their plants are red) (lane folder red.out). D was then built in the worktree (catalogue facts and rows, switchboard, rows.js line, vocab, the seed-report-v2 text-row list, the Spec 78 note, every re-pin, the Layer 2 input and amendment index at table_version edc07d995c8a, the three hand re-binds, seed-report-v2 --write and --check green, both captures with each golden and the landing sample moving by the decl-fingerprint line only). It is NOT committed: node scripts/analysis/report-schema.mjs --check exits 1 with RS-1 FAIL (3): scenarios.cards[].coa_form, coa_status and suite_coa_status 'type text ≠ number (row ... has unit ratio)'. RS-1 (scripts/analysis/report-schema.mjs:195) requires every catalogue-bound field whose row has a unit to be typed number, so plan section 2.6 (the word rows typed text, lock T1) cannot pass it; report-schema.mjs runs in .husky/pre-commit, so D would be refused, and report-schema.mjs is not on the Files line. A ruling is owed (plan section 2.1 form: no other route without one); options in the lane REPORT.md.

DATED NOTE 2026-12-07 (lane mcengine188, task-188 commit D; deviation, plan 2.6 and T1 unchanged): RS-1 at report-schema.mjs:195 refused type text for rows with a unit, which would refuse commit D at the .husky/pre-commit report-schema --check (RS-1 FAIL 3: coa_form, coa_status, suite_coa_status). The rule is an implementation shortcut from adb8b332e (MB-10), not from a spec or ruling, and Spec 78:1198 and :1202 type these rows text. Smallest change: RS-1 skips the number check for ids in one shared text-row list, report-v2-seed/text-rows.json, read by both seed-report-v2.mjs and report-schema.mjs; the unit check at :196 is unchanged. These files join the Files line by dated note on the task-500 precedent: report-schema.mjs, src/tests/report-schema.logic.test.ts, scripts/surfaces/_schema/report-v2-seed/text-rows.json. Route ruled by a separate grounder (lane folder grounder-rs1-block.txt.last: route (a) compliant, route (b) rejected, no operator question). The seed's inputs_sha256_16 now also hashes text-rows.json (the same list as every other seed input), so the decl provenance line and the one fingerprint line of each golden move as before: numstat of the 104 goldens and the landing sample unchanged (one line each). Two RS-1 cases in report-schema.logic.test.ts: the listed row coa_form typed text passes and FAILs once off the list; the unlisted gfa_flat_m2 typed text FAILs.

DATED NOTE 2026-12-07 (lane mcengine188, task-188 commit D; deviation, plan section 6 'field inventory md / json: expected unchanged' not met in the letter; no content moves): node scripts/analysis/report-fields.mjs --check exited 1 (report-fields DRIFT, both inventory files) after the planned vocab edit (section 2.4, layer3.not_applicable_reason). The inventory stamps the sha of scripts/seeds/bylaw/vocab.json (report-fields.mjs:94 reads it; the sha is a listed input of the inventory). --write changes exactly one line in each file, that sha, 4963665b3644145a -> b4ec1e907197f848, and no field row moves (diff: lane folder s3/report-fields-write.diff; the stage-4 run equals it, s4-report-fields.diff). The plan's own sibling cards run this inventory as a writer-then-check output because it pins input shas (task-507 section 9, task-130 section 9). The report-fields.mjs --write was run, then --check green (report-only RF-4, RF-7, RF-9 as at HEAD). The two inventory files were already on the Files line, so no Files-line change. Same treatment as task-500's decl provenance-hash deviation (lane-level, dated note, accepted by the output grounder), and as the RS-1 note above. Ruled by a separate read-only grounder 2026-12-07 (lane folder grounder-inventory-block.txt.last); no operator question (RR-0839). End gate after it: lineage, layer2-input, amendment-index, seed-report-v2, report-schema (RS-0 to RS-11 PASS), both captures, report-fields and the Spec 133 handbook --check all exit 0; each of the 104 goldens and the landing sample moves by one line (lane folder s4-endgate.out).

2026-12-07 commit C (red evidence, stage 3 re-run after the RS-1 change): the test, the fixture, report-schema.logic.test.ts and the task file staged alone, build files at HEAD; the related run refused it: Test Files 2 failed, Tests 15 failed | 34 passed (the 14 coa-mechanism locks red as at stage 2, plus the RS-1 listed-row case; the unlisted-row case passes at HEAD as a regression lock) (lane folder red3.out). Per plan section 7, C is the refused attempt with red.out kept; the tests land in D.

2026-12-07 commit D, PASS or FAIL against the staged diff (plan section 7; 00_engineering_standards.md:288), before the green run:
1. PASS: catalogue 154 -> 162 rows (rows 154-158 the five principal rows, 159-161 the three suite rows, increment 6) and facts 27 -> 29 (coa_factor_u ratio, coa_unfitted_m2 m2), each by_type holding {not_evaluated: coa_factor_unfitted:<form>} with the words single, multiplex, single_suite and suite.
2. PASS: switchboard 200 -> 208, the eight formula switches appended, state on.
3. PASS: rows.js gains one line beside the M-344 injection, property access only, no string or number literal, no typeof, no CoA word.
4. PASS: vocab.json gains layer3.not_applicable_reason [no_coa_form, no_suite], data only.
5. PASS: the three word rows are typed text through one list, report-v2-seed/text-rows.json, read by seed-report-v2.mjs and report-schema.mjs (RS-1 skips the number check only for listed ids; the unit check unchanged).
6. PASS: Spec 78 gains one dated note after :1244, prior text kept; Spec 69a and Spec 133 untouched (handbook --check up to date).
7. PASS: named re-pins only: catalogue 162 and bands, the two seed sha pins, switchboard 208, determinism 397, customer compute 443, runner-plan 2 x 443, runtime-loader 25 x 443, work guard 2,190 with measured 1,985 (W1 evaluated_per_lot 1,100 and runner_calls_per_lot 5,000 unchanged).
8. PASS: generated outputs regenerated by their writers and green on --check (end gate, lane folder s4-endgate.out); the three table_version hand re-binds at edc07d995c8a.
9. PASS: page unchanged: each of the 104 goldens and the landing sample moves by one line, the decl fingerprint.
10. PASS: no migration, no grammar change, building-types.json and literal-allow.json untouched; panel record docs/reports/panels/MB-120.json.

2026-12-07 STOP at commit D (lane mcengine188, stage 4; prior plan text kept): with every build file, the inventory regeneration, the MB-120 panel record and loop record round-93 staged, the commit attempt was refused by the pre-commit related run: Test Files 2 failed | 211 passed | 2 skipped (215); Tests 3 failed | 3820 passed | 16 skipped (lane folder green.out, the refused attempt). (1) src/tests/steps/compute_maxbld_scenarios/increment5-split-speed.logic.test.ts:150, W6 'the catalogue geometry inputs and facts are read once': expected { geometry_inputs: 1, facts: 1 }, received facts: 37 (MB-114, task-82, 92f89d5da): the planned rows.js line reads seeds.catalogue.facts once per row inside l3Env, while the runner's shared static env already holds every fact once (staticEnv factDecls, rows.js:303-304). (2) src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts:71 and :75: detached_house rows expected 65, received 70 (+5, the five principal CoA rows), a count pin re-pinned by name in MB-113 and MB-116 that plan section 5 does not list. Neither file is on the Files line. Plan section 2.1 says a refusal is a STOP with no other route without a ruling, and section 5 says any other red is a STOP. Nothing committed; a ruling is owed (lane REPORT.md).

DATED NOTE 2026-12-07 (lane mcengine188, task-188 commit D, stage 4; deviation, plan 2.1 and section 5 design unchanged, no amendment): the pre-commit related run refused D with 3 failures in 2 files. (1) increment5-split-speed.logic.test.ts:150, W6 (MB-114, 92f89d5da; RR-0707's 40 s): the rows.js line in l3Env read seeds.catalogue.facts once per row (facts: 37, expected 1). The line now reads Object.values(fixed.factDecls), the runner's shared static env built once (rows.js:303-304, staticEnv); it holds the same fact objects, 29 facts and no duplicate id, in list order (lane probe: Object.keys of the map equals the list order), so behaviour is identical and W6 is not loosened. The plan quotes no line text and its 2.1 bullets (property access only, no literal, uses isObject and has, by_type, map overrides, missing_input) still hold. Arm L zero-excess (scanScope on rows.js: no verdict; baseline 68 strings), validateCatalogue [] and the golden gate (105 files, each numstat 1/1) and the end gate set (lineage, layer2-input, amendment-index, seed-report-v2, report-schema RS-0..RS-11, both captures, report-fields, Spec 133) were re-proved (lane folder files s5/). (2) increment3-building-type.logic.test.ts:71 and :75: 65 -> 70, named re-pin (+5 CoA rows on detached_house: coa_form, coa_factor, coa_gfa_max_m2, coa_increment_sqm, coa_status), as MB-113 (9d25bbe05) and MB-116 (2230db3cb) re-pinned it; plan section 5's re-pin table did not list it (trap 7 miss). src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts joins the Files line by this note (task-500 precedent; task-518 GROUNDER-r1b deviation 2). increment5-split-speed.logic.test.ts is unchanged and not on the Files line. Ruled by a separate read-only grounder 2026-12-07; no operator question (RR-0839). Sweep of the other count pins the grounder named (increment3-units-branches :264 counts golden lots; increment5-fitted-suite :165 counts building-type split outputs; retired-rows :63 and seed-p5-9-p5-12 :52 count retired names and logic variables; the materializeParcels/buildParcelRows callers hold no per-type row-count pin): none counts catalogue rows, so no other re-pin. Correction to the grounder's suggested text: the catalogue holds 29 facts, not 61.

DATED NOTE 2026-12-07 (lane mcengine188, task-188 commit D, stage 6; no plan change): src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts (the 65 -> 70 count pin of the stage-4 note) is now declared on the Files line itself. The stage-4 note alone did not do it: check-task-files reads the card's Files: line, not its notes, and refused commit D naming this path. One path appended, by the backlog CLI, in the stage-3 form used for the RS-1 paths.

2026-12-07 lane mcengine188: STATION PASS on da969d998 (~/Buildo-scratch/push-station/pass/da969d998eb7c7fc1b3608e3fd81e597bccb624e.pass). Output review round 1: the code-review lens on the whole range (check-lane-close --review-diff task-188, 36 files, 131,074 characters) cut by lens-input into two parts, context context-r2.md (made from the merged card; the earlier untracked r2 built from the old card was never committed and was moved out of the worktree). The reviewers see the four lane-level deviations through the Implementation Notes section: the RS-1 text-row list, the inventory stamp, the W6 line in rows.js, and the increment3 count pin with its Files line entry. 11 findings (MED 3, LOW 6, NIT 2) listed in docs/reports/lanes/2026-12-07/mcengine188/FINDINGS.md; none triaged or folded; grounder owed.

DATED NOTE 2026-12-07 (lane mcengine188, task-188 output review round 1 fix, stage 7; no plan change): the separate output grounder Sonnet-Rule-O188 confirmed out-code-review-p2#2 (MED) with fold fix, test only. coa-mechanism.logic.test.ts:128 now reads the engine reason on every planted-gfa case, the not_buildable plant included (it was forced to null). The other six confirmed ids are piled. Test only: round 1 stands with no round 2 once the station pass on the fix commit is committed as STATION.pass.

2026-12-07 dated note (lane mcengine188, the close): GROUNDER.md is the third issue of the separate grounder's round 1 file (Sonnet-Rule-O188, cites at 7c06c6c97, bare Grounder header; sha256 03712a54737e), committed unedited in b5fd54eac with TRIAGE.md and STATION.pass. Acceptance 6 is ticked on what this card owns (the named re-pins and the work bound 2,190); no p95 is claimed, and the 100-lot first-open timing stays owed to task-524 (RR-0906). The dev recompute is not run here (no DB in this lane; Not in scope).

Dated note 2026-12-09 (orchestrator; RR-1018, RR-1023; Sonnet-Rule-P191 regression#4): the hand-off at :112 and :455 (renovation CoA rows to task-191) is re-pointed: task-191 builds no CoA row; the renovation CoA row is carried by task-276. Nothing on this card changes.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Landed on wf2/mcengine188 (after the board merge 28e059388 of ec9039cf9): 5d95ed2b2 A (MF-123 prereg and panel record); 1ef17af2d B (MB-120 prereg 1); da969d998 D (the build: eight catalogue rows and two facts, the rows.js fact line, the text rows of the seed, the locks, the named re-pins with the work bound 2,190, the regenerated outputs; C red evidence in the lane's red3.out); 53d5ce707 output review round 1 records (code-review lens, two parts, 11 findings); 7c06c6c97 the test-only fix of out-code-review-p2#2 (coa-mechanism.logic.test.ts:128); b5fd54eac STATION.pass of 7c06c6c97, GROUNDER.md and TRIAGE.md. Every commit through the real hooks (GATE OK, POLICY CHECKS OK). Station PASS on da969d998 and on 7c06c6c97; only records changed after it. Nine generator --check runs green at 7c06c6c97; Spec 133 unchanged. Grounder Sonnet-Rule-O188 (separate): 7 CONFIRMED, 4 REJECTED, the five deviations accepted; outcomes check: 7 ids, clean. Review round 2 skipped: test-only fix with a later station pass (08_agents.md:366). Acceptance 1 to 8 ticked; acceptance 6 claims no p95: the 100-lot first-open timing is owed to task-524 before reports are switched on (RR-0906, with RR-0904; RR-0707 stands). DoD 1 plan section 1; 2 and 3 the red file and hook tails; 4 station PASS; 5 dated rulings in the notes; 7 these shas. OPEN: DoD 9 (the card names no principles line); the dev recompute (task-504 line or a new database card, no DB in this lane); DoD 6 (the MB-120 and MF-123 queue rows) left to the orchestrator on the board. Not folded.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 6 pile; grounder docs/reports/lanes/2026-12-07/mcengine188/GROUNDER.md; triage docs/reports/lanes/2026-12-07/mcengine188/TRIAGE.md
out-code-review-p2#2 MED fixed 7c06c6c
<!-- SECTION:FINAL_SUMMARY:END -->
