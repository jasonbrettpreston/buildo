# Fold check: task-493 plan review, round 1 (third check)
Checked by: Birch-Check-M7
Lane: mctool493

1. PASS: GROUNDER-PLAN.md is unchanged: 33 CONFIRMED, 5 REJECTED. I sorted the CONFIRMED ids and the TRIAGE-PLAN.md ids and diffed them. Both have 33 entries, they are identical, and there is no duplicate id and no REJECTED id. Every triage search phrase occurs in the card plan (card lines 75-688), 18 distinct phrases. One phrase, a card that names code files must be type build or fix, occurs on 2 lines (both in section 15, F4). The rest occur once. Full check, not a sample.

2. PASS: I read the CONFIRMED text against the fold for all 7 HIGH ids.
- regression#1 against F1.
- regression#3 against F5: precondition (v), the -r<N> copies, and the Superseded lines.
- regression#8 against F12.
- integration#1 against F13.
- reality-check#1 against F2.
- reality-check#2 against F3.
- plan-error-paths#1 against F4.

I also read these 14 others against their folds.
- plan-error-paths#2, #3, #4 and regression#6, #7 against F11. The body file is read in the usage check, unmerged paths are added changed or not, the abort comes before the commit, and the window fallback has no override flag.
- plan-error-paths#5 against F9.
- integration#3 against F14.
- integration#4 against F15.
- integration#9 against F16.
- integration#2, #7 and reality-check#5, #7, #8 against F7.
- reality-check#4 and regression#5 against F4.
- reality-check#9 against F18.
- reality-check#10 and regression#4 against F6.
- reality-check#3 against F8.
- regression#10 against F10.
- reality-check#6 and #11 against F17.

Each fold answers its finding. F18's sizes now sum to 62,500 (F4 is 6,500), the card to about 178,000 to 210,000, and 178,000 less 58,000 and 210,000 less 75,000 give the stated 120,000 to 135,000. They agree. F4 has one wrong detail, listed in point 4 and the tidy points.

3. PASS: Section 15 (card lines 617-651) diffed against the fold lines of FOLDS.txt, blank lines ignored: identical, F1 to F18. Section 16 (lines 654-662) diffed against the 9 PILE lines of FOLDS.txt: identical.
- PILE 1 (fold command leaves the card): F18 builds A0 to A6, does not start A7 until the answer, and says what happens on yes and on no.
- PILE 2 (200,000 ceiling): F6 says pending PILE 2.
- PILE 6 (Q5): F5 now says the D3 parts (precondition (v) and the -r<N> copies) are built whatever Q5 says and the D4 part (Superseded lines) only on a yes to Q5. On a no, post keeps its remove-it-by-hand refusal at rule-lists.mjs:759. D4's own heading in the plan still says it depends on Q5.
- PILE 8 (the stop numbers): F18 sets no stop of its own and refers to PILE 8.
- PILE 9 (fixture default): F4 now says Pending PILE 9 and builds the type build default only on that. It gives the no answer in full: type record with the Files line docs/specs/00-architecture/08_agents.md, the pins at :14 and :148 re-pointed, and no plantEvidence run.
- Q1 and Q2: F11 handles both answers.
No fold decides a section 16 item.

4. PASS: Replace sentences. F11 now replaces the D11 list headed Refusals, all before any write: (items 1 to 6), the sentence Exit codes: 2 usage; 3 refused, one line, nothing written; 1 failed after the merge began; 0 folded., and the list headed Steps: (items 1 to 5). All three are in section 3, once each. The refusals are plan lines 215-224, the exit-codes sentence is line 213, the steps are lines 232-237 (these are relative to plan line 75). F4's fourth D6 bullet is quoted exactly and found once. Its other two kept sentences are there. The other Replace sentences are exact and each occurs once: F4 (D6 iii), F6 (the D5 ambient sentence), F9, F10, F17 (three sentences), F18 (If it is over 115,000, stop and report before A7., and Card A fits two review parts at about 80,000 each, with no phases.).

Order (4b) holds. F11 gives one order: usage check exit 2 with nothing read from git, R1 to R9 exit 3, steps and exit 1 only once the merge has begun, exit 0 landed. F12 is R4, F14 is R6, F16 is R7, F13 is R8 (using the paths read at R3). Each says exit 3 and none contradicts the order. FO1 tests it. F4 against F7 on trap 13 and the card type is consistent.

F4 on the tests (4a). I read each one.
- :452 (planted ui-app table, no type because the plan gate would judge the evidence planted for the real table). The moves are possible. The launch cannot take a non-build type for a code Files line, and a build type brings back the plan gate. The in-process form (readTable at rule-lists.mjs:53, resolveTask at :250 and outputLists at :315, all exported, on the same Files line with type check) avoids the launch. The test file rule-lists-table.logic.test.ts exists and is on the Files line.
- :593 (ATTACK 11, fake table with the row all, then the override env). It is a fixture() default call. Its assertions are the --rule-lists refusal and exit 3 cannot read the rule-list table, which do not depend on type. The move to type record with a docs-only Files line is possible. The later fixture with type build and docs/reports/lanes/x/ stays.
- :626 to :631 (fake table with every_task empty). Its assertion is exit 3 and every_task, which does not depend on type. The move to record is possible, and the control at :624 on the default stays.
- :624, :1027, :61, :67, :71, :75, :80, :84, :417, :1011, :1042 are plain fixture() or fixture(o) calls. They launch unchanged. A type build default plants evidence and a milestone for them, as the explicit build cases at :487 to :573 show.

