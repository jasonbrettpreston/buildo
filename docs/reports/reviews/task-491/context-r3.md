# Review context for task-491 (no plan id) written 2026-12-03 by backlog-brief.mjs (round 3)

## Task
task-491 McReport card 3b: Options 1 and 2 on the page, every value read from its stored field (the report half of task-486)
status: RUNNING · milestone: m-3 · assignee: @lane-mcreport491 · labels: McFrontend, LANE-REPORT

## Description
What it brings: Options 1 and 2 on the report page. Every value the page draws for the detached house, pitched and flat (sizes, From above, From the side, the size sheet, See details), is read from the stored field its field table names. This is the report half of task-486, split off so each card stays inside one review (operator, RR-0691, verbatim: "Rather than using phase for the larger cards - maybe the approach is just to appropiratly size the tasks on the baord themselves - then it is easier to follow."; RR-0693: a new card only when it replaces part of a running card).

Starts from: PLAN-486-v1 on task-486, the report half (commits R1 to R3 and the field tables "From above", "From the side", "Size sheet"), as folded there. Carried from task-486: acceptance lines 1 and 3; the row labels in row-labels.json for rear_yard_fit_m, wall_storeys_fit and main_wall_height_fit_m (the declaration lists them as labels owed); the size sheet Storeys row reading the fitted storeys; fold 19 of that plan (the See-details sheets and the lot-view fallback line); queue row MF-108.

