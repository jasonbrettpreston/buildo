---
id: TASK-495
title: >-
  McEngine card B: the pitched fitted house for Options 1, 3 and 4, built on the
  shared fitted family
status: LATER
assignee: []
created_date: '2026-12-03T14:51:00Z'
updated_date: '2026-12-04T12:44:00Z'
labels:
  - McBylaws
  - LANE-ENGINE
  - R02
milestone: m-3
dependencies:
  - TASK-494
priority: high
type: build
ordinal: 1990
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: a fitted house for the pitched roof. Option 1 (detached house, pitched roof) gets real From above and From the side figures to replace Not yet available once the page card binds them (task-503). Options 3 and 4 get fitted figures from the same roof as their headline size when the pitched form leads. Built as pitched members of the shared fitted family (card A, MB-115), so nothing is re-derived.

type: build

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-115-1.json, docs/reports/panels/MF-115.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-116-1.json, docs/reports/panels/MB-116.json, scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/switchboard.json, scripts/surfaces/_schema/report-v2-seed/row-labels.json, docs/specs/01-pipeline/78_optimal_lot_configuration.md, docs/specs/01-pipeline/69a_mcbylaw_register.md, docs/specs/01-pipeline/133_bylaw_handbook.md, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-pitched.logic.test.ts, src/tests/fixtures/layer3/increment-5/fitted-pitched.json, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/determinism.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/bylaw-switchboard-confidence.logic.test.ts, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/reports/loop-records/1/round-89.json, src/tests/fixtures/report-page/entered_used.admin.json, src/tests/fixtures/report-page/entered_used.mobile.json, src/tests/fixtures/report-page/entered_used.pdf.json, src/tests/fixtures/report-page/entered_used.web.json, src/tests/fixtures/report-page/entered.admin.json, src/tests/fixtures/report-page/entered.mobile.json, src/tests/fixtures/report-page/entered.pdf.json, src/tests/fixtures/report-page/entered.web.json, src/tests/fixtures/report-page/entry_off.admin.json, src/tests/fixtures/report-page/entry_off.mobile.json, src/tests/fixtures/report-page/entry_off.pdf.json, src/tests/fixtures/report-page/entry_off.web.json, src/tests/fixtures/report-page/lot_view_drawn.admin.json, src/tests/fixtures/report-page/lot_view_drawn.mobile.json, src/tests/fixtures/report-page/lot_view_drawn.pdf.json, src/tests/fixtures/report-page/lot_view_drawn.web.json, src/tests/fixtures/report-page/lot_view_edges.admin.json, src/tests/fixtures/report-page/lot_view_edges.mobile.json, src/tests/fixtures/report-page/lot_view_edges.pdf.json, src/tests/fixtures/report-page/lot_view_edges.web.json, src/tests/fixtures/report-page/lot_view_shape.admin.json, src/tests/fixtures/report-page/lot_view_shape.mobile.json, src/tests/fixtures/report-page/lot_view_shape.pdf.json, src/tests/fixtures/report-page/lot_view_shape.web.json, src/tests/fixtures/report-page/lot_view_unevaluated.admin.json, src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json, src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json, src/tests/fixtures/report-page/lot_view_unevaluated.web.json, src/tests/fixtures/report-page/v21.admin.json, src/tests/fixtures/report-page/v21.mobile.json, src/tests/fixtures/report-page/v21.pdf.json, src/tests/fixtures/report-page/v21.web.json, src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json, src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_absent.web.json, src/tests/fixtures/surfaces/report/ad_slot_present.admin.json, src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_present.web.json, src/tests/fixtures/surfaces/report/at_least.admin.json, src/tests/fixtures/surfaces/report/at_least.mobile.json, src/tests/fixtures/surfaces/report/at_least.pdf.json, src/tests/fixtures/surfaces/report/at_least.web.json, src/tests/fixtures/surfaces/report/error.admin.json, src/tests/fixtures/surfaces/report/error.mobile.json, src/tests/fixtures/surfaces/report/error.pdf.json, src/tests/fixtures/surfaces/report/error.web.json, src/tests/fixtures/surfaces/report/images_empty.admin.json, src/tests/fixtures/surfaces/report/images_empty.mobile.json, src/tests/fixtures/surfaces/report/images_empty.pdf.json, src/tests/fixtures/surfaces/report/images_empty.web.json, src/tests/fixtures/surfaces/report/images_present.admin.json, src/tests/fixtures/surfaces/report/images_present.mobile.json, src/tests/fixtures/surfaces/report/images_present.pdf.json, src/tests/fixtures/surfaces/report/images_present.web.json, src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json, src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json, src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json, src/tests/fixtures/surfaces/report/loading_checked_gated.web.json, src/tests/fixtures/surfaces/report/loading_checked.admin.json, src/tests/fixtures/surfaces/report/loading_checked.mobile.json, src/tests/fixtures/surfaces/report/loading_checked.pdf.json, src/tests/fixtures/surfaces/report/loading_checked.web.json, src/tests/fixtures/surfaces/report/loading.admin.json, src/tests/fixtures/surfaces/report/loading.mobile.json, src/tests/fixtures/surfaces/report/loading.pdf.json, src/tests/fixtures/surfaces/report/loading.web.json, src/tests/fixtures/surfaces/report/miss.admin.json, src/tests/fixtures/surfaces/report/miss.mobile.json, src/tests/fixtures/surfaces/report/miss.pdf.json, src/tests/fixtures/surfaces/report/miss.web.json, src/tests/fixtures/surfaces/report/not_buildable.admin.json, src/tests/fixtures/surfaces/report/not_buildable.mobile.json, src/tests/fixtures/surfaces/report/not_buildable.pdf.json, src/tests/fixtures/surfaces/report/not_buildable.web.json, src/tests/fixtures/surfaces/report/not_evaluated.admin.json, src/tests/fixtures/surfaces/report/not_evaluated.mobile.json, src/tests/fixtures/surfaces/report/not_evaluated.pdf.json, src/tests/fixtures/surfaces/report/not_evaluated.web.json, src/tests/fixtures/surfaces/report/not_modelled.admin.json, src/tests/fixtures/surfaces/report/not_modelled.mobile.json, src/tests/fixtures/surfaces/report/not_modelled.pdf.json, src/tests/fixtures/surfaces/report/not_modelled.web.json, src/tests/fixtures/surfaces/report/not_permitted.admin.json, src/tests/fixtures/surfaces/report/not_permitted.mobile.json, src/tests/fixtures/surfaces/report/not_permitted.pdf.json, src/tests/fixtures/surfaces/report/not_permitted.web.json, src/tests/fixtures/surfaces/report/permitted.admin.json, src/tests/fixtures/surfaces/report/permitted.mobile.json, src/tests/fixtures/surfaces/report/permitted.pdf.json, src/tests/fixtures/surfaces/report/permitted.web.json, src/tests/fixtures/surfaces/report/variant_flat.admin.json, src/tests/fixtures/surfaces/report/variant_flat.mobile.json, src/tests/fixtures/surfaces/report/variant_flat.pdf.json, src/tests/fixtures/surfaces/report/variant_flat.web.json, src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_a.web.json, src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_b.web.json

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0707 (:3643) "I do approve it - but let's look forward we need a fitted house for all the options and we still need the report to be calculated within 40 seconds. ..."
- RR-0708 (:3648) "yes to all.  Ensure TASK A/CARD A - go to the right lane as a high priority as well as TASK B - ensure the right high prioirty and the standard protocl for McLane is followed and the calculations are accurate and properly correspeond with the optin - Reality check will be key but also a double check on which report line is reading it.  As per the error.  We are lmiting new Tasks but these two are approved and do not ride n other Cards - ensure to use the study as well with the plan".
  - The three readings he ruled yes (:3650-3651): (1) a smaller pitched house keeps its stored roof slope and lowers its peak; (2) at the fitted footprint the attic is counted by the same By-law 569-2013 10.5.40.40(1) rows as today, and storeys show as wall storeys plus the attic when it counts; (3) on lots with no floor-area limit the maximum pitched shape is itself the fitted house.
  - These amend FD-2 (a) and condition C7 of 2026-11-12 ("pitched keeps its shape, so there is no pitched fitted row"; Spec 78:1226, :1230).