Not possible as written. F4 says :264 and :377 launch unchanged, as plain fixture() calls. They do not. At :264 (inside lensBrief, whose callers pass build, record or check; :263 is the helper's opening line) and at :377 (test T4, which loops over build and record) the code takes fixture() and then adds a type line after the labels line (`type: ${type}`). Under a type build default (and under type record as well) the card already holds a type: line, so each would get a second type: line, a duplicate frontmatter key. Whether the parser rejects it or the later line wins, the helpers have to pass the type through fixture() as {type: ''}-style instead. F4 does cover this with its sentence After the change the lane runs the whole file and moves any other case. So it is a wrong claim the lane will catch on its first run, not a missing rule. I count it as a tidy point, not a failure.

5. PASS: The six RR-0712 items (MORNING-DECISIONS.md:3669-3674) map to F2, F3, F4, F8, F7, F6, in that order. Description item 7 quotes the ruling as add it (the card holds the verbatim: add it text in two places). No fold eases a guard and none adds an override flag. F6's --max-chars and --ruling are the flag RR-0712 item 6 asks for, and an ambient value above 120,000 still needs a ruling id. F5, F8 (the 200 is the size of the look, not a limit) and F11 only tighten.
- F14 cites RR-0679 at :3477. That line holds practice 1 (only the lane writes its card, the orchestrator does the board merges), and :3476 holds the operator's Approved.
- F7: RR-0711 (:3664-3667) names four kinds, and F7 says they seed traps 1 to 4 only. This matches. Trap 10's second cite lines hold a second Files line (task-491 context-r1.md:369, task-492 context-r1.md:543).
- Size cites. RR-0688 item 3 (:3546-3549) holds the default review size. RR-0690 decision 5 at :3560 holds target one part of about 100,000, ceiling two parts, no single file over about 80,000. The answer at :3559 is 5. yes (all ten yes, just validate that these will work). Item 31 at :3571 is the validation (5 is a planning rule only, the true room is about 80,000 per part because the 120,000 bound includes the context). RR-0691 (:3564-3565) holds no phases. F18 and section 16 item 1 now say the two-part ceiling is ruled, the 80,000 is a validated measure, and the 160,000 is derived from the two and not ruled. This is correct against the file. The earlier misattribution to RR-0688 item 3 and RR-0691 alone is gone.
- The stop numbers (about 125,000 and about 160,000) are PILE 8, and F18 sets no stop of its own. The 200,000 is PILE 2 and F6 says pending PILE 2. F6 cites 130,000 raises as RR-0680 at :3482 (naming RR-0390 as its precedent), RR-0688 item 1 (:3548) and RR-0710 (:3660-3662). All three hold the number.

6. PASS: The Files line (card line 33) is one line of 20 plain paths, written once, unchanged. A grep for ^Files: finds only it (the Card B Files line at line 561 is a different card, in bold). Every path a fold edits or creates is on the line. F4 now adds rule-lists-table.logic.test.ts (on the line) for the moved :452 and :436 cases, plus backlog-lane.logic.test.ts, backlog-lane.mjs, rule-lists.mjs and backlog-brief.mjs. F5, F6, F7, F8 and F11 to F18 add no path beyond the earlier check. F8's two paths and F6's three are on the line. Three paths do not exist and the plan calls them new: scripts/analysis/backlog-fold.mjs, src/tests/backlog/backlog-fold.logic.test.ts, src/tests/backlog/deepseek-review-bound.logic.test.ts.

7. PASS: I read the earlier 66 facts again in the sample I took last time (the ten you named and the folds' main cites) and none moved: check-lane-close.mjs :141, :169, :318, :393-419, :400, :642-650, :690, :767-774, :870, :872, :939, :949; rule-lists.mjs :29, :32, :53, :55, :196, :250, :315, :441, :556, :625-629, :636, :650, :658-661, :759, :790, :791; backlog-lane.mjs :36, :38, :44, :45, :84, :85, :90, :91, :124, :198, :199, :201, :209; check-backlog-task.mjs :18, :23; .husky/pre-commit :56, :85; cite-parse.mjs :11, :12, :30, :31; lane-guard.mjs :37-44 and :121-124 (outside the repo); loop-gate-eval.mjs :39, :287, :369. New this round, read in full: backlog-lane.logic.test.ts :14, :31-44, :263-270, :370, :376-386, :417, :436, :448-470, :586-636; the MORNING-DECISIONS lines named in point 5; task-491 context-r1.md:369; task-492 context-r1.md:543. Not checked: F2 rule 9 and the header-lines rule (outside :393-419), and the closeErrors to outcomeErrors summary.skipped call, which is a new design with no line yet.

Verdict: PASS

Tidy points for the lane:
- F4 says :264 and :377 launch unchanged. They add a second type: line to a typed fixture (see point 4). The lensBrief helper and test T4 need a typeless fixture (type '') or a type passed through fixture(). Run the whole file first, as F4 says.
- F11 replaces the whole D11 refusals list and steps list, but R5 and R9 refer to the old refusal 5 and the old refusal 6 for their content. After the replace that text is gone: the window definition (a RUNNING task with an @lane-X assignee on a branch checked out in a live worktree, out-*.txt on disk, task in W not finished, each lane named with its path), the merge-tree command for R9, and the exact git status command and exceptions for R2 (node_modules links, index.lock, MERGE_HEAD). Say that these carry into R2, R5 and R9 unchanged, or the lane has only the history to read them from.
- F5 builds the D4 part only on a yes to Q5, but D4's own heading still says own commit, depends on Q5. They agree; no change needed unless you want F5 to say A6 waits too.
- F18's 160,000 appears twice in section 16 item 8 as about 160,000 at A5 or A6. The ruled limit is two parts; keep calling 160,000 derived, as item 1 does.
