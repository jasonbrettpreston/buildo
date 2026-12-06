reality-check#1 MED: Section 12.4 says "today's three folds" are mcengine130, mcreport503 and mcfix515. mcreport503 has not folded, and the three real folds today are task-130, task-515 and task-512.
Evidence: `git merge-base --is-ancestor wf2/mcreport503 wf2/board` printed 503-NOT-FOLDED. The 503 branch diff against its merge-base b47ab56b1 is 150 paths with 0 hits on task-512's Files, which matches the plan's number. But it is a pre-fold test, not a history check. `git log --merges --first-parent` today shows 5aadfca56, b2aa65e10, 4f5bed7fb and 78b60a0cc (task-130), ce4e644a9 (515), 92e70037c and a64946aa0 (512's own folds).
Fix: Rewrite 12.4 as "task-130 and task-515 folded today; task-503 is checked pre-fold". Give the merge-commit path counts below.

I compared each merge's paths (`git diff --name-only <m>^1 <m>`) with task-512's Files at 04abf9b2b (27 entries), 9c1549a70 and 7a6eee690 (29 entries, identical at the last two). I also compared them with `scripts/analysis/rule-lists.json` and 512's card path. All matching was exact-path with `grep -Fx`; glob entries were not tested.
- 5aadfca56: 3 paths, 0 hits. Pass.
- b2aa65e10: 2 paths, 0 hits. Pass.
- 4f5bed7fb: 2 paths, 0 hits. Pass.
- 78b60a0cc (task-130): 160 paths, 0 hits. Pass. The plan says 164, which is the branch diff against the merge-base and a different measure. The fold itself rewrote 105 `src/tests/fixtures/report-page` and report fixtures, `docs/specs/01-pipeline/133_bylaw_handbook.md`, `69a_mcbylaw_register.md` and `78_optimal_lot_configuration.md`, `docs/reference/*` and `docs/reports/panels/MB-117.json`. None is on 512's Files line.
- ce4e644a9 (task-515): 18 paths, 0 hits. Pass. The code paths are `backlog-lane.mjs`, `137_mcqueue.md` and `backlog-lane.logic.test.ts`, and no generated file was rewritten.
- 92e70037c and a64946aa0 are task-512's own folds. They hit 512's card, its prereg file and the whole Files line (84 paths), so they are not window folds for 512.
- No fold touched `scripts/analysis/rule-lists.json`, so the four keys did not change in any of them.

### reality-check#2 LOW: The plan's own tests (FW3, "writers rewrite generated files") guard a case that no fold today exercised, while 512's Files line holds two generated pages.
Evidence: 512's Files includes `docs/reports/generated/127-surface-registry.md` and `127-surface-review-queue.md`, both generated. Fold writers are listed at `scripts/analysis/backlog-fold.mjs:114` (rules page) and following. No fold today rewrote the 127 pages, apart from 512's own fold.
Fix: Have FW3 or a census line say whether the 127 pages are a fold writer output. If they are not, the fixture case is only synthetic.

### reality-check#3 MED: Part B's reason for the exemption is real, but `--stat` does not show it.
Evidence: `git diff --stat 04abf9b2b a64946aa0 -- mobile/assets` printed `adaptive-icon.png Bin 33961 -> 15982`, `icon.png Bin 54036 -> 34639`, `splash-lockup.png Bin 0 -> 12995`, and "0 insertions(+), 0 deletions(-)". The review diff uses `DIFF_ARGS` (`scripts/analysis/rule-lists.mjs:39`), which carries `--text`, so the binary bytes are counted as text. That is about 88k bytes removed plus 63.6k added, 151,613 bytes in all, before any inflation from non-text bytes. The 80,000-per-part cap in Spec 137 7.1 makes that decisive. I did not run `--review-diff`, so the exact character count is UNVERIFIED.
Fix: Quote the byte total and the `--text` cause in section 3B. The plan gives no number.

### reality-check#4 LOW: Part A's sentence has clauses the script does not support.
Evidence: `station.sh:46` fails the run only if HEAD changed or `dirty()` is non-empty at the end. A write that is reverted before the end passes, and a commit made inside the run changes HEAD and fails. `status` (`:23-28`) reports pass or fail by HEAD sha plus the lock. "In the background" is a runner choice; the script is foreground and takes `SUITE.lock` (`:38`, one suite at a time).
Fix: Keep the clause "the station fails a run whose worktree changed". Optionally add "one suite at a time on the machine", which the script enforces and the sentence omits.

### reality-check#5 LOW: The 45,000-character estimate is probably low but stays under 80,000.
Evidence: The task-498 fold, with the fold tool and its tests, was 260,078 characters in total, of which 76,197 were `backlog-fold.mjs` and its test. The task-515 fold's code diff is 8,121 characters. Today `backlog-fold.mjs` is 36,601 characters and its test file is 38,310 (31 cases, about 1.2k each). Part C adds 8 cases, a rewrite of F3 and FO1, and a roughly 8-10k function. With -U3 context, the part C diff is more like 35-40k than 30k.
Fix: Say "about 45-55,000". The one-part conclusion stands.

### reality-check#6 NIT: The decoded-pixel citation is slightly off.
Evidence: `src/tests/surfaces/brand-images.logic.test.ts`, in `describe('(g) the written assets')` at :125, has icon at :135, adaptive at :145 and splash-lockup at :150, plus a planted case at :155 and a not-task-313 case at :160. The plan says :125-161.
Fix: None needed beyond the exact lines.

Checked and found sound:
- All three image files are tracked on the board: `icon.png`, `adaptive-icon.png` and `splash-lockup.png`. `brand-images.ts:135` is the `ASSETS` map, and :203 writes them.
- `favicon.png` and `splash-icon.png` are tracked, not in the `ASSETS` map, and are only named in `app.json` (favicon). The plan correctly leaves them in review, and the generator's stills go to a separate `dir`.
- Part A: lanes ran the station themselves today. `lanes-20261206/mcfix515/station-wait.sh` loops `station.sh suite` and writes `station-runs.log` ("run 1 exit 0"). `station-run1.out` shows STATION PASS, and `station-refused-unclean.out` shows the unclean refusal. `mcengine130/station.out` and `station2.out` exist, and `mcreport503/station.out` too. Who invoked the other runs is UNVERIFIED.
- `station.sh` line cites :23 (status) and :46 (worktree changed) are exact.
- Question 2, last-week pairs: on exact paths, task-499 (41 entries) and task-508 (188 entries) have 0 overlap with the task-498 fold (54 paths, 51177d4d9). task-509's Files (15 entries) have 0 overlap with the seven folds in its span (712777a37, ec383fa77, 7ee9b9c24, cfac25e96, e1b63a403, 978bef833, ce77f694c). Whether each lane was in its review-to-close window at fold time, and glob entries, are UNVERIFIED. I found no pair the narrowed rule would have wrongly passed, and no refusal it should have made.

STATUS: DONE
