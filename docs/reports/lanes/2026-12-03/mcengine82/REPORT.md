# REPORT lane mcengine82, task-82 (MB-114), session 1
Status: BUILT (closing commit, records only). Grounder Cedar-Rule-K3 ruled round 1: #1 to #4 REJECTED, #5 CONFIRMED LOW wontfix; no fix round.
Commits (wf2/mcengine82): af356a0e6 prereg 1 (round 228) with the task file; 92f89d5da build (rows.js R1-R3, split.js S1, test, panel MB-114.json, round-87, lane records); fff736c00 review inputs; 5562d3a97 review outputs + FINDINGS.md.
Red: attempt on af356a0e6 refused (exit 1), W1-W6 red: W1 36/36/36, W2 36, W3 82 of 1311, W4 38661 vs 6555, W5 7258, W6 36/36/155. G1, G2 equality, G3-G5 green on parent; G2 batch test fails on parent by nature (not evidence).
Green: 92f89d5da hooks: J2 206 files / 3655 tests passed; related 12/12. After counts W1 1/1/1, W2 3, W3 2, W4 2610 vs 6155, W5 298, W6 1/1/2.
Identity: dump body sha256 5cb7371da00e0bb7abe22a694cff2a4b8e4490d9c45e10744b872edf983f0a5f on git archive of 7b0f48378 and on the build tree; script shas equal. round-87: 1194 cases, 0 differ from round-86.
Station: PASS on 92f89d5da, ~/Buildo-scratch/push-station/pass/92f89d5da12f59c4b554fae9907f33d97ee5295f.pass.
Review: review diff 39,881 chars, 1 part (in-out-code-review-p1.txt 40,602 chars); code-review lens: 5 findings (1 MED, 4 LOW), 2 NIT, PASS.
Timing (informative): one garden-suite chooseSplit at pool 1,271: 0.95-1.0 s after, 10.2-10.8 s before.
Left: separate grounder (GROUNDER.md), then fix round if needed, close; O3 100-lot timing is the orchestrator's.
Close: GROUNDER.md copied byte for byte; TRIAGE.md (one outcome, #5 wontfix); STATION.pass (the pass of 92f89d5da; the close adds records only, no covered path changed after it, so the station is not re-run); check-lane-close --outcomes: "checked 1 ids", exit 0.
Owed: the fold (orchestrator, merge commit on the board, MB-114 status line); O3: the 100-lot timing on real lots and the stored-record read p95, read-only on dev under the operator GO, before MB-38. The card's timing acceptance stays unticked until O3 is recorded.
