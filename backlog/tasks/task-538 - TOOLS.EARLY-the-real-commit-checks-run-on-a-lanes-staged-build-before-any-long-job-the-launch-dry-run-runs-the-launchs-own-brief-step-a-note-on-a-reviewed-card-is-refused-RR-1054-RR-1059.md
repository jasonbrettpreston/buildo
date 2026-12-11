---
id: TASK-538
title: >-
  TOOLS.EARLY - the real commit checks run on a lane's staged build before any
  long job; the launch dry run runs the launch's own brief step; a note on a
  reviewed card is refused (RR-1054, RR-1059)
status: BUILT
assignee:
  - '@lane-mctools538'
created_date: '2026-12-10T02:08:00Z'
updated_date: '2026-12-11T02:48:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies:
  - TASK-528
references:
  - docs/reports/reviews/task-538/GROUNDER-PLAN.md
  - docs/reports/reviews/task-538/TRIAGE-PLAN.md
  - docs/reports/reviews/task-538/seat-integration-1.md
  - docs/reports/reviews/task-538/seat-reality-check-1.md
  - docs/reports/reviews/task-538/seat-regression-1.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-10/mctools538/REPORT.md
  - docs/reports/lanes/2026-12-10/mctools538/TRIAGE.md
  - docs/reports/lanes/2026-12-10/mctools538/GROUNDER.md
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
- [ ] #1 (T1) A capture job of the task-533 form refuses at c1, before any database write, unless a station precommit PASS exists for its pinned staged diff and head and no FAIL file exists for that diff. The pass comes from the repo's one pre-commit list run on the staged build. It tolerates only the stale #44 witness rows. A real commit never reaches that tolerance.
- [x] #2 (T4) The launch dry run and the launch run brief.mjs on the launch's own spec before the take. A refusal that does not depend on the real ticket takes nothing and makes no worktree. One that does depend on it comes after the take, with the undo text.
- [x] #3 (T6) On a LATER or WAITS card whose latest grounder plan file ends with the card's current Plan hash, lane-guard refuses a backlog task edit that carries any flag outside the allowlist, and a hand edit that changes that hash. The guard uses the repo's planHash and Plan-line match.
- [x] #4 (T3) check-lane-close.mjs --review-diff refuses a range whose covered paths add or change a migration when no test-stack REHEARSAL.pass names that file's sha256.
- [x] #5 (T5) backlog-next --lanes also prints each waiting plan's gate state, the RUNNING cards with no live lane, the push line, and the SUITE.lock and test-stack dblock holders.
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
# PLAN-538-v2: TOOLS.EARLY. The real commit checks run on a lane's staged build before any long job. The launch dry run runs the launch's own brief step. A note on a reviewed card is refused (RR-1054, RR-1059, RR-1060). Board HEAD d19574847b96a3344137f0dc8223ce8ae9ed2411. v1 was written at 764634666; the tracked code and spec paths it cites are identical at d19574847 (grounder pass 1).

v2 folds the 30 CONFIRMED findings of plan review round 1 and the separate-section points of grounder Sonnet-Plan-G538 (passes 1 and 2). Type fix. Lane mctools538, label LANE-RECORDS, milestone m-3, priority high. Lane folder: docs/reports/lanes/<date>/mctools538/.

Rulings and facts:
- RR-1054: "Create a tooling plan that addresses these issues and the issues with the capture ... Bring back a grounded plan".
- RR-1059: "yes I am open to a new tooling card".
- RR-1060: "if the grounder agreed ... I only accept ideas that have been approved". It holds three items: the station mode, the lane-guard edit that refuses notes on reviewed cards, and the rule that a database rehearsal comes before the output review.
- The push was made. The source is ~/Buildo-scratch/push-station/push.log, last line "2026-12-10T18:57:11Z push 764634666 -> wf1/mb-rulings rc=0". RR-1062 said to wait for the push. RR-1065 gives the order of cards: task-485, then task-538.
- RR-0968 is a precedent here, not this card's ruling. It was asked of task-528 (MORNING-DECISIONS.md:5114). See section 9.

Scope is the tooling grounder's section 12 (~/Buildo-scratch/lanes-20261209/tooling-plan/GROUNDER-TOOLING-PLAN.md:201-212), with the changes in its sections 3, 5, 7 and 8. Build order: T1 reshaped, T4, T6, T3 (migration form only), T5 (tool half only).

Struck (grounder :212): T2, T7, the gate --ci refusal, the Spec 08 note, the T5 hook half. Nothing else enters the plan.

## A. Card fields (set by the orchestrator for v1; v2 changes)

- The Files line in the Description is unchanged by v2. Every path a fold needs is already on it.
  - NX2 and the D16/T9 case are in backlog-lane.logic.test.ts.
  - sql-witness-gate.logic.test.ts is not edited (section 8).
- The acceptance criteria change as given with this plan: AC1, AC2, AC3 and AC4 are reworded by folds.
- DoD #8 keeps the template cite 124a appendix:988, which is stale: the quote is at :992. The same template sentence is on many cards, and the card tool can only remove and re-add a DoD item, so the fix is a template fix for another card, not this one. This plan cites :992.

## 0. Line-stable rule (keeps live cites true)

task-524 (LATER) is the only waiting card whose plan cites a file this card edits.

Its verdict cites:
- backlog-lane.mjs:191 and :192;
- 137_mcqueue.md:209, :212, :215 and :218;
- .husky/pre-commit:56.

Its prose cites backlog-lane.mjs:39 and :133. The gate does not read prose cites.

Other waiting cards:
- task-132 cites only 137:209.
- task-485 cites pre-push-checks.sh:12, which this card does not edit.
- No waiting plan cites check-lane-close.mjs, backlog-next.mjs, step-validate.mjs, precommit-budget.mjs or a test file on the Files line.

Live lanes at HEAD are task-100 (mcdb100) and task-496 (mcdb496). Their Files lines name none of this card's paths.

