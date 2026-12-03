# Review context for task-493 (no plan id) written 2026-12-03 by backlog-brief.mjs (round 4)

## Task
task-493 TOOLS.LANE-LIFE Spec 137 A lane's life section, phone tests at commit, the Spec 135 short-notes form, and five lane-tool defects
status: RUNNING · milestone: m-3 · assignee: @lane-mctool493 · labels: LANE-RECORDS, tooling

## Description
TOOLS.LANE-LIFE: the lane rules in one place in Spec 137 with the fold rules stated (the fold command is task-498), phone tests at commit, the Spec 135 short-notes form, and the lane-tool defects found on 2 and 3 December.

type: fix

Files: docs/specs/00-architecture/137_mcqueue.md, scripts/hooks/check-lane-close.mjs, src/tests/backlog/check-lane-close.logic.test.ts, scripts/analysis/backlog-lane.mjs, src/tests/backlog/backlog-lane.logic.test.ts, scripts/analysis/rule-lists.mjs, scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists-table.logic.test.ts, scripts/analysis/backlog-brief.mjs, src/tests/backlog/backlog-brief.logic.test.ts, docs/reports/generated/rule-lists-by-kind.md, scripts/deepseek-review.js, src/tests/backlog/deepseek-review-bound.logic.test.ts, scripts/hooks/check-backlog-task.mjs, src/tests/backlog/check-backlog-task.logic.test.ts

Why (operator, verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0694 "yes to two cards for the tooling". RR-0698 "We should ride it on a tooling card - and add it to the spec". RR-0699 "Yes, add this. Just to confirm this will simplify teh rules but does it also contain launching a lane and generating a brief, what a clsoe must contain and what a session is refused outright.  Can we also clarify if this is accruate that SPEC 137 is the McLane policy". RR-0704 "4,. y 5. y 6. y". RR-0693 "2 yes" (keep the 33.2 s commit cap; re-measure, re-pin only if the fresh measure exceeds it). Earlier: "it seems like we are forgetting the basic rules of how to use the lanes effectively every session".

Scope:
1. Spec 137 gains one section, "A lane's life", stated as the McLane policy: launching a lane and generating its brief; what a close must contain; what a session is refused outright; fold (a merge commit on the board, board as first parent; close before fold; a running lane does not merge another lane's fold); push (no push while a lane is between its last review round and its close). No second copy of a rule that Spec 08 already holds: the section points to it.
2. Moved to task-498 by RR-0716 (operator, verbatim: "yes to all", to the line "Move the fold command off the tooling card?"): the fold command, with the board auto-commit pause. This card states the fold rule as policy, written for a fold made by hand.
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

7. Added by RR-0712 (operator, verbatim: "add it", to the six items he pasted back): all the gate's cite rules in the grounder brief; the dirty-board fix (another card's untracked review files stop counting as dirt, in the plan tool, the launcher and the new fold command); a card that names code files must be type build or fix; a check that a commit's card file matches its Task trailer; a known-traps block in every plan, one line per trap, with the three missing kinds of finding added to the list; the size flag covers output reviews too and takes a ruling id and a ceiling.

8. Added by RR-0715 (operator, verbatim: "add it", to the recommendation that three rules join the grounder brief as stated rules on this card): a fold does not decide a question left for the operator (it may build the recommended default only if it says pending that item and what a no changes), a ruling is cited only for what its verbatim text holds (a Reading line or an orchestrator item is named as that, and a number no ruling gives is called derived or put as a question), and a fold that changes plan text names every earlier sentence it replaces; these are brief text only, with no gate check added.

9. Ruled by RR-0716 (operator, verbatim: "yes to all", to the line "200,000 as the size-flag ceiling?"): the size flag of item 7 has a ceiling of 200,000.

Plan-stage cut: RR-0716 rules the fold command off this card (task-498). Whether items 3 and 4 (phone tests at commit, the Spec 135 short notes) also move to a second card is put to the operator and not yet ruled (plan section 16); until he rules they stay owed here and this card builds items 1, 5, 6, 7 and 8.

Not in scope: any new rule not named above; a commit-cap change unless the fresh measure exceeds 33.2 s.

Size: the plan must measure it. If it is over two review parts (about 160,000 characters of diff), the plan says where it cuts into two cards and the orchestrator brings that to the operator.

## Acceptance criteria

## Implementation Plan
Plan id: PLAN-493-v2

Planner: read-only planner. I am not the lane and not the grounder.

Head read: wf2/board at ad7082792 (/Users/brettpreston_macmini/Buildo-wt-board).
- v1 was read at 5e2a9dc0f. Since then the board gained only records commits and the fold a3e3eb653 (task-82: rows.js, split.js, prereg-MB-114-1.json, one new test).
- A `git diff --stat 5e2a9dc0f HEAD` over scripts/analysis, scripts/hooks, src/tests/backlog, src/tests/hooks-composition.infra.test.ts, .husky, CLAUDE.md, docs/specs/00-architecture, docs/specs/02-web-admin and docs/reports/generated shows no change. Every v1 code cite below still holds.
- The ruling file (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, "MD" below) is only appended to, so the earlier MD cites hold.
- I wrote no file. I ran no test, hook, generator, checkout or database command, and opened no env file. I used git reads, grep, Read and `node -e` reads of committed JSON.

#### 0. What changed from v1

**New rulings:**
- RR-0711 (MD:3664-3667): the card is critical and moves up now. Two scope items join: the known-traps list for planner briefs, and the plan-stage snags of the day (the lens size bound and a missing card type).
- RR-0710 (MD:3660-3662): when a hand-written plan is over the size bound, the orchestrator raises the bound for that round without asking, and logs it.
- RR-0708 (MD:3648-3653): the orchestrator read its "yes to all" as covering "task-493 launches only after task-491 folds". RR-0711 overrides that order: the card launches now.

**Size:** with the three additions the card is about 162,000 characters. That is over the two-part line, so it is cut, following the coordinator's rule:
- **Card A (this card, task-493, planned in full below):** the fold command, the Spec 137 section with the known-traps list, the plan-prep fixes (new round, size bound, card type), the grounder cite rule, the round-numbering defect, and the other v1 tool defects (--main, the validation section, the rule-lists.json wording).
- **Card B (new card, §10):** phone tests at commit, the CLAUDE.md sentence, and the Spec 135 short notes.

**Collisions:** card A touches none of the paths on task-491's or task-492's Files lines (§6). It launches now beside them. The one real collision of v1 was Spec 135 line 17; it is in card B.

**DoD cites at this head:** 08_agents.md :500, :528, :545; 137_mcqueue.md :125, :98, :77; 124a :992; CLAUDE.md:32; MCBYLAWS-QUEUE.md :104, :107.

#### 1. Rules quoted first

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

#### 2. Facts found (by reading)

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

#### 3. The change, in build order (card A; lane mctool493)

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

#### 4. Tests first: red on the parent, then green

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

#### 5. Proposed Spec 137 text (D13), whole

```
#### 7. A lane's life (the McLane policy)

Operator, 2026-12-02, verbatim (RR-0699, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md`:3601): "Yes, add this. Just to confirm this will simplify teh rules but does it also contain launching a lane and generating a brief, what a clsoe must contain and what a session is refused outright.  Can we also clarify if this is accruate that SPEC 137 is the McLane policy - very clear - when I say McLand policies these are reviewed." RR-0698 (:3597): "We should ride it on a tooling card - and add it to the spec". RR-0711 (:3665): "The planner could be told these up front." Written by task-493.

**This page is the McLane policy.** "McLane policies" means this page: the McLane note in §1, the rules in §4 and this section. The review rules stay in Spec 08 (§5.3 adjudication, §7 rules and economics, §11 grounded verification); this section points to them and does not copy them. Where a tool and this text differ, the tool's refusal is what happens and the difference is carded.

