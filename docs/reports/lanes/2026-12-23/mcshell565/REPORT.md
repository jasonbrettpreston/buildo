# REPORT — lane mcshell565 (task-565, MF-153, ADOPT.SHELL), 2026-12-23/24

Status line (Spec 137 rule 3): mcshell565 lane · C1 to C8 built, station PASS on c539dfbbf, M2 run · review next (single form) · not folded.
Branch wf2/mcshell565 (launch head da121ca74^). Plan PLAN-565-v3 built whole (RR-1221, RR-1238); nothing cut.

## What the operator will see on the phone (once folded and pushed)
- The report opens in the mock's frame: the top bar with the round back, the address pill and the lot heart; the picture card under the chips with
  the MaxBLD wordmark at its foot; the white bubble over the card with the figures, the roll and the i that opens "The cost is an estimate."
  Mock setting: report-phone-v34.html?report&hint=0&ld=0&at=option-1.
- The gear opens the settings sheet with the title and Units only (RR-1367 item 2). Mock: tap the gear.
- The heart tracks the lot: a "Tracked" toast with Undo; untrack has no Undo, as the mock (RR-1367 item 3). Mock: tap the heart.
- The column cap is gone: the page fills the phone width (no 430 px column); the tablet caps at the mock's column.
- Not found and error: one centred column under the bar: the glyph, the heading, the note, and the button right under them (200 wide, ink edge).
  Mock: ?report&stt=nf and ?report&stt=err.

## Commits (wf2/mcshell565)
- da121ca74 commit 0 (prereg, panel record, lane records); 7cc85a103, c9b549383, 97e072b8b, f717f1887, 9935f1734 Files-line widenings (grounder rulings)
- 8ee72ee72 C1 sizing; 8f695e574 C2 card, wordmark, state screens, column cap; 2898dc39c C3 top bar, heart, toast; 3ca8fdc93 C4 gear and settings, units
- 3ff9c12fe C5 the top bubble, roll and cost note; ab57670b6, 18b840396 size stop and its ruling (RR-1369)
- f94bbca2b C6 the comparison harness and the shell set; 766fbcf1c C7 first shell findings (i at 48, wordmark tail, Retry 48)
- 04f62da0d lane NEXT.md; 5ca12b297 station run 1 test re-pins (G-STATION-1)
- cc6a9a7f6 C8 state screens as the mock's column, harness slot, two tool rows (G-M2-SHELL-REMAINDER); c539dfbbf size ruling RR-1371

## Station: 3 runs
- Run 1 on 04f62da0d: FAIL (suite): two web tests read the phone binding: report-failure's alias mocks missed C5's buildFrame value import;
  report-favourite pinned the old reportProps signature (C2) and the old heart call (C3). Test-only fix 5ca12b297 (G-STATION-1).
- Run 2 on 5ca12b297: PASS. Run 3 on c539dfbbf (after C8): PASS (STATION.pass).
## Size (review diff): 450,673 after C6; 464,137 after C7; 468,422 after the station fix; 483,156 after C8 (stop 480,000, RR-1369):
  stop raised to 500,000 by RR-1371, evidence kept whole. With the M2 evidence about 486,000.
## Tests: phone 91 suites, 1788 tests green after C8; both typechecks clean; no-maths scan []; G5: report-schema current, RS-13 WARN (12),
  dry-report lines identical to C0: o1-o4 ready yes, RS-13 empty none, RS-15 stale; o5, o8 ready no, RS-13 empty bylaw_specs, above, side;
  o6 ready no, RS-13 empty concepts, bylaw_specs, above, side; all RS-15 stub.

## M2 comparison (docs/reports/red-evidence/MF-153/m2-compare-shell.txt)
- Shell 210 jobs, lots 1320 jobs, all passed. Shell open by option o1 44, o2 44, o3 84, o4 44, o7 54 (at C7 98, 98, 126, 114, 74).
- Green: topbar, gear, toast, bubble at text 100, card and wordmark at 390, the hit rows of back, heart, gear, i, Undo, Back to search, Retry;
  report-back green in every option.
- Ruled differences: cost note and settings (RR-1367); bar heart 48 (T-B6); gear on state screens (plan-level deviation); bubble growth at text
  130-200 (open question for the operator); wordmark at 768 text 200 (rule 2); two pairing differences (buttons, checked.skip).
- Ruled open: card and wordmark at 360 to task-575 #25 (no 780-high row in the temporary table); o3 and o7 card heights to task-578 #25 (shown option).
- RED, owed to a follow-up card: the state screens at 768 sit 24 px off centre; the state heading and note wrap at text 130+ where the mock ellipsizes.
- Acceptance #27 "other 0 at nf": NOT MET (36 rows per option at 390, causes above).

## Open questions for the operator (logged by the orchestrator)
- The bubble at large text sizes grows with the phone's text size (now); cap it at the mock's size instead?
- The error and not-found screens follow mock v34 (button under the note), replacing RR-0517's button at the bottom.

## UNVERIFIED / OWED
- Nothing seen on a device. The bubble's real-phone text scaling path. A cut at text 200 adding a line is not measured.
- The two RED rows and acceptance #27; a 360x780 model-bottom row if task-575 slips.
- Plan hash re-grounding after the Files-line widenings: owed to the orchestrator via the close tool's route.
