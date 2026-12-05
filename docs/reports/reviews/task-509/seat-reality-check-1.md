Reality-check report, task-509, PLAN-509-v1, round 1. Board checkout /Users/brettpreston_macmini/Buildo-wt-board, head 8e54fe8ff. I changed nothing. The only file I wrote was one scratch list of Files entries in the session scratchpad.

Head note. The plan was read at 46c502ba0. Since then 8e54fe8ff changed only the card file. `git diff --stat b0338f0d2 HEAD -- scripts src docs/specs` is empty, so the head claim holds.

### reality-check#1 HIGH: item 1 rests on MERGE_HEAD existing at commit-msg during an automatic `git merge --no-ff -m`, and nothing on this machine shows that
- Git 2.56.0 docs (/opt/homebrew/share/doc/git-doc/githooks.adoc:165) say commit-msg is invoked by git-merge. They say nothing about MERGE_HEAD at that moment. UNVERIFIED.
- The "existing reliance" at check-task-files.mjs:43-44 is not evidence. Every test that uses MERGE_HEAD writes the file by hand:
- check-task-files.logic.test.ts:161
- check-backlog-task.logic.test.ts:74 and :117
- check-lane-close.logic.test.ts:234
- From memory, git's builtin/merge.c writes merge state in `abort_commit` ("Not committing merge; use 'git commit' to complete the merge"). That hints MERGE_HEAD is NOT there while the hooks run on an automatic merge. This is only my recollection. The git source is not on this machine. UNVERIFIED.
- Every real flow I can see is the two-step form, where the file certainly exists:
- backlog-fold.mjs:292 runs `git merge --no-ff --no-commit` and then commits through the hooks.
- The mcapp499 merge-712777a37.out says "stopped before committing as requested".
- The pre-commit gates ran inside those merge commits (merge-648659925.out and merge-712777a37-commit.out).
- Consequence: if M4 fails on the automatic form, the plan's "no heads: judge like an ordinary commit" branch compares the whole merged-in side against HEAD. That refuses every automatic merge. The plan only says "the lane stops and reports".
- Smallest fix:
1. M4 tests both forms: automatic `-m`, and `--no-commit` followed by `git commit`.
2. Say what gate.mjs does when a "Merge " message has no MERGE_HEAD. I suggest it fails closed with a message that names the `--no-commit` remedy, not a silent whole-diff judgement.
3. The new sentence in 7.4 and the brief should name the `--no-commit` form (as backlog-fold.mjs:292 does), so the plan does not depend on the automatic form.

### reality-check#2 MED: item 5 fix leaves out the same race in backlog-fold.logic.test.ts, and FB0 cannot decide the cause
- src/tests/backlog/backlog-fold.logic.test.ts:21-45 has the same pattern as backlog-lane.logic.test.ts:57.
- buildBoard() ends with `G(board,'commit',...)`.
- The first use of a key then runs `fs.cpSync(t.dir, board, ...)` straight away.
- That test file is not on the card's Files line, and the plan does not mention it. The same flake can hit the station there.
- Smallest fix: add the two config lines in buildBoard() and add the file to the Files line (a one-line edit in the description). Or put them in makeProject() in helpers.ts, which is also off the Files line.
- Evidence the plan misses, from the failed runs:
- The error path is the DESTINATION `.../board/.git/objects`, not `objects/xx` and not `objects/pack`.
- Which path Node reports is UNVERIFIED. If it names the level being copied, the vanished entry is a direct child of objects/.
- In this git, `tmp_obj_*` sits in the fan-out dir, and tmp_pack_* sits in `pack/`. Only `objects/maintenance.lock` is a transient direct child. So the mechanism fits and the alternatives fit less well.
- Every one of 300 sampled bl-proj-* sources has no pack file and no stray top-level entry now.
- The partial destinations match the plan. 4VTsyb/board/.git holds config and objects/ with 9 fan-out dirs plus info and pack. 92nAMj holds config and objects/ with 43 fan-out dirs plus info and pack. The plan's "45 dirs" counts info and pack.
- Docs support the mechanism (git-config.html: `maintenance.auto` runs `git maintenance run --auto` after commands, default true; git-maintenance.adoc: each run takes a lock on the object database, and `maintenance.auto=false` turns off foreground maintenance).
- The docs I have do not show `--detach` for this call. UNVERIFIED.
- I put the mechanism at roughly 70 percent likely.
- FB0 reads the parent's trace2 `child_start` event, so it is deterministic. It proves git spawns the child and that the setting stops it. It does not prove the child's lock is what the copy hit.
- To make it decisive, add a probe to FB0. After a commit, poll `.git/objects` for about 300 ms and record whether `maintenance.lock` appears, with and without the setting. Or run a few hundred commit-then-cpSync cycles red then green.

