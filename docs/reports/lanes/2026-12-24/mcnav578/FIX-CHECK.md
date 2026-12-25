Grounder: Fix-Checker-R5
Lane: mcnav578

Fixed: review#1 a256982f8 mobile/src/components/surfaces/ReportPageHost.tsx:270 "if (target !== null && target === shell.shownOption) { loop.resync(); return; }"
Fixed: review#1 a256982f8 mobile/src/hooks/useReportShell.ts:246 "const resync = (): void => { if (cat !== null) sync(cat, false); };"
Fixed: review#1 a256982f8 docs/reports/red-evidence/MF-165/p8-red.txt:60 "## Output review round 1, review#1 (2026-12-25; Outcome-Grounder-R1): a press on the shown chip re-syncs the loop, test first"
