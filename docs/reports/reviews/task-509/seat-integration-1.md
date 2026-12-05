integration seat, task-509 PLAN-509-v1, round 1, board head 8e54fe8ff. The head differs from the plan's 46c502ba0 only by the card file (git diff --stat shows one file). Read-only: no tests, hooks or generators run.

### integration#1 MED: the new merge skip in gate.mjs commitMsg is keyed two ways, and the plan's pin list covers only one
The plan says: with merge heads, judge the combined entries; with none, skip only `Revert `.
- Today the skip is the message regex `^(Merge|Revert) ` at gate.mjs:232. That is the only skip. MERGE_HEAD is not read.
- Merge heads present but the message does not start "Merge": this changes from judged against the whole `diff --cached` vs HEAD to judged on the combined diff. That loosens it.
- Example: aac43869d, whose subject is "docs(137_mcqueue): merge board ...". It has MERGE_HEAD and a table, queue and frontend combined diff.
- The plan lists only H5 as moved. Say in the plan that this direction loosens, and add a test with a non-"Merge" message and MERGE_HEAD.
- "Merge" message, no MERGE_HEAD: this becomes judged. The plan covers this through H5 (mcbylaws-gate.logic.test.ts:98-108).
- `git commit --amend` of a merge also lands here and is judged on its small staged diff. Amends are banned for lanes, so this is harmless.
- Octopus merges are covered by "every merge head".
- Callers of `--commit-msg`:
- .husky/commit-msg:9, once. hooks-composition.infra.test.ts:504-510 pins it by text.
- src/tests/mcbylaws-gate.logic.test.ts: H5 and the T-n block at :884-1065. All use non-"Merge" messages.
- src/tests/policy-checks-chk5.logic.test.ts:137-142 calls policy-checks.mjs, not the gate.
- Not callers: backlog-lane.mjs, board-commit.zsh and board-ff.zsh (ff-only, no commit hook).
- backlog-fold.mjs commits with `git commit -F -` at :347 through the real hooks, and its subject always starts "Merge ".
- rule-lists.mjs:935 commits "docs(08_agents)..." with no merge.
- .cursor/MCBYLAWS-QUEUE.md:108 (draft message pre-check) has no merge.
- Smallest fix: write the keyed-on-MERGE_HEAD rule and its non-"Merge" direction into M1 and M2 as one explicit pair of cases.