### reality-check#3 MED: item 6 builds C6 and C7 for a saving of zero on the case that prompted it, and the "brought" test is looser than "reviewed where made"
- My redo of the task-508 figures matches the plan (see Checked). Strict RR-0814 saves 0 of 278,799 bytes. Both content paths, report-v2.decl.json and web_landing.sample.json, were re-made in the merge. Their blobs differ from both parents (HEAD afeb59d, board b780ee4, lane 25d1031; HEAD d385a83, board 3d29a62, lane 70510e4).
- The plan says so, but still builds about 10,000 characters of tool code plus a Spec 08 note, which also forces task-130's plan input to be re-made.
- Smallest fix: put the operator question about the generated-set line before C6, or say plainly that C6 and C7 are optional until he answers.
- Rule (b) says B is "an ancestor of the board ref". Any commit inside a folded lane branch qualifies, for example 509dacf5f, which is not on the board's first-parent chain. Require B to be on `git rev-list --first-parent <board ref>`, so a brought blob has stood on the board itself.
- Concrete case where a brought, byte-equal path changes what the lane's reviewed code is judged by:
- src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts is one of the four brought paths. The board's version now imports `NEIGHBOURS_RULE` from '@/lib/report-projection/format' and skips the R4 "binds a split output" check for that rule (task-506).
- docs/reference/maxbld-report-v2.types.ts gained a required `coa.nbr_answer` field. Code typed against ReportV2Scenarios is read by a new type.
- A station pass catches the type break (typecheck rc=0 on 80ef23f5a). It does NOT catch a relaxed assertion that still passes.
- So the station pass answers "does the merged tree compile and pass". It does not answer "is the lane's code still judged as strictly". Say that in the plan.
- A direct board change to a shared helper the lane reads would behave the same way. I did not look for another one.

