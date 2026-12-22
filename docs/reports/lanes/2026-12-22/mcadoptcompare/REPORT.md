# REPORT · lane mcadoptcompare · task-559 (PLAN-559-v2) · 2026-12-22

STATUS: BUILT. The work is committed through the real hooks, STATION PASS on 52938a889 (the last work commit), and output review round 1 is ruled. The closing commit holds records only.

## Commits
- Commit 0 6517e60e6 (11:27:43): prereg-MF-147-1.json (round 288), docs/reports/panels/MF-147.json, docs/reports/reviews/task-559/context-r3.md, the card.
- C1 613c1828c (11:29:31): the dated note on A1 in docs/specs/02-web-admin/mcadopt-standard.md, prior text kept.
- C2 63222b6b7 (11:51:43): the trial. react-native-web and react-dom as phone dev packages, the web-only Metro stand-in under the lane flag (mobile/metro.config.js, mobile/src/mocks/web/react-native-maps.js), the dev-only route mobile/app/(auth)/report-compare.tsx, the route test, red evidence, TRIAL.md, NEXT.md.
- C3 bae4660b9 (11:59:47): scripts/analysis/report-compare.mjs with its logic and property tests.
- C4 324d35fb1 (12:02:52): src/tests/surfaces/mcadopt-cards.logic.test.ts.
- C5 765d64e29 (12:08:49): tests/e2e/report-compare.measure.ts, tests/e2e/report-compare.config.ts, the Spec 98 section 4 dated note, c5-measure-refusal.txt.
- C5b 35c3d8878 (12:10:24) and C5c 61364fb8b (12:12:04): two tool corrections found by reading the baseline runs before any table was committed (the plan section 8 record line; the mock path written from ~).
- C6 52938a889 (12:14:24): 13 baseline tables, compare-o1 to o13-baseline-task-559-c7bb8211.json (10 full, 3 stubs o5, o6, o8).
- Review inputs 54f44dc07 (12:31:06): in-out-single.txt (115,366 bytes, 18 files) and TASK.
- Grounder file 49c107679 (12:35:30): GROUNDER.md (reviewer-559-out): 10 findings, 3 CONFIRMED (all LOW), 7 REJECTED, 4 dropped, 0 CONFLICT.
- Round 1 records ef724ad85 (12:36:25): TRIAGE.md.

## Checks
- Trial: TRIAL: PASS. Point 1 met within the bound (1 fix, 4,990 bytes); point 2 imitated (app 1.204, mock 1.131); point 3 counted.
- Schema check: report-schema --check green at the first step (RS-0 to RS-11) and again before the station.
- Current checks before the station: emit-mobile-surfaces, generate-surface-registry, rule-lists page, spec-split-check, check-spec99-matrix, all exit 0.
- Station: PASS on 52938a889 (12:15:43 to 12:28:05): 7156 of 7156 suites, 31,244 tests passed, 0 failed.
- Label grep: 0 of 20 mock labels in the lane folder outside key values (1 of 20 inside the key name BUILD_CARD_PAIRS.Height).
- M5: mobile/src +23 -0 (the web stand-in, new); src/lib and src/components 0; the route mobile/app/(auth)/report-compare.tsx +37 is new; ReportPageHost and the test pages are reused unchanged.

## Triage
review#1, review#6 and review#10 are piled (all LOW). No fix was made after the review.
- gate.mjs gate: GATE FAIL only on refs moved since the start snapshot: this lane's own HEAD 482fe9e6a -> ef724ad85 (its own commits) and Buildo-wt-board 482fe9e6a -> b930c41c6 (moved by another session; this lane only read it). Every output exists; scope 50 changed, 50 in scope, 0 attributed to other lanes, 0 unexplained. --allow-ref-move not passed (it is for push lanes); reported, not waived, as on task-558.