#### 7.1 Launch and brief
A card is created with its type (build or fix for code). Its planner gets `node scripts/analysis/backlog-brief.mjs --task task-N --lane <name> --planner`, which carries the known traps (§7.6). The plan review is made with `node scripts/analysis/rule-lists.mjs plan-prep review|post|commit`; a changed plan is reviewed again with `--new-round`; a plan over the size bound is reviewed with `--max-chars N`, recorded in FINDINGS-PLAN.md (RR-0710). `node scripts/analysis/backlog-lane.mjs --task task-N --lane <name>` takes the task, makes the worktree, links node_modules from the board checkout, writes the ticket and review context (`scripts/analysis/backlog-brief.mjs`) and prints the brief, the lane's only instruction. Before any write it refuses a task not LATER or WAITS, a code task with no type, a board dirty outside backlog/, an existing worktree or branch, a Files line no row of `scripts/analysis/rule-lists.json` matches, and a build or fix task whose checked plan is not on the board (planGateErrors in `scripts/hooks/check-lane-close.mjs`). The Files line is written once, in the Description, and names every path the work changes, generated outputs included (`scripts/hooks/check-task-files.mjs`); queue rows are written by the orchestrator on the board (RR-0690 decision 4). A review range stays within about 80,000 characters of diff per part, two parts at most, no phases; a larger piece is its own card (RR-0688 item 3, RR-0691); a size ruling is made once per card (RR-0688 item 1, RR-0702). A gap becomes a line on an existing card; a new card replaces part of a running card or is asked for (RR-0694); OPT(date) follows a passed plan review (RR-0695).

#### 7.2 What a close contains
What Rule 3 as amended and the notes under it in §4 require; `scripts/hooks/check-lane-close.mjs` is the check and its refusal names what is missing. `--review-diff task-N` prints the range the review covers; `--outcomes <lane report dir>` checks the grounder file before the closing session (the lane practices, §4 note 2026-12-02). The review and grounding rules are Spec 08 §5.3, §7 and §11. A change to the check, its table, the review tool or the hooks lands in a commit before the close (`protected_paths` in the table).

#### 7.3 What a session is refused outright
A hook outside the repo (LOCAL `~/.claude/hooks/lane-guard.mjs`) refuses before the tool runs: an env file read, written or named in a command (R1, W1, B3); a lock, HELD or STOP file written, moved or removed (W1, B2); code written in a worktree whose `.cursor/active_task.md` is not Implementation, or a lane whose write scope names one (G1, A3); an Agent call whose model is not sonnet or opus (fable only for a planner) (A1); a lane Agent without a brief made by brief.mjs (A2); a forbidden step name written whole (B1); git reset, stash, commit --amend, --no-verify, push, worktree remove, and rm of a worktree (B4); git switch, checkout or restore in a protected or unclaimed worktree (B5); the full suite from a session (B6). Python is refused by `block-python.sh`. In the repo every commit goes through the real hooks (Spec 08 §11.8 MCINC-4); a refusal is met by its own named remedy or the work stops, and no tool gets round the intention of a rule (RR-0672).

