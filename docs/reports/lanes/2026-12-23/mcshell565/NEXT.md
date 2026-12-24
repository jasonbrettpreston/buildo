# NEXT: lane mcshell565 (task-565, MF-153, ADOPT.SHELL)

Status line (Spec 137 rule 3): mcshell565 lane · commit 0 landed; C1 to C7 next.

## Checklist stages carried from the plan (O4)
- A1 size by group, plan section 14 (expected 330,000, high 345,000, stop 348,000).
- A2 reader check: the plan READER CHECK (53 Files paths), each not-changed reader opened with the value it reads.
- A3 ids read in the ledger: MF-153, round-294, FE-76.
- A4 decisions (1) to (9) and RR-1365 D1 to D8.
- A5 the standard docs/specs/02-web-admin/mcadopt-standard.md applied whole.
- B1 to B10 per plan section 13; B6 and B10 not applicable (no database step, no migration).
- C1 to C6, D1 to D5: orchestrator steps.
- E1 the first step: mobile/node_modules linked to the full phone install, report-schema --check green (RS-13 WARN only, no accepted option), the dry-report lines saved.
- E2 the conflicts built on the grounder Fold text.
- E3 to E6: build C1 to C7 on the plan, red before green through the commit hook, station, review, close.
- F1 notes on the card.

## Station learnings
- S1 before the station: the whole src/tests/property folder, every reader test of the READER CHECK, the G checks, both typechecks and the root lint.
- S2 reader section opened per test (plan READER CHECK).
- S3 nothing written or committed while the station runs.
- S4 the phone node_modules link to Buildo-wt-mcadoptgen at the first step (done).
- S5 one suite at a time; a held SUITE.lock means wait and retry.
- S6 on a station failure: read the fail file, send the cause to a grounder, make the one fix it rules, re-run the readers, then the station.

## Done
- C0: prereg-MF-153-1.json (round 294), MF-153.json, the card file, TASK, NEXT.md, the review context.

## Left
- C1 to C7, station, review inputs, the output review, GROUNDER.md, TRIAGE.md, close.

## Progress 2026-12-23 evening
- C1 landed 8ee72ee72 (sizing, FE-76 RULED row, G6). Lesson: commit messages cite no FE ids (gate arm C refuses ids not in the prereg rules).
- RR-1367 (operator, via coordinator): the cost note text is "The cost is an estimate." (key shell.cost_estimate_from_sample kept); the settings note
  shell.more_preferences_go_here is NOT drawn (the sheet shows title and Units only); both are ruled differences from the mock (cite RR-1367); write
  the card note that RR-1365 items 3 and 4 are answered. Heart untrack unchanged.
- Design notes: FE-44 flips to RULED in C4 when report-units.logic lands (register-locks-resolve rule 5); shownOption = first option in summary order;
  Existing house drawn when the host's shown is the house_details section (task-577/578 drive it); picture lifted into report-card only when the host
  passes shown to reportProps (default unchanged, so the goldens move only by the column class).
- C2 to C5 landed (8f695e574, 2898dc39c, 3ca8fdc93, 3ff9c12fe); size stop after C5 ruled (RR-1369, new stop 480,000); C6 f94bbca2b (harness,
  shell set); C7 fixes 766fbcf1c (i 48 and scaled, wordmark tail, Retry 48; rulings G-C6-ruled-open, G-C7-shell-rows, G-C7-files-error-golden,
  G-C7-files-error-lines-golden in the lane scratch grounders/).
- Station order (orchestrator): the station runs first, before lane mcdata571's rehearsal; the lots comparison and the evidence file follow the
  station as records only (no code), written once, last.
