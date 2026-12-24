# NEXT: lane mcnav578 (task-578, MF-165, ADOPT.NAV)

Status line (Spec 137 rule 3): mcnav578 lane · P0 to P6 landed; P7, P8 and the close next.

## Checklist stages carried from the plan
- A1 size: 349,750 bytes net of the Design ruling F1 moves, stop 350,000; per part P0 11,000, P1 41,500, P2 12,200, P3 32,800, P4 46,750, P5 50,500, P6 16,200, P7 46,300, P8 55,200, close 300, unallocated 37,000. If P5 passes its figure: the lastChip memory and the ad-absent test move to task-566 and task-579 through a grounder.
- A2 files and readers: the Files line of the card Description plus the readers list of the plan.
- A3 ids: MF-165 and round-308 owned in ~/Buildo-scratch/ids; no FE id (dated notes on FE-45 and FE-41 at C1).
- A4 open choices E1 to E16, each with its undo. B tests first; C comparison per part then P8; D failure paths; E traps 1 to 18; F phone card.

## Size (RR-1397, Size-Grounder-V4; /Users/brettpreston_macmini/Buildo-scratch/mcfrontend/card578/SIZE-GROUNDER-V4.txt)
- Dated note 2026-12-24 (lane mcnav578, Size-Grounder-V4 under RR-1238, RR-1311 and mcadopt-standard E2; orchestrator decision, not a ruling; reversible): measured review diff after P4 is 180,948 bytes against the cumulative budget 144,250 (P4 alone 81,571 against 46,750). Re-priced: expected about 394,000, high about 468,000, stop 470,000, from the parts P5 to close. Nothing is cut (RR-1221) and no card is split after its plan (RR-1238); the F1 moves stay held and are named in the Size-Grounder-V4 file. Per-part check at every boundary; any reading over 420,000 before the close goes to a grounder. Undo: restore stop 350,000 and let the lane stop and report at it.
- Stop 470,000. Measure at every boundary (check-lane-close --review-diff task-578 | wc -c), part bytes and cumulative here and in a card note. Stop for a grounder if cumulative passes P5 256,000; P6 280,000; P7 362,000; P8 452,000; close 468,000; or a part passes 1.3 x expected (P5 62,000, P6 18,000, P7 64,000, P8 58,000, close 11,000); or any reading passes 420,000 before the close.
- Red evidence kept short; no trim of existing evidence without a grounder.

## Station learnings
- S9 P5 scanner read (2026-12-24, by eye against the rules): report-no-maths: the P5 lines in SurfaceRenderer, ReportBinding and ReportPageHost use no arithmetic or compound operator, no banned identifier or method, and no numeric literal other than 0 (comparisons > 0 only; all maths in useReportShell and reportSizing, which it does not scan); option-literal-scan: no quoted o1-o13 or ad_oN in mobile/src (option ids come from the rail list and the view); report-mobile props rule: the rail nodes carry booleans, action objects, refs and non-display keys (testID, key, className, accessibilityRole, accessibilityState, role, accessibilityLiveRegion, style); the Icon size and color come from REPORT_RAIL_ICON, the same form as the P4 Lock (BACK.size), and the rail tree is not in the page goldens. report-colours (MAP + 3) runs at the station.
- S8 no station before the card is finished (RR-1379 L1); single-file src runs are refused (lane-guard B6), so at each part read the scanners' own rules (report-no-maths banned operators, idents, numbers 0/1 only; option-literal-scan quoted o1-o13 / ad_oN; report-mobile props rule) against the changed scanned files and record it here; check SUITE.lock before the station (task-586 shares it), never remove it.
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

- P4 a95cf1e79: the three-copy category loop (categoryLoopProps, useChipLoop, loop maths in reportSizing, SurfaceRenderer onScroll/onLayout and scrollEventThrottle, SHOW_CATEGORY_COUNTS, the SvgXml mask), railFit.ts and rail-fit.mock.json from the lane capture, report-rail.property, the guard table. 180,948 / 144,250 (P4 alone 81,571 = 180,948 less 99,377, against 46,750; railFit.ts, its fixture and the property test are 11,717 bytes; the rest of the overrun is the guard-table rewrites).

- P5 49c53b61a: the New Build rail (railModelOf, useRail with lastChip, 380 ms centring, cut-chip target and 24 px fades, railProps, the lock note 2,600/260 ms, open_rail and rail_lock, railTopOf, RAIL_H, RAIL_H2, RAIL_GAP, three amber tokens, colour count 46). 225,643 cumulative, under the P5 check 256,000; P5 alone 44,695 (225,643 less 180,948), under 62,000. Phone suites 467 passed; mobile typecheck clean.
- P6 69eb0cd47: the Rental Build rail (6 units Coming soon and never on by RAIL_SOON_WHEN_HIDDEN, RR-1382, E5; Flat roof at o3 pressed-soon on flat, soon elsewhere; the press guard). 231,039 cumulative, under the P6 check 280,000; P6 alone 5,396, under 18,000. Scanner read: the P6 host line adds one import and one argument (no operator, number or quoted oN); the oN ids in the new comment sit in reportPage.ts comments only, not quoted strings. Phone suites 470 passed.

## Deviations recorded on the card
- options.hint removal moves from P2 to P7 with its user.
- reportPage.behaviour T14 select half retargeted in P3 (the press changed there).
- the o9 not_evaluated target case is left to P7.
- P6: pitched A and pitched B are the pitched o3 lot at lane 0 and lane 1; RR-1382 is carried as RAIL_SOON_WHEN_HIDDEN (one entry, rent: six) so the rear chip keeps RR-1356 item 1.
- P5: the rail sits in flow under the card box (marginTop RAIL_GAP), so its top equals railTopOf; the animated top move stays task-585's. The unknown stored roof form (scene roof null) draws chips whose on-state differs across the candidate states as soon and off (lane design; no rule names this case).
- P4: the rail-fit capture is the lane's own capture/rail-fit-capture.mjs (Sonnet-RailFit-G578); railFit.ts, its fixture and the monotone property landed in P4; T-U2 retargeted to the settings sheet alone (T-U2b holds the lot-size order); motionOf gains loopMs (T-S6 re-pinned).

## Left
- P7 one-option page (with the F1 ad-absent test, RR-1397), carrying the options.hint removal (with its re-pins) and the o9 not_evaluated target case.
- P8 comparison, C0 to C5, station before the output review, review inputs, the one separate reviewer, GROUNDER.md, TRIAGE.md, close.

## Grounder rulings this sitting (Grounder: Sonnet-Gate-Panel-G578, 2026-12-24)
- Panel record: keep docs/reports/panels/MF-165.json as committed at P0 and finalise it once, at C5; trap 11 reads as the final content and verdict written once, at C5 (panel.mjs:12-14 needs the record in the commit's own tree from the first surface commit; plan P0 line; precedent da121ca74).
- Gate ref move: the gate may be run with --allow-ref-move for the lane's own commits (dba49d228 to the lane head) and the board move dba49d228 to 0bf4da1ea; reason: "that is the orchestrator's records work; no file on task-578's Files line and no task-578 card text was touched by it." Standing rules 2-3 (BRIEF.md:131-132) are not breached by own-branch commits or another writer's board commits; any other ref move still fails the gate.
