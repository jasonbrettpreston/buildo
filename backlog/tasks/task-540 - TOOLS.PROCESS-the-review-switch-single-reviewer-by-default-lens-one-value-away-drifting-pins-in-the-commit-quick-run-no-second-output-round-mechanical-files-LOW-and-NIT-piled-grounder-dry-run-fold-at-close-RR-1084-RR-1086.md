---
id: TASK-540
title: >-
  TOOLS.PROCESS - the review switch (single reviewer by default, lens one value
  away), drifting pins in the commit quick run, no second output round,
  mechanical files, LOW and NIT piled, grounder dry run, fold at close (RR-1084,
  RR-1086)
status: LATER
assignee: []
created_date: '2026-12-11T15:18:00Z'
updated_date: '2026-12-11T15:39:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies: []
priority: high
type: fix
project: McIncrement
ordinal: 211210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: the process review of 2026-12-11 measured tasks 525, 538 and 539. Task-525 had 13 station runs of about 13 min each (about 168 of 348 min), 5 of them failed. Four of those failures were REPORT_RENDERER_PIN (C-12) re-measures, because "the pin is not in the related run" (MEASURE-B-525-538-539-handback.txt:133-134, :162). The lens review of task-525 gave 61 findings, 12 confirmed, 11 LOW and 1 NIT, 0 at MED (GROUNDER-PROCESS-handback.txt IDEA 3 (ii)). Yardstick RR-1083.