#### 7.4 Fold
`node scripts/analysis/backlog-fold.mjs --lane <name>` folds a lane into the board. Close first, then fold: it refuses a lane whose task is not BUILT, a dirty board, and any fold while a running lane (a RUNNING task whose branch is checked out in a worktree) holds review inputs and has not closed. It merges with no fast-forward, the board as first parent, so every running lane keeps its launch commit (launchCommitOf in the close check reads the board's first-parent chain); it regenerates the generated files (the documents whose `generated_by` in the table is a script, the rule-lists page, the system map) and commits through the real hooks; a conflict in a hand-written file is refused and resolved by hand in a merge commit of the same form. It never pushes. A running lane merges another lane's fold before its own close only when that fold touches none of its covered paths, because its close would review that diff again (coverageOf); it merges a named board commit, never "the latest tip".

#### 7.5 Push
The operator pushes (B4). No push while a lane is between its review inputs and its close (RR-0688 item 2, :3547 "1. yes 2. yes 3. yes"); the orchestrator names those lanes (the fold command prints them) before giving the push command. After a push every running lane merges the pushed tip before its next station run, so a push is planned like a fold.

#### 7.6 Known traps for planners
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

#### 6. Order and collisions (RR-0711: launch now)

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

#### 7. Gates each commit meets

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

#### 8. Generated outputs

- docs/reports/generated/rule-lists-by-kind.md (`rule-lists.mjs page --write`). Expected unchanged; it is exempt, and it is on the Files line in case its check goes red.
- The system map is expected unchanged, because no backticked src path is added. Its test runs at .husky/pre-commit:47 and would refuse if that is wrong.

#### 9. Size (non-exempt diff)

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

#### 10. Card B (planned in v1; carried as its own card, launched after task-491 and task-492 have folded)

**Scope:**
- .husky/pre-commit runs the whole phone suite when a mobile/ path is staged, in the untimed tail after RELATED_FILES (precommit-budget.mjs:58). Exact block: v1 §3 item 3. It refuses with a message when mobile/node_modules is missing.
- One honest re-measure (`precommit-budget.mjs --measure`; registry_s must stay ≤ 33.2, otherwise STOP, per RR-0693).
- The pins in hooks-composition.infra.test.ts, after :229-238, and the live pin at :401.
- CLAUDE.md:34: one dated sentence appended to the same line (RR-0704 item 6).
- Spec 135 line 17 keeps the next id and the newest note; the 16 older notes move to "History of the Next free id line" at the end of the file (RR-0704 item 4, RR-0681). Readers of the line: generate-surface-handbook.mjs:45, :133; handbook-rule-map.logic.test.ts:53; rule-lists-table.logic.test.ts:314. Spec 136 is checked and expected unchanged.
- The lock is src/tests/spec-135-short-notes.logic.test.ts.

**Order:** the Spec 135 commit is last. Card B launches after task-491 and task-492 have folded. Otherwise, after a push, its line-17 diff would enter both of their review ranges, since Spec 135 is a covered path of each.

**Card B Files:** .husky/pre-commit, src/tests/hooks-composition.infra.test.ts, docs/reports/generated/precommit-budget.json, CLAUDE.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, src/tests/spec-135-short-notes.logic.test.ts

#### 11. Rulings and acceptance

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

#### 12. Orchestrator addition for the review to judge (RR-0711, plan-stage snags of the day; my reading, not a ruling)
On 2026-12-03 the plan gate refused 37 of task-491's 91 grounder lines for two cite rules the grounder brief does not state: no two findings may carry the same quote, and the cited line may occur at most 3 times in its file. D2's sentence at backlog-lane.mjs:199 also says both, in the gate's own words, with a brief pin in backlog-lane.logic.test.ts (red first). No check changes: the gate already refuses both.

#### 13. Questions put to the operator (not yet answered)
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

#### 14. UNVERIFIED (the planner could not confirm these by reading)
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

#### 15. Folds of plan review round 1 (grounder Birch-Rule-K4)
RR-0712 (operator, verbatim: "add it") put the six additions into this card: all the gate cite rules in the grounder brief (F2), the dirty-board fix (F3), a card that names code files must be type build or fix (F4), the card file matches its Task trailer (F8), a known-traps block in every plan with the three missing kinds (F7), and the size flag covering output reviews with a ruling id and a ceiling (F6). Sections 12 and 13 were written before that ruling.
These folds are part of the plan. Where a fold says replace, delete or correct, the fold text stands and the earlier sentence it names does not. Where it says add, the text is added to the section it names.

F1. Answers regression#1. Section D1. Add: "RR-0672 condition for D1: the existing round line stands in place of a new one only when the same close also stood at least one lens output by the test-only skip (roundSkip skip true with STATION.pass committed, check-lane-close.mjs:642-650); closeErrors passes that fact to outcomeErrors as summary.skipped. When every output binds at HEAD (a real round 2) the line is built as today, n = 1 + the count, so a fully re-made round 2 with equal counts and equal in-folder paths is still refused for lack of its own Review round 2 line. Red-first tests: R1 as written (red on the parent, which asks for round 2); R3, a guard test: round 2 re-made with outputs bound at HEAD, prior line equal in counts and in-folder paths, no round-2 line, refused /Review round 2:/; R3 is green on the parent and is proven red by the lane against a draft D1 that tests line equality alone (an A0 red attempt), then green on the final D1." Search phrase: closeErrors passes that fact to outcomeErrors as summary.skipped

F2. Answers reality-check#1, regression#2. Section D2 and section 12. Add: "The grounder brief sentence at backlog-lane.mjs:199 and the :36 comment state every rule of grounderErrors (check-lane-close.mjs:393-419), each numbered: (1) the id is the full id of the findings list; (2) the path is repo-relative, no .., not absolute, in the index or at HEAD, has no space, and is not under docs/reports/lanes/ or backlog/; (3) one line number that exists; (4) the quote is copied from that one line, whitespace runs squashed; (5) the quote is 20 or more characters; (6) the quote holds no double quote, no backtick and no asterisk (a double quote ends the quote at the first one, and parseVerdicts strips backticks and asterisks from the whole line at :169, so the quote is then not found on its line); (7) every quote is unique across all verdict lines; (8) the cited line's full text occurs at most 3 times in its file; (9) a REJECTED or CONFLICT verdict carries a reason of 30 or more characters and stands alone, a CONFIRMED verdict carries a severity and its fold; (10) Grounder and Lane header lines, and a Ruled line for every output. RR-0715 adds three stated rules after them, as text only: (11) a fold does not decide a question left for the operator; it may build the recommended default only if it says pending that item and says what a no changes; (12) a ruling is cited only for what its verbatim text holds; a Reading line or an orchestrator item is named as that, never as a ruling, and a number no ruling gives is called derived or put as a question; (13) a fold that changes plan text names every earlier sentence it replaces (Replace, quoted), so no fold contradicts plan text it leaves standing, and two folds that touch the same item agree. Rules 11 to 13 print in the output-stage brief at :199 and in one line of the :36 comment that says they are brief text and are not checked by grounderErrors; there is no plan-stage grounder brief in the repo (see PILE 11). A loose match never fills verdicts: the strict VERDICT at :67 alone decides what is a verdict, the loose parse only chooses the refusal message, and a test asserts parseVerdicts returns no entry for a spaced-path line. A cite under backlog/ (tasks, decisions, docs, config.yml) is refused as a backlog card or board record; rulings are checked by id through decisionExists, not by cite. Section 12 is replaced by this list. Red-first tests: BR1, one brief pin per numbered rule 1 to 13 on the build and fix briefs, rules 11 to 13 pinned by their key phrases (pending that item, never as a ruling, names every earlier sentence it replaces); red on the parent, which states none of rules 5, 6, 9 and 11 to 13; G3, a loose match never fills verdicts; G4, a cite of backlog/decisions/x.md:1 is refused /board record/; G1 and G2 as written." Search phrase: A loose match never fills verdicts: the strict VERDICT

F3. Answers reality-check#2, integration#5. Section D6 and section 3 (new item, RR-0712 item 2). Add: "One exported helper dirtyOutside(porcelainText, { evDir }) in rule-lists.mjs beside gitFreeEnv (:55) replaces the inline filters at rule-lists.mjs:625-629 and backlog-lane.mjs:84. It is exported so that task-498's fold command (RR-0716) can import it; that command, its fold test case for untracked review files and the branchOf(lane) export it would use are not built on this card and move to task-498. A porcelain line is dropped only when its path is under backlog/, is a node_modules link, is under the task's own evDir, or is an untracked entry (status ??) under docs/reports/reviews/task-N/ for any other N. A modified, staged, renamed or deleted entry in any review folder still counts as dirt, so no guard is eased. Red-first tests: DB1 plan-prep review, DB2 plan-prep commit and DB3 launch dry run each refuse on the parent when only an untracked docs/reports/reviews/task-9/x.txt is present and pass after; controls that still refuse: the same path tracked and modified, the same path staged, an untracked docs/x.txt. Files line: none." Search phrase: exported so that task-498's fold command (RR-0716) can import it

F4. Answers plan-error-paths#1, reality-check#4, regression#5. Section D6 (iii) and the test fixture. Replace "backlog-lane.mjs refuses, before any write, a task with an empty type whose Files line names a src/, scripts/, mobile/ or migrations/ path." with: "backlog-lane.mjs refuses, before any write (a dry run too), a task whose type is not build or fix (empty, check, record, doc, chore or any other) when its Files line names a src/, scripts/, mobile/ or migrations/ path: 'task-N is type <t>: a card that names code files must be type build or fix: backlog task edit task-N --type build'. The same rule, with the same command, is the refusal text of plan-prep review (rule-lists.mjs:650) and of the planner brief, so the earliest catch is the planner brief (section 7.1 says so). The fixture: in D6 the fourth bullet, 'The backlog-lane.logic.test.ts fixture default becomes `type: 'check'`; `type: ''` asks for the typeless case. A check card is non-code like a typeless one (lensSet :197) and has no plan gate (:90-91).', is withdrawn (a check default with the code Files line scripts/analysis/thing.mjs would be refused here); its sentences '`type: '' ` asks for the typeless case' and 'The no-Files case at :585 keeps its refusal' stay. Pending PILE 9: the fixture() default in backlog-lane.logic.test.ts (test file :42) becomes type build, written as opts.type ?? 'build' so that an explicit type of the empty string still means typeless, and the plantEvidence condition uses that effective type; it keeps the Files line scripts/analysis/thing.mjs (the acceptance text at :14 and the outputs pin at :148 name that path). A build fixture already runs plantEvidence and has a milestone, as the explicit build cases at :487 to :573 show. On a no to PILE 9 the default is type record with the Files line docs/specs/00-architecture/08_agents.md (the form of :553), the pins at :14 and :148 are re-pointed to that path, and no plantEvidence run is added. Each untyped call, read: the plain fixture() calls (:61, :67, :71, :75, :80, :84 and the other plain calls, :624, :1027, and the o-argument helpers at :417, :1011, :1042) launch unchanged. The helpers at :264 (lensBrief) and :377 (test T4) do not: they patch the card text after fixture(), replacing the description with a second Files line and adding a second type: line under the labels line, which on a typed fixture is a duplicate type key and a second Files line. Both stop patching: lensBrief(type, files) calls fixture({ type: type ?? '', files }) and T4 calls fixture({ type, files }) per leg, with their own plantEvidence calls removed because fixture() plants evidence for build and fix itself. T4's record leg takes the docs-only Files line docs/specs/00-architecture/08_agents.md (a record card with scripts/analysis/x.mjs would be refused here), its build leg keeps scripts/analysis/x.mjs, src/tests/. Three cases fake the rule table and are not plain: :452 (planted ui-app table, Files mobile/src/app/x.tsx and src/app/api/..., no type because the launch plan gate would judge evidence planted for the real table) cannot take a non-build type with code paths and a build type brings the plan gate back, so it moves out of the launch into rule-lists-table.logic.test.ts, in process: readTable, the table minus the ui-app not entry, resolveTask and outputLists on the same Files line with type check, asserting eng-all is among the resolved lists (the same planted defect one level down); :593 (ATTACK 11, fake table with the row all) and :626 to :631 (fake table with every_task empty) assert table loading and every_task refusals, which do not depend on type, so each takes type record with the Files line docs/specs/00-architecture/08_agents.md and no plan gate runs; the control at :624 stays on the default. After the change the lane runs the whole file and moves any other case whose assertion needs the non-code lens set or no plan gate: the check-type cases at :436, :1024 and :1058 and the lensBrief users at :263 and :370. A case that pins brief text for a non-code type takes type record with the docs-only Files line above. A case that pins the lists a code path resolves to for a non-code type (the mobile-98 and inc-F lists at :436) moves to rule-lists-table.logic.test.ts, calling lensSet, resolveTask and outputLists on the same Files line with type check. Typeless behaviour keeps explicit type-empty cases: one each for lensSet, resolveTask and the plan gate, and the TY1 launch refusals. The close check's own check handling at check-lane-close.mjs:949 is untouched. Red-first tests: TY1 for each of empty, check and record (the parent launches all three), controls build and fix pass; TY1d, the three kept typeless cases; FX1, the new default fixture launches in a dry run; RT1, the moved :452 case in rule-lists-table.logic.test.ts (a new test, proven against a table with the not entry kept). Files line: none (every path named is already on it)." Search phrase: a card that names code files must be type build or fix

F5. Answers regression#3. Sections D3 and D4. Add: "RR-0672 hardening: D3 gains precondition (v): the old round was posted and closed, meaning GROUNDER-PLAN.md and TRIAGE-PLAN.md at HEAD pass outcomeErrors in plan mode (every CRITICAL, HIGH and MED id of the old round has a closed outcome) and the plan field holds the old Plan review round N line; else the flag refuses naming the first open id, so a one-character edit cannot discard a round never ruled. Before removal the tool copies GROUNDER-PLAN.md and TRIAGE-PLAN.md to GROUNDER-PLAN-r<N>.md and TRIAGE-PLAN-r<N>.md in the same folder, so the next grounder overwrites nothing; these two parts belong to D3 and are built whatever Q5 says. The D4 part is built only on a yes to Q5 (PILE 6): D4 keeps the old record by rewriting the old round line as a Superseded plan review round N line and prefixing each old outcome line with Superseded round N, instead of deleting them; neither form matches the gate's Plan review round count (check-lane-close.mjs:767-774), so N does not move. On a no to Q5, D4, A6 and the Superseded lines are not built: post keeps its remove-it-by-hand refusal (rule-lists.mjs:759), and what remains of the old round is the -r<N> file copies in history and on disk, not the page lines. Red-first tests: NR4f, a plan changed by one character with an open MED id in the old triage, refused /open outcome/ (red against a draft D3 without (v), an A0 attempt); NR4g, the -r1 copies exist after --new-round and equal the HEAD copies (red on the parent); NR9d, only on a yes to Q5, post --new-round leaves a Superseded plan review round 1 line and the prefixed outcome lines (red on the parent, which says remove it by hand). Files line: none." Search phrase: the old round was posted and closed, meaning GROUNDER-PLAN.md

F6. Answers regression#4, reality-check#10, integration#6. Section D5 (RR-0712 item 6). Replace "An ambient DEEPSEEK_REVIEW_MAX_CHARS that differs from the flag (or is set without the flag) is refused: "set the bound with --max-chars N so the raise is on record (RR-0710)". There is no silent raise." with: "D5 becomes one enforcement point, scripts/deepseek-review.js, through which plan-prep, the lens-input spawns and the lane's output reviews all run. A bound above the default 120000 needs both --max-chars N and --ruling RR-NNNN (callers may pass the pair DEEPSEEK_REVIEW_MAX_CHARS and DEEPSEEK_REVIEW_RULING); N is a positive integer not above 200000, the ceiling ruled by RR-0716 (verbatim 'yes to all' to the line '5. 200,000 as the size-flag ceiling?'); the raises on file were to 130000: RR-0680 at MORNING-DECISIONS.md:3482, which names RR-0390 as its precedent, RR-0688 item 1 and RR-0710; and the id must match ^RR-\d{4}$. The id is recorded, not verified: rulings sit in MORNING-DECISIONS.md outside the repo and decisionExists reads backlog/decisions only, and the tool says so. Otherwise it exits 2 before any network call: an ambient value above 120000 with no ruling id, a value above 200000, a non-integer. This replaces the earlier D5 rule that refused an ambient value differing from the flag; an ambient value is now refused only when it exceeds the default without a ruling id, so there is still no silent raise. A raised run prints 'Size bound: N (RR-NNNN)' to stderr. plan-prep review takes the same two flags and passes them to its spawns; FINDINGS-PLAN.md line 1 becomes 'Size bound: N (RR-NNNN)' or 'Size bound: 120000 (default)'; the result line gains 'bound N'. The OVER_ROOM text (rule-lists.mjs:32) and the tool's own refusal text name the pair; scripts/CLAUDE.md is not edited in this card: no row of rule-lists.json matches that path, so it cannot be on the Files line, and its sentence at :140 (the CLI refuses prompts over 120K chars) stays true. The substring DEEPSEEK_REVIEW_MAX_CHARS stays in the lens-input refusals so rule-lists.logic.test.ts:627 and :637 stay green; 08_agents.md:231 is a dated note and is not edited. MC1 to MC4 use the two flags. Red-first tests in the new src/tests/backlog/deepseek-review-bound.logic.test.ts (spawns the tool with a dummy key and a nonexistent review file, no network): DR1 ambient 130000 with no ruling exits 2 naming the flag; DR2 130000 with RR-0712 prints the Size bound line and reaches the file error; DR3 250000 exits 2 (above the ceiling) and 200000 with a ruling id is accepted; DR4 a malformed id exits 2; all red on the parent, which prints no Size bound line and exits on the file error. Files line: add scripts/deepseek-review.js, src/tests/backlog/deepseek-review-bound.logic.test.ts (lane-tools row and tests row of rule-lists.json match them; scripts/CLAUDE.md is not added)" Search phrase: the ceiling ruled by RR-0716 (verbatim 'yes to all'

F7. Answers reality-check#5, reality-check#7, reality-check#8, integration#7, integration#2. Section D7 and section 5 (7.6). Add: "RR-0712 item 5. (a) plan-prep review, after the empty-plan refusal at rule-lists.mjs:658 (so prepFixture test 1 still matches /Implementation Plan/), refuses a plan field that lacks the exact hash line or lacks a Known traps block with one line per trap number 1..N, N being the count of items in 7.6 (14 after this re-cut), each 'n: applies, <where in the plan>' or 'n: not applicable, <reason of 30 or more characters>'; a number missing, repeated or outside 1..N, or a short reason, is refused with the expected block printed. The line and the block are in the Plan hash, so a later edit that drops either voids the launch gate (planHash, check-lane-close.mjs:690); 7.6 says the traps are checked at review only and bound by the hash. (b) 7.6 is re-cut and renumbered 1 to 14; the old 3 merges into the old 8 and the old 13 leaves (the launch gate and planner brief now enforce it). The final list, each line with its source: 1. A test count two commits each move needs both re-pins in the plan (docs/reports/reviews/task-491/GROUNDER-PLAN.md:88; RR-0711). 2. Every generated output the change moves is on the Files line with its generator (docs/reports/reviews/task-491/GROUNDER-PLAN.md:95; MD:3555; RR-0711). 3. No M-n, LC-n, R-XX, INV-n or BOOT-1 token in a commit message unless the prereg rules hold it; name the row in words (docs/reports/reviews/task-491/GROUNDER-PLAN.md:91; RR-0711); an FE id has its own pattern (scripts/analysis/mcbylaws/cite-parse.mjs:31). 4. Every line cite is re-read at the head the plan states (docs/reports/reviews/task-491/GROUNDER-PLAN.md:96; RR-0711); a plan does not cite a file a running lane is changing (MD:3524; one source for this clause). 5. Adding or removing a page-table key updates every response fixture, page golden and landing-sample fill (docs/reports/reviews/task-491/GROUNDER-PLAN.md:86, :87; one card). 6. A new file under a chk3 component glob needs its chk3 ledger row (docs/reports/reviews/task-492/seat-integration-1.md:6; one card). 7. Every test the change turns red, and every exact-list or count pin, is found by grep and is on the Files line or re-pinned (docs/reports/reviews/task-492/seat-integration-1.md:1, :2, :7, :8; one card). 8. Say which data source a flag reads and when it holds a value (docs/reports/reviews/task-492/seat-reality-check-1.md:1; docs/reports/reviews/task-491/GROUNDER-PLAN.md:89). 9. A golden member the capture carries over unchanged has a named writer (docs/reports/reviews/task-492/seat-integration-1.md:10; one card). 10. The Files list is written once, in the Description (scripts/hooks/check-task-files.mjs:6; docs/reports/reviews/task-491/context-r1.md:369; docs/reports/reviews/task-492/context-r1.md:543: two cards, each with a second Files line). 11. A record a tool writes (a loop round) is written once, last; a second write takes the next number (docs/reports/reviews/task-82/GROUNDER-PLAN.md:86; one card). 12. A UI change states its 375px and tablet layout (docs/reports/reviews/task-491/GROUNDER-PLAN.md:68; docs/reports/reviews/task-492/GROUNDER-PLAN.md:33). 13. No-value or placeholder copy agrees with the card and the ruling and names its source (docs/reports/reviews/task-491/GROUNDER-PLAN.md:53; docs/reports/reviews/task-492/GROUNDER-PLAN.md:66). 14. Items an earlier fold carried (F19, F13) are in the plan or its not-built list (docs/reports/reviews/task-491/GROUNDER-PLAN.md:84; docs/reports/reviews/task-492/GROUNDER-PLAN.md:131). Admission reads: a trap joins on two cards or by name in an operator ruling; RR-0711 names four kinds, which seed traps 1 to 4 (a count re-pin, generated files, commit-message ids, wrong line numbers); every other trap resting on one card or one source is marked (one card) or (one source) and leaves at the first review that does not repeat it (traps 5, 6, 7, 9 and 11, and the second clause of trap 4). Cites are trimmed to their lines: trap 3 no longer claims an OWED FE id; trap 4 cites :96 for the line-offset part only; trap 8 cites the scenario part at task-491 :89 and the first-visit part at task-492 seat-reality-check-1.md:1. (c) prepFixture appends the hash line and a full block to every plan it writes, opts.plan overrides included, and backlog-lane.logic.test.ts:685 gets them by hand; every prepFixture review test is covered through the default; the post and commit tests (:851-1000) use stripRound's plan (:835) and do not check the line. Red-first tests: KT3 as written, KT3b missing block, KT3c a number outside 1..14, KT3d a 29-character reason, all red on the parent; KT1 caps the 14 present items at 15. Files line: none." Search phrase: a Known traps block with one line per trap number 1..N

F8. Answers reality-check#3. Section 3 (new item D14, RR-0712 item 4). Add: "scripts/hooks/check-backlog-task.mjs gains one commit-msg check: when the message holds one or more Task: trailers and is not a merge (the MERGE_HEAD exemption at :18 stays), every staged backlog/tasks/task-N card file (added or modified) must be named by a Task: trailer line of the message, else refuse 'task-N card is staged under Task: task-M: stage it in its own commit or name it in a Task: trailer'. A commit with no Task: trailer is untouched, so the board auto-commit job (its messages carry none) is unchanged. The check is stricter than today (code commits only, :23), so no guard is eased. The lane counts, and reports in its A-commit message, how many of the last 200 commits with a Task: trailer stage another card, so a false refusal is seen before the push; the 200 is the size of that look, not a limit, and the count changes nothing in the check. Red-first tests in check-backlog-task.logic.test.ts: TC1 a docs-only commit staging the task-491 and task-486 cards with Task: task-491 is refused (passes on the parent); TC2 two trailers naming both pass; TC3 no trailer passes; TC4 a merge passes. Files line: add scripts/hooks/check-backlog-task.mjs, src/tests/backlog/check-backlog-task.logic.test.ts" Search phrase: every staged backlog/tasks/task-N card file (added or modified)

F9. Answers plan-error-paths#5. Section D9. Replace "check() sets validationRequired when `git show L:scripts/hooks/check-lane-close.mjs` holds that export (the task-438 precedent, :17-18)." with: "check() sets validationRequired by reading L with `git ls-tree L -- scripts/hooks/check-lane-close.mjs`: a failed ls-tree, or a listed path whose `git show` fails or holds the export, sets it true (fail closed); only an empty listing (no such script at L: a fixture board, or a lane launched before the file existed) or a readable copy without the export leaves it false. The decision is a pure export validationRequiredFor(ls, show) so a test can inject a failed git. Red-first tests: V2, validationRequiredFor with ls status 128 and with a show status 128 returns true (red on the parent, where the helper is missing); control: an empty listing returns false, which keeps every existing close fixture green; V1 as written." Search phrase: only an empty listing (no such script at L

F10. Answers regression#10. Section D10. Replace "the hooks always allow only the task file, docs/reports/reviews/<task>/ and docs/reports/lanes/, so any other exempt path committed beside code stays on the Files line" with: "the code hook G1 refuses a write under src, scripts, mobile or migrations in a worktree not at Implementation (~/.claude/hooks/lane-guard.mjs:37-44; that file is outside the repo and unversioned, so the lane reads it in place before the sentence lands), so an exempt path under those roots gets no exemption from it, and any exempt path committed beside code stays on the Files line". Also: the rule-lists.json:23 correction is read against scripts/analysis/mcbylaws-loop/loop-gate-eval.mjs, where :287 and :369 set CI_NO_RUN and :39 returns early in staleLiveInputs, and the lane re-reads those lines at its head. Red-first test: E1 prints the new sentence (red on the parent, which prints the old one and holds no G1 text). Search phrase: the code hook G1 refuses a write under src, scripts

F11. Answers plan-error-paths#2, plan-error-paths#3, plan-error-paths#4, regression#6, regression#7. Section D11. NOT BUILT HERE (RR-0716: D11, D12 and this fold move to task-498; this text stays on this card as the source for task-498's plan; its tests F10, F11, F12, F13 and FO1 move with it). Replace the D11 list headed "Refusals, all before any write:" (items 1 to 6), its sentence "Exit codes: 2 usage; 3 refused, one line, nothing written; 1 failed after the merge began; 0 folded.", and the list headed "Steps:" (items 1 to 5) with the text below. Left as they are: the usage line, the branch rule and the gitFreeEnv sentence above the list, and the section headed "The generated set G, found by reading, with no new registry:" (items i to iii and the line 'A writer runs only when its output is tracked'), which sits between the two lists. Text: "D11 runs in this order. Usage check, exit 2, nothing read from git: --lane given; --board, --branch and --body well formed; --body, when given, is a readable non-empty file, and its text is read now. Refusals, exit 3, one line, nothing written: R1 the board is not on wf2/board. R2 a dirty board: the old refusal 2 carries over unchanged, that is any line of `git status --porcelain --untracked-files=all` except the node_modules links (the backlog-lane.mjs:84 filter), an index.lock, or a MERGE_HEAD, now through the F3 helper, which adds the untracked-review-file exception. R3 the lane branch is missing, or its tip T is already an ancestor of HEAD; from here T and git log HEAD..T are read. R4 close first (F12). R5 the review-to-close window: the old refusal 5 carries over unchanged, that is 'A running lane is a board task in RUNNING with an @lane-X assignee whose branch is checked out in a live worktree W. The 22 dead branches have no worktree, so they do not count.', 'It is in the window when W holds, on disk, tracked or not, docs/reports/lanes/*/X/(in-)?out-*.txt and its task in W is not finished.' and 'Each such lane is named with the path.'; added here: when no live worktree matches the take-note branch it looks in every live worktree for docs/reports/lanes/*/X/ and counts a hit as the window (a hand-launched lane has no take note); no override flag excuses a lane. R6 the lane's card was edited on the board since the branch point (F14). R7 McBylaws-Task or McFrontend-Task names two or more distinct ids in HEAD..T (F16). R8 a Spec-diff N-A line is owed and none is found (F13). R9 conflicts: the old refusal 6 carries over unchanged, that is `git merge-tree --write-tree --name-only --no-messages HEAD T` exits 1, any conflicted path outside the generated set G is refused and listed, and those are resolved by hand in a merge commit of the same form. After R9 the whole message is built (subject, --body text, trailers, any N-A line); a failure to build it is exit 3, so no later step depends on a file or a log read. Before step 1 the command re-reads git status --porcelain (F3 helper) and the board HEAD sha and refuses with exit 3 on any difference. Exit 1 is used only once the merge has begun; exit 0 is a landed fold. Step 1 git merge --no-ff --no-commit T. Step 2 git add every path the merge left unmerged that belongs to G, changed or not (an unmerged path whose regenerated text equals the base stays unmerged until added), plus every G output a writer changed. Step 3, before the commit: MERGE_HEAD must exist and equal T and HEAD must equal the sha read before step 1; if not (the board job concluded the merge, Q1 no) exit 1 printing the sha and the hand recovery, with no abort and no reset. If the commit is refused, run git merge --abort (Q2) while MERGE_HEAD exists. After the commit verify HEAD^1 is the old HEAD and HEAD^2 is T through a pure verifyParents(sha) helper; on a mismatch print the sha and a hand recovery (a corrective merge commit of the same form) and exit 1; a landed commit is never reset, amended or aborted. Red-first tests (all red on the parent, where the script is missing; they move to task-498): F10 a missing --body file exits 2 and HEAD is unchanged; F11 a G-only conflict whose regenerated text equals HEAD's folds; F12 a pre-commit stub that concludes the merge itself gives exit 1 with the sha and no abort; F13 verifyParents with a wrong parent returns the recovery text; FO1 a board with two defects reports R2 before R4, and a lane that is both in the window and card-edited reports R5 first. Files line: none on this card (backlog-fold.mjs and backlog-fold.logic.test.ts leave it)." Search phrase: NOT BUILT HERE (RR-0716: D11, D12 and this fold move to task-498

F12. Answers regression#8. Section D11 refusal R4 (see F11). NOT BUILT HERE (RR-0716: moves to task-498 with D11; source text for its plan). Add: "R4 becomes: the task held by @lane-X is BUILT or DONE in T's tree and its close commit C (the first commit of HEAD..T, oldest first, whose copy of the card is finished) is found; every path changed from C to T is under docs/reports/lanes/ or docs/reports/reviews/<task>/ or is the card itself, else refuse (exit 3) 'code changed after the close commit C: <paths>' (the close check ran on C only; the manual fold a3e3eb653 recorded it, so the tool may not be easier). The command ends by printing 'station owed on <new HEAD>' and prints the window lanes at the start as well as the end; the station run, the status line and the queue row stay with the orchestrator, are not made by the tool, and nothing is eased. Red-first tests (red on the parent, script missing; they move to task-498): F14 a src file committed after the close commit is refused naming C and the path; control: a records-only commit after the close folds; F1 gains a staged orchestrator file refused as dirty, which keeps merge --abort from losing staged work. Until task-498 lands, the orchestrator makes this check by hand when folding, as a3e3eb653 records." Search phrase: Until task-498 lands, the orchestrator makes this check by hand

F13. Answers integration#1. Section D11 refusal R8 (see F11). NOT BUILT HERE (RR-0716: moves to task-498 with D11; source text for its plan). Add: "check-spec-diff.mjs has no merge skip and the fold's staged diff is the lane's whole diff. At R8, using the changed paths of HEAD..T read at R3: when any matches TRIGGER_RES (scripts/steps/, scripts/lib/compute/, *.descriptor.json) and none is a spec under docs/specs (SPEC_RE), a Spec-diff: N-A line is owed in the message body: the command copies the first such line found on a commit of HEAD..T (the gate accepted it there), else the one in the --body file, else it refuses with exit 3 before any write, naming the triggering paths; it never writes a why of its own. Red-first test F15 (red on the parent, script missing; it moves to task-498): a lane diff with a scripts/steps path and no spec is refused without the line and folds with a lane commit's N-A line; the fixture runs specDiffDecision on the assembled message. A hand fold carries the same line, as a3e3eb653 does." Search phrase: A hand fold carries the same line, as a3e3eb653 does

F14. Answers integration#3. Section D11 refusal R6 (see F11). NOT BUILT HERE (RR-0716: moves to task-498 with D11; source text for its plan). Add: "R6, exit 3, before any write: when the card of the task held by @lane-X differs at HEAD from its blob at merge-base(HEAD, T), the board has edited it since the branch point. The practice is that after launch only the lane writes its card and the orchestrator does the board merges (RR-0679, MORNING-DECISIONS.md:3477, practice 1, approved by the operator), but board-commit.zsh commits backlog/ edits every 10 minutes and the orchestrator does edit cards, so the check rests on what the code shows: the merge would be three-way, the result would differ from MERGE_HEAD, and the in-merge skip (check-lane-close.mjs:872, index blob equals MERGE_HEAD blob) would not hold, so the fold would be judged as a task move. Refuse 'merge the board into the lane first, or fold by hand'. Red-first test F16 (red on the parent, script missing; it moves to task-498): a card edited on the board after the branch point is refused; control: an untouched card folds." Search phrase: R6, exit 3, before any write: when the card of the task held

F15. Answers integration#4. Section 5 (7.4) and D10. Add: "The Spec 137 7.4 text this card writes (see F17) states, for a hand fold, that a merge concluded with git commit after git merge --no-commit runs the whole .husky/pre-commit (generator checks, typecheck, lint and the related run over every staged src and scripts file, line 56; .husky/pre-commit has no merge skip), and that only a merge made by git merge itself skips pre-commit, which is all that the table comments at rule-lists.json:23 mean by a clean merge commit; D10's wording of that line is unchanged. The command's own handling (printing the elapsed time, a refusing hook as the Q2 path, test F6's pre-commit stubs) is not built here and moves to task-498 with D11. Red-first test on this card: SP2 in backlog-brief.logic.test.ts asserts 7.4 holds 'whole .husky/pre-commit' and 'only a merge made by git merge itself skips' (red on the parent, where section 7 is missing)." Search phrase: only a merge made by git merge itself skips

F16. Answers integration#9. Section D11 refusal R7 (see F11). NOT BUILT HERE (RR-0716: moves to task-498 with D11; source text for its plan). Add: "McBylaws-Task and McFrontend-Task are read as one id per message (scripts/analysis/mcbylaws/cite-parse.mjs:12, :30), so the fold carries each only when the lane commits name exactly one distinct id for it; with two or more distinct ids R7 refuses with exit 3 before any write and says to fold by hand, because the push-side merge check is not shown to accept a union. Operator-Ruling lines are joined (scripts/analysis/policy-checks/lib.mjs:92) and the union stays. Red-first test F8b (red on the parent, script missing; it moves to task-498): two distinct McBylaws-Task ids in HEAD..T are refused; one carries; the two Operator-Ruling trailers still union as in F8." Search phrase: R7 refuses with exit 3 before any write and says to fold by hand

F17. Answers reality-check#6, reality-check#11. Sections 0, 5 (7.4, 7.5, 7.1) and 6. This replaces the earlier form of F17. Replace "Card A names none of their paths." with: "Card A shares one path with each: docs/reports/generated/rule-lists-by-kind.md is on all three Files lines (task-491's, task-492's and card A's own Files line in its Description); it is expected byte-equal (section 8), and when a fold moves it the orchestrator regenerates it with rule-lists.mjs page --write in the fold commit, by hand until task-498's command does it." Also replace "card A touches none of the paths on task-491's or task-492's Files lines (§6)" with "card A shares only the generated page rule-lists-by-kind.md with task-491's and task-492's Files lines (§6)". In section 0 replace "the fold command, the Spec 137 section with the known-traps list" with "the Spec 137 section with the known-traps list (the fold command moved to task-498, RR-0716)". In section 6 replace "subject to the window refusal: the fold command refuses while either of them is between its review inputs and its close" with "subject to the window rule, kept by the orchestrator by hand (no tool checks it until task-498): no fold while either of them is between its review inputs and its close". In 7.5 replace "(the fold command prints them)" with "(read from the live worktrees by hand until task-498's command prints them)". In 7.4 replace its five sentences: "`node scripts/analysis/backlog-fold.mjs --lane <name>` folds a lane into the board." and "Close first, then fold: it refuses a lane whose task is not BUILT, a dirty board, and any fold while a running lane (a RUNNING task whose branch is checked out in a worktree) holds review inputs and has not closed." and "It merges with no fast-forward, the board as first parent, so every running lane keeps its launch commit (launchCommitOf in the close check reads the board's first-parent chain); it regenerates the generated files (the documents whose `generated_by` in the table is a script, the rule-lists page, the system map) and commits through the real hooks; a conflict in a hand-written file is refused and resolved by hand in a merge commit of the same form." and "It never pushes." and "A running lane merges another lane's fold before its own close only when that fold touches none of its covered paths, because its close would review that diff again (coverageOf); it merges a named board commit, never "the latest tip"." with: "A lane is folded into the board by hand, in the form of a3e3eb653: a merge commit with no fast-forward and the board as first parent, so every running lane keeps its launch commit (launchCommitOf in the close check reads the board's first-parent chain). Close first, then fold: fold only a lane whose task is BUILT or DONE in the lane's tree, on a clean board, and while no running lane (a RUNNING task whose branch is checked out in a worktree) holds review inputs and has not closed; the orchestrator reads that from the live worktrees. Regenerate the generated files (the documents whose `generated_by` in the table is a script, the rule-lists page, the system map) and commit through the real hooks; a merge concluded with git commit after git merge --no-commit runs the whole .husky/pre-commit (no merge skip; line 56), and only a merge made by git merge itself skips it. A conflict in a hand-written file is resolved by hand in a merge commit of the same form. Never push (B4). A running lane merges another lane's fold before its own close only when that fold touches none of its covered paths, because its close would review that diff again (coverageOf); it merges a named board commit, never the latest tip. These rules are policy only until task-498's fold command lands; no tool checks them." In 7.1 the size sentence points to its Spec 08 home if the lane finds one by grep, else keeps the ruling cites named in F18. Red-first test: SP1 in backlog-brief.logic.test.ts asserts 7.4 holds 'BUILT or DONE' and 'policy only' (red on the parent, where section 7 is missing). Search phrase: A lane is folded into the board by hand, in the form of a3e3eb653

F18. Answers reality-check#9. Sections 3, 4, 6, 9, 11, 13 (size and the move of D11 to task-498, RR-0716). Replace "If it is over 115,000, stop and report before A7." in section 6, and the section 9 sentence "Card A fits two review parts at about 80,000 each, with no phases.", with: "Size after the folds and the move: the folds that stay add about 3,000 (F1), 5,500 (F2, with the three RR-0715 rules), 4,000 (F3), 6,500 (F4), 6,000 (F5), 8,000 (F6), 7,000 (F7), 4,500 (F8), 1,000 (F9), 0 (F10), 500 (F15), 1,000 (F17): about 47,000 (range 41,000 to 53,000). D11 (script and test, 38,000 to 55,000), D12 (2,000) and folds F11, F12, F13, F14 and F16 (about 15,500) move to task-498, a card of about 56,000 to 73,000, one review part; so this card is about 124,000 to 136,000 characters, two review parts. What the files hold on size: RR-0688 item 3 (MORNING-DECISIONS.md:3546-3549), a card's review range stays inside the default review size; RR-0690 decision 5 (:3560, answered yes at :3559), the target is one review part of about 100,000 characters with a ceiling of two parts and no single file over about 80,000; orchestrator item 31 (:3571, a validation, not a ruling), the true room is about 80,000 characters of diff per part because the 120,000 bound includes the context; RR-0691 (:3564), no phases. So the two-part ceiling is ruled, about 80,000 per part is a validated measure, and about 160,000 for the card is derived from the two, not ruled. What the lane does: it builds A0 to A6, measures with check-lane-close.mjs --review-diff task-493 | wc -c after A2, A4, A5 and A6 (expected about 127,000 at A5 and about 131,000 at A6), writes each figure in its notes and reports it to the orchestrator. The lane sets no stop of its own on a figure; whether a figure over about 140,000 at A5 or over about 160,000 is a stop is PILE 8." Also replace, in section 6 (commit order), "- A7: D11 and D12 (Q1, Q2, Q3)." with "- A7: not on this card (RR-0716): D11 and D12 move to task-498; their text, with F11 to F16, stays here as the source and is marked not built here."; replace the section 6 sentence "The fold of this card runs the new command from the lane tree: `node ~/Buildo-wt-mctool493/scripts/analysis/backlog-fold.mjs --lane mctool493`." with "The fold of this card is done by hand, by the orchestrator, in the form of a3e3eb653."; replace the STATUS line "STATUS: ready (A0-A5 can start now; A6 waits on Q5; A7 waits on Q1, Q2, Q3)" with "STATUS: ready (A0-A5 can start now; A6 waits on Q5; the fold command is task-498)"; replace the section 11 row "| Fold (item 2) | F1-F9 (J1 if Q1) |" with "| Fold (item 2) | moved to task-498 (RR-0716) |"; replace the D11 heading text "(new; built last; depends on Q1, Q2, Q3)" with "(new; NOT BUILT HERE: moved to task-498, RR-0716; source text for its plan)" and the D12 text "(only if Q1 is yes)" with "(NOT BUILT HERE: moved to task-498 with D11)". In section 4 the two headings backlog-fold.logic.test.ts and board-jobs.logic.test.ts, and every test under them, move to task-498; in section 13 Q1, Q2 and Q3 move to task-498 and are not asked on this card, which keeps Q5 and the cut." Search phrase: Size after the folds and the move: the folds that stay add

#### 16. Left for the operator (not folded)
1. Answered by RR-0716 ("yes to all"): the fold command (D11 with D12 and folds F11 to F16, commit A7) leaves this card and becomes task-498.
2. Answered by RR-0716 ("yes to all"): 200,000 is the ceiling of the size flag.
3. Q1 (may the 10-minute board auto-commit skip its run while a merge is in progress) moves to task-498 with the fold command; it is not asked on this card.
4. Q2 (may the fold command run git merge --abort on a merge it began) moves to task-498; it is not asked on this card.
5. Q3 (should the fold command also fold a lane's work before its close, --before-close) moves to task-498; it is not asked on this card.
6. Q5: does the second-round defect also cover post's remove-it-by-hand refusal (rule-lists.mjs:759), so A6 and the D4 part of F5 (the Superseded lines) are in scope? Recommend yes. On a no, F5 builds only the D3 parts and the round's page lines are not kept.
7. The cut: do phone tests at commit, the CLAUDE.md sentence and the Spec 135 short notes (original items 3 and 4) move to a second card launched after task-491 and task-492 fold? Recommend yes. It rests on the ruled two-part ceiling (RR-0690 decision 5) and no phases (RR-0691). With the fold command gone this card is about 124,000 to 136,000, so the second card is still needed only if those two items would push it past about 160,000 (derived); they add about 37,000, which would.
8. Question: should the lane stop, not only report, when a measure is over about 140,000 at A5 (the expected A5 figure is about 127,000, and A6 adds about 4,000) or over about 160,000 at A5 or A6 (derived, see F18)? Recommend yes to both. No ruling gives either number, and F18 sets no stop of its own.
9. Question: is the fixture() default in backlog-lane.logic.test.ts to become type build with the Files line scripts/analysis/thing.mjs (F4), at the cost of one plantEvidence run per default fixture call? Recommend yes. The alternative, type record with the Files line docs/specs/00-architecture/08_agents.md, re-points the pins at :14 and :148 and adds no run; F4 states both forms.
10. Question: should a later docs card add a rule-lists.json row for scripts/CLAUDE.md, so that the sentence at :140 can name the new size-flag pair? Recommend no for now. The sentence stays true, the tool's refusal names the pair, and a row edit touches a protected table file; if yes, that card adds the row first, with its table test, and edits the sentence in a later commit.
11. Question: should backlog-brief.mjs gain a small mode that prints the cite rules and the three RR-0715 rules for the plan-stage grounder, which the repo does not brief today? Recommend no for this card. RR-0715 names the grounder brief, which is the one at backlog-lane.mjs:199; a new mode adds a tool and about 2,000 characters, and the orchestrator can paste the same text into the hand-written plan-stage prompt. If yes, it joins A3 beside --planner.

Plan review round 1: 33 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-493/GROUNDER-PLAN.md; triage docs/reports/reviews/task-493/TRIAGE-PLAN.md
plan-error-paths#1 HIGH folded a card that names co
plan-error-paths#3 MED folded NOT BUILT HERE (RR-0
plan-error-paths#4 MED folded NOT BUILT HERE (RR-0
plan-error-paths#5 MED folded only an empty listin
integration#1 HIGH folded A hand fold carries
integration#2 MED folded a Known traps block
integration#3 MED folded R6, exit 3, before a
integration#4 MED folded only a merge made by
integration#5 MED folded exported so that tas
reality-check#1 HIGH folded A loose match never
reality-check#2 HIGH folded exported so that tas
reality-check#3 MED folded every staged backlog
reality-check#4 MED folded a card that names co
reality-check#5 MED folded a Known traps block
reality-check#7 MED folded a Known traps block
reality-check#10 MED folded the ceiling ruled by
regression#1 HIGH folded closeErrors passes t
regression#3 HIGH folded the old round was po
regression#4 MED folded the ceiling ruled by
regression#5 MED folded a card that names co
regression#6 MED folded NOT BUILT HERE (RR-0
regression#8 HIGH folded Until task-498 lands
regression#10 MED folded the code hook G1 ref

## Implementation Notes
2026-12-03 taken on the board at lane launch (lane mctool493, worktree /Users/brettpreston_macmini/Buildo-wt-mctool493, branch wf2/mctool493), RR-0240

2026-12-03 lane mctool493 session 1: building A0 to A6 as section 6 and fold F18 order them; D11, D12 and folds F11 to F16 are not built here (RR-0716, task-498). A6 and the D4 part of F5 are built on the recommended default of open item 6 (Q5 yes), pending that item; on a no, A6 and the Superseded lines are reverted and post keeps its remove-it-by-hand refusal. The fixture default of F4 is built as type build, pending open item 9 (PILE 9); on a no it becomes type record with the docs-only Files line. Open items 6 to 11 of section 16 stay the operator's.

A1 red attempt: tests R1, R2, R3, G1-G4 (check-lane-close.logic.test.ts) and BR1 (backlog-lane.logic.test.ts) staged alone with this task file; the pre-commit related run is expected to refuse.

A1 (D1 with F1, D2 with F2): red on the parent: R1, G1, G2/G4, BR1 (red-A1.out); R3 and the R2 plan-mode case red against a draft D1 testing line equality alone (red-A1-R3-draft.out); green in this commit's related run.

A2 red attempt: TY1, TY1d, FX1, TY2, DB1-DB3, NR4b-NR4h, MC1-MC4 (backlog-lane.logic.test.ts), RT1 and RT2 (rule-lists-table.logic.test.ts, moved from the launch per F4), DR1-DR4 (new deepseek-review-bound.logic.test.ts), staged alone with this task file.

A2 (D3 with F5 parts (v) and the -r<N> copies, D5 with F6, D6 with F4, F3): red on the parent in red-A2.out (22 cases; RT1 was red there for a wrong outputLists assertion, removed: a check card asks every list, so the moved case pins resolveTask only); the fixture() default is type build, pending open item 9 (PILE 9). The size rule has one copy, sizeBound in rule-lists.mjs, which deepseek-review.js imports and enforces before any call; buildLensInputs keeps reading DEEPSEEK_REVIEW_MAX_CHARS unchanged.

A3 red attempt: KT1, SP1, SP2, KT2, TY3 (backlog-brief.logic.test.ts), KT3, KT3b-d and the known-traps line and block in every prepFixture plan (backlog-lane.logic.test.ts), staged alone with this task file.

A3 (D7, D8, D13 with F7, F15, F17): red on the parent in red-A3.out (KT1, SP1, SP2, KT2, TY3, KT3, KT3b-d). Spec 137 section 7 appended after section 6 (no line above moves); 7.6 holds the 14 traps of F7; the known-traps line at this head is printed by backlog-brief.mjs --planner. The rule-lists page stays current (page --check).

A4 red attempt: V1, V1 control, V2 (check-lane-close.logic.test.ts), M1, E1, V-brief (backlog-lane.logic.test.ts), staged alone with this task file.

A4 (D9 with F9, the :209 part of D10 with F10): red on the parent in red-A4.out (M1, E1, V-brief, V1, V2). The G1 lines of ~/.claude/hooks/lane-guard.mjs:37-44 were read in place before the sentence landed.

A4 note: E1 first ran on a Files line whose rule-lists page entry matches a row (not exempt), so its red on the parent was the missing line itself; the case was moved to the exempt path docs/reports/lanes/x/, where the parent prints the old sentence. A5 red attempt: W1 (rule-lists-table.logic.test.ts) and TC1-TC4 (check-backlog-task.logic.test.ts), staged alone with this task file.

A5 (D10 rule-lists.json line 23 with F10; D14 with F8): red on the parent in red-A5.out (W1, TC1). The lines were re-read at this head: loop-gate-eval.mjs:287 and :369 set CI_NO_RUN; :39 returns early in staleLiveInputs. Deviation: the existing chain test of check-backlog-task.logic.test.ts ran .husky/commit-msg on the live index of the repo, so it failed in any commit that stages code (seen on the parent in red-A5.out); it now runs on an index copy equal to HEAD. D14 look-back: of the last 200 commits with a Task: trailer, 6 stage another card (510e2427a, b383cf1ce, 948728f02, 65fbdc49f, 05a8f9172, 550358a3a); the check would have refused those, none of them a lane code commit of this card.

Size (check-lane-close.mjs --review-diff task-493 | wc -c): after A2 95,373; after A4 139,354; after A5 152,294. Over the orchestrator's 140,000 line at A5, so the lane stopped before A6 and reported (open item 8 stays the operator's). Largest parts: backlog-lane.logic.test.ts 32,569; rule-lists.mjs 26,555; backlog-lane.mjs 23,643 (each edit of a long brief line shows the whole line twice); check-lane-close.mjs 17,263.

2026-12-03 RR-0727 (operator, verbatim: "2. yes", to the line "Task-493: close what is built and move the sixth commit to task-498"): this card is reviewed and closed on A1 to A5 at 152,294 characters, two review parts; A6 (D4, the Superseded lines of F5, open item 6) is not built here and moves to task-498 (RR-0725); open items 6 to 8 are settled by that for this card. The lane merged the origin tip 7be7f8e39 at a0ed61de6 (review size unchanged, 152,294); station PASS on a0ed61de6 (~/Buildo-scratch/push-station/pass/a0ed61de624cfebe0611ddfac424b14784e18c4c.pass).

Round 1 fix (out-code-review-p1#1 MED, grounder Alder-Rule-T4): red attempt with MC5 (backlog-lane.logic.test.ts) and DR5 (deepseek-review-bound.logic.test.ts) staged alone with this task file.

Round 1 fix of out-code-review-p1#1 (MED): red in docs/reports/lanes/2026-12-03/mctool493/red-fix-r1.out (MC5, DR5); a bound other than 120000 now reaches the plan-prep spawns, a lowered one is labelled (lowered) in sizeBound, FINDINGS-PLAN.md line 1 and the review tool's stderr. The six LOW and NIT findings are recorded in TRIAGE.md as pile, carried to task-498.

## References
- docs/reports/reviews/task-493/GROUNDER-PLAN.md
- docs/reports/reviews/task-493/TRIAGE-PLAN.md
- docs/reports/reviews/task-493/seat-integration-1.md
- docs/reports/reviews/task-493/seat-reality-check-1.md
- docs/reports/reviews/task-493/seat-regression-1.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
- compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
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
- RR-0390 task-430 output review size: option A, one larger review message, tried once — "Let's try A." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1961)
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
- RR-0429 Dated notes are kept short — "Keep notes short." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2202)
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
- RR-0390 task-430 output review size: option A, one larger review message, tried once (names RR-0390) — "Let's try A." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1961)
- RR-0429 Dated notes are kept short (names RR-0429) — "Keep notes short." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2202)

## Prior reviews and lane reports
### task-493 (this task)
- docs/reports/reviews/task-493/FINDINGS-PLAN.md
- docs/reports/reviews/task-493/FOLD-CHECK.md
- docs/reports/reviews/task-493/GROUNDER-PLAN.md
- docs/reports/reviews/task-493/TRIAGE-PLAN.md
- docs/reports/reviews/task-493/seat-integration-1.md
- docs/reports/reviews/task-493/seat-reality-check-1.md
- docs/reports/reviews/task-493/seat-regression-1.md

## Dependencies
- (none)
