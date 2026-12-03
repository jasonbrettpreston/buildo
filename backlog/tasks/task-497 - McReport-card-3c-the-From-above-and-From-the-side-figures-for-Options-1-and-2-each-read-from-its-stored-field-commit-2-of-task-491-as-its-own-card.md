---
id: TASK-497
title: >-
  McReport card 3c: the From above and From the side figures for Options 1 and
  2, each read from its stored field (commit 2 of task-491 as its own card)
status: BUILT
assignee:
  - '@lane-mcreport497'
created_date: '2026-12-03T15:35:00Z'
updated_date: '2026-12-03T21:19:00Z'
labels:
  - McFrontend
  - LANE-REPORT
  - R02
milestone: m-3
dependencies:
  - TASK-491
references:
  - docs/reports/reviews/task-497/GROUNDER-PLAN.md
  - docs/reports/reviews/task-497/TRIAGE-PLAN.md
  - docs/reports/reviews/task-497/seat-integration-1.md
  - docs/reports/reviews/task-497/seat-reality-check-1.md
  - docs/reports/reviews/task-497/seat-regression-1.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-03/mcreport497/REPORT.md
  - docs/reports/lanes/2026-12-03/mcreport497/GROUNDER.md
  - docs/reports/lanes/2026-12-03/mcreport497/TRIAGE.md
priority: high
type: build
ordinal: 190210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the From above and From the side figures for Options 1 and 2 on the report page, each read from its stored field. This is commit 2 of task-491, cut off at that card's size stop (118,106 characters after commit 1) and built as its own card on top of task-491's fold.

type: build

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-113-1.json, docs/reports/panels/MF-113.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/report-record.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/fixtures/report-page/entered_used.admin.json, src/tests/fixtures/report-page/entered_used.mobile.json, src/tests/fixtures/report-page/entered_used.pdf.json, src/tests/fixtures/report-page/entered_used.web.json, src/tests/fixtures/report-page/entered.admin.json, src/tests/fixtures/report-page/entered.mobile.json, src/tests/fixtures/report-page/entered.pdf.json, src/tests/fixtures/report-page/entered.web.json, src/tests/fixtures/report-page/entry_off.admin.json, src/tests/fixtures/report-page/entry_off.mobile.json, src/tests/fixtures/report-page/entry_off.pdf.json, src/tests/fixtures/report-page/entry_off.web.json, src/tests/fixtures/report-page/lot_view_drawn.admin.json, src/tests/fixtures/report-page/lot_view_drawn.mobile.json, src/tests/fixtures/report-page/lot_view_drawn.pdf.json, src/tests/fixtures/report-page/lot_view_drawn.web.json, src/tests/fixtures/report-page/lot_view_edges.admin.json, src/tests/fixtures/report-page/lot_view_edges.mobile.json, src/tests/fixtures/report-page/lot_view_edges.pdf.json, src/tests/fixtures/report-page/lot_view_edges.web.json, src/tests/fixtures/report-page/lot_view_shape.admin.json, src/tests/fixtures/report-page/lot_view_shape.mobile.json, src/tests/fixtures/report-page/lot_view_shape.pdf.json, src/tests/fixtures/report-page/lot_view_shape.web.json, src/tests/fixtures/report-page/lot_view_unevaluated.admin.json, src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json, src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json, src/tests/fixtures/report-page/lot_view_unevaluated.web.json, src/tests/fixtures/report-page/v21.admin.json, src/tests/fixtures/report-page/v21.mobile.json, src/tests/fixtures/report-page/v21.pdf.json, src/tests/fixtures/report-page/v21.web.json, src/tests/fixtures/report-page/props/page_all_null.mobile.json, src/tests/fixtures/report-page/props/page_no_ad.mobile.json, src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json, src/tests/fixtures/report-page/props/page_option_hidden.mobile.json, src/tests/fixtures/report-page/props/page_v21.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json, src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_absent.web.json, src/tests/fixtures/surfaces/report/ad_slot_present.admin.json, src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_present.web.json, src/tests/fixtures/surfaces/report/at_least.admin.json, src/tests/fixtures/surfaces/report/at_least.mobile.json, src/tests/fixtures/surfaces/report/at_least.pdf.json, src/tests/fixtures/surfaces/report/at_least.web.json, src/tests/fixtures/surfaces/report/error.admin.json, src/tests/fixtures/surfaces/report/error.mobile.json, src/tests/fixtures/surfaces/report/error.pdf.json, src/tests/fixtures/surfaces/report/error.web.json, src/tests/fixtures/surfaces/report/images_empty.admin.json, src/tests/fixtures/surfaces/report/images_empty.mobile.json, src/tests/fixtures/surfaces/report/images_empty.pdf.json, src/tests/fixtures/surfaces/report/images_empty.web.json, src/tests/fixtures/surfaces/report/images_present.admin.json, src/tests/fixtures/surfaces/report/images_present.mobile.json, src/tests/fixtures/surfaces/report/images_present.pdf.json, src/tests/fixtures/surfaces/report/images_present.web.json, src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json, src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json, src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json, src/tests/fixtures/surfaces/report/loading_checked_gated.web.json, src/tests/fixtures/surfaces/report/loading_checked.admin.json, src/tests/fixtures/surfaces/report/loading_checked.mobile.json, src/tests/fixtures/surfaces/report/loading_checked.pdf.json, src/tests/fixtures/surfaces/report/loading_checked.web.json, src/tests/fixtures/surfaces/report/loading.admin.json, src/tests/fixtures/surfaces/report/loading.mobile.json, src/tests/fixtures/surfaces/report/loading.pdf.json, src/tests/fixtures/surfaces/report/loading.web.json, src/tests/fixtures/surfaces/report/miss.admin.json, src/tests/fixtures/surfaces/report/miss.mobile.json, src/tests/fixtures/surfaces/report/miss.pdf.json, src/tests/fixtures/surfaces/report/miss.web.json, src/tests/fixtures/surfaces/report/not_buildable.admin.json, src/tests/fixtures/surfaces/report/not_buildable.mobile.json, src/tests/fixtures/surfaces/report/not_buildable.pdf.json, src/tests/fixtures/surfaces/report/not_buildable.web.json, src/tests/fixtures/surfaces/report/not_evaluated.admin.json, src/tests/fixtures/surfaces/report/not_evaluated.mobile.json, src/tests/fixtures/surfaces/report/not_evaluated.pdf.json, src/tests/fixtures/surfaces/report/not_evaluated.web.json, src/tests/fixtures/surfaces/report/not_modelled.admin.json, src/tests/fixtures/surfaces/report/not_modelled.mobile.json, src/tests/fixtures/surfaces/report/not_modelled.pdf.json, src/tests/fixtures/surfaces/report/not_modelled.web.json, src/tests/fixtures/surfaces/report/not_permitted.admin.json, src/tests/fixtures/surfaces/report/not_permitted.mobile.json, src/tests/fixtures/surfaces/report/not_permitted.pdf.json, src/tests/fixtures/surfaces/report/not_permitted.web.json, src/tests/fixtures/surfaces/report/permitted.admin.json, src/tests/fixtures/surfaces/report/permitted.mobile.json, src/tests/fixtures/surfaces/report/permitted.pdf.json, src/tests/fixtures/surfaces/report/permitted.web.json, src/tests/fixtures/surfaces/report/variant_flat.admin.json, src/tests/fixtures/surfaces/report/variant_flat.mobile.json, src/tests/fixtures/surfaces/report/variant_flat.pdf.json, src/tests/fixtures/surfaces/report/variant_flat.web.json, src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_a.web.json, src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_b.web.json, src/tests/admin-report-preview-live.logic.test.ts, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-v2.sample.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, mobile/__tests__/reportPage.behaviour.test.tsx

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0713 "successor card as you recommend" (task-491 closes on commits 0 and 1; commit 2 becomes this card). The rulings task-491's plan rests on still govern: RR-0652 (f) "From above and From the side viws are for the fitted house and not bylaw maximums"; RR-0663 (the Option 2 size sheet reads the fitted house); RR-0632 "just state the total nbr of stories and it should match the main image"; RR-0705 and RR-0706 (one length rule, both units, for every length); RR-0703 and RR-0661 A2 (Not yet available where no stored field exists; Option 1 has no pitched fitted row until card B, task-495).

Source the plan must use: the reviewed plan of task-491 (PLAN-491-v3 on that card: the commit 2 parts of sections 3 to 7 and folds F4, F5, F7 to F14, F19, F20 of section 12), the task-491 lane's note of what commit 2 held, and the plan review evidence under docs/reports/reviews/task-491/. The plan is re-cut to stand alone at the head task-491 leaves; it is not re-designed.

Scope:
1. The From above face for Options 1 and 2: Width, Depth, Footprint, Front, Rear, Sides, each from its stored fitted field or Not yet available, in the one length rule.
2. The From the side face for Options 1 and 2: Storeys, Height, Walls, storeys below the main walls, each from its stored field; the face Storeys equals the size-sheet Storeys and the stored value.
3. The record gains front_rear_wall_width_m (the bound field count moves from 18 to 19, named re-pin).
4. The tests task-491's plan names for commit 2 (T6, T6b and the second cases of T2), fixtures, goldens and generated files, all on the Files line.
5. The phone-width layout of the two faces stated and tested (fold F20).

Not in scope: Option 1's fitted figures (card B, then a page card); Options 3 to 8; a side elevation drawing (a new part kind, not ruled); the dev re-run; any change to the length rule or to task-491's commit 1.

Depends on: task-491 (folded).

Queue row: MF-113 (claimed in ~/Buildo-scratch/ids; the orchestrator writes the row on the board before launch).

Size: the plan measures it; one review part of about 80,000 characters expected; the plan names a hard measured stop.
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Plan id: PLAN-497-v1

Planner: a read-only planner. I wrote nothing to the repo, to the lane worktree or to ~/Buildo-scratch. I ran no test, hook, generator, checkout, Python or database command. I used git log, git show and git diff reads, grep, Read and in-memory `node -e` JSON reads.
- Hook refusals: none.
- Tool refusal: `node scripts/analysis/rule-lists.mjs resolve` refused with "the task has no Files: line". I did not work around it (see UNVERIFIED U6).

## 0. Head read, the base, and what commit 1 already did

**Heads read**
- **Board:** wf2/board b9ce5c319247e97c94605c09e80d55c82de971b1, "docs(137_mcqueue): task-497 created, commit 2 of task-491 as its own card".
- **Lane tip (the base of this plan):** wf2/mcreport491 387819abdb98c5cf764ef5de999a4bcf6f5e6926, in /Users/brettpreston_macmini/Buildo-wt-mcreport491.
  - Above it are commit 0 45cea5263 (prereg-MF-108-2, round 231) and commit 1 4e4f73517.
  - 387819abd itself is the card-only cut note.
- **Where cites come from:** every code cite below is read at the lane tip and says "(lane tip)". Board-only cites say "(board)".
- **The lane is still running** (station and output review). It may land fix commits before task-491 folds. task-497 launches from the board after that fold. At launch, the lane re-reads every "(lane tip)" cite at its own launch head and records each moved line as a dated correction in the card notes.
- **Source plan:** the board card of task-491 says "Plan id: PLAN-491-v2" (card line 76). Its section 12 holds folds F1 to F21 and R1 to R7 (lines 451-508), and its section 13 holds P1 to P4. "PLAN-491-v3" in the brief means v2 plus those folds. That is the text re-cut here.
- **Ruling log:** MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md.

**What commit 1 built, which this card stands on (lane tip)**
- **The length rule.** len_ft_m_paren is in PAGE_RULES (src/lib/report-projection/format.ts:19). It prints feet to one decimal, then metres to two in brackets (:57-60). len2 is retired.
  - project.ts imports M_TO_FT from geometry (project.ts:30) and passes it at :332 and :342.