What (today-state, then the change):
A. Today the quick run is `vitest related` on staged src/ and scripts/ files only (.husky/pre-commit-checks.sh:65-78). It cannot see text-reading pins (:54-56). The model for a fix is gate J2 (:50-60), which adds a whole suite when `scripts/lib/step|compute` is staged. REPORT_RENDERER_PIN lives at src/tests/surfaces/surface-conformance.logic.test.ts:42 and is judged in C-12 (:408). The report-colours shadow count (5 against 3) is in a file I did not locate. Change: name each drifting pin and count test and run it in the commit when a file it reads is staged, so drift fails at the commit.
B. Today roundSkip (scripts/hooks/check-lane-close.mjs:600-620, switch ROUND2.testOnlySkip :569) waives round 2 only when the fix touches test files only and STATION.pass follows. Change: no second output-review round for any fix; the grounder confirms the fix and the station runs. The close's round-2 expectation (:727) and the lane brief text (scripts/analysis/backlog-lane.mjs:159-160, "NO ROUND 2") follow.
C. Today scripts/hooks/check-task-files.mjs:68-73 refuses any staged path outside the Files line. Only the task file, docs/reports/reviews/<task>/ and docs/reports/lanes/ are always allowed (:68). The Files line also selects the rule-list row (launch), the review coverage set (check-lane-close.mjs:1119-1128), the fold window (backlog-fold.mjs:430, :478) and the plan hash (:768-771). Change: a mechanical file (a generated output whose writer's --check goes stale from the lane's own change, or a test that pins a Files-line file) joins the card's Files line with a logged dated note; real code, CSS, schema, contract and spec paths still stop. Where the writers are registered, and whether the close re-checks the plan hash for a running card, are NOT VERIFIED.
D. Today the exempt list (scripts/analysis/rule-lists.json:264) does not hold docs/reports/red-evidence/** or docs/reports/golden/**. Today each LOW or NIT finding needs a verdict line (GROUNDER_RULES, check-lane-close.mjs:79-96), or the outcome pile form with a 30-character reason (Spec 08 rule 6 note, task-399). Change: evidence records leave the output-review input (an exempt row, like the loop-records row at rule-lists.json:222-225); LOW and NIT are piled by default with a logged line in TRIAGE.md (outcomeErrors :254, lensKindOf :214); the grounder still rules MED and above and any LOW on real code (src/lib, src/app, mobile/src, migrations, scripts).
E. Today save-report (scripts/analysis/rule-lists.mjs:1329-1436, dispatch :1522) has no dry run, and `--outcomes` (check-lane-close.mjs outcomesCli, :1215-1262) reads a saved file. A read-only grounder cannot check its file before handing back. Change: `save-report --dry-run` runs every check and writes nothing; the brief (scripts/analysis/backlog-brief.mjs:160, :268) names it. A quote on a line a CONFIRMED fix moved needs reading at the reviewed head (NOT VERIFIED where the close reads it).
F. Today launchd com.maxbld.board-fold runs `backlog-fold.mjs --next` every 1200 s (~/Library/LaunchAgents/com.maxbld.board-fold.plist: StartInterval 1200, RunAtLoad false). `--next` is at backlog-fold.mjs:376-378 and :730. .husky holds no post-commit hook. Change: a close triggers `--next` at once, with the same refusals (Spec 137 7.4 text, line 218).
G. THE REVIEW SWITCH. Today the close demands out-<lens>-pN.txt lens files (check-lane-close.mjs:695-719, reviewErrors :113, :505), the expected lens list comes from rule-lists.mjs:285 (`out: [... 'code-review']`), the templates are .claude/review-templates/lens-*.md, and the grounder is read-only (08_agents.md:359; 137:211-212). The one-switch model is ROUND2 (:569) or PLAN_FOLD (:43). Change: one exported setting with two values, "single" (default: one separate full-access reviewer that finds and verifies each finding against the code, then the mechanical quote check) and "lens" (today's DeepSeek lens parts plus grounder). The close, --review-diff, the lane brief (backlog-lane.mjs:159-160) and backlog-brief.mjs accept the files of the form the switch names. A test covers each position.
H. Today the four hand-written gallery fixtures (src/tests/fixtures/report-page/gallery.web.json, gallery.mobile.json, gallery.admin.json, gallery.pdf.json) and props/page_gallery.mobile.json already hold 2099-01-01 (grep). The orchestrator's one-off fix (RR-1087) put it there. Nothing refuses a near-term expiry. The page hides a picture whose link expired by the real clock (ReportPage.tsx:364-370, :810 per GROUNDER-PUSHFAIL-handback.txt). Change: a logic test next to the golden checks (scripts/surfaces/report-checks.mjs, the grounder's ruling D, handback line 33) walks every report-page golden and refuses an `expires_at` earlier than a far-future floor (the grounder's example: year 2090). Other near-term literals (report-pictures.logic.test.ts, media-contract.logic.test.ts and others) are NOT VERIFIED.
I. Today the id check takes one lane. RR-1082 is built outside the repo: ~/Buildo-scratch/ids/check.mjs and check.test.mjs (both dated Dec 11 07:36; the diff against check.mjs.pre-RR-1082 shows `--lane` repeatable, each name required to be named by a fold merge). The repo line is Spec 08 section 11.8 MCINC-8 (docs/specs/00-architecture/08_agents.md:534), which says "node ~/Buildo-scratch/ids/check.mjs <worktree> before every push command". Change: add the several-lane form to MCINC-8 only. Spec 137:46 (the ledger row) stays a pointer to it, so no second copy of the rule text exists.

Ruling: each is the operator's verbatim text with its id, from MORNING-DECISIONS.md.
- RR-1083 (my message before: the process review is running, nothing asked): "If we can go 30% faster and sacrifice 5% of output quality (maybe by ehancing testing for FRont-end) that is worth it".
- RR-1084 (asked: "1. A, E and F: build these on a tooling card after the push? ... 2. B: drop the second output round? 3. C: let mechanical files join automatically? ... 4. D: narrow the output review? 5. Plan-stage tools and front-end tests: plan them as cards?"): "1-4 yes. Let's do one card for 5.  which is more valuable or can we done both on one card.  Teh test make sense to the report page but we need flexibility to continually update the report page if we make changes. Thoughts. Pushing". Ruled: A, E, F built on a tooling card; B, C, D approved as rule changes to be built and written into the protocol on a card.
- RR-1085 (asked: card 1 tooling, card 2 plan-stage tools): "CArd 1 tooling - let's run it first and then CArd 2 plan stage tools - let's run it second in the tooling lane".
- RR-1086 (asked: the route for the push fix; a single full-access reviewer to come as a proposal for Card 1): "Let's just turn off the reviw output and do the grounder approach but it should be easy to flip it back on." Ruled: the lens review is switched off and the single full-access reviewer takes its place behind a switch. The log's own Reading: "until it is built the close check still demands the lens files".
- RR-1091 (asked: "1. Widen task-126 as in row 3? 2. Go on Card 1 and task-126 planning now? 3. Run the dead-card sweep today?"): "Both tooling cards should have TASK numbers and lane lables.  Start Tooling TASK 1 and have Tooling TASK 2 Next.  start the fix widened TASK 126 - and then complete TASK 100. how long will each of TASK 163,496 and TASK 530 take?"
- RR-1082 (asked: the id check cannot pass for a board of five folded lanes; reply 1, 2 or 3): "option 1". The log's Reading: the yes covers the check change and its test, nothing else in the tooling.
- The H test was named in the log's QUESTION FOR THE OPERATOR of 2026-12-11 08:25 ("Prevention: a test that refuses any expiry earlier than a far-future floor in report page test data (to go on the tooling card)"). That is a question, not a ruling. RR-1087 routed the data fix only.
- Widening rulings: RR-0570 (MD:2945) is not a widening ruling (GROUNDER-PROCESS IDEA 1 (i)); RR-1084 item 3 is the operator's yes for C. RR-1054, RR-1059, RR-0710, RR-0688, RR-0690 and RR-0968 were NOT READ by me beyond the grounder's citations (RR-0968, MD:5114-5118, "expand the size first").

Order: runs first in the tooling lane (RR-1085); card 2 (plan-stage tools) depends on it. Spec 137 section 7.4 says the tools this card changes are shared by running lanes, so it lands only after they finish. Card 538 carried the same line. Files overlap with task-100 (Files: docs/reports/lanes/2026-12-09/mcdb100/, task-100 file line 72) and task-496 (Files: .cursor/MCBYLAWS-QUEUE.md, line 44): none. The Files of task-126 are NOT VERIFIED (it is widened and started at the same time, RR-1091), so the planner must compare. Do not touch the report page product files.

Files: scripts/analysis/mcbylaws-loop/loop-gate-context.mjs, src/tests/mcbylaws-loop-gate-context.logic.test.ts, .husky/pre-commit-checks.sh, scripts/hooks/pin-tests.mjs, docs/reports/generated/precommit-budget.json, src/tests/hooks-composition.infra.test.ts, src/tests/surfaces/report-page-expiry-floor.logic.test.ts, scripts/hooks/check-lane-close.mjs, scripts/analysis/rule-lists.mjs, scripts/analysis/backlog-brief.mjs, scripts/analysis/backlog-lane.mjs, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-brief.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, docs/specs/00-architecture/08_agents.md, docs/reports/generated/rule-lists-by-kind.md

(Planner to check: docs/reports/generated/rule-lists-by-kind.md is a generated output of rule-lists.json and may need to be listed; a new file under src/tests/backlog/ for the C join command is also possible.)

OUTSIDE THE REPO (orchestrator or operator step) (the drafter's text):
- ~/.claude/hooks/lane-guard.mjs: it may block lane commands. It blocked my own command text for a forbidden name. Whether the single-reviewer form, a join command (C) or an after-close fold trigger (F) needs a lane-guard edit is NOT VERIFIED. If it does, the orchestrator edits it after the repo work, with the operator's word (card 538 did the same, lane-guard.mjs.pre-538).
- ~/Library/LaunchAgents/com.maxbld.board-fold.plist (F): only if the trigger is done by the job. Operator loads or unloads it, per Spec 137:218 ("loaded by the operator").
- ~/Buildo-scratch/push-station/station.sh (F, A): the station may need to call the fold or the new pin run. Orchestrator, with the operator's word for a station edit (a .pre-538 backup exists).
- ~/Buildo-scratch/ids/check.mjs (I): already changed on 2026-12-11 07:36, with check.test.mjs, outside the repo. The planner checks its test passes before the card counts it. The orchestrator owns it.
- station.sh does not call check.mjs, and neither does backlog-fold.mjs (GROUNDER-PROCESS O3). Wiring it in is not named by RR-1082, so it is not on this card.

Open questions for the planner and what the drafter did not verify (Sonnet-Draft-Tools1, a read-only drafter; its text, not a ruling):
Size: I did not measure a diff. File weights: check-lane-close.mjs is 146 KB, rule-lists.mjs 139 KB, and its test file src/tests/backlog/check-lane-close.logic.test.ts 221 KB. Items B, C, D, G and E all edit those two and their tests. My estimate is that A to I are about one part of 80,000 characters of diff if built tightly. G alone could be most of a part, because it touches the close, the brief, the rule-lists expectation and the spec text. RR-0968 allows expanding first. If the planner's count passes two parts, move F (small, mostly outside the repo) and H (independent) to card 2 or a third card first, then E. I would not split B, C and D, which share check-lane-close.mjs.

NOT VERIFIED:
- Lane-guard changes needed (above).
- Which file holds the report-colours shadow count.
- Where the generated-output writers are registered.
- Whether the close re-checks the plan hash after a Files widening.
- Time saved by any item.
- Contents of RR-1054, RR-1059, RR-0710, RR-0688, RR-0690 beyond the card text.
- The other near-term date literals in src/tests, and mobile/__tests__/useParcelLookup.test.ts, which matched "2026-12-11T12:00:00" and which I did not read.
- Whether 2026-12-11 gallery fixtures in src/tests/fixtures/surfaces/ also hold expiries (I read only the report-page folder).

Questions for the planner:
- Is the single reviewer's file a new name beside GROUNDER.md, and how does the close tell the two forms apart?
- RR-1086's log Reading says the close still demands lens files until the switch is built, so the card's own close runs under lens form.
- Is C a lane command (the grounder's idea: `backlog-lane.mjs --join-path`) or a hook change?
- Does D need the operator's separate sentence for "no verdict read"? The grounder says RR-0385 allows piling but not skipping the read. RR-1084 "1-4 yes" covers D as asked.
- The fixture floor (H) can be a year-2090 string compare.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 (A) Staging a file a named drifting pin reads (a renderer file under the C-12 pin) makes the commit hook run that pin test; a test with a drifted pin refuses the commit. Proven red then green.
- [ ] #2 (B) A round-1 fix that touches non-test code, followed by a grounder confirmation and a passing STATION.pass, closes with no round 2. The close check refuses nothing for the missing round.
- [ ] #3 (C) A staged generated output whose writer --check is stale, or a test importing a Files-line file, joins the card's Files line with one dated note. A staged source, CSS, schema, contract or spec path is still refused by check-task-files.mjs. A test covers both.
- [ ] #4 (D) docs/reports/red-evidence/** is out of --review-diff output. A LOW or NIT lens finding on a non-code path is piled with a logged TRIAGE.md line and needs no verdict line. A LOW on src/lib, src/app, mobile/src, migrations or scripts still needs a grounder verdict.
- [ ] #5 (E) `save-report --dry-run` prints "would save" or the refusals of the real save, writes no file, and a test proves the refusals match the real run.
- [ ] #6 (F) A card close triggers one fold run without waiting for the launchd timer, with the same refusals; with the trigger off, the 1200 s job still works.
- [ ] #7 (G) A single exported setting has the values single and lens. With single, the close accepts a lane folder holding the single-reviewer file and the mechanical quote check, and does not demand lens files. With lens, it demands today's files. One test per position. The default is single.
- [ ] #8 (G, flip-back proof) Changing that one value in that one file, and nothing else, makes a lens-form lane close pass. A test commit shows the flip in both directions.
- [ ] #9 (H) A test fails when any `expires_at` in the report-page golden files is earlier than the floor. It is red when one fixture is set to 2026-12-11T12:00:00.000Z and green on the repo's data.
- [ ] #10 (I) The several-lane id-check form appears in 08_agents.md MCINC-8 once. 137_mcqueue.md:46 names it by pointer, not a copy. A text search finds one copy of the rule sentence.
- [ ] #11 Nothing is added that the card does not name (DoD form of task-538).
<!-- AC:END -->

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
# PLAN-540-v1: TOOLS.PROCESS. The review switch (single by default, lens one value away), drifting pins in the commit's quick run, no second output round, LOW and NIT piled, the grounder's dry run, the expiry floor, the several-lane id line, and the commit-mode merge exemption of the loop gate (RR-1084, RR-1086, RR-1082, RR-1095).

Board HEAD da97968a1ced4fd353f1e3625cde5e17fadb48c4. The brief named 9a806961b. `git diff --stat 9a806961b da97968a1` touches only two card files (task-163/530 records), so every code and spec line cited here is identical at both heads.

Type fix. Lane mctools540, label LANE-RECORDS, milestone m-3, priority high. Lane folder: docs/reports/lanes/<date>/mctools540/.

Moved off this card, stated at the top: C, F and the red-evidence exempt row of D go to a third tooling card (section 9).

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

### 0. Rules and rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md)

- **RR-1084** (:5882): "1-4 yes. Let's do one card for 5. ..."
  - Ruled: A, E and F are built on a tooling card. B, C and D are rule changes, built and written into the protocol.
- **RR-1085** (:5887): "CArd 1 tooling - let's run it first and then CArd 2 plan stage tools - let's run it second in the tooling lane".
- **RR-1086** (:5895): "Let's just turn off the reviw output and do the grounder approach but it should be easy to flip it back on."
  - Ruled: the lens output review is switched off and the single full-access reviewer takes its place, behind a switch.
  - The log's Reading: "until it is built the close check still demands the lens files".
  - So **this card's own close runs under the lens form**. The mechanism is in 3.G: the form is read at the launch commit, and this card's launch commit holds no switch.
- **RR-1082** (:5872): "option 1". The id check accepts several lane names, each named by a fold merge of the range.
- **RR-1095** (:5945): "1." The commit-check fix joins task-540, and the closes of task-496 and task-100 are held until it lands. Its Ruled line: "no exception, no hand step".
- **RR-1083** (:5877) is the yardstick, not an approval.
- **RR-0359** (MD:1687, "Operator FORBIDS folding before the grounder has ruled"): "That's ridiculous to fold before the grounder review ...".
- **RR-0385** (MD:1916; Spec 08 §7 rule 6 note, 08_agents.md:365): LOW and NIT are recorded, and pile is for LOW and NIT only.
- **RR-0511** (MD:2654): the test-only skip.
- **RR-0690 decision 9** (MD, RR-0690): "phone tests at commit as its own card with a ruling to re-pin the commit-time cap".
- **Size rules**:
  - Spec 137 §7.1 (137_mcqueue.md:209): "about 80,000 characters of diff per part, two parts at most".
  - RR-0688 item 3, RR-0691 ("appropiratly size the tasks on the baord themselves").
  - RR-0968 ("expanding the size first ... add the card as a lat resort"), asked for task-528. For this card it is a precedent, not a ruling.
- **RR-1056**: "we are not chaning how the code runs to pass this test". No product file changes on this card, and the report page is untouched.

### 1. Size (per item; GUESS, characters of review diff, -U3 with DIFF_ARGS)

Basis: task-538's fold diff over scripts, src, .husky and specs was 141,000 characters in two parts. Its 137 appends alone cost 15,657, because long lines are diffed whole with their context lines.

| Item | Estimate |
| --- | --- |
| J | 9,000 |
| A | 25,000 (pin-tests.mjs 7k, list 2.5k, hooks-composition 7k, re-measured budget json 8k) |
| H | 3,500 |
| B | 22,000 (backlog-lane.mjs:159 is 4,321 characters, so its edit costs about 10k) |
| D (pile half) | 10,000 |
| E | 12,000 |
| G | 60,000 |
| Spec 08 note and MCINC-8 (I) | 13,000 |
| **Kept, total** | **about 155,000**: two parts of about 78,000 |
| C | 25,000 |
| F | 14,000 (a new post-commit hook, install-hooks and H6 pins) |
| D exempt | 15,000 |

**Reasons for what moved:**
- With all items the total is about 210,000.
- D's exempt row changes one of the four close-check keys (check-lane-close.mjs:1059). That forces the task-516 board-copy step before this card's close, and the step may run only while no lane is between its review inputs and its close.
- task-496 and task-100 are held in their close windows waiting for J (RR-1095). Keeping the exempt row here would therefore make the board copy wait on lanes that wait on this card.

**Stop rule:**
- After the last work commit the lane runs `node scripts/hooks/check-lane-close.mjs --review-diff task-540 | wc -c` and records the number in NEXT.md.
- Over 180,000: the lane stops, and the orchestrator decides the parts under RR-0710 (bound per round, ceiling 200,000, RR-0716) or brings a cut.

### 2. Running lanes and the landing rule (Spec 137 §7.4, :218)

**Live lanes:**
- task-100 (mcdb100), Files `docs/reports/lanes/2026-12-09/mcdb100/`.
- task-496 (mcdb496), Files `.cursor/MCBYLAWS-QUEUE.md`.
- Neither covers a path this card changes. task-126 (LATER) lists mobile/src/hooks/useParcelLookup.ts, which A only names in a table and does not change.
- This card changes none of base_ref, finished_statuses, protected_paths or exempt. So R5 refuses its fold only for a window lane whose covered paths it touches, which today is none.

**After the fold, every running lane:**
- merges the named fold commit, not the tip, before its next station run or its close: `git merge --no-ff --no-commit <fold sha>`, then `git commit` with `Task: task-N` and its McBylaws-Task and McFrontend-Task ids (7.4, backlog-fold.mjs:208-212);
- keeps the review form of its launch (lens), because the form is read at its own launch commit (3.G).

**mcdb496** has an unfinished merge of 3801978dc, which runs the old loop arm:
- It ends that merge first with `git merge --abort`. The protocol status of this command is NOT VERIFIED; lane-guard.mjs:157-182 does not match it, per GROUNDER-MERGE-496.
- Then it merges the fold commit. During `--no-commit` the worktree holds the merged loop-gate-context.mjs, so the hook's `gate.mjs --staged` loads the fixed arm.
- mcdb100 does the same when it merges.

**Card 2 (task-541)** launches after this card folds, so it closes under the single form.

### 3. What changes, item by item (functions and lines at da97968a1)

**J. The loop gate's commit-mode merge exemption** (RR-1095)

Today:
- `buildContext` commit mode sets base 'HEAD' and nameStatus = the staged diff (loop-gate-context.mjs:441-448).
- `changedBound` (:554-556) applies `preregCommittedAlone` only when not in commit mode: `.filter((p) => commit || !preregCommittedAlone(...))`. The doc comment of that function says "Push and CI only" (:395-398).
- `singleMergeHead` (:237-252) is used only by `joinArgsFor` (:254-275).
- Result: a lane's commit of a board merge that stages a new loop record (rounds 93 to 95) beside preregs committed alone fails `input_not_bound` (~/Buildo-scratch/lanes-20261207/mcdb496/commit-merge.out lines 1-4: MF-125-1, MF-130-1, MF-133-1, MF-135-1).

Change, in `changedBound` only:
- In commit mode with `mh = singleMergeHead(git, root)` not null, a path is dropped when both hold:
  - `preregCommittedAlone(git, root, 'HEAD', mh, nameStatus, classify, p)`;
  - its index blob equals its MERGE_HEAD blob (`git.blobIdsAt(root, ':index', [p])` against `blobIdsAt(root, mh, [p])`, the rule `joinArgsFor` already uses at :266-269).
- Kept unchanged:
  - a commit with no MERGE_HEAD, or with several heads, keeps today's rule (every changed prereg binds);
  - push and CI are unchanged;
  - the doc comment at :395-398 becomes "Push and CI, and a commit of a merge in progress with one merge head (task-540, RR-1095)".
- The rule is named in words in messages (trap 3: no R-XX token).

Verified for the open point:
- 53100562c (MF-133) adds `docs/reports/panels/MF-133.json`, `docs/reports/reviews/task-510/context-r2.md`, the card and the prereg.
- `makeClassifier(loadLayer23('.'))` gives null for the first three and 'oracle' for the prereg. So `preregOnly` (loop-oracle.mjs:144-147) accepts it.
- ced3eeaa9, a92783f26 and 734141ffc add only the panel record, the card and the prereg.

Readers found by grep: preregCommittedAlone, changedBound and input_not_bound are read by:
- the context tests (MB-79 (m) T-m1 to T-m8 at :1242, MB-79 (p) at :1378);
- mcbylaws-loop-gate-tip (:680, push mode), mcbylaws-loop-door-range (:264), mcbylaws-loop-door-context, mcbylaws-loop-gate-eval, mcbylaws-loop-record, mcbylaws-loop-gate and golden-fingerprint.

Only the context test file is edited. T-m6 (commit mode, prereg staged alone, :1328) has no MERGE_HEAD, so it is unchanged.

**A. Drifting pins in the commit's quick run**

Today:
- The quick run is `vitest related` on staged src/scripts sources only (.husky/pre-commit-checks.sh:49 and :61-79).
- J2 (:50-60) is the model: a staged-path trigger adds a whole suite.
- Text-reading pins are invisible to that run.

Drifted pins, each with its evidence (push-station fail files, MEASURE-A §6, MEASURE-B §6):
- **src/tests/surfaces/surface-conformance.logic.test.ts**
  - Pin: REPORT_RENDERER_PIN (C-12, :82-91).
  - Station fails: 374ffb51e, af48c0236, 0a89ba5ef, 96476e9fc (task-525) and a05379050 (task-520).
  - Fixes: 2790c1761, 26e0d5cad, 87ba5056d, 0dc56e41c and 7aebec780.
  - It reads src/components/report/*.tsx by text.
- **src/tests/surfaces/report-colours.logic.test.ts**
  - The shadow count "expected 5 to be 3" at 374ffb51e: this is the file the drafter did not locate.
  - It reads src/app/globals.css, mobile/tailwind.config.js, mobile/src/constants/reportPage.ts and src/components/report/ReportPage.tsx (:12-14, :50-128).
- **src/tests/surfaces/surface-validate.logic.test.ts**
  - The S-sbind string count 683 to 710: fail 81c1b848f, fixes e3aadd231 and 29b5ba5cb.
  - It reads scripts/surfaces/**, src/tests/fixtures/surfaces/** and src/lib/surfaces/generated/**.
- **src/tests/surfaces/report-no-maths.logic.test.ts**
  - Fail 0c7018f35 (MAX_BLUEPRINTS in core.ts).
  - It reads src/lib/surfaces/report/, src/components/report/, src/app/admin/report-preview/, src/lib/surfaces/report-images/ and scripts/surfaces/_schema/bindings.json (:28, :97).
- **src/tests/fix-tune.logic.test.ts and src/tests/surfaces/search-reports-left.logic.test.ts**
  - The cite-line pin on mobile/src/hooks/useParcelLookup.ts: fail 2e0dc9798, fix 0d2eb3b4a.
  - They also read the F01 surface and F02 contract descriptors and mobile/src/generated/surfaces/.
- **src/tests/surfaces/contract-binding.logic.test.ts and render-smoke.logic.test.ts**
  - Fail 165754ba6 (orphan content keys, field order).
  - They read scripts/surfaces/_schema/, src/tests/fixtures/surfaces/admin_media/, scripts/surfaces/parcel_admin/, src/lib/media/ and the 135 register.

Left out:
- **mcfront-proof.infra.test.ts**: 41.2 s alone in station run 3801978dc, with nested runs. Its 0c7018f35 failure co-occurred with report-no-maths, which is in the table.
- **The phone (jest) pins**: reportScreens.golden REPORT_COLOURS 40 to 43 (0794f0c91), the props goldens (fa0de2c81) and reportPage.behaviour (51312e667). These are RR-0690 decision 9's own card.
- **reno-best-fit.property** (58715c9e3): float noise, not a pin.

Change:
- **New `scripts/hooks/pin-tests.mjs`**: it exports `PIN_TESTS`, a closed table of `{ test, reads: [path prefix or exact path], why: '<fail sha and pin>' }` (the entries above, plus H's test keyed on `src/tests/fixtures/report-page/`).
  - `pinTestsFor(paths)` is pure, returns the existing test files whose reads match a path, sorted and unique, and refuses a table test file that does not exist.
  - The CLI reads paths on stdin and prints the tests.
- **The list** gains, after the STAGED_LIB line (:50) and before the J2 `if`, inside the untimed tail (`hookStages` stops at `RELATED_FILES=`, precommit-budget.mjs:56-66):
  ```
  PIN_TESTS="$(git diff --cached --name-only --diff-filter=ACMRD | node scripts/hooks/pin-tests.mjs)" && \
  if [ -n "$PIN_TESTS" ]; then echo "pre-commit: staged paths a text-reading pin reads: running $PIN_TESTS"; printf '%s\n' "$PIN_TESTS" | tr '\n' '\0' | VITEST_MIN_FORKS=4 VITEST_MAX_FORKS=4 xargs -0 npx <the web test runner> --run || exit 1; fi && \
  ```
  - Written with `--run` after the paths, never as "<runner> run". This keeps `invokesFullSuite` (hooks-composition:53-56) false.

Time:
- From station run 3801978dc (8-fork full suite, per-file):
  - surface-conformance 4.6 s, surface-validate 27.7 s, contract-binding 0.86 s, render-smoke 0.45 s, report-no-maths 0.34 s;
  - report-colours, fix-tune and search-reports-left under 0.03 s each.
- Bound per commit:
  - 0 s when no listed path is staged;
  - about 5 s plus runner start for a renderer-only commit;
  - at most about 40 s for a commit staging scripts/surfaces/** (surface-validate dominates).
- The budget check (#52, precommit-budget --check) times only the file-only stages, and the new lines are in the untimed tail. But hook_sha256 covers the list text, so the lane re-measures `precommit-budget.mjs --measure`:
  - warm, never the first run in a worktree, with an empty index;
  - the evidence goes in the same commit as the list edit;
  - if registry_s is above 37.5 or docs_only_s above 25.3, the lane stops. It never raises them (RR-1074 item 1).

**H. The expiry floor**

Today all 50 `expires_at` in src/tests/fixtures/report-page/ (the four gallery fixtures plus props/page_gallery.mobile.json) read 2099-01-01T00:00:00.000Z (grep). The page hides an expired picture by the real clock (ReportPage.tsx:364-370, :810, per GROUNDER-PUSHFAIL ruling A).

New src/tests/surfaces/report-page-expiry-floor.logic.test.ts:
- It carries a SPEC LINK header.
- It walks every *.json under src/tests/fixtures/report-page/ (props included).
- It collects every `expires_at` string at any depth and refuses one that sorts before `2090-01-01T00:00:00.000Z` (ruling D's example floor), naming file and value.
- An in-memory plant of one value set to 2026-12-11T12:00:00.000Z is red, and the repo data is green.
- It is keyed in PIN_TESTS, so a staged fixture runs it at commit.

**B. No second output round** (RR-1084 B)

Today `roundSkip` (check-lane-close.mjs:607-618, switch `ROUND2 = { testOnlySkip: true }` :569) skips round 2 only for a test-only fix with STATION.pass. A non-test fix gets "needs the whole-range round 2 at HEAD" (:730).

Change:
- `ROUND2 = { testOnlySkip: true, confirmedFixSkip: true }`. False on the new key restores today's demand.
- With confirmedFixSkip, a fix after R that touches non-test covered paths stands when three things hold:
  - (a) STATION.pass passes the same `stationProblem` (:591-604).
  - (b) The lane folder holds the latest `FIX-CHECK.md` (numbered successors as FOLD-CHECK, rule-lists.mjs:992 `STEM_OF` gains FIX-CHECK). Its headers are `Grounder: <name>` (separate: the `clash` rules of `grounderErrors` :440-446) and `Lane: <lane>`, and it has one line per fixed id: `Fixed: <id> <sha> <path>:<line> "<quote 20+>"`.
  - (c) The new exported `fixCheckErrors` passes:
    - each id is a CONFIRMED or CONFLICT verdict whose last TRIAGE line is `fixed:<sha>` for the same commit;
    - the quote sits on path:line at HEAD under cite rules (2) to (8);
    - `facts.touches(sha, path)` holds;
    - every non-test covered path changed after R is touched by some confirmed sha, so nothing unreviewed rides in after R.
- The test-only route is unchanged.
- The text at :730 names FIX-CHECK.md instead of round 2.
- backlog-lane.mjs:159 ("NO ROUND 2 ...") is rewritten to the same rule.
- save-report accepts `FIX-CHECK[-n].md` (kind 'fixcheck', lane dir, `--root` required as for GROUNDER.md).
- `backlog-brief --grounder out` prints the FIX-CHECK form.

**D (kept half). LOW and NIT piled by default** (RR-1084 D)

"Real code" is a path under the Spec 137 §7.1 code roots `^(src|scripts|mobile|migrations)/` that is not under `TEST_ROOT` (rule-lists.mjs:276).

Lens form:
- A lens finding whose `lensKindOf(line).sev` (:214) is LOW or NIT, and whose cited `<file:line>` (the first `path:line` token of the line, lens-code-review.md:61-62) is outside real code, needs no verdict line.
- `grounderErrors` (:437) skips it when it has no verdict.
- An unparsable path is not pileable (fail closed).

Both forms:
- Such an id needs, in TRIAGE.md, the pile line `<id> pile:"default LOW or NIT pile outside real code (RR-1084 D)"` (47 characters, so the existing pile form already passes).
- `outcomeErrors` (:254) adds these ids to the ones it checks.
- `--outcomes` (`outcomesCli` :1221) prints the owed lines for the lane to append.
- A grounder may still rule one, and then today's rules apply.
- MED and above, and any LOW or NIT on real code, still need a verdict.

**E. The grounder's dry run**

- `save-report ... --dry-run` (`saveReport` rule-lists.mjs:1329) runs every check unchanged and returns just before the write at :1425. It prints `save-report: would save <dir>/<name>` and the same `say` lines, exit 0, or the same refusals with exit 3.
- The usage text names the flag.
- `backlog-brief --grounder` (lines :259-279) and `--reviewer` print the dry-run command before the save command.
- Quote at the reviewed head: in `grounderErrors`, a quote not found at the index or HEAD is read again at `<sha>^:<path>` when the id's last TRIAGE line is `fixed:<sha>`. The close, `--outcomes` and save-report pass a `readFixed(id)`. This fixes the moved-quote refusals of 525 (p10#5, p11#1) and 539 (p2#3).

**G. The review switch** (RR-1086)

The setting:
- One exported line in check-lane-close.mjs, beside ROUND2: `export const REVIEW_FORM = 'single'; // 'single' | 'lens'`.
- `reviewFormOf(text)` reads it from a file text.
- `reviewFormAt(ls, show)` mirrors `validationRequiredFor` (:576-581):
  - a failed ls-tree or show refuses (fail closed);
  - an empty listing, or a copy with no export, is 'lens' (older boards; the task-438 precedent).

Who reads it:
- **The close** reads the form at the lane's launch commit L (`git show L:scripts/hooks/check-lane-close.mjs`).
- **backlog-lane.mjs** reads it at the board HEAD it launches from, the same tree L holds.
- **save-report, `--outcomes` and `backlog-brief --reviewer`** read it at L, which they already compute (rule-lists.mjs save-report Validation block; outcomesCli :1232-1239).

Consequences:
- A lane keeps the form it launched with.
- The flip is that one value on the board, which only later launches take.
- This card, launched before the line exists, closes under lens.

"single" form (default):
- No out-*.txt is demanded. The `for (const lens of set.out)` loop (:723) is skipped.
- The lane saves the review diff as `<lane dir>/in-out-single.txt` before the reviewer starts. `laneStage` (backlog-fold.mjs) already reads `^(in-)?out-.+\.txt$` as "output review", so the fold window opens unchanged. `isLensOutput` does not match `in-`.
- One separate reviewer, who is also the output grounder of record, writes GROUNDER.md through save-report:
  - Headers: `Grounder: <name>`, `Lane: <lane>`, `Form: single`, `Reviewed: <40-hex commit>`, `Findings: <n>`, `Dropped after verifying: <m>`.
  - Then one line per verified finding in VERDICT_FORM, with ids `review#1..n` and the severity as the first word of the reason (rule 9).
  - Then the `## Validation` section (VALIDATION_LABELS).
- The close checks:
  - the header form;
  - that `Form:` equals the form at L (a mismatch refuses, both ways);
  - that `Reviewed` is in L..HEAD;
  - that the ids are exactly review#1..n;
  - the mechanical quote check, which is `grounderErrors` rules (1) to (8) on its own lines with lensFiles [];
  - that every covered path changed after `Reviewed` is test-only with STATION.pass, or confirmed by FIX-CHECK (B), the same `roundSkip` path with R = Reviewed;
  - the outcomes as today, plus D.
- save-report skips the "no lens output" refusal (:1398) only when the form at L is single.
- `backlog-brief.mjs --reviewer --task task-N --lane <name>` (a new mode beside `grounderBrief`, :232) prints the reviewer prompt from the close's exports:
  - the range command `node scripts/hooks/check-lane-close.mjs --review-diff task-N` and the HEAD sha to put in `Reviewed:`;
  - the context file and the card's acceptance criteria;
  - the blindness rule from REPLAY-538: no read of docs/reports/lanes/, docs/reports/reviews/, ~/Buildo-scratch, card notes or later commits;
  - read-only, with no tests or suites;
  - "report only what you verified against the code";
  - the headers, VERDICT_FORM, GROUNDER_RULES_TEXT, the Validation labels, the outcome forms and the save-report dry-run and save commands.
  - It refuses (exit 3) when the form at L is lens.
- The lane brief: `lensLine` (backlog-lane.mjs:144) under single returns a single-form line.
  - The line keeps the marker "Compliance lens, ONCE PER RULE LIST ... none for this task" that the --spec merge reads (:207).
  - It names the reviewer command, in-out-single.txt and FIX-CHECK.
  - The lens text (:155-163) is used unchanged under lens.

"lens" form: today's files, rules and lane brief, unchanged.

How the close tells them apart: by the value at L, with the GROUNDER.md `Form:` header required to agree.

Flip-back:
- One line, `REVIEW_FORM`, in one file.
- The flip is a one-line board commit of a carded change. The file is a protected path, so the commit carries a card's Task trailer and the ruling.

**I. The several-lane id line** (RR-1082)

- Spec 08 §11.8 MCINC-8 (08_agents.md:534, 459 characters) gets an in-place append (text in section 5).
- 137:46 already points to MCINC-8.
- Outside the repo, check.mjs and check.test.mjs are dated Dec 11 07:36. They take `--lane` repeated, and any name no fold merge of the range names dies with exit 2 (check.mjs:38-46, :70-75).
- Both board runs printed `IDS OK: 6 id(s)` (lanes-20261211/ids-check-3801978dc.out:8 and ids-check-dd972f977.out:8).

### 4. Tests written first (each red by a refused commit attempt that stages only the tests, saved as red-<n>.out; then green)

**J** (src/tests/mcbylaws-loop-gate-context.logic.test.ts, new describe "task-540 J"). The helpers are seedLane, mergeLane, commitAlone and landRound (:1378-1396).
- J1: a merge in progress (one MERGE_HEAD) brings a board-side prereg committed alone plus a new loop record that does not list it. The commit-mode ctx has no `input_not_bound:<prereg>`. Red today.
- J2: the same, with the prereg's index blob changed in the resolution: stays bound.
- J3: no MERGE_HEAD, the prereg staged beside a new record: stays bound (today's rule).
- J4: the board-side prereg added beside code: stays bound.
- J5: two merge heads: stays bound.

**A, H** (hooks-composition.infra.test.ts, new describe "task-540 A"; the new expiry test):
- PT1: `pinTestsFor(['src/components/report/ReportPage.tsx'])` holds surface-conformance and report-colours; `['src/app/globals.css']` gives report-colours; `['src/tests/fixtures/report-page/gallery.web.json']` gives the expiry test; `['docs/x.md']` gives [].
- PT2: every table test file exists, and every entry has a `why`.
- PT3: the list's code holds the PIN_TESTS line once, after `STAGED_LIB=`, with forks 4/4 and `--run`. A tampered list without it is caught.
- Re-pin: `preCommitCaps.length` 2 to 3 (hooks-composition:108). That is the only count this change moves (trap 1, trap 7).
- EF1: the expiry floor, green on data and red on the in-memory plant.

**B, D, E** (check-lane-close.logic.test.ts, backlog-lane.logic.test.ts, backlog-brief.logic.test.ts):
- B1: a non-test fix after R with STATION.pass and a valid FIX-CHECK.md closes. Red today.
- B2: the same with no FIX-CHECK, with a Fixed line whose quote is not on its line, with a fix path no confirmed sha touches, or with the grounder equal to the lane: each is refused.
- B3: `ROUND2.confirmedFixSkip` false refuses as today.
- Re-pin T2 and the T3 "product code" case (:1631-1638, :1640-1645). Each now needs a FIX-CHECK to stand, and without one the refusal names FIX-CHECK.md.
- Re-pin backlog-lane T7 (:370-376) to the new round sentence.
- D1: a lens LOW on src/tests with no verdict and the default pile line closes. Without the line it is refused, and `--outcomes` prints the line.
- D2: a lens LOW on scripts/ with no verdict is refused, as is a MED on docs/.
- E1: save-report `--dry-run` on a bad file prints exactly the refusals of the real run, and on a good file prints "would save". Both leave the folder byte-identical (in the task-498 C2 describe, backlog-lane:1409).
- E2: a fixed id whose quoted line the fix moved passes through the `<sha>^` read. An unfixed id with a moved quote is still refused.
- E3: `--grounder out` prints the dry-run command and the FIX-CHECK form.

**G** (check-lane-close scenario helper: `o.formMarker` writes `export const REVIEW_FORM = '<v>';` into the L stub, as `o.valMarker` does at :125; the lane fixture board plants the same file):
- G1: L 'single' with a single-form GROUNDER.md, in-out-single.txt and no out-*.txt closes. Red today.
- G2: L 'single' with only lens files is refused, naming the single form. L 'lens' (or no marker) with the single file is refused, naming out-code-review.txt.
- G3: in a single file, a review id gap, a quote off its line, a `Reviewed` outside L..HEAD, `Form:` disagreeing with L, or a grounder equal to the lane: each is refused.
- G4: a code change after `Reviewed` with no FIX-CHECK is refused; with one, it closes.
- G5: `backlog-brief --reviewer` prints the headers, the range command, the blindness rule and the save commands, writes nothing, and exits 3 under lens.
- G6: the lane brief under a single board names the reviewer command and keeps the compliance marker. Under a board with no export, the lens text is unchanged. The existing lensBrief cases stay green because the fixture board holds no check file (NOT VERIFIED; checked at B0).
- FB (flip-back proof, AC#8):
  - the real file holds exactly one `export const REVIEW_FORM = '(single|lens)';` line, valued single;
  - replacing that one value in memory makes `reviewFormOf` return 'lens' with no other byte changed;
  - G1 and G2 together show each value closing its own form and refusing the other.

### 5. Spec text: the one place each rule is written

**Spec 08**, one new line after 08_agents.md:375 (the end of §7, before the blank line :376), so lines from :376 on move by one (section 8). Text:

"   Dated note D (M-246, prior text kept; task-540, lane mctools540; operator, verbatim, RR-1084 "1-4 yes", RR-1086 "Let's just turn off the reviw output and do the grounder approach but it should be easy to flip it back on."):
(G, amends rule 4 for the output review of a build or fix task) the output review takes the form `REVIEW_FORM` in scripts/hooks/check-lane-close.mjs names at the lane's launch commit (absent: lens). With single, one separate full-access reviewer, launched with `backlog-brief.mjs --reviewer`, verifies each finding against the code and is the output grounder of record (GROUNDER.md, `Form: single`, `Reviewed: <sha>`, one verdict line per verified finding), and the close runs the quote check on its lines. With lens, the lens set and its separate grounder are as above. The flip is that one value; a lane keeps the form it launched with.
(B, amends the round-2 sentence of the task-437 note under rule 6) there is no second output round: a fix after the reviewed commit stands with a STATION.pass of the fix and a FIX-CHECK.md in which a separate grounder confirms each fixed finding on the fixed line; ROUND2.confirmedFixSkip false restores round 2.
(D, beside the task-399 note) a LOW or NIT finding whose cited path is outside real code (the 137 §7.1 code roots minus the test roots) is piled by default: it needs no verdict line, and TRIAGE.md carries its default pile line, which `--outcomes` prints."

**MCINC-8 (I)**, an append at the end of the :534 line (after the move, :535):

" Dated note D (task-540; RR-1082, operator, verbatim: "option 1"): a board carrying several folded lanes is checked in one run with `--lane <name>` once per lane, each named by a fold merge of the checked range; a name no fold merge names makes the check refuse to decide (exit 2)."

D is the lane's commit date. No 137 text: A, E and F need no rule change (RR-1084 item 1), and J is a gate fix within its rule's intention, with the code comment updated (decision 10).

### 6. Commits (through the real hooks; every one carries `Task: task-540`; messages name rules in words, trap 3)

**B0**, before any code, read-only:
1. Re-read every cite at the lane base.
2. For each of the four preregs run `git -C ~/Buildo-wt-mcdb496 rev-list --no-merges --full-history HEAD..3801978dc -- <prereg>`. Each must show exactly one commit; otherwise stop.
3. Confirm the lane test fixture board holds no scripts/hooks/check-lane-close.mjs.
4. Grep the lens-line pins (backlog-lane.logic.test.ts:338-559, :1148) and every test that names roundSkip, ROUND2, save-report usage or STEM names (trap 7). Write the found list into NEXT.md.

**Commit 1 (J)**
- Stages: loop-gate-context.mjs, its context test and the card.
- Red: red-J.out (J1 refused).
- Subject: `fix(137_mcqueue): the commit-time loop gate applies the push-time exemption for a pre-registration committed alone to a lane's commit of a one-head board merge (RR-1095)`.
- Trailer: `Operator-Ruling: RR-1095 (MD:2026-12-11:5945, "1.")`.

**Commit 2 (A, H)**
- Stages: .husky/pre-commit-checks.sh, scripts/hooks/pin-tests.mjs, docs/reports/generated/precommit-budget.json (re-measured), hooks-composition.infra.test.ts, report-page-expiry-floor.logic.test.ts and the card.
- Red: red-A1.out, from staging the two tests alone.
- After the commit, red-A2.out, the hook-level proof of AC#1 and AC#9:
  1. The lane copies gallery.web.json aside.
  2. It sets one `expires_at` to 2026-12-11T12:00:00.000Z, stages it and attempts a commit. The refusal must print the pin-route line and name report-page-expiry-floor. If any earlier check refuses first, stop.
  3. It copies the original bytes back and stages the file again (index equals HEAD).
- Subject: `fix(137_mcqueue): the commit runs every drifting pin test whose read file is staged, and refuses a report-page test expiry before 2090 (RR-1084)`.

**Commit 3 (B, D pile, E)**
- Stages: check-lane-close.mjs, rule-lists.mjs, backlog-brief.mjs, backlog-lane.mjs, the three backlog tests and the card.
- Red: red-3.out.

**Commit 4 (G)**
- Stages: the same five code files, the three backlog tests and the card.
- Red: red-4.out.

**Commit 5 (docs)**
- Stages: 08_agents.md, plus rule-lists-by-kind.md if `page --check` moves (regenerated by `rule-lists.mjs page --write`, nothing else edited).
- Body: `Spec-diff:` names the two notes.

**Then:**
1. The station suite on commit 5 (practice 4).
2. The size measure (section 1).
3. The output review in the lens form (RR-1086 Reading), with a separate grounder.
4. Fixes under the new B route: no round 2, FIX-CHECK.md.
5. The two-commit close.
6. The fold: the launchd timer or `backlog-fold.mjs --lane mctools540`.

### 7. Stop rules

- B0 finds a prereg with zero or two add commits.
- The re-measure exceeds 37.5 or 25.3.
- red-A2 is refused by a check other than the pin route.
- Any generator `--check` goes stale for a path not on the Files line. C is not built yet, so the lane asks for a grounder as today.
- Any test outside the B0 list turns red.
- The review diff is over 180,000 characters.
- `backlog-lane.mjs --dry-run` on a single-form fixture loses the compliance marker.

### 8. Outside the repo (orchestrator or operator steps, not lane work)

- **lane-guard A2:** whether it accepts an Agent prompt printed by `backlog-brief --reviewer` like one printed by `--grounder` is NOT VERIFIED. If it refuses, the orchestrator edits ~/.claude/hooks/lane-guard.mjs after the fold, with the operator's word (the task-538 form).
- **The id check:** ~/Buildo-scratch/ids/check.mjs and its test are already changed. The orchestrator owns running check.test.mjs (I ran no test).
- **After the fold:** the orchestrator sends task-496 and task-100 the named fold commit and the section 2 steps, then lets their closes proceed (RR-1095).

### 9. Not built on this card (carried)

**Third tooling card**, created by the orchestrator to run after task-541 in the tooling lane, holding:
- **C** (RR-1084 item 3), the mechanical join. Notes for its planner:
  - Writers are registered in two places: `generatedSet` (backlog-fold.mjs:104-139) and gate J's `GENERATED_DOCS` (gates/generated-docs.mjs:38).
  - The close reads launch plus current Files (:1133-1135).
  - The fold reads Files at L, tip, disk and head (:470-475).
- **F** (RR-1084 item 1). Suggested shape: a `.husky/post-commit` hook that spawns the board's `backlog-fold.mjs --next` when a non-merge lane commit moves its own task to a finished status. This is not on the board branch, behind a switch. The new hook name joins install-hooks.mjs:17 and hooks-composition H6 :453; launchd stays the fallback.
- **The red-evidence exempt row of D**, with its proving-check comment, the rule-lists-table count 18 to 19 (:206), and the task-516 board-copy step.

**Elsewhere:**
- **The phone (jest) pins at commit:** RR-0690 decision 9's own card.
- **mcfront-proof in the pin route.**
- **report-page-capture `--check` calling the floor:** ruling D's writer hook. A writer file is not touched here.
- **A 124a dated note on the prereg rule.**
- **Narrowed round 2:** task-509.
- **The other near-term date literals in src/tests:** NOT VERIFIED, as in the card.

### 10. Acceptance (the card's AC, re-pointed; the orchestrator rewrites AC#3, AC#6 and the D part of AC#4 to the moved card)

- AC#1, AC#9: red-A1, red-A2, PT1-PT3, EF1.
- AC#2: B1-B3.
- AC#4 (pile half): D1, D2.
- AC#5: E1.
- AC#7: G1-G6.
- AC#8: FB with G1 and G2.
- AC#10: the MCINC-8 append, with 137:46 unchanged.
- AC#11: nothing beyond sections 3 and 5.
- New AC (J): a lane's commit of a one-head board merge that stages a new loop record and a prereg committed alone, in no record, passes the loop arm. An ordinary commit keeps today's rule (J1-J5).

### Known traps
1: applies, section 4: the one count this change moves, the pre-commit fork-cap count 2 to 3 (hooks-composition:108), is moved by commit 2 only and re-pinned there; no other commit of this card moves it
2: applies, section 2 of the hand-back and commits 2 and 5: precommit-budget.json (precommit-budget.mjs --measure) and rule-lists-by-kind.md (rule-lists.mjs page --write) are on the Files line with their generators
3: applies, section 6: subjects and bodies name the prereg rule, the budget rule and the review rules in words; no M-n, LC-n, R-XX, INV-n or BOOT-1 token
4: applies, header and section 3: every cite re-read at da97968a1 (code and spec identical to 9a806961b); no cite into .cursor/MCBYLAWS-QUEUE.md (task-496) or task-126's files by line
5: not applicable, no page-table key is added or removed and no response fixture, page golden or landing sample changes on this card
6: not applicable, the new files are a test under src/tests and a hook script under scripts/hooks, neither under a chk3 component glob
7: applies, sections 3 and 6 (B0): grep found the fork-cap count, the T2/T3 round-2 cases, backlog-lane T7 and the lensBrief cases (:338-559), each re-pinned or proven unchanged
8: applies, section 3.G: REVIEW_FORM is read from check-lane-close.mjs at the lane's launch commit L (absent means lens), and PIN_TESTS from the staged path list at commit time
9: not applicable, no capture runs on this card and no golden member is carried over or rewritten by any writer
10: applies, hand-back section 2: the corrected Files line is written once, in the Description, by the orchestrator; the plan refers to it
11: applies, sections 3 and 6: red-n.out, GROUNDER.md, FIX-CHECK.md and the dry run follow write-once and next-number rules; save-report --dry-run writes nothing
12: not applicable, there is no UI change; the report page and every product file are untouched on this card
13: applies, section 3.D and 3.H: the default pile line and the floor 2090-01-01T00:00:00.000Z name their sources (RR-1084 D; GROUNDER-PUSHFAIL ruling D)
14: applies, section 9: the moved items (C, F, the exempt row) and the carried items are each in the not-built list
<!-- SECTION:PLAN:END -->
