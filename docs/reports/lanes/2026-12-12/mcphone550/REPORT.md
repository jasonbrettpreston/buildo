# mcphone550 REPORT (task-550, MF-137; light path) - stopped for the output review

Status line (Spec 137 rule 3): mcphone550 lane · McApp card: the phone loading animation matches the approved Mock 10, with the small logo before the cover title and before the report name in the ready line (light path, RR-1102, RR-1132)

## Commits (branch wf2/mcphone550, worktree /Users/brettpreston_macmini/Buildo-wt-mcphone550)
- fc47b844e records: prereg-MF-137-1.json (round 276, FE-05 + FE-31, totals taken by tools/records.mjs from prereg-MF-135-1.json, commit fc47b844e), docs/reports/panels/MF-137.json (plan: "Path: light, no plan review (Spec 137 7.1)"), context-r1.md, task note quoting RR-1090, RR-1102, RR-1104, RR-1132.
- a61079ff5 the work: BUILD_STAGE_LAYOUT, BUILD_STAGE, buildFrame, BuildAnimation, ReportBinding (animated ready line only), ReportPageHost (derived.mark), tests, red-green evidence.
- acb16a716 fix after STATION FAIL: numberOfLines={2} in the binding moved to data (BUILD_STAGE.label.titleLines).
- 8d820ef12 review inputs: docs/reports/lanes/2026-12-12/mcphone550/in-out-single.txt (98,412 chars) and TASK.

## Red / green
- Phone red (final tests, HEAD code): 18 failed, 78 passed: red-final.out (first red red.out). Root red: refused commit, report-colours "expected 6 to be 7": red-root.out.
- Phone green: green.out 96 passed; after the fix green-fix.out 96 passed. Summary committed: docs/reports/red-evidence/MF-137/red-green.txt.
- Station: FAIL on a61079ff5 (report-no-maths, mcfront-proof canary b), PASS on acb16a716: ~/Buildo-scratch/push-station/pass/acb16a716c93a0a02a8b726492c6ff52f7803b90.pass. Property test (src/tests/property) green in the suite, not edited.

## Departures, values left unset, unverified
- By-law card: the card's own "absolute bottom-[18px]" dropped (inside the wrapper at bottom-[18px] it would sit 36 pt up, not the mock's 18).
- New key labelMove (gap-[1px]) holds the text's swap move so the bubble stays (mock :121).
- loadMark = '' (no literal in card or plan); readyMark h-[16px] w-[16px] mr-[4.8px] (1 em / .3 em of the 16 pt ready line, as the card says); no vertical drop there (not given).
- roomOf subtracts the gap 16 only; the mock also subtracts the root's 4 pt top padding.
- AC #3 UNVERIFIED and likely failing at 390: with task-510's arithmetic slots (UNVERIFIED) the list card bottom is 749 vs slot 727 at 390x844, 730.6 vs 695 at 375x812, 703.6 vs 560 at 375x667. The ready line shows only after the story, so the overlap is with the shelf, not the ready line. Stage base stays 440 (Q9 needs a ruling).
- AC #6 (operator's phone look) owed.

## Review and close (2026-12-13)
- 54dd0c657 GROUNDER.md (Sonnet-Reviewer-550-Out) saved unedited by save-report (6395 bytes, byte-identical): 5 CONFIRMED (review#1 HIGH, review#2-4 LOW, review#5 NIT), 5 dropped (five of the six departures ruled acceptable).
- eae4ac586 STATION.pass of acb16a716 copied, TRIAGE.md, decision-370 (RR-1135, operator verbatim "1", MORNING-DECISIONS.md:6178). check-lane-close --outcomes: checked 5 ids (single form).
- Outcomes: review#1 ruling:RR-1135 (lands as built; acceptance item 3 closes as not met; a fit card follows if the phone look shows the checklist still cut off); review#2, #3, #4, #5 piled. No code or test change after the review round.
- Card: BUILT; AC #1, #2, #4, #5 checked; AC #3 not met by RR-1135; AC #6 (the operator's phone look) open.
