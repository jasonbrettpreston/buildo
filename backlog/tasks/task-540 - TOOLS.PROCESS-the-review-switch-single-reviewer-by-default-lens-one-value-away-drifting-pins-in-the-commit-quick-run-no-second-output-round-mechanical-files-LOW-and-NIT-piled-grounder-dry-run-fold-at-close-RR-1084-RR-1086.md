---
id: TASK-540
title: >-
  TOOLS.PROCESS - the review switch (single reviewer by default, lens one value
  away), drifting pins in the commit quick run, no second output round,
  mechanical files, LOW and NIT piled, grounder dry run, fold at close (RR-1084,
  RR-1086)
status: BUILT
assignee:
  - '@lane-mctools540'
created_date: '2026-12-11T15:18:00Z'
updated_date: '2026-12-11T20:43:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies: []
references:
  - docs/reports/reviews/task-540/GROUNDER-PLAN.md
  - docs/reports/reviews/task-540/TRIAGE-PLAN.md
  - docs/reports/reviews/task-540/seat-integration-1.md
  - docs/reports/reviews/task-540/seat-reality-check-1.md
  - docs/reports/reviews/task-540/seat-regression-1.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-11/mctools540/REPORT.md
  - docs/reports/lanes/2026-12-11/mctools540/TRIAGE.md
  - docs/reports/lanes/2026-12-11/mctools540/GROUNDER.md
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

Files: scripts/analysis/mcbylaws-loop/loop-gate-context.mjs, src/tests/mcbylaws-loop-gate-context.logic.test.ts, .husky/pre-commit-checks.sh, scripts/hooks/pin-tests.mjs, docs/reports/generated/precommit-budget.json, src/tests/hooks-composition.infra.test.ts, src/tests/report-page-expiry-floor.logic.test.ts, scripts/hooks/check-lane-close.mjs, scripts/analysis/rule-lists.mjs, scripts/analysis/backlog-brief.mjs, scripts/analysis/backlog-lane.mjs, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-brief.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, docs/specs/00-architecture/08_agents.md, docs/specs/00-architecture/137_mcqueue.md, docs/reports/generated/rule-lists-by-kind.md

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
- [x] #1 (A) Staging a file a named drifting pin reads (a renderer file under the C-12 pin) makes the commit hook run that pin test; a test with a drifted pin refuses the commit. Proven red then green.
- [x] #2 (B) A round-1 fix that touches non-test code, followed by a grounder confirmation and a passing STATION.pass, closes with no round 2. The close check refuses nothing for the missing round.
- [x] #3 (J) A lane's commit of a board merge with one merge head, staging a new loop record beside a pre-registration file committed alone that no record lists, passes the commit gate's loop arm when the file's index blob equals its merge-head blob and both are present. An ordinary commit, two merge heads, a changed or deleted blob, or a prereg added beside code keeps today's rule. Proven by tests J1 to J7, red first (RR-1095).
- [x] #4 (D) A LOW or NIT finding that cites only paths under docs/reports/ needs no grounder verdict, and is piled with the default pile line in TRIAGE.md that --outcomes prints. A LOW or NIT citing any other path (tests, specs, hooks or code), and any MED or higher finding, still needs a verdict.
- [x] #5 (E) `save-report --dry-run` prints "would save" or the refusals of the real save, writes no file, and a test proves the refusals match the real run.
- [x] #6 (moved) C (mechanical files join the Files line), F (a fold at close) and the red-evidence exempt row of D are on the third tooling card registered before this plan hash, and nothing of them is built on task-540 (Spec 137 7.1 size rule; RR-0968 words, size decision logged once).
- [x] #7 (G) One exported setting, REVIEW_FORM in scripts/hooks/check-lane-close.mjs, takes the values single and lens and is read at the lane's launch commit (absent means lens). With single, a build or fix close accepts the single-reviewer GROUNDER.md (Form, Reviewed, Diff-sha256, Findings, Dropped section) bound to the whole range by in-out-single.txt, runs the quote check, and demands no lens output. With lens, or for any other task type, it demands today's files. One test per position. The default is single.
- [x] #8 (G, flip-back proof) Changing that one value in that one file, and nothing else, makes the close demand the lens form. Tests show each value closing its own form and refusing the other. A lane keeps the form of its launch; the flip is one value in one file by a carded board commit and takes effect for lanes launched after it.
- [x] #9 (H) A test fails when any `expires_at` in the report-page golden files is earlier than the floor. It is red when one fixture is set to 2026-12-11T12:00:00.000Z and green on the repo's data.
- [x] #10 (I) The several-lane id-check form appears in 08_agents.md MCINC-8 once. 137_mcqueue.md:46 names it by pointer, not a copy. A text search finds one copy of the rule sentence.
- [x] #11 Nothing is added that the card does not name (DoD form of task-538).
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-540-v2: TOOLS.PROCESS. The review switch (single by default, lens one value away), drifting pins in the commit's quick run, no second output round, LOW and NIT piled, the grounder's dry run, the expiry floor, the several-lane id line, and the commit-mode merge exemption of the loop gate (RR-1084, RR-1086, RR-1082, RR-1095).

**Board HEAD:** 1bfc1c5a434f117028d1c95c319aa58031387e34.
- Every cite was re-read at this head.
- From da97968a1 to 1bfc1c5a4 nothing changed under scripts, src, .husky, docs/specs or mcbylaws (`git diff --stat`). Only card records and the task-100 fold landed.

**v2** folds plan review round 1 as ruled by grounder Sonnet-PlanG-540 (docs/reports/reviews/task-540/GROUNDER-PLAN.md): 31 CONFIRMED, 12 REJECTED.

**Card:** type fix. Lane mctools540, label LANE-RECORDS, milestone m-3, priority high. Lane folder: docs/reports/lanes/<date>/mctools540/.

**Moved off this card, stated at the top:**
- C, F and the red-evidence exempt row of D go to a third tooling card (section 9).
- The orchestrator registers that card and rewrites AC#3, AC#6 and the D part of AC#4 before the plan hash is taken.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

## 0. Rules and rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md)

- **RR-1084** (:5882): "1-4 yes. Let's do one card for 5. ..." Ruled: A, E and F are built on a tooling card. B, C and D are rule changes, built and written into the protocol.
- **RR-1085** (:5887): "CArd 1 tooling - let's run it first and then CArd 2 plan stage tools - let's run it second in the tooling lane".
- **RR-1086** (:5895): "Let's just turn off the reviw output and do the grounder approach but it should be easy to flip it back on."
  - Ruled: the lens output review is switched off and the single full-access reviewer takes its place, behind a switch.
  - The log's Reading: "until it is built the close check still demands the lens files".
  - So this card's own close runs under the lens form. The form is read at the launch commit, and this card's launch commit holds no switch (3.G).
