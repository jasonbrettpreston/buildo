---
id: TASK-493
title: >-
  TOOLS.LANE-LIFE Spec 137 A lane's life section and the fold command, phone
  tests at commit, the Spec 135 short-notes form, and five lane-tool defects
status: LATER
assignee: []
created_date: '2026-12-03T14:17:00Z'
updated_date: '2026-12-03T15:13:00Z'
labels:
  - LANE-RECORDS
  - tooling
milestone: m-3
dependencies: []
priority: high
type: fix
ordinal: 186210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TOOLS.LANE-LIFE: the lane rules in one place in Spec 137 with a fold command that follows them, phone tests at commit, the Spec 135 short-notes form, and the lane-tool defects found on 2 and 3 December.

type: fix

Files: docs/specs/00-architecture/137_mcqueue.md, scripts/analysis/backlog-fold.mjs, src/tests/backlog/backlog-fold.logic.test.ts, scripts/hooks/check-lane-close.mjs, src/tests/backlog/check-lane-close.logic.test.ts, scripts/analysis/backlog-lane.mjs, src/tests/backlog/backlog-lane.logic.test.ts, scripts/analysis/rule-lists.mjs, scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists-table.logic.test.ts, scripts/analysis/backlog-brief.mjs, src/tests/backlog/backlog-brief.logic.test.ts, scripts/board/board-commit.zsh, src/tests/backlog/board-jobs.logic.test.ts, docs/reports/generated/rule-lists-by-kind.md