### integration#2 MED: "no fold or board merge that passes today is refused" is asserted, not shown. No test runs a fold-shaped merge through the real gate
- Fold merges are `git merge --no-ff --no-commit`, then writers, then `git commit -F -`, with MERGE_HEAD present (backlog-fold.mjs:292, :347).
- Combined diffs include generated and frontend paths. Evidence: `git diff-tree -r --name-only -c 80ef23f5a` lists scripts/surfaces/_schema/report-v2.decl.json, web_landing.sample.json and src/tests/fixtures/report-page/*.json. aac43869d also lists .cursor/*QUEUE.md and rule-lists.json.
- Those paths are in the `frontend` list or are protected (mcbylaws/protected-paths.json). So arms H, C and P would now run at commit.
- Arm H needs mcbylaws/APPROVED in HEAD. It exists.
- Arm C needs a McFrontend-Task trailer. A fold carries one only if the lane's commits carry one (backlog-fold.mjs:208-212, :245).
- At push, mergeArms (gate.mjs:297-325, called at :409) already judges every merge by `diff-tree -c`, with the same arms. So the change moves the refusal from push to commit. The fold already undoes its own merge on a refused commit (backlog-fold.mjs:276-287), so there is no new class of failure.
- Differences from push, not named in the plan:
- Commit time uses the both-reads rule: parent register and index register (gate.mjs:236-241). mergeArms reads the parent only. M3 parity on a simple merge will not show this.
- Merges listed as landing exceptions or pre-policy are `excused` at push (gate.mjs:360, :409) but get no excuse at commit.
- The plan says the fold tests use stub hooks (backlog-fold.logic.test.ts:36) and do not move. So nothing proves a fold-shaped merge passes. The plan's own M4 (MERGE_HEAD present at commit-msg) is the right base.
- Smallest fix: add M5 in mcbylaws-gate.logic.test.ts. It runs `git merge --no-ff --no-commit`, stages a writer-style path that differs from both parents, then `--commit-msg` on a fold-form message with trailers. Cases: with and without the McFrontend-Task trailer, and a clean merge (empty combined set). State in the plan that a fold now meets at commit the refusal the push already gave.

### integration#3 MED: tableLaunchErrors leaves the trigger and the no-launch cases undefined, and it newly refuses a form that passes today
- The plan places the check before `if (moves.length === 0)` at check-lane-close.mjs:995, after `staged` at :973. The cases are not all defined.
- Staged deletion of the table. Tests at check-lane-close.logic.test.ts:1460-1466 stage a deletion with Files naming the table, so they pass either way. Say "A, M, D" in the plan.
- No `Task:` trailer, or two of them.
- A task with no `@lane-` assignee on the board.
- A task the board lacks.
- A branch with no board ref. The plan says it passes. BOARD_REFS is refs/heads/wf2/board, then origin/wf2/board (:168).
- The plan names only "on HEAD refs/heads/wf2/board" and "noBoard". Programme and worktree branches such as wf2/board-move and wf1/* commit with `Task:` trailers (check-backlog-task requires one for scripts/ paths). State that every case with no launch to read passes.
- Every path today that stages scripts/analysis/rule-lists.json and still passes the plan:
- Board commits (HEAD is wf2/board, including the board commit job, which stages backlog/ only, and fold merges): pass.
- Lane merge of a named board commit: the staged blob equals MERGE_HEAD, so it passes.
- A lane whose launch Files names the table (check-lane-close.logic.test.ts:588, :620-638, :1454-1466): passes.
- Refused newly: a lane merge that hand-resolves the table so the blob equals neither parent. aac43869d (lane mcreport486) is that form; its combined diff holds scripts/analysis/rule-lists.json. This matches the plan's intent. Say so explicitly and list aac43869d with e82e468e4 as the refused forms.
- rule-lists.mjs:362 text and the :620 parser:
- The new text still starts "(add a row". The parser regex is `/matched by no row[^:]*: (.*?) \(add a row/`, so the nested "(a lane's own row ..." is harmless.
- Tests that match the text: rule-lists.logic.test.ts:401, rule-lists-table.logic.test.ts:189, :350-356. All match "matched by no row" only. rule-lists.mjs:1116 is a separate heading string.
- The :362 error is also printed at plan review and launch, not only in lanes. The "lane's own row" wording fits there awkwardly. This is wording only.
- Smallest fix: add the case list above to T2, with one test per case.

### integration#4 LOW: C7 as a new line after 08_agents.md:366 shifts every later line, against the task-483 precedent
- 08_agents.md:366 is the last note of rule 6. Line 367 is "7. The roster is a MENU...". A new note line moves :367 and everything below it by one.
- Precedent: commit 28e5c9a44 appended a note to an existing line, "prior text kept, no line moves".
- Cites to lines past 366:
- backlog/config.yml:21-29 (the DoD quotes at :462, :490, :505), so every card carries them.
- backlog-brief.mjs:3, :13, :201 (:504 and :505).
- Comments in many tests: src/tests/backlog/rule-lists.logic.test.ts:1079, check-lane-close.logic.test.ts:995, spec-notes-1b.logic.test.ts:138.
- No check reads these by number. They are already stale: :462 is a roster row now.
- Smallest fix: append the C7 text to the :366 line (no shift), or accept the shift and say so in the plan.
- The same applies to the 137_mcqueue.md edits. Lines past :218 are not cited by code (the highest code cites are :84, :87, :98, :81). A sentence appended to :218 shifts nothing.
- C7 changes the section list agents-s7-s11 (rule-lists.json:55, "7. Rules & economics"). The plan names task-130. In-plan-compliance-agents-s7-s11 inputs also exist for tasks 265, 269, 486, 494, 495, 498, 500, 508 and 509, but all are BUILT, DONE or RUNNING (508), so none is a plan-reviewed LATER card. 132, 503, 507 and 512 carry none. The plan's list is complete.
- No plan-reviewed unlaunched card carries a queue-137 input. The 22 cards with in-plan-compliance-queue-137 files are BUILT, except task-375, which is marked RUNNING with an empty assignee. Spec 137 does not change the §7.6 hash (rule-lists.mjs:72 hashes §7.6 only).

### integration#5 LOW: item 6 has three gaps in the brought-path code
- `git rev-list --first-parent --no-merges R..HEAD -- p` (rule a): the plan does not say `--literal-pathspecs`. The existing rev-list in check() uses it at :1007. Tracked paths with `[` number 36, so a bracket path would glob. Add the flag.
- Candidate commits: `rounds.commits` is `rev-list --max-count=31 L..HEAD -- expectedPaths` and only 30 are tried (:566-570, :606-612).
- After a merge, the board-side commits that touch covered paths count against the cap and can push R out. The result is a refusal as today, so it fails safe.
- For task-508 L..80ef23f5a is 145 commits (11 first-parent); the cap was not measured for all 75 covered paths.
- Say it in the plan.
- ROUND2 `{testOnlySkip: false, brought: true}`: roundSkip returns at the first line when testOnlySkip is falsy (:607). State whether `brought` is a separate switch. The :1645-1651 tests pin only the shipped object.
- Readers of the round and skip machinery, all named by the plan except where noted:
- check-lane-close.mjs:369-372 (summary.skipped), :568, :606, :726-729, :659.
- backlog-lane.mjs:189.
- Pins: backlog-lane.logic.test.ts:318-319 (and `not.toContain('task-414')`), check-lane-close.logic.test.ts:1616, :1635, :1642-1658.
- 08_agents.md:364, :366.
- Not named: the layout text at :659 is read by no test except through WR's prefix.
- backlog-fold.mjs and `--push-check` read no round line, GROUNDER outcome or STATION.pass. R4 reads the close commit and that GROUNDER.md exists, and refuses code changed after the close commit (:187-199). push-check reads only unfolded lane commits outside docs/reports/ and backlog/ (:141-153). A close with a skipped round 2 under the new rule passes both.
- One point to state: a lane that merges a board commit after its close commit is refused by R4 (code after close). It must re-close, and the new rule then helps that re-close.

### integration#6 LOW: item 5 config placement, FB0, and sibling copy sites
- The plan sets config right after makeProject() (helpers.ts:103-112). `backlog init` inside makeProject may commit before the config. It is early enough to be harmless, and the later commits (mk, plantEvidence, hooks) run after the config. A cleaner place is makeProject itself (helpers.ts), which is not on the Files line, so the plan's placement is right for this card.
- Copies inherit `.git/config`, so prepFixture's second copy (backlog-lane.logic.test.ts:666 and :677) is covered with no extra change.
- FB0 reads trace2 for a `maintenance run --auto` child. That depends on git version (maintenance on commit exists from 2.29), so it is red on newer git only. Mark it version-conditional or use a plain config read.
- Same pattern, not this card's to fix (name only):
- src/tests/backlog/backlog-fold.logic.test.ts:23-45 (board built with many commits, then `fs.cpSync` of the whole git dir).
- src/tests/helpers/deepseek-exec-harness.ts:95 (`cloneRepo` copies a git template).
- src/tests/mcbylaws-loop-realdata.logic.test.ts:268-276 (a `git clone` plus an overlay copy; lower risk).
- Check-lane-close scenarios build repos fresh and `rmSync` them. That is a different teardown race, not a copy.

### integration#7 LOW: C1 touches a second protected path
- `src/tests/mcbylaws-*` is in the protected list (protected-paths.json:62), so src/tests/mcbylaws-gate.logic.test.ts also needs the operator's push approval. The plan names only gate.mjs. gate.mjs itself is `protected`, not layer23 (layer23 is scripts/analysis/bylaw/** etc.), so the "no McBylaws-Task" claim holds.
- Smallest fix: name the test file in the C1 push note.

### integration#8 NIT: Files line against reality
- Every path the six items touch is on the Files line.
- No path on the line goes unchanged, if items 1 to 6 are built. Note: rule-lists.logic.test.ts RL1 and rule-lists.mjs:362 are both on the line.
- "Live lanes change no path on the Files line" is true for code. wf2/mcengine508 (16 commits ahead of the board) and wf2/mcapp499 (15 ahead) write only docs/reports/lanes/2026-12-04/<lane>/. That is covered by the line's `docs/reports/lanes/` entry. The files are disjoint and exempt, so there is no conflict. Say "no code path" in the plan.

Checked:
- Gate callers listed above; fold merges are judged by mergeArms at push now (gate.mjs:297-325, :409).
- check-task-files.mjs:43-44 already treats MERGE_HEAD as present at commit-msg time. loop-gate-context.mjs:237-245 reads it the same way. Both are the model the plan follows.
- board-commit.zsh skips while MERGE_HEAD exists (:11) and stages backlog/ only. It never merges. A table row reaches a lane only as a merge of a named board commit, which passes by the plan's S3 pattern.
- GROUNDER_RULES (9): readers are backlog-brief.mjs:268, backlog-lane.mjs:24 and :190, and tests backlog-lane.logic.test.ts:1093-1112 and backlog-brief.logic.test.ts:195-215. Count 13 and the slice at 10 stay. The code at check-lane-close.mjs:281 reads the first word, then falls back to the lens severity, then CRITICAL, so the plan's wording and FW3 match. No other file repeats (9).
- check-partial-staging.sh: one caller (.husky/pre-commit:16, under bash). Tests are hook-partial-staging.infra.test.ts (run with `sh`) and hooks-composition.infra.test.ts:477-481 and :89-92. `git -c core.quotepath=false` is POSIX and the same under sh and bash. Tracked names: 38 non-ASCII, 0 with quote, tab or backslash. The fixture env has no quotepath setting, so P1 and P2 are red as stated.
- 08_agents.md edit versus pins: spec-notes-1b.logic.test.ts reads other notes. No test reads :364-366 by number.
- PRACTICE_LINES readers: backlog-lane.mjs:167-171 and :214, L2 at backlog-lane.logic.test.ts:353 (prefix only), SP3 (reads the 2026-12-02 note line). A new line after PRACTICE_LINES keeps the lens line last (:214 comment).
- Commit order: check-lane-close.mjs, rule-lists.mjs, rule-lists.json, backlog-lib.mjs, deepseek-review.js and .husky/* are the table's protected_paths. C2 and C6 land before the closing commit, which holds records only, so the self-edit rule is met. The plan's C5 to C7 order is also fine.
- Card Files line: spec-diff gate (check-spec-diff.mjs) is not triggered by C1 to C7 (no scripts/steps, compute or descriptor path).

UNVERIFIED:
- The local hook ~/.claude/hooks/lane-guard.mjs (A2, brief check) is outside the repo. I could not tell if it reads PRACTICE_LINES text.
- Where `--push-check` is wired (the push station is outside the repo). .husky has no call to it.
- The exact git mechanism of item 5 (the plan marks it unverified too).
- Output-stage list hashes of live lanes 508 and 499 if they merge the C1 or C7 board commit after making inputs. I did not read their lane folders for the list ids.

STATUS: ready
