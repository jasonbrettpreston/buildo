Grounder: Reviewer-N8
Lane: mcnav578
Form: single
Reviewed: 613390391727e08b8c6b0334163c051825756a87
Diff-sha256: b725ed157be99e417882e2b48460067f558bad8d2510902f0b1b6368d9587d81
Findings: 5
Dropped after verifying: 2

review#1 CONFIRMED mobile/src/components/surfaces/ReportPageHost.tsx:247 "if (id === null || id === shell.shownOption) return;" [MEDIUM because card #9 says pressing the chip already shown only re-syncs (the mock click M:7031 runs syncChips); chooseOption returns here before anything runs, and the loop in useReportShell.ts re-places only when placed.current differs from the shown category. So after a hand scroll, a tap on the pressed chip does not slide it back to the centre. Fold: call the loop's sync for the shown category on this path and add a test that scrolls by hand, presses the shown chip, and sees it centred.]
review#2 CONFIRMED docs/reports/red-evidence/MF-165/m2-compare.txt:11 "At d63a3ef7f, measured: o1 77, o3 214, o9 1." [HIGH because acceptance #2 and #26 need the switch evidence green with each failed pair fixed or ruled, and the o3 and o7 shell rows to read green. The close table still shows open shell rows at o1, o3 and o9, and the same file lists category chip rows with no owner ruling (line 22, Owner: OPEN, for the operator, No ruling). The renovation chips are routed to task-585 and the card-offset rows to task-575 with no ruling written. Fold: rule or fix the open rows, or record the unmet criteria as pending the operator.]
review#3 CONFIRMED scripts/analysis/report-compare.mjs:283 "the bar heart about 9 px left of the mock centre at width 360" [HIGH because acceptance #27 requires the topbar#heart rows at 390, 360 and 768 that task-565 left ruled open to read green once the options button is removed. The old RULED_OPEN_ROWS entry owned by task-578 is deleted and replaced by one routed to task-575 as open with no ruling, so the 360 row is still not green and the owed row is re-routed, not closed. Fold: fix the centring, or get a ruling and cite it.]
review#4 CONFIRMED docs/reports/red-evidence/MF-165/schema-strict.txt:2 "RS-13 WARN (12) · RS-14 PASS" [MEDIUM because acceptance #3 needs RS-13 strict for every option the chips, rail and page touch, and the close output shows RS-13 as WARN (12) with RS-15 stale for o1 to o4, o7 and o9 to o13. The reason given is that the accepted list is empty (Design ruling G1), so strictness covers no option. Fold: cite the ruling as the reason for the WARN, or make the options accepted.]
review#5 CONFIRMED mobile/src/constants/railFit.ts:26 "export const railFitOf = (w: number, fontScale: number): RailFitRow => {" [LOW because railFitOf and the RAIL_FIT table are read by no code in mobile/src; only mobile/__tests__/reportSizing.logic.test.ts:130 and src/tests/property/report-rail.property.test.ts:19 use them. The rail's fit at each width and text size therefore comes from layout alone, and this is a 33-line table with no app reader (DoD #8). Fold: wire it into the rail or ground it as a table held for task-585.]

## Dropped
mobile/src/constants/reportPage.ts:48 REPORT_RAIL_ICON holds the check colour as a hex literal, but it follows the existing REPORT_HEX twin pattern and comments the report-rail-check token, so no binding literal breach is shown.
mobile/src/hooks/useReportShell.ts:52 shownPairOf is exported and read by no app code, but its own test covers it and Design ruling L1 names it, so it is not an addition the card did not name and it is left as a nit.

## Validation
- plan: none (the plan sits in the card file under backlog/tasks, which I read only for the scope split to task-585 in the card's amendment lines; I did not read the plan reviews or lane files)
- findings: the 5 verdict lines above, each checked against the line quoted at HEAD 613390391 in /Users/brettpreston_macmini/Buildo-wt-mcnav578
- descriptors: mobile/src/components/surfaces/ReportBinding.tsx (categoryLoopProps, railProps, railNoteProps) and scripts/surfaces/_schema/report-page.json (rail list) read in the diff; content keys in scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json read against the mock words
- milestone: docs/reports/red-evidence/MF-165/m2-compare.txt:11 and docs/reports/red-evidence/MF-165/schema-strict.txt:2 (M2 and M3 evidence); no line count for M5 was verified
- exploit: none (the press, lock-note, loop and rail paths were read in mobile/src/components/surfaces/ReportPageHost.tsx:246 and mobile/src/hooks/useReportShell.ts; only the re-sync press path was found open)
- red-green: docs/reports/red-evidence/MF-165/p1-red.txt to p8-red.txt exist in the diff; I did not open the red-n.out files, so the red-then-green order is not checked