- **Options 1 and 2 size rows** (scripts/surfaces/_schema/report-page.json):
  - Option 2 is o2 (:1033). Its rows bind:
    - storeys_fit (:1230)
    - wall_storeys_fit (:1242)
    - height_fit_m (:1254)
    - footprint_fit_m2 (:1266)
    - front_setback_used_m (:1300)
    - rear_yard_fit_m (:1312)
    - depth_fit_m (:1335)
    - main_wall_height_fit_m (:1347)
  - B9.16 and the version line are pending available (:1324, :1366).
  - Option 1 is o1 (:485). Its fitted rows are pending available. The why reads "no pitched fitted row: Spec 78 FD-2, C7; task-495 (MB-116) builds it and a page card binds Option 1 after its dev re-run; RR-0662, RR-0703 item 2; MF-108" (:682 onward).
  - o1 B9.14 binds front_setback_used_m (:748-750).
- **The record count is now 18:** src/tests/report-record.logic.test.ts:117 `toBe(18)`, title :111 "eighteen of them".
- **Already in place for this card:**
  - **The G25f loop already selects face keys.** Its filter `/^o[12]\.(row|above|side)\./` (src/tests/admin-report-preview-live.logic.test.ts:321) picks up the o2.above.* and o2.side.* keys with no edit. The F6 "face" half is therefore done.
  - **The T2 fixture already holds the Width value:** `front_rear_wall_width_m: 5.81` in the A0175 constant (src/tests/surfaces/report-page.logic.test.ts:576).
- **The lane changed things beyond the plan:**
  - Every illustrative length fill in the landing sample takes the new form, Options 3 to 8 included. For example o3 B9.3 is "32.8 ft (10.00 m)" and o7 B9.17 is "13.1 ft (4.00 m)" (web_landing.sample.json:118, :222).
  - The A0561 second case of T2 is planted. It takes the A0175 rows and changes only storeys_fit 4, wall_storeys_fit 3 and main_wall_height_fit_m 7.748 (report-page.logic.test.ts:600-603).
  - The phone props member was set by a scratch tsx run of reportProps under mobile/tsconfig.json (card note; U1 of task-491 is resolved).

**What in PLAN-491-v3 commit 2 is stale or wrong at the lane tip**
- **(a) Line cites that moved:**
  - front_rear_wall_width_m is declared at report-v2.decl.json:329, not :328.
  - The record pin is at :117, not :114.
  - The P4 key regex is at report-page.logic.test.ts:402, not :399.
  - F12's corrections still hold at the lane tip: core.ts:513 is the role check, ReportBinding.tsx:281 is `...lotView(s, P)`, ReportBinding.tsx:128 is the "not placed" throw, ReportPage.tsx:207 is `<LotView s={s} />`, and the LotView figure class is at :175.
- **(b) A defect:** v3 asked for two `<figure data-view>` blocks. src/tests/surfaces/report-page.ui.test.tsx:236 asserts `container.querySelector('figure')` is null on every target (the MF-38 empty-image lock). A figure would turn that test red on all four targets.
  - This plan uses `<div data-view>` with the same classes. The MF-38 lock stays untouched, and no assertion change (no ruling) is needed.
- **(c) The card asks for one row more than v3.** Card scope item 2 adds "storeys below the main walls" to the From the side face. v3 had only Storeys, Height and Walls. This plan builds it because the card is the scope (see Open question 1).
- **(d) The landing-sample fills in F3 need one refinement.** A fill overwrites every part with the same role#brief (report-page-capture.ts:64-70). A common face fill would therefore overwrite o2's bound face values, and o2's face would disagree with its own size sheet.
  - Here the face fills go in each option's own fills, with the texts of that option's size sheet. Only option-neutral fills go in common: Width B17, Front B9.14, Rear B9.15 and Sides B9.16, all equal to the size-sheet common fills. Section 2, step 7 has the detail.
  - This is a planner refinement for plan review, not a ruling.

## 1. Rules quoted first

**Operator rulings (verbatim, MD)**
- **RR-0713, MD:3675:** "successor card as you recommend". task-491 closes on commits 0 and 1; commit 2 is this card.
- **RR-0652 (f), MD:3336:** "(f) Just to confirm From above and From the side viws are for the fitted house and not bylaw maximums." Both faces bind fitted rows only.
- **RR-0663, MD:3389:** "Absolutely  - approved Recommendation: the fitted house". The Option 2 sheet and face read the fitted house.
- **RR-0632, MD:3235 (extract):** "just state the total nbr of stories and it should match the main image". The face Storeys row is the total storeys_fit, the same as the size sheet.
- **RR-0703, MD:3627:** "1. I'm not sure how we store them - we need to look at what we decided but the user - prefers sq ft and perhaps - both or an option to change.  2. Option 1 view - Not yet available is fine - but when will the actual data be available. I 3. yes 4. yes 5. yes - your decisions - yes and yes".
  - Item 2: the Option 1 views read Not yet available per row.
  - Item 4: the two value blocks reuse existing pieces, not a new component kind.
- **RR-0705, MD:3635:** "1. great ! - we need a standardized approach". One length rule, len_ft_m_paren, and no second form.
- **RR-0706, MD:3639:** "They all get the same treatment even the About the Lot". Every length uses the one rule.
- **RR-0661, MD:3376:** "A1 yes A2 yes ...". A2 approves the words "Not yet available" (page-text.json:96 `pending.available`) for a value with no stored field.
- **RR-0662, MD:3384:** "... Question Option1 0 that's fine its temproary ...". Option 1 views are Not yet available, temporarily; side elevation values only (reading at MD:3383).

**Handbooks and specs**
- **Spec 136 (lane tip):**
  - fe.05 (136:46) "no maths in the UI".
  - fe.07 (136:52) "mobile, web, admin and PDF render the same declaration".
  - fe.24 (136:103) "the renderer throws on an unknown field".
  - fe.42 (136:157) "FAIL CLOSED: a part that needs a drawing is left out ... nothing is drawn, nothing faked". The new face parts carry no `needs`.
  - fe.46 (136:169) "a new library, a new component kind or a new binding outside §11b.5 is an operator ruling before it is built".
  - fe.48 (136:175) "Anything ... with no source ... is left out".
  - fe.57 (136:202), the 44 px floor. This card adds no touch target.
- **Spec 126 (board):** :75 "Existing components only." and :929 "No hand-built standard component."
- **Engineering standards (board):** docs/specs/00_engineering_standards.md:12 "All Tailwind CSS styling MUST be written mobile-first", and :259 "375px viewport test in test plan".
- **Spec 08 (board):** :500 "Every lock is proven in BOTH directions"; :528 "Red tests first, then the code, through the real hooks."; :545 "Every reply ends with one line".
- **Spec 137 (board):** Rule 3 at :98 "The status line changes in the same commit as the work."; Rule 10 at :125; DONE at :77; the lane practices at :154.
- **McBylaws queue (board):** .cursor/MCBYLAWS-QUEUE.md:107 "Quote the rule first ... Changing a test assertion ..." (each re-pin below is named with its ruling); :109 the prereg is committed alone; :104 the five principles. This card serves accurate (one stored field per value) and understandable (both units, the same rows on face and sheet).
- **Spec 124a (board):** docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:992, the scope rule (no change adds a tool, field or rule its card or ruling did not name).

## 2. The change, in build order (commit 1 of this card; every applicable fold applied in place)

**Step 1. page-text.json** (scripts/surfaces/_schema/report-v2-seed/page-text.json, lane tip).
- Seven texts join `texts`, after "lotview.above.label" (:91):
  - "lotview.side.label": "From the side"
  - "above.depth": "Depth"
  - "above.width": "Width"
  - "above.front": "Front"
  - "above.sides": "Sides"
  - "above.rear": "Rear"
  - "side.walls": "Walls"
- The wording is the approved mock, B.html:636-637.
- Reused texts: lotview.above.label (:91), row.footprint (:16), row.storeys (:13), row.wall_storeys (:14) and row.height (:15).
- Every new text is digit-free (the B2 lock, admin-report-preview-live.logic.test.ts:208-253).
- The `$comment` (line 2, 2,992 characters, one line) is NOT edited (see section 7).

**Step 2. report-page.json `kinds.option`** (:83-137, lane tip).
- Six roles are added after "lotview.caption" (:136): "above.label", "above.row.label", "above.row.value", "side.label", "side.row.label", "side.row.value".
- These are reuse under RR-0703 item 4, not a new kind. None starts with "lotview.", so the P3c lot-view tests (report-page.logic.test.ts:305, :347) are unaffected.
- None carries `needs`.
- The `$comment` (line 2, 5,358 characters) is NOT edited.

**Step 3. o2 face parts** (Option 2, scenario detached_house/flat_or_shallow_roof, report-page.json:1034).
- Inserted after the o2 lotview.caption part (ends :1098), before spec_label (:1100), in this order.
- **From above:**
  1. `above.label`, brief B17, content lotview.above.label
  2. Footprint: label `above.row.label` B9.11 content row.footprint; value `above.row.value` B9.11 field footprint_fit_m2, rule area_sqft_m2_dot, key o2.above.footprint
  3. Depth: label B9.17 content above.depth; value B9.17 field depth_fit_m, rule len_ft_m_paren, key o2.above.depth
  4. Width: label B17 content above.width; value B17 field front_rear_wall_width_m, rule len_ft_m_paren, key o2.above.width
  5. Front: label B9.14 content above.front; value B9.14 field front_setback_used_m, rule len_ft_m_paren, key o2.above.front
  6. Sides: label B9.16 content above.sides; value B9.16 pending available, why "no source kind (bylaw_resolution_results; the scenario computed_at); RR-0661 A2; MF-113" (F17: the face Sides takes the B9.16 text)
  7. Rear: label B9.15 content above.rear; value B9.15 field rear_yard_fit_m, rule len_ft_m_paren, key o2.above.rear
- **From the side:**
  1. `side.label`, B17, content lotview.side.label
  2. Storeys: `side.row.label` B9.2 content row.storeys; `side.row.value` B9.2 field storeys_fit, rule int, key o2.side.storeys
  3. Storeys below the main walls: label B9.2 content row.wall_storeys; value B9.2 field wall_storeys_fit, rule int, key o2.side.wall_storeys
  4. Height: label B9.3 content row.height; value B9.3 field height_fit_m, rule len_ft_m_paren, key o2.side.height
  5. Walls: label B9.18 content side.walls; value B9.18 field main_wall_height_fit_m, rule len_ft_m_paren, key o2.side.walls
- **Briefs (F9):** every brief already exists, so BRIEF_IDS (report-page.logic.test.ts:35) is unchanged. No key matches the P4 regex (:402).
- **Footprint form:** the face Footprint uses area_sqft_m2_dot, the mock's "1,063 sq ft · 99 m²" form (B.html:636). The size sheet keeps area_sqft_m2_paren.
- **Lengths:** every length uses len_ft_m_paren (RR-0705, RR-0706). The mock draws metres only; both units is a ruled departure (F15).
- **Scenario and data source:** project.ts reads the type before "/", so o2 reads detached_house rows (project.ts:326-330).
  - A value is sent only for a computed row the rule accepts (project.ts:331).
  - Otherwise the part shows the ruled null dash (core.ts:531, `states.null_value`).
- **Headline and rows agree:** the o2 headline is gfa_flat_m2 (:1107-1135), and every face row reads the flat fitted house of the same option and type.

