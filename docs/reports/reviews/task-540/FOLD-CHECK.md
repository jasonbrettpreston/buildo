Checked by: Sonnet-PlanG-540
Findings:
- All 31 of my CONFIRMED rulings are folded into PLAN-540-v2 on the card. I tested each of the 31 TRIAGE-PLAN.md phrases against the card text, and each is present. seat-reality-check#4's phrase appears 3 times (section 3.G, AC#8 and the Spec 08 note); every other phrase appears once. The planner's own wording in plan-ux#5, seat-reality-check#5 and seat-regression#4 is in the plan as the triage quotes it.
- Every Replace in my file has its old sentence gone and the new one in. I searched the card for each old sentence and found none:
  - 3.B: "every non-test covered path changed after R is touched by some confirmed sha, so nothing unreviewed rides in after R" is gone. The newest-commit rule, the "every non-test path a confirmed sha changes is itself named" rule and the deleted-test rule are in 3.B (c).
  - 3.D: "is outside real code, needs no verdict line" and the "outside real code (the 137 ..." sentence in the Spec 08 note are gone. They are replaced by "cites only paths under docs/reports/", with every path token judged.
  - Section 8: the old lane-guard NOT VERIFIED sentence is gone. It is replaced by the read-only Explore, model sonnet launch.
  - Section 5 and decision 11: "No 137 text: ..." and "The line shift is re-pointed by plan-prep refresh ..." are gone, replaced as ruled.
  - Section 10: "the orchestrator rewrites AC#3, AC#6 and the D part of AC#4 to the moved card" is gone. It is replaced by "registers the third card with its lane label BEFORE the plan hash is taken".
  - The old expiry-test path src/tests/surfaces/report-page-expiry-floor.logic.test.ts occurs 0 times. The new top-level path is used in 3.H, PT1, commit 2 and the Files line.
  - Section 4 re-pins: "Re-pin T2 and the T3 ..." is gone. It is replaced by the T3 second-direction case (:1623-1630, WR at :1624) and the T2 second-direction case (:1642-1645).
  - 3.A: the old "--run after the paths" wording is gone, replaced by the xargs -0, runner, --run form.
  - 3.E: the old read at "<sha>^:<path>" is gone, replaced by the read at the Reviewed commit.
  - 3.G: the old in-out-single.txt sentence and the old Reviewed-in-L..HEAD sentence are gone, replaced by the write-once, Diff-sha256 and in-out-single.txt rules.
- The remaining folds are also in the text:
  - Section 3.J: both blobs must be present (J6 added), J7 added, and the doc comment is reworded to name RR-1095.
  - Section 3.A: PT4 and the pin-run cost notice, with "The re-measure proves only the timed stages" in the budget and halt rules.
  - 3.H: EF2, the null case, and the floor and clock rule.
  - Section 3.B: any agent that is not the lane may sign FIX-CHECK, PARITY, and B2c, B2d and B2e.
  - Section 3.G: the Dropped section, the labels and red-n.out exception, and build-and-fix scope.
  - Spec 08 note D: headed as belonging to rules 4 and 6 and placed after :375.
  - The new Spec 137 7.2 note appears in section 5 and in commit 5.
  - The TKT-1 cite is changed to an id with no line number.
- No REJECTED finding was folded. There is no pin timeout figure (plan-error-paths#3), no change for plan-ux#2 or plan-ux#3, and nothing for the five no-defect seat items or the three duplicates. The plan header says "31 CONFIRMED, 12 REJECTED", which equals my counts.
- The round block on the card (working tree) reads "Plan review round 1: 31 folded, 0 task, 0 ruling, 0 wontfix, 0 pile". It names docs/reports/reviews/task-540/GROUNDER-PLAN.md and TRIAGE-PLAN.md. It carries 18 per-finding lines, which are exactly my CONFIRMED HIGH and MED findings.
  - The HIGH lines are plan-error-paths#1, seat-integration#1, seat-regression#1 and seat-regression#3.
  - The MED lines are plan-error-paths#4, #5, #6 and #7, plan-ux#1, seat-integration#2, #3 and #4, and seat-regression#2, #4, #5, #6, #7 and #8.
  - Severities match my verdicts, all are marked folded, and none is missing. The 13 LOW findings have no line, as the form allows.
  - TRIAGE-PLAN.md has 31 folded lines, one for each of my 31 CONFIRMED ids, with none extra.
- The Files line differs from the one at 1bfc1c5a4 in exactly two ways. docs/specs/00-architecture/137_mcqueue.md is added, and src/tests/surfaces/report-page-expiry-floor.logic.test.ts becomes src/tests/report-page-expiry-floor.logic.test.ts. The other 15 entries are unchanged.
- The acceptance items say what I ruled:
  - AC#3 is J (one merge head, equal and present blobs, J1 to J7, RR-1095).
  - AC#4 piles only a LOW or NIT that cites paths under docs/reports/, and still demands a verdict for any other path and for MED and above.
  - AC#6 records C, F and the exempt row as moved to the third card.
  - AC#7 covers the build or fix scope, the Diff-sha256 and Dropped section, and the lens form for any other type.
  - AC#8 states that a lane keeps its launch form and the flip takes effect for later launches.
- task-542 exists. It is status LATER, labelled LANE-RECORDS, and depends on TASK-541 and TASK-540. Its Files line and its acceptance items cover C (#1), F (#2) and the red-evidence exempt row (#3). It was registered before the plan hash, as plan-ux#1 ruled.
- I recomputed the plan hash for the card as it is now, using the repo's own planHash export from scripts/hooks/check-lane-close.mjs. It gives 12e37c6373d3, the same as the tool's figure.
Verdict: PASS
Plan: task-540 sha256:12e37c6373d3
