# REPORT — lane mcshell565 (task-565, MF-153, ADOPT.SHELL), 2026-12-23/24

Status line (Spec 137 rule 3): mcshell565 lane · C1 to C11 built, station PASS on 57bdd578f, M2 run, acceptance #27 met · review next (single form) · not folded.
Branch wf2/mcshell565 (launch head da121ca74^). Plan PLAN-565-v3 built whole (RR-1221, RR-1238); nothing cut.

## What the operator will see on the phone (once folded and pushed)
- The report opens in the mock's frame: the top bar with the round back, the address pill and the lot heart; the picture card under the chips with
  the MaxBLD wordmark at its foot; the white bubble over the card with the figures, the roll and the i that opens "The cost is an estimate."
  Mock setting: report-phone-v34.html?report&hint=0&ld=0&at=option-1.
- The gear opens the settings sheet with the title and Units only (RR-1367 item 2). Mock: tap the gear.
- The heart tracks the lot: a "Tracked" toast with Undo; untrack has no Undo, as the mock (RR-1367 item 3). Mock: tap the heart.
- The column cap is gone: the page fills the phone width (no 430 px column); the tablet caps at the mock's column.
- Not found and error: one centred column under the bar: the glyph, the heading, the note, and the button right under them (200 wide, ink edge).
  The bar keeps the back, the address and the lot heart there, as the mock; the heading and the note stay on one line, cut with "..." at large text.
  Mock: ?report&stt=nf and ?report&stt=err.

## Commits (wf2/mcshell565)
- da121ca74 commit 0 (prereg, panel record, lane records); 7cc85a103, c9b549383, 97e072b8b, f717f1887, 9935f1734 Files-line widenings (grounder rulings)
- 8ee72ee72 C1 sizing; 8f695e574 C2 card, wordmark, state screens, column cap; 2898dc39c C3 top bar, heart, toast; 3ca8fdc93 C4 gear and settings, units
- 3ff9c12fe C5 the top bubble, roll and cost note; ab57670b6, 18b840396 size stop and its ruling (RR-1369)
- f94bbca2b C6 the comparison harness and the shell set; 766fbcf1c C7 first shell findings (i at 48, wordmark tail, Retry 48)
- 04f62da0d lane NEXT.md; 5ca12b297 station run 1 test re-pins (G-STATION-1)
- cc6a9a7f6 C8 state screens as the mock's column, harness slot, two tool rows (G-M2-SHELL-REMAINDER); c539dfbbf size ruling RR-1371
- 10e853042 C9 the state screens keep the lot heart (G-C9-HEART), the mock's pill padding, one-line heading and note; harness: the column container, button labels by text
- d3854935d C10 harness: an app cut carries the paired mock cut; three ruled differences (G-C9-NF-REMAINDER), RULED_DIFF sets
- 57bdd578f C11 the heart keeps the mock's -14 margin (C9's -16 overlapped the gear by 1 px); size note RR-1372

## Station: 5 runs
- Run 1 on 04f62da0d: FAIL (suite): two web tests read the phone binding: report-failure's alias mocks missed C5's buildFrame value import;
  report-favourite pinned the old reportProps signature (C2) and the old heart call (C3). Test-only fix 5ca12b297 (G-STATION-1).
- Run 2 on 5ca12b297: PASS. Run 3 on c539dfbbf (after C8): PASS. Run 4 on d3854935d (C10): PASS. Run 5 on 57bdd578f (C11): PASS (STATION.pass).
## Size (review diff): 450,673 after C6; 464,137 after C7; 468,422 after the station fix; 483,156 after C8 (stop 480,000, RR-1369):
  stop raised to 500,000 by RR-1371, evidence kept whole; 486,675 with the M2 evidence; 493,273 after C9; 500,350 after C10 (over 500,000):
  stop 520,000 by RR-1372 (acceptance #27 met on this card); 501,184 after C11; the final figure is in the review-input commit.
## Tests: phone 91 suites, 1791 tests green after C11 (1788 after C8); both typechecks clean; no-maths scan []; G5: report-schema current, RS-13 WARN (12),
  dry-report lines identical to C0: o1-o4 ready yes, RS-13 empty none, RS-15 stale; o5, o8 ready no, RS-13 empty bylaw_specs, above, side;
  o6 ready no, RS-13 empty concepts, bylaw_specs, above, side; all RS-15 stub.

## M2 comparison (docs/reports/red-evidence/MF-153/m2-compare-shell.txt), at 57bdd578f
- Shell 210 jobs, lots 1320 jobs, all passed. Shell open by option o1 16, o2 16, o3 56, o4 16, o7 26 (at C8 44, 44, 84, 44, 54); nf and err 0.
- Acceptance #27 "group other 0 at nf": MET in set lots at every drawn option; 18 rows per option are ruled differences citing their rule in the
  tool: the state buttons' label at text 100 (the mock's own font:inherit trap draws 400; RR-1191 (9) precedent), and the label and bar address
  growth at text 130 to 200 (G-M2-SHELL-REMAINDER item 2, the open text-growth question).