**Step 4. o1 face parts** (Option 1, detached_house/pitched, :486).
- Inserted after the o1 lotview.caption part (ends :550).
- They carry the same 22 parts and labels as o2. Every value part is `pending: available` with no field and no key.
- The why reads "Option 1 views wait for the pitched fitted house: task-495 (MB-116) builds it and a page card binds Option 1 after its dev re-run; RR-0662, RR-0703 item 2; MF-113".
- Sides uses the RR-0661 A2 no-source-kind why.
- **Why every o1 value is pending:**
  - storeys_fit, wall_storeys_fit, height_fit_m, footprint_fit_m2, depth_fit_m and rear_yard_fit_m have roof form flat_or_shallow_roof only (layer3-catalogue.json, node read).
  - front_setback_used_m and front_rear_wall_width_m have no roof form and could be read. F4 still keeps "the o1 face Front, Width and every o1 face value" pending under RR-0703 item 2 (Option 1 views Not yet available per row), although the o1 size-sheet Front (:748-750) is bound. See Open question 2.

**Step 5. Web: src/components/report/ReportPage.tsx** (lane tip, 447 lines).
- One local composition of the existing T (:50) and Rows (:60-73):
  - `Face` renders only when `one(s, '<view>.label')` exists.
  - It returns `<div data-view={view} className="m-0 mx-[2px] grid gap-2 rounded-[14px] border border-report-tile-border bg-report-tile p-3">`, the LotView figure's class set (:175).
  - Inside are `<T p={one(s, '<view>.label')} as="div" className="text-[13px]/[18px] font-semibold text-report-muted" />` and `<Rows s={s} label="<view>.row.label" value="<view>.row.value" />`.
- It is placed twice (above, then side) right after `<LotView s={s} />` (:207).
- It is a div, not a figure, because of report-page.ui.test.tsx:236 (section 0 b).
- No `!`, no maths, no field name, no new file.
- **375px layout:** the page column is `max-w-[430px]` at every width (:442), so both faces stack in one column inside the option card.
  - Each row is `flex justify-between gap-3` (Rows, :66).
  - At 375 px the face is about 313 px inside its padding. A long label ("Storeys below the main walls") wraps to two lines; values are short there ("2") and stay right-aligned.
  - The long length values ("52.5 ft (16.01 m)") sit beside short labels (Rear, Depth) and fit on one line.
  - No `md:` grid is built (F20: the 430 frame is the contract).

**Step 6. Phone: mobile/src/components/surfaces/ReportBinding.tsx** (lane tip).
- One helper `faces(s, P)` returning, for each view that has `P.has('<view>.label')`: `node('View', { key: '<id>-<view>', testID: 'report-<id>-<view>', className: L.lotView }, [...P.text('<view>.label', '<id>-<view>-label', L.lotViewLabel), ...P.rows('<view>.row.label', '<view>.row.value', '<id>-<view>-row', L.row, L.rowLabel, L.rowValue)])`.
- It is spliced after `...lotView(s, P),` (:281).
- Reused classes: L.lotView and L.lotViewLabel (mobile/src/constants/reportPage.ts:104-105); L.row, L.rowLabel and L.rowValue (:148-150). reportPage.ts is not touched.
- Every face part is placed, so P.done() (:120-130) throws on none. No new `!` (pin 5, src/tests/non-null-assertion-comment.logic.test.ts:37).
- **375px layout:** one column. L.lotView has no fixed width ("mx-[2px] gap-[8px] rounded-[14px] border ... p-[12px]"). L.row is flex-row justify-between, and L.rowLabel is flex-1, so the label wraps and the value keeps its width.

**Step 7. Response fixtures, by hand** (F2 last clause; capture never edits fixtures, report-page-capture.ts:4-5).
- Add nine o2 face keys to the response_fixture `values` of:
  - the 32 page goldens and the 5 props/page_*.mobile.json (all 37 carry o2.row.* today, grep count 2 each);
  - the landing sample response_fixture (web_landing.sample.json:264).
- **Values for v21, lot_view_*, entered* and entry_off**, taken from those files' own o2.row values (v21.web.json:20-27):
  - "o2.above.footprint": "1,292 sq ft · 120 m²"
  - "o2.above.depth": "55.8 ft (17.00 m)"
  - "o2.above.width": "26.9 ft (8.20 m)"
  - "o2.above.front": "19.7 ft (6.00 m)"
  - "o2.above.rear": "24.6 ft (7.50 m)"
  - "o2.side.storeys": "3"
  - "o2.side.wall_storeys": "2"
  - "o2.side.height": "31.2 ft (9.50 m)"
  - "o2.side.walls": "24.3 ft (7.40 m)"
- **Width arithmetic:** 8.20 × 3.28084 = 26.90 ft. This is a synthetic width, a 10.00 m frontage less two 0.90 m sides.
- page_all_null takes null for the nine keys, as its o2.row keys (page_all_null.mobile.json:20-27).
- **Landing fills** (illustrative; the refined F3, section 0 d). Each face value shows the text its own option's size sheet shows for the same brief. The face Footprint is the dot form of the same area.
  - **common** gains four fills, the same texts as the size-row common fills (web_landing.sample.json:45-47):
    - "above.row.value#B9.14": "19.7 ft (6.00 m)"
    - "above.row.value#B9.15": "24.6 ft (7.50 m)"
    - "above.row.value#B9.16": "3.0 ft (0.90 m)"
    - "above.row.value#B17": "26.9 ft (8.20 m)"
  - **o1 own** gains:
    - above.row.value#B9.11 "1,292 sq ft · 120 m²"
    - above.row.value#B9.17 "55.8 ft (17.00 m)"
    - side.row.value#B9.2 "3"
    - side.row.value#B9.3 "32.8 ft (10.00 m)"
    - side.row.value#B9.18 "24.6 ft (7.50 m)"
    - Source lines :70-76. The one B9.2 fill fills both B9.2 side rows (the known landing risk, section 8).
  - **o4, o5, o6 and o7** (clones of o1, :131, :157, :183, :209) each gain the same five fills from their own size fills:
    - o4 :139-145
    - o5 :165-171
    - o6 :191-197
    - o7 :217-223, for example o7 "side.row.value#B9.3": "23.0 ft (7.00 m)" and "above.row.value#B9.11": "320 sq ft · 30 m²"
    - Otherwise capture throws "cloned value left unfilled" or "parts left pending" (report-page-capture.ts:77, :138).
  - **o2 own** gains side.row.value#B9.3 "32.8 ft (10.00 m)", side.row.value#B9.18 "32.8 ft (10.00 m)" and above.row.value#B9.17 "55.8 ft (17.00 m)". These equal its own size fills (:91, :94, :95); the other o2 face values come from the response keys above.
  - o8 is a clone of o3 (:235) and o3 has no face parts, so neither is touched.
  - Every key must name a part, or capture throws (:136).

**Step 8. Record:** front_rear_wall_width_m joins RECORD_FIELDS through the new o2.above.width binding. RECORD_FIELDS and RECORD_SHAPE_SHA are derived (project.ts:210, :212); no code line changes. The named re-pin is T3b (section 4).

**Step 9. Regenerate:** section 6 has the commands and order.

**Existing components and part kinds only**
- Web: T, Rows, the LotView class set, and the dt/dd row form.
- Phone: P.text, P.rows, L.lotView, L.lotViewLabel, L.row, L.rowLabel, L.rowValue.
- Part kinds: content, value and pending only. No drawing part and no `needs`.
- A side elevation drawing would be a new kind and is out of scope.

**Not built here**
- Option 1 fitted figures (task-495, then a page card).
- Options 3 to 8.
- The side drawing.
- The mock's line "Drawings show the by-law maximums." (contrary to RR-0652 f; fe.48).
- The lot-view fallback line (F19).
- No `$comment` or Spec 135 edit.

## 3. Report-line table (o1 = Option 1, pitched, scenario detached_house/pitched; o2 = Option 2, flat, detached_house/flat_or_shallow_roof)

**Shared facts for every row**
- **Part ids:** the part ids live in scripts/surfaces/_schema/report-page.json at the lane tip. Inserts go after o1 :550 and o2 :1098, so the new parts will sit at about o1 :551-660 and o2 :1209-1318 after the insert (UNVERIFIED U2).
- **Data source:** stored rows of parcel_maxbld_scenarios (the record), or the one-lot compute through projectStoredPage.
- **Pending text:** every o1 value cell reads "Not yet available" (pending.available, RR-0661 A2), with the why of section 2 step 4.

**Expected values on A0175 (parcel 173273)**
- The fixture values come from report-page.logic.test.ts:576 (lane tip).
- **The A0561 values are a planted case.** It takes the A0175 rows and changes only storeys_fit 4, wall_storeys_fit 3 and main_wall_height_fit_m 7.748 (report-page.logic.test.ts:600-603). So only three faces differ from A0175.
- **Arithmetic:** 1 m = 3.28084 ft; 1 m² = 10.7639 sq ft (parcels_sqm_to_sqft). Feet are rounded half-up to one decimal and metres to two.
- In the A0561 column, "same" means the same as A0175 on the planted lot.

| Face | Label | Brief | o2 key | Stored field | Page rule | o1 | o2 on A0175 (arithmetic) | o2 on A0561 |
|---|---|---|---|---|---|---|---|---|
| From above | Footprint | B9.11 | o2.above.footprint | footprint_fit_m2 | area_sqft_m2_dot | Not yet available | "825 sq ft · 77 m²" (76.626 × 10.7639 = 824.8; 76.626 m² rounds to 77) | same |
| From above | Depth | B9.17 | o2.above.depth | depth_fit_m | len_ft_m_paren | Not yet available | "43.3 ft (13.19 m)" (13.18864 m × 3.28084 = 43.27 ft) | same |
| From above | Width | B17 | o2.above.width | front_rear_wall_width_m | len_ft_m_paren | Not yet available | "19.1 ft (5.81 m)" (5.81 m × 3.28084 = 19.06 ft) | same |
| From above | Front | B9.14 | o2.above.front | front_setback_used_m | len_ft_m_paren | Not yet available | "14.3 ft (4.37 m)" (4.37 m × 3.28084 = 14.34 ft) | same |
| From above | Sides | B9.16 | none | none (no source kind) | pending | Not yet available | Not yet available | same |
| From above | Rear | B9.15 | o2.above.rear | rear_yard_fit_m | len_ft_m_paren | Not yet available | "52.5 ft (16.01 m)" (16.01136 m × 3.28084 = 52.53 ft) | same |
| From the side | Storeys | B9.2 | o2.side.storeys | storeys_fit | int | Not yet available | "2" | **"4"** |
| From the side | Storeys below the main walls | B9.2 | o2.side.wall_storeys | wall_storeys_fit | int | Not yet available | "2" | **"3"** |
| From the side | Height | B9.3 | o2.side.height | height_fit_m | len_ft_m_paren | Not yet available | "18.2 ft (5.54 m)" (5.536 m × 3.28084 = 18.16 ft) | same |
| From the side | Walls | B9.18 | o2.side.walls | main_wall_height_fit_m | len_ft_m_paren | Not yet available | "17.2 ft (5.24 m)" (5.236 m × 3.28084 = 17.18 ft) | **"25.4 ft (7.75 m)"** (7.748 m × 3.28084 = 25.42 ft) |

**Real A0561 oracle values, for reference only (not asserted)**
- From increment5-fitted.logic.test.ts:60-67 and fitted-walls-rear.json line 3.
- Height 10.56 gives "34.6 ft (10.56 m)".
- Depth about 14.66 gives "48.1 ft (14.66 m)".
- Footprint about 52.33 m² gives "563 sq ft · 52 m²".
- Rear 20.1513 gives "66.1 ft (20.15 m)".
- Width and Front were not read (U3).

**Before the dev re-run (F18)**
- A stored lot has no rear_yard_fit_m, wall_storeys_fit or main_wall_height_fit_m row yet.
- So o2 Rear, Storeys below the main walls and Walls draw the ruled dash "—", not Not yet available.
- The other six fields are older increment-5 rows and hold values today.
- The page is dark behind the web live switch (src/lib/parcels/report-compute.ts header).

