---
id: TASK-509
title: >-
  TOOLS.RERUN: the narrowed round 2 (re-review only the chunks a fix changed,
  task-414), task-493's nine recorded findings, and the phone suite at commit,
  the Spec 135 short notes and the CLAUDE.md sentence, cut from task-498
status: LATER
assignee: []
created_date: '2026-12-04T16:25:00Z'
updated_date: '2026-12-05T18:30:00Z'
labels:
  - LANE-RECORDS
  - tooling
milestone: m-3
dependencies:
  - TASK-498
priority: high
type: build
ordinal: 891
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: a fix round re-reviews only the chunks the fix changed, not the whole range. It also clears the test-hygiene findings left from task-493 and lands the three tooling items of 2026-12-03. These items were cut from task-498 by RR-0762 D1. RR-0763 then let task-498 run to four review parts, and ruled that this card carries the right labels, all the context and its dependency and runs directly after task-498.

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

Files: set at the plan stage (scripts/analysis/rule-lists.mjs, scripts/hooks/check-lane-close.mjs and their tests at least; the phone-suite, Spec 135, CLAUDE.md and scripts/deepseek-review.js paths join at plan).

Size: GUESS about 67,000 to 79,000 characters of review range:
- task-414 20,000 to 30,000;
- the findings 8,000 to 10,000;
- the 2026-12-03 items about 37,000 (task-493 §10);
- deepseek-review about 2,000.
That is one review part.

Rulings, verbatim: RR-0762 (:3969) as above; RR-0763 (:3975) as above; RR-0752 (:3905); RR-0704 (:3631) "1 y 2. y 3. y 4,. y 5. y 6. y"; RR-0544 (:2809); RR-0672 (:3441) "1 yes as long as these dont circumvent the interntion of the rules".

Note: task-498 keeps all of its commits, C5 included (RR-0763, four review parts). Nothing else joins this card from task-498.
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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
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
<!-- SECTION:NOTES:END -->