- RR-0730 (:3761) "yes to all" (Option 1's two views read Not yet available in full until the next engine card).

Study and validation the plan uses: ~/Buildo-scratch/lanes-20261203/fitted-all/STUDY.md (sections A, B, C and E, card B) and ~/Buildo-scratch/lanes-20261203/pitched-fit/VALIDATION.md. Plan: ~/Buildo-scratch/lanes-20261203/plans/PLAN-495-v1.md.

Scope:
1. Pitched members of the fitted family on the three principal types, tagged for the pitched run, reading the pitched floor area, declared in fitted_family.pitched (five own closed forms under ruling 1, two copies).
2. Two per-run input rows: the upper plate (flat: setback_plate_m2; pitched: attic_plate_m2, the attic floor) and the roof allowance (flat: the parapet; pitched: roof_allowance_pitched_m, the roof rise to the peak at the kept slope).
3. The attic recounted at the fitted footprint (attic_counted_fit_m2), the total storeys with the attic, and the height to the peak.
4. Uncapped lots: the maximum shape is the fitted house, under ruling (3); locked, no extra row.
5. Two switchboard reading rows with confidence and evidence; McProof answer-key lines on the golden lots; labels; one refuse word (fitted_attic_test_changes) and the audit entries.
6. Spec 78 and Spec 69a dated notes amending FD-2 (a) and C7, quoting the rulings verbatim (Spec 133 regenerated).
7. The family lock and the report-line locks of card A extended to the pitched members (R2 by roof_form; R5 same roof for Options 3 and 4). The work-count guard holds unchanged (369 × 5 = 1,845 ≤ 1,870).
8. The card A findings in test files this card edits (plan section 11).

Two checks the operator named (RR-0708), carried by the plan and by both review stages:
- Reality check: each pitched figure is a buildable pitched house on real golden lots (wall storeys times footprint plus counted attic equals the pitched floor area; the peak within the height limit; the main walls within their limit), compared with the Option 2 figures and the pitched run's own stored rows.
- Report-line check: a table naming, for each new row, exactly which report option and line reads it, and for Options 3 and 4 that the headline and the fitted rows come from the same roof on every lot.

Not in scope: the report page bindings (task-503 binds Option 1 after the dev re-run; tasks 132 and 133 hold Options 3 and 4); Option 5's pitched copy at the split's choice (an open question of the plan); the laneway suite, the six-unit houseplex, renovation; any engine code change; any migration; the dev re-run itself (rehearsal, then the operator's typed GO).

Depends on: card A (task-494, BUILT, folded 0ec47667e).

Queue row: MB-116 (claimed in ~/Buildo-scratch/ids; the orchestrator writes the row on the board before launch). McFrontend id: MF-115.

Size: measured in the plan at about 155,000 characters raw and 163,000 to 173,000 after card A's calibration, against about 80,000 per review part and two parts at most. The lane stops at commit D if the measured review range is over 160,000 without a ruling. Where to cut: a size ruling for this card, else an exempt ruling for the generated reference files; never inside a file, no phases.

Ruled on the plan questions, 2026-12-03 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0740, operator, verbatim: "1. raise the size 2. yes 3. i dont understand" (1 = this card's size limit is raised if its build measures over 160,000; 2 = Option 5's pitched copy is its own later card); RR-0741, operator, verbatim: "a now and c later" (lots whose ridge runs the other way read not available and are counted now; the second roof direction is worked out on a later card). Still open for the operator, the plan built on its recommendation meanwhile: Q1, Q3, Q4, Q7 to Q10 of the plan, section 17.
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

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Planner: read-only planner (not the lane, not the grounder)
Plan id: PLAN-495-v1

# Card B (task-495, MB-116): the pitched fitted house for Options 1, 3 and 4, built on the shared fitted family

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

What I ran: git reads, grep, `node scripts/analysis/rule-lists.mjs resolve` (read-only), and in-memory `node -e` runs of rows.js, split.js, catalogue.js, two-structure.js and the Layer 2 pure core over committed seeds and the golden-25 fixtures (the golden25-harness.ts form). Proposed rows were added to an in-memory copy of the catalogue only. No test runner, hook, generator, database, Python or env file.

## 0. Head, what card A landed, corrections to the raw draft

Head: /Users/brettpreston_macmini/Buildo-wt-board, wf2/board.
- Planned on 3f473fbe6. The board moved during the read to 7d3836d13.
- `git diff --stat 3f473fbe6..7d3836d13` touches only the task-142 and task-143 card files, so every cite reads the same at both heads.
- Card A is folded (merge 0ec47667e; build 04fd3c6e1).
- No running lane changes a cited file: wf2/mcreport497, mcweb474, mcengine494 and mctool493 are all ancestors of HEAD, and none touches a Files-line path.

What card A landed, read at this head:
- fitted_family at layer3-catalogue.json:221: base, rows (7), outside, copies[garden_suite_main], totals.
- Catalogue rows: 140. Flat family rows at :278-283 and :351-353; Option 5 copies at :354-362.
- audit_counts :139-147 (addon_fitted_storeys_above_max is kind expected, "until card B"). refuse_reasons :136.
- The family lock is increment5-fitted-family.logic.test.ts:
  - F1 :131-136.
  - familyViolations :23-68. Every copy maps all seven base rows (:32-33). Any undeclared `_fit` row goes red (:66).
  - R1-R4 :80-120. R2 reads the first design_option value (:105).

Counts at this head:
- catalogue 140 (layer3-catalogue.logic.test.ts:119; index branches :122, :125)
- switchboard 183 (switchboard.logic.test.ts:41)
- stored rows 339 (determinism.logic.test.ts:76-77)
- CORE_ROWS 385 (customer-report-compute.logic.test.ts:293); runner-plan 2×385 (:116, :143, :144); runtime-loader 25×385 (:122)
- detached_house 55 (increment3-building-type.logic.test.ts:71, :75)
- reading rows READINGS.length + 20 (bylaw-switchboard-confidence.logic.test.ts:109)
- W3 bound 1,870, measured 1,695 (increment5-work-guard.logic.test.ts:17)
- declared split outputs 14 (increment5-fitted-suite.logic.test.ts:165)

Corrections to the raw draft (mcfitb/PLAN-495-v1.raw.md):
1. Catalogue cites move by +5: storeys_fit :273→:278; attic_counted_floor_a_m2 :240→:245; half_span_a_m :234→:239; roof_pitch_a :235→:240; gfa_pitched_a_m2 :244→:249; roof_assembly_depth_b_m :251→:256; height_fit_m :277→:282.
2. The switchboard is 183 at this head, not 182, so 183→195 here.
3. The draft missed bylaw-switchboard-confidence.logic.test.ts:109 (+20→+22). It is an oracle path: card A's build was refused by the loop gate ("oracle_moved_with_code", "oracle_door_prereg_missing") until prereg 2 carried door entries (prereg-MB-115-2.json:129-147). Here they go in prereg 1.
4. The draft missed that the 69a note moves docs/specs/01-pipeline/133_bylaw_handbook.md.
   - Dated notes fold into their row (bylaw-register.mjs:5), and the handbook prints " · +N dated note" (generate-bylaw-handbook.mjs:128).
   - m.520 at Spec 133:1653-1654 gains "+1 dated note".
   - The rule map carries no note count (bylaw-rule-map.json:7640-7648), so it does not move.
5. The prereg increment is "1" (the R-LZ revert round), not "5". This was card A's lane error; the gate words are checked at loop-increment.mjs:38-44.
6. Card A §14 ("pure whole-token copies"; "one output set refuses on every lot") is wrong for a correct pitched house (§2).
7. Option 5's pitched copy is not on this card (Q5): STUDY.md:130 card B covers o1 and o3/o4 only, and the Description does not name Option 5 (R-IZ 124a:992).
8. "medium-low" is on the closed confidence list (bylaw-switchboard-confidence.logic.test.ts:25).

## 1. Rules quoted first

MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md

- RR-0707 (MD:3643): "I do approve it - but let's look forward we need a fitted house for all the options and we still need the report to be calculated within 40 seconds. ..."
- RR-0708 (MD:3648): "yes to all. ... the calculations are accurate and properly correspeond with the optin - Reality check will be key but also a double check on which report line is reading it.  As per the error. ... ensure to use the study as well with the plan".
  - Asked (MD:3650): 1 roof slope kept, peak lowered; 2 attic counted by the same 10.5.40.40(1) rows, storeys = wall storeys plus the attic when it counts; 3 uncapped lots: the maximum pitched shape is the fitted house.
  - MD:3651: "Ruled: yes to 1 to 4."
- RR-0730 (MD:3761): "yes to all" (Option 1's two views read Not yet available until the next engine card).
- RR-0705 (MD:3634): "its exactly the same calcualtion with one or two differences".
- RR-0696 (MD:3588-3590): "9 y" = Options 3 and 4 store which roof form leads. No card holds it; RR-0716 (MD:3689-3692) answered card A's section 19 only, not its Q2.
- RR-0722 (MD:3720-3723): "cant we raise the limit - to accomodate for the increased size . I have no opinion here excpet moving forward in the most efficient manner". The reading at :3723 is card A only.
- Size rules:
  - RR-0690 d5 (MD:3558); RR-0691 (MD:3563); RR-0688 item 3 (MD:3546).
  - Spec 137 §7.1 (137_mcqueue.md:209): "about 80,000 characters of diff per part, two parts at most, no phases; a larger piece is its own card ...; a size ruling is made once per card".
- RR-0544 (MD:2808): "we also creating larger cards/tasks".
- RR-0632 (MD:3235) and RR-0652 (f) (MD:3336).
- Repo rules:
  - 124a R-IZ (:992) and R-KM (:1029).
  - MCBYLAWS-QUEUE.md:107 (a changed assertion is a ruling) and :109 (prereg alone).
  - 69a M-61 :121, M-384 :530, M-461 :609, M-464 :612, M-470 :618, M-477 :625, M-481 :629, M-520 :701.
  - 08_agents.md:500.
- Conditions (CONDITIONS-FD1-6.md): FD-2 (a) and C7 amended by RR-0708 for the pitched rows; C9 is the steep-pitch warning. Still binding: C1, C2, C4, C6, C14-C17, C20, C21.
- Spec 78 :1226 and :1230 are amended by a dated note after :1232, prior text kept.
- Serves: accurate, scalable, standardized, understandable.

## 2. Facts (R = read, X = run in memory at this head)

- (R) Runs:
  - A tagged row runs in its own run (rows.js:211-225).
  - A tagged row on an unlisted class returns not_modelled first (rows.js:453).
  - Stored rows are those whose building_type lists the type (rows.js:552).
- (R) The leading roof is already stored:
  - gfa_max_m2's increment-2 revision is best_of(gfa_flat_m2; gfa_pitched_a_m2; gfa_pitched_b_m2; ceiling) (catalogue :231).
  - best_of adds `headline:<winner>` (evaluate-l3.mjs:188).
  - flags is TEXT[] (migrations/309_parcel_maxbld_scenarios.sql:31).
- (R) Pitched geometry:
  - half_span_a = width ÷ 2 (:239); roof_pitch_a = (H − Hw) ÷ half_span_a, capped (:240).
  - The attic rows are linear in the footprint at a fixed width (:245).
  - Ridge b's rafter span reads depth (:254, :256), so it has no closed form under ruling 1.
- (R) The DSL has no "is computed" test (evaluate-l3.mjs:100-107). Refuse words are frozen from the file at load (dsl.mjs:54).
- (X) Which roof leads gfa_max_m2 (25 × 3):
  - flat leads 46 computed cases;
  - ridge a leads 23 (detached 2, houseplex 12, secondary suite 9);
  - ridge b leads 2 (A0553 houseplex and secondary suite);
  - A0166 × 3 unlimited.
- (X) A pure copy (card A §14) on A0175 detached: 2 × 76.626, and the same rows then count 68.259 of attic, so 221.511 against G 153.252.

## 3. The change (data only; no engine code)

split.js, rows.js and catalogue.js are untouched (M-384, R-KM); J2 does not fire.

Every new row: form expr, increment "5", envelope false, design_option {roof_form: pitched}, the three principal types, switch formula:<id> on, non-empty clauses, rules and example_ids (layer3-catalogue.logic.test.ts:136-138), a reading. Appended at rows 140-149.

### 3.1 Per-run inputs (scope 2)

| run | upper plate | roof allowance |
|---|---|---|
| flat (unchanged) | setback_plate_m2 | lv(s1_parapet_m) |
| pitched | attic_plate_m2 | roof_allowance_pitched_m |

- attic_plate_m2 = `if(wall_storeys < storeys_max; max(attic_variant_noblock_a_m2; attic_variant_block_a_m2) − wall_storeys × footprint_max_m2; 0 m2)`
- roof_allowance_pitched_m = `l2(main_wall_height_m) − min(wall_storeys; storeys_max) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) − lv(s1_floor_assembly_m) − lv(s2_first_floor_above_grade_m) + roof_pitch_a × half_span_a_m` (M-477 datum)

### 3.2 Members (scopes 1, 3, 4); G = gfa_pitched_m2

Closed form under ruling 1:
- u = attic_plate ÷ Fmax (constant)
- n = max(⌈(G − P) ÷ Fmax⌉, 1), asserted ≤ min(ws, smax)
- F = G ÷ (n + u)
- counted attic = u × F
- storeys = n + attic level
- walls = Hw − (ws′ − n) × 2.512
- peak = walls + pitch_a × half_span_a

| member | kind | expression |
|---|---|---|
| wall_storeys_fit_pitched | own | `flag(fitted_shape_chosen; if(max(ceil((gfa_pitched_m2 − attic_plate_m2) ÷ footprint_max_m2); 1 storeys) > min(wall_storeys; storeys_max); refuse(fitted_storeys_above_max); max(ceil((gfa_pitched_m2 − attic_plate_m2) ÷ footprint_max_m2); 1 storeys)))` |
| footprint_fit_pitched_m2 | own | `gfa_pitched_m2 ÷ (wall_storeys_fit_pitched ÷ 1 storeys + attic_plate_m2 ÷ footprint_max_m2)` |
| attic_counted_fit_m2 | own (extra) | `if(attic_counted_a_m2 > 0 m2 and attic_counted_a_m2 × (footprint_fit_pitched_m2 ÷ footprint_max_m2) < l2(attic_qualifying_area_m2); refuse(fitted_attic_test_changes); attic_plate_m2 × (footprint_fit_pitched_m2 ÷ footprint_max_m2))` |
| storeys_fit_pitched | own | `flag(fitted_shape_chosen; wall_storeys_fit_pitched + if(attic_counted_fit_m2 > 0 m2; if(attic_variant_block_a_m2 > attic_variant_noblock_a_m2; storeys_above_wall; 1 storeys); 0 storeys))` |
| depth_fit_pitched_m | copied | `footprint_fit_pitched_m2 ÷ front_rear_wall_width_m` |
| height_fit_pitched_m | own | the height_fit_m text (:282) with storeys_fit → wall_storeys_fit_pitched and lv(s1_parapet_m) → roof_allowance_pitched_m; same refuse word |
| rear_yard_fit_pitched_m | copied | `lot_depth_m − front_setback_used_m − depth_fit_pitched_m` |
| main_wall_height_fit_pitched_m | own | `if(regulated(main_wall_height_m) and l2(main_wall_height_m) − (min(wall_storeys; storeys_max) − wall_storeys_fit_pitched) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) > l2(main_wall_height_m); refuse(fitted_main_wall_above_max); l2(main_wall_height_m) − (min(wall_storeys; storeys_max) − wall_storeys_fit_pitched) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)))` |

- (X) validateCatalogue = [] for all 10 rows. The refuse word was tried under a stand-in.
- Ruling 3 needs no extra row. (X) 47 of 47 uncapped cases equal the max shape.
- New refuse word fitted_attic_test_changes joins refuse_reasons (:136); it is asserted (C15). (X) 0 golden cases; smallest scaled attic 29.79 (A0561 detached).

### 3.3 Family declaration (scope 7), in fitted_family (:221)

```json
"pitched": {
  "$comment": "MB-116 (RR-0708 rulings 1 to 3): one pitched member per family row; copied members equal base after inputs ∪ members; own members are closed forms under ruling 1, locked by increment5-fitted-pitched P2-P5",
  "design_option": {"roof_form": "pitched"},
  "building_type": ["detached_house", "detached_houseplex", "house_with_secondary_suite"],
  "inputs": {"gfa_flat_m2": "gfa_pitched_m2", "setback_plate_m2": "attic_plate_m2", "lv(s1_parapet_m)": "roof_allowance_pitched_m"},
  "members": {"storeys_fit": "storeys_fit_pitched", "footprint_fit_m2": "footprint_fit_pitched_m2", "depth_fit_m": "depth_fit_pitched_m", "height_fit_m": "height_fit_pitched_m", "rear_yard_fit_m": "rear_yard_fit_pitched_m", "wall_storeys_fit": "wall_storeys_fit_pitched", "main_wall_height_fit_m": "main_wall_height_fit_pitched_m"},
  "copied": ["depth_fit_m", "rear_yard_fit_m"],
  "own": {"storeys_fit": "...", "footprint_fit_m2": "...", "height_fit_m": "...", "wall_storeys_fit": "...", "main_wall_height_fit_m": "..."},
  "extra": ["attic_counted_fit_m2"],
  "inputs_rows": ["attic_plate_m2", "roof_allowance_pitched_m"]
},
"roof_select": {"headline_row": "gfa_max_m2", "word": "headline:", "sets": {"gfa_flat_m2": "flat_or_shallow_roof", "gfa_pitched_a_m2": "pitched", "gfa_pitched_b_m2": "pitched"}}
```

- roof_select is added only on a yes to Q3; otherwise it is test constants.
- Card A's comment "Card B (MB-116) appends its copies here" is replaced by one naming the pitched block.

### 3.4 Switchboard (M-481)

- 10 formula rows (ruling "M-378; RR-0708").
- reading:pitched_fit_kept_slope, medium. Evidence: RR-0708 ruling 1; M-461; golden 25: 69 of 75 computed, peak ≤ height_max_m.
- reading:pitched_fit_attic_recount, medium-low. Evidence: RR-0708 ruling 2; M-464 rests on reading:attic_share_over_1_4m (low); 0 of 69 change the attic test.
- Readings by row: wall storeys and storeys carry reading:fitted_house_storey_rule. Footprint, depth, rear and attic carry the attic recount. Height and walls carry the kept slope.
- Trap: the evidence must not contain a C8 to C19 token (D5, bylaw-switchboard-confidence.logic.test.ts:105-107).

### 3.5 Audit entries (after :147)

| key | kind | golden count (X) |
|---|---|---|
| pitched_fitted_storeys_above_max | expected (ridge b leads) | 2 |
| pitched_fitted_attic_test_changes | asserted | 0 |
| pitched_fitted_height_above_max | asserted | 0 |
| pitched_fitted_main_wall_above_max | asserted | 0 |
| pitched_fitted_storeys_above_three | warn (C6) | 19 |
| pitched_fitted_roof_pitch_above_one | warn (C9 form) | 9 among computed |

### 3.6 Labels: 10 entries in row-labels.json

- storeys_fit_pitched "Storeys (fitted, pitched, with the attic)"
- wall_storeys_fit_pitched "Storeys below the main walls (pitched)"
- footprint_fit_pitched_m2 "Footprint (fitted, pitched)"
- depth_fit_pitched_m "Building depth (fitted, pitched)"
- height_fit_pitched_m "Height to the peak (fitted, pitched)"
- rear_yard_fit_pitched_m "Rear setback (fitted, pitched)"
- main_wall_height_fit_pitched_m "Main wall height (fitted, pitched)"
- attic_counted_fit_m2 "Attic floor counted (fitted, pitched)"
- attic_plate_m2 "attic plate (pitched upper plate, not shown)"
- roof_allowance_pitched_m "roof allowance (pitched, not shown)"

### 3.7 Spec notes (scope 6)

- Spec 78: a dated note after :1232, prior text kept. It quotes RR-0707 and RR-0708 (MD:3643, :3648, :3650, :3651) verbatim, amends FD-2 (a) and C7 for the pitched members only, and names the rows, readings and refuse word.
- Spec 69a: a `| | *Dated note ...*` row directly after :701 (M-520), the form of the 154 existing note rows. Its first cell is empty, so decision-log arm K does not fire (decision-log.mjs:71-77). It moves Spec 133.

### 3.8 Order within commit D

catalogue → switchboard → labels → spec notes → tests, fixture and re-pins → generators (§9) → panel → loop record, last.

## 4. Worked numbers (X)

Option 1 (detached_house/pitched), against Option 2 (flat fitted rows):

| lot (parcel) | Option 2: storeys / footprint / depth (GFA) | Option 1: wall storeys + attic = storeys / footprint / depth / attic / peak / rear / walls | check |
|---|---|---|---|
| A0175 (173273) | 2 / 76.626 / 13.189 (153.252) | 1+1=2 / 81.051 / 13.95 / 72.201 / 5.976 / 15.25 / 3.476 | 81.051 + 72.201 = 153.252; peak ≤ 11; walls ≤ 8.5 |
| A0561 (461807) | 4 / 52.332 / 14.659 (199.33) | 3+1=4 / 51.376 / 14.391 / 45.203 / 11.0 / 20.419 / 8.5 | peak and walls at their limits; pitch 1.401 warns |
| A0170 (258388) | 2 / 121.735 / 12.508 (243.47) | 1+1=2 / 121.735 / 12.508 / 121.735 / 6.988 / 12.372 / 4.488 | |
| A0097 (274216), pitched leads | 3 / 160.928 / 17 (flat 456.278) | 2+1=3 / 160.928 / 17 / 160.928 / 9.0 / 11.11 / 7.0 | max shape; G 482.783 |
| A0179 (120669), uncapped | 3 / 79.151 / 13.53 (221.072) | 2+1=3 / 79.151 / 13.53 / 79.15 / 9.5 / 7.5 / 7.0 | max shape; G 237.452 |
| A0553 (428050) | 3 / 51.166 / 4.622 (153.498) | 2+1=3 / 53.31 / 4.816 / 46.878 / 8.488 / 8.174 / 5.988 | |

Options 3 and 4 where pitched leads:
- A0175 houseplex and secondary suite: headline 384.294 (flat 378.812). Pitched set 3+1 / 98.77 / 17 / 87.984 / 11 / 12.2 / 8.5.
- A0561 secondary suite: 235.469. Pitched set 3+1 / 60.69 / 17 / 53.399 / 11 / 17.81 / 8.5.
- A0097 houseplex and secondary suite: 562.02. Pitched set 2+1 / 187.34 / 17 / 187.34 / peak 10 or 9 / 11.11 / walls 7.5 or 7.
- A0553 (ridge b leads, 237.362): refused.

All 75 cases:
- 69 computed; 6 refused (A0166 × 3 unlimited, 2 ridge b, 1 no_cited_rafter_span).
- 0 breaches of: n×F + attic = G; storeys ≤ smax; F ≤ Fmax; depth ≤ buildable_depth; peak ≤ height_max.
- Height not evaluated 6; attic counts 35; above 3 storeys 19; pitch above 1 9; uncapped 47 of 47 at the max shape.
- Options 3 and 4 (50 cases): the set the headline word names has the headline's area in 46 of 46 computed; 4 not available.

Not run: the step end to end, the database, the real refuse word, timing.

## 5. Report-line table (future bindings; o1 shows Not yet available until task-503, RR-0730)

| new id | reads it (report-page.json) | scenario | binding card |
|---|---|---|---|
| storeys_fit_pitched | o1 side B9.2 (:640), size B9.2 (:807) | detached_house/pitched (:492) | task-503 |
| wall_storeys_fit_pitched | o1 side (:651), size (:818) | same | task-503 |
| footprint_fit_pitched_m2 | o1 above B9.11 (:569), size (:840) | same | task-503 |
| depth_fit_pitched_m | o1 above B9.17 (:580), size (:907) | same | task-503 |
| height_fit_pitched_m | o1 side B9.3 (:662), size (:829); "to the peak" | same | task-503 |
| rear_yard_fit_pitched_m | o1 above B9.15 (:624), size (:885) | same | task-503 |
| main_wall_height_fit_pitched_m | o1 side B9.18 (:673), size (:918) | same | task-503 |
| attic_counted_fit_m2 | none today | same | none |
| attic_plate_m2, roof_allowance_pitched_m | none (R1 forbids) | — | — |

- The o1 headline B6 binds gfa_pitched_m2, and the set's area equals it (P2): one roof.
- o3 (:1772, detached_houseplex) and o4 (:2233, house_with_secondary_suite) have the headline gfa_max_m2, the best of three roofs. They bind no family row directly (R2b); a page card (tasks 132, 133) binds through roof_select (R5).
- o2 (:1159) binds the flat rows and may not bind a pitched member (R2).

Locks, in the family test:
- R1 + inputs_rows. Planted: o1 → attic_plate_m2 red.
- R2 by roof_form. Planted: o1 → storeys_fit red; o1 → storeys_fit_pitched green; o2 → storeys_fit_pitched red.
- R2b. Planted: o3 → storeys_fit_pitched red.
- R5 (new): on houseplex and secondary suite × 25 lots, the set roof_select names from the headline word has area = headline, or refuses. Planted: the flat set on A0175 houseplex (378.812 ≠ 384.294) red; a flat fallback on A0553 red.

## 6. The 40 seconds

- Rows per type (X): detached 65, houseplex 74, secondary suite 65; garden-suite types unchanged at 55. A0175's six types total 369 (was 339).
- No at_choice row is added, so W1 and W2 do not move.
- W3b = 369 × 5 = 1,845 ≤ 1,870: green, no ruling.
- Timing not measured. The O3 100-lot timing is owed after this card (STUDY.md:134).

## 7. Tests first

New: increment5-fitted-pitched.logic.test.ts (SPEC LINK Spec 78 P5 :1226, :1230 and the new note; 69a M-520, M-461, M-464, M-477, M-481; MB-116). Red on the parent at P1.
- P1: the key fixture fitted-pitched.json, 10 lines: detached_house A0175, A0561, A0170, A0097, A0179, A0553; houseplex A0175, A0097, A0553 (refused); secondary suite A0561. Tolerance 0.001 m, exact storeys.
- P2: identities and the §4 counts. A planted pure copy gives 221.511 on A0175 → red.
- P3: 47 of 47 at the max shape. Planted: A0175 is not the max shape.
- P4: height − walls = roof_pitch_a × half_span_a, and roof_pitch_a is unchanged. Planted "peak at the limit" (5.976 → 11) → red.
- P5: attic = plate × F ÷ Fmax; storeys = n + level; 29.79 ≥ l2 area.
- P6: audit counts 2, 0, 0, 0, 19, 9.
- P7: tags, types, readings, switches, validateCatalogue = [].

Extended family test (red at F4):
- F4: the pitched block. Each family row has one member; copied members equal the base after inputs ∪ members; own members listed with reasons; extra and inputs_rows exist.
- `declared` gains the members, extra and inputs_rows (:29, :66).
- F3 plants: a changed token on depth_fit_pitched_m; an undeclared `*_fit_pitched`; a member dropped from copied.
- R1, R2, R2b, R5 as in §5; the carried fixes (§11).

Named re-pins (comments name MB-116 / RR-0708):
- layer3-catalogue :119 140→150. New first branch at :121-127: rows ≥ 140 are increment 5 on the principal types; the 131-139 branch is kept. PINNED_SHA for catalogue and switchboard (buildingTypes unchanged).
- switchboard :41 183→195; title :39 corrected.
- bylaw-switchboard-confidence :109 +20→+22 (oracle door in prereg 1).
- determinism :76-77 339→369; title :73 corrected.
- increment3-building-type :71, :75 55→65.
- customer-report-compute :293 385→415.
- runner-plan :116, :143, :144 2×385→2×415.
- runtime-loader :122 25×385→25×415.

Green by grep:
- increment2-revisions :170 (flat list only).
- increment5-fitted :14, :77-81 (fixed list).
- option-runs OR-5 :268 (rows.js:453 returns first).
- increment5-fitted-suite :165; work-guard W1-W3.
- spec133-bylaw-handbook :177 after regeneration.

Any count differing, or a test not red at its designed assertion, means the lane STOPS.

## 8. Commits

O1, orchestrator:
- The Description from DESC-495-v1.md.
- The MB-116 row in .cursor/MCBYLAWS-QUEUE.md (Next free id stays MB-117).
- Claim MF-115 and write its row (Next free id MF-116; ~/Buildo-scratch/ids/MF-114 notes MF-115 for this card).
- Claim round-237, round-238, round-loop1-89.
- Plan review, then OPT (RR-0695). Lane mcengine495.

A: prereg-MF-115-1.json (round 237, rules as prereg-MF-112-1, zero moves), docs/reports/panels/MF-115.json, task file.
- Message: `docs(135_mcfrontend_decisions_register): MF-115 prereg and panel record (task-495 commit A)`

B: prereg-MB-116-1.json alone with the task file.
- Round 238; increment "1".
- rules [M-461, M-464, M-470, M-477, M-481, M-520, M-404, M-425, M-459, M-321, R-MA]; oracle §4; expected_repin §7.
- expected_value_changes = two door entries for bylaw-switchboard-confidence :109 (old line → null; null → new line), ruling M-481, ruling_ref CHAT-225.Q-CONF, in the prereg-MB-115-2.json:129-147 form.
- Note: dev re-run +30 rows per lot, 0 existing values move.
- Message: `docs(69a_mcbylaw_register): MB-116 prereg 1, committed alone with the task file (task-495)`

C: the red attempt. Stage only the new test, fixture, family test and task file; hold the build files at the parent. It must be refused at P1 and F4. Save docs/reports/lanes/<date>/mcengine495/red.out.

D: the build, directly on B.
- Subject: `feat(78_optimal_lot_configuration): MB-116 the pitched fitted house for Options 1, 3 and 4: pitched members of the fitted family on the three principal types, the attic recounted at the fitted footprint and the peak at the kept slope (task-495)`
- Trailers: Spec-diff (Spec 78 P5 and Spec 69a notes, FD-2 (a) and C7 amended by RR-0708); Operator-Ruling RR-0708, RR-0707 (+ RR-0696 on a Q3 yes); McBylaws-Task MB-116; McFrontend-Task MF-115; Task task-495.
- No M-, LC-, R-, INV- or BOOT- token (cite-arms.mjs:200-207).
- round-89.json is written last by loop-gate run --write, after a dry run; a second write takes round-90.
- Before staging: generate-bylaw-handbook, decision-log and report-schema --check.

After D: station; output review (check-lane-close --review-diff task-495 | wc -c; lens-input chunks); a separate grounder; TRIAGE.md; both review stages carry §4 and §5; records-only close at BUILT; fold as a merge with the board as first parent.

## 9. Generated outputs (all on the Files line)

| output | generator |
|---|---|
| bylaw-layer2-input.json | generate-bylaw-layer2-input.mjs --write |
| maxbld-amendment-index.json | generate-amendment-index.mjs --write |
| expected-172.json and expected-4d.json | table_version hand edit (card A fold F6) |
| MB-27L2-G-STOR.json | table_version re-bind |
| catalogue-fields.json and report-v2.decl.json | seed-report-v2.mjs --write (+10 fields; row-labels.json is the hand edit beside them) |
| schema md / json / types | report-schema.mjs --write |
| web_landing.sample.json and the 104 goldens (declaration fingerprint; 105 holders, states.json holds none) | report-capture.ts and report-page-capture.ts, each then --check |
| 133_bylaw_handbook.md | generate-bylaw-handbook.mjs --write |
| round-89.json (exempt) | loop-gate.mjs |

Not moving: the rule map, golden-25 key, addon-key, split-six-parent, scorecards, field inventory. Any drift means STOP.

## 10. Size

Per file, from card A's actual diff per file plus this head's line lengths:

| part | characters |
|---|---|
| catalogue | ~24,000 |
| switchboard | ~3,800 |
| labels | ~1,100 |
| Spec 78 (context :1230 2,679 and :1232 3,985) | ~11,500 |
| Spec 69a (context :699-701 7,692) | ~10,200 |
| Spec 133 | ~2,000 |
| new test + fixture | ~19,500 |
| family test | ~6,500 |
| re-pins | ~27,100 |
| declaration group (card A: 21,716 for 9 fields) | ~24,000 |
| version-only files | ~5,400 |
| preregs + panels | ~20,400 |
| total | ~155,500 |

- Calibration: card A's folded estimate was 156-166k against 173,794 actual (+5 to +11%), so expect 163-173k.
- Stop: at commit D, over 160,000 with no ruling → STOP (Q6).
- Cut order: a size ruling for this card (RR-0722 form); otherwise an exempt ruling for the generated reference trio, then the declaration and catalogue-fields (OVER_ROOM rule-lists.mjs:32). Never inside a file (:441, :452); no phases (RR-0691).
- On a Q5 no (Option 5 joins): +~40k, about 205-218k, three parts.

## 11. The 19 carried findings

Taken (test files edited anyway):
- r1 p2#4 = r2 p2#3 (R2 roof_form by name).
- r1 p2#3 = r2 p2#4 (`?? []` on outside and rules_add).
- r2 p2#5 (planted guard).
- r1 p2#6 (stale titles in determinism :73 and switchboard :39).

Not built here; for the Option 5 pitched card (Q5):
- r1 p1#2, r2 p1#2, r2 p1#5 (split.js; no engine code staged here).
- r2 p1#4 (building-types comment; file untouched here).
- r1 p2#2, r2 p3#1-p3#5 (work guard; W3b green here; p3#1 changes the measure and needs a ruled bound).
- r1 p2#5 = r2 p2#1 (fitted-suite.json text); r2 p2#6 (suite tolerance).

On a Q5 yes, those join this card.

## 12. Acceptance

Scope 1 §3.2-3.3; 2 §3.1; 3 §3.2, P4, P5; 4 P3; 5 §3.4, §3.6, fixture; 6 §3.7; 7 §5, §6, F4. The RR-0708 checks are §4 and §5.

## 13. Files line

Written once, in DESC-495-v1.md: 137 plain paths (33 named + 104 goldens). resolve --type build --letter 1 (m-3 "Increment 1·D ... [1]"): exit 0, unmatched [], lists bylaw-133, agents-s5-1to3, agents-s7-s11, eng-all, step-132, surface-136, plan-protocol, inc-1, ms-1. The task file and queue files are not on it.

## 14. Queue row MB-116 (orchestrator writes it)

**MB-116 The pitched fitted house for Options 1, 3 and 4: pitched members of the fitted family (task-495, card B) — LATER** (E)
- Status: LATER · next: plan review of PLAN-495-v1, launch as lane mcengine495 · ruling: RR-0708 "yes to all ..." (rulings 1 to 3, MD:3650-3651).
- Rules: MCBYLAWS-QUEUE.md:107, :109; Spec 78 P5 (:1226, :1230); 124a R-KM and R-IZ; 69a M-461, M-464, M-470, M-477, M-481, M-520.
- What: ten pitched-tagged rows on the three principal types (two per-run inputs, seven members, one counted-attic row) under fitted_family.pitched; two reading rows; one refuse word; the family and report-line locks extended. No engine code, no migration.
- Done when: BUILT with the pitched test and the extended family lock red then green, the key lots green, both review stages carrying the reality and report-line checks. The dev re-run is its own database card.
- Serves: accurate, scalable, standardized, understandable.

## 15. Dev re-run (not in scope)

For task-504 if one run is ruled for tasks 486, 494 and 495 (its open question); otherwise task-496's job form on a head holding task-495.
- Expected +30 rows per population lot; 0 existing values move.
- Lot 173273 detached_house: storeys_fit_pitched 2, wall 1, footprint 81.051, depth 13.95, attic 72.201, peak 5.976, rear 15.25, walls 3.476.
- G-STOR re-bind; test-stack rehearsal; the typed GO (137:122 Rule 9).
- Then task-503 binds o1, and tasks 132 and 133 bind o3 and o4 via roof_select.

## 16. Known traps

1: not applicable, every pinned count moves in commit D alone; commits A, B, C move none and every lane branch is folded at 7d3836d13.
2: applies, §9 and the DESC Files line (Spec 133 included).
3: applies, §8 commit messages.
4: applies, §0 (cites re-read at 3f473fbe6 and 7d3836d13; no running lane).
5: not applicable, card B adds no page-table key and edits no part of report-page.json.
6: not applicable, the new files are a test and its fixture under src/tests, outside the chk3 client component globs (chk3-nothing-new.mjs:4, :23).
7: applies, §7 re-pin table and the green-by-grep list.
8: applies, §2 and §5 (headline word: evaluate-l3.mjs:188, stored flags migrations/309:31, holds a value after the dev re-run).
9: applies, §9 (goldens and landing sample rewritten by report-capture.ts and report-page-capture.ts).
10: applies, §13 (Files line in DESC-495-v1.md only).
11: applies, §8 D (round-89 written once, last; a second write takes round-90).
12: not applicable, no UI change in this card; the o1 375px and tablet layout belongs to task-503.
13: applies, §5 (o1 keeps Not yet available per RR-0730 until task-503; refusal text owed by the binding cards).
14: applies, §11 (all 19 carried findings taken or listed as not built).

## 17. Open questions (plan written on the recommendation; a no stops the lane)

- Q1. Five members are their own closed forms. Yes (221.511 vs 153.252; RR-0708).
- Q2. Ridge across the width only; ridge-b-led cases refuse and are counted (2). Yes (:239, :256). RULED yes, RR-0741 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "a now and c later" (a = ridge-b-led lots read not available and are counted now; c = the second roof direction is worked out on a later card).
- Q3. RR-0696 item 9 rides here as roof_select (~1,500 characters, no new stored row). Yes (the word is already stored; R5 needs the map; no card holds it).
- Q4. Refuse word fitted_attic_test_changes, asserted (0 cases). Yes (C15).
- Q5. Option 5's pitched copy stays off this card and goes to its own card with the split, suite and guard findings and the W3b re-pin. Yes (not named: R-IZ 124a:992, STUDY.md:130; +40k). RULED yes, RR-0740, operator, verbatim: "2. yes".
- Q6. Raise this card's size limit as RR-0722 if the D measure is over 160,000. Yes (RR-0722 words; Spec 137 §7.1, one size ruling per card). RULED yes, RR-0740, operator, verbatim: "1. raise the size".
- Q7. task-503 joins. No (needs dev re-run data; size).
- Q8. task-77 joins. No; add a line to it to read footprint_fit_pitched_m2 when the headline word is pitched (STUDY.md:139). task-130: no join (catalogue file only, m-4).
- Q9. Height and walls stay not evaluated where the main wall is unregulated (6). Yes (C2).
- Q10. Confidence medium (kept slope) and medium-low (attic recount); no reading row for ruling 3. Yes.

## 18. UNVERIFIED

The step end to end; the dev database; timing; the real refuse word; the spec-note diff sizes and all §10 figures; that the 104 goldens move; that the handbook generator moves only Spec 133.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-04 (M-246, prior text kept; RR-0746 · task-495 · Backlog; operator, verbatim: "1 yes 2. reco approved")
<!-- SECTION:NOTES:END -->
