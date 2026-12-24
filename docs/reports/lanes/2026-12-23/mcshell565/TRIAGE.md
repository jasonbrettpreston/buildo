# TRIAGE — task-565 (MF-153) output review round 1, GROUNDER.md (Reviewer-M7, 21 findings)
Outcomes per the orchestrator decisions RR-1373 (MORNING-DECISIONS.md, 2026-12-24; not operator rulings) and the lane grounder rulings G-R1-FOLD and
G-R1-FILES, G-R1-CARDS, G-R1-ESC and G-R1-SHELL58 (lane grounders/). Every finding is folded on this card (RR-1221, RR-0693). One outcome line per finding; the fix commit and a path it touches.

review#1 fixed:6dc6a220b scripts/analysis/report-compare.mjs
review#2 fixed:6dc6a220b scripts/analysis/report-compare.mjs
review#3 fixed:a9184f7f3 mobile/src/components/surfaces/ReportPageHost.tsx
review#4 fixed:a9184f7f3 mobile/app/(app)/parcel-tool/[parcelId].tsx
review#5 fixed:6dc6a220b scripts/analysis/report-compare.mjs
review#6 fixed:6dc6a220b tests/e2e/report-compare.measure.ts
review#7 fixed:0ccc6b92a mobile/src/components/surfaces/ReportPageHost.tsx
review#8 fixed:a9184f7f3 mobile/__tests__/reportShell.behaviour.test.tsx
review#9 fixed:a9184f7f3 mobile/__tests__/reportShell.behaviour.test.tsx
review#10 fixed:a9184f7f3 mobile/__tests__/reportScreen.mount.behaviour.test.tsx
review#11 fixed:796321b55 docs/reports/red-evidence/MF-153/m2-compare-shell.txt
review#12 fixed:796321b55 docs/reports/red-evidence/MF-153/m2-compare-shell.txt
review#13 fixed:15b096cf6 docs/reports/red-evidence/MF-153/schema-strict.txt
review#14 fixed:15b096cf6 docs/reports/red-evidence/MF-153/c4-red.txt
review#15 wontfix:"the settings sheet's More preferences line is not drawn by the operator's ruling RR-1367 (MORNING-DECISIONS.md:7433, read with the orchestrator's recommendation he accepted); the line is the mock's sample text"
review#16 fixed:6dc6a220b scripts/analysis/report-compare.mjs
review#17 fixed:15b096cf6 scripts/surfaces/_schema/census/contracts.json
review#18 fixed:15b096cf6 src/tests/surfaces/report-units.logic.test.ts
review#19 fixed:15b096cf6 docs/reports/red-evidence/MF-153/c11-red.txt
review#20 fixed:15b096cf6 docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
review#21 fixed:a9184f7f3 mobile/src/components/surfaces/ReportBinding.tsx
review#2 fixed:2e1106c40 scripts/analysis/report-compare.mjs
review#16 fixed:47c4132d6 scripts/analysis/report-compare.mjs
review#12 fixed:992356539 scripts/analysis/report-compare.mjs

Notes (not outcome lines):
- The last three outcome lines are each finding's last line (the close reads the last): review#2 refined by 2e1106c40 (G-R1-HEART360, the two heart rulings bound the centre shift); review#16 and review#12 at the newest commit holding their part of report-compare.mjs.
- On review#7: Escape is built where key events arrive (web), the mock's chain M:7042: the cost note, else the settings sheet; an open detail sheet ignores it; the panel step is task-578's (G-R1-ESC; T-W4c first at 4157dfa63; the Back test with a detail sheet open, T-U2b, a9184f7f3).
- On review#11 and #12: the M2 record names task-575 as the card that closes the text-growth rows and the not-found title cut, RR-1373 item 4 named as an orchestrator decision pending the operator (796321b55); the narrow tool rows cite it (6dc6a220b, wording 992356539); the task-575 note (1ba3f6340).
- On review#15 (LOW): wontfix with the reason on its line; no decision record is made (coordinator 2026-12-24).
- The fix of review#6 also touches scripts/analysis/report-compare.mjs (SHELL_PRESS, shellPairs); review#17 also the emitted descriptor and the two registry reports.
