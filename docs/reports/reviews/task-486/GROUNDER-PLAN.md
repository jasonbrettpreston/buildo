# Plan grounder ruling: task-486, round 1
Grounder: Slate-Rule-F1
Lane: mcreport486

Ruled: plan-compliance-agents-s5-1to3.txt sha256:a5ea18e7b90b findings:8
Ruled: plan-compliance-agents-s7-s11.txt sha256:8587cdaba5e1 findings:7
Ruled: plan-compliance-bylaw-133.txt sha256:e50443f66fcb findings:8
Ruled: plan-compliance-inc-1.txt sha256:7163606c32a0 findings:8
Ruled: plan-compliance-mobile-90.txt sha256:933ced4347f8 findings:6
Ruled: plan-compliance-mobile-98.txt sha256:1c39fc5ce390 findings:7
Ruled: plan-compliance-mobile-99.txt sha256:2b7558649227 findings:7
Ruled: plan-compliance-ms-1.txt sha256:ae6056c0a387 findings:8
Ruled: plan-compliance-plan-protocol.txt sha256:8f0f174a8ed1 findings:7
Ruled: plan-compliance-step-132.txt sha256:279eab7dabaf findings:8
Ruled: plan-compliance-surface-136.txt sha256:8e45646b4db1 findings:7
Ruled: plan-engineering-eng-all.txt sha256:acfd183fb00c findings:6
Ruled: plan-error-paths.txt sha256:8ef848103f78 findings:7
Ruled: plan-ux.txt sha256:fd05818f1253 findings:7
Seat: integration docs/reports/reviews/task-486/seat-integration-1.md sha256:d70e34a0f6bf
Seat: reality-check docs/reports/reviews/task-486/seat-reality-check-1.md sha256:48bed2035ebc
Seat: regression docs/reports/reviews/task-486/seat-regression-1.md sha256:f3cbe5c3c0b4

