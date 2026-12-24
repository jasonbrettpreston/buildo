# TRIAGE — task-565 (MF-153) output review round 1, GROUNDER.md (Reviewer-M7, 21 findings)
Outcomes per the orchestrator decisions RR-1373 (MORNING-DECISIONS.md, 2026-12-24; not operator rulings) and the lane grounder rulings G-R1-FOLD and
G-R1-FILES (lane grounders/). Every finding is folded on this card (RR-1221, RR-0693). One outcome line per finding; the fix commit and a path it touches.

review#1 fixed:6dc6a220b scripts/analysis/report-compare.mjs
review#2 fixed:6dc6a220b scripts/analysis/report-compare.mjs
review#3 fixed:a9184f7f3 mobile/src/components/surfaces/ReportPageHost.tsx
review#4 fixed:a9184f7f3 mobile/app/(app)/parcel-tool/[parcelId].tsx
review#5 fixed:6dc6a220b scripts/analysis/report-compare.mjs
review#6 fixed:6dc6a220b tests/e2e/report-compare.measure.ts
review#7 ruling:RR-1373
review#8 fixed:a9184f7f3 mobile/__tests__/reportShell.behaviour.test.tsx
review#9 fixed:a9184f7f3 mobile/__tests__/reportShell.behaviour.test.tsx
review#10 fixed:a9184f7f3 mobile/__tests__/reportScreen.mount.behaviour.test.tsx
review#11 ruling:RR-1373
review#12 ruling:RR-1373
review#13 fixed:15b096cf6 docs/reports/red-evidence/MF-153/schema-strict.txt
review#14 fixed:15b096cf6 docs/reports/red-evidence/MF-153/c4-red.txt
review#15 ruling:RR-1367
review#16 fixed:6dc6a220b scripts/analysis/report-compare.mjs
review#17 fixed:15b096cf6 scripts/surfaces/_schema/census/contracts.json
review#18 fixed:15b096cf6 src/tests/surfaces/report-units.logic.test.ts
review#19 fixed:15b096cf6 docs/reports/red-evidence/MF-153/c11-red.txt
review#20 fixed:15b096cf6 docs/specs/02-web-admin/135_mcfrontend_decisions_register.md
review#21 fixed:a9184f7f3 mobile/src/components/surfaces/ReportBinding.tsx

Notes (not outcome lines):
- On review#7: RR-1373 item 2 records Escape as the web's key, not built on the phone (Android Back runs the same chain); the Back test with a detail sheet open is added (T-U2b, a9184f7f3).
- On review#11 and #12: RR-1373 item 4, stays as built pending the operator; each row carries a narrow tool row citing RR-1373 (6dc6a220b); a cap goes on task-575.
- On review#15: RR-1367 item 1 (operator ruling): the More preferences line is not drawn.
- The fix of review#6 also touches scripts/analysis/report-compare.mjs (SHELL_PRESS, shellPairs); review#17 also the emitted descriptor and the two registry reports.
