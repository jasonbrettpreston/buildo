# REPORT lane mcreport535 (task-535, MF-132)
Status line (Spec 137 rule 3): task-535 RUNNING, work landed (d86da8800), STATION PASS, output review round 1 filed, grounder owed.

## Commits (branch wf2/mcreport535, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport535)
- 2e4bd59eb commit 0: prereg-MF-132-1.json (round 267, claimed by mkdir in ~/Buildo-scratch/ids/round-267; MF-132/owner written), alone with the card file. Totals copied by script from prereg-MF-126-1.json.
- C1 red: TG3, TG3b, E-GAP re-pin staged alone, refused by the pre-commit related run (7 failed; TG3 named task-187 x8, task-216, task-502). Evidence docs/reports/lanes/2026-12-09/mcreport535/red.out.
- d86da8800 C2 green (175 passed, GATE OK, POLICY OK): 103 task values + 22 why texts in report-page.json (each old value asserted, 0 mismatches; no part or owed entry added/removed: 0 other lines in the diff); schema page regenerated (RS-0..RS-11 PASS) with "118 gaps, 94 with a task, 24 NO TASK, 12 task-132 retirements and 16 not a gap, over 146 rows."; 32 goldens + web_landing.sample.json fingerprint line only (1834eae84f553fe3 -> aa8f1fa5b6e28dd7), second capture 0 changed, --check current; panel record MF-132.json.
- b0cc87292 STATION.pass (station suite PASS on d86da8800) + red.out.
- 76a025597 output review round 1: code-review lens, one part, 2 findings (LOW 2), FINDINGS.md, untriaged.

## Deviations (in Implementation Notes)
1. F4 fallback (provided by the plan): the task-132 dated note of plan section 11 was absent at C2, so the six o1/o2 cost retire rows read "NO TASK (retire: RR-0997 removes this part; task-132 owns it once its dated note lands)". Counts unchanged.
2. First C2 attempt refused by existing test T8 task-506 (report-page.logic.test.ts:1316-1319: Not yet available bigger.answer why must match /task-\d+/). The plan's B12 why for o4-o8 said "tasks 262 and 276"; now "task-262 and task-276 produce the real answer (RR-1007 item 3)". No test changed.
3. task-97 not folded at C2: fingerprints captured on this tree; AC 5 is met at the fold, which re-runs report-page-capture.ts and report-schema.mjs on the merged tree.
4. Writes outside the claimed scope: ~/Buildo-scratch/ids/round-267/owner (new) and ~/Buildo-scratch/ids/MF-132/owner (new), as plan section 6 C0 requires (ID ledger, MCINC-8).

## Owed (not lane work)
- Separate grounder on docs/reports/lanes/2026-12-09/mcreport535/ (GROUNDER.md + Validation section), then the closing commit (BUILT).
- Orchestrator dated notes on tasks 132, 262, 276, 277 (plan section 11); MF-132 queue row after the fold.
- Fold after task-97, before task-132 launches.

STATUS: blocked (grounder owed)

## Output review round 1, ruled (grounder Sonnet-Rule-O535, GROUNDER.md placed unedited by the save tool)
- out-code-review-p1#1 CONFIRMED LOW, pile; out-code-review-p1#2 CONFIRMED LOW, pile (TRIAGE.md; check-lane-close.mjs --outcomes: checked 2 ids, exit 0).
- Deviations, all four ALLOWED by the grounder: (1) F4 fallback on the six o1/o2 cost rows (task-132 retags them in its own commit that removes the parts); (2) the five B12 why lines read task-262 and task-276 (T8 task-506 requires a task id; the plan wording was the defect, not the test); (3) fingerprints captured before task-97 folds, re-derived at the fold (AC 5); (4) the owner files MF-132/owner and round-267/owner in ~/Buildo-scratch/ids (plan section 6 C0, MCINC-8).
- Round 2: not owed. Both findings are LOW and piled; no code or test change after round 1.
