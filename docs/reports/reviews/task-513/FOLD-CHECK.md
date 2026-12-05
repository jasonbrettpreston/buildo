# Fold check: task-513 plan (PLAN-513-v2 as folded, round 1)

Checked by: Wren-Rule-G5

Basis: ~/Buildo-wt-board, branch wf2/board, board working tree (card edited, review folder docs/reports/reviews/task-513). Read-only. I read the card text, diffed it against v1 (git show 26a0598f7), read TRIAGE-PLAN.md, and read the task-509 card.

| id | fold | where on the card |
|---|---|---|
| plan-error-paths#1 | task:task-509 (deliberate, replaces task-343) | task-509 line 121 names it; triage line present |
| plan-error-paths#2 | REJECTED, no fold | none owed |
| plan-error-paths#3 | task:task-509 | task-509 line 121 names it |
| plan-error-paths#4 | task:task-509 | task-509 line 121 names it |
| plan-ux#1 | present, my wording | section 2 "Measured" bullet, 1,114,072 for the -z call; Description now has "(the -z call; the plain call gives 1,114,112)" and "about 1.12 million characters (18.5 thousand paths)" |
| plan-ux#2 | present, my wording | section 5 "Red, test level", "built on the board tip" |
| plan-ux#3 | present, my wording | section 4 "Ruled (plan grounder round 1)"; section 6 step 4 trailer "(grounder ruling, round 1: reuse is compliant)"; the "unless the grounder rules otherwise" clause is dropped from section 8 |
| integration#1 | pile, note only | no plan text owed |
| reality-check#1 | present, my wording | section 5 (Red test level, Red call level, Green); section 6 steps 2 and 3 |
| reality-check#2 | present | section 2 census (six whole-tree calls, four carry the limit, "The count of 19 is not relied on."); Description census sentence is the coordinator's agreed wording, four paths named |
| regression#1 | present, task-509 in place of task-343 (deliberate) | section 8 "Out of scope: a status or timeout check on either call, recorded as one line on task-509." |

Nothing else changed from v1 beyond the ruled changes. The other differences are the Plan id line (PLAN-513-v2), the Updated date, the added References, and the round block.

Triage quotes: each folded quote is on exactly one card line, and no two findings share one.
- plan-ux#1: section 2.
- plan-ux#2: section 5.
- plan-ux#3: step 4.
- reality-check#1: step 2.
- reality-check#2: section 2 census.
- regression#1: section 8.
The three task and one pile outcomes carry no card quote. The round block counts (6 folded, 3 task, 1 pile) match the triage file.

Not ruled, left as written (inconsistent but harmless, no fold owed):
- The section 2 "The form for the limit" bullet still says "three whole-tree calls".
- Section 8 still says "The three calls that already have the limit".
- Section 8 still says "The fourteen folder-limited calls".
- The Description's "18,504 paths" in the measured-with-64-MiB parenthetical stands.
- The round block is followed by a stray truncated line "reality-check#1 MED folded cite the station fai", a plan-prep post artifact outside the plan text.

Verdict: PASS

Plan: task-513 sha256:c2451f4ce04b
