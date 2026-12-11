# Review context for task-540 (no plan id) written 2026-12-11 by backlog-brief.mjs (round 1)

## Task
task-540 TOOLS.PROCESS - the review switch (single reviewer by default, lens one value away), drifting pins in the commit quick run, no second output round, mechanical files, LOW and NIT piled, grounder dry run, fold at close (RR-1084, RR-1086)
status: LATER · milestone: m-3 · assignee: none · labels: LANE-RECORDS

## Description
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

## Acceptance criteria
- #1 (A) Staging a file a named drifting pin reads (a renderer file under the C-12 pin) makes the commit hook run that pin test; a test with a drifted pin refuses the commit. Proven red then green.
- #2 (B) A round-1 fix that touches non-test code, followed by a grounder confirmation and a passing STATION.pass, closes with no round 2. The close check refuses nothing for the missing round.
- #3 (C) A staged generated output whose writer --check is stale, or a test importing a Files-line file, joins the card's Files line with one dated note. A staged source, CSS, schema, contract or spec path is still refused by check-task-files.mjs. A test covers both.
- #4 (D) docs/reports/red-evidence/** is out of --review-diff output. A LOW or NIT lens finding on a non-code path is piled with a logged TRIAGE.md line and needs no verdict line. A LOW on src/lib, src/app, mobile/src, migrations or scripts still needs a grounder verdict.
- #5 (E) `save-report --dry-run` prints "would save" or the refusals of the real save, writes no file, and a test proves the refusals match the real run.
- #6 (F) A card close triggers one fold run without waiting for the launchd timer, with the same refusals; with the trigger off, the 1200 s job still works.
- #7 (G) A single exported setting has the values single and lens. With single, the close accepts a lane folder holding the single-reviewer file and the mechanical quote check, and does not demand lens files. With lens, it demands today's files. One test per position. The default is single.
- #8 (G, flip-back proof) Changing that one value in that one file, and nothing else, makes a lens-form lane close pass. A test commit shows the flip in both directions.
- #9 (H) A test fails when any `expires_at` in the report-page golden files is earlier than the floor. It is red when one fixture is set to 2026-12-11T12:00:00.000Z and green on the repo's data.
- #10 (I) The several-lane id-check form appears in 08_agents.md MCINC-8 once. 137_mcqueue.md:46 names it by pointer, not a copy. A text search finds one copy of the rule sentence.
- #11 Nothing is added that the card does not name (DoD form of task-538).

## Implementation Plan
#### PLAN-540-v1: TOOLS.PROCESS. The review switch (single by default, lens one value away), drifting pins in the commit's quick run, no second output round, LOW and NIT piled, the grounder's dry run, the expiry floor, the several-lane id line, and the commit-mode merge exemption of the loop gate (RR-1084, RR-1086, RR-1082, RR-1095).

Board HEAD da97968a1ced4fd353f1e3625cde5e17fadb48c4. The brief named 9a806961b. `git diff --stat 9a806961b da97968a1` touches only two card files (task-163/530 records), so every code and spec line cited here is identical at both heads.

Type fix. Lane mctools540, label LANE-RECORDS, milestone m-3, priority high. Lane folder: docs/reports/lanes/<date>/mctools540/.

Moved off this card, stated at the top: C, F and the red-evidence exempt row of D go to a third tooling card (section 9).

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

#### 0. Rules and rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md)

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

#### 1. Size (per item; GUESS, characters of review diff, -U3 with DIFF_ARGS)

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

#### 2. Running lanes and the landing rule (Spec 137 §7.4, :218)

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

#### 3. What changes, item by item (functions and lines at da97968a1)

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

#### 4. Tests written first (each red by a refused commit attempt that stages only the tests, saved as red-<n>.out; then green)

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

#### 5. Spec text: the one place each rule is written

**Spec 08**, one new line after 08_agents.md:375 (the end of §7, before the blank line :376), so lines from :376 on move by one (section 8). Text:

"   Dated note D (M-246, prior text kept; task-540, lane mctools540; operator, verbatim, RR-1084 "1-4 yes", RR-1086 "Let's just turn off the reviw output and do the grounder approach but it should be easy to flip it back on."):
(G, amends rule 4 for the output review of a build or fix task) the output review takes the form `REVIEW_FORM` in scripts/hooks/check-lane-close.mjs names at the lane's launch commit (absent: lens). With single, one separate full-access reviewer, launched with `backlog-brief.mjs --reviewer`, verifies each finding against the code and is the output grounder of record (GROUNDER.md, `Form: single`, `Reviewed: <sha>`, one verdict line per verified finding), and the close runs the quote check on its lines. With lens, the lens set and its separate grounder are as above. The flip is that one value; a lane keeps the form it launched with.
(B, amends the round-2 sentence of the task-437 note under rule 6) there is no second output round: a fix after the reviewed commit stands with a STATION.pass of the fix and a FIX-CHECK.md in which a separate grounder confirms each fixed finding on the fixed line; ROUND2.confirmedFixSkip false restores round 2.
(D, beside the task-399 note) a LOW or NIT finding whose cited path is outside real code (the 137 §7.1 code roots minus the test roots) is piled by default: it needs no verdict line, and TRIAGE.md carries its default pile line, which `--outcomes` prints."

**MCINC-8 (I)**, an append at the end of the :534 line (after the move, :535):

