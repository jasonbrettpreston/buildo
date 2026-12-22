# NEXT.md, lane mcadoptcompare, task-559 (ADOPT.COMPARE, MF-147), plan PLAN-559-v2

Lane started 2026-12-22 11:25 EST; worktree ~/Buildo-wt-mcadoptcompare, branch wf2/mcadoptcompare, launch commit 482fe9e6a.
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
- C2 63222b6b7 11:51:43 (trial; the card file joins every work commit: check-backlog-task refused C2 without it, remedy taken). C3 bae4660b9 11:59:47 (tool). C4 324d35fb1 12:02:52 (card test). C5 765d64e29 12:08:49 (measure spec, config, Spec 98 note).
- C5b 35c3d8878 12:10:24 and C5c 61364fb8b 12:12:04: two tool corrections found by reading the baseline runs before any table was committed (the record line of plan 8; the mock path written from ~). Those runs' tables were removed uncommitted.
- Measure flags (plan 7d, read from npx expo start --help, Expo CLI 58.1.22): --web --port 8099 --localhost, env CI=1, BROWSER=none, REPORT_COMPARE_WEB=1, two placeholder public supabase values. The spec loads the tool by a dynamic import of its file URL (the runner compiles the spec to CommonJS; a static import of the .mjs failed with exports is not defined).
- A subset trial run (o1, o7; states slow and part; 36 layouts, 1.5 min) passed into a scratch folder, not committed.
- C6 baseline run: 10 measured options passed in 24.8 s; 13 tables (10 full, 3 stubs o5, o6, o8). Header counts (map / text / unpaired / failed): o1 9/23/153/34; o2 9/24/148/35; o3 8/22/134/32; o4 8/19/139/28; o7 8/20/100/29; o9 8/9/96/19; o10 8/19/101/29; o11 8/18/106/28; o12 8/18/106/28; o13 8/18/106/28.
- Label grep (plan 8): 20 label strings taken from the live mock in memory (208 candidates, option-1 at rest); 1 of 20 matched, only inside a mock data-key value (the key BUILD_CARD_PAIRS.Height holds the word); with every key value blanked, 0 of 20. No mock text in any table. Recorded for the grounder (M7: keys are allowed in rows, plan 7b).
- The C2 red evidence had absolute paths under the machine user folder from the runner's error text; written from ~ in C6 (text otherwise unchanged).

## Checklist results so far
- B1 readers traced: no reader of plan section 14 was edited; the station is the check (pending).
- B2 generators: npm in mobile only (lockfile +161, npm ci completes); no other generator run; no off-list write appeared (git status clean of off-list paths at every commit).
- B3 Files line: every changed path is on the Files line, plus the launch review context (docs/reports/reviews/task-559/context-r3.md, named by the brief) and the lane folder.
- B5 size: review diff 114,892 bytes after C5 (stop 185,000); tables, lockfile and lane folder exempt.
- B7 traps: trap 11 met (one pass, suffixless first run); trap 2 met.
- B8: no queue or card-file cite in any work file.
- E1 done. E2: no stop met (trial within bound; size under stop).
