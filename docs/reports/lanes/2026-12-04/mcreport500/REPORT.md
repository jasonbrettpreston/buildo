Status line (Spec 137 rule 3): mcreport500 lane · task-500 session 1 · C0 to C3 built, station PASS, output review round 1 ruled, BUILT

# mcreport500 REPORT (task-500, session 1)

Worktree /Users/brettpreston_macmini/Buildo-wt-mcreport500, branch wf2/mcreport500. Nothing folded, nothing pushed.

## Commits
- 1c4827147 C0: prereg-MF-110-2.json (round 240) alone with the card file; totals copied from prereg-MF-106-2; rules FE-18, FE-31, FE-54.
- 89e571f96 C1: Spec 126 dated note beside items 9, 12, 13 (items 14 to 18). The queue note on both units moved to .cursor/MCFRONTEND-QUEUE.md:799 (plan cited :794), cited :799.
- 75ea6b114 C2: neighbours.ts permit_work + optional work; 2 Unit - Semi-detached; no permits array / null work never throws; malformed pattern now returns bad (was a throw). T1, T2 red (refused attempt, typecheck: lane red2.out) then green (24 + 1 tests).
- 99c440350 C3: coa_neighbours source, contract file, report-schema.mjs reader + RS-1 member check, Spec 135 source row + Next free id FE-66, ledger row (MD:2026-12-01:3418), panel MF-110.json, red evidence, generated files. T3/T4/T5 red (lane red3.out, 5 failing) then green (72 tests).
- 5ddf16d56: context-r2.md and the size-stop note.
- d6e52f588: review inputs (context-r3.md, TASK, in-out-code-review-p1/p2).
- 951ad6bbb: out-code-review-p1/p2 and FINDINGS.md.

## Deviation the orchestrator should see
The C3 pre-commit refused GEN-STALE scripts/surfaces/_schema/report-v2.decl.json: seed-report-v2.mjs:567 hashes binding-sources.json into the decl's provenance.inputs_sha256_16. Regenerated: one line of the decl moves (no field, card or text). The decl is a fingerprint input, so each of the 105 golden/landing files moves TWO fingerprint lines (binding-sources.json and the decl), checked by git diff. The Files line gained scripts/surfaces/_schema/report-v2.decl.json via backlog task edit --description (only that path appended; plan section 6 step 6 and the close check's named remedy), recorded by dated note in Implementation Notes. Acceptance lines "the decl untouched" and "one fingerprint line only" now read against that note. task-495 also holds the decl: the second fold re-runs seed-report-v2.mjs --write first.

## Checks
- Size stop: review diff 113,363 characters MEASURED (< 160,000); two parts 62,190 and 53,127.
- Word fence grep on added lines: no hit.
- Unchanged: report schema docs, rule-lists-by-kind.md, surface registry (182 rows), target-files, page-capture --check.
- Station suite PASS on 5ddf16d56 (pass/5ddf16d5634c9f140a9eea4305b4353ce8dc76ab.pass) before the review inputs.

## Output review round 1 (grounder owed)
Folder docs/reports/lanes/2026-12-04/mcreport500/. p1: 0 findings; p2: 4 (out-code-review-p2#3 MED: the seed text lock reads scripts/seeds/logic_variables.json; #1, #2, #4 LOW). Both VERDICT PASS. Task stays RUNNING, "grounder owed".

## Grounder and close
- Grounder Willow-Rule-F3 (GROUNDER.md, sha256 96aa79144439930c..., copied byte for byte): 2 CONFIRMED NIT (p2#1, p2#2, test-only), 2 REJECTED (p2#3, p2#4); fix needed: none before close. TRIAGE.md files both NITs as pile; --outcomes exits 0.
- Acknowledgement (from the grounder): each report golden, page golden and the landing sample moved TWO fingerprint lines (binding-sources.json and the decl), not one; the decl provenance line (64ae80f14657afc0 to 50628d520455714b) is the only decl change. The Files-line edit stays (plan section 6 step 6 and the hook remedy; no ruling owed).
- STATION.pass: the pass on 5ddf16d56; the commits after it hold records only.
- Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/lanes/2026-12-04/mcreport500/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mcreport500/TRIAGE.md

## Carried to task-506
- The two NITs: out-code-review-p2#1 (report-neighbours-source.logic.test.ts:69 compares settings by key order; compare sorted entries or toEqual) and out-code-review-p2#2 (:79 unescapes only the refused capture; apply the same replace to the approved one).
- The second card to fold re-runs seed-report-v2.mjs --write, report-schema.mjs --write and both captures (report-capture, report-page-capture). The board has since folded task-495 and task-501; the orchestrator regenerates in the fold.

STATUS: ready (BUILT) · 1c4827147 89e571f96 75ea6b114 99c440350 5ddf16d56 d6e52f588 951ad6bbb d7dd38429
