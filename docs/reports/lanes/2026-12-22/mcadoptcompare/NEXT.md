# NEXT.md, lane mcadoptcompare, task-559 (ADOPT.COMPARE, MF-147), plan PLAN-559-v2

Lane started 2026-12-22 11:25 EST; worktree /Users/brettpreston_macmini/Buildo-wt-mcadoptcompare, branch wf2/mcadoptcompare, launch commit 482fe9e6a.
Mock pinned: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v32.html sha256 c7bb82118f733c422bef7a1921844aa7f0c7780427289090407175c07d8b51b2.

## Checklist A to F (copied from plan section 19, RR-1242; ticked in order)
| item | met by | Result |
|---|---|---|
| A1 size, file by file | section 13 | pre-plan: expected 153,000, stop 185,000 (registration); measured expected about 90,000, high about 146,000 |
| A2 files and readers first | section 14 | pre-plan: DONE 2026-12-22 (A2-READERS.txt) |
| A3 ids | section 0 | pre-plan: DONE (MF-147, round-288 held; ~/Buildo-scratch/ids/MF-147 and round-288 present at launch) |
| A4 choices settled | sections 5-8 | pre-plan: DONE (A4-SCOPE-RULING.txt; bound four fixes, about 21,000 bytes) |
| A5 7.6 texts | section 4 | pre-plan: DONE; at launch task-562 has not folded a note on the standard (last commit on the file da7dfcf4d), so the note goes directly after line 33 |
| B1 readers traced | section 14 | |
| B2 generators | 6b, 12b | |
| B3 Files line | section 2 | |
| B4 id row with test | not applicable | not applicable |
| B5 size | section 13 | |
| B6 database | not applicable | not applicable |
| B7 traps, failure paths | the tail | |
| B8 no queue or card-file cite | whole plan | |
| B9 prereg ids RULED | section 20 | |
| B10 migration | not applicable | not applicable |
| C1 to C6 | orchestrator and planner | orchestrator |
| D1 to D5 | orchestrator | orchestrator |
| E1 NEXT.md, first checks, wide run | lane, 6a | |
| E2 off-list, size or trial stop to a grounder | lane, 6g, 13 | |
| E3 station before output review | lane | |
| E4 reviewer brief, FIX-CHECK | orchestrator | orchestrator |
| E5 close, fold | orchestrator / close tool | |
| E6 no board write until push | orchestrator | orchestrator |
| F1 counts, result lines, unverified marked | section 22 | |

## First checks (plan 6a)
1. Browser: headless launch through the root runner core 1.59.1 OK (chromium 147.0.7727.15; page.clock present).
2. mobile/node_modules: met as a LINK to the board checkout; own link removed, real folder installed with npm ci --legacy-peer-deps.
3. node v24.22.0 (Spec 98 says Node 22, 98:128): recorded in TRIAL.md.
4. node scripts/analysis/report-schema.mjs --check: green (RS-0 to RS-11 PASS) at 11:26.
5. Wide run: phone npm --prefix mobile run test:ci (the ten files of plan 12c) 10 suites, 315 tests passed; phone typecheck green; root tests run through the pre-commit related run per commit (rule 18).

## Progress
- C0 6517e60e6 11:27:43 (records). C1 613c1828c 11:29:31 (the A1 note; message scope changed from docs(mcadopt-standard) to docs(137_mcqueue): the commit-msg hook refused the planned scope, which has no spec number; the task-558 precedent scope used).
- Trial: PASS (TRIAL.md). Fixes 1 (maps stand-in); bytes 4,990.
- B2 generators: npm in mobile only; lockfile +161 lines; npm ci completes. Off-list paths: none appeared.