Why (operator, verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0694 "yes to two cards for the tooling". RR-0698 "We should ride it on a tooling card - and add it to the spec". RR-0699 "Yes, add this. Just to confirm this will simplify teh rules but does it also contain launching a lane and generating a brief, what a clsoe must contain and what a session is refused outright.  Can we also clarify if this is accruate that SPEC 137 is the McLane policy". RR-0704 "4,. y 5. y 6. y". RR-0693 "2 yes" (keep the 33.2 s commit cap; re-measure, re-pin only if the fresh measure exceeds it). Earlier: "it seems like we are forgetting the basic rules of how to use the lanes effectively every session".

Scope:
1. Spec 137 gains one section, "A lane's life", stated as the McLane policy: launching a lane and generating its brief; what a close must contain; what a session is refused outright; fold (a merge commit on the board, board as first parent; close before fold; a running lane does not merge another lane's fold); push (no push while a lane is between its last review round and its close). No second copy of a rule that Spec 08 already holds: the section points to it.
2. A fold command in the repo that does the fold by those rules: names the lanes between a review and their close and refuses while any is; merges with no fast-forward; runs the generators for generated files; commits through the real hooks.
3. .husky/pre-commit runs the whole phone suite when phone files are staged, in the untimed tail (RR-0704 item 5); the cap stays 33.2 s; CLAUDE.md gains one dated sentence saying pre-commit also runs the phone tests (RR-0704 item 6).
4. Spec 135 short-notes form (RR-0704 item 4; RR-0681): line 17 keeps only the next id and the newest note; older notes move to a history section in the same file; Spec 136 regenerated.
5. Lane-tool defects, each with a red test first:
   - the close check asks for a false "Review round N+1" line when the round line was committed before a test-only close (check-lane-close.mjs, tasks 481 and 490);
   - the launcher's --main default points at a stale copy, so mobile/node_modules links old packages (backlog-lane.mjs);
   - plan-prep review refuses a second round with no stated way to re-make it (task-82, 2026-12-03);
   - the plan grounder may cite the card, whose path has spaces the gate cannot parse and whose text moves at the fold (task-82): the brief text and the check say code and rule lines only;
   - the grounder's file has no required validation section (task-481);
   - the loop-records comment in scripts/analysis/rule-lists.json (the ":39" cite and the "clean merge" wording, task-490 grounder notes); the sentence at backlog-lane.mjs:209.

6. Added by RR-0711 (operator, verbatim: "Where is the tooling card in the queue? this is critical to get teh system working properly - to also resolve these issues? The waste is that many findings repeat from card to card: a count that needs a second re-pin, generated files missing from the file list, commit-message ids the gate refuses, wrong line numbers. The planner could be told these up front."): a known-traps list for planners, one repo text printed into every planner brief and checked at the plan review; and the plan-stage snags of 3 December: a stated flag that raises the lens size bound for one run and records it (RR-0710 "No need to ask"), and a card with no type caught at the first step.

Plan-stage cut (PLAN-493-v2 sections 9 and 10; put to the operator, not yet ruled): with item 6 the card measures about 162,000 characters, so items 3 and 4 are planned as a second card that launches after task-491 and task-492 fold. Until he rules, this card builds items 1, 2, 5 and 6 and items 3 and 4 stay owed here.

Not in scope: any new rule not named above; a commit-cap change unless the fresh measure exceeds 33.2 s.

Size: the plan must measure it. If it is over two review parts (about 160,000 characters of diff), the plan says where it cuts into two cards and the orchestrator brings that to the operator.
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
Plan id: PLAN-493-v2

Planner: read-only planner. I am not the lane and not the grounder.

Head read: wf2/board at ad7082792 (/Users/brettpreston_macmini/Buildo-wt-board).
- v1 was read at 5e2a9dc0f. Since then the board gained only records commits and the fold a3e3eb653 (task-82: rows.js, split.js, prereg-MB-114-1.json, one new test).
- A `git diff --stat 5e2a9dc0f HEAD` over scripts/analysis, scripts/hooks, src/tests/backlog, src/tests/hooks-composition.infra.test.ts, .husky, CLAUDE.md, docs/specs/00-architecture, docs/specs/02-web-admin and docs/reports/generated shows no change. Every v1 code cite below still holds.
- The ruling file (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, "MD" below) is only appended to, so the earlier MD cites hold.
- I wrote no file. I ran no test, hook, generator, checkout or database command, and opened no env file. I used git reads, grep, Read and `node -e` reads of committed JSON.

## 0. What changed from v1

**New rulings:**
- RR-0711 (MD:3664-3667): the card is critical and moves up now. Two scope items join: the known-traps list for planner briefs, and the plan-stage snags of the day (the lens size bound and a missing card type).
- RR-0710 (MD:3660-3662): when a hand-written plan is over the size bound, the orchestrator raises the bound for that round without asking, and logs it.
- RR-0708 (MD:3648-3653): the orchestrator read its "yes to all" as covering "task-493 launches only after task-491 folds". RR-0711 overrides that order: the card launches now.

**Size:** with the three additions the card is about 162,000 characters. That is over the two-part line, so it is cut, following the coordinator's rule:
- **Card A (this card, task-493, planned in full below):** the fold command, the Spec 137 section with the known-traps list, the plan-prep fixes (new round, size bound, card type), the grounder cite rule, the round-numbering defect, and the other v1 tool defects (--main, the validation section, the rule-lists.json wording).
- **Card B (new card, §10):** phone tests at commit, the CLAUDE.md sentence, and the Spec 135 short notes.

**Collisions:** card A touches none of the paths on task-491's or task-492's Files lines (§6). It launches now beside them. The one real collision of v1 was Spec 135 line 17; it is in card B.

**DoD cites at this head:** 08_agents.md :500, :528, :545; 137_mcqueue.md :125, :98, :77; 124a :992; CLAUDE.md:32; MCBYLAWS-QUEUE.md :104, :107.

## 1. Rules quoted first

All rulings are in MD (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), operator words verbatim.

- RR-0711 (MD:3665): "Where is the tooling card in the queue? this is critical to get teh system working properly - to also resolve these issues? The waste is that many findings repeat from card to card: a count that needs a second re-pin, generated files missing from the file list, commit-message ids the gate refuses, wrong line numbers. The planner could be told these up front."
- RR-0710 (MD:3661): "of course - that's part of the protocol Decision for you. ... No need to ask".
- RR-0694 (MD:3579): "yes to two cards for the tooling".
- RR-0698 (MD:3597): "We should ride it on a tooling card - and add it to the spec".
- RR-0699 (MD:3601): "Yes, add this. ... does it also contain launching a lane and generating a brief, what a clsoe must contain and what a session is refused outright. Can we also clarify if this is accruate that SPEC 137 is the McLane policy ...".
- RR-0688 (MD:3547): "1. yes 2. yes 3. yes". Item 2: no push in the window. Item 3: the review range stays within the default size.
- RR-0691 (MD:3564): no phases.
- RR-0672 (MD:3441): "1 yes as long as these dont circumvent the interntion of the rules".
- RR-0429 (MD:2202-2203): "Keep notes short."
- RR-0704 (MD:3631) and RR-0693 (MD:3574): these now govern card B.
- Spec 08 :500 "Every lock is proven in BOTH directions". Spec 08 :528 "Red tests first, then the code, through the real hooks."
- R-IZ (124a:992): "no change adds a tool, field or rule its card or ruling did not name".
- Spec 137 :52: "Line numbers in this page ... are a hint; the section or note name is the pointer".
- Orchestrator items, not rulings: 32 (MD:3576), 34 (MD:3586), 35 (MD:3603), 37 (MD:3618-3622), 38 (MD:3623), 39 (MD:3624).
- Principles served: simple, standardized, understandable, accurate.

## 2. Facts found (by reading)

**Protected paths.**
- rule-lists.json:29: check-lane-close.mjs, rule-lists.mjs, rule-lists.json, backlog-lib.mjs, deepseek-review.js, .husky/*. Such a path may not change in a commit that closes a task (check-lane-close.mjs:886-888).
- mcbylaws/protected-paths.json:32 also protects .husky/*, precommit-budget.json and Spec 135. These matter only at push, where the operator's tty y is asked (gate.mjs:580-584). The commit takes the fast path (gate.mjs:264-266).
- Card A touches rule-lists.mjs, rule-lists.json and check-lane-close.mjs. They land in work commits; the close is records-only (:978-983).

**Keys every lane's close compares with the board** (:894): base_ref, finished_statuses, protected_paths, exempt. Card A edits only one $comment line of rule-lists.json, so no running lane is forced to merge it.

**Round defect.** :317-319 sets n = 1 + the count of "Review round N:" lines in HEAD's Final Summary. On a test-only skip (roundSkip :527, used at :645-649) the folder's GROUNDER.md and TRIAGE.md are still round 1's. So a round-1 line committed earlier makes the check ask for "Review round 2" with the same counts and paths. Seen on:
- task-490 card lines 330 and 332;
- task-481 card lines 576 and 580.
- A real later round names the files moved out (task-484:686).

**plan-prep refusals.**
- rule-lists.mjs:660-661 refuses a second round and names no route.
- :758-759 says "remove it by hand".
- :650 refuses a card with no type, without the command that fixes it.
- Each plan lens call is bounded at 120,000 by deepseek-review.js:35 (DEEPSEEK_REVIEW_MAX_CHARS). Lens-input splits by the same value (rule-lists.mjs:403).
- plan-prep passes the ambient environment to both (rule-lists.mjs:612, :616, :667). So a raise today is silent and leaves no record in FINDINGS-PLAN.md (:699-700). FINDINGS-PLAN.md is read by no script (grep).

**Card type hole.**
- backlog-lane.mjs:90-91 runs the plan gate only for type build or fix.
- resolveTask checks the milestone only for build or fix (rule-lists.mjs:282).
- lensSet treats a typeless card as non-code (:196-197).
- So a code card created with no type (task-491 was, per RR-0711's reading at MD:3667) would launch with no plan gate and close with no output lens set.
- In src/tests/backlog/backlog-lane.logic.test.ts, 32 of the 43 fixture() calls leave the type empty.

**Grounder cites.**
- VERDICT (:67) needs `\S+?:\d+`, so a card path with spaces surfaces only as "no complete verdict line" (:405). A lane report is refused at :412.
- grounderErrors is shared by the close (:670), the plan gate (:759) and --outcomes.
- The brief sentence is at backlog-lane.mjs:199.
- No committed GROUNDER*.md cites a path starting with backlog/ (grep of docs/reports/reviews/*/GROUNDER-PLAN.md and docs/reports/lanes/*/*/GROUNDER.md).

**Validation section.** Asked for at backlog-lane.mjs:201 and pinned at backlog-lane.logic.test.ts:1053. Checked nowhere.

**--main.**
- backlog-lane.mjs:45 defaults to ~/Buildo. Its mobile/node_modules/expo is 54.0.34, while the board's mobile/package.json pins ~58.1.0; the board's own copy holds 58.1.0.
- The board's root node_modules is a link to ~/Buildo/node_modules, so only the mobile link changes.

**Wording.**
- backlog-lane.mjs:209 says "the hooks always allow them", which is false since task-490.
- rule-lists.json:23 cites :39 (not the comparison) and says "merge commit" where a clean merge commit is meant. Sources: docs/reports/lanes/2026-12-02/mctool490/GROUNDER.md:29-30.

**Running lanes, by reading.**
- 32 board tasks are RUNNING. 22 have old branches with review files but no live worktree.
- Live worktrees are listed by `git worktree list --porcelain`.
- Take notes (backlog-lane.mjs:124) carry "lane X, worktree W, branch B", and branch names vary.
- mcengine82 has folded (a3e3eb653). task-491 and task-492 are LATER, prepped, not launched.

**Board auto-commit.** board-commit.zsh:10-13 commits anything under backlog/ with its own message and has no MERGE_HEAD check.

**Planner briefs.**
- The repo generates none. Today the orchestrator writes them by hand.
- backlog-brief.mjs writes the lane ticket and the review context context-rN.md, which is also the plan review's input (rule-lists.mjs:664, :671).
- check-task-files.mjs:6 says the first Files line wins. task-491 and task-492 each carry two Files lines on the card. Their context-r1.md: lines :16 and :369, and :12 and :543.

**Cap test (RR-0429).**
- src/tests/backlog/rule-lists.logic.test.ts:1003-1010 caps the joined tooling-kind input at 3 files over FILES_423 (:991). Its lists come from Spec 08 sections; queue-137 is attached to no row (Spec 137:138).
- Card A does not edit Spec 08. Spec 137 §7 is kept short anyway.
- The new §7.6 gets its own cap test (§4).

**System map.** Spec 137 has no Target Files section. generate-system-map.mjs:89-103 falls back to backticked src/(lib|app|components) paths and backticked src/tests/*.test.ts paths. §7 therefore backticks no src/ path.

**lane-guard refusals** (~/.claude/hooks/lane-guard.mjs; not to be edited):

| Rule | Line | Refuses |
|---|---|---|
| R1 | :32 | read of .env |
| W1 | :35-36 | write of .env, or of a lock, HELD or STOP file |
| G1 | :37-44 | code under src, scripts, mobile or migrations of a worktree not at Implementation |
| A1 | :52 | an Agent model other than sonnet or opus (fable only on Plan) |
| A2 | :54-67, :76 | a lane brief not made by brief.mjs |
| A3 | :68-75 | a lane write scope naming a worktree not at Implementation |
| B1 | :84-86 | forbidden whole step names |
| B2 | :95-100 | writing, moving or removing a lock, HELD or STOP file |
| B3 | :102-104 | naming .env in a command |
| B6 | :106-107 | npm test |
| B4 | :121 | reset, stash |
| B4 | :122 | --no-verify, --amend |
| B4 | :123 | push |
| B4 | :124 | worktree remove |
| B4 | :134 | rm of a worktree |
| B5 | :125-131 | switch, checkout or restore in a protected or unclaimed worktree |

Python is refused by block-python.sh (:14).

## 3. The change, in build order (card A; lane mctool493)

**D1. Round line** (check-lane-close.mjs:317-319, close mode only).
- Build rest = "<a> fixed, <b> task, <c> ruling, <d> wontfix, <e> pile; grounder <grounderPath>; triage <triagePath>".
- When n > 1 and HEAD's Final Summary already holds the whole line "Review round ${n-1}: ${rest}", the required line is that existing line.
- Plan mode (:767-774) is unchanged.
- RR-0672: the review binding does not change. Every output must still bind at HEAD, or pass the test-only skip with STATION.pass (:642-650). GROUNDER.md must still hold a Ruled line matching each output (:392-399).
- Equality holds only when the prior line names the same in-folder grounder and triage paths. A real round 2 names the moved-out round-1 files (backlog-lane.mjs:198; task-484:686), so it still needs its own line.

**D2. Grounder cites.**
- grounderErrors (:402-412):
  - When the strict parse fails, a loose parse `^\s*[-*]?\s*(\S+)\s+(CONFIRMED|REJECTED|CONFLICT)\s+(.+?):(\d+)\s+"` checks the path. A path with a space gets: "finding <id> cites "<path>", a path with a space (a backlog card): cite the code, test, spec or hook line the finding is about, by a repo path without spaces; a card's text moves at the fold".
  - A cite under `backlog/` is refused as "a backlog card or board record".
- The :36 comment says the same.
- backlog-lane.mjs:199: "(the quote is checked against the repo, a lane report may not be cited)" becomes "(the quote is checked against the repo; cite a code, test, spec or hook line by its repo path, which has no spaces; a lane report or a backlog card may not be cited: a card's path has spaces and its text moves at the fold)".

**D3. plan-prep review --new-round** (rule-lists.mjs:659-661).
- Without the flag, the refusal names `node scripts/analysis/rule-lists.mjs plan-prep review --task <id> --lane <lane> --new-round`.
- With the flag it refuses when:
  - (i) there is no earlier plan-*.txt;
  - (ii) an earlier plan-*.txt or in-plan-*.txt is not committed and unmodified at HEAD;
  - (iii) HEAD holds no GROUNDER-PLAN.md with a last Plan line;
  - (iv) that Plan line equals planHash of the task now (check-lane-close.mjs:690-693): the plan is unchanged.
- Otherwise it removes `^(in-)?plan-.*\.txt$`, prints "removed N files of the earlier round (in history at <HEAD>)", and continues.
- The commit phase's `git add -- <ev>` (:791) stages the removals.
- RR-0672: a round is re-made only on a changed plan whose old round is in history. This is the precondition item 38 applied by hand.

**D4. plan-prep post --new-round** (:758-759; own commit, depends on Q5).
- With the flag, the plan field minus its "Plan review round N:" lines and its outcome lines (`<id> CRITICAL|HIGH|MED <word>`) plus the new block is written with one `backlog task edit --plan`.
- Without the flag, the refusal names the flag.

**D5. plan-prep review --max-chars N** (item B).
- A positive integer, else exit 2. It sets DEEPSEEK_REVIEW_MAX_CHARS=N in the environment of the lens-input spawns and of every review spawn, and the printed command lines show it.
- An ambient DEEPSEEK_REVIEW_MAX_CHARS that differs from the flag (or is set without the flag) is refused: "set the bound with --max-chars N so the raise is on record (RR-0710)". There is no silent raise.
- The result line (:701) gains "bound N".
- FINDINGS-PLAN.md gains a first line "Size bound: N (plan-prep review --max-chars; RR-0710)", or "Size bound: 120000 (default)".
- A failed review call whose output says the prompt is over the bound gets a failure message (:694) that also names `--max-chars <n>`.
- A lens-input failure (:685) names it too.

**D6. Card type** (item C).
- (i) The first step: the new planner brief (D8) refuses a card with no type: "task-N has no type: set it first with backlog task edit task-N --type build (or fix); a card with no type gets no plan review and no launch gate".
- (ii) plan-prep review's refusal (:650) carries the same command.
- (iii) backlog-lane.mjs refuses, before any write, a task with an empty type whose Files line names a src/, scripts/, mobile/ or migrations/ path. This closes the hole in §2 (RR-0672). Record and doc cards with no code path are untouched.
- The backlog-lane.logic.test.ts fixture default becomes `type: 'check'`; `type: ''` asks for the typeless case. A check card is non-code like a typeless one (lensSet :197) and has no plan gate (:90-91). The no-Files case at :585 keeps its refusal.

**D7. Known traps** (item A).

Recommended form: one repo file, which a generator prints to the planner and a check enforces at the first mechanical step. This is the enforced form, not the pasted one (RR-0672).
- The one file: Spec 137 §7.6 (text in §5). It is the McLane policy home and findable.
- rule-lists.mjs exports `knownTraps(root)` → { text, line }, where line = "Known traps: Spec 137 §7.6 sha256:<first 12 hex of sha256 of the squashed section text>".
- **D8 the planner brief:** `node scripts/analysis/backlog-brief.mjs --task task-N --lane <planned lane> --planner`. It lives beside the lane brief tools.
  - It prints the board HEAD sha, the card view command, the Files-once rule, the §7.6 list verbatim, and the line the plan must carry.
  - It writes no file: no context-rN.md, no ticket.
  - It refuses a typeless card (D6 i).
  - The orchestrator's planner prompt is this output. Planners are read-only Agent types, which A2 exempts, so the hook cannot force it.
- **The enforcement:** plan-prep review refuses a plan field that lacks the exact current line, and prints the expected line. A missing §7.6 is also refused (fail closed).
  - Plans already prepped (task-491, task-492) are untouched.
  - A plan re-reviewed after the fold carries the line.
- **The cap:** a test caps §7.6 at 15 numbered items, each one line of at most 320 characters, each with a source `path:line`.
- **How the list stays current:** a trap joins when a plan grounder confirms the same kind of finding on two cards. When the list is full, one leaves in the same docs commit; the cap forces the choice. The hash line makes every new plan cite the version it was checked against.

**D9. --main and validation.**
- backlog-lane.mjs :45 becomes `str('main', board)`, and the usage text at :3 and :17 says so.
- check-lane-close.mjs gains `export const VALIDATION_LABELS = ['plan','findings','descriptors','milestone','exploit','red-green']`.
- In closeErrors after :670, for a build or fix task with i.validationRequired, GROUNDER.md must hold a "## Validation" section with one line `- <label>: <text>` per label. One refusal line names the missing labels.
- check() sets validationRequired when `git show L:scripts/hooks/check-lane-close.mjs` holds that export (the task-438 precedent, :17-18). A lane launched before the fold is not held to it.
- backlog-lane.mjs:201 gains: "a Validation section headed "## Validation": one line per duty, "- <label>: <what it read (file:line), or none>", labels plan, findings, descriptors, milestone, exploit, red-green (the close refuses a missing label)". The phrase "Validation section" is kept for the :1053 pin.

**D10. Wording.**
- rule-lists.json:23: "(:39, :287, :369)" becomes "(:287, :369)", and "by a merge commit skips" becomes "by a clean merge commit skips".
- backlog-lane.mjs:209: "(records the lane writes itself, the hooks always allow them)" becomes "(exempt paths: records the lane writes and generated or gate-checked files, each with its proving check in scripts/analysis/rule-lists.json; the hooks always allow only the task file, docs/reports/reviews/<task>/ and docs/reports/lanes/, so any other exempt path committed beside code stays on the Files line)".

**D11. The fold command: scripts/analysis/backlog-fold.mjs** (new; built last; depends on Q1, Q2, Q3).

`node scripts/analysis/backlog-fold.mjs --lane <name> [--board ~/Buildo-wt-board] [--branch <b>] [--body <file>] [--dry-run]`
- The branch is taken from the take note, else `wf2/<name lowercased, bl- removed>` (backlog-lane.mjs:38, :44).
- Every git call uses gitFreeEnv().
- Exit codes: 2 usage; 3 refused, one line, nothing written; 1 failed after the merge began; 0 folded.

Refusals, all before any write:
1. The board is not on branch wf2/board.
2. A dirty board: any `git status --porcelain --untracked-files=all` line except the node_modules links (the backlog-lane.mjs:84 filter), an index.lock, or a MERGE_HEAD.
3. The lane branch is missing, or its tip T is already an ancestor of HEAD.
4. Close first, then fold: the board task held by @lane-<name> is not BUILT or DONE in T's tree.
5. The review-to-close window:
   - A running lane is a board task in RUNNING with an @lane-X assignee whose branch is checked out in a live worktree W. The 22 dead branches have no worktree, so they do not count.
   - It is in the window when W holds, on disk, tracked or not, `docs/reports/lanes/*/X/(in-)?out-*.txt` and its task in W is not finished.
   - Each such lane is named with the path.
6. Conflicts: `git merge-tree --write-tree --name-only --no-messages HEAD T` exits 1. Any conflicted path outside the generated set G is refused and listed; those are resolved by hand in a merge commit of the same form.

The generated set G, found by reading, with no new registry:
- (i) each list in the board's rule-lists.json whose `generated_by` is a script: Specs 132, 133 and 136. Each is written by `node <generated_by> --write`, as the output's own header says (132:9, 133:9, 136:9).
- (ii) docs/reports/generated/rule-lists-by-kind.md, written by `node scripts/analysis/rule-lists.mjs page --write` (rule-lists.mjs:556).
- (iii) docs/specs/00-architecture/00_system_map.md, written by `node scripts/generate-system-map.mjs` (CLAUDE.md Prime Directive 2).
- A writer runs only when its output is tracked.

Steps:
1. `git merge --no-ff --no-commit T`. It is never a fast-forward.
2. Run the G writers and `git add` each output that changed.
3. `git commit -F -` through the real hooks: pre-commit, then commit-msg. No --no-verify.
4. Verify that HEAD^1 is the old HEAD and HEAD^2 is T.
5. On a failure, `git merge --abort` (Q2), print the hook's last lines, exit 1.

The message:
- Subject: "Merge <branch> (<T>) into wf2/board: fold <task-N>, <title>, <STATUS>".
- Body: the --body text, then a line naming the command and Spec 137 §7.4.
- Trailers: `Task:` plus the union over HEAD..T of the Operator-Ruling, McFrontend-Task and McBylaws-Task trailers. This is the remedy for the 09b43367a refusal.

It never pushes. It prints the lanes in the window at the end. It runs no reset, stash, checkout, switch, restore, amend, --no-verify, --force or push.

**D12. board-commit.zsh** (only if Q1 is yes). After :10: `[ -e "$(git rev-parse --git-path MERGE_HEAD)" ] && warn "a merge is in progress (a fold); board edits left for the next run"`.

**D13. Spec 137 §7.** Appended after the last line (§6), so no line moves. Full text in §5.

## 4. Tests first: red on the parent, then green

The red form: commit only the test file and the task file through the real hooks. The pre-commit related run (.husky/pre-commit:85) refuses, and the lane saves its output as red-<item>.out.

**check-lane-close.logic.test.ts**
- R1, red: fixture option priorRoundSame. HEAD's Final Summary holds "Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder ${LD}/GROUNDER.md; triage ${LD}/TRIAGE.md" and the closing block is round 1, so the close exits 0. The parent refuses /Review round 2: 1 fixed/.
- R2, green on both:
  - a "2 fixed" prior line still requires round 2;
  - the :907 priorRound case ("grounder x; triage y") is unchanged;
  - an outcomeErrors call in plan mode with an equal prior line still requires round 2.
- G1, red: a cite of "backlog/tasks/task-7 - Lane work.md:3" is refused /a path with a space \(a backlog card\)/.
- G2, red: a cite of backlog/config.yml:1 is refused /backlog card or board record/.
- V1, red: with L holding the VALIDATION_LABELS export, a GROUNDER.md with no "## Validation" is refused naming the six labels, and all six pass. Without the marker at L it is not required (green on both).

**backlog-lane.logic.test.ts**
- M1, red: a dry run without --main prints `ln -s <board>/mobile/node_modules ...`.
- E1, red: an exempt Files entry prints the new :209 sentence.
- A brief pin, red: "## Validation", the six labels, and "a backlog card may not be cited" in the build and fix briefs.
- TY1, red: a typeless task with a code Files line is refused /has no type.*--type build/. Controls: typeless docs-only passes; check passes.
- TY2, red: plan-prep review on a typeless card prints the command.
- NR4b, red: a committed old round and a committed GROUNDER-PLAN.md whose Plan line ≠ the task hash. `review --new-round` exits 0, the old files are gone on disk and present at HEAD.
- NR4c: an equal Plan line is refused /unchanged/.
- NR4d: no GROUNDER-PLAN.md is refused.
- NR4e: an uncommitted old file is refused.
- Case 4 also matches /--new-round/ (red).
- NR9c, red (D4): `post --new-round` leaves one round line with the new counts. 9b names the flag.
- MC1, red: `review --max-chars 130000` with a stub --review-bin that records DEEPSEEK_REVIEW_MAX_CHARS. Every call sees 130000, the result line holds "bound 130000", and FINDINGS-PLAN.md line 1 is "Size bound: 130000 ...".
- MC2: --max-chars 0 or abc exits 2.
- MC3, red: an ambient 130000 without the flag is refused /--max-chars/. Control: ambient equal to the flag passes.
- MC4, red: a stub call failing "over the 120000 bound" gives a message naming --max-chars.
- KT3, red:
  - a plan without the "Known traps: Spec 137 §7.6 sha256:" line is refused, and the refusal prints the expected line;
  - with the line it passes;
  - a stale hash is refused.
- prepFixture copies the real Spec 137 into the fixture board and puts the line in its fixture plan.

**backlog-brief.logic.test.ts**
- KT1, red, the cap:
  - the real Spec 137 has "### 7.6 Known traps for planners" with 1..15 numbered lines, each ≤ 320 characters and each matching `\S+:\d+`;
  - a planted 16th line fails the predicate.
- KT2, red: `--planner` prints every §7.6 line verbatim and the line equal to knownTraps(root).line, and writes no file (directory listing unchanged).
- TY3, red: `--planner` on a typeless card refuses with the --type command.

**rule-lists-table.logic.test.ts**
- W1, red: the loop $comment line does not match /\(:39, / and holds "by a clean merge commit skips pre-commit". A planted ":39" fails.

**backlog-fold.logic.test.ts** (new; the backlog-lane test form)
- Fixture:
  - a makeProject() board on wf2/board with git config user.name;
  - a fixture rule-lists.json whose list has generated_by scripts/gen.mjs (writes docs/gen.md from docs/src.txt);
  - lanes made with `git worktree add -b` plus a take note;
  - .git/hooks recorders.
- Every case is red on the parent, where the script is missing.
- F1: a dirty board (modified, untracked, MERGE_HEAD) is refused; HEAD is unchanged.
- F2: a lane RUNNING at its tip is refused "close first".
- F3: another live RUNNING lane with an untracked in-out-code-review-p1.txt is refused, naming it. Controls:
  - the same lane BUILT;
  - a RUNNING task whose branch has out files but no worktree;
  - a lane with no review files.
- F4: board HEAD is an ancestor of T, and the fold still has 2 parents: ^1 the old HEAD, ^2 T.
- F5: a hand-file conflict is refused before any write. A docs/gen.md-only conflict folds, and the file equals the generator's output.
- F6: the hook markers exist after a fold. A refusing pre-commit gives exit 1, no MERGE_HEAD, a clean status and HEAD unchanged (the Q2 path).
- F7: a bare remote's ref is unchanged after the fold. Source canary: the script text holds no 'push', reset, stash, checkout, switch, restore, --amend, --no-verify or --force, and a planted one fails.
- F8: the message holds Task: and the union of two Operator-Ruling trailers.
- F9: --dry-run writes nothing.

**board-jobs.logic.test.ts** (only if Q1 is yes)
- J1, red: with MERGE_HEAD present the job commits nothing and logs a WARN line.

**Green:** the pre-commit related run of each work commit; the full suite through the push station after the last work commit.

## 5. Proposed Spec 137 text (D13), whole

```
## 7. A lane's life (the McLane policy)

Operator, 2026-12-02, verbatim (RR-0699, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md`:3601): "Yes, add this. Just to confirm this will simplify teh rules but does it also contain launching a lane and generating a brief, what a clsoe must contain and what a session is refused outright.  Can we also clarify if this is accruate that SPEC 137 is the McLane policy - very clear - when I say McLand policies these are reviewed." RR-0698 (:3597): "We should ride it on a tooling card - and add it to the spec". RR-0711 (:3665): "The planner could be told these up front." Written by task-493.

**This page is the McLane policy.** "McLane policies" means this page: the McLane note in §1, the rules in §4 and this section. The review rules stay in Spec 08 (§5.3 adjudication, §7 rules and economics, §11 grounded verification); this section points to them and does not copy them. Where a tool and this text differ, the tool's refusal is what happens and the difference is carded.

### 7.1 Launch and brief
A card is created with its type (build or fix for code). Its planner gets `node scripts/analysis/backlog-brief.mjs --task task-N --lane <name> --planner`, which carries the known traps (§7.6). The plan review is made with `node scripts/analysis/rule-lists.mjs plan-prep review|post|commit`; a changed plan is reviewed again with `--new-round`; a plan over the size bound is reviewed with `--max-chars N`, recorded in FINDINGS-PLAN.md (RR-0710). `node scripts/analysis/backlog-lane.mjs --task task-N --lane <name>` takes the task, makes the worktree, links node_modules from the board checkout, writes the ticket and review context (`scripts/analysis/backlog-brief.mjs`) and prints the brief, the lane's only instruction. Before any write it refuses a task not LATER or WAITS, a code task with no type, a board dirty outside backlog/, an existing worktree or branch, a Files line no row of `scripts/analysis/rule-lists.json` matches, and a build or fix task whose checked plan is not on the board (planGateErrors in `scripts/hooks/check-lane-close.mjs`). The Files line is written once, in the Description, and names every path the work changes, generated outputs included (`scripts/hooks/check-task-files.mjs`); queue rows are written by the orchestrator on the board (RR-0690 decision 4). A review range stays within about 80,000 characters of diff per part, two parts at most, no phases; a larger piece is its own card (RR-0688 item 3, RR-0691); a size ruling is made once per card (RR-0688 item 1, RR-0702). A gap becomes a line on an existing card; a new card replaces part of a running card or is asked for (RR-0694); OPT(date) follows a passed plan review (RR-0695).

### 7.2 What a close contains
What Rule 3 as amended and the notes under it in §4 require; `scripts/hooks/check-lane-close.mjs` is the check and its refusal names what is missing. `--review-diff task-N` prints the range the review covers; `--outcomes <lane report dir>` checks the grounder file before the closing session (the lane practices, §4 note 2026-12-02). The review and grounding rules are Spec 08 §5.3, §7 and §11. A change to the check, its table, the review tool or the hooks lands in a commit before the close (`protected_paths` in the table).

### 7.3 What a session is refused outright
A hook outside the repo (LOCAL `~/.claude/hooks/lane-guard.mjs`) refuses before the tool runs: an env file read, written or named in a command (R1, W1, B3); a lock, HELD or STOP file written, moved or removed (W1, B2); code written in a worktree whose `.cursor/active_task.md` is not Implementation, or a lane whose write scope names one (G1, A3); an Agent call whose model is not sonnet or opus (fable only for a planner) (A1); a lane Agent without a brief made by brief.mjs (A2); a forbidden step name written whole (B1); git reset, stash, commit --amend, --no-verify, push, worktree remove, and rm of a worktree (B4); git switch, checkout or restore in a protected or unclaimed worktree (B5); the full suite from a session (B6). Python is refused by `block-python.sh`. In the repo every commit goes through the real hooks (Spec 08 §11.8 MCINC-4); a refusal is met by its own named remedy or the work stops, and no tool gets round the intention of a rule (RR-0672).

### 7.4 Fold
`node scripts/analysis/backlog-fold.mjs --lane <name>` folds a lane into the board. Close first, then fold: it refuses a lane whose task is not BUILT, a dirty board, and any fold while a running lane (a RUNNING task whose branch is checked out in a worktree) holds review inputs and has not closed. It merges with no fast-forward, the board as first parent, so every running lane keeps its launch commit (launchCommitOf in the close check reads the board's first-parent chain); it regenerates the generated files (the documents whose `generated_by` in the table is a script, the rule-lists page, the system map) and commits through the real hooks; a conflict in a hand-written file is refused and resolved by hand in a merge commit of the same form. It never pushes. A running lane merges another lane's fold before its own close only when that fold touches none of its covered paths, because its close would review that diff again (coverageOf); it merges a named board commit, never "the latest tip".

### 7.5 Push
The operator pushes (B4). No push while a lane is between its review inputs and its close (RR-0688 item 2, :3547 "1. yes 2. yes 3. yes"); the orchestrator names those lanes (the fold command prints them) before giving the push command. After a push every running lane merges the pushed tip before its next station run, so a push is planned like a fold.

### 7.6 Known traps for planners
Every plan checks each trap and carries the line `backlog-brief.mjs --planner` prints; plan-prep review refuses a plan without it. At most 15 traps, one line each with its source; a trap joins when plan grounders confirm the same kind of finding on two cards, and one leaves when the list is full.
1. A test count two commits each move needs both re-pins in the plan, with the value after each commit (docs/reports/reviews/task-491/GROUNDER-PLAN.md:88).
2. Every generated output the change moves is on the Files line with its generator: field inventory, step scorecards after a migration, Spec 136, the rule-lists page, page and props goldens (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3555; docs/reports/reviews/task-491/GROUNDER-PLAN.md:95).
3. Every existing test the change turns red is found by grep for the changed names and is on the Files line (docs/reports/reviews/task-492/seat-integration-1.md:2).
4. No M-n, LC-n, R-XX or INV-n token in a commit message unless the prereg's rules hold it, and no OWED FE id; name the row in words (docs/reports/reviews/task-491/GROUNDER-PLAN.md:91).
5. Every line cite is re-read at the head the plan states, and none cites a file a running lane is changing (docs/reports/reviews/task-491/GROUNDER-PLAN.md:96; ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3524).
6. Adding or removing a page-table key updates every response fixture, page golden and landing-sample fill, or capture throws (docs/reports/reviews/task-491/GROUNDER-PLAN.md:86, :87).
7. A new file under a chk3 component glob needs its chk3 ledger row (docs/reports/reviews/task-492/seat-integration-1.md:6).
8. Exact-list and count pins (bindings modules and mounts, whitelist length, mapping lists, brief ids) are found by grep and re-pinned (docs/reports/reviews/task-492/seat-integration-1.md:1, :7, :8).
9. Say which data source a flag reads and when it holds a value: first visit, scenario, an async setting (docs/reports/reviews/task-492/seat-reality-check-1.md:1; docs/reports/reviews/task-491/GROUNDER-PLAN.md:89).
10. A golden member the capture carries over unchanged has no writer; name who writes it (docs/reports/reviews/task-492/seat-integration-1.md:10).
11. The Files list is written once, in the Description; the plan refers to it and never repeats it (scripts/hooks/check-task-files.mjs:6; docs/reports/reviews/task-492/context-r1.md:543).
12. A record a tool writes (a loop round) is written once, last; a second write takes the next number, outside the Files line (docs/reports/reviews/task-82/GROUNDER-PLAN.md:86).
13. A card is created with its type; a code card with no type gets no plan review and no launch (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3667).
```

The block is about 7,000 characters. It backticks no src/ path, and every source is a stable record line or a hook line.

**Where the ten rules are found:**

| Rule | Section |
|---|---|
| 1, 2, 3 | 7.4 |
| 4 | 7.5 |
| 5, 6, 8, 9 | 7.1 |
| 7 | 7.2 (the round exception ends with D1) |
| 10 | 7.3 |

## 6. Order and collisions (RR-0711: launch now)

**What card A touches:**

| Card A touches | task-491 Files | task-492 Files |
|---|---|---|
| Spec 135 line 17 | not in card A | not in card A |
| Spec 136 | not touched | not touched |
| the rule-lists page (renderPage prints kinds only; no listed document changes; queue-137 is in no kind) | not touched | not touched |
| .husky/pre-commit | not in card A | not in card A |
| the close check (A2, A6) | read from each lane's own tree, so no effect until that lane merges the board | same |
| the exempt list | unchanged | unchanged |

- task-491 and task-492 both name Spec 135, Spec 136 and rule-lists-by-kind.md (task-491 card Description Files line, task-492 card Description Files line). Card A names none of their paths.

**Launch.** Card A launches now. Its fold order with task-491 and task-492 is free, subject to the window refusal: the fold command refuses while either of them is between its review inputs and its close.

**Named-merge rule for whichever lane folds second:**
- It may merge the first lane's fold commit by name before its own close only if that fold touches none of its covered paths. Card A's fold touches none of task-491's or task-492's, so either may merge it, for example to get D1 and D3-D7.
- Otherwise the second lane's fold is resolved by the fold command at fold time.
- After a push each lane merges the pushed tip before its next station run. Card A adds nothing to their ranges.
- Behaviour that reaches them after such a merge:
  - D1 helps them;
  - D2 holds their grounders to code cites (none of their committed GROUNDER files cites backlog/);
  - D9's validation requirement does not apply, because their launch commits lack the marker;
  - D7 applies only to a plan re-reviewed after the fold.

**Card A's own commit order** (the Q-free commits first):
- A0: red attempts.
- A1: D1 and D2 (check-lane-close.mjs, backlog-lane.mjs:199, both tests).
- A2: D3, D5 and D6 (rule-lists.mjs, backlog-lane.mjs, backlog-lane.logic.test.ts).
- A3: D7, D8 and D13 (Spec 137 §7 including 7.6, rule-lists.mjs knownTraps, backlog-brief.mjs --planner, both tests).
- A4: D9 and the :209 part of D10.
- A5: rule-lists.json :23 and its test.
- A6: D4 (Q5).
- A7: D11 and D12 (Q1, Q2, Q3).
- Size checkpoint after A5: `node scripts/hooks/check-lane-close.mjs --review-diff task-493 | wc -c`. If it is over 115,000, stop and report before A7.

**Then:**
- station on the tip;
- the output review (code-review lens, two parts);
- a separate grounder, using the six-label Validation section;
- TRIAGE;
- the close (records only; the :894 keys are equal, so no work fold is needed first).
- The fold of this card runs the new command from the lane tree: `node ~/Buildo-wt-mctool493/scripts/analysis/backlog-fold.mjs --lane mctool493`.

## 7. Gates each commit meets

**Every work commit:**
- "Task: task-493" with the task file staged (check-backlog-task).
- Every path on the Files line (check-task-files :49, :70).
- Type fix(137_mcqueue) or test(...) (validate-commit-msg.sh:24).
- check-spec-diff is not triggered.
- No task moves, so only recordsFormErrors runs (:883), and protected paths are allowed (:887).
- gate.mjs --staged takes the fast path; --commit-msg finds no M-n or FE id (trap 4).
- The pre-commit generator checks stay green, since no generator input changes.
- typecheck, lint, the related run.

**Records commits:** the lane folder only.

**The close:** records only; no protected path.

## 8. Generated outputs

- docs/reports/generated/rule-lists-by-kind.md (`rule-lists.mjs page --write`). Expected unchanged; it is exempt, and it is on the Files line in case its check goes red.
- The system map is expected unchanged, because no backticked src path is added. Its test runs at .husky/pre-commit:47 and would refuse if that is wrong.

## 9. Size (non-exempt diff)

**Bases measured** (`git diff <c>^ <c>` limited to scripts, src, docs/specs, .husky, CLAUDE.md, docs/reports/generated):

| Commit | Characters |
|---|---|
| 7057a0760 | 60,833 |
| 66907a21e | 25,427 |
| 28e5c9a44 | 23,931 |
| 509dacf5f | 29,882 |

**Sizes measured:** backlog-lane.mjs is 34,678 characters over 250 lines. Line lengths: :199 is 1,743, :201 is 1,331, :198 is 4,321.

**Estimates:**

| Piece | Characters |
|---|---|
| §7 with 7.6 | 11,000 |
| D11 script | 20,000-28,000 |
| D11 test | 18,000-27,000 |
| D1 | 5,000 |
| D2 | 8,000 |
| D3 | 6,000 |
| D4 | 3,000 |
| D5 | 6,000 |
| D6 (with the fixture default) | 6,000 |
| D7 and D8 (code and tests) | 11,000 |
| D9 | 14,000 |
| D10 and A5 | 13,000 |
| D12 | 2,000 |
| **Card A** | **about 123,000-140,000** |

Card A fits two review parts at about 80,000 each, with no phases. Card B is about 37,000 characters, one part. Together they would be about 160,000-177,000, which is why the card is cut.

## 10. Card B (planned in v1; carried as its own card, launched after task-491 and task-492 have folded)

**Scope:**
- .husky/pre-commit runs the whole phone suite when a mobile/ path is staged, in the untimed tail after RELATED_FILES (precommit-budget.mjs:58). Exact block: v1 §3 item 3. It refuses with a message when mobile/node_modules is missing.
- One honest re-measure (`precommit-budget.mjs --measure`; registry_s must stay ≤ 33.2, otherwise STOP, per RR-0693).
- The pins in hooks-composition.infra.test.ts, after :229-238, and the live pin at :401.
- CLAUDE.md:34: one dated sentence appended to the same line (RR-0704 item 6).
- Spec 135 line 17 keeps the next id and the newest note; the 16 older notes move to "History of the Next free id line" at the end of the file (RR-0704 item 4, RR-0681). Readers of the line: generate-surface-handbook.mjs:45, :133; handbook-rule-map.logic.test.ts:53; rule-lists-table.logic.test.ts:314. Spec 136 is checked and expected unchanged.
- The lock is src/tests/spec-135-short-notes.logic.test.ts.

**Order:** the Spec 135 commit is last. Card B launches after task-491 and task-492 have folded. Otherwise, after a push, its line-17 diff would enter both of their review ranges, since Spec 135 is a covered path of each.

**Card B Files:** .husky/pre-commit, src/tests/hooks-composition.infra.test.ts, docs/reports/generated/precommit-budget.json, CLAUDE.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, src/tests/spec-135-short-notes.logic.test.ts

## 11. Rulings and acceptance

**Covered by:** RR-0694, RR-0698, RR-0699, RR-0711, RR-0710, RR-0688 item 2, RR-0429, RR-0672. There is no queue row (RR-0690 decision 4).

**Acceptance mapped:**

| Item | Tests |
|---|---|
| Section (item 1) | §5 text, KT1 |
| Fold (item 2) | F1-F9 (J1 if Q1) |
| Defects (item 5) | R1, R2, G1, G2, V1, M1, E1, W1, NR4b-e, NR9c |
| Item A | KT1-KT3 |
| Item B | MC1-MC4 |
| Item C | TY1-TY3 |

**Rows the Files line should resolve through** (resolve not run): lane-tools (scripts/analysis/**, scripts/hooks/**, scripts/board/**), tests, queue-records (docs/specs/00-architecture/**), specs-docs, and the exempt page. Expected lists: agents-s5-1to3, agents-s7-s11, eng-all, plan-protocol, inc-1, ms-1.

The Files line is written once, in the card Description (15 plain paths).
STATUS: ready (A0-A5 can start now; A6 waits on Q5; A7 waits on Q1, Q2, Q3)

## 12. Orchestrator addition for the review to judge (RR-0711, plan-stage snags of the day; my reading, not a ruling)
On 2026-12-03 the plan gate refused 37 of task-491's 91 grounder lines for two cite rules the grounder brief does not state: no two findings may carry the same quote, and the cited line may occur at most 3 times in its file. D2's sentence at backlog-lane.mjs:199 also says both, in the gate's own words, with a brief pin in backlog-lane.logic.test.ts (red first). No check changes: the gate already refuses both.

## 13. Questions put to the operator (not yet answered)
Commits A0 to A5 do not depend on them.
1. **Q1.** During a fold, while the merge is still in progress, may the 10-minute board auto-commit skip its run? This is one line in scripts/board/board-commit.zsh. Recommend **yes**.
   - Basis: board-commit.zsh:10-13 commits whatever is staged under backlog/ with its own message, so it could finish the fold's merge with the wrong message.
   - The pause was on the RR-0672 list (MD:3441) but cut at RR-0680 (MD:3482).
   - If the answer is no, the window stays as long as the generator runs, and board-commit.zsh and board-jobs.logic.test.ts leave the Files line.
2. **Q2.** May the fold command run `git merge --abort` on a merge it began, when a hook refuses its commit? Recommend **yes**.
   - Basis: lane-guard.mjs:121-124 blocks reset, stash, amend, --no-verify, push and worktree remove, not merge --abort.
   - The board was proved clean first (refusal 2), so nothing is lost.
   - If no, the command stops with the merge in progress and prints the state for the orchestrator.
3. **Q3.** Should the fold command also fold a lane's work before its close (`--before-close`), for the task-490 case (f225f3c4a, check-lane-close.mjs:894)? Recommend **no**. It is rare and is done by hand in the same form. This card changes no compared key, so it does not need it.
4. **Q5.** Does the "second round" defect also cover post's "remove it by hand" refusal (rule-lists.mjs:759), so commit A6 is in scope? Recommend **yes**. task-82's re-made round needed both hand steps (df9711372; task-82 card :468). R-IZ (124a:992) is why I ask.
5. **The cut.** Phone tests at commit, the CLAUDE.md sentence and the Spec 135 short notes (scope items 3 and 4 of this card as created) move to a second card (section 10), launched after task-491 and task-492 fold. Recommend **yes**: with the RR-0711 additions the one card is about 162,000 characters, over two review parts (RR-0688 item 3, RR-0691).

## 14. UNVERIFIED (the planner could not confirm these by reading)
- `rule-lists.mjs resolve` on the Files line was not run.
- That the rule-lists page and the system map stay byte-equal (no generator was run).
- The 121,184 and 125,602 plan-review refusal sizes (from the coordinator; I found no record in MD).
- That `backlog task edit --type` exists in Backlog 1.55.3. The fixtures use `--type` on create (backlog-lane.logic.test.ts:38).
- That changing the fixture default type to check turns no other backlog-lane test red.
- That git holds index.lock while pre-commit runs for a commit that concludes a merge (the Q1 window).
- That `git add -- <dir>` stages the removals --new-round makes (rule-lists.mjs:791).
- That the close check's in-merge skip (:871-872) and the other commit-msg hooks accept the fold commit with the trailer union.
- All size estimates (§9).
- That task-491 and task-492 change Spec 135 rows only, not line 17 (by reading their cards; matters for card B).
- That 08_agents.md:352, cited in the plan-prep refusal text, is current (not changed by this plan).
<!-- SECTION:PLAN:END -->