Therefore:
- **Spec 137:** in-place same-line appends at :209, :212 and :215 only (section 6). No line moves. task-524's quotes at :209, :212, :215 and :218 stay on their lines.
- **.husky/pre-commit:56:** task-524 also cites this line (integration#2 of its GROUNDER-PLAN.md:103). Commit 1 moves that line to .husky/pre-commit-checks.sh, and plan-prep refresh cannot follow it: proveMove (rule-lists.mjs:1060) re-points a quote only inside the same file.
  - After commit 1 folds, the orchestrator has task-524 re-ruled by a separate grounder, saved as its next GROUNDER-PLAN-<n>.md (Spec 137 7.7). The lane does not owe this.
  - task-524 stays unlaunched until then.
  - Keeping the line in the hook is not possible: the list moves byte for byte.
- **check-lane-close.mjs:** one in-place edit at :856 (section 3). New functions go after refreshMoves (:1339-1358), before the main line, so only :1359-1360 move. The T3 check adds lines between :1327 and :1328. Nothing cites :1328-1360.
- **backlog-lane.mjs:** the take-to-G1 block (:117-151) moves below the spec block. The spec lines :153-217 then keep their text and shift up as unchanged context. task-524's verdicts at :191 and :192 map through the diff, and plan-prep refresh (task-528, Spec 137 §7.7) re-points them after the fold with no grounder owed.

## 1. T1 reshaped (commit 1): one pre-commit list, the pre-capture step check, the station mode, the job refusal

### 1.1 What is true today (read at HEAD)

- **The hook.** Its checks are .husky/pre-commit:16-86, one && chain:
  - :19 gate.mjs --staged;
  - :49 step-validate --staged --fast;
  - :50 lint-staged;
  - :54-55 typecheck and lint;
  - :56-86 the J2 steps suite (when scripts/lib/step or compute is staged) and the related run.
- **The pre-push list form** already exists: .husky/pre-push-checks.sh:1-14. It is sourced by .husky/pre-push:42-45 and by the station (station.sh:43-45; task-424).
- **commit-msg** is .husky/commit-msg:2-10. It reads only "$1" and the index.
- **step-validate:**
  - It reads its flags at :356-371.
  - The #44 hard stop is at :6427, the attribution hard stop at :6429 and the registry hard stops at :6488-6489. The exit is at :6532.
  - Whether a row blocks under --staged is decided by row.blocking (:521).
  - A pending stage that excludes G8 already skips the golden-derived registry rows (:3252, :3266).
- **precommit-budget.mjs:**
  - :32 HOOK_REL_PATH is '.husky/pre-commit'.
  - :40 STAGED_STEP_VALIDATE is the exact step-check text.
  - :53-64 hookStages parses the hook.
  - :72-92 budgetDecision is RED when hook_sha256 differs from the live hook.
  - :131-160 measure() needs an empty index.
  - The evidence was measured on 2026-11-20: registry_s 33.19 against the pinned 33.2 (124a appendix:515).
- **The station** has only suite, push and status (station.sh:2-5, usage :12, default case :70). The suite takes the lock at :37-38, refuses a dirty worktree (:20, :30) and writes pass/<HEAD>.pass.

### 1.2 Items the tooling grounder left UNVERIFIED

**Pre-capture step check exits non-zero on the stale witness.** UNVERIFIED for the --staged --fast form. The evidence, MB121-RECAP dry/fast.out:156-165, is a --step run in a dry tree. Under --staged the hard stop depends on row.blocking (step-validate.mjs:521).
- This is first build step B1. The lane stages the build, runs step-validate --staged --fast once, and saves the output in its lane folder before --pre-capture is written.
- The PCAP tests use that real output shape.

**Which rows are capture-fed.**
- Both recorded fast runs show the #44 witness rows of kind FAIL:STALE as the only failure (gates/witness.mjs:13, :1032).
- The tolerance therefore covers only those rows (section 1.3 (c)).
- #41, the #44 attribution (:6429) and every other #44 kind stay hard.

**Does a commit-msg check depend on capture facts?** Partly.
- commit-msg reads the message and the staged index (.husky/commit-msg:2-10).
- gate.mjs --commit-msg judges the message against:
  - the staged entries;
  - the register at HEAD and at the index;
  - the staged panel records (gate.mjs:266-283, :292-310).
- It reads no golden or witness content. But it does read the staged path list and the panel record, and a lane may stage those only after the capture: task-191 wrote panels/MB-121.json after it (NEXT.md:25).
- So a pre-capture --msg run proves the message against the pre-capture index only. The real commit stays the proof for the final index.

**lint-staged with and without matching files.** Read in node_modules/lint-staged 16.4.0.
- The config (package.json) runs biome check --no-errors-on-unmatched on three src globs. It writes nothing.
- With no task matching, runAll.js returns at NO_TASKS before any backup.
- With matches, gitWorkflow.js:272-274 makes a backup entry on the shared stash list (create, then store), and :428 drops it by its own hash.
- This is the same as in every real commit.

**The four DB job hooks-check templates** (MB118-RECAP, MB119-RECAP, MB42-RECAP, MB121-RECAP with its run2 and run3 copies) all use gate.mjs --ci --base after a private index.
- The gate --ci refusal is struck (tooling grounder :100, :212), so they are not edited.
- T1 does not rely on them.

**Who runs the list outside a commit**, including the steps suite and the related run:
- The lane runs bash ~/Buildo-scratch/push-station/station.sh precommit <lane worktree> [--msg <file>].
- This is the same route by which lanes run station.sh suite under Spec 137 practice (4) (137_mcqueue.md:154), which names the lane as the runner.
- The station runs the tests under the suite lock.
- No session types the runner name or a full-suite command. lane-guard B1 and B6 see only the station command line (lane-guard.mjs:85-86, :107).

### 1.3 What changes in the repo

**(a) The new list.** New file .husky/pre-commit-checks.sh holds lines :16-86 of today's hook, byte for byte, with one change: the step check line reads `node scripts/analysis/step-validate.mjs --staged --fast $SV_EXTRA &&`.
- The new file is mode 100644, as .husky/pre-push-checks.sh; it is sourced, never run.
- Its header comments say:
  - the caller sets SV_EXTRA and sources the list;
  - .husky/pre-commit sets it empty;
  - the push station's precommit mode sets --pre-capture.
- Its executable lines never set SV_EXTRA and never name --pre-capture.

**(b) The hook.** .husky/pre-commit keeps its header comments. Its executable lines become exactly `SV_EXTRA=` and `. ./.husky/pre-commit-checks.sh`.
- The hook sets the value itself, so an SV_EXTRA in a commit's environment is overwritten.
- No lock, env switch or flag can reach the tolerance from a commit (tooling grounder :89).

**(c) step-validate.mjs.**
- parseArgs (:356-371) accepts --pre-capture only together with --staged. Otherwise it refuses with exit 2: `usage: --pre-capture needs --staged (the push station's pre-capture form; a commit never passes it)`.
- One new pure export, preCaptureTolerance({ witness44 }). A #44 result is tolerated when its attribution list is empty and every non-PASS row is FAIL:STALE:<slug>:<invocation>.
- With the flag, :6427 does not set anyHardStop for a tolerated #44. It prints `[step-validate] PRE-CAPTURE: #44 WITNESS stale for <slug>, tolerated (the capture fixes it; the real commit still refuses it)`.
- The :6427 edit keeps the text witness44.hardStop on that line (a source pin reads it; section 8).
- The registry half is dropped: there is no change at :6488. If the B1 run shows a failing registry row, plan v3 names that row and adds a tolerance that is filtered by failure kind, not by id, saying why.
- Without the flag nothing changes.

**(d) precommit-budget.mjs.**
- It reads the stages from the list file.
- It hashes both files (hook text, a NUL, then list text) as hook_sha256.
- hookStages keeps $SV_EXTRA in the stage text. STAGED_STEP_VALIDATE (:40) is then matched by prefix at precommit-budget.mjs:144, so the registry_s swap still finds the stage.
- A one-byte change to the list file turns the budget RED (PB1).
- selfTest (:162) and the evidence $comment are updated to name both files.
- R-EC (124a:840) says "each file-only stage of .husky/pre-commit" and "the live hook". This plan reads that as the hook together with the list it sources, as task-424 read pre-push. No Spec 124a text changes.

**(e) The budget evidence.** docs/reports/generated/precommit-budget.json is re-measured by `node scripts/analysis/precommit-budget.mjs --measure`.
- The lane runs it with an empty index, after (a)-(d) are on disk and before staging.
- The new evidence goes in commit 1, so #52 stays green in that commit.
- If this re-measure gives registry_s above 33.2 or docs_only_s above 25.3, commit 1 cannot land. The lane stops and the numbers go to the operator, as 1.7 says.

### 1.4 The station mode (LOCAL; delivered as in section 7)

The mode is `station.sh precommit <worktree> [--msg <message file>]`. The usage text (station.sh:12) and the default case (:70) gain the new word. The mode needs no step(), GATE_MODE or SUITE_ARGS.

1. Refusals before the lock, each with exit 3:
   - `STATION REFUSED: usage: station.sh precommit <worktree> [--msg <message file>]`
   - `STATION REFUSED: precommit: --msg <f> is not a readable file`
   - `STATION REFUSED: missing <wt>/node_modules link (memory worktree-link-both-node-modules)`, and the same for mobile/node_modules
   - `STATION REFUSED: precommit: <wt> has no .husky/pre-commit-checks.sh (task-538): merge the board tip into the worktree first`
   - `STATION REFUSED: precommit: nothing is staged in <wt> (the pass binds to the staged diff): stage the build first`
2. The id is the sha256 of `git diff --cached --binary --no-color --no-ext-diff`. These are the same bytes the job pins as PATCH_SHA: the run3 pin measured the plain and --binary forms as equal (expect.zsh:18-19). The mode also records HEAD and the sha256 of the unstaged diff.
3. It takes the suite lock exactly as the suite mode does (station.sh:37-38), so only one run happens at a time. A held lock is refused with exit 3, as in the suite mode. A DB job's lock is a directory, so the take fails and the station says it is held.
4. Under the lock and before any check runs it removes pass/<id>.precommit and fail/<id>.precommit. A pass then writes only pass/<id>.precommit. A fail writes only fail/<id>.precommit, with the same lines plus the log tails. A killed run leaves neither.
5. It runs `( SV_EXTRA=--pre-capture; . ./.husky/pre-commit-checks.sh )`, logging to runs/pc-<id12>-<time>/precommit.log. With --msg, and only after a passing list, it runs `sh ./.husky/commit-msg <file>`.
6. Afterwards HEAD, the staged id and the unstaged hash must be unchanged. Otherwise the run fails with "the index, the worktree or HEAD changed during the run".
7. The pass file holds the lines `task: push-station precommit`, `RESULT: PASS`, `patch_sha256: <id>`, `head: <sha>`, `branch`, `worktree`, `msg_sha256: <sha or none>`, `run` and `at`. The station prints `STATION PRECOMMIT PASS <id12> -> <file>`.
8. On a fail it prints `STATION PRECOMMIT FAIL <id12> -> <file>` and exits 1. The first line of the fail file is the remedy: "fix what the log names, re-stage, run station.sh precommit again; a changed index is a new id".
9. `station.sh status` also prints the one precommit file that exists for the current staged id.

### 1.5 The job refusal (LOCAL, the task-533 job form)

Basis: the tooling grounder's section 12 item 1 ("the refusal at job start or c1, before any DB write") and RR-1059. This is a Reading of "the grounder agreed", not RR-1060, which does not name it (grounder pass 1 (a)).

The check goes in the job's own c1.zsh, right after the dblock line (MB121 port: c1.zsh:14). That is before the capture tree, the lock and any database read or write.
- PCF is ~/Buildo-scratch/push-station/pass/$PATCH_SHA.precommit. It must hold the lines `RESULT: PASS`, `patch_sha256: $PATCH_SHA` and `head: $PIN`.
- c1 also refuses when fail/$PATCH_SHA.precommit exists.
- The refusal: `refuse "no station precommit PASS for the pinned staged build (patch <12>, head <9>): run bash ~/Buildo-scratch/push-station/station.sh precommit <lane worktree> (if its lock is held, wait and run station.sh precommit again), fix what it reports, re-pin the patch if the index changed, then start again (nothing was written)"`.
- The job form's pin command becomes `git diff --cached --binary --no-color --no-ext-diff`.
- The orchestrator's preflight list gains one line: the precommit pass for PATCH_SHA exists.

The check is not in captureGuardDecision. That function is pure by its header (capture-guard.js:24-25), and a refusal inside c2 would trigger the job's restore. ~/Buildo-scratch/dbjobs/_common is not edited: current jobs use only its tsenv.zsh (MB121 run3 expect.zsh:90).

### 1.6 Tests, written first and proven red by a refused commit attempt

The red proof follows task-191 red.out: only the tests are staged, the related run refuses, and the output is saved as red-1.out in the lane folder.

**hooks-composition.infra.test.ts, new describe "task-538, one pre-commit list":**
- PC1: .husky/pre-commit's executable lines are exactly ['SV_EXTRA=', '. ./.husky/pre-commit-checks.sh']. Red today.
- PC2: PC2 reads the list through stripComments (hooks-composition.infra.test.ts:36), so the header comments may name both words. It asserts the list's code holds the step-validate.mjs --staged --fast $SV_EXTRA line once, no SV_EXTRA assignment and no --pre-capture. Red today: the file is missing.
- PC3 (planted): a list with the step check removed, or a hook that sets SV_EXTRA=--pre-capture, is caught.
- PB1: checkPrecommitBudget's stages equal hookStages(list text), and a one-byte change to either file turns it RED. Red today.

**Re-pointed to a new PRE_COMMIT_CHECKS constant (the list text)** in commit 1. Each turns red when the hook text moves:
- the existing pre-commit cases (:70-140, :207-367);
- the R-KM loop (:513), which loops over the list too;
- the budget describe (:397-425): its :408-409 stage list and :415-423 budgetDecision cases take the list text, and its :411 element pin takes the $SV_EXTRA stage text;
- hook-partial-staging.infra.test.ts:89-92 (the list's first code line);
- spec133-bylaw-handbook.logic.test.ts:259-264;
- rule-lists-table.logic.test.ts:249-256.

**capture-guard.logic.test.ts, new describe "task-538, pre-capture form":** today the file requires only capture-guard.js (:16), so the new describe adds the step-validate.mjs import. The main guard is at :6548. The cases use the B1 output shape:
- PCAP1: an all-FAIL:STALE #44 with no attribution is tolerated. Red: the export is missing.
- PCAP2: FAIL:MISSING, or any attributed row, is not tolerated.
- PCAP4: the CLI refuses --pre-capture without --staged, with exit 2 and the usage text.

### 1.7 First build steps (before any code)

**B0.**
- The lane copies the evidence file aside into its lane folder.
- It runs `node scripts/analysis/precommit-budget.mjs --measure` on the unchanged worktree with an empty index.
- It then copies the evidence back.
- If registry_s is above 33.2 or docs_only_s is above 25.3, commit 1 cannot land, because #52 would be RED.
  - The lane stops and the measured numbers go to the operator.
  - The lane does not raise them. A re-pin is seed plus migration (124a:515, migration 334): a database step that is not on this card (RR-0477).

**B1.** As section 1.2 says: the lane stages the build, runs step-validate --staged --fast once, and saves the output before --pre-capture is written.

### 1.8 Cost

- The seat read these spans: D3 4m11s, D4 4m06s, D5 about 6 minutes. The lane re-reads them from commit-D3.out to commit-D5.out before quoting them.
- It refuses (exit 3) while a capture or another run holds the lock, which is correct. The lane waits and runs it again.

## 2. T4 (commit 2): the launch dry run and the launch run the brief step before the take

Today the dry run returns before brief.mjs: step() (:103-111) returns at :106 in a dry run, spawns nothing and takes no stdin. The brief runs after the take (:120, :238).

Change in backlog-lane.mjs:
- The take-to-G1 block (:117-151) moves below the spec block.
- The spec and merged-spec objects (:153-235) are built first, with no write. The ticket is the placeholder the dry run uses today (:198).
- The file writes at :221 and :234 move to after G1.
- After the plan gate (:91-97) and before the take, it runs brief.mjs.
  - brief.mjs prints the whole brief to stdout and writes nothing without --out (brief.mjs:49).
  - Its REFUSED lines also go to stdout (brief.mjs:12-24).
  - So the pre-take call is a new spawnSync with the spec as input and a large maxBuffer, not step(). It discards the body and reads the REFUSED line from stdout.
- After G1, spec.extra[0] becomes the real ticket. The rest is as today.

The refusal is exit 3, in both the dry run and the launch: `backlog-lane: refused: before the take: brief.mjs refused this launch's brief: <its REFUSED line or first error line>. Remedy: fix the card text or the --spec it names (a guarded name: launch with --spec whose goal is the card title and a pointer to backlog task view, the task-507 form); nothing was taken`.
- Any non-zero exit of the pre-take brief call is a refusal (exit 3, nothing taken), even with no REFUSED word.
- A --spec that does not parse is also refused before the take, with exit 3. That read (:225) sits inside the try of :137-243 today and would otherwise end outside it.
- The header line :15 and the comment at :89 ("the LAST refusal before the take") are amended to name this refusal.

Limit: the pre-take run covers refusals that do not depend on the real ticket. A refusal that does depend on it comes from the second call, after the take, and keeps the undo text of backlog-lane.mjs:103.

context-pack side effects, read: brief.mjs:23 runs ~/Buildo-scratch/panel-tools/context-pack.mjs. Outside --self-test that script only reads plan-gen files and prints (context-pack.mjs:10-28). guard.mjs and lt-lib.mjs have no top-level writes.

First build step: prove that brief.mjs reads --spec /dev/stdin from a spawnSync pipe (BL-T4c). If it cannot, the fallback is one temp file under os.tmpdir(), removed in finally, and the header line :15 says so.

Tests (backlog-lane.logic.test.ts). The fake brief.mjs at :80-81 learns to print when there is no out, and learns a refusal word.
- BL-T4a: a card whose title holds the refusal word. The dry run exits 0 today (red). After the change it exits 3 with the one line above, and no take line is printed.
- BL-T4b: a live launch of that card exits 3. The card is still LATER, with no worktree, branch or lane folder.
- BL-T4c: a clean card. The fake brief is called twice (stdin with no out, then --out). BRIEF-FILE stays last and AGENT-MODEL second to last.
- BL-T4d: a --spec whose goal holds the word is refused before the take.
- BL-T4e: the D16/T9 case (:1115-1122) pins a stub that exits 1. With T4 that stub dies before the take, so the case is re-pointed to a stub that passes the no-out call and fails the --out call. The after-take undo path stays pinned.
- BL-T4f: a --spec file that does not parse is refused before the take, with exit 3, and nothing is taken.

## 3. T6 (commit 3, repo half): the repo's plan predicate; the guard rule is LOCAL

### Repo

- In place at check-lane-close.mjs:856, the last-Plan-line regex becomes a one-line helper, lastPlanLine(text), on the same line.
- New export planBoundAt({ root, taskId }), appended after :1358. It returns { bound, file, line, status, error }.
  - It reads the card file on disk in root, with status LATER or WAITS.
  - It reads latestRecord(GROUNDER-PLAN) at root HEAD.
  - The card is bound when that file's last Plan line equals `Plan: <id> sha256:<planHash(card on disk)>` (planHash :769-772).
  - It never throws. A git or read failure gives { bound: false, error }.
- It reuses planHash and the Plan-line match. Bound means only that the last Plan line equals the hash, not that the gate's other checks pass.

### LOCAL guard rule N1 in ~/.claude/hooks/lane-guard.mjs

RR-1060 holds the guard edit, in his words "Editing the lane guard to refuse notes on reviewed cards".

**Bash.**
- Every segment holding backlog task edit <id> (id as 538, task-538 or TASK-538) is checked.
- Flags are read as argv tokens before the first quote, so a --plan body that names --append-notes does not match.
- On a bound card the segment is refused unless every flag in it is on the allowlist: status, assignee, label, priority, references, --plan and --append-plan.
  - The CLI help read at HEAD spells these -s, --status, -a, --assignee, -l, --label, --add-label, --remove-label, --priority, --ref, --add-ref, --remove-ref, --plan and --append-plan.
  - The lane writes the exact spellings from the CLI help it reads.
- A command is judged whole: one flag outside this list anywhere in the argv refuses the whole command, even beside an allowed flag.
- The card is looked up on the board checkout and in the command directory.
- The N1 match goes after the cd tracking at lane-guard.mjs:116 and before the line that skips a segment holding no git (:117). It is not inside the git branch.

**Write and Edit.**
- Before :45, a path matching <root>/backlog/tasks/task-<n>( -...)?.md is checked.
- The guard compares planHash of the old text and of the resulting text. It refuses only when they differ, so a front-matter-only edit passes.

**The predicate.** The guard imports planBoundAt from ~/Buildo-wt-board/scripts/hooks/check-lane-close.mjs. The precedent is station.sh:60, which imports the board's tool. The module's main guard (:1360) makes the import safe.

**Refusal:** `BLOCKED by lane-guard N1: task-<n> is LATER or WAITS and its plan is grounded (<file> ends with Plan: task-<n> sha256:<12>, the hash of the card as it is now; check-lane-close.mjs planBoundAt). A note or a hand edit changes that hash and voids the plan review. Remedy: send the note as text to the card's planner for the next plan version, or to the lane after launch (Spec 137 7.3; RR-1060).`

**Fail closed:** `BLOCKED by lane-guard N1: the plan predicate cannot be read (<error>); notes on task-<n> wait until ~/Buildo-wt-board/scripts/hooks/check-lane-close.mjs loads.`

**Not refused:**
- every RUNNING or later card;
- an unbound card;
- the take's own note, which is written from a child process (backlog-lane.mjs:120) that the hook never sees.

**Limit, stated:** a wrapper script, a Makefile target, pushd or a subshell cd is outside the guard.

### Tests

Repo, in check-lane-close.logic.test.ts:
- PB-1: fixture board, LATER card, GROUNDER-PLAN.md last line equal to the hash: bound. Red: the export is missing.
- PB-2: a note appended on disk: not bound.
- PB-3: RUNNING: not bound.
- PB-4: a GROUNDER-PLAN-2.md successor is the file read.
- PB-5: no folder, or root not a repository: { bound: false }, with error set for the second.

LOCAL: a copy, test-hook.mjs.new, of ~/Buildo-scratch/lanes-20261117/enforce/test-hook.mjs. The copy reads the guard path from argv (its :64 hard-codes it) and uses a fixture repo.
- N1a B: --append-notes on a bound card.
- N1b A: the same on an unbound card.
- N1c A: -s on a bound card.
- N1d A: --append-plan on a bound card.
- N1e B: an Edit of a bound card file that changes its body.
- N1f A: an Edit of an unbound card.
- N1g B: -s with --append-notes on a bound card.
- N1h A: -s with --append-plan on a bound card.
- N1i A: --plan whose quoted body names --append-notes, on a bound card.
- N1j A: a front-matter-only Edit of a bound card file.
- Today's cases stay as they are.

## 4. T3, migration form only (commit 4)

In reviewDiffCli, between check-lane-close.mjs:1327 and :1328:
- The migrations checked are the migrations among cv.expected: the paths the Files line covers, with exempt ones left out. Each gets the sha256 of its HEAD blob.
- A migration that arrives by a board merge (Spec 137 7.4) and is outside the Files line is not checked.
- The tool reads ~/Buildo-scratch/dbjobs/*/REHEARSAL.pass in two forms:
  - the singular form, as in MB42-342: `migration=<f> sha256=<h>`;
  - the plural form, as in MB119-GO2: `migrations=<f> sha256=<h> (present); <f> sha256=<h> ...`.
- A free-text pass with no migration line never counts, as in MB118-RECAP.
- Each migration needs one pass file that has a matching migration entry and a target on the single port 55322. The source is the repo's own rehearsal check, scripts/analysis/lot-map-data-check.mjs:11: "Only the rehearsal stack (host 127.0.0.1 or localhost, port 55322) is accepted".
- The pure rule migrationRehearsalErrors({ migrations, passes }) is appended after :1358.

The refusal is exit 1, in the fail() form (:63): `check-lane-close: task-<n>: the range adds or changes migrations/<f> (sha256 <12>) and no test-stack REHEARSAL.pass under ~/Buildo-scratch/dbjobs names it with that sha256: run the database rehearsal of this migration on the test stack first, then make the review diff (RR-1060: a database rehearsal comes before the output review)`.
- If ~/Buildo-scratch/dbjobs cannot be read while a migration is in range, it refuses: "the rehearsal cannot be proven (fail closed)".
- With no migration in range nothing is read and nothing changes.

Why HEAD moving does not matter: this form binds to the migration file's sha256, not to HEAD. A records commit or a test-only fix leaves the pass valid. A fix that changes the migration owes a new rehearsal. The station-PASS base part is not built.

Limit, stated: a lane that makes its review diff some other way is not seen. The brief orders this one command.

Tests (check-lane-close.logic.test.ts, HOME set to a temp folder):
- RD-M1: a covered range adding migrations/999_x.sql with no pass. The diff prints today (red). After the change it is refused with the line above.
- RD-M2: a singular-form pass on port 55322 with the right sha prints the diff.
- RD-M3: a pass with another sha is refused.
- RD-M4: a pass with target 54322 is refused.
- RD-M5: no migration in range: the diff is unchanged, even with dbjobs missing.
- RD-M6: dbjobs unreadable with a migration in range: refused, fail closed.
- RD-M7: a board-merged migration outside the Files line gives no refusal.
- RD-M8: a plural-form pass naming the file with the right sha prints the diff. A free-text pass does not count.

## 5. T5, tool half only (commit 5)

laneLines in backlog-next.mjs (:57-79) keeps its per-label lines first and unchanged. It then prints:
- For each card waitingCards (backlog-fold.mjs:809-820) returns: `waiting <id> (<lane>): plan reviewed (Plan sha256:<12>)` or `waiting <id> (<lane>): NO reviewed plan: <first gate error>`. A read error prints `waiting <id>: unread: <error>`.
- `running <id> <lane> <stage> (<worktree>)` from liveLanes (:44-74), and `running <lane>: unread: <error>` for its errors.
- `running <id>: RUNNING with no live lane (no worktree on its branch, or its tip is already in the board)`.
- `push: <pushState>` (backlog-fold.mjs:822).
- `SUITE.lock: free`, or `SUITE.lock: held: <its text, or the owner file names and first lines>`. The station's lock is a file and a DB job's is a directory.
- `test-stack dblock: free`, or `test-stack dblock: held: <owner>`, read from the owner file under ~/Buildo-scratch/dblock-teststack/HELD (expect.zsh:93, :132).

It refuses nothing. The exit code and the default output are unchanged (NX4). The header comment at backlog-next.mjs:11 is amended to name the added lines. Nothing in the repo parses this output.

Tests, with HOME set to a temp folder so no case reads the real lock files:
- In backlog-next.logic.test.ts, NX1, NX3 and NX5 compare the first line only. Today they compare the whole output.
- NX2 in backlog-lane.logic.test.ts:1691 is re-pinned to the first line.
- NX6: a RUNNING card with no worktree prints the no-live-lane line. Red today.
- NX7: the push line.
- NX8: a lock file, a lock directory and a held dblock each print their holder.
- NX9: a waiting card with a GROUNDER-PLAN prints its gate line.

## 6. Spec 137 text: three same-line appends, in the full dated-note form

Each append goes at the end of its line, so no line moves. The form is the one the existing notes use: "Dated note <date> (M-246, prior text kept; task-538, lane mctools538; operator, verbatim, ...)". <date> is the commit date.

- **End of :209 (§7.1):** "Dated note <date> (M-246, prior text kept; task-538, lane mctools538; operator, verbatim, RR-1059 "yes I am open to a new tooling card", on the grounded tooling plan of RR-1054): before the take the launch also refuses a launch whose brief.mjs refuses the launch's own spec; a refusal that depends on the real ticket still comes after the take."
- **End of :212 (§7.2):** "Dated note <date> (M-246, prior text kept; task-538, lane mctools538; operator, verbatim, RR-1060 "The new rule that a database rehearsal comes before the output review"): --review-diff refuses a range whose covered paths add or change a migration that no test-stack REHEARSAL.pass under ~/Buildo-scratch/dbjobs names with its sha256."
- **End of :215 (§7.3):** "Dated note <date> (M-246, prior text kept; task-538, lane mctools538; operator, verbatim, RR-1060 "Editing the lane guard to refuse notes on reviewed cards"): on a LATER or WAITS card whose latest grounder plan file ends with the card's current Plan hash (planBoundAt in scripts/hooks/check-lane-close.mjs), a backlog task edit that carries a flag outside the allowlist, or a hand edit that changes the hash (N1)."

Size checks:
- Spec 137 is on no rule list (rule-lists.json:176). The task-423 size test says queue-137 is off (rule-lists.logic.test.ts:1010-1011), so the appends grow no capped list.
- Spec 08 and Spec 124a are not edited.
- The tests that read Spec 137 lines (backlog-lane.logic.test.ts:408-444) pin the :154 notes only.

The "(no merge skip; line 56)" pointer at :218 is not changed. It was already loose at HEAD.

## 7. LOCAL changes and how they are delivered

The LOCAL files are station.sh, lane-guard.mjs, test-hook.mjs and the job form (task-533 and each job's own c1.zsh).
- The lane writes only its worktree and its lane folder. It edits no LOCAL file.
- The route follows task-424 (the orchestrator edits and first copies the file as the rollback), task-498 (after the fold), RR-0762 D4(b) and RR-0522.
- The lane writes the full proposed files into its lane folder, with their sha256 in REPORT.md: station.sh.new, lane-guard.mjs.new, test-hook.mjs.new and job-form-c1-538.txt.
- The output grounder reads them under its Validation plan duty.

After the fold, the orchestrator does this in order:

**L1.** Only while the SUITE.lock line of backlog-next --lanes reads free, the orchestrator keeps a copy of station.sh as station.sh.pre-538. It writes the new text complete into a temporary name beside station.sh and renames it into place, so a live run never reads a half-written script. Then it checks:
- bash -n gives 0;
- in the precommit case, grep finds 0 check commands and 1 pre-commit-checks.sh;
- the usage text (:12) and the default case (:70) name precommit;
- station.sh precommit on a clean worktree refuses with "nothing is staged";
- station.sh status still prints the suite lines;
- a failing re-run of a passed id leaves no pass file (checked at the first real use, L4).

**L2.** The orchestrator keeps lane-guard.mjs as lane-guard.mjs.pre-538 and puts the new file in place.
- It runs node test-hook.mjs.new with the live guard path: all cases pass.
- Run with the .pre-538 path, the N1 cases fail: red, then green.
- L2 must come after the fold, because the import needs planBoundAt on the board.

**L3.** The orchestrator writes a dated note on task-533 (RUNNING, @orchestrator, not plan-bound). The note gives the c1 lines, the pin command and the preflight line, and the basis of section 1.5. The next job's builder lane ports them and proves them with a dry test:
- no pass: refused;
- a fail file: refused;
- a wrong head: refused;
- the right PASS: passes.

**L4.** The first PASS-path proof of the station mode is the first capture lane after the station is in place. Its c1 cannot start without a pass, so a broken mode shows as a refused start, not a lost capture.

Rollback: copy back the .pre-538 files, then revert commits 1-5.

## 8. What this card must not change, and the proof

Not changed:
- .husky/pre-push, .husky/pre-push-checks.sh and .husky/commit-msg;
- gate.mjs (no --ci refusal);
- capture-guard.js;
- the capture harness;
- Spec 08 (MCINC-7 :533 keeps its pair);
- Spec 124a;
- rule-lists.json and backlog-fold.mjs;
- the four hooks-check templates;
- ~/Buildo-scratch/dbjobs/_common;
- protocol-check.mjs;
- explained-diffs.json;
- phase3-code-link.logic.test.ts:126. It scans .husky/pre-commit only. After the move it no longer sees the list; it stays green and its reach narrows.

Stay green unchanged:
- sql-witness-gate.logic.test.ts:870, a source-text pin on witness44.hardStop in step-validate.mjs;
- hooks-composition task-424 T1-T5 (:551-621);
- backlog-lane.logic.test.ts L2, L3, SO1 and the plan-gate cases (:575-720);
- check-lane-close.logic.test.ts, whole;
- backlog-next NX4;
- the capture-guard vocabulary and decision cases (:65-180);
- install-hooks.infra.test.ts.

## 9. Commits, size, lens set

Every commit carries Task: task-538 and Operator-Ruling: RR-1054, RR-1059, RR-1060. No register-shaped id goes in a message.

.husky/* and scripts/hooks/check-lane-close.mjs are protected paths (rule-lists.json:32), so commits 1, 3 and 4 land before the close (137:212).

1. fix(137_mcqueue): one pre-commit check list sourced by the hook and the push station; step-validate --pre-capture tolerates only the stale witness rows; budget keyed to both hook files and re-measured (task-538 commit 1, T1).
2. fix(137_mcqueue): the launch dry run and the launch run the brief step before the take; Spec 137 7.1 note (task-538 commit 2, T4).
3. fix(137_mcqueue): planBoundAt, the plan-hash predicate for the lane guard; Spec 137 7.3 note (task-538 commit 3, T6).
4. fix(137_mcqueue): the review diff refuses a covered migration with no test-stack rehearsal of its sha256; Spec 137 7.2 note (task-538 commit 4, T3).
5. fix(137_mcqueue): backlog-next --lanes prints waiting plans, running cards with no live lane, the push line and the lock holders (task-538 commit 5, T5).

Size: about 95,000 review characters (range 80,000 to 130,000), UNVERIFIED. It is measured with check-lane-close.mjs --review-diff after the last work commit.
- Two parts need no ruling (Spec 137:209).
- Past 160,000, a third part is not taken on RR-0968, which was asked of task-528. A third part is either:
  - an orchestrator decision on RR-0968's general words, logged as for tasks 531 and 528 (MORNING-DECISIONS.md:5211, :5243) and told to the operator as a notice (a size decision is made once per card); or
  - a question to the operator.
- Past three parts it goes back to him as a cut.
- A split into a second card is the last resort.

One card, one lane, five parts. This is consistent with RR-0477: no item has a database step, since T3 only reads the rehearsal files. The LOCAL files are outside the review diff, as for task-424.

Lens set (rule-lists.mjs:278-287, type fix): plan error-paths; out code-review.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
Known traps:
1: applies, sections 1.6 and 5: the hooks-composition fork-cap count, the R-KM loop and the budget describe move to the list once in commit 1; the NX1, NX2, NX3 and NX5 whole-output pins move once in commit 5; no later commit moves them again
2: applies, section 1.3 (e): precommit-budget.json is on the Files line with its generator precommit-budget.mjs --measure; the rule-lists page does not move (no row attaches Spec 137); the system map does not list .husky
3: applies, section 9: no M-n, LC-n, R-XX, INV-n or BOOT-1 token in any message; the budget rule and the host rule are named in words
4: applies, section 0: every cite re-read at d19574847; task-524's backlog-lane cites map through the move; its .husky/pre-commit:56 cite moves files and is re-ruled by a separate grounder after commit 1 folds; no running lane changes a listed file
5: not applicable, no page-table key is added or removed and no response fixture, page golden or landing sample is touched
6: not applicable, the one new file .husky/pre-commit-checks.sh is under no chk3 component glob (policy-config.json chk3_component_globs)
7: applies, sections 1.6, 2 and 5: hook-partial-staging, spec133, rule-lists-table, the hooks-composition budget describe, the D16/T9 stub case and NX2 are re-pointed; sql-witness-gate:870 and phase3-code-link stay green (section 8)
8: applies, sections 1.4, 3, 4 and 5: the station reads the index and HEAD at start and end; planBoundAt reads the card on disk and the grounder file at HEAD; T3 reads covered HEAD blobs and pass files at call time; T5 reads lock paths at call time
9: not applicable, no golden member and no capture writer is touched; the job refusal runs before any capture
10: applies, section A: the Files line is written once in the Description; this plan refers to it
11: applies, section 1.4: each id holds one answer, the old pass and fail files removed under the lock before the run; a new index is a new id; no loop record is written
12: not applicable, the change has no user interface: hooks, tools, a hook guard and a status view only
13: not applicable, no placeholder copy is shown to a user; refusal and status lines only, each naming its source
14: applies, sections 8 and 12: the card's carried items (the explained-diffs sentence, the disk check, the count check) are named as not built here

## 10. Risks

- **B0 or the 1.3 (e) re-measure** may give registry_s above 33.2 or docs_only_s above 25.3. Then commit 1 stops and the numbers go to the operator.
- **A capture-dependent test.** A pre-capture related-run or steps-suite test that compares the engine with the committed capture would fail every pre-capture run (UNVERIFIED: none is known). The FAIL names the test, the route is a grounder, and the tolerance is not widened.
- **A broken list.** A syntax error in the shared list blocks every commit, including the fix. PC1-PC3 guard against it; reverting commit 1 restores the hook.
- **The board copy.** The N1 guard imports the board copy of the close check. A broken board blocks notes only, with a named line.
- **T4 cost.** T4 adds a few seconds to each launch (UNVERIFIED).

## 11. What each measure would have caught in the 2026-12-09/10 evidence, before the capture

**The three refusals the card's Why cites:**
- D: the gate literal scan, 13 FAIL:L:string lines (commit-D.out). T1: yes, on the first station run.
- D2: the loop arm's stale_green refusal on renovation.js (commit-D2.out). T1: yes, if the round record is written before the capture.
- D3: the related run, 9 failures (commit-D3.out). T1: yes.

**Attempt 4.** commit-D4.out was refused by the steps suite at increment6-owner-input.logic.test.ts:313 on E5, COV-1, H-A0097-1 and H-A0097-2.
- T1: yes. The run-3 index stages scripts/lib/compute, so the list runs the whole steps suite, and the test compares the engine with the key, not with the capture.
- c1 would refuse run 3 until the fix. This saves the after-capture refusal round, not run 3 itself.

**Attempt 5's message**, which carried three register ids (GROUNDER-D191-attempt4.txt:6, :72-74).
- T1: only if the lane passes its draft with --msg. c1 does not require --msg.
- The seat's reading is that msg-build.txt held the ids around 11:41, before the fix.

**Run 3's rehearsal that collected 0 tests** (run3/teststack/hooks-check.out:137).
- T1 removes this cause for the pre-capture proof, because the station runs in the lane's real worktree (hooks-path-guard.global.ts:20-31).
- The after-capture hooks-check.zsh is not changed.

T4, T6, T3 and T5 catch none of these. Their targets are:
- T4: the half-made launch (E1);
- T6: the voided plan (A5, A6, E2);
- T3: a migration reviewed before its rehearsal (A1);
- T5: status from one tool read.

## 12. Not built on this card (grounder rulings)

**(a) The disk check inside the capture job: not built, not in this card.**
- It is job-local, with no repo file.
- RR-1060's Reading says it joins only after a grounder rules it.
- Its numbers (18 GiB need, 6 GiB stop) are one job's choices from run 3: derived, per job.
- It stays in the orchestrator's own job-form maintenance. No card and no operator word is needed unless he asks for it standing.
- Facts kept for later:
  - run 2 stopped when the disk filled (REPORT.md, RUN 2 HOLD (1));
  - run 3 was built with the guard, ruled SAFE TO START (IDEMPOTENCY-LENS-RUN3.md:120), and passed (teststack/PASS.txt, 2026-12-10 11:24:54).

**(b) The explained-diffs count-sentence check: not built, not in this card.**
- The gate reads only the key and the length of why (gates/captures.mjs:356-367), so a check on the sentence is a parse of prose.
- RR-0678 ("We have tried parsing and it didn't work") concerned cutting review inputs. It is cited here as a caution, not as a ruling on this check.
- A structured counts field would be a new field (124a appendix:992). It would need a Files path, and it is a card to be asked for (137:209, RR-0694).
- The sentence fix stays owed to the next card that touches docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json.

## 13. Claims I could not verify

- That the re-measures stay within 25.3 s and 33.2 s (B0 and 1.3 (e)).
- That pre-capture step-validate --staged --fast exits non-zero on the stale witness in a real staged run (B1).
- That no related or steps test fails before a capture only because the capture is not yet taken.
- That brief.mjs reads --spec /dev/stdin from a pipe on this Mac.
- That the Edit hook input lets the guard compute the resulting text of an Edit call. This is the lane's build question for the guard.
- The seat's timing figures for commit-D3 to commit-D5. The lane re-reads them.
- That NX2 sets no HOME. The lane checks it.
- The size estimate in section 9.
- The pre-approved-decisions rule of 2026-11-08 that the task-531 and task-528 size entries cite.
- That the R-EC wording ("the live hook") is read as the hook with its sourced list without a note.

## 14. Operator questions

None blocks the card.

Conditional, only if it happens: if B0 or the 1.3 (e) re-measure gives registry_s above 33.2 or docs_only_s above 25.3, the measured numbers are brought back to him. The lane does not raise them. My recommendation then is a separate small card for the re-pin (seed plus migration, RR-0477).

Optional:
- Do you want to rule a third review part yourself if the measured range passes 160,000? Recommend no: the orchestrator decides and notifies, as for tasks 531 and 528.
- Do you want a card for a structured counts field in explained-diffs.json? Recommend no: the wrong sentence is a one-off fix at the next touch.

## Definition of done (plan-level, beside the card's ten DoD lines)

- Each of commits 1-5 has a red attempt saved (red-<n>.out) before its code, then the green commit through the real hooks, none bypassed.
- The B1 output is saved in the lane folder before --pre-capture is written.
- precommit-budget.json is re-measured, and #52 is green in commit 1.
- The station suite passes on the last work commit before the review inputs are made (practice 4).
- The output review runs over the whole range in two parts, or more under section 9.
- A separate grounder validates the LOCAL proposals in the lane folder.
- After the fold, L1-L3 are done and recorded with the rollback copies in place, and task-524's re-ruling is owed by the orchestrator.
- The card's carried items are named as not built.
- The close reply ends with one STATUS line.

Plan review round 1: 30 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-538/GROUNDER-PLAN.md; triage docs/reports/reviews/task-538/TRIAGE-PLAN.md
plan-error-paths#1 HIGH folded A killed run leaves
plan-error-paths#3 MED folded A command is judged
plan-error-paths#4 MED folded Every segment holdin
integration#1 HIGH folded plan-prep refresh ca
integration#2 MED folded NX2 in backlog-lane.
integration#3 MED folded matched by prefix at
reality-check#1 HIGH folded If this re-measure g
reality-check#2 MED folded This is first build
reality-check#3 MED folded The registry half is
reality-check#4 MED folded the pre-take call is
reality-check#5 MED folded A free-text pass wit
reality-check#7 MED folded It refuses (exit 3)
reality-check#8 MED folded Two parts need no ru
regression#1 HIGH folded the migrations among
regression#2 HIGH folded Any non-zero exit of
regression#3 MED folded the pre-take run cov
regression#4 MED folded A --spec that does n
regression#5 MED folded hookStages keeps $SV
regression#6 MED folded filtered by failure
regression#7 MED folded Flags are read as ar
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-09 (RR-1060, operator, verbatim: "if the grounder agreed - these seem like good ideas ... Add these - add the right lane label and priority high"): the three items that were open with the operator are approved: the new mode in the push station script; the lane guard edit that refuses notes on reviewed cards; the new rule that a database rehearsal comes before the output review. Priority high. Runs after task-485 (same ruling). Only what the grounder ruled HOLDS is in scope; the disk check inside the capture job stays out until a grounder rules it.

2026-12-10 added after grounding, not yet grounded (output grounder Sonnet-Out-G191 on task-191, ~/Buildo-scratch/lanes-20261209/mcengine191/GROUNDER-out-r1.md and OUT-G191-merge-route.txt): finding out-code-review-p1#1 of task-191's output review is carried here. The stdout_lines entry of docs/reports/golden/compute_maxbld_scenarios/explained-diffs.json (commit ae587ec1e, written by the orchestrator) gives a wrong cause for the measured move of the migration count from 315 to 324. The measured chain is: the committed POST stack held 315 with migration 340 applied by that job (dbjobs/MB42-RECAP/teststack/cap.out:8); that job's undo returned it to 314 (MB42-RECAP/teststack/UNDO.txt:2-3); lane mcphone531 then applied ten, 340 among them (lanes-20261209/mcphone531/O1-apply.out:3-4, :28), giving 324; the net move from 315 is nine, not ten. The numbers 315 and 324 in the record are right. Owed on this card: the sentence in explained-diffs.json is corrected at the next touch of that file, and a check that an explained-diffs count sentence agrees with the measured chain joins this card's capture-job checks if a grounder rules it in scope.

2026-12-10 taken on the board at lane launch (lane mctools538, worktree /Users/brettpreston_macmini/Buildo-wt-mctools538, branch wf2/mctools538), RR-0240

2026-12-10 lane mctools538 commit 2 (T4), built before commit 1 (commits 2 to 5 built first while the budget word was awaited: RR-1073, task-539; the plan grounder's order ruling ~/Buildo-scratch/lanes-20261210/plan538/GROUNDER-ORDER-RULING-handback.txt): backlog-lane.mjs builds the spec with no write, runs brief.mjs on it from stdin before the take (exit 3, nothing taken, on any refusal), refuses a --spec that does not parse before the take, and writes task.json and runs brief.mjs --out after G1 with the real ticket. Tests BL-T4a to BL-T4f (BL-T4e is the re-pointed D16 / T9 case); red evidence red-2.out in the lane folder.

2026-12-10 lane mctools538 commit 2 (T4) landed at c920a0096 through the real hooks (red: red-2.out, 5 of the new cases failed, BL-T4e passed both ways as the after-take guard; green: 169 passed in the related run). Commit 3 (T6, repo half): check-lane-close.mjs:856 reads the last Plan line through lastPlanLine(text); planBoundAt({ root, taskId }) returns whether a LATER or WAITS card's latest GROUNDER-PLAN file at root HEAD ends with the Plan hash of the card on disk; Spec 137 7.3 note. Tests PB-1 to PB-5; red evidence red-3.out. The lane-guard rule N1 is LOCAL and is drafted in the lane folder (lane-guard.mjs.new, test-hook.mjs.new), not installed.

2026-12-10 lane mctools538 commit 3: the first green attempt was stopped by the lane before it landed, because the drafted guard proof (lane folder chk/n1-green.out) showed planBoundAt reporting an error for a committed board with no grounder folder (latestRecord names the base file when the folder holds none). planBoundAt now returns bound false with no error then; test PB-6 added (red evidence red-3b.out). The drafted guard passes all 58 cases of test-hook.mjs.new against this predicate and fails the three N1 refusal cases with the base guard.

2026-12-10 lane mctools538 commit 3 (T6) landed at 0e846c05d through the real hooks (red: red-3.out, PB-1 to PB-5 failed, and red-3b.out for PB-6; green: 429 passed in the related run). Commit 4 (T3, migration form only): check-lane-close.mjs --review-diff refuses a covered range that adds or changes migrations/<f> when no REHEARSAL.pass under ~/Buildo-scratch/dbjobs on the test stack (port 55322) names that file with the sha256 of its HEAD blob, in the singular or plural form; fail closed when dbjobs cannot be read; Spec 137 7.2 note. Tests RD-M1 to RD-M8 and the pure migrationRehearsalErrors case; red evidence red-4.out.

2026-12-10 lane mctools538 commit 4: the first green attempt was refused by the related run on RD-M1 only, a fixture defect of the new test (an empty pass set made no dbjobs folder, so the fail-closed refusal answered instead; green-4.out kept as green-4-refused.out); the fixture now makes the folder.

2026-12-10 lane mctools538 commit 4 (T3) landed at b274cf860 through the real hooks (red: red-4.out, 6 cases failed, RD-M2, RD-M5 and RD-M7 passed both ways as guards; green: 438 passed). Commit 5 (T5, tool half only): backlog-next --lanes keeps its label lines first and then prints each waiting card's plan gate line, each live lane, each RUNNING card with no live lane, the push line and the SUITE.lock and test-stack dblock holders; it refuses nothing. NX1, NX3 and NX5 compare the first line, NX2 the first line plus the waiting line; tests NX6 to NX9 with HOME a temp folder; red evidence red-5.out.

2026-12-10 lane mctools538 commit 5: the first green attempt was refused by the related run on NX6 only, a test defect (the worktree path the test expected was not the real path that git worktree list prints on macOS; green-5-refused.out); the test now compares the real path.

2026-12-10 lane mctools538, applying RR-1074 (MORNING-DECISIONS.md, ## RR-1074, operator "1 yes 2 yes"): task-539 is closed and folded at board commit f4f4cf48c (the commit hook time limit re-pinned from 33.2 s to 37.5 s by the seed and migration 344; the docs-only limit stays 25.3 s). Where this card says 33.2 (six places: the stop rule of 1.3 (e) and 1.7 B0, the risk line, the check list and the operator line), 37.5 applies; the card text is not rewritten, since a body edit would void the plan grounding. The orchestrator's message on that fold (the task-539 plan, section 3 step 3): (1) the named fold commit f4f4cf48c alone is merged into this lane (Spec 137 7.4), merge commit b4fe377aa, the only merge; (2) the stop rule and ceilings are 37.5 s registry and 25.3 s docs-only; (3) the local budgets object in the hooks-composition R-EC describe is re-pinned to 37.5 (the live case reads the seed); (4) the re-measure is warm, never the first run in a worktree; (5) 33.2 is grepped once more before commit 1 (the remaining hits are the seed's history text and task-539's DOWN checks of migration 344, not limits this card uses).

2026-12-10 lane mctools538 B0 and B1 (plan 1.7): B0 measured the unchanged hook three times with an empty index (lane folder B0-measure.out, -2, -3): a cold first run 44.09 s docs-only and 54.92 s registry (no tsc build info yet in the new worktree: typecheck 14.05 s, lint 11.30 s), then 23.49 s and 34.09 s at load 7, then 22.62 s and 33.14 s, inside 25.3 s and 33.2 s; the registry figure sits at its pin, as the committed 33.19 s did. B1: step-validate --staged --fast on a private index staging one comment line in the scenarios compute file printed only the #44 FAIL:STALE row of that step and exited 1 (lane folder B1-step-validate-staged-fast.out); no registry row failed, so the registry half stays dropped (plan 1.3 (c)). Commit 1 (T1) tests: hooks-composition PC1, PC2, PC3, PB1 and the pre-commit pins re-pointed to the list; capture-guard PCAP1, PCAP2, PCAP4; hook-partial-staging, spec133 and rule-lists-table re-pointed; red evidence red-1.out in the lane folder.

2026-12-10 lane mctools538 commit 1 (T1) after the merge b4fe377aa: red re-proved with only the five test files and this card staged (lane folder red-1b.out: 30 failed, 143 passed, the same 30 as red-1.out; the R-EC local budgets object now reads registry_s 37.5, RR-1074). The 1.3 (e) re-measure, warm (not the first run in this worktree): two runs with the merge at HEAD gave docs-only 33.4 s and 33.41 s (measure-c1.out, measure-c1-2.out), because with an empty index step-validate --staged falls back to HEAD~1..HEAD (step-validate.mjs:406-410) and the merge's diff carries scripts/seeds/logic_variables.json, which selects the whole registry (10.83 s and 11.01 s for that one stage; with one docs file in a private index the same stage takes 0.29 s, diag-sv.out). The launch context file context-r3.md was therefore committed first on its own (1b089c66b), and the measure re-run on the unchanged worktree: docs-only 22.84 s <= 25.3 s, registry-input 33.33 s <= 37.5 s (measure-c1-3.out), the evidence committed here. 33.2 grepped again before this commit: the remaining hits are the seed's history text and task-539's DOWN checks of migration 344.

2026-12-10 lane mctools538 commit 1: the first green attempt was refused by the related run on PC3 only (lane folder green-1-refused.out: 1 failed, 247 passed), a test defect: the planted case replaced the first $SV_EXTRA of the list, which is in its header comment, so the step check line was unchanged; the case now replaces '--fast $SV_EXTRA' on the step check line itself. No code change; the budget evidence is unchanged (the test file is not in the hook hash).

2026-12-10 output review round 1 (lane mctools538): after STATION PASS on e27d30cf1 (the last work commit; ~/Buildo-scratch/push-station/pass/e27d30cf1c5c0bf6c609629031da19f5e71cad7e.pass), the whole-range diff (check-lane-close.mjs --review-diff task-538: 144,801 characters, 17 paths) went through lens-input in two parts cut at file boundaries; the review tool ran once per part with lens-code-review.md, --context docs/reports/reviews/task-538/context-r4.md (written by backlog-brief for this round) and the five sections. 12 findings (HIGH 1, LOW 6, NIT 5) in docs/reports/lanes/2026-12-10/mctools538/FINDINGS.md; part 1 VERDICT FAIL, part 2 VERDICT PASS (one REJECT line in each part, not counted by the findings list). None triaged or folded: grounder owed (RR-0359).

Round 1 fix (GROUNDER.md Sonnet-Out-G538, out-code-review-p1#1 MEDIUM): --review-diff fails closed with a named message when a covered migration that HEAD still lists cannot be read; a migration the range deleted (gone at HEAD) is skipped, nothing to rehearse. Test RD-M9 in check-lane-close.logic.test.ts (red then green).

Station after the round 1 fix: STATION PASS on 27f4c92eb (~/Buildo-scratch/push-station/pass/27f4c92ebeb12366a8a385fa73b84fb8e1032da2.pass), copied to the lane folder as STATION.pass. Output review round 2 of the whole range follows (the fix touched non-test code).

2026-12-10 output review round 2 (lane mctools538): after STATION PASS on the round 1 fix 27f4c92eb (~/Buildo-scratch/push-station/pass/27f4c92ebeb12366a8a385fa73b84fb8e1032da2.pass, recorded in 5ec78474f), the whole-range diff (check-lane-close.mjs --review-diff task-538: 146,450 characters, 17 paths) went through lens-input in two parts cut at file boundaries, under the round 1 names; the review tool ran once per part with lens-code-review.md, --context docs/reports/reviews/task-538/context-r5.md (written by backlog-brief for this round) and the five sections. 10 findings (MED 2, LOW 3, NIT 5) in docs/reports/lanes/2026-12-10/mctools538/FINDINGS.md; both parts VERDICT PASS. None triaged or folded: round 2 grounder owed (RR-0359).

Dated note 2026-12-10 (orchestrator; task-538 section 7, the local installs; RR-1080 item 2; grounder Sonnet-Local-G538): the three local installs are made after the fold (dcdfc8d14). L2: ~/.claude/hooks/lane-guard.mjs is the lane's lane-guard.mjs.new (sha256 42e0eec9...; rollback copy lane-guard.mjs.pre-538) and its test script is installed beside the enforce files (sha256 98ecfb71...). Evidence for acceptance 3: the installed guard's own test run passes 58 of 58 with the three refusal cases N1a, N1e and N1g refused "BLOCKED by lane-guard N1", and the same test on the old guard passes 55 of 58 with exactly those three failing (~/Buildo-scratch/lanes-20261210/mctools538/L2-green.out, L2-red.out); the guard imports the repo's planBoundAt, lastPlanLine and planHash from scripts/hooks/check-lane-close.mjs on the board. L1: ~/Buildo-scratch/push-station/station.sh is the lane's corrected station.sh.new2 (sha256 af41d4d3...; the precommit mode's lock line in the suite form, after the grounder's INSTALL WITH CHANGE on the first file; rollback copy station.sh.pre-538); with nothing staged the mode refuses, exit 3 (L1-precommit-refusal.out). L3: the job form note is on task-533 (75e26592f). Acceptance 1 stays open: no capture job of the task-533 form has yet run against the new station mode, so its refusal at c1 is not yet seen; it is proven at the next database job. Definition of Done 7 and 9 stay open with it.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-538 (TOOLS.EARLY), lane mctools538. Commit 1 e27d30cf1 (T1): one pre-commit check list sourced by the hook and the push station, step-validate --pre-capture tolerating only the stale witness rows, the budget keyed to both hook files and re-measured warm (docs-only 22.84 s <= 25.3 s, registry 33.33 s <= 37.5 s, RR-1074). Commit 2 c920a0096 (T4): the launch dry run and the launch run the brief step before the take. Commit 3 0e846c05d (T6, repo half): planBoundAt, the plan-hash predicate. Commit 4 b274cf860 (T3, migration form only): --review-diff refuses a covered migration with no test-stack rehearsal of its sha256. Commit 5 5e86d0f39 (T5, tool half): backlog-next --lanes prints waiting plans, running cards with no live lane, the push line and the lock holders. One board merge b4fe377aa (f4f4cf48c, task-539 fold). Round 1 fix 27f4c92eb (out-code-review-p1#1, RD-M9); STATION PASS on 27f4c92eb, the last work commit (STATION.pass). Status BUILT: the LOCAL installs L1 to L3 (station precommit mode, lane-guard N1, task-533 job form; proposals in the lane folder with sha256 in REPORT.md) are the orchestrator's after the fold, so AC 1 and AC 3 stay open and the card is DONE only after them.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 7 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261210/mctools538/GROUNDER-round1-as-committed-27f4c92eb.md (round 1 as ruled, Sonnet-Out-G538, outputs at efed905bb, fix 27f4c92eb); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261210/mctools538/TRIAGE-round1-as-committed-27f4c92eb.md

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 8 pile; grounder docs/reports/lanes/2026-12-10/mctools538/GROUNDER.md; triage docs/reports/lanes/2026-12-10/mctools538/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
