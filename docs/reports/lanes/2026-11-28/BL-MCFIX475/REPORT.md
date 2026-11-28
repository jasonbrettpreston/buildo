# BL-MCFIX475 REPORT (task-475, PLAN-475-v1 with ADDENDUM A)

Status: work commit landed; station suite, output review (code-review lens) and grounder owed. Not folded, not closed, not BUILT (RR-0359).

## Commits
- Work commit dd7d8e901 on wf2/mcfix475 (parent 168785063, the launch head), trailer Task: task-475, scope fix(08_agents) as 1293cbf16. Through the real hooks.
- No red test-only commit: the pre-commit related run refused it (plan step 3, folded form).

## Diff stat (168785063..dd7d8e901)
 ...-the-output-reviews-of-task-269-and-task-466.md |  6 +++-
 scripts/analysis/rule-lists.json                   | 14 +++++++--
 src/tests/backlog/rule-lists-table.logic.test.ts   | 34 ++++++++++++++++++----
 3 files changed, 44 insertions(+), 10 deletions(-)

## Red and green evidence
- red.out (/Users/brettpreston_macmini/Buildo-scratch/lanes-20261128/BL-MCFIX475/red.out): the refused test-only commit, exit 1; 3 failed / 31 passed in src/tests/backlog/rule-lists-table.logic.test.ts: :153 docs/reports/generated/127-surface-registry.md expected false to be true; :173 the scorecard resolve exit 3 "matched by no row" (expected 0); :197 expected 10 to be 12.
- green.out (/Users/brettpreston_macmini/Buildo-scratch/lanes-20261128/BL-MCFIX475/green.out): the hook tail of dd7d8e901, rule-lists-table.logic.test.ts 34 passed (34).

## What was written (as the plan, hunk by hunk)
- scripts/analysis/rule-lists.json: :9 one clause (the two generated 127 surface reports, generate-surface-registry.mjs --check, task-475, RR-0550); two $comment lines after :19 in the folded wording (incl. "a clean merge commit skips pre-commit and is covered by the station suite on the merge tip"); row step-scorecards (docs/reports/*-assessment.md, eng-all, ADDENDUM A1 why text) at :185-190, after generated-127 and before policy-reports; exempt (:240) gains the two literal paths at the END. Hunks at :9, :19-21, :185-190, :240; clear of the 269 lane's :128.
- src/tests/backlog/rule-lists-table.logic.test.ts, all at or below :144: :144 comment clause (generated reports, not goldens); :146 CHECKS gains generate-surface-registry.mjs --check; :152 two exempt paths; :159 three not-exempt paths (rule-lists-by-kind.md, 122-vocabulary.md, generated/x/127-surface-registry.md); new test :170-191 (A4 cases 1-3) after the resolve test; :196-197 filter leaves out only docs/reports/lanes/** and docs/reports/reviews/**, count 12. Clear of the 269 lane's :76 and :137-140.

## Checks after the work commit
- node scripts/analysis/rule-lists.mjs validate: rule-lists: ok 58 lists, 24 rows
- current-checks (RR-0513 B): emit-mobile-surfaces.mjs --check "surfaces ok (7 surfaces, 47 goldens)" exit 0; generate-surface-registry.mjs --check "clean, no drift (174 rows, 174 descriptors)" exit 0; rule-lists.mjs page --check "rule-lists-by-kind.md is current" exit 0.
- In-memory resolveTask (resolve-proof.out, /Users/brettpreston_macmini/Buildo-scratch/lanes-20261128/BL-MCFIX475/resolve-proof.out), task files read with git show, type build, letter 1-2:
  - task-269 (wf2/mcapp269): board table refused "matched by no row"; patched table unmatched [], exempt [], lists step-132, eng-all, surface-136, agents-s5-1to3, agents-s7-s11, mobile-90, mobile-98, mobile-99, plan-protocol, inc-1-2, ms-1-2.
  - task-466 (wf2/mcweb466): board table refused; patched table unmatched [], exempt [], lists surface-136, eng-all, step-132, plan-protocol, inc-1-2, ms-1-2.
  - Both equal ADDENDUM A3.

## Departures from the plan / items for the orchestrator
1. A4 case 3 pins the count of tracked docs/reports/*-assessment.md at 49 (the plan's "all 49"); a new scorecard report added later moves that test (to be updated with the new file). Flagged for the grounder.
2. A4 case 1 asserts exit 0, exempt [] and the four lists; case 2 also asserts review_followups.md lists [plan-protocol, inc-S, ms-S] (the value in the plan's UNVERIFIED note) and the stderr text "matched by no row" for the snapshot report.
3. docs/reports/reviews/task-475/context-r2.md is still uncommitted: the brief says commit it with the work, the launch message limited the commit to the two Files paths plus the task file; left for the review-records commit.
4. Nothing else: no page, spec, hook or tool changed.

## Close (2026-11-28)
- Station PASS on e55094c27 and on 33016cea2 (28,549 tests each); the round 1 code-review lens gave 6 findings; grounder Cairn-Ground-O475: 3 CONFIRMED (#1 MED, #2 LOW, #3 LOW), 3 REJECTED.
- Round 1 fix b4b1b44cc (test only, grounder's FIXES-475.json): the pinned 49 became toBeGreaterThan(0), the git ls-files status is asserted, and a nested counter-example was added. Hook related run: 34 passed.
- Records: 33016cea2 (lens in/out, FINDINGS, GROUNDER, TASK, context-r3), b5d19e384 (TRIAGE: 3 fixed:b4b1b44cc; STATION.pass of 33016cea2), 2875d8b0c (GROUNDER.md re-issued with cites re-anchored at HEAD). ce454e4e3 (the round line committed on its own) was reverted by 695cd2550, so the block lands in this closing commit (the task-470/471 no-round-2 form).
- No round 2 (test-only fix, STATION.pass committed after the fix). Work folded to the board at 4ef22a58b; the lane fast-forwarded to it before this close.
- Owed after the close fold: the five waiting lanes (mcapp269, mcweb466, mcweb468, dbj335, dbj336) each merge wf2/board (PLAN-475-v1 section 6).
