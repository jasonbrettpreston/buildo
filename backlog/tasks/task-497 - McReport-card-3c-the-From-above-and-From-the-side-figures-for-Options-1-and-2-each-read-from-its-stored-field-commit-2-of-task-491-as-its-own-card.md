---
id: TASK-497
title: >-
  McReport card 3c: the From above and From the side figures for Options 1 and
  2, each read from its stored field (commit 2 of task-491 as its own card)
status: LATER
assignee: []
created_date: '2026-12-03T15:35:00Z'
updated_date: '2026-12-03T15:48:00Z'
labels:
  - McFrontend
  - LANE-REPORT
milestone: m-3
dependencies:
  - TASK-491
priority: high
type: build
ordinal: 190210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the From above and From the side figures for Options 1 and 2 on the report page, each read from its stored field. This is commit 2 of task-491, cut off at that card's size stop (118,106 characters after commit 1) and built as its own card on top of task-491's fold.

type: build

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-113-1.json, docs/reports/panels/MF-113.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/report-record.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/fixtures/report-page/entered_used.admin.json, src/tests/fixtures/report-page/entered_used.mobile.json, src/tests/fixtures/report-page/entered_used.pdf.json, src/tests/fixtures/report-page/entered_used.web.json, src/tests/fixtures/report-page/entered.admin.json, src/tests/fixtures/report-page/entered.mobile.json, src/tests/fixtures/report-page/entered.pdf.json, src/tests/fixtures/report-page/entered.web.json, src/tests/fixtures/report-page/entry_off.admin.json, src/tests/fixtures/report-page/entry_off.mobile.json, src/tests/fixtures/report-page/entry_off.pdf.json, src/tests/fixtures/report-page/entry_off.web.json, src/tests/fixtures/report-page/lot_view_drawn.admin.json, src/tests/fixtures/report-page/lot_view_drawn.mobile.json, src/tests/fixtures/report-page/lot_view_drawn.pdf.json, src/tests/fixtures/report-page/lot_view_drawn.web.json, src/tests/fixtures/report-page/lot_view_edges.admin.json, src/tests/fixtures/report-page/lot_view_edges.mobile.json, src/tests/fixtures/report-page/lot_view_edges.pdf.json, src/tests/fixtures/report-page/lot_view_edges.web.json, src/tests/fixtures/report-page/lot_view_shape.admin.json, src/tests/fixtures/report-page/lot_view_shape.mobile.json, src/tests/fixtures/report-page/lot_view_shape.pdf.json, src/tests/fixtures/report-page/lot_view_shape.web.json, src/tests/fixtures/report-page/lot_view_unevaluated.admin.json, src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json, src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json, src/tests/fixtures/report-page/lot_view_unevaluated.web.json, src/tests/fixtures/report-page/v21.admin.json, src/tests/fixtures/report-page/v21.mobile.json, src/tests/fixtures/report-page/v21.pdf.json, src/tests/fixtures/report-page/v21.web.json, src/tests/fixtures/report-page/props/page_all_null.mobile.json, src/tests/fixtures/report-page/props/page_no_ad.mobile.json, src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json, src/tests/fixtures/report-page/props/page_option_hidden.mobile.json, src/tests/fixtures/report-page/props/page_v21.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json, src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_absent.web.json, src/tests/fixtures/surfaces/report/ad_slot_present.admin.json, src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_present.web.json, src/tests/fixtures/surfaces/report/at_least.admin.json, src/tests/fixtures/surfaces/report/at_least.mobile.json, src/tests/fixtures/surfaces/report/at_least.pdf.json, src/tests/fixtures/surfaces/report/at_least.web.json, src/tests/fixtures/surfaces/report/error.admin.json, src/tests/fixtures/surfaces/report/error.mobile.json, src/tests/fixtures/surfaces/report/error.pdf.json, src/tests/fixtures/surfaces/report/error.web.json, src/tests/fixtures/surfaces/report/images_empty.admin.json, src/tests/fixtures/surfaces/report/images_empty.mobile.json, src/tests/fixtures/surfaces/report/images_empty.pdf.json, src/tests/fixtures/surfaces/report/images_empty.web.json, src/tests/fixtures/surfaces/report/images_present.admin.json, src/tests/fixtures/surfaces/report/images_present.mobile.json, src/tests/fixtures/surfaces/report/images_present.pdf.json, src/tests/fixtures/surfaces/report/images_present.web.json, src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json, src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json, src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json, src/tests/fixtures/surfaces/report/loading_checked_gated.web.json, src/tests/fixtures/surfaces/report/loading_checked.admin.json, src/tests/fixtures/surfaces/report/loading_checked.mobile.json, src/tests/fixtures/surfaces/report/loading_checked.pdf.json, src/tests/fixtures/surfaces/report/loading_checked.web.json, src/tests/fixtures/surfaces/report/loading.admin.json, src/tests/fixtures/surfaces/report/loading.mobile.json, src/tests/fixtures/surfaces/report/loading.pdf.json, src/tests/fixtures/surfaces/report/loading.web.json, src/tests/fixtures/surfaces/report/miss.admin.json, src/tests/fixtures/surfaces/report/miss.mobile.json, src/tests/fixtures/surfaces/report/miss.pdf.json, src/tests/fixtures/surfaces/report/miss.web.json, src/tests/fixtures/surfaces/report/not_buildable.admin.json, src/tests/fixtures/surfaces/report/not_buildable.mobile.json, src/tests/fixtures/surfaces/report/not_buildable.pdf.json, src/tests/fixtures/surfaces/report/not_buildable.web.json, src/tests/fixtures/surfaces/report/not_evaluated.admin.json, src/tests/fixtures/surfaces/report/not_evaluated.mobile.json, src/tests/fixtures/surfaces/report/not_evaluated.pdf.json, src/tests/fixtures/surfaces/report/not_evaluated.web.json, src/tests/fixtures/surfaces/report/not_modelled.admin.json, src/tests/fixtures/surfaces/report/not_modelled.mobile.json, src/tests/fixtures/surfaces/report/not_modelled.pdf.json, src/tests/fixtures/surfaces/report/not_modelled.web.json, src/tests/fixtures/surfaces/report/not_permitted.admin.json, src/tests/fixtures/surfaces/report/not_permitted.mobile.json, src/tests/fixtures/surfaces/report/not_permitted.pdf.json, src/tests/fixtures/surfaces/report/not_permitted.web.json, src/tests/fixtures/surfaces/report/permitted.admin.json, src/tests/fixtures/surfaces/report/permitted.mobile.json, src/tests/fixtures/surfaces/report/permitted.pdf.json, src/tests/fixtures/surfaces/report/permitted.web.json, src/tests/fixtures/surfaces/report/variant_flat.admin.json, src/tests/fixtures/surfaces/report/variant_flat.mobile.json, src/tests/fixtures/surfaces/report/variant_flat.pdf.json, src/tests/fixtures/surfaces/report/variant_flat.web.json, src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_a.web.json, src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_b.web.json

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
<!-- SECTION:PLAN:END -->
