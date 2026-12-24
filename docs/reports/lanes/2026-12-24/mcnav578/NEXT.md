# NEXT: lane mcnav578 (task-578, MF-165, ADOPT.NAV)

Status line (Spec 137 rule 3): mcnav578 lane · commit 0 landed; P1 to P8 and the close next.

## Checklist stages carried from the plan
- A1 size: 349,750 bytes net of the Design ruling F1 moves, stop 350,000; per-part table P0 11,000, P1 41,500, P2 12,200, P3 32,800, P4 46,750, P5 50,500, P6 16,200, P7 46,300, P8 55,200, close 300, unallocated 37,000. If P5 passes its figure: the lastChip memory and the ad-absent test move to task-566 and task-579 through a grounder.
- A2 files and readers: the Files line of the card Description plus the readers list of the plan.
- A3 ids: MF-165 and round-308 owned in ~/Buildo-scratch/ids; no FE id (dated notes on FE-45 and FE-41).
- A4 open choices E1 to E16, each with its undo.
- B tests first, quoting mock values; C comparison per part then the whole in P8; D failure paths; E traps 1 to 18; F phone card.

## Station learnings
- S1 before the station: the whole src/tests/property folder, every reader test, report-capture --check, mobile-never-do, report-gallery.logic, both typechecks.
- S2 nothing written or committed while the station runs; one suite at a time; a held SUITE.lock means wait and retry.
- S3 on a station failure: read the fail file, send the cause to a grounder, make the one fix it rules, then the station again.
- S4 mobile/node_modules and node_modules are linked to the board worktree install (done at launch).

## Done
- P0: report-schema --check green (RS-13 WARN 12, no option accepted); prereg-MF-165-1.json (round 308), MF-165.json, the card file note, TASK, NEXT.md, the review context context-r3.md.

## Left
- P1 to P8, C0 to C5, station, review inputs, the output review, GROUNDER.md, TRIAGE.md, close.
