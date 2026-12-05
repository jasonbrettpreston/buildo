# mcfix513 REPORT (task-513, stage 3: the close)

Status line (Spec 137 rule 3): mcfix513 lane · task-513 stage 3: the close. Grounder Heron-Rule-O513 ruled both findings CONFIRMED (LOW, NIT), no change to work commit b6652bbfd; round 2 skipped (test-only fix, station PASS); task BUILT in the closing commit; no fold, merge or push by the lane.

## What landed
- Work commit b6652bbfd (wf2/mcfix513): src/tests/surfaces/register-locks-resolve.infra.test.ts:88 and src/tests/mcbylaws-frontend.logic.test.ts:425 each pass maxBuffer 64 MiB to spawnSync git ls-files, the form task-471 used (96746d68d); nothing else in the two files changes. Commit hook green (green.out).
- Review records fa1767984: code-review lens, unsplit, out-code-review.txt sha256:39bf7fb2914b, 2 findings.

## Station on b6652bbfd
- Run 1: FAIL, 1 of 30,701 (src/tests/backlog/backlog-lane.logic.test.ts B2, ENOENT in fs.cpSync of a temp fixture board; not a task-513 file). Lane copy ~/Buildo-scratch/lanes-20261205/mcfix513/STATION-1.fail (the push-station fail file is gone; the grounder says cite the lane copy).
- Run 2 (one re-run): PASS, ~/Buildo-scratch/push-station/pass/b6652bbfdcd45a70b3e244c3d40c97f0306dde28.pass (tip d3ca67d6c). Grounder ruled this acceptable under lane practice 4 (137_mcqueue.md:154).

## Grounder and triage
- GROUNDER.md = GROUNDER-OUT-Heron.md byte for byte (sha256 5ebcece539b8... both).
- TRIAGE.md: out-code-review#1 pile, out-code-review#2 pile, each with a 30+ character reason (ruled out of this card at plan altitude, RR-0539, acceptance criterion 1; sits as a line on task-509). The task form was not used: task-509's text does not name these ids and the lane writes only its own card.
- Pre-check: `node scripts/hooks/check-lane-close.mjs --outcomes docs/reports/lanes/2026-12-05/mcfix513` -> "checked 2 ids", no refusal (outcomes and grounder cites).

## Acceptance criteria
- #1 checked: b6652bbfd changes exactly the two lines (grounder Validation, findings line).
- #2 checked: red = call-level red-call-level.out on base 70e20d9ba (status null ENOBUFS) and the station fail file 0ab7fd94e8f4...fail (mcapp499, the two files failing on a tree built on the board tip); green = station run 2 PASS on b6652bbfd (both files passed in run 1 too, STATION-1.fail). Commit-hook related count 47 of 47 is UNVERIFIED (grounder).
- #3 open: the station on the board tip that holds this fix belongs to the orchestrator after the fold.

## Records for the orchestrator
- task-509 line owed (orchestrator, not the lane): out-code-review#1 and #2, and the B2 temp-folder ENOENT (cause UNVERIFIED).
- No fold, merge or push. The orchestrator folds with the fold tool.
