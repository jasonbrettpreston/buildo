# Review context for task-498 (no plan id) written 2026-12-04 by backlog-brief.mjs (round 1)

## Task
task-498 TOOLS.FOLD: the fold command, a lane's finished work merged onto the board the same way every time (moved off task-493)
status: LATER · milestone: m-3 · assignee: none · labels: LANE-RECORDS, tooling

## Description
What it brings: one fold command, so a lane's finished work is merged onto the board the same way every time. It also turns the hand steps around a review round into tool steps. Seat and grounder reports are saved and checked by a tool. The grounder and seat form is printed from the close check itself. The station suite runs before the output review in every brief. The triage outcome form is checked when the triage is written. One line per lane says whether the lane's next card is ready. The fold command is task-493's D11, with D12 and review folds F11 to F16, moved here by RR-0716. The unbuilt commit A6 of task-493 moved here too (RR-0727).

type: build

Files: backlog/tasks/task-498 - TOOLS.FOLD-the-fold-command-a-lanes-finished-work-merged-onto-the-board-the-same-way-every-time-moved-off-task-493.md, scripts/analysis/backlog-fold.mjs, src/tests/backlog/backlog-fold.logic.test.ts, scripts/hooks/check-lane-close.mjs, src/tests/backlog/check-lane-close.logic.test.ts, scripts/analysis/rule-lists.mjs, scripts/analysis/backlog-lane.mjs, src/tests/backlog/backlog-lane.logic.test.ts, scripts/analysis/backlog-brief.mjs, src/tests/backlog/backlog-brief.logic.test.ts, scripts/analysis/backlog-next.mjs, src/tests/backlog/backlog-next.logic.test.ts, scripts/board/board-commit.zsh, src/tests/backlog/board-jobs.logic.test.ts, docs/specs/00-architecture/137_mcqueue.md

Rule quoted first: Spec 137 7.4 (docs/specs/00-architecture/137_mcqueue.md:218) "These rules are policy only until task-498's fold command lands; no tool checks them." Spec 137 7.5 (:221) "the orchestrator names those lanes (read from the live worktrees by hand until task-498's command prints them) before giving the push command." Close check (scripts/hooks/check-lane-close.mjs:525) "The narrowed round 2 (piece 2) is not built: task-414 holds it".

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0716 (:3690): "yes to all". Item 4 as put: "Move the fold command off the tooling card?"
- RR-0727 (:3746): "2. yes and please explain 1 - task 497". This moved A6 here.
- RR-0725 (:3736): "Perhaps add it to another tool change task that already exists". This is the push check.
- RR-0744 (:3857): "add the new tooling task to the current tooling card". This is the item that saves seat and grounder reports.
- RR-0751 (:3899): "yes to both". The two practices: the station suite before the output review, and the grounder brief carries the current form from the close check.
- RR-0752 (:3905): "Agreed update this task with the current tooling card". This joined task-414.
- RR-0753 (:3911): "Now the tooling card is full and seems significant let's move it up in prioirty - these changes now seem significant - task 498".
- RR-0754 (:3917): "can we add something to Task 498 to help with this". This is the next-card-ready item.
- RR-0672 (:3441): "1 yes as long as these dont circumvent the interntion of the rules". It governs every refusal here.
- RR-0688 item 2 (:3547): "1. yes 2. yes 3. yes".
- RR-0690 decision 5 (:3560): the ceiling is two review parts.
- RR-0544 (:2809): "we also creating larger cards/tasks".

Source the plan uses:
- Task-493's card plan as reviewed: section 3, D11 and D12; folds F3 and F11 to F16; section 13, Q1 to Q3 and Q5.
- Task-493's close records: docs/reports/lanes/2026-12-03/mctool493/ (REPORT.md, FINDINGS.md, TRIAGE.md) and ~/Buildo-scratch/lanes-20261203/mctool493/grounder-r1/TRIAGE.md.
- Today's hand folds e579854ed, 83723eb63 and af56aba22, and a3e3eb653 before them.
- Task-414 (joined, labelled dead).