" Dated note D (task-540; RR-1082, operator, verbatim: "option 1"): a board carrying several folded lanes is checked in one run with `--lane <name>` once per lane, each named by a fold merge of the checked range; a name no fold merge names makes the check refuse to decide (exit 2)."

D is the lane's commit date. No 137 text: A, E and F need no rule change (RR-1084 item 1), and J is a gate fix within its rule's intention, with the code comment updated (decision 10).

#### 6. Commits (through the real hooks; every one carries `Task: task-540`; messages name rules in words, trap 3)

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

#### 7. Stop rules

- B0 finds a prereg with zero or two add commits.
- The re-measure exceeds 37.5 or 25.3.
- red-A2 is refused by a check other than the pin route.
- Any generator `--check` goes stale for a path not on the Files line. C is not built yet, so the lane asks for a grounder as today.
- Any test outside the B0 list turns red.
- The review diff is over 180,000 characters.
- `backlog-lane.mjs --dry-run` on a single-form fixture loses the compliance marker.

#### 8. Outside the repo (orchestrator or operator steps, not lane work)

- **lane-guard A2:** whether it accepts an Agent prompt printed by `backlog-brief --reviewer` like one printed by `--grounder` is NOT VERIFIED. If it refuses, the orchestrator edits ~/.claude/hooks/lane-guard.mjs after the fold, with the operator's word (the task-538 form).
- **The id check:** ~/Buildo-scratch/ids/check.mjs and its test are already changed. The orchestrator owns running check.test.mjs (I ran no test).
- **After the fold:** the orchestrator sends task-496 and task-100 the named fold commit and the section 2 steps, then lets their closes proceed (RR-1095).

#### 9. Not built on this card (carried)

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

#### 10. Acceptance (the card's AC, re-pointed; the orchestrator rewrites AC#3, AC#6 and the D part of AC#4 to the moved card)

- AC#1, AC#9: red-A1, red-A2, PT1-PT3, EF1.
- AC#2: B1-B3.
- AC#4 (pile half): D1, D2.
- AC#5: E1.
- AC#7: G1-G6.
- AC#8: FB with G1 and G2.
- AC#10: the MCINC-8 append, with 137:46 unchanged.
- AC#11: nothing beyond sections 3 and 5.
- New AC (J): a lane's commit of a one-head board merge that stages a new loop record and a prereg committed alone, in no record, passes the loop arm. An ordinary commit keeps today's rule (J1-J5).

#### Known traps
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

## Implementation Notes
(none)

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
- RR-0359 Nothing is folded before the grounder has ruled — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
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
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus — "proceed. Are there any more questions - Label all realted tasks McFix Final. Ensure the previously mentioned tasks outside this plan are either updated or deleted or kept" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1915)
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
- RR-0511 Review process trimmed: plan folds critical and high only; round 2 narrowed; generic plan review off; security on security items — "Let's do this as you recommended and then turn off the generic plan and if its easy just run security on security based items.  We need more data.  The other thing would it help if fable ran the plan and sonnet wrote. Thoughts or Fable plan and opus writes?" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2654)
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
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards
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
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
- RR-0763 task-498 four review parts; the houseplex floor and its migration cut from task-130 into its own card; one typed GO may cover migration 338 and the new migration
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
- RR-0786 icon approved; five counters; one dev pass; two GOs; the capture trap
- RR-0785 task-512 questions approved: two-tone wordmark, mock size, task-510 line, image script
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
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
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "Customer report returns nothing (page:null until MB-44)" is overtaken: the report shell, task-484, is BUILT (fold 09b43367a). "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "Report declaration generated from the catalogue, not designed (design-fit)" is overtaken: task-345 built the report page table that gives every gap of the approved report its task (fold cf2f16acf). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). RR-1001, asked "5. Move the cost card from the launch milestone into 1·D?", operator, verbatim: "5. y": the cost card, task-277, belongs to 1·D (m-3), not to the launch gate (the card's own milestone field is not changed by this note). RR-1001 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), asked "1. Merge into the 12 cards above?", operator, verbatim: "As per teh Questions. yes - but which milestone do they go into and is this updated". The 12 cards are a proposal in ~/Buildo-scratch/lanes-20261209/COVERAGE-MAP-20261209.md, not built and not yet placed in milestones. RR-1005 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5333), operator, verbatim: "Well let's stick with the side view images and then get the picture tuner and use the picture tuner to create them now." RR-1006 (:5338), verbatim: "We need to record this stadnardization policy as well.  This should be held in McFrotnend or McReport as our standard and the Mcokc report should note this as well - so there is no confusion". RR-1007 (:5344), verbatim in part: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design." The side view is a saved image on every option, and the standard is to be held in the McFrontend handbook; neither is written yet.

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
- RR-0359 Nothing is folded before the grounder has ruled (names RR-0359) — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus (names RR-0385) — "proceed. Are there any more questions - Label all realted tasks McFix Final. Ensure the previously mentioned tasks outside this plan are either updated or deleted or kept" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1915)
- RR-0511 Review process trimmed: plan folds critical and high only; round 2 narrowed; generic plan review off; security on security items (names RR-0511) — "Let's do this as you recommended and then turn off the generic plan and if its easy just run security on security based items.  We need more data.  The other thing would it help if fable ran the plan and sonnet wrote. Thoughts or Fable plan and opus writes?" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2654)

## Prior reviews and lane reports
### task-540 (this task)
- (none)

## Dependencies
- (none)
