Grounder: Output-Reviewer-574
Lane: mclotset574
Form: single
Reviewed: f5068ca97d4eec654ca1bb99b75063f6ee3110ab
Diff-sha256: 6049565ba99d7dfb4e524703e614effd909b2ac12bd4e965600d3b2ec0437e3e
Findings: 3
Dropped after verifying: 1

## Findings

review#1 CONFIRMED src/lib/surfaces/report/core.ts:601 "WHOLE.test(JSON.stringify(x.storeys))" [LOW because validScene takes any whole integer as a scene storeys value, so 0 or -3 passes. The producer only gives null or 1 to 4 (newBuildStoreys and renoLoaderStoreys return null for non-positive values). The types.ts schema line z.number().int().nullable() lets the same values through. Card 575 would read them as a drawable storeys count, not as the saved-picture fallback of RR-1348 item 2. Fold: a minimum of 1 in the check, or a bound read from STOREY_SETS; or ruled as a producer-only guarantee.]

review#2 CONFIRMED mobile/src/lib/buildFrame.ts:47 "const E = engineFor(INTERIOR);" [LOW because acceptance #10 says a keyed engine getter replaces the module constant (buildFrame.ts:39). Line 47 is still a module-level constant, and it builds the interior engine when the module is imported. The timing functions at line 53 are destructured from it. The getter exists (engineFor), and the frame, camera, city and glow take the lot, so the lot-keyed drawing is covered. Only the timing engine stays an import-time constant. The plan allows this ("one getter returns engineFor of the interior no-lane key for the timing functions only"), and the T13 timing-parity pin is named. Fold: rule it as the plan's own timing-only getter, or defer it to a lazy getter.]

review#3 CONFIRMED mobile/app/(auth)/report-compare.tsx:41 "storeys ${override.storeys} (storeys read by card 575)" [NIT because the harness route puts a hard-coded English status string into the rendered tree as a sibling Text (testID report-compare-override). It sits inside the __DEV__ branch, so a production bundle keeps none, and it is not a bound field. It still adds a node to the compared layout beside the host, and it is text no page-text key owns (M4 and M7 wording). Fold: keep it dev-only and say so in the plan, or report the override through the measure spec instead of the screen.]

## Dropped

scripts/surfaces/_schema/report-page.json:746 The scene_facts forms table names o5 and o6 ("pitched"), and ALL_OPTION_IDS (project.ts:344) includes every option section, so scenes can carry hidden options. That is data for hidden options and switches no row on (acceptance #20 and T23 hold). The line is under 20 characters, so it cannot be cited under the close rules.

## Validation
- plan: backlog/tasks/task-574 plan body lines 116-300 (summary, rules quoted first, A8 to A14, A10 loader engine, A11, A12); the notes section was not read
- findings: in-out-single.txt 747-1330, 1460-1594, 1876-2210, 2295-2312, 2521-2672, 2973-3016; src/lib/surfaces/report/core.ts:601; mobile/src/lib/buildFrame.ts:47; mobile/app/(auth)/report-compare.tsx:41
- descriptors: in-out-single.txt 1876-1897 (types.ts CheckedViewSchema lot and ReportPageViewSchema scenes, both strict); not otherwise re-verified (the descriptor and consumer-registry hunks, 975-1027 and 1594-1875, were not read)
- milestone: scripts/analysis/report-compare.mjs diff (notPairedReason, appPageOf, lotsSet 132 layouts, triplesSet 12, NO_LOT_CARRIER), src/tests/fixtures/report-lots/six-lots.json (storeys_map 1 to 2, 2 to 2, 3 to 3), docs/specs/02-web-admin/mcadopt-standard.md dated notes (lines 349, 357, 365). The M2 compare-after evidence files were listed but not read.
- exploit: acceptance #8, #9 and #13 traced in what-we-checked.ts, lookup-flow.ts, pictures.ts, buildScene.ts engineFor and cityLayer(true), and BuildAnimation.tsx. A null corner or lane reads false, the stamp CASE is in both SQL texts (T29 pins it), and the engine is keyed on corner then lane. The plan's mock line cites (M:5346-5471, M:7752-7762) were not compared with the mock file.
- red-green: docs/reports/red-evidence/MF-161/c1-red.txt (13 failed of 172), c2-red.txt (15 failed of 174), c3-red.txt (4 failed, then 3 failed), c5-red.txt (3 failed), c6-red.txt (1 failed), c7-red.txt (3 failed), c8-red.txt (failures named); prereg-MF-161-1.json could not be read here because Python is blocked in this project. Green runs were not re-executed (read-only).
