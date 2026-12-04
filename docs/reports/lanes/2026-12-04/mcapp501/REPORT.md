# mcapp501 report: task-501, compute worker part A (the measure)

Lane mcapp501, session 1. Branch wf2/mcapp501. Plan PLAN-501-v3, commits 0 to 3; no child process (task-505, RR-0749).

## What landed
- e8efa1163 commit 0: launch context context-r2.md and the lane's first notes.
- commit 1 (red, refused by the pre-commit typecheck; red.out): P1 to P6, gate L1-d to L1-i, report-record P4, SEND1 and the eight phone re-pins; phone set red 8 of 29 under jest.
- ca461c027 commit 2 (green): computeLot returns phases (seven whole-ms keys: read_ms, config_ms, lookups_ms, batch_sql_ms, core_ms, child_ms null, project_ms); LotOutcome.phases non-null exactly when source is computed; lookup-flow passes computePhases on and holds readClientSentAt (strict ISO, else null); the route logs compute_phases and client_sent_at (header read after tArrive); the phone sends x-client-sent-at on every lookup. Related run 544 passed; phone set 93 of 93; phone typecheck clean.
- 44405a720 commit 3: measure-core.mts, measure-child.cjs, measure.out; Spec 100 section 2 item 8 dated note.
- d0c5ee4e0: station 1 on 44405a720 failed (fix-tune D15, search-reports-left A.6 (e): the entitlement call-site cite :321 moved to :323); the hook comment moved onto the fetch line, line count kept.
- 34d50dd6d: output review round 1 (code-review lens, one part).
- Station: PASS on d0c5ee4e0 (STATION.pass); the commits after it hold records only.

## Measured figures (measure.out, run 3) and their limits
- Limits: the 25 golden lots only (golden pool, not real lots; not the ONE-4 a pass mark of 100 real lots, task-82 O3); no database (the reads, config and projection are not in these figures, the live compute_phases log will show them); one machine (Apple M6 x12, node v24.22.0) under shared load: load average 5.7, 9.3, 13.4 at start and 3.9, 6.7, 11.2 at the end. Run 1, at a 15-minute load near 13.5, gave a max of 4,535 ms (lot 153191); runs 2 and 3 gave 2,321 and 2,468 ms.
- Core (materializeRows, in process, median of 3): max 2,468 ms (lot 258388); median over the lots 1,523 ms.
- One child round trip (node start, core load, core, JSON both ways): max 3,146 ms (lot 258388).
- The child's real extra cost is the fresh-process cost: +309 ms median (+596 max) of the child's own core over the warm in-process core, and +375 ms median (+678 max) for the whole round trip over the in-process core; the 70 ms median (87 max) is the spawn and JSON part alone, not the extra cost.
- Messages: stdin about 124 KB, stdout 0.51 to 0.58 MB. Child peak memory 132 to 269 MB.
- Beside it: the walk figure 21,879 ms (whole compute, before task-82); the 1,271-pool figure 3,256 ms is derived (3 x 1,002 ms + 250 ms), not measured.

## Review round 1
Code-review lens: 4 findings. Grounder Spruce-Rule-D8 (GROUNDER.md): #1 REJECTED (the plan keeps phases optional on ComputedLot), #2 LOW, #3 NIT, #4 NIT CONFIRMED, all test-only, none needed to close; recorded as pile in TRIAGE.md. No code or test changed after the review.

## Carried to task-505
- No test ties a phase value to a real measured span: P1 and P3 accept all-zero phases, so a zeroed or swapped phase (core_ms recorded as 0, or read_ms and core_ms swapped) would pass (grounder Spruce-Rule-D8, Validation exploit line). task-505 fills child_ms and should pin the spans.
- The three piled test-only items (#2, #3, #4).
- The orchestrator owes one walk read with the switch on after the fold (compute_phases and client_sent_at from the real log).

STATUS: ready
