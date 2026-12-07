# REPORT: lane mcengine507, task-507 (MB-119), 2026-12-06 to 2026-12-07

Status line (Spec 137 rule 3): mcengine507 lane · McEngine: count the scenarios hidden because nothing fits (scenarios_not_buildable), the count cut from task-130 · BUILT.

## What landed
- a8e422cdb prereg-MB-119-1.json (round 251) alone with the card.
- 9304f4228 prereg-MB-119-2.json (round 252) alone with the card: prereg 1 listed two Spec 132 handbook clause ids in rules, which the cite arm refuses (FAIL:C:not-ruled:core.3, core.11).
- b10aeffc1 build commit C: the five Spec 78 P5.11 scenario counters (flat records_meta emits), the INFO check row scenario_census with the two capped breakdowns, the scenario_census declaration in building-types.json, catalogue.js scenarioCensusViolations and the shadow guard, the descriptor entries, compute_maxbld_scenarios_max_detail_keys = 50 with migration 340 (written, not applied on dev), the Spec 78 P5.11 dated note, panel MB-119, the generated outputs, the three new tests and two named re-pins, the MB119-RECAP capture files (test stack only), loop record round-92. Hooks: related run 3807 passed, then 1101 passed; GATE OK.
- 7ef25cf0b merge of board b046bd1d9 (the queue row MB-119 naming migration 340, the orchestrator's late O1 step).
- dbb72f266 the Rule 13 scorecard refresh of 29 step reports (row 1 321 -> 322 and registry row 53 222 -> 223), generated, D-91.
- Records commits b97750f6a, 320576a6b, 8eb5115bd, b96645269, c73bd95a8, 29f987013, fe45f534c, 5116b264a.

## Tests
- Red: three test files refused at the pre-commit related run, 36 of 36 at assertions (red.out).
- Green: the landed commit C (green.out). Three refused attempts before it (refused-C.out, refused-C-2.out: two test-only path and pattern defects of the lane's own tests; refused-C-3.out: the cite arm, fixed by prereg 2).

## Capture and station
- MB119-RECAP PASS (test stack, the orchestrator's job): 804,899 rows, 419 a lot; census computed 11526, permitted 11502, not_permitted 24, not_buildable 38, not_evaluated 6; golden 25 150/150; storage 1,762.61 MiB, reported under RR-0843.
- STATION PASS on 8eb5115bd (STATION.pass); every later commit is records only.

## Review
- Output review round 1 in the tool's four parts at --max 175500 under RR-0859 (RR-0857, RR-0858 on the size): 17 findings; the separate grounder Anvil-Rule-O507 ruled 13 CONFIRMED (5 LOW, 8 NIT), 4 REJECTED; no CRITICAL, HIGH or MED stands; all 13 piled (TRIAGE.md). No round 2 (RR-0385).

## Acceptance
- #1 the run writes scenarios_not_buildable (and the four other counters) for the six new-build types: scenario-census.logic.test.ts S3, S4, S10, S13; capture census not_buildable 38.
- #2 tests first: the planted 1-unit houseplex (S3) and a lot narrower than its side setbacks (S4, golden 6640 at 3.8 m) count once each; a buildable scenario counts 0 (S5); red.out then green.out.
- #3 no user-facing number and no page file changes: the diff touches no page, app, report declaration or report fixture file.

## Left for others
- GO-2 (task-496): migration 340 first, then the recompute, on the operator's typed GO.
- Piled findings (TRIAGE.md); the by-law gated-lot line on task-264; the fold (the orchestrator).

STATUS: ready
