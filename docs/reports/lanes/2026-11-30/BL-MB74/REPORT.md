# BL-MB74 REPORT (task-74, MF-104) — session 1, stopped before the task-474 fold

## Landed (real hooks, no bypass)
- 42e543fcf docs(135_mcfrontend_decisions_register): MF-104 queue row, prereg and panel record (task-74 commit 0)
  Files: .cursor/MCFRONTEND-QUEUE.md (MF-104 row at the end of Phase 2; Next free id MF-105 by dated note),
  scripts/analysis/bylaw-validation/coa-expected/prereg-MF-104-1.json (round 219; rules FE-05, FE-06, FE-18, FE-41; no by-law move; report moves in expected_other_moves),
  docs/reports/panels/MF-104.json, the task file (dated note by backlog CLI), docs/reports/reviews/task-74/context-r2.md.
  Ids claimed: ~/Buildo-scratch/ids/MF-104, ~/Buildo-scratch/ids/round-219.
  Hook result: GATE OK; POLICY CHECKS OK; related run skipped (no src/scripts source staged). Output: commit0.out.

## Built in the worktree, NOT committed (plan section 6: commits 1 and 2 land after task-474 folds)
- seed-report-v2.mjs: one status_text line not_evaluated:lot_size_implausible = "Not yet evaluated"; --write regenerated report-presentation.json only (1 line); --check clean; report-schema.mjs --check clean (RS-0..RS-11 PASS).
- src/lib/report-projection/project.ts: LOT_SIZE_IMPLAUSIBLE exported; one window test per lot; gated, then hidden (stays hidden), then the lot-size reason; lot-size reason wins; parcels lot_size_sqm parts not sent; lineage flag reuses the value; comments at :87 and Lineage.options edited.
- src/lib/parcels/consumer-lookup.ts: one line, lot_size_sqm and lot_size_sqft null outside the window (default iv).
- src/lib/parcels/what-we-checked.ts: one line plus the import, no area line outside the window (default iii).
- docs/specs/02-web-admin/126_maxbld_surface_standard.md: 11a.3 dated note 2026-11-30 after the last note (no test path in it: naming the test in the spec moved the generated system map, which is on no Files line).
- src/tests/report-lot-size-rule.logic.test.ts: L1-L11 and the L12 todo (staged, not committed).
- npm run typecheck clean; eslint clean on the four code files.
- Copy of the whole uncommitted diff: WIP-after-commit0.patch (sha256 12a5c190a96b).

## Red evidence (refused commit attempts, nothing landed; copies in docs/reports/reviews/task-74/, uncommitted)
- red-L1.out: L1 alone staged; 1 failed at the designed assertion "expected undefined to be 'Not yet evaluated'".
- red-L2-L11.out: full test file staged, registry line on disk, no rule: 36 failed, 15 passed, 1 todo; every failure at a designed assertion (L2, L3, L5-L11).
- red-L4-planted.out: full test file staged, the rule on disk with a planted `<=` at the minimum: only L4 (50 m2 case and the inside property) failed; 49 passed, 1 todo. This also shows L1-L3 and L5-L11 green against the built code (not yet a landed green).
- No green yet: green is the landed commit, after the fold.

## Waits for card 9 (task-474) to fold to wf2/board, in the plan's order
1. Bring wf2/mb74 to the post-474 board tip (orchestrator; the lane runs no checkout/reset/rebase). The uncommitted work above must survive or be re-applied from WIP-after-commit0.patch.
2. Re-run seed-report-v2.mjs --check and report-schema.mjs --check on that tip.
3. Commit 1: the L1-only test file, the seed line, report-presentation.json, then the two capture tools (report-capture.ts, then report-page-capture.ts) restamp the 105 goldens; byte proof docs/reports/reviews/task-74/restamp-fingerprint-only.txt must read "other changes: 0" (fingerprint, props files, web_landing.sample.json compared against the post-474 tip). Then the commit through the real hooks (green = its hook tail).
4. Commit 2: L2-L12 added, the code in project.ts, consumer-lookup.ts, what-we-checked.ts, the Spec 126 note, the red outputs, task file status; related-tests run of project.ts before/after per Spec 00 10.2 comes from the hook on staged project.ts (admin-report-preview-live, engine-inputs-bind, report-projection-settings, consumer-parcel-lookup ST3, control-panel, golden-parity, customer read, lookup route, legacy-hide, what-we-checked tests must stay green unedited).
5. Station suite, then output review inputs (code-review lens, context-r3 via backlog-brief.mjs); the review tool itself is run by the orchestrator (RR-0612 item 1).