**AC #2 (the storeys agree)**
- On A0175: o2.side.storeys = o2.row.storeys = "2" = stored storeys_fit 2.
- On A0561: "4" = "4" = 4.

## 4. Tests first (red at the parent = the lane tip, then green)

Red is proven by a refused commit attempt through the real hooks, saved as lane red.out.

**T6 (a): the face table.** src/tests/surfaces/report-page.logic.test.ts, new describe "task-497 the From above and From the side faces".
- A `faceProblems(t)` helper like sizeSheetProblems (:525-533) compares the o1 and o2 face value parts with the section 3 table: brief, field, rule, key. It also checks the label contents in order.
- Planted: binding o2 side Storeys to storeys_max, and binding o1 Width to front_rear_wall_width_m, are each refused.
- **Designed red:** the o2 face list is empty at the parent (`o2: 0 face rows, want 10`).

**T6b: the AC #2 lock** (same describe).
- `run(fitted(A0175))` (the :571-580 helper) gives o2.side.storeys === o2.row.storeys === "2".
- The A0561 plant gives "4" and "4", o2.side.wall_storeys "3" and o2.side.walls "25.4 ft (7.75 m)".
- Planted: a table copy whose side Storeys binds storeys_max makes the equality fail.
- **Designed red:** the keys are undefined at the parent.

**T6c: F4's face expectations on A0175** (same describe).
- o2.above.footprint "825 sq ft · 77 m²", o2.above.depth "43.3 ft (13.19 m)", o2.above.width "19.1 ft (5.81 m)", o2.above.front "14.3 ft (4.37 m)", o2.above.rear "52.5 ft (16.01 m)".
- o2.side.storeys "2", o2.side.wall_storeys "2", o2.side.height "18.2 ft (5.54 m)", o2.side.walls "17.2 ft (5.24 m)".
- No o1.above.* or o1.side.* key is sent.
- `rear_yard_fit_m: null` sends no o2.above.rear, and the built part text is `states.null_value` (F18).
- **Red:** undefined at the parent.

**T2, second cases:** this is the A0561 plant of T6b. It extends the case at :600-603 to the face keys. The size-sheet half already landed in commit 1.

**T3b: named re-pin**, src/tests/report-record.logic.test.ts (RR-0663; MCBYLAWS-QUEUE.md:107).
- :117 `toBe(18)` becomes `toBe(19)`.
- The :111 title "eighteen of them" becomes "nineteen of them".
- The :119 list gains 'front_rear_wall_width_m'.
- Arithmetic: 18 + 1 = 19. front_rear_wall_width_m joins through o2.above.width, bound by no section before. Every other face field is already bound by the size sheet, and nothing leaves.
- A dated comment keeps the prior pin 18.
- **Red:** 18 ≠ 19 is false at the parent, because the test is written first and asserts 19.

**T5b: named re-pin**, src/tests/customer-report-read.logic.test.ts.
- ROWS (:110-113) gains `row('front_rear_wall_width_m', 'computed', '8', extra)`.
- EXPECTED_CURRENT (:140-150) gains:
  - 'o2.above.footprint': '1,076 sq ft · 100 m²' (100 m² × 10.7639 = 1,076 sq ft)
  - 'o2.above.depth': '55.8 ft (17.00 m)' (17 m)
  - 'o2.above.width': '26.2 ft (8.00 m)' (8 m × 3.28084 = 26.25 ft)
  - 'o2.above.front': '19.7 ft (6.00 m)'
  - 'o2.above.rear': '24.6 ft (7.50 m)'
  - 'o2.side.storeys': '2'
  - 'o2.side.wall_storeys': '2'
  - 'o2.side.height': '24.6 ft (7.50 m)'
  - 'o2.side.walls': '23.0 ft (7.00 m)'
- Prior pin: the :150 set without these keys. Dated comment naming RR-0663 and RR-0652 (f).
- **Red:** the producer sends none of them at the parent.

**T7: web UI**, src/tests/surfaces/report-page.ui.test.tsx, new describe "task-497 the two faces".
- (a) `[data-view="above"]` and `[data-view="side"]` exist in o1 and o2 on every target. They show dt/dd in the section 3 order.
- (b) Every o1 dd is `data-pending="true"` with "Not yet available".
- (c) Both blocks draw with no drawings, and `[data-lotview]` stays absent (the :168 fail-closed check is kept).
- (d) The MF-38 lock at :236 stays green unedited.
- (g) The 375px class case (F20, precedent search-web-binding.ui.test.tsx:277): neither block carries a `w-[`, `min-w-` or `md:` class.
- **Red:** no `[data-view]` at the parent.

**T8: phone golden**, mobile/__tests__/reportScreens.golden.test.ts.
- reportProps(viewOf('page_v21')) has nodes testID report-o2-above and report-o2-side. Every face part is placed, with rows in order.
- The 375 px phone class case: the face View class has no fixed width (no `w-[`).
- **Red:** before the binding change, reportProps throws "ReportBinding: part o2.N.above.label of a option section is not placed" (ReportBinding.tsx:128) on the regenerated views.

**T9: named re-measure**, src/tests/surfaces/surface-conformance.logic.test.ts:48.
- `'src/components/report/ReportPage.tsx': { 'C-2b': 94, 'C-8': 181 }` is re-measured on the tree after the change, under the dated rule at :37-41 ("a re-measure a plan names ... may raise a pin when the card itself adds hand-built elements").
- A dated comment gives the prior pin { 94, 181 } and names RR-0703 item 4.
- Expected move: C-8 up by the new elements, C-2b by any string attribute. The exact numbers are measured (U4).

**Tests that stay green unedited**
- admin-report-preview-live.logic.test.ts:
  - G25f picks up the nine o2 face keys through its :321 regex (`compared` grows by 9 × 25; the floor `> 25 * 10` at :358 holds).
  - B1 (a) at :182-186 gains one pair.
  - (c) at :195-197 stays one finding (pairs are keyed by section, field and type, :168).
- reportPage.behaviour.test.tsx :38, :49 mounts the regenerated props (F13).
- report-page.logic P1 :46-52 (BRIEF_IDS unchanged), P3c :298-352 (no lotview.* role added), P4 :402 (regex untouched).
- report-lot-size-rule :64 and report-most-space :26 follow RECORD_FIELDS.
- surface-conformance S-sbind :290 is unchanged by new report page texts (commit 1 added row.wall_storeys without moving it).

No test count is moved by two commits of this card: there is one code commit.

## 5. Ordered commits, gates, trailers

**Before commit 0**
- The next free round is 233: rounds up to round-232 are claimed in ~/Buildo-scratch/ids (round-232 by lane mcapp492; round-231 by mcreport491).
- The lane claims round-233 with an owner file naming its branch.
- The MF-113 owner file today reads "task-497 (...) claimed by the orchestrator". ids/check.mjs passes only when the owner names the branch or the --lane (check.mjs header). The orchestrator updates it at launch (section 11).

**Commit 0 (records, alone; MCBYLAWS-QUEUE.md:109)**
- Contents: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-113-1.json plus the task-497 card file.
- The prereg takes the form of prereg-MF-108-2.json, with:
  - task MF-113, round 233, plan_ref PLAN-497-v1;
  - rules FE-05, FE-06, FE-07, FE-18, FE-24, FE-30, FE-34, FE-42 (the RULED set of prereg-2);
  - expected_moves [] and the CoA totals copied from prereg-MF-108-2.json, not typed;
  - expected_other_moves: the two option faces, the record gaining front_rear_wall_width_m, and the generated presentation and decl.
- The units row is not in rules (OWED).
- Message trailers: `Task: task-497`.

**Commit 1 red attempt**
- T3b, T5b, T6, T7, T8 and T9 are staged alone with the card file.
- The refused attempt is saved as lane red.out.

**Commit 1 (the work)**
- Contents: everything in section 2, the regenerations of section 6, and docs/reports/panels/MF-113.json (new; task "MF-113", non-empty plan and output; scripts/analysis/mcbylaws/panel.mjs recordOk).
- **Gates:**
  - arm C reads prereg-MF-113-1 at the parent;
  - arm P reads the MF-113 panel record in the commit's own tree;
  - check-task-files checks against the Files line;
  - CHK.3 does not fire: no added file under a component glob, no dependency, no binding-sources change;
  - check-spec-diff does not fire: no spec file changes;
  - pre-commit: typecheck, lint, vitest related, and the phone suite because phone files are staged (RR-0704 item 5).
- **Trailers:**
  - `Task: task-497`
  - `McFrontend-Task: MF-113`
  - `Operator-Ruling: RR-0713 (2026-12-03, MD:3675, "successor card as you recommend"), RR-0652 (2026-12-01, MD:3336, "Just to confirm From above and From the side viws are for the fitted house and not bylaw maximums"), RR-0663 (2026-12-01, MD:3389, "Absolutely  - approved Recommendation: the fitted house"), RR-0703 (2026-12-03, MD:3627, "2. Option 1 view - Not yet available is fine"), RR-0705 (2026-12-03, MD:3635, "1. great ! - we need a standardized approach"), RR-0706 (2026-12-03, MD:3639, "They all get the same treatment even the About the Lot")`
  - No Spec-diff trailer (no spec moves).
- **Message rule (F7):** the body names only the eight prereg FE ids. It writes no M-n, LC-n, R-XX, INV-n, BOOT-1 or O-1 token and never the units row id. Rows are named in words ("the units row", "the scope rule").
- Every draft message is run through `node scripts/analysis/mcbylaws/gate.mjs --commit-msg <file>` first.

**After commit 1**
- Run the station, then the size stop (section 7), then review in one part, then the grounder.
- Commit 2: review records under docs/reports/lanes/.
- Commit 3: the two-commit close, records only.
- Then the fold as a merge commit with the board as first parent.
- Queue row MF-113 is moved by the orchestrator on the board. The lane does not touch .cursor/MCFRONTEND-QUEUE.md.

## 6. Generated outputs

Run in this order after the hand edits.

1. **`node scripts/surfaces/_schema/seed-report-v2.mjs --write`**
   - It moves scripts/surfaces/_schema/report-presentation.json (`page` gains the seven texts; seed-report-v2.mjs:688).
   - It moves scripts/surfaces/_schema/report-v2.decl.json: only provenance.inputs_sha256_16, because page-text.json is one of its inputs (:553).
   - catalogue-fields.json does not move (no row label changes; F14: front_rear_wall_width_m keeps label = id).
   - Then run `--check` by hand. No hook runs it (F8).
