# REPORT · lane mcengine188 · task-188 (CO.2) · stage 6

## Outcome
Commit D landed through the real hooks. STATION PASS on D. Output review round 1 committed. Grounder owed.

## Done
1. Card Files line: appended the one path src/tests/steps/compute_maxbld_scenarios/increment3-building-type.logic.test.ts, through the backlog CLI (--description, from s6/desc-s6.txt, which is desc-s3.txt plus the one path). Also a dated note (s6/note-s6.txt) saying the path is declared on the Files line itself, because check-task-files reads the line and not the notes. The card diff was the Files line, the note and updated_date only. Claim: the lane claim already covers the whole worktree.
2. McBylaws gate on the staged index: GATE OK, loop ok (s6/gate-staged.out). The loop was not stale, so round-93 was NOT rewritten.
3. Commit D da969d998 used s6/msgD.txt. That is s5/msgD.txt with one wording fix: "joins the Files line by dated card note" became "declared on the Files line with a dated card note". All hooks passed: related run 11 files / 156 tests, GATE OK, POLICY CHECKS OK. 139 files (s6/commitD.full.out).
4. The worktree had to be clean for the station. I moved the stale untracked context-r2.md (built from the old card) out of the worktree to s6/context-r2.stale-untracked.md. It was never committed.
5. Station suite on da969d998: STATION PASS. Pass file /Users/brettpreston_macmini/Buildo-scratch/push-station/pass/da969d998eb7c7fc1b3608e3fd81e597bccb624e.pass (s6/station.full.out).
6. backlog-brief.mjs wrote docs/reports/reviews/task-188/context-r2.md from the merged card. Its rule is "count + 1", and r2 was never committed on the lane or the board, so r2 is the next free name. It differs from the stale file.
7. Review diff (check-lane-close --review-diff task-188): 36 files, 131,074 chars. lens-input cut it into p1 and p2. The code-review lens ran on each part with the context file and the five sections. The deviations reach the reviewers through the Implementation Notes section.
8. FINDINGS.md (rule-lists.mjs findings): 11 findings (MED 3, LOW 6, NIT 2), none triaged. TASK file. Card note. Committed as 53d5ce707 (all hooks passed).

## Commits on wf2/mcengine188 (after merge 28e059388)
- 5d95ed2b2 A (MF-123 prereg + panel record)
- 1ef17af2d B (MB-120 prereg 1)
- da969d998 D (the build; C red evidence is in red3.out, as before)
- 53d5ce707 output review round 1 inputs/outputs, FINDINGS.md, TASK, context-r2.md

## Station pass file
~/Buildo-scratch/push-station/pass/da969d998eb7c7fc1b3608e3fd81e597bccb624e.pass (on D; 53d5ce707 adds records only)

## Protected paths my commits change (checked this time by scripts/analysis/mcbylaws/paths.mjs classify against mcbylaws/protected-paths.json; 81 of 149 changed paths)
- docs/reports/loop-records/1/round-93.json
- docs/reports/panels/MB-120.json, docs/reports/panels/MF-123.json
- scripts/analysis/bylaw-validation/coa-expected/: expected-172.json, expected-4d.json, prereg-MB-120-1.json, prereg-MF-123-1.json
- scripts/seeds/bylaw/layer3-catalogue.json, scripts/seeds/bylaw/switchboard.json
- 72 report goldens under src/tests/fixtures/surfaces/report/ (one fingerprint line each)
- Not protected: docs/reports/storage-gates/MB-27L2-G-STOR.json (false); rows.js (layer23 true, protected false)

## Findings for the grounder (docs/reports/lanes/2026-12-07/mcengine188/FINDINGS.md)
- MED: p1#1 rows.js:361: Object.values on fixed.factDecls has no container guard. p1#2 rows.js:361: there is no detached_house default for buildingType in the coa line. p2#2 coa-mechanism test: the not_buildable case pins the actual reason to null.
- LOW: p1#3 text-row key spaces (the rowOf _sqm->_m2 normalisation). p1#4 silent by_type typo. p1#5 TEXT_ROWS_PATH declared twice. p2#1 btOf cast. p2#3 the split module-path literal (that split is the standing split-names rule 5). p2#5 the test title still says 47.
- NIT: p1#6 exact-array assertion. p2#4 "%s:" spacing.

## UNVERIFIED
- That no output lens other than code-review is owed (the brief says the compliance lens is none, all lists output_off; I did not re-derive it).
- The check-lane-close --outcomes check of the grounder file is not run: GROUNDER.md does not exist yet.
STATUS: grounder owed

# Stage 7 addendum (2026-12-07)
- Fix 7c06c6c97 (test-only): coa-mechanism.logic.test.ts:128 now reads exactly as ruled; the related run is green, 16/16. The check-backlog-task hook refused the first attempt without the card in the diff, so a dated card note was added through the backlog CLI (the task-518 fix 406d9ac1e also carried its card).
- STATION PASS on 7c06c6c97: ~/Buildo-scratch/push-station/pass/7c06c6c97b216463802dd6b408e6dbb282d9b99b.pass
- Nine generator --check runs green at 7c06c6c97 (s7/checks.sh).
- STOPPED: check-lane-close --outcomes rc=1 on GROUNDER-r1b.md (sha 73c48342...): the Grounder header contains the lane name (check-lane-close.mjs:444-445). The file was not edited and nothing was committed. Staged-ready copies are in s7/placed/.
STATUS: blocked (grounder header re-issue owed)

# Stage 8 addendum (2026-12-07)
- Placed GROUNDER-r1c.md byte for byte as docs/reports/lanes/2026-12-07/mcengine188/GROUNDER.md (sha256 03712a54737e300748b656865f4bad8aa9aabe5234ef2310221a0239b5635bac, matches), with TRIAGE.md and STATION.pass from s7/placed/. check-lane-close --outcomes: checked 7 ids, rc=0.
- Records commit b5fd54eac (05683bda4 form), all hooks passed.
- Close (694ad3c39 form): card through the backlog CLI: references to REPORT.md, GROUNDER.md, TRIAGE.md; acceptance 1 to 8 ticked (acceptance 6 claims no p95; the 100-lot first-open timing is task-524's, RR-0906); DoD 1, 2, 3, 4, 5, 7 ticked; DoD 6 (queue rows) left to the orchestrator; DoD 8, 9, 10 open (no principles line on the card); dated close note; Final Summary with the round line and the MED line; status BUILT. This REPORT.md copied into the lane folder.
STATUS: BUILT (not folded; lane claim kept)
