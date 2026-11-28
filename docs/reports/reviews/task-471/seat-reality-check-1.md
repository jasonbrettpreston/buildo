# Seat: reality-check: task-471 plan (PLAN-471-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: board head 767001070 (wf2/board, 39 ahead of its upstream; the plan read c086d5eb3). I ran read-only git, wc and node one-liners that only read. I did not run the runner, hooks or generators. I did not write or edit any file. I did not measure the golden-harness `-S` read.

## Checked and clean
- Crossing, measured with `git log --format=%H%x1f%s <sha> -- . | wc -c`. dbfda68df gives 1,048,217, which is under 1,048,576 by 359. 367e1b929 gives 1,049,487, which is over by 911. Both match the plan, and the commit times are 2026-11-26 15:58:21 and 15:59:54. HEAD gives 1,050,614, which is 2,038 over. The card's 1,050,525 was at c086d5eb3, so HEAD has drifted by 89 bytes. This is consistent.
- Growth, measured:
  - HEAD~200 (2026-11-24) was 1,019,409. That is +31,205 bytes over 200 commits, about 156 bytes per commit.
  - Over the last 14 days the list went from 883,320 (2026-11-14) to 1,050,614, about 11,950 bytes per day. The last 7 days ran at about 11,250 per day. 2026-10-29 was 582,134.
  - At 12k bytes per day, the 64 MB limit (67,108,864) leaves 66.06 MB of headroom, which lasts about 5,500 days, or roughly 15 years. At the faster 156 bytes per commit and about 96 commits per day, it lasts roughly 12 years. This is a real fix, not a deferral.
  - The 1 MB limit lasted 29 days longer than the growth rate alone would suggest only by luck, since it was crossed 2 days ago.
- Other reads, measured:

| Read | Bytes | Share of 1 MB |
| --- | --- | --- |
| assert_schema, `log %H%x1f%B%x1e -- assert-schema.js` | 44,944 | 4.3% |
| link_massing, `log %B%x1e -- link-massing.js` (no ref) | 41,817 | 4.0% |
| load_ravines, `log -- load-ravines.js` | 6,144 | 0.6% |
| link_wsib | 41,299 | 3.9% |
| enrich_parcels and link_parcel_addresses (arithmetic bound, 11 bytes x 5,405 commits) | at most 59,455 | 5.7% |

  The plan's numbers are accurate. link_massing is 41,817 for the unpinned read, while the plan's 35,417 is for the cd6d35d4-pinned read, which is not a conflict.
  - Timing to the 1 MB limit: even if all repo growth landed in one file's log, the largest would take about 80 days to cross. Per-file logs grow far slower than the whole-repo list. The five out-of-scope files are not a near-term risk.
- File sizes, `wc -c`: assert_schema 84,495; link_massing 168,958; load_ravines 143,400; compute_centroids 66,545; enrich_parcels 216,045; link_parcel_addresses 117,214; link_wsib 99,561; refresh_snapshot 35,593.
- Both fail records have the same 3 `FILE` lines, each `failed=1`. Every other station step is rc=0. The tests are `#154 Gate 3 — a peel commit contains only that peel` in assert_schema (expected 0 >= 3), link_massing (expected 0 >= 1) and load_ravines (expected 0 >= 3). That matches the plan.
- Peel counts, using the tests' own filter (`/122_step_optimization/` plus `/pilot N peel [abc]\b/i`) on `git log --format=%H%x1f%s -- .` with maxBuffer 64 MB:
  - pilot 1 gives 3, pilot 2 gives 3 and pilot 3 gives 3. That is 5,254 lines in total.
  - assert_schema (:897, >=3) holds. load_ravines (:1120, >=3) holds. link_massing (:1261, >=1; <=3; and `toBe(3)` at :1266) holds.
  - With the default limit the same call throws ENOBUFS, so the plan's cause is reproduced.
- Cost: the read took 90 ms and about 1.05 MB in the process, and the node process peaked at about 17 MB RSS. That is far inside the 60 s timeout. A 64 MB buffer is only a ceiling, not an allocation, so the worst case is still small.

## Findings
rc#1 LOW The fail-record tip differs from the board tip. Both records say `tip: af9924543` and run in the Buildo-wt-gate375 worktree (2026-11-26 15:51 and 16:06). The plan quotes them correctly as the three-test list, so the claim holds. The redness was seen on a different tip from the one the fix goes on. Smallest change: the red-first step should be shown on the lane base, which the plan already requires. Add no work beyond that.

rc#2 LOW link_massing has a ceiling as well as a floor. It asserts `toBeLessThanOrEqual(3)` and, post-cutover, `toBe(3)`. Today there are exactly 3 peel commits per pilot, so it holds. A later commit whose subject matches `pilot 3 peel [abc]` would break it. This is not a number the plan got wrong, and it is out of scope for the one-line change. Smallest change: none, or note it as a watch item.

rc#3 LOW The bound for enrich_parcels and link_parcel_addresses is arithmetic (11 bytes x commits), not a measured read. The plan marks it that way. It is at most 5.7% of the limit and the corrected figure is 59,455 for 5,405 commits. Smallest change: none.

## Not verified
- The `-SVOLATILE_KEYS` read on the golden-harness file was not run.
- I did not run the runner, so the red and green outcomes of the three tests were not observed here. Their pass condition is the peel counts above, which I reproduced in memory.
- I did not measure the individual `show --name-only` reads or the `firstCommitTime` reads.

STATUS: ready