- **RR-1082** (:5872): "option 1".
- **RR-1095** (:5945): "1."
  - The commit-check fix joins task-540, and the closes of task-496 and task-100 are held until it lands.
  - Its Ruled line: "no exception, no hand step".
- **RR-1083** (:5877) is the yardstick, not an approval.
- **RR-0359** (MD:1687): "That's ridiculous to fold before the grounder review ...".
- **RR-0385** (MD:1916; Spec 08 §7 rule 6 note, 08_agents.md:365): LOW and NIT are recorded; pile is for LOW and NIT only.
- **RR-0511** (MD:2654): the test-only skip, and its residual stated at 08_agents.md:366.
- **RR-0690 decision 9**: "phone tests at commit as its own card with a ruling to re-pin the commit-time cap".
- **Size:**
  - Spec 137 §7.1 (137_mcqueue.md:209): "about 80,000 characters of diff per part, two parts at most", and "a larger piece is its own card (RR-0688 item 3, RR-0690 decision 5, RR-0691)".
  - RR-0968 ("expanding the size first ... add the card as a lat resort") is a precedent here.
- **RR-1056**: "we are not chaning how the code runs to pass this test". No product file changes, and the report page is untouched.

## 1. Size (per item; GUESS, characters of review diff)

Basis: task-538's fold diff over scripts, src, .husky and specs was 141,000 characters in two parts.

| Item | Estimate |
| --- | --- |
| J | 11,500 |
| A | 26,000 |
| H | 4,000 |
| B | 25,000 |
| D (pile half) | 9,000 |
| E | 12,000 |
| G | 68,000 |
| Spec 08 note and MCINC-8 (I) | 13,000 |
| Spec 137 §7.2 note | 3,000 |
| **Total** | **about 170,000**: two parts, above the nominal 160,000 |
| Moved: C | 25,000 |
| Moved: F | 14,000 |
| Moved: D exempt | 15,000 |

Why the D exempt row moved: it changes one of the four close-check keys (check-lane-close.mjs:1059). That would force the task-516 board-copy step before this card's close, while task-496 and task-100 wait in their windows for J (RR-1095).

**Halt rule:**
1. After the last work commit, the lane runs `node scripts/hooks/check-lane-close.mjs --review-diff task-540 | wc -c` and records the number in NEXT.md.
2. Above 180,000: the orchestrator decides a third part once, on the task-528 and task-531 precedent (RR-0968 words), and tells the operator as a notice.
3. Past about 200,000: cut H first, then the D pile half. E stays, because the reviewer prompt prints the dry-run command.

## 2. Running lanes and the landing rule (Spec 137 §7.4, :218)

- task-100 is folded (1bfc1c5a4). task-496 (mcdb496, Files `.cursor/MCBYLAWS-QUEUE.md`) covers no path this card changes. task-126 (LATER) lists mobile/src/hooks/useParcelLookup.ts, which A names only in a table.
- This card changes none of base_ref, finished_statuses, protected_paths or exempt. So R5 refuses its fold only for a window lane whose covered paths it touches. Today there is none.
- After the fold, every running lane merges the named fold commit before its next station run or its close:
  - `git merge --no-ff --no-commit <fold sha>`, then `git commit` with `Task: task-N` and its McBylaws-Task and McFrontend-Task ids (7.4, backlog-fold.mjs:208-212).
  - It keeps the review form of its launch (lens).
- mcdb496 ends its unfinished merge of 3801978dc with `git merge --abort` before merging the fold commit.
  - Whether the protocol allows `--abort` is NOT VERIFIED. lane-guard does not match it, per GROUNDER-MERGE-496.
  - During `--no-commit` the worktree holds the merged loop-gate-context.mjs, so the hook's `gate.mjs --staged` loads the fixed arm.
- Card 2 (task-541) launches after this fold, so it closes under the single form.

## 3. What changes, item by item (functions and lines at 1bfc1c5a4)

### J. The loop gate's commit-mode merge exemption (RR-1095)

**Today:**
- `buildContext` commit mode sets base 'HEAD' and nameStatus to the staged diff (loop-gate-context.mjs:441-448).
- `changedBound` (:554-556) applies `preregCommittedAlone` only outside commit mode. Its doc comment says "Push and CI only" (:395-398).
- `singleMergeHead` (:237-252) is used only by `joinArgsFor` (:254-275).
- The result is the refusal in ~/Buildo-scratch/lanes-20261207/mcdb496/commit-merge.out lines 1-4 (MF-125-1, MF-130-1, MF-133-1, MF-135-1).

**Change, in `changedBound` only.** In commit mode, with `mh = singleMergeHead(git, root)` not null, a path is dropped when two things hold:
- `preregCommittedAlone(git, root, 'HEAD', mh, nameStatus, classify, p)` is true;
- its index blob equals its MERGE_HEAD blob and both blobs are present; a missing blob on either side (a path deleted in the resolution, or a failed read) keeps the path bound. This is the rule `joinArgsFor` uses at :271.

**What stays as today:**
- A commit with no MERGE_HEAD, or with several heads, keeps today's rule.
- Push and CI are unchanged.
- The rule does not test that the merge head is the board; it is the send-time rule applied at the commit, and the send-time gate still runs on the final range.
- The doc comment at :395-398 names RR-1095 and its operator word 1., the one merge head, the equal index and merge head blob, and that the send-time gate still runs. There is no 124a text.
- Messages name the rule in words (trap 3).

**Verified:**
- 53100562c adds `docs/reports/panels/MF-133.json`, `docs/reports/reviews/task-510/context-r2.md`, the card and the prereg. `makeClassifier(loadLayer23('.'))` gives null for the first three and 'oracle' for the prereg, so `preregOnly` (loop-oracle.mjs:144-147) accepts it.
- ced3eeaa9, a92783f26 and 734141ffc add only a panel record, the card and the prereg.

**Readers by grep:**
- The context tests: MB-79 (m) at :1242, MB-79 (p) at :1378, and T-m6 at :1328, which has no MERGE_HEAD and is unchanged.
- gate-tip, door-range, door-context, gate-eval, record, gate and golden-fingerprint. Only the context test file is edited.