2. **`node scripts/analysis/report-schema.mjs --check`.** Expected clean: the three docs/reference files carry labels only, and no label changes (commit 1 moved only label lines). If it is not clean, run --write and add the three paths to the Files line before the commit.
3. **`npx tsx scripts/surfaces/report-capture.ts`**
   - It moves the 72 report goldens src/tests/fixtures/surfaces/report/*.{admin,mobile,pdf,web}.json: the fingerprint only, because report-presentation and the decl are FP_FILES (scripts/surfaces/report-checks.mjs:22-28).
   - src/tests/fixtures/surfaces/report/states.json is expected unchanged. Check git status.
4. **`npx tsx scripts/surfaces/report-page-capture.ts`**
   - It moves the 32 page goldens (rendered_tree and fingerprint), the 5 props/page_*.mobile.json views, and the landing sample rendered_tree and fingerprint (web_landing.sample.json:309, :4746).
   - The eight lifecycle and checked props stay byte-identical (F11; check git status).
5. **The props `props` member** of the five page props.
   - No writer exists: capture carries it over (report-page-capture.ts:14-16).
   - The lane sets it from reportProps(view) by the scratch tsx run under mobile/tsconfig.json that commit 1 used. It first proves the run reproduces the committed props at the parent.
   - This is the one hand-produced output, and it is written once, last.
6. **Checks:** run `npx tsx scripts/surfaces/report-page-capture.ts --check`, `node scripts/analysis/report-fields.mjs --check` (.husky/pre-commit:35) and `node scripts/analysis/rule-lists.mjs page --check` (:44). The last is unchanged: no Spec 135 or 136 edit.

**Red until the generators run**
- report-generator-fields.logic and seed-report-v2 --check (stale presentation and decl).
- The report-checks fingerprint check.
- report-page.logic P2 capture parity.
- reportScreens.golden T1 (props equality).
- web-landing.logic (the sample tree).

Spec 136 and docs/reports/generated/rule-lists-by-kind.md do not move.

## 7. Size

**Measured on commit 1** (git diff 45cea5263 4e4f73517, non-exempt, lane tip)
- 110,584 characters. With the prereg and card it comes to the lane's 118,106.
- Per file:
  - landing sample 22,187
  - report-page.json 17,744
  - Spec 135 15,264
  - admin test 9,935
  - report-page.logic 9,772
  - page-text.json 6,628
  - property test 4,841
  - format.ts 3,971
  - customer-report-read 2,996
  - the rest under 2,300 each

**The one-line doubling**
- The diff prints a one-line file entry whole twice (- and +). Commit 1 paid this for:
  - the Spec 135 units row (15,264);
  - the report-page.json `$comment` (5,358 characters per copy);
  - the page-text.json `$comment` (2,992 per copy).
- This card edits none of the three. Provenance for the new parts goes in each part's short `why`, the dated test comments, the commit message and the card notes. No rule found in the gate requires a `$comment` note for new parts or page texts.

**Estimate for this card (non-exempt)**

| File | Characters |
|---|---|
| prereg-MF-113-1 | about 6,000 |
| MF-113 panel record (new) | about 1,500 |
| card notes | about 3,000 |
| report-page.json (6 roles; 44 parts, o1 pending whys about 200 each) | about 9,000 |
| page-text | about 600 |
| presentation | about 600 |
| decl sha | about 300 |
| landing sample (6 options × 22 tree parts at about 125 each = 16,500; fills 2,500; response 500) | about 19,500 |
| ReportPage.tsx | about 2,500 |
| ReportBinding.tsx | about 2,500 |
| report-page.logic T6 | about 7,000 |
| ui T7 | about 3,500 |
| phone T8 | about 3,000 |
| conformance pin | about 800 |
| record pin | about 1,200 |
| customer-report-read | about 1,500 |
| hunk context | about 6,000 |
| **Total** | **about 68,000 to 72,000**, one review part, under the 80,000 target |

- Exempt (rule-lists.json `exempt`): the 32 page goldens, the 5 props and the 72 report goldens.
- Not exempt: the landing sample. It is the largest risk.

**Hard measured stop**
- After commit 1 and before review, the lane runs `node scripts/hooks/check-lane-close.mjs --review-diff task-497 | wc -c`.
- **If it is over 80,000:** the lane stops before review and hands back with the number and the per-file split (`git diff --stat` and per-file `wc -c`). There is no further cut inside this card (one code commit).
- The orchestrator then puts it to the operator, as RR-0713 was put: review in two parts, or raise the bound. Exempting the landing sample would be a ruling and is not this card's.

## 8. Risks

- **Shared files.** task-485, task-487, the Options 3/4 card and task-491's own fix commits share report-page.json, page-text, the renderers and the goldens. The second lander re-runs the generators; nothing is hand-merged.
- **Landing B9.2 fill.** One B9.2 fill fills both B9.2 side rows of o1 and its clones with one illustrative digit, the same as the size sheet (task-491 section 8).
- **Duplicate "From above" label.** Only on the synthetic lot_view_* goldens: the drawing label and the face label.
- **B1 (a) and the record count.** B1 (a) at admin :182-186 goes red if KEY[0]'s rows lack a front_rear_wall_width_m row for detached_house. The oracle test reads that row for A0175 (increment5-fitted.logic.test.ts:55). G25f would show it too. If red, the admin test joins the Files line by dated note.
- **Phone tests.** Phone tests with exact child lists may go red. The pre-commit runs the whole phone suite; any such test joins the Files line by dated note.
- **Records.** RECORD_SHAPE_SHA moves a second time. Stored records are recomputed on the one-lot path and never served stale (src/lib/parcels/report-record.ts:6-8). No DB step.
- **The landing-fill refinement** (section 0 d) needs plan-review acceptance.

## 9. Rulings and acceptance

- **Rulings used:** RR-0713, RR-0652 (f), RR-0663, RR-0632, RR-0703 items 2 and 4, RR-0705, RR-0706, RR-0661 A2, RR-0662.

| Card scope item | Where it is met |
|---|---|
| 1. From above, Options 1 and 2: Width, Depth, Footprint, Front, Rear, Sides from the stored field or Not yet available, one length rule | Section 2 steps 3, 4 and 7; section 3 rows 1-6; T6 (a), T6c, T7, T8 |
| 2. From the side: Storeys, Height, Walls, storeys below the main walls; face Storeys = size-sheet Storeys = stored | Section 2 steps 3 and 4; section 3 rows 7-10; T6b (the AC #2 lock), T6c |
| 3. front_rear_wall_width_m joins the record (18 to 19) | Section 2 step 8; T3b at report-record.logic.test.ts:111, :117, :119 |
| 4. Tests T6, T6b, the second cases of T2, fixtures, goldens, generated files on the Files line | Sections 4 and 6; the Files line in section 10 |
| 5. Phone-width layout stated and tested (F20) | Section 2 steps 5 and 6; T7 (g), T8 |

- task-491's AC #2 moves whole to this card, per the task-491 lane note. Its lock is T6b.

## 10. The Files line

The Files line is written once, in the card Description (124 plain paths).

**Not on the line (read, run or imported only)**
- .cursor/MCFRONTEND-QUEUE.md (the orchestrator moves it).
- src/tests/admin-report-preview-live.logic.test.ts (green unedited, section 4).
- scripts/surfaces/report-page-capture.ts, scripts/surfaces/report-capture.ts and seed-report-v2.mjs (run only).
- mobile/src/constants/reportPage.ts and catalogue-fields.json (unchanged).
- The three docs/reference files (unchanged unless the section 6 step 2 check says otherwise).
- Spec 135, Spec 136 and the rule-lists page (unchanged).

## 11. Operator steps after BUILT

- **Before launch, the orchestrator:**
  - writes this plan to the card;
  - sets the card's Files line to section 10;
  - writes queue row MF-113 on the board;
  - updates ~/Buildo-scratch/ids/MF-113/owner to name the lane's branch (check.mjs reads it);
  - has the lane claim round-233.
- **At push:** the owner's y for the protected paths: docs/reports/panels/MF-113.json and src/tests/fixtures/surfaces/** (mcbylaws/protected-paths.json).
- **No DB step.**
- **The walk** on lot 173273 waits for the separate DB card's dev re-run. Until then Option 2 Rear, Storeys below the main walls and Walls draw the dash (F18).
- **Close-out statement (task-491 P4):** Option 1 figures arrive with task-495 (MB-116), its dev re-run and a page card.

## Known traps

1. **Count moved by two commits:** does not apply. There is one code commit. RECORD_FIELDS goes 18 to 19 once; task-491's 11 to 18 is already landed (section 4 T3b).
2. **Generated outputs:** every generated output is on the Files line, with its generator in section 6.
3. **Tests turned red:**
   - Grepped the changed names: o2.row keys, RECORD_FIELDS, pageBindings, figure, kinds.option, lotview.caption.
   - The red tests T3b, T5b, T7, T8 and T9 are on the Files line.
   - The MF-38 figure lock (ui :236) is avoided by using a div.
   - Admin, behaviour, lot-size and most-space are shown green in section 4.
4. **Message tokens:** section 5 message rule (F7). Rows are named in words, and the units row id is never written.
5. **Line cites:** every cite says "(lane tip)" or "(board)". The lane is still running, so section 0 has the lane re-read them at launch.
6. **New page-table keys:** the nine keys go into all 37 golden and props response fixtures and the landing response_fixture (section 2 step 7). Landing fills cover every pending and cloned part.
7. **Ledger row:** does not apply. No new file under a component glob; the only new files are the prereg and the panel record.
8. **Exact-list and count pins:**
   - Found: RECORD_FIELDS (:117), REPORT_RENDERER_PIN (:48), BRIEF_IDS (unchanged), the P4 regex and count (unchanged), EXPECTED_CURRENT (re-pinned), the G25f floor (holds), the non-null pin (no new `!`), S-sbind (unchanged).
9. **Data sources:** section 3 and F18. The stored record or one-lot compute, the parcel_maxbld_scenarios rows. Three rows hold a value only after the dev re-run.
10. **Golden members with no writer:** the props `props` member is written by the lane's scratch reportProps run (section 6 step 5).
11. **The Files line:** written once, in section 10, as plain comma-separated paths.
12. **Tool-written records:** the props member is written once, last. The review records and the close are written after review.
13. **Card type:** build (card front matter).
14. **375px layout:** stated for web and phone in section 2 steps 5 and 6, and tested in T7 (g) and T8.
15. **Placeholder wording:** "Not yet available" rests on RR-0661 A2 (MD:3376, page-text.json:96) and RR-0703 item 2. The dash rests on states.null_value and F18.
16. **Folds touching commit 2, and where this plan carries each:**
    - F1 second half (T3b): section 4.
    - F2 last clause: section 2 step 7.
    - F3 second half: section 2 step 7, refined in section 0 d.
    - F4 (T6 values; o1 face pending): sections 3 and 4.
    - F6 face part: already in the code at admin :321, section 4.
    - F7: section 5.
    - F8: section 6.
    - F9: section 2 step 3.
    - F11: section 6.
    - F12: section 0.
    - F13: section 4.
    - F14: section 6.
    - F15: section 2 step 3.
    - F17: section 2 steps 3 and 4.
    - F18: section 3.
    - F19: not built, section 2.
    - F20: sections 2 and 4.
    - F21: section 2 step 4.
    - R1 to R7: landed in task-491 commit 1; lengths reuse len_ft_m_paren.

STATUS: ready for plan review

# OPEN QUESTIONS FOR THE OPERATOR

1. **Should the From the side face show "Storeys below the main walls" as a fourth row, as the task-497 card lists?**
   - Recommendation: yes.
   - Basis: card scope item 2 names it. It reads the stored wall_storeys_fit already shown on the size sheet. The Storeys row stays the total, as RR-0632 asks ("just state the total nbr of stories").
   - PLAN-491-v3 and the mock face (B.html:637) had only Storeys, Height and Walls. If the answer is no, one label and value pair per option is dropped.
2. **Should Option 1's face Front and Width stay "Not yet available" until task-495, although their stored rows have no roof form and could be read now?**
   - Recommendation: yes.
   - Basis: RR-0703 item 2 ("Option 1 view - Not yet available is fine") and fold F4. One whole face waits, rather than two lone numbers beside eight blanks.
3. **(task-491 P1, which this card cannot avoid) Should a bound fitted value with no stored value keep showing the dash "—", rather than "Not yet available", until the dev re-run?**
   - Recommendation: yes, keep the dash.
   - Basis: F18. Changing it alters buildPage for every row (core.ts:531) and is its own card.

# UNVERIFIED

- **U1.** The size figures are estimates scaled from commit 1's measured per-file diff, not a measured diff of this card.
- **U2.** The exact line numbers of the new parts in report-page.json after the insert.
- **U3.** The A0561 real width and front values: not read. The A0561 test case is the planted one.
- **U4.** The new C-2b and C-8 numbers for ReportPage.tsx, and whether `data-view` or `view` string attributes count as display attributes (bindings.json non_display_keys not read). The lane measures them.
- **U5.** That KEY[0] of the golden-25 harness has a computed front_rear_wall_width_m row for detached_house, so admin B1 (a) stays green.
- **U6.** `rule-lists.mjs resolve` refused (the card has no Files line yet), so the rule lists the card attaches were not resolved. The lane runs it after the Files line is set.
- **U7.** That report-schema --check stays clean (no label change), and that no phone test pins the option node's exact children.
- **U8.** That no rule requires a dated `$comment` note for new page texts or parts. None was found in the gate files read.
- **U9.** FE statuses: I reused prereg-MF-108-2's RULED set and did not re-run the gate parser at the board head.

## 12. Folds of plan review round 1 (grounder Cedar-Rule-P7)
These folds are part of the plan. Where a fold says replace, delete or correct, the fold text stands and the earlier sentence it names does not. Where it says add, the text is added to the section it names.

F1. Answers reality-check#2, integration#13. Section 0 and Known trap 5. Replace "**Board:** wf2/board b9ce5c319247e97c94605c09e80d55c82de971b1, "docs(137_mcqueue): task-497 created, commit 2 of task-491 as its own card"." with: "Board: first read at wf2/board b9ce5c319; this plan-review fold was checked at wf2/board ef85a9ddd (the grounder's ruling commit)." Replace "**Lane tip (the base of this plan):** wf2/mcreport491 387819abdb98c5cf764ef5de999a4bcf6f5e6926, in /Users/brettpreston_macmini/Buildo-wt-mcreport491." with: "Base of this plan: the board tip after the mcengine494 (task-494) fold lands. task-491 is already folded on the board (merge fe6a2205a; 45cea5263, 4e4f73517 and 387819abd are ancestors of board ef85a9ddd), so every line this plan marks (lane tip) is a board line. The mcengine494 fold changes report-v2.decl.json (+90 lines), catalogue-fields.json, row-labels.json, layer3-catalogue.json, the three docs/reference files, golden fixtures and the landing sample fingerprint, so lines in those files can move." Replace "**Where cites come from:** every code cite below is read at the lane tip and says "(lane tip)". Board-only cites say "(board)"." with: "Where cites come from: each cite marked (lane tip) or (board) was read before the task-494 fold; at launch every cite is re-read at the board tip after that fold, and the plan's numbers are stated to hold there." Replace "**The lane is still running** (station and output review). It may land fix commits before task-491 folds. task-497 launches from the board after that fold. At launch, the lane re-reads every "(lane tip)" cite at its own launch head and records each moved line as a dated correction in the card notes." with: "At launch the lane records each moved line as a dated correction in the card notes." Replace "5. **Line cites:** every cite says "(lane tip)" or "(board)". The lane is still running, so section 0 has the lane re-read them at launch." with: "5. Line cites: every cite is re-read at the board tip after the task-494 fold, with a dated correction in the card notes for each moved line (section 0)."
Search phrase: Base of this plan: the board tip after the mcengine494

F2. Answers integration#3, regression#11. Section 6 steps 1 and 2. Replace "It moves scripts/surfaces/_schema/report-v2.decl.json: only provenance.inputs_sha256_16, because page-text.json is one of its inputs (:553)." with: "It moves scripts/surfaces/_schema/report-v2.decl.json: only provenance.inputs_sha256_16, because page-text.json is one of its inputs (:553); true only on the base after the task-494 fold, re-read there." Replace "catalogue-fields.json does not move (no row label changes; F14: front_rear_wall_width_m keeps label = id)." with: "catalogue-fields.json does not move (no row label changes); true only on the base after the task-494 fold, re-read there. The declared label of front_rear_wall_width_m equals its id (report-v2.decl.json:329-330 at board ef85a9ddd, fold F14 of task-491) and is left as it is; no seed label edit." Replace "Expected clean: the three docs/reference files carry labels only, and no label changes (commit 1 moved only label lines)." with: "Expected clean on the base after the task-494 fold only (that fold moves the three docs/reference files): they carry labels only, and this card changes no label." Add after step 6: "At its own fold the lane re-runs the section 6 generators in order and every --check on the merged tree; nothing in a generated file is hand-merged."
Search phrase: re-runs the section 6 generators in order and every

F3. Answers reality-check#1, integration#2. Sections 5 and 11. Replace "The next free round is 233: rounds up to round-232 are claimed in ~/Buildo-scratch/ids (round-232 by lane mcapp492; round-231 by mcreport491)." with: "The round is round-236, or the next free round at launch: round-233, round-234 and round-235 are claimed by task-494 (lane mcengine494) in ~/Buildo-scratch/ids, read 2026-12-03." Replace "The lane claims round-233 with an owner file naming its branch." with: "The lane claims round-236, or the next free round at launch, with an owner file naming its branch." Replace "task MF-113, round 233, plan_ref PLAN-497-v1;" with: "task MF-113, round 236 or the next free round at launch, plan_ref PLAN-497-v1;". Replace "expected_moves [] and the CoA totals copied from prereg-MF-108-2.json, not typed;" with: "expected_moves [] and the CoA totals copied from the newest prereg on the base after the task-494 fold (that fold moves the table_version pins in expected-172.json and expected-4d.json), not from prereg-MF-108-2.json, and not typed;". Replace "has the lane claim round-233." with: "has the lane claim round-236, or the next free round at launch."
Search phrase: copied from the newest prereg on the base after

F4. Answers reality-check#9. Section 3. Add, under "Real A0561 oracle values, for reference only (not asserted)": "These values are re-read on the base after the task-494 fold, which rewrites the expression text of the main_wall_height_fit_m row (layer3-catalogue.json:348 at board ef85a9ddd); the planted fixture values of T2, T6b and T6c do not change."
Search phrase: rewrites the expression text of the main_wall_height_fit_m row

F5. Answers reality-check#11. Section 4 T3b. Replace "18 ≠ 19 is false at the parent, because the test is written first and asserts 19." with: "RECORD_FIELDS.length is 18 at the parent, and the test, written first, asserts 19."
Search phrase: RECORD_FIELDS.length is 18 at the parent, and the test

F6. Answers integration#1, plan-compliance-mobile-98#8, plan-compliance-mobile-98#5. Section 5 Gates. Replace "pre-commit: typecheck, lint, vitest related, and the phone suite because phone files are staged (RR-0704 item 5)" with: "pre-commit: root typecheck, root lint, vitest related (.husky/pre-commit:54-56; RELATED_FILES takes src and scripts files only). No pre-commit step runs the phone typecheck or the phone suite: the lane runs `npm --prefix mobile run typecheck` and `npm --prefix mobile run test:ci` by hand for the T8 red and green and saves the output as lane evidence, and push is the first hook gate for phone files (.husky/pre-push-checks.sh:12-13). RR-0704 item 5 verbatim is only 5. y; the phone suite at commit is the wording of its Reading line, not of the ruling." Add after it: "Before the by-hand phone runs the lane checks node --version against the Node floor of Spec 98 (docs/specs/03-mobile/98_mobile_testing_protocol.md:128, dated note 2026-11-29: 22.13 or newer on the 22 line, 24.3 or newer on the 24 line, or Node.js 26 and later); the board host shell read v24.22.0."
Search phrase: push is the first hook gate for phone files

F7. Answers reality-check#4. Section 4 T8. Replace "**Red:** before the binding change, reportProps throws "ReportBinding: part o2.N.above.label of a option section is not placed" (ReportBinding.tsx:128) on the regenerated views." with: "Red: a by-hand run at the parent of the phone typecheck and test:ci (section 5 Gates), saved as red-phone.out, fails because node report-o2-above is not found: viewOf reads the committed props goldens (reportScreens.golden.test.ts:31), which the red attempt does not regenerate, so the not-placed throw (ReportBinding.tsx:128) is not the red. Green is the same by-hand run after the change, saved as green-phone.out."
Search phrase: fails because node report-o2-above is not found

F8. Answers plan-compliance-inc-1#3, plan-compliance-mobile-90#2, plan-compliance-mobile-98#1, plan-compliance-ms-1#1, plan-compliance-plan-protocol#2. Known trap 16. Add two rows: "F5 (the admin test (c) expectation reads storeys_fit for Option 2): landed in task-491 commit 1; evidence src/tests/admin-report-preview-live.logic.test.ts:196 toEqual(['o2 storeys_fit detached_house']) and the dated comment at :476." and "F10 (project.ts imports M_TO_FT from geometry, no second pinned read): landed in task-491 commit 1; evidence src/lib/report-projection/project.ts:30 import { M_TO_FT } from '@/lib/parcels/geometry';."
Search phrase: landed in task-491 commit 1; evidence src/lib/report-projection/project.ts:30

F9. Answers plan-compliance-inc-1#4, plan-compliance-ms-1#5, plan-compliance-plan-protocol#3, reality-check#6, regression#2, regression#4, regression#6. Section 0, after the Source plan bullet. Add: "Review evidence of task-491, a source of this card: docs/reports/reviews/task-491/GROUNDER-PLAN.md, TRIAGE-PLAN.md and FOLD-CHECK.md (the plan review), and docs/reports/lanes/2026-12-03/mcreport491/TRIAGE.md with GROUNDER.md beside it (the output review), whose lines 2 to 10 carry nine code-review findings to task-497 (RR-0713) to take or leave:
| Finding (TRIAGE.md line) | Taken or left | Reason |
|---|---|---|
| out-code-review-p1#2 (:2), rounding on an exact tie, format.ts:62 | Left | it is the length rule, and the card puts any change to the length rule out of scope; successor: a length-rule card for the orchestrator to queue |
| p1#3 (:3), the area-factor guard at format.ts:45 also blanks lengths | Left | the same length-rule successor; both factors are pinned and fail loud at load (TRIAGE.md:3) |
| p1#4 (:4), Number(r.value) in the admin test (:323) where project.ts uses num() | Left | the golden-25 rows hold real values, nothing is wrong today (TRIAGE.md:4); a helper change in a test this card does not otherwise change |
| p1#5 (:5), a comment count in the admin test | Taken only if src/tests/admin-report-preview-live.logic.test.ts is on the Files line (fold F15), as a comment fix in the same edit; otherwise left with the admin test's next card | comment only |
| p2#1 (:6), the property test does not pin half-up against half-even on a tie | Left | goes with p1#2 to the length-rule successor |
| p2#2 (:7), unguarded as Json casts in report-page.logic.test.ts | Left | test ergonomics only; the scope rule (124a:992) keeps changes to what the card names |
| p2#3 (:8), front_rear_wall_width_m unused fixture data | Taken by T6c | T6c asserts o2.above.width 19.1 ft (5.81 m) from that value, and fold F10's product check reads it |
| p2#4 (:9), the label (b) on two tests in report-page.logic.test.ts | Left | a rename only, not named by the card |
| p2#5 (:10), the RECORD_FIELDS pin as an exact toEqual | Left | see section 4 T3b (fold F14) |"
Search phrase: whose lines 2 to 10 carry nine code-review findings

F10. Answers plan-compliance-inc-1#1, plan-compliance-mobile-90#4, plan-compliance-mobile-99-p2#4, plan-compliance-ms-1#4, reality-check#3. Section 2 step 3, section 3 and section 4 (T6, T6c). Add: "Width provenance. front_rear_wall_width_m is an envelope row with no design_option (layer3-catalogue.json:228, expression footprint_max_m2 ÷ buildable_depth_m), so read alone it looks like a by-law figure; but depth_fit_m = footprint_fit_m2 ÷ front_rear_wall_width_m (:275), so the fitted house is that wide by construction, and the face Width is the fitted house's width (RR-0652 (f) verbatim: for the fitted house and not bylaw maximums). Lines read at board ef85a9ddd; re-read on the base after the task-494 fold. T6c adds the product check on A0175: width × depth = footprint, 5.81 × 13.18864 = 76.626 (within 0.001) against footprint_fit_m2 76.626. T6 (a) adds a planted red: a copy binding o2.above.width to the by-law width buildable_width_m (:221, envelope, lot frontage less the side setbacks) is refused by faceProblems."
Search phrase: the fitted house is that wide by construction

F11. Answers plan-compliance-mobile-90#1, plan-compliance-mobile-99-p1#2, plan-compliance-ms-1#2, plan-compliance-surface-136#2, integration#4. Section 2 step 7, section 8 and section 9. Add to section 2 step 7: "Clone reach, a named consequence, default until answered (PILE item 4): o4, o5, o6 and o7 are clones of o1 in the landing sample (web_landing.sample.json:131, :157, :183, :209), and a clone takes o1's whole tree (report-page-capture.ts:104), so their sample trees draw both faces, filled with illustrative text. No report-page.json section for o4 to o7 changes; only the sample trees do. A no to PILE item 4 keeps the faces off the clones by explicit o4 to o7 trees or an exclusion, which grows the landing sample (its characters count toward the 80,000 stop) and is a new capture feature; that step is then re-planned. Landing facts: a part takes its option's own fill, then the common fill, by role#brief (report-page-capture.ts:64-70), so the one B9.2 side fill fills both B9.2 side rows, and the common face fills B9.14, B9.15 and B17 are fixed illustrative text over o2's bound Front, Rear and Width in the sample only. T6 and T6b read the real page table and built tree, not the landing sample. npx tsx scripts/surfaces/report-page-capture.ts --check builds the landing sample in the same run (:208) and throws on a fill key that names no part (:136), a cloned value left unfilled (:77) or a part left pending (:138). The section 0 (d) refinement is accepted as a planner choice for the illustrative sample." Add to section 8 Risks and to the section 9 row for scope item 1: "Clone reach: see section 2 step 7 (PILE item 4)."
Search phrase: Clone reach, a named consequence, default until answered

F12. Answers reality-check#8. Open questions, section 2 steps 3 and 4, section 3. Replace "If the answer is no, one label and value pair per option is dropped." with: "Yes (default until answered, PILE item 1): the row stays as built, 9 keys, T6b, T6c, T5b, 37+1 fixtures. No: o2.side.wall_storeys and its label and value pair drop on o1 and o2; 9 keys become 8; one T6c line and one T5b line go; the T6b A0561 line on o2.side.wall_storeys goes and T6 (a) expects one row fewer (derived); the 37 response fixtures and the landing response_fixture lose the key." Add under Open question 2: "Yes (default until answered, PILE item 2): the whole o1 face is pending, and T6c's no o1.above.* key is sent line stands. No: o1.above.front (front_setback_used_m, no roof form) and o1.above.width bind and send keys; G25f picks them up (admin :321); T6c's line flips; the T6 (a) plant on o1 Width and T7 (b) for those two cells change (derived); o1 fixtures and landing fills change; the 18 to 19 record move still comes through o2." Add under Open question 3: "Yes (default until answered, PILE item 3): Rear, Storeys below the main walls and Walls on o2 draw the dash; the page is dark behind the web switch, so only admin and tester previews show it. No: those rows read Not yet available, which needs the null text (presentation states.null_value, one string for every dash on the page) or a code change in buildPage (src/lib/surfaces, not on the Files line) and a flip of T6c's states.null_value assertion; the plan writer measures the reach before asking." Add Open question 4: "4. Should the Option 4 to 7 sample trees in web_landing.sample.json show both faces because they clone Option 1? Recommendation: yes, accepted as illustrative fills, no change (default until answered, PILE item 4). No: see section 2 step 7 (fold F11)." Add to section 2 step 3 at the Storeys below the main walls row: "default until answered (PILE item 1)". Add to section 2 step 4 at the o1 Front and Width sentence: "default until answered (PILE item 2)". Add to section 3 Before the dev re-run: "The dash is default until answered (PILE item 3)."
Search phrase: the T6b A0561 line on o2.side.wall_storeys goes

F13. Answers reality-check#5, integration#6. Sections 4 and 5. Replace "Red is proven by a refused commit attempt through the real hooks, saved as lane red.out." with: "Red is proven by a refused commit attempt through the real hooks, saved as lane red.out, for T3b, T5b, T6 and T7; T8 is proven red by a by-hand phone run (fold F7), and T9 is a re-measure, not a red-first test." Replace "T3b, T5b, T6, T7, T8 and T9 are staged alone with the card file." with: "T3b, T5b, T6 and T7 (T6b, T6c and the T2 second cases sit in the T6 describe) are staged alone with the card file. T8's red is the by-hand phone run; T9 is not in the red set." Replace "Expected move: C-8 up by the new elements, C-2b by any string attribute. The exact numbers are measured (U4)." with: "The pin is exact in both directions, so its new numbers cannot be known before ReportPage.tsx is edited. The lane runs the conformance test on the changed tree, writes the measured C-2b and C-8 as the new pin with a dated comment giving the prior pin { C-2b 94, C-8 181 } (the task-484 precedent is in the same comment, surface-conformance.logic.test.ts:43-47), and proves it both ways: red on the old pin against the changed tree, green on the new pin; both runs are saved as lane evidence. The numbers are measured, not planned (U4)."
Search phrase: writes the measured C-2b and C-8 as the new pin

F14. Answers regression#3. Section 4 T3b. Replace "src/tests/report-record.logic.test.ts (RR-0663; MCBYLAWS-QUEUE.md:107)." with: "src/tests/report-record.logic.test.ts (card scope item 3; RR-0652 (f); MCBYLAWS-QUEUE.md:107)." Replace "A dated comment keeps the prior pin 18." with: "A dated comment keeps the prior pin 18 and cites card scope item 3 (the record gains front_rear_wall_width_m, 18 to 19) and RR-0652 (f) (MD:3336, verbatim: Just to confirm From above and From the side viws are for the fitted house and not bylaw maximums), because the 19th field first binds through the face Width; MCBYLAWS-QUEUE.md:107 makes a changed pin a ruling. task-491 output finding p2#5 (an exact toEqual of the names) is left: the card names a count re-pin, and the :119 toContain list gains the new name."
Search phrase: because the 19th field first binds through the face Width

F15. Answers plan-compliance-inc-1#5, plan-compliance-mobile-98#7, integration#9. Sections 6, 8 and 10. Replace "The Files line is written once, in the card Description (124 plain paths)." with: "The Files line is set by the orchestrator (124 plain paths on the card, read at board ef85a9ddd); the lane never edits it. Six conditional paths, for the orchestrator to add before launch: src/tests/admin-report-preview-live.logic.test.ts (B1 (a) needs a front_rear_wall_width_m row in KEY[0], U5; and the p1#5 comment fix of fold F9); docs/reference/maxbld-report-v2-schema.md; docs/reference/maxbld-report-v2.schema.json; docs/reference/maxbld-report-v2.types.ts (expected clean on the base after the task-494 fold, section 6 step 2); scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json (expected unchanged, section 6 step 1); mobile/__tests__/reportPage.behaviour.test.tsx (mounts the regenerated props). For a path left off the line, a needed edit stops the lane, which hands back to the orchestrator for a board edit of the line (as for task-480). Any of these paths the orchestrator adds leaves the Not on the line list below." Replace "If it is not clean, run --write and add the three paths to the Files line before the commit." with: "If it is not clean, run --write; the three paths are committed only if they are on the Files line, otherwise the lane stops and hands back." Replace "If red, the admin test joins the Files line by dated note." with: "If red, the admin test is edited only if it is on the Files line; otherwise the lane stops and hands back." Replace "The pre-commit runs the whole phone suite; any such test joins the Files line by dated note." with: "No pre-commit step runs the phone suite; the by-hand phone run (section 5 Gates) finds any such test, which is edited only if it is on the Files line; otherwise the lane stops and hands back."
Search phrase: Six conditional paths, for the orchestrator to add before launch

F16. Answers plan-error-paths#2, plan-error-paths#3. Section 4, T6. Add: "T6 (d): fixture presence and twins (same describe). A loop over the 32 page goldens (src/tests/fixtures/report-page/*.json) and the 5 props members (src/tests/fixtures/report-page/props/page_*.mobile.json) asserts that each response_fixture values carries all nine face keys, null in page_all_null and a non-empty string elsewhere, and that each face value equals its o2.row twin in the same file where the form is the same: o2.above.depth = o2.row.depth, o2.above.front = o2.row.front, o2.above.rear = o2.row.rear, o2.side.storeys = o2.row.storeys, o2.side.wall_storeys = o2.row.wall_storeys, o2.side.height = o2.row.height, o2.side.walls = o2.row.main_wall (o2.above.footprint is the dot form against the paren form of o2.row.footprint; o2.above.width has no twin). The size-key loop at report-page.logic.test.ts:405 covers the ten size keys only, so without this a face key missing in one file would regenerate a golden with the dash, green. Designed red: the keys are absent at the parent."
Search phrase: fixture presence and twins (same describe)

F17. Answers reality-check#7. Section 7. Replace "| landing sample (6 options × 22 tree parts at about 125 each = 16,500; fills 2,500; response 500) | about 19,500 |" with: "| landing sample (132 tree nodes, 6 options × 22, a node five or six lines of about 165 to 190 characters, about 21,800 (21,800 is the low end: 132 nodes × 165; at 190 the nodes cost about 25,100, and the total with F10 and F16 would then be about 78,000 to 82,000, which can pass the 80,000 stop); fills 2,500; response 500) | about 24,800 |". Replace "| **Total** | **about 68,000 to 72,000**, one review part, under the 80,000 target |" with: "| Total | about 73,000 to 77,000, one review part, close to the 80,000 stop |". Add under the table: "The test text added by folds F10 and F16 is about 2,000 characters more (derived, an estimate like U1), so about 75,000 to 79,000 with them."
Search phrase: a node five or six lines of about 165

F18. Answers reality-check#10. Section 2 step 7. Add after the Width arithmetic bullet: "The synthetic face set is not coherent and is not made so: Width 8.20 m × Depth 17.00 m = 139.4 m² against Footprint 120 m² (v21.web.json:20-27 hold the o2.row values it copies). Each fixture's face values copy that file's own o2.row values, so the twin loop of T6 (d) holds; no test multiplies fixture width by depth (the T6c product check runs on A0175 only). In the landing sample, o2's own fills override the response Height and Walls."
Search phrase: The synthetic face set is not coherent

F19. Answers reality-check#12. Section 2 step 3. Replace "Otherwise the part shows the ruled null dash (core.ts:531, `states.null_value`)." with: "Otherwise the part shows the ruled null dash: core.ts:365 and :462 read states.null_value, and :531 writes it into the value part."
Search phrase: core.ts:365 and :462 read states.null_value

F20. Answers integration#5. Section 2 step 5. Replace "At 375 px the face is about 313 px inside its padding. A long label ("Storeys below the main walls") wraps to two lines; values are short there ("2") and stay right-aligned." with: "The face reuses the existing Rows form (ReportPage.tsx:66, flex justify-between gap-3), so a long label wraps as a flex item and its value stays right-aligned; no width is measured or claimed, and the class case of T7 (g) is the whole F20 contract."
Search phrase: the class case of T7 (g) is the whole F20 contract

F21. Answers integration#10. Section 5, Commit 0. Add after the message trailers line: "Commit 0's message cites no FE, M, LC or R id, so the sole-prereg exemption holds (scripts/analysis/mcbylaws/panel.mjs:42, isSolePrereg needs parseMessage(message).ids to be empty); the task-491 fold F7 message rule of section 5 (Message rule (F7)) is for commit 1."
Search phrase: so the sole-prereg exemption holds

F22. Answers regression#7, regression#8. Section 2 steps 1 and 3. Replace "The wording is the approved mock, B.html:636-637." with: "The wording of the seven new texts is the approved mock, B.html:636-637. The fourth side row, Storeys below the main walls, is the card's (scope item 2), not the mock's, and reuses row.wall_storeys; the matches-the-main-image half of RR-0632 stays unpinned (section 1)." Replace "The mock draws metres only; both units is a ruled departure (F15)." with: "The mock draws metres only; both units on the faces is a reading of RR-0705 and RR-0706: their verbatim words (we need a standardized approach; They all get the same treatment even the About the Lot) do not name the faces, and their Reading lines extend the one both-units rule to every length (task-491 fold F15)."
Search phrase: The wording of the seven new texts is the approved mock

F23. Answers plan-compliance-ms-1#6. Section 1, the RR-0632 line. Add: "The leg it should match the main image is left: the main image is a drawing, not a stored-field part, so T6b asserts sheet, face and stored value only."
Search phrase: The leg it should match the main image is left

## 13. Left for the operator (not folded)
1. Q1 (plan Open question 1, a fourth From the side row "Storeys below the main walls"): yes = the row stays as built (9 keys, T6b, T6c, T5b, 37+1 fixtures; recommended; the card's scope item 2 names it); no = o2.side.wall_storeys and its label/value pair per option drop (9 keys to 8, one T6c and one T5b line, fixtures), as RR-0632 verbatim says "just state the total nbr of stories".
2. Q2 (Option 1 face Front and Width stay Not yet available): yes = the whole o1 face is pending, T6c "no o1.above.* key is sent" stands (recommended); no = o1.above.front (front_setback_used_m, no roof form) and o1.above.width bind and send keys, G25f picks them up, T6c's line flips, o1 fixtures and landing fills change; the 18 to 19 record move still comes through o2.
3. Q3 (a bound fitted value with no stored value shows the dash until the dev re-run): yes = Rear, Storeys below the main walls and Walls on o2 draw the dash (recommended; page is dark behind the web switch, so only admin and tester previews show it); no = those rows must read Not yet available, which needs the null text (presentation states.null_value, one string for every dash on the page) or a code change in buildPage (src/lib/surfaces, not on the Files line) and a flip of T6c's states.null_value assertion; the plan writer must measure the reach before asking.
4. Q4 (new, from plan-compliance-mobile-90#1 and its duplicates): do the Option 4 to 7 sample trees in web_landing.sample.json show both faces, filled with illustrative text, because they clone Option 1 (capture throws if a part is left pending): yes = accepted as illustrative fills, no change (recommended); no = faces are kept off the clones by writing explicit o4 to o7 trees or an exclusion, which grows the landing sample (its characters count toward the 80,000 stop) and is a new capture feature.
No other item only the operator can settle.

Plan review round 1: 51 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-497/GROUNDER-PLAN.md; triage docs/reports/reviews/task-497/TRIAGE-PLAN.md
plan-compliance-inc-1#1 MED folded the fitted house is
plan-compliance-inc-1#3 MED folded landed in task-491 c
plan-compliance-inc-1#4 MED folded whose lines 2 to 10
plan-compliance-inc-1#5 MED folded Six conditional path
plan-compliance-mobile-90#1 MED folded Clone reach, a named
plan-compliance-mobile-90#2 MED folded landed in task-491 c
plan-compliance-mobile-90#4 MED folded the fitted house is
plan-compliance-mobile-98#1 MED folded landed in task-491 c
plan-compliance-mobile-98#7 MED folded Six conditional path
plan-compliance-mobile-99-p1#2 MED folded Clone reach, a named
plan-compliance-mobile-99-p2#4 MED folded the fitted house is
plan-compliance-ms-1#1 MED folded landed in task-491 c
plan-compliance-ms-1#2 MED folded Clone reach, a named
plan-compliance-ms-1#4 MED folded the fitted house is
plan-compliance-ms-1#5 MED folded whose lines 2 to 10
plan-compliance-plan-protocol#2 MED folded landed in task-491 c
plan-compliance-plan-protocol#3 MED folded whose lines 2 to 10
plan-compliance-surface-136#2 MED folded Clone reach, a named
plan-error-paths#2 MED folded fixture presence and
plan-error-paths#3 MED folded fixture presence and
reality-check#1 HIGH folded copied from the newe
reality-check#2 HIGH folded Base of this plan: t
reality-check#3 MED folded the fitted house is
reality-check#5 MED folded writes the measured
reality-check#6 MED folded whose lines 2 to 10
reality-check#7 MED folded a node five or six l
reality-check#8 MED folded the T6b A0561 line o
integration#1 HIGH folded push is the first ho
integration#2 HIGH folded copied from the newe
integration#3 HIGH folded re-runs the section
integration#6 MED folded writes the measured
integration#9 MED folded Six conditional path
regression#2 MED folded whose lines 2 to 10
regression#3 MED folded because the 19th fie
regression#4 MED folded whose lines 2 to 10
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-03 Files line: seven conditional paths added by the orchestrator before launch, as fold F15 of the plan orders (the admin preview test, the four docs/reference report-v2 files that report-schema.mjs writes, catalogue-fields.json, the phone behaviour test); the lane edits them only if the build needs it. Base: the board after the task-494 fold (0ec47667e, station PASS).

2026-12-03 taken on the board at lane launch (lane mcreport497, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport497, branch wf2/mcreport497), RR-0240

2026-12-03 lane mcreport497 commit 0: round-236 claimed in ~/Buildo-scratch/ids (round-233 to round-235 held by task-494); prereg-MF-113-1.json written by a node script from prereg-MB-115-2.json (round 235, the newest prereg on the base d773fad09), every CoA total key copied, none typed (fold F3). U6 resolved: rule-lists.mjs resolve on the Files line (131 paths, type build, letter 1) attaches the eight lists of the brief: surface-136, eng-all, mobile-90, mobile-98, mobile-99, plan-protocol, inc-1, ms-1.

2026-12-03 red attempt: T3b (report-record.logic), T5b (customer-report-read.logic), T6 (a) and (d), T6b, T6c and the T2 A0561 second case (report-page.logic) and T7 (report-page.ui) staged alone with this file; the refused attempt is the lane red.out. T8 is proven red by the by-hand phone run (fold F7); T9 is a re-measure (fold F13).

2026-12-03 line cites re-read at the base d773fad09 (fold F1). Moved by the task-494 fold, dated corrections: layer3-catalogue.json buildable_width_m :221 -> :226; front_rear_wall_width_m :228 -> :233; depth_fit_m :275 -> :280; main_wall_height_fit_m :348 -> :353 (its expression text rewritten by task-494; the A0561 oracle in fitted-walls-rear.json still reads main_wall_height_fit_m 7.748, wall_storeys_fit 3, rear_yard_fit_m 20.1513, and increment5-fitted.logic.test.ts:60-66 still reads storeys 4, footprint 52.33, depth 14.66, height 10.56, so the planted T2, T6b and T6c values stand). Held: report-page.logic.test.ts BRIEF_IDS :35, P3c :298, sizeSheetProblems :525, A0175 :576, A0561 plant :601; report-page.json kinds.option :83-137, o1 :485, o1 lotview.caption ending :550, o1 Front :748, o2 :1033, o2 lotview.caption ending :1098, o2 spec_label :1100; page-text.json lotview.above.label :91, pending.available :96; ReportPage.tsx LotView figure :175, <LotView s={s} /> :207, page column :442; ReportBinding.tsx not-placed throw :128, ...lotView(s, P) :281; report-record.logic.test.ts pin :117.

2026-12-03 commit 1 build notes. (1) The page table gains seven page texts, six option roles and 22 face parts per option (o1 all pending; o2 nine bound values, Sides pending); web Face (div data-view, the lot view frame classes, the Rows form) and phone faces() (L.lotView, P.rows). (2) Generators in plan section 6 order: seed-report-v2 --write (presentation + 7 texts; decl moves only provenance.inputs_sha256_16) and --check clean; report-schema --check clean (docs/reference and catalogue-fields.json unchanged); report-capture 72 goldens (fingerprint); report-page-capture 38 changed (32 page goldens, 5 props, the landing sample; the eight lifecycle and checked props unchanged); --check, report-fields --check and rule-lists page --check current. (3) The props member of the five page props was set by a scratch tsx run of reportProps under mobile/tsconfig.json, first proved to reproduce all five committed props at HEAD (REPRODUCED x5), then written once, last; the scratch file was removed. (4) Phone, by hand (fold F6; node v24.22.0, above the Spec 98 floor): red-phone.out (T8 red: the committed view has no face parts, o1 above 0 of 13) and green-phone.out (84 suites, 1348 tests passed; typecheck clean). The first green run found two phone tests that pin o1 part indexes (T2 planted, T3 the part ref): the 22 face parts move each o1 tile part up by 22 (o1.5 -> o1.27, o1.6 -> o1.28, o1.13 -> o1.35); mobile/__tests__/reportScreens.golden.test.ts is on the Files line, so they moved with a dated comment naming the prior pins. (5) Landing: four common face fills, five own fills for o1 and its clones o4 to o7, three for o2 (plan section 2 step 7, fold F11; PILE item 4 default yes).

2026-12-03 T9 (fold F13): the related run of the work does not reach the conformance pin, so the test was staged with its dated comment and the old pin { C-2b 94, C-8 181 }: refused, red-t9.out ('C-2b structural findings 97, pinned 94'; 'C-8 structural findings 186, pinned 181'); the pin is now { C-2b 97, C-8 186 } and the landed commit is its green.

2026-12-03 size stop: the review diff after commit 1 (6529a1d73) is 83,986 characters against the 80,000 stop; the overrun is the landing sample (web_landing.sample.json 34,671 against the plan estimate of about 24,800, fold F17). The orchestrator chose review in two parts at the default per-part bound, the first path plan section 7 offers (RR-0690 decision 5: two parts is inside its ceiling); no bound is raised and the landing sample is not exempted. Nothing more is built on this card.

2026-12-03 The four questions of plan section 13 are answered: RR-0730, operator, verbatim: "yes to all". Q1 both storeys rows stay; Q2 the Option 1 views read Not yet available in full until the next engine card; Q3 the three not-yet-stored Option 2 figures show the dash until the dev re-run; Q4 the landing sample Options 4 to 7 keep the two views with illustrative figures. The page is built on yes for each; nothing is rebuilt. Order label R02 added (records pass, RR-0731, RR-0732).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Built (lane mcreport497): the From above (Footprint, Depth, Width, Front, Sides, Rear) and From the side (Storeys, Storeys below the main walls, Height, Walls) faces of Options 1 and 2, web and phone. Option 2 reads the stored fitted house, every length in the one length rule; Option 1 and the face Sides read Not yet available; the record gains front_rear_wall_width_m (18 to 19). Work commit 6529a1d73 (commit 0 de368d48a); station PASS on 2d312e074 (~/Buildo-scratch/push-station/pass/2d312e074fd2db6c6610128781ab4d9e8b10c6d0.pass) after one re-run of a run marked failed on two worker timeouts with every test passing; the commits after it are records only.
Tests red then green: T3b, T5b, T6 (a, d), T6b, T6c, T7 (red.out; green in 6529a1d73); T8 phone by hand (red-phone.out, green-phone.out); T9 re-measured both ways (red-t9.out; pin C-2b 97, C-8 186).
Size: 83,986 against the 80,000 stop (the landing sample the overrun); reviewed in two parts at --max 80000 (plan section 7, RR-0690 decision 5).
Open for the operator, NOT decided (plan section 13): Q1 the fourth From the side row; Q2 Option 1 face Front and Width stay Not yet available until task-495; Q3 the dash for a bound fitted value with no stored value until the dev re-run; Q4 the Option 4 to 7 landing sample trees show both faces. Each is built on the recommended yes as the default until answered.
Recorded for a later report card to take or leave (no card created): the seven LOW and NIT findings in TRIAGE.md and one un-numbered NIT line.
Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 7 pile; grounder docs/reports/lanes/2026-12-03/mcreport497/GROUNDER.md; triage docs/reports/lanes/2026-12-03/mcreport497/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
