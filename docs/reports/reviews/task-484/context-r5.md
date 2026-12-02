# Review context for task-484 (no plan id) written 2026-12-02 by backlog-brief.mjs (round 5)

## Task
task-484 McReport card 1: the report shell (header, summary, About this lot, option card frame, footer, not-yet-available states, the heart on the option)
status: RUNNING · milestone: m-3 · assignee: @lane-mcreport484 · labels: McFrontend

## Description
What it brings: the shared report page in Daylight B with every shell value read from its stored field: address, lot facts, the summary's Max build per option (Options 1 to 4 stored today; Option 5 shows one total, house plus garden suite, RR-0655; Options 6, 7, 8 show not yet available), the option card frame, the footer data date, option titles and position label, the confidence word, the ads slot, and the favourite heart on the option, top right corner, not on the main image (RR-0652). Costs show not yet available until the cost run (RR-0656 item 2). Joins: task-75, task-76, task-127, task-128, task-129, task-455, task-216; task-74 is built. New here, no task today: the heart's write path (MF-55 is a queue row only), the not-yet-available display rule, the field-table check.

Approach ruled by the operator (RR-0653, RR-0656, verbatim: "Build the shell of the report and then move along option to option to make it operational"; "I like this approach - take on the shell and then we move through by option"). One larger card (RR-0544); the existing tasks named below JOIN this card and their text that contradicts later rulings is corrected as they join. The card opens with a field table: value drawn -> table.column or building_type/field_id -> stored, or missing and why (RR-0646: "the report should be a schema and match to the existing database fields"). A value with no stored field shows not yet available, never a sample number. The approved design is the round 4 report mock (RR-0634 frozen; filled from dev for lot 173273 at ~/Buildo-scratch/lanes-20261201/BL-REPORTFILL/B-filled.html, FILL-REPORT.md). Draft card list and field tables (read-only drafter, not re-checked): ~/Buildo-scratch/lanes-20261201/REPORT-CARDS/CARD-LIST-draft1.md; research: RESEARCH-engine-fields.md and RESEARCH-neighbours-coa.md in the same folder. Rulings file: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md.
Files: backlog/tasks/task-484 - McReport-card-1-the-report-shell-header-summary-About-this-lot-option-card-frame-footer-not-yet-available-states-the-heart-on-the-option.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-106-1.json, docs/reports/panels/MF-106.json, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, scripts/surfaces/_schema/report-v2-seed/schema-v2-proposal.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.rulings.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-v2.sample.json, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-page.schema.json, src/lib/report-projection/project.ts, src/lib/report-projection/format.ts, src/lib/report-projection/read-stored.ts, src/lib/parcels/display-rules.ts, src/lib/parcels/tracked.ts, src/app/api/parcels/tracked/route.ts, src/app/api/parcels/tracked/types.ts, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_favourite.descriptor.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/_schema/converted-surfaces.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, scripts/steps/_schema/src-sql-ledger.json, scripts/surfaces/report-page-capture.ts, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts, mobile/app/(app)/parcel-tool/[parcelId].tsx, mobile/src/hooks/useTrackedLots.ts, mobile/src/lib/trackedLots.ts, tests/e2e/scenarios.json, src/tests/report-schema.logic.test.ts, src/tests/surfaces/report-binding.logic.test.ts, src/tests/surfaces/report-generator.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/report-most-space.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-favourite.logic.test.ts, src/tests/surfaces/report-colours.logic.test.ts, src/tests/surfaces/report-mobile.logic.test.ts, src/tests/surfaces/nav-by-route.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/web-landing.ui.test.tsx, src/tests/customer-report-read.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/report-lot-size-rule.logic.test.ts, src/tests/report-record.logic.test.ts, src/tests/report-record.infra.test.ts, src/tests/parcels-tracked.infra.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/db/user-tracked-lots.db.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/useTrackedLots.test.ts, mobile/__tests__/trackedLots.test.ts, scripts/surfaces/_schema/binding-sources.json, src/tests/surfaces/report-footer-date.logic.test.ts, src/tests/property/report-most-space.property.test.ts, src/tests/surfaces/report-honest-k2.logic.test.ts, src/tests/surfaces/report-honest.logic.test.ts, src/tests/surfaces/report-golden-parity.logic.test.ts, scripts/surfaces/report-checks.mjs, src/tests/fixtures/surfaces/report/, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json, mobile/src/generated/surfaces/mobile_tracked_lots.json, mobile/__tests__/trackedScreens.golden.test.ts, mobile/src/components/surfaces/TrackedBinding.tsx, scripts/steps/_schema/consumer-registry.json, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/__tests__/surfaceRenderer.smoke.test.tsx, src/tests/factories.ts, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, src/tests/parcel-routes.security.test.ts, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/reports/generated/rule-lists-by-kind.md, docs/specs/03-mobile/90_mobile_engineering_protocol.md, src/lib/surfaces/report/core.ts, docs/specs/01-pipeline/55_source_parcels.md, src/tests/surfaces/engine-inputs-bind.logic.test.ts, src/tests/surfaces/report-honest-k2b.logic.test.ts, src/components/surfaces/web/sampleScene.ts, mobile/__tests__/fixtures/tracked.situations.json, mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json, src/tests/fixtures/surfaces/mobile_tracked_lots/, docs/specs/00-architecture/00_system_map.md, docs/reports/red-evidence/MF-106/heart-row-lock-red.txt, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/semiQuestionPage.behaviour.test.tsx, mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx, scripts/analysis/report-schema.mjs, docs/reports/policy/policy-ledger.json, docs/reports/red-evidence/MF-106/footer-date-lock-red.txt, src/tests/surfaces/site-footer.ui.test.tsx

## Acceptance criteria
- #1 Every value the shell draws is read from the stored field named in the card's field table, or shows not yet available
- #2 The heart sits on the option, top right, and writes the favourite
- #3 No sample number appears on a real lot's report

## Implementation Plan
PLAN-484-v1 (planner, 2026-12-01). Card task-484, McReport card 1, "the report shell". Planned read-only in /Users/brettpreston_macmini/Buildo-wt-board, board tip 97635adab. Nothing was written. I ran no test, hook, generator, database query or Python, and opened no env file.

MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md. Q = .cursor/MCFRONTEND-QUEUE.md. HB = docs/specs/02-web-admin/136_mcfrontend_handbook.md. S126 = docs/specs/02-web-admin/126_maxbld_surface_standard.md. FR = ~/Buildo-scratch/lanes-20261201/BL-REPORTFILL/FILL-REPORT.md. RP = scripts/surfaces/_schema/report-page.json.

Five things the card did not expect:
- **The built report page has only three options.** It is still the v21 page: sections title, address, summary, o1, lot_size, lot_size_entered, o2, ad_o2, o3, soon, lot, legal, footer, sheet. The address, the option labels and titles, frontage × depth, zone, laneway, the footer date and the Most space tag are all pending parts (RP:198-204, :325-331, :874, :1826, :1837, :1879-1885, :1908). The shell is mostly page-table and declaration data on top of the existing core. It needs no new core mechanism except the heart.
- **The heart has a ready pattern: "Track this lot".** The phone screen reads the caller's Tracked Lots list and draws the button from host state, outside the page response (mobile/app/(app)/parcel-tool/[parcelId].tsx:46-65; ReportBinding.tsx:454-463). The page response is shared per lot and must stay user-free, so the heart follows that pattern. The route has GET, POST and DELETE only (src/app/api/parcels/tracked/route.ts:66, :78, :101). The column exists and nothing writes it (migrations/335_user_tracked_lots.sql:23). It is read in tracked.ts:62 but never sent (TrackedLot, tracked.ts:50-57).
- **The footer date has a stored field but no source kind in the closed binding set.** The field is bylaw_resolution_lots.resolved_at, already read for the loading screen's "By-law results dated" line (src/lib/parcels/what-we-checked.ts:82, :198). The binding set allows only catalogue, content, user_input, ad_slot, external_embed, contract (refused for REPORT) and parcels, and adding a source is protected (scripts/surfaces/_schema/binding-sources.json $comment). The date therefore needs a ruling (OPERATOR QUESTION 2).
- **Widening the page widens the stored record shape.** Adding Option 4 (house_with_secondary_suite) to the page's option types moves RECORD_SHAPE_SHA (src/lib/report-projection/project.ts:176-180). Every stored record then reads out of date and is recomputed on its next open. No customer sees it today: MAXBLD_WEB_LIVE is false, so W returns null (src/lib/parcels/report-page.ts:59-63).
- **The landing sample already draws eight options, through a landing-only overlay.** It copies o4 to o8 "from" o1 and o3 (scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json:7 and its options list). Once the real page table has o4 to o8, those copies collide. The capture has to change without changing a word or value on the approved landing.

