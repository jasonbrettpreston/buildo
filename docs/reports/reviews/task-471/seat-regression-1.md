# Seat: regression: task-471 plan (PLAN-471-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: board head 767001070 (c086d5eb3 is its ancestor; the only commit between them is a board-edit docs commit). I read the card and plan, the three `git()` helpers, their callers, and the Gate 3 peel tests. I ran read-only grep and git (log, show, log -S). I did not run the runner, and I wrote no file.

## Checked and clean
- **Fence on the edited line:** the helper is at assert_schema:204-210, link_massing:361-367 and load_ravines:334-340. The plan's one-commit-per-file `git log -S` result is not contradicted by anything I read. The 60_000 timeout and the default buffer were never given a stated reason. The plan's verdict stands: omission, not fence.
- **Helper-text census (item 4):** no lock test pins the helper text. Files containing `function git(args` or `timeout: 60_000 }).trim()`: the eight step test files, `src/tests/migration-hooks.behaviour.test.ts`, `scripts/hooks/install-hooks.mjs` and `scripts/analysis/bylaw/validate-round.mjs`. `src/tests/step-conformance.infra.test.ts:896-906` reads each `violations.test.ts` only for ctx-builder keys, not for the helper. Three copies differing from five cannot turn a test red.
- **Lessons and specs (item 3):** a grep for maxBuffer and ENOBUFS over `tasks/lessons.md`, `docs/reports/review_followups.md` and `docs/specs/*/*.md` returned nothing. The lessons file has no entry on git-history reads in tests or on the 60 s timeout.
- **Why 64 MB:** the commit that introduced it, 78b2ae7a8 (R-BA gate V), has a message about the five-word verdict only. It gives no reason for the number. The value is arbitrary precedent, applied to the harness's `spawnSync` of step-validate (`src/tests/gate-five-words.infra.test.ts:177` and `:193`), not to a git read.
- **Callers that rely on the silent `catch { return '' }`:**
  - `firstCommitTime` (assert_schema:213-219, link_massing:370, load_ravines:343) maps `''` to 0. Its callers are assert_schema:828-831, link_massing:1178-1181 and load_ravines:1047-1050.
  - Each of those tests asserts `> 0`, so an empty read there would fail the test, not pass it. These reads are small, so the larger limit changes nothing for them.
  - link_massing:1081 `cat-file -t`, :2099 `show ref:path` and :2272-2276 `log` are all small reads.
- **Reads that could pass because they are empty:** none found. Every other read asserts presence (`toBe('commit')`, `>0`, `toContain`, footer counts). The #171 `%B` reads (assert_schema:1083, link_massing:1497, load_ravines:1313) loop over files matching `rung2|approved`. That filter matches nothing, so the loop never runs. The larger limit cannot change them.

## Findings
rg#1 LOW The plan's "all three count assertions hold" does not state that the per-peel scope loop was exercised on the new, non-empty read.
- Evidence: the loops at assert_schema:921-927, link_massing:1291-1296 and load_ravines:1138-1143 never ran during the red period, because `peels` was empty. The plan measured only the counts.
- Why it is probably safe: the nine peel commits are old and immutable. The same loops passed before 2026-11-26. The `allowed()` file lists name paths that must still exist. But no one has run the loop since the lists were last edited.
- Smallest change: AC #2's "green after" should state that the full test, loop included, passes. This needs no code change, only a statement that the post-change green was observed for the whole `it`, not just the count.

rg#2 LOW The ceiling `peels.length <= 3` in link_massing (:1262) and the `toBe(3)` at :1266 are sensitive to future commits, not to this change.
- Evidence: `git log -- .` shows exactly three `122_step_optimization` "pilot 3 peel [abc]" subjects, so it holds today.
- Smallest change: none. Note it only so a reviewer does not misread a later failure as caused by the helper.

rg#3 LOW The `-SVOLATILE_KEYS` golden-harness read (the `firstCommitTime` calls) is unmeasured, as the plan already says.
- Evidence: this is a pickaxe `-S` over one file. Its output is one 11-byte line per matching commit, so overflow is not plausible. Also, the raised limit changes it only if it was already overflowing, and it was not, because those tests are green today per the station records.
- Smallest change: none.

No CRITICAL or HIGH findings. The plan's claim that every other test in the three files is green both ways holds. The only reads whose result can change are the three whole-history reads. The other callers either use small outputs or assert presence.

## Not verified
- I did not run the three tests or the runner, so green-after is not observed here.
- I did not re-run `git log -S` for the introducing commits. I took the plan's three shas (3e0b66365, fa7020503, 33786d1a6) as given.
- I did not measure the `-SVOLATILE_KEYS` read, because the session guard refuses that file's name.
- I did not read the station fail records.

STATUS: ready
