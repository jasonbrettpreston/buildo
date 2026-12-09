# REPORT: lane mcrecords526, task-526 (COST.P9 cost wording lands in the specs), 2026-12-09

Status line (Spec 137 rule 3): mcrecords526 lane · COST.P9 · BUILT at the close; records only; not folded, not pushed.

## What landed (branch wf2/mcrecords526)
- c166521f8 S1 pre-registration, alone with the card and the launch context file.
- 5f97e93d3 S2: Spec 88 dated note (cost computed on the server at each open by lineCost on the stored size and the live archetype_cost_rates row and escalation index, not stored; M-67 stands); Spec 135 FE-39 ruling note dated 2026-12-08 and the Current reading restated (dated 2026-12-09, from the notes dated 2026-11-20, 2026-12-01, 2026-12-08); doc-16 status line and point 3 marked answered (backlog doc update); Spec 69a P9 row; generated Spec 136 (fe.39, +5 dated notes) and Spec 133 (m.516, +11 dated notes).
- 58556cf7d, 8d747b46e output review round 1 (11 findings).
- 9ca06f2ff round 1 fixes (4 CONFIRMED by Sonnet-Rule-OG526): the 69a row's Lock names OWED task-277; the doc-16 P9 cite reads :40; the ST-5 waiting item (2) at 69a:697 marked SUPERSEDED by RR-0934.
- 6e81bcbc1 the Review round 1 line (round 1 grounder and triage kept outside the lane folder).
- e8d932e04 output review round 2 (12 findings); the round 2 grounder file and TRIAGE.md in the next commit; 0 CONFIRMED, 12 REJECTED.

## Checks
- Every commit through the real hooks, exit 0.
- surface-handbook and bylaw-handbook --check green after every spec commit; surface-rule-map.json unchanged; the system map unchanged (in memory and the pre-commit test).
- Station on 9ca06f2ff: run 1 FAIL (runs/9ca06f2ff-20261208-204940), run 2 FAIL (runs/9ca06f2ff-20261208-210337), both three test-runner worker timeouts in src/tests/backlog/backlog-lane.logic.test.ts with every reported test passing; run 3 PASS (pass/9ca06f2ff7f83febd0406147e08782c80889a059.pass). After it only records changed.
- check-lane-close.mjs --outcomes on the round 2 folder: checked 0 ids.

## Cost table (RR-0934)
archetype_cost_rates is the table in force (migrations 205:14, 205:25, 298:30), read whole at each run by readCostContract (scripts/lib/compute/compute-parcel-cost-estimates.js:92-98); the older trade_sqft_rates (096:28) is not read by the parcel cost code; the stored 13-line menu is not the customer price. Open, outside this card: the rows are the 2026-06-30 seed and the refresh MB-90 still WAITS (.cursor/MCBYLAWS-QUEUE.md:853).

## Open
- DoD 6 (queue row status) is the orchestrator's on the board; the MB-94 queue note (PLAN-79-v1 O1) is the orchestrator's.
- Why backlog-lane.logic.test.ts did not finish in station runs 1 and 2 on 9ca06f2ff (run 3 passed): not known; the read-only capture of run 3 is capture.log in the lane scratch folder.