#### 1. RULES QUOTED
- RR-0653, MD:3340: "Build the shell of the report and then move along option to option to make it operational." Also: "Teh summary for Option 5 and option 6 should show the Max Build for the Garden Suite and the House in the summary."
- RR-0655, MD:3348, item 4: "we include the total in the summary but the option 5 - has them seperated. That works for me but we need to change the title because we are talking about both the house and the garden shed." RR-0654 item 3, MD:3344: "Then the title needs to say Garden Suite + Detached house".
- RR-0654, MD:3344: "Recommendation adopted for Option 5 and 6". Reading at MD:3345, not a ruling: "Option 6 stays on the page marked not yet available".
- RR-0656, MD:3352: "I like this approach - take on the shell and then we move through by option", and item 2 "yes". Reading at MD:3353: "the 1·D cards ship with costs marked not yet available until the cost job runs".
- RR-0652, MD:3336: "the favorite button location - It should be located on the option not on the mian image - top right corner. In the future the user could also heart - a 3D concept." On Option 7: "it needs to be labled as such (ie Renovation (Expand Envelope)".
- RR-0641, MD:3273: "the favorite heart on the option you user likes the best - I bleieve that is on a card somethwere and should be added to the report".
- RR-0646, MD:3300: "the report should be a schema and match to the existing database fields ... I want a match with the existing database tables".
- RR-0644, MD:3292: "The increments and database fields should accomeodate the vast majority of the report excpet for the yet ot be completed increments".
- RR-0637, MD:3255: "I need to to validate the fields using a generator against the new report - let me know where no fields exists".
- RR-0634, MD:3243: "then we can build and leave any chages until the after its built" (the round 4 design is frozen).
- RR-0627, MD:3213: "go with what the engine does today" (the main card shows the engine's headline roof form).
- MF-55 row, Q:450: "a heart on each option card of the report, drawn on the option picture, top right, shown only on a saved lot (hearting on an unsaved lot may save the lot) ... on reopening a saved lot the hearted option shows first, for that user only". The operator's own words, Q:455: "people could perhaps heart the option they like and they it would be at the top - when they save a lot and re-open it" and "Let's add 4 to the queue."
- S126:1158, item 9: "MF-51's migration adds only the `favourite_scenario_key` column".
- Migration 335:6: "favourite_scenario_key is the place of the favourite (MF-55, next increment, RR-0537); nothing writes it in this card."
- task-129 description: "every option, tie to the lowest option number (operator 'yes' 2026-11-18)"; "never computed on screen".
- task-455 notes: moved to 1·D (RR-0465 "B"). Its "Must not: change the confidence values themselves."
- Handbook rules, read whole (HB:32-218):
  - fe.05 HB:46 "no maths in the UI"
  - fe.06 HB:49 "confidence ... always shown"
  - fe.18 HB:85, the closed binding set
  - fe.23 HB:100 "never inside a card"
  - fe.27 HB:112 "a column that is not in the migrations, or a path not on the whitelist, fails"
  - fe.31 HB:124 "Every build reuses existing components, bindings and patterns; a new library, component kind or binding is an operator ruling first"
  - fe.34 HB:133 "a ruled pending text (Q-G4 a, never a value)"
  - fe.36 HB:139
  - fe.40 HB:151 (McTest rows WAITS)
  - fe.41 HB:154 "every item is a reference ... never a copied value ... the wide-web rail is NOT in this row"
  - fe.44 HB:163 (units, OWED)
  - fe.46 HB:169
  - fe.48 HB:175 (scratch mocks are references only)
  - fe.54 HB:193 "An unhandled state is a FAIL"
  - fe.56 HB:199
  - fe.57 HB:202 (44 px)
  - fe.61 HB:214 (Daylight only)
- S126 §0b item 1, :72: "No McFrontend work starts without its row ... Wider scope than the row is a new row". Item 4, :75: "a new library, a new component kind or a new binding outside §11b.5 is an operator ruling before it is built". Item 5, :76: "a number throws (FE-34)".
- S126 §11a.3 notes, :809, :814: an empty field is never 0. The lot_size_implausible reason is decided at read time from a stored value: the precedent for producer-side decisions over stored fields.
- S126 §11a.10, :913 and :918: slots sit outside the card list; no empty box.
- S126 report sub-note items 1 and 2, :1164-1165: "one card per scenario ... Rear suite. An add-on inside the other scenario cards, never its own card". This is superseded by RR-0653 to RR-0655 (Option 5 is its own card); the S126 rule at :1120 is "the later operator ruling governs".
- Spec 135 rules 2, 3 and 5 (:13-17): one lock per row; OWED rows carry a lock path. Next free id FE-63 (:19).
- Spec 137 Rule 2 (:95), Rule 3 (:98, with the 2026-11-20 two-commit close note), Rule 9 (:122) "runs on an operator go", Rule 10 (:125).
- docs/specs/00_engineering_standards.md:
  - :14 touch targets 44 px
  - :37-39 unhappy-path tests
  - :41-43 try-catch on every new route verb, `err.message` never exposed
  - :78 parameterised SQL
  - :113-115 red first; a new mutation's red test is an .infra.test.ts
  - :138-140 logError
  - §11, :245-262 the route and UI checklists
- PLAN-PROTOCOL.md:8: "Every new task carries its SOURCE"; :23-26, simplicity guards.
- Spec 132 x-rulings.4: rulings transferred verbatim; "a report surface has one declaration (R-RS)". core.8: tunables are logic variables. This card adds none.

#### 2. FACTS FOUND
- **F1. The page table.** RP:4 pending_texts maps estimated and classified only. The content keys are pending.estimated "not yet estimated" and pending.classified "not yet classified" (report-presentation.json `page`). The page schema closes `pending` to ["estimated","classified"] (report-page.schema.json, `$defs.part.properties.pending`). RP `flags` lists three (lot_size_entry_open, lot_size_entered, lot_size_entry_used). The kinds vocabulary has the option role `tag` already (RP kinds.option).
- **F2. The summary.** It has refs for o1 to o3 only: label, title, max, size.value, size.unit (RP:210 onward). The core resolves refs from the built option parts, fills `{count}` from drawn items, and shows `ne` text for not-evaluated options (src/lib/surfaces/report/core.ts:563-589). A ref to a pending part copies that part's text (core.ts:584-586).
- **F3. Option frame parts today** (o1, RP:321 onward): label and title pending. size.badge binds gfa_pitched_m2 with rule `confidence`. size.value, unit and m2 bind gfa_pitched_m2. cost.value, cost.badge and cost.rate are pending (MB-86). o2 carries a pending `tag` (RP:874) whose why reads "the ★ is for the detached roofs only, oq:741". That is older than task-129's every-option ruling.
- **F4. The projection.** project.ts is pure. pageOptions takes option sections with a `scenario` string (:146-150). Visibility comes from each type's stored `permitted` row (:251-262). Values are sent only for computed rows of shown options (:287-297). The confidence word is the weakest of the stored readings' `switches[].confidence` (:167-172, format.ts:56-64). The record table carries switches per entry (read-stored.ts:115).
- **F5. The parcels read is one static statement.** read-stored.ts:28-34: PARCEL_SQL selects id, parcel_id, zoning_zn_string, lot_size_sqm, is_corner_lot, heritage and ravine (each nulled by its dataset-version CASE), and the address as address_number || ' ' || linear_name_full. Any parcels-bound page column not in PARCEL_SELECTED throws at load (:33-34). frontage_m and depth_m (migration 011:17,19) and abuts_laneway (191:15, NOT NULL DEFAULT false) are not selected.
- **F6. The declaration and its gates.** report-v2.decl.json is generated by seed-report-v2.mjs from report-v2-seed/ ($comment). The lot section declares lot_size_sqm, the three yes/no columns and legacy columns only. There is no frontage, depth, zone, laneway or address field. RS-2 requires every parcels path to be on the S-001 field_whitelist (scripts/analysis/report-schema.mjs:185-195). That whitelist (scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json) has no frontage, depth, zoning, laneway or address-part path. RS-3 requires the column to be in the migrations (:197-203).
- **F7. Reusable server text rules.** len1 "{m} m" to one decimal (src/lib/parcels/display-rules.ts:30-34), used by the map card for frontage. Zoning is passed verbatim (consumer-lookup.ts:240). The page formatter knows only area_sqft, area_m2, area_sqft_m2_paren, area_sqft_m2_dot, int, yes_no and confidence (format.ts:14, :56). Note: the mock draws frontage × depth to two decimals ("7.61 m × 33.57 m", FR:135); len1 gives one.
- **F8. Record shape.** RECORD_TYPES are the page's option types (detached_house and detached_houseplex today); RECORD_SHAPE_SHA hashes types plus fields (project.ts:176-180). The record writer stores only RECORD_TYPES (src/lib/parcels/report-record.ts:96-97). The tests that pin it: customer-report-read.logic.test.ts:74,101; parcels-tracked.infra.test.ts:66,95; report-lot-size-rule.logic.test.ts:29,64,145-185.
- **F9. The live switch.** W returns null while MAXBLD_WEB_LIVE is false (report-page.ts:59-63). The web report route is notFound() and then throws until MB-44 ("[parcelId]/page.tsx" body). The admin preview page renders synthetic goldens only (src/app/admin/report-preview/page.tsx:4-5). The stored preview producer (src/lib/admin/report-preview-live/stored-page.ts) is used by tests only (git grep).
- **F10. Tracked Lots.**
  - The route gates in this order: auth first, then parcel-tool access (403), then the rate limit in bucket parcels-tracked:{uid} (route.ts:33-52).
  - Bodies are strict { parcel_id } (types.ts:11). The phone's list schema is `.strict()` (mobile/src/hooks/useTrackedLots.ts:29-46), so a new key in the GET breaks an older app.
  - optionId in the list is already the page's option section id (tracked.ts:95-100, :114-130). pickRowOption takes the largest size, and a tie keeps the earlier option. That is RR-0538's server-side precedent for "largest wins".
- **F11. Track this lot.** The host reads the list (`tracked = saved || list.some(...)`), posts once and guards a second press (useRef), and the failure text is a content key (ReportBinding.tsx:454-463; [parcelId].tsx:46-65). SCREEN_CONTENT_KEYS (ReportBinding.tsx:~470) come from mobile_parcel_detail.content.json, emitted into mobile/src/generated/surfaces/mobile_parcel_detail.json.
- **F12. Migration 335 is likely applied on dev.** src/lib/db/generated/schema.ts:3239 has favouriteScenarioKey (db:generate reads dev). Not proven: see UNVERIFIED.
- **F13. Readers of favourite_scenario_key:** tracked.ts:62,85; contract_parcels_tracked.descriptor.json:104; census contracts.json:23508; generated 127-surface-registry.md:2222,2298,2369,10617 and 127-surface-review-queue.md:1197,1251,1300; src/tests/db/user-tracked-lots.db.test.ts:75,96-97; parcels-tracked.infra.test.ts:144. TrackedBinding.tsx:11 says "favourite line is MF-55 ... not drawn".
- **F14. Page goldens.**
  - 33 files under src/tests/fixtures/report-page/ (8 states × 4 targets plus props/*.mobile.json), rebuilt by scripts/surfaces/report-page-capture.ts.
  - The landing sample's fingerprint pins report-page.json at "5831e85c75fed373" (web_landing.sample.json:4633).
  - Test pins on o1 to o3: report-page.logic.test.ts:172-184, :250, :262; mobile/__tests__/reportPage.behaviour.test.tsx:59; customer-report-read.logic.test.ts:146,155,308.
- **F15. Ad slots.** ad_o2 (D1) binds ad_scenario_detached_house_flat_or_shallow_roof (RP:1317). The houseplex key ad_scenario_detached_houseplex is "not declared (open item 17; MF-61)" (RP owed D2). No producer reads offers. advertisers and offers hold 0 rows on dev (FR:24).
- **F16. Content gaps.** display_label.by_code is empty (report-presentation.json). summary.not_evaluated reads "Not yet estimated". No "not yet available" text exists anywhere in scripts/surfaces, src or mobile/src (git grep).
- **F17. Queue ids.** The next free MF id is MF-105 (Q:5). The next free FE id is FE-63 (Spec 135:19). MF-83's status line is stale: "expires 2026-11-24" (Q:625). MF-55 is "WAITS ... expires when MF-51 lands" (Q:451); MF-51 is built (S126 11b.7 A5 note, 2026-11-28).
- **F18. Values for lot 173273** (FR:120-144, :513-519, :559-574, :691-698):
  - Options 1 and 2: 1,650 sq ft (gfa_pitched_m2 and gfa_flat_m2, both 153.25).
  - Options 3 and 4: 4,137 sq ft (gfa_max_m2 384.29).
  - Option 5: the house is 153.25 (main_gfa_with_suite_sqm) and the suite 120 (suite_gfa_sqm). No total field.
  - Options 6, 7 and 8: no rows.
  - Lot facts: all stored.
  - The ads have empty tables.
  - The mock comment says "no stored confidence for the engine size yet" (B-filled.html).
- **F19. Lot-facts lineage.** abuts_laneway has no dataset-version column found in migration 191 (:1-15). The never-enriched null rule at RP:1885 is "owed".
- **F20. Reference titles.** The landing overlay's illustrative titles are "Detached House (Pitched Roof)", "Detached House (Flat Roof)", "Houseplex (4 Units)", "House with a Secondary Suite", "Garden Suite", "Laneway Suite", "Renovation (Rear Addition)" and "Houseplex (6 Units)". The mock's titles add "· Pitched Roof" or "· Flat Roof" on Options 3, 4 and 8 (B-filled.html class "jname").

#### 3. THE FIELD TABLE
Four outcomes per value:
- **stored**: served today.
- **decl**: stored, but needs the named declaration change.
- **missing**: no field; the reason and owner are given.
- **ruling**: stored, but needs a ruling.

"NYA" means the part shows the new pending text "Not yet available" (OPERATOR ITEM 2). It never shows a sample number.

**Header**
- **Title "The Building Possibilities Report"**: content page.title. Stored as content.
- **Address (cover and top bar)**: parcels.address_number and parcels.linear_name_full. Decl: two value parts in the address section, each bound to a new decl field `parcels:address_number` and `parcels:linear_name_full`. Each also needs a whitelist path and PARCEL_SQL selecting the bare columns (today they are only concatenated into `address`). Then stored.
- **", Toronto"**: content `address.city`, as the mock draws it. Content.

**Summary** (one section; refs only, fe.41)
- **Heading "{count} options"**: content plus the core count. Stored as content.
- **Items 1 to 8, label and title**: refs to each option's label and title parts (see the frame rows). Content.
- **Option 1 Max build**: ref to o1 size.value and size.unit, from parcel_maxbld_scenarios (record entry) detached_house/gfa_pitched_m2. Stored.
- **Option 2 Max build**: detached_house/gfa_flat_m2. Stored.
- **Option 3 Max build**: detached_houseplex/gfa_max_m2. Stored.
- **Option 4 Max build**: house_with_secondary_suite/gfa_max_m2. Decl: o4 gets scenario "house_with_secondary_suite", so the type enters RECORD_TYPES (F8). Then stored.
- **Option 5 total (house plus garden suite, RR-0655)**: missing. No field exists. The only stored pieces are main_gfa_with_suite_sqm and suite_gfa_sqm, and a sum in the UI breaks fe.05. Owner: the Option 5 card (draft C7; no task yet; joins task-78 and task-135). It adds the split output total_with_suite_sqm (building-types.json split.outputs, RESEARCH-engine-fields.md:102), followed by a recompute DB job on the operator's typed GO. Until then the shell shows NYA.
- **Option 6**: missing. Increment not built (MB-107, laneway; RR-0654). NYA.
- **Option 7**: missing on this lot. renovation_expand/reno_expand_gain_m2 is written only after house details (MB-42 / INC-6c). Owner: the Option 7 card (draft C8). NYA.
- **Option 8**: missing. Increment 8 not built (task-186, task-187; the Option 8 card, draft C9). NYA.

**About this lot**
- **Lot size**: parcels.lot_size_sqm, rule area_sqft_m2_dot. Stored. The task-74 window withholds it on implausible lots.
- **Frontage × depth**: parcels.frontage_m and parcels.depth_m. Decl: two new decl fields and whitelist paths, each with rule len1. len1 joins the page rules by moving the existing display-rules.ts function, not by writing a new formatter. The "×" is content. PARCEL_SQL must select both. Then stored.
- **Zone**: parcels.zoning_zn_string. Decl: a decl field plus a whitelist path, with a verbatim text rule (TEXT_RULES gains `text`, a closed pass-through of a non-empty string). Already selected. Then stored.
- **Heritage, ravine, corner**: parcels.is_heritage_designated, is_in_ravine_protection_area and is_corner_lot, rule yes_no. Stored.
- **Backs onto a laneway (label)**: content, worded from the frozen mock (FR:140).
- **Backs onto a laneway (value)**: parcels.abuts_laneway. Decl, plus a ruling on the never-enriched null (F19, OPERATOR QUESTION 3). Default: NYA until a lineage column is found.

**Option card frame** (o1 to o8)
- **Position label "Option N"**: content option.oN.label, fixed per option section. Stored as content (OPERATOR QUESTION 4).
- **Title**: content option.oN.title. o5 is "Garden Suite + Detached house" (RR-0654/0655). o7 is "Renovation (Expand Envelope)" (RR-0652). The variable parts go to their option cards: the unit count, and the "· Pitched/Flat Roof" headline form from roof_form_headline (RR-0627). Content.
- **Confidence word (tile badge), o1 to o4**: the parcel_report_records entry's switches[].confidence, the weakest reading, decided by the producer (unchanged, task-455 "Must not"). Stored. If no reading carries a word, the ruled null dash shows.
- **Confidence word, o5 to o8**: missing (no rows). NYA.
- **Most space tag**: decided by the producer at read time from the stored sizes of shown options (largest wins; a tie goes to the lower option, task-129). It is sent as page flags most_space_o1 … most_space_o8, which the existing `flags`/`when` mechanism reads (core.ts:467-481). No stored field holds the winner; RR-0646 asks to be told this (OPERATOR QUESTION 5). On lot 173273, Options 3 and 4 tie, so Option 3 is tagged.
- **Cost to Build tile value (all options)**: missing. parcel_cost_menu 'scenario:…' keys have no run (task-214, J10 GO). The garden-suite and laneway costs are null (FR:21-22). NYA (RR-0656 item 2).
- **Favourite heart**: user_tracked_lots.favourite_scenario_key, read through the tracked contract (GET /api/parcels/tracked gains `favourite`) and written by the new PATCH. Stored (a user input, S126 §11a.1 exception; the column is from migration 335).
- **Footer "Data as of"**: bylaw_resolution_lots.resolved_at (the lot's by-law results date; what-we-checked.ts:198). A ruling is needed because the source kind is not in the binding set (OPERATOR QUESTION 2). Default: NYA.

**Ads**
- **D1, after Option 2**: ad_slot ad_scenario_detached_house_flat_or_shallow_roof. Declared. No creative: offers has 0 rows and serving is MF-61 (task-216). No box (MF-20).
- **D2, after Option 3**: ad_slot ad_scenario_detached_houseplex. Decl: one ad-contract scenario_fields entry, one decl field and one section ad_o3. No creative (MF-61). No box.

#### 4. THE CHANGE, IN BUILD ORDER
Domain: Cross-Domain (one API route verb consumed by the app, plus the page tables and bindings). No new library. One new part: the heart (OPERATOR ITEM 1).

**Commit 0, alone: the queue row.**
- **New row in Q:** MF-105 "McReport card 1: the report shell". The id is claimed by mkdir in ~/Buildo-scratch/ids/MF-105 before the cut. The Next free id line moves to MF-106 by dated note.
- **Dated notes, prior text kept:**
  - MF-55: corrections listed under "Contradictions" below.
  - MF-83: the status line is replaced. Its remaining summary and top-bar work moves to MF-105; the rest goes to the cards below.
  - MF-85 and MF-61: pointers.
- **Records:** prereg scripts/analysis/bylaw-validation/coa-expected/prereg-MF-105-1.json (rules[] = the rulings in section 1; expected moves = the golden re-captures in commit 3, RECORD_SHAPE_SHA, the landing-sample fingerprint) and the panel record docs/reports/panels/MF-105.json.
- **Task file:** status and plan.

**Commit 1, alone, after the operator answers the OPERATOR ITEMS: the rulings.**
- **Spec 135:**
  - FE-63: the heart part, RULED by his answer. Lock: src/tests/surfaces/report-favourite.logic.test.ts.
  - FE-34 dated note: the pending text `available`; per-option flags most_space_oN.
  - FE-41 dated note: eight items.
  - If OPERATOR QUESTION 2 is yes: FE-64 for the date source.
- **S126:** a §11a.7 report sub-note dated note (items 1 and 2 superseded by RR-0653/0655; Option 6 stays as NYA).
- **Spec 100 §3.2:** dated note on the whitelist paths and the tracked PATCH and `favourite`.
- **Regenerated:** HB and scripts/surfaces/_schema/surface-rule-map.json.
- The Next free id line moves.

**Commit 2: the declaration.**
- **Seed inputs:** report-v2-seed/schema-v2-proposal.json (or the seed rule) declares parcels:frontage_m, depth_m, zoning_zn_string, abuts_laneway, address_number and linear_name_full, plus the D2 ad field.
- **Page texts** in report-v2-seed/page-text.json:
  - pending.available "Not yet available"
  - option.o1…o8.label and .title
  - address.city
  - lot.laneway "Backs onto a laneway"
  - lot.fd.sep "×"
  - tag.most_space "Most space"
  - summary rows for o4 to o8
- **Whitelist:** S-001 field_whitelist adds the six paths.
- **ad-contract.json:** adds the houseplex scenario field.
- **Regenerated:** `seed-report-v2.mjs --write` writes report-v2.decl.json, report-presentation.json and report-v2.rulings.json. `report-schema.mjs --write` writes docs/reference/maxbld-report-v2-schema.md, .schema.json, .types.ts and .sample.json.
- **Red first:** src/tests/report-schema.logic.test.ts (a parcels field off the whitelist fails RS-2; the six new fields pass); src/tests/surfaces/report-binding.logic.test.ts; src/tests/surfaces/report-generator.logic.test.ts.

**Commit 3: the page table and the projection.**
- **RP:**
  - o4 to o8 frame sections in the mock order, holding label, title, tag (with `when` most_space_oN), size.badge/label/value/unit/m2, cost.label and cost.value (pending available).
  - o4 has scenario house_with_secondary_suite; o5 to o8 have no scenario (always drawn).
  - Summary items for 8 options.
  - The address section is bound.
  - Lot rows F3, F4 and F8 are bound (F8 value pending available by default).
  - footer.sources is pending available by default.
  - cost.value on o1 to o3 moves to `available`.
  - flags gains most_space_o1…o8.
  - ad_o3 is added.
  - The `soon` section is removed (the frozen mock draws none; landing precedent drop "soon").
  - Every remaining pending `why` names its owner task.
- **report-page.schema.json:** pending enum gains "available".
- **project.ts:**
  - Most space flags (pure, from stored sizes of shownPermitted options; none on a gated or implausible lot).
  - TEXT_RULES `text`.
  - len1 imported from display-rules.ts.
- **read-stored.ts:** PARCEL_SQL and PARCEL_SELECTED gain frontage_m, depth_m, abuts_laneway, address_number and linear_name_full.
- **Captures and ledgers:**
  - report-page-capture.ts: the landing overlay turns o4 to o8 into plain overrides (no `from`), keeping every landing word and value.
  - Re-captured: the 33 page goldens, props views and web_landing.sample.json.
  - Re-written: scripts/steps/_schema/src-sql-ledger.json.
- **Red first:**
  - New src/tests/report-most-space.logic.test.ts
  - New src/tests/surfaces/report-shell-fields.logic.test.ts (the field-table check, RR-0637: every part of the shell sections is a value bound to a declared field whose source is catalogue or parcels, a content text, or pending `available` with a `why` naming a task; no number literal in any content or pending text; 8 options; Option 5 to 8 summary values are pending)
  - report-page.logic.test.ts (orders with o4 to o8; summary 8)
  - customer-report-read.logic.test.ts
  - report-lot-size-rule.logic.test.ts
  - report-record.logic.test.ts and report-record.infra.test.ts (three types)
  - parcels-tracked.infra.test.ts (largest option with o4; the tie keeps o3)
  - admin-report-preview-live.logic.test.ts
  - surfaces/web-landing.logic.test.ts and web-landing.ui.test.tsx (landing unchanged)

**Commit 4: the heart write path.**
- **tracked.ts:**
  - `setFavourite(db, uid, parcelId, option | null)`, one static UPDATE: `UPDATE user_tracked_lots SET favourite_scenario_key = $3 WHERE user_id = $1 AND parcel_id = $2 AND favourite_scenario_key IS DISTINCT FROM $3`, preceded by an existence check scoped by uid.
  - An absent row answers 404 (the heart shows on a saved lot only).
  - The option is validated against the closed list of the page's option section ids (pageOptions plus the scenario-less sections). null clears it.
- **route.ts:** a PATCH verb through the same gate, in its own try-catch with internalError and logInfo. It never meters. The body is strict `{ parcel_id, favourite: string | null }`.
- **GET:** each lot gains `favourite: string | null`.
- **types.ts:** TrackedFavouriteBodySchema; TrackedLotSchema gains `favourite`.
- **Contracts:** new contract_parcels_tracked_favourite.descriptor.json (F17), and contract_parcels_tracked.descriptor.json updated.
- **Regenerated:** census contracts.json and mobile-product.json, 127-surface-registry.md, 127-surface-review-queue.md, converted-surfaces.json if listed, src-sql-ledger.json.
- **Red first:**
  - parcels-tracked.infra.test.ts PATCH: 401, 403, 429, 400 (bad JSON, unknown key, unknown option, over-length id), 404 (not tracked), 200 set, 200 clear, 500 on a forced query throw with no error text, never metered.
  - src/tests/db/user-tracked-lots.db.test.ts: only the caller's row changes; a same-value write updates 0 rows.

**Commit 5: the bindings.**
- **Phone:**
  - ReportBinding.tsx: per option section, a heart Button node top right of the option frame, drawn only when the host passes `favourite: {state, onFavourite}` and the lot is tracked. It has accessibilityState selected, a name from content "Mark as favourite, {label}" or "Your favourite, {label}", and a 44-point target. There is also a failed alert line. The binding draws the tag part.
  - mobile/src/constants/reportPage.ts: classes.
  - [parcelId].tsx: the favourite comes from useTrackedLots; one press in flight at a time (useRef, the Track pattern).
  - useTrackedLots.ts: `favourite(parcelId, option)` PATCH; strict list schema gains `favourite`.
  - mobile_parcel_detail.content.json: heart texts. Re-emitted: mobile/src/generated/surfaces/mobile_parcel_detail.json.
- **Web:** src/components/report/ReportPage.tsx draws the same heart from an optional prop (a form button posting to a server action the mount passes, the FE-60 act shape). With no prop nothing is drawn: admin preview and landing stay as they are. The live web mount waits MB-44 (F9).
- **Daylight tokens only**, report-* (fe.61).
- **Red first:**
  - mobile/__tests__/reportPage.behaviour.test.tsx (8 option ids; heart only when tracked; press sends the option id; a second press while running sends nothing; failure shows the alert and the prior state)
  - mobile/__tests__/reportScreens.golden.test.ts
  - mobile/__tests__/useTrackedLots.test.ts and trackedLots.test.ts
  - src/tests/surfaces/report-page.ui.test.tsx
  - src/tests/surfaces/report-favourite.logic.test.ts (FE-63 lock: heart only from host state, never in the page response; the page response carries no user key)
  - src/tests/surfaces/report-colours.logic.test.ts
  - src/tests/surfaces/report-mobile.logic.test.ts
  - src/tests/surfaces/nav-by-route.logic.test.ts (the heart is an action, not navigation)

**Commit 6: McTest and the close records.**
- tests/e2e/scenarios.json gets a row report_favourite (WAITS on MB-44 live switch, fe.40).
- The task file, Q status line, the MF-55 status line (MERGED into MF-105 for the heart, or LATER for the reorder per OPERATOR QUESTION 1) and the lane records go in the separate closing commit (Rule 3 two-commit close).

**What each joining task contributes, and the contradictions corrected as each joins** (dated notes, prior text kept):
- **task-75 / MF-83.**
  - Contributes: the summary (now 8 items), the top bar and header.
  - The gallery goes to task-485. The See-details sheets and the lot-view fallback line go to task-486 and the later option cards.
  - The right rail, options sheet and units switch are not built here (OPERATOR QUESTION 6).
  - Correction: "Report Daylight B layout" now reads the round 4 mock (RR-0634). MF-83's expired status line is replaced.
- **task-76 / MF-85.**
  - Contributes: the heritage, ravine and corner parts of About this lot (built, K2) and the reason line (kept).
  - The settings note and unit-size basis are inside the options (option cards).
  - Correction: MF-85's laneway card text ("Possible where your lot backs onto a public lane...", low confidence) gives way to RR-0654. Option 6 shows NYA with no invented confidence word.
- **task-127.**
  - Contributes: the position label, the title (display_label stays empty; the titles are page texts) and the footer date.
  - The notes count (disclosure_count) and the version line are inside the options (option cards).
  - Correction: "the cost-panel Calculated line is dropped" (2026-11-18) conflicts with the frozen mock's cost "Calculated date" (FR, Option 1 cost details). It is left to task-486, flagged, not ruled here.
  - The footer-dependency note on task-332 stands.
- **task-128.**
  - Contributes: the seven rows the frozen mock draws.
  - Correction: its "ruled extra rows" (through lot, irregular, sixplex area, holding zone, exception number, zoning ambiguous, abuts a major street, neighbourhood) are not in the frozen design (RR-0634). They are listed in section 9 for the operator to keep for later or retire.
- **task-129.** Contributes: the tag over every option, tie to the lowest. Correction: RP:874's "detached roofs only (oq:741)" is superseded by the later "every option" yes.
- **task-455.** Contributes: the confidence word on the frame's reading (the tile). Correction: the per-row words in See details move to each option card (task-486 first). The values are unchanged.
- **task-216 / MF-61.** Contributes: the two slot positions (D1 declared, D2 added). Serving, targeting and the title/body/button split stay MF-61. Correction: "sole deliverer of the two ad elements" now reads "the serving of".
- **MF-55.** Corrections:
  - "drawn on the option picture" now reads "top right of the option card" (RR-0652).
  - "e.g. `favourite_option`" now reads `favourite_scenario_key`, holding the page option id (migration 335).
  - "WAITS MF-51" is no longer true: MF-51 is built.
  - "the hearted option shows first" is not built here (OPERATOR QUESTION 1).

#### 5. TESTS FIRST
Every test named in section 4 is written into the plan and proven red on the parent before its code. Both directions:
- **report-shell-fields:** red on a planted part bound to an undeclared field, and red on a pending part with no task in `why`.
- **report-most-space:** red on a planted tie that tags the higher option.
- **FE-63 lock:** red on a page response carrying a favourite key.
- **PATCH infra:** red on every unhappy path before the verb exists.

The generators' `--check` runs at pre-commit: seed-report-v2, report-schema, report-page-capture, surface handbook, src-sql-ledger, surface registry. The phone typecheck and phone tests run at pre-push. One full suite runs on the tip before "ready".

#### 6. SECURITY, PRIVACY AND FAILURE PATHS
- **PATCH order:** auth first, then the parcel-tool gate, then the rate limit, then a strict body. The option comes from a closed server list. The UPDATE is scoped by session uid. A row that is not the caller's, or is absent, is 404. No raw error text reaches the client. No meter is touched.
- **Data class:** the favourite is the caller's own Class B data (RLS on, no client grant, migration 335:31-40). It goes when the account goes (cascade from auth.users). It is never put into the shared page response or the stored record.
- **Failure paths:**
  - A failed favourite write leaves the prior state and shows one content line.
  - A failed list read draws no heart (fail closed); the report still shows.
  - A missing size draws no tag.
  - A footer or lot value with no field shows NYA.
  - A null stored value shows the ruled dash.
  - A thrown read stays a 500 (unchanged).
  - Lots outside the plausible window keep task-74's rule over every new bound value; the frontage, depth and zone of an implausible lot stay shown, as only the size is withheld by RR-0612 2a.

#### 7. DB IMPACT
None. There is no migration, no DB job and no write to dev by the lane. The PATCH writes user rows at run time only. The db test runs on the local test stack (npm run test:db). The record shape change (F8) makes stored records stale; they recompute on the next open with no job, and nothing reads them while the switch is off. If any DB job were found to be needed, it would be rehearsed on the test stack and run on dev only on the operator's typed GO (Rule 9).

#### 8. OPERATOR STEPS AND THE WALK
1. He answers the OPERATOR ITEMS and QUESTIONS, then commit 1 lands.
2. **The walk:** a scratch harness, not committed, feeds the existing extract ~/Buildo-scratch/lanes-20261201/BL-REPORTFILL/lot-173273.json through the committed projectStoredPage, then buildPage and pageViewOf, then ReportPage. It shoots 390 and 1440 wide, beside the mock's shots in the same folder's shots/: top panel and Options 1 to 8.
3. **Heart shots:** a second set with the heart props (lot tracked, Option 1 hearted).
4. **What he should see:**
   - The address 306 Cranbrooke Ave.
   - The summary at 1,650 / 1,650 / 4,137 / 4,137, then Not yet available for 5 to 8.
   - About this lot with seven rows.
   - Most space on Option 3.
   - Eight titled frames, each with a heart top right.
   - Cost tiles reading Not yet available.
   - No ad boxes (empty offers).
5. The phone binding is proven by the props goldens. A simulator shot waits the live switch (F9).
6. He pushes after the station (pre-push "Approve this push?").

#### 9. NOT BUILT HERE, AND WHERE IT GOES
- Option 5 total: the Option 5 card (no task yet), with task-78 and task-135, split output total_with_suite_sqm.
- Option 6 numbers: MB-107.
- Option 7 Max build: the Option 7 card (INC-6c / MB-42).
- Option 8: task-186 and task-187.
- Costs: task-214 (J10 run).
- Option insides: task-486 (Options 1-2), the not-yet-created cards for Options 3 to 8, task-485 (pictures, including moving the tag into the picture), task-487 (CoA and neighbours).
- Ads serving: MF-61 / task-216.
- The wide-web rail, options sheet and units switch (FE-44): task-75's remaining part (OPERATOR QUESTION 6).
- The live web mount of the report and the heart: MB-44 / MF-44.
- Favourite-first ordering: OPERATOR QUESTION 1.
- task-128's eight extra rows: operator to keep for later or retire.
- Hearting a 3D concept (RR-0652 "In the future"): task-485 or later.

#### 10. RISKS
- **Landing sample:** re-capturing it with real o4 to o8 could change approved landing words. The web-landing tests pin it; any diff stops the commit.
- **Phone schema:** strict schemas mean an installed phone build older than commit 5 fails the Tracked Lots list. Ship app and server together (pre-launch).
- **Record shape:** the sha move stales every stored record (F8). Harmless while the switch is off.
- **Pins:** the string-count and order pins on o1 to o3 (F14) are many. Some may live in tests I did not open.
- **Most space:** it is producer logic over stored fields, not a stored field. If the operator reads RR-0646 strictly, it becomes NYA (QUESTION 5).
- **Frontage and depth precision:** len1 shows one decimal where the mock shows two (F7).
- **Size:** about 70 to 90 files, mostly goldens and generated files. One card, seven commits.

#### Files:
backlog/tasks/task-484 - McReport-card-1-the-report-shell-header-summary-About-this-lot-option-card-frame-footer-not-yet-available-states-the-heart-on-the-option.md, .cursor/MCFRONTEND-QUEUE.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-106-1.json, docs/reports/panels/MF-106.json, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, scripts/surfaces/_schema/report-v2-seed/schema-v2-proposal.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.rulings.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-v2.sample.json, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-page.schema.json, src/lib/report-projection/project.ts, src/lib/report-projection/format.ts, src/lib/report-projection/read-stored.ts, src/lib/parcels/display-rules.ts, src/lib/parcels/tracked.ts, src/app/api/parcels/tracked/route.ts, src/app/api/parcels/tracked/types.ts, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_favourite.descriptor.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/_schema/converted-surfaces.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, scripts/steps/_schema/src-sql-ledger.json, scripts/surfaces/report-page-capture.ts, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-page/, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts, mobile/app/(app)/parcel-tool/[parcelId].tsx, mobile/src/hooks/useTrackedLots.ts, mobile/src/lib/trackedLots.ts, tests/e2e/scenarios.json, src/tests/report-schema.logic.test.ts, src/tests/surfaces/report-binding.logic.test.ts, src/tests/surfaces/report-generator.logic.test.ts, src/tests/surfaces/report-shell-fields.logic.test.ts, src/tests/report-most-space.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-favourite.logic.test.ts, src/tests/surfaces/report-colours.logic.test.ts, src/tests/surfaces/report-mobile.logic.test.ts, src/tests/surfaces/nav-by-route.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/web-landing.ui.test.tsx, src/tests/customer-report-read.logic.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/report-lot-size-rule.logic.test.ts, src/tests/report-record.logic.test.ts, src/tests/report-record.infra.test.ts, src/tests/parcels-tracked.infra.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/db/user-tracked-lots.db.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/useTrackedLots.test.ts, mobile/__tests__/trackedLots.test.ts, scripts/surfaces/_schema/binding-sources.json, src/tests/surfaces/report-footer-date.logic.test.ts, src/tests/property/report-most-space.property.test.ts, src/tests/surfaces/report-honest-k2.logic.test.ts, src/tests/surfaces/report-honest.logic.test.ts, src/tests/surfaces/report-golden-parity.logic.test.ts, scripts/surfaces/report-checks.mjs, src/tests/fixtures/surfaces/report/, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json, mobile/src/generated/surfaces/mobile_tracked_lots.json, mobile/__tests__/trackedScreens.golden.test.ts, mobile/src/components/surfaces/TrackedBinding.tsx, scripts/steps/_schema/consumer-registry.json, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/__tests__/surfaceRenderer.smoke.test.tsx, src/tests/factories.ts, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, src/tests/parcel-routes.security.test.ts, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/reports/generated/rule-lists-by-kind.md, docs/specs/03-mobile/90_mobile_engineering_protocol.md

#### OPERATOR ITEMS (new parts; fe.31 and fe.46 need his approval before build)
1. **The heart.** One new control on the option frame, on phone and web, drawn from host state like Track this lot. Named reason: RR-0641 and RR-0652; no existing part writes a choice per option. Recommended: approve as described in commit 5.
2. **The pending text "Not yet available".** One new ruled pending text (Q-G4 a form), for values whose field does not exist yet. Named reason: the card's "never a sample number" and RR-0656 item 2. Recommended: approve the words "Not yet available". The inside parts of Options 1 to 3 keep "not yet estimated" until their option cards.

#### OPERATOR QUESTIONS (each default is built meanwhile)
1. **Favourite first?** On reopening a saved lot, should the hearted option move to the top? These are your words of 2026-11-10 (Q:455), but no later ruling places it. Default: no. The fixed order stays and the heart only marks the option; the ordering waits a later card.
2. **The footer date.** "Data as of" can read the lot's by-law results date (bylaw_resolution_lots.resolved_at), the same date as the loading screen's "By-law results dated". That needs one new source in the closed binding set (a register row and a panel). Approve? Default: Not yet available.
3. **Backs onto a laneway.** It is stored as yes/no with "no" as the default, and I found no record of whether a lot was ever checked. Show the stored yes/no anyway, or Not yet available until the check date is known? Default: Not yet available.
4. **Option numbers.** Fixed per option ("Option 5" is always the garden suite, even if an option above it is hidden)? Default: fixed.
5. **Most space.** It is decided when the report is read, from the stored sizes (largest wins, lower option on a tie). No table holds the winner. Is that acceptable under RR-0646? Default: yes, as Tracked Lots already does (RR-0538).
6. **Wide-web layout and units switch.** The frozen mock draws the units switch in the header, the wide-web summary rail and the options sheet. On this card, or with the web live mount? Default: not on this card; the page is one column on every target, sq ft first, as today.

#### UNVERIFIED
- Migration 335 applied on dev: inferred from schema.ts:3239 only.
- That house_with_secondary_suite's gfa_max_m2 is effective-ON in the switchboard and returned by the one-lot compute for record storage.
- Whether switches[].confidence is non-null for lot 173273 (the mock comment says no stored confidence).
- That no lineage column exists for abuts_laneway (searched migration 191 only).
- Whether the S-001 descriptor or the ad contract are on protected-paths.json.
- The exact count of pins in tests I did not open, including any string-count pin on pending parts.
- Whether captureLandingSample handles option overrides without `from` as I assumed.
- The rule-lists resolve output for this card: not executed.
- report-page.json internals beyond the parts listed.
- B-filled.html: grepped only.
- RESEARCH-neighbours-coa.md: not read.

#### Operator ruling RR-0662 (2026-12-01; wins over every default and fold below where they differ)

Operator, verbatim: "1. reco approved 2. yes approved b approved 3. approved add rule list Question Option1 0 that's fine its temproary - question 2 - sure q3 - unclear what this is asking - seven examples - approved". Item 1 answers Question 8: the heart follows the Track-this-lot pattern: it waits for the server, shows a busy state while pressing, updates the cache on 200, and has no offline queue. This is a dated exception to Spec 90 section 7 and section 14 for the heart, written as a dated note in commit 1.

#### Round 1 folds (grounder docs/reports/reviews/task-484/GROUNDER-PLAN.md; these change PLAN-484-v1 above and win where they differ)

Operator answers (RR-0661, verbatim: "A1 yes A2 yes Q1 Not on this card 2. Yes approve it 3. Not available yet for now 4. Fixed 5. yes 6. No 7. Two, to match the mock"): the heart is approved; the words Not yet available are approved; the hearted option does not move to the top on this card; the footer date source is approved; Backs onto a laneway shows Not yet available for now; option numbers are fixed; Most space decided at read time is accepted; no units switch, rail or options sheet on this card; frontage and depth to two decimals.

Scope rule used (RR-0558): every fold below is the smaller change that keeps the ruled behaviour. Nothing new is built where a comment, a note or a test line is enough.

1. RR-0661 answers written in, replacing the six OPERATOR QUESTIONS and the two OPERATOR ITEMS (section "OPERATOR ITEMS and QUESTIONS" becomes "ANSWERED BY THE OPERATOR, RR-0661, 2026-12-01"):
   - A1 the heart is approved, built like Track this lot.
   - A2 the words Not yet available are approved, including that Options 1 to 3 inner parts keep not yet estimated.
   - Q1 favourite first is not on this card; ordering waits a later card.
   - Q2 Footer Data as of reads bylaw_resolution_lots.resolved_at (RR-0661 Q2); the new source kind is approved.
   - Q3 Backs onto a laneway shows Not yet available for now (RR-0661 Q3).
   - Q4 option numbers are fixed.
   - Q5 Most space is read-time producer logic over stored sizes and is accepted. Delete the Most space risk line and the Q5 default.
   - Q6 no units switch, rail or options sheet on this card; one column everywhere.
   - Q7 frontage and depth show two decimals as the mock (RR-0661 Q7). Add a two-decimal length rule in format.ts (a new rule beside area_sqft_m2_dot, named len2) and bind the two decl fields to it. len1 stays exported from display-rules.ts and is re-imported, not moved (integration#12). Replace the F7 note and the Risks line. Add 7.61 m × 33.57 m to the walk's expected values.

2. Footer date (Q2). Footer Data as of reads bylaw_resolution_lots.resolved_at (RR-0661 Q2) through one static statement in read-stored.ts. Add scripts/surfaces/_schema/binding-sources.json (a new source kind, a protected edit: Spec 135 row FE-64 and a panel in the same commit, in its own commit). FE-64 Lock: src/tests/surfaces/report-footer-date.logic.test.ts (a new file the plan creates). footer.sources carries the date line only; the Sources sentence stays dropped (task-127), so no pending Sources wording ships.

3. Queue ids. MF-106 for this card; MF-105 stays with task-476. Rename prereg-MF-105-1.json to prereg-MF-106-1.json and panels/MF-105.json to MF-106.json in commit 0 and in the Files line; claim ~/Buildo-scratch/ids/MF-106 by mkdir after task-476's claim, and move the Next free id line to MF-108 when MF-107 is also claimed. FE-63 (heart) and FE-64 (footer date) are claimed at commit 1 as the next free FE ids after task-476's and task-480's. Commit 0 reports tasks before 0, added 2 (MF-106, MF-107), removed-candidate 0. MF-107 is a queue row "McReport Option 5 total: the split output total_with_suite_sqm" with source RR-0655, so the Option 5 card has an owner; section 9 and the field table name it.

4. Which commits wait for task-480's fold. Commit 0 and commit 1 do not wait (they only touch the queue, specs and generated handbook; commit 1 is last-writer-rebases). Commits 3 to 5 wait for task-480's fold: commit 3 (goldens, landing, registry), commit 4 and commit 5 (tracked contract, census, registry, [parcelId].tsx, ReportBinding.tsx, ReportPageHost.tsx, SurfaceRenderer.tsx). Add: Commits 3 to 5 wait for task-480's fold.

5. Files line, remove: scripts/surfaces/_schema/ad-contract.json (D2 dropped), and the two MF-105 names above.
   Files line, add (plain repo paths; all verified to exist now unless marked new): scripts/surfaces/_schema/binding-sources.json, src/tests/surfaces/report-footer-date.logic.test.ts (new), src/tests/property/report-most-space.property.test.ts (new), src/tests/surfaces/report-honest-k2.logic.test.ts, src/tests/surfaces/report-honest.logic.test.ts, src/tests/surfaces/report-golden-parity.logic.test.ts, scripts/surfaces/report-checks.mjs, src/tests/fixtures/surfaces/report/, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json, mobile/src/generated/surfaces/mobile_tracked_lots.json, mobile/__tests__/trackedScreens.golden.test.ts, mobile/src/components/surfaces/TrackedBinding.tsx, scripts/steps/_schema/consumer-registry.json, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/__tests__/surfaceRenderer.smoke.test.tsx, src/tests/factories.ts, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, src/tests/parcel-routes.security.test.ts, docs/specs/03-mobile/99_mobile_state_architecture.md. Add one sentence: Files line gains the readers found by the integration seat (RR-0570).

6. Re-stamp and pins. re-stamp of the 72 report goldens in commit 2 (they are stamped from ad-contract, binding-sources, presentation and decl; presentation, decl and binding-sources change). Re-measure the three surface-conformance pins at commits 4 and 5 (669 strings, 148 goldens, 181 descriptors and the ReportPage.tsx counts). consumer-registry.json regenerated with consumer-registry.mjs --write in commit 3. report-fields.mjs --check is run before commit 3; if it drifts, commit both inventory files.

7. Houseplex ad slot (integration#3, surface-136#5). D2 and ad_o3 are dropped from this card; the houseplex slot key stays with MF-61 (the RP text and the MF-61 row already say so). Remove D2 from the Ads table, from commit 2 (ad-contract.json) and from commit 3 (ad_o3). D1 stays as built. Note: no ruling places the houseplex slot on this card.

8. Tracked Lots (regression#1, #2, integration#5, inc-1#3, mobile-90#2, #3, ms-1#3, ux#3). Add to commits 4 and 5: Tracked Lots row shows the favourite when one is set and is still shown; otherwise it shows the largest option as built (RR-0537, RR-0538); a favourite pointing at a later-hidden option falls back to the largest. The label is Largest option: <name> until a heart, then Your favourite: <name> (RR-0539 Q-A, ruled). pickRowOption (tracked.ts) takes the favourite from the row; a favourite with no stored size shows its name and Not yet evaluated in the size slot (RR-0542). tracked.option_name_o4 is added to mobile_tracked_lots.content.json, with names for o5 to o8 and a favourite label key; the generated file and trackedScreens.golden.test.ts follow. Red tests: pickRowOption with a favourite, with a favourite on o5 (no size), with a hidden favourite, and o4 larger than o3 with a name. favourite is optional in the TrackedLot type and the phone list schema (integration#11). A pre-widening record is never served and the Tracked Lots list shows no size for it (a test in parcels-tracked.infra.test.ts).

9. Heart write path, commit 4. TrackedFavouriteBodySchema is separate and strict; TrackedLotBodySchema is unchanged; update the types.ts header comment and the F17 descriptor. one UPDATE with RETURNING keyed by user_id and parcel_id; 404 only when no row returns; drop IS DISTINCT FROM and the existence check, and change the db test line to a same-value write returns the row and answers 200. The option is validated against the server's closed list and that list is checked against the page options currently shown. PATCH 200 body is data with parcel_id and favourite, error null, meta, built with ok(); the infra test asserts it. PATCH joins parcel-routes.security.test.ts. The Spec 100 3.2 dated note names the PATCH and favourite. Spec 99 parcel-tracked registry row gets a dated note for favourite; the PATCH answering 200 updates the cache and then invalidates with the logged line (B1).

10. Heart, commit 5. heart is a new case of the closed action switch in SurfaceRenderer.tsx, with ReportPageHost.tsx plumbing it and its smoke test. the in-flight ref clears in a finally on success and failure, with a test that a press after a failed press sends a PATCH. heart press calls successNotification on set and errorNotification on failure, from mobile/src/lib/haptics.ts; press feedback is the same Button node as Track this lot (no new component, fe.31). The heart waits for the server's 200 and shows a busy state (the Track pattern; see QUESTION 8). a failed Tracked Lots read draws one content line. the web heart name is the same page text as the phone. The field table's favourite row now reads: the favourite is a per-user preference row on user_tracked_lots (RR-0537, migration 335), not a shared user input. State that reportScreens.golden.test.ts is a render smoke, not a snapshot.

11. Most space (Q5 accepted). Keep commit 3 as written. Add src/tests/property/report-most-space.property.test.ts (fast-check: the tagged size is at least every shown size, ties go to the lowest index). The red test compares on the displayed rounded value and plants a 12th-decimal tie. Option 5 and Option 7 have no stored size, so they take no part until stored.

12. Option 5. Option 5 summary line shows Not yet available until the total is stored (default; see QUESTION 5). Section 9 gives the owner as MF-107. Say openly that Options 5 to 8 all show Not yet available in the summary although both Option 5 pieces are stored.

13. Laneway (reality-check#2). F19 corrected: parcels.centreline_dataset_version_when_enriched is the lineage column (migration 174:21; nulled by migrations 249 and 251). Backs onto a laneway shows Not yet available for now (RR-0661 Q3): no decl field, no whitelist path and no PARCEL_SQL column for abuts_laneway on this card, so the whitelist adds five paths, not six. Note is_corner_lot is read without the lineage CASE (read-stored.ts:28); not changed here.

14. Soon section (inc-1#2, regression#4, #5). The soon section is retired by a dated note citing RR-0604 item 4 ("no coming soo section"), RR-0605 item 7 and RR-0634, on MF-57 and in the S126 report sub-note. Reason: all eight options are now drawn, so no later card remains. the landing overlay covers every new pending part and its drop key soon is removed; list the sections.* fills, the o5 and o7 title overrides and the drop key; keep the existing eight-title and value pins as the guard; re-prove the byte-for-byte test against the moved fingerprint. report-page.logic.test.ts pins three pending texts after this card (change it in the same commit as the new pending word).

15. Words. Not yet evaluated stays for a number with no row on a not-evaluated option; Not yet available is for a value with no field (o5 to o8 summary and costs, footer if absent, laneway). dated notes on fe.06, fe.39 and fe.41 name Not yet available (commit 1). fe.44 dated note: lengths ship metric to two decimals; the report-units lock stays owed.

16. Notes in commit 1 and commit 0. S126 dated note quotes RR-0613, RR-0614 and RR-0654 (not RR-0653 to 0655 alone), says Option 5 and 6 are cards, and that the rear-suite idea survives as apply to the garden suite when relevant. task-455 per-reading words stay with the option cards (RR-0465 B); this card draws only the tile badge. The summary smaller photo goes to task-485. CoA number for the favourite: task-487 owns it (RR-0537). task-128's ruled extra rows stay ruled until the operator retires them: delete the word corrected and the retire wording; list them as a later card. The MF-55 note says the star stays in its card.

17. Field table corrections. confidence word is stored in code, unproven for this lot, dash expected (the extract has no switches and no record table); remove confidence from what he should see and move UNVERIFIED item 3 to answered: no. Add failure-path rows for a lot with no rows, a gated lot and an implausible lot (what o5 to o8 and the summary draw; fixed numbers are ruled by Q4, so the gap shows). an implausible lot withholds frontage and depth as well as the size (default, see QUESTION 4). The operator walk lists the trade mark and the o5 to o8 wording change as expected differences from the mock, and shoots 375, 390 and 1440 wide.

18. Close gates and estimate. Close gates: the plan lens set, the separate grounder and check-lane-close PASS. Size estimate is a GUESS from the listed paths (about 70 to 90 files counted from the Files line and the goldens). Section 5 notes seq-patch and SITTING output belong to the orchestrator, not the plan.

19. integration#1: report-honest-k2.logic.test.ts loops only sections that hold a size.panel part (o4 to o8 hold none until their cards).

Added by the grounder after the gate check (same round):
- Fold 5, commit 3: the factories.ts StoredParcelRow gains the new parcels columns (frontage_m, depth_m, address_number, linear_name_full) so the new-field tests can plant values.
- Fold 17, commit 3 walk expectations: the operator walk lists the trade mark and the o5 to o8 wording change as expected differences from the mock.
- Fold 8, commit 4 tests: a pre-widening record is never served and the Tracked Lots list shows no size for it (a test in parcels-tracked.infra.test.ts).

#### Operator questions after round 1 (each default is built meanwhile)

Each default is built meanwhile.
1. task-128's extra About-this-lot rows (through lot, irregular, sixplex area, holding zone, exception number, zoning ambiguous, abuts a major street, neighbourhood). They are your own ruled rows of 2026-11-10; RR-0634 froze the mock but does not name them. Keep for a later card or retire? Default: not drawn on this card, stay ruled, listed for a later card.
2. Tracked Lots row after a heart. Default: label Your favourite: <name> (RR-0539), size slot as before. If the favourite has no stored size the row shows the name and Not yet evaluated. A favourite on a later-hidden option falls back to Largest option.
3. Tracked Lots names for Option 4 to 8. RR-0542 approved only the first three names. Default: House with a Secondary Suite, Garden Suite + Detached house, Laneway Suite, Renovation (Expand Envelope) and Houseplex (6 Units), taken from the page titles already ruled (RR-0654, RR-0652). Approve or change.
4. Frontage and depth on an implausible lot (RR-0612 2a says no number, lot size included). Default: withhold frontage and depth too (a red test either way); zone text stays.
5. Option 5 in the summary. RR-0655 says one total, house plus garden suite, but no stored total exists and a UI sum breaks fe.05; both pieces are stored (153.25 and 120). Default: Not yet available until the total is stored (owner MF-107). Alternative: show the two stored figures without a sum, matching RR-0653 words.
6. Laneway row. RR-0661 Q3 answered Not available yet for now, on the plan's statement that no check date exists. The reality-check seat found one: parcels.centreline_dataset_version_when_enriched. Default: Not yet available as you ruled. Alternative: one CASE in PARCEL_SQL like heritage and ravine, showing No on lot 173273 as the mock does.
7. RR-0613 item 2 said a non-laneway lot reads Not Applicable, while you also said a laneway lot cannot be determined. Default: Not yet available on every lot (RR-0661 Q3); Not Applicable waits for a laneway-lot determination.
8. Spec 90 section 7 (queue mutations offline) and section 14 (flip at once and roll back) against the approved Track pattern, which waits for the server. Default: Track pattern, busy state while pressing, cache updated on 200, no offline queue. Say if the heart must queue offline and flip at once.
9. Hearting on an unsaved lot (MF-55 words: may save the lot). Default: the heart is drawn only on a saved lot, PATCH answers 404 for an unsaved lot.
10. Failed Tracked Lots read. Default wording: one content line Your saved choice could not be loaded, drawn where the heart would be.
11. Binding-sources.json is a protected path (needs MB-67 owner sign-off). Default: the new source row is its own commit, held for that sign-off; the footer date shows Not yet available until it lands.
Note (not a question): is_corner_lot is read without the lineage CASE (read-stored.ts:28); left as is, flagged.

Plan review round 1: 78 folded, 0 task, 2 ruling, 0 wontfix, 12 pile; grounder docs/reports/reviews/task-484/GROUNDER-PLAN.md; triage docs/reports/reviews/task-484/TRIAGE-PLAN.md
plan-compliance-inc-1#2 HIGH folded The soon section is
plan-compliance-inc-1#3 HIGH folded Tracked Lots row sho
plan-compliance-inc-1#4 MED folded The summary smaller
plan-compliance-inc-1#5 MED folded Not yet evaluated st
plan-compliance-inc-1#6 MED folded task-455 per-reading
plan-compliance-mobile-90#2 HIGH folded Tracked Lots row sho
plan-compliance-mobile-90#3 HIGH folded Tracked Lots row sho
plan-compliance-mobile-90#4 HIGH ruling RR-0662
plan-compliance-mobile-90#6 MED ruling RR-0662
plan-compliance-mobile-90#7 MED folded heart press calls su
plan-compliance-mobile-90#8 MED folded Option 5 summary lin
plan-compliance-mobile-98#1 HIGH folded Option 5 summary lin
plan-compliance-mobile-98#3 HIGH folded Tracked Lots row sho
plan-compliance-mobile-98#5 MED folded frontage and depth s
plan-compliance-mobile-99#1 HIGH folded Spec 99 parcel-track
plan-compliance-mobile-99#2 HIGH folded Option 5 summary lin
plan-compliance-mobile-99#5 MED folded Tracked Lots row sho
plan-compliance-mobile-99#6 MED folded Spec 99 parcel-track
plan-compliance-mobile-99#7 MED folded Footer Data as of re
plan-compliance-ms-1#2 HIGH folded Footer Data as of re
plan-compliance-ms-1#3 HIGH folded Tracked Lots row sho
plan-compliance-ms-1#4 MED folded CoA number for the f
plan-compliance-ms-1#6 MED folded frontage and depth s
plan-compliance-plan-protocol#2 HIGH folded Close gates: the pla
plan-compliance-plan-protocol#5 MED folded Tracked Lots row sho
plan-compliance-plan-protocol#6 MED folded Commit 0 reports tas
plan-compliance-plan-protocol#7 MED folded frontage and depth s
plan-compliance-plan-protocol#8 MED folded Size estimate is a G
plan-compliance-step-132#1 HIGH folded Tracked Lots row sho
plan-compliance-step-132#3 HIGH folded Option 5 summary lin
plan-compliance-surface-136#1 HIGH folded dated notes on fe.06
plan-compliance-surface-136#2 MED folded Tracked Lots row sho
plan-compliance-surface-136#3 MED folded fe.44 dated note: le
plan-compliance-surface-136#4 MED folded FE-64 Lock: src/test
plan-compliance-surface-136#5 MED folded D2 and ad_o3 are dro
plan-compliance-surface-136#6 MED folded the favourite is a p
plan-engineering-eng-all#2 HIGH folded PATCH 200 body is da
plan-engineering-eng-all#3 MED folded PATCH joins parcel-r
plan-engineering-eng-all#4 MED folded src/tests/property/r
plan-engineering-eng-all#5 MED folded heart press calls su
plan-error-paths#1 HIGH folded the in-flight ref cl
plan-error-paths#2 MED folded one UPDATE with RETU
plan-error-paths#3 MED folded one UPDATE with RETU
plan-ux#1 HIGH folded Option 5 summary lin
plan-ux#2 HIGH folded frontage and depth s
plan-ux#3 HIGH folded Tracked Lots row sho
plan-ux#8 MED folded a failed Tracked Lot
integration#1 HIGH folded report-honest-k2.log
integration#2 HIGH folded re-stamp of the 72 r
integration#3 HIGH folded D2 and ad_o3 are dro
integration#4 HIGH folded Re-measure the three
integration#5 HIGH folded tracked.option_name_
integration#6 HIGH folded consumer-registry.js
integration#7 HIGH folded heart is a new case
integration#8 HIGH folded MF-106 for this card
integration#9 MED folded factories.ts StoredP
integration#10 MED folded report-fields.mjs --
integration#11 MED folded favourite is optiona
integration#12 MED folded len1 stays exported
integration#13 MED folded the landing overlay
reality-check#1 HIGH folded confidence word is s
reality-check#2 HIGH folded F19 corrected: parce
reality-check#3 MED folded frontage and depth s
reality-check#4 MED folded Option 5 summary lin
reality-check#5 MED folded failure-path rows fo
reality-check#6 MED folded the operator walk li
regression#1 HIGH folded tracked.option_name_
regression#2 HIGH folded Tracked Lots row sho
regression#3 HIGH folded task-128's ruled ext
regression#4 MED folded The soon section is
regression#5 MED folded the landing overlay
regression#6 MED folded report-page.logic.te
regression#7 MED folded S126 dated note quot
regression#8 MED folded an implausible lot w
regression#9 MED folded a pre-widening recor
regression#10 MED folded TrackedFavouriteBody

## Implementation Notes
RR-0661 (2026-12-01, operator, verbatim: "A1 yes A2 yes Q1 Not on this card 2. Yes approve it 3. Not available yet for now 4. Fixed 5. yes 6. No 7. Two, to match the mock"): the plan's two new parts and seven questions are answered; folded in the Implementation Plan (Round 1 folds).

Dated note 2026-12-01 (M-246, prior text kept; RR-0662 · task-484 · Backlog; operator, verbatim: "1. reco approved 2. yes approved b approved 3. approved add rule list Question Option1 0 that's fine its temproary - question 2 - sure q3 - unclear what this is asking - seven examples - approved")

2026-12-01 taken on the board at lane launch (lane mcreport484, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport484, branch wf2/mcreport484), RR-0240

Commit 0 (2026-12-01, lane mcreport484, session 1; plan fold 3): the MF-106 row (this card, RUNNING) and the MF-107 row (the Option 5 total, total_with_suite_sqm, LATER; RR-0655 item 4) land in .cursor/MCFRONTEND-QUEUE.md with the Next free id line at MF-108 by dated note (MF-105 held by task-476, ~/Buildo-scratch/ids/MF-105); ids claimed in ~/Buildo-scratch/ids/MF-106, MF-107 and round-222 (round 220 is task-480, round 221 task-476). Prereg scripts/analysis/bylaw-validation/coa-expected/prereg-MF-106-1.json (round 222, no by-law moves; rules FE-05, FE-06, FE-18, FE-31, FE-34, FE-41) and panel record docs/reports/panels/MF-106.json. Dated notes, prior text kept: MF-55 (the heart moves here; corrections RR-0652, migration 335, MF-51 built, RR-0661 Q1), MF-57 (soon section retired; RR-0604 :3106, RR-0605 item 7 :3110), MF-61 (D1 position only; houseplex key stays with MF-61, fold 7), MF-83 (expired status line replaced, prior kept; summary, top bar and header move here), MF-85 (About this lot rows join; laneway gives way to RR-0654 and RR-0661 Q3). Queue tasks before 0, added 2 (MF-106, MF-107), removed-candidate 0. The launch context docs/reports/reviews/task-484/context-r2.md is committed with it.

2026-12-01 Files line gains two paths. docs/specs/03-mobile/90_mobile_engineering_protocol.md: operator ruling RR-0662 item 1 (the heart follows the Track-this-lot pattern as a dated exception to Spec 90 sections 7 and 14; the note is written there in commit 1). docs/reports/generated/rule-lists-by-kind.md: orchestrator decision on basis RR-0570; the page is regenerated when Spec 136 section 2 or Spec 99 gain a row or a note (the same refusal task-480 met). Order: commits 1 and 2 edit files task-480 also changes (Specs 126, 135, 136, 100, 99; the census file and the 127 registry pages), so the lane resumes after task-480's fold is on the board and merges the board first.

Dated note 2026-12-01 (M-246, prior text kept; RR-0664 · task-484 · Backlog; operator, verbatim: "why is this protected? What are you talking about. approved")

Commit 1 (2026-12-01, lane mcreport484, session 3; plan section 4 commit 1 with folds 1, 9, 10, 14, 15, 16): Spec 135 row FE-63 (the favourite heart, OWED, lock src/tests/surfaces/report-favourite.logic.test.ts, lands with commit 5; id claimed in ~/Buildo-scratch/ids/FE-63) and dated notes on FE-06, FE-34, FE-39, FE-41 and FE-44 (Not yet available, eight options, Most space flags, soon retired, two-decimal lengths); Next free id FE-64 (FE-64 claimed for the footer date source row, its own commit with binding-sources.json, fold 2). Dated notes, prior text kept: Spec 126 report sub-note (items 1 and 2 superseded; RR-0613, RR-0614, RR-0652, RR-0653, RR-0654, RR-0661), Spec 100 section 3.2 (five whitelist paths, the tracked PATCH and favourite), Spec 99 parcel-tracked row (favourite; cache write on 200), Spec 90 sections 7 and 14 (RR-0662 exception for the heart). MF-106 FE rows line and status line. Regenerated: Spec 136, surface-rule-map.json, rule-lists-by-kind.md.

Dated note 2026-12-01 (M-246, prior text kept; lane mcreport484, session 4; RR-0672, operator, verbatim: "2. yes" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, block RR-0672)): commit 1 is re-shaped. The note above describes the session 3 staging, which the McBylaws gate arm C refused. Commit 1 now carries only the dated notes on rows that already exist (Spec 135 FE-06, FE-34, FE-39, FE-41, FE-44; Spec 126, 100, 99, 90; the MF-106 lines) and the regenerated pages; the Next free id line does not move. The heart row (FE-63) lands in commit 5 with its lock src/tests/surfaces/report-favourite.logic.test.ts and a red-evidence file under docs/reports/red-evidence/; the footer date source row (FE-64) lands in the commit after commit 5 with its lock src/tests/surfaces/report-footer-date.logic.test.ts, the binding-sources.json row, the policy-ledger row and a red-evidence file. FE-64 follows FE-63 because the Spec 136 generator refuses a gap in the FE numbering (scripts/surfaces/generate-surface-handbook.mjs:133).

Dated note 2026-12-01 (lane mcreport484, session 4; RR-0672): gate dry run of the id-citing shapes (the gate's own citeForCommit, both the parent and the own-tree reads as gate.mjs --commit-msg does, on throwaway commit objects; script and output kept in the lane folder s4/dry/). Results: (A) prereg-MF-106-1 in the parent, the heart row with its lock and a red-evidence file in the same commit, message naming the id: "FAIL:C:cite-not-in-rules:FE-63" (row OWED or RULED alike; cite-arms.mjs:163-168 checks rules[] after the lock exception). (B) a prereg-MF-106-2.json adding the id to rules[] in the parent, the row landing with its lock: "FAIL:C:not-ruled:FE-63", with or without the id in the message (the parent read has no row for it, cite-arms.mjs:160-162). (C) row and prereg-2 both in the parent: every frontend commit before the lock lands fails "FAIL:C:not-ruled:FE-63"; only the lock commit itself passes, and that shape lands the row before its lock, against RR-0672. (D) the fallback, prereg-1 in the parent, row with lock and red evidence, message without the id: PASS. So the heart row commit and the footer date row commit use the fallback: the message describes the row in words without its id; no prereg-MF-106-2.json is added. Commit 1 landed as 795bc0810 (gate OK).

Commit 3 (2026-12-01, lane mcreport484, session 5; plan section 4 commit 3 with folds 11, 12, 14, 15, 17, 19): red first. New tests src/tests/surfaces/report-shell-fields.logic.test.ts (the field-table check, RR-0646), src/tests/report-most-space.logic.test.ts and src/tests/property/report-most-space.property.test.ts (task-129, RR-0661 Q5); src/tests/surfaces/report-page.logic.test.ts pins move to eight options, the retired Coming soon list and the third pending text Not yet available (fold 14). Red output: lane folder s5/c3-red.out.

2026-12-01 Files line gains src/lib/surfaces/report/core.ts (orchestrator decision on basis RR-0570, lane mcreport484 session 5): commit 3 found that buildPage placed every unanchored section again after an option section with no scenario (Options 5 to 8 carry none), because the scenario-ad match compared two undefined values; a one-line guard (t.scenario !== undefined) closes it.

2026-12-01 Files line gains docs/specs/01-pipeline/55_source_parcels.md (orchestrator decision on basis RR-0570, lane mcreport484 session 5): its generated target-files block lists the readers of parcels, and commit 3 widens the report read (frontage_m, depth_m, address_number, linear_name_full); the pre-commit drift check named it STALE and its own generator (npm run target-files) rewrote it.

2026-12-01 Files line gains three paths (orchestrator decision on basis RR-0570, lane mcreport484 session 5): src/tests/surfaces/engine-inputs-bind.logic.test.ts (its reviewed allow-list of parcels columns the page reads gains the five shell columns), src/tests/surfaces/report-honest-k2b.logic.test.ts (its closed text-rule list gains text), src/components/surfaces/web/sampleScene.ts (the landing cover reads the address from all its parts). Each was found by the commit 3 pre-commit run.

Commit 4 (2026-12-01, lane mcreport484, session 6; plan section 4 commit 4 with folds 8 and 9): red first. src/tests/parcels-tracked.infra.test.ts gains H (the PATCH { parcel_id, favourite }: 401, 403, 429, 400, 404, 200 set and clear with the ok() body { parcel_id, favourite }, same-value 200, 500 with no raw text, never metered, the closed list equals the page's option sections), L (the favourite on the row: drawn favourite first, Option 5 name with no size, a hidden favourite falls back to the largest, a key that is no page option is null, Option 4 largest), P (a pre-widening record is never served) and the names lock for o1 to o8 plus tracked.favourite; src/tests/parcel-routes.security.test.ts adds the PATCH to the route list; src/tests/db/user-tracked-lots.db.test.ts (f) setFavourite. Red output: lane folder s6/c4-red.out.

Commit 4 landed (session 6): tracked.ts setFavourite (one UPDATE ... RETURNING keyed by the session uid and the lot; no row = not_found), FAVOURITE_OPTIONS (every option section of the page table, project.ts pageOptionIds), the favourite pick of fold 8 and favourite per listed lot; route.ts PATCH (auth, parcel-tool gate, rate limit, strict TrackedFavouriteBodySchema, the closed list, 404, ok() body { parcel_id, favourite }, never meters); types.ts TrackedFavouriteBodySchema and TrackedFavouriteResponseSchema, TrackedLotSchema gains optional favourite (an option with no size is the favourite only). New contract_parcels_tracked_favourite.descriptor.json (C-074); contract_parcels_tracked.descriptor.json dated notes and favourite on the whitelist; census contracts.json rows equal the descriptors. mobile_tracked_lots.content.json: option names o5 to o8 (o8 reads Houseplex, the page title of commit 3, not the Q3 default Houseplex (6 Units): no number in a name until its card) and tracked.favourite Your favourite: {v}; generated file re-emitted. Regenerated: 127 registry and review queue, src-sql-ledger.json. Pin moved: surface-conformance descriptors 181 -> 182. Interpretation for the grounder: fold 9 'that list is checked against the page options currently shown' is built as a test that the closed list equals the page table's option sections; a favourite on an option the lot's lineage hides falls back at read time (fold 8).

Files line (2026-12-01, session 6, basis RR-0570 and plan fold 8 'the generated file and trackedScreens.golden.test.ts follow'): the Tracked Lots situations fixture and its props goldens (the web copies and the generated phone copy) join, because the five new content keys must each be used by a golden (SV-SBIND) and the content change moves every golden's fingerprint.

Commit 4, the Tracked Lots phone part of fold 8 (session 6): the content keys must each be used by a golden (SV-SBIND), so the Tracked Lots row binding lands here, not in commit 5: TrackedBinding.tsx draws Your favourite: <name> when the server's pick is the favourite (also with no size, Max build Not yet evaluated); trackedLots.ts type and the strict phone list schema (useTrackedLots.ts) gain optional favourite; the edge_rows situation adds Option 4 as the largest and favourite rows on Options 2 and 5 to 8; the eight Tracked Lots goldens re-made from trackedProps (scratch s6/tprops.ts) and the phone copy re-emitted. Tests: useTrackedLots.test.ts (favourite cases), trackedScreens.golden.test.ts (the new rows). Pins moved (surface-conformance, fold 6): S-sbind strings 668 -> 674 (o4 from commit 3 plus five); ReportPage.tsx C-2b 92 -> 91 and C-8 171 -> 175 (re-measured after commit 3; FOR THE GROUNDER: C-8 is a shrink-only pin raised by four, under fold 6's re-measure, not ruled by the lane).

Commit 5 (2026-12-01, lane mcreport484, session 7; plan section 4 commit 5 with fold 10): red first. New src/tests/surfaces/report-favourite.logic.test.ts (the heart row lock: the shared page, its schema and the stored read carry no user key; web draws no heart without the host prop and one per option frame with it, outside the picture, named from the phone page texts; the phone binding draws a heart only from the host argument, its press the closed heart action with the option id; the phone press is the Track pattern); src/tests/surfaces/report-page.ui.test.tsx (the web heart); mobile/__tests__/reportPage.behaviour.test.tsx T9 (the heart on the host and useHeart: one press at a time, busy, cache written on 200 then the logged invalidate, a failure keeps the prior state and the next press sends), mobile/__tests__/useTrackedLots.test.ts (writeFavourite, withFavourite), mobile/__tests__/surfaceRenderer.smoke.test.tsx (the heart action and the Heart icon). Red output: lane folder s7/c5-red.out.

2026-12-01 Files line gains two paths (lane mcreport484 session 7; basis RR-0672, the heart row lands with its lock and a red-evidence file in the same commit, and RR-0570): docs/specs/00-architecture/00_system_map.md (its generated Spec 135 row lists the new lock src/tests/surfaces/report-favourite.logic.test.ts; npm run system-map rewrote it) and docs/reports/red-evidence/MF-106/heart-row-lock-red.txt (the red evidence of the heart row lock).

2026-12-01 Files line gains four phone tests (lane mcreport484 session 7; basis RR-0570, found by the station run on 884ce675b, run 884ce675b-20261201-161957 mobile-tests.log): mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/semiQuestionPage.behaviour.test.tsx and mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx mock the tracked-lots hook module, which now also exports useHeart (the report route calls it); each mock gains useHeart returning null (no heart in those tests; the heart is tested in reportPage.behaviour T9).

Commit 5 landed (2026-12-01, session 7): 884ce675b. The heart (fold 10): ReportBinding.tsx draws one heart Button per option frame in a row above the picture from the host's heart state (reportProps third argument; none without it), selected on the favourite, busy and disabled while a press runs, named heart.mark / heart.marked with the option's label part, the closed heart action with the option id; heart.failed on the frame of a failed press, heart.unloaded where the heart would be when the Tracked Lots read failed. SurfaceRenderer.tsx: action heart and icon Heart. ReportPageHost.tsx plumbs it. useTrackedLots.ts: writeFavourite (PATCH), useTrackedLotWrites.favourite (withFavourite on 200, then the logged refetch), useHeart (one press at a time, ref cleared in finally, busy, haptics, failure keeps the prior state, a press on the favourite clears it). [parcelId].tsx passes it. Web ReportPage.tsx: the same heart from an optional prop (a form posting favourite); no prop draws nothing. Spec 135 gains the heart row (ruled, its lock src/tests/surfaces/report-favourite.logic.test.ts and red evidence docs/reports/red-evidence/MF-106/heart-row-lock-red.txt in the same commit; message names no row id, RR-0672) and the Next free id moves to FE-64 by dated note; regenerated Spec 136, surface-rule-map.json, rule-lists-by-kind.md, the system map, the phone content slice, the report field inventory. Pins (surface-conformance, fold 6): ReportPage.tsx C-2b 91 -> 94, C-8 175 -> 181 (the web heart's form, input, button, svg and path). Station on 884ce675b: mobile-tests failed (7 suites, 66 tests): the four route tests' tracked-lots mocks lacked useHeart; SCREEN_CONTENT_KEYS lacked the heart keys; and two failures latent since earlier commits (reportScreens.golden T2 RED planted the o1 title, a page text since commit 3; trackedScreens.golden T5 forbade Your favourite, drawn since commit 4). Fixed in the next commit.

2026-12-01 (session 7): station on e549652e2 (run e549652e2-20261201-162254): 1 phone test failed, the re-planted T2 RED in reportScreens.golden expected its two lines in the wrong order (the size tile comes before the cost tile in the tree); fixed in the next commit (test only).

Station fix 3 (2026-12-01, lane mcreport484, session 8; the orchestrator lifted the two-round limit for the four web failures of the station run on 72ec9fa89, fail file 72ec9fa89d397f2513caa9ff8c47101c41b1f706.fail): (a) a why comment on each of the two new non-null assertions in mobile/src/components/surfaces/ReportBinding.tsx groupRows (commit 3), so the file is back at its ceiling of 5 undocumented (the ceiling is not raised; engineering standards 2.3); (b) src/tests/surfaces/report-honest-k2.logic.test.ts loops only the option sections that hold a size.panel part (plan fold 19; Options 4 to 8 are frames with no panel) and asserts o1 to o3 are among them; (c) src/tests/surfaces/surface-validate.logic.test.ts S-sbind pin 668 -> 674 strings with a dated comment (the commit 4 Tracked Lots strings), measured with surface-validate --check on the tree.

Footer date commit (2026-12-01, lane mcreport484, session 8; plan fold 2; RR-0661 Q2, RR-0664): red first. The lock src/tests/surfaces/report-footer-date.logic.test.ts is written before the code: (a) the new kind in the closed binding set, (b) the declared field and RS-1 against the table's own columns with two planted refusals, (c) the footer G2 part bound with the data_date rule and the page text, (d) the producer's Data as of date in Toronto and no value without a row, (e) the one static parcels statement reads the lot's bylaw_resolution_lots.resolved_at by parcels.id.

2026-12-01 Files line gains three paths (lane mcreport484, session 8, the footer date commit; basis RR-0570, an orchestrator decision): scripts/analysis/report-schema.mjs (the RS-1 resolver learns the new source kind: a migration_column source with its own table resolves against that table's migration columns), docs/reports/policy/policy-ledger.json (the chk3-binding-source row for the binding-sources.json edit, ruling MD:2026-12-01:3400, RR-0664) and docs/reports/red-evidence/MF-106/footer-date-lock-red.txt (the red evidence of the footer date lock).

Footer date commit build (session 8): binding-sources.json new kind bylaw_resolution_lots (migration_column, table bylaw_resolution_lots); report-schema.mjs RS-1 table-aware; declaration parcel.bylaw_results.resolved_at; page text footer.data_as_of; project.ts data_date rule (format.ts formatDataDate, Toronto en-CA day), no row sends no value; read-stored.ts reads resolved_at inside the one static parcels statement; Spec 135 footer data date row (ruled, lock and red evidence in the same commit), Next free id FE-65; policy-ledger chk3-binding-source row (MD:2026-12-01:3400); panel record note; pins: report-binding eight sources, report-shell-fields stored source pattern. Regenerated the declaration, presentation, schema docs, Spec 136, rule map, rule lists page, system map, src SQL ledger, report and page goldens, mobile props, landing sample fingerprint.

2026-12-01 station fix on 8bfca734b (lane mcreport484, session 8; basis RR-0570): the station run on 8bfca734b (fail file 8bfca734b48a49556d2e482d5d9bb20a2ecc7ae0.fail) failed one web test, src/tests/surfaces/site-footer.ui.test.tsx (c): it pinned the pending marker on the footer G2 part, which the footer date commit made a value (the Data as of date; the golden's response has no by-law results date, so it draws the dash). The test joins the Files line and now asserts G2 is a value and carries no pending marker (dated comment); the order checks are unchanged. Test only.

Option 8 name commit (2026-12-01, lane mcreport484, session 10; RR-0674, RR-0676). Operator, verbatim, RR-0674: "Option 8 name: Houseplex (6 Units)"; RR-0676: "1 belongs to the decision above" (option 1: a new kind "ruled name" holding the one entry). Option 8 title on the report page and its Tracked Lots name read "Houseplex (6 Units)"; Option 3 stays "Houseplex". The B2 digits lock (src/tests/admin-report-preview-live.logic.test.ts) gains the kind ruled_name with the single entry option.o8.title (count 1, why citing RR-0674 and RR-0676), the key list pin gains that key, the no-exception check is unchanged, and the list-only-shrinks comment carries a dated note naming the ruling. Red first: pins in report-shell-fields (o3 Houseplex, o8 Houseplex (6 Units)), the B2 lock, trackedScreens.golden (Option 8 favourite name).

2026-12-01 session 12 (round 1 fix, grounder Cedar-Rule-H9 G7-2): the phone behaviour test T9 now expects the heart.unloaded line once, on the first option frame (plan fold 10, Question 10 'one content line'). Landed red first (the commit hook does not run phone tests); the station shows the red; the fix follows in the round 1 fix commit.

2026-12-01 session 12 (round 1 fix, grounder Cedar-Rule-H9): phone red shown by the station on 32125f7da (mobile-tests FAIL, T9 Expected 1 Received 8, the only failure of 1279). Web red attempt: report-footer-date (G8-2, D Mon YYYY), parcels-tracked.infra L (p4#1, Option 3 favourite fallback), report-favourite pictures length (p7#6).

2026-12-01 session 12 round 1 fix commit (grounder Cedar-Rule-H9, FIX-LIST items 1-4): footer date in the report's D Mon YYYY form through formatDateDmyFixed, passed in by project.ts (format.ts imports nothing; two locks), Spec 135 FE-64 dated note, Spec 136 regenerated; favouritePick gives null for an Option 3 favourite with no usable count, size or shown state (falls back to the largest); the heart.unloaded line on the first option section only; pictures length assertion (green at red time: the lock was not vacuous); four test retitles; the position-kind dated sentence; the re-measure header sentence; the MF-106 Status line. No golden moved.

2026-12-02 session 14 round 2 fix commit (grounder Alder-Rule-J7, FIX-LIST items 1-3, test files only): report-record P3 title names the three drawn types (out-code-review-p7#5); report-page D-J lets only o4's two size keys go unsent, exact set check (out-code-review-p8#3); report-favourite (d) asserts the useHeart marker is found before the no-offline slice (out-code-review-p8#4). Red by planted copies (o1 size value deleted; marker renamed), kept in the lane folder s14/; plants removed before the commit.

## References
- decision:RR-0646 RR-0652 RR-0653 RR-0654 RR-0655 RR-0656 RR-0657 ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
- docs/reports/reviews/task-484/GROUNDER-PLAN.md
- docs/reports/reviews/task-484/TRIAGE-PLAN.md
- docs/reports/reviews/task-484/seat-integration-1.md
- docs/reports/reviews/task-484/seat-reality-check-1.md
- docs/reports/reviews/task-484/seat-regression-1.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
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
- RR-0465 task 455 (a confidence word per reading) moves to Increment 1·D beside task 76 — "B" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2407)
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
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted — "We list the favorite when it arrives as a function in the report (heart it) - this should be a function of the report - add to the next incrment - display it here." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2770)
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded — "1 A, 2, your reco eith A or C 3. Yes view report - but brand" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2775)
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\" — "Recommendations accepted." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2780)
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands — "1. Use the detached2 a yes 2b yes 1 approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2796)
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
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row — "1. reco approved 2. yes approved b approved 3. approved add rule list Question Option1 0 that's fine its temproary - question 2 - sure q3 - unclear what this is asking - seven examples - approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3384)
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go — "why is this protected? What are you talking about. approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3400)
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
- RR-0465 task 455 (a confidence word per reading) moves to Increment 1·D beside task 76 (names RR-0465) — "B" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2407)
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted (names RR-0537) — "We list the favorite when it arrives as a function in the report (heart it) - this should be a function of the report - add to the next incrment - display it here." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2770)
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded (names RR-0538) — "1 A, 2, your reco eith A or C 3. Yes view report - but brand" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2775)
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\" (names RR-0539) — "Recommendations accepted." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2780)
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands (names RR-0542) — "1. Use the detached2 a yes 2b yes 1 approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2796)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row (names task-484, RR-0662) — "1. reco approved 2. yes approved b approved 3. approved add rule list Question Option1 0 that's fine its temproary - question 2 - sure q3 - unclear what this is asking - seven examples - approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3384)
- RR-0664 footer date source row approved and local probes go (names task-484, RR-0664) — "why is this protected? What are you talking about. approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3400)

## Prior reviews and lane reports
### task-484 (this task)
- docs/reports/reviews/task-484/FINDINGS-PLAN.md
- docs/reports/reviews/task-484/FOLD-CHECK.md
- docs/reports/reviews/task-484/GROUNDER-PLAN.md
- docs/reports/reviews/task-484/TRIAGE-PLAN.md
- docs/reports/reviews/task-484/seat-integration-1.md
- docs/reports/reviews/task-484/seat-reality-check-1.md
- docs/reports/reviews/task-484/seat-regression-1.md
### task-75 (dependency)
- (none)
### task-76 (dependency)
- (none)
### task-127 (dependency)
- docs/reports/lanes/2026-11-19/BL-FOOTER/REPORT.md (lane report naming task-127)
- docs/reports/lanes/2026-11-19/BL-R12/REPORT.md (lane report naming task-127)
### task-128 (dependency)
- (none)
### task-129 (dependency)
- (none)
### task-455 (dependency)
- (none)

## Dependencies
- task-75 LINK.MF-83 Link to MF-83 (Report Daylight B layout, web and mobile): the groups still... · status: LATER
  final summary: (none yet)
- task-76 LINK.MF-85 Link to MF-85 (report honesty, data-only part: the settings note in See... · status: LATER
  final summary: (none yet)
- task-127 GAP.4 Card-level server fields the page cannot compute: option position (label), card... · status: LATER
  final summary: (none yet)
- task-128 GAP.5 About this lot rows, one declaration for every lot fact: frontage x depth, zone,... · status: LATER
  final summary: (none yet)
- task-129 GAP.11 Most space tag as a stored rule: server flag from a data rule (largest size... · status: LATER
  final summary: (none yet)
- task-455 SEARCHFIX.7 Report confidence: each reading carries its own confidence word · status: LATER
  final summary: (none yet)