## Refused
- lane-guard B1 refused one Bash heredoc that carried the test runner's name (the test file import); the file was written with the Write tool instead.
- One planted red attempt was refused by the system-map drift lock (the spec note named the new test path); the path was removed from the note and the attempt re-run.

STATUS: commit 0 landed; commits 1 and 2 built and proven red in the worktree, waiting on the task-474 fold.
# BL-MB74 REPORT session 2 (task-74, MF-104), 2026-12-01

## Step 2: checks on the tip fcf27465a
- seed-report-v2.mjs --check: "seed-report-v2 current" exit 0. report-schema.mjs --check: "report-schema current; RS-0..RS-11 PASS" exit 0.

## Step 3: commit 1 LANDED
- 5f90d6a1c test(126_maxbld_surface_standard): task-74 commit 1, the lot_size_implausible sentence in the registry and the 105 goldens restamped (111 files).
- Contents: L1-only test file, seed-report-v2.mjs line, report-presentation.json (1 line), 72 report goldens + 32 page goldens + web_landing.sample.json (restamped by report-capture.ts then report-page-capture.ts), docs/reports/reviews/task-74/restamp-fingerprint-only.txt, red-L1.out, task file (CLI note).
- Hook tail (commit1.out): related run "report-lot-size-rule.logic.test.ts (1 test) ... Tests 1 passed (1)"; GATE OK; POLICY CHECKS OK (commit-msg).
- Byte proof line: "golden files changed: 105; props files changed: 0; fingerprint-only changes ...: 105; other changes: 0" (tool ~/Buildo-scratch/lanes-20261130/BL-MB74/tools/byte-proof.mjs).

## Step 4: commit 2 REFUSED by the pre-commit related run (nothing landed)
- Output: ~/Buildo-scratch/lanes-20261130/BL-MB74/commit2-refused.out. 1 failed | 785 passed | 15 skipped | 1 todo. All of L1-L12 passed.
- Failure: src/tests/report-checked-producer.logic.test.ts:214 (N-2, task-267): expects lotLines({lot_size_sqm:'0.6'})[0] to be { key: 'area', value: '6 sq ft · 1 m²' }. Default iii (what-we-checked.ts:120, area line only inside 50..5,000 m2) now drops that line, so the test gets the limits line.
- Why stopped: the fix is an edit to report-checked-producer.logic.test.ts, which is NOT on the Files line, and plan section 5 lists "what-we-checked and its test" as must stay green unedited. Plan missed this pin. Needs a plan/Files-line ruling: e.g. add that test file and change the N-2 0.6 case to an in-window area (the rounds-below-1 guard is unreachable inside the window), or keep the <1 m2 case asserting no area line.
- State: commit 2 files are STAGED in the index (task file with the commit 2 CLI note, red-L2-L11.out, red-L4-planted.out, Spec 126 note, project.ts, consumer-lookup.ts, what-we-checked.ts, full test file). Message at msg2.txt.

## Step 5: not started (needs commit 2 and a clean tree). No station run, no review inputs.

