# NEXT: lane mcnav578 (task-578, MF-165, ADOPT.NAV)

Status line (Spec 137 rule 3): mcnav578 lane · P0 to P4 landed; P5 to P8 and the close next.

## Checklist stages carried from the plan
- A1 size: 349,750 bytes net of the Design ruling F1 moves, stop 350,000; per part P0 11,000, P1 41,500, P2 12,200, P3 32,800, P4 46,750, P5 50,500, P6 16,200, P7 46,300, P8 55,200, close 300, unallocated 37,000. If P5 passes its figure: the lastChip memory and the ad-absent test move to task-566 and task-579 through a grounder.
- A2 files and readers: the Files line of the card Description plus the readers list of the plan.
- A3 ids: MF-165 and round-308 owned in ~/Buildo-scratch/ids; no FE id (dated notes on FE-45 and FE-41 at C1).
- A4 open choices E1 to E16, each with its undo. B tests first; C comparison per part then P8; D failure paths; E traps 1 to 18; F phone card.

## Station learnings
- S7 P4 src tests not yet run: report-rail.property.test.ts and the report-units PHONE row did not run in the pre-commit related run (it ran system-map and report-colours only); the station runs them.
- S1 before the station: the whole src/tests/property folder, every reader test, report-capture --check, mobile-never-do, report-gallery.logic, both typechecks.
- S2 nothing written or committed while the station runs; one suite at a time; a held SUITE.lock means wait and retry.
- S3 on a station failure: read the fail file, send the cause to a grounder, make the one fix it rules, then the station again.
- S4 node_modules and mobile/node_modules are links to the board worktree install.
- S5 the pre-commit related run covers src/ and scripts/ only: a mobile-only test commit lands, so phone red is shown by npx jest in mobile/ on the test commit (p2-red.txt form); src scanners (report-no-maths, option-literal-scan, report-mobile) run only at the station, so check the four scanned files by eye for arithmetic, numeric literals and quoted oN ids.
- S6 commit subjects need type(NN_spec): the build parts use feat(126_maxbld_surface_standard).

## Done (sha, measured review-diff bytes cumulative against the cumulative budget)
- P0 606eaf776: prereg-MF-165-1.json (round 308), MF-165.json, TASK, NEXT.md, context-r3.md; report-schema --check green. 11,660 / 11,000.
- P1 3d5bbbfd4: rail list in report-page.json, RS-17, slice emit, generators, p1-generators.txt (compare all MATCH), schema-strict.txt. 57,104 / 52,500.
- P2 45622a4d1 (test) and 6ff6983ec: 17 content keys with mock values, NAV_CONTENT_KEYS. 67,893 / 64,700.
- P3 5073e8afb: shown option host state (chosen plus lotKey, chooseOption, openTargetOf, shownPairOf, categoryOfShown); the chip press via chooseOption; T14 retargeted. 99,377 / 97,500.

- P4 a95cf1e79: the three-copy category loop (categoryLoopProps, useChipLoop, loop maths in reportSizing, SurfaceRenderer onScroll/onLayout and scrollEventThrottle, SHOW_CATEGORY_COUNTS, the SvgXml mask), railFit.ts and rail-fit.mock.json from the lane capture, report-rail.property, the guard table. 180,948 / 144,250 (P4 alone about 78,000 against 46,750: railFit, its fixture and the property file came forward from P5 by grounder ruling, plus the guard retargets).

## Deviations recorded on the card
- options.hint removal moves from P2 to P7 with its user.
- reportPage.behaviour T14 select half retargeted in P3 (the press changed there).
- the o9 not_evaluated target case is left to P7.
- P4: the rail-fit capture is the lane's own capture/rail-fit-capture.mjs (Sonnet-RailFit-G578); railFit.ts, its fixture and the monotone property landed in P4; T-U2 retargeted to the settings sheet alone (T-U2b holds the lot-size order); motionOf gains loopMs (T-S6 re-pinned).

## Left
- P4 the loop (three copies, 420 ms shorter way, 140 ms settle by onScroll, Reduce Motion, mask, zero rule B1, SHOW_CATEGORY_COUNTS, SurfaceRenderer onScroll/onLayout and scrollEventThrottle, report-rail.property, 375 test) and the rest of the guard table (delete chipSelected, CATEGORY_CHIP, ui.chip.report, T17; keep T13, T15 and the T14 hint, retargeted).
- P5 New Build rail. FIRST: the size check. Measured 180,948 after P4; P5 to close budgets 168,500 give 349,448 with no slack left (unallocated used up), so get the Design ruling F1 grounder ruling (the lastChip memory and the ad-absent test to task-566 / task-579) before building P5, as the coordinator's point 5 says; do not trim on the lane's own. railFit.ts is already in (P5 reads railFitOf for the rail scroll room). Then P6 Rental Build rail.
- P7 one-option page, carrying the options.hint removal (with its re-pins) and the o9 not_evaluated target case.
- P8 comparison, C0 to C5, station before the output review, review inputs, the one separate reviewer, GROUNDER.md, TRIAGE.md, close.

## Grounder rulings this sitting (Grounder: Sonnet-Gate-Panel-G578, 2026-12-24)
- Panel record: keep docs/reports/panels/MF-165.json as committed at P0 and finalise it once, at C5; trap 11 reads as the final content and verdict written once, at C5 (panel.mjs:12-14 needs the record in the commit's own tree from the first surface commit; plan P0 line; precedent da121ca74).
- Gate ref move: the gate may be run with --allow-ref-move for the lane's own commits (dba49d228 to the lane head) and the board move dba49d228 to 0bf4da1ea; reason: "that is the orchestrator's records work; no file on task-578's Files line and no task-578 card text was touched by it." Standing rules 2-3 (BRIEF.md:131-132) are not breached by own-branch commits or another writer's board commits; any other ref move still fails the gate.
