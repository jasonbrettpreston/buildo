# REPORT: lane mcreport132, task-132 (MF-119), session 1, 2026-12-18
Status line (Spec 137 rule 3): mcreport132 lane · Options 3 and 4 on the report page · BLOCKED at the plan section 8 size stop after C1b

## Commits (wf2/mcreport132, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport132)
- C0 baa6aee03: prereg-MF-119-1.json (round 278), docs/reports/panels/MF-119.json, card note. Hooks green.
- C1a b372fd220: roofArmOf/roofFlags (project.ts), the Option 3 hide by data (FLOOR_TYPES), by-law list and Sides on the title-arm roof, pictures roofOf, core labelOn; twenty flags; o1/o2 cost badge, rate and B10.5 removed; landing fills; R0, R1, R7, digest; re-pins. Red: docs/reports/red-evidence/MF-119/c1a-red.txt (16 failing). Hooks green.
- Merge 7893ed99e: the named board commit 1d7c2f6e2 (task-553 card file only).
- C1b 2c0e9066a: the Option 3 body (160 parts), owed and re-tags (task-553, task-277, NO TASK), the Option 3 name and loader copy, payload_only, landing, R2 to R4, R7 storeys, the other C1b pins; five off-list tests re-pinned and added to the Files line (orchestrator decisions 2026-12-18, not rulings). Red: c1b-red.txt (31 failing in 9 files). Hooks green; final wide related run 2,531 passed, 0 failed; phone 85 suites passed.

## STOP
Plan section 8 measured projection: 259,524 + (73.7k + 30k) x (190,361 / 77,500) = 514,244 > 320,000 (RR-1192 item 2). D(C0..C1b) is the --review-diff output at 2c0e9066a (34 files); D(C1b) is git diff 7893ed99e..2c0e9066a over the same files. Reported to the orchestrator; C2 and C3 not started.

## Items for the output-review grounder
1. Dev read-only check met from the saved GO-2 file record (~/Buildo-scratch/dbjobs/MB119-GO2/dev/c3-rows.tsv:360926, :361071, :361101-361102; PASS.txt line 1, 2026-12-07): the orchestrator's reading, not a ruling (DEVCHECK.md).
2. "Option 3 hidden, o3 only" met by data: FLOOR_TYPES = building types with units above the pinned houseplex_min_units (building-types.json, logic_variables.json), no option id in code.
3. Lock R2b narrowed (increment5-fitted-family): copy and units_flat always red, allow-list gone, base row only on roof_flat_<o>, pitched member only on roof_pitched_<o>, flags must exist, both arms together; planted reds.
4. Sides, version-line and From the side label pins: exact o3 rows at C1b (label values when roof_flat_o3 / roof_pitched_o3, word when side_o3, per plan 2.4); o4 rows owed at C2.
5. report-schema.logic.test.ts gap pin stood red at C1a (b372fd220); the plan's readers line for it (card :723) was wrong; re-pinned at C1b with the C1a figures in the comment.
6. B10.5 kept placed through a not-a-gap owed entry on o1 (TG4 43 to 42), grounder section D.
7. The twelve roof_none parts tagged "NO TASK (not a gap: the roof_none text beside a bound value, RR-0741 (a))".
8. Wide-run method: a temporary marker line in project.ts, core.ts, data.ts and every src/scripts test reading report-page.json, report-presentation.json or the schema doc by path, staged only for station.sh precommit, removed after (grep count 0; staged name list identical before and after).
9. Point B (RR-1195): o3 Building bigger steps tagged task-553.

STATUS: blocked