Needs first: task-486 BUILT and folded (the three fitted rows on the board); the dev re-run of the compute job on its own DB card (rehearsal on the test stack, then the operator's typed GO), because the three rows show Not yet available until it runs.

Design: the approved report (Daylight B mock, pub/B.html); existing components and bindings only; the report face shows label and number only.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-108-2.json, docs/reports/panels/MF-108.json, src/lib/report-projection/format.ts, src/lib/report-projection/project.ts, src/tests/property/report-length.property.test.ts, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/reports/generated/rule-lists-by-kind.md, scripts/surfaces/_schema/report-v2-seed/row-labels.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/admin-report-preview-live.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/report-record.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/entered_used.admin.json, src/tests/fixtures/report-page/entered_used.mobile.json, src/tests/fixtures/report-page/entered_used.pdf.json, src/tests/fixtures/report-page/entered_used.web.json, src/tests/fixtures/report-page/entered.admin.json, src/tests/fixtures/report-page/entered.mobile.json, src/tests/fixtures/report-page/entered.pdf.json, src/tests/fixtures/report-page/entered.web.json, src/tests/fixtures/report-page/entry_off.admin.json, src/tests/fixtures/report-page/entry_off.mobile.json, src/tests/fixtures/report-page/entry_off.pdf.json, src/tests/fixtures/report-page/entry_off.web.json, src/tests/fixtures/report-page/lot_view_drawn.admin.json, src/tests/fixtures/report-page/lot_view_drawn.mobile.json, src/tests/fixtures/report-page/lot_view_drawn.pdf.json, src/tests/fixtures/report-page/lot_view_drawn.web.json, src/tests/fixtures/report-page/lot_view_edges.admin.json, src/tests/fixtures/report-page/lot_view_edges.mobile.json, src/tests/fixtures/report-page/lot_view_edges.pdf.json, src/tests/fixtures/report-page/lot_view_edges.web.json, src/tests/fixtures/report-page/lot_view_shape.admin.json, src/tests/fixtures/report-page/lot_view_shape.mobile.json, src/tests/fixtures/report-page/lot_view_shape.pdf.json, src/tests/fixtures/report-page/lot_view_shape.web.json, src/tests/fixtures/report-page/lot_view_unevaluated.admin.json, src/tests/fixtures/report-page/lot_view_unevaluated.mobile.json, src/tests/fixtures/report-page/lot_view_unevaluated.pdf.json, src/tests/fixtures/report-page/lot_view_unevaluated.web.json, src/tests/fixtures/report-page/v21.admin.json, src/tests/fixtures/report-page/v21.mobile.json, src/tests/fixtures/report-page/v21.pdf.json, src/tests/fixtures/report-page/v21.web.json, src/tests/fixtures/report-page/props/page_all_null.mobile.json, src/tests/fixtures/report-page/props/page_no_ad.mobile.json, src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json, src/tests/fixtures/report-page/props/page_option_hidden.mobile.json, src/tests/fixtures/report-page/props/page_v21.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_absent.admin.json, src/tests/fixtures/surfaces/report/ad_slot_absent.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_absent.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_absent.web.json, src/tests/fixtures/surfaces/report/ad_slot_present.admin.json, src/tests/fixtures/surfaces/report/ad_slot_present.mobile.json, src/tests/fixtures/surfaces/report/ad_slot_present.pdf.json, src/tests/fixtures/surfaces/report/ad_slot_present.web.json, src/tests/fixtures/surfaces/report/at_least.admin.json, src/tests/fixtures/surfaces/report/at_least.mobile.json, src/tests/fixtures/surfaces/report/at_least.pdf.json, src/tests/fixtures/surfaces/report/at_least.web.json, src/tests/fixtures/surfaces/report/error.admin.json, src/tests/fixtures/surfaces/report/error.mobile.json, src/tests/fixtures/surfaces/report/error.pdf.json, src/tests/fixtures/surfaces/report/error.web.json, src/tests/fixtures/surfaces/report/images_empty.admin.json, src/tests/fixtures/surfaces/report/images_empty.mobile.json, src/tests/fixtures/surfaces/report/images_empty.pdf.json, src/tests/fixtures/surfaces/report/images_empty.web.json, src/tests/fixtures/surfaces/report/images_present.admin.json, src/tests/fixtures/surfaces/report/images_present.mobile.json, src/tests/fixtures/surfaces/report/images_present.pdf.json, src/tests/fixtures/surfaces/report/images_present.web.json, src/tests/fixtures/surfaces/report/loading_checked_gated.admin.json, src/tests/fixtures/surfaces/report/loading_checked_gated.mobile.json, src/tests/fixtures/surfaces/report/loading_checked_gated.pdf.json, src/tests/fixtures/surfaces/report/loading_checked_gated.web.json, src/tests/fixtures/surfaces/report/loading_checked.admin.json, src/tests/fixtures/surfaces/report/loading_checked.mobile.json, src/tests/fixtures/surfaces/report/loading_checked.pdf.json, src/tests/fixtures/surfaces/report/loading_checked.web.json, src/tests/fixtures/surfaces/report/loading.admin.json, src/tests/fixtures/surfaces/report/loading.mobile.json, src/tests/fixtures/surfaces/report/loading.pdf.json, src/tests/fixtures/surfaces/report/loading.web.json, src/tests/fixtures/surfaces/report/miss.admin.json, src/tests/fixtures/surfaces/report/miss.mobile.json, src/tests/fixtures/surfaces/report/miss.pdf.json, src/tests/fixtures/surfaces/report/miss.web.json, src/tests/fixtures/surfaces/report/not_buildable.admin.json, src/tests/fixtures/surfaces/report/not_buildable.mobile.json, src/tests/fixtures/surfaces/report/not_buildable.pdf.json, src/tests/fixtures/surfaces/report/not_buildable.web.json, src/tests/fixtures/surfaces/report/not_evaluated.admin.json, src/tests/fixtures/surfaces/report/not_evaluated.mobile.json, src/tests/fixtures/surfaces/report/not_evaluated.pdf.json, src/tests/fixtures/surfaces/report/not_evaluated.web.json, src/tests/fixtures/surfaces/report/not_modelled.admin.json, src/tests/fixtures/surfaces/report/not_modelled.mobile.json, src/tests/fixtures/surfaces/report/not_modelled.pdf.json, src/tests/fixtures/surfaces/report/not_modelled.web.json, src/tests/fixtures/surfaces/report/not_permitted.admin.json, src/tests/fixtures/surfaces/report/not_permitted.mobile.json, src/tests/fixtures/surfaces/report/not_permitted.pdf.json, src/tests/fixtures/surfaces/report/not_permitted.web.json, src/tests/fixtures/surfaces/report/permitted.admin.json, src/tests/fixtures/surfaces/report/permitted.mobile.json, src/tests/fixtures/surfaces/report/permitted.pdf.json, src/tests/fixtures/surfaces/report/permitted.web.json, src/tests/fixtures/surfaces/report/variant_flat.admin.json, src/tests/fixtures/surfaces/report/variant_flat.mobile.json, src/tests/fixtures/surfaces/report/variant_flat.pdf.json, src/tests/fixtures/surfaces/report/variant_flat.web.json, src/tests/fixtures/surfaces/report/variant_pitched_a.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_a.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_a.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_a.web.json, src/tests/fixtures/surfaces/report/variant_pitched_b.admin.json, src/tests/fixtures/surfaces/report/variant_pitched_b.mobile.json, src/tests/fixtures/surfaces/report/variant_pitched_b.pdf.json, src/tests/fixtures/surfaces/report/variant_pitched_b.web.json, src/tests/surfaces/report-shell-fields.logic.test.ts

## Acceptance criteria
- #1 Every value in Options 1 and 2 is read from the stored field in the field table
- #2 The storeys label, the drawing and the stored fitted storeys agree

## Implementation Plan
Planner: read-only planner (not the lane, not the grounder)
Plan id: PLAN-491-v2 (v1 with the operator's answers of RR-0703)

Head read: wf2/board 7b0f48378 "docs(137_mcqueue): board edits 2026-12-03 08:22" (/Users/brettpreston_macmini/Buildo-wt-board).
- Since e9d3bc8b5, `git diff --name-only e9d3bc8b5..HEAD` shows only docs/reports/reviews/task-82/*, the task-82 card and .cursor/MCBYLAWS-QUEUE.md.
- The MCBYLAWS-QUEUE.md hunk is at :24. Lines :104, :107 and :109 still read the same.
- No file cited below moved.
- Read-only: I wrote no file and ran no test, hook, generator, checkout or database command. I ran git reads, grep, Read and in-memory `node` reads, including the gate's own parseRegisterRows over Spec 135.
- Approved artifact: ~/Buildo-scratch/mcfrontend/report-themes/pub/B.html. Spec 135 cites it as "the approved report, RR-0634 frozen" (docs/specs/02-web-admin/135_mcfrontend_decisions_register.md:86).

#### 0. Card, row, scope
- Card task-491: AC #1 "Every value in Options 1 and 2 is read from the stored field in the field table"; AC #2 "The storeys label, the drawing and the stored fitted storeys agree".
- Queue row MF-108 (.cursor/MCFRONTEND-QUEUE.md:760-764) still reads RUNNING for lane mcreport486 (:761). The orchestrator moves it (section 6).
- The engine half is on the board: catalogue-fields.json:1259-1265 and report-v2.decl.json:1485-1491 declare rear_yard_fit_m. The same holds for wall_storeys_fit and main_wall_height_fit_m (node read).
- The task-484 shell is built:
  - eight option sections, the pending text `available` = "Not yet available" (report-v2-seed/page-text.json, `pending.available`);
  - len2 (src/lib/report-projection/format.ts:16, :50-53).
- **Web and phone: both are in this card.**
  - The phone binding renders the same page table and throws on any part it does not place (mobile/src/components/surfaces/ReportBinding.tsx:121-130).
  - report-page-capture.ts writes the mobile views (scripts/surfaces/report-page-capture.ts:12-16).
  - fe.07 "mobile, web, admin and PDF render the same declaration" (docs/specs/02-web-admin/136_mcfrontend_handbook.md:52).
  - Commit 1 needs no phone code: size rows are drawn by P.rows (ReportBinding.tsx:225). Commit 2 adds roles, so the phone code changes there.

#### 1. Rules quoted first
- **RR-0703** (2026-12-03, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3626-3627), operator, verbatim: "1. I'm not sure how we store them - we need to look at what we decided but the user - prefers sq ft and perhaps - both or an option to change. 2. Option 1 view - Not yet available is fine - but when will the actual data be available. I 3. yes 4. yes 5. yes - your decisions - yes and yes". Applied here:
  - Q1 = not metric only: lengths show both units, imperial first, and no toggle on this card.
  - Q2 = yes, Option 1 views read Not yet available per row.
  - Q3 = yes, the Option 1 size sheet's Storeys and Footprint read Not yet available.
  - Q4 = yes, the two value blocks are reuse.
  - Q5 = yes, the front yard "(estimated)" mark is left off.
- **FE-44** (Spec 135:66): "Units across the whole report: store METRIC only. The page producer sends each number pre-formatted in both units; the client only switches which is shown, with no maths ...; the conversion factor is content/settings, never code; one toggle ...; the default is imperial". Operator, 2026-11-14: "store metric and show both. y". Its lock is OWED: src/tests/surfaces/report-units.logic.test.ts (gate parser: FE-44 status OWED).
- **RR-0661 Q6** (FE-44 dated note, Spec 135:66): "no units switch on this card". This card keeps that.
- **RR-0646** (MD:3299-3300): "the report should be a schema and match to the existing database fields".
- **RR-0663** (MD:3387-3389): "Absolutely - approved Recommendation: the fitted house" (the Option 2 size sheet).
- **RR-0662** (MD:3382-3384): "... Question Option1 0 that's fine its temproary - question 2 - sure ...".
- **RR-0632** (MD:3234), **RR-0619** (MD:3178).
- **RR-0691** (MD:3563-3564): right-sized cards. MD item 31 (MD:3571): about 80,000 characters of room per review part.
- **RR-0696 item 4** (MD:3588-3590): the recompute is a separate DB card.
- **Spec 136:**
  - fe.05 "no maths in the UI" (136:46)
  - fe.06 (136:49)
  - fe.18 (136:85)
  - fe.24 "the renderer throws on an unknown field" (136:103)
  - fe.34 page contract (136:133)
  - fe.42 "the callout and dimension labels wait for by-law row parts that carry a field"; fail closed (136:157)
  - fe.44 (136:163)
  - fe.46 "a new component kind ... is an operator ruling" (136:169); Q4 answered yes
  - fe.48 "Anything ... with no source ... is left out" (136:175)
  - fe.53 read Spec 126 §11b.3 first (136:190)
  - fe.57 44 px (136:202)
- docs/specs/00_engineering_standards.md:379: unit conversions "MUST have at least one fast-check property test".
- **Spec 137:**
  - Rule 3 (docs/specs/00-architecture/137_mcqueue.md:98) with the two-commit close note (:132-133)
  - Rule 10 (:125)
  - DONE (:77)
  - lane practices (:154)
- **Spec 08:** "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:500); "Red tests first, then the code, through the real hooks" (:528); STATUS line (:545).
- **McBylaws queue:** .cursor/MCBYLAWS-QUEUE.md:107 "Changing a test assertion ... is a ruling" (each re-pin below names RR-0663, RR-0662 or RR-0703); :109 prereg alone, the card file may ride with it; :104 principles.
- **Card DoD citations that moved** (verified): 08 :462 is now :500, :490 is now :528, :505 is now :545; 137 :109 is now :125, :84 is now :98, :63 is now :77; 124a :988 is now :992 (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:992).
- **Principles served:** accurate (one stored field per value) and understandable (both units, imperial first, as the areas).

#### 2. Facts found (code, seed, spec, hook lines only)
- **Bindings are data.**
  - project.ts:119-151; the type is the scenario before "/", so o1 and o2 both read detached_house (:141).
  - A value is sent only for a computed row the formatter accepts; otherwise the dash (:323-333; report-presentation.json `states.null_value` "—").
  - RECORD_FIELDS (:208) and RECORD_SHAPE_SHA (:210) derive from the bound fields.
- **The area rules are already imperial first, both units:**
  - area_sqft_m2_paren "2,670 sq ft (248 m²)" (format.ts:44-45)
  - area_sqft_m2_dot (:46-47)
  - the tile area_sqft plus area_m2 (:40-43)
  - whole sq ft and whole m², half-up (:37-38)
  - **These stay as they are.** The size-sheet Footprint keeps area_sqft_m2_paren. The face Footprint uses area_sqft_m2_dot, the mock's "1,063 sq ft · 99 m²" (B.html:636).
- **The factor is a pinned setting.**
  - parcels_m_to_ft: default 3.28084, min = max 3.28084 (scripts/seeds/logic_variables.json:8212-8217).
  - It is already read once by pinnedSetting in src/lib/parcels/geometry.ts:8.
  - project.ts reads its own area factor the same way (project.ts:97) and passes it to the formatter, which imports nothing (format.ts:11; pinned at src/tests/admin-report-preview-live.logic.test.ts:149).
  - formatPageRule(rule, n, sqftPerM2) is called with three arguments by project.ts:330 and :340, src/lib/parcels/tracked.ts:138 and :159, and three tests (grep).
- **Feet precedent:** formatHeight prints feet to one decimal from the passed-in parcels_m_to_ft (src/lib/massing/geometry.ts:116-120).
- **Today's o1/o2 size rows** (report-page.json o2 parts 27-50):
  - B9.2 binds storeys_max; B9.11 binds footprint_max_m2.
  - B9.3, B9.14 and B9.17 are pending "len1 owed".
  - B9.15 and B9.18 are pending "no field".
  - B9.16 and size.panel.ver are pending "estimated".
  - There are no From above or From the side value parts. kinds.option is closed and buildPage checks it (src/lib/surfaces/report/core.ts:493).
- **No live drawings.** No producer sends `drawings` (only core.ts:483-488 reads them), so live lotview parts with `needs` are dropped (core.ts:510). The new blocks carry no `needs`.
- **Mock, Options 1 and 2:**
  - Face From above (B.html:636, :700): Footprint, Depth, Width, Front, Sides, Rear.
  - Face From the side (:637, :701): storeys, Height, Walls.
  - Size sheet (:986, :1028): adds "Storeys below the main walls".
  - The mock has no set-back depth and no parapet note, so neither is built (fe.48).
- **Renderers.**
  - Web: Rows (src/components/report/ReportPage.tsx:60-73), LotView returns null without a drawing (:170-187), option (:189-226).
  - Phone: picker (ReportBinding.tsx:69-131), lotView (:153-167), assembly (:269-284).
  - Phone classes reused: L.lotView and L.lotViewLabel (mobile/src/constants/reportPage.ts:104-105), L.row, L.rowLabel and L.rowValue (:148-150). **reportPage.ts is not touched.**
- **Generated outputs.**
  - Row labels flow into catalogue-fields.json and report-v2.decl.json (scripts/surfaces/_schema/seed-report-v2.mjs:47, :578). Then report-schema writes the label into docs/reference/maxbld-report-v2-schema.md (form at :102), maxbld-report-v2.types.ts (:339 form) and maxbld-report-v2.schema.json (:1561 form).
  - report-v2.rulings.json and maxbld-report-v2.sample.json do not carry these labels (seed-report-v2.mjs:525-528 builds rulings from entries; grep finds no catalogue label in either).
  - Page texts flow into report-presentation.json (seed-report-v2.mjs:688, :703).
- **Fingerprints.**
  - FP_FILES = ad-contract, binding-sources, report-presentation, report-tree.schema, report-v2.decl (scripts/surfaces/report-checks.mjs:22-28). The page goldens add report-page.json and report-page.schema.json (report-page-capture.ts:27).
  - 72 report goldens, 32 page goldens; web_landing.sample.json carries the fingerprint (:4660-4672).
  - Exempt globs cover the goldens and props (scripts/analysis/rule-lists.json `exempt`). The landing sample is not exempt.
- **A dated note on a Spec 135 row moves Spec 136.** The status line counts notes ("+1 dated note", 795bc0810 diff of 136_mcfrontend_handbook.md). It also moves the generated rule-lists page (its 136 character count; same commit). It does not move scripts/surfaces/_schema/surface-rule-map.json: that holds only id, status and anchor (FE-44 entry), and 795bc0810 did not touch it.
- **Gate arm C** (scripts/analysis/mcbylaws/cite-arms.mjs):
  - It reads the newest prereg-MF-108-k at the parent (:80, :154-158).
  - Every rule must be RULED (:160-162).
  - Every FE id named anywhere in the message (scripts/analysis/mcbylaws/cite-parse.mjs:38-44) must be in rules and not OWED, unless its lock lands with red evidence under docs/reports/red-evidence/ (cite-arms.mjs:112, :123-128, :163-168).
  - Gate statuses (parseRegisterRows): FE-05, FE-06, FE-07, FE-18, FE-24, FE-30, FE-34, FE-41, FE-42, FE-63, FE-64 are RULED. **FE-44 and FE-46 are OWED.**
  - Precedent: task-484's FE-44 note commit 795bc0810 named only FE-06, FE-34 and FE-41 in its message, and its prereg rules were FE-05, FE-06, FE-18, FE-31, FE-34, FE-41 (prereg-MF-106-1.json).
- **CHK.3 / ledger.** It fires only on an ADDED file under src/components/report/**, mobile/src/components/** or mobile/src/constants/report*, a new dependency, or a binding-sources.json change (scripts/analysis/policy-checks/chk3-nothing-new.mjs:4-6, :22-24; docs/reports/policy/policy-config.json chk3_component_globs). **This card adds no such file, so no ledger row and no Operator-Ruling escape are needed.** (U5 resolved.)
- **Protected paths** need the owner's y at push: docs/reports/panels/**, src/tests/fixtures/surfaces/**, Spec 135 (mcbylaws/protected-paths.json:55, :68-69).
- **Customer records.**
  - A shape-moved record is never served and is recomputed on the one-lot path (src/lib/parcels/report-record.ts:6-12).
  - That path computes with the step's own core and writes nothing (src/lib/parcels/report-compute.ts:5-8). It is dark behind the web live switch (:10-12).
  - So no refresh job and no DB step. (U8 resolved.)
- **The golden-25 harness** of admin-report-preview-live builds rows with the step's own buildParcelRows and the board catalogue, flat option cells included (src/tests/admin-report-preview-live.logic.test.ts:49-57, :65-74, :89-96). It is the same call the fitted-rows oracle test reads (src/tests/steps/compute_maxbld_scenarios/increment5-fitted-walls.logic.test.ts:24-28). **So the rows carry the fitted ids, and (a) "findings []" (:180-183) stays green.** (U3 resolved.)
- **sampleScene.ts** reads only the summary, title and address sections (src/components/surfaces/web/sampleScene.ts:20-33, :42-51). It is not affected. (U6 resolved.)
- **The phone props `props` member** has no writer in the repo. report-page-capture.ts carries it over (:14, :188). No writeFileSync under mobile/__tests__ (grep). It was last moved by hand from the binding output (commit 247026905, "report golden props").
- **The field inventory's inputs** name none of this card's files (docs/reference/maxbld-report-field-inventory.md:89-110). Off the line.

#### 3. The change, in build order

**Commit 0 (records, alone):** prereg-MF-108-2.json plus the task file (MCBYLAWS-QUEUE.md:109).
- Content is prereg-1's form with:
  - plan_ref PLAN-491-v2 (task-491);
  - rules FE-05, FE-06, FE-07, FE-18, FE-24, FE-30, FE-34, FE-42 (all RULED). FE-44 is NOT in rules: it is OWED (cite-arms.mjs:160-162).
  - expected_moves [], totals copied from prereg-1;
  - expected_other_moves: the o1/o2 size rows, the two value blocks, the length rule.
- The round is claimed in ~/Buildo-scratch/ids. prereg-1 is not edited.
- Every draft message is first run through `node scripts/analysis/mcbylaws/gate.mjs --commit-msg <file>` (MCBYLAWS-QUEUE.md:108 note C1).

**Commit 1: the length rule and the size sheet** (review part 1). Tests first (section 4), then:

1. **Length rule** in src/lib/report-projection/format.ts:
   - PAGE_RULES gains `len_ft_m_paren` (format.ts:16).
   - formatPageRule gains an optional fourth argument `ftPerM`. The rule refuses (null) when ftPerM is not a finite positive number (the same guard as sqftPerM2 at :35). Other rules ignore it, so tracked.ts and the three-argument tests are untouched.
   - Form: `${feet to one decimal, half-up, grouped} ft (${metres to two decimals, half-up} m)`, half-up as len2 (:51-52). Example: 16.01136 gives "52.5 ft (16.01 m)".
   - format.ts still imports nothing.
2. **project.ts:**
   - adds `export const FT_PER_M = pinnedSetting(seed, 'parcels_m_to_ft')` beside :97 (the SQFT_PER_M2 pattern; fe.44 "the conversion factor is ... settings, never code");
   - passes it at :330 and :340;
   - the known-rule list (:134) already includes PAGE_RULES.
   - No source kind changes; RECORD_* are derived.
3. **Property test,** new: src/tests/property/report-length.property.test.ts, the report-sqft-rounding form. It asserts for every finite n ≥ 0 up to 1,000,000:
   - feet within 0.05 of n × 3.28084 (typed as the independent reference);
   - metres within 0.005;
   - monotone;
   - the exact shape `^\d{1,3}(,\d{3})*\.\d ft \(\d{1,3}(,\d{3})*\.\d{2} m\)$`;
   - refusal of NaN, ±∞ and negatives, and of a missing or bad ftPerM.
   - Examples: 16.011359725 gives "52.5 ft (16.01 m)"; 5.236 gives "17.2 ft (5.24 m)"; 0 gives "0.0 ft (0.00 m)".
4. **Spec 135 FE-44 dated note** (row at :66), M-246 form, prior text kept. It quotes RR-0703 verbatim and states: lengths in Options 1 and 2 are sent in both units, imperial first, metric in brackets, by the page rule len_ft_m_paren from the registered parcels_m_to_ft; no toggle on this card (RR-0661 Q6 stands); the report-units lock stays owed. About this lot keeps len2 (RR-0661 Q7).
   - Regenerate: `node scripts/surfaces/generate-surface-handbook.mjs --write` (Spec 136's fe.44 status line count) and `node scripts/analysis/rule-lists.mjs page --write` (the rule-lists page).
   - `--check` on both after writing (.husky/pre-commit:44; handbook-rule-map.logic.test.ts).
5. **row-labels.json** gains the three entries the card names: rear_yard_fit_m "Rear setback", wall_storeys_fit "Storeys below the main walls", main_wall_height_fit_m "Main wall height". These are the page-text wording (page-text.json row.rear_setback, row.main_wall) and B.html:986.
6. **page-text.json** gains `row.wall_storeys` "Storeys below the main walls" (B.html:986).
7. **report-page.json, o2 size rows** (RR-0663, RR-0646):

   | Brief | Field | Rule | Key |
   |---|---|---|---|
   | B9.2 | storeys_fit | int | unchanged |
   | NEW pair after B9.2: label row.wall_storeys, brief B9.2 | wall_storeys_fit | int | o2.row.wall_storeys |
   | B9.3 | height_fit_m | len_ft_m_paren | o2.row.height |
   | B9.11 | footprint_fit_m2 | area_sqft_m2_paren, unchanged | unchanged |
   | B9.14 | front_setback_used_m | len_ft_m_paren | o2.row.front |
   | B9.15 | rear_yard_fit_m | len_ft_m_paren | o2.row.rear |
   | B9.17 | depth_fit_m | len_ft_m_paren | o2.row.depth |
   | B9.18 | main_wall_height_fit_m | len_ft_m_paren | o2.row.main_wall |

8. **report-page.json, o1 (Q3 yes):**
   - B9.2, the new B9.2 pair, B9.3, B9.11, B9.15, B9.17 and B9.18 become `pending: available`. The `why` is "no pitched fitted row: Spec 78 FD-2, C7; RR-0662, RR-0703 item 2; MF-108".
   - B9.14 binds front_setback_used_m (len_ft_m_paren, o1.row.front).
9. **Both options:** B9.16 and size.panel.ver become `pending: available` with why "no source kind (bylaw_resolution_results; the scenario computed_at)". B9.12, B9.13 and every cost part are unchanged.
10. **$comment** gains one dated note quoting RR-0663, RR-0662 and RR-0703 verbatim.
11. **Landing fills** (web_landing.sample.json `illustrative.common`): every length fill takes the new form, e.g. "size.row.value#B9.14": "19.7 ft (6.00 m)". Missing B9.3, B9.17 and B9.18 fills are added.
12. **Synthetic response fixtures:** the new o2 value keys are added by hand to the response_fixture of v21.{web,mobile,admin,pdf}.json and props/page_*.mobile.json (capture never changes fixtures: report-page-capture.ts:4-5).
13. **Regenerate, in order:**
    1. `node scripts/surfaces/_schema/seed-report-v2.mjs --write`: catalogue-fields.json, report-v2.decl.json, report-presentation.json.
    2. `node scripts/analysis/report-schema.mjs --write`: the three docs/reference files.
    3. `npx tsx scripts/surfaces/report-capture.ts`: the 72 report goldens.
    4. `npx tsx scripts/surfaces/report-page-capture.ts`: the 32 page goldens, the props views and the landing sample.
    5. The props `props` member is then set from the binding's output (no writer exists; see UNVERIFIED U1).
14. `npm run typecheck`, then the station after the commit (137:154).

**Commit 2: the two face blocks** (review part 2). Tests first, then:
- **page-text.json** gains:
  - `lotview.side.label` "From the side"
  - `above.depth` "Depth", `above.width` "Width", `above.front` "Front", `above.sides` "Sides", `above.rear` "Rear"
  - `side.walls` "Walls"
  - (B.html:636-637). It reuses lotview.above.label, row.footprint, row.height and row.storeys. Every new text is digit-free (B2 lock, admin-report-preview-live.logic.test.ts:243-248).
- **report-page.json** `kinds.option` gains `above.label`, `above.row.label`, `above.row.value`, `side.label`, `side.row.label`, `side.row.value` (Q4 yes). None carries `needs`.
- **o2 From above,** in mock order:

  | Label | Field | Rule | Brief |
  |---|---|---|---|
  | Footprint | footprint_fit_m2 | area_sqft_m2_dot | B9.11 |
  | Depth | depth_fit_m | len_ft_m_paren | B9.17 |
  | Width | front_rear_wall_width_m | len_ft_m_paren | B17 |
  | Front | front_setback_used_m | len_ft_m_paren | B9.14 |
  | Sides | pending available, why "no source kind" | — | B9.16 |
  | Rear | rear_yard_fit_m | len_ft_m_paren | B9.15 |

- **o2 From the side:**

  | Label | Field | Rule | Brief |
  |---|---|---|---|
  | Storeys | storeys_fit | int | B9.2 |
  | Height | height_fit_m | len_ft_m_paren | B9.3 |
  | Walls | main_wall_height_fit_m | len_ft_m_paren | B9.18 |

  - Keys are o2.above.* and o2.side.*.
- **o1:** the same labels, every value `pending: available` with the Option 1 why (RR-0703 item 2 yes).
- **Web, ReportPage.tsx:** one local composition of the existing T and Rows. Two `<figure data-view="above|side">` with the LotView class set (:175-176), placed after `<LotView>` (:207). One column inside the 430 frame. No `!`, no maths.
- **Phone, ReportBinding.tsx:** one helper of P.text plus P.rows with L.lotView, L.lotViewLabel, L.row, L.rowLabel and L.rowValue. It is spliced after `...lotView(s, P)` (:279). testIDs report-<id>-above and report-<id>-side. No new `!` (ceiling 5, src/tests/non-null-assertion-comment.logic.test.ts:37).
- **Landing fills** for the new value roles go in `illustrative.common` (lengths in the new form).
- Regenerate: seed-report-v2 --write, report-capture, report-page-capture, then the props member.
- Re-measure the conformance pin. Station.

**Commit 3:** review records (docs/reports/lanes/).

**Commit 4:** the two-commit close (137:132-133). Records only; no protected path (scripts/hooks/check-lane-close.mjs:887-888).

**Not built here:**
- Sides, the step-back, the by-law rows, the Calculated date and the by-law version: no source kind.
- A units toggle (RR-0661 Q6; FE-44's lock stays owed).
- A pitched fitted form: no card exists (MD:3628 reading), owed to the operator as an answer.
- The side elevation drawing; the main image storeys (task-485); costs.
- The parapet note and set-back depth (fe.48).
- The "(estimated)" mark (Q5 yes).
- About this lot lengths: they stay len2 (RR-0661 Q7).

#### 4. Tests first: red, then green
Red is proven by a refused commit attempt through the real hooks, saved as lane red.out.

**Commit 1:**
- **T0** src/tests/property/report-length.property.test.ts (new; SPEC LINK docs/specs/00_engineering_standards.md:377-379 and Spec 135 FE-44). Red: formatPageRule returns null for the unknown rule.
- **T1** src/tests/surfaces/report-page.logic.test.ts, new describe "task-491 size sheet":
  - (a) the o2 table above;
  - (b) the o1 pending set naming MF-108, with o1 B9.14 bound;
  - (c) B9.16 and size.panel.ver pending `available`;
  - (d) planted: o1 B9.2 bound to storeys_fit fails.
  - Red: o2 B9.2 is storeys_max today.
- **T2** same file, projectStoredPage with makeStoredScenarioRow rows (src/tests/factories.ts:825), values as the engine stores for parcel 173273 (depth_m 33.57; front 4.37; depth_fit 13.18864; storeys_fit 2; wall_storeys 3; footprint_fit 76.626; height_fit 5.536). Expected:
  - o2.row.storeys "2"; o2.row.wall_storeys "2";
  - o2.row.rear "52.5 ft (16.01 m)"; o2.row.main_wall "17.2 ft (5.24 m)"; o2.row.height "18.2 ft (5.54 m)"; o2.row.depth "43.3 ft (13.19 m)"; o2.row.front "14.3 ft (4.37 m)";
  - o2.row.footprint "825 sq ft (77 m²)";
  - no o1 fitted key;
  - a not_evaluated rear row sends no key;
  - storeys 4 with wall storeys 3 shows "4" and "3".
- **T3** src/tests/report-record.logic.test.ts:114: `toBe(11)` becomes `toBe(18)`, named (RR-0663): footprint_max_m2 leaves, eight fitted fields join.
- **T4** src/tests/admin-report-preview-live.logic.test.ts:
  - :189-191 (c) becomes "['o2 storeys_fit detached_house']";
  - :306-310 G25 drops o1/o2 storeys and footprint (the golden-25 key has no fitted keys: expected.jsonl columns), with a named comment pointing to the fitted oracle test increment5-fitted-walls.logic.test.ts and T2;
  - :458-463 moves to the o2 storeys_fit row;
  - :563 reads o2.row.storeys.
  - The rule list check :127-133 stays green: len_ft_m_paren is bound.
- **T5** src/tests/customer-report-read.logic.test.ts:109, :139-142: the fixture gains the fitted rows, the o1 storeys/footprint keys leave, and the o2 keys take the new values.

**Commit 2:**
- **T6** report-page.logic.test.ts:
  - (a) the o2 and o1 block bindings;
  - (b) **AC #2 lock:** for one stored set, o2.side.storeys = o2.row.storeys = stored storeys_fit, and o2.side.walls = o2.row.main_wall. Planted: binding side Storeys to storeys_max fails.
  - Red: buildPage refuses an unknown role (core.ts:493).
- **T7** src/tests/surfaces/report-page.ui.test.tsx: `[data-view=above]` and `[data-view=side]` dt/dd in mock order; o1 dd data-pending; both blocks drawn with no drawings (the :168 fail-closed check kept).
- **T8** mobile/__tests__/reportScreens.golden.test.ts: report-o2-above and report-o2-side place every row part. Red before the binding: "part o2.N.above.row.label ... is not placed" (ReportBinding.tsx:128).
- **T9** src/tests/surfaces/surface-conformance.logic.test.ts:48: a named re-measure of ReportPage.tsx C-2b and C-8, prior pin { 94, 181 }, under the rule at :40-41.

#### 4b. Integration check

| Reader | What happens | Handling |
|---|---|---|
| report-page.logic P1 :44-72; P4 :395, :400 | unchanged (no new brief or tile part) | none |
| admin F :127-133 | green (rule bound) | none |
| admin F :149 | green (format.ts imports nothing) | none |
| admin (a) :180-183 | green (U3 resolved) | none |
| admin (c), G25, :458-463, :563 | red | T4 |
| customer-report-read :109, :139-142 | red | T5 |
| report-record :114 | red | T3 |
| report-lot-size-rule :64, :70, :91 | follows RECORD_FIELDS; calls formatPageRule with three arguments, unaffected (optional fourth) | none |
| report-most-space :26 | follows RECORD_FIELDS | none |
| tracked.ts :138, :159 | unaffected (optional argument) | none |
| report-sqft-rounding.property :15 | unaffected | none |
| report-record.infra :47; parcels-tracked.infra :75 | symbolic sha | none |
| report-honest :30 | count 72 unchanged | none |
| report-no-maths | format.ts and project.ts are outside its four dirs (admin :144-148) | none |
| handbook-rule-map.logic | green after the 136 write | none |
| rule-lists page --check (.husky/pre-commit:44) | green after page --write | none |
| seed-report-v2, report-schema, report-fields --check (.husky/pre-commit:35, :42) | green after --write; inventory unchanged | none |
| mobile reportScreen.mount, reportChecked, gateStability | read the props goldens | if the station shows red, they join by dated note (RR-0570 form) |
| web-landing.logic :541 | unchanged | none |
| sampleScene.ts | not affected | none |
| non-null pin :37 | no new `!` | none |

#### 5. Gates each commit meets
- **Trailers on each code commit:** `Task: task-491` with the task file staged; `McFrontend-Task: MF-108` with docs/reports/panels/MF-108.json updated in commit 1 (plan PLAN-491-v2).
- **FE ids in messages:** only from prereg-2's rules. **The message never writes the id of the units row**, because an OWED id named in a message fails unless its lock lands (cite-arms.mjs:163-166). It says "the Spec 135 units row (dated note, RR-0703)", the 795bc0810 precedent.
- **CHK.3:** no ledger row (no added component file, no binding-sources change).
- **check-spec-diff:** not triggered.
- **Loop arm:** not triggered (no layer23 or scorer path).
- **Push:** the owner's y for Spec 135, the panel record and src/tests/fixtures/surfaces/** (protected-paths.json:55, :68-69).

#### 6. Ordered commits, fold order and standing lane rules
- Order: 0 prereg-2 alone; 1 red attempt, then work, then station; 2 red attempt, then work, then station; review in two parts, then grounder, then 3 records; fold as a merge commit with the board as first parent (MD:3603; RR-0694 item 34); 4 close; fold.
- The walk on lot 173273 waits for the separate DB card's dev re-run (RR-0696 item 4). The build uses planted rows.
- **Standing lane rules:**
  1. The lane merges no other lane and not the board. The orchestrator makes the board merges into the lane (137:154, practice 1).
  2. On a test-only skip, the "Review round" line goes ONLY in the closing commit (MD:3618-3622, orchestrator item 37).
  3. Queue row MF-108 is moved by the orchestrator on the board, at launch and at fold (RR-0690 decision 4, validated at MD:3571). The lane does not touch .cursor/MCFRONTEND-QUEUE.md.
  4. Commit at a boundary, write the next-steps file, and run the station after each large commit (137:154).

#### 7. Size (GUESS; file sizes and part counts, not a measured diff)
- **Part 1 (commits 0-1):** about 65,000-70,000 non-exempt characters:
  - report-page.json ~13k
  - tests ~20k
  - property test ~4k
  - format.ts and project.ts ~4k
  - Spec 135 FE-44 line, old and new, plus note ~4k
  - Spec 136 ~1k
  - generated decl, catalogue-fields and reference docs ~5k
  - landing sample ~7k
  - prereg ~5k
  - texts and labels ~1.5k
- **Part 2 (commit 2):** about 55,000-60,000:
  - report-page.json ~10k
  - landing sample ~18k (o1's parts cloned into o4 to o7)
  - renderers ~7k
  - texts ~3k
  - tests ~15k
  - pin ~1k
- The goldens, props and rule-lists page are exempt.
- Total about 120,000-130,000, under 160,000. **One card, two parts.** No cut is needed. If the measured range passes 160,000, cut after commit 1: commit 2 becomes its own card, and the lane stops and hands back.

#### 8. Risks
- **Shared files.** task-485, the task-487 page-half card and the Options 3/4 card share report-page.json, page-text, presentation, the renderers and the goldens. The second lander re-runs the three generators; nothing is hand-merged.
- **Two length forms on one page:** About this lot stays len2 metric (RR-0661 Q7, FE-44 note at Spec 135:66) while Options 1 and 2 show both units. The FE-44 note states it. The toggle card unifies it later.
- **Landing fill:** the B9.2 fill fills both Storeys rows of a cloned landing option with one illustrative digit.
- **Duplicate "From above" label** only on the synthetic lot_view_* goldens (no live drawings).
- **Before the dev re-run,** stored lots show the dash for the three new rows (project.ts:329).

#### 9. Operator rulings and acceptance
- **Rulings used:** RR-0703, RR-0663, RR-0662, RR-0646, RR-0632, RR-0619, RR-0661 Q6/Q7, FE-44.
- **Acceptance:**
  - AC #1: T1, T2, T6a, T7, T8.
  - AC #2: T6b. The face Storeys = the size-sheet Storeys = stored storeys_fit. The side drawing is not drawn (RR-0662) and the main image is task-485.

**Files** (generators in section 3; goldens exempt but named because the hooks check them):

Files: the 136 paths of the Files line in the card Description above (one list, kept in one place; the same paths this plan was written with).

Not on the line:
- .cursor/MCFRONTEND-QUEUE.md (the orchestrator)
- scripts/surfaces/_schema/surface-rule-map.json (unchanged by a dated note)
- mobile/src/constants/reportPage.ts, src/lib/parcels/tracked.ts, src/tests/factories.ts, the field inventory (not touched)

Operator steps: the owner's y at push (protected paths). No DB step. The walk after the separate DB card's re-run.
STATUS: ready

#### 10. Decisions taken at the plan stage (orchestrator; RR-0703, RR-0705)
1. **Length form "52.5 ft (16.01 m)":** feet to one decimal, metres to two decimals, half-up, imperial first with metric in brackets. Your proposal holds against the code:
   - It is the bracket shape of the existing area rule "2,670 sq ft (248 m²)" (format.ts:44-45).
   - Feet to one decimal is the existing height formatter (src/lib/massing/geometry.ts:116-120).
   - Metres to two decimals is the existing len2 the operator ruled for lengths (format.ts:50-53; RR-0661 Q7 note, Spec 135:66) and the mock's size sheet "5.81 m", "4.37 m" (B.html:986).
   - Rule name: len_ft_m_paren, beside area_sqft_m2_paren (format.ts:16).
2. **The factor:** project.ts reads parcels_m_to_ft by pinnedSetting beside SQFT_PER_M2 (project.ts:97; logic_variables.json:8212-8217) and passes it as an optional fourth argument. format.ts stays import-free (admin-report-preview-live.logic.test.ts:149), and three-argument callers (tracked.ts:138, :159) are untouched.
3. **The area rules stay as they are:** area_sqft_m2_paren on the size sheet; area_sqft_m2_dot on the face Footprint as the mock draws it (B.html:636). Both are already imperial first, both units (format.ts:44-47).
4. **About this lot frontage and depth stay len2 metric** (RR-0661 Q7). Not this card's rows.
5. **The units row is cited without its id.** It is kept out of prereg-2's rules, and the commit message does not write the OWED units-row id. Otherwise arm C refuses: cite-arms.mjs:160-168; the gate parser reads FE-44 as OWED. Precedent: 795bc0810 and prereg-MF-106-1.json.
6. **The new FE-44 note moves Spec 136 and the rule-lists page**, both on the line. It does not move surface-rule-map.json (795bc0810's file list).
7. RR-0705 (operator, verbatim: "1. great ! - we need a standardized approach"): len_ft_m_paren is the ONE standard rule for a length shown to the customer; later cards bind it and add no second length form.

#### 11. UNVERIFIED (the planner could not confirm these by reading)
- **U1.** The props member of props/page_*.mobile.json has no writer (report-page-capture.ts:14, :188; no writeFileSync under mobile/__tests__). The lane sets it from reportProps(view) for each view, as commit 247026905 did by hand. Exact procedure not read.
- **U2.** That the 7 lifecycle and checked props do not move. Their content comes from lifecycle/checked inputs, not the page table (report-page-capture.ts:183-198), so expected unchanged. Confirm by the capture run.
- **U7.** Section 7 sizes are estimates, not a measured diff.
- **U10.** That handbook-rule-map.logic.test.ts needs no edit for one more FE-44 note. 795bc0810 moved 136 without editing it (its file list).
- **Resolved since v1:** U3 (rows carry the fitted ids), U4 (FE statuses read by the gate's own parser; FE-44 OWED, handled by decision 5), U5 (no ledger row: chk3 scope), U6 (sampleScene unaffected), U8 (one-lot compute uses the step core, dark behind the switch). U9 is dropped (card status lines are not facts about code).

#### 12. Folds of plan review round 1 (grounder Birch-Rule-M4; RR-0706)
These folds are part of the plan. Where a fold says replace, delete or correct, the fold text stands and the earlier sentence it names does not. Where it says add, the text is added to the section it names. F1 to F21 answer the review findings; R1 to R7 carry RR-0706 (operator, verbatim: "They all get the same treatment even the About the Lot").

F1. Answers integration#3, reality-check#1, regression#1. Section 4, T3 (and the 4b row for report-record :114). Replace the sentence starting "**T3** src/tests/report-record.logic.test.ts:114: `toBe(11)` becomes `toBe(18)`" with: "**T3** src/tests/report-record.logic.test.ts:114 and its title at :111 (eleven of them): commit 1 re-pins 11 to 18, named (RR-0663): footprint_max_m2 leaves (only o1 and o2 bound it), storeys_max stays (o3 binds it) and eight fitted fields join (storeys_fit, wall_storeys_fit, height_fit_m, footprint_fit_m2, front_setback_used_m, rear_yard_fit_m, depth_fit_m, main_wall_height_fit_m); the title names the number. **T3b** commit 2 re-pins 18 to 19, named (RR-0663): front_rear_wall_width_m (declared at scripts/surfaces/_schema/report-v2.decl.json:328) joins for the face Width row, bound by no section today, and RECORD_SHAPE_SHA moves a second time (a shape-moved record is never served, report-record.ts)." The 4b row reads "red | T3 (18), T3b (19)". Search phrase: commit 2 re-pins 18 to 19, named (RR-0663)

F2. Answers integration#1, integration#2, mobile-99-p2#4. Section 3, commit 1 step 12. Replace the sentence starting "**Synthetic response fixtures:** the new o2 value keys are added by hand" with: "12. **Synthetic response fixtures, by hand** (capture never changes fixtures, report-page-capture.ts:4-5; buildPage throws on any value key the table no longer has, core.ts:547). REMOVE o1.row.storeys and o1.row.footprint from every response_fixture: the 32 page goldens (entered, entered_used, entry_off, v21 and lot_view_* in web, mobile, admin and pdf), the five props/page_*.mobile.json files and the landing sample's own response_fixture (o1 B9.2 and B9.11 become pending). ADD o2.row.wall_storeys, o2.row.height, o2.row.front, o2.row.rear, o2.row.depth and o2.row.main_wall to the same files, and in commit 2 the o2.above.* and o2.side.* keys. o2.row.storeys and o2.row.footprint stay. The landing sample's response_fixture MUST gain o2.row.wall_storeys: otherwise that part stays a dash and capture throws (report-page-capture.ts:138); an o2 fill for size.row.value#B9.2 is not used because it would give both o2 Storeys rows one text (report-page-capture.ts:76)." Search phrase: REMOVE o1.row.storeys and o1.row.footprint from every response_fixture

F3. Answers regression#5 (and integration#2 step 11). Section 3 step 11 and commit 2 landing fills. Replace "Missing B9.3, B9.17 and B9.18 fills are added." with: "The B9.3, B9.17 and B9.18 fills already exist in the o1 and o2 own fills and B9.14, B9.15, B9.16 and size.panel.ver in common, so none is added; every length fill takes the new form. Capture throws on a part left pending and on an unused key (report-page-capture.ts:136, :138) and a fill overwrites any part with the same role and brief (:76), so every pending part in o1 and its clones o4 to o7 gets a fill: o1 B9.2 (both Storeys rows, one illustrative digit), B9.11, B9.3, B9.15, B9.17, B9.18, B9.16 and size.panel.ver are covered by the existing o1 own and common fills, which o4 to o7 copy; o8 (cloned from o3) is not affected. In commit 2 each new pending or value part of the face blocks is filled in illustrative.common by role#brief (above.row.value#B9.11, #B9.17, #B17, #B9.14, #B9.16, #B9.15; side.row.value#B9.2, #B9.3, #B9.18), lengths in the new form." Search phrase: every pending part in o1 and its clones o4 to o7

F4. Answers integration#4, mobile-98#2, mobile-98#4, error-paths#1, reality-check#3, reality-check#4. Section 4, T2 and T6. Replace the T2 stored-values sentence and the expected list with: "T2 values as stored for golden-25 case A0175_26NY (parcel 173273, expected.jsonl): depth_m 33.57; front_setback_used_m 4.37; depth_fit_m 13.18864; storeys_fit 2; wall_storeys_fit 2 (the by-law limit row wall_storeys is 3 and is not bound); footprint_fit_m2 76.626; height_fit_m 5.536; main_wall_height_fit_m 5.236; rear_yard_fit_m 16.01136; front_rear_wall_width_m 5.81. Expected: o2.row.storeys '2'; o2.row.wall_storeys '2'; o2.row.rear '52.5 ft (16.01 m)'; o2.row.main_wall '17.2 ft (5.24 m)'; o2.row.height '18.2 ft (5.54 m)'; o2.row.depth '43.3 ft (13.19 m)'; o2.row.front '14.3 ft (4.37 m)'; o2.row.footprint '825 sq ft (77 m²)'. T2 expects o1.row.front '14.3 ft (4.37 m)' and no other o1 fitted key (o1 B9.14 is bound because front_setback_used_m has no roof form, while depth_fit_m and height_fit_m are flat_or_shallow_roof only). Second case, lot A0561 detached_house: storeys_fit 4 with wall_storeys_fit 3 shows '4' and '3' and main wall 7.748 gives '25.4 ft (7.75 m)' (the 2 and 2 lot cannot tell a wrong binding). T6 (commit 2) also asserts o2.above.footprint '825 sq ft · 77 m²', o2.above.depth '43.3 ft (13.19 m)', o2.above.width reads 19.1 ft (5.81 m), o2.above.front '14.3 ft (4.37 m)', o2.above.rear '52.5 ft (16.01 m)', o2.side.storeys '2', o2.side.height '18.2 ft (5.54 m)', o2.side.walls '17.2 ft (5.24 m)'. In commit 2 the o1 face Front, Width and every o1 face value are pending available (RR-0703 item 2) although the o1 size-sheet Front is bound." Search phrase: T2 expects o1.row.front and no other o1 fitted key

F5. Answers integration#5, regression#3. Section 4, T4. Replace the T4 bullet list (":189-191 (c) becomes ...", ":306-310 G25 drops ...", ":458-463 moves ...", ":563 reads o2.row.storeys") with: "- :189-191 (c): the mutated row changes from storeys_max to storeys_fit of detached_house, the title reads 'a finding for o2', and the expectation is ['o2 storeys_fit detached_house'] (after the change no section binds storeys_max for detached_house; o3 binds it on detached_houseplex only). - :308-309 G25 drop the o1 and o2 storeys and footprint expectKey calls (the golden-25 key holds by-law maximum columns only), with a named comment pointing at increment5-fitted-walls.logic.test.ts, T2 and F6. - the compared floor at :339-340 is re-measured after the four cells per case leave (an upper-bound count of expected.jsonl gives at most 288 left against 250, so it may go red); the lane measures it, sets the new floor with a dated comment and counts the F6 loop cells. - :458-463 moves to the detached_house storeys_fit row (status unlimited) and key o2.row.storeys; the o1.row.homes undefined assertion at :462 stays on o1. - the read is at :560, not :563: it reads o2.row.storeys and its expected value changes to the stored storeys_fit of the k0 rows (k0.storeys.v is storeys_max)." Search phrase: the compared floor at :339-340 is re-measured after the four cells leave

F6. Answers regression#2, ms-1#4. Section 4, T4 (new item). Add: "- G25f: a 25-lot loop compares each o2 fitted key with its stored row: for each lot of KEY, projectStoredPage with storedRowsOf(k) (the step's own rows), every bound o2 fitted key (o2.row.storeys, wall_storeys, height, footprint, front, rear, depth, main_wall and the o2.above.* and o2.side.* keys) equals the formatted stored row, or is absent when the row is not computed. It uses a four-argument wrapper formatPageRuleWith(rule, n, SQFT_PER_M2, M_TO_FT) (the :30 wrapper passes three arguments, so len_ft_m_paren returns null and fmt() would throw). expected.jsonl is not edited (operator key). G25 is retired for the o1 and o2 storeys and footprint keys on purpose: that guarantee moves from the 25 key lots to this loop, the seven oracle lines and T2." Search phrase: a 25-lot loop compares each o2 fitted key with its stored row

F7. Answers integration#6. Section 5 (FE ids in messages). Add: "No commit message writes an M-n, LC-n or R-XX token (nor INV-n, BOOT-1 or the words Spec 133 section m.N): parseMessage collects them (cite-parse.mjs:11, :24) and each must be in prereg rules or the commit fails cite-not-in-rules (cite-arms.mjs:168). The M-246 form belongs inside the Spec 135 dated note, never in a message. A message names only the eight FE ids of prereg-2, and never the units row id." Search phrase: No commit message writes an M-n, LC-n or R-XX token

F8. Answers integration#7. Section 4b last generator row and section 3 step 13.1. Replace "seed-report-v2, report-schema, report-fields --check (.husky/pre-commit:35, :42)" with: "report-fields and report-schema --check run in .husky/pre-commit (:35, :42); seed-report-v2 --check is not in any hook, tests run it (report-generator-fields.logic.test.ts and others), so a stale decl shows at the test run, and the lane runs node scripts/surfaces/_schema/seed-report-v2.mjs --check by hand after the write." Search phrase: seed-report-v2 --check is not in any hook, tests run it

F9. Answers integration#8. Section 3 commit 2. Add: "Briefs for the six roles (all existing ids, so BRIEF_IDS is unchanged, report-page.logic.test.ts:48): above.label and side.label take brief B17; each above.row.label and above.row.value pair takes the brief of its value (Footprint B9.11, Depth B9.17, Width B17, Front B9.14, Sides B9.16, Rear B9.15) and each side pair B9.2, B9.3 and B9.18. Value keys: o2.above.footprint, depth, width, front, rear and o2.side.storeys, height, walls (Sides is pending and has no key; o1 pending parts have none); none matches the P4 regex at report-page.logic.test.ts:399." Search phrase: above.label and side.label take brief B17

F10. Answers integration#9. Section 3 commit 1 step 2. Replace "adds `export const FT_PER_M = pinnedSetting(seed, 'parcels_m_to_ft')` beside :97" with: "project.ts imports M_TO_FT from geometry.ts:8 instead of a second pinnedSetting read (the same pinned parcels_m_to_ft; the sqft pair needed a parity pin at report-projection-settings.logic.test.ts:35, a file this card does not touch), and passes it as the fourth argument at :330 and :340; the F6 wrapper imports the same M_TO_FT." Search phrase: project.ts imports M_TO_FT from geometry.ts:8 instead of a second pinnedSetting read

F11. Answers integration#10. Section 11 U2 and section 3 step 13. Replace "That the 7 lifecycle and checked props do not move." with: "The eight lifecycle and checked props (checking, error_lines, error, holding, loading, miss_lines, miss, ready under src/tests/fixtures/report-page/props) stay byte-identical after capture; reportScreens.golden.test.ts:117 asserts their props. The lane checks git status after capture, and if any of them or src/tests/fixtures/surfaces/report/states.json moves it adds the path to the Files line before the commit (check-task-files)." Search phrase: the eight lifecycle and checked props stay byte-identical after capture

F12. Answers integration#11. Sections 2 and 4. Correct the cites: "the role check is core.ts:513, not :493 (:493 is the vocabulary read; a second copy is in assertPage); `...lotView(s, P)` is at ReportBinding.tsx:281, not :279; the admin read of o1.row.storeys is :560, not :563." Search phrase: the role check is core.ts:513, not :493

F13. Answers integration#12. Section 4b table. Add the row: "| mobile/__tests__/reportPage.behaviour.test.tsx :38, :49 | mounts the page_* props views, so it renders the new blocks | green after the props regeneration |". Search phrase: reportPage.behaviour.test.tsx mounts the page_* props views

F14. Answers integration#13. Section 3 step 5. Add: "The other six fitted fields (storeys_fit, height_fit_m, footprint_fit_m2, front_setback_used_m, depth_fit_m, front_rear_wall_width_m) keep label equal to field id in catalogue-fields.json and the reference docs; the generator prints labels owed and exits 0, accepted and not part of this card." Search phrase: the other six fitted fields keep label equal to field id

F15. Answers reality-check#2 and RR-0706 (mock). Section 10 decision 1 and section 2 Mock bullet. Add: "The approved mock draws lengths in metres only (face lengths to one decimal, size-sheet lengths whole metres or two decimals, no feet; B.html:636-637, :986, :938) and its size-sheet rows read Buildable width and Building depth, so both units is a deliberate departure from the metres-only mock, ruled by RR-0703 item 1, RR-0705 item 1 and RR-0706; the mock's size sheet has no Rear, Main wall, Sides, Coverage or FSI row (those come from the page table)." Search phrase: both units is a deliberate departure from the metres-only mock

F16. Answers regression#4. Section 3 step 7 and the dated note. Add: "The by-law maximum Storeys and Footprint rows of Options 1 and 2 (storeys_max and footprint_max_m2) are retired from view on purpose (RR-0663, RR-0703 item 3): no section binds footprint_max_m2 after this change, so it also leaves the stored record, storeys_max stays only through o3, and the headline Max build size stays the by-law maximum while the rows below it read fitted values; the $comment note says so." Search phrase: are retired from view on purpose (RR-0663, RR-0703 item 3)

F17. Answers regression#6. Section 3 step 9. Add: "B9.16 and size.panel.ver change under RR-0661 A2 (the words Not yet available for a value with no stored field, page-text.json pending.available), not under RR-0703: item 5 covers only the Front estimated mark. Both have no source kind and the face Sides row takes the same text." Search phrase: B9.16 and size.panel.ver change under RR-0661 A2

F18. Answers ms-1#5, error-paths#3, ux#1. Section 8, bullet "**Before the dev re-run,**". Replace with: "Before the dev re-run a stored lot has no rear_yard_fit_m, wall_storeys_fit or main_wall_height_fit_m row, so the three rows draw the ruled null dash before the re-run (project.ts:329; states.null_value), not Not yet available: pending text is for a part with no stored field and the dash is for a bound field with no stored value (admin-report-preview-live.logic.test.ts:458). The card Description says Not yet available; the close-out tells the operator, and the page is dark behind the web switch so only the admin and tester previews show the dash. T2 locks the dash." Search phrase: the three rows draw the ruled null dash before the re-run

F19. Answers mobile-90#6, mobile-99-p1#2, mobile-99-p2#3, plan-protocol#2, ux#5. Section 3 Not built here. Add: "**See details (carried fold):** the size-sheet panel rows are built in commit 1 (T1, T2); its by-law rows (29), the Calculated date and the by-law data version have no source kind and stay pending Not yet available. **The lot-view fallback line** (lotview.note.*) is a needs part drawn only with a drawing and no producer sends drawings (core.ts:510), so the lot-view fallback line is not built here and an unevaluated lot's face rows read the dash (F18). Both are named to the operator in the close-out." Search phrase: the lot-view fallback line is not built here

F20. Answers eng-all#2, eng-all#6, mobile-90#3. Section 4 T7 and T8. Add: "T7 (g) 375px class case: no fixed width and no prefixed class on both figures (precedent search-web-binding.ui.test.tsx:277); the page column is max-w-[430px] at every width (ReportPage.tsx:442), so the blocks are one column and no md: grid is built (carried task-486 fold 31 named an md: grid; the frame is the narrower contract). T8 adds the same 375px case for the phone nodes (L.lotView carries no fixed width)." Search phrase: 375px class case: no fixed width and no prefixed class

F21. Answers plan-protocol#5. Section 3 Not built here. Replace "A pitched fitted form: no card exists (MD:3628 reading), owed to the operator as an answer." with: "A pitched fitted form: task-495 (MB-116, engine card B; RR-0707, RR-0708) builds the pitched fitted rows and a page card binds Option 1 after it and its dev re-run (task-495: report page bindings not in scope); until then Option 1 reads Not yet available (RR-0703 item 2). This answers the operator's when and the close-out says so." Search phrase: task-495 (MB-116) builds the pitched fitted rows

R1 (RR-0706 F1, verified: report-page.json lot section lines 2242-2247 and 2254-2259, rule at :2246 and :2258). Section 3 commit 1, insert after step 2: "2a. report-page.json, section lot (RR-0706, amending RR-0661 Q7): the two value parts move from len2 to len_ft_m_paren. Frontage: role row.value, brief F3.1, field frontage_m, key lot.frontage (was len2). Depth: role row.value, brief F3.3, field depth_m, key lot.depth (was len2). Keys, briefs, the separator F3.2 (lot.fd.sep) and the parcels sources do not change; the implausible-lot withholding (project.ts:101, :297) stays." Search phrase: 2a. report-page.json, section lot (RR-0706, amending RR-0661 Q7)

R2 (RR-0706 F2, verified: format.ts:14-16, :50-53; admin test :131; shell-fields :103 is the only other len2 hit). Section 3 commit 1 step 1 first bullet and section 4 (add T10) and 4b. Replace the first bullet with: "PAGE_RULES gains len_ft_m_paren and loses len2; the len2 case (format.ts:50-53) is deleted and the :14-15 comment is replaced by a dated comment (len2, task-484, RR-0661 Q7, retired by RR-0706; every report length uses len_ft_m_paren). Nothing binds len2 after R1 (only report-page.json:2246 and :2258 did), and admin-report-preview-live.logic.test.ts:131 equates the bound rules to PAGE_RULES, so len2 left in would turn it red; R1 and R2 land in the same commit." Add "T10 src/tests/surfaces/report-shell-fields.logic.test.ts:103: toEqual(['len2', 'len2']) becomes toEqual(['len_ft_m_paren', 'len_ft_m_paren']) with a named comment citing RR-0706 (MCBYLAWS-QUEUE.md:107); red before R1." Add 4b rows: "admin :129-131 | red if len2 stays | R2 removes it" and "report-shell-fields :103 | red | T10". Search phrase: PAGE_RULES gains len_ft_m_paren and loses len2

R3 (RR-0706 F3). Section 4 T0 and T2, and section 3 step 11. Add T0 examples: "7.61 gives 25.0 ft (7.61 m) and 33.57 gives 110.1 ft (33.57 m)" (24.97 and 110.14 feet). Add to T2 (parcels columns frontage_m 7.61, depth_m 33.57): lot.frontage '25.0 ft (7.61 m)' and lot.depth '110.1 ft (33.57 m)'. Landing fills (web_landing.sample.json illustrative.sections.lot): row.value#F3.1 '10.0 m' becomes '32.8 ft (10.00 m)', row.value#F3.3 '28.4 m' becomes '93.2 ft (28.40 m)'. No test pins a frontage or depth string; no golden response_fixture holds lot.frontage or lot.depth values, so the page goldens change only in the part rule, rewritten by capture. Search phrase: 33.57 gives 110.1 ft (33.57 m)

R4 (RR-0706 F4, verified: B.html:938 reads 7.61 m × 33.57 m, :937 lot size 2,749 sq ft · 255 m²). Section 2 Mock bullet. Add: "About this lot in the approved mock reads Frontage × depth 7.61 m × 33.57 m (B.html:938, :955); the mock draws areas imperial first but lengths metric only and RR-0706 overrides the mock for lengths, so the page reads 25.0 ft (7.61 m) × 110.1 ft (33.57 m), joined by the page text lot.fd.sep (F3.2)." Search phrase: RR-0706 overrides the mock for lengths

R5 (RR-0706 F5). Section 3 step 4 (Spec 135 note) and step 10 ($comment). Replace the last note sentence "About this lot keeps len2 (RR-0661 Q7)." with the dated-note text of DELTA-RR0706 F5 for step 4 (RR-0703 and RR-0706 verbatim, every length on the report page including About this lot frontage and depth is sent feet first with metres in brackets by len_ft_m_paren from parcels_m_to_ft; "RR-0661 Q7 is amended by RR-0706 and the page rule len2 is retired"; areas keep their rules; no units switch, RR-0661 Q6, the report-units lock stays owed), and the step 10 $comment note of F5 (adds RR-0706 verbatim and the len2 retirement). The commit message still never names the units row id. Search phrase: RR-0661 Q7 is amended by RR-0706

R6 (RR-0706 F6). Files line and section 7. Add one path to the card Description Files line (the line check-task-files reads) and to section 9: "add src/tests/surfaces/report-shell-fields.logic.test.ts to the Files line" (the paths become 137; the other paths are already listed). Section 7 part 1 becomes about 68,000-73,000 and the total about 123,000-133,000, still under 160,000. Search phrase: add src/tests/surfaces/report-shell-fields.logic.test.ts to the Files line

R7 (RR-0706 F7). Sections 8, 3 and 10. "Section 8: delete the bullet Two length forms on one page"; in section 3 Not built here delete the bullet "About this lot lengths: they stay len2 (RR-0661 Q7)"; replace section 10 decision 4 with "About this lot frontage and depth take len_ft_m_paren too (RR-0706), and len2 is removed from PAGE_RULES (format.ts:16, :50-53) because nothing binds it after the change and the rule-set test requires every page rule to be bound"; add RR-0706 to section 1 rules and section 9 rulings used. Search phrase: delete the bullet Two length forms on one page

#### 13. Left for the operator (not folded)
- P1: should a bound fitted field with no stored value read Not yet available instead of the dash? Changing it alters buildPage and null_value for every row (core.ts:365, project.ts:329) and would widen the card. It covers the card Description wording, task-486 fold 30 (unevaluated lot, From above rows) and surface-136#3 and plan-ux#6 (per-row reasons). Operator decision.
- P2: does RR-0706 reach the search map card len1 (src/lib/parcels/display-rules.ts)? A different surface; separate card if wanted (DELTA-RR0706 UNVERIFIED).
- P3: the carried lot-view fallback line is dropped by F19 because no drawing producer exists; operator to confirm the drop.
- P4: the plain answer to RR-0703 item 2 and RR-0705 item 2 (when Option 1 data arrives) is owed: task-495 (MB-116) after its dev re-run. It is a close-out statement, not a plan change.

Plan review round 1: 42 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-491/GROUNDER-PLAN.md; triage docs/reports/reviews/task-491/TRIAGE-PLAN.md
plan-compliance-mobile-90#3 MED folded 375px class case: no
plan-compliance-mobile-90#6 MED folded the lot-view fallbac
plan-compliance-mobile-98#2 MED folded T2 expects o1.row.fr
plan-compliance-mobile-98#4 MED folded T2 expects o1.row.fr
plan-compliance-mobile-99-p1#2 MED folded the lot-view fallbac
plan-compliance-mobile-99-p2#3 MED folded the lot-view fallbac
plan-compliance-ms-1#4 MED folded a 25-lot loop compar
plan-compliance-ms-1#5 MED folded the three rows draw
plan-compliance-plan-protocol#2 MED folded the lot-view fallbac
plan-compliance-surface-136#5 MED folded 2a. report-page.json
plan-engineering-eng-all#2 MED folded 375px class case: no
plan-error-paths#1 MED folded T2 expects o1.row.fr
plan-error-paths#3 MED folded the three rows draw
plan-ux#1 MED folded the three rows draw
plan-ux#2 MED folded 2a. report-page.json
plan-ux#5 MED folded the lot-view fallbac
integration#1 HIGH folded REMOVE o1.row.storey
integration#2 HIGH folded REMOVE o1.row.storey
integration#3 HIGH folded commit 2 re-pins 18
integration#4 MED folded T2 expects o1.row.fr
integration#5 MED folded the compared floor a
integration#6 MED folded No commit message wr
integration#7 MED folded seed-report-v2 --che
reality-check#1 HIGH folded commit 2 re-pins 18
reality-check#2 MED folded both units is a deli
regression#1 HIGH folded commit 2 re-pins 18
regression#2 MED folded a 25-lot loop compar
regression#4 MED folded are retired from vie
regression#5 MED folded every pending part i

## Implementation Notes
2026-12-03 taken on the board at lane launch (lane mcreport491, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport491, branch wf2/mcreport491), RR-0240

2026-12-03 session 1 commit 0: prereg-MF-108-2.json (round 231, claimed in ~/Buildo-scratch/ids/round-231) lands alone with this file before any surface path moves (MCBYLAWS-QUEUE.md:109); rules are the eight RULED Spec 135 rows of plan section 3; totals copied from prereg-MF-108-1.json.

2026-12-03 commit 1 red attempt: tests T0 (report-length.property), T1/T2 (report-page.logic task-491 describes), T3 (report-record 11 to 18), T4 (admin preview c, G25 + G25f, ST, live read), T5 (customer-report-read), T10 (report-shell-fields len_ft_m_paren) staged alone with this file; the refused attempt is lane red.out.

2026-12-03 commit 1 (the length rule and the size sheet): len_ft_m_paren in format.ts (len2 retired, RR-0706); project.ts passes M_TO_FT from geometry.ts (F10); report-page.json o2 size rows on the fitted fields, the new Storeys below the main walls pair, o1 fitted rows pending available (RR-0703 item 2) with o1 B9.14 bound, B9.16 and size.panel.ver pending available (RR-0661 A2), lot frontage and depth on len_ft_m_paren; three row labels and page text row.wall_storeys; Spec 135 units row dated note (RR-0703, RR-0706) with Spec 136 regenerated (rule-lists page unchanged by --write, --check current); fixtures by hand (F2) and the landing length fills (F3; every illustrative length fill of the sample takes the new form, o3 to o8 included, for one form on the page); generators and captures re-run; the props member set from reportProps by a scratch tsx run under mobile/tsconfig.json, first proved to reproduce the committed props at the parent (U1 resolved). Lifecycle and checked props unchanged (F11). Red: lane red.out (typecheck: formatPageRule takes 3 arguments).

2026-12-03 CUT (orchestrator decision under plan section 7, after the lane measured the review diff at 118,106 characters after commit 1, over the 80,000 bound for part 1; not an operator ruling; told to the operator): this card closes on commits 0 (45cea5263) and 1 (4e4f73517). Commit 2 is NOT built here and becomes a successor card. What commit 2 held: plan section 3 'Commit 2: the two face blocks' (page-text lotview.side.label, above.depth, above.width, above.front, above.sides, above.rear, side.walls; report-page.json kinds.option roles above.label, above.row.label, above.row.value, side.label, side.row.label, side.row.value; o2 From above rows Footprint footprint_fit_m2 area_sqft_m2_dot, Depth depth_fit_m, Width front_rear_wall_width_m, Front front_setback_used_m, Sides pending, Rear rear_yard_fit_m; o2 From the side rows Storeys storeys_fit, Height height_fit_m, Walls main_wall_height_fit_m; o1 the same labels all pending available; ReportPage.tsx two figure blocks; ReportBinding.tsx one helper; landing fills for the new roles; regenerations and props); section 4 tests T6 (block bindings and the AC #2 lock: face storeys = size-sheet storeys = stored storeys_fit, planted storeys_max fails), T7 (web ui), T8 (phone golden), T9 (conformance pin re-measure); folds F1 second half (T3b: RECORD_FIELDS 18 to 19, front_rear_wall_width_m joins), F2 last clause (the o2.above.* and o2.side.* fixture keys), F3 second half (illustrative.common fills by role#brief for the face blocks), F4 T6 expectations, F6 the o2.above.* and o2.side.* part of the G25f loop, F9 (briefs and value keys of the six roles), F13 (reportPage.behaviour.test.tsx row), F20 (375px class case, T7 g and T8). Acceptance lines that move with it: AC #1 for the From above and From the side values (this card covers the size sheet, About this lot lengths and See details rows); AC #2 moves whole to the successor (its lock T6b is the face Storeys against the size-sheet Storeys and the stored storeys_fit; on this card T2 locks only the size-sheet Storeys to the stored storeys_fit, and no drawing is drawn, RR-0662).

## References
- docs/reports/reviews/task-491/GROUNDER-PLAN.md
- docs/reports/reviews/task-491/TRIAGE-PLAN.md
- docs/reports/reviews/task-491/seat-integration-1.md
- docs/reports/reviews/task-491/seat-reality-check-1.md
- docs/reports/reviews/task-491/seat-regression-1.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

## Documents
- (none)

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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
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
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row — "1. reco approved 2. yes approved b approved 3. approved add rule list Question Option1 0 that's fine its temproary - question 2 - sure q3 - unclear what this is asking - seven examples - approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3384)
- RR-0663 Option 2 size sheet reads the fitted house rows — "Absolutely  - approved Recommendation: the fitted house" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3389)
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0165 Answer ONE-5
- RR-0166 Answer ONE-12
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

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row (names RR-0662) — "1. reco approved 2. yes approved b approved 3. approved add rule list Question Option1 0 that's fine its temproary - question 2 - sure q3 - unclear what this is asking - seven examples - approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3384)
- RR-0663 Option 2 size sheet reads the fitted house rows (names RR-0663) — "Absolutely  - approved Recommendation: the fitted house" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3389)

## Prior reviews and lane reports
### task-491 (this task)
- docs/reports/reviews/task-491/FINDINGS-PLAN.md
- docs/reports/reviews/task-491/FOLD-CHECK.md
- docs/reports/reviews/task-491/GROUNDER-PLAN.md
- docs/reports/reviews/task-491/TRIAGE-PLAN.md
- docs/reports/reviews/task-491/seat-integration-1.md
- docs/reports/reviews/task-491/seat-reality-check-1.md
- docs/reports/reviews/task-491/seat-regression-1.md
- docs/reports/lanes/2026-12-01/mcreport486/REPORT.md (lane report naming task-491)
### task-486 (dependency)
- docs/reports/reviews/task-486/FINDINGS-PLAN.md
- docs/reports/reviews/task-486/FOLD-CHECK.md
- docs/reports/reviews/task-486/GROUNDER-PLAN.md
- docs/reports/reviews/task-486/TRIAGE-PLAN.md
- docs/reports/reviews/task-486/seat-integration-1.md
- docs/reports/reviews/task-486/seat-reality-check-1.md
- docs/reports/reviews/task-486/seat-regression-1.md
- docs/reports/lanes/2026-12-01/mcauth476/REPORT.md (lane report naming task-486)
- docs/reports/lanes/2026-12-01/mcreport486/REPORT.md (lane report naming task-486)

## Dependencies
- task-486 McReport card 3: Options 1 and 2, the detached house (pitched and flat), end to end with three new fitted rows · status: BUILT
  final summary: Engine half of McReport card 3 (MB-113) landed: the three fitted rows rear_yard_fit_m, wall_storeys_fit and main_wall_height_fit_m in the catalogue and switchboard (RR-0654 items 1 and 2), prereg MB-113-4 with the seven worked examples (RR-0662), the generated declaration and reference docs, red then green through the real hooks; station PASS e80a92c76. The report half, AC 1 and AC 3 are carried by task-491 (dated note 2026-12-02; RR-0691, RR-0693); the dev re-run of the compute job is its own DB card (RR-0696 item 4).

Review round 1: 2 fixed, 0 task, 0 ruling, 6 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-01/mcreport486/GROUNDER.md; triage docs/reports/lanes/2026-12-01/mcreport486/TRIAGE.md
