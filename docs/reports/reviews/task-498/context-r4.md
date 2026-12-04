# Review context for task-498 (no plan id) written 2026-12-04 by backlog-brief.mjs (round 4)

## Task
task-498 TOOLS.FOLD: the fold command, a lane's finished work merged onto the board the same way every time (moved off task-493)
status: RUNNING · milestone: m-3 · assignee: @lane-mctool498 · labels: LANE-RECORDS, tooling

## Description
What it brings: one fold command, so a lane's finished work is merged onto the board the same way every time. It also brings a push check that refuses a push while any live lane has build work not yet folded into the board (RR-0762 D2 wide). It turns the hand steps around a review round into tool steps:
- Seat and grounder reports are saved and checked by a tool.
- The grounder and seat form is printed from the close check itself.
- Every build and fix brief says that the station suite passes on the last work commit before the output review.
- A lens output that holds the model's working notes is refused before the grounder runs.
- The triage outcome form is checked when the triage is written.
- One line per lane says whether the lane's next card is ready.

The fold command is task-493's D11, with D12 and review folds F11 to F16, moved here by RR-0716. The unbuilt commit A6 of task-493 moved here too (RR-0727).

type: build

Files: backlog/tasks/task-498 - TOOLS.FOLD-the-fold-command-a-lanes-finished-work-merged-onto-the-board-the-same-way-every-time-moved-off-task-493.md, scripts/analysis/backlog-fold.mjs, src/tests/backlog/backlog-fold.logic.test.ts, scripts/hooks/check-lane-close.mjs, src/tests/backlog/check-lane-close.logic.test.ts, scripts/analysis/rule-lists.mjs, scripts/analysis/backlog-lane.mjs, src/tests/backlog/backlog-lane.logic.test.ts, scripts/analysis/backlog-brief.mjs, src/tests/backlog/backlog-brief.logic.test.ts, scripts/analysis/backlog-next.mjs, src/tests/backlog/backlog-next.logic.test.ts, scripts/board/board-commit.zsh, src/tests/backlog/board-jobs.logic.test.ts, docs/specs/00-architecture/137_mcqueue.md

