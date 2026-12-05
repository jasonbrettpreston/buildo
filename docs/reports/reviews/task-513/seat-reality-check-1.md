reality-check#1 MED | task-513 plan section 5 (Red/Green) and section 6 steps 2, 3 | the plan's red/green command is one a lane cannot run
The plan says red and green are `npm run test -- <the two files>`. task-471's lane was refused that form. docs/reports/lanes/2026-11-28/BL-MCFIX471/REPORT.md:7 says "lane-guard B6 refused the command".
Task-471 showed red with a read-only in-memory node run of the exact git call, with default vs 64 MB buffer. It showed green with "pre-commit related run on 96746d68d, 3 files, 221/221 passed" and the push station PASS.
Fix: change section 5 to say red is an in-memory node run of the two calls, plus the station fail file as the test-level red. Green is the pre-commit related run on the two files, then `station.sh suite`. As written, the lane would hit B6 at step 2 and have to deviate.

reality-check#2 LOW | task-513 Description and plan section 2 | two figures are stale or mixed, and the census misses a fourth whole-tree call
- I measured on the board now. `git ls-files` with the default buffer gives status null, ENOBUFS, stdout 1,114,112. With 64 MiB it gives status 0 and 1,120,789 characters. `git ls-files -z` gives 1,114,072 and 1,120,436. The list is 18,506 paths, not 18,504.
- The card's "1,114,072" is the `-z` figure, while the plan's section 2 gives 1,114,112 for the plain call. The 1,120,098 and 18,504 figures were true at the earlier measurement. Say "about 1.12 million characters, 18.5k paths" or re-date the figure.
- The "three already carry maxBuffer" claim is true for spec124-register-locks:26, mcbylaws-literal-real-scope:16 and scope-fence:106. A fourth whole-tree `git ls-files` also carries it: src/tests/surfaces/nav-tab-switch.logic.test.ts:107, through the `git` helper at :103. So it is four of the whole-tree calls, with the two named ones the only uncapped. This does not change the fix.
- The "19 one-line calls" count I could not reproduce exactly. The grep gives roughly 20 call lines, with several comment lines. Do not rely on 19.

Checked and found real, no finding:
- **The two call lines.** register-locks-resolve.infra.test.ts:88 is `{ cwd: ROOT, encoding: 'utf8' }`, :89 is `expect(r.status).toBe(0)`, and :94 is `TRACKED = trackedSet()`. mcbylaws-frontend.logic.test.ts:425 is the `-z` call, :444 is the dead-glob assertion, :452 and :457 are as described, and :454 is the planted stale-pending line.
- **The station fail file.** It has suite rc=1 and every other step rc=0. Two mcbylaws-frontend C2 failures are named: "no glob is dead … expected [Array(1)] to deeply equal []" and the stale-pending "expected [] to deeply equal [Array(1)]". register-locks-resolve is "failed=0 (file-level error: expected null to be +0)". All of this matches the plan.
- **Form of the fix.** Commit 96746d68d added `maxBuffer: 64 * 1024 * 1024` as the last option. The existing whole-tree calls use the identical text.
- **Both assertions go green on the full list.** In memory, I ran `deadGlobLines(real, tracked)` from hold.mjs on the real protected-paths.json with the full 18,506-path list and got `[]`. `stalePending(real)` gave `[]`. The planted `src/tests/surfaces/**` gave `['remove from pending: src/tests/surfaces/**']`. The planted McBylaws glob gave `[]`. `real.pending_globs` is `[]`. The fix does turn the test green.
- **Cited rule lines.**
- 08_agents.md:500 begins "Every lock is proven in BOTH directions".
- :528 contains "Red tests first, then the code, through the real hooks."
- :366 is the task-470 note with "a TEST_ROOT-only fix plus a later STATION.pass skips round 2".
- 124a:992 is the R-IZ row. grep confirms the "no change adds a tool, field or rule" text is on that line. The card's DoD cites :988 for the same quote, which is the card template's own cite and not the plan's.
- MORNING-DECISIONS.md:4236 is the "## RR-0805 (2026-12-05)" heading. :4237 is the operator verbatim, which opens "push d3ca yes." before "I believe …"; the card quotes from "I believe" onward, so the quote is fine. :2783 matches the RR-0539 words.
- **Headroom.** 64 MiB is 67,108,864 bytes against about 1.12 MB now, so about 60 times the current size. At the plan's two data points the list crossed 1 MiB only recently, so there is no near-term risk.

STATUS: 2 findings
