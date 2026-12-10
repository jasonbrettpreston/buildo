---
id: TASK-538
title: >-
  TOOLS.EARLY - the real commit checks run on a lane's staged build before any
  long job; the launch dry run runs the launch's own brief step; a note on a
  reviewed card is refused (RR-1054, RR-1059)
status: LATER
assignee: []
created_date: '2026-12-10T02:08:00Z'
updated_date: '2026-12-10T19:17:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies:
  - TASK-528
priority: high
type: fix
ordinal: 209210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: on 2026-12-09 the task-191 capture ran for 2 h 21 min before the lane's build first met the commit hooks; the hooks then refused three times and a second capture was needed (audit: ~/Buildo-scratch/lanes-20261209/AUDIT-MISTAKES-20261209.txt, groups A and C). Operator, verbatim, RR-1054: "Create a tooling plan that addresses these issues and the issues with the capture - most of the time your plan is wrong - also look back at other ideas that were rejected by earlier tooling plans and dont suggest those as answers. Bring back a grounded plan". RR-1059: "yes I am open to a new tooling card".

Source plan and its grounding (read both whole before planning; the grounder's file wins where they differ): ~/Buildo-scratch/lanes-20261209/tooling-plan/TOOLING-PLAN-20261209.md and ~/Buildo-scratch/lanes-20261209/tooling-plan/GROUNDER-TOOLING-PLAN.md.

Scope = the grounder's minimum set (its section 12), in build order: (1) T1 reshaped: a shared pre-commit check list, a named pre-capture form of the step check, a station mode that runs the repo's own commit checks on the staged build and writes a pass bound to the staged diff, and a capture job that refuses to start without that pass, before any database write; (2) T4: the launch dry run and the launch run the brief step before the take; (3) T6: a note on a card with a grounded plan is refused, using the repo's own plan predicate; (4) T3, migration form only: a database rehearsal before the output review; (5) T5, tool half only: the lanes listing prints plan state, live lanes, the push line and the lock holders. Struck by the grounder and not in scope: T2, T7, the gate --ci refusal, the Spec 08 note, the reply-check half of T5.

Open with the operator (not yet answered; grounder section 13): the station script gets the new mode; the lane guard is edited for item 3; the new rule of item 4. Not built until each has his word.

Added after the plan was grounded and NOT yet grounded: a disk check inside the capture job (the second capture stopped at 20:32:59 on 2026-12-09 when the disk filled and the container host stopped; ~/Buildo-scratch/dbjobs/MB121-RECAP/run2/teststack/HOLD.txt). A grounder rules it before it joins the plan.

Not before the push of tasks 191 and 510 (Spec 137 7.4: the tools it changes are shared by running lanes). The planner writes the plan; this description is the brief for it, not the plan.

Files: .husky/pre-commit, .husky/pre-commit-checks.sh, scripts/analysis/step-validate.mjs, scripts/analysis/precommit-budget.mjs, docs/reports/generated/precommit-budget.json, scripts/analysis/backlog-lane.mjs, scripts/hooks/check-lane-close.mjs, scripts/analysis/backlog-next.mjs, docs/specs/00-architecture/137_mcqueue.md, src/tests/hooks-composition.infra.test.ts, src/tests/hook-partial-staging.infra.test.ts, src/tests/spec133-bylaw-handbook.logic.test.ts, src/tests/backlog/rule-lists-table.logic.test.ts, src/tests/capture-guard.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-next.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 (T1) A capture job of the task-533 form refuses at c1, before any database write, unless a station precommit PASS exists for its pinned staged diff and head. The pass comes from the repo's one pre-commit list run on the staged build. It tolerates only the capture-fed rows. A real commit never reaches that tolerance.
- [ ] #2 (T4) The launch dry run and the launch run brief.mjs on the launch's own spec before the take. A refusal takes nothing and makes no worktree.
- [ ] #3 (T6) A note (by the backlog CLI or by a hand edit) on a LATER or WAITS card whose latest grounder plan file ends with the card's current Plan hash is refused by lane-guard. The guard uses the repo's own predicate.
- [ ] #4 (T3) check-lane-close.mjs --review-diff refuses a range that adds or changes a migration when no test-stack REHEARSAL.pass names that file's sha256.
- [ ] #5 (T5) backlog-next --lanes also prints each waiting plan's gate state, the RUNNING cards with no live lane, the push line, and the SUITE.lock and test-stack dblock holders.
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
# PLAN-538-v1: TOOLS.EARLY. The real commit checks run on a lane's staged build before any long job. The launch dry run runs the launch's own brief step. A note on a reviewed card is refused (RR-1054, RR-1059, RR-1060). Board HEAD 764634666cafe013457c2f683ac03af722c4bb74. Every cite below was read at this head.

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

## A. Card fields the orchestrator sets before plan-prep (proposed)

Files line (Description, once):

Files: .husky/pre-commit, .husky/pre-commit-checks.sh, scripts/analysis/step-validate.mjs, scripts/analysis/precommit-budget.mjs, docs/reports/generated/precommit-budget.json, scripts/analysis/backlog-lane.mjs, scripts/hooks/check-lane-close.mjs, scripts/analysis/backlog-next.mjs, docs/specs/00-architecture/137_mcqueue.md, src/tests/hooks-composition.infra.test.ts, src/tests/hook-partial-staging.infra.test.ts, src/tests/spec133-bylaw-handbook.logic.test.ts, src/tests/backlog/rule-lists-table.logic.test.ts, src/tests/capture-guard.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-next.logic.test.ts

The rule lists it resolves (read at HEAD): agents-s5-1to3, agents-s7-s11, eng-all, plan-protocol, plus the m-3 increment and milestone lists. Spec 137 is attached to no row, so the rule-lists page does not move.

Acceptance criteria (proposed):
1. (T1) A capture job of the task-533 form refuses at c1, before any database write, unless a station precommit PASS exists for its pinned staged diff and head. The pass comes from the repo's one pre-commit list run on the staged build. It tolerates only the capture-fed rows. A real commit never reaches that tolerance.
2. (T4) The launch dry run and the launch run brief.mjs on the launch's own spec before the take. A refusal takes nothing and makes no worktree.
3. (T6) A note (by the backlog CLI or by a hand edit) on a LATER or WAITS card whose latest grounder plan file ends with the card's current Plan hash is refused by lane-guard. The guard uses the repo's own predicate.
4. (T3) check-lane-close.mjs --review-diff refuses a range that adds or changes a migration when no test-stack REHEARSAL.pass names that file's sha256.
5. (T5) backlog-next --lanes also prints each waiting plan's gate state, the RUNNING cards with no live lane, the push line, and the SUITE.lock and test-stack dblock holders.

## 0. Line-stable rule (keeps live cites true)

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

## 1. T1 reshaped (commit 1): one pre-commit list, the pre-capture step check, the station mode, the job refusal

### 1.1 What is true today (read at HEAD)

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

### 1.2 Items the grounder left UNVERIFIED, resolved by reading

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

### 1.3 What changes in the repo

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

### 1.4 The station mode (LOCAL; delivered as in section 7)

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

### 1.5 The job refusal (LOCAL, the task-533 job form)

One check goes in the job's own c1.zsh, right after the dblock line (the MB121 port: c1.zsh:14). This is before the capture tree, the lock and any database read or write.
- PCF is ~/Buildo-scratch/push-station/pass/$PATCH_SHA.precommit. It must hold the lines `RESULT: PASS`, `patch_sha256: $PATCH_SHA` and `head: $PIN`. Otherwise:
  - refuse "no station precommit PASS for the pinned staged build (patch <12>, head <9>): bash ~/Buildo-scratch/push-station/station.sh precommit <lane worktree>, fix what it reports, re-pin the patch if the index changed, then start again (nothing was written)".
- The job form's pin command becomes `git diff --cached --binary --no-color --no-ext-diff`. This is the same bytes as today's pins when no binary file is staged.
- The orchestrator's preflight list gains one line: the precommit pass for PATCH_SHA exists.
- The check is not in captureGuardDecision. That function is pure by its header (capture-guard.js:24-25), and a refusal inside c2 would trigger the job's restore (grounder :94-97).
- ~/Buildo-scratch/dbjobs/_common is not edited. Current jobs use only its tsenv.zsh (MB121 run3 expect.zsh:90). Their c1 is their own port.

### 1.6 Tests, written first and proven red by a refused commit attempt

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

### 1.7 First build step (B0, before any code)

- The lane copies the evidence file aside into its lane folder.
- It runs `node scripts/analysis/precommit-budget.mjs --measure` on the unchanged worktree with an empty index, then copies the evidence back.
- If registry_s is above 33.2 or docs_only_s is above 25.3, commit 1 cannot land: #52 would be RED.
  - The lane stops and the measured numbers go to the operator.
  - The numbers are not raised by the lane. A re-pin is seed plus migration (124a:515, migration 334), which is a database step and is not on this card (RR-0477).

### 1.8 Cost

- About 5 minutes per station run. Measured: a failing run with the 196 s steps suite took 4m42s (commit-D2.out 18:15:38 to commit-D3.out 18:20:20).
- A passing run adds the related run, for example 114 s in commit-D5.out (UNVERIFIED as a total).
- It waits while a capture holds the lock, which is correct: it runs before a capture.

## 2. T4 (commit 2): the launch dry run and the launch run the brief step before the take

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

## 3. T6 (commit 3, repo half): the repo's plan predicate; the guard rule is LOCAL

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

## 4. T3, migration form only (commit 4)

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

## 5. T5, tool half only (commit 5)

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

## 6. Spec 137 text: one line only (grounder :149, :198)

- Appended at the end of 137_mcqueue.md:215 (§7.3), same line: "Dated 2026-12-xx (task-538; RR-1060, verbatim "Editing the lane guard to refuse notes on reviewed cards"): a note (backlog task edit --notes or --append-notes) or a hand edit of the card file, on a LATER or WAITS card whose latest grounder plan file ends with the card's current Plan hash (planBoundAt in scripts/hooks/check-lane-close.mjs) (N1)."
- Cap: Spec 137 is not among the six tooling-kind lists (rule-lists.logic.test.ts:1010-1011: "nine until task-453: ... queue-137 ... are off"; resolve at HEAD gives agents-s5-1to3, agents-s7-s11, eng-all, plan-protocol and the increment and milestone lists). The line therefore does not grow the packed-size test there.
  - At HEAD, :986 is a GIT_* test, not a cap. The only "Dated note" check in that file is a placement check (:1250).
  - Spec 08 is not edited.
- Not written, by the cap:
  - the T3 rule in §7.2;
  - the T4 launch refusal in §7.1;
  - the "(no merge skip; line 56)" pointer at :218, already loose at HEAD (pre-commit:56 is the related-files line).
  - Spec 137:206 governs: "Where a tool and this text differ, the tool's refusal is what happens and the difference is carded". This card carries the difference, with RR-1060 verbatim already in its notes (DoD #5).

## 7. LOCAL changes and how they are delivered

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

## 8. What this card must not change, and the proof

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

## 9. Commits, size, lens set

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

## 10. Risks

- The budget re-measure (B0) may exceed 33.2 s. Then commit 1 stops and the numbers go to the operator.
- A pre-capture related run or steps suite test that compares the engine with the committed capture would fail every pre-capture run, and the pass could not be had (UNVERIFIED: none is known). The FAIL names the test, the route is a grounder, and the tolerance is not widened by this card.
- A syntax error in the shared list blocks every commit, the fix included. PC1-PC3 and the hook's own run guard it. Revert commit 1 to restore.
- The N1 guard imports the board copy of the close check. A broken board blocks notes only, with a named line.
- T4 adds a few seconds to each launch (UNVERIFIED). A broken brief.mjs now stops a launch before the take instead of after it.

## 11. What each measure would have caught in the 2026-12-09/10 evidence, before the capture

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

## 12. NOT IN SCOPE UNTIL A GROUNDER RULES IT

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

## 13. Claims I could not verify

- That re-measuring the unchanged hook today stays at or under 33.2 s (B0 measures it).
- That no related or steps test fails before a capture only because the capture is not yet taken.
- That brief.mjs reads --spec /dev/stdin from a pipe on this Mac (first build step of T4, with a fallback).
- The run time of a passing station precommit run, and lock waits.
- The size estimate in section 9.
- The exact Spec-diff line check-spec-diff.mjs asks of commits that name 137_mcqueue without changing it. The lane reads its header before commit 1, as the task-528 commits did.
- Whether attempt 5's three ids were in the draft before the capture.
- That the 124a R-EC wording ("the live hook") is read as the hook together with its sourced list without a note. No text there is changed (cap).
- The grounder's cite :986 for the note cap. At HEAD that line is a GIT_* test, and the size cap on the tooling lists is :1010-1011.

## 14. Operator questions

None now. The rulings answer every item:
- RR-1060 gives the station mode, the guard edit and the rehearsal rule.
- RR-0968 gives the size.
- Spec 137:206 covers the spec text left to the card.

One conditional item goes to him only if it happens. If B0 measures the pre-commit budget above 33.2 s, the measured numbers are brought back and are not raised by the lane (the RR-1064 reading). My recommendation then is a separate small card for the re-pin, because a re-pin is a seed plus a migration (RR-0477).

## Definition of done (plan-level, beside the card's ten DoD lines)

- Each of commits 1-5 has a red attempt saved (red-<n>.out) before its code, then the green commit through the real hooks, none bypassed.
- precommit-budget.json is re-measured and #52 is green in commit 1.
- The station suite passes on the last work commit before the review inputs (practice 4).
- The output review runs over the whole range in two parts, three under RR-0968 if needed. A separate grounder validates the LOCAL proposals in the lane folder.
- After the fold, L1-L3 are done and recorded by the orchestrator, with the rollback copies in place.
- The card's carried items (explained-diffs sentence, disk check, count check) are named as not built.
- The close reply ends with one STATUS line.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-09 (RR-1060, operator, verbatim: "if the grounder agreed - these seem like good ideas ... Add these - add the right lane label and priority high"): the three items that were open with the operator are approved: the new mode in the push station script; the lane guard edit that refuses notes on reviewed cards; the new rule that a database rehearsal comes before the output review. Priority high. Runs after task-485 (same ruling). Only what the grounder ruled HOLDS is in scope; the disk check inside the capture job stays out until a grounder rules it.

2026-12-10 added after grounding, not yet grounded (output grounder Sonnet-Out-G191 on task-191, ~/Buildo-scratch/lanes-20261209/mcengine191/GROUNDER-out-r1.md and OUT-G191-merge-route.txt): finding out-code-review-p1#1 of task-191's output review is carried here. The stdout_lines entry of docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json (commit ae587ec1e, written by the orchestrator) gives a wrong cause for the measured move of the migration count from 315 to 324. The measured chain is: the committed POST stack held 315 with migration 340 applied by that job (dbjobs/MB42-RECAP/teststack/cap.out:8); that job's undo returned it to 314 (MB42-RECAP/teststack/UNDO.txt:2-3); lane mcphone531 then applied ten, 340 among them (lanes-20261209/mcphone531/O1-apply.out:3-4, :28), giving 324; the net move from 315 is nine, not ten. The numbers 315 and 324 in the record are right. Owed on this card: the sentence in explained-diffs.json is corrected at the next touch of that file, and a check that an explained-diffs count sentence agrees with the measured chain joins this card's capture-job checks if a grounder rules it in scope.
<!-- SECTION:NOTES:END -->