## Refused / outside the plan
- Pre-commit hook refusal above (final; not routed around).
- Untracked mobile/node_modules symlink (orchestrator's link) is in the worktree; the station's "clean" check may count it.

STATUS: blocked: commit 1 landed 5f90d6a1c; commit 2 refused by an off-Files-line pin (report-checked-producer.logic.test.ts:214 N-2), needs a Files-line ruling.

## Continuation after the orchestrator decision on N-2 (MORNING-DECISIONS.md:3319, 2026-12-01)
- Files line: src/tests/report-checked-producer.logic.test.ts added to the description Files line by `backlog task edit task-74 --description` (tool ~/Buildo-scratch/lanes-20261130/BL-MB74/tools/add-files-entry.mjs reads the current description and appends only the one entry; check "description equal apart from the entry: true"). Dated note appended by the CLI citing RR-0612 2a and the decision.
- N-2 test-only edit (report-checked-producer.logic.test.ts:213-216): 0.4 m2 no area line (kept); 0.6 m2 no area line; LOT fixture size 246.40 m2 gives { key: 'area', value: '2,652 sq ft · 246 m²' } (the same value the file already pins at :91). No code change.
- Commit 2 LANDED: e02814617 feat(126_maxbld_surface_standard): task-74 commit 2, lots outside 50 to 5,000 m2 show Not yet evaluated ... (9 files). Hook tail (commit2.out): "Test Files 21 passed | 3 skipped (24); Tests 786 passed | 15 skipped | 1 todo (802)"; GATE OK; POLICY CHECKS OK (commit-msg): 5 file(s). The first refused attempt is kept at commit2-refused.out.
- Station (worktree clean except the untracked mobile/node_modules link): "STATION PASS e02814617 -> /Users/brettpreston_macmini/Buildo-scratch/push-station/pass/e02814617356fcd090bdfcc652a21d2c6201f0c0.pass" (every step rc=0: mcbylaws-gate, step-validate-staged, step-validate-all, spec-split, typecheck, mobile-typecheck, mobile-tests, suite). Run dir ~/Buildo-scratch/push-station/runs/e02814617-20261201-073510; log station.out.
- Review inputs (built after the PASS; uncommitted; review tool NOT run):
  - docs/reports/reviews/task-74/context-r3.md (backlog-brief.mjs, sha256 a32d074bf5de)
  - diff: ~/Buildo-scratch/lanes-20261130/BL-MB74/review-r1/diff-task-74.patch (sha256 1ec2e197909e; 13 files; made by tools/make-diff.sh = the brief's command plus the new Files entry; base 503fdee31 = first board commit holding @lane-BL-MB74)
  - docs/reports/lanes/2026-11-30/BL-MB74/in-out-code-review-p1.txt (rule-lists.mjs lens-input, template lens-code-review.md, one chunk, part 1 of 1; sha256 b955272cd7b3) and docs/reports/lanes/2026-11-30/BL-MB74/TASK (task-74)
  - Run the review tool with: in-out-code-review-p1.txt, out name out-code-review-p1.txt.
- Outside the plan, for the orchestrator: the base 503fdee31 is the task-474 merge commit on the board, so the brief's range diff also carries task-474's later changes to shared Files-line paths (.cursor/MCFRONTEND-QUEUE.md +10/-2, Spec 126 +6 of which 2 are task-74's, web_landing.sample.json 1 line). That comes from the prescribed command; not trimmed by hand.

STATUS: done: commits 1 (5f90d6a1c) and 2 (e02814617) landed; STATION PASS e02814617; review inputs built, review not run.

## Close (2026-12-01, after the orchestrator's round-1 ruling)
- GROUNDER.md and TRIAGE.md copied unedited (cmp identical) into docs/reports/lanes/2026-11-30/BL-MB74/.
- Form check (tools/check-outs.sh, the BL-MCWEB474 script with paths changed): "OK 1 outputs".
- Records commit LANDED: a55fb7201 (lane folder: TASK, in/out-code-review-p1, FINDINGS.md, GROUNDER.md, TRIAGE.md, REPORT.md, STATION.pass of e02814617; context-r3.md; task file with the three --add-ref lines by the CLI). Hook tail: commit3.out, exit 0.
- Closing commit REFUSED by check-lane-close (attempt 1 of 6; close-refused-1.out). Exact words:
  1. "check-lane-close: task-74: out-code-review: chunk 1 of 1 (.cursor/MCFRONTEND-QUEUE.md, backlog/tasks/task-74 - ...md, docs/reports/panels/MF-104.json, ...) is not what git diff prints for its paths (first difference at character 36608; the diff is made with the command in the brief: rule-lists.mjs DIFF_ARGS, merge-base to HEAD)"
  2. "check-lane-close: task-74: out-code-review: the round-1 output binds at e02814617 (the commit it reviewed); 0 covered path(s) changed after it (): a fix that touches non-test code needs the whole-range round 2 at HEAD (every output re-made under the same names; the narrowed round 2 is task-414)"
  3. "check-lane-close: GROUNDER.md: Grounder "Cairn-Ground-MB74-R1" is the same as Lane "BL-MB74" (or contains or is contained in it); a separate agent must ground" (and the same for the lane name check)
- Cause of 1 and 2: character 36608 is the index line of the task file. The records commit a55fb7201 changed the task file (the three refs), so base..HEAD for it no longer matches the reviewed diff. The test-only skip does not apply: 0 covered paths changed, and roundSkip needs at least one. The CLI cannot put the file back byte for byte because it rewrites updated_date. The fix is one of: a non-CLI restore of the task file to its e02814617 blob (against the never-hand-edit rule), or round 2. Both need the orchestrator. Lesson: the refs belong in the closing commit, not the records commit.
- Cause of 3: the grounder name holds "MB74", so it is read as containing the lane name. Only the grounder can fix GROUNDER.md (a new name in its header); the lane must not edit it.
- State: HEAD a55fb7201. The task file is STAGED with status BUILT, ACs 1-8 ticked, DoD ticked except #6 (queue row not moved, per the no-queue-change instruction), Final Summary with "Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/lanes/2026-11-30/BL-MB74/GROUNDER.md; triage docs/reports/lanes/2026-11-30/BL-MB74/TRIAGE.md". Closing message: msg4.txt.

STATUS: blocked: close refused (review diff vs task file moved by records commit a55fb7201; grounder name contains MB74); needs the orchestrator's choice.

## Round 2 prep: stopped (2026-12-01)
- backlog/ cannot be left out of the reviewed diff. scripts/hooks/check-lane-close.mjs:931-935: `const cov = all.filter((p) => coveredBy(entries, p));` then `expectedPaths = cov.filter((p) => !matchesAny(exempt, p));`. The task file is on the Files line and is not in the board table's exempt list (rule-lists.json exempt: docs/reports/lanes/**, docs/reports/reviews/**, the golden globs, two generated 127 files, mobile/package-lock.json). So it is an expected path. Leaving it out is refused at :128 "changed file(s) of the task range are in no chunk, so the review never saw them". The optional list (:936, docs/reports/ and backlog/) only excuses paths that are NOT covered by the Files line (:127 extra check).
- What the check compares: the range is L..HEAD, and a hook's HEAD is the parent of the commit being made (:928 `git diff --name-only L HEAD`; diffOf L..HEAD at :937). So CLI edits STAGED in the closing commit itself (status, Final Summary, refs) do not move the reviewed material. Only a commit between the review tip and the close moves it, as a55fb7201 did. A round 2 made at a55fb7201 with the task file in it would bind if the very next commit is the close. This is my reading of :928-937, not run.
- Nothing built. Index unchanged (task file staged with BUILT). HEAD a55fb7201.

## Round 2 inputs built at a55fb7201 (2026-12-01)
- Diff: ~/Buildo-scratch/lanes-20261130/BL-MB74/review-r2/diff-task-74.patch (sha256 2f51c2039aeb; 13 files, task file included; base L 503fdee31). It is byte-equal to the close check's own regeneration: git --literal-pathspecs diff DIFF_ARGS L HEAD -- <covered minus exempt paths>, checked by a node script: "expected paths 13 equal: true".
- Context: docs/reports/reviews/task-74/context-r4.md (backlog-brief.mjs, sha256 270d10a351f4; untracked).
- Input: docs/reports/lanes/2026-11-30/BL-MB74/in-out-code-review-p1.txt, overwritten under the same name (one chunk, part 1 of 1; sha256 901dce2b1cda; modified, uncommitted). Output name for the tool: out-code-review-p1.txt. The round-1 out, FINDINGS, GROUNDER and TRIAGE still sit in the folder until round 2 overwrites them.
- Index untouched: the tools did not need a clean index; the task file is still staged (BUILT).
- Open for the orchestrator: the brief says the round-1 grounder and outcome files are kept outside the folder and named by one "Review round 1: ..." line in the Final Summary, in a commit of its own before the closing commit. That would touch the task file, which today's rule forbids. The staged Final Summary already holds the round 1 line, so it may need to sit in the closing commit.

## Round 2 ruled and close (2026-12-01)
- Round 2: out-code-review-p1.txt VERDICT PASS, 2 findings. Grounder Slate-Check-R2 rejected both. GROUNDER.md and TRIAGE.md were copied unedited from grounder-r2/ (cmp identical). Form check: "OK 1 outputs".
- The round 1 grounder and triage are kept outside the folder: docs/reports/reviews/task-74/GROUNDER-OUT-r1.md and TRIAGE-OUT-r1.md (byte-equal to grounder-r1/ and to a55fb7201's copies). The Final Summary's "Review round 1" line names them, set by the CLI in the closing commit.
- The closing commit holds the records (lane folder, context-r4.md, the two r1 files) and the task file (BUILT).