plan-compliance-agents-s5-1to3#1 CONFIRMED docs/reports/reviews/task-486/context-r1.md:381 "report-page.ui.test.tsx and mobile reportScreens golden: the views render" No test ties the drawn storey count to storeys_fit; add the agreement test (FOLD 14).
plan-compliance-agents-s5-1to3#2 CONFIRMED docs/reports/reviews/task-486/context-r1.md:443 "The ST-6 scope is UNVERIFIED; settle it at plan review" C20 is checked against doc-16 A-ST6 and settled in the plan (FOLD 25).
plan-compliance-agents-s5-1to3#3 REJECTED docs/reports/reviews/task-486/context-r1.md:153 "Whether parapet_projection_m resolves on R, RS or RM lots" Moot: the new row reads no parapet, so no live-DB fact decides it; M-459 and RR-0654 item 2 close the policy question and no DB may be read.
plan-compliance-agents-s5-1to3#4 CONFIRMED docs/reports/reviews/task-486/context-r1.md:465 "Default: Option 1 shows not yet available for every fitted value" Question for the operator with a default that breaks no ruling (FOLD 5).
plan-compliance-agents-s5-1to3#5 CONFIRMED docs/reports/reviews/task-486/context-r1.md:209 "Calculated date | parcel_maxbld_scenarios.computed_at" No source kind exists; show Not yet available with the reason (FOLD 3).
plan-compliance-agents-s5-1to3#6 CONFIRMED docs/reports/reviews/task-486/context-r1.md:235 "clauses: 800.50(820), 10.20.40.10(2), 10.20.40.10(4)(B)" Add the RS and RM clause ids to the rows (FOLD 26).
plan-compliance-agents-s5-1to3#7 CONFIRMED docs/reports/reviews/task-486/context-r1.md:331 "docs/reports/panels/task-486.json, the OUTPUT panel record (R-KM)" Lane records and both panel records are named in the plan (FOLD 11, FOLD 23).
plan-compliance-agents-s5-1to3#8 CONFIRMED docs/reports/reviews/task-486/context-r1.md:476 "Approve the six worked examples (A0175" Rejections are filed in this ruling file; no plan text needed.
plan-compliance-agents-s7-s11#1 CONFIRMED docs/reports/reviews/task-486/context-r1.md:465 "Option 1 keeps Max build, Homes and the parcels facts" Same as Q2 (FOLD 5).
plan-compliance-agents-s7-s11#2 CONFIRMED docs/reports/reviews/task-486/context-r1.md:148 "The wall_storeys of A0097 and A0179 (inferred 2 from upper_storey_depth_fit_m < depth_fit_m)" Verified by footprint_fit arithmetic (reality-check#2); run the fixtures and paste the output (FOLD 17).
plan-compliance-agents-s7-s11#3 CONFIRMED docs/reports/reviews/task-486/context-r1.md:335 "fold, then a re-rehearsal" Insert the plan fold and FOLD-CHECK.md before Commit 0 (FOLD 23).
plan-compliance-agents-s7-s11#4 REJECTED docs/reports/reviews/task-486/seat-integration-1.md:31 "Commit order. E1 touches shared generated files" The Integration and Reality-Check seats have already reported (seat-integration-1.md, seat-reality-check-1.md); their Seat lines head this file.
plan-compliance-agents-s7-s11#5 CONFIRMED docs/reports/reviews/task-486/context-r1.md:295 "round claimed in the ledger (220+)" Claim ids by mkdir first, then name the prereg after the claimed id (FOLD 10).
plan-compliance-agents-s7-s11#6 CONFIRMED docs/reports/reviews/task-486/context-r1.md:479 "OPEN ITEM (orchestrator, 2026-12-01)" Lane reply ends STATUS: blocked with one question, the G-STOR ruling (FOLD 24).
plan-compliance-agents-s7-s11#7 REJECTED docs/reports/reviews/task-486/context-r1.md:333 "the compute job on the local test stack (MCINC-7), not a commit" Round 2 at plan altitude is this ruling file plus the three seat reports; survivors are folded and rejections filed here with reasons.
plan-compliance-bylaw-133#1 CONFIRMED docs/reports/reviews/task-486/context-r1.md:464 "The fitted rows are flat-only by ruling (FD-2, C7)." FD-2 and RR-0619 pull apart on Option 1; asked with a default (FOLD 5).
plan-compliance-bylaw-133#2 CONFIRMED docs/reports/reviews/task-486/context-r1.md:174 "Sides | bylaw_resolution_results (detached_house, principal, side_setback_m)" By-law rows and R2 leave the card (FOLD 3).
plan-compliance-bylaw-133#3 CONFIRMED docs/reports/reviews/task-486/context-r1.md:130 "They bind gfa_*, permitted, storeys_max (row.storeys), footprint_max_m2 and units_max." Add a permission word row to the field table (FOLD 27).
plan-compliance-bylaw-133#4 REJECTED docs/specs/01-pipeline/133_bylaw_handbook.md:758 "Where a roof row's stored height is below its main-wall limit" m.478 covers a Layer 2 roof row height under its wall limit; the fitted rows read fitted storeys, the flag word is not in the catalogue, and the C15 bound already covers it.
plan-compliance-bylaw-133#5 REJECTED docs/specs/01-pipeline/133_bylaw_handbook.md:1563 "Each reading row of the switchboard carries a confidence" M-481 binds switchboard reading rows, which the new rows carry through test (e); showing confidence is task-455 (NOT BUILT HERE).
plan-compliance-bylaw-133#6 CONFIRMED docs/reports/reviews/task-486/context-r1.md:227 "800.50(440), 800.50(820), 10.20.40.70(1)" Declare input_flags so front_yard_needs_survey reaches the rear value (FOLD 28).
plan-compliance-bylaw-133#7 CONFIRMED docs/reports/reviews/task-486/context-r1.md:337 "waits for task-484's fold (the frame)" List each joining task text that contradicts later rulings (FOLD 29).
plan-compliance-bylaw-133#8 CONFIRMED docs/specs/01-pipeline/133_bylaw_handbook.md:1269 "status starts RULED is authority for --accept --ruling" Wording only; the list stays as is.
plan-compliance-inc-1#1 CONFIRMED docs/reports/reviews/task-486/context-r1.md:208 "By-law rows (29) | bylaw_resolution_results, bylaw_resolution_option_results" Same as FOLD 3.
plan-compliance-inc-1#2 CONFIRMED docs/reports/reviews/task-486/context-r1.md:216 "From above, From the side and the fitted size rows on Option 1 show not yet available" Same as FOLD 5.
plan-compliance-inc-1#3 REJECTED docs/reference/bylaw-provisions.md:561 "Exemption for Parapet on a Residential Building with a Flat or Shallow Roof" Settled: M-459 applies the no-parapet rule to every zone and RR-0654 item 2 says follow the by-law; the switchable parapet revision would count it against that ruling.
plan-compliance-inc-1#4 CONFIRMED docs/specs/02-web-admin/136_mcfrontend_handbook.md:157 "the server sends the drawing already built in a fixed 0..1000 frame" An elevation is outside FE-42; value parts only until ruled (FOLD 13).
plan-compliance-inc-1#5 CONFIRMED docs/reports/reviews/task-486/context-r1.md:444 "The B-filled mock read Option 1's From the side from the flat rows." Record that the operator sees this change (FOLD 5, FOLD 38).
plan-compliance-inc-1#6 CONFIRMED docs/reports/reviews/task-486/context-r1.md:469 "Default: storeys_fit, with the whole size sheet describing the fitted house" Lock Q3 to storeys_fit (FOLD 18).
plan-compliance-inc-1#7 CONFIRMED docs/specs/02-web-admin/136_mcfrontend_handbook.md:157 "the three outline states show the ruled fallback line" An unevaluated lot routes to the existing lot-view fallback line (FOLD 30).
plan-compliance-inc-1#8 REJECTED docs/specs/02-web-admin/136_mcfrontend_handbook.md:163 "The page producer sends each number pre-formatted in both units" fe.44 has the producer send both units; the ft and m string is that rule, and the switch is not built on this card (RR-0661 item 6).
plan-compliance-mobile-90#1 CONFIRMED docs/reports/reviews/task-486/context-r1.md:136 "No layer2 or bylaw_resolution_results source kind exists" Same as FOLD 3.
plan-compliance-mobile-90#2 REJECTED docs/reports/reviews/task-486/context-r1.md:67 "the repo's text does not settle whether a parapet is part of" Settled by M-459 (every zone, no parapet deducted) and RR-0654 item 2; the row follows wall_storeys arithmetic.
plan-compliance-mobile-90#3 REJECTED mobile/src/lib/schemas.ts:406 "const ReportPagePartSchema = z.object({ role: z.string(), brief: z.string()" The mobile parse is generic over role and brief, so new field ids need no new schema key; only a new drawing shape would.
plan-compliance-mobile-90#4 REJECTED docs/reports/reviews/task-486/context-r1.md:8 "Costs show not yet available until task-214 runs." No mobile Maestro flow covers the report screen today; a report-wide flow belongs to the phone shell cards, not to value parts (RR-0558).
plan-compliance-mobile-90#5 CONFIRMED docs/reports/reviews/task-486/context-r1.md:351 "web ReportPage.tsx and phone ReportBinding.tsx draw the two views" State the md: layout and a 375px case (FOLD 31).
plan-compliance-mobile-90#6 CONFIRMED docs/reports/reviews/task-486/context-r1.md:419 "Option 1 per the Q2 answer." Same as FOLD 5.
plan-compliance-mobile-98#1 REJECTED mobile/__tests__/reportScreens.golden.test.ts:8 "every part of a view is shown in some UI state or is a declared unshown" It compares props to committed props and checks totality; it is not a rendered UI snapshot, so the 98 section 4 exclusion does not apply.
plan-compliance-mobile-98#2 CONFIRMED docs/reports/reviews/task-486/context-r1.md:258 "default not yet available (Q2)" Same as FOLD 5.
plan-compliance-mobile-98#3 CONFIRMED docs/reports/reviews/task-486/context-r1.md:474 "Alternative: these show not yet available on this card and a separate card adds the source kind." Adopt the alternative as the default (FOLD 3).
plan-compliance-mobile-98#4 CONFIRMED docs/reports/reviews/task-486/context-r1.md:461 "Default: the fitted main wall height leaves the parapet out in every zone" Drop the Q1 alternative (FOLD 4).
plan-compliance-mobile-98#5 CONFIRMED docs/reports/reviews/task-486/context-r1.md:470 "Alternative: keep storeys_max relabelled" Drop the Q3 alternative (FOLD 18).
plan-compliance-mobile-98#6 CONFIRMED backlog/docs/doc-16 - McStorage-policy-v2.md:52 "ST-6 headline field set | AMEND" ST-6 now names queryable columns; the fitted fields stay off them (FOLD 25).
plan-compliance-mobile-98#7 CONFIRMED scripts/lib/compute/maxbld/rows.js:328 "the evaluator contract (evaluate-l3.mjs compare, bestOf, applyInt)" rows.js passes a real 9-place round9; prove it on the zero-slack rows (FOLD 6).
plan-compliance-mobile-99#1 CONFIRMED docs/reports/reviews/task-486/context-r1.md:472 "These are stored in bylaw_resolution_results and bylaw_resolution_option_results" Same as FOLD 3.
plan-compliance-mobile-99#2 CONFIRMED docs/reports/reviews/task-486/context-r1.md:466 "Alternative: Option 1 reads the flat fitted rows." Same as FOLD 5.
plan-compliance-mobile-99#3 REJECTED docs/reports/reviews/task-486/context-r1.md:66 "In RD the text expressly lets a parapet (up to 0.3 m) stand above the main wall limit" Settled for every zone by M-459 and RR-0654 item 2; no switchable revision is needed.
plan-compliance-mobile-99#4 CONFIRMED src/lib/report-projection/project.ts:178 "export const RECORD_FIELDS: readonly string[]" RECORD_FIELDS moves with the page set; settle C20 (FOLD 25).
plan-compliance-mobile-99#5 CONFIRMED docs/reports/reviews/task-486/context-r1.md:418 "Storeys 2, matching the drawing (AC #3)" Add the storeys agreement test (FOLD 14).
plan-compliance-mobile-99#6 CONFIRMED docs/reports/reviews/task-486/context-r1.md:389 "Never add a literal other than 0, 1 or 2." Settle the rear rounding before E1 (FOLD 6).
plan-compliance-mobile-99#7 CONFIRMED docs/reports/reviews/task-486/context-r1.md:427 "Pictures and concept images: task-485." Name the main image test on task-485 (FOLD 32).
plan-compliance-ms-1#1 CONFIRMED docs/reports/reviews/task-486/context-r1.md:465 "A pitched fitted form becomes its own card after a Spec 78 ruling" Same as FOLD 5.
plan-compliance-ms-1#2 REJECTED docs/reports/reviews/task-486/context-r1.md:65 "The by-law measures a main wall from established grade to the top of the exterior wall portion." Settled for R, RS and RM by M-459 and RR-0654 item 2; the clause basis goes in the row clause list.
plan-compliance-ms-1#3 CONFIRMED docs/reports/reviews/task-486/context-r1.md:210 "By-law data version | layer2 table version" Show Not yet available with the reason (FOLD 3).
plan-compliance-ms-1#4 CONFIRMED docs/reports/reviews/task-486/context-r1.md:186 "Upper-storey step-back (Option 2) | bylaw_resolution_option_results" Same as FOLD 3.
plan-compliance-ms-1#5 CONFIRMED docs/reports/reviews/task-486/context-r1.md:270 "The alternative (relabel storeys_max as a by-law capacity) keeps two storey counts on one card." Same as FOLD 18.
plan-compliance-ms-1#6 CONFIRMED docs/reports/reviews/task-486/context-r1.md:196 "Footprint | footprint_fit_m2 (today footprint_max_m2) (Q3)" Footprint rebinding is an extension of RR-0632; asked under Q3 (FOLD 18).
plan-compliance-ms-1#7 CONFIRMED docs/reports/reviews/task-486/context-r1.md:479 "The table_version re-pin of that file (expected_repin above) is still owed by the engine half" Same as FOLD 1.
plan-compliance-ms-1#8 CONFIRMED docs/reports/reviews/task-486/context-r1.md:102 "A0097 (RD): 38.05 / 9.94, rear 9.5125." Same as FOLD 17.
plan-compliance-plan-protocol#1 CONFIRMED docs/reports/reviews/task-486/context-r1.md:465 "about 5-7 rows, see above" Same as FOLD 5; no split of Option 1 into its own card.
plan-compliance-plan-protocol#2 REJECTED docs/reports/reviews/task-486/context-r1.md:442 "if the by-law counts the parapet in R, RS and RM" Settled by M-459 and RR-0654 item 2; adding lv(s1_parapet_m) would break the parapet lock test (f).
plan-compliance-plan-protocol#3 CONFIRMED docs/reports/reviews/task-486/context-r1.md:270 "recommend storeys_fit (the fitted storeys)" Same as FOLD 18.
plan-compliance-plan-protocol#4 CONFIRMED docs/reports/reviews/task-486/context-r1.md:112 "the compute stamps layer2_table_version from the lot stamp in the database" Same as FOLD 3.
plan-compliance-plan-protocol#5 CONFIRMED scripts/analysis/mcbylaws/panel.mjs:2 "R-LC (the panel judges Layer 2/3 work)" Name the lens set and the grounder in Commit 0 (FOLD 23).
plan-compliance-plan-protocol#6 CONFIRMED docs/reports/reviews/task-486/context-r1.md:403 "The exact command and runtime: UNVERIFIED" Estimates are the lane's to state at the rehearsal.
plan-compliance-plan-protocol#7 CONFIRMED docs/reports/reviews/task-486/context-r1.md:451 "it has no Files line yet" Same as FOLD 29.
plan-compliance-step-132#1 CONFIRMED scripts/analysis/decision-log.mjs:6 "Each set of rulings is committed verbatim as a decision log" Commit the rulings with the generator (FOLD 33).
plan-compliance-step-132#2 CONFIRMED docs/reports/reviews/task-486/context-r1.md:150 "Whether gate.mjs accepts RR-ids in rules[]" FIT-a and FD-1 are not register ids; cite register rows (FOLD 33).
plan-compliance-step-132#3 CONFIRMED docs/reports/reviews/task-486/context-r1.md:174 "stored in that table; not declarable today" Same as FOLD 3.
plan-compliance-step-132#4 CONFIRMED docs/reports/reviews/task-486/context-r1.md:235 "10.20.40.10(4)(B), 10.10.40.10(11)" Drop clause (4)(B) from wall_storeys_fit (FOLD 34).
plan-compliance-step-132#5 CONFIRMED src/lib/report-projection/project.ts:180 "export const RECORD_SHAPE_SHA: string = canonicalSha" Same as FOLD 25.
plan-compliance-step-132#6 CONFIRMED docs/reports/reviews/task-486/context-r1.md:361 "× 2.512 where computed" Test (b) reads the two settings, not 2.512 (FOLD 35).
plan-compliance-step-132#7 CONFIRMED docs/reports/reviews/task-486/context-r1.md:307 "determinism 303 to 312 (UNVERIFIED)" Read the four pin files before Commit 1 (FOLD 36).
plan-compliance-step-132#8 REJECTED docs/reports/reviews/task-486/seat-integration-1.md:38 "The golden capture for the step (docs/reports/golden/compute_maxbld_scenarios) fingerprints only" x-captures.3 governs step goldens, which a seed edit does not stale; the 104 are report fixture fingerprints re-pinned by the capture scripts.
plan-compliance-surface-136#1 CONFIRMED src/lib/report-projection/project.ts:94 "export const SQFT_PER_M2: number = pinnedSetting" A length rule needs a pinned setting like the area one (FOLD 15); the toggle is not on this card.
plan-compliance-surface-136#2 CONFIRMED docs/specs/02-web-admin/136_mcfrontend_handbook.md:85 "it lives in scripts/surfaces/_schema/binding-sources.json" Same as FOLD 3.
plan-compliance-surface-136#3 CONFIRMED docs/specs/02-web-admin/136_mcfrontend_handbook.md:169 "a new library, a new component kind or a new binding outside" Same as FOLD 13.
plan-compliance-surface-136#4 CONFIRMED docs/specs/02-web-admin/136_mcfrontend_handbook.md:157 "FAIL CLOSED: a part that needs a drawing is left out when the response has none" Same as FOLD 13.
plan-compliance-surface-136#5 REJECTED docs/specs/02-web-admin/136_mcfrontend_handbook.md:106 "The 25 golden lots render end to end the McBylaws answer-key numbers" The four-target 25-lot check belongs to the shell task-484; this card adds rows read by dynamic counts and walks lot 173273 (RR-0558).
plan-compliance-surface-136#6 REJECTED docs/reports/reviews/task-486/context-r1.md:458 "Q1. Parapet outside RD." Not an assumption: M-459 and RR-0654 item 2 settle it, so it is not a blocking question.
plan-compliance-surface-136#7 CONFIRMED docs/specs/02-web-admin/136_mcfrontend_handbook.md:190 "before changing a MaxBLD page, read its row in Spec 126" Cite the page row in the R3 commit message.
plan-engineering-eng-all#1 CONFIRMED src/tests/factories.ts:825 "export function makeStoredScenarioRow(o: Partial<StoredRow> = {}): StoredRow {" Put factories.ts on the Files line and use this factory (FOLD 9).
plan-engineering-eng-all#2 CONFIRMED docs/reports/reviews/task-486/context-r1.md:329 "report-schema.mjs --write;" E1 runs npm run typecheck after the generators (FOLD 37).
plan-engineering-eng-all#3 CONFIRMED docs/reports/reviews/task-486/context-r1.md:345 "From above parts (depth, width, front, sides, rear, footprint, set-back depth)" Same as FOLD 31.
plan-engineering-eng-all#4 CONFIRMED docs/reports/reviews/task-486/context-r1.md:341 "an FE-05 length rule in src/lib/report-projection/format.ts" Name the related-test run for format.ts, project.ts and read-stored.ts (FOLD 37).
plan-engineering-eng-all#5 CONFIRMED docs/reports/reviews/task-486/context-r1.md:382 "customer-report-read and report-record: shape moved means out of date, never served." Name the three error-path cases in R4 (FOLD 39).
plan-engineering-eng-all#6 REJECTED docs/reports/reviews/task-486/context-r1.md:380 "format property test: the length rule." The rows are catalogue expressions run by the shared evaluator, checked on 25 lots by three types plus the zero-slack rows; the one new pure function, the length rule, already has a property test.
plan-error-paths#1 CONFIRMED docs/reports/reviews/task-486/context-r1.md:339 "row-labels.json entries for rear_yard_fit_m, wall_storeys_fit" Move the label entries into E1 (FOLD 19).
plan-error-paths#2 CONFIRMED docs/reports/reviews/task-486/context-r1.md:404 "Whether they are recomputed on read or need a refresh job is UNVERIFIED" The storage ruling already says recompute on read (FOLD 16).
plan-error-paths#3 CONFIRMED docs/reports/reviews/task-486/context-r1.md:401 "It checks the pre-registered value diff" Assert the end state per lot and state the job re-runs safely (FOLD 40).
plan-error-paths#4 REJECTED src/lib/report-projection/project.ts:227 "r.layer2_table_version !== stamp.table_version" Premise false: the layer2 version is already compared at this line; the new source kind that this finding is about leaves the card.
plan-error-paths#5 CONFIRMED docs/reports/reviews/task-486/context-r1.md:388 "refused (not_evaluated with the reason), counted in audit_counts, never clipped" Recompute the count from stored rows each run (FOLD 41).
plan-error-paths#6 CONFIRMED docs/reports/reviews/task-486/context-r1.md:477 "If the A0179 rear edge (7.50 against 7.5) refuses on float noise" Same as FOLD 6.
plan-error-paths#7 CONFIRMED docs/reports/reviews/task-486/context-r1.md:75 ":148 lot_depth_m (parcels.depth_m)" Add a null depth fixture (FOLD 42).
plan-ux#1 CONFIRMED docs/reports/reviews/task-486/context-r1.md:260 "A pitched fitted form, if wanted, needs a Spec 78 ruling first" Same as FOLD 5.
plan-ux#2 CONFIRMED docs/reports/reviews/task-486/context-r1.md:277 "(52.5 ft). The mock drew 13.0" State that the mock 13.0 was illustrative (FOLD 43).
plan-ux#3 CONFIRMED docs/reports/reviews/task-486/context-r1.md:392 "every lot's report reads out_of_date" Same as FOLD 16.
plan-ux#4 CONFIRMED docs/reports/reviews/task-486/context-r1.md:416 "Rear 52.5 ft / 16.0 m; Depth 13.2 m; Front 4.4 m" One length format on From above (FOLD 15).
plan-ux#5 CONFIRMED docs/reports/reviews/task-486/context-r1.md:387 "The page shows the dash or not yet available and the lineage names the reason." Name the two customer wordings (FOLD 44).
plan-ux#6 CONFIRMED docs/reports/reviews/task-486/context-r1.md:208 "stored in those tables; not declarable today" Same as FOLD 3.
plan-ux#7 CONFIRMED docs/specs/02-web-admin/136_mcfrontend_handbook.md:157 "One caption for every state" No new drawing under the default; revisit with the elevation ruling.
integration#1 CONFLICT src/tests/steps/resolve_bylaws/migration-295.logic.test.ts:152 "its table_version and evaluator_version equal the tree" Two rules disagree: this test needs the G-STOR re-bind inside E1, but no rule-list row covers docs/reports/storage-gates and plan-prep refuses an uncovered path; the operator must rule (FOLD 1).
integration#2 CONFIRMED src/tests/steps/compute_maxbld_scenarios/runner-plan.logic.test.ts:116 "expect(rows.length).toBe(2 * 325);" Re-pin with the file on the Files line (FOLD 2).
integration#3 CONFIRMED src/tests/customer-report-compute.logic.test.ts:293 "expect(CORE_ROWS.length).toBe(325);" Same as FOLD 2.
integration#4 CONFIRMED src/tests/surfaces/web-landing.logic.test.ts:349 "expect(captureLandingSample(ROOT)).toBe(fs.readFileSync" E1 moves the landing sample fingerprint (FOLD 2).
integration#5 CONFIRMED scripts/surfaces/report-page-capture.ts:81 "export const applyIllustrative = (tree: Json, ill: Json): Json => {" Name the illustrative fills and make R3 wait for the 484 fold (FOLD 46, FOLD 20).
integration#6 CONFIRMED scripts/surfaces/report-page-capture.ts:212 "fs.writeFileSync(path.join(root, PAGE_GOLDEN_DIR, f), t)" Add the five page props files and hand-edit the fixtures (FOLD 9).
integration#7 CONFIRMED src/tests/surfaces/report-page.logic.test.ts:30 "The 63 element ids of fields/REPORT-LAYOUT-BRIEF-v4.md" Name each brief id; reuse existing ones (FOLD 12).
integration#8 CONFIRMED scripts/analysis/mcbylaws/panel.mjs:2 "R-KM (a panel record per Layer 2/3 commit)" E1 carries both trailers and both records (FOLD 11).
integration#9 CONFIRMED docs/reports/reviews/task-486/context-r1.md:292 "(claim MF-105, UNVERIFIED) for the report half" MF-105 stays with task-476 and MF-106 and MF-107 are task-484's; this card takes MF-108 (FOLD 10).
integration#10 CONFIRMED docs/specs/02-web-admin/136_mcfrontend_handbook.md:85 "Current reading (lane text, notes 2026-11-06)" Take R2 out of the card (FOLD 3).
integration#11 CONFIRMED src/lib/surfaces/report/core.ts:422 "const PAGE_RESPONSE_KEYS = ['page', 'synthetic'" Keep the views as value parts only (FOLD 13).
integration#12 CONFIRMED src/tests/steps/compute_maxbld_scenarios/layer3-catalogue.logic.test.ts:117 "the 21 renovation rows (reno_*) list only the six renovation types" Give the new index branch for rows 128 to 130 (FOLD 47).
integration#13 CONFIRMED src/tests/report-record.logic.test.ts:114 "expect(RECORD_FIELDS.length).toBe(11);" Name the new length and add the lot-size rule test to the line (FOLD 2).
integration#14 CONFIRMED src/tests/db/parcel-report-records.db.test.ts:52 "building_types_sha: 'b', shape_sha: 'h', input_stamp: null," Checked by the related run at R3.
integration#15 CONFIRMED docs/reports/reviews/task-486/context-r1.md:352 "goldens re-captured (102 web/pdf/admin/mobile files plus mobile/__tests__ goldens)" The count is 104, not 102.
reality-check#1 CONFIRMED scripts/lib/compute/maxbld/rows.js:12 "const round9 = (x) => Math.round(x * 1e9) / 1e9;" The plan's identity claim is stale; ten rows sit at zero slack (FOLD 6).
reality-check#2 CONFIRMED docs/reports/reviews/task-486/context-r1.md:281 "A0179, RM, detached_house | pitched headline, edge case" Mark the two inputs verified, add a seventh example (FOLD 17).
reality-check#3 CONFIRMED docs/reports/reviews/task-486/seat-reality-check-1.md:5 "Depth and Rear swapped" Say the mock 13.0 was illustrative (FOLD 43).
reality-check#4 CONFIRMED docs/reports/reviews/task-486/context-r1.md:216 "Max build, Homes, parcels facts and costs behave as above." Say what Option 1 draws; no half-drawn picture (FOLD 5).
reality-check#5 CONFIRMED docs/reports/reviews/task-486/context-r1.md:197 "Depth | depth_fit_m | page B9.17 (pending)" Name the fate of Building depth and Buildable width (FOLD 48).
reality-check#6 CONFIRMED scripts/seeds/logic_variables.json:10182 "that regulation governs RD main wall height only" Add a page note that Height includes the parapet (FOLD 45).
reality-check#7 CONFIRMED docs/reports/reviews/task-486/context-r1.md:387 "makes every new row not_evaluated with the upstream reason" Add corner and through lot examples (FOLD 17).
reality-check#8 CONFIRMED scripts/seeds/bylaw/layer3-catalogue.json:276 "if(regulated(height_m) and lv(s2_first_floor_above_grade_m) + storeys_fit" Delete the hedge; use the bare form (FOLD 17).
reality-check#9 CONFIRMED src/tests/steps/compute_maxbld_scenarios/switchboard.logic.test.ts:41 "expect(SW.rows).toHaveLength(170);" Fix the cites when the plan is cut.
regression#1 CONFIRMED docs/reports/reviews/task-486/context-r1.md:293 "The rulings RR-0619, 0628, 0632, 0652, 0654 and 0656 recorded verbatim" The note amends FD-6 (a) (FOLD 7).
regression#2 CONFIRMED docs/specs/01-pipeline/133_bylaw_handbook.md:162 "Storeys under the main-wall limit use the S-1 floor-to-floor, with no parapet deducted." M-459 plus RR-0654 item 2 settle the parapet (FOLD 4).
regression#3 CONFIRMED docs/reports/reviews/task-486/context-r1.md:23 "Option 1 (pitched) therefore has no fitted field of its own" Quote RR-0619 and RR-0652 f beside FD-2 (FOLD 5).
regression#4 CONFIRMED docs/reports/reviews/task-486/context-r1.md:192 "Storeys | today storeys_max (4); this card storeys_fit (Q3)" Say it extends the rulings (FOLD 18).
regression#5 CONFIRMED src/lib/report-projection/project.ts:8 "Bindings are DATA: every value part of scripts/surfaces/_schema/report-page.json" Default to Not yet available (FOLD 3).
regression#6 CONFLICT src/tests/steps/resolve_bylaws/migration-295.logic.test.ts:152 "turns this red until G-STOR is re-run" Same conflict as integration#1; E1 cannot be green or lawful until the operator rules (FOLD 1).
regression#7 CONFIRMED scripts/analysis/bylaw-validation/coa-expected/prereg-MB-27-52.json:88 "docs/reference/bylaw-layer2-input.json table_version (filesHash over scripts/seeds/bylaw" Name the recipe steps and pre-register the rear branch (FOLD 8, FOLD 6).
regression#8 CONFIRMED docs/reports/reviews/task-486/context-r1.md:10 "The approved design is the round 4 report mock (RR-0634 frozen" Cite RR-0627 and list each change the operator will see (FOLD 38).
regression#9 CONFIRMED docs/reports/reviews/task-486/context-r1.md:10 "their text that contradicts later rulings is corrected as they join" Same as FOLD 29.
regression#10 CONFIRMED scripts/seeds/logic_variables.json:10182 "S-1 (M-404): roof allowance beyond one floor assembly" The note says why height includes the parapet and the wall row does not (FOLD 7).
