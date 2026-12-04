---
id: TASK-498
title: >-
  TOOLS.FOLD: the fold command, a lane's finished work merged onto the board the
  same way every time (moved off task-493)
status: LATER
assignee: []
created_date: '2026-12-03T16:13:00Z'
updated_date: '2026-12-04T16:14:00Z'
labels:
  - LANE-RECORDS
  - tooling
milestone: m-3
dependencies:
  - TASK-493
priority: high
type: build
ordinal: 890
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
<!-- SECTION:DESCRIPTION:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [ ] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [ ] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
## 0. Head and sources
- Board HEAD: ee9de0d7b (/Users/brettpreston_macmini/Buildo-wt-board). The brief named 6c82ea85d. Since then only two task files changed (the task-498 card gained the RR-0754 note, and the task-500 and task-506 cards changed). No cited code, test or spec file changed. Every line cite below was read at ee9de0d7b.
- The Files line is in the Description; this plan does not repeat it. Each commit below names the files it touches, all on that line.

## 1. Rules quoted first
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

## 2. Facts found (by reading)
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

## 3. Size and the cut (MEASURED and GUESS)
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

## 4. Commits, each red first then green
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

## 5. Generated outputs
- None moves. rule-lists.json is unchanged, so the rule-lists page (renderPage) is unchanged. The system map is unchanged (C6).
- If either check goes red, the lane stops and reports; it does not add a path by hand.

## 6. The lane's order of work
1. A red attempt, then green, per commit C1 to C6.
2. The measure after each commit (section 3).
3. The orchestrator runs the station suite on the last work commit. The review inputs are made only after STATION PASS on that commit (item 4).
4. The review diff via `--review-diff task-498`, and the code-review lens in two parts.
5. A separate grounder, briefed with `backlog-brief.mjs --grounder out` from this card's tree. Its report is saved with save-report and checked with `--outcomes`.
6. TRIAGE.md, then any round fix (two rounds at most, 08_agents.md:365), then a records-only close.
7. The fold: by the new command from the lane tree (`node <lane worktree>/scripts/analysis/backlog-fold.mjs --lane mctool498 --dry-run` first), else by hand in the same form.

## 7. Item 8: task-493's A6 and the fifteen recorded findings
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

## 8. To the successor card (nothing dropped)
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

## 9. Questions for the operator (each with what a yes and a no change)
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

## 10. UNVERIFIED
- That today's launch gate refused eight docs/reports cites, that post refused task: and CONFLICT lines at post, and that one fold was refused for a missing Spec-diff line. These are the orchestrator's account; no record was read.
- The rest:
  - All size figures except those marked MEASURED.
  - That the V1 fixture exposes its closeErrors input for VR1.
  - That git holds index.lock while pre-commit runs for a merge commit (the Q2 window).
  - How the session text reaches save-report (stdin or a file).
  - That `rule-lists.mjs resolve` accepts the Files line (not run).
STATUS: ready (C1 to C3 and C5 can start on the plan; C4 waits on Q2 to Q4, Q6 and Q7; A6 waits on Q5)
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-03 Two tooling items join this card (RR-0725: tool gaps join existing tooling cards; RR-0732 "yes yes (RR-0693)"): (1) the whole phone suite at commit, RR-0704 item 5, operator, verbatim: "5. y"; (2) the Spec 135 short notes form and its test, RR-0704 item 4, verbatim: "4,. y", with the CLAUDE.md sentence of item 6, verbatim: "6. y". They were items 3 and 4 of task-493, which closed on commits A1 to A5 without them (RR-0727). Source: ~/Buildo-scratch/lanes-20261202/OPT-LANE-PHONE-RECORDS.md, RECORDS 5, from line 612. Their paths join the Files line at the plan stage; if the card passes its size stop with them, the plan says so before launch.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0744, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, operator, verbatim: "add the new tooling task to the current tooling card"; RR-0733, verbatim: "today new tooling shouldnt be a priority of be in the queue but go on a lter day tooling card"; RR-0725): (1) one item joins this card: the review tool saves seat and grounder reports itself. Today read-only seat and grounder sessions cannot write files, so the orchestrator copies each report in from its transcript by hand (twelve reports on 2026-12-04 for the plan reviews of tasks 142, 489 and 495) and assembles the Ruled, Seat and Plan lines by hand; the item is a command that takes a seat or grounder session's final text, saves it unchanged under docs/reports/reviews/task-N/, prints its Seat line, and checks every verdict line in the form the close check uses before the file is kept. Its paths join the Files line at the plan stage. (2) This card is held out of today's lane order (sorted last); it is planned on a later day on the operator's word.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0752 (2026-12-04, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator, verbatim: "Agreed update this task with the current tooling card. Why isnt the 3rd lane running"; RR-0544 (larger cards); RR-0733): one more item joins this card: task-414, re-run only the review chunks that changed (the narrowed round 2 the close check names as not built, scripts/hooks/check-lane-close.mjs:525). Why now: on task-489 a one-line comment fix after round 1 forced a whole-range round 2. The planner reads task-414 whole and carries its scope. This card stays out of today's lane order.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0753, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, operator, verbatim: "Now the tooling card is full and seems significant let's move it up in prioirty - these changes now seem significant - task 498"): this card moves up: it is planned now and launches by the McLane protocol when its plan review passes (the hold of RR-0733 no longer applies to this card). Sort order set ahead of the other waiting cards. Two practices the operator approved today are part of what the plan makes standing in the tools (RR-0751, verbatim: "yes to both"): the station suite runs before the output review; every grounder brief carries the current file form from the close check.

DATED NOTE 2026-12-04 (board record by the orchestrator; RR-0754, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, operator, verbatim: "can we add something to Task 498 to help with this"; RR-0685): one more item joins this card: next card ready. When a lane's card enters its output review, the next card of that lane should already be in plan review, so the launch is ready when the fold lands. Why: on 2026-12-04 the report lane sat idle after task-489 folded because task-500 had not been plan reviewed. The item is a tool check or board line that shows, per lane, the running card, its stage and whether the next card has a reviewed plan, and says so plainly when it does not; its shape and paths are set at the plan stage.

Dated note 2026-12-04 (M-246, prior text kept; RR-0762 · task-498 · Backlog; operator, verbatim: "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes")

Dated note 2026-12-04 (M-246, prior text kept; RR-0763 · task-498 · Backlog; operator, verbatim: "yess to all")
<!-- SECTION:NOTES:END -->
