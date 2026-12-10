# Review context for task-538 (no plan id) written 2026-12-10 by backlog-brief.mjs (round 2)

## Task
task-538 TOOLS.EARLY - the real commit checks run on a lane's staged build before any long job; the launch dry run runs the launch's own brief step; a note on a reviewed card is refused (RR-1054, RR-1059)
status: LATER · milestone: m-3 · assignee: none · labels: LANE-RECORDS

## Description
Why: on 2026-12-09 the task-191 capture ran for 2 h 21 min before the lane's build first met the commit hooks; the hooks then refused three times and a second capture was needed (audit: ~/Buildo-scratch/lanes-20261209/AUDIT-MISTAKES-20261209.txt, groups A and C). Operator, verbatim, RR-1054: "Create a tooling plan that addresses these issues and the issues with the capture - most of the time your plan is wrong - also look back at other ideas that were rejected by earlier tooling plans and dont suggest those as answers. Bring back a grounded plan". RR-1059: "yes I am open to a new tooling card".

Source plan and its grounding (read both whole before planning; the grounder's file wins where they differ): ~/Buildo-scratch/lanes-20261209/tooling-plan/TOOLING-PLAN-20261209.md and ~/Buildo-scratch/lanes-20261209/tooling-plan/GROUNDER-TOOLING-PLAN.md.

Scope = the grounder's minimum set (its section 12), in build order: (1) T1 reshaped: a shared pre-commit check list, a named pre-capture form of the step check, a station mode that runs the repo's own commit checks on the staged build and writes a pass bound to the staged diff, and a capture job that refuses to start without that pass, before any database write; (2) T4: the launch dry run and the launch run the brief step before the take; (3) T6: a note on a card with a grounded plan is refused, using the repo's own plan predicate; (4) T3, migration form only: a database rehearsal before the output review; (5) T5, tool half only: the lanes listing prints plan state, live lanes, the push line and the lock holders. Struck by the grounder and not in scope: T2, T7, the gate --ci refusal, the Spec 08 note, the reply-check half of T5.

Open with the operator (not yet answered; grounder section 13): the station script gets the new mode; the lane guard is edited for item 3; the new rule of item 4. Not built until each has his word.

Added after the plan was grounded and NOT yet grounded: a disk check inside the capture job (the second capture stopped at 20:32:59 on 2026-12-09 when the disk filled and the container host stopped; ~/Buildo-scratch/dbjobs/MB121-RECAP/run2/teststack/HOLD.txt). A grounder rules it before it joins the plan.

Not before the push of tasks 191 and 510 (Spec 137 7.4: the tools it changes are shared by running lanes). The planner writes the plan; this description is the brief for it, not the plan.

Files: .husky/pre-commit, .husky/pre-commit-checks.sh, scripts/analysis/step-validate.mjs, scripts/analysis/precommit-budget.mjs, docs/reports/generated/precommit-budget.json, scripts/analysis/backlog-lane.mjs, scripts/hooks/check-lane-close.mjs, scripts/analysis/backlog-next.mjs, docs/specs/00-architecture/137_mcqueue.md, src/tests/hooks-composition.infra.test.ts, src/tests/hook-partial-staging.infra.test.ts, src/tests/spec133-bylaw-handbook.logic.test.ts, src/tests/backlog/rule-lists-table.logic.test.ts, src/tests/capture-guard.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-next.logic.test.ts

## Acceptance criteria
- #1 (T1) A capture job of the task-533 form refuses at c1, before any database write, unless a station precommit PASS exists for its pinned staged diff and head. The pass comes from the repo's one pre-commit list run on the staged build. It tolerates only the capture-fed rows. A real commit never reaches that tolerance.
- #2 (T4) The launch dry run and the launch run brief.mjs on the launch's own spec before the take. A refusal takes nothing and makes no worktree.
- #3 (T6) A note (by the backlog CLI or by a hand edit) on a LATER or WAITS card whose latest grounder plan file ends with the card's current Plan hash is refused by lane-guard. The guard uses the repo's own predicate.
- #4 (T3) check-lane-close.mjs --review-diff refuses a range that adds or changes a migration when no test-stack REHEARSAL.pass names that file's sha256.
- #5 (T5) backlog-next --lanes also prints each waiting plan's gate state, the RUNNING cards with no live lane, the push line, and the SUITE.lock and test-stack dblock holders.

## Implementation Plan
#### PLAN-538-v1: TOOLS.EARLY. The real commit checks run on a lane's staged build before any long job. The launch dry run runs the launch's own brief step. A note on a reviewed card is refused (RR-1054, RR-1059, RR-1060). Board HEAD 764634666cafe013457c2f683ac03af722c4bb74. Every cite below was read at this head.

Type fix (set first by the orchestrator). Lane mctools538, label LANE-RECORDS, milestone m-3, priority high. Lane folder: docs/reports/lanes/<date>/mctools538/.

Rulings:
- RR-1054: "Create a tooling plan that addresses these issues and the issues with the capture ... Bring back a grounded plan".
- RR-1059: "yes I am open to a new tooling card".
- RR-1060: "if the grounder agreed ... I only accept ideas that have been approved". This approves three items: the station mode, the lane-guard edit, and the rule that a database rehearsal comes before the output review.
- RR-0968: "expanding the size first".
- RR-1062, RR-1063 and RR-1065: the push was made, and the McLane protocol applies.

Scope is the grounder's section 12 (~/Buildo-scratch/lanes-20261209/tooling-plan/GROUNDER-TOOLING-PLAN.md:201-212), with the changes in its sections 3, 5, 7 and 8, built in this order: T1 reshaped, T4, T6, T3 (migration form only), T5 (tool half only).

Struck (grounder :212): T2, T7, the gate --ci refusal, the Spec 08 note, the T5 hook half. Nothing else enters the plan.

Card order: after the push (RR-1065) and after task-485's launch (RR-1060).

#### A. Card fields the orchestrator sets before plan-prep (proposed)

Files line (Description, once):

Files: .husky/pre-commit, .husky/pre-commit-checks.sh, scripts/analysis/step-validate.mjs, scripts/analysis/precommit-budget.mjs, docs/reports/generated/precommit-budget.json, scripts/analysis/backlog-lane.mjs, scripts/hooks/check-lane-close.mjs, scripts/analysis/backlog-next.mjs, docs/specs/00-architecture/137_mcqueue.md, src/tests/hooks-composition.infra.test.ts, src/tests/hook-partial-staging.infra.test.ts, src/tests/spec133-bylaw-handbook.logic.test.ts, src/tests/backlog/rule-lists-table.logic.test.ts, src/tests/capture-guard.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-next.logic.test.ts

The rule lists it resolves (read at HEAD): agents-s5-1to3, agents-s7-s11, eng-all, plan-protocol, plus the m-3 increment and milestone lists. Spec 137 is attached to no row, so the rule-lists page does not move.

Acceptance criteria (proposed):
1. (T1) A capture job of the task-533 form refuses at c1, before any database write, unless a station precommit PASS exists for its pinned staged diff and head. The pass comes from the repo's one pre-commit list run on the staged build. It tolerates only the capture-fed rows. A real commit never reaches that tolerance.
2. (T4) The launch dry run and the launch run brief.mjs on the launch's own spec before the take. A refusal takes nothing and makes no worktree.
3. (T6) A note (by the backlog CLI or by a hand edit) on a LATER or WAITS card whose latest grounder plan file ends with the card's current Plan hash is refused by lane-guard. The guard uses the repo's own predicate.
4. (T3) check-lane-close.mjs --review-diff refuses a range that adds or changes a migration when no test-stack REHEARSAL.pass names that file's sha256.
5. (T5) backlog-next --lanes also prints each waiting plan's gate state, the RUNNING cards with no live lane, the push line, and the SUITE.lock and test-stack dblock holders.

#### 0. Line-stable rule (keeps live cites true)

Only one waiting plan cites a file this card edits: task-524 (LATER).
- Its verdict cites: backlog-lane.mjs:191 and :192, and 137_mcqueue.md:209, :212, :215 and :218.
- Its prose cites (not read by the gate): backlog-lane.mjs:39 and :133.
- task-132 cites only 137:209. task-485 cites pre-push-checks.sh:12, which this card does not edit.
- No waiting plan cites check-lane-close.mjs, backlog-next.mjs, step-validate.mjs, precommit-budget.mjs or any test file on the Files line. I checked GROUNDER-PLAN*.md of every LATER or WAITS card that has a review folder.

Live lanes at HEAD (liveLanes): task-100 (mcdb100) and task-496 (mcdb496). Their Files lines name none of this card's paths.

Therefore:
- Spec 137: in-place appends on :215 only. No line moves. The quotes of task-524 at :215 and :218 stay on their lines.
- check-lane-close.mjs: one in-place edit at :856 (section 3). The new functions go after refreshMoves (:1339-1358), before the main line, so only :1359-1360 move. The T3 check adds lines between :1327 and :1328. Nothing cites :1328-1360.
- backlog-lane.mjs: the take-to-G1 block (:117-151) moves below the spec block, so the spec lines :153-217 keep their text and shift up as unchanged context. task-524's verdicts at :191 and :192 then map through the diff. plan-prep refresh (task-528, Spec 137 §7.7) re-points them after the fold, with no grounder owed. Its prose cite :133 is not gate-read.

#### 1. T1 reshaped (commit 1): one pre-commit list, the pre-capture step check, the station mode, the job refusal

#### 1.1 What is true today (read at HEAD)

- The hook's checks are .husky/pre-commit:16-86, one && chain:
  - :19 gate.mjs --staged;
  - :49 step-validate --staged --fast;
  - :50 lint-staged;
  - :54-55 typecheck and lint;
  - :56-86 the J2 steps suite (when scripts/lib/step or compute is staged) and the related run.
- The pre-push list form already exists: .husky/pre-push-checks.sh:1-14, sourced by .husky/pre-push:42-45 and by the station (station.sh:43-45; task-424).
- commit-msg is .husky/commit-msg:2-10. It reads only "$1" and the index.
- step-validate reads its flags at :356-371.
  - The #44 hard stop is at :6427, the attribution hard stop at :6429, and the registry hard stops at :6488-6489. The exit comes at :6532.
  - The repo already names the golden-derived registry rows: CAPTURE_DERIVED_REGISTRY_IDS.G8 = [30, 31, 38, 39, 40] (:3252). These are the same as GATE_INVARIANT_IDS C, D and G (:4398-4400) and capture-guard.js:67 CAPTURE_DERIVED_GATES ['C','D','G'].
- precommit-budget.mjs:
  - :32 HOOK_REL_PATH is '.husky/pre-commit'.
  - :53-64 hookStages parses that file.
  - :72-92 budgetDecision is RED when hook_sha256 differs from the live hook.
  - :131-160 measure() needs an empty index.
  - The evidence was measured 2026-11-20: registry_s 33.19 against the pinned 33.2 (124a appendix:515).
- The station has only suite, push and status (station.sh:2-5). The suite takes the lock at :37-38, refuses a dirty worktree (:20, :30) and writes pass/<HEAD>.pass.

#### 1.2 Items the grounder left UNVERIFIED, resolved by reading

- **Pre-capture step check exits non-zero on the stale witness:** verified.
  - ~/Buildo-scratch/dbjobs/MB121-RECAP/dry/fast.out:156-165 shows `#44 WITNESS ... FAIL:STALE:...:standalone`, `HARD STOP: #44 WITNESS failed`, then RC=1. The scorecard says hard-stop=false (:46), so #44 is the only hard stop.
  - run3/dry/fast.out gives the same result (MB121-RECAP/REPORT.md, section RUN 3, "The fast step check ... RC=1 ... The only failing line is the expected #44").
- **Which rows are capture-fed:** the repo's own set. CAPTURE_DERIVED_REGISTRY_IDS.G8 (step-validate.mjs:3252) = #30, #31 and #38-#40. Add the #44 rows of kind FAIL:STALE (gates/witness.mjs:13, :1032: source_fingerprint differs from the current fingerprint).
  - #41 (G7, red-first proof) is not capture-fed and stays hard.
  - The #44 attribution (:6429) and every other #44 FAIL kind stay hard.
- **Does a commit-msg check depend on capture facts?** Partly.
  - commit-msg reads the message and the staged index (.husky/commit-msg:2-10).
  - gate.mjs --commit-msg judges the message against the staged entries, the register at HEAD and at the index, and the staged panel records (gate.mjs:266-283, :292-310).
  - It reads no golden or witness content. But it reads the staged path list and the panel record, which a lane may stage only after the capture (task-191 wrote panels/MB-121.json after the capture, NEXT.md:25).
  - So a pre-capture --msg run proves the message against the pre-capture index only. The real commit stays the proof for the final index.
- **lint-staged with and without matching files:** read in node_modules/lint-staged 16.4.0.
  - The config (package.json) runs `biome check --no-errors-on-unmatched` on three src globs, with no write.
  - With no task matching, runAll.js returns at NO_TASKS before any backup.
  - With matches, gitWorkflow.js:272-274 makes a backup entry on the shared stash list (create, then store). :428 drops it by its own hash.
  - This is the same as in every real commit. The station adds no new kind of stash use.
- **The four DB job hooks-check templates:** all four use `gate.mjs --ci --base` after a private index: MB118-RECAP, MB119-RECAP, MB42-RECAP and MB121-RECAP (with run2 and run3 copies). I listed them with grep.
  - The gate --ci refusal is struck (grounder :100, :212), so these templates are not edited.
  - T1 does not rely on them. The pre-capture proof becomes the station run in the lane's real worktree.
- **Who runs the list outside a commit, including the steps suite and the related run:**
  - The lane runs `bash ~/Buildo-scratch/push-station/station.sh precommit <lane worktree> [--msg <file>]`. This is the same route by which lanes already run `station.sh suite` (Spec 137 practice 4, 137_mcqueue.md:154). The station runs the tests under the suite lock.
  - No session types the runner name or a full-suite command. lane-guard B1 and B6 see only the station command line (lane-guard.mjs:85-86, :107).
  - The orchestrator runs it only on the operator's word or when a lane is gone.

#### 1.3 What changes in the repo

(a) New file .husky/pre-commit-checks.sh holds lines :16-86 of today's hook, byte for byte, with one change: the step check line reads `node scripts/analysis/step-validate.mjs --staged --fast $SV_EXTRA &&`. Its header says:
- the caller sets SV_EXTRA and sources it;
- .husky/pre-commit sets it empty;
- the push station's precommit mode sets --pre-capture.
The list never sets SV_EXTRA and never names --pre-capture.

(b) .husky/pre-commit keeps its header comments. Its executable lines become exactly `SV_EXTRA=` and `. ./.husky/pre-commit-checks.sh`.
- The hook sets the value itself, so an SV_EXTRA in a commit's environment is overwritten. No lock, no env switch and no flag can reach the tolerance from a commit (grounder :89).

(c) step-validate.mjs:
- parseArgs (:356-371) accepts `--pre-capture`, only with `--staged`. Otherwise it refuses: `usage: --pre-capture needs --staged (the push station's pre-capture form; a commit never passes it)`, exit 2.
- One new pure export, preCaptureTolerance({ witness44, registryFail }), is the one rule:
  - a #44 result is tolerated when its attribution list is empty and every non-PASS row is FAIL:STALE:<slug>:<invocation>;
  - a registry failure is tolerated when its id is in CAPTURE_DERIVED_REGISTRY_IDS.G8.
- With the flag:
  - :6427 does not set anyHardStop for a tolerated #44. It prints `[step-validate] PRE-CAPTURE: #44 WITNESS stale for <slug>, tolerated (the capture fixes it; the real commit still refuses it)`.
  - :6488 leaves tolerated rows out of registryHardStopFails and prints one such line per row.
  - Without the flag nothing changes.

(d) precommit-budget.mjs:
- reads the stages from the list file;
- hashes both files (hook text, a NUL, then list text) as hook_sha256;
- matches the step check stage by prefix, so `$SV_EXTRA` does not break the registry_s swap (:39-41, :145);
- updates selfTest (:162) and the evidence $comment to name both files.
R-EC (124a:840) says "each file-only stage of .husky/pre-commit" and "the live hook". This plan reads the hook as the hook together with the list it sources, as task-424 read pre-push. No Spec 124a text changes (cap, section 6).

(e) docs/reports/generated/precommit-budget.json is re-measured by `node scripts/analysis/precommit-budget.mjs --measure`:
- run by the lane with an empty index, after (a)-(d) are on disk and before staging;
- the new evidence goes in commit 1, so #52 stays green in that commit.

#### 1.4 The station mode (LOCAL; delivered as in section 7)

`station.sh precommit <worktree> [--msg <message file>]`:
1. Refusals, before the lock, each exit 3:
   - `STATION REFUSED: usage: station.sh precommit <worktree> [--msg <message file>]`
   - `STATION REFUSED: precommit: --msg <f> is not a readable file`
   - `STATION REFUSED: missing <wt>/node_modules link (memory worktree-link-both-node-modules)` (and the same for mobile/node_modules)
   - `STATION REFUSED: precommit: <wt> has no .husky/pre-commit-checks.sh (task-538): merge the board tip into the worktree first`
   - `STATION REFUSED: precommit: nothing is staged in <wt> (the pass binds to the staged diff): stage the build first`
2. The id is the sha256 of `git diff --cached --binary --no-color --no-ext-diff`. This is the same bytes the job pins as PATCH_SHA. The run3 pin measured plain and --binary as equal (expect.zsh:18-19).
3. It also records HEAD and the sha256 of the unstaged diff.
4. It takes the suite lock exactly as the suite mode does (station.sh:37-38): one run at a time. A DB job's lock is a directory, so the take fails and the station says it is held.
5. It runs `( SV_EXTRA=--pre-capture; . ./.husky/pre-commit-checks.sh )` with its output in runs/pc-<id12>-<time>/precommit.log. With --msg, and only after a passing list, it runs `sh ./.husky/commit-msg <file>`.
6. Afterwards HEAD, the staged id and the unstaged hash must be unchanged. Otherwise the run fails: "the index, the worktree or HEAD changed during the run".
7. On a pass it writes pass/<id>.precommit with these lines: task: push-station precommit, RESULT: PASS, patch_sha256: <id>, head: <sha>, branch, worktree, msg_sha256: <sha or none>, run, at. It prints `STATION PRECOMMIT PASS <id12> -> <file>`.
8. On a fail it writes fail/<id>.precommit with the same lines plus the log tails. It prints `STATION PRECOMMIT FAIL <id12> -> <file>` and exits 1.
   - The remedy, the first line of the fail file: "fix what the log names, re-stage, run station.sh precommit again; a changed index is a new id".
9. `station.sh status` also prints the pass or fail of the current staged id.

#### 1.5 The job refusal (LOCAL, the task-533 job form)

One check goes in the job's own c1.zsh, right after the dblock line (the MB121 port: c1.zsh:14). This is before the capture tree, the lock and any database read or write.
- PCF is ~/Buildo-scratch/push-station/pass/$PATCH_SHA.precommit. It must hold the lines `RESULT: PASS`, `patch_sha256: $PATCH_SHA` and `head: $PIN`. Otherwise:
  - refuse "no station precommit PASS for the pinned staged build (patch <12>, head <9>): bash ~/Buildo-scratch/push-station/station.sh precommit <lane worktree>, fix what it reports, re-pin the patch if the index changed, then start again (nothing was written)".
- The job form's pin command becomes `git diff --cached --binary --no-color --no-ext-diff`. This is the same bytes as today's pins when no binary file is staged.
- The orchestrator's preflight list gains one line: the precommit pass for PATCH_SHA exists.
- The check is not in captureGuardDecision. That function is pure by its header (capture-guard.js:24-25), and a refusal inside c2 would trigger the job's restore (grounder :94-97).
- ~/Buildo-scratch/dbjobs/_common is not edited. Current jobs use only its tsenv.zsh (MB121 run3 expect.zsh:90). Their c1 is their own port.

#### 1.6 Tests, written first and proven red by a refused commit attempt

Precedent: task-191 red.out. Only the tests are staged, and the related run refuses. The output is saved as red-1.out in the lane folder.

- hooks-composition.infra.test.ts, new describe "task-538, one pre-commit list":
  - PC1: .husky/pre-commit's executable lines are exactly ['SV_EXTRA=', '. ./.husky/pre-commit-checks.sh']. Red today.
  - PC2: the list holds `step-validate.mjs --staged --fast $SV_EXTRA` once, no SV_EXTRA assignment and no "--pre-capture". Red: the file is missing.
  - PC3 (planted): a list with the step check removed, or a hook that sets SV_EXTRA=--pre-capture, is caught.
  - PB1: checkPrecommitBudget's stages equal hookStages(list text), and its hash covers both files. A one-byte change to either file turns it RED. Red today.
  - The existing pre-commit cases (:70-140, :207-367, :513-518) read a new PRE_COMMIT_CHECKS constant (the list text). The R-KM case (:513) loops over the list too.
- hook-partial-staging.infra.test.ts:89-92 reads the list's first code line.
- spec133-bylaw-handbook.logic.test.ts:259-264 reads the list.
- rule-lists-table.logic.test.ts:249-256 reads the list. Each turns red when the hook text moves, so each is re-pointed in commit 1.
- capture-guard.logic.test.ts, new describe "task-538, pre-capture form" (it imports step-validate.mjs; the main guard is at :6548):
  - PCAP1: an all-FAIL:STALE #44 with no attribution is tolerated. Red: the export is missing.
  - PCAP2: FAIL:MISSING, or any attributed row, is not tolerated.
  - PCAP3: registry ids 30, 31, 38, 39 and 40 are tolerated; 41 and 52 are not.
  - PCAP4: the CLI refuses --pre-capture without --staged, with exit 2 and the usage text.

#### 1.7 First build step (B0, before any code)

- The lane copies the evidence file aside into its lane folder.
- It runs `node scripts/analysis/precommit-budget.mjs --measure` on the unchanged worktree with an empty index, then copies the evidence back.
- If registry_s is above 33.2 or docs_only_s is above 25.3, commit 1 cannot land: #52 would be RED.
  - The lane stops and the measured numbers go to the operator.
  - The numbers are not raised by the lane. A re-pin is seed plus migration (124a:515, migration 334), which is a database step and is not on this card (RR-0477).

#### 1.8 Cost

- About 5 minutes per station run. Measured: a failing run with the 196 s steps suite took 4m42s (commit-D2.out 18:15:38 to commit-D3.out 18:20:20).
- A passing run adds the related run, for example 114 s in commit-D5.out (UNVERIFIED as a total).
- It waits while a capture holds the lock, which is correct: it runs before a capture.

#### 2. T4 (commit 2): the launch dry run and the launch run the brief step before the take

- Today the dry run returns before brief.mjs: step() :103-111 returns at :106 in dry mode. The brief runs after the take (:120, :238).
- Change, in backlog-lane.mjs:
  - The take-to-G1 block (:117-151) moves below the spec block. The spec and merged-spec objects (:153-235) are built first, with no write. The ticket is the placeholder the dry run uses today (the ticket line near :216). The file writes at :221 and :234 move after G1.
  - After the plan gate (:91-97) and before the take, it runs `node <panel-tools>/brief.mjs --spec /dev/stdin`, with the spec on stdin and no --out. brief.mjs prints and writes nothing without --out (brief.mjs:49).
  - After G1, spec.extra[0] becomes the real ticket. The rest is as today.
- Refusal, exit 3, in both the dry run and the launch: `backlog-lane: refused: before the take: brief.mjs refused this launch's brief: <its REFUSED line or first error line>. Remedy: fix the card text or the --spec it names (a guarded name: launch with --spec whose goal is the card title and a pointer to backlog task view, the task-507 form); nothing was taken`.
- context-pack side effects, read: brief.mjs:23 runs ~/Buildo-scratch/panel-tools/context-pack.mjs. Outside --self-test, that script only reads plan-gen files and prints (context-pack.mjs:10-28). guard.mjs and lt-lib.mjs have no top-level writes. The pre-take run writes nothing.
- First build step: prove that brief.mjs reads `--spec /dev/stdin` from a spawnSync pipe (test BL-T4c). If it does not, the fallback is one temp file under os.tmpdir(), removed in finally, and the header line :15 is amended.
- Tests (backlog-lane.logic.test.ts). The fake brief.mjs at :80-81 learns no-out printing and a refusal word.
  - BL-T4a: a card whose title holds the refusal word. The dry run exits 0 today (red). After the change: exit 3 with the one line above, and no take line printed.
  - BL-T4b: a live launch of that card. Exit 3. The card is still LATER on the board, with no worktree, no branch and no lane folder.
  - BL-T4c: a clean card. The fake brief is called twice (stdin with no out, then --out). BRIEF-FILE stays last and AGENT-MODEL second to last.
  - BL-T4d: a --spec whose goal holds the word is refused before the take.
  - The existing :174-245 cases stay green.

#### 3. T6 (commit 3, repo half): the repo's plan predicate; the guard rule is LOCAL

- Repo:
  - In place at check-lane-close.mjs:856, the last-Plan-line regex becomes a one-line helper, lastPlanLine(text), on the same line.
  - New export planBoundAt({ root, taskId }), appended after :1358. It returns { bound, file, line, status, error }.
    - It reads the card file on disk in root, with status LATER or WAITS.
    - It reads latestRecord(GROUNDER-PLAN) at root HEAD (the task-528 name rule).
    - It is bound when that file's last Plan line equals `Plan: <id> sha256:<planHash(card on disk)>` (planHash :769-772).
    - It never throws. A git or read failure gives { bound: false, error }.
  - This uses the plan gate's own rule, so there is no second copy (grounder :147).
- LOCAL guard rule N1 in ~/.claude/hooks/lane-guard.mjs:
  - For Bash: inside the git segment loop (:114-132), which already tracks cd, a segment matching `backlog task edit <id> ... --notes|--append-notes` is checked.
  - For Write and Edit: before :45, a path matching `<root>/backlog/tasks/task-<n>( -...)?.md` is checked.
  - The guard imports planBoundAt from ~/Buildo-wt-board/scripts/hooks/check-lane-close.mjs. The precedent is station.sh:60 importing the board's tool. It calls it with root = the git top of the command's directory, or of the file.
  - Refusal: `BLOCKED by lane-guard N1: task-<n> is LATER or WAITS and its plan is grounded (<file> ends with Plan: task-<n> sha256:<12>, the hash of the card as it is now; check-lane-close.mjs planBoundAt). A note or a hand edit changes that hash and voids the plan review. Remedy: send the note as text to the card's planner for the next plan version, or to the lane after launch (Spec 137 7.3; RR-1060).`
  - When the predicate cannot be read it fails closed: `BLOCKED by lane-guard N1: the plan predicate cannot be read (<error>); notes on task-<n> wait until ~/Buildo-wt-board/scripts/hooks/check-lane-close.mjs loads.`
  - Allowed: --plan and --append-plan (the next plan version and the round block), status, label, assignee and references, every RUNNING or later card, and an unbound card. The take's own note is written from a child process (backlog-lane.mjs:120), which the hook never sees.
  - Edit-tool edits of card files are covered by the Write and Edit branch (grounder :148).
- Tests (repo), in check-lane-close.logic.test.ts:
  - PB-1: a fixture board, LATER card, GROUNDER-PLAN.md last line equal to the hash gives bound. Red: the export is missing.
  - PB-2: a note appended on disk gives not bound.
  - PB-3: RUNNING gives not bound.
  - PB-4: a GROUNDER-PLAN-2.md successor is the file read.
  - PB-5: no folder, or root not a repository, gives { bound: false } with error set for the second.
- Tests (LOCAL): a copy test-hook.mjs.new of ~/Buildo-scratch/lanes-20261117/enforce/test-hook.mjs, with a fixture repo. It runs the guard file named by its first argument.
  - N1a B: --append-notes on a bound card.
  - N1b A: the same on an unbound card.
  - N1c A: -s on a bound card.
  - N1d A: --append-plan on a bound card.
  - N1e B: Edit of a bound card file.
  - N1f A: Edit of an unbound card.
  - All of today's cases stay as they are.

#### 4. T3, migration form only (commit 4)

- In reviewDiffCli, between check-lane-close.mjs:1327 and :1328:
  - The covered range's added or changed migrations are read with `git diff --name-status --diff-filter=AM L HEAD -- migrations/`. Each gets the sha256 of its HEAD blob.
  - The tool reads ~/Buildo-scratch/dbjobs/*/REHEARSAL.pass (the existing form: MB42-342/REHEARSAL.pass has `migration=342_parcel_owner_inputs.sql sha256=<64>` and `target=127.0.0.1:55322/postgres`).
  - Each migration needs one pass file that has both a matching migration line and a target port of 55320-55329.
  - The pure rule migrationRehearsalErrors({ migrations, passes }) is appended after :1358.
- Refusal (exit 1, the fail() form :63): `check-lane-close: task-<n>: the range adds or changes migrations/<f> (sha256 <12>) and no test-stack REHEARSAL.pass under ~/Buildo-scratch/dbjobs names it with that sha256: run the database rehearsal of this migration on the test stack first, then make the review diff (RR-1060: a database rehearsal comes before the output review)`.
- If ~/Buildo-scratch/dbjobs cannot be read while a migration is in range, it refuses: "the rehearsal cannot be proven (fail closed)". With no migration in range nothing is read and nothing changes.
- The flow where HEAD moves after a station pass (the grounder's UNVERIFIED item) does not arise: this form binds to the migration file's sha256, not to HEAD. A records commit or a test-only fix leaves the pass valid. A fix that changes the migration owes a new rehearsal, which is correct. The station-PASS base part is not built (grounder :209, "migration form only").
- Limit, stated: a lane that makes its review diff some other way is not seen. The brief orders this one command (137_mcqueue.md:140; backlog-lane brief).
- Tests (check-lane-close.logic.test.ts, with HOME set to a temp folder):
  - RD-M1: a range adding migrations/999_x.sql with no pass. The diff prints today (red). After: refused with the line above.
  - RD-M2: a test-stack pass with the right sha prints the diff.
  - RD-M3: a pass with another sha is refused.
  - RD-M4: a pass with target 54322 is refused.
  - RD-M5: no migration in range leaves the diff unchanged, even with dbjobs missing.
  - RD-M6: dbjobs unreadable with a migration in range is refused, fail closed.

#### 5. T5, tool half only (commit 5)

- laneLines in backlog-next.mjs (:57-79) keeps its per-label lines first and unchanged. It then prints:
  - `waiting <id> (<lane>): plan reviewed (Plan sha256:<12>)` or `waiting <id> (<lane>): NO reviewed plan: <first gate error>`, for each card waitingCards (backlog-fold.mjs:809-820) returns. A read error prints `waiting <id>: unread: <error>`.
  - `running <id> <lane> <stage> (<worktree>)` from liveLanes (:44-74), and `running <lane>: unread: <error>` for its errors.
  - `running <id>: RUNNING with no live lane (no worktree on its branch, or its tip is already in the board)`.
  - `push: <pushState>` (backlog-fold.mjs:822).
  - `SUITE.lock: free` or `SUITE.lock: held: <its text, or the owner file names and first lines>` (a file from the station, a directory from a DB job).
  - `test-stack dblock: free` or `test-stack dblock: held: <owner>` (~/Buildo-scratch/dblock-teststack/HELD/owner, expect.zsh:93, :132).
- It refuses nothing and the exit code is unchanged. The default output is unchanged (NX4).
- Tests (backlog-next.logic.test.ts, HOME set to a temp folder):
  - NX1, NX3 and NX5 compare the first line only. Today they compare the whole output and would turn red.
  - NX6: a RUNNING card with no worktree prints the no-live-lane line. Red today.
  - NX7: the push line.
  - NX8: a lock file, a lock directory and a held dblock each print their holder.
  - NX9: a waiting card with a GROUNDER-PLAN prints its gate line.

#### 6. Spec 137 text: one line only (grounder :149, :198)

- Appended at the end of 137_mcqueue.md:215 (§7.3), same line: "Dated 2026-12-xx (task-538; RR-1060, verbatim "Editing the lane guard to refuse notes on reviewed cards"): a note (backlog task edit --notes or --append-notes) or a hand edit of the card file, on a LATER or WAITS card whose latest grounder plan file ends with the card's current Plan hash (planBoundAt in scripts/hooks/check-lane-close.mjs) (N1)."
- Cap: Spec 137 is not among the six tooling-kind lists (rule-lists.logic.test.ts:1010-1011: "nine until task-453: ... queue-137 ... are off"; resolve at HEAD gives agents-s5-1to3, agents-s7-s11, eng-all, plan-protocol and the increment and milestone lists). The line therefore does not grow the packed-size test there.
  - At HEAD, :986 is a GIT_* test, not a cap. The only "Dated note" check in that file is a placement check (:1250).
  - Spec 08 is not edited.
- Not written, by the cap:
  - the T3 rule in §7.2;
  - the T4 launch refusal in §7.1;
  - the "(no merge skip; line 56)" pointer at :218, already loose at HEAD (pre-commit:56 is the related-files line).
  - Spec 137:206 governs: "Where a tool and this text differ, the tool's refusal is what happens and the difference is carded". This card carries the difference, with RR-1060 verbatim already in its notes (DoD #5).

#### 7. LOCAL changes and how they are delivered

The LOCAL files are station.sh, lane-guard.mjs, the job form (task-533 and each job's own c1.zsh) and test-hook.mjs.

- The lane writes only its worktree and its lane folder. It does not edit any LOCAL file. This is the task-424 route (task-424 card section 4: "The lane does not edit or commit it. The orchestrator makes the edit ... and first copies the file ... the rollback") and the task-498 route (card :135, :500: "The orchestrator makes it after this card folds").
- The lane writes the full proposed files into its lane folder, with their sha256 in REPORT.md: station.sh.new, lane-guard.mjs.new, test-hook.mjs.new and job-form-c1-538.txt (the c1 line and the preflight line). The output grounder reads them under its Validation "plan" duty.
- After the fold, the orchestrator does the following, in this order:
  - L1: copies station.sh to station.sh.pre-538, puts station.sh.new in place, and checks it:
    - `bash -n` gives 0;
    - in the precommit case, grep finds 0 check commands and 1 `pre-commit-checks.sh`;
    - `station.sh precommit <clean worktree>` refuses with "nothing is staged";
    - `station.sh status` still prints the suite lines.
  - L2: copies lane-guard.mjs to lane-guard.mjs.pre-538 and puts the new file in place. It runs `node test-hook.mjs.new <live guard>`: all cases pass, and the N1 cases fail against lane-guard.mjs.pre-538 (red, then green).
    - This must come after the fold, because the import needs planBoundAt on the board. Before the fold, N1 fails closed and blocks every note.
  - L3: writes a dated note on task-533 (RUNNING, @orchestrator, not plan-bound) with the c1 line, the pin command and the preflight line. The next job's builder lane ports them and proves them with a dry test: refuse with no pass, a FAIL file, or a wrong head; pass with the right PASS.
  - L4: the first PASS-path proof of the station mode is the first capture lane after the install. Its c1 cannot start without a pass, so a broken mode shows as a refused start (minutes), not a lost capture.
    - Optional earlier proof: a throwaway worktree of the board tip with one staged test-only edit, run once. The operator removes it later (RR-1058 route).
- Rollback: copy back the .pre-538 files, then revert commits 1-5.

#### 8. What this card must not change, and the proof

Not changed:
- .husky/pre-push, .husky/pre-push-checks.sh and .husky/commit-msg;
- gate.mjs (no --ci refusal);
- capture-guard.js (the guard stays pure);
- the capture harness;
- Spec 08 (MCINC-7 :533 keeps its pair: note struck);
- rule-lists.json and backlog-fold.mjs;
- the four hooks-check templates;
- ~/Buildo-scratch/dbjobs/_common;
- protocol-check.mjs (T5 hook half struck);
- explained-diffs.json. The card's 2026-12-10 note owes its sentence fix "at the next touch of that file", and this card does not touch it.
- phase3-code-link.logic.test.ts:126 scans .husky/pre-commit only. After the move it no longer sees the list. It stays green and its reach narrows. It is not edited (it sits in a step test folder; one-line widening left to a later touch).

Stay green unchanged:
- hooks-composition task-424 T1-T5 (:551-621);
- backlog-lane.logic.test.ts L2, L3, SO1 and the plan-gate cases (:575-720);
- check-lane-close.logic.test.ts whole;
- backlog-next NX4;
- capture-guard vocabulary and decision cases (:65-180);
- install-hooks.infra.test.ts.

#### 9. Commits, size, lens set

Every commit carries Task: task-538 and Operator-Ruling: RR-1054, RR-1059, RR-1060. No register-shaped id goes in a message (trap 3: "R-EC", "R-CQ" and "M-246" are matched by the id pattern, cite-parse.mjs). .husky/* is a protected path (rule-lists.json protected_paths), so commit 1 lands before the close.
1. fix(137_mcqueue): one pre-commit check list sourced by the hook and the push station; step-validate --pre-capture tolerates only the capture-fed rows; budget keyed to both hook files and re-measured (task-538 commit 1, T1).
2. fix(137_mcqueue): the launch dry run and the launch run the brief step before the take (task-538 commit 2, T4).
3. fix(137_mcqueue): planBoundAt, the plan-hash predicate for the lane guard; Spec 137 7.3 note (task-538 commit 3, T6).
4. fix(137_mcqueue): the review diff refuses a migration with no test-stack rehearsal of its sha256 (task-538 commit 4, T3).
5. fix(137_mcqueue): backlog-next --lanes prints waiting plans, running cards with no live lane, the push line and the lock holders (task-538 commit 5, T5).

Size, estimated and UNVERIFIED: about 95,000 review characters (range 80,000 to 130,000), made of:
- T1 about 45,000 (the moved hook lines count twice);
- T4 about 16,000;
- T6 about 10,000;
- T3 about 12,000;
- T5 about 11,000.
This is under the 120,000 lens bound per input. Spec 137 §7.1 (:209) gives about 80,000 per part, two parts at most, so two parts are planned. Past 160,000, a third part is taken under RR-0968, the card's one size ruling (RR-0947 precedent). A split is a last resort.

One card, one lane, five parts. This matches the larger-cards rule and RR-0968: the parts share the hook list, the station and the close check, and none has a database step (RR-0477).

The LOCAL files are outside the review diff, as for task-424.

Lens set (rule-lists.mjs:278-287, type fix): plan error-paths; out code-review.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
Known traps:
1: applies, sections 1.6 and 5: the hooks-composition fork-cap count (:99) and the R-KM loop move to the list once, in commit 1; the NX whole-output pins move once, in commit 5; no later commit moves them again
2: applies, section 1.3 (e): precommit-budget.json is on the Files line with its generator precommit-budget.mjs --measure; the rule-lists page does not move (no row attaches Spec 137); the system map does not list .husky
3: applies, section 9: no M-n, LC-n, R-XX, INV-n or BOOT-1 token in any message; the budget rule and the host rule are named in words
4: applies, section 0: every cite re-read at 764634666; task-524's verdict cites at backlog-lane.mjs:191 and :192 map through the move and plan-prep refresh re-points them; no running lane changes a listed file
5: not applicable, no page-table key is added or removed and no response fixture, page golden or landing sample is touched
6: not applicable, the one new file .husky/pre-commit-checks.sh is under no chk3 component glob (policy-config.json chk3_component_globs)
7: applies, section 1.6: hook-partial-staging :89-92, spec133 :259-264, rule-lists-table :249-256 and hooks-composition re-pointed; section 5: NX1, NX3 and NX5 re-pinned; phase3-code-link stays green (section 8)
8: applies, sections 1.4, 3, 4 and 5: the station reads the index and HEAD at start and end; planBoundAt reads the card on disk and the grounder file at HEAD; T3 reads HEAD blobs and pass files at call time; T5 reads lock paths at call time
9: not applicable, no golden member and no capture writer is touched; the job refusal runs before any capture
10: applies, section A: the Files line is written once in the Description; this plan refers to it
11: applies, section 1.4: each precommit pass or fail file is keyed by the staged id; a re-run on the same id writes it again, and a new index is a new id; no loop record is written
12: not applicable, the change has no user interface: hooks, tools, a hook guard and a status view only
13: not applicable, no placeholder copy is shown to a user; refusal and status lines only, each naming its source
14: applies, section 8: the card's carried items (the explained-diffs sentence, the disk check, the count check) are named as not built here

#### 10. Risks

- The budget re-measure (B0) may exceed 33.2 s. Then commit 1 stops and the numbers go to the operator.
- A pre-capture related run or steps suite test that compares the engine with the committed capture would fail every pre-capture run, and the pass could not be had (UNVERIFIED: none is known). The FAIL names the test, the route is a grounder, and the tolerance is not widened by this card.
- A syntax error in the shared list blocks every commit, the fix included. PC1-PC3 and the hook's own run guard it. Revert commit 1 to restore.
- The N1 guard imports the board copy of the close check. A broken board blocks notes only, with a named line.
- T4 adds a few seconds to each launch (UNVERIFIED). A broken brief.mjs now stops a launch before the take instead of after it.

#### 11. What each measure would have caught in the 2026-12-09/10 evidence, before the capture

- **Attempt 4** (commit-D4.out: refused by the steps suite, increment6-owner-input.logic.test.ts:313, on E5, COV-1, H-A0097-1 and H-A0097-2; NEXT.md:52-54):
  - T1 yes. The run-3 index (patch 2084ec47) stages scripts/lib/compute, so the station's list runs the whole steps suite. The failing test compares the engine with the key, not with the capture, so it fails the same way before run 3. c1 would refuse run 3 until the fix.
  - This saves the after-capture refusal round, not run 3 itself: run 3 was owed for other reasons.
  - T4, T6, T3 and T5: no.
- **Attempt 5's message** (three register ids; GROUNDER-D191-attempt4.txt:6, :72-74):
  - T1 only if the lane passes its draft with --msg and the ids were already in the draft. c1 does not require --msg, so this is not forced. When the ids entered msg-build.txt is UNVERIFIED (file time 11:42 on 12-10, after the fix).
  - The others: no.
- **Run 3's rehearsal that collected 0 tests** (run3/teststack/hooks-check.out:137: private index, the capture tree as work tree; the hooks-path guard src/tests/hooks-path-guard.global.ts:20-31 could not find the real config):
  - T1 removes this cause for the pre-capture proof, because the station runs in the lane's real worktree.
  - The after-capture hooks-check.zsh of the job form is not changed (gate --ci refusal struck), so that fault stays there. It reported a failed run, not a vacuous pass.
  - The others: no.
- **Outside those three:**
  - T4 stops the half-made launch (E1: tasks 507, 97, 191).
  - T6 stops a note voiding a grounded plan (A5, A6, E2).
  - T3 stops a migration reviewed before its rehearsal (A1, task-97).
  - T5 gives status lines from one tool read.
  - None of these runs before a capture.

#### 12. NOT IN SCOPE UNTIL A GROUNDER RULES IT

These are facts only. Nothing here is built.

**(a) The disk check inside the capture job:**
- What happened: run 2 stopped at 20:25:43 local when the Mac disk filled. OrbStack logged "No space left on device" (vmgr.1.log :559) and the VM stopped. c2 then had rc=1, and the restore could not connect (REPORT.md, RUN 2 HOLD (1)).
- Measured: 2.6 GiB of job files and 1.1 GiB of table bloat. About 9.3 GiB is WAL, VM image growth or other host use and cannot be split.
- Before run 3, the floors were checked only before and after the capture, never during it.
- Built in run 3 (job-local blocks, not the repo):
  - DISK_NEED 18 GiB;
  - DISK_STOP 6 GiB, checked every 60 s in c2's poll loop, which stops the capture and restores by itself;
  - DISK_VAC 6 GiB before each VACUUM FULL;
  - a pre-capture VACUUM FULL;
  - `print -r --` on the way-out lines.
- The seat's read: IDEMPOTENCY-LENS-RUN3.md, B2 and the verdict at :120, "SAFE TO START as built". It can false-fire on any dip below 6 GiB. It can fail to fire if more than 6 GiB is lost in 60 s or outside the poll loop. LOW B-3: a guard stop leaves the disk short. No CRITICAL or HIGH finding.
- Run 3 passed: teststack/PASS.txt "PASS MB121-RECAP3 2026-12-10 11:24:54".
- What a grounder must rule:
  - Is it a job-form item (task-533 form, ported into every job), or is it per job?
  - Are 18 and 6 GiB the form's numbers, or measured per job?
  - Does it need a repo change? None is visible; it is LOCAL only.
  - RR-1058 (free disk by removing worktrees) is related.

**(b) A check that an explained-diffs count sentence agrees with the measured chain (the card's 2026-12-10 note):**
- The wrong sentence: the stdout_lines[] entry in docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json (commit ae587ec1e). It says ten migrations moved 315 to 324. The measured chain is 315, then 314 after the MB42 undo, then 324 after task-531 applied ten: a net nine.
- The gate reads only the key and the length of why: gates/captures.mjs:356-367, explainedDecision, "entry's why is N chars (< MIN_WHY_LEN)". No tool compares the prose with any number.
- The numbers exist in job records: PREFLIGHT q6 "324|343_...", expect.zsh MIGS_TOTAL=324 checked by c1, MB42-RECAP cap.out:8 and UNDO.txt:2-3, mcphone531 O1-apply.out.
- What a grounder must rule:
  - Can such a check be anything but parsing prose? RR-0678: "We have tried parsing and it didn't work", which rejected parsing review inputs.
  - Would a structured field (counts with source cites) be a new field (124a appendix:988, "no change adds a tool, field or rule its card or ruling did not name")?
  - Would it belong to the capture job (LOCAL) or to gate G (repo)?
- The sentence fix itself stays owed at the next touch of that file.

#### 13. Claims I could not verify

- That re-measuring the unchanged hook today stays at or under 33.2 s (B0 measures it).
- That no related or steps test fails before a capture only because the capture is not yet taken.
- That brief.mjs reads --spec /dev/stdin from a pipe on this Mac (first build step of T4, with a fallback).
- The run time of a passing station precommit run, and lock waits.
- The size estimate in section 9.
- The exact Spec-diff line check-spec-diff.mjs asks of commits that name 137_mcqueue without changing it. The lane reads its header before commit 1, as the task-528 commits did.
- Whether attempt 5's three ids were in the draft before the capture.
- That the 124a R-EC wording ("the live hook") is read as the hook together with its sourced list without a note. No text there is changed (cap).
- The grounder's cite :986 for the note cap. At HEAD that line is a GIT_* test, and the size cap on the tooling lists is :1010-1011.

#### 14. Operator questions

None now. The rulings answer every item:
- RR-1060 gives the station mode, the guard edit and the rehearsal rule.
- RR-0968 gives the size.
- Spec 137:206 covers the spec text left to the card.

One conditional item goes to him only if it happens. If B0 measures the pre-commit budget above 33.2 s, the measured numbers are brought back and are not raised by the lane (the RR-1064 reading). My recommendation then is a separate small card for the re-pin, because a re-pin is a seed plus a migration (RR-0477).

#### Definition of done (plan-level, beside the card's ten DoD lines)

- Each of commits 1-5 has a red attempt saved (red-<n>.out) before its code, then the green commit through the real hooks, none bypassed.
- precommit-budget.json is re-measured and #52 is green in commit 1.
- The station suite passes on the last work commit before the review inputs (practice 4).
- The output review runs over the whole range in two parts, three under RR-0968 if needed. A separate grounder validates the LOCAL proposals in the lane folder.
- After the fold, L1-L3 are done and recorded by the orchestrator, with the rollback copies in place.
- The card's carried items (explained-diffs sentence, disk check, count check) are named as not built.
- The close reply ends with one STATUS line.

## Implementation Notes
2026-12-09 (RR-1060, operator, verbatim: "if the grounder agreed - these seem like good ideas ... Add these - add the right lane label and priority high"): the three items that were open with the operator are approved: the new mode in the push station script; the lane guard edit that refuses notes on reviewed cards; the new rule that a database rehearsal comes before the output review. Priority high. Runs after task-485 (same ruling). Only what the grounder ruled HOLDS is in scope; the disk check inside the capture job stays out until a grounder rules it.

2026-12-10 added after grounding, not yet grounded (output grounder Sonnet-Out-G191 on task-191, ~/Buildo-scratch/lanes-20261209/mcengine191/GROUNDER-out-r1.md and OUT-G191-merge-route.txt): finding out-code-review-p1#1 of task-191's output review is carried here. The stdout_lines entry of docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json (commit ae587ec1e, written by the orchestrator) gives a wrong cause for the measured move of the migration count from 315 to 324. The measured chain is: the committed POST stack held 315 with migration 340 applied by that job (dbjobs/MB42-RECAP/teststack/cap.out:8); that job's undo returned it to 314 (MB42-RECAP/teststack/UNDO.txt:2-3); lane mcphone531 then applied ten, 340 among them (lanes-20261209/mcphone531/O1-apply.out:3-4, :28), giving 324; the net move from 315 is nine, not ten. The numbers 315 and 324 in the record are right. Owed on this card: the sentence in explained-diffs.json is corrected at the next touch of that file, and a check that an explained-diffs count sentence agrees with the measured chain joins this card's capture-job checks if a grounder rules it in scope.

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
- RR-0477 phone test now; batching rule adopted — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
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
- RR-0477 phone test now; batching rule adopted (names RR-0477) — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)

## Prior reviews and lane reports
### task-538 (this task)
- docs/reports/lanes/2026-12-09/mcengine191/REPORT.md (lane report naming task-538)
### task-528 (dependency)
- docs/reports/reviews/task-528/FINDINGS-PLAN.md
- docs/reports/reviews/task-528/FOLD-CHECK.md
- docs/reports/reviews/task-528/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-528/GROUNDER-PLAN.md
- docs/reports/reviews/task-528/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-528/TRIAGE-PLAN.md
- docs/reports/reviews/task-528/seat-integration-1.md
- docs/reports/reviews/task-528/seat-reality-check-1.md
- docs/reports/reviews/task-528/seat-regression-1.md
- docs/reports/lanes/2026-12-08/mctools527/REPORT.md (lane report naming task-528)
- docs/reports/lanes/2026-12-08/mctools528/REPORT.md (lane report naming task-528)

## Dependencies
- task-528 TOOLS.REFRESH - after a fold the tool refreshes each waiting plan's review records (moved line cites, re-made rule list lenses, successor file names); only new findings go to a grounder · status: BUILT
  final summary: task-528: commits 9e32a99f2 (C, the fold's merge base on the lane's first-parent chain), 8b77600d2 (launch context), 4128aa3a1 (B, numbered successor names), bdbc4c85e (A mechanical and D4), 4f9c4fdcb (A lens, --remake), 343aef6c6 (E1, the refresh step and the status file; Spec 137 7.7), 0d078b672 (E3), f8c5c9c8e (the three real-history tests and the four task-527 round 2 piles; STATION PASS ~/Buildo-scratch/push-station/pass/f8c5c9c8ea0ba5acf9d14b10143ce796f929582d.pass), 68ada45ef (review round 1 records, three parts at the default 120,000 bound by this card's one size decision, MORNING-DECISIONS.md:5243), 124e73126 (round 1 grounder Sonnet-Rule-OG528 and TRIAGE.md); hooks green on every work commit, red then green per commit (lane scratch red-1.out to red-7.out, green-1.out to green-7.out). Acceptance evidence: 1 FQ-C1, FQ-C1b, FQ-C1e, FQ-C1r; 2 BN-S1, BR-S1, BR-S2, NR-S2, RM5; 3 RF1, RF6, RF7, RP1, RP2, RP-real; 4 RF3 to RF5, RF9 to RF14, RM1, RM4, RM6, RM7; 5 RF8; 6 FQ-E1a, FQ-E1d, FQ-RF2 to FQ-RF5; 7 LE3a to LE3c; 8 FQ-D2r, FQ-D3r, FQ-D4r, FQ-N12, FQ-N13, FQ-O4, the open facts named in the plan; 9 measured 213,673 characters in three parts (above the derived 130,000 to 200,000; under five parts). Open facts, not passes: plan-prep refresh and the refresh step have run only on fixture boards, never on the real board or on tasks 524, 485 and 132; FQ-D2r reads 'changed on both sides' as conflicted (the dated note above).

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 8 pile; grounder docs/reports/lanes/2026-12-08/mctools528/GROUNDER.md; triage docs/reports/lanes/2026-12-08/mctools528/TRIAGE.md
