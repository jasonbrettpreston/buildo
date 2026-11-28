# task-471 plan panel, round 1: questions ruled by the plan grounder (Cairn-Ground-P471)

Operator question: none.

Authority and bounds (MD = ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), each read at its line.
- RR-0539, MD:2783, operator verbatim: "accepted - A. A small fix card through a lane: the three one-line changes, the full suite, then one push carrying the fix and both cards (my recommendation; it keeps the change under the hooks and the suite)." The card is the three one-line changes in the three named files and nothing else (acceptance criterion #1).
- RR-0392, MD:1975, operator verbatim: "I don't think we need any other infastrcuture beyond this.." No new tool, helper, field, log line or rule.
- RR-0367 item 2 (MD:1759-1760) "2 med gets fixed in the plan if verified", kept by RR-0514 (MD:2668) and RR-0511 (MD:2654): CRITICAL, HIGH and verified MED are folded; LOW and NIT are folded in a few words or piled.
- RR-0359, MD:1687: nothing is folded before a separate grounder has ruled.
- Spec 08 sections 11.1 to 11.4 (08_agents.md:487, :491, :499-500, :502-503): no unexecuted executable claim; the grounder re-executes every claim in the fold; the red and green expectations are in the plan.

## Point 1: plan-error-paths#1, the silent catch at the new limit
- True on mechanism (run in memory on 767001070): with the helper's options the call throws ENOBUFS; with 64 MB it returns 1,050,614 bytes and 5,254 lines; a 1 ms timeout throws ETIMEDOUT. Both errors reach `catch { return '' }`, so an overflow or a timeout would read as "0 peel commits" again.
- Severity: LOW, not MED. The effect is a red test with a wrong reason, never a false green (an empty read fails the count assertion). The limit is 15.1 years away: 880,006 bytes at 2026-11-14, 1,050,614 now, about 11,950 bytes a day, 67,108,864 limit. The read takes 89 ms against the 60 s bound.
- What the fix would take: split the catch so ENOBUFS and timeouts rethrow and a plain non-zero exit still returns ''. That is a multi-line edit in each of the three files, not "one line". The `''` return is load-bearing for firstCommitTime ("0 = never committed") and the `cat-file -t` and `show ref:path` paths, so the split must be done with care.
- Answered by existing rulings: RR-0539 ("the three one-line changes", acceptance criterion #1 "nothing else in those files changes") and RR-0392 (no other infrastructure). Not an operator decision: no ruling is invented, and nothing is asked.
- Outcome: folded as a note in section 3 and one more sentence on the task-343 line of step 12 (loose ends, status WAITS, added with the backlog CLI).

## Point 2: the other cheap folds
- plan-error-paths#3 and rc#1 (step 2): the lane base is the board head (backlog-lane.mjs:149), so the list is over the limit at every launch; the byte count is recorded and the builder stops if it is under 1048576. The station fail records were made on af9924543 in another worktree, so the red on the lane base is this card's evidence.
- rg#1 (section 5): green after is each whole #154 test, the per-peel scope loop included. I ran assert_schema's allowed list on its three peels in memory and found no foreign file; no peel of the three pilots touches its frozen step file.
- in#1 (step 6): the scope is `122_pipeline_step_optimization`; validate-commit-msg.sh:24 has no allow-list, and that name is the real spec file and the scope of earlier commits to these files.

## Operator question
None.
Grounded: the rulings above; every claim re-executed on 767001070.
Recommendation: land the card as planned; task-343 carries the silent-catch note.