## Session 2 (2026-12-19), resumed at C2 after RR-1199
Status line (Spec 137 rule 3): mcreport132 lane · Options 3 and 4 on the report page · BLOCKED before the C2 commit (one non-test path off the Files line)
- 13:40 start; re-claim ok.
- C2 build in the tree, 13:40-14:00: o4 30 -> 163 parts; owed 42 -> 34 (o4 11 -> 3); page-text 4 keys; renderers (web Tile panel, Toggles two openers, phone unit opener); landing o4 own section; fixture o4 keys; Spec 126 note item 20; regenerations: seed/schema/fields --check pass, report-capture 72 goldens, page-capture 50 goldens (43 changed), props written, emit-mobile-surfaces --check "surfaces ok (8 surfaces, 55 goldens)", surface-registry --check "clean — no drift (182 rows, 182 descriptors)", rule-lists page --check "is current", typecheck pass; phone test:ci "Test Suites: 85 passed, 85 total / Tests: 1539 passed".
- Wide run 1 (13:48-13:52): STATION PRECOMMIT FAIL 30f80a443b28; 33 failed in 10 files, all on the Files line (no off-list red, so no Files-line test additions this session).
- Wide run 2 after the test edits (13:57-14:01): STATION PRECOMMIT PASS 4a5abda4abe4; "Tests 3544 passed | 31 skipped | 1 todo".
- C2 red attempt (14:02): refused; "Test Files 11 failed (11) / Tests 47 failed | 607 passed (654)"; docs/reports/red-evidence/MF-119/c2-red.txt.
- STOP (14:04): check-task-files refuses scripts/surfaces/_schema/report-page.schema.json (the page tree schema's brief pattern must admit SUITE, plan 2.4 brief SUITE; task-525 VIEW-S precedent). Not a test; needs an orchestrator decision. Nothing committed this session.
STATUS: BLOCKED
- 14:07-14:08 C2 committed 1882235b7 by the orchestrator decision (not a ruling; grounder Sonnet-Ground-132-schema ALLOW): schema path on the Files line with the dated note in the same commit; SUITE both-ways pin; "page goldens current (50 and the landing sample)"; hook "Tests 1022 passed (1022)".
- For the output reviewer (C2): the schema diff is two hunks only (pattern |SUITE, dated $comment note); the both-ways pin (SUITE passes; SUITE.1, SUITE2, SUIT, SUITES fail); goldens re-stamped, check clean; the Files-line note in the same commit.
- The evaluated enum (card :881, schema :43) is not due: plan section 12 withdraws round 1 note 1 (card :549); plan 2.4 keeps bigger.answer pending estimated; RR-1192 item 1 moves the Not yet evaluated texts to task-552.
- 14:08-14:27 C3 built in the tree; wide run 3 "STATION PRECOMMIT PASS 75194e37edb1", "Tests 3612 passed | 31 skipped | 1 todo (3644)". Off-list tests added to the Files line (test-only, dated note): mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, src/tests/surfaces/report-mobile.logic.test.ts, src/tests/surfaces/web-landing.ui.test.tsx.
- STOP 14:27: src/components/surfaces/web/sampleScene.ts (not a test, off the Files line) needs a one-line change: the landing scene reads the title part alone; check-task-files refuses it.
STATUS: BLOCKED
- 14:26-14:28 C3 red attempt: refused, "Test Files 5 failed | 1 passed (6) / Tests 13 failed | 333 passed (346)" (docs/reports/red-evidence/MF-119/c3-red.txt).
- 14:28-14:29 C3 committed cfa94a6ec (the sampleScene.ts path on the Files line with the orchestrator's dated note, same commit; grounder Sonnet-Ground-132-samplescene ALLOW; the panel record MF-119.json notes the two Files-line decisions); hook "Test Files 24 passed (24) / Tests 785 passed (785)"; web-landing.ui.test.tsx (57 tests) green, its cover markup test (:703) included.
- Phone suite after C3: "Test Suites: 85 passed, 85 total / Tests: 1539 passed, 1539 total".
- Is-it-current checks: emit-mobile-surfaces --check "surfaces ok (8 surfaces, 55 goldens)"; generate-surface-registry --check "[surface-registry] clean — no drift (182 rows, 182 descriptors)"; rule-lists page --check "rule-lists: docs/reports/generated/rule-lists-by-kind.md is current".
- 14:29-14:41 station suite on cfa94a6ec (clean worktree): "STATION PASS cfa94a6ec -> /Users/brettpreston_macmini/Buildo-scratch/push-station/pass/cfa94a6ec388173f0531751139f96763198ea967.pass"; PASS file: "RESULT: PASS", "sha: cfa94a6ec388173f0531751139f96763198ea967", "tip: 5d9c6230aa4d7ca66bf08fb921c59243c518cbf9", "at: 2026-12-19T19:41:00Z".
- Review diff (node scripts/hooks/check-lane-close.mjs --review-diff task-132, task id only, no size flags): rc=0, 437,620 bytes, saved as docs/reports/lanes/2026-12-18/mcreport132/in-out-single.txt with TASK.
- 14:41 inputs commit 7e7a7d9f3 (TASK, in-out-single.txt, card note; form of 6c0df7427). Reviewer prompt printed to REVIEWER-PROMPT.txt in the lane folder. Reviewed head: cfa94a6ec388173f0531751139f96763198ea967. REPORT.md is copied into the lane report folder at the closing commit.
STATUS: RUNNING (waiting for the orchestrator's reviewer)

## Output review round 1 (single form; grounder Sonnet-Reviewer-132-Out, Reviewed 7e7a7d9f3): 3 confirmed (review#1 LOW, review#2 LOW, review#3 MED), 5 dropped
- review#3 phone red by a run (fix/hold-at.sh, hold-at2.sh): C2 held parent "Tests: 2 failed, 37 passed, 39 total"; C3 held parent first run "Tests: 7 failed, 156 passed, 163 total" with reportScreen.mount.behaviour green.
- For the fix check: the mount test's C3 edit could not fail (a widening of the legacy guard); the fix commit adds a positive check that the served page shows the Sources sentence; second held run "Tests: 8 failed, 155 passed, 163 total", the mount test now failing; on the real tree "Tests: 34 passed, 34 total".
- review#1: the exemption narrowed to the key legal.line, both ways (planted legal-role part with 95% under another key fails). review#2: o4.size.value, o4.row.max, o4.row.homes compared with the stored rows, all hold, each sent on at least one case.
- Wide related run before the fix commit: "STATION PRECOMMIT PASS 1a9455bab688", "Test Files 93 passed | 6 skipped (99) / Tests 3340 passed | 31 skipped | 1 todo (3372)".
- Fix commit 0ae5b0f58 (test files, the two red-evidence files, and the card: check-backlog-task refused the commit without the card, "task-132 is named in the trailer but its file ... is not in the same diff", so a card note was staged); hook "Test Files 2 passed (2) / Tests 119 passed (119)". Phone suite: "Test Suites: 85 passed, 85 total / Tests: 1539 passed, 1539 total".
- Station run 1 on 0ae5b0f58 (14:59-15:19): STATION FAIL; two spawn timeouts unrelated to the card (bylaw-s8-check.infra determinism: a spawned --check returned null, the TZ re-run; mcbylaws-loop-realdata: spawnSync node ETIMEDOUT); re-run unchanged as the task-551 close did.
- Station run 2 on 0ae5b0f58, unchanged (15:21-15:34): STATION PASS 0ae5b0f58 -> ~/Buildo-scratch/push-station/pass/0ae5b0f580e4bc9fa9a7742255cc2fece26b1bbb.pass. Waiting for FIX-CHECK.md (signed by the reviewer, not the lane).
- Step 7: STATION.pass is the 0ae5b0f58 PASS file. The reviewer's first file passed the dry run before the fix but was not saved before it (an orchestrator sequencing error); after the fix save-report refused review#1's quote ("the quote is not on src/tests/surfaces/report-shell-fields.logic.test.ts:48"), because the fix rewrote that line. The reviewer re-issued its file with review#1's cite moved to line 47, all else unchanged (the task-541 form; route ruled by grounder Sonnet-Route-132-save). save-report: "saved docs/reports/lanes/2026-12-18/mcreport132/GROUNDER.md (5215 bytes)", "GROUNDER.md checked in the single form for lane mcreport132"; "saved docs/reports/lanes/2026-12-18/mcreport132/FIX-CHECK.md (2785 bytes)", "FIX-CHECK.md checked for lane mcreport132". TRIAGE.md: review#1, review#2 and review#3 fixed:0ae5b0f58.
STATUS: closing (BUILT at the closing commit)