### reality-check#4 LOW: the context estimate in the size guess is too high
- check-lane-close.mjs is 1,278 lines and 129,072 characters. Average line 100, longest 700, only 10 lines over 400.
- A 3-line-context hunk there carries about 600 characters. The plan's "20,000 to 30,000" of context from "the long lines" does not fit that file.
- The long lines are elsewhere:
- backlog-lane.mjs:189 is 4,322 characters (changed, so about 8,600 as -/+).
- 137_mcqueue.md:218 is 2,378 (about 4,800 as -/+).
- The 08_agents.md note after :366 has about 5,000 of context (lines 364, 365, 366 and 367-369 are 1,085, 2,203, 472, 546, 568 and 386).
- My estimate: raw about 35,000 (agrees with the plan's 36,000), context 12,000 to 18,000, file headers 3,000 to 4,000. Total 50,000 to 57,000, with up to 10,000 more if the N2 and N3 merge-scenario tests are long.
- One review part of about 80,000 is believable. Spec 137:209 says "about 80,000 characters of diff per part, two parts at most".
- Fix: restate the guess as 50,000 to 65,000 and drop the "long lines of check-lane-close.mjs" reason.

### reality-check#5 LOW: cites that do not hold at 8e54fe8ff
- check-task-files.mjs:20 is `function globToRegex`. The quotepath form is at :18 (item 3).
- check-lane-close.mjs:1076 is `optionalPaths = cv.optional`. `fixPaths` is at :1080 (item 6).
- `stationProblem` starts at :590. :585 is `validationErrors` (item 6 says :585-596).
- The phrase "the narrowed round 2 is task-509" is NOT at :659. It is at check-lane-close.mjs:729 and backlog-lane.mjs:189. :659 is the layout text and does not hold it (item 6).
- gate.mjs mergeArms runs :297-320, not :325. The status-M entry is at :304. :307 is `excused.has(sha)` (item 1b).
- Item 5's logs cite 80ef23f5a suite.log:1358 only. The second throw at :3688 is not cited.
- Item 6's "110 covered: 104 exempt goldens, and the card is backlog/" is loose. The card is not in the 110. The 110 are 104 goldens plus 6 fix paths.
- Item 5 says the partial destination holds "9 fan-out dirs". It also holds info and pack.
- Fix: correct these cites in the next plan version.

### reality-check#6 LOW: tableLaunchErrors does not say what happens when no launch commit is found
- Items 2 and 6 read the launch commit with launchCommitOf. The close fails closed with noLaunchLine at check-lane-close.mjs:1047.
- The plan's commit-time check does not say what it does when launchCommitOf returns null. Examples: a lane commit with a Task trailer whose board copy has no @lane- assignee, or whose L is not an ancestor of HEAD.
- Fix: one line in item 2(a), either "refuse naming noLaunchLine" or "pass".

Checked:

Item 1 (replay, read-only git; `diff-tree -r --name-only -c` is the same set as the plan's stagedCombined):
- e82e468e4 (found in ~/Buildo-wt-mcengine508): combined set is 107 paths. They are 72 under src/tests/fixtures/surfaces/report, 32 under src/tests/fixtures/report-page, scripts/surfaces/_schema/report-v2.decl.json, web_landing.sample.json and the task-508 card. The message has no Task and no McFrontend-Task. The station log (runs/e82e468e4-20261205-132108/mcbylaws-gate.log) shows `FAIL:C:no-mf-task` and `FAIL:P:no-record`. The new commit-time check would have refused it.
- 80ef23f5a has the same parents and the same 107 paths. It carries `Task: task-508` and `McFrontend-Task: MF-118`. It would pass. Station gate rc=0 in both runs, 132953 and 134209.
- 929b6a7e2: combined set is 0, so it passes the empty-set rule. Station rc=0.
- 0ab7fd94e: combined set is 1, the task-499 card. The message carries `Task: task-499`. Station rc=0.
- aac43869d: combined set is 111. It carries Task, McBylaws-Task MB-113 and McFrontend-Task MF-108. Station rc=0.
- No merge the station passed would be refused by the new check, as far as I can read. The arms are the same three (hold, cite, panel). One difference: the commit-time cite run reads both HEAD and the index, and the station reads only the parent. M3 parity is the right test.
- Board folds since 2026-11-28 with a non-empty combined set (ad3a, 508d, 9ef9, 0ec4, fb05, 9c53, 5f3f) all carry McFrontend-Task, McBylaws-Task or both. The other 18 of the 25 have an empty set.
- H5 is at mcbylaws-gate.logic.test.ts:98-108. gate.mjs :229 starts commitMsg and :232 is the skip. The plan's fold-test claim holds (stub hooks at backlog-fold.logic.test.ts:36).
- The `.husky/commit-msg` chain does call `gate.mjs --commit-msg`.

Item 2:
- 9617ed84d (Task: task-508) stages scripts/analysis/rule-lists.json plus the card. Its `HEAD` is not the board ref.
- The launch commit is 8c2c017cd (from `git log refs/heads/wf2/board --first-parent --reverse -S@lane-mcengine508 -- <card>`). It is an ancestor of the lane head.
- The launch Files line has 188 entries. None is rule-lists.json, a glob or a directory covering it.
- tableLaunchErrors as specified WOULD have refused 9617ed84d. The plan's remedy (a board commit, as b0338f0d2, then a merge) is the one that worked.
- It would NOT wrongly refuse task-490's 509dacf5f. The launch card at d96d5d831 names rule-lists.json and rule-lists-table.logic.test.ts.
- It would NOT wrongly refuse task-486's row commit f5dab2670. The launch card at e0a5e4c22 names rule-lists.json.
- Merges: at 80ef23f5a the table blob is the same in HEAD, MERGE_HEAD and the result (03a6e9fd6), so it is not even staged. aac43869d hand-resolved the table, but task-486's launch Files names it, so it passes.
- The text at rule-lists.mjs:362 is "(add a row to the table, or fix the Files line)". The plan's quote is exact, and the parser at :620 matches `\(add a row`.

Item 3:
- `git -c core.quotepath=false ls-files` filtered for non-ASCII bytes gives 38 names: 21 under backlog/tasks, 13 under backlog/decisions, 4 under backlog/milestones.
- No tracked name holds a double quote, backslash or tab. 38 names are quoted under the default setting.
- check-partial-staging.sh loop 1 is :13-15 (fails open). Loop 2 is :23-31 (fails closed with "(size unreadable)").
- The test runs it with `sh` (hook-partial-staging.infra.test.ts:47). The child env sets HOME to a throwaway folder and GIT_CONFIG_NOSYSTEM, so quotepath is default and P1 and P2 are red today.
- `git config --get core.quotepath` is unset globally.
- .husky/pre-commit:16 runs it with bash.
- hooks-composition.infra.test.ts:470-481 is the composition pin, and the first-line pin is at hook-partial-staging.infra.test.ts:89-92.
- The `quotepath` form exists at check-task-files.mjs:18, check-backlog-task.mjs:13, check-lane-close.mjs:60 and board-commit.zsh:14.

Item 4 (written grounder text): GROUNDER_RULES (9) is at check-lane-close.mjs:88. `reasonSev` is at :210-211 and reads only the first word. GF3 is at :1109 (count 13). :1110 is built from the export. BR1 phrases are at :1093-1095. GF1 is at backlog-brief.logic.test.ts:214. All hold.

Item 5:
- Git is 2.56.0. `git config --get maintenance.auto` and `gc.auto` both print nothing, so both are unset and the default (auto maintenance on) applies.
- suite.log lines hold: b6652bbfd-20261205-105835 :1155 and :3676, and 80ef23f5a-20261205-132953 :1358 (and :3688).
- Failing calls hold: backlog-lane.logic.test.ts:801 and :1028 (via extraOf), and `fs.cpSync` at :57. helpers.ts:38-40 is mkdtemp only.
- The flake window opened with da7b13118 (2026-12-04 13:08, "fixture boards copied per case"). The first-use pattern is plausible.
- Both partial destinations exist (see #2).
- The station pass with `maintenance.auto=false` stops the foreground run, per git-maintenance.adoc.

Item 6:
- L = 8c2c017cd. R = 74d1c0e6f. HEAD = 80ef23f5a. R is an ancestor of HEAD.
- 4dc3ee369 changed only the card (1 path between R and 4dc3ee369).
- 403 paths changed R..HEAD. 110 of them are covered by the Files line: 104 goldens plus 6 fix paths. The goldens are all exempt. That matches the plan.
- Four brought paths are byte-equal to the board's blob (b0338f0d2) and untouched by the lane since the merge base (8c2c017cd):
- maxbld-report-v2-schema.md (HEAD 9957e9e = board 9957e9e)
- maxbld-report-v2.schema.json (9ae4764)
- maxbld-report-v2.types.ts (aa1978b)
- increment5-fitted-family.logic.test.ts (5e84e8f)
- Two content paths are re-made (decl.json and web_landing.sample.json). Figures match the plan: 4 brought, 2 content.
- Diff size with the close's own DIFF_ARGS (rule-lists.mjs:39): 1,423, 1,418, 784, 2,089, 1,408 and 7,392 bytes. Total is 14,514 bytes. The plan has 14,499 characters (a small bytes-versus-characters gap).
- Whole round: 76 changed covered paths, 737,441 bytes. Minus the exempt docs/reports/loop-records/1/round-90.json (458,642) leaves 278,799. That is the station's figure and the plan's 278,620 characters.
- The T3b pin is at check-lane-close.logic.test.ts:1642-1658 and WR is at :1616 and :1635. backlog-lane.logic.test.ts:318 pins the phrase. :353 (L2) and :327 hold. The Spec 08 cites hold: :233, :364, :366, :497.

Item 7 (cite spot-check): I checked more than 60 cites. Besides #5, all of these hold:
- rule-lists.mjs :77-85, :362, :620, :1116, and the two table-test pins.
- backlog-brief.logic.test.ts :148-160, :214, :290-300.
- backlog-fold.mjs :208-212, :246.
- backlog-lane.mjs :167-171, :168, :189.
- 137_mcqueue.md :154, :204, :209, :218.
- check-lane-close.mjs :88, :171, :210-211, :369-372, :568, :606-620, :729, :973, :984, :995, :1045-1056, :1098.
- check-task-files.mjs :43-44.
- loop-gate-context.mjs :237-245.
- backlog-fold.logic.test.ts :36.

UNVERIFIED:
- MERGE_HEAD present at commit-msg for an automatic `git merge --no-ff -m` (#1).
- Which path Node's `fs.cpSync` puts in its ENOENT message, and whether `--detach` is what git 2.56 adds to the auto run (#2).
- Whether the lane or the operator made e82e468e4 with the automatic or the two-step form. It is reflog-only in the lane and its message is long.
- Whether any other merge in the repo's history the station excused would now be refused at commit time. I only checked the five named merges and the 25 most recent board folds.
- The exact set the close treats as exempt. I used the table's `exempt` rows.

STATUS: ready
