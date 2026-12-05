# Fold check: task-132 plan review, round 2
Checked by: Quill-Check-S4
Lane: mcreport132

Re-check of reality-check#4 at HEAD 648659925: the new triage quote "so the lane takes it from task-130's folded fixture at C2" is on exactly one card line (592). Both quoted task-130 texts, "The suite house has no A0175 pitched line" and "suite 83.9545", are each on exactly one line of the task-130 card. No "task-130 card:2NN" line cites remain: lines 592, 594 and 807 now cite by sentence or row text. That answers the finding.

All 45 CONFIRMED ids have a folded triage line, and each quote sits on exactly one card line (grep -cF = 1).

plan-compliance-inc-3#5 OK 654 C0 prereg names rules and expected_moves
plan-compliance-mobile-90#1 OK 378 base rows show on every arm; roof-paired only
plan-compliance-mobile-90#3 OK 607 per-arm summary title equals built title assertion
plan-compliance-mobile-90#4 OK 618 44px class asserted beside existing :295 check
plan-compliance-mobile-99-p1#3 OK 177 RR-0797 named a Reading; B9.22 unowned until sweep
plan-compliance-mobile-99-p1#4 OK 654 prereg keyed MF-119, rules and expected_moves
plan-compliance-mobile-99-p2#1 OK 654 rules sit next to expected moves in prereg
plan-compliance-mobile-99-p2#2 OK 644 :328 token dropped; panel list, no line cite
plan-compliance-mobile-99-p2#3 OK 642 EIGHT pin :381-396 stays; titles one whole part
plan-compliance-mobile-99-p2#6 OK 619 suite box part roles pinned against size box
plan-compliance-ms-3#4 OK 597 R6b binds o4 to houseplex row; fixture :312 verified
plan-compliance-ms-3#5 OK 627 INV token removed; relabelled C-3 population check
plan-compliance-plan-protocol#3 OK 708 rows labelled GUESS, basis task-503 MEASURED figure
plan-engineering-eng-all#2 OK 618 ui test asserts min-h-11 on o4 unit button
plan-engineering-eng-all#4 OK 571 states 12.12 does not reach a lookup
plan-engineering-eng-all#5 OK 644 golden props pin unit tile onPress and 44px pill
plan-error-paths#1 OK 402 planted two-true title fixture proven red
plan-error-paths#4 OK 570 null flags case; project.ts:47 verified
integration#1 OK 518 common #B9.6 and #B9.8 deleted; stale-fill covers common
integration#2 OK 519 common unit.sub edited; own fills for o3/o4 (line 523 area)
integration#3 OK 606 :603 and :635 flags {} verified; re-pinned
integration#4 OK 487 Tile explicit panel and route; Toggles on Files line; ui click test 621
integration#5 OK 494 unit opener marks unit.button; T1 totality proves it
integration#6 OK 512 set declared above :114; :114 and :142 verified
integration#7 OK 826 task-503 line: pin 26 if first, 25 if after
integration#8 OK 380 goldens move via FP_FILES; report-checks.mjs:22 verified
integration#9 OK 610 :128-129 pin cite corrected, evaluated joins
integration#12 OK 826 trap 1 covers :775, :776, :129 both arms
integration#13 OK 287 task-374 card names ReportPage.tsx; UNVERIFIED replaced
reality-check#1 OK 430 (estimated) part on o3 and o4; o1/o2 on task-503
reality-check#3 OK 584 A0067 has no walls-rear row (grep 0); planted values
reality-check#4 OK 592 cites task-130 by sentence and row text, texts verified unique
reality-check#5 OK 347 reduce at evaluate-l3.mjs:181-182, :183 fail return verified
reality-check#6 OK 580 rows that go red named; planted differing lot at 581
reality-check#7 OK 381 kept o2 frame items listed knowingly; Spec 126 note
reality-check#9 OK 453 o3 only scope; o1/o2 answer text on task-503
reality-check#10 OK 521 extension of RR-0777 c marked pending; "c) no" quoted; line 189 agrees
reality-check#11 OK 319 ladder cited RR-0799 plus card lines, not spec rule
reality-check#12 OK 389 itemised: +57 -12 = +45; 79 to 124 verified
regression#1 OK 601 B9.6 and B9.7 stay in BRIEF_IDS via owed; line 482 names both
regression#2 OK 517 fill replaces part of any kind by role; :75-76 verified
regression#3 OK 542 2.7 lists storeys_max, units_flat, Bedrooms, Basement, basis row
regression#5 OK 749 INV-4 and INV-6 named line on task-130; RR-0794 not cited
regression#6 OK 189 extension of RR-0777 c, pending the operator
regression#7 OK 629 :264 (c) exact list re-pinned, dated note RR-0802; test line verified

Binding notes: all ten round 2 notes (Birch-Rule-D8) are on the card in Notes (lines 966-976), and no plan text contradicts them. Note 9 matches the part counts (o3 124 at line 389, o4 129 at line 456).

Advisories:
- LOW: core.ts:612 (cited with :586 at card line 606 as a summary throw site) is a placement line, not a throw. :586 is the real throw. Consider citing :586 alone.

Verdict: PASS
Plan: task-132 sha256:69d82ffd2696
