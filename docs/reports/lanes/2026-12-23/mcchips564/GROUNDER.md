Grounder: Output-Grounder-V3
Lane: mcchips564
Form: single
Reviewed: 3441250129d97ba43b323a79167a10a5221eb316
Diff-sha256: 58322a1bd8c6d57691a6c95c4fd4d49b7f51ec5ea9a2e726910aafbdf97ec952
Findings: 1
Dropped after verifying: 4

## Findings
review#1 CONFIRMED scripts/surfaces/emit-mobile-surfaces.mjs:130 "if (!Array.isArray(loader)) throw new Error(" [LOW because the emit step checks only that loader is a list: an empty list, a reordered list or a row with a missing key or option is still written into the slice, and ReportBinding.tsx:1179 loaderOf checks the same single thing, so the slots would silently go empty or out of order on the phone. The committed rows are right today and the suite pin BC10 in build-animation-content.logic.test.ts (keys equal BUILD_OPTION_KEYS in order, options o1 to o8, slice equals table, length MODEL_ROWS less 1) fails on any such slice, so this is a gap in the generator and the binding only. Fold: pile, or a one-line shape check in the emit step later (rows are objects with string key and option, length 8); no change needed for this card.]

## Dropped
mobile/src/components/surfaces/ReportPageHost.tsx:71 closeDetail clears the chip so a pressed Renovate returns to New Build after See details closes; this is the ruled design choice D1 (closeDetail not edited, chipSelected falls back) and is interim until task-565, so it is not a defect of this card.
mobile/__tests__/reportScreens.golden.test.ts:926 T20 reads the text rule with onPress removed; checked that onPress holds only action data (select_chip, option report, category id), T14 pins that object exactly, and the Text children are still checked, so no display-text leak is hidden.
src/tests/surfaces/report-page.logic.test.ts:2479 T31 re-pin to a fixture with counts deleted keeps its intent (valid counts pass, an authored response with no counts passes, the no-categories ctx case); the added equality of response counts to COUNTS and the bare-clone pass keep it able to fail, so no lock is weakened.
mobile/src/components/surfaces/ReportBinding.tsx:1270 the pressed class joins catChip and chipOn (bg-report-card then bg-report-ink); checked that this is the same pairing the By-laws chip row already uses at line 382, so it is the existing pattern and not a new conflict.

## Validation
- plan: read the card, plan v2 sections 0 to 2.7 (backlog task view task-564 --plain), and in-out-single.txt lines 1 to 1878 whole
- findings: scripts/surfaces/emit-mobile-surfaces.mjs:130, mobile/src/components/surfaces/ReportBinding.tsx:1179, build-animation-content.logic.test.ts diff lines 1624 to 1660
- descriptors: none (no descriptor file is in the diff; the generated slice mobile/src/generated/surfaces/mobile_parcel_detail.json was read at diff lines 1143 to 1202)
- milestone: none read beyond the card Milestone m-3 line; acceptance lines 1 to 13 checked against the diff
- exploit: none found; the planted cases T1, T2, T4, T6b, TG3 twin, gallery plant c, T10, T20, T22 were read for ability to fail
- red-green: docs/reports/red-evidence/MF-152/c1-red.txt, c2-red.txt, c2-survive-green.txt, c3-red.txt, c3-refused-t31.txt, c4-red.txt, c5-red.txt (in the diff, lines 184 to 660)
