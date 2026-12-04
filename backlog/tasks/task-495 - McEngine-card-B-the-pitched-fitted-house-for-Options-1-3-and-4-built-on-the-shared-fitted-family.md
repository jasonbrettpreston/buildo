---
id: TASK-495
title: >-
  McEngine card B: the pitched fitted house for Options 1, 3 and 4, built on the
  shared fitted family
status: BUILT
assignee:
  - '@lane-mcengine495'
created_date: '2026-12-03T14:51:00Z'
updated_date: '2026-12-04T15:29:00Z'
labels:
  - McBylaws
  - LANE-ENGINE
  - R02
milestone: m-3
dependencies:
  - TASK-494
references:
  - docs/reports/reviews/task-495/GROUNDER-PLAN.md
  - docs/reports/reviews/task-495/TRIAGE-PLAN.md
  - docs/reports/reviews/task-495/seat-integration-1.md
  - docs/reports/reviews/task-495/seat-reality-check-1.md
  - docs/reports/reviews/task-495/seat-regression-1.md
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
  - docs/reports/lanes/2026-12-04/mcengine495/REPORT.md
  - docs/reports/lanes/2026-12-04/mcengine495/GROUNDER.md
  - docs/reports/lanes/2026-12-04/mcengine495/TRIAGE.md
priority: high
type: build
ordinal: 1990
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: a fitted house for the pitched roof.
- Option 1 (detached house, pitched roof) gets real From above and From the side figures, replacing Not yet available once the page card binds them (task-503).
- Options 3 and 4 get fitted figures from the same roof as their headline size when the pitched form leads.
- It is built as pitched members of the shared fitted family (card A, MB-115), so nothing is re-derived.

type: build

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-115-1.json, docs/reports/panels/MF-115.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MB-116-1.json, docs/reports/panels/MB-116.json, scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/switchboard.json, scripts/surfaces/_schema/report-v2-seed/row-labels.json, docs/specs/01-pipeline/78_optimal_lot_configuration.md, docs/specs/01-pipeline/69a_mcbylaw_register.md, docs/specs/01-pipeline/133_bylaw_handbook.md, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-pitched.logic.test.ts, src/tests/fixtures/layer3/increment-5/fitted-pitched.json, src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment5-work-guard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/determinism.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts, src/tests/steps/compute_maxbld_scenarios/runtime-loader.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/bylaw-switchboard-confidence.logic.test.ts, docs/reference/bylaw-layer2-input.json, docs/reference/maxbld-amendment-index.json, scripts/analysis/bylaw-validation/coa-expected/expected-172.json, scripts/analysis/bylaw-validation/coa-expected/expected-4d.json, docs/reports/storage-gates/MB-27L2-G-STOR.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/reports/loop-records/1/round-89.json, src/tests/fixtures/report-page/entered_used.admin.json, src/tests/fixtures/report-page/entered_used.mobile.json, src/tests/fixtures/report-page/entered_used.pdf.json, src/tests/fixtures/report-page/entered_used.web.json, src/tests/fixtures/report-page/entered.admin.json, src/tests/fixtures/report-page/entered.mobile.json, src/tests/fixtures/report-page/entered.pdf.json, src/tests/fixtures/report-page/entered.web.json, src/tests/fixtures/report-page/entry_off.admin.json, src/tests/fixtures/report-page/entry_off.mobile.json, src/tests/fixtures/report-page/entry_off.pdf.json, src/tests/fixtures/report-page/entry_off.web.json, src/tests/fixtures/report-page/lot_view_drawn.admin.json, src/tests/fixtures/report-page/lot_view_drawn.mobile.json, src/tests/fixtures/report-page/lot_view_drawn.pdf.json, src/tests/fixtures/report-page/lot_view_drawn.web.json, src/tests/fixtures/report-page/lot_view_edges.admin.json, src/tests/fixtures/report-page/lot_view_edges.mobile.json, src/tests/fixtures/report-page/lot_view_edges.pdf.json, src/tests/fixtures/report-page/lot_view_edges.web.json, src/tests/fixtures/report-page/lot_view_shape.admin.json, src/tests/fixtures/report-page/lot_view_shape.mobile.json, src/tests/fixtures/report-page/lot_view_shape.pdf.json, src/tests/fixtures/report-page/lot_view_shape.web.json, src/tests/fixtures/report-page/lot_view_unevaluated.admin.json, src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json, src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json, src/tests/fixtures/report-page/lot_view_unevaluated.web.json, src/tests/fixtures/report-page/v21.admin.json, src/tests/fixtures/report-page/v21.mobile.json, src/tests/fixtures/report-page/v21.pdf.json, src/tests/fixtures/report-page/v21.web.json, src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json, src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_absent.web.json, src/tests/fixtures/surfaces/report/ad_slot_present.admin.json, src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_present.web.json, src/tests/fixtures/surfaces/report/at_least.admin.json, src/tests/fixtures/surfaces/report/at_least.mobile.json, src/tests/fixtures/surfaces/report/at_least.pdf.json, src/tests/fixtures/surfaces/report/at_least.web.json, src/tests/fixtures/surfaces/report/error.admin.json, src/tests/fixtures/surfaces/report/error.mobile.json, src/tests/fixtures/surfaces/report/error.pdf.json, src/tests/fixtures/surfaces/report/error.web.json, src/tests/fixtures/surfaces/report/images_empty.admin.json, src/tests/fixtures/surfaces/report/images_empty.mobile.json, src/tests/fixtures/surfaces/report/images_empty.pdf.json, src/tests/fixtures/surfaces/report/images_empty.web.json, src/tests/fixtures/surfaces/report/images_present.admin.json, src/tests/fixtures/surfaces/report/images_present.mobile.json, src/tests/fixtures/surfaces/report/images_present.pdf.json, src/tests/fixtures/surfaces/report/images_present.web.json, src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json, src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json, src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json, src/tests/fixtures/surfaces/report/loading_checked_gated.web.json, src/tests/fixtures/surfaces/report/loading_checked.admin.json, src/tests/fixtures/surfaces/report/loading_checked.mobile.json, src/tests/fixtures/surfaces/report/loading_checked.pdf.json, src/tests/fixtures/surfaces/report/loading_checked.web.json, src/tests/fixtures/surfaces/report/loading.admin.json, src/tests/fixtures/surfaces/report/loading.mobile.json, src/tests/fixtures/surfaces/report/loading.pdf.json, src/tests/fixtures/surfaces/report/loading.web.json, src/tests/fixtures/surfaces/report/miss.admin.json, src/tests/fixtures/surfaces/report/miss.mobile.json, src/tests/fixtures/surfaces/report/miss.pdf.json, src/tests/fixtures/surfaces/report/miss.web.json, src/tests/fixtures/surfaces/report/not_buildable.admin.json, src/tests/fixtures/surfaces/report/not_buildable.mobile.json, src/tests/fixtures/surfaces/report/not_buildable.pdf.json, src/tests/fixtures/surfaces/report/not_buildable.web.json, src/tests/fixtures/surfaces/report/not_evaluated.admin.json, src/tests/fixtures/surfaces/report/not_evaluated.mobile.json, src/tests/fixtures/surfaces/report/not_evaluated.pdf.json, src/tests/fixtures/surfaces/report/not_evaluated.web.json, src/tests/fixtures/surfaces/report/not_modelled.admin.json, src/tests/fixtures/surfaces/report/not_modelled.mobile.json, src/tests/fixtures/surfaces/report/not_modelled.pdf.json, src/tests/fixtures/surfaces/report/not_modelled.web.json, src/tests/fixtures/surfaces/report/not_permitted.admin.json, src/tests/fixtures/surfaces/report/not_permitted.mobile.json, src/tests/fixtures/surfaces/report/not_permitted.pdf.json, src/tests/fixtures/surfaces/report/not_permitted.web.json, src/tests/fixtures/surfaces/report/permitted.admin.json, src/tests/fixtures/surfaces/report/permitted.mobile.json, src/tests/fixtures/surfaces/report/permitted.pdf.json, src/tests/fixtures/surfaces/report/permitted.web.json, src/tests/fixtures/surfaces/report/variant_flat.admin.json, src/tests/fixtures/surfaces/report/variant_flat.mobile.json, src/tests/fixtures/surfaces/report/variant_flat.pdf.json, src/tests/fixtures/surfaces/report/variant_flat.web.json, src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_a.web.json, src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_b.web.json

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0707 (:3644) "I do approve it - but let's look forward we need a fitted house for all the options and we still need the report to be calculated within 40 seconds. ..."
- RR-0708 (:3649) "yes to all.  Ensure TASK A/CARD A - go to the right lane as a high priority as well as TASK B - ensure the right high prioirty and the standard protocl for McLane is followed and the calculations are accurate and properly correspeond with the optin - Reality check will be key but also a double check on which report line is reading it.  As per the error.  We are lmiting new Tasks but these two are approved and do not ride n other Cards - ensure to use the study as well with the plan".
- The three readings he ruled yes (:3650-3651):
  1. a smaller pitched house keeps its stored roof slope and lowers its peak;
  2. at the fitted footprint the attic is counted by the same By-law 569-2013 10.5.40.40(1) rows as today, and storeys show as wall storeys plus the attic when it counts;
  3. on lots with no floor-area limit the maximum pitched shape is itself the fitted house.
