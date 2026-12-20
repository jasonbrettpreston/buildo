# REPORT mcphone552 (task-552, MF-139), session 1, 2026-12-19

Status: CLOSED at BUILT (acceptance 10 open: the operator look). Nothing uncommitted except the untracked mobile/node_modules link.

## Commits on wf2/mcphone552
- 59350d08b C0 records: prereg-MF-139-1.json (round 279; CoA totals taken by script from prereg-MF-119-1, scripts/make-prereg.cjs in the lane folder), docs/reports/panels/MF-139.json, docs/reports/reviews/task-552/context-r2.md, card note.
- 8c1f799f7 C1 phone tests red (plan 4.6 to 4.8) + docs/reports/red-evidence/MF-139/c1-red.txt.
  - Phone red by a RUN on the held tree: 5 failed / 119 passed (the tiles case and the four fit cases); the re-pointed negative pins and tracked pattern pins pass (green both ways, planted twins).
  - Web red by a refused commit attempt on the HEAD texts: 15 failed / 384 passed. These are exactly the expected red cases of plan section 5.
- ef846c88f C2: six texts plus notes N1 and N2, every writer in order (each --check 0), Spec 135 N3 and N4, Spec 126 N5 and N6, Spec 136 regenerated (only fe.06 +5 and fe.39 +7), web test edits, c2-green.txt.
  - Hook: the four web files 399 passed; the pin route run 81 passed.
  - Whole phone run 85 suites / 1543 passed.
  - STATION PASS on ef846c88f (pass file ef846c88f358a71c66c0eef0ed41626d8e8f64f0.pass).
- 754bdf01e review inputs: in-out-single.txt (191,587 characters, within RR-1194's 200,000; measured stop not triggered) and TASK.

## Deviations, recorded
- The C1 fit helper pinned the Text children with toBe(string). The host Text holds its one string as a one-item array, so it was corrected in C2 to [children].flat() toEqual([text]). Test only, made before review; the C1 red (the text is absent on the old tree) is unaffected.
- No web test-runner call outside the hooks: lane-guard refuses npm run test (B6). As in the task-132 precedent, the web red is the refused commit and the web green is the C2 hook run.

## Checks
- The three is-it-current checks were clean at ef846c88f: emit-mobile-surfaces, the surface registry and the rule-lists page.
- Changed paths are all on the Files line.
- Unchanged: F02, F17, mobile/src, report-page.json, report-v2.rulings.json and surface-rule-map.json.
- Landing sample: only the 16 label lines and the 2 input hashes changed.
- md: only the 16 gap rows changed.
- grep task-552 in src/tests, mobile/__tests__ and scripts/tests: dated comments and the new describe title only. No test uses task-552 as an example of an open card.

## Owed rows (plan section 9), for the orchestrator to place
- (i) the button look (RR-1200);
- (ii) the RR-1185 tablet column;
- (iii) the large text rule;
- (iv) tests/e2e/scenarios.json:899;
- (v) restate the Spec 136 fe.39 reading on a later day;
- the null dash producer change (plan section 2a).

## Next
- The orchestrator starts the reviewer with REVIEWER-PROMPT.md (backlog-brief.mjs --reviewer output).
- The lane saves the returned text as GROUNDER.md with save-report (--dry-run first) and commits it before any fix.
- Then TRIAGE.md, then the close.
- Acceptance 10 (the operator's look) stays open at BUILT unless he has looked.

## Session 1, close (2026-12-19)
- 113de303f GROUNDER.md: the reviewer's file (Sonnet-Review-552), saved unedited by save-report (2210 bytes) and committed before any fix. 1 CONFIRMED (review#1 LOW, test only), 2 dropped, 0 CONFLICT.
- 61eeb68fb fix of review#1, test only:
  - planted twins for whole() in the task-552 fit describe;
  - the run passes, 95 of 95;
  - two mutation runs show each twin fails, docs/reports/red-evidence/MF-139/fix-twins.txt.
- STATION PASS on 61eeb68fb (STATION.pass in this folder). FIX-CHECK.md is not owed, because the fix touches test and red-evidence paths only.
- TRIAGE.md: review#1 fixed:61eeb68fb. check-lane-close --outcomes: "checked 1 ids (single form)".
- The three is-it-current checks were clean at 61eeb68fb.
- Lesson 3 grep: the task-552 hits are comments and titles only; none uses task-552 as an example of an open card.
- The MF-139 queue row is on the board (wf2/board 43de4a41a, .cursor/MCFRONTEND-QUEUE.md:553).
- Acceptance 10 stays open at BUILT, because the operator has not looked yet.
