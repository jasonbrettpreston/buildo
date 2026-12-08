# REPORT lane mcreport519 (task-519, MF-122), 2026-12-08

STATUS: ready (BUILT; the fold is the orchestrator's)

The neighbours project strip on the report page, Options 1 to 4: Most recent, Swipe on touch or Scroll on a pointer with a chevron, and one sideways row of project cards (address, Approved or Refused with month and year, the City description, one line per stored variance item labelled allowed or asked by the item's own decision in both units, the permit floor area when linked; no cost, no link), at most nearby_coa_cards_max, from the rows the answer counts. Option 2 draws its own strip (B16 retired). No card, or an answer reading Not yet available, gives no strip. The landing sample shows four cards on Options 1 to 4.

## Commits
- 36847260e commit 0, prereg-MF-122-1 (round 263)
- 658785c6a the work (server, table, texts, contract, register row FE-67, renderers, capture, landing, goldens, McTest row)
- 23042f5ab station run 1 fixes (phone)
- cca604de1 board merge da66247c8 (the MF-122 queue row)
- e455fc411 McTest row owner MF-122
- d0107b84f station run 2 fixes (no-maths, non-null ceiling, web renderer pin; surface-conformance test joins the Files line by dated note)
- 634abee9f station run 3 fix (the description line count a constant)
- b201f3491 output review round 1 records (five parts, RR-0947)
- 6e5b792d8 round 1 fix (the grounder's four confirmed findings, red first: red-r1.out)
- fa852b89a board merge d7895f848 (the proving merge)
- 493fcb3e5 the Review round 1 line
- c6abfd1f3 output review round 2 records (five parts, RR-0947)
- 058788d4d round 2 grounder file and TRIAGE.md

## Evidence
- STATION PASS on fa852b89a: ~/Buildo-scratch/push-station/pass/fa852b89afd0954b0c6c70902a1d677a124192b6.pass (after it only records changed).
- Red: C1 red1.out (typecheck), C2 red2.out (typecheck, the C1 tests still staged), round 1 fold red-r1.out (three assertion failures); red evidence docs/reports/red-evidence/MF-122/projects-part-lock-red.txt.
- Size ruling RR-0947 ("519 yes"): five parts, nothing exempt; round 1 323,546 characters under a bound of 124,700; round 2 328,156 under 127,000.
- Review: round 1 27 findings, the grounder confirmed 4 (MED 1, LOW 2, NIT 1), all fixed in 6e5b792d8; round 2 22 findings, 6 confirmed (LOW 5, NIT 1), all piled; no CRITICAL, HIGH or MED open.
- Gap table: 119 gaps, 68 with a task, 51 NO TASK, 6 task-132 retirements, 23 not a gap, over 148 rows; TG4 65.

## Left for others
- The fold (backlog-fold.mjs) and the MF-122 queue status line: the orchestrator's.
- AC 9 canaries e and f are the db canaries, not run in a lane (no DB).
- Refusals during the lane (reported at the time): lane-guard B1 (a test file in a heredoc) and B4 (git reset); the permission classifier on an index rewrite and on the phone test run from the session.
