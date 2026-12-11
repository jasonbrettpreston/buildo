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

Files: .husky/pre-commit-checks.sh, scripts/hooks/check-lane-close.mjs, scripts/hooks/check-task-files.mjs, scripts/analysis/backlog-lane.mjs, scripts/analysis/backlog-brief.mjs, scripts/analysis/backlog-fold.mjs, scripts/analysis/rule-lists.mjs, scripts/analysis/rule-lists.json, scripts/surfaces/report-checks.mjs, docs/specs/00-architecture/137_mcqueue.md, docs/specs/00-architecture/08_agents.md, src/tests/hooks-composition.infra.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/check-task-files.logic.test.ts, src/tests/backlog/backlog-brief.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, src/tests/backlog/backlog-fold.logic.test.ts, src/tests/backlog/rule-lists.logic.test.ts, src/tests/backlog/rule-lists-table.logic.test.ts, src/tests/surfaces/report-page-expiry-floor.logic.test.ts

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