### A. Drifting pins in the commit's quick run

**Today:** the quick run is the related run on staged src and scripts sources (.husky/pre-commit-checks.sh:49, :61-79). J2 (:50-60) is the model.

**The drifted pins, with evidence** (push-station fail files; MEASURE-A §6; MEASURE-B §6):
- surface-conformance.logic.test.ts:
  - REPORT_RENDERER_PIN (:82-91).
  - Station fails: 374ffb51e, af48c0236, 0a89ba5ef, 96476e9fc and a05379050.
  - Fixes: 2790c1761, 26e0d5cad, 87ba5056d, 0dc56e41c and 7aebec780.
- report-colours.logic.test.ts:
  - The shadow count "expected 5 to be 3" at 374ffb51e.
  - Reads: globals.css, mobile/tailwind.config.js, mobile/src/constants/reportPage.ts and ReportPage.tsx.
- surface-validate.logic.test.ts:
  - The S-sbind count 683 to 710 (81c1b848f; fixed by e3aadd231 and 29b5ba5cb).
- report-no-maths.logic.test.ts:
  - 0c7018f35.
  - Reads: its DIRS (:28) and bindings.json (:97).
- fix-tune.logic.test.ts and search-reports-left.logic.test.ts:
  - The cite-line pin on mobile/src/hooks/useParcelLookup.ts (2e0dc9798, fixed by 0d2eb3b4a).
- contract-binding.logic.test.ts and render-smoke.logic.test.ts:
  - 165754ba6.

**Left out of the table:**
- mcfront-proof: 41.2 s with nested runs.
- The phone (jest) pins: RR-0690 decision 9.
- reno-best-fit: float noise, not a pin.

**Change: new `scripts/hooks/pin-tests.mjs`.**
- It exports `PIN_TESTS`, a closed table of `{ test, reads, why }` covering the entries above plus src/tests/report-page-expiry-floor.logic.test.ts, keyed on `src/tests/fixtures/report-page/`.
- `pinTestsFor(paths)` is pure, returns the existing test files whose reads match a path, sorted and unique, and refuses a table test file that does not exist. The CLI prints its own refusal line to stderr before every non-zero exit, and test PT4 runs it on a table naming a missing file and expects that line.

**The list gains, after STAGED_LIB (:50) and before the J2 `if`** (in the untimed tail; `hookStages` stops at `RELATED_FILES=`, precommit-budget.mjs:56-66):
- A `PIN_TESTS=` line that pipes `git diff --cached --name-only --diff-filter=ACMRD` into pin-tests.mjs.
- An `if` that prints the selected tests and runs them with forks 4/4.
- Written as xargs -0 followed by the runner and --run, the paths appended by xargs (the form of the existing related line), and `|| exit 1`. `invokesFullSuite` stays false.

