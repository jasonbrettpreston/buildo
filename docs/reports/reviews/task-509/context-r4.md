# Review context for task-509 (no plan id) written 2026-12-05 by backlog-brief.mjs (round 4)

## Task
task-509 TOOLS.RERUN: the narrowed round 2 (re-review only the chunks a fix changed, task-414), task-493's nine recorded findings, and the phone suite at commit, the Spec 135 short notes and the CLAUDE.md sentence, cut from task-498
status: RUNNING · milestone: m-3 · assignee: @lane-mctool509 · labels: LANE-RECORDS, tooling

## Description
What it brings: a fix round skips its second review only for changes made to comply with the rules (RR-0814). It also clears the test-hygiene findings left from task-493 and lands the three tooling items of 2026-12-03. These items were cut from task-498 by RR-0762 D1. RR-0763 then let task-498 run to four review parts, and ruled that this card carries the right labels, all the context and its dependency and runs directly after task-498.

Source:
- RR-0762 D1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969-3972).
- Operator, verbatim: "Task 498 D1 yes".
- As put (:3970): "D1 take the cut (task-414 narrowed round 2 and nine findings to a successor card; reverses the RR-0752 join)".
- Reading (:3972): "The successor card of task-498 (task-414 narrowed round 2 and the nine findings) is created by the planner fold under this D1 (RR-0693)".
- task-498 plan v2, section 8, and the task-498 Description list "Moved to the successor card".
- Spec 137 7.1 (docs/specs/00-architecture/137_mcqueue.md:209): "a new card replaces part of a running card or is asked for (RR-0694)".
- RR-0763 (MD:3975, decision-346), operator, verbatim: "yes - new cards - need the right labels and all the context, dependencies and run together with their parent card - no hald measures ... yess to all". Ruled (:3977) and Reading (:3978): the task-498 successor card directly follows task-498.

Scope:
1. Task-414's narrowed round 2. The joins and rulings that move here:
 - task-414 (backlog/tasks/task-414, labelled dead; RR-0336 item 7; RR-0371);
 - RR-0752 (MD:3905), "Agreed update this task with the current tooling card", now reversed by RR-0762 D1 for task-498;
 - RR-0544 (MD:2809), "we also creating larger cards/tasks".
 - The source design (task-498 plan v2 section 8):
   - ROUND2 gains `narrowed: true` (scripts/hooks/check-lane-close.mjs:527).
   - `--review-diff task-N --changed-since <R>` prints the L..HEAD diff of the covered paths changed after R.
   - roundSkip (:565) stands round-1 outputs bound at R when out-<lens>-r2[-pN].txt with its in- input covers exactly those paths at HEAD.
   - The round 2 GROUNDER.md re-issues the round-1 verdicts.
   - The :688 message, scripts/analysis/backlog-lane.mjs:200 and Spec 08 (docs/specs/00-architecture/08_agents.md:364, :366, "task-414 narrows") name the new form.
   - Why: on task-489 a one-line comment fix after round 1 forced a whole-range round 2 (RR-0751, RR-0752).
2. Task-493's nine recorded findings (docs/reports/lanes/2026-12-03/mctool493/FINDINGS.md and TRIAGE.md):
 - round 1 p2#1 and round 2 p2#1 (the KT loader throws);
 - round 1 p2#3 (rename R2b);
 - round 1 p2#4 (T10 title);
 - round 1 p2#6 (NR4e non-empty assert);
 - round 2 p1#4 (Task: draft-N trailer);
 - round 2 p1#6 (KT2 assert);
 - round 2 p2#3 (lensBrief signature);
 - round 2 p2#4 (W1 guard).
3. The 2026-12-03 note of task-498 (RR-0704, MD:3632, operator verbatim "4,. y 5. y 6. y"; source ~/Buildo-scratch/lanes-20261202/OPT-LANE-PHONE-RECORDS.md RECORDS 5, from line 612):
 - the whole phone suite at commit (item 5);
 - the Spec 135 short notes form and its test (item 4);
 - one dated CLAUDE.md sentence that pre-commit also runs the phone tests (item 6).
4. Task-493 §16 item 10: a scripts/CLAUDE.md row for the lane tools.
5. The lens-count refusal at the end of an output lens run (orchestrator item 41, MD:3935, not a ruling: "a lens output with leaked notes should be caught when the lens run ends, not at close").
 - task-498 catches it at `backlog-brief.mjs --grounder` and at plan-prep review.
 - This card adds it to scripts/deepseek-review.js, through the close check's exported lensCountErrors (task-498 C1).

Files: scripts/analysis/mcbylaws/gate.mjs, src/tests/mcbylaws-gate.logic.test.ts, docs/specs/00-architecture/137_mcqueue.md, scripts/analysis/backlog-lane.mjs, src/tests/backlog/backlog-lane.logic.test.ts, src/tests/backlog/backlog-brief.logic.test.ts, scripts/hooks/check-lane-close.mjs, src/tests/backlog/check-lane-close.logic.test.ts, scripts/analysis/rule-lists.mjs, src/tests/backlog/rule-lists.logic.test.ts, scripts/hooks/check-partial-staging.sh, src/tests/hook-partial-staging.infra.test.ts, docs/specs/00-architecture/08_agents.md, docs/reports/reviews/task-509/, docs/reports/lanes/

Size: GUESS about 67,000 to 79,000 characters of review range:
- task-414 20,000 to 30,000;
- the findings 8,000 to 10,000;
- the 2026-12-03 items about 37,000 (task-493 §10);
- deepseek-review about 2,000.
That is one review part.

Rulings, verbatim: RR-0762 (:3969) as above; RR-0763 (:3975) as above; RR-0752 (:3905); RR-0704 (:3631) "1 y 2. y 3. y 4,. y 5. y 6. y"; RR-0544 (:2809); RR-0672 (:3441) "1 yes as long as these dont circumvent the interntion of the rules".

Note: task-498 keeps all of its commits, C5 included (RR-0763, four review parts). Nothing else joins this card from task-498.

## Acceptance criteria