Rule quoted first:
- Spec 137 7.4 (docs/specs/00-architecture/137_mcqueue.md:218): "These rules are policy only until task-498's fold command lands; no tool checks them."
- Spec 137 7.5 (:221), verbatim: "No push while a lane is between its review inputs and its close (RR-0688 item 2, :3547 "1. yes 2. yes 3. yes"); the orchestrator names those lanes (read from the live worktrees by hand until task-498's command prints them) before giving the push command."
- Close check (scripts/hooks/check-lane-close.mjs:525): "The narrowed round 2 (piece 2) is not built: task-414 holds it".

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, MD below):
- RR-0762 (:3969), whole: "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes - make sure it is labelled with the right engine lane , dependancies and context from the other card.  Rate as high priority and ensure it is optimized - yes". The first "D1 yes, D2 yes" answers task-506, and the "Task 130" part answers task-130.
- As put (:3970): D1 take the cut (task-414's narrowed round 2 and nine findings to a successor card; reverses the RR-0752 join); D2 push check wide or narrow; D3 (a) the fold command may undo its own unfinished merge when a hook refuses, (b) fold before close; D4 (a) build the superseded round lines, (b) one line in the push station script outside the repo.
- Ruled (:3971): D1 yes, D2 wide, D3 (a) yes, (b) no, D4 (a) yes, (b) yes.
- RR-0763 (:3975), whole: "yes - new cards - need the right labels and all the context, dependencies and run together with their parent card - no hald measures 1. task-498: raise to four review parts? 2. task-130: cut the houseplex floor and its migration into its own card? 3. Database run: one typed GO covering migration 338 and the new migration, if ready together? yess to all" (backlog/decisions decision-346). Items 2 and 3 answer task-130 and the database run.
- Ruled (:3977): task-498 may run to four review parts; this is the card's one size ruling. The successor card carries the right labels, all the context and its dependency, and directly follows task-498 (Reading, :3978).
- RR-0716 (:3690): "yes to all". Item 4 as put: "Move the fold command off the tooling card?"
- RR-0727 (:3746): "2. yes and please explain 1 - task 497". This moved A6 here.
- RR-0725 (:3736): "Perhaps add it to another tool change task that already exists". This is the push check. Asked (:3737): the push station refuses a push while any live lane has a build commit not yet folded into the board. Reading (:3738): it joins task-498.
- RR-0744 (:3857): "add the new tooling task to the current tooling card". This is the item that saves seat and grounder reports.
- RR-0751 (:3899), whole: "yes to both - how do we resolve the sixth issue  A comment word tripped a lock after review, The biggest: a whole Running that scan before the review, in forcing a full round 2 on task-489" (the table cells as pasted from the orchestrator's reply).
- It approved two practices: the station suite runs before the output review, and the grounder brief carries the current form from the close check.
- Its Reading (:3902) builds no tooling that day (RR-0733). The tooling build on this card rests on RR-0753, not on RR-0751.
- RR-0752 (:3905): "Agreed update this task with the current tooling card". This joined task-414. RR-0762 D1 reverses that join.
- RR-0753 (:3911): "Now the tooling card is full and seems significant let's move it up in prioirty - these changes now seem significant - task 498".
- RR-0754 (:3917): "can we add something to Task 498 to help with this". This is the next-card-ready item.
- RR-0672 (:3441): "1 yes as long as these dont circumvent the interntion of the rules". It governs every refusal here.
- RR-0688 item 2 (:3547): "1. yes 2. yes 3. yes". It is the review-to-close window. For the push check, RR-0762 D2 widens it.
- RR-0690 decision 5 (:3560): the ceiling is two review parts. For this card RR-0763 raises it to four.
- RR-0544 (:2809): "we also creating larger cards/tasks". RR-0762 D1 moves part of this card to a successor card.
- RR-0721 (:3716): "can you not expand the size" (task-494). For this card RR-0763 is the later size ruling.

Sources the plan uses:
- Task-493's card plan as reviewed: section 3, D11 and D12; section 4, the backlog-fold fixture and F1 to F9; folds F3 and F11 to F16; section 13, Q1 to Q3 and Q5.
- Task-493's close records: docs/reports/lanes/2026-12-03/mctool493/ (REPORT.md, FINDINGS.md, TRIAGE.md) and ~/Buildo-scratch/lanes-20261203/mctool493/grounder-r1/TRIAGE.md.
- The hand folds e579854ed, 83723eb63 and af56aba22 (a3e3eb653 before them), and today's task-495 folds bbfe29e1e, 43e6064b7 and 508dbef03.
- Orchestrator item 41 (MD:3934-3935, not a ruling): a lens output with the model's working notes should be caught when the lens run ends, not at close.
- The task-495 fold met conflicts in 107 generated files.
- The plan review of v1: docs/reports/reviews/task-498/GROUNDER-PLAN.md (62 confirmed, 28 rejected, 1 conflict, ruled by RR-0762).

Scope on this card (the plan's commits C1, C2, C3, C3b, C4, C5, C6):
1. Fold command (C4): `node scripts/analysis/backlog-fold.mjs --lane <name>`. This is task-493 D11 as re-cut by F11 to F16.
 - It runs refusals R1 to R9, each before any write.
 - It checks close first and grounder first. There is no fold before a lane's close (RR-0762 D3 b).
 - Each leading lane commit that registers a pre-registration alone with the card (with its panel record, if any) is folded first as its own merge.
 - It writes a merge commit with the board as first parent, through the real hooks.
 - It regenerates the generated files on the merged tree. That includes the report family: the landing sample from the board's side, then seed-report-v2, report-schema, report-capture and report-page-capture, each with its --check. It adds every path the writers changed.
 - It copies the Spec-diff N-A line from a lane commit, or it refuses.
 - It joins the Operator-Ruling trailers.
 - When a hook refuses the commit, and on any failure after the merge began (INT and TERM included), it undoes its own unfinished merge and leaves the board clean (RR-0762 D3 a).
 - It prints the owed station run and the owed queue row, or no queue row owed. It writes neither.
 - `--dry-run` runs R1 to R9 and prints the merges, the message and the writers. It writes nothing and refuses exactly what a live run refuses, so it is not the excluded override flag.
 - `--push-check` refuses a push while ANY live lane has build work not yet folded into the board. It prints each blocking lane with its stage (RR-0725, RR-0762 D2 wide).
 - The board auto-commit skips its run while a merge is in progress (D12). It is built unconditionally.
2. Save and check a read-only session's report (C2): `node scripts/analysis/rule-lists.mjs save-report`.
 - The session's final text is saved unchanged, written once through a temporary file.
 - It prints the Seat line or the Ruled lines.
 - Every verdict line is checked by the close check's own functions before the file is kept.
 - It refuses empty text.
 - It refuses while the station's SUITE.lock names the target checkout, compared by realpath. A lock in another format is refused (fail closed).
3. Grounder and seat form printed from the close check's exports (C1): `backlog-brief.mjs --grounder plan|out`. The lane brief's rule text comes from the same export.
4. Lane practice 4 (C1, C6): the station suite passes on the last work commit before the output review. The line goes in build and fix briefs only, and Spec 137 gains a dated sentence.
5. The triage outcome form is checked when the triage is written (C3). `check-lane-close.mjs --outcomes` accepts a plan evidence folder with --task and --lane. A fold quote not yet on the card is allowed at that point.
6. A6 is its own commit (C3b, RR-0762 D4 a): post --new-round keeps the old round as Superseded lines.
7. Next card ready (C5): `backlog-next.mjs --lanes`. Per LANE-* label it prints the running card, its stage, and whether the next card's plan passes the launch gate. It says plainly when it does not, and when a label has no running card or no next card.
8. Five fixes (six ids) of task-493's fifteen recorded findings are taken:
 - round 2 p1#1, round 2 p1#3, round 2 p2#6 and round 1 p1#4;
 - round 1 p1#5 and round 2 p1#2, which are one fix with two ids.
9. Spec 137 7.2, 7.4 and 7.5 text and the dated sentence for practice 4 (C6).
10. The lens-count check before the grounder (orchestrator item 41, part i; C1 and C2). A lens output whose strict and loose finding counts differ is refused:
  - by `backlog-brief.mjs --grounder` before it prints the prompt;
  - by `plan-prep review` when its lens run ends.
  Both use the close check's own function.

Moved to the successor card, task-509 (RR-0762 D1; the orchestrator created it on 2026-12-04 from this plan, section 8; it directly follows task-498, RR-0763):
- Task-414's narrowed round 2 (RR-0752's join, reversed).
- The nine recorded findings left in plan section 7.
- The 2026-12-03 note: the whole phone suite at commit, the Spec 135 short notes form, and the CLAUDE.md sentence (RR-0704 items 4, 5 and 6; RR-0544).
- The same lens-count check at the end of an output lens run in scripts/deepseek-review.js, a file not on this card's Files line.

Not in scope:
- The station run itself.
- Any write of a status line or queue row by the tool. It prints them.
- Any override flag.
- Any edit outside the repo by the lane. The card's one edit outside the repo is the push station call line (RR-0762 D4 b). The orchestrator makes it after this card folds: one new line in ~/Buildo-scratch/push-station/station.sh between line 64 and line 65 (plan C4).

Acceptance:
- C1 to C6 and C3b each land red first, then green, through the real hooks. Each red output is saved under docs/reports/lanes/<date>/mctool498/.
- `backlog-fold.mjs --lane <name>` folds a closed lane in the a3e3eb653 form, with these refusals, all before any write: R1 to R9, a modified or untracked backlog/ entry, a lane that is not closed, and a close commit with no GROUNDER.md.
- A refused commit, a failed writer or check, INT or TERM after the merge began each leave the board with no MERGE_HEAD, a clean status and HEAD unchanged.
- `--push-check` exits 3 naming every live lane with unfolded build work and its stage. It exits 1 naming any lane it cannot read. It exits 0 only after a clean read of every lane.
- save-report writes a checked report once, atomically, and refuses empty text, an existing name and a lock naming the root.
- `--outcomes` on a plan folder gives the same lines as the gate and post.
- `post --new-round` leaves one live round line and Superseded lines that no count reads.
- `backlog-next.mjs --lanes` prints one line per LANE-* label. The default output is byte-equal.
- Spec 137 7.4 and 7.5 name the tools. The 7.5 window sentence states the wide rule, and SP1 and SP3 pin it.
- The review range stays within four review parts (RR-0763), about 320,000 at about 80,000 per part. Above that the lane stops, folds nothing and asks (plan section 3).

Depends on: task-493 (folded at 7fec3208e).

Size: GUESS about 172,000 to 216,000 characters of review range on this card (raw), about 206,000 to 259,000 calibrated by task-493's measured ratio of 1.20. That is three to four parts, within the four review parts RR-0763 allows; C1 to C6 and C3b are all built. Plan section 3 has the one hard stop: a measure above four parts (about 320,000), at which the lane stops, folds nothing and asks. When the cut was put to the operator (RR-0762 D1), the whole uncut card was about 197,000 to 246,000.

## Acceptance criteria

## Implementation Plan
#### PLAN-498-v2

Changes from v1: this version folds GROUNDER-PLAN.md (62 confirmed verdicts) and RR-0762 (the conflict integration#1 and Q1, Q3, Q4, Q5, Q7, Q8 and Q11). Q2, Q6, Q9 and Q10 are settled by rule (section 9). It also applies RR-0763 (MD:3975): task-498 may run to four review parts, its one size ruling.

Test commands: the plan writes test runs as the repo's test package script with a file filter (`npm run test -- <file>`), called "the related-tests run". The plan never uses the bare script, which is the full suite and is the station's (B6).

#### 0. Head and sources
- Board HEAD: ed895ea2e (/Users/brettpreston_macmini/Buildo-wt-board). v2 was first read at 2f67d14bd, v1 at ee9de0d7b.
- Between 2f67d14bd and ed895ea2e: task-500 folded at ad3a173bd, and decision-345 (RR-0762) and decision-346 (RR-0763) were added. The same `git diff --stat` over the cited folders (plus scripts/surfaces/report-checks.mjs and report-page-capture.ts) shows only docs/specs/00-architecture/00_system_map.md, which is not cited.
- Between ee9de0d7b and 2f67d14bd (28 commits), `git diff --stat` over scripts/hooks, scripts/analysis, scripts/board, src/tests/backlog, docs/specs/00-architecture and .husky shows only four coa-expected JSON files under scripts/analysis/bylaw-validation. No cited code, test or spec file changed.
- Every line cite below was re-read at 2f67d14bd, and none of the cited files moved by ed895ea2e.
- The Files line is in the Description; this plan does not repeat it. Each commit below names the files it touches, all on that line. Two new files are added, both on the Files line: scripts/analysis/backlog-fold.mjs and its test src/tests/backlog/backlog-fold.logic.test.ts (C4). liveLanes lives in backlog-fold.mjs, so no other new file is added.

#### 1. Rules quoted first
- Spec 137 7.4 (137_mcqueue.md:218): "These rules are policy only until task-498's fold command lands; no tool checks them."
- Spec 137 7.5 (:221), verbatim: "No push while a lane is between its review inputs and its close (RR-0688 item 2, :3547 "1. yes 2. yes 3. yes"); the orchestrator names those lanes (read from the live worktrees by hand until task-498's command prints them) before giving the push command." v1 quoted an elided form of this line.
- Spec 137 7.1 (:209): "A review range stays within about 80,000 characters of diff per part, two parts at most, no phases; a larger piece is its own card (RR-0688 item 3, RR-0690 decision 5, RR-0691); a size ruling is made once per card (RR-0688 item 1, RR-0702)". The same line says "queue rows are written by the orchestrator on the board (RR-0690 decision 4)" and "A gap becomes a line on an existing card; a new card replaces part of a running card or is asked for (RR-0694)".
- Spec 137 7.2 (:212): "A change to the check, its table, the review tool or the hooks lands in a commit before the close".
- Spec 137 7.3 (:215): "no tool gets round the intention of a rule (RR-0672)". The same line lists "a lock, HELD or STOP file written, moved or removed (W1, B2)" among what a session is refused.
- Spec 137 §4 note 2026-12-02 (:154): "three lane practices, said in every generated brief".
- Spec 08 rule 6 notes (08_agents.md:363-366): every CONFIRMED or CONFLICT id has one outcome line, and the forms are stated there. :364 says "re-running only the changed chunks is task-414"; :366 says "task-414 narrows". Those two Spec 08 mentions are not on this card's Files line; the successor card updates them when it builds the narrowed round 2.
- Spec 08 :365: two rounds at most.
- Spec 08 11.3 (:500): "Every lock is proven in BOTH directions".
- Spec 08 11.4 (:503): the tests "are written INTO the plan and reviewed at PLAN altitude".
- Spec 08 rule 10 (a) (:373): "No recommendation goes to the operator without its rule quoted with `file:line`".
- plan-protocol.md:12 (SOURCE), :23 ("red-first tests named, exact commands."), :31 ("Rulings: only when a search of the record finds none; the search is quoted.").
- The close check's forms, read and never retyped:
- VERDICT (check-lane-close.mjs:73).
- The verdict form string (:417).
- The cite rules in grounderErrors (:395-440); a lane report cite is refused at :430.
- The seat finding form (:193-194, message at :224).
- VALIDATION_LABELS and validationErrors (:532-547).
- The FOLD-CHECK form (:827-846).
- outcomeErrors (:215-340). The folded-quote test is at :290-291.
- planHash (:731).
- PLAN_SEATS (:728).
- The strict and loose finding counts (:694-700, findingsIn and looseFindingCount of rule-lists.mjs:401-414).

#### 2. Facts found (by reading)
- No fold tool exists. Spec 137 7.4 is the by-hand text written by task-493.
- dirtyOutside is exported for this card (rule-lists.mjs:57-66, F3). It drops every backlog/ line (:63).
- The hand folds:
- 83723eb63 folded task-489's commit 0 alone. af56aba22 folded the work, and its body carries "Spec-diff: N-A ...". e579854ed folded task-142 in one merge.
- Today task-495 was folded in three merges:
  - bbfe29e1e, "step 1, the pre-registration prereg-MF-115-1 and its panel record alone with the card": the lane commit 5e04ef02e stages the card, docs/reports/panels/MF-115.json and the prereg.
  - 43e6064b7, step 2, prereg-MB-116-1: the lane commit 54b808eac stages the card and the prereg.
  - 508dbef03, the work. Its trailers carry one McBylaws-Task (MB-116) and one McFrontend-Task (MF-115), each a single id of its kind.
- Every fold has the board as first parent, the lane tip as second parent, a Task trailer and the joined Operator-Ruling trailers.
- 508dbef03 changed 155 paths, 105 of them under src/tests/fixtures:
- 72 under src/tests/fixtures/surfaces/report (GOLDEN_DIR, scripts/surfaces/report-checks.mjs:18);
- 32 under src/tests/fixtures/report-page (PAGE_GOLDEN_DIR, scripts/surfaces/report-page-capture.ts:25).
- It also changed scripts/surfaces/_schema/report-v2.decl.json, docs/reference/maxbld-report-v2.types.ts and the landing sample scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json (LANDING_SAMPLE, report-page-capture.ts:54).
- The report writers and their own usage lines:
- scripts/surfaces/_schema/seed-report-v2.mjs --write | --check (:21-22);
- scripts/analysis/report-schema.mjs --write | --check (:22-23). Its outputs are named in report-v2.decl.json:25-30. Pre-commit runs its --check (.husky/pre-commit:42).
- `npx tsx scripts/surfaces/report-capture.ts [--check]` (:6-7);
- `npx tsx scripts/surfaces/report-page-capture.ts [--check]` (:10-11). It also rebuilds the landing sample tree, keeping the sample's own landing words (:49-56).
- None of these is in task-493's G list (task-493 card D11, "The generated set G": the generated_by lists, the rule-lists page, the system map).
- The prereg name forms are exported: PREREG_FORM_RE and MF_PREREG_FORM_RE (scripts/analysis/mcbylaws/prereg-name.mjs:7, :26).
- The Spec-diff set is exported: TRIGGER_RES, SPEC_RE and specDiffDecision (scripts/hooks/check-spec-diff.mjs:38, :48, :74). The N-A line is read from the message body (:79).
- The push station is ~/Buildo-scratch/push-station/station.sh, outside the repo:
- :37 writes ~/Buildo-scratch/SUITE.lock with "owner push-station suite <short sha> <worktree> <time>".
- :38 removes it on EXIT, INT and TERM, so a kill -9 leaves a stale one.
- :19-20 refuse a worktree with an untracked file.
- :46 fails a run whose worktree changed during it.
- The `push)` case runs :57-67. :64 refuses a moved origin, :65 echoes "station: pushing ...", and :66 runs git push.
- `--outcomes <lane dir>` (check-lane-close.mjs:1090-1128) reads a lane folder only. A plan folder gives "no GROUNDER.md".
- It takes the task number from the folder's TASK file (:1103). A plan folder has none, so the assignees would be [] and unreadCard would not fire (:1121): it fails open.
- The folded quote is checked in outcomeErrors at check-lane-close.mjs:290-291, with rule-lists.mjs:729 and :865 (planFacts gives taskText). v1's cite rule-lists.mjs:287-291 was wrong.
- Post refuses a second round line with "remove it by hand" (rule-lists.mjs:883). The gate counts round lines at check-lane-close.mjs:809, and post counts them at rule-lists.mjs:881.
- The lane brief retypes the cite rules (backlog-lane.mjs:201) and the six labels (:203). The close check's header comment (:37-42) retypes them again.
- Lines 200, 201 and 203 are 4,321, 3,342 and 1,459 characters.
- Line 200 also names task-414, pinned by backlog-lane.logic.test.ts:301 (T7).
- PRACTICE_LINES (backlog-lane.mjs:179-183) holds three lines, joined into every brief at :225. L2 (backlog-lane.logic.test.ts:333) pins "every brief, build or record-only, holds the three lane practice lines".
- backlog-next.mjs is a top-level script with no lane view (:44-51).
- backlog-lane.mjs is a top-level script (refuse calls process.exit at :29), so nothing imports it. Its git calls run in the board directory (`sh(board, ...)` with gitFreeEnv, :56-57).
- check-lane-close.mjs imports rule-lists.mjs statically (:58). rule-lists.mjs reaches it only by dynamic import (:811, :846). Its entry guard is at :1170.
- board-commit.zsh:
- line 10 tests the porcelain status of backlog and exits when it is clean;
- line 11 tests index.lock;
- line 12 runs git add backlog;
- line 13 commits.
- Line 4 says "Never pushes, never merges".
- plan-prep review writes each lens output at rule-lists.mjs:800 and checks only its REVIEW header and VERDICT line (:802-803). No strict-against-loose count runs there. At the close the count runs at check-lane-close.mjs:697-700. That is where task-495's close was refused (orchestrator item 41, MD:3935).
- The lane guard exempts read-only agent types from the brief rule A2: ~/.claude/hooks/lane-guard.mjs:12 and :53 (Explore, Plan, claude-code-guide). Grounders run on Sonnet (backlog-lane.mjs:177).
- No running or waiting lane card names these paths (read at ed895ea2e: task-500 is BUILT and folded at ad3a173bd; task-506, task-130 and task-505 are LATER).

#### 3. Size and the stop (MEASURED and GUESS)
- MEASURED basis:
- Task-493's range was 95,373 after A2, 139,354 after A4 and 152,294 after A5 (docs/reports/lanes/2026-12-03/mctool493/REPORT.md:14).
- Task-493 estimated about 127,000 at A5 (its card F18). The calibration ratio is 152,294 / 127,000 = 1.20.
- File sizes now (wc -c): check-lane-close.mjs 120,156; rule-lists.mjs 89,595; backlog-lane.mjs 37,217; backlog-brief.mjs 20,012; backlog-next.mjs 3,817; board-commit.zsh 1,249.
- Spec 137 lines 154, 212, 218 and 221 are 1,082, 531, 1,302 and 397 characters. A changed line shows twice in the diff.
- GUESS per commit:

| Commit | Content | Raw | Calibrated (x1.20) |
|---|---|---|---|
| C1 | forms, practice 4, four findings, lens-count export | 37,000-45,000 | 44,000-54,000 |
| C2 | save-report, one finding, plan-prep lens count | 18,000-23,000 | 22,000-28,000 |
| C3 | --outcomes on a plan folder | 10,000-13,000 | 12,000-16,000 |
| C3b | A6 | 6,000-8,000 | 7,000-10,000 |
| C4 | fold, push check, D12 | 80,000-100,000 | 96,000-120,000 |
| C5 | next card ready | 13,000-17,000 | 16,000-20,000 |
| C6 | Spec 137 text | 8,000-10,000 | 10,000-12,000 |
| **Total** | | **172,000-216,000** | **206,000-259,000** |

- C1 is raised to 35,000 to 42,000, plus about 2,000 to 3,000 for the lens-count export. The rewritten lines 200, 201 and 203 show twice.
- C4 is unmeasured: task-493 never built the fold. Expect it to run above v1's 79,000. RR-0763 allows the card four review parts, so this does not stop the lane.
- C6 is higher than v1's 4,000 to 6,000 because four long Spec lines show twice.
- Parts at about 80,000 each (137_mcqueue.md:209): three raw, three to four calibrated.
- The size ruling: four review parts are allowed by RR-0763 (MD:3975-3977, "1. task-498: raise to four review parts? ... yess to all"; decision-346). It is this card's one size ruling (137_mcqueue.md:209 "a size ruling is made once per card"). C1, C2, C3, C3b, C4, C5 and C6 are all built, and none is conditional on a measure.
- The lane measures `node scripts/hooks/check-lane-close.mjs --review-diff task-498 | wc -c` after every commit and writes each figure in its notes.
- The hard stop: four review parts at about 80,000 each is about 320,000. If any measure passes 320,000, the lane stops before its next step, folds nothing, and the orchestrator asks the operator with the measured figure. Below that the lane does not stop on size. By this GUESS the total is 172,000 to 216,000 raw and 206,000 to 259,000 calibrated, under the hard stop.
- RR-0721 is on record at MD:3715-3718 (task-494), so it may be quoted. For this card the later RR-0763 governs.

#### 4. Commits, each red first then green
Red form (task-493 §4):
- Commit only the new tests with the task file through the real hooks. The pre-commit related-tests run refuses.
- The red-Cn.out files are saved in docs/reports/lanes/<date>/mctool498/, a folder the Files hook always allows (scripts/hooks/check-task-files.mjs:10). Then the green commit.
- No commit message carries an M-, LC-, R-XX, INV- or BOOT token. Refusal numbers are written in words ("the dirty-board refusal").
- Each commit lists its exact command and PASS line. "PASS line" means the run's summary "Test Files  N passed (N)" with no failed file.

**C1. One form, printed from the close check; practice 4; four findings; the lens-count export.**
- check-lane-close.mjs exports the following. grounderErrors, validationErrors, the gate and the close use them.
- GROUNDER_RULES: the 13 rule sentences, 1 to 10 checked and 11 to 13 stated. They are moved from the :37-42 comment, which then points to the export.
- VERDICT_FORM, SEAT_FORM and FOLD_CHECK_FORM. Each exported form is a verbatim copy of the string inside its refusal (:417, :224, :828), and the refusals are built from the export, so the message bytes are unchanged.
- FORM_WORDS (:200).
- grounderErrors.
- seatReportErrors(text), lifted from :223-224.
- foldCheckErrors(fc, { form, line, laneName, assignees }), lifted unchanged from :827-846. It takes form and line as arguments, as the gate passes them per call.
- lensCountErrors(files): lifted from :697-700 with the same message text. It takes the lens files already filtered by its caller and filters nothing itself. The close call site keeps its plan-evidence filter at :696 (a plan-*.txt is left out when the plan evidence is on the board) and passes that filtered list, so the close's behaviour is unchanged. `--grounder` and plan-prep review pass the lens outputs of the folder they read. One copy exists (orchestrator item 41, part i).
- The :525 comment names the successor card, task-509, not task-414. The :688 message and backlog-lane.mjs:200 name task-509 the same way.
- backlog-lane.mjs builds the rules part of the :201 sentence from GROUNDER_RULES, and the :203 label list from VALIDATION_LABELS.join(', ').
- backlog-lane.mjs adds "Lane practice 4 (RR-0751; Spec 137 note 2026-12-02, dated 2026-12-04): the orchestrator runs the station suite on the last work commit, and the lane makes its review inputs only after STATION PASS on that commit."
- It goes into build and fix briefs only: the :225 extra list adds it when the type is build or fix.
- The :178 comment says four practices.
- backlog-brief.mjs gains `--grounder plan|out --task task-N --lane <l> [--dir <folder>]`. It prints and writes no file:
- the headers;
- the expected Ruled lines (findingsReport, rule-lists.mjs:662);
- VERDICT_FORM and GROUNDER_RULES;
- for out, the six labels;
- for plan, the Seat line form per PLAN_SEATS name, SEAT_FORM, FOLD_CHECK_FORM and the expected Plan line (planHash);
- the outcome forms.
- Before printing, `--grounder` runs lensCountErrors over the folder's lens outputs. On any error it exits 3, prints the close's line, and adds: "re-run that lens with the review tool on the unchanged input before the grounder (orchestrator item 41)".
- Findings taken in C1:
- Round 1 p1#5 and round 2 p1#2 are one fix: closeErrors reads a missing validationRequired as required. The :712 test becomes `i.validationRequired !== false`. check() always sets the field (:1037).
- Round 2 p1#3: `--planner` and `--grounder` read 7.6 and the HEAD from `--board` when given (backlog-brief.mjs:40, :42).
- Round 1 p1#4: the usage line (:32) names --planner and --grounder.
- Round 2 p2#6: BR1 asserts the ordered run of the 13 markers.
- Tests (red on the parent unless noted):
- GF1 (backlog-brief.logic.test.ts): `--grounder out` on a fixture lane folder prints GROUNDER_RULES, Ruled lines equal to findingsReport, the six labels and VERDICT_FORM. The directory listing is unchanged. On the parent the flag is unknown and the normal brief writes context-rN.md.
- GF2: `--grounder plan` prints a Seat line form for integration and reality-check, FOLD_CHECK_FORM, and the Plan line equal to planHash of the card.
- GF3 (one copy): the build brief from a dry run contains GROUNDER_RULES joined exactly. As a source canary, backlog-lane.mjs holds no literal "(5) the quote is 20 or more characters".
- GF4: seatReportErrors passes a SEAT_FORM file and refuses a file with no finding line with the :224 text.
- FW1: VERDICT_FORM equals the form text inside a grounderErrors refusal, SEAT_FORM equals the text inside the :224 refusal, and FOLD_CHECK_FORM equals the gate's form.
- LC1: a fixture lane folder whose out-code-review.txt holds a decorated working-notes line ("**BUG** severity=HIGH" inside notes) makes `--grounder out` exit 3 with the close's own line, byte-equal to the close's refusal on the same folder.
- SO1 (backlog-lane.logic.test.ts): build and fix briefs hold "Lane practice 4" and "only after STATION PASS". A record-only brief does not.
- L2 is retitled to four practices: practice lines 1 to 3 are in every brief, and practice 4 is in build and fix briefs only. The pins at :335-339 are kept.
- T7 (:301) is re-pinned from task-414 to task-509.
- VR1 is a source canary: check-lane-close.mjs holds `i.validationRequired !== false` and no `build && i.validationRequired)`. It is red on the parent. No test calls closeErrors today, and a minimal input does not reach :712.
- KB1 (backlog-brief.logic.test.ts): with --root holding another 7.6 than --board, the printed line equals knownTraps(board).
- BR1 (backlog-lane.logic.test.ts:1046) is re-pinned to the ordered form.
- Stay green (checked by grep): O1 to O6 (check-lane-close.logic.test.ts:758-790), KT2 (backlog-brief.logic.test.ts:161), V1 and V2 (check-lane-close.logic.test.ts:1894).
- Command: `npm run test -- src/tests/backlog/check-lane-close.logic.test.ts src/tests/backlog/backlog-lane.logic.test.ts src/tests/backlog/backlog-brief.logic.test.ts`. PASS line: Test Files  3 passed (3).
- Touches: check-lane-close.mjs, backlog-lane.mjs, backlog-brief.mjs and their three tests.

**C2. save-report (RR-0744), one finding, the plan-prep lens count.**
- Command: `node scripts/analysis/rule-lists.mjs save-report --task task-N --name <file> [--lane-dir docs/reports/lanes/<date>/<lane>] [--root <checkout>] [--from <file>]`. The text comes from stdin by default.
- save-report loads the close check by dynamic import, as :811 and :846 do. A static import would be a cycle with check-lane-close.mjs:58.
- Destination:
- A plan name (seat-<seat>-<n>.md, GROUNDER-PLAN.md, FOLD-CHECK.md) goes to `<root>/docs/reports/reviews/task-N/`. The default root is the board.
- GROUNDER.md goes to `<root>/<lane-dir>`, where `--root` is the lane worktree.
- Checks, all in memory before any write, with the close check's own functions:
- A seat file goes through seatReportErrors. Then it prints `Seat: <seat> <repo path> sha256:<12>`.
- GROUNDER-PLAN.md goes through grounderErrors over the folder's plan outputs and seats, plus the last Plan line against planHash of the card now.
- GROUNDER.md goes through grounderErrors over the lane folder's outputs and seats. It also goes through validationErrors when validationRequiredFor at the launch commit L (launchCommitOf) says so. Then it prints the Ruled lines.
- FOLD-CHECK.md goes through foldCheckErrors.
- Cited files are read as the close reads them (readRepo: the index, then HEAD of the root).
- Refusals (exit 3, nothing written):
- Empty text, after trimming, is refused before any write.
- A file of that name already exists. The tool writes a name once, and the next round takes the next number (trap 11).
- The station lock: ~/Buildo-scratch/SUITE.lock exists, has the station.sh:37 form, and its worktree field equals the root.
  - The tool compares the lock's worktree field with the root by realpath.
  - A lock in any other form is refused (fail closed), naming it.
  - The message names the lock path, its time field and the one-line recovery: "a station run is in progress in <root> (lock <path>, written <time>); save after it ends. If no station run is alive, the operator removes the stale lock; a session cannot (Spec 137 7.3, W1 B2)".
  - Data source: the lock file, read at the moment of saving. It holds a value only while a suite runs (station.sh:37-38). Tests set HOME to a temporary folder, so there is no override flag (RR-0672).
- Write: it writes <name>.tmp beside the target, then renames it onto the name by a link that fails when the name exists, then removes the temporary file. A partial file never sits under the final name.
- Saved reports are committed before a station run on that checkout. The station refuses an untracked file (station.sh:19-20) and fails a run whose worktree changed (:46).
- Finding taken in C2: round 2 p1#1. When the flag is given, plan-prep review always assigns the bound to the spawns (rule-lists.mjs:698).
- Plan-prep lens count (orchestrator item 41, part i): after :803, plan-prep review runs lensCountErrors over the outputs it wrote. On any error it calls fail(), so the round's inputs and outputs are removed and "nothing is kept, run the phase again".
- Tests (backlog-lane.logic.test.ts, prepFixture; red on the parent):
- SV1: a seat text is saved byte-equal, and the printed Seat line equals its sha.
- SV2: no finding line is refused with the :224 text, and no file is written.
- SV3: a quote not on its cited line is refused with grounderErrors' line. Corrected, the file is saved and the printed Ruled lines equal ruledLine.
- SV4: a stale Plan line is refused with the expected line.
- SV5: a lane GROUNDER.md with the export at L and no "## Validation" is refused naming the six labels.
- SV6: a cite under docs/reports/lanes/ is refused with the :430 text.
- SV7: a lock naming the root through a symlinked path is refused, with the path, time and recovery in the message. A lock naming another worktree saves.
- SV7b: a lock in another form is refused.
- SV8: an existing name is refused.
- SV9 (no copy): on SV3's lane form, the refusal lines equal the `--outcomes` lines byte for byte.
- SV10: a FOLD-CHECK.md "Checked by" the lane is refused with the gate's line.
- SV11: empty stdin is refused and no file or .tmp remains.
- SV12: a stale <name>.tmp from an interrupted run does not block a save, and the final file is whole.
- MC6: an ambient bound with --max-chars 120000 gives every spawn 120000.
- LC2: a stub --review-bin whose output holds a decorated notes line makes plan-prep review exit 1 with the close's line, and keeps no plan-*.txt.
- Command: `npm run test -- src/tests/backlog/backlog-lane.logic.test.ts`. PASS line: Test Files  1 passed (1).
- Touches: rule-lists.mjs, backlog-lane.logic.test.ts.

**C3. --outcomes on a plan folder (item 7 of v1).**
- `check-lane-close.mjs --outcomes <dir> [--task task-N --lane <name>]`. A plan folder (one holding GROUNDER-PLAN.md) takes --task and --lane, and without both it exits 1 naming them.
- It runs grounderErrors, the gate's Lane header test (:802-803) and outcomeErrors in mode plan.
- The plan facts are read at HEAD: taskOf, decisionExists, and the card text as taskText.
- The assignees come from the HEAD card. An unread card is a refusal line (fail closed, as :1121), never an empty list.
- The folded-quote test is check-lane-close.mjs:290-291, with rule-lists.mjs:729 and :865 (planFacts). outcomeErrors gains `foldPending` at :290: at triage time a `folded:` quote is not looked up in the card, and every other form rule runs.
- Post is unchanged and still checks the quote (rule-lists.mjs:863-870).
- Tests (check-lane-close.logic.test.ts):
- TT1: a plan folder with `x#1 task:task-9` for a HIGH BUG is refused with "is not allowed for a HIGH BUG finding". Red on the parent ("no GROUNDER.md").
- TT2: a MED CONFLICT id with pile is refused "a CONFLICT takes ruling or folded only". Red.
- TT3: a `folded:` quote not yet on the card passes `--outcomes` and is refused by post until it is on the card. Red on `--outcomes`, green on post.
- TT4 (no copy): TT1's line equals post's line for the same folder. In the assignee-clash case, a Grounder named as an assignee of the card is refused by `--outcomes` with the gate's text, and an unread card is refused.
- TT5: a plan folder without --task is refused.
- Command: `npm run test -- src/tests/backlog/check-lane-close.logic.test.ts src/tests/backlog/backlog-lane.logic.test.ts`. PASS line: Test Files  2 passed (2).
- Touches: check-lane-close.mjs, check-lane-close.logic.test.ts, backlog-lane.logic.test.ts.

**C3b. A6 (RR-0762 D4 a; task-493 D4 with F5's D4 part).**
- A6 is its own commit, C3b, so C3 has one version at lock.
- `plan-prep post --new-round`:
- rewrites the old round line as "Superseded plan review round N: ...";
- prefixes each old outcome line with "Superseded round N ";
- then appends the new block.
- Without the flag, the :883 refusal names the flag.
- Superseded round lines are ignored by the gate round count (check-lane-close.mjs:809), the post round filter (rule-lists.mjs:881) and outcomeErrors' summary reading. None of those patterns matches a line that begins "Superseded".
- Tests (backlog-lane.logic.test.ts; red on the parent):
- NR9d: post --new-round leaves one new round line, a Superseded round 1 line and the prefixed old lines. On the parent the run says "remove it by hand".
- SR1: the gate counts one round with a Superseded line present.
- SR2: a second post after --new-round does not refuse on the Superseded line.
- SR3: outcomeErrors in plan mode ignores the prefixed old lines (an id judged only by its live line).
- Command: `npm run test -- src/tests/backlog/backlog-lane.logic.test.ts src/tests/backlog/check-lane-close.logic.test.ts`. PASS line: Test Files  2 passed (2).
- Touches: rule-lists.mjs, backlog-lane.logic.test.ts, check-lane-close.logic.test.ts.

**C4. The fold command, the push check, D12.**
- Command: `node scripts/analysis/backlog-fold.mjs --lane <name> [--board ~/Buildo-wt-board] [--branch <b>] [--body <file>] [--dry-run]`.
- The branch comes from the take note, else `wf2/<name lowercased, bl- removed>` (backlog-lane.mjs:38, :44).
- Every git call uses gitFreeEnv.
- Exit codes:
- 2: usage, nothing read from git.
- 3: refused, one line, nothing written.
- 1: failed after the merge began.
- 0: folded.
- Refusals in F11's order, all before any write:
- R1: the board is not on wf2/board.
- R2: a dirty board: dirtyOutside, plus a staged file, an index.lock or a MERGE_HEAD. R2 also refuses any modified or untracked entry under backlog/: "board edits under backlog/ are not yet committed (the board commit job takes them within 10 minutes)". The board is proved clean first, backlog/ included.
- R3: the branch is missing, or its tip T is already in the board.
- R4: close first and grounder first (no fold before the close, RR-0762 D3 b).
  - The card is BUILT or DONE in T's tree.
  - The close commit C is found: the first commit of HEAD..T whose copy of the card is finished.
  - Every path changed from C to T is under docs/reports/lanes/, under docs/reports/reviews/<task>/, or is the card (F12).
  - C's tree holds the lane folder's GROUNDER.md (orchestrator item 40, MD:3767).
- R5: the review-to-close window, through liveLanes (the output review and grounded stages).
- R6: the card was edited on the board since the merge base (F14).
- R7: two or more distinct ids of one kind (McBylaws-Task or McFrontend-Task) in HEAD..T. One of each kind carries, as in 508dbef03 (F16).
- R8: an owed Spec-diff N-A line. specDiffDecision over the paths of HEAD..T owes one when a trigger path is present and no spec path is.
  - R8 has no --body fallback: the line is copied from the first lane commit that carries one, else refused, naming the trigger paths.
  - Every lane commit that touched a trigger path already passed check-spec-diff.mjs with its own line (:79).
- R9: a conflict outside the generated set G.
- The generated set G: task-493's (i) to (iii), plus:
- (iv) the report family. Its paths:
  - scripts/surfaces/_schema/report-v2.decl.json and the other files seed-report-v2.mjs writes (its four files, :21);
  - the four outputs of report-v2.decl.json:25-30;
  - every path under GOLDEN_DIR and PAGE_GOLDEN_DIR;
  - LANDING_SAMPLE.
- The path lists are read from those exports and files at run time, not retyped.
- A writer runs only when its output is tracked.
- Before step 1, the command re-reads the status and HEAD, and refuses on a difference (F11).
- Pre-registration first (fold order C, RR-0513 at MD:2663; the forms of 83723eb63, bbfe29e1e and 43e6064b7):
- Condition: the leading run of first-parent commits of merge-base..T, oldest first. Each stages only prereg files (PREREG_FORM_RE or MF_PREREG_FORM_RE), at most its panel record docs/reports/panels/<id>.json, and the card, and is not in the board.
- Each such commit is merged as its own step, subject "Merge <branch> (<sha>) into wf2/board: fold <task> step k, the pre-registration <file>[ and its panel record] alone with the card". Then T is merged.
- Each step goes through the same steps and the same hooks, so the same policy checks run on a prereg-first merge.
- A failed step stops the command with exit 1 after undoing that step's unfinished merge. The steps already landed are reported by sha.
- Steps per merge (F11):
1. `git merge --no-ff --no-commit <sha>`.
2. Writers:
   - The G (i) to (iii) writers run.
   - For (iv), when any (iv) path is unmerged or changed in HEAD..T:
     - the landing sample takes the board's side first (the HEAD blob written to the path by `git show HEAD:<path>`; no checkout or restore);
     - then `node scripts/surfaces/_schema/seed-report-v2.mjs --write`, `node scripts/analysis/report-schema.mjs --write`, `npx tsx scripts/surfaces/report-capture.ts` and `npx tsx scripts/surfaces/report-page-capture.ts`, in that order, each followed by its --check.
   - The command adds every path the writers changed, unmerged or merged clean, so check-partial-staging.sh:6 finds no staged file with unstaged edits. It also adds every unmerged G path.
   - A writer or a --check that fails is a failure after the merge began.
3. MERGE_HEAD must equal the step's sha and HEAD the sha read before step 1. If not (something else concluded the merge), the command exits 1 printing the sha and the hand recovery, with no abort.
4. `git commit -F -` through the real hooks. A merge concluded this way runs the whole .husky/pre-commit (line 56). No timeout is set on the commit: a slow hook is not a failure, and only a non-zero commit exit is.
5. verifyParents(sha): first parent = the old HEAD, second parent = the step's sha. A landed commit is never aborted, reset or amended; on a mismatch the command prints the recovery and exits 1.
- On every failure after the merge began, INT and TERM included (RR-0762 D3 a), the command runs `git merge --abort` while its own MERGE_HEAD exists, so the board is left with no MERGE_HEAD, a clean status and HEAD unchanged. Failures here are a writer or check failure, a refused commit, or the step 3 check.
- INT and TERM handlers wait for a running git child, then abort only when HEAD did not move. If HEAD moved, the commit landed and verifyParents runs.
- If the abort itself fails, the command prints `git status --porcelain`, the MERGE_HEAD sha and the hand recovery (`git merge --abort` by the operator) and exits 1.
- `git merge --abort` leaves untracked files behind. A writer can create a new output path before the fold's add, so the fold keeps a record of what it made.
  - R2 proved the board clean, backlog/ included. After each writer runs, the fold reads `git status --porcelain --untracked-files=all` and records every untracked path that appeared since the merge began.
  - On any abort, after `git merge --abort`, the fold removes only those recorded paths, file by file. It runs no git clean and touches no path it did not record.
  - If a recorded path cannot be removed, the fold prints it with the abort state and exits 1.
  - F20b and F22 pin it.
- Message:
- Subject: "Merge <branch> (<T>) into wf2/board: fold <task>, <title>, <STATUS>".
- Body: the --body text (prose only; it never satisfies R8).
- Trailers: the joined Operator-Ruling lines, the single McBylaws-Task id and the single McFrontend-Task id when present, any copied Spec-diff line, and Task.
- It never pushes. It runs no reset, stash, checkout, switch, restore, amend, --no-verify or --force.
- At the start and the end it prints:
- the window lanes;
- "station owed on <new HEAD>";
- either the owed queue row ("<MF-n|MB-n> status line in <queue file>", from the trailers) or "no queue row owed (the card has no MB or MF id)".
- It writes neither.
- `--dry-run` runs R1 to R9 and prints the steps, the message and the writers it would run. It writes nothing: no merge, no writer, no add. It refuses exactly what a live run refuses.
- liveLanes(board) is exported from backlog-fold.mjs, which has a main guard (the check-lane-close.mjs:1170 form), so backlog-next.mjs imports it with no side effect.
- Live means:
  - a RUNNING or BUILT card with an @lane-X assignee;
  - whose branch (the take note's branch, else wf2/<X lowercased, bl- removed>, backlog-lane.mjs:38, :44) is checked out in a worktree of `git worktree list --porcelain`;
  - and whose tip is not in the board.
- A BUILT or DONE card whose tip is already in the board is not live. Cards with no worktree drop out.
- The LANE-* label of the card names its queue lane.
- Stage, from disk in that worktree W. The lane folder is found by lane name under docs/reports/lanes/*/X/, newest date first, the one whose TASK names the card. A hand-launched lane with no take note is found by that folder (F11).
  - building: no in-out-*.txt or out-*.txt.
  - output review: out-*.txt or in-out-*.txt present and no GROUNDER.md, or any out-<lens>-r2* or in-out-<lens>-r2* file newer than GROUNDER.md. Round 2 files newer than GROUNDER.md count as output review (by file time on disk).
  - grounded: GROUNDER.md present, no newer round 2 file, and the card not finished in W.
  - closed, fold owed: BUILT or DONE in W's HEAD, with the tip not in the board.
- Data source: card files, `git worktree list` and the lane folders on disk, read at call time (trap 8).
- `--push-check [--board <dir>]` (RR-0762 D2 wide):
- It exits 3 when ANY live lane has build work not yet folded into the board: a commit of board..tip that touches a path outside docs/reports/ and backlog/. It prints one line per blocking lane: "<lane> <task> <stage>: <n> unfolded build commit(s), first path <p>".
- It exits 1 naming each lane it could not read (a worktree whose branch or tip will not resolve, a failed git call): "cannot read lane <X> (<worktree>): <git error>; the push is not cleared".
- It exits 0 with "no lane blocks a push" only after a clean read of every lane.
- Any other flag exits 2 (RR-0672).
- The station call line (RR-0762 D4 b) is the card's one edit outside the repo. The orchestrator makes it after this card folds, not the lane.
- In ~/Buildo-scratch/push-station/station.sh, one new line goes between line 64 (`[ "$now" = "$was" ] || die "origin/$br moved ..."`) and line 65 (`echo "station: pushing ..."`), inside the `push)` case:
  `node "$HOME/Buildo-wt-board/scripts/analysis/backlog-fold.mjs" --push-check || die "a live lane holds build work not yet folded into the board (task-498 push check; Spec 137 7.5; RR-0762 D2)"`
- Before task-498 folds, that file does not exist on the board, so the line waits for the fold.
- D12: the MERGE_HEAD skip in board-commit.zsh is built unconditionally (Q2 is settled by rule, section 9). After :10 (the porcelain test of backlog) and before :11 (index.lock):
`[ -e "$(git rev-parse --git-path MERGE_HEAD)" ] && warn "a merge is in progress (a fold); board edits left for the next run"`
- It does not rest on index.lock, so the gap between merge --no-commit and commit is covered.
- The C4 cases, written here in full:
- File: backlog-fold.logic.test.ts, new. Every case is red on the parent, where the script is missing: node exits non-zero with "Cannot find module".
- Fixture (task-493 §4 form):
  - a makeProject() board on wf2/board with git user config;
  - a fixture rule-lists.json whose list has generated_by scripts/gen.mjs (writes docs/gen.md from docs/src.txt);
  - lanes made with `git worktree add -b` plus a take note;
  - .git/hooks recorders: pre-commit and commit-msg stubs that write marker files and can be set to refuse or to sleep;
  - for (iv), stub writers at the real paths that append their name to a log and write fixed outputs, the .ts stubs run through the repo's node_modules linked into the fixture.
- Invocation:
  - `node scripts/analysis/backlog-fold.mjs ... --board <fixture>`, spawned with gitFreeEnv and HOME set to a temporary folder;
  - verifyParents and liveLanes are imported and called directly.
- Every case checks HEAD, `git status --porcelain` and the MERGE_HEAD presence after the run.

| Case | What it does | Expected |
|---|---|---|
| F1 | modified, untracked, staged, MERGE_HEAD, and (R2 widened) an untracked or modified file under backlog/ | each refused exit 3, HEAD unchanged |
| F2 | a lane RUNNING at its tip | refused "close first" (D3 b) |
| F3 | another live RUNNING lane with an untracked in-out-code-review-p1.txt | refused naming it. Controls: the same lane BUILT with its tip in the board; a RUNNING card whose branch has out files but no worktree; a lane with no review files |
| F4 | board HEAD is an ancestor of T | still 2 parents, ^1 old HEAD, ^2 T |
| F5 | a hand-file conflict; a docs/gen.md-only conflict | the first refused before any write; the second folds, and the file equals the generator output |
| F6 | a refusing pre-commit | exit 1, no MERGE_HEAD, clean status, HEAD unchanged (D3 a) |
| F7 | a bare remote, and a source canary | the remote ref is unchanged; the script text holds no push, reset, stash, checkout, switch, restore, --amend, --no-verify or --force, and a planted one fails |
| F8 | two lane commits with different Operator-Ruling trailers | the message holds Task: and the union of both trailers |
| F8b | two distinct McBylaws-Task ids | refused; one MB id and one MF id both carry |
| F9 (dry run) | `--dry-run` on a foldable lane, and on a refused lane | R1 to R9 run and the plan is printed with exit 0; HEAD, `git write-tree` of the index and the status are unchanged; the refused lane gives the same line and exit 3 as a live run |
| F10 | a missing --body file | exit 2, HEAD unchanged |
| F11 | a G-only conflict whose regenerated text equals HEAD's | folds |
| F11b | a generated file that merged clean but which the writer changes | staged in the fold; the partial-staging check passes |
| F12 | a pre-commit stub that concludes the merge itself | exit 1 with the sha, no abort |
| F13 | verifyParents with a wrong parent | returns the recovery text |
| F14 | a src file committed after the close commit | refused naming C and the path; control: a records-only commit after the close folds |
| F15 | a lane diff with a scripts/steps path and no spec | refused without the line; folds with a lane commit's N-A line; a --body holding an N-A line is still refused (no --body fallback) |
| F16 | a card edited on the board after the branch point | refused; control: an untouched card folds |
| FO1 | a board with two defects; a lane both in the window and card-edited | R2 reported before R4; R5 reported first |
| F17 | commit 0 stages a prereg, its panel record and the card, and commit 1 stages a second prereg and the card | three merges, step 1's second parent commit 0 and step 2's commit 1; control: a commit 0 that also touches src gives one merge |
| F17b | step 2's pre-commit refuses | step 1 stays landed and is reported by sha; step 2 is aborted (no MERGE_HEAD); exit 1 |
| F18 | C's tree has no GROUNDER.md | refused |
| F19 | a lane with an MF trailer; a lane with none | "station owed on <sha>" and the queue row line; then "no queue row owed"; no queue file changes |
| F20 (report family) | lane and board both changed the stub report outputs, including the landing sample | the writers run in the order landing sample (board side), seed-report-v2, report-schema, report-capture, report-page-capture, each then --check (the log shows the order); every changed output is staged; the fold lands |
| F20b | a stub writer that creates a new untracked output, then a stub --check that fails | exit 1, merge aborted, the new output removed, `git status --porcelain --untracked-files=all` empty, HEAD unchanged |
| F21 (gate-watched path) | the lane touches scripts/steps/x.mjs with its N-A line, and the fixture's pre-commit runs a policy stub that refuses | the fold reports the hook's refusal lines, exit 1, the abort leaves the board clean; the same policy stub refuses on a prereg-first step |
| F22 | SIGINT and SIGTERM sent while a writer stub sleeps after creating a new untracked output | exit non-zero, no MERGE_HEAD, no untracked path left (status with --untracked-files=all empty), HEAD unchanged |
| F23 | a pre-commit stub that sleeps 3 s and passes | exit 0 (a slow hook is not a failure) |
| LV1 | liveLanes with lane folders on disk | stages building, output review, grounded and fold owed; out-code-review-r2.txt newer than GROUNDER.md reads output review; BUILT with its tip in the board is not live; @lane-BL-Foo maps to wf2/foo |
| PK1 | a live lane with an unfolded scripts/ commit; a lane at stage building | `--push-check` exits 3 naming each with its stage (wide). Controls: a lane whose tip is in the board, a records-only branch, a dead branch with no worktree |
| PK2 | `--push-check --force` and an env variable; a source canary | exit 2; the source reads no env override |
| PK3 | a listed worktree whose branch ref is deleted | exit 1 naming it |

- J1 (board-jobs.logic.test.ts, red on the parent): with MERGE_HEAD present and backlog/ dirty, the job commits nothing and logs WARN.
- J1b: the same with no index.lock, which proves the skip does not rest on the lock.
- Command: `npm run test -- src/tests/backlog/backlog-fold.logic.test.ts src/tests/backlog/board-jobs.logic.test.ts`. PASS line: Test Files  2 passed (2).
- Touches: backlog-fold.mjs and its test, board-commit.zsh, board-jobs.logic.test.ts.

**C5. Next card ready (RR-0754).**
- planGateAt({ board, taskId, lane }) is exported from check-lane-close.mjs.
- It is lifted from backlog-lane.mjs:92-106. Git runs in the board directory, as backlog-lane.mjs:56-57 does today (`sh(board, ...)` with gitFreeEnv), with the flat-folder rule of :96.
- backlog-lane.mjs calls it and keeps its own output bytes: stdout "plan gate ok: ..." (:108), stderr "backlog-lane: refused: plan gate: <e>" (:107), and exit 3.
- `backlog-next.mjs --lanes` prints per LANE-* label:
- "<label>: <running task> <stage>; next <task>: plan reviewed (Plan sha256:<12>)";
- "<label>: <running task> <stage>; next <task>: NO reviewed plan; start its plan review now (RR-0754)";
- "<label>: no running card; next <task>: ..." (one of the two forms above);
- "<label>: <running task> <stage>; no next card of this label";
- "<label>: no running card; no next card of this label".
- Running and stage come from liveLanes (C4).
- Next is the LATER or WAITS card of the label with the lowest ordinal.
- "Reviewed" means planGateAt returns no error, with the lane name from the Lane header of its GROUNDER-PLAN.md. No GROUNDER-PLAN.md means not reviewed.
- The default output is unchanged. The --lanes branch is separate, and the default is built before it.
- Data source (trap 8): card files on disk in the board, live worktrees on disk, and the plan evidence at board HEAD (it holds a value once plan-prep commit has landed).
- Tests:
- NX1 (backlog-next.logic.test.ts): a running lane in output review with a next card that has no evidence prints the NO line. Red.
- NX3: a RUNNING card with no worktree is not a running card, and the label prints "no running card".
- NX5: a label with a running card and no LATER or WAITS card prints "no next card of this label".
- NX4: the default output is byte-equal with and without the change.
- NX2 (backlog-lane.logic.test.ts, prepFixture): a next card whose evidence passes planGateAt prints "plan reviewed". Red.
- LG1: the launch dry run's "plan gate ok" stdout and refusal stderr bytes and exit 3 are unchanged (the existing launch-gate tests plus one exact-bytes case).
- Command: `npm run test -- src/tests/backlog/backlog-next.logic.test.ts src/tests/backlog/backlog-lane.logic.test.ts src/tests/backlog/backlog-next-operator.logic.test.ts`. PASS line: Test Files  3 passed (3).
- Touches: check-lane-close.mjs, backlog-lane.mjs, backlog-next.mjs, backlog-next.logic.test.ts, backlog-lane.logic.test.ts.

**C6. Spec 137 text.**
- 7.2 (:212) gains sentences:
- the station suite passes on the last work commit before the review inputs (practice 4);
- seat and grounder reports are saved with `rule-lists.mjs save-report`;
- the grounder and seat prompt is `backlog-brief.mjs --grounder`, which refuses a lens output whose finding counts differ;
- `--outcomes` takes a plan folder with --task and --lane.
- 7.4 (:218) is rewritten to the command:
- `node scripts/analysis/backlog-fold.mjs --lane <name>` folds in the a3e3eb653 form;
- close first and grounder first, with no fold before the close (RR-0762 D3 b);
- the refusals in words;
- prereg-first steps;
- the regenerated files, the report family included;
- "a merge concluded with git commit after git merge --no-commit runs the whole .husky/pre-commit (no merge skip; line 56)", kept, because the command concludes its merge that way, so the line 56 mention stays true;
- "only a merge made by git merge itself skips it", kept;
- the abort on any failure after the merge began (RR-0762 D3 a);
- "Never push (B4)" and the coverageOf sentence, kept;
- "policy only until task-498" is removed.
- 7.5 (:221): the 7.5 window sentence at :221 is rewritten to the wide rule of RR-0762 D2: "No push while any live lane (a RUNNING or BUILT card whose branch is checked out in a worktree and whose tip is not in the board) has build work not yet folded into the board (RR-0762 D2, widening RR-0688 item 2)".
- The by-hand parenthetical is replaced by the push check and its stage list: "`node scripts/analysis/backlog-fold.mjs --push-check` prints each blocking lane with its stage (building, output review, grounded, closed with the fold owed) and the push station runs it before every push".
- The last sentence ("After a push every running lane merges ...") is kept.
- §4 (:154): a dated sentence at the end of the 2026-12-02 note, prior text kept: "Dated 2026-12-04 (task-498; RR-0751, verbatim "yes to both"): (4) the orchestrator runs the station suite on the last work commit, and the lane makes its review inputs only after STATION PASS on that commit; said in build and fix briefs." The paragraph is extended, so no section 7 line moves.
- 7.6 is not touched, so the known-traps hash is unchanged and KT2 stays green.
- The text backticks no src/ path, so the system map is unchanged (its test runs at .husky/pre-commit:47).
- Tests (backlog-brief.logic.test.ts):
- SP1 (:150) is re-pinned: 7.4 holds "BUILT or DONE" and "backlog-fold.mjs", and not "policy only". Red.
- SP3: 7.2 holds "before the review inputs", "save-report" and "--grounder"; 7.5 holds "--push-check" and "any live lane" and not "by hand until"; :154 holds "(4) the orchestrator runs the station suite". Red.
- SP2 (:154) stays green.
- Command: `npm run test -- src/tests/backlog/backlog-brief.logic.test.ts src/tests/spec-notes-1b.logic.test.ts`. That runs src/tests/spec-notes-1b.logic.test.ts after C6, because Spec 137's dated notes are pinned there. PASS line: Test Files  2 passed (2).
- Touches: 137_mcqueue.md, backlog-brief.logic.test.ts.

#### 5. Generated outputs
- None moves. rule-lists.json is unchanged, so the rule-lists page is unchanged, and the system map is unchanged (C6).
- The report family is run by the fold command, not changed by this card.
- If a generator check goes red, the lane stops and reports; it adds no path by hand.

#### 6. The lane's order of work
1. A red attempt, then green, per commit in the order C1, C2, C3, C3b, C4, C5, C6.
2. The measure after each commit, with the hard stop of section 3 (above four review parts, about 320,000).
3. The orchestrator runs the station suite on the last work commit (practice 4). Saved reports on that checkout are committed first. The review inputs are made only after STATION PASS on that commit.
4. The review:
 - The diff: `node scripts/hooks/check-lane-close.mjs --review-diff task-498`.
 - The output lens set is code-review plus the compliance lens per list (rule-lists.mjs:284; backlog-lane.mjs:198).
 - The code-review inputs are made by `rule-lists.mjs lens-input --template .claude/review-templates/lens-code-review.md` (in-out-code-review-pN.txt, out-code-review-pN.txt).
 - The compliance lens runs once per rule list, its inputs made by rule-lists.mjs lens-input `--list <id>` for each list the brief names (in-out-<seat>-<id>[-pN].txt, out-<seat>-<id>[-pN].txt). When the brief says none (every list output_off), no compliance output is made.
5. `node scripts/analysis/backlog-brief.mjs --grounder out --task task-498 --lane mctool498` is printed from this card's tree. A lens-count refusal there means that lens is re-run with the review tool on the unchanged input first.
6. A separate grounder takes the printed prompt. The grounder runs as an Explore agent on Sonnet: a read-only type, exempt from the brief rule A2 (~/.claude/hooks/lane-guard.mjs:12, :53; backlog-lane.mjs:177). Its report is saved with save-report into the lane worktree and checked with `--outcomes`.
7. TRIAGE.md, then any round fix (two rounds at most, 08_agents.md:365), then a records-only close.
8. The fold:
 - `node <lane worktree>/scripts/analysis/backlog-fold.mjs --lane mctool498 --dry-run` first, then live, from the lane tree, else by hand in the same form.
 - Queue row: none owed. task-498 carries no MB or MF id (a tooling card), so its fold prints the no-queue-row-owed line.
 - After the fold the orchestrator adds the station.sh line (C4).

#### 7. Task-493's A6 and the fifteen recorded findings
- A6 (D4): built in C3b (RR-0762 D4 a).
- Round 1 p1#5 and round 2 p1#2 are one fix with two ids. So five fixes and six ids are taken, nine ids are left, fifteen in all.

| Finding | Decision | Reason |
|---|---|---|
| round 1 out-code-review-p1#4 (usage names --planner) | take, C1 | backlog-brief.mjs usage changes in C1 anyway |
| round 1 p1#5 and round 2 p1#2 (closeErrors fail closed; one fix) | take, C1 | save-report relies on validationErrors; fail-open would pass a missing section |
| round 2 p1#1 (bound always reaches the spawns) | take, C2 | rule-lists.mjs is edited in C2 |
| round 2 p1#3 (brief reads 7.6 from the board) | take, C1 | --grounder reads the same root |
| round 2 p2#6 (BR1 ordered markers) | take, C1 | C1 moves the rule text BR1 pins |
| round 1 p2#1 and round 2 p2#1 (KT loader throws) | successor | test hygiene (RR-0762 D1) |
| round 1 p2#3 (rename R2b) | successor | a test name only |
| round 1 p2#4 (T10 title) | successor | a test title only |
| round 1 p2#6 (NR4e non-empty assert) | successor | test hygiene |
| round 2 p1#4 (Task: draft-N trailer) | successor | another hook file, LOW |
| round 2 p1#6 (KT2 assert) | successor | NIT, test only |
| round 2 p2#3 (lensBrief signature) | successor | NIT, test only |
| round 2 p2#4 (W1 guard) | successor | LOW, test only |

#### 8. To the successor card, task-509 (RR-0762 D1; it directly follows task-498, RR-0763; nothing dropped)
- Source of the successor card:
- RR-0762 D1 (MD:3969-3972; the Reading says the planner fold names it, RR-0693);
- task-498 plan v1 section 8 and this section;
- the task-498 card list "Moved to the successor card";
- task-414 (backlog/tasks/task-414, RR-0336 item 7, RR-0371);
- the task-498 note of 2026-12-03 (RR-0704 items 4, 5 and 6; ~/Buildo-scratch/lanes-20261202/OPT-LANE-PHONE-RECORDS.md RECORDS 5, from line 612).
- RR-0762 D1 strikes the 2026-12-03 join note and the RR-0752 join. The orchestrator records that as a dated note on the task-498 card before lock.
- Task-414's narrowed round 2 is not built on this card. Its design is the successor's source:
- ROUND2 gains `narrowed: true` (check-lane-close.mjs:527).
- `--review-diff task-N --changed-since <R>` prints the L..HEAD diff of the covered paths changed after R.
- roundSkip (:565) stands round-1 outputs bound at R when out-<lens>-r2[-pN].txt with its in- input covers exactly those paths at HEAD.
- The round 2 GROUNDER.md re-issues the round-1 verdicts.
- The :688 message, backlog-lane.mjs:200 and Spec 08 :364 and :366 name it.
- Files: rule-lists.mjs, check-lane-close.mjs.
- The nine findings of section 7.
- The 2026-12-03 note items: the phone suite at commit, the Spec 135 short notes form and the CLAUDE.md sentence.
- Task-493 §16 item 10 (a scripts/CLAUDE.md row).
- Orchestrator item 41 part i at its true point: the lens-count refusal at the end of scripts/deepseek-review.js (not on this card's Files line).

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
Known traps block:
1: not applicable, no count or exact-list pin is moved by two commits; each pin moved is moved once (BR1, T7 and L2 in C1, SP1 in C6)
2: applies, section 5 Generated outputs: no generated output moves; the fold runs the report family but this card changes none of its outputs; a red generator check stops the lane
3: applies, section 4 red form: refusals are named in words in messages; no M-, LC-, R-XX, INV- or BOOT token
4: applies, section 0: every cite re-read at 2f67d14bd and unchanged at ed895ea2e; no running or waiting lane card names these paths (section 2, last line)
5: not applicable, the card changes no page table, response fixture, page golden or landing sample; the fold only runs their writers
6: not applicable, no new file lies under a chk3 component glob; the two new files are scripts/analysis/backlog-fold.mjs and its test under src/tests/backlog
7: applies, C1 (BR1, T7, L2, practice pins, O1-O6, KT2, V1, V2), C5 (operator test, launch-gate tests, LG1), C6 (SP1 re-pinned, SP2, spec-notes-1b)
8: applies, C2 (SUITE.lock, read at save time), C4 (worktree list, lane folders and file times on disk), C5 (card files, worktrees, board HEAD evidence)
9: not applicable, the card has no golden capture and no member carried over unchanged
10: applies, the Files line is in the Description only; section 0 says so
11: applies, C2: save-report writes a name once through a temporary file and refuses an existing one; the next round takes the next number
12: not applicable, no UI change; every output is terminal text of the tools
13: not applicable, no customer-facing copy; each tool message names its rule or ruling
14: applies, sections 7 and 8: F3 and F11-F16 built in C4, A6 in C3b, the moved items listed in section 8

#### 9. Questions: every v1 question, settled (no question remains)
- Record search (quoted): `grep -n -E '^## RR-(0762|0725|0688|0752|0704|0544|0744|0751|0753|0754|0716|0727|0672|0690|0721|0694|0745|0513)\b|Orchestrator item 41|Orchestrator item 40' ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md`. It found RR-0762 at :3968, RR-0763's verbatim line at :3975 (read later; Ruled at :3977), RR-0725 at :3735, RR-0688 at :3546, RR-0752 at :3904, RR-0704 at :3630, RR-0544 at :2808, RR-0745 at :3862, RR-0721 at :3715, and orchestrator item 41 at :3934.
- **Q1. Size and the cut.** Ruled: RR-0762 D1 yes (MD:3971). RR-0762 D1 moves task-414 and the RR-0752 join (MD:3907), with RR-0704 items 4 to 6 (:3632) and RR-0544 (:2809) moving with it. As put, a yes was an explicit reversal of the RR-0752 join. The size of the card as cut is ruled by RR-0763 (MD:3977): four review parts, the card's one size ruling; section 3 holds the hard stop above four parts. Rule: 137_mcqueue.md:209. Record search: the decisions-file header search found RR-0762 at MD:3968, with its Ruled line at MD:3971 (D1 yes), and RR-0763's verbatim line at MD:3975, with its Ruled line at MD:3977.
- **Q2. The auto-commit skip.** Settled by rule: board-commit.zsh:4 "Never pushes, never merges", and GROUNDER-PLAN.md:51 (plan-error-paths#1), so the skip is built unconditionally (C4 D12). Record search: none of RR-0762 D1 to D4 names it.
- **Q3. merge --abort.** Ruled: RR-0762 D3 (a) yes (MD:3971). The board is proved clean first, backlog/ included (R2). Rule: 137_mcqueue.md:215 lists no merge or merge --abort among the refused git steps.
- **Q4. A before-close fold.** Ruled: RR-0762 D3 (b) no (MD:3971). Q4 rule: 137_mcqueue.md:218 "Close first, then fold".
- **Q5. A6.** Ruled: RR-0762 D4 (a) yes (MD:3971). It is built in C3b.
- **Q6. Queue rows.** Settled by rule. Q6 rule: the card Not in scope line and 137_mcqueue.md:209 "queue rows are written by the orchestrator on the board (RR-0690 decision 4)". Record search: RR-0690 at :3560 (decision 4 as put). The fold prints the row or "no queue row owed".
- **Q7. Push check width.** Ruled: RR-0762 D2 wide (MD:3971), which settles conflict integration#1. Meaning: RR-0725 Asked and Reading lines (MD:3737-3738), any live lane with an unfolded build commit. It widens RR-0688 item 2 (MD:3548-3549). C6 rewrites 7.5 to match. Record search: the decisions-file header search found RR-0725 at MD:3735, RR-0688 at MD:3546 and RR-0762 at MD:3968; only RR-0762 D2 (MD:3971) rules the width.
- **Q8. The station line.** Ruled: RR-0762 D4 (b) yes (MD:3971). The line and its place are in C4. The orchestrator makes it. Record search: the decisions-file header search found RR-0762 at MD:3968, and its D4 (b) at MD:3971 is the only ruling on the push station line; the line itself is the card's one call line, given in C4 and in the Description's Not in scope list.
- **Q9. docs/reports cites.** Settled by rule: keep the close's :430 rule. DoD #8 (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988): no rule the card or ruling did not name. Record search: RR-0744 (MD:3857) names no wider rule.
- **Q10. Reviewed plan.** Settled by rule: RR-0745 (MD:3865), "the plan gate passes". "Reviewed" means planGateAt returns no error (backlog-lane.mjs:89-108). Record search: the decisions-file header search found RR-0745 at MD:3862 (Ruled at MD:3865) and RR-0754 at MD:3916; neither defines a reviewed plan in any other way.
- **Q11. One successor card.** Ruled: RR-0762 D1 (MD:3971-3972). The orchestrator created it on 2026-12-04 under RR-0693. It is task-509, which directly follows task-498 with the right labels, context and dependency (RR-0763, MD:3977-3978). Rule: 137_mcqueue.md:209 "a new card replaces part of a running card".
  - What moves to task-509: task-414's narrowed round 2, so the RR-0752 join (MD:3905) is reversed; RR-0704 items 4 to 6 (MD:3632: the phone suite at commit, the Spec 135 short notes form and the CLAUDE.md sentence); the larger-cards note RR-0544 (MD:2809); and the nine recorded findings of section 7.
  - Record search: the decisions-file header search found RR-0762 at MD:3968 (D1 and its Reading at MD:3971-3972), RR-0752 at MD:3904, RR-0704 at MD:3630, RR-0544 at MD:2808, and RR-0763 at MD:3975-3978.

#### 10. UNVERIFIED
- The orchestrator's account of today's eight refused cites, the post refusals and the refused Spec-diff fold. No record was read.
- The rest:
- All size figures except those marked MEASURED.
- The run time of the real report writers inside a fold.
- That `npx tsx` resolves through the node_modules link in the C4 fixture.
- The exact four files of seed-report-v2.mjs (read at build from the script).
- How the session text reaches save-report (stdin or --from).
- That `rule-lists.mjs resolve` accepts the Files line (not run; the lane-tools and tests rows glob both new paths, rule-lists.json:173, :252).
- That this v2 plan fits the plan review bound without a raise (RR-0710 lets the orchestrator raise it).
STATUS: ready (every operator question of v1 is answered by RR-0762 or settled by rule, and the size by RR-0763; none remains; the lane asks only if a measure passes four review parts)

Plan review round 1: 58 folded, 0 task, 5 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-498/GROUNDER-PLAN.md; triage docs/reports/reviews/task-498/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 HIGH ruling RR-0763
plan-compliance-agents-s5-1to3#3 MED folded As put, a yes was an
plan-compliance-agents-s5-1to3#6 MED folded the 7.5 window sente
plan-compliance-agents-s7-s11#1 HIGH folded The C4 cases, writte
plan-compliance-agents-s7-s11#3 MED ruling RR-0763
plan-compliance-agents-s7-s11#4 MED folded RR-0762 D1 moves tas
plan-compliance-inc-1#1 MED folded The by-hand parenthe
plan-compliance-inc-1#2 MED folded with RR-0704 items 4
plan-compliance-ms-1#1 MED folded RR-0762 D1 strikes t
plan-compliance-ms-1#2 MED folded Task-414's narrowed
plan-compliance-ms-1#3 HIGH ruling RR-0763
plan-compliance-plan-protocol#2 MED folded the successor card u
plan-error-paths#1 HIGH folded On every failure aft
plan-error-paths#2 MED folded It exits 1 naming ea
plan-error-paths#3 MED folded <label>: no running
plan-error-paths#4 MED folded R1 to R9 run and the
plan-error-paths#6 MED folded The message names th
integration#1 HIGH ruling RR-0762
integration#2 MED folded A BUILT or DONE card
integration#3 MED folded Round 2 files newer
integration#5 MED folded R2 also refuses any
integration#6 MED folded The command adds eve
reality-check#1 MED folded The folded-quote tes
reality-check#2 HIGH ruling RR-0763
reality-check#3 MED folded the whole uncut card
reality-check#5 MED folded C1 is raised to 35,0
reality-check#6 MED folded C4 is unmeasured: ta
regression#1 HIGH folded D12: the MERGE_HEAD
regression#2 HIGH folded The board is proved
regression#3 HIGH folded liveLanes(board) is
regression#4 MED folded A plan folder (one h
regression#5 MED folded Superseded round lin
regression#6 MED folded VR1 is a source cana
regression#7 MED folded L2 is retitled to fo
regression#8 MED folded F21 (gate-watched pa
regression#9 MED folded a slow hook is not a
regression#11 MED folded Git runs in the boar

## Implementation Notes
2026-12-03 Two tooling items join this card (RR-0725: tool gaps join existing tooling cards; RR-0732 "yes yes (RR-0693)"): (1) the whole phone suite at commit, RR-0704 item 5, operator, verbatim: "5. y"; (2) the Spec 135 short notes form and its test, RR-0704 item 4, verbatim: "4,. y", with the CLAUDE.md sentence of item 6, verbatim: "6. y". They were items 3 and 4 of task-493, which closed on commits A1 to A5 without them (RR-0727). Source: ~/Buildo-scratch/lanes-20261202/OPT-LANE-PHONE-RECORDS.md, RECORDS 5, from line 612. Their paths join the Files line at the plan stage; if the card passes its size stop with them, the plan says so before launch.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, operator, verbatim: "add the new tooling task to the current tooling card"; RR-0733, verbatim: "today new tooling shouldnt be a priority of be in the queue but go on a lter day tooling card"; RR-0725): (1) one item joins this card: the review tool saves seat and grounder reports itself. Today read-only seat and grounder sessions cannot write files, so the orchestrator copies each report in from its transcript by hand (twelve reports on 2026-12-04 for the plan reviews of tasks 142, 489 and 495) and assembles the Ruled, Seat and Plan lines by hand; the item is a command that takes a seat or grounder session's final text, saves it unchanged under docs/reports/reviews/task-N/, prints its Seat line, and checks every verdict line in the form the close check uses before the file is kept. Its paths join the Files line at the plan stage. (2) This card is held out of today's lane order (sorted last); it is planned on a later day on the operator's word.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0752 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Agreed update this task with the current tooling card. Why isnt the 3rd lane running"; RR-0544 (larger cards); RR-0733): one more item joins this card: task-414, re-run only the review chunks that changed (the narrowed round 2 the close check names as not built, scripts/hooks/check-lane-close.mjs:525). Why now: on task-489 a one-line comment fix after round 1 forced a whole-range round 2. The planner reads task-414 whole and carries its scope. This card stays out of today's lane order.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0753, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, operator, verbatim: "Now the tooling card is full and seems significant let's move it up in prioirty - these changes now seem significant - task 498"): this card moves up: it is planned now and launches by the McLane protocol when its plan review passes (the hold of RR-0733 no longer applies to this card). Sort order set ahead of the other waiting cards. Two practices the operator approved today are part of what the plan makes standing in the tools (RR-0751, verbatim: "yes to both"): the station suite runs before the output review; every grounder brief carries the current file form from the close check.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0754, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, operator, verbatim: "can we add something to Task 498 to help with this"; RR-0685): one more item joins this card: next card ready. When a lane's card enters its output review, the next card of that lane should already be in plan review, so the launch is ready when the fold lands. Why: on 2026-12-04 the report lane sat idle after task-489 folded because task-500 had not been plan reviewed. The item is a tool check or board line that shows, per lane, the running card, its stage and whether the next card has a reviewed plan, and says so plainly when it does not; its shape and paths are set at the plan stage.

Dated note 2026-12-04 (M-246, prior text kept; RR-0762 · task-498 · Backlog; operator, verbatim: "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes")

Dated note 2026-12-04 (M-246, prior text kept; RR-0763 · task-498 · Backlog; operator, verbatim: "yess to all")

Dated note 2026-12-04 (M-246; task-498 plan review round 1, the grounder's re-read at 6c097be0f, Rowan-Rule-T7): no cite moved; plan v2 carries every confirmed verdict; the four outcomes by RR-0763 are settled by it. Two points for the lane to build in and report: (1) git merge --abort leaves untracked files, so a writer that creates a new path before the fold adds it would leave that path behind and the next run would be refused; the fold either adds before aborting or removes only the paths it recorded, and tests F20b and F22 check the full status. (2) The close call site keeps its plan-evidence filter (scripts/hooks/check-lane-close.mjs:696): the exported count function takes the already filtered files.

2026-12-04 taken on the board at lane launch (lane mctool498, worktree /Users/brettpreston_macmini/Buildo-wt-mctool498, branch wf2/mctool498), RR-0240

2026-12-04 lane mctool498 session 1: building C1, C2, C3, C3b, C4, C5 and C6 in that order as plan v2 section 6 orders them, each red first then green through the real hooks; the review range is measured after each commit with the four-part hard stop of plan section 3 (RR-0763).

2026-12-04 C1: the grounder and seat form printed from the close check's exports (GROUNDER_RULES, VERDICT_FORM, SEAT_FORM, FOLD_CHECK_FORM, FORM_WORDS, OUTCOME_FORMS, grounderErrors, seatReportErrors, foldCheckErrors, lensCountErrors), backlog-brief.mjs --grounder plan|out, lane practice 4 in build and fix briefs, the four findings (round 1 p1#4, round 1 p1#5 with round 2 p1#2, round 2 p1#3, round 2 p2#6) and the task-509 name for the narrowed round 2.

2026-12-04 C1 landed at 5c4476dc9; review range 73,864 after C1. C2: rule-lists.mjs save-report (RR-0744) with the station lock refusal, the plan-prep lens count when the lens run ends (orchestrator item 41 part i) and task-493 round 2 p1#1 (the --max-chars bound always reaches the spawns).

2026-12-04 C2 landed at 1f7d2613f; review range 101,921 after C2. C3: check-lane-close.mjs --outcomes takes a plan folder with --task and --lane (grounderErrors, the gate's Lane header test as planLaneError, outcomeErrors in mode plan with foldPending); its tests TT1 to TT5 sit in backlog-lane.logic.test.ts beside the plan-prep fixture they need (prepFixture, confirmSeat), not in check-lane-close.logic.test.ts as the plan names (deviation in file only; the assertions are the plan's).

2026-12-04 C3 landed at acdad7109; review range 118,105 after C3. Deviation: the outcomeErrors filter that leaves Superseded lines out of the summary reading (plan C3b) landed with C3 at acdad7109, so SR3 is green on the C3b parent; NR9d, SR1 and SR2 carry the C3b red. C3b: plan-prep post --new-round keeps the earlier round as Superseded lines (RR-0762 D4 a).

2026-12-04 C3b landed at 75cbfc607; review range 127,379 after C3b. C4: scripts/analysis/backlog-fold.mjs (the fold with R1 to R9, prereg-first steps, the generated set with the report family, the abort of its own merge, --dry-run, --push-check, liveLanes) and the board job's skip while a merge is in progress (D12). F12 is built with the conclusion made by a stub in the writer step (the board job's window between the merge and the commit), not by a pre-commit stub.

2026-12-04 C4 landed at b81b25c84; review range 204,506 after C4. C5: planGateAt in the close check (lifted from the launch gate block of backlog-lane.mjs, its output bytes kept) and backlog-next.mjs --lanes (next card ready, RR-0754). NX4 pins the default output equal with and without live lanes on the same fixture (the parent script cannot run beside the new one in a test).

2026-12-04 C5 landed at 5bf03a351; review range   221060 after C5. C6: Spec 137 7.2, 7.4 and 7.5 name the tools; the 2026-12-02 practices note gains the dated sentence for practice 4.

2026-12-04 C6 landed at 58e2ef097; review range   236429 after C6 (C1 73,864; C2 101,921; C3 118,105; C3b 127,379; C4 204,506; C5 221,060), three review parts, under the four-part stop (RR-0763). Station suite next, then the output review.

2026-12-04 deviation (task-498, RR-0751; orchestrator routing, not an operator ruling): the station suite failed twice on 1600e8f7e with zero failed tests and test-runner worker timeouts (Timeout calling onTaskUpdate) whose origin was check-lane-close.logic and backlog-lane.logic; a test-only speed fix follows: the fold test board and the backlog-lane fixture and plan-prep boards are built once per option set and copied per case, and the check-lane-close scenario makes its lens inputs with the exported functions of rule-lists.mjs lens-input in process instead of one node process per list. No case or assertion is dropped or changed; case counts 250, 122 and 32 it-blocks before and after.

2026-12-04 output review round 1 ruled by the separate grounder Pine-Rule-K4 at b886ae97a: 10 kept (p1#1 MED, p2#1 MED, p2#2 MED, p1#2, p1#4, p1#7, p2#3, p2#6, p3#2 LOW, p1#6 NIT), 8 not kept, 0 for the operator. Fix 1: backlog-fold.mjs stop() called once per site (p1#1), the generatedSet JSDoc (p1#6), the F16 control case (p3#2).

2026-12-04 fix 1 landed at 28cc0b58a. Fix 2: save-report --root required for a lane GROUNDER.md (p2#1), a refusal with no lens output in the folder (p2#2), an own-property name lookup (p2#3), a refusal per absent seat file (p2#6); backlog-brief --grounder flushes before its exit (p1#2, and the same pattern of the --planner path at line 59, in this card's Files scope) and refuses a valueless --dir (p1#7); backlog-next --lanes reads HEAD with gitFreeEnv (p1#4).

2026-12-04 fix 2 landed at fbed4bac8. Round 1 records: GROUNDER.md copied unchanged from the grounder's file and TRIAGE.md with ten fixed lines; --outcomes passes every outcome line. The close check's form refuses the p1#1 cite (the cited line occurred more than 3 times in backlog-fold.mjs) and, after the fixes, the cites of eight ids whose lines the fixes moved; the fixes touch non-test code, so the whole-range round 2 is owed. Review range 257,130 after the fixes.

2026-12-04 close check run dry on a staged BUILT card at b13b4a2a8 (not committed): it refuses because the round 1 outputs bind at da7b13118 and seven covered paths changed after it in non-test code, so the whole-range round 2 is owed (every output re-made under the same names, a new GROUNDER.md and TRIAGE.md); the round 1 cites moved by the fixes are refused too. The card stays RUNNING; refusal text kept at ~/Buildo-scratch/lanes-20261204/mctool498/close-dry-r1.out.

## References
- docs/reports/reviews/task-498/GROUNDER-PLAN.md
- docs/reports/reviews/task-498/TRIAGE-PLAN.md
- docs/reports/reviews/task-498/seat-integration-1.md
- docs/reports/reviews/task-498/seat-reality-check-1.md
- docs/reports/reviews/task-498/seat-regression-1.md
- compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
- compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md
- docs/reports/lanes/2026-12-04/mctool498/REPORT.md
- docs/reports/lanes/2026-12-04/mctool498/GROUNDER.md
- docs/reports/lanes/2026-12-04/mctool498/TRIAGE.md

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
- RR-0423 Review-cost task: two small fixes added, plan approved, move forward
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
- RR-0513 Review-trim plan approved, with suggestions A, B and C added — "Let's add A, B  and C.  Plan approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2664)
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
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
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
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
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
- RR-0166 Answer ONE-12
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
- RR-0513 Review-trim plan approved, with suggestions A, B and C added (names RR-0513) — "Let's add A, B  and C.  Plan approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2664)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names task-498, RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration (names task-498, RR-0763) — "yess to all" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3975)

## Prior reviews and lane reports
### task-498 (this task)
- docs/reports/reviews/task-498/FINDINGS-PLAN.md
- docs/reports/reviews/task-498/FOLD-CHECK.md
- docs/reports/reviews/task-498/GROUNDER-PLAN.md
- docs/reports/reviews/task-498/TRIAGE-PLAN.md
- docs/reports/reviews/task-498/seat-integration-1.md
- docs/reports/reviews/task-498/seat-reality-check-1.md
- docs/reports/reviews/task-498/seat-regression-1.md
- docs/reports/lanes/2026-12-03/mctool493/REPORT.md (lane report naming task-498)
- docs/reports/lanes/2026-12-04/mctool498/REPORT.md (lane report naming task-498)
### task-493 (dependency)
- docs/reports/reviews/task-493/FINDINGS-PLAN.md
- docs/reports/reviews/task-493/FOLD-CHECK.md
- docs/reports/reviews/task-493/GROUNDER-PLAN.md
- docs/reports/reviews/task-493/TRIAGE-PLAN.md
- docs/reports/reviews/task-493/seat-integration-1.md
- docs/reports/reviews/task-493/seat-reality-check-1.md
- docs/reports/reviews/task-493/seat-regression-1.md
- docs/reports/lanes/2026-12-03/mctool493/REPORT.md (lane report naming task-493)
- docs/reports/lanes/2026-12-04/mcdb142/REPORT.md (lane report naming task-493)

## Dependencies
- task-493 TOOLS.LANE-LIFE Spec 137 A lane's life section, phone tests at commit, the Spec 135 short-notes form, and five lane-tool defects · status: BUILT
  final summary: Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 6 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261203/mctool493/grounder-r1/GROUNDER.md (round 1 as ruled, committed in the lane folder at 823ae1d8f); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261203/mctool493/grounder-r1/TRIAGE.md

Landed: A1 to A5 of the plan (ffe2b88fb, 081488e35, bf8e1ed91, 83c9ef35e, 9f87ea13e), the origin-tip merge a0ed61de6 and the round 1 fix c884c5026 (out-code-review-p1#1, MED), each through the real hooks with red then green evidence in docs/reports/lanes/2026-12-03/mctool493; station PASS on 31e81dbe1 (~/Buildo-scratch/push-station/pass/31e81dbe1348cebd601d62b12b0b2f61838d494b.pass), only records and this task file after it. A6 (D4, the Superseded lines) is not built here and moves to task-498 (RR-0727, RR-0725); D11 and D12 are task-498's (RR-0716). Review range 153,851 characters, two parts; round 2 grounder Elm-Rule-V9: no CRITICAL or HIGH; nine LOW and NIT findings recorded (pile) and carried to task-498.

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 9 pile; grounder docs/reports/lanes/2026-12-03/mctool493/GROUNDER.md; triage docs/reports/lanes/2026-12-03/mctool493/TRIAGE.md