- These amend FD-2 (a) and condition C7 of 2026-11-12 ("pitched keeps its shape, so there is no pitched fitted row"; Spec 78:1226, :1230).
- RR-0730 (:3762) "yes to all" (Option 1's two views read Not yet available in full until the next engine card, :3764).

Study and validation the plan uses:
- ~/Buildo-scratch/lanes-20261203/fitted-all/STUDY.md (sections A, B, C and E, card B);
- ~/Buildo-scratch/lanes-20261203/pitched-fit/VALIDATION.md (the source of the hand-keyed answer-key values).
Plan: PLAN-495-v2 (the Implementation Plan below).

Scope:
1. Pitched members of the fitted family on the three principal types. They are tagged for the pitched run, read the pitched floor area, and are declared in fitted_family.pitched (five own closed forms under ruling 1, two copies).
2. Two per-run input rows:
 - the upper plate (flat: setback_plate_m2; pitched: attic_plate_m2, the whole floor above the main walls at the full footprint);
 - the roof allowance (flat: the parapet; pitched: roof_allowance_pitched_m, the roof rise to the peak at the kept slope).
3. The floor above the main walls recounted at the fitted footprint (floor_above_walls_fit_m2: the partial storey plus the attic, not the by-law attic alone), the total storeys with that level, and the height to the peak.
4. Uncapped lots: the maximum shape is the fitted house, under ruling (3); locked, no extra row. A0166 (no footprint, an unbounded side setback) is outside ruling 3 and refuses on all three types.
5. Two switchboard reading rows with confidence and evidence; the McProof answer key (fitted-pitched.json, 18 lines on 10 golden lots; the golden-25 key untouched); labels; two refuse words and the audit entries.
 - fitted_attic_test_changes is asserted 0; fitted_ridge_runs_other_way is expected 2 under RR-0741.
 - The two warn entries each carry a retighten condition.
6. Spec 78 and Spec 69a dated notes with the same content. They amend FD-2 (a) and C7 and quote verbatim rulings 1 to 3, RR-0741 (naming the 2 counted cases, A0553 as houseplex and as secondary suite), RR-0740 and RR-0746. Spec 133 is regenerated. Card A's "expected until card B" Option 5 audit text is re-pointed to the later Option 5 pitched card, with its 25 count pinned.
7. The family lock and the report-line locks of card A, extended to the pitched members:
 - R2 by roof_form;
 - R5, the same roof for Options 3 and 4, with the refusal set exact and the roof pairing held as test constants (RR-0746);
 - the units isolation and no-direct-read guards;
 - a parent hash over the existing 140 rows;
 - the exact ten pitched-tagged ids.
 The work-count guard holds (369 × 5 = 1,845 ≤ 1,870, 25 row-runs of room), and its measured text is refreshed.
8. The card A findings in test files this card edits (plan section 11).

Two checks the operator named (RR-0708), carried by the plan and by both review stages:
- Reality check: each pitched figure is a buildable pitched house on real golden lots.
- Independent bounds first: peak within the height limit, main walls within their limit, footprint within the maximum, depth within the buildable depth, storeys within the maximum.
- Then the identity: wall storeys times footprint, plus the floor above the walls, equals the pitched floor area.
- The figures are compared with the Option 2 figures and with the pitched run's own stored rows.
- Report-line check: a table naming, for each new row, which report option and line reads it (columns for Options 1, 3 and 4, and task-77). For Options 3 and 4, the headline and the fitted rows come from the same roof on every lot.

Not in scope:
- the report page bindings (task-503 binds Option 1 after the dev re-run; tasks 132 and 133 hold Options 3 and 4);
- storing the roof pairing as catalogue data (RR-0746: later, when the houseplex pages are built, task-132);
- Option 5's pitched copy (its own later card, RR-0740 item 2);
- the second roof direction (a later card, RR-0741 c);
- the laneway suite, the six-unit houseplex, renovation;
- any engine code change; any migration;
- the dev re-run and the O3 100-lot timing (task-496, which task-504 has joined: rehearsal, then the operator's typed GO).

Depends on: card A (task-494, BUILT, folded 0ec47667e).

Queue row: MB-116 (claimed in ~/Buildo-scratch/ids; the orchestrator writes the row on the board before launch). McFrontend id: MF-115.

Size: measured in the plan at about 182,000 characters raw, and 191,000 to 202,000 after card A's calibration.
- RR-0740 item 1 is this card's one size ruling.
- The raised ceiling is 210,000 characters of review diff, reviewed in three parts of at most 80,000 each.
- Over the ceiling the lane stops and reports.
- Never cut inside a file; no phases.

Ruled on the plan questions (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0740 (:3836, 2026-12-03), operator, verbatim: "1. raise the size 2. yes 3. i dont understand".
- 1 = this card's size limit is raised (the ruling for this card; the ceiling is in plan section 10).
- 2 = Option 5's pitched copy is its own later card.
- 3 = the question on the two lots where the other roof direction leads, which RR-0741 then answered.
- RR-0741 (:3841, 2026-12-03), operator, verbatim: "a now and c later".
- Lots whose ridge runs the other way read not available under their own refuse word and are counted now (2 golden cases).
- The second roof direction is worked out on a later card.
- RR-0746 (:3869, 2026-12-04), operator, verbatim: "1 yes 2. reco approved".
- Item 2: the pairing of which pitched fitted figures go with the roof that won stays a check in the tests on this card.
- It is stored as catalogue data later, when the houseplex pages are built (task-132).

Still open for the operator, the plan built on its recommendation meanwhile: Q1, Q4 and Q7 to Q10 of the plan, section 17.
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
Plan id: PLAN-495-v2 (replaces PLAN-495-v1; folds plan review round 1, grounder Elm-Rule-B4)

# Card B (task-495, MB-116): the pitched fitted house for Options 1, 3 and 4, built on the shared fitted family

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

What I ran for v2: git reads, and grep and Read on committed files only. Nothing was run in memory for v2. Every (X) figure below comes from the v1 in-memory runs at 3f473fbe6 and 7d3836d13. The code cites read the same at the v2 head (see §0). No test runner, hook, generator, database, Python or env file.

## 0. Head, what card A landed, corrections to the raw draft

Head: /Users/brettpreston_macmini/Buildo-wt-board, wf2/board.
- v1 was planned on 3f473fbe6 and 7d3836d13. v2 is written on 9dc8964455d062cff8faab99d977a88ecf8bab14.
- `git diff --name-only 3f473fbe6 9dc896445` lists only backlog/ files (records-only commits). So every code, seed, spec and test cite in this plan reads the same at the v2 head.
- The cites this fold changes were re-read at 9dc896445:
- layer3-catalogue.json :136-147, :221, :231, :239-283
- evaluate-l3.mjs :95-123, :524-548
- golden-25/expected.jsonl:4
- bylaw-switchboard-confidence.logic.test.ts:25
- 137_mcqueue.md:209
- 132_step_standard_handbook.md:146
- MD :3586-3655, :3755-3873
- Card A is folded (merge 0ec47667e; build 04fd3c6e1).
- No running lane changes a cited file. wf2/mcreport497, mcweb474, mcengine494 and mctool493 are all ancestors of HEAD, and none touches a Files-line path.

What card A landed, read at this head:
- fitted_family at layer3-catalogue.json:221: base, rows (7), outside, copies[garden_suite_main], totals.
- Catalogue rows: 140. The flat family rows are at :278-283 and :351-353; the Option 5 copies are at :354-362.
- audit_counts :139-147. addon_fitted_storeys_above_max has kind expected and the why text "expected until card B (MB-116) ... 25 of 66 golden cases" (:144). refuse_reasons :136.
- The family lock is increment5-fitted-family.logic.test.ts:
- F1 :131-136.
- familyViolations :23-68. Every copy maps all seven base rows (:32-33). Any undeclared `_fit` row goes red (:66).
- The C7 token check sits in the copies loop (:47-49). The C6 units isolation builds copyIds from copies only (:62-64).
- R1-R4 :80-120. R2 reads the first design_option value (:105).

Counts at this head:
- catalogue 140 (layer3-catalogue.logic.test.ts:119; index branches :122, :125)
- switchboard 183 (switchboard.logic.test.ts:41)
- stored rows 339 (determinism.logic.test.ts:76-77)
- CORE_ROWS 385 (customer-report-compute.logic.test.ts:293); runner-plan 2×385 (:116, :143, :144); runtime-loader 25×385 (:122)
- detached_house 55 (increment3-building-type.logic.test.ts:71, :75)
- reading rows READINGS.length + 20 (bylaw-switchboard-confidence.logic.test.ts:109)
- W3 bound 1,870, measured 1,695 (increment5-work-guard.logic.test.ts:17); header :8-10 "339 x 5 = 1,695; 1,695 x 1.10 = 1,864.5, rounded up"; title :155
- declared split outputs 14 (increment5-fitted-suite.logic.test.ts:165)

Corrections to the raw draft (mcfitb/PLAN-495-v1.raw.md), kept from v1:
1. Catalogue cites move by +5: storeys_fit :273→:278; attic_counted_floor_a_m2 :240→:245; half_span_a_m :234→:239; roof_pitch_a :235→:240; gfa_pitched_a_m2 :244→:249; roof_assembly_depth_b_m :251→:256; height_fit_m :277→:282.
2. The switchboard is 183 at this head, not 182, so the re-pin is 183→195.
3. The draft missed bylaw-switchboard-confidence.logic.test.ts:109 (+20→+22). It is an oracle path. Card A's build was refused by the loop gate ("oracle_moved_with_code", "oracle_door_prereg_missing") until prereg 2 carried door entries (prereg-MB-115-2.json:129-147). Here the door entries go in prereg 1.
4. The draft missed that the 69a note moves docs/specs/01-pipeline/133_bylaw_handbook.md:
 - Dated notes fold into their row (bylaw-register.mjs:5), and the handbook prints " · +N dated note" (generate-bylaw-handbook.mjs:128).
 - m.520 at Spec 133:1653-1654 gains "+1 dated note".
 - The rule map carries no note count (bylaw-rule-map.json:7640-7648), so it does not move.
5. The prereg increment is "1" (the R-LZ revert round), not "5". The gate words are checked at loop-increment.mjs:38-44.
6. Card A §14 ("pure whole-token copies"; "one output set refuses on every lot") is wrong for a correct pitched house (§2).
7. Option 5's pitched copy is not on this card (RR-0740 item 2).
8. "medium-low" is on the closed confidence list (bylaw-switchboard-confidence.logic.test.ts:25).

## 1. Rules quoted first

MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md. In MD, every ruling's verbatim text sits one line below its header line, and each cite below points at the verbatim line.

- RR-0707 (MD:3644): "I do approve it - but let's look forward we need a fitted house for all the options and we still need the report to be calculated within 40 seconds. ..."
- RR-0708 (MD:3649): "yes to all. ... the calculations are accurate and properly correspeond with the optin - Reality check will be key but also a double check on which report line is reading it.  As per the error. We are lmiting new Tasks but these two are approved and do not ride n other Cards - ensure to use the study as well with the plan".
- Asked (MD:3650): 1 the roof slope is kept and the peak lowered; 2 the attic is counted by the same 10.5.40.40(1) rows, and storeys = wall storeys plus the attic when it counts; 3 on uncapped lots the maximum pitched shape is the fitted house.
- MD:3651: "Ruled: yes to 1 to 4."
- RR-0730 (MD:3762), verbatim: "... yes to all ...". Recorded at MD:3764: Option 1's two views read Not yet available in full until the next engine card.
- RR-0705 (MD:3635): "its exactly the same calcualtion with one or two differences".
- RR-0696 (MD:3589): "9 y" = Options 3 and 4 store which roof form leads (MD:3590). RR-0746 item 2 has since ruled when that pairing is stored (below).
- RR-0740 (MD:3836), verbatim: "1. raise the size 2. yes 3. i dont understand".
- 1 raises this card's size limit (§10).
- 2: Option 5's pitched copy is its own later card.
- 3 asked about the two lots where the other roof direction leads (MD:3837); RR-0741 answered it.
- RR-0741 (MD:3841), verbatim: "a now and c later".
- (a) On lots whose ridge runs the other way, the pitched fitted figures read not available and the lots are counted.
- (c) The second roof direction is worked out on a later card (MD:3843).
- RR-0746 (MD:3869), verbatim: "1 yes 2. reco approved".
- Item 2 was asked as: should the pairing of which pitched fitted figures go with the roof that won be stored as data in the by-law catalogue now, or left as a check inside the tests on this card and stored later when the houseplex pages are built. The recommendation was to leave it in the tests on this card.
- Ruled (MD:3871): the pairing stays a check in the tests on task-495; it is stored later, when the houseplex pages are built.
- RR-0737 (MD:3820-3822): task-504 joins task-496 (the dev recompute card). The J9 hold is gone; the typed GO and the rehearsal still apply.
- Size rules:
- Spec 137 §7.1 (137_mcqueue.md:209): "about 80,000 characters of diff per part, two parts at most, no phases; a larger piece is its own card ...; a size ruling is made once per card (RR-0688 item 1, RR-0702)".
- RR-0722 (MD:3720-3723) is the form card A used.
- Step standard (132_step_standard_handbook.md:146): "A metric that is never zero is WARN with a stated retighten condition".
- Repo rules:
- 124a R-IZ (:992) and R-KM (:1029).
- MCBYLAWS-QUEUE.md:107 (a changed assertion is a ruling) and :109 (prereg alone).
- 69a: M-61 :121, M-384 :530, M-461 :609, M-464 :612, M-470 :618, M-473, M-477 :625, M-481 :629, M-520 :701.
- 08_agents.md:500 ("Every lock is proven in BOTH directions").
- Conditions (CONDITIONS-FD1-6.md):
- FD-2 (a) and C7 are amended by RR-0708 for the pitched rows. The C7 phrase "pitched keeps its shape, so there is no pitched fitted row" is quoted from Spec 78:1230, not from M-520.
- C9 is the steep-pitch warning.
- Still binding: C1, C2, C4, C6, C14-C17, C20, C21.
- Spec 78 :1226 and :1230 are amended by a dated note after :1232, with the prior text kept.
- Serves: accurate, scalable, standardized, understandable.

## 2. Facts (R = read, X = run in memory at the v1 heads)

- (R) Runs:
- A tagged row runs in its own run (rows.js:211-225).
- A tagged row on an unlisted class returns not_modelled first (rows.js:453).
- Stored rows are those whose building_type lists the type (rows.js:552).
- (R) The leading roof is already stored:
- The increment-2 revision of gfa_max_m2 is best_of(gfa_flat_m2; gfa_pitched_a_m2; gfa_pitched_b_m2; ceiling) (catalogue :231).
- gfa_pitched_m2 is best_of(gfa_pitched_a_m2; gfa_pitched_b_m2; ceiling) (catalogue, the gfa_pitched_m2 row).
- best_of adds `headline:<winner>` (evaluate-l3.mjs:188) and drops or lower-bounds a refused candidate (evaluate-l3.mjs:162-166).
- flags is TEXT[] (migrations/309_parcel_maxbld_scenarios.sql:31).
- (R) Pitched geometry:
- half_span_a = width ÷ 2 (:239); roof_pitch_a = (H − Hw) ÷ half_span_a, capped (:240). So the peak at full span sits at the height limit by construction.
- The attic rows are linear in the footprint at a fixed width (:245).
- Ridge b's rafter span reads depth (:254, :256), so it has no closed form under ruling 1.
- attic_variant_block_a_m2 (:248) is wall_storeys × Fmax, plus storeys_above_wall × (1 − main_wall_side_share) × Fmax, plus the share × the counted attic floor. So the part above the wall storeys is a partial storey plus an attic, not the by-law attic alone (attic_counted_a_m2, :250).
- (R) The expression language:
- `if(<cond>; <a>; <b>)` is its one branching form. It has `>`, `≥`, `<`, `≤`, `and` and `refuse(<word>)`, already used as `if(half_span_a_m > lv(...); refuse(no_cited_rafter_span); ...)` at :241 and :256 (evaluate-l3.mjs:524-548).
- A condition that reads a refused row returns that refusal as it stands (evaluate-l3.mjs:541-545; minMax :107).
- There is no "is computed" test (evaluate-l3.mjs:100-107). Refuse words are frozen from the file at load (dsl.mjs:54).
- (X) Which roof leads gfa_max_m2, over the 75 cases (25 lots × 3 types):
- flat leads in 46 computed cases;
- ridge a leads in 23 (detached 2, houseplex 12, secondary suite 9);
- ridge b leads in 2 (A0553 houseplex and secondary suite);
- A0166 × 3 have no footprint (an unbounded side setback);
- the 75th case is the one case whose ridge-a rafter span is over the cited table (no_cited_rafter_span).
- So 69 computed plus 6 refused = 75.
- (X) A pure copy (card A §14) on A0175 detached gives 2 × 76.626, and the same rows then count 68.259 of attic: 221.511 against G 153.252.

## 3. The change (data only; no engine code)

split.js, rows.js and catalogue.js are untouched (M-384, R-KM), so J2 does not fire.

Every new row is appended at rows 140-149 and carries:
- form expr, increment "5", envelope false, design_option {roof_form: pitched};
- the three principal types;
- switch formula:<id>, on;
- non-empty clauses, rules and example_ids (layer3-catalogue.logic.test.ts:136-138);
- a reading.

### 3.1 Per-run inputs (scope 2)

| run | upper plate | roof allowance |
|---|---|---|
| flat (unchanged) | setback_plate_m2 | lv(s1_parapet_m) |
| pitched | attic_plate_m2 | roof_allowance_pitched_m |

- attic_plate_m2 = `if(gfa_pitched_m2 > gfa_pitched_a_m2; refuse(fitted_ridge_runs_other_way); if(wall_storeys < storeys_max; max(attic_variant_noblock_a_m2; attic_variant_block_a_m2) − wall_storeys × footprint_max_m2; 0 m2))`. This row is the whole floor above the wall storeys at the full footprint: the partial storey plus the counted attic. Its label says so (§3.6).
- roof_allowance_pitched_m = `if(gfa_pitched_m2 > gfa_pitched_a_m2; refuse(fitted_ridge_runs_other_way); l2(main_wall_height_m) − min(wall_storeys; storeys_max) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) − lv(s1_floor_assembly_m) − lv(s2_first_floor_above_grade_m) + roof_pitch_a × half_span_a_m)` (M-477 datum)

### 3.2 Members (scopes 1, 3, 4); G = gfa_pitched_m2

Closed form under ruling 1:
- u = attic_plate ÷ Fmax (a constant)
- n = max(⌈(G − P) ÷ Fmax⌉, 1), asserted ≤ min(ws, smax)
- F = G ÷ (n + u)
- floor above the main walls = u × F (the partial storey plus the attic, at the fitted footprint)
- storeys = n + the level above the walls
- walls = Hw − (ws′ − n) × 2.512 (a prose gloss: the catalogue uses lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m))
- peak = walls + pitch_a × half_span_a

The row v1 called attic_counted_fit_m2 holds the whole floor above the wall storeys, not the by-law attic: on A0175 it is 72.201, while the by-law attic at that footprint is 47.88. It is renamed floor_above_walls_fit_m2, everywhere (§3.3, §3.5, §3.6, §4, §5, §7, the fixture). The by-law attic at the fitted footprint is not stored, and no row is added for it (R-IZ). It is used only inside the fitted_attic_test_changes test and as a check figure in §4.

The ridge guard:
- Every own and extra row below carries `if(gfa_pitched_m2 > gfa_pitched_a_m2; refuse(fitted_ridge_runs_other_way); ...)` as its outermost branch, in its own expression. The two copied members cannot carry it without breaking the copy identity (F4), so they refuse through their input footprint_fit_pitched_m2.
- It never compares the ridge-b row (gfa_pitched_b_m2) directly. A comparison that reads a refused row takes that refusal (§2). Ridge b is refused with no_cited_rafter_span on lots where ridge a computes (A0561, pitched-fit/VALIDATION.md:76), and a direct comparison would wrongly refuse every pitched member there.
- gfa_pitched_m2 > gfa_pitched_a_m2 holds exactly when ridge b wins the pitched best_of.
- Shorthand used in the table: `RG(…)` stands for `if(gfa_pitched_m2 > gfa_pitched_a_m2; refuse(fitted_ridge_runs_other_way); …)`.

| member | kind | expression |
|---|---|---|
| wall_storeys_fit_pitched | own | `RG(flag(fitted_shape_chosen; if(max(ceil((gfa_pitched_m2 − attic_plate_m2) ÷ footprint_max_m2); 1 storeys) > min(wall_storeys; storeys_max); refuse(fitted_storeys_above_max); max(ceil((gfa_pitched_m2 − attic_plate_m2) ÷ footprint_max_m2); 1 storeys))))` |
| footprint_fit_pitched_m2 | own | `RG(gfa_pitched_m2 ÷ (wall_storeys_fit_pitched ÷ 1 storeys + attic_plate_m2 ÷ footprint_max_m2))` |
| floor_above_walls_fit_m2 | own (extra) | `RG(if(attic_counted_a_m2 > 0 m2 and attic_counted_a_m2 × (footprint_fit_pitched_m2 ÷ footprint_max_m2) < l2(attic_qualifying_area_m2); refuse(fitted_attic_test_changes); attic_plate_m2 × (footprint_fit_pitched_m2 ÷ footprint_max_m2)))` |
| storeys_fit_pitched | own | `RG(flag(fitted_shape_chosen; wall_storeys_fit_pitched + if(floor_above_walls_fit_m2 > 0 m2; if(attic_variant_block_a_m2 > attic_variant_noblock_a_m2; storeys_above_wall; 1 storeys); 0 storeys)))` |
| depth_fit_pitched_m | copied | `footprint_fit_pitched_m2 ÷ front_rear_wall_width_m` |
| height_fit_pitched_m | own | `RG(…)` around the height_fit_m text (:282), with storeys_fit → wall_storeys_fit_pitched and lv(s1_parapet_m) → roof_allowance_pitched_m; same refuse word |
| rear_yard_fit_pitched_m | copied | `lot_depth_m − front_setback_used_m − depth_fit_pitched_m` |
| main_wall_height_fit_pitched_m | own | `RG(if(regulated(main_wall_height_m) and l2(main_wall_height_m) − (min(wall_storeys; storeys_max) − wall_storeys_fit_pitched) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m)) > l2(main_wall_height_m); refuse(fitted_main_wall_above_max); l2(main_wall_height_m) − (min(wall_storeys; storeys_max) − wall_storeys_fit_pitched) × (lv(s1_ceiling_min_m) + lv(s1_floor_assembly_m))))` |

- (X, v1) validateCatalogue = [] for all 10 rows without the guard, with each refuse word tried under a stand-in. With the guard and the two words in refuse_reasons, the lane re-runs validateCatalogue in P7.
- Ruling 3 needs no extra row. (X) 47 of 47 uncapped cases equal the max shape.
- Two new refuse words join refuse_reasons (:136):
- fitted_attic_test_changes, asserted (C15). (X) 0 golden cases; the smallest scaled attic is 29.79 (A0561 detached).
- fitted_ridge_runs_other_way, expected 2 (RR-0741 (a)).
- fitted_storeys_above_max on the pitched wall storeys is now an asserted bound with count 0. It no longer carries the ridge-b cases.

### 3.3 Family declaration (scope 7), in fitted_family (:221)

```json
"pitched": {
"$comment": "MB-116 (RR-0708 rulings 1 to 3; RR-0741 (a)): one pitched member per family row; copied members equal base after inputs ∪ members; own members are closed forms under ruling 1 and carry the ridge guard (fitted_ridge_runs_other_way); locked by increment5-fitted-pitched P2-P7 and the family test F4",
"design_option": {"roof_form": "pitched"},
"building_type": ["detached_house", "detached_houseplex", "house_with_secondary_suite"],
"inputs": {"gfa_flat_m2": "gfa_pitched_m2", "setback_plate_m2": "attic_plate_m2", "lv(s1_parapet_m)": "roof_allowance_pitched_m"},
"members": {"storeys_fit": "storeys_fit_pitched", "footprint_fit_m2": "footprint_fit_pitched_m2", "depth_fit_m": "depth_fit_pitched_m", "height_fit_m": "height_fit_pitched_m", "rear_yard_fit_m": "rear_yard_fit_pitched_m", "wall_storeys_fit": "wall_storeys_fit_pitched", "main_wall_height_fit_m": "main_wall_height_fit_pitched_m"},
"copied": ["depth_fit_m", "rear_yard_fit_m"],
"own": {"storeys_fit": "...", "footprint_fit_m2": "...", "height_fit_m": "...", "wall_storeys_fit": "...", "main_wall_height_fit_m": "..."},
"extra": ["floor_above_walls_fit_m2"],
"inputs_rows": ["attic_plate_m2", "roof_allowance_pitched_m"]
}
```

- No roof pairing map is stored. RULED (RR-0746): the pairing stays a check in the tests on task-495 (test constants in R5) and is stored later, when the houseplex pages are built (task-132).
- Card A's comment "Card B (MB-116) appends its copies here" is replaced by one naming the pitched block and saying that Option 5's pitched copy goes to its own later card (RR-0740 item 2).

### 3.4 Switchboard (M-481)

- 10 formula rows (ruling "M-378; RR-0708").
- reading:pitched_fit_kept_slope, medium.
- Evidence: RR-0708 ruling 1 (MD:3650-3651), and the by-law basis for a lowered peak at the same slope: M-461 (69a:609, the pitch read from the height and main-wall limits over the half span) and M-477 (69a:625, the attic and roof datum at the main-wall top).
- The golden peak count is not cited as evidence: the peak is within the limit by construction (:240 caps the pitch).
- reading:pitched_fit_attic_recount, medium-low. Evidence: RR-0708 ruling 2; M-464 rests on reading:attic_share_over_1_4m (low); 0 of 69 computed cases change the attic test.
- Readings by row:
- wall storeys and storeys carry reading:fitted_house_storey_rule;
- footprint, depth, rear and the floor above the walls carry the attic recount;
- height and walls carry the kept slope.
- Trap: the evidence must not contain a C8 to C19 token (D5, bylaw-switchboard-confidence.logic.test.ts:105-107).

### 3.5 Audit entries (after :147), and the Option 5 entry re-pointed

| key | row | reason | kind | golden count (X) |
|---|---|---|---|---|
| pitched_fitted_ridge_runs_other_way | wall_storeys_fit_pitched | fitted_ridge_runs_other_way | expected (RR-0741 (a)) | 2 |
| pitched_fitted_storeys_above_max | wall_storeys_fit_pitched | fitted_storeys_above_max | asserted | 0 |
| pitched_fitted_attic_test_changes | floor_above_walls_fit_m2 | fitted_attic_test_changes | asserted | 0 |
| pitched_fitted_height_above_max | height_fit_pitched_m | fitted_height_above_max | asserted | 0 |
| pitched_fitted_main_wall_above_max | main_wall_height_fit_pitched_m | fitted_main_wall_above_max | asserted | 0 |
| pitched_fitted_storeys_above_three | storeys_fit_pitched | (above 3) | warn (C6) | 19 |
| pitched_fitted_roof_pitch_above_one | roof_pitch_a over computed cases | (above 1) | warn (C9 form) | 9 among computed |

- The why text of pitched_fitted_ridge_runs_other_way: "expected, RR-0741 (a now, c later): on lots whose ridge runs the other way the pitched fitted figures read not available and are counted; 2 of 75 golden cases (A0553 as detached_houseplex and as house_with_secondary_suite); ends at the later second-roof-direction card (RR-0741 c)".
- The count of 2 is raised directly in wall_storeys_fit_pitched's own expression, so it does not depend on an inherited reason.
- Whether the audit counter also counts an inherited reason (the copied members, depth and rear) is UNVERIFIED.
- It is the first thing the lane proves, with a red test (P6a, §7), before it relies on any count.
- If the proof fails, the lane stops and reports to the orchestrator. It does not move the guard or change a count on its own.
- Each warn entry states its retighten condition in its why text:
- storeys above three: "WARN with count 19 of 69 computed golden cases; retighten to an asserted bound with ceiling_max at the dev re-run count once task-496 has run and the operator has reviewed the count";
- pitch above one: "WARN with count 9 of 69 computed; retighten to asserted when the C9 steep-pitch reading is ruled, at the ruled pitch".
- addon_fitted_storeys_above_max (:144) stays expected, with the same count.
- Its why text "expected until card B (MB-116)" is re-pointed to the later Option 5 pitched card, with the 25 count pinned beside it: "expected until the Option 5 pitched card (RR-0740 item 2): the flat copy refuses where the pitched form leads, 25 of 66 golden cases; the page shows no flat house under a pitched-led total".
- The same re-point goes in the Spec 78 and 69a notes (§3.7) and in the prereg 1 notes (§8 B).

### 3.6 Labels: 10 entries in row-labels.json

- storeys_fit_pitched "Storeys (fitted, pitched, with the floor above the main walls)"
- wall_storeys_fit_pitched "Storeys below the main walls (pitched)"
- footprint_fit_pitched_m2 "Footprint (fitted, pitched)"
- depth_fit_pitched_m "Building depth (fitted, pitched)"
- height_fit_pitched_m "Height to the peak (fitted, pitched)"
- rear_yard_fit_pitched_m "Rear setback (fitted, pitched)"
- main_wall_height_fit_pitched_m "Main wall height (fitted, pitched)"
- floor_above_walls_fit_m2 "Floor area above the main walls (fitted, pitched; partial storey and attic)"
- attic_plate_m2 "floor above the main walls at the full footprint (pitched upper plate, not shown)"
- roof_allowance_pitched_m "roof allowance (pitched, not shown)"

### 3.7 Spec notes (scope 6)

- Spec 78: a dated note after :1232, with the prior text kept. It carries:
- RR-0707 and RR-0708 verbatim (MD:3644, :3649) and the three rulings (MD:3650, :3651);
- the amendment of FD-2 (a) and C7 for the pitched members only, quoting C7 from Spec 78:1230;
- RR-0741 verbatim (MD:3841), naming the 2 counted cases (A0553, parcel 428050, as detached_houseplex and as house_with_secondary_suite) under fitted_ridge_runs_other_way;
- RR-0740 verbatim (MD:3836): item 1 the size, item 2 Option 5's pitched copy on its own later card, with the note that the 25 Option 5 refusals (addon_fitted_storeys_above_max) persist until that card;
- RR-0746 verbatim (MD:3869): the roof pairing stays in the tests on this card and is stored when the houseplex pages are built;
- the rows, the readings and the two refuse words, by name.
- Spec 69a: a `| | *Dated note ...*` row directly after :701 (M-520), in the form of the 154 existing note rows.
- The 69a note carries the same content as the Spec 78 note: rulings 1 to 3 verbatim, the FD-2 (a) and C7 amendment, RR-0741, the Option 5 later-card ruling RR-0740, RR-0746 and the 2 counted cases.
- Its first cell is empty, so decision-log arm K does not fire (decision-log.mjs:71-77). The note moves Spec 133.

### 3.8 Order within commit D

catalogue → switchboard → labels → spec notes → tests, fixture, the work-guard refresh and re-pins → generators (§9) → panel → loop record, last.

## 4. Worked numbers (X; the key values are hand-keyed from pitched-fit/VALIDATION.md)

Option 1 (detached_house/pitched), against Option 2 (the flat fitted rows). In the table, "floor above walls" is floor_above_walls_fit_m2. "By-law attic at F" is attic_counted_a_m2 × F ÷ Fmax, a check figure only, not stored.

| lot (parcel) | Option 2: storeys / footprint / depth (GFA) | Option 1: wall storeys + level = storeys / footprint / depth / floor above walls / peak / rear / walls | check |
|---|---|---|---|
| A0175 (173273) | 2 / 76.626 / 13.189 (153.252) | 1+1=2 / 81.051 / 13.95 / 72.201 / 5.976 / 15.25 / 3.476 | 81.051 + 72.201 = 153.252; by-law attic at F 47.88 (58.35 × 81.051 ÷ 98.77); peak ≤ 11; walls ≤ 8.5 |
| A0561 (461807) | 4 / 52.332 / 14.659 (199.33) | 3+1=4 / 51.376 / 14.391 / 45.203 / 11.0 / 20.419 / 8.5 | peak and walls at their limits; pitch 1.401 warns |
| A0170 (258388) | 2 / 121.735 / 12.508 (243.47) | 1+1=2 / 121.735 / 12.508 / 121.735 / 6.988 / 12.372 / 4.488 | |
| A0097 (274216), pitched leads | 3 / 160.928 / 17 (flat 456.278) | 2+1=3 / 160.928 / 17 / 160.928 / 9.0 / 11.11 / 7.0 | max shape; G 482.783 |
| A0179 (120669), uncapped | 3 / 79.151 / 13.53 (221.072) | 2+1=3 / 79.151 / 13.53 / 79.15 / 9.5 / 7.5 / 7.0 | max shape; G 237.452 |
| A0553 (428050) | 3 / 51.166 / 4.622 (153.498) | 2+1=3 / 53.31 / 4.816 / 46.878 / 8.488 / 8.174 / 5.988 | |

Options 3 and 4 where pitched leads, one row per option:

| lot | option (type) | headline | pitched set: wall + level / footprint / depth / floor above walls / peak / rear / walls |
|---|---|---|---|
| A0175 | Option 3 (detached_houseplex) | 384.294 (flat 378.812) | 3+1 / 98.77 / 17 / 87.984 / 11 / 12.2 / 8.5 |
| A0175 | Option 4 (house_with_secondary_suite) | 384.294 | 3+1 / 98.77 / 17 / 87.984 / 11 / 12.2 / 8.5 |
| A0561 | Option 4 (house_with_secondary_suite) | 235.469 | 3+1 / 60.69 / 17 / 53.399 / 11 / 17.81 / 8.5 |
| A0097 | Option 3 (detached_houseplex) | 562.02 | 2+1 / 187.34 / 17 / 187.34 / peak 10 / 11.11 / walls 7.5 |
| A0097 | Option 4 (house_with_secondary_suite) | 562.02 | 2+1 / 187.34 / 17 / 187.34 / peak 9 / 11.11 / walls 7 |
| A0553 | Option 3 and Option 4 | 237.362 (ridge b leads) | not available: fitted_ridge_runs_other_way on all ten rows (RR-0741 (a)) |

- The A0097 split by option is my reading: the houseplex has height 10 and main wall 7.5, and the secondary suite has the detached limits 9 and 7, as Option 1's A0097 row shows. The lane confirms it by hand from each type's l2(height_m) and l2(main_wall_height_m) before commit C. I have not verified it.
- The pitched members reach Options 3 and 4 only through the headline word (headline:gfa_pitched_a_m2 on gfa_max_m2). Option 2 and the flat rows (:278-283) stay flat-tagged.

Refused cases, with the reason per type:
- A0166 (parcel 119522) on all 3 types.
- A0166 has an unbounded side setback, so no footprint and no maximum shape exist. A0166 is outside ruling 3 and outside the 47: ruling 3 is about lots with no floor-area limit on a bounded envelope.
- Per type, the pitched members inherit the refusal of footprint_max_m2:
  - detached_house: the golden key's footprint reason "side_setback_m=unlimited_in_arithmetic" (golden-25/expected.jsonl:4);
  - detached_houseplex: the same chain (the key's houseplex gfa is not_evaluated, :4);
  - house_with_secondary_suite: the same chain (not in the golden key; asserted by P3).
- A0553 houseplex and secondary suite: fitted_ridge_runs_other_way (the 2 counted).
- The 75th case: no_cited_rafter_span on ridge a. All ten rows refuse.

All 75 cases:
- 69 computed; 6 refused (A0166 × 3, the 2 ridge-b cases, the 1 no_cited_rafter_span case).
- Independent bounds, with 0 breaches:
- storeys ≤ smax; F ≤ Fmax; depth ≤ buildable_depth;
- peak ≤ height_max; walls ≤ the main-wall limit;
- the by-law attic at F ≥ l2 area wherever it counted at full size.
The identity n×F + floor above walls = G also holds.
- Height not evaluated 6; floor above walls > 0 in 35; above 3 storeys 19; pitch above 1 9; uncapped 47 of 47 at the max shape.
- Options 3 and 4 (50 cases): the set the headline word names has the headline's area in 46 of 46 computed; 4 not available (A0553 × 2, A0166 × 2).

Not run: the step end to end, the database, the real refuse words, timing.

## 5. Report-line table (future bindings; o1 shows Not yet available until task-503, RR-0730)

Sections in report-page.json: o1 detached_house/pitched (:492); o2 (:1159); o3 detached_houseplex (:1772); o4 house_with_secondary_suite (:2233).

| new id | o1 reads it (line) | Option 3 column (o3, :1772) | Option 4 column (o4, :2233) | other readers | binding card |
|---|---|---|---|---|---|
| storeys_fit_pitched | side B9.2 (:640), size B9.2 (:807) | none today; later by the headline word when pitched leads | none today; same | — | o1 task-503; o3 task-132; o4 task-133 |
| wall_storeys_fit_pitched | side (:651), size (:818) | none today; same | none today; same | — | same |
| footprint_fit_pitched_m2 | above B9.11 (:569), size (:840) | none today; same | none today; same | task-77 reads footprint_fit_pitched_m2 when the headline word is pitched (STUDY.md:139) | same, plus task-77 |
| depth_fit_pitched_m | above B9.17 (:580), size (:907) | none today; same | none today; same | — | same |
| height_fit_pitched_m | side B9.3 (:662), size (:829); "to the peak" | none today; same | none today; same | — | same |
| rear_yard_fit_pitched_m | above B9.15 (:624), size (:885) | none today; same | none today; same | — | same |
| main_wall_height_fit_pitched_m | side B9.18 (:673), size (:918) | none today; same | none today; same | — | same |
| floor_above_walls_fit_m2 | none today | none today | none today | — | none |
| attic_plate_m2, roof_allowance_pitched_m | none (R1 forbids) | none | none | — | — |

- The per-row line numbers in o3 and o4 are chosen by the binding cards. Today the o3 and o4 sections bind no family row (R2b).
- The o1 headline B6 binds gfa_pitched_m2, and the set's area equals it (P2): one roof.
- o3 and o4 have the headline gfa_max_m2, the best of three roofs. A page card (tasks 132, 133) binds the pitched set only where the headline word is headline:gfa_pitched_a_m2. RULED (RR-0746): on this card that roof pairing is test constants in R5; it is stored when the houseplex pages are built (task-132).
- o2 (:1159) binds the flat rows and may not bind a pitched member (R2).

Locks, in the family test:
- R1 + inputs_rows. Planted: o1 → attic_plate_m2 red.
- R2 by roof_form. Planted: o1 → storeys_fit red; o1 → storeys_fit_pitched green; o2 → storeys_fit_pitched red.
- R2b. Planted: o3 → storeys_fit_pitched red.
- R5 (new), on houseplex and secondary suite × 25 lots:
- Where the headline word names ridge a, the pitched set has area = headline.
- R5 asserts the refusal set equals the ruled set exactly: A0553 and A0166 on houseplex and secondary suite, the 4 not-available cases, and no other. Any other refusal is red.
- Planted: the flat set on A0175 houseplex (378.812 ≠ 384.294) red; a flat fallback on A0553 red; an extra refusal on A0175 houseplex red.

## 6. The 40 seconds

- Rows per type (X): detached 65, houseplex 74, secondary suite 65; the garden-suite types unchanged at 55. A0175's six types total 369 (was 339).
- No at_choice row is added, so W1 and W2 do not move.
- W3b = 369 × 5 = 1,845 ≤ 1,870: green, no ruling. That leaves 25 row-runs of room in the rows-times-runs measure, which is 5 more stored rows on A0175's six types.
- The 40 seconds is carried by a count bound only. This card measures no time. An overrun is caught by W3 going red before commit, not by any runtime behaviour.
- The work-guard file (increment5-work-guard.logic.test.ts) is on the Files line. Its measured constant (:17), its title (:155) and its header (:8-10) are refreshed to 369 x 5 = 1,845, in the same form as now ("369 x 5 = 1,845; bound 1,870 kept"). The bound and the assertions are unchanged.
- The owed O3 100-lot timing belongs to task-496, the dev recompute card that task-504 has joined (RR-0737, MD:3820-3822). It runs on a head holding task-495 (STUDY.md:134), after the rehearsal and the operator's typed GO.

## 7. Tests first

New: increment5-fitted-pitched.logic.test.ts.
- SPEC LINK: Spec 78 P5 :1226, :1230 and the new note; 69a M-520, M-461, M-464, M-473, M-477, M-481; MB-116.
- Red on the parent at P1.
- Its order checks independent geometry and bounds first, then the identity.

P1, the McProof answer key:
- fitted-pitched.json IS the McProof answer key for scope 5, in the way fitted-walls-rear.json was card A's oracle for its three rows.
- The key lines are hand-keyed from pitched-fit/VALIDATION.md. VALIDATION.md is the source of the independent hand-keyed values (the lot inputs and the full-footprint pitched rows). They are worked by hand into the fitted figures, as the reality seat did, and never copied from an engine run.
- Tolerance 0.001 m and 0.001 m², exact storeys. 18 lines on 10 lots:
- detached_house:
  - A0175, A0561, A0170, A0097, A0179, A0553;
  - A0375, the lot with counted attic 0 and plate above 0 (VALIDATION.md:77 gives attic 0). Its line shows the shown value and the storeys, n plus the level above the walls;
  - A0182, one m.473 mechanical-attic lot, from the five A0182, A0203, A0205, A0229, A0277 (increment2-revisions.logic.test.ts:171). It shows that no storey is added for an attic that stays outside the floor area;
  - the no_cited_rafter_span case;
  - A0166.
- detached_houseplex: A0175, A0097, A0553 (fitted_ridge_runs_other_way), A0166.
- house_with_secondary_suite: A0561, A0097, A0553 (fitted_ridge_runs_other_way), A0166.
- If A0375's plate works out to 0 by hand, the lane takes the first golden case with attic_counted_a_m2 = 0 and attic_plate_m2 > 0 and names it in the fixture. If no such case exists, it plants one as a hand-built input vector.
- The lot id of the no_cited_rafter_span case is written in from the P2 sweep before commit C.
- The other cases are not keyed; P2 and P6 count them on the 25 lots. The golden-25 key is untouched.

P2, bounds first:
- On every computed case, independent of the engine's G: the full-size attic rows are re-run at the fitted footprint, and the test asserts peak ≤ height_max_m; walls ≤ l2(main_wall_height_m); F ≤ Fmax; depth ≤ buildable_depth_m; storeys ≤ storeys_max.
- Then the identity n×F + floor above walls = G, and the §4 counts.
- On the no_cited_rafter_span case, all ten rows refuse: each row is asserted not evaluated, not only the set.
- The ridge lock: on every case where ridge b leads (A0553 houseplex and secondary suite), all ten rows are not evaluated with fitted_ridge_runs_other_way, and no pitched figure is emitted where ridge b leads.
- Planted: the guard deleted from an in-memory catalogue copy → a figure appears on A0553 → red.
- Planted: a pure copy gives 221.511 on A0175 → red.

P3:
- On the 47 uncapped cases, every set equals the max shape. Planted: A0175 is not the max shape.
- A0166 is asserted separately: a refusal on each of the three types, with the reason per type in §4.

P4:
- height − walls = roof_pitch_a × half_span_a, and roof_pitch_a is unchanged.
- Planted: "peak at the limit" (5.976 → 11) → red.

P5:
- floor above walls = plate × F ÷ Fmax; storeys = n + level; the scaled by-law attic ≥ l2 area wherever it counted.
- The planted defect for P5 is the floor above the walls not rescaled at the fitted footprint (the plate taken at Fmax) → red on A0175 (87.984 vs 72.201).

P6a, first, before any count is relied on:
- A red test proving that the audit counter counts the ridge refusal on wall_storeys_fit_pitched, and showing whether it also counts an inherited reason on depth_fit_pitched_m.
- If the direct raise is not counted as expected, the lane stops and reports.

P6:
- Audit counts: ridge 2; storeys above max 0; attic test 0; height 0; main wall 0; above three 19; pitch above one 9.
- The planted defect for P6 is a wrong expected count (ridge 3) in a copy of the audit entries → red.

Refusal plants: one planted vector per new refuse word and branch, each asserting the refusal through the seam card A used (increment5-fitted.logic.test.ts:109-114):
- fitted_attic_test_changes: on A0175, l2(attic_qualifying_area_m2) is set to 47.89, so the scaled by-law attic (47.88) sits just under it while the full-size attic (58.35) still counts. This fires the real word fitted_attic_test_changes; floor_above_walls_fit_m2 and storeys_fit_pitched are asserted refused.
- fitted_height_above_max on height_fit_pitched_m: lv(s2_first_floor_above_grade_m) is raised.
- fitted_main_wall_above_max on main_wall_height_fit_pitched_m, and fitted_storeys_above_max on wall_storeys_fit_pitched: an in-memory catalogue copy sets wall_storeys_fit_pitched above min(wall_storeys; storeys_max).
- fitted_ridge_runs_other_way: the real A0553 cases.

P7:
- Tags, types, readings, switches; validateCatalogue = [].
- The exact set of the ten pitched-tagged increment-5 ids, so a lost tag is red.
- One parent hash over rows 0 to 139, the existing switchboard entries 0 to 182, and the existing audit entries except the re-pointed why text of addon_fitted_storeys_above_max. That why text is asserted on its own: the new text and the 25 count.

Extended family test (red at F4):
- F4, the pitched block: each family row has one member; copied members equal the base after inputs ∪ members; own members are listed with reasons; extra and inputs_rows exist.
- The units isolation and the no-direct-read guard are extended to the pitched members:
- copyIds (:63) gains the seven pitched member ids and floor_above_walls_fit_m2;
- the C7 token check (:47-49) runs on the pitched members too;
- planted reds: units_pitched_a reading storeys_fit_pitched; footprint_fit_pitched_m2 reading gfa_flat_m2; height_fit_pitched_m reading gfa_max_m2.
- `declared` gains the members, extra and inputs_rows (:29, :66).
- F3 plants: a changed token on depth_fit_pitched_m; an undeclared `*_fit_pitched`; a member dropped from copied.
- R1, R2, R2b and R5 as in §5 (R5's roof pairing as test constants, RR-0746); the carried fixes (§11).

Named re-pins (the comments name MB-116 / RR-0708 and the ten new ids):
- layer3-catalogue :119 140→150. A new first branch at :121-127: rows ≥ 140 are increment 5 on the principal types; the 131-139 branch is kept. PINNED_SHA for catalogue and switchboard (buildingTypes unchanged).
- switchboard :41 183→195; title :39 corrected.
- bylaw-switchboard-confidence :109 +20→+22 (the oracle door is in prereg 1).
- determinism :76-77 339→369; title :73 corrected.
- increment3-building-type :71, :75 55→65.
- customer-report-compute :293 385→415.
- runner-plan :116, :143, :144 2×385→2×415.
- runtime-loader :122 25×385→25×415.
- increment5-work-guard :17 measured 1_695→1_845, title :155 and header :8-10 (§6).

Green by grep:
- increment2-revisions :170 (the flat list only; the pitched side is P7).
- increment5-fitted :14, :77-81 (fixed list; flat rows only; the pitched C6 is in F4 and P7).
- option-runs OR-5 :268 (rows.js:453 returns first).
- increment5-fitted-suite :165.
- spec133-bylaw-handbook :177 after regeneration.

If any count differs, or a test is not red at its designed assertion, the lane STOPS.

## 8. Commits

O1, orchestrator:
- The Description from DESC-495-v2.
- The MB-116 row in .cursor/MCBYLAWS-QUEUE.md (Next free id stays MB-117).
- Claim MF-115 and write its row (Next free id MF-116).
- Claim round-237, round-238 and round-loop1-89.
- Plan review, then OPT (RR-0695). Lane mcengine495.

A: prereg-MF-115-1.json (round 237, rules as prereg-MF-112-1, zero moves), docs/reports/panels/MF-115.json, the task file.
- Message: `docs(135_mcfrontend_decisions_register): MF-115 prereg and panel record (task-495 commit A)`

B: prereg-MB-116-1.json, alone with the task file.
- Round 238; increment "1".
- rules [M-461, M-464, M-470, M-473, M-477, M-481, M-520, M-404, M-425, M-459, M-321, R-MA]; oracle §4; expected_repin §7.
- expected_value_changes: two door entries for bylaw-switchboard-confidence :109 (old line → null; null → new line), ruling M-481, ruling_ref CHAT-225.Q-CONF, in the prereg-MB-115-2.json:129-147 form.
- expected_unchanged and expected_floors, in the prereg-MB-115-2.json:128 form, naming:
- every row of the 172, 4d and cumulative sets (class and City figure);
- every existing golden-25 row value;
- the flat fitted rows (:278-283, :351-353);
- the Option 5 copies (:354-362), with their 25 refusals;
- the six split outputs on the golden 25 × 3 (split-six-parent.json, hash for hash).
- expected_value_changes_notes:
- dev re-run +30 rows per lot, 0 existing values move;
- the addon_fitted_storeys_above_max text is re-pointed to the later Option 5 pitched card (RR-0740 item 2), count 25 unchanged;
- the ridge refusal counted 2 (RR-0741 (a)).
- Message: `docs(69a_mcbylaw_register): MB-116 prereg 1, committed alone with the task file (task-495)`

C: the red attempt.
- Stage only the new test, the fixture, the family test and the task file; hold the build files at the parent.
- It must be refused at P1 and F4.
- Save docs/reports/lanes/<date>/mcengine495/red.out.

D: the build, directly on B.
- Subject: `feat(78_optimal_lot_configuration): MB-116 the pitched fitted house for Options 1, 3 and 4: pitched members of the fitted family on the three principal types, the floor above the main walls recounted at the fitted footprint and the peak at the kept slope (task-495)`
- Trailers: Spec-diff (the Spec 78 P5 and Spec 69a notes; FD-2 (a) and C7 amended by RR-0708); Operator-Ruling RR-0708, RR-0707, RR-0741, RR-0740, RR-0746; McBylaws-Task MB-116; McFrontend-Task MF-115; Task task-495.
- No M-, LC-, R-, INV- or BOOT- token in the message (cite-arms.mjs:200-207).
- round-89.json is written last, by the loop gate's run --write after a dry run. A second write takes round-90.

Exact commands and the expected line (from the lane worktree; tests named by path through the npm test script):
- `npm run test -- src/tests/steps/compute_maxbld_scenarios/increment5-fitted-pitched.logic.test.ts`
- At C: red, failing at P1 (fixture lines unmatched) and P6a.
- At D: green, every P1-P7 test passing.
- `npm run test -- src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts`
- At C: red at F4. At D: green.
- `npm run test -- src/tests/steps/compute_maxbld_scenarios/increment5-work-guard.logic.test.ts`
- At D: green, with the title printing 1,845.
- The re-pinned tests of §7, each by its path. At D: green.
- The generator checks. Each runs after its --write and must print that its output is current, with exit 0. Any drift means STOP.
- `node scripts/generate-bylaw-layer2-input.mjs --check`
- `node scripts/analysis/phase3/generate-amendment-index.mjs --check`
- `node scripts/surfaces/_schema/seed-report-v2.mjs --check`
- `node scripts/analysis/report-schema.mjs --check`
- `npx tsx scripts/surfaces/report-capture.ts --check`
- `npx tsx scripts/surfaces/report-page-capture.ts --check`
- `node scripts/generate-bylaw-handbook.mjs --check`
- `node scripts/analysis/decision-log.mjs --check`
- `node scripts/analysis/mcbylaws-loop/loop-gate.mjs run` (a dry run, then --write, last).

After D:
- station;
- output review (check-lane-close --review-diff task-495 | wc -c; lens-input chunks at --max 80000, §10);
- a separate grounder; TRIAGE.md;
- both review stages carry §4 and §5;
- a records-only close at BUILT;
- the fold as a merge with the board as first parent.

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

Not moving: the rule map, the golden-25 key, addon-key, split-six-parent, the scorecards, the field inventory. Any drift means STOP.

## 10. Size

RR-0740 item 1 is this card's one size ruling (MD:3836, "1. raise the size"; one size ruling per card, 137_mcqueue.md:209).
- The raised ceiling is 210,000 characters of review diff, reviewed in three parts at --max 80000.
- If the D measure is over 210,000, the lane stops and reports the figure.
- The 160,000 stop of v1 is removed, and no second size ruling is sought.

Per file, from card A's actual diff per file plus this head's line lengths, with the round 1 folds added:

| part | characters |
|---|---|
| catalogue (rows, ridge guard, two words, seven audit entries, re-pointed why) | ~27,500 |
| switchboard | ~4,000 |
| labels | ~1,100 |
| Spec 78 (context :1230 2,679 and :1232 3,985; RR-0740, RR-0741, RR-0746 quoted) | ~14,700 |
| Spec 69a (context :699-701 7,692; same content) | ~13,400 |
| Spec 133 | ~2,000 |
| new test + fixture (18 key lines, bounds first, plants, parent hash) | ~28,500 |
| family test (F4, units isolation, C7 tokens, R5 exact set) | ~9,500 |
| work-guard refresh | ~1,500 |
| re-pins | ~27,100 |
| declaration group (card A: 21,716 for 9 fields) | ~24,000 |
| version-only files | ~5,400 |
| preregs + panels (expected_unchanged, expected_floors) | ~22,900 |
| total | ~181,600 |

- Calibration: card A's folded estimate was 156,000-166,000 against 173,794 actual (+5 to +11%). So expect about 191,000 to 202,000, which means three review parts of at most 80,000 each, within the 210,000 ceiling.
- If the measure goes over the ceiling: never cut inside a file (:441, :452) and no phases (RR-0691). The stop goes to the orchestrator.

## 11. The 19 carried findings

Taken (test files edited anyway):
- r1 p2#4 = r2 p2#3 (R2 roof_form by name).
- r1 p2#3 = r2 p2#4 (`?? []` on outside and rules_add).
- r2 p2#5 (planted guard).
- r1 p2#6 (stale titles in determinism :73 and switchboard :39).
- The stale measured text of the work guard (§6) is refreshed here because the file is now edited. The measure itself is unchanged.

Not built here; for the Option 5 pitched card (RR-0740 item 2):
- r1 p1#2, r2 p1#2, r2 p1#5 (split.js; no engine code staged here).
- r2 p1#4 (building-types comment; the file is untouched here).
- r1 p2#2, r2 p3#1-p3#5 (work guard: W3b is green here, and p3#1 changes the measure and needs a ruled bound).
- r1 p2#5 = r2 p2#1 (fitted-suite.json text); r2 p2#6 (suite tolerance).

Also not built here, for the houseplex page cards (task-132), RULED (RR-0746): storing the roof pairing (which pitched fitted rows go with the roof that won) as data in the catalogue. On this card it is a check in the tests.

## 12. Acceptance

- Scope 1: §3.2-3.3.
- Scope 2: §3.1.
- Scope 3: §3.2, P2, P4, P5.
- Scope 4: P3.
- Scope 5: §3.4, §3.5, §3.6 and P1. fitted-pitched.json is the McProof answer key: 18 lines on 10 lots, the rest counted by P2 and P6, the golden-25 key untouched.
- Scope 6: §3.7.
- Scope 7: §5, §6, F4, P7.
- The RR-0708 checks are §4 and §5.

## 13. Files line

Written once, in DESC-495-v2: 138 plain paths (34 named, the work-guard test added, plus the 104 goldens).
- resolve --type build --letter 1 (m-3 "Increment 1·D ... [1]"): exit 0 at v1, unmatched [].
- The added path sits in the same test folder as paths already matched. The lane re-runs resolve at launch.
- The task file and the queue files are not on it.

## 14. Queue row MB-116 (the orchestrator writes it)

**MB-116 The pitched fitted house for Options 1, 3 and 4: pitched members of the fitted family (task-495, card B) — LATER** (E)
- Status: LATER · next: plan review of PLAN-495-v2, launch as lane mcengine495 · rulings: RR-0708 "yes to all ..." (rulings 1 to 3, MD:3650-3651), RR-0740, RR-0741, RR-0746.
- Rules: MCBYLAWS-QUEUE.md:107, :109; Spec 78 P5 (:1226, :1230); 124a R-KM and R-IZ; 69a M-461, M-464, M-470, M-473, M-477, M-481, M-520.
- What:
- ten pitched-tagged rows on the three principal types (two per-run inputs, seven members, one floor-above-walls row) under fitted_family.pitched;
- two reading rows;
- two refuse words (fitted_attic_test_changes, fitted_ridge_runs_other_way);
- the family and report-line locks extended (roof pairing as test constants, RR-0746).
No engine code, no migration.
- Done when: BUILT with the pitched test and the extended family lock red then green, the key lots green, and both review stages carrying the reality and report-line checks. The dev re-run belongs to task-496.
- Serves: accurate, scalable, standardized, understandable.

## 15. Dev re-run (not in scope)

Owned by task-496, which task-504 has joined (RR-0737). It runs on a head holding task-495, with the O3 100-lot timing (§6).
- Expected: +30 rows per population lot; 0 existing values move.
- Lot 173273 detached_house: storeys_fit_pitched 2, wall 1, footprint 81.051, depth 13.95, floor above walls 72.201, peak 5.976, rear 15.25, walls 3.476.
- G-STOR re-bind; the test-stack rehearsal; the typed GO (137:122 Rule 9).
- Then task-503 binds o1, and tasks 132 and 133 bind o3 and o4 by the headline word.

## 16. Known traps

1: not applicable, every pinned count (the work-guard measured constant included) moves in commit D alone; commits A, B and C move none, and every lane branch is folded at 9dc896445.
2: applies, §9 and the DESC Files line (Spec 133 and the work-guard test included).
3: applies, §8 commit messages.
4: applies, §0 (cites re-read at 9dc896445; only backlog/ moved since 3f473fbe6; no running lane).
5: not applicable, card B adds no page-table key and edits no part of report-page.json at all.
6: not applicable, the new files are a test and its fixture under src/tests, outside the chk3 client component globs (chk3-nothing-new.mjs:4, :23).
7: applies, §7 re-pin table (the work guard included) and the green-by-grep list.
8: applies, §2 and §5 (headline word: evaluate-l3.mjs:188, stored flags migrations/309:31, holds a value after the task-496 dev re-run).
9: applies, §9 (the goldens and the landing sample are rewritten by report-capture.ts and report-page-capture.ts).
10: applies, §13 (the Files line is in DESC-495-v2 only).
11: applies, §8 D (round-89 is written once, last; a second write takes round-90).
12: not applicable, no UI change in this card; the o1 375px and tablet layout belongs to task-503.
13: applies, §5 (o1 keeps Not yet available per RR-0730 until task-503; the refusal text for the two new words is owed by the binding cards).
14: applies, §11 (all 19 carried findings are taken or listed as not built; the stored roof pairing is listed for task-132).

## 17. Questions (the plan is written on the recommendation where not ruled; a no stops the lane)

- Q1. Five members are their own closed forms. Yes (221.511 vs 153.252; RR-0708).
- Q2. Ridge across the width only; ridge-b-led cases refuse under their own word and are counted (2). RULED yes, RR-0741 (MD:3841), operator, verbatim: "a now and c later".
- Q3. Store the roof pairing (which pitched fitted rows go with the roof that won, for Options 3 and 4) in the catalogue now? RULED (RR-0746, MD:3869), operator, verbatim: "1 yes 2. reco approved".
- The pairing stays a check in the tests on task-495 (test constants in R5).
- It is stored later, when the houseplex pages are built (task-132; §11 not built here).
- No roof_select block is added to the catalogue on this card.
- Q4. Refuse word fitted_attic_test_changes, asserted (0 cases). Yes (C15).
- Q5. Option 5's pitched copy stays off this card. RULED yes, RR-0740 (MD:3836), operator, verbatim: "2. yes".
- Q6. The size limit is raised. RULED yes, RR-0740, operator, verbatim: "1. raise the size" (ceiling in §10).
- Q7. Does task-503 join? No. Q7 rule (MD:3649, RR-0708): "these two are approved and do not ride n other Cards". task-503 also needs dev re-run data.
- Q8. Does task-77 join? No. A line is added to task-77 to read footprint_fit_pitched_m2 when the headline word is pitched (STUDY.md:139; §5). task-130: no join (catalogue file only, m-4).
- Q9. Height and walls stay not evaluated where the main wall is unregulated (6). Yes (C2).
- Q10. Confidence medium (kept slope) and medium-low (floor-above-walls recount); no reading row for ruling 3. Yes. Q10 rule (bylaw-switchboard-confidence.logic.test.ts:25): `const CONFIDENCE = ['high', 'medium', 'medium-low', 'low'];`

## 18. UNVERIFIED

- Whether the audit counter counts an inherited refusal reason. I did not read the counter. P6a proves it first; if the proof fails, the lane stops.
- That gfa_pitched_m2 > gfa_pitched_a_m2 fires on exactly the 2 golden cases. This is expected from the v1 run, where ridge b led on those 2 alone.
- The A0097 peak and walls split by option (§4).
- That A0375 has plate > 0 with counted attic 0; the A0182 storeys; the lot id of the no_cited_rafter_span case.
- The step end to end; the dev database; timing; the real refuse words.
- The spec-note diff sizes and all §10 figures; that the 104 goldens move; that the handbook generator moves only Spec 133.

## 19. Folds from plan review round 1 (grounder Elm-Rule-B4)

- F1 (§6, §7 re-pins, DESC Files line): count bound only, 25 row-runs of room, timing owner task-496 (with task-504), the guard file refreshed to 1,845. Answers agents-s5-1to3#6, agents-s7-s11#1, bylaw-133-p2#3, bylaw-133-p3#5, inc-1#1, plan-protocol#2, step-132#3, surface-136#2, error-paths#4, integration#1, regression#2.
- F2 (§7 P1, P2, P5, P6): bounds first, the key hand-keyed, planted defects for P5 and P6. Answers agents-s5-1to3#2, agents-s5-1to3#7, surface-136#6.
- F3 (§4, §7 P3): the A0166 refusal reason per type, outside ruling 3 and the 47. Answers agents-s5-1to3#3, bylaw-133-p2#1, bylaw-133-p3#2, inc-1#2, surface-136#1.
- F4 (§7 P1, §12): the fixture is the McProof answer key, its lots listed, golden-25 untouched. Answers agents-s5-1to3#4, inc-1#6, step-132#1, surface-136#3.
- F5 (§3.7): the Spec 78 and 69a notes carry rulings 1 to 3, the amendment, RR-0741, RR-0740 and the 2 counted cases. Answers agents-s5-1to3#8, ms-1#6, plan-protocol#4.
- F6 (§3.2, §3.6, §4, §5, §7): attic_counted_fit_m2 renamed floor_above_walls_fit_m2; the plate lot and the mechanical-attic lot planted. Answers reality-check#1, error-paths#1, bylaw-133-p1#4.
- F7 (§10, DESC Size): RR-0740 item 1 is the one size ruling; 210,000 ceiling; three parts; the stale stop removed. Answers bylaw-133-p1#6, inc-1#7, ms-1#5.
- F8 (§7 plants and P2): one vector per new word; all ten rows refuse on the rafter-span case. Answers bylaw-133-p2#2, plan-protocol#6, error-paths#3, error-paths#2.
- F9 (§3.1, §3.2, §3.5, §5 R5, §7 P2, P6a): the fitted_ridge_runs_other_way word and its key (2), storeys above max asserted 0, the ridge lock, the R5 exact set, the comparison written in the expression language. Answers bylaw-133-p2#6, bylaw-133-p3#1, bylaw-133-p3#4, inc-1#4, ms-1#1, ms-1#4, step-132#7, reality-check#2.
- F10 (§1, §2, §4, §5): the Option 3 and 4 columns, the task-77 reader, A0097 per option, the 75th case, the ruling cites one line down. Answers bylaw-133-p3#6, surface-136#4, reality-check#6, reality-check#4, reality-check#7.
- F11 (§7 F4, P7): the units isolation and no-direct-read guards extended, with planted reds. Answers regression#1, regression#7.
- F12 (§3.5, §3.7, §8 B, §7 P7): the Option 5 text re-pointed with the 25 count; expected_unchanged and expected_floors; the parent hash and the exact ten ids. Answers regression#3, regression#4, regression#5, regression#6.
- F13 (§3.5, §3.4, §8, §17): retighten conditions, the kept-slope evidence on the by-law basis, exact commands, the Q7 and Q10 rule cites. Answers step-132#4, reality-check#3, plan-protocol#1, agents-s7-s11#4.
- F14 (§3.3, §5, §11, §17 Q3): the roof pairing RULED (RR-0746): test constants on this card, stored with the houseplex pages (task-132). Answers the four CONFLICT ids bylaw-133-p1#7, ms-1#2, plan-protocol#3, step-132#5.

Plan review round 1: 59 folded, 0 task, 4 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-495/GROUNDER-PLAN.md; triage docs/reports/reviews/task-495/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#2 MED folded Its order checks ind
plan-compliance-agents-s5-1to3#6 MED folded The 40 seconds is ca
plan-compliance-agents-s7-s11#1 MED folded The owed O3 100-lot
plan-compliance-bylaw-133-p1#6 MED folded RR-0740 item 1 is th
plan-compliance-bylaw-133-p2#2 MED folded one planted vector p
plan-compliance-bylaw-133-p2#3 MED folded 25 row-runs of room
plan-compliance-bylaw-133-p2#6 MED folded | pitched_fitted_rid
plan-compliance-bylaw-133-p3#1 MED folded no pitched figure is
plan-compliance-bylaw-133-p3#4 MED folded Two new refuse words
plan-compliance-bylaw-133-p3#5 MED folded W3b = 369 × 5 = 1,84
plan-compliance-inc-1#1 MED folded An overrun is caught
plan-compliance-inc-1#4 MED folded ends at the later se
plan-compliance-inc-1#7 MED folded The 160,000 stop of
plan-compliance-ms-1#1 MED folded R5 asserts the refus
plan-compliance-ms-1#2 MED ruling RR-0746
plan-compliance-ms-1#4 MED folded fitted_storeys_above
plan-compliance-ms-1#5 MED folded The raised ceiling i
plan-compliance-plan-protocol#2 MED folded refreshed to 369 x 5
plan-compliance-plan-protocol#3 MED ruling RR-0746
plan-compliance-plan-protocol#6 MED folded This fires the real
plan-compliance-step-132#3 MED folded Its measured constan
plan-compliance-step-132#5 MED ruling RR-0746
plan-compliance-step-132#7 MED folded The count of 2 is ra
plan-compliance-surface-136#2 MED folded The bound and the as
plan-error-paths#1 MED folded the lot with counted
plan-error-paths#3 MED folded floor_above_walls_fi
plan-error-paths#4 MED folded not by any runtime b
reality-check#1 MED folded It is renamed floor_
reality-check#2 MED folded It never compares th
regression#1 HIGH folded The units isolation
regression#2 MED folded This card measures n
regression#3 MED folded is re-pointed to the
regression#4 MED folded expected_unchanged a
regression#5 MED folded One parent hash over
regression#7 MED folded copyIds (:63) gains
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-04 (M-246, prior text kept; RR-0746 · task-495 · Backlog; operator, verbatim: "1 yes 2. reco approved")

2026-12-04 taken on the board at lane launch (lane mcengine495, worktree /Users/brettpreston_macmini/Buildo-wt-mcengine495, branch wf2/mcengine495), RR-0240

2026-12-04 (lane mcengine495, session 1) measured before commit A, in memory on the golden 25 x 3 principal types with the draft rows (not a test run; the plan section 18 UNVERIFIED items): (1) 69 computed, 6 refused (A0166 x 3; A0553 as detached_houseplex and house_with_secondary_suite: fitted_ridge_runs_other_way; A0094 as detached_houseplex: no_cited_rafter_span, the 75th case, so its key line is on the houseplex type, not detached); identity n x F + floor above walls = G on 69 of 69; F = Fmax on 47; floor above walls > 0 on 35; above 3 storeys 19; pitch above 1 9; height not evaluated 6; rows per type 65, 74, 65. (2) A0097 by option confirmed: houseplex peak 10 and walls 7.5, secondary suite peak 9 and walls 7. (3) A0375 has plate 0 and counted attic 0, and no golden case has counted attic 0 with plate above 0, so that line is a planted hand-built vector (plan section 7 P1, its own fallback); A0375 keeps its key line (3 storeys, no level above the walls). (4) The audit counter: no code under scripts/ reads audit_counts beyond validateCatalogue (grep audit_counts over scripts: catalogue.js and the seed only); the counts are declarations the tests count, so P6a proves the count with the test's own counter on the row's reason (direct raise on wall_storeys_fit_pitched, and the inherited reason on depth_fit_pitched_m).

2026-12-04 commit B: prereg-MB-116-1.json, round 238 (claimed in ~/Buildo-scratch/ids/round-238), increment 1, with the two oracle-door entries for the confidence-test line (+ 20 -> + 22) and the 16 oracle lines of the answer key (12 computed lines hand-worked from the full-footprint inputs, 3 refusal lines, 1 planted vector).

2026-12-04 commit C (red attempt): the new pitched test, its answer key fitted-pitched.json and the extended family test staged with the task file only, the build files held at the parent; expected refused at P1 and F4 (docs/reports/lanes/2026-12-04/mcengine495/red.out). Deviation from plan section 7 (refusal plants): raising lv(s2_first_floor_above_grade_m) cannot fire fitted_height_above_max, because the pitched roof allowance subtracts the same setting and the peak does not move; the plant uses the M-415 seam card A used (an injected height_max_m of 5 m, increment5-fitted.logic.test.ts:109-114). The no_cited_rafter_span case is A0094 as detached_houseplex.

2026-12-04 commit D (build): catalogue, switchboard, labels, the Spec 78 and 69a dated notes, the named re-pins, the work-guard text refresh, the generators (Layer 2 input and amendment index table_version f2b03e756621; expected-172, expected-4d and MB-27L2-G-STOR re-bound; +10 declaration fields; schema files; 72 report goldens and 33 page goldens with the landing sample; Spec 133), the MB-116 panel record, loop record round-89 last. Every generator --check exit 0.

2026-12-04 build commit 2230db3cb landed green through the real hooks (12 related test files, 173 tests, GATE OK, docs/reports/lanes/2026-12-04/mcengine495/green.out). The first build attempt was refused by the cite arm (FAIL:C:owed:M-520: the message named the register row id; message reworded, nothing else changed; commit-D-refused.out). Station before the review inputs per RR-0751.

2026-12-04 station PASS on 6c5b1ca0f before the review inputs (RR-0751; ~/Buildo-scratch/push-station/pass/6c5b1ca0fb741ada2ff7f11487bc160c70a28d62.pass). Output review round 1 inputs: the review diff (check-lane-close --review-diff task-495) measures 209,316 characters, under the 210,000 ceiling of RR-0740 item 1; lens-input at --max 80000 packed it with context-r3.md and the code-review template into four parts (p1 to p4, split at file boundaries by the tool, not by hand), one more than the three parts the plan estimated.

2026-12-04 output review round 1: the code-review lens on the four parts (out-code-review-p1 to p4), 25 findings listed in FINDINGS.md, untriaged; grounder owed. RUNNING with grounder owed.

2026-12-04 round 1 fix (grounder Alder-Rule-K3, GROUNDER.md copied byte for byte, sha256 2a34374f4fec774d): out-code-review-p3#3 (the A0182 work text of fitted-pitched.json, no keyed value moves; no sha or pin covers the fixture text: grep of fitted-pitched over src, scripts and the loop records finds only the test that reads it, the prereg oracle file name and the catalogue example ids) and out-code-review-p4#9 (the unused setArea line deleted). Test-only, no assertion changes, so no red attempt can exist (both fixes leave every assertion as it was); green is the landed fix commit through the real hooks. NO ROUND 2 (task-470, RR-0511): the fix touches test files only.

2026-12-04 round 1 outcome (grounder Alder-Rule-K3, docs/reports/lanes/2026-12-04/mcengine495/GROUNDER.md, its 11 moved citations re-issued by the same grounder at 25418bb60): 2 CONFIRMED, both LOW and test-only, fixed in 25418bb60; 23 REJECTED; 0 CONFLICT. Station PASS on the fix commit (STATION.pass, push-station/pass/25418bb607895d6f395c4474f9bf9b53fd1b8931.pass); no round 2 (task-470, RR-0511).

2026-12-04 close: out-code-review-p4.txt re-made by the review tool (1b460a820; the first output held the model working notes, which the close check refused: strict 13, loose 19); the grounder ruled the re-made p4 and re-issued its whole file (sha256 c94e5c18310279a1): 18 verdicts, 3 CONFIRMED (out-code-review-p3#3 and p4#3 fixed in 25418bb60, p4#4 LOW recorded as pile), 15 REJECTED, 0 CONFLICT.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
BUILT 2026-12-04 (lane mcengine495, session 1). Build 2230db3cb on prereg 54b808eac (MB-116 prereg 1, round 238) and records 5e04ef02e (MF-115 prereg, round 237): ten pitched rows on the three principal types as fitted_family.pitched (two per-run inputs, five own closed forms under RR-0708 ruling 1, two copies, the floor above the main walls), two readings (medium, medium-low), two refuse words, seven audit entries; Spec 78 and 69a dated notes; the family lock F4 and the report-line lock R5 (the roof pairing as test constants, RR-0746). Red first (red.out), green through the real hooks (green.out); the answer key fitted-pitched.json 18 lines on 10 lots green; counts 69 computed, 6 refused, ridge 2. Station PASS before the review (6c5b1ca0f) and on the round 1 fix 25418bb60 (STATION.pass); the p4 lens output re-made in 1b460a820 (records only).

Review round 1: 2 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/lanes/2026-12-04/mcengine495/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcengine495/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