## Implementation Plan
Planner: Lark-Plan-509
Plan id: PLAN-509-v2 (v1 with the round 1 fold, each change in the plan grounder's own wording)
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

Head read: wf2/board 8e54fe8ff5a4f38254e10e2285950e9c212f273f (/Users/brettpreston_macmini/Buildo-wt-board). The only commit since 46c502ba0 is the card's plan v1 (8e54fe8ff). `git diff --stat 46c502ba0 8e54fe8ff -- scripts src docs/specs .husky` is empty, so v1's cites hold, as corrected by the plan grounder's F11. Read-only. The planner wrote no files and ran no tests, hooks or generators.

Summary:
- Board head: 8e54fe8ff5a4f38254e10e2285950e9c212f273f. Its only changes since b0338f0d2 are the task-509 card and its plan v1 (`git diff --stat b0338f0d2 HEAD -- scripts src docs/specs` is empty), so every cite from v1 still holds at this head.
- Source for items 1 to 4: Heron's grounding (~/Buildo-scratch/lanes-20261205/planners/GROUNDING-509-gaps-Heron.md), which stands; nothing under DISAGREE.
- Item 5 is the card's own remedy (a bounded retry of the fixture copy), which rests on no cause; the probable cause is recorded, unproven.
- Item 6 is PENDING the operator's answer (FOR THE OPERATOR 2); it is much smaller than v1. On task-508 the strict reading of RR-0814 saves nothing; a reading put to the operator saves the whole second review (figures in item 6).
- Size guess for all six: 52,000 to 66,000 characters, one review part (C1 to C5 alone about 40,000 to 50,000).
- The live lanes mcapp499 and mcengine508 change no code path on the Files line below (they write only docs/reports/lanes/<date>/<lane>/, covered by the line's docs/reports/lanes/ entry; the files are disjoint).
0. Rules, order, form
- Rules quoted (DoD #1):
- RR-0809 (MORNING-DECISIONS.md:4260): "they need to be grounded and verified".
- RR-0810 item 2 (:4266): everything else on the card is frozen.
- RR-0812 (:4278): "run 509 now".
- RR-0813 (:4284): the narrowed round 2 is added; the freeze is lifted for that item only.
- RR-0814 (:4290): "should only be shortened when you are trying to comply with the rules not an issue with the content".
- The card's dated note of 2026-12-05 (card line 127): "Unless you are forced to do something - you do not do it".
- Authority of the commits: C2 to C5 (items 1 to 4) are the four gaps RR-0809 (MD:4263) put on this card, 'the four go on task-509, and they are grounded and verified first'; the RR-0810 Reading (MD:4270) passes items (1) and (2) of that ruling through the same grounding. C1 (item 5, the copy flake) is a gap line of the card dated 2026-12-05, not one of the four, and is put to the operator (FOR THE OPERATOR 3). C6 and C7 are RR-0813.
- Commits, in this order:
- C1 item 5 (the copy retry; test-only, first because every later station run of this lane runs backlog-lane.logic.test.ts)
- C2 item 1
- C3 item 2
- C4 item 3
- C5 item 4
- C6 item 6 (PENDING, F7)
- C7 the Spec 08 note of item 6 (PENDING)
Each commit goes through the real hooks, subject fix(137_mcqueue), trailer "Task: task-509". Test-only commits use test(137_mcqueue).
- Ruled by the plan grounder: the flake commit goes first.
- check-lane-close.mjs, rule-lists.mjs and .husky/* are table protected_paths, so their changes land before the close commit.
- gate.mjs is McBylaws "protected", not layer23. It needs no McBylaws-Task line (precedent 775628461), and its push asks the operator's tty approval.
- The push of the gate commit asks the operator's tty approval for gate.mjs and for src/tests/mcbylaws-gate.logic.test.ts (mcbylaws/protected-paths.json:63).

1. Merge messages (C2)

(a) M4 first, in src/tests/mcbylaws-gate.logic.test.ts, on both forms. M4a: a fixture whose commit-msg hook records whether MERGE_HEAD exists runs the two-step form, git merge --no-ff --no-commit side, then git commit -m 'Merge side' (the form of backlog-fold.mjs:292 and :347); the record shows it does. M4b: the same fixture runs the automatic form, git merge --no-ff -m 'Merge side' side, with a side that changes a Layer 2/3 path; the test asserts one of two named outcomes and the lane report records which: the merge commits (MERGE_HEAD was present and the combined set was empty) or it is refused with the --no-commit remedy in the output (MERGE_HEAD was absent). No outcome stops the lane: the rule below handles both.
- check-task-files.mjs:43-44 assumes this for the automatic form; no test shows it, so M4b is the proof.
- If M4a fails, the lane stops and reports.

(b) The gate change. Kept from v1, as the grounder required: the index against every parent, not `diff --cached` against HEAD.
- gate.mjs commitMsg (:229-251) gains mergeHeads(cwd): `git rev-parse --git-path MERGE_HEAD`, the same read as loop-gate-context.mjs:237-245. Only an absent file is 'none': git rev-parse --git-path MERGE_HEAD failing, or a file that exists and cannot be read or holds a line that is not a full object name, gives CANNOT (exit 1). stagedCombined returns CANNOT, never an empty set, when any of its git diff reads exits non-zero or its output cannot be parsed; only a successful read that intersects to nothing passes (the shape of the exits at gate.mjs:234 and :257).
- It gains stagedCombined(cwd, heads): the intersection of `git diff --cached --name-only -z --no-renames <rev>` over HEAD and every merge head, each path entered as status M (mergeArms :304).
- The skip at :232 becomes, in this order: a message that begins 'Revert ' is skipped as today; with merge heads (any subject, one that does not begin Merge included) the combined entries are judged through the same three arms and a successful empty set passes; with no merge head, a message that begins 'Merge ' is judged in full as an ordinary commit (the staged set against HEAD, the three arms) and each FAIL line is followed by one line naming the remedy (make the merge with git merge --no-ff --no-commit <commit>, then git commit); with no merge head and any other subject, as today. Chosen, not missed: a merge whose subject does not begin Merge is now judged by its combined diff, as push and CI judge it (mergeArms), not against the whole merged-in side, which loosens it; a Merge subject with no MERGE_HEAD is now judged instead of skipped, which tightens it. A rebase replays non-merge commits with no MERGE_HEAD and takes the non-merge path unchanged.
- Red tests:
- M1: an evil merge resolution, run --commit-msg, gives exit 1 and FAIL:H:no-approved. Red today: exit 0.
- M2: a clean merge passes.
- M3: parity with `--ci --base` on the committed merge, which shows the same verdict on its sha.
- M2 is built so it can fail: the side branch changes a Layer 2/3 path (l23Change on the side) and the merge adds nothing, so the staged set against HEAD is red and the combined set is empty.
- M5, the fold shape: git merge --no-ff --no-commit, then a writer-style path that differs from both parents (a McFrontend surface path), then --commit-msg on a fold-form message: refused without the McFrontend-Task trailer (FAIL:C:no-mf-task, the form of e82e468e4), passes with it; and a clean merge (empty combined set) passes. In the live repo mcbylaws/APPROVED is tracked, so arm H passes there; the incident was arms C and P, which M5 covers and M1 does not.
- M6: a message that begins Merge, no MERGE_HEAD, a red staged set: exit 1, FAIL:H:no-approved, and the output names git merge --no-ff --no-commit.
- M7: a message that does not begin Merge, with MERGE_HEAD, a red set against HEAD and an empty combined set: passes; a message that begins Revert with no MERGE_HEAD and a red staged set: passes (the pin H5 never held).
- M8: a three-parent merge: a path that differs from every parent is judged; a path equal to one parent passes.
- M9: a read failure (MERGE_HEAD holding a line that names no object, or a parent diff that exits non-zero): exit 1 with the CANNOT line, not a pass.
- Pin moved once: H5 at mcbylaws-gate.logic.test.ts:98-108 keeps its second half (a non-merge message with the red set fails) and its first half changes: a 'Merge' message with no MERGE_HEAD is now judged and refused (exit 1, FAIL:H:no-approved, with the --no-commit remedy line). The pass-through half moves to M2 and M7.
- The guard H5 protected: commit time used to diff the whole merged-in side, not the merge's own change. stagedCombined now answers that.
- The fold tests use stub hooks (backlog-fold.logic.test.ts:36) and do not move; M5 is the test that runs a fold-shaped merge through the real gate. A fold now meets at commit the refusal push already gave it (mergeArms, gate.mjs:297-319); the fold undoes its own merge on a refused commit (backlog-fold.mjs:276-287), so there is no new failure class. Two differences from push, now stated: commit time reads both the parent and the index register (gate.mjs:236-241), and a merge listed as a landing exception or pre-policy is excused at push (gate.mjs:360) but not at commit.

(c) The written half the grounder found missing. One sentence at the end of Spec 137 §7.4 (137_mcqueue.md:218):
"A merge of a named board commit into a lane, whoever makes it, carries Task: task-N and the one McBylaws-Task and McFrontend-Task id the lane's commits carry, as the fold collects them (backlog-fold.mjs:208-212); the commit-time gate judges the merge by its combined diff, as the station does. Make the merge with git merge --no-ff --no-commit <commit>, then git commit, as backlog-fold.mjs:292 does; a message that begins Merge and is committed with no MERGE_HEAD is judged as an ordinary commit and refused with this remedy."
- The sentence is appended to the end of the existing :218 line, so no later line moves.
- The same sentence goes in the lane brief as a new line after PRACTICE_LINES (backlog-lane.mjs:167-171).

(d) Who makes the merge is not decided by this card. Practice 1 (the 137 note at :154 and backlog-lane.mjs:168, written under RR-0679) says the orchestrator 'makes the board merges into the lane'; 7.4 (:218, from bf8e1ed91) says a running lane 'merges a named board commit'. Both are written and no ruling joins them. This plan changes neither PRACTICE_LINES[0] nor the 2026-12-02 note, adds no sentence that supersedes either, and words the new trailer sentence (c) to hold whoever makes the merge. The conflict is FOR THE OPERATOR 1 and is not on this card until he rules.

Pins:
- The 7.6 sha does not move. knownTraps hashes only the §7.6 text (rule-lists.mjs:77-85), and the edit is in 7.4.
- The SP1/SP2 checks on 7.4 (backlog-brief.logic.test.ts:148-160) use toContain and stay green. A new SP4 there pins the sentence.
- L2 (backlog-lane.logic.test.ts:353) pins only the prefix "after launch only the lane writes its card file", which is kept.
- SP3 (backlog-brief.logic.test.ts:290-300) reads the 2026-12-02 note line, which is not edited.
- A new L3 in backlog-lane.logic.test.ts pins the merge sentence in every brief, and reads the sentence from Spec 137 7.4 and asserts the brief line contains it (one parity assertion, so the two copies cannot drift).
- The list queue-137 is the whole of Spec 137 (rule-lists.json). No card that is plan-reviewed but not yet launched carries a queue-137 input (checked by listing docs/reports/reviews/*/in-plan-compliance-*), so the launch gate refuses no one.

Precedents:
- Gate: 775628461.
- Spec 137 and brief text: 58e2ef097 (task-498 C6, 7.4) and 5c4476dc9 (practice 4).
- Merge forms the sentence names: aac43869d, 80ef23f5a. e82e468e4 is the refused form.

2. Table row after launch (C3)

(a) Kept from v1: the refusal at commit.
- In check-lane-close.mjs check(), before `if (moves.length === 0) return ...` (:995), new tableLaunchErrors runs when staged (:973) holds scripts/analysis/rule-lists.json.
- What it reads:
- On HEAD refs/heads/wf2/board it passes (a board commit, the form of b0338f0d2).
- With neither board ref present (refs/heads/wf2/board and refs/remotes/origin/wf2/board both answer 'absent' to git show-ref --verify --quiet, exit 1) it passes; any other failure of that read refuses, naming the board ref (pass only on a positive 'absent').
- Per Task: trailer (a commit with no Task: trailer passes, check-backlog-task refuses it for scripts paths; two trailers are each judged): the board copy; a board copy that is absent or has no @lane- assignee passes (no launch to read: programme and worktree branches); with an assignee, launchCommitOf (:171) returning null refuses with noLaunchLine (:174), as the close does; L not an ancestor of HEAD refuses with the close's own text (:1049); git show L:<file> failing refuses naming the card at the launch commit; otherwise baseTask = git show L:<file> (as :1045-1056). The staged set counts A, M and D (a staged deletion of the table is an edit).
- In a merge, a table blob equal to MERGE_HEAD's passes (the S3 pattern, :984; first MERGE_HEAD line only, so an octopus table merge is refused, fail closed). A cherry-pick of a board table row has no MERGE_HEAD and is refused with the same remedy, merge the named board commit.
- It refuses when !coveredBy(filesEntries(baseTask), table), which is :1098's ownsTable test. The refusal names the remedy: a board commit under its ruling (b0338f0d2), then merge that named board commit (80ef23f5a).
- Red tests T2a to T2e, as in v1 (scenario :113):
- T2a: RUNNING, staged table, launch Files without it: refused. Red today: exit 0.
- T2b: launch Files names it: exit 0.
- T2c: mergeHead 'same': exit 0.
- T2d: on wf2/board: exit 0.
- T2e: noBoard: exit 0.
- T2f: the table staged as a deletion with Files naming it: exit 0; without: refused.
- T2g: no Task: trailer: exit 0. T2h: the board copy has no @lane- assignee: exit 0.
- T2i: assignee present, no launch commit: refused naming noLaunchLine. T2j: L not an ancestor of HEAD: refused. T2k: the board ref read fails (a corrupt ref file): refused, not passed.
- T2l: a merge that hand-resolves the table (blob equal to neither parent) with a launch Files line that does not name it: refused. aac43869d is a control that passes, because task-486's launch Files names rule-lists.json; 9617ed84d is the refused form.
- Not moved: the T4 controls (:1680-1692) and the close cases (:584-588).

(b) Added: the misleading text at rule-lists.mjs:362.
- Today it says "(add a row to the table, or fix the Files line)".
- It becomes "(add a row to the board's table (a lane's own row applies only when its launch Files line names scripts/analysis/rule-lists.json: land the row on the board under its ruling and merge that named board commit), or fix the Files line)".
- The text must still start "(add a row": the check-tasks parser at rule-lists.mjs:620 matches `/matched by no row[^:]*: (.*?) \(add a row/`. :620 is unchanged.
- Pins: rule-lists.logic.test.ts:401 and rule-lists-table.logic.test.ts:189, :356 match only "matched by no row" and do not move. The heading at rule-lists.mjs:1116 is not changed.
- New red test RL1 in rule-lists.logic.test.ts, next to :401: the refusal contains "a lane's own row applies only when its launch Files line names".
- This puts rule-lists.mjs and rule-lists.logic.test.ts on the Files line.
- Precedent: 3c16befd9 (a check at the records commit); fbed4bac8 (rule-lists.mjs refusal text).

3. check-partial-staging.sh (C4)

Grounder's facts, re-read at head:
- Loop 1 at :13-15 fails open: a quoted pathspec matches nothing, so `git diff --quiet` returns 0.
- Loop 2 at :23-31 fails closed: "(size unreadable)".
- There are 38 tracked non-ASCII names (`git -c core.quotepath=false ls-files`).
- Under quotepath=false no tracked name is still quoted (count 0).

Fix: both `git diff --cached --name-only --diff-filter=ACMR` become `git -c core.quotepath=false diff ...` (the form of check-task-files.mjs:18).

Why quotepath and not -z:
- The hook runs under bash from .husky/pre-commit:16, but its shebang is #!/bin/sh and its test runs it with `sh` (hook-partial-staging.infra.test.ts:47).
- -z needs bash's `read -d ''`, so it would change the test's runner too.
- quotepath is POSIX and fixes all 38 tracked names.
- Residual, not built: a name holding a tab, newline, double quote or backslash (none tracked).

Red tests:
- P1: a staged 1 KB 'task-1·B.md' gives exit 0. Red: exit 1, "(size unreadable)".
- P2: a staged 'task-1·B.md' with unstaged edits gives exit 1 naming "  task-1·B.md". Red: exit 0.
- Not moved: tests :68-132; the first-line pin :89-92; hooks-composition :470-481.
- Gap lines merged: the card's "Further gap line of 2026-12-05" for this hook is the same defect; this commit closes both lines.
- Precedent: fbc88d30d, 50a472147.

4. Grounder forms (C5): the severity clause only

QUOTE_FORM is dropped. The verdict-quote rules (4), (5) and (6) have been printed since 5c4476dc9.

GROUNDER_RULES (9) at check-lane-close.mjs:88 becomes:
"(9) a REJECTED or CONFLICT verdict carries a reason of 30 or more characters, a CONFIRMED verdict a severity and its fold; the severity is the FIRST word of the reason ("LOW because ..."), a severity word later in the reason (severity=LOW) is not read; a CONFIRMED or CONFLICT verdict with no severity word first takes the severity of the lens or seat finding (CRITICAL if it has none); and pile or wontfix closes only a LOW or NIT"

Why the clause and not a more tolerant reasonSev:
- reasonSev (:210-211) reads only the first word on purpose. S5 (task-453), in its comment: "a severity word later in the reason ('not a NIT') sets nothing". A tolerant read would bring that false match back.
- The clause is one string, read by both briefs (GROUNDER_RULES_TEXT).

Pins:
- GF3 (backlog-lane.logic.test.ts:1109) count 13 is unchanged.
- :1110 is built from the export.
- BR1's phrase for (9), "a reason of 30 or more characters" (:1093-1095), is kept.
- GF1 (backlog-brief.logic.test.ts:214) loops the export.

Red test FW3 in backlog-brief.logic.test.ts:
- GROUNDER_RULES[8] contains "FIRST word of the reason".
- outcomeErrors agrees: a reason "LOW because ..." with pile passes; "... severity=LOW" on a lens MED with pile is refused; a reason with no severity word on a lens LOW with pile passes, and on a lens MED with pile is refused.

Precedent: 5c4476dc9.

5. The fixture-copy flake (C1)

Evidence:
- Both station failures are the same throw at `fs.cpSync(t.dir, board, ...)` (backlog-lane.logic.test.ts:57): "ENOENT, No such file or directory '<T>/bl-lane-board-XXXX/board/.git/objects'". Runs b6652bbfd-20261205-105835/suite.log:1155, :3676 and 80ef23f5a-20261205-132953/suite.log:1358, :3688.
- Each failing call was the FIRST use of its fixture key:
- :801 `prepFixture({type:'fix', files:'src/lib/massing/geometry.ts'})`
- :1028's `extraOf({type:'fix'|'build'})`
So the template was built (makeProject, mk, git commit, then plantEvidence's two git commits) and copied milliseconds later. Copies from an already-cached template have never failed.
- The partial destinations still exist. bl-lane-board-4VTsyb/board/.git holds only config and objects/ (9 fan-out dirs). bl-lane-board-92nAMj holds config and 45 dirs. The copy died inside the source's .git/objects.
- No test cleans tmp dirs (helpers.ts:38-40 is mkdtemp only), and the sources (bl-proj-*) are still present. So no teardown and no other case removes the source.
- Vitest forks do not share the module-level Map. The flake window opened with da7b13118 (2026-12-04, "fixture boards copied per case").

Probable cause (UNVERIFIED as to the exact file):
- git 2.56 ends every commit by starting `git maintenance run --auto --detach` in the background.
- That run takes the lock file .git/objects/maintenance.lock and removes it when it exits.
- So a copy of .git/objects begun just after the template's last commit lists that file, then finds it gone.
- No pack exists in any sampled template, so no repack ran. Only the lock and auto-check fit.

Fix (the card's own named remedy, 'the copy needs a retry'): one helper copyBoard(src, dest) in src/tests/backlog/backlog-lane.logic.test.ts, used at the three board copies (:57, :666, :677). It runs fs.cpSync(src, dest, { recursive: true, verbatimSymlinks: true }); on an ENOENT error it removes dest (fs.rmSync, recursive, force) and tries again, at most 3 attempts in all, and rethrows the last error; any other error is rethrown at once. It rests on no cause: a file that vanishes during the copy, whatever removes it, is met by the next attempt. The config lines (maintenance.auto, gc.auto) are not built: they rest on a cause this plan marks UNVERIFIED and change repo config on every fixture board. If a later station exhausts the retry, plan v3 may add them, only after a probe shows a 'maintenance run --auto' child after a commit and a maintenance.lock appearing in .git/objects within the copy window. Proof: R1 (red today, no helper): a copy function that throws ENOENT once, then succeeds: copyBoard returns and dest holds the files. R2: it throws ENOENT three times: copyBoard throws the third error after 3 calls and dest was removed between calls. R3: it throws EACCES once: rethrown at once after 1 call. FB0 and FB1 are dropped. The same copy pattern at src/tests/backlog/backlog-fold.logic.test.ts:45 is not changed (no failure seen; the file is not on the Files line): the lane writes one line on the card naming it, for the Files line if it fails there.
- Precedent: da7b13118.

6. The narrowed round 2, re-designed to RR-0814 (C6, C7)

STATUS: PENDING the operator's answer to FOR THE OPERATOR 2. C1 to C5 do not wait for it. The lane builds C6 and C7 only when his answer is pasted on the card as a dated note, and builds the form that note names; with no answer, C6 and C7 are not built and the card closes on C1 to C5 with item 6 left on it. Authority: RR-0813 (MD:4287), 'the narrowed round 2 is added to task-509's slice. The freeze of RR-0810 item 2 is lifted for this one item only.' RR-0814 (MD:4293), 'the second review is shortened only when the change after round 1 was made to comply with the rules, not when it answers an issue with the content.' Its Reading (MD:4294) is the orchestrator's, not a ruling; the class list below follows it. RR-0814 supersedes the card's source design (ROUND2 narrowed, --changed-since, r2 files, round-1 verdicts re-issued) for what may skip, and the card Description sentence 'a fix round re-reviews only the chunks the fix changed' is amended by the orchestrator, by CLI, at the fold to 'a fix round skips its second review only for changes made to comply with the rules'.

Today's code already excludes records. fixPaths (check-lane-close.mjs:1080) drops backlog/ (the card) and the table's exempt paths: docs/reports/lanes/**, docs/reports/reviews/**, the surface goldens, the rules page and others. Card notes, lane report files and review records therefore never reach round 2. A commit message moves no path. None of this is rebuilt.

What is left to class is each path p in fix = fixPathsOf(R) (covered by the Files line, not exempt, not backlog/). The tool decides from git alone. p is COMPLIANCE ("brought from the board") only when all four hold:
- (a) No non-merge commit on the first-parent chain R..HEAD touches p: `git --literal-pathspecs rev-list --first-parent --no-merges R..HEAD -- p` is empty.
- (b) A merge M on that chain has a second parent B that is an ancestor of the board ref and lies on the board's own first-parent chain (git rev-list --first-parent <board ref> holds B), and blob(HEAD:p) == blob(B:p).
- (c) The lane side did not change p between merge-base(M^1, B) and M^1, so the merge dropped no reviewed lane change.
- (d) p is in a records class of the RR-0814 Reading: under docs/specs/, under .cursor/, a CLAUDE.md file, or scripts/analysis/rule-lists.json (the table). A path under src/, mobile/, supabase/ or scripts/ (the table excepted), and any seed, fixture, test or generated file, stays content whatever the git reads say.

Everything else is CONTENT: code, seed, test, generated files (a brought test file can relax what judges the lane's code and a station pass does not see it), any path made or resolved in a merge (the combined diff), and a lane's own table edit. Item 2 refuses such a table edit unless the launch card names the table, so a ruled row reaches a lane only as a brought board path.

Rule:
- If every fix path is compliance, the round-1 outputs stand at R. They need a STATION.pass on a commit at or after the last change (stationProblem :590-600, reused). The round line uses the existing summary.skipped path (:369-372).
- If any content path is in fix, the whole-range round 2 stands as today.
- The test-only skip (:606-620) is unchanged.
- Mixed test plus brought paths is refused, not merged into one skip. That is the stricter choice, and the plan grounder can widen it.

Why this is safe: a brought path is the board's own blob. It was not changed by the lane, and no lane change was dropped by (c). Its content was reviewed, or ruled, where it was made. The station still proves the merged tree.

Code:
- ROUND2 (:568) becomes { testOnlySkip: true, brought: true }; roundSkip (:607) returns no-skip only when both are false and reads the test-only branch only when testOnlySkip is true. rounds.commits holds at most 31 commits and 30 are tried (:1081, :609): a merge that brings board commits touching covered paths can push R out, and the result is today's refusal (fail safe).
- roundSkip (:606) gains a pure callback brought(p), default `() => false`, so T3b (:1642-1658) is unchanged. It returns skip when every fix path passes brought().
- check() builds brought from the three git reads.
- The :729 message names the content paths that kept the whole round.
- The :729 message and backlog-lane.mjs:189 hold the phrase "the narrowed round 2 is task-509" and are changed to the brought-path rule; the :659 layout text is re-read and changed only if it contradicts the rule.
- C7: the Spec 08 note (M-246 form, the form of 3c16befd9) is appended to the :366 line (no line moves), and also says that the review diff printed by --review-diff still lists every covered L..HEAD path while a skipped round 2 stands the round-1 outputs at R, as the test-only skip does.

The v1 design is dropped: the r2 files, `--changed-since` and the lensOut stem. The lens-input naming question is moot and was not resolved.

Red tests in check-lane-close.logic.test.ts:
- N1: pure roundSkip.
- N2: a scenario whose round-1 fix is a merge of a fixture board commit that changes a covered path the lane never touched, with STATION.pass: closes. Red: refused "needs the whole-range round 2".
- N3: the same merge that also re-makes a covered file (combined diff), or that takes the board's side over a lane change (rule c): refused.
- N3 also asserts the :729 message names the content paths that kept the whole round. N4: a brought src file (byte-equal to the board's, unchanged by the lane) keeps the whole round. N5: B on a folded lane branch, not on the board's first-parent chain: refused. N6: a path holding [ ] is read literally.

Pins:
- backlog-lane.logic.test.ts:318 ("the narrowed round 2 is task-509") is re-pinned once, in C6.
- :327 "under the SAME names" is kept.
- WR at :1616 and :1635 keep their prefix "needs the whole-range round 2 at HEAD".

Cost of C7: the Spec 08 note changes list agents-s7-s11. task-130 (LATER) carries that plan input, so at the C7 fold the orchestrator writes one dated note on task-130's card (RR-0694, a line on an existing card; source: PLAN-509 C7, 08_agents.md:366): 're-make the agents-s7-s11 plan input at the next plan round'. C7 is pending, so the note is written only if C7 lands.

Worked example, task-508 (computed with the close's own coverageOf rules, ~/Buildo-wt-mcengine508):
- Range: launch L = 8c2c017cd, R = 74d1c0e6f (round-1 inputs; 4dc3ee369 changed only the card), HEAD = 80ef23f5a.
- Whole round 2 today: 75 paths, 278,620 characters. The station's figure is 278,799.
- After R, 403 paths changed. 110 are covered: 104 exempt goldens and the 6 fix paths (the card is not among them).
- That leaves 6 fix paths, 14,499 characters:
- Brought (compliance), 4 paths, 5,706 characters: docs/reference/maxbld-report-v2-schema.md (1,423), maxbld-report-v2.schema.json (1,418), maxbld-report-v2.types.ts (776), src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts (2,089).
- Content, 2 paths, 8,793 characters: scripts/surfaces/_schema/report-v2.decl.json (1,407) and scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json (7,386). Both were re-made by their generators inside the merge, so they differ from both parents.
- Strict RR-0814 result: content changed, so the whole round stands at 278,620. The saving is 0, whatever the class list, because two content paths remain; this is why item 6 waits for his answer.
- v1's narrowing would have reviewed 14,499.

FOR THE OPERATOR, a cleaner line the code supports (rule: RR-0814 Ruled, MD:4293, quoted above; the current skip is check-lane-close.mjs:607; if he says no, nothing is built and item 6 stays on the card). Count also as compliance a merge-made path that is in the fold's generated set (backlog-fold.mjs generatedSet: outputs with a generator, re-made on the merged tree).
- task-508 would then have needed no re-review (0 of 278,620).
- The risk: a generated output combining both sides' content was never reviewed as combined (the landing sample, 7,386 characters).
- Not built unless he rules it.

7. Size (GUESS)
- Raw changes: about 36,000 characters.
- Item breakdown: 1 about 12,000; 2 about 8,000; 3 about 2,500; 4 about 1,500; 5 about 2,000; 6 about 10,000.
- Context lines add 12,000 to 18,000 and file headers 3,000 to 4,000; the long lines are backlog-lane.mjs:189, 137_mcqueue.md:218 and the Spec 08 note, not check-lane-close.mjs (about 100 characters a line).
- Total: 52,000 to 66,000, the added tests included. One part.
- If the measured range is over 80,000 the review is two parts, cut by the tool at file boundaries (rule-lists.mjs lens-input; Spec 08 :231), never by commit: check-lane-close.mjs and its test, edited by two items, fall whole into one part. The operator decides the split.

8. Left on the card, frozen (RR-0810 item 2, MD:4268-4269, 'Ruled: yes to all three'), each by name: the nine task-493 findings (card scope 2); the phone suite at commit, the Spec 135 short-notes form and its test, and the dated CLAUDE.md sentence (scope 3); the scripts/CLAUDE.md lane-tools row (scope 4); the lens-count refusal in scripts/deepseek-review.js (scope 5); Lines A, B and C of RR-0799 (the Spec 136 rule, the one place the report design is named, the plan-review check of the report design file); the three owed lines of 2026-12-05 (save-report round 2, Spec 08 line 497, the stamp-only re-stamp); the two lines from task-513 (the ls-files calls, the pre-commit related run); the fifteenth planner trap and the CAPTURE OWED line (RR-0786 e). 'v1 section 7' was never placed, so this list replaces the reference.

9. Commit messages: no R-XX, M-n, LC-n, INV-n or BOOT-1 token (no R-LF, R-MA, R-KP, M-246 in a message); rows are named in words; RR-NNNN appears only in Operator-Ruling lines.

Known traps block:
1: not applicable, no test count or exact-list pin is moved by two commits; each pin (H5, backlog-lane.logic.test.ts:318, GROUNDER_RULES text) is moved once in one commit
2: not applicable, no generated output moves: no new file, no table row, no seed or golden; the 7.6 sha is unchanged because 7.4 is outside the hashed section
3: applies, section 9 and the subject and trailer form in section 0
4: applies, section 0: every cite re-read at 8e54fe8ff; the live lanes mcapp499 and mcengine508 change no code path on the Files line
5: not applicable, no page-table key is added or removed; no report surface, response fixture or landing sample is edited by this card
6: not applicable, no new file is created in this slice; every test goes into an existing test file
7: applies, the pin lists in sections 1 to 6, each found by grep (H5, L2, SP1 to SP3, :401, :189, :356, GF3, BR1, T3b, WR, :318)
8: applies, section 1 (MERGE_HEAD during commit-msg, M4), section 2 (trailer, board ref, card at L), section 6 (git reads of R..HEAD, second parents, blobs; ROUND2 constant)
9: not applicable, no golden or witness capture is made or carried over; no capture writer runs in this slice
10: applies, the Files line is written once, in the Description (text above)
11: applies, section 6: no new record kind; STATION.pass and the round line are written once, by the existing tools
12: not applicable, no UI change: hooks, gate, lane tools, tests and two spec notes; no page or phone layout moves
13: not applicable, no no-value or placeholder copy; the new strings are refusal and brief text taken from the code they describe
14: applies, section 8: the task-498 section 8 items are item 6 here (pending) or frozen under RR-0810 item 2 and listed by name

Critical files:
- /Users/brettpreston_macmini/Buildo-wt-board/scripts/analysis/mcbylaws/gate.mjs (:229-251, :297-319)
- /Users/brettpreston_macmini/Buildo-wt-board/scripts/hooks/check-lane-close.mjs (:88, :568, :590-620, :659, :729, :973-995, :1080, :1098)
- /Users/brettpreston_macmini/Buildo-wt-board/docs/specs/00-architecture/137_mcqueue.md (:154, :218)
- /Users/brettpreston_macmini/Buildo-wt-board/src/tests/backlog/backlog-lane.logic.test.ts (:33-58, :318, :353, :1085-1112)
- /Users/brettpreston_macmini/Buildo-wt-board/scripts/analysis/rule-lists.mjs (:362, :620)

UNVERIFIED:
- M4: MERGE_HEAD present at commit-msg on an automatic merge. check-task-files.mjs:44 already assumes it.
- Item 5's exact mechanism (the retry does not depend on it).
- Whether 278,620 and the station's 278,799 differ only by framing.
- Item 1(d) is not decided here; FOR THE OPERATOR 1.

Plan review round 1: 49 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-509/GROUNDER-PLAN.md; triage docs/reports/reviews/task-509/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 MED folded cut by the tool at f
plan-compliance-agents-s5-1to3#2 HIGH folded words the new traile
plan-compliance-agents-s5-1to3#3 MED folded for what may skip, a
plan-compliance-agents-s7-s11#2 MED folded C1 to C5 do not wait
plan-compliance-agents-s7-s11#3 MED folded becomes { testOnlySk
plan-compliance-agents-s7-s11#5 MED folded if he says no, nothi
plan-compliance-inc-1#1 HIGH folded This plan changes ne
plan-compliance-inc-1#3 MED folded on an ENOENT error i
plan-compliance-inc-1#4 MED folded Lines A, B and C of
plan-compliance-ms-1#5 HIGH folded Both are written and
plan-compliance-ms-1#7 MED folded freeze of RR-0810 it
plan-compliance-plan-protocol#1 HIGH folded The conflict is FOR
plan-compliance-plan-protocol#2 MED folded C2 to C5 (items 1 to
plan-compliance-plan-protocol#3 MED folded a fix round skips it
plan-compliance-plan-protocol#4 MED folded If a later station e
plan-compliance-plan-protocol#5 MED folded was never placed, so
plan-error-paths#1 HIGH folded only a successful re
plan-error-paths#2 MED folded or holds a line that
plan-error-paths#3 MED folded any other failure of
plan-error-paths#4 MED folded with an assignee, la
regression#1 CRITICAL folded Who makes the merge
regression#2 HIGH folded stays content whatev
regression#3 MED folded M2 is built so it ca
regression#4 MED folded with no severity wor
integration#1 MED folded with merge heads (an
integration#2 MED folded M5 is the test that
integration#3 MED folded The staged set count
reality-check#1 HIGH folded M4b: the same fixtur
reality-check#2 MED folded R3: it throws EACCES
reality-check#3 MED folded first-parent chain (

## Implementation Notes
2026-12-04 RR-0786 e (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4122): the operator names a new planner trap for Spec 137 section 7.6 (the fifteenth, by ruling): a plan whose Files line names a converted step's step file, descriptor, notes file or compute module owes that step's witness re-capture in the same commit and names the capture job, its hours and its storage figure; a plan that changes only seeds or helper files says no fingerprinted file moves and names the later capture that carries its rows. Adding it changes the section's sha, so plans carrying the old Known traps line are re-lined (tasks 507, 512, 503 at their next plan version). Join this card's Spec 137 commit; a launch-time CAPTURE OWED line in the lane tool is the companion item.

Dated note 2026-12-04 (M-246, prior text kept; RR-0786 · task-509 · Backlog; operator, verbatim: "This is approved as well.")

Dated note 2026-12-04 (orchestrator; RR-0799, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4201, operator, verbatim: "yes add now"; larger card per RR-0544, a gap is a line on an existing card per RR-0694). Three lines join this card. They are not planned yet; the planner places them in the plan and the Files line.

Line A, a rule in Spec 136 (the McFrontend handbook), "where a report value comes from". A planner walks it top to bottom and stops at the first step that answers:
1. A number is computed and stored by the engine, never on the page (fe.05 today).
2. A choice between values that are already stored is made when the report is read (most space, RR-0661 item 5; which roof form leads, report draft v3 pub-v3/build.mjs:797). No new stored row.
3. The rule behind such a choice is data in the by-law catalogue, not a test and not page code (RR-0746).
4. A new stored row is asked for only when steps 1 to 3 cannot produce the value; the plan then states the storage cost and the run that stores it.
5. A question reaches the operator only when the approved design, the rulings and this ladder all fail to answer it; the plan quotes where it looked.

Line B, the approved report design is named in ONE place in Spec 136: the report draft v3 of 2026-11-30, ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html (RR-0794). Spec 135 line 86 (FE-64), which names pub/B.html as "the approved report, RR-0634 frozen", is corrected to point there. Later rulings still override the draft where they differ.

Line C, a tool check: the plan review tool refuses a report plan (a card whose Files line resolves to the report surface rows) that cites a report design file other than the one Line B names. Cause: on 2026-12-04 task-132's planner, three seats and a grounder all judged against the stale pub/B.html because the orchestrator's note named it and nothing checked; five cards cite it (task-132, 374, 481, 491, 503). Planted proof both ways (a plan citing pub/B.html is refused; one citing the named file passes).

Dated note 2026-12-04 (M-246, prior text kept; RR-0799 · task-509 · Backlog; operator, verbatim: "yes add now")

Owed lines from 2026-12-05 (gaps found closing plan review round 2 on tasks 130 and 132; a gap is a line on an existing card, RR-0694; ruled by a separate grounder the same day, verdict ALL VALID with the route at fault):
1. save-report has no round 2 path: it refuses GROUNDER-PLAN.md and FOLD-CHECK.md when the name exists (rule-lists.mjs, the once-only check), while plan-prep review --new-round leaves GROUNDER-PLAN.md and TRIAGE-PLAN.md in place beside their -rN copies and post and commit read them in place. Either save-report accepts the replacement when the -rN copy exists, or --new-round moves the old files aside.
2. Spec 08 line 497 (task-448, RR-0423) says the plan grounder itself writes FOLD-CHECK.md and no separate fold-check agent is run; the gate (foldCheckErrors) checks only that the checker is not the lane. One of the two is amended.
3. A stamp-only re-stamp has no tool: a plan-prep restamp that records the grounder's re-read would replace the hand edit of the last Plan line.
Record of the route breach (Spec 137 7.3, a refusal is met by its own named remedy or the work stops): on 2026-12-05 the orchestrator, after save-report refused, placed the round 2 grounders' own text over docs/reports/reviews/task-130/GROUNDER-PLAN.md and docs/reports/reviews/task-132/GROUNDER-PLAN.md by file copy (hashes 664598e35baa and 8d24364550f3, equal to the held copies in ~/Buildo-scratch/lanes-20261204/seats-r2/ before the Plan line), overwrote task-130's FOLD-CHECK.md with a separate checker's text (Flint-Check-R7), and re-stamped task-503's FOLD-CHECK.md Plan line on a byte-identical plan. The one-line swap in task-132's grounder file is the grounder's own re-issue (commit e933f8164). Separate checkers ran for tasks 130 and 132 (Flint-Check-R7, Quill-Check-S4) against the Spec 08 line 497 reading in line 2.

Line of 2026-12-05 from task-513's plan review round 1 (plan grounder Wren-Rule-G5; findings plan-error-paths#1, plan-error-paths#3, plan-error-paths#4 and regression#1 of task-513; placed here, not on task-343, by the grounder's follow-up ruling, because the commit hook refuses task-343's file name): src/tests/mcbylaws-frontend.logic.test.ts:425 and src/tests/surfaces/register-locks-resolve.infra.test.ts:88 whole-tree git ls-files calls carry no timeout; the :425 call has no status check; the 64 MiB limit is a literal repeated at each whole-tree call instead of one helper; left out of task-513 by RR-0539's one-line changes.
Further gap line of 2026-12-05: scripts/hooks/check-partial-staging.sh:24-31 refuses any commit staging a file whose name holds a non-ASCII character (task-343's card, '1·B'): git prints the name quoted, git cat-file -s fails on it and the hook prints '(size unreadable)'. The fix is the -z form or core.quotepath false in the hook.

Gap line of 2026-12-05: src/tests/backlog/backlog-lane.logic.test.ts test B2 failed once at the station on lane mcfix513 (fail file b6652bbfdcd45a70b3e244c3d40c97f0306dde28.fail): ENOENT on .git/objects while fixtureBoard (line 57) copied a fixture board into a temp folder with fs.cpSync; the change under test touches neither that file nor what it reads; one station re-run ordered, its result on the task-513 lane report. If it recurs, the copy needs a retry or a per-case source.

2026-12-05 four enforcement gaps from task-508 and task-499 today, each a line for this card's plan (operator, verbatim, same day: "Unless you are forced to do something - you do not do it"; a gap is a line on an existing card, RR-0694). (1) Merge messages: the commit-message gate skips any message starting Merge (scripts/analysis/mcbylaws/gate.mjs:232) while the station's range run judges every merge by its combined diff (gate.mjs:297-325); a lane merge of the board that re-made front-end report files went in without its McFrontend-Task line (e82e468e4), failed the station, and could only be cured by the operator re-making the message (80ef23f5a). Wanted: the commit-time gate judges a merge as the range run does, or a lane merge command writes the trailers as the fold does (scripts/analysis/backlog-fold.mjs:208-212, :246). Precedent form: aac43869d. (2) Rule table row after launch: the close reads the table from the range base unless the LAUNCH card names the table (scripts/hooks/check-lane-close.mjs:1098); a row ruled after launch (RR-0791, lane commit 9617ed84d) was accepted at commit and refused only at the close, eight sessions in; cured by a direct board commit under RR-0806 and RR-0807 (b0338f0d2). Wanted: the commit hook refuses, or warns with the remedy, when a lane commit edits the table and the launch card does not name it. (3) Non-ASCII file names: scripts/hooks/check-partial-staging.sh:20-30 reads staged names quoted and reports the task-343 card as size unreadable; the quotepath commit form is ruled for merges and folds carrying that card until this is fixed (RR-0806 item 2); the orchestrator's re-run of 929b6a7e2 in that form before the ruling was a departure from Spec 137 section 7.3, recorded here; so was the orchestrator, not the lane, making that merge (section 7.4). (4) Grounder brief: the output grounder brief does not print the outcomes pre-check's forms (severity read from the first word of the verdict reason, check-lane-close.mjs:210-211; quotes matched after stripping); task-499's close took two sessions for it. Wanted: backlog-brief.mjs --grounder out prints both forms. Also owed from task-513, recorded here: its output findings out-code-review#1 and #2 (piled), and that the pre-commit related run cannot see tests that read seed JSON or generated documents (.husky/pre-commit:56), so hash pins and scorecards fail only at the station.

2026-12-05 taken on the board at lane launch (lane mctool509, worktree /Users/brettpreston_macmini/Buildo-wt-mctool509, branch wf2/mctool509), RR-0240

2026-12-05 C1 (plan section 5): copyBoard in src/tests/backlog/backlog-lane.logic.test.ts retries the fixture board copy on ENOENT (3 attempts, destination removed between them); tests R1 to R3. The same copy pattern at src/tests/backlog/backlog-fold.logic.test.ts:45 is not changed (not on the Files line; no failure seen there): if it fails at a station, that file joins the Files line.

2026-12-05 C2 (plan section 1): the commit-time gate judges a merge in progress by its combined change (mergeHeads, stagedCombined in scripts/analysis/mcbylaws/gate.mjs); a Merge message with no MERGE_HEAD is judged as an ordinary commit with the --no-commit remedy; Spec 137 7.4 and the lane brief carry the merge sentence; tests M1 to M9, H5 moved once, SP4, L3. Item 1(d) (who makes a board merge) is not decided here: PRACTICE_LINES[0] and the 2026-12-02 note are unchanged.

2026-12-05 C2 landed 3d41d1bb6; M4b outcome: MERGE_HEAD is present at commit-msg on an automatic merge (git merge --no-ff -m), so that merge is judged by its combined set and committed. C3 (plan section 2): tableLaunchErrors in scripts/hooks/check-lane-close.mjs refuses at commit a lane commit staging scripts/analysis/rule-lists.json when the task's launch Files line does not name it; the rule-lists.mjs unmatched-path refusal names that rule; tests T2a to T2l, RL1.

2026-12-05 C3 landed 7976f4a26. C4 (plan section 3): both staged-name reads of scripts/hooks/check-partial-staging.sh run with core.quotepath=false; tests P1, P2. Closes this card's two gap lines of 2026-12-05 on that hook.

2026-12-05 C4 landed b6cd1fbcc. C5 (plan section 4): GROUNDER_RULES (9) in scripts/hooks/check-lane-close.mjs states that the severity is the first word of the reason, the fallback to the lens or seat severity (CRITICAL with none), and that pile or wontfix closes only a LOW or NIT; test FW3.

2026-12-05 C5 landed 7955a7ee2. Station PASS on 7955a7ee2 (STATION.pass, commit f08ffec32). Output review round 1: review diff 63,746 characters, 12 paths, one part; out-code-review-p1.txt, five findings (two LOW, three NIT), committed d88bc29fc. Grounder owed. Item 6 (plan section 6, C6 and C7) not built: no dated note with the operator's answer is on the card. Item 1(d) not decided here.

## References
- docs/reports/reviews/task-509/GROUNDER-PLAN.md
- docs/reports/reviews/task-509/TRIAGE-PLAN.md
- docs/reports/reviews/task-509/seat-integration-1.md
- docs/reports/reviews/task-509/seat-reality-check-1.md
- docs/reports/reviews/task-509/seat-regression-1.md
- compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
- compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

## Documents
- (none)

## Decisions in force (titles; the ones this task names carry the operator's words)
- RR-0005 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0087 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0315 Plan: go on sections A and B; tasks added to Increment 1B
- RR-0316 Plan: close check folded as built
- RR-0317 Plan: review enforcement only
- RR-0318 Plan: section E accepted
- RR-0319 C2 failed compute: error screen with Try again, not counted
- RR-0320 C3 legal line at the bottom of the phone search page
- RR-0321 D13 semi page buttons 48 px is the operator ruling
- RR-0322 C5 engine numbers to every paying user at once
- RR-0323 D1 freshness compare left until stored records exist
- RR-0324 Semi page cache write accepted as built
- RR-0088 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0325 Phone keeps its 3 retries (reading)
- RR-0326 Web search legal line at the bottom (reading)
- RR-0327 Page structure to table-driven pages: the five items go ahead
- RR-0328 The app is not in use, in development
- RR-0329 Task 370 dropped from Increment 1B (reading of the answer)
- RR-0330 Six-row table as put, including task-348 answered (reading)
- RR-0331 Report meter stays in the lookup route
- RR-0332 A McFix task may file under the McFrontend row that built what it fixes
- RR-0333 A task is not complete until it works
- RR-0334 Five reviewer-input items agreed, existing mechanisms first
- RR-0092 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0335 Rule 3 two-commit close for lane build and fix tasks
- RR-0336 Items 0 to 8 approved for task-399 and task-375 — "approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1557)
- RR-0337 Two binding checks added to the existing tasks, full panel on them
- RR-0338 Low-priority findings go to a review pile; Reality-Check and Integration on the additions
- RR-0339 Hardening rounds are warranted and bounded
- RR-0340 Four uncovered parts of the six steps go into the plans, with a second pass
- RR-0341 Loading screen gives up after 60 seconds
- RR-0342 Regression and Reality-Check seats in the lane protocol, by their written triggers
- RR-0343 Compliance documents on a task are labelled as compliance
- RR-0344 Reviews re-run; BUILT needs an output review; seats on plans
- RR-0099 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0345 Pre-launch steps by hand for task-375 then scripted
- RR-0346 The lane fixes and closes a grounder verifies the orchestrator routes
- RR-0347 Reality-Check runs when it cannot be told that no figure changes
- RR-0348 The tool-having seats run on the plan only
- RR-0349 Starting shape compliance on plan and output
- RR-0350 Build authorized tonight open questions grounded and taken as approved
- RR-0351 The cross-read adversary pass is not needed
- RR-0352 Design gaps 1 and 2 resolved now, the plan reviewed first
- RR-0353 The 29 scorecards are resolved the right way
- RR-0354 The spec wording on the cross-read adversary is changed
- RR-0136 Operator: start Increment 1·A
- RR-0355 Scorecard plan agreed, push as soon as possible, gaps in parallel
- RR-0356 A plan for the output review of the built tasks, with a grounded recommendation
- RR-0357 GO for the scorecards, given in the chat before the rehearsal
- RR-0358 The scorecard rehearsal is waived if it gives no benefit
- RR-0359 Nothing is folded before the grounder has ruled
- RR-0360 CLAUDE.md loses the cross check; the wording 'stays available on request' is approved
- RR-0361 Built tasks: ground the old findings and include them in a new pass; plan not approved
- RR-0362 GO on the queue row for migration 334 so the push can be retried
- RR-0363 The protocol shape: rules for the reviewer; plan review, grounding, fold, build, output review, grounding, fold; no review of paperwork
- RR-0364 Medium and low findings recorded not fixed; paperwork tasks get a grounder check, no review
- RR-0137 Operator: completeness, holistic and per-increment optimisation
- RR-0365 Cut the task-423 plan to the five adjustments; panel review, ground, present with tasks ready
- RR-0366 The tasks of the task-423 plan are pre-approved; output reviews limited to something reasonable
- RR-0367 Paperwork yes; plan findings ruled once yes; fix-only re-review held; important medium findings are fixed
- RR-0368 Go on step 1 of the rules sections: the check plus Spec 137, Spec 08 and the engineering standards
- RR-0369 Output round 1 fixes mediums with highs and criticals; round 2 is highs and criticals only
- RR-0370 Task-419 closing round approved on condition; station option C plus the one line; spec rules sections as later board tasks
- RR-0371 Round caps: two rounds on the plan, then to the operator; three rounds on the output — "Let's start with 2 rounds on the plan then it comes to me and three rounds on the output." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1803)
- RR-0372 Task-423 fix round; per-document form stays the default; joining decided by a three-run measure in task-427
- RR-0373 RR-0372 is withdrawn: the operator did not approve it
- RR-0374 Task-423 fix round approved (step 1); rules sections approved when they arrive (step 2)
- RR-0139 Operator: push 6, re-sort, answer page
- RR-0375 Task-423 closes if it is verified
- RR-0376 Step 2 re-scoped: Spec 137 and Spec 08 left as they are; engineering standards rule list and handbook; a look at what front-end tasks attach beside Spec 136
- RR-0377 RR-0376 is planning only: nothing starts on the step 2 re-scope
- RR-0378 Review-inputs plan approved and running: handbook plus relevant engineering sections; fresh context; rules-checked line; tasks 427 and 425 removed
- RR-0379 Step 1 runs in parallel; handbook rules are added over time
- RR-0380 Plan 431 questions: surface specs dropped once the handbook holds the critical items; engineering sent by parts now; sections 8, 10, 12 to both sides; by-law tasks gain no engineering rules
- RR-0381 Task-433: the lane reviews with a copy of the launch-commit compliance template (grounded fix approved)
- RR-0382 Engineering standards get a dated note: UI library lines superseded by Spec 126 for the front end
- RR-0383 Plan 431 question 3: tasks that edit the surface specs keep those specs attached
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer)
- RR-0140 Operator: faster pushes and GOs asked
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus
- RR-0386 Task-367: gates parked, handbook tests start fresh; landing gates A and B is a later decision with its own card
- RR-0387 McFixReborn: each built task gets its own output review and confirmed findings are fixed by ordinary fix tasks; no new infrastructure; old findings dropped
- RR-0388 McFixReborn waits until the new tests are in place
- RR-0389 The model conflict is resolved by updating the key specs and docs themselves
- RR-0390 task-430 output review size: option A, one larger review message, tried once
- RR-0391 a card to widen the security lens; McFixReborn next once these close
- RR-0392 one push for all four; no other infrastructure beyond this
- RR-0393 McFixReborn next, continued after tasks 424 and 386
- RR-0394 security lens option A: API routes and library code
- RR-0141 Operator: Q-LT-1
- RR-0395 one small task adds the missing handbook lines before task-439 lands
- RR-0396 the handbook task adds the R-22 line only; no seam sentence on fe.49
- RR-0397 chain more pushes together: fewer, larger pushes
- RR-0398 the one-list task writes one Files entry with a star (option A)
- RR-0399 rule fe.36 is marked partly in the rule look
- RR-0400 R-22 only was not a limit; what is best governs
- RR-0401 investigate the typed 10 percent circulation text on the houseplex option
- RR-0402 circulation text: option A, drop the percent; card opened
- RR-0403 circulation text fix merged into task-442; no separate process for task-447
- RR-0404 planner redirect approved: task-447 planner returns a section for task-442
- RR-0143 Operator answer IMG-1: six lot-size bands
- RR-0405 houseplex size basis wording: the basement, not shared stairs and halls
- RR-0406 McFixReborn label on the tasks that process covers
- RR-0407 next push as soon as possible; does not wait for task-442
- RR-0408 McFixReborn in merged groups by shared files; map validated before anything proceeds
- RR-0409 McFixReborn map: the three hand-written schema files are reviewed; a plan is needed for the oversized files
- RR-0410 McFixReborn map: the script with no rule-list row is not reviewed
- RR-0411 McFixReborn label stays on task 349; merged groups move forward
- RR-0412 task 386 merged into McFixReborn; tasks 442 and 367 run once the push lands
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows
- RR-0414 task 442 re-makes only its three changed lists; five McFixReborn map decisions
- RR-0012 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0144 Operator answer PRG-1: purge rule
- RR-0415 McFixReborn group reviews outside a lane: liked, to be grounded; tasks 442 and 367 to be running
- RR-0416 Operator pre-approves removing lane work folders to free disk space
- RR-0417 FE-51 tab switch may read RULED with its two named owned exceptions
- RR-0418 Rule lists per task are cut down by turning lists off in the table
- RR-0419 The rule-list table edit is approved as one task
- RR-0421 Rule-list decisions 1 to 4: all four recommendations approved
- RR-0420 Review-cost problems join the rule-list plan: plan, ground, then recommend
- RR-0422 Review-cost task: Minimum package, decision 1 stays at a
- RR-0423 Review-cost task: two small fixes added, plan approved, move forward — "add teh first two.  Plan approved.  Move forward with the task" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2171)
- RR-0424 Task 448 also corrects the close check's refusal-message sentence
- RR-0145 Operator answer TRK-1: tracked lots refresh
- RR-0425 Push order: 442 and 367 first, task 448 later
- RR-0426 Task 448: stale launch-script comment fixed; by-law pre-registrations unchanged
- RR-0427 DONE record moves for the pushed tasks, as one batch
- RR-0428 The seven pushed tasks stay BUILT; no review for the DONE word
- RR-0429 Dated notes are kept short
- RR-0430 The six unlabelled running tasks join McFixReborn
- RR-0431 McFixReborn: each set of files reviewed once, output only
- RR-0432 McFixReborn: fold the six first; progress in the orchestrator's table
- RR-0433 The six fold as they are; the group review is their one output review
- RR-0434 McFixReborn proceeds as per the status table
- RR-0146 Operator answer PG-1: pushes and GOs
- RR-0435 The orchestrator may do the merge edits and the test fix for the six
- RR-0436 Option 1 confirmed for the remaining folds
- RR-0437 Task 388 left out of the folds; nine paperwork notes approved
- RR-0438 Task 349 D3: the public web report page is wired at launch
- RR-0439 McFixReborn review calls: 120,000 characters; each list reads only its own files
- RR-0440 plan to drop the planning and process lists from reviews
- RR-0441 McFixReborn reading seats: reality check and integration run, code review dropped
- RR-0442 the search opens a lot on an exact match
- RR-0443 report limit: top-up or higher-subscription screen; questions grounded before they reach the operator; partial address = pick from close addresses
- RR-0444 fold the McFixReborn findings
- RR-0147 Operator answer NAME-1
- RR-0445 limit and reactivate screens: mobile first, also on the web, follow the earlier process
- RR-0446 several-lots map stays as built; no-plan page joins the limit-screen task
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks
- RR-0448 the search-fix cards are created as 8 merged tasks
- RR-0450 queue rules and orchestrator note off for code reviews; step handbook for compute only; three questions replace the five principles
- RR-0452 tooling plan approved; the three questions are not added
- RR-0453 Real addresses stay in the task 449 test rows
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work
- RR-0455 Task 452: web waits for switch-on; card split; spring is one card in Increment 1·C
- RR-0456 Semi question page gets a time limit; a zero-second rate limit retries once
- RR-0149 Increment 1·A tooling location
- RR-0457 Output review shape agreed: code review, mechanical checks, one validating grounder; plan to follow
- RR-0458 Output review shape applies to all cards; plan shown against the agreed actions as one small task
- RR-0459 Smaller output review: no error-paths review at output; task created with label ProcessImprovement
- RR-0460 Phone tests local first; inline report it link accepted; proof for new phone tests
- RR-0461 Card 461 clean seat report: run a fresh integration seat
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead
- RR-0463 Task 458 haptic feedback moves to Increment 1C
- RR-0464 Task 460: no separate security review at output; the validating grounder reads the sensitive files
- RR-0465 task 455 (a confidence word per reading) moves to Increment 1·D beside task 76
- RR-0466 task 452 limit screen keeps the notice box, first line emphasised, new wording
- RR-0150 Infra freeze named list
- RR-0467 task 452 line three is wording A; station runs on the fix commit before the review
- RR-0468 task 452 failed-read notice on the limit screen: Something went wrong on our side. Please try again.
- RR-0469 task 452 the limit screen's own code file WallBinding.tsx is confirmed
- RR-0471 iPhone run: free Apple account, phone may reach the Mac on the home Wi-Fi, GO for a read-only test database check
- RR-0472 GO: bring the local test database up to the current migrations
- RR-0473 Yes: install CocoaPods and copy the Google settings file, local only
- RR-0474 External drive left alone; tasks 463, 456 and 454 worked overnight
- RR-0475 answers to the six morning questions
- RR-0476 phone test next; two process questions asked
- RR-0477 phone test now; batching rule adopted
- RR-0152 Increment 1·A re-use and drops
- RR-0478 sign-up allow-list entry confirmed (task-456)
- RR-0479 brief lines and the batching line, without the lane process
- RR-0480 phone test: onboarding flag for one test user on the local test database
- RR-0481 phone test: report switch on locally, onboarding flag for the at-limit test user
- RR-0482 phone walk findings: sort, rule, batch into larger cards; fold 454 and seed the test stack
- RR-0483 search box the Google way, Enter wired, a card for the report counter
- RR-0484 dev GO for the six task-454 settings rows
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot
- RR-0486 McFixV2: phone walk fixes go into five existing cards, relabelled; go given
- RR-0487 task-465 search box mock approved
- RR-0154 Work pulling
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split
- RR-0489 search proof reduced to four steps: phone walk, one database read, pointer to passing tests, known gaps list
- RR-0490 load failure: keep the built sentence; animation finishes before a failure shows; no-report screen with the address; give-up time pending a mock
- RR-0491 loading screen endings mock approved, loading line centred
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read)
- RR-0494 loading: a lot with no report shows the no-report screen at once
- RR-0495 search box: the type-more prompt line is dropped; a too-short entry on Enter shows No lot found
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes
- RR-0500 saving a lot builds now with McApp
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A)
- RR-0504 stay with A: the MaxBLD app stays inside the one project
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A)
- RR-0506 McApp: the phone icon logo joins card 313; card 469 order: build, station, review, grounder, fold, close
- RR-0507 the phone icon is the approved House Mark with the MaxBLD brand name added at the top
- RR-0157 Push 6 R-MD
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508)
- RR-0510 card 313 title is stale; retitled to match RR-0499
- RR-0511 Review process trimmed: plan folds critical and high only; round 2 narrowed; generic plan review off; security on security items
- RR-0512 Fable is added as the planner; Opus stays the writer
- RR-0513 Review-trim plan approved, with suggestions A, B and C added
- RR-0514 Review-trim card 470: piece 2 deferred to task-414; mediums still fixed in the plan; contact files not personal data
- RR-0515 Start Increment 1C (McApp card 1) while the second phone walk findings are sorted
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\" — "Recommendations accepted." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2780)
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight
- RR-0546 McWeb card 9 with web account delete approved; card 8 form button approved; every web and app page is Daylight
- RR-0547 the form button on the web Account page approved; card 9 approved
- RR-0548 McWeb card 9 answers Q1 B Q2 B Q3 A
- RR-0163 Answer ONE-2
- RR-0549 McWeb card 9 five new parts approved
- RR-0550 generated 127 surface reports exempt from the output review
- RR-0551 cut McWeb card 8 lane now on card 7 unfolded branch
- RR-0552 task-475 also adds a review-table row for the step scorecard reports
- Card 8 wording on the plans pages approved: Go to Account; Cancel any time in Account > Manage plan.
- All of card 8's new Account-page wording approved
- RR-0555 store on first open: record-table choice A, task-265 creates the empty record table now
- RR-0586 extra report cost removed; five web page decisions
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row
- RR-0663 Option 2 size sheet reads the fitted house rows
- RR-0164 Answer ONE-4
- RR-0664 footer date source row approved and local probes go
- RR-0666 loop check accepts prereg plus the card task file; rule-list row for loop records
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests — "1 yes 2. reco approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3869)
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration — "yess to all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3975)
- RR-0758 task-130 the houseplex minimum of 2 units is a new stored setting with its migration; the count is dropped from the card
- RR-0768 answers list: houseplex garden suite hidden too; task-499 switch points 1 to 13 as recommended
- RR-0769 answers: semi animation card; houseplex garden suite hidden too; task-499 switch points
- RR-0165 Answer ONE-5
- RR-0771 task-499: screen reader, Reduce Motion, 30 frames a second, the server's off as the switch
- RR-0772 Option 6 name in the report
- RR-0770 animation check list is fixed content
- RR-0773 animation names route and lookup endings
- RR-0775 task-508 witness re-capture on the test stack
- RR-0779 overnight re-capture: ten items approved, tracking card
- RR-0777 task-503: Option 5 name, the All the numbers rows, landing names
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap — "This is approved as well." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4123)
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3 — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder — "yes add now" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4201)
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0167 Answer ONE-13
- RR-0168 Answer ONE-21
- RR-0169 Answer ONE-22
- RR-0028 open-questions.md:1088
- RR-0170 Answer ONE-35
- RR-0172 Search lot map street name
- RR-0174 Loading screen
- RR-0176 Loading screen
- RR-0178 MB-44 W timing
- RR-0179 Load-failure page
- RR-0180 Web recent-search chips
- RR-0182 Search identification and semi wiring
- RR-0184 Semi question page design
- RR-0186 Inc6 protection window
- RR-0044 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0188 Push 6 recapture
- RR-0190 Enforcement
- RR-0192 Operator oversight scope
- RR-0193 McRecommendations
- RR-0195 Push CHK.5/CHK.3
- RR-0196 Push CHK.5/CHK.3
- RR-0198 Push 6 recapture
- RR-0200 Recommendation tracking tools
- RR-0202 Backlog working board
- RR-0203 Backlog working board
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0205 Backlog home of the plan
- RR-0207 Backlog: use all features, bring content and process over, ensure use
- RR-0208 Gates: assess necessity; Backlog to make the process followed and reviews validated
- RR-0210 McLane is the lane policy name
- RR-0212 Backlog plan v8 scope: loader + three gates
- RR-0214 1·A not replaced; relevancy pass after the move
- RR-0215 Images round 4 directions
- RR-0217 Concept gallery scope
- RR-0219 Backlog plan v8 approved
- 2026-11-18 re-use ruling: drop INFRA.2 guard.mjs and CHK.4 (operator words)
- RR-0080 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- Q-H2 drop the J5 storeys backfill chain (7.7-7.9, 7.23)
- RR-0232 Open decisions: grounding and verified recommendation
- RR-0233 Operator expertise scope
- RR-0235 McLane brief: full context from milestone, reviews and decisions
- RR-0242 One-command lane launch
- RR-0248 Increment 1·A parallel lanes
- RR-0264 Semi page placeholder in 1·B
- RR-0270 Web search footer: once, approved
- RR-0273 Shared footer component
- RR-0271 LOAD.1 drives the report now, ST.P1 split
- RR-0081 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0277 Search fuzzy matching reuses the permit address spec
- RR-0278 Report meter counts on report production only
- RR-0281 No clear-search button (A.11 not required)
- RR-0282 Daylight restyle token substitutions stay as built
- RR-0284 Lot map: two data reads allowed (C.5 footprint, C.7 card line)
- RR-0299 SRCH.C12 support address is a placeholder until launch
- RR-0300 1·B blockers as OPERATOR tasks
- RR-0298 Status changes only by the launch script
- RR-0301 task-341 approved: run tasks 121, 122, 123 now, then LOAD.1, LOAD.2, LOAD.4
- RR-0302 Loose ends task per milestone
- RR-0086 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0303 design-elements file: produce now if not a big job
- RR-0306 task-342 answered: the proof tool does not wait for the design-fit check
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first
- RR-0308 Semi question mock approved (task-319)
- RR-0309 Regenerated semi mock approved (task-319 stage 2)
- RR-0310 A.6 reset date served as a Toronto-time label (task-320)
- RR-0311 A.6 zero reports left still shows the line (task-352 question 1)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3)
- RR-0314 Outside-Toronto notice stays

## Milestone
m-3 Increment 1·D Detached house + shared report page [1]

### Description

Increments 1-2: detached house

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Increment 1 adds the detached house core numbers only; cases are the 25 golden cases (origin:.cursor/MCBYLAWS-QUEUE.md:87) "Detached house, core numbers only"
- Increment 2 adds the clause-required refinements only (origin:.cursor/MCBYLAWS-QUEUE.md:88) "Detached house, clause-required refinements only"
- What the customer sees: Option 1 pitched roof and Option 2 flat roof (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3) "Detached house (Option 1 pitched roof, Option 2 flat roof)"
- The shared slice pieces are built once with this first slice (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "the route (MB-44 W), the headline table (MB-38), the text registry, the cost capture, the CoA mechanism, the check"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: 1.6: Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a  (~/Buildo-scratch/plan-gen/out/finalplan.json:1363) "Measured check C-1 = the existing L3b design-fit check: every stored headline field is a value or a "
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:1426) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:1433) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Display-text registry empty, so the renderer throws (~/Buildo-scratch/plan-gen/out/finalplan.json:1441) "Display-text registry empty, so the renderer throws"
- Problem closed at the end of this group: Report declaration generated from the catalogue, not designed (design-fit) (~/Buildo-scratch/plan-gen/out/finalplan.json:1447) "Report declaration generated from the catalogue, not designed (design-fit)"
- Problem closed at the end of this group: CoA: no owner, no catalogue rows (~/Buildo-scratch/plan-gen/out/finalplan.json:1453) "CoA: no owner, no catalogue rows"

### Specs
- Spec 08 agents (11.8 McIncrement recipe, 11.9 ticket header): origin:docs/specs/00-architecture/08_agents.md (process every increment follows)
- Spec 137 McQueue (status line, rules 1-12): origin:docs/specs/00-architecture/137_mcqueue.md (where each task lives and how its status is kept)
- Spec 122 pipeline step optimization: origin:docs/specs/01-pipeline/122_pipeline_step_optimization.md (step standard (Airtight V3))
- Spec 124 step standard policy and 124a appendix (Airtight V3 register rows): origin:docs/specs/01-pipeline/124_step_standard_policy.md (register rules every step change meets)
- Spec 132 step standard handbook: origin:docs/specs/01-pipeline/132_step_standard_handbook.md (the Airtight V3 handbook)
- Spec 133 by-law handbook: origin:docs/specs/01-pipeline/133_bylaw_handbook.md (by-law step rules)
- PROTOCOL.md research and build protocol: ~/Buildo-scratch/panel-tools/PROTOCOL.md (lenses 1-9, design fit, operating rules)
- PLAN-PROTOCOL.md scenario slices (done-definition, the 9 parts): ~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md (what done means for an increment)
- McSTORAGE-RULINGS.md (ST-1..ST-8): ~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md (storage rulings)
- SCENARIO-SLICES.md (section 0a re-cut, 0c checklist): ~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md (the nine slice parts per scenario)
- MORNING-DECISIONS.md: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (operator rulings, newest at the bottom)
- ONE-SITTING.md (open questions, numbered): ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md (every open ruling)
- Spec 78 optimal lot configuration: origin:docs/specs/01-pipeline/78_optimal_lot_configuration.md (building-type rules and report fields)
- Spec 131 lot configuration policy (LC rules): origin:docs/specs/01-pipeline/131_lot_configuration_policy.md (CoA and renovation status rules)
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 88 parcel cost model: origin:docs/specs/01-pipeline/88_parcel_cost_model.md (cost lines)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)
- McFrontend phase1 open-questions.md (report rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md (dated report rulings)
- REPORT-LAYOUT-BRIEF-v4.md (superseded where CHANGES.md differs): ~/Buildo-scratch/mcfrontend/fields/REPORT-LAYOUT-BRIEF-v4.md (B-sections per element)
- MF-83 plan (Daylight colour ruling D-1): ~/Buildo-scratch/mcfrontend/MF-83/plan.md (colour entry and condition at line 219)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- Daylight B Report Colours: https://claude.ai/artifact/N91HBpVkcX24DRcCMNVX4p (report colour keys)
- Fixed Image Candidates: https://claude.ai/artifact/RyQ7nMKmMXtdkzerixu8gQ (fixed option pictures)
- inc-plan/1-2 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/SITTING.md (the increment plan reviewed under the protocol)
- mcbylaws inc2 open-questions: ~/Buildo-scratch/mcbylaws/inc2/open-questions.md (increment 2 decisions)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Increment 2 adds the main-wall share caps only (2026-11-03, Q1 option a); street-side yard and front-yard averaging were already in (origin:.cursor/MCBYLAWS-QUEUE.md:88) "increment 2 adds the main-wall share caps (x.40.10(2)) only"
- Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- Can you build bigger shows Not yet evaluated until MB-38/MB-44; no feeding of the legacy variance model (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1124) "numbers wait for MB-38/MB-44"
- Status word where no row is stored: Not yet estimated; never 0 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- FSI cap line stays in See details (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1145) "FSI cap line stays in See details"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"
- Open question 12 (ONE-SITTING.md): Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:22) "Gap Q1 (1.4): fix the two search-parser defects (street direction guard, unit-token strip) before launch? (a) yes, with"
- Open question 13 (ONE-SITTING.md): Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:23) "Gap Q3 (1.1): customer rule for lots under 50 m2 or over 5,000 m2: (a) show the not-evaluated state with one closed reas"
- Open question 17 (ONE-SITTING.md): Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:27) "Gap Q8 + Q11 (1.5, and the permits.storeys chain 7.7, 7.8, 7.9, 7.23): serve null for storeys 0 (key kept, Spec 100 Tier"
- Open question 20 (ONE-SITTING.md): Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35) "Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and nu"

### Storage set-up
- McStorage policy v2: a lot's numbers (main page and See details) are computed on first open from the search page (behind the 35 s loading screen), on track, or on owner input; stored with the stamp (Layer 2 table_version, evaluator_version, settings sha); a stale record is never served and is recomputed; no record for unopened lots; no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:704; ~/Buildo-scratch/lanes-20261117/storage-policy/McSTORAGE-POLICY-v2.md) "undefined"
- Loading screen: starts at the search pick, waits for the numbers up to 35,000 ms (LOAD.1 to LOAD.3); skipped for a re-opened lot (its record is read); no screen for owner input or the Tracked Lots list (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:696; ~/Buildo-scratch/mcfrontend/MF-62/plan.md:44) "undefined"
- Page parts shared by all scenarios (header, summary, About this lot, lot-size box, See details rows) are in the same record (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:700) "undefined"
- ST-5 AMENDED 2026-11-18 (store on first open; prior text kept, superseded where it conflicts) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:126) "undefined"
- ST-6 AMENDED (one list, record columns of an opened lot) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:153) "undefined"
- ST-3 AMENDED (Layer 3 sizing line and room check for the opened-lot store) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:75) "undefined"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0028 undated: Cost tile carries no confidence pill; size tile keeps its badge (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1088) "fine lose the pill but everything else stays that lien"
- RR-0044 2026-11-18: Search pages come first in the plan, before increment 1 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:673) "the search pages should be even before the increment 1"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0143 2026-11-18: Concept photo lot-size bands: six bands, under 1000 sq ft, 1000-2000, 2000-3000, 3000-4000, 4000-5000, 5000+ (operator answer IMG-1 b; replaces the three-band rule) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "IMG-1 b, note: "Under 1000 sq ft 1000-2000,2000-3000,3000-4000, 4000-5000, 5000+""
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0165 2026-11-18: MB-44: T now, per-increment checks now, W built after J9 in increment 8, with the three dated notes (RESOLVE R10, R11, R12), as recommended (ONE-5 y) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-5 "y""
- RR-0167 2026-11-18: Lots under 50 m2 or over 5,000 m2 show the "Not yet evaluated" state with one closed reason and no number (1.1) (ONE-13 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-13 a"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0178 2026-11-18: MB-44: T now, per-increment checks now, and the customer read module W (1.3) built NOW in Increment 1 (not after J9 in increment 8), because McStorage policy v2 computes at the search pick (MD:704). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "1. it has to happen now - read the objectives"
- RR-0190 2026-11-18: Lane launches need an authorized plan for any repo worktree they write; every register row is marked operator words or orchestrator reading and only operator words feed reviews as rulings; orchestrator replies that recommend or name a ruling must cite file:line, an RR id or UNVERIFIED (enforced by hooks). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:813) "close the gap.  fix teh register"
- RR-0192 2026-11-18: Questions come to the operator only on database structure, the frontend, the user experience and storage; everything else is decided under the six-criteria rule, reviewed and logged as a McRecommendation card for audit. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:819) "I dont provide oversight on questions beyond the databse strcuture, the frontend the user experience and storage"
- RR-0193 2026-11-18: McRecommendations: every recommendation is a card in the repo decision log with customer / UX / space / DB-logic framing, options, rulings (operator words only), sources, research kept separate from the recommendation status (judgment only, reviewed, proven), five principles, what it serves, computed confidence and outcome. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:817) "the recommendation should be framed with an explanation that speaks to what I know"
- RR-0202 2026-11-18: The increment plan moves into the repo queue rows (Spec 137); the Backlog board generated from them is the working board, showing per task its increment, decisions and research (review/run) IDs. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:837) "I need to be able to see the board and the categories and the decisions and the research ids for each"
- RR-0203 2026-11-18: The move of the increment plan into the repo queues is done by a committed generator with --check, from a committed raw snapshot; nothing hand-copied. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:839) "use a generator"
- RR-0205 2026-11-18: The increment plan lives in Backlog.md in the repo (milestones = increments, assignees = lanes, priority/ordinal, dependencies, decision and research refs per task); the operator organises on the board; queue rows stay and are linked by id; loaded once by an import script. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:843) "yes of course"
- RR-0207 2026-11-19: Backlog: every feature is used; each increment's objectives, rulings, citations and storage objectives move over; the existing process (handbooks, Spec 08) is carried over; process documents are updated; the move is structured so the system is actually used. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:847) "Make sure opus actually uses the system"
- RR-0208 2026-11-19: The board data exists in the artifact and the procedures in Spec 08; the failure is scratch work, made-up responses and wrong reviewer context; hence the gates and full Backlog use. Each new gate is assessed as necessary or not, with how to do it right. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:848) "determine if the new gates etc are necessary and how to do this right"
- RR-0210 2026-11-19: The lane policy is named McLane in the Spec 08 and Spec 137 dated notes of the Backlog-home plan; McDecision is not adopted. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:852) "Let's stick with McLane for a name."
- RR-0212 2026-11-19: The Backlog-home plan is the loader plus the three enforcement pieces, with Backlog's own browser as the board; the v7 board job, mirror synchroniser, import verifier and structural gate are dropped (simple, no scope creep). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:867) "we needd the loader and the three gates"
- RR-0215 2026-11-19: Images round 4: sets A and D only; every option and the corner/through lot variants; basement seen through the land; one rotation, one plane thickness, one palette across sets and options. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "Set A and Set D were the best overall"
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- MCP: McProof: scope and answer key first, hand-derived from the by-law text; disputed items walked one at a time (Spec 08 11.8 MCINC-1) (origin:docs/specs/00-architecture/08_agents.md:486)
- DDV: Data-driven validation: test readings against permits, CoA and past research before asking the operator (operator 2026-10-31) (~/.claude/projects/-Users-brettpreston-macmini/memory/data-driven-bylaw-validation.md:3)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- RDG: Every reading we made ourselves carries a confidence and an evidence pointer (M-481) (origin:docs/specs/01-pipeline/69a_mcbylaw_register.md:624)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)

### Documents
- Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md#L34) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1
- McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md#L109-L109 and docs/reports/plan-import/raw/2026-11-19/storage-by-group.json#1

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0336 Items 0 to 8 approved for task-399 and task-375 (names RR-0336) — "approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1557)
- RR-0371 Round caps: two rounds on the plan, then to the operator; three rounds on the output (names RR-0371) — "Let's start with 2 rounds on the plan then it comes to me and three rounds on the output." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1803)
- RR-0423 Review-cost task: two small fixes added, plan approved, move forward (names RR-0423) — "add teh first two.  Plan approved.  Move forward with the task" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2171)
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\" (names RR-0539) — "Recommendations accepted." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2780)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests (names RR-0746) — "1 yes 2. reco approved" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3869)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration (names RR-0763) — "yess to all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3975)
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap (names task-509, RR-0786) — "This is approved as well." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4123)
- RR-0794 the approved report design is draft v3 (names RR-0794) — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0799 the report value ladder (names task-509, RR-0799) — "yes add now" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4201)

## Prior reviews and lane reports
### task-509 (this task)
- docs/reports/reviews/task-509/FINDINGS-PLAN.md
- docs/reports/reviews/task-509/FOLD-CHECK.md
- docs/reports/reviews/task-509/GROUNDER-PLAN.md
- docs/reports/reviews/task-509/TRIAGE-PLAN.md
- docs/reports/reviews/task-509/seat-integration-1.md
- docs/reports/reviews/task-509/seat-reality-check-1.md
- docs/reports/reviews/task-509/seat-regression-1.md
- docs/reports/lanes/2026-12-05/mcfix513/REPORT.md (lane report naming task-509)
### task-498 (dependency)
- docs/reports/reviews/task-498/FINDINGS-PLAN.md
- docs/reports/reviews/task-498/FOLD-CHECK.md
- docs/reports/reviews/task-498/GROUNDER-PLAN.md
- docs/reports/reviews/task-498/TRIAGE-PLAN.md
- docs/reports/reviews/task-498/seat-integration-1.md
- docs/reports/reviews/task-498/seat-reality-check-1.md
- docs/reports/reviews/task-498/seat-regression-1.md
- docs/reports/lanes/2026-12-03/mctool493/REPORT.md (lane report naming task-498)
- docs/reports/lanes/2026-12-04/mctool498/REPORT.md (lane report naming task-498)

## Dependencies
- task-498 TOOLS.FOLD: the fold command, a lane's finished work merged onto the board the same way every time (moved off task-493) · status: BUILT
  final summary: Review round 1: 10 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261204/mctool498/grounder-r1/GROUNDER.md; triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261204/mctool498/grounder-r1/TRIAGE.md

Landed: C1 5c4476dc9, C2 1f7d2613f, C3 acdad7109, C3b 75cbfc607, C4 b81b25c84, C5 5bf03a351, C6 58e2ef097, each red then green through the real hooks; the test-only speed fix da7b13118; round 1 fixes 28cc0b58a and fbed4bac8; round 2 test-only fixes 2de395500; STATION PASS on 2756e64d3 (STATION.pass committed at 39147bf39), records only after it. Review range 260,946 characters, four review parts at most (RR-0763).

Review round 2: 9 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder docs/reports/lanes/2026-12-04/mctool498/GROUNDER.md; triage docs/reports/lanes/2026-12-04/mctool498/TRIAGE.md
out-code-review-p4#1 MED fixed 2de3955