- Ruled differences otherwise: cost note and settings (RR-1367); bar heart 48 (T-B6); gear on state screens (plan-level deviation); bubble growth
  at text 130-200 (open question for the operator); wordmark at 768 text 200 (rule 2).
- Ruled open: card and wordmark at 360 to task-575 #26; o3 and o7 card heights to task-578 #26 (both rows on those cards, board 219a33bba).
- Newly visible, outside #27: report-title cut 12 px at text 130 on the not-found screen at 390 (6 layouts per option): the address ellipsizes in
  the pill now that the heart draws there; the mock wraps it in two lines capped at x1.15 (M:1936); the same class as the checked.skip ruling.

## Open questions for the operator (logged by the orchestrator)
- The bubble at large text sizes grows with the phone's text size (now); cap it at the mock's size instead?
- The error and not-found screens follow mock v34 (button under the note), replacing RR-0517's button at the bottom.

## UNVERIFIED / OWED
- Nothing seen on a device. The bubble's real-phone text scaling path. A cut at text 200 adding a line is not measured.
- A 360x780 model-bottom row if task-575 slips (now task-575 #26).
- Plan hash re-grounding after the Files-line widenings: owed to the orchestrator via the close tool's route.

## Output review round 1 (GROUNDER.md, Reviewer-M7: 21 findings, 14 MED, 6 LOW, 1 NIT): all folded on this card (RR-1373, orchestrator decisions)
- Saved: dc71322ce GROUNDER.md (byte for byte). Folds, tests first with red shown:
  a9184f7f3 fold A (app: the toast on miss/error, the tracked-list error read, radios; T-N2b, T-U2b, T-U1b, T-W2c, T-W1c, T-W5b, mount tests);
  6dc6a220b fold B (tool: fails lists, failedMeasuresOf, SHELL_PRESS, 58 shell layouts); 6890786c4 Files line (G-R1-FILES);
  15b096cf6 fold C (spec 135 row, census tracked-remove sharing, units PHONE list, evidence); f0784df14 TRIAGE.
- Station run 6 on f0784df14: PASS.
- review#11, #12 (RR-1373 is an orchestrator decision): 1ba3f6340 task-575 note (note lines only; merges clean with the board at 219a33bba and
  1239aea85); 992356539 the RR-1373 tool rows name an orchestrator decision; 796321b55 the M2 record names task-575 and the tool rows.
- review#7: 4157dfa63 T-W4c red, 0ccc6b92a Escape where key events arrive (web; G-R1-ESC): the cost note, else the settings sheet; ignored
  with a detail sheet open; the panel step is task-578's. Non-test lines +20/-4.
- review#15 (LOW): wontfix with its reason (no decision record; the task form is refused for a MED BUG, check-lane-close.mjs:245, :295).
- The 58-layout shell run showed rows the narrowed entries and new layouts open; G-R1-SHELL58 and addenda: 47c4132d6 (heart ruled open to
  task-578 #27 at text 100 on pages, the options button fills the pill; heart box rows at 360 and the 768 nf/err rows, RR-1373 item 4 addendum 3;
  text 200 at 360, the mock frame scrolls 11 px under its 512-wide note, lane probe; card and wordmark at the l height ruled open to
  task-575 #27; the harness scales px letter-spacing with the imitated text size, as Android). 2e1106c40 the two heart rulings bound the centre
  shift (G-R1-HEART360: 4 px at 360, 160 px at 768); an offline recompute over the 47c4132d6 run's tables (not a re-measurement; the app and the measurements did not change): 24 + 30 rows, max 3 and 158.66 px, none over.
- Station run 7 on a5c13fc17: PASS (superseded). Station run 8 on 2e1106c40: PASS (STATION.pass, 855a525ca).
- Comparison open counts before / after the fold: shell (C11, 42 layouts) o1 16, o2 16, o3 56, o4 16, o7 26 -> (58 layouts) 16, 16, 80, 16, 40;
  every open row is card or wordmark (task-575 #26 at 360; task-578 #26 for o3 and o7); nf and err 0. Lots: open -6 per option (the not-found
  title cut ruled); acceptance #27 met (other at nf 0 open of 576-600 per option).
- Phone tests: 91 suites, 1804 tests green after the Escape fix; phone tsc clean. Size (review diff): 556,541 before 2e1106c40; 558,464 at 855a525ca (stop 600,000, RR-1373 item 6 amended).
- Nothing settled for less than an acceptance line. UNVERIFIED added: the wordmark letter-spacing on iOS (RN iOS does not scale it, up to
  2.34 px at text 200); Escape on a device keyboard (web only is built and tested).
- Totals: station runs 8 (1 FAIL, run 1; 7 PASS); review rounds 1 (single form, GROUNDER.md); FIX-CHECK.md v4 (Fix-Checker-Q4, 26 Fixed lines).
- UNVERIFIED (whole card): nothing seen on a device; the bubble's real-phone text scaling path; a cut at text 200 adding a line is not measured;
  the wordmark letter-spacing on iOS (RN iOS does not scale it, up to 2.34 px at text 200); Escape on a device keyboard (web only built and tested).
