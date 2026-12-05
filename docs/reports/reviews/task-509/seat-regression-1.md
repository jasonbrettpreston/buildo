REGRESSION SEAT, task-509, PLAN-509-v1, round 1. Read-only. Head 8e54fe8ff.

### regression#1 CRITICAL: item 1(d) reverses an operator ruling (RR-0679, practice 1: the orchestrator does the board merges)
- The clause came in with commit 28e5c9a44 (2026-12-01, task-483 commit 4): "the orchestrator sends rulings as text and makes the board merges into the lane" (backlog-lane.mjs:168; 137_mcqueue.md:154).
- The ruling is RR-0679 (MORNING-DECISIONS.md:3476). The operator said: "Approved. Recommendation (UNVERIFIED by me, grounded by the grounder): shrink the tooling card ... and put the three practices above into the lane brief now".
- The practice as put to him (:3477): "(1) after launch only the lane writes its card file and the orchestrator does the board merges". RR-0683 (:3496) asked that it be written into the reference docs.
- It answered a real incident: card-file conflicts. Practice 1's own first clause says so.
- The "a running lane merges ... a named board commit" sentence in 7.4 (:218) is newer. It came in with bf8e1ed91 (2026-12-03, task-493 A3). I found no operator ruling behind it.
- Heron's grounding (line 27, 112, 152) calls this a conflict. The plan's reading ("the orchestrator names the commit, the lane merges") flips who does the work. That is a reversal of RR-0679, not a reconciliation.
- A plan may not reverse a ruling. The plan itself says "NEEDS THE PLAN GROUNDER'S RULING". The grounder cannot rule it. Only the operator can.
- The incident that started item 1 does not need the reversal. e82e468e4 was refused at the station because the merge message lacked trailers. The new commit-time check catches that whoever makes the merge.
- Smallest fix:
- Drop the PRACTICE_LINES[0] edit.
- Drop the 7.4 "supersedes" sentence.
- Drop the L3 pin of the reversed wording.
- Word the new trailer sentence so it holds for either maker: "a merge of a named board commit, whoever makes it, carries ...".
- Put the conflict between 137:154 and 137:218 to the operator as a question. Keep it off the card until he rules.