Scope on this card (the plan's commits C1 to C6):
1. Fold command (C4). This is `node scripts/analysis/backlog-fold.mjs --lane <name>`, task-493 D11 as re-cut by F11 to F16:
   - It runs refusals R1 to R9, each before any write.
   - It checks close first and grounder first.
   - When the lane's commit 0 registers a pre-registration alone with the card, it folds that commit first as its own merge.
   - It writes a merge commit with the board as first parent, through the real hooks.
   - It runs the generated-file writers on the merged tree.
   - It carries the Spec-diff N-A line from a lane commit.
   - It joins the Operator-Ruling trailers.
   - It prints the owed station run and the owed queue row; it writes neither.
   - It has a `--push-check` mode for the push station (RR-0725).
   - The board auto-commit skips its run while a merge is in progress (D12), only on a yes to Q2.
2. Save and check a read-only session's report (C2). This is `node scripts/analysis/rule-lists.mjs save-report`:
   - The session's final text is saved unchanged.
   - It prints the Seat line or the Ruled lines.
   - Every verdict line is checked by the close check's own functions before the file is kept.
   - It refuses while the station's SUITE.lock names the target checkout.
3. Grounder and seat form printed from the close check's exports (C1): `backlog-brief.mjs --grounder plan|out`. The lane brief's rule text comes from the same export.
4. The station suite passes on the last work commit before the output review (C1). This is a fourth lane practice line in every brief, plus Spec 137 7.2 text (C6).
5. The triage outcome form is checked when the triage is written (C3): `check-lane-close.mjs --outcomes` accepts a plan evidence folder, and a fold quote not yet on the card is allowed at that point. A6 is part of the same commit: post --new-round keeps the old round as Superseded lines, pending Q5.
6. Next card ready (C5): `backlog-next.mjs --lanes`. Per LANE-* label it prints the running card, its stage and whether the next card's plan passes the launch gate, and says it plainly when it does not.
7. Five of task-493's fifteen recorded findings are taken: round 2 p1#1, p1#2 (the same fix as round 1 p1#5), p1#3 and p2#6, and round 1 p1#4. The plan gives a reason for each one left.
8. Spec 137 7.2, 7.4 and 7.5 text for the above (C6).

Not on this card (the proposed cut, Q1; to a successor card):
- Task-414's narrowed round 2 (re-review only the chunks a non-test fix touches). The plan carries its design as the successor's source.
- Nine of the fifteen recorded findings.
- The note of 2026-12-03: the whole phone suite at commit, the Spec 135 short notes form, and the CLAUDE.md sentence (RR-0704 items 4, 5, 6).

Not in scope:
- The station run itself.
- Any write of a status line or queue row by the tool (it prints them, Q6).
- Any override flag.
- Any edit outside the repo. The push station script is outside the repo; its one call line is Q8.

Questions (each in the plan with what a yes and a no change):
- Q1: the size and the cut.
- Q2 to Q4: task-493's Q1 to Q3 (auto-commit skip, merge --abort, no before-close fold).
- Q5: A6.
- Q6: queue row printed, not written.
- Q7: what the push check refuses on.
- Q8: the station.sh call line.
- Q9: docs/reports cites.
- Q10: what "reviewed plan" means.
- Q11: the successor card.

Depends on: task-493 (folded at 7fec3208e).

Size: GUESS about 132,000 to 169,000 characters of review range on this card, two review parts. With the cut items the card would be about 205,000 to 250,000, three to four parts (Q1).

## Acceptance criteria

## Implementation Plan
#### 0. Head and sources
- Board HEAD: ee9de0d7b (/Users/brettpreston_macmini/Buildo-wt-board). The brief named 6c82ea85d. Since then only two task files changed (the task-498 card gained the RR-0754 note, and the task-500 and task-506 cards changed). No cited code, test or spec file changed. Every line cite below was read at ee9de0d7b.
- The Files line is in the Description; this plan does not repeat it. Each commit below names the files it touches, all on that line.

#### 1. Rules quoted first
- Spec 137 7.4 (137_mcqueue.md:218): "These rules are policy only until task-498's fold command lands; no tool checks them."
- Spec 137 7.5 (:221): "No push while a lane is between its review inputs and its close (RR-0688 item 2 ...)".
- Spec 137 7.1 (:209): "A review range stays within about 80,000 characters of diff per part, two parts at most, no phases".
- Spec 137 7.2 (:212): "A change to the check, its table, the review tool or the hooks lands in a commit before the close".
- Spec 137 7.3 (:215): "no tool gets round the intention of a rule (RR-0672)".
- Spec 137 §4 note 2026-12-02 (:154): the three lane practices, "said in every generated brief".
- Spec 08 rule 6 note (08_agents.md:363): every CONFIRMED or CONFLICT id has one outcome line. The forms and which severity takes which form are stated there.
- Spec 08 :364: "re-running only the changed chunks is task-414". Spec 08 :366: "task-414 narrows".
- Spec 08 :365: two rounds at most. Round 2 resolves CRITICAL and HIGH.
- Spec 08 11.3 (08_agents.md:500): "Every lock is proven in BOTH directions".
- The close check's forms, read and never retyped:
  - VERDICT (check-lane-close.mjs:73).
  - The verdict form string (:417).
  - The cite rules in grounderErrors (:395-440). A lane report cite is refused at :430; it covers docs/reports/lanes/ only.
  - The seat finding form (:193-194, message at :224).
  - VALIDATION_LABELS and validationErrors (:529-547).
  - The FOLD-CHECK form (:827-846).
  - outcomeErrors (:215-340).
  - planHash (:731).
  - PLAN_SEATS (:728).

#### 2. Facts found (by reading)
- No fold tool exists. Spec 137 7.4 is the by-hand text written by task-493.
- dirtyOutside is exported for this card (rule-lists.mjs:57-61, F3).
- The three folds of today:
  - 83723eb63 (09:12) folded the lane's commit 0 f217a2032 alone. f217a2032 stages only scripts/analysis/bylaw-validation/coa-expected/prereg-MF-106-2.json and the card.
  - af56aba22 (09:15) folded the work. Its body carries "Spec-diff: N-A ...".
  - e579854ed folded task-142 in one merge.
  - All three: first parent the board, second parent the lane tip, and a Task trailer plus the joined Operator-Ruling trailers.
- The prereg name forms are exported: PREREG_FORM_RE and MF_PREREG_FORM_RE (scripts/analysis/mcbylaws/prereg-name.mjs:7, :26).
- The Spec-diff trigger set is exported: TRIGGER_RES, SPEC_RE and specDiffDecision (scripts/hooks/check-spec-diff.mjs:38, :48, :74).
- The station is ~/Buildo-scratch/push-station/station.sh, outside the repo:
  - Line 37 writes ~/Buildo-scratch/SUITE.lock with "owner push-station suite <sha> <worktree> <time>".
  - Line 46 fails a run when the worktree changed during it.
  - So a file saved into a worktree under test spoils that run.
- `--outcomes <lane dir>` exists and runs the close's grounderErrors and outcomeErrors (check-lane-close.mjs:1090-1128). It reads a lane folder only: "no GROUNDER.md" for a plan folder. It does not run validationErrors.
- plan-prep post checks the outcome forms only at post (rule-lists.mjs:858-870). At post a `folded:` quote must already be on the card (:287-291), so post --dry-run cannot be run before the fold. That is why the form errors surface late.
- Post refuses a second round line with "remove it by hand" (rule-lists.mjs:883). That is A6's D4.
- The lane brief retypes the cite rules 1 to 13 (backlog-lane.mjs:201) and the six labels (:203). The close check's header comment retypes them again (:37-42). That makes three copies.
- PRACTICE_LINES (backlog-lane.mjs:179-183). Practice 3 says "run the station after each large commit". No line puts the station before the review inputs.
- backlog-next.mjs has no lane view (backlog-next.mjs:46-50).
- Lane labels on cards: LANE-REPORT, LANE-ENGINE, LANE-PHONE, LANE-RECORDS. Sort order: ordinal. Many old RUNNING cards have no worktree (for example task-366, task-375 and task-406); D11 already excludes those ("22 dead branches").
- The launch gate's git reading sits inline in backlog-lane.mjs:92-108. backlog-lane.mjs is a script with top-level side effects, so nothing can import it.
- board-commit.zsh:10-13 commits whatever is staged under backlog/ with its own message. Lines 10 to 11 check only index.lock.

#### 3. Size and the cut (MEASURED and GUESS)
- MEASURED basis:
  - Task-493's review range was 95,373 after A2, 139,354 after A4 and 152,294 after A5 (docs/reports/lanes/2026-12-03/mctool493/REPORT.md:14).
  - File sizes now (wc -c): check-lane-close.mjs 120,156; rule-lists.mjs 89,595; backlog-lane.mjs 37,217 (line 200 is 4,321 characters, 201 is 3,342, 203 is 1,459; a changed long line shows twice in the diff); backlog-brief.mjs 20,012; backlog-next.mjs 3,817; board-commit.zsh 1,249.
- GUESS per commit:

| Commit | Content | Estimate |
|---|---|---|
| C1 | items 3, 4 and four findings | 25,000-32,000 |
| C2 | item 2 and one finding | 15,000-19,000 |
| C3 | item 7 and A6 | 13,000-16,000 |
| C4 | item 1: fold, push check, D12 | 62,000-79,000 (task-493's own estimate for D11 with F11 to F16 was 53,000 to 70,000, a GUESS) |
| C5 | item 6 | 13,000-17,000 |
| C6 | Spec 137 text | 4,000-6,000 |
| **Total** | | **132,000-169,000** |

- Review parts at about 80,000 each (137_mcqueue.md:209): two. 160,000 is derived from the two-part ceiling, not ruled.
- Left out by the cut, GUESS: task-414's narrowed round 2 is 20,000 to 30,000. The nine findings are 8,000 to 10,000. The 2026-12-03 items are about 37,000 (task-493 §10 estimate). The whole card would be about 197,000 to 246,000, three to four parts.
- The cut keeps items 1, 2, 3, 4, 6 and 7 and leaves item 5. Reasons:
  - Item 5 is the largest piece that is not the fold.
  - Item 4 already stops the task-489 case it was asked for (a word scan tripped after the review). With the station suite before the review, that scan runs first.
  - Task-414's card has no scope beyond its two file names.
- Lane stop: it measures `node scripts/hooks/check-lane-close.mjs --review-diff task-498 | wc -c` after every commit and writes each figure in its notes. If the figure after C4 is over 145,000, it stops and reports before C5. That number is derived: 160,000 minus the C5 and C6 estimates. It is pending Q1.

#### 4. Commits, each red first then green
Red form (task-493 §4): commit only the new tests with the task file through the real hooks. The pre-commit related run refuses. Save it as red-Cn.out. Then the green commit. No commit message carries an M-, LC-, R-XX, INV- or BOOT token. Refusal numbers are written in words ("the dirty-board refusal"), not as a bare R plus digit.

**C1. Items 3 and 4: one form, printed from the close check; station before review.**
- check-lane-close.mjs exports the following, and grounderErrors, validationErrors and the gate use them:
  - GROUNDER_RULES: the 13 rule sentences, 1 to 10 checked and 11 to 13 stated, moved from the :37-42 comment, which then points to the export.
  - VERDICT_FORM (the :417 string).
  - SEAT_FORM (from :224).
  - FOLD_CHECK_FORM (:828).
  - FORM_WORDS (:200).
  - grounderErrors.
  - seatReportErrors(text), lifted from :223-224.
  - foldCheckErrors(fc, {line, laneName, assignees}), lifted unchanged from :827-846 and called by the gate.
- backlog-lane.mjs builds the rules part of the :201 sentence from GROUNDER_RULES, and the :203 label list from VALIDATION_LABELS.join(', ').
- backlog-lane.mjs adds Lane practice 4 (RR-0751 item 1): "the orchestrator runs the station suite on the last work commit, and the lane makes its review inputs only after STATION PASS on that commit".
- backlog-brief.mjs gains `--grounder plan|out --task task-N --lane <l> [--dir <folder>]`. It prints, and writes no file:
  - the headers;
  - the expected Ruled lines (findingsReport, rule-lists.mjs:662);
  - VERDICT_FORM and GROUNDER_RULES;
  - for out, the six labels;
  - for plan, the Seat line form per PLAN_SEATS name, SEAT_FORM for the seat prompts, FOLD_CHECK_FORM and the expected Plan line (planHash);
  - the outcome forms.
- Findings taken in C1:
  - Round 1 p1#5 (the same fix as round 2 p1#2): closeErrors treats a missing validationRequired as required (`!== false`, :712). check() always sets the field (:1037), and no test calls closeErrors directly (grep: 0 calls).
  - Round 2 p1#3: `--planner` and `--grounder` read 7.6 and the HEAD from `--board` when given (backlog-brief.mjs:40, :42).
  - Round 1 p1#4: the usage line names --planner and --grounder (:32).
  - Round 2 p2#6: BR1 asserts the ordered run of the 13 markers.
- Tests:
  - GF1 (backlog-brief.logic.test.ts): `--grounder out` on a fixture lane folder prints the GROUNDER_RULES text, the Ruled lines equal to findingsReport, the six labels and VERDICT_FORM. The directory listing is unchanged. Red on the parent: the flag is unknown and the normal brief writes context-rN.md.
  - GF2: `--grounder plan` prints a Seat line form for integration and reality-check, FOLD_CHECK_FORM and the Plan line equal to planHash of the card. Red.
  - GF3 (one copy): the build brief from a dry run contains GROUNDER_RULES joined exactly. A source canary: backlog-lane.mjs holds no literal "(5) the quote is 20 or more characters". Red on the parent, which holds it.
  - GF4: seatReportErrors passes a SEAT_FORM file and refuses a file with no finding line with the :224 text. Red: the export is missing.
  - SO1 (backlog-lane.logic.test.ts): build and fix briefs hold "Lane practice 4" and "only after STATION PASS". Red.
  - VR1 (check-lane-close.logic.test.ts): the V1 fixture's closeErrors input with validationRequired deleted is refused, naming the six labels. False passes. Red on the parent (undefined skips).
  - KB1 (backlog-brief.logic.test.ts): with --root holding another 7.6 than --board, the printed line equals knownTraps(board). Red.
  - BR1 at backlog-lane.logic.test.ts:1046 is re-pinned to the ordered form.
- Stay green, checked by grep:
  - Practice pins :335-339 (the text is kept; a fourth line is added).
  - O1 to O6 (check-lane-close.logic.test.ts:758-790).
  - KT2 (backlog-brief.logic.test.ts:161).
- Touches: check-lane-close.mjs, backlog-lane.mjs, backlog-brief.mjs and their three tests.

**C2. Item 2: save-report (RR-0744).**
- Command: `node scripts/analysis/rule-lists.mjs save-report --task task-N --name <file> [--lane-dir docs/reports/lanes/<date>/<lane>] [--root <checkout>] [--from <file>]`. The text comes from stdin by default.
- Destination:
  - A plan name (seat-<seat>-<n>.md, GROUNDER-PLAN.md, FOLD-CHECK.md) goes to `<root>/docs/reports/reviews/task-N/`. The default root is the board.
  - GROUNDER.md goes to `<root>/<lane-dir>`. Here `--root` is the lane worktree.
- Checks, all in memory before any write, with the close check's own functions (one copy):
  - A seat file goes through seatReportErrors. Then the command prints `Seat: <seat> <repo path> sha256:<12>` from the text it saved.
  - GROUNDER-PLAN.md goes through grounderErrors over the folder's plan outputs and seats, plus the last Plan line against planHash of the card now.
  - GROUNDER.md goes through grounderErrors over the lane folder's outputs and seats. It also goes through validationErrors when validationRequiredFor at the launch commit L (launchCommitOf, :150) says so. Then the command prints the Ruled lines.
  - FOLD-CHECK.md goes through foldCheckErrors.
  - Cited files are read like the close reads them (readRepo: the index, then HEAD of the root).
- Refusals, exit 3, nothing written:
  - A file of that name already exists. The tool writes it once; the next round takes the next number (trap 11).
  - ~/Buildo-scratch/SUITE.lock exists and its worktree field (station.sh:37) is the root. Message: "a station run is in progress in <root>; save after it ends".
  - Data source of that check: the lock file, read at the moment of saving. It holds a value only while a suite runs (station.sh:37-38). Tests set HOME to a temporary folder, so there is no override flag (RR-0672).
- Finding taken in C2: round 2 p1#1. When the flag is given, plan-prep review always assigns the bound to the spawns (rule-lists.mjs:698).
- Tests (backlog-lane.logic.test.ts, prepFixture):
  - SV1: a seat text is saved byte-equal. The printed Seat line equals its sha. Red: the subcommand is missing.
  - SV2: a seat text with no finding line is refused with the :224 text. No file is written.
  - SV3: a GROUNDER-PLAN.md whose quote is not on its cited line is refused with grounderErrors' line. Corrected, it is saved and the printed Ruled lines equal ruledLine.
  - SV4: a stale Plan line is refused with the expected line.
  - SV5: a lane GROUNDER.md, with the export at L and no "## Validation", is refused naming the six labels.
  - SV6: a cite under docs/reports/lanes/ is refused with the :430 text.
  - SV7: SUITE.lock naming the root is refused. A lock naming another worktree saves.
  - SV8: an existing name is refused.
  - SV9 (no copy): on SV3's lane form, the refusal lines equal `--outcomes` lines byte for byte (the O4 form).
  - SV10: a FOLD-CHECK.md "Checked by" the lane is refused with the gate's line.
  - MC6: an ambient bound with --max-chars 120000 gives every spawn 120000. Red on the parent.
- Touches: rule-lists.mjs, backlog-lane.logic.test.ts.

**C3. Item 7 and A6.**
- `check-lane-close.mjs --outcomes <dir>` on a folder holding GROUNDER-PLAN.md (a plan folder):
  - It runs grounderErrors and outcomeErrors in mode plan, with the plan facts read at HEAD.
  - outcomeErrors gains `foldPending: true`. At triage time a `folded:` quote is not looked up in the card. Every other form rule runs: which word each severity, kind and CONFLICT takes, and the task, ruling and reason forms.
  - Post is unchanged and still checks the quote (rule-lists.mjs:863-870).
- A6 (task-493 D4 with F5's D4 part; pending Q5): `plan-prep post --new-round` does two things:
  - It rewrites the old round line as "Superseded plan review round N: ..." and prefixes each old outcome line with "Superseded round N ".
  - Then it appends the new block.
  - Neither form matches the gate's round count (:809), so N does not move. Without the flag, the refusal at :883 names the flag.
- Tests:
  - TT1 (check-lane-close.logic.test.ts): a plan folder with `x#1 task:task-9` for a HIGH BUG is refused with outcomeErrors' "is not allowed for a HIGH BUG finding". Red on the parent ("no GROUNDER.md").
  - TT2: a CONFLICT id with pile is refused "a CONFLICT takes ruling or folded only". Red.
  - TT3: a `folded:` quote not yet on the card passes `--outcomes` and is refused by post until it is on the card. Green on post, red on `--outcomes`.
  - TT4 (no copy): TT1's line equals post's line for the same folder.
  - NR9d (backlog-lane.logic.test.ts): post --new-round leaves one new round line, a Superseded round 1 line and the prefixed old lines. Red on the parent ("remove it by hand").
- Touches: check-lane-close.mjs, rule-lists.mjs, check-lane-close.logic.test.ts, backlog-lane.logic.test.ts.

**C4. Item 1: the fold command, the push check, D12.**
- Command: `node scripts/analysis/backlog-fold.mjs --lane <name> [--board ~/Buildo-wt-board] [--branch <b>] [--body <file>] [--dry-run]`. The branch rule and gitFreeEnv come from D11.
- Exit codes:
  - 2: usage error, nothing read from git.
  - 3: refused, one line, nothing written.
  - 1: failed after the merge began.
  - 0: folded.
- Refusals, in F11's order:
  - R1: the board is not on wf2/board.
  - R2: a dirty board (dirtyOutside, plus a staged file and MERGE_HEAD; F12).
  - R3: the branch is missing, or its tip T is already in the board.
  - R4: close first and grounder first. The card is BUILT or DONE in T's tree. The close commit C is found. Every path changed from C to T is a record (F12). C's tree holds the lane folder's GROUNDER.md (the "grounder-before-fold" order, orchestrator item 40, MD:3769).
  - R5: the review-to-close window, through liveLanes() below.
  - R6: the card was edited on the board since the merge base (F14).
  - R7: two or more distinct McBylaws-Task or McFrontend-Task ids (F16).
  - R8: the owed Spec-diff N-A line. It is copied from the first lane commit that carries one, else taken from --body, else refused (F13, through specDiffDecision).
  - R9: a conflict outside the generated set G (D11's G list).
- Before step 1 the command re-reads the status and HEAD (F11).
- Pre-registration first (fold order C, RR-0513 at MD:2665; the form of 83723eb63):
  - Condition: the oldest first-parent commit of merge-base..T stages only one file matching PREREG_FORM_RE or MF_PREREG_FORM_RE plus the card, and that commit is not in the board.
  - Then that commit is merged first as its own merge, subject "fold <task> step 1, the pre-registration <file> alone with the card", and T is merged second.
  - If the first merge fails, the command stops with exit 1 before the second.
- Steps (F11):
  - `git merge --no-ff --no-commit`.
  - The G writers run, and every unmerged G path is added.
  - MERGE_HEAD and HEAD are checked.
  - `git commit -F -` through the real hooks. A merge concluded this way runs the whole .husky/pre-commit (137_mcqueue.md:218), so the current checks run on the merged tree.
  - On a refused commit: `git merge --abort` (Q3).
  - verifyParents(sha) checks first parent = old HEAD and second parent = T.
- Message:
  - Subject: "Merge <branch> (<T>) into wf2/board: fold <task>, <title>, <STATUS>".
  - Body: the --body text.
  - Trailers: the joined Operator-Ruling lines, the single McBylaws-Task or McFrontend-Task id, any Spec-diff line, and Task.
- It never pushes. It runs no reset, stash, checkout, switch, restore, amend, --no-verify or --force.
- At the start and the end it prints the window lanes, "station owed on <new HEAD>", and the owed queue row ("<MF-n|MB-n> status line in <queue file>", from the trailer). It writes neither (Q6).
- liveLanes(board), exported: one reading of the live lanes.
  - Live: a RUNNING or BUILT card with a LANE-* label or an @lane-X assignee whose branch is checked out in a live worktree (`git worktree list --porcelain`).
  - Stage, from disk in that worktree:
    - building: no review inputs.
    - output review: in-out-*.txt or out-*.txt present, no GROUNDER.md.
    - grounded: GROUNDER.md present, the card not finished.
    - closed, fold owed: BUILT or DONE in W, T not in the board.
  - R5 refuses on the output review and grounded stages.
  - A hand-launched lane with no take note is found by its lane folder (F11).
- `--push-check`: exits 3 naming every live lane whose branch has a commit not in the board that touches a path outside docs/reports/ and backlog/ (Q7). Otherwise it exits 0 with "no lane blocks a push". It has no other flag (RR-0672).
- D12 (only on a yes to Q2): board-commit.zsh, after :10, `[ -e "$(git rev-parse --git-path MERGE_HEAD)" ] && warn "a merge is in progress (a fold); board edits left for the next run"`.
- Tests (backlog-fold.logic.test.ts, new, the task-493 §4 fixture; every case is red on the parent, where the script is missing):
  - F1 to F9 as written in task-493 §4.
  - F10 to F16, F8b and FO1 as written in F11 to F16.
  - F17: commit 0 stages a prereg and the card, so there are two merges and the first one's second parent is commit 0. Control: a commit 0 that also touches src gives one merge.
  - F18: C's tree has no GROUNDER.md, so the fold is refused.
  - F19: the "station owed" line, the queue row line, and no change to any queue file.
  - PK1: a live lane with an unfolded scripts/ commit makes `--push-check` exit 3 naming it. Controls: a lane whose tip is in the board, a records-only branch, and a dead branch with no worktree.
  - PK2: a source canary showing the usage has no override flag.
  - J1 (board-jobs.logic.test.ts, Q2 yes): with MERGE_HEAD present the job commits nothing and logs WARN.
- Touches: backlog-fold.mjs and its test, board-commit.zsh, board-jobs.logic.test.ts.

**C5. Item 6: next card ready (RR-0754).**
- planGateAt({ board, taskId, lane }) is exported from check-lane-close.mjs. It is lifted from backlog-lane.mjs:92-106, with each git call made with `-C board`. backlog-lane.mjs calls it, so its behaviour is kept and the existing launch-gate tests pin it.
- `backlog-next.mjs --lanes` prints per LANE-* label:
  - "<label>: <running task> <stage>; next <task>: plan reviewed (Plan sha256:<12>)", or
  - "... next <task>: NO reviewed plan; start its plan review now (RR-0754)".
  - Running and stage come from liveLanes (C4).
  - Next is the LATER or WAITS card of the label with the lowest ordinal.
  - "Reviewed" means planGateAt returns no error. The lane name used is the Lane header of its GROUNDER-PLAN.md, and "no GROUNDER-PLAN.md" means not reviewed (Q10).
- The default output is unchanged. backlog-next-operator.logic.test.ts:8 slices everything after its header, so no line is added there.
- Data source (trap 8):
  - Card files on disk in the board: current at any time.
  - Live worktrees on disk.
  - Plan evidence at board HEAD: it holds a value once plan-prep commit has landed.
- Tests:
  - NX1 (backlog-next.logic.test.ts): a running lane in output review with a next card that has no evidence prints the NO line. Red: the flag is missing.
  - NX3: a RUNNING card with no worktree is not a running card.
  - NX4: the default output is byte-equal with and without the change.
  - NX2 (backlog-lane.logic.test.ts, prepFixture): a next card whose evidence passes planGateAt prints "plan reviewed". Red.
- Touches: check-lane-close.mjs, backlog-lane.mjs, backlog-next.mjs, backlog-next.logic.test.ts, backlog-lane.logic.test.ts.

**C6. Spec 137 text.**
- 7.2 gains three sentences:
  - The station suite passes on the last work commit before the review inputs (RR-0751 item 1).
  - Seat and grounder reports are saved with save-report.
  - The grounder and seat prompt is `backlog-brief.mjs --grounder`.
  - It also says `--outcomes` takes a plan folder.
- 7.4's by-hand text is replaced by the command's text. "policy only until task-498" is removed. The prereg-first order is stated.
- 7.5 names `--push-check`.
- 7.6 is not touched, so the known-traps hash is unchanged and KT2 stays green.
- The text backticks no src/ path, so the system map is unchanged; its test runs at .husky/pre-commit:47.
- Tests:
  - SP1 (backlog-brief.logic.test.ts:150) is re-pinned. 7.4 holds "BUILT or DONE" and "backlog-fold.mjs", and not "policy only". Red on the parent.
  - SP3: 7.2 holds "before the review inputs" and "save-report"; 7.5 holds "--push-check". Red.
  - SP2 (:154) stays green: the merge sentence is kept.
- Touches: 137_mcqueue.md, backlog-brief.logic.test.ts.

#### 5. Generated outputs
- None moves. rule-lists.json is unchanged, so the rule-lists page (renderPage) is unchanged. The system map is unchanged (C6).
- If either check goes red, the lane stops and reports; it does not add a path by hand.

#### 6. The lane's order of work
1. A red attempt, then green, per commit C1 to C6.
2. The measure after each commit (section 3).
3. The orchestrator runs the station suite on the last work commit. The review inputs are made only after STATION PASS on that commit (item 4).
4. The review diff via `--review-diff task-498`, and the code-review lens in two parts.
5. A separate grounder, briefed with `backlog-brief.mjs --grounder out` from this card's tree. Its report is saved with save-report and checked with `--outcomes`.
6. TRIAGE.md, then any round fix (two rounds at most, 08_agents.md:365), then a records-only close.
7. The fold: by the new command from the lane tree (`node <lane worktree>/scripts/analysis/backlog-fold.mjs --lane mctool498 --dry-run` first), else by hand in the same form.

#### 7. Item 8: task-493's A6 and the fifteen recorded findings
- A6 (D4): taken in C3, pending Q5. The reason: it is the same post step as item 7.

| Finding | Decision | Reason |
|---|---|---|
| round 1 out-code-review-p1#4 (usage names --planner) | take, C1 | backlog-brief.mjs usage changes in C1 anyway |
| round 1 p1#5 and round 2 p1#2 (closeErrors fail closed) | take, C1 | save-report relies on validationErrors; fail-open would pass a missing section |
| round 2 p1#1 (bound always reaches the spawns) | take, C2 | rule-lists.mjs is edited in C2; a stale ambient bound misrecords FINDINGS-PLAN.md |
| round 2 p1#3 (brief reads 7.6 from the board) | take, C1 | --grounder reads the same root |
| round 2 p2#6 (BR1 ordered markers) | take, C1 | C1 moves the rule text BR1 pins |
| round 1 p2#1 and round 2 p2#1 (KT loader throws) | leave | test hygiene only; to the successor (size) |
| round 1 p2#3 (rename R2b) | leave | a test name only (size) |
| round 1 p2#4 (T10 title) | leave | a test title only (size) |
| round 1 p2#6 (NR4e non-empty assert) | leave | test hygiene (size) |
| round 2 p1#4 (Task: draft-N trailer) | leave | another hook file, LOW; drafts take no lane |
| round 2 p1#6 (KT2 assert) | leave | NIT, test only |
| round 2 p2#3 (lensBrief signature) | leave | NIT, test only |
| round 2 p2#4 (W1 guard) | leave | LOW, test only, another test file |

- Six ids are taken, nine are left, fifteen in all.

#### 8. To the successor card (nothing dropped)
- Task-414's narrowed round 2: the design is the source for its plan.
  - ROUND2 gains `narrowed: true` (check-lane-close.mjs:527).
  - `--review-diff task-N --changed-since <R>` prints the L..HEAD diff of the covered paths changed after R.
  - roundSkip (:565) stands round-1 outputs bound at R when out-<lens>-r2[-pN].txt with its in- input covers exactly those paths at HEAD.
  - The round 2 GROUNDER.md re-issues the round-1 verdicts, as the no-round-2 form does (backlog-lane.mjs:200).
  - The :688 message and the brief name it.
  - Task-414's own Files: rule-lists.mjs, check-lane-close.mjs.
- The nine findings left in section 7.
- The note of 2026-12-03: the phone suite at commit, the Spec 135 short notes and the CLAUDE.md sentence (task-493 §10 card B text).
- Task-493 §16 item 10 (a scripts/CLAUDE.md row) stays open. Item 11 is answered by RR-0751 item 2 and is built here as C1.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
Known traps block:
1: not applicable, no count or exact-list pin is moved by two commits; each pin moved is moved once (BR1 in C1, SP1 in C6)
2: applies, section 5 Generated outputs: no generated output moves; a red generator check stops the lane
3: applies, section 4 red form: refusals are named in words in messages; no M-, LC-, R-XX, INV- or BOOT token
4: applies, section 0: every cite re-read at ee9de0d7b; no running lane (task-495, task-501) names these paths
5: not applicable, the card changes no page table, response fixture, page golden or landing sample
6: not applicable, no new file lies under a chk3 component glob; new files are under scripts/analysis and src/tests/backlog
7: applies, C1 (BR1, practice pins, O1-O6, KT2), C5 (operator test :8, launch-gate tests), C6 (SP1 re-pinned, SP2)
8: applies, C2 (SUITE.lock, read at save time), C4 (worktree list and disk), C5 (card files, worktrees, board HEAD evidence)
9: not applicable, the card has no golden capture and no member carried over unchanged
10: applies, the Files line is in the Description only; section 0 says so
11: applies, C2: save-report writes a name once and refuses an existing one; the next round takes the next number
12: not applicable, no UI change; every output is terminal text of the tools
13: not applicable, no customer-facing copy; each tool message names its rule or ruling
14: applies, sections 7 and 8: F3 and F11-F16 built in C4, A6 in C3, the not-built items listed in section 8

#### 9. Questions for the operator (each with what a yes and a no change)
- **Q1. Size.** Take the cut (this card about 132,000 to 169,000, two parts; the successor takes item 5, nine findings and the 2026-12-03 items), with a lane stop before C5 if the measure after C4 is over 145,000? Recommend **yes**: RR-0690 decision 5 and RR-0721 ("can you not expand the size"). A no is a raise for this card, as RR-0722, RR-0740 and RR-0748 did for others; it adds C7 (item 5) and the rest, three to four parts.
- **Q2 (task-493 Q1).** May the board auto-commit skip its run while a merge is in progress? Recommend **yes** (board-commit.zsh:10-13). On a no, D12 and J1 are not built, and board-commit.zsh and board-jobs.logic.test.ts leave the Files line.
- **Q3 (task-493 Q2).** May the command run `git merge --abort` on a merge it began when a hook refuses its commit? Recommend **yes**: the board is proved clean first (R2). On a no, it stops with the merge in progress and prints the state.
- **Q4 (task-493 Q3).** A before-close fold mode? Recommend **no**. The prereg-first fold covers today's case, and Q3 makes nothing else need it.
- **Q5.** Build A6 (Superseded lines in post --new-round)? Recommend **yes** (task-82's re-made round needed both hand steps). On a no, post keeps "remove it by hand" (rule-lists.mjs:883) and NR9d is dropped.
- **Q6.** Does the command move the queue row status? Recommend **no**: it prints the owed row. This follows the card's Not in scope line and F12. On a yes, a queue-file write joins C4 with its own test.
- **Q7.** The push check refuses on any live lane with an unfolded build commit (the RR-0725 question as put, the card text) rather than only the review-to-close window (RR-0688 item 2)? Recommend **yes**. On a no, `--push-check` uses the R5 stages only.
- **Q8.** May the orchestrator add one call line, `node <board>/scripts/analysis/backlog-fold.mjs --push-check`, to station.sh's push path, outside the repo? Recommend **yes**. On a no, the check is a command the orchestrator runs before each push command.
- **Q9.** The save check refuses every docs/reports/ cite, or keeps the close check's rule (docs/reports/lanes/ only, :430)? Recommend **keep**: a wider rule is not named by RR-0744 (DoD #8). On a yes, grounderErrors changes for the close and the gate too (one copy).
- **Q10.** A "reviewed plan" means the launch gate passes at the board head? Recommend **yes**: it is RR-0745's launch rule. On a no, it means the presence of GROUNDER-PLAN.md with a current Plan line.
- **Q11.** The cut items go to one new successor card? Recommend **yes** (RR-0694: a new card replaces part of a running card). On a no, they ride as lines on an existing tooling card when one exists.

#### 10. UNVERIFIED
- That today's launch gate refused eight docs/reports cites, that post refused task: and CONFLICT lines at post, and that one fold was refused for a missing Spec-diff line. These are the orchestrator's account; no record was read.
- The rest:
  - All size figures except those marked MEASURED.
  - That the V1 fixture exposes its closeErrors input for VR1.
  - That git holds index.lock while pre-commit runs for a merge commit (the Q2 window).
  - How the session text reaches save-report (stdin or a file).
  - That `rule-lists.mjs resolve` accepts the Files line (not run).
STATUS: ready (C1 to C3 and C5 can start on the plan; C4 waits on Q2 to Q4, Q6 and Q7; A6 waits on Q5)

## Implementation Notes
2026-12-03 Two tooling items join this card (RR-0725: tool gaps join existing tooling cards; RR-0732 "yes yes (RR-0693)"): (1) the whole phone suite at commit, RR-0704 item 5, operator, verbatim: "5. y"; (2) the Spec 135 short notes form and its test, RR-0704 item 4, verbatim: "4,. y", with the CLAUDE.md sentence of item 6, verbatim: "6. y". They were items 3 and 4 of task-493, which closed on commits A1 to A5 without them (RR-0727). Source: ~/Buildo-scratch/lanes-20261202/OPT-LANE-PHONE-RECORDS.md, RECORDS 5, from line 612. Their paths join the Files line at the plan stage; if the card passes its size stop with them, the plan says so before launch.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, operator, verbatim: "add the new tooling task to the current tooling card"; RR-0733, verbatim: "today new tooling shouldnt be a priority of be in the queue but go on a lter day tooling card"; RR-0725): (1) one item joins this card: the review tool saves seat and grounder reports itself. Today read-only seat and grounder sessions cannot write files, so the orchestrator copies each report in from its transcript by hand (twelve reports on 2026-12-04 for the plan reviews of tasks 142, 489 and 495) and assembles the Ruled, Seat and Plan lines by hand; the item is a command that takes a seat or grounder session's final text, saves it unchanged under docs/reports/reviews/task-N/, prints its Seat line, and checks every verdict line in the form the close check uses before the file is kept. Its paths join the Files line at the plan stage. (2) This card is held out of today's lane order (sorted last); it is planned on a later day on the operator's word.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0752 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Agreed update this task with the current tooling card. Why isnt the 3rd lane running"; RR-0544 (larger cards); RR-0733): one more item joins this card: task-414, re-run only the review chunks that changed (the narrowed round 2 the close check names as not built, scripts/hooks/check-lane-close.mjs:525). Why now: on task-489 a one-line comment fix after round 1 forced a whole-range round 2. The planner reads task-414 whole and carries its scope. This card stays out of today's lane order.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0753, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, operator, verbatim: "Now the tooling card is full and seems significant let's move it up in prioirty - these changes now seem significant - task 498"): this card moves up: it is planned now and launches by the McLane protocol when its plan review passes (the hold of RR-0733 no longer applies to this card). Sort order set ahead of the other waiting cards. Two practices the operator approved today are part of what the plan makes standing in the tools (RR-0751, verbatim: "yes to both"): the station suite runs before the output review; every grounder brief carries the current file form from the close check.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0754, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, operator, verbatim: "can we add something to Task 498 to help with this"; RR-0685): one more item joins this card: next card ready. When a lane's card enters its output review, the next card of that lane should already be in plan review, so the launch is ready when the fold lands. Why: on 2026-12-04 the report lane sat idle after task-489 folded because task-500 had not been plan reviewed. The item is a tool check or board line that shows, per lane, the running card, its stage and whether the next card has a reviewed plan, and says so plainly when it does not; its shape and paths are set at the plan stage.

## References
- (none)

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
- RR-0336 Items 0 to 8 approved for task-399 and task-375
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
- RR-0371 Round caps: two rounds on the plan, then to the operator; three rounds on the output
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
- RR-0165 Answer ONE-5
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
- RR-0513 Review-trim plan approved, with suggestions A, B and C added (names RR-0513) — "Let's add A, B  and C.  Plan approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2664)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)

## Prior reviews and lane reports
### task-498 (this task)
- docs/reports/lanes/2026-12-03/mctool493/REPORT.md (lane report naming task-498)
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