**Time** (station run 3801978dc, per file):
- surface-conformance 4.6 s, surface-validate 27.7 s, contract-binding 0.86 s, render-smoke 0.45 s, report-no-maths 0.34 s; the rest under 0.03 s.
- 0 s when no listed path is staged; about 5 s plus runner start for a renderer-only commit; at most about 40 s for a commit staging scripts/surfaces/**.

**The budget:**
- The budget check (#52, precommit-budget --check) times only the file-only stages, and the new lines are in the untimed tail.
- The lane measures the worst commit (staged scripts/surfaces/ path) once, records the seconds in NEXT.md and in the commit 2 body, and the orchestrator tells the operator the added 5 to 40 seconds as a notice beside the 37.5 figure; no budget file or script changes.
- hook_sha256 covers the list text, so the lane re-measures `precommit-budget.mjs --measure`: warm, empty index, evidence in the same commit.
- The re-measure proves only the timed stages. The lane halts if registry_s is above 37.5 or docs_only_s above 25.3, and never raises them (RR-1074 item 1).

### H. The expiry floor

**Today:** all 50 `expires_at` in src/tests/fixtures/report-page/ (four gallery fixtures plus props/page_gallery.mobile.json) read 2099-01-01T00:00:00.000Z.

**New src/tests/report-page-expiry-floor.logic.test.ts** (SPEC LINK header). It sits at the top level of src/tests, in no frontend, protected-layer or bylaw glob; the fixtures it reads are outside the frontend list.
- It walks every *.json under src/tests/fixtures/report-page/ (props included).
- It collects every `expires_at` at any depth.
- It refuses one that sorts before `2090-01-01T00:00:00.000Z` and refuses any expires_at that is neither null nor a string starting with a date and T (a number or free text); null is left, and the test names it as accepted. Each refusal names the file and the value.
- An in-memory plant of 2026-12-11T12:00:00.000Z is red, and the repo data is green.
- PIN_TESTS keys it.
- The floor covers fixtures under src/tests/fixtures/report-page/ only; a test that needs the expired state passes its own clock or an in-test value; changing the floor is one constant in this test file, edited by the lane that owns the report page, and the file header says so.

### B. No second output round (RR-1084 B)

**Today:** `roundSkip` (check-lane-close.mjs:607-618, `ROUND2 = { testOnlySkip: true }` :569) skips round 2 only for a test-only fix with STATION.pass. :730 demands the whole-range round 2.

**Change:** `ROUND2 = { testOnlySkip: true, confirmedFixSkip: true }`; false on the new key restores today's demand.

With confirmedFixSkip, a fix after R (lens: the newest binding commit, :610-611; single: the Reviewed commit) stands when three things hold:
- **(a)** STATION.pass passes `stationProblem` (:591-604).
- **(b)** The latest `FIX-CHECK.md` in the lane folder holds:
  - `Grounder: <name>`, separate under the `clash` rules (:440-446);
  - `Lane: <lane>`;
  - one line `Fixed: <id> <sha> <path>:<line> "<quote 20+>"` per fixed path.
  - Numbered successors follow the FOLD-CHECK rule; `STEM_OF` (rule-lists.mjs:992) gains FIX-CHECK.
  - Under single any agent that is not the lane may sign FIX-CHECK, the reviewer included (RR-1084 B: the grounder confirms the fix; RR-1086: the grounder approach); the lane brief says so.
- **(c)** The exported `fixCheckErrors` passes:
  - each id is a CONFIRMED or CONFLICT verdict whose last TRIAGE line is `fixed:<sha>` for the same commit;
  - the quote is on path:line at HEAD under cite rules (2) to (8);
  - every non-test covered path changed after R is the path of a Fixed line, and that Fixed line's sha is the newest commit after R that touches the path; every non-test path a confirmed sha changes is itself named by a Fixed line of that sha; a path left over, or edited again after its sha, refuses the close naming it;
  - a test path deleted in R..HEAD must be named by a Fixed line.
  - A net loss of test cases stays the residual the task-470 note already states (08_agents.md:366, RR-0511).

**Other parts:**
- The test-only route is unchanged.
- The text at check-lane-close.mjs:730 and the sentence at backlog-lane.mjs:159 name FIX-CHECK.md instead of round 2. The rewrite keeps every fragment of the PARITY pin word for word: LAYOUT_NAMES, '(lens-plan/, lens-out/, stage2/)', 'out-<lens>[-<list id>]-rN.txt', 'fix-*.txt', 'never stands in for a round-1 name' (backlog-lane.logic.test.ts:366-367).
- save-report accepts `FIX-CHECK[-n].md` (kind 'fixcheck', lane dir, `--root` required).
- `backlog-brief --grounder out` prints the FIX-CHECK form.

### D (kept half). LOW and NIT piled by default (RR-1084 D)

- A LOW or NIT finding, by its lens grade (`lensKindOf`, :214) or by the first word of a single-form reason, that cites only paths under docs/reports/ (evidence, generated and golden records), needs no verdict line; every path token of the line is judged and any other path, or an unparsable one, forces a verdict.
- `grounderErrors` (:437) skips such a lens finding when it has no verdict.
- In both forms, such an id needs the TRIAGE line `<id> pile:"default LOW or NIT pile under docs/reports (RR-1084 D)"`.
  - `outcomeErrors` (:254) adds these ids to the ones it checks.
  - `--outcomes` (`outcomesCli`, :1221) prints the lines owed.
- Tests, specs, .husky, .claude and every code path keep their verdict, as does MED and above.

### E. The grounder's dry run

- `save-report ... --dry-run` (`saveReport`, rule-lists.mjs:1329) runs every check unchanged and returns before the write at :1425.
  - It prints `save-report: would save <dir>/<name>` and the `say` lines with exit 0, or the same refusals with exit 3.
  - The usage text names the flag.
- `backlog-brief --grounder` (:259-279) and `--reviewer` print the dry-run command before the save command.
- The moved quote: in `grounderErrors`, a quote not found at the index or HEAD, after the refreshMoves re-point, is read once more at the Reviewed commit (the Reviewed header; absent under lens, so no extra read there) and only for an id with a CONFIRMED verdict whose last TRIAGE line is fixed:<sha> with that sha in L..HEAD. The dry run adds no way to save.
- The printed TKT-1 cite in backlog-brief.mjs:201 becomes (TKT-1, Spec 08 section 11.9), by id with no line number. No test pins :504.

### G. The review switch (RR-1086)

**The setting.**
- One exported line in check-lane-close.mjs beside ROUND2: `export const REVIEW_FORM = 'single'; // 'single' | 'lens'`.
- `reviewFormOf(text)` reads it.
- `reviewFormAt(ls, show)` mirrors `validationRequiredFor` (:576-581). A failed ls-tree or show refuses (fail closed). An empty listing, or a copy with no export, is 'lens'.
- Who reads it:
  - the close reads it at the lane's launch commit L;
  - backlog-lane.mjs reads it at the board HEAD it launches from;
  - save-report, `--outcomes` and `backlog-brief --reviewer` read it at L, which they already compute.
- A lane keeps the form of its launch; the flip is one value in one file by a carded board commit and takes effect for lanes launched after it.

**Scope.** The single form applies to a build or fix task only; any other type keeps the lens form whatever REVIEW_FORM says; the compliance loop at :678 is not skipped under single (for a build or fix task it asks only for lists outside output_off); save-report skips the no lens output refusal only for a build or fix task under single; --reviewer refuses (exit 3) for any other type.

**"single" form (default):**
- No out-*.txt is demanded: the `for (const lens of set.out)` loop (:723) is skipped.
- The lane saves the review diff as `<lane dir>/in-out-single.txt` before the reviewer starts, write once; a re-review saves in-out-single-2.txt and the next numbers (trap 11); the close requires the file non-empty and equal to the Diff-sha256 header (see seat-regression#3).
  - `laneStage` already reads `^(in-)?out-.+\.txt$` as "output review" (backlog-fold.mjs:86).
- One separate reviewer, the output grounder of record, writes GROUNDER.md through save-report:
  - **Headers:** `Grounder: <name>`, `Lane: <lane>`, `Form: single`, `Reviewed: <40-hex commit>`, `Diff-sha256: <64 hex>`, `Findings: <n>`, `Dropped after verifying: <m>`.
  - **Findings:** one VERDICT_FORM line per verified finding, ids `review#1..n`, severity first in the reason (rule 9).
  - **A required section Dropped:** one line per drop, path:line then a reason of 30 or more characters; the line count equals the Dropped after verifying header; no quote check.
  - **The `## Validation` section:** the reviewer fills plan, descriptors, milestone and exploit from the diff and the card text the prompt hands it, findings from its own verdict lines, and red-green from the lane's red-n.out files, the one named exception to blindness (evidence, never a review output). Everything else under docs/reports/lanes, docs/reports/reviews, the scratch folder, card notes and later commits stays barred by the prompt.
- The close checks:
  - the header form;
  - that `Form:` equals the form at L (refused both ways);
  - that `Reviewed` is in L..HEAD, that Diff-sha256 equals the sha256 of the review diff text recomputed over L..Reviewed for the covered paths (the diffOf of rounds.at(Reviewed), as F3 does at :716), and that in-out-single.txt exists, is non-empty and has that same sha256;
  - that the ids are exactly review#1..n;
  - the Dropped count;
  - the quote check (`grounderErrors` rules (1) to (8), lensFiles []);
  - that every covered path changed after Reviewed is test-only with STATION.pass, or confirmed by FIX-CHECK (B);
  - the outcomes as today, plus D.

**`backlog-brief.mjs --reviewer --task task-N --lane <name>`** (a new mode beside `grounderBrief`, :232) prints from the close's exports:
- the range command `node scripts/hooks/check-lane-close.mjs --review-diff task-N`, and the HEAD sha for `Reviewed:`;
- the context file and the acceptance criteria;
- the blindness rule with the red-n.out exception;
- read-only, no tests or suites;
- report only what you verified against the code;
- the headers, the Dropped form, VERDICT_FORM, GROUNDER_RULES_TEXT, the Validation labels, the outcome forms, and the save-report dry-run and save commands;
- the FIX-CHECK form, and that any agent that is not the lane may sign it.
- It refuses (exit 3) under lens or for a type other than build or fix.

**The lane brief.** `lensLine` (backlog-lane.mjs:144) under single returns a single-form line:
- it keeps the marker "Compliance lens, ONCE PER RULE LIST ... none for this task" that the --spec merge reads (:207);
- it names the reviewer command, in-out-single.txt and FIX-CHECK, and the launch type below.
- The lens text (:155-163) is unchanged under lens.

**"lens" form:** today's files, rules and brief.

**How the close tells them apart:** by the value at L, with the `Form:` header required to agree.

### I. The several-lane id line (RR-1082)

- Spec 08 §11.8 MCINC-8 (08_agents.md:534) gets an in-place append (section 5). 137:46 already points to MCINC-8.
- Outside the repo, check.mjs and check.test.mjs (Dec 11 07:36) take `--lane` repeated (check.mjs:38-46, :70-75).
- Both board runs printed `IDS OK: 6 id(s)` (lanes-20261211/ids-check-3801978dc.out:8, ids-check-dd972f977.out:8).

## 4. Tests written first

Each test is red by a refused commit attempt that stages only the tests, saved as red-<n>.out; then green.

### J (src/tests/mcbylaws-loop-gate-context.logic.test.ts, describe "task-540 J"; helpers seedLane, mergeLane, commitAlone, landRound, :1378-1396)

- **J1:** a one-head merge brings a board-side prereg committed alone plus a new record that does not list it. No `input_not_bound` for the prereg. Red today.
- **J2:** the resolution changes the index blob: stays bound.
- **J3:** no MERGE_HEAD, the prereg staged beside a new record: stays bound.
- **J4:** prereg beside code on the board side: stays bound.
- **J5:** two merge heads: stays bound.
- **J6:** the resolution deletes the prereg file: stays bound.
- **J7:** a one-head merge of a branch that is not the board is exempted the same way, stating that the rule does not test the head.

### A and H (hooks-composition.infra.test.ts, describe "task-540 A"; src/tests/report-page-expiry-floor.logic.test.ts)

- **PT1:**
  - ReportPage.tsx gives surface-conformance and report-colours;
  - globals.css gives report-colours;
  - src/tests/fixtures/report-page/gallery.web.json gives src/tests/report-page-expiry-floor.logic.test.ts;
  - docs/x.md gives [].
- **PT2:** every table test exists and has a `why`.
- **PT3:** the list holds the PIN_TESTS line once after `STAGED_LIB=`, in the xargs -0, runner, --run form with forks 4/4. A tampered list is caught. The count `preCommitCaps.length` (hooks-composition:108) goes from 2 to 3, the only count this change moves (traps 1 and 7).
- **PT4:** the CLI on a table naming a missing file exits non-zero and prints its refusal line to stderr.
- **EF1:** the floor, green on data and red on the plant.
- **EF2:** a numeric expires_at is refused, and null is accepted.

### B, D and E (check-lane-close.logic.test.ts, backlog-lane.logic.test.ts, backlog-brief.logic.test.ts)

- **B1:** a non-test fix with STATION.pass and a valid FIX-CHECK closes. Red today.
- **B2:** refused in each case: no FIX-CHECK; a quote off its line; a grounder equal to the lane.
- **B2c:** an unnamed second path in the confirmed sha is refused.
- **B2d:** a re-edit after the confirmed sha is refused.
- **B2e:** a deleted test file with no Fixed line is refused.
- **B3:** confirmedFixSkip false refuses as today.
- **Re-pins:** the T3 second direction case (:1623-1630, pattern WR at :1624) and the T2 second direction case (:1642-1645); step 0 greps the text needs the whole-range round 2 at HEAD and finds both. Also backlog-lane T7 (:370-376).
- **PARITY** (backlog-lane.logic.test.ts:366-367) stays green unchanged.
- **D1:** a lens LOW citing only docs/reports/red-evidence/x.txt, with no verdict and the default pile line, closes. Without the line it is refused, and `--outcomes` prints the line.
- **D2:** a lens LOW citing src/tests or docs/specs with no verdict is refused, as is a LOW citing a docs/reports path and a scripts path.
- **E1:** `--dry-run` prints the real run's refusals, or "would save", and leaves the folder byte-identical (describe task-498 C2, backlog-lane:1409).
- **E2:** a fixed id whose quote moved passes through the Reviewed read; an unfixed id does not; under lens there is no extra read.
- **E3:** `--grounder out` prints the dry-run command and the FIX-CHECK form.

### G (scenario `o.formMarker` writes `export const REVIEW_FORM = '<v>';` into the L stub, as `o.valMarker` does at :125; the lane fixture board plants the same file)

- **G1:** L 'single', a build task, a single-form GROUNDER.md with a matching in-out-single.txt, and no out-*.txt: closes. Red today.
- **G2:** refused in each case: single with lens files only; lens or no marker with the single file; single on a doc or record type, which stays lens.
- **G3:** refused in each case: an id gap; a quote off its line; Reviewed outside L..HEAD; Form disagreeing with L; grounder equal to lane; a hand-cut partial diff; a wrong Diff-sha256; a missing or empty in-out-single.txt; a Dropped count mismatch.
- **G4:** a code change after Reviewed with no FIX-CHECK is refused; with one, it closes.
- **G5:** `--reviewer` prints the headers, the range command, the blindness rule with the red-n.out exception, and the save commands. It writes nothing, and exits 3 under lens or for another type.
- **G6:** the single lane brief names the reviewer command and keeps the compliance marker. With no export, the lens text is unchanged.
- **FB:**
  - The real file holds exactly one `export const REVIEW_FORM = '(single|lens)';` line, valued single.
  - Replacing that one value in memory makes `reviewFormOf` return 'lens' with no other byte changed.
  - G1 and G2 show each value closing its own form, refusing the other, and that a lane keeps the form of its launch.

## 5. Spec text: the one place each rule is written

### Spec 08: one new line after 08_agents.md:375

The note stays after :375 (the end of §7) so no pinned cite moves into rule 4 or 6; lines from :376 on move by one. Text:

"   Dated note D, belonging to rules 4 and 6 above (M-246, prior text kept; task-540, lane mctools540; operator, verbatim, RR-1084 "1-4 yes", RR-1086 "Let's just turn off the reviw output and do the grounder approach but it should be easy to flip it back on."):
(G) the output review of a build or fix task takes the form `REVIEW_FORM` in scripts/hooks/check-lane-close.mjs names at the lane's launch commit (absent: lens); any other type stays lens. With single, one separate reviewer with tools, launched with `backlog-brief.mjs --reviewer` as a read-only agent, verifies each finding against the code and is the output grounder of record (GROUNDER.md, `Form: single`, `Reviewed: <sha>`, `Diff-sha256`, one verdict line per verified finding, a Dropped section with a reason per drop), and the close runs the quote check on its lines and binds it to the whole range; a second reader of the drops is not part of single, and blindness is prompt text, not enforced in code. A lane keeps the form of its launch; the flip is one value in one file by a carded board commit and takes effect for lanes launched after it.
(B, amends the round-2 sentence of the task-437 note under rule 6) there is no second output round: a fix after the reviewed commit stands with a STATION.pass of the fix and a FIX-CHECK.md in which an agent that is not the lane confirms each fixed path on its newest commit; a deleted test path is named there too; a net loss of test cases stays the residual of the task-470 note; ROUND2.confirmedFixSkip false restores round 2.
(D, beside the task-399 note) a LOW or NIT finding citing only paths under docs/reports/ is piled by default: it needs no verdict line, and TRIAGE.md carries its default pile line, which `--outcomes` prints."

### MCINC-8 (I): append at the end of the :534 line (after the move, :535)

" Dated note D (task-540; RR-1082, operator, verbatim: "option 1"): a board carrying several folded lanes is checked in one run with `--lane <name>` once per lane, each named by a fold merge of the checked range; a name no fold merge names makes the check refuse to decide (exit 2)."

### Spec 137 §7.2: one dated note appended at the end of the 7.2 paragraph (137_mcqueue.md:212)

" Dated note D (M-246, prior text kept; task-540, lane mctools540; operator, verbatim, RR-1084 "1-4 yes", RR-1086 "Let's just turn off the reviw output and do the grounder approach but it should be easy to flip it back on."): save-report also saves FIX-CHECK.md (the fix confirmation, Spec 08 §7 note of task-540) and takes `--dry-run`, which runs every check and writes nothing; `backlog-brief.mjs --reviewer` prints the single reviewer's prompt; under the single form (a build or fix task launched when `REVIEW_FORM` is single) the close demands no lens output, and the single GROUNDER.md, in-out-single.txt and FIX-CHECK.md instead."

The 137 7.2 note is the one 137 text; A, E and F need no other.

D is the lane's commit date throughout.

## 6. Commits (through the real hooks; each carries `Task: task-540`; rules are named in words, trap 3)

### B0 (read-only)

1. Re-read every cite at the lane base.
2. For each of the four preregs, `git -C ~/Buildo-wt-mcdb496 rev-list --no-merges --full-history HEAD..3801978dc -- <prereg>` must show exactly one commit.
3. Confirm the lane test fixture board holds no scripts/hooks/check-lane-close.mjs.
4. Grep and record in NEXT.md:
   - the lensBrief cases (backlog-lane.logic.test.ts:338-559, :1148);
   - PARITY (:366-367);
   - every test naming roundSkip, ROUND2, the save-report usage or the STEM names;
   - the text needs the whole-range round 2 at HEAD (trap 7).

### Commit 1 (J)

- Stages: loop-gate-context.mjs, its context test, the card.
- Red: red-J.out.
- Subject: `fix(137_mcqueue): the commit-time loop gate applies the push-time exemption for a pre-registration committed alone to a lane's commit of a one-head board merge (RR-1095)`.
- Trailer: `Operator-Ruling: RR-1095 (MD:2026-12-11:5945, "1.")`.

### Commit 2 (A and H)

- Stages: .husky/pre-commit-checks.sh, scripts/hooks/pin-tests.mjs, docs/reports/generated/precommit-budget.json (re-measured), hooks-composition.infra.test.ts, src/tests/report-page-expiry-floor.logic.test.ts, the card.
- red-A1.out: the tests staged alone.
- The body records the measured worst-case pin-route seconds.
- red-A2.out, after the commit:
  1. The lane copies gallery.web.json aside.
  2. It sets one `expires_at` to 2026-12-11T12:00:00.000Z, stages it and attempts a commit. The refusal must print the pin-route line and name report-page-expiry-floor; if another check refuses first, stop.
  3. It copies the original bytes back and stages them again.

### Commit 3 (B, D pile, E)

- Stages: check-lane-close.mjs, rule-lists.mjs, backlog-brief.mjs, backlog-lane.mjs, the three backlog tests, the card.
- Red: red-3.out.

### Commit 4 (G)

- Stages: the same files, the card.
- Red: red-4.out.

### Commit 5 (docs)

- Stages: 08_agents.md, 137_mcqueue.md, and rule-lists-by-kind.md only if `page --check` moves (regenerated by `rule-lists.mjs page --write`).
- The body carries the `Spec-diff:` line.

### Then

1. The station suite on commit 5.
2. The size measure (section 1).
3. The output review in the lens form (RR-1086 Reading) with a separate grounder.
4. Fixes under the new B route.
5. The two-commit close.
6. The fold.

## 7. Halt rules

- B0 finds a prereg with zero or two add commits.
- The re-measure exceeds 37.5 or 25.3. It proves only the timed stages; the pin route's time is recorded and noticed, not budgeted.
- red-A2 is refused by a check other than the pin route.
- A generator --check goes stale for a path not on the Files line (C is not built: ask for a grounder).
- A test outside the B0 list turns red.
- The review diff is above 180,000 characters (section 1).
- The lane dry run on a single fixture loses the compliance marker.

## 8. Outside the repo (orchestrator or operator steps)

- **lane-guard A2:** refused for a general-purpose launch (read ~/.claude/hooks/lane-guard.mjs A2); the reviewer and the FIX-CHECK grounder are launched as the read-only Explore type with model sonnet, which A2 exempts, and the lane saves the handed-back text with save-report; the brief says so.
- **ids/check.mjs and its test:** already changed outside the repo. The orchestrator owns running check.test.mjs.
- **After the fold:** the orchestrator sends task-496 the named fold commit and the section 2 steps, then lets its close proceed (RR-1095).
- **Notices to the operator:**
  - the pin route adds 5 to 40 s beside 37.5;
  - a lane keeps its launch form;
  - C, F and the exempt row are on the third card;
  - the single form covers build and fix tasks only.

## 9. Not built on this card (carried)

**The third tooling card**, registered by the orchestrator before this plan hash is taken and run after task-541. It holds:
- C (the mechanical join);
- F (a fold at close);
- the red-evidence exempt row of D, with its proving comment, the rule-lists-table count 18 to 19 (:206) and the task-516 board copy.

**Elsewhere:**
- The phone pins at commit (RR-0690 decision 9).
- mcfront-proof in the pin route.
- The capture `--check` calling the floor.
- A 124a note on the prereg rule.
- The narrowed round 2 (task-509).
- Other near-term date literals in src/tests.

## 10. Acceptance (card items)

- AC#1 and AC#9: red-A1, red-A2, PT1 to PT4, EF1, EF2.
- AC#2: B1 to B3, B2c, B2d, B2e.
- AC#3 (J): J1 to J7.
- AC#4 (pile half): D1, D2.
- AC#5: E1.
- AC#6: the moved items are on the third card, unbuilt here.
- AC#7: G1 to G6.
- AC#8: FB with G1 and G2.
- AC#10: the MCINC-8 append, with 137:46 unchanged.
- AC#11: nothing beyond sections 3 and 5.

The orchestrator rewrites AC#3, AC#6 and the D part of AC#4 and registers the third card with its lane label BEFORE the plan hash is taken, with a dated note naming the size log line and the RR-0968 words as the basis; the card then closes with no later edit.

## 11. Planner decisions (grounded)

1. **The third card.** Spec 137 §7.1 sends a larger piece to its own card. The size decision is logged once per card on RR-0968's words and told to the operator as a notice.
2. **Under single, the reviewer is the output grounder of record (RR-1086 Ruled line; RR-0359).** Fixes are confirmed by FIX-CHECK.
3. **The reviewer and the FIX-CHECK grounder run as read-only Explore with model sonnet** (RR-0385 item 1; lane-guard A2).
4. **The form is read at the launch commit, absent meaning lens** (the validationRequiredFor and task-438 pattern).
5. **B's confirmation is a FIX-CHECK.md file.** The test-only route keeps RR-0511.
6. **D piles only findings citing docs/reports/, with a logged TRIAGE line.**
7. **A's table:** mcfront-proof is excluded and surface-validate is included.
8. **A's time is in the untimed tail.** It is recorded and noticed; only a re-measure of the timed stages is owed.
9. **H is a test only,** at the top level of src/tests, with floor 2090.
10. **J's rule is recorded in the doc comment;** no 124a note.
11. **Spec line shifts.** Nobody re-points the boilerplate Definition of Done cites (:462, :490, :505) or the printed TKT-1 cite beyond seat-integration#7; the plan-prep refresh re-points only the cites it already tracks.

## Known traps
1: applies, section 4: the one count this change moves, the pre-commit fork-cap count 2 to 3 (hooks-composition:108), is moved by commit 2 only and re-pinned there; no other commit moves it
2: applies, Files line and commits 2 and 5: precommit-budget.json (precommit-budget.mjs --measure) and rule-lists-by-kind.md (rule-lists.mjs page --write) are on the Files line with their generators
3: applies, section 6: subjects and bodies name the prereg rule, the budget rule and the review rules in words; no M-n, LC-n, R-XX, INV-n or BOOT-1 token
4: applies, header and section 3: every cite re-read at 1bfc1c5a4; no cite into .cursor/MCBYLAWS-QUEUE.md (task-496) or task-126's files by line
5: not applicable, no page-table key is added or removed and no response fixture, page golden or landing sample changes on this card
6: not applicable, the new files are a test at the top of src/tests and a hook script under scripts/hooks, neither under a chk3 component glob
7: applies, sections 4 and 6 (B0): grep found the fork-cap count, the T2 and T3 second direction cases, backlog-lane T7, PARITY and the lensBrief cases, each re-pinned or kept green
8: applies, section 3.G: REVIEW_FORM is read from check-lane-close.mjs at the lane's launch commit L (absent means lens), and PIN_TESTS from the staged path list at commit time
9: not applicable, no capture runs on this card and no golden member is carried over or rewritten by any writer
10: applies, card Description: the corrected Files line is written once, in the Description, by the orchestrator; the plan refers to it
11: applies, sections 3 and 6: red-n.out, GROUNDER.md, FIX-CHECK.md and in-out-single.txt are written once with next numbers; save-report --dry-run writes nothing
12: not applicable, there is no UI change; the report page and every product file are untouched on this card
13: applies, sections 3.D and 3.H: the default pile line and the floor 2090-01-01T00:00:00.000Z name their sources (RR-1084 D; GROUNDER-PUSHFAIL ruling D)
14: applies, section 9: the moved items (C, F, the exempt row) and the carried items are each in the not-built list

Plan review round 1: 31 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-540/GROUNDER-PLAN.md; triage docs/reports/reviews/task-540/TRIAGE-PLAN.md
plan-error-paths#1 HIGH folded that Fixed line's sh
plan-error-paths#4 MED folded The CLI prints its o
plan-error-paths#5 MED folded a re-review saves in
plan-error-paths#6 MED folded a missing blob on ei
plan-error-paths#7 MED folded every path token of
plan-ux#1 MED folded registers the third
seat-integration#1 HIGH folded at the top level of
seat-integration#2 MED folded keeps every fragment
seat-integration#3 MED folded launched as the read
seat-integration#4 MED folded The 137 7.2 note is
seat-regression#1 HIGH folded every non-test path
seat-regression#2 MED folded a test path deleted
seat-regression#3 HIGH folded that Diff-sha256 equ
seat-regression#4 MED folded one line per drop, p
seat-regression#5 MED folded red-green from the l
seat-regression#6 MED folded The single form appl
seat-regression#7 MED folded that cites only path
seat-regression#8 MED folded is read once more at
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-11 (orchestrator, records only; size decision for this card, logged once): the plan review's grounder Sonnet-PlanG-540 ruled (docs/reports/reviews/task-540/GROUNDER-PLAN.md, plan-ux#1) that items C, F and the red-evidence exempt row of D move to a third tooling card under Spec 137 7.1 ("a larger piece is its own card") and the words of RR-0968 ("we do have the option of expanding the size first and then expand to another card - if expansion to a reasonable level fails then add the card as a lat resort"; a precedent asked of task-528, not a ruling for this card); the third card is task-542, registered before this card's plan hash is taken; the operator was told as a notice. Acceptance items 3, 4, 6, 7 and 8 are rewritten to PLAN-540-v2 (the planner's text) and the commit-check fix of RR-1095 (operator, verbatim: "1.") is item 3. The Files line is the planner's corrected line.

2026-12-11 taken on the board at lane launch (lane mctools540, worktree /Users/brettpreston_macmini/Buildo-wt-mctools540, branch wf2/mctools540), RR-0240

2026-12-11 (lane mctools540) B0: the four preregs each have exactly one add commit in mcdb496 HEAD..3801978dc (MF-125-1 ced3eeaa9, MF-130-1 a92783f26, MF-133-1 53100562c, MF-135-1 734141ffc); the lane fixture board holds no scripts/hooks/check-lane-close.mjs. Commit 1 (J): tests J1 to J7 in src/tests/mcbylaws-loop-gate-context.logic.test.ts written first; red by a refused commit attempt (red-J.out).

2026-12-11 (lane mctools540) Commit 1 (J) green: changedBound in scripts/analysis/mcbylaws-loop/loop-gate-context.mjs applies the prereg-committed-alone rule at the commit of a one-head merge (base HEAD, tip the merge head) when the index blob equals the merge-head blob and both are present; red-J.out failed J1 and J7 only.

2026-12-11 (lane mctools540) Commit 2 (A and H): tests PT1 to PT4 (src/tests/hooks-composition.infra.test.ts, describe task-540 A; fork-cap count re-pinned 2 to 3) and EF1, EF2 (src/tests/report-page-expiry-floor.logic.test.ts) written first; red by a refused commit attempt (red-A1.out).

2026-12-11 (lane mctools540) Commit 2 (A and H) green: scripts/hooks/pin-tests.mjs (PIN_TESTS, pinTestsFor) and the pin route in .husky/pre-commit-checks.sh after STAGED_LIB=; budget re-measured (precommit-budget --measure, warm, empty index, commit-2-only worktree, the photo-analysis daemon paused, RR-1113): warm-up 25.38/36.43 at load 1.37 set aside, counted run 1 docs-only 24.23 s, registry 35.02 s (start load 1.68), within 25.3 and 37.5 (nothing raised); worst-case pin route (a scripts/surfaces/_schema path staged): 3 tests, 12.81 s runner time.

2026-12-11 (lane mctools540) Commits 3 and 4 joined as one commit (ruled by Sonnet-Grounder-540-Split, way 1: G's code shares functions and files with B, D and E and could not be split without editing code no test had run). Red first: the three backlog tests (check-lane-close, backlog-lane, backlog-brief) and this card staged alone, with the code set aside (aside-c3code.tar; the hook tests the working tree): red-3.out holds B1-B3, B2c-e, D1-D2, E1, E1b, E3, T7 and the T3/T2 re-pins (B, D, E) and G1-G6 and FB (G).

2026-12-11 (lane mctools540) red-3.out (refused, rc=1): 20 failed at their assertions, no import or syntax error: B1, B2, B2c, B2d, B2e, B3, D1, E1, E1b, E3, T7 and the T3/T2 re-pins (B, D, E) and G1, G2, G3, G4, G5, G6, FB (G). Passing before the code and kept as locks of today's behaviour: D2 (a LOW citing other paths still needs a verdict) and G2 record type (with REVIEW_FORM single at the launch commit a record task stays lens). G paths with no test (Sonnet-Grounder-540-Split section (c); no code added for them, RR-1056): the --outcomes single branch (form read at L), the save-report single-form branch in rule-lists.mjs, the E2 re-read of a moved quote at the Reviewed commit, backlog-lane boardForm() when the board file cannot be read, and the git reads check() passes to the close (reviewForm, newest, pathsOf, deleted) beyond the scenario cases.

2026-12-11 (lane mctools540) The first green attempt (green-3.out) failed two of this card's own new tests: G5 (backlog-brief --reviewer ran the close check's git reads in the process directory; fixed with process.chdir(root), as save-report does) and B2d (the test's extra commit used commit -a and so committed the card's closing status; fixed to commit src/a.ts only). B2d's red in red-3.out was therefore not at its designed refusal; red-3-B2d.out is a second real red attempt with the corrected test and the code set aside.

2026-12-11 (lane mctools540) Joined commit 3+4 landed as 08573419f (green-3b.out: 652 passed, GATE OK). Commit 5: the Spec 08 dated note after section 7 (G, B, D), the MCINC-8 append (I; the several-lane id check form, once) and the Spec 137 7.2 note (save-report FIX-CHECK and --dry-run, --reviewer, the single form); rule-lists-by-kind.md unchanged (page --check current).

2026-12-11 (lane mctools540) STATION PASS on 7219b7f16 (push-station pass file 7219b7f16a0f917021fe80ef05e368e609b91fc6.pass). Review range (--review-diff task-540) 166,378 characters (under 180,000). Output review in the lens form (the form at the launch commit f20990daa, which holds no REVIEW_FORM): code-review split by lens-input into 3 parts, run once each with context-r4.md; 16 findings (4 MED, 7 LOW, 5 NIT), listed in FINDINGS.md. Grounder owed: the lane does not rule on its own findings.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-540 (TOOLS.PROCESS), lane mctools540. Commit 1 f0fd6a606 (J): the loop gate exempts a pre-registration committed alone at the commit of a one-head merge (RR-1095). Commit 2 0f3816cf8 (A, H): the pin route runs drifting pin tests at the commit; the report-page expiry floor; budget re-measured within the unchanged limits (24.23 s, 35.02 s). Commits 3 and 4 joined 08573419f (B, D, E, G; ruled by Sonnet-Grounder-540-Split): a confirmed fix stands without round 2 (FIX-CHECK.md), LOW and NIT citing only docs/reports are piled by default, save-report --dry-run, and the review switch REVIEW_FORM (single by default, lens one value away, read at the launch commit). Commit 5 7219b7f16: the Spec 08 and Spec 137 dated notes and the several-lane id check in MCINC-8. STATION PASS on 7219b7f16; review range 166,378 characters; output review in the lens form (this lane's launch holds no REVIEW_FORM). Status BUILT, not DONE: DoD #7 (DONE evidence) and #9 (principles; the card names none) stay open.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 9 pile; grounder docs/reports/lanes/2026-12-11/mctools540/GROUNDER.md; triage docs/reports/lanes/2026-12-11/mctools540/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