### regression#2 HIGH: item 6 "brought" test has no class limit, so board code, seed and test paths can skip the whole-range round 2
- Plan section 6 lists CONTENT as code, seed, test, generated files, merge-made paths and a lane's table edit. But the COMPLIANCE test is only (a), (b) and (c), all git facts. A code path unchanged by the lane and equal to the board blob at a merged named board commit passes all three. The two statements disagree.
- Rulings it must keep:
- RR-0514 (:2667-2668): "3b" and then "3b stands". The operator asked why a full round 2 is kept and heard the reason again. "A fix that touches app code keeps today's full round 2."
- RR-0814 (:4290) and its Reading (:4296): shortened only for changes that "alter no code, seed, test or generated content: records, card notes, a rule table row, a merge of a named board commit, a commit message". That Reading is "mine, not a ruling", but it is the only definition the operator has seen.
- Incidents behind the whole-range round 2:
- V2.WHOLE, task-410 (commits 908c5c7d9, f5cc11a99 and rounds 3 to 7). Lanes committed a part of the diff as review material (DIFF-core.patch) and the close passed. Operator on 2026-11-20: "I need certainty ... a priority is getting the right information about compliance to the reviewer. Put extra stress".
- RR-0385 (two rounds), RR-0371, RR-0511 and RR-0514.
- RR-0751 and RR-0752 (task-489, a comment word after round 1). That one is the incident the narrowing is meant to cure, and it was a lane fix.
- Worst realistic case it lets through unreviewed: the board tip holds an orchestrator or small-fix-card change to a source or seed file that is on the lane's Files line. A named merge brings it in. 929b6a7e2 is that form: it merges 712777a37, "the task-513 fix for the two tracked-file-list tests". The lane's reviewed code at R was built against the old file. Round 2 would never show the lens the new file next to the lane's code. Only the station sees the merged tree. And stationProblem checks form and place only ("RESULT: PASS", a sha in range).
- Smallest fix: add a path-class test to brought(p). Allow only the RR-0814 classes: docs/**, .cursor/**, scripts/analysis/rule-lists.json, CLAUDE.md files, backlog/ and docs/reports/. Any path under src/, mobile/, supabase/, scripts code or fixtures stays CONTENT. Add a red test: a brought src file keeps the whole round 2.

### regression#3 MED: the H5 re-pin may lose the guard H5 was written for, and the new tests exercise the wrong arm
- H5 (mcbylaws-gate.logic.test.ts:98-108, commit 302696e87, 2026-10-30, MB-67 B10) pinned two things:
- A "Merge" message passes at --commit-msg with the red staged set. There is no MERGE_HEAD in that test; it only writes .git/MERGE_MSG.
- The same red set fails with a normal message.
- 302696e87 gives the reason only as "Merge and Revert exempt at commit-msg". The reason is not written down (UNVERIFIED). The plausible reason: at commit time `diff --cached` against HEAD is the whole merged-in side, which is a superset. Push and CI already judge a merge by its combined diff (bf6cabcc9, O67-02, "a clean merge costs nothing", mergeArms gate.mjs:297).
- After the plan, the pass-through half is covered only by M2 ("a clean merge passes"). M2 is vacuous unless the side branch changes a Layer 2/3 path (use l23Change on the side), so the staged set against HEAD is red but the combined set is empty. State that in M2.
- The second half of H5 (red set fails) stays through the existing non-merge case.
- M1 and M3 use arm H (FAIL:H:no-approved). In the live repo mcbylaws/APPROVED is tracked, so arm H passes (hold.mjs:37). The live refusal was arm C and P (no-mf-task, no-record; Heron line 22-23, e82e468e4). Add one test on the incident form: a merge touching an MF surface path in its combined diff with no McFrontend-Task is refused, and with the trailer it passes.
- The `Revert ` exemption is kept and has no pin today (H5 never pinned it). The plan rewrites the one test that sits beside it. Add a one-line test: a "Revert " message with no MERGE_HEAD passes with a red staged set.

### regression#4 MED: the new GROUNDER_RULES (9) clause drops the fallback when no severity word leads the reason
- S5 is in commit 828ee970e (task-453, 2026-11-24). The comment at check-lane-close.mjs:210 says "a severity word later in the reason ('not a NIT') sets nothing". The planted-defect test is check-lane-close.logic.test.ts:1489.
- The code at :281 is `reasonSev(v.reason) ?? normSev(k.sev) ?? 'CRITICAL'`. With no leading word the lens finding's severity applies, and CRITICAL if the lens gave none. That effective severity decides whether pile or wontfix is allowed.
- The plan clause says only that the first word is the severity and a later one is not read. It does not say what applies otherwise. The text "a CONFIRMED verdict a severity" also reads as if a severity word is required. The code never requires it.
- The reader pattern is `^\W*(CRITICAL|CRIT|HIGH|MEDIUM|MED|LOW|NIT)\b`. It accepts leading punctuation, CRIT and MEDIUM, and the verdict line has backticks and asterisks stripped first (:199).
- It applies to CONFIRMED and CONFLICT only, not REJECTED.
- Smallest fix: append "; with no such first word the lens finding's severity applies, CRITICAL if it has none". Add that to the FW3 test: "..., severity=LOW" on a lens MED with pile is refused, and a reason with no severity word on a lens LOW with pile passes.

### regression#5 LOW: "a rebase is forbidden by the lane guard" is not true
- ~/.claude/hooks/lane-guard.mjs:121-130 blocks reset, stash, commit --amend, --no-verify, push, worktree remove, and switch, checkout and restore in unclaimed worktrees. It does not block `git rebase`. Spec 137:215 lists the same set and does not name rebase.
- This does not hurt the plan. Rebase replays non-merge commits with their old messages and no MERGE_HEAD. Those take the non-merge path, which is unchanged.
- Say nothing about a rebase ban in the card, the 7.4 sentence or the brief. State the true reason: no MERGE_HEAD, so the non-merge path.

### regression#6 LOW: judging by MERGE_HEAD loosens the commit-time check for merges whose subject does not start with Merge
- Of 396 merge commits across all refs, about 40+ carry subjects like "chore(...): merge ..." and "docs(137_mcqueue): merge board ...". The `^(Merge|Revert) ` skip never applied to them. They were judged against the whole side at commit-msg, and their authors added trailers. Under the plan they get the combined diff, as push and CI do.
- This is less strict at commit time but it matches the push and CI judgement (mergeArms). Record it so it reads as chosen, not missed.
- Non-merge commits whose subject starts "Merge": none. `git log --no-merges --all` gives 0. Non-merge "Revert" subjects: 3 (2ccb8c05e, f372c6f84, f8c56f23a). They stay skipped. So no tool or person writes a non-merge "Merge ..." message today, and none would be refused.
- Flow check for the combined-diff reading (stagedCombined against HEAD and every MERGE_HEAD line):
- backlog-fold.mjs makes `git merge --no-ff --no-commit`, writers, then `git commit`. Its subject is "Merge <branch> ... fold <task>" with the trailers at :246-252. MERGE_HEAD exists. A clean merge gives an empty set. Writer-changed paths differ from both parents and are judged with the fold's trailers, the same as push and CI would. A refusal makes the fold abort its own merge (D3 a). OK.
- The board commit job makes non-merge commits. Unaffected.
- A hand-resolved merge: the resolved paths differ from both parents and are judged. That is the e82e468e4 refused form and the intent.
- Octopus: handled if the code reads every line of MERGE_HEAD. State this in M-tests; add one three-parent case.
- Merge --no-commit then commit: same as the fold.
- Revert of a merge: the message begins `Revert "Merge`, so it is skipped as today.
- Cherry-pick: has CHERRY_PICK_HEAD, no MERGE_HEAD. It is judged as a plain commit. A picked "Merge ..." message with -m used to be skipped and is now judged by its full diff. That is correct for a one-parent result and matches push.
- Add M4-style evidence that MERGE_HEAD exists for `git merge` (not only `--no-commit`) during commit-msg. check-task-files.mjs:44 and check-backlog-task.mjs:19 already rely on it.

### regression#7 LOW: C2 table check leaves its fail direction unstated in three places
- The early return `if (moves.length === 0) return inMerge ? 0 : recordsFormErrors(...)` (:995) exists for these reasons:
- 7116dabbc (task-410 round 5): "the board is needed only for a task close".
- 3c16befd9 (task-470 piece A): merges are never form-checked, "those were checked on their own branches".
- The new check runs only when the staged set holds rule-lists.json, so records commits, the board job (HEAD on wf2/board passes) and ordinary merges stay cheap. Cost: one git read.
- The plan does not say what happens when:
- the card has no @lane- assignee or no Task: trailer;
- the launch commit L is not an ancestor of HEAD;
- the board table or launch card cannot be read.
Today's close fails closed (:1000), but "a commit that moves no task never needs the board". State "pass" for no lane, and fail closed only when a lane is found and a read fails. Say this in T2.
- MERGE_HEAD blob equality (S3 pattern, :984) reads only the first MERGE_HEAD line. An octopus table merge would be refused (fail closed, harmless, but name it).
- A cherry-pick of a board table row has no MERGE_HEAD. It is refused with the remedy "merge the named board commit". That is the intended remedy; say it.
- The 7.4 note and the refusal remedy are consistent with F10 at :1096 (a task whose Files line names the table is judged by its branch table with its keys pinned).

### regression#8 LOW: fixture maintenance setting is applied after the first commits of makeProject
- da7b13118 (2026-12-04, task-498, "fixture boards copied per case, lens inputs made in process"): the station suite on 1600e8f7e failed with worker timeouts. Boards are built once per option set and copied per case (fs.cpSync) so every case keeps its own board, base, worktree and panel-tools folder. "Every case and expected value is kept."
- So the per-case isolation is preserved by the plan. The new `git config maintenance.auto false` and `gc.auto 0` are repo config copied with the board. In backlog-lane.logic.test.ts only user.name and user.email are written (:667) and nothing asserts on config, gc, packs or object counts (grep found none). No assertion in that file changes. PREP_BOARDS (:673-680) copies the board after that config, so it also carries it.
- makeProject (helpers.ts:103) runs `git init` and `backlog init` before the config is set. If backlog init commits (UNVERIFIED), a detached maintenance run could already be started and could still be live at the copy. Set the config right after `git init` if helpers.ts may be touched; otherwise note the gap in FB0.
- backlog-fold.logic.test.ts also copies per case (da7b13118) and is not on the Files line. The same race may hit it (UNVERIFIED; no failure seen).

Checked: (altered thing, intent found preserved)
- Merge skip at gate.mjs:232, history: only commit 302696e87 touches it. The reason is unrecorded in the message (UNVERIFIED), consistent with push/CI mergeArms. Preserved through the combined-diff rule for the flows listed in regression#6. Rebase is not forbidden by the guard (regression#5).
- Pin H5 second half (a non-merge message with the red set fails): kept.
- `Revert ` skip: kept as is (no test pins it; see regression#3).
- check-partial-staging.sh: fbc88d30d (H2, 50 MB cap) and 50a472147 (cap fails closed, Regression Guardian HIGH and Code Reviewer MED). Loop 2 stays fail-closed for real corruption; quotepath=false changes only bytes above 0x7f. The 38 tracked non-ASCII names are board records. A staged one gets "(size unreadable)" today (the plan's own evidence), and loop 1 fails open for them. After the fix loop 1 now catches their partial staging, which restores the intent of 2a5fa02d5 (the hook tests the index). No ASCII name behaves differently. Names with tab, newline, double quote or backslash stay quoted either way (residual named in the plan). Loop 1 pathspec for names with `[`...`]` was not changed (UNVERIFIED for glob magic; git tries an exact literal match first).
- rule-lists.mjs:362 text and the :620 parser: both from 181e0e344 (V2.LIST, 2026-11-20; "unmatched paths get rows", "no silent 'no rules apply'"). The new text keeps "(add a row" once and the lazy group stops there, so the parse stays. The :1116 heading stays. No other consumer of the text found.
- GROUNDER_RULES (9) S5 reading: the S5 behaviour is kept; only the fallback is missing (regression#4).
- GF3 count 13 and BR1's phrase for (9) stay green; unchanged by the plan.
- ROUND2.testOnlySkip and the :606-620 test-only skip: unchanged. The :984 merge pass-through (S3, 828ee970e) is reused, not altered.
- check-lane-close.mjs early return: kept; the new check sits on a narrow trigger (regression#7).
- Spec 137 §7.6 sha and the SP1 to SP3 and L2 pins: unaffected, as the plan says. L2 pins only the prefix of practice 1; that prefix is kept (unless regression#1 is adopted, in which case there is nothing to change).
- Not traced, UNVERIFIED:
- The reason the original 302696e87 author chose to exempt Merge (no text beyond "exempt at commit-msg").
- Whether `git merge` (without --no-commit) writes MERGE_HEAD before commit-msg runs. That is the plan's M4, and the plan stops the lane if M4 fails.
- The exact meaning of coveredBy and launchCommitOf failures for lanes without a launch commit.
- Whether any other test file copies a board during fixture setup beyond the three named in da7b13118.

STATUS: ready
