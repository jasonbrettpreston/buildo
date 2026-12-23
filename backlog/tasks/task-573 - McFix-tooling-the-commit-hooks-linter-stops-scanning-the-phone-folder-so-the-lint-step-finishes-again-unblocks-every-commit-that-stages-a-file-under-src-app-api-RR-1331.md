---
id: TASK-573
title: >-
  McFix tooling: the commit hook's linter stops scanning the phone folder, so
  the lint step finishes again (unblocks every commit that stages a file under
  src/app/api; RR-1331)
status: BUILT
assignee:
  - '@lane-mcfix573'
created_date: '2026-12-23T04:01:00Z'
updated_date: '2026-12-23T05:05:00Z'
labels:
  - LANE-RECORDS
  - tooling
milestone: m-3
dependencies: []
references:
  - docs/reports/reviews/task-573/seat-integration-1.md
  - docs/reports/reviews/task-573/seat-regression-1.md
  - docs/reports/reviews/task-573/seat-reality-check-1.md
  - docs/reports/reviews/task-573/GROUNDER-PLAN.md
  - docs/reports/reviews/task-573/TRIAGE-PLAN.md
  - docs/reports/reviews/task-573/FOLD-CHECK.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-23/mcfix573/REPORT.md
  - docs/reports/lanes/2026-12-23/mcfix573/GROUNDER.md
priority: high
type: fix
ordinal: 244210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Gap: since task-563 folded (2026-12-22) the lint step of the commit hook (biome check --no-errors-on-unmatched, run by lint-staged for staged files under src/app/api, src/features/leads and src/lib/observability; package.json lint-staged block) never finishes. A stopped biome exits 0 and lint-staged then prints COMPLETED, which is a false pass. It blocks lanes mcchips557 (task-557) and mcreport126 (task-126).

Cause, measured by the orchestrator on exported copies of the tracked tree (read-only; nothing in the repo was changed): the tree of commit b3058156e (2026-12-21) finishes in 1 second; the tree of 2026-12-22 hangs; the same tree without mobile/src/lib/buildScene.ts (88,027 bytes, changed by task-563) finishes in 1 second. biome is 2.4.12 and biome.json enables the nursery rule noFloatingPromises, which makes biome scan the whole project for types although files.includes lists three folders.

Fix: one entry added at the end of files.includes in biome.json that keeps the phone folder out of the project scan. Measured in the scratch copy: the entry !!mobile/** finishes in 1 second (Checked 1 file in 188ms, exit 0); the entry !!mobile/src/lib/buildScene.ts also finishes; the bare entry !!mobile still hangs. The card uses !!mobile/** so that another large phone file cannot bring the hang back. files.includes lists no phone path, so no lint cover that exists today is removed. No other key of biome.json changes. A pin test names the entry and its reason.

Ruling: RR-1331 (the orchestrator's decision under RR-1292 and RR-1311, with its undo; the operator is told in the morning); RR-1059, operator, verbatim: "yes I am open to a new tooling card"; the freeze of 2026-11-02 allows a fix that blocks a project commit. Route ruled by Hook-Remedy-Grounder-B4 (~/Buildo-scratch/lanes-20261222/fixbiome/HOOK-REMEDY-RULING.txt): full plan stage, no light path (biome.json is not on light.allow), fold by the scheduled tool, then each running lane merges the named board commit (Spec 137 section 7.4).

Not in scope: any change to mobile/src/lib/buildScene.ts (why it defeats the type scan is not known; a later card may fix the file and then remove the entry); any change to the hook, to lint-staged or to the rules of biome.json.

Size at registration (RR-1238): one line in biome.json, one new test file, the prereg and panel records if the path rules ask for them; about 15,000 bytes of review diff expected, stop 40,000.

Ids claimed: none. Database: adds no table, the card changes one lint settings file and one test file.

Files: biome.json, src/tests/biome-config.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 biome.json files.includes ends with the entry !!mobile/** and no other key differs (the diff of biome.json is that one entry).
- [x] #2 src/tests/biome-config.logic.test.ts reads biome.json, asserts the entry is present, asserts includes still lists src/features/leads/**, src/lib/observability/** and src/app/api/**, and carries the reason in a comment (the type scan hangs on the phone engine file; remove the entry when that file is fixed). The test is red before the entry and green after.
- [x] #3 With the fix, biome check --no-errors-on-unmatched on a tracked file under src/app/api finishes within 15 seconds with exit 0 in the lane worktree, and the finish line (Checked 1 file) is saved as evidence; a stopped run is never counted as a pass.
- [x] #4 Lint cover of the three listed folders is unchanged: the same files are checked before and after for src/app/api (evidence saved).
- [x] #5 The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Planner: mcfix573 read-only planner
Known traps: Spec 137 §7.6 sha256:a3e9643dc17f

Head read: wf2/board 96bad965ecf6b0d53d0e67cdfafea47f9cd86d43 (/Users/brettpreston_macmini/Buildo-wt-board).
- Cites re-read at this head: biome.json :9-13, :32, :36-38 and :52, by me.
- biome.json has not changed since 2b890d09a. The commits a56b436a4 and 96bad965e touch only docs/reports/reviews/task-573/ and the card.
- The hook, package.json and spec cites were re-read by me at 2b890d09a and confirmed by the reality seat.
- Read-only: no files written, no tests or biome run.
- The card's Files line is in the Description and is not repeated here (trap 10).

## 1. Rules quoted first
- docs/specs/00_engineering_standards.md:311 (section 12.1): "Biome MUST pass on all files in `src/features/leads/` before commit." :312 names noFloatingPromises among the rules to "never disable". The fix keeps that rule on.
- A double-bang entry is a force-ignore: the phone folder is neither indexed nor checked. That costs nothing today. No include glob and no lint-staged glob names a mobile path, and root biome never covered mobile: there is no mobile/biome.json and no biome line in any workflow.
- Ruling: RR-1331 "Undo: remove the one entry (a follow-up card), or drop the card before it folds."
- Ruling: RR-1059 "yes I am open to a new tooling card"
- Route: ~/Buildo-scratch/lanes-20261222/fixbiome/HOOK-REMEDY-RULING.txt (full plan stage, no light path, because biome.json is not on light.allow).

## 2. What the code does today
- package.json:62-72 is the lint-staged block. It runs `biome check --no-errors-on-unmatched` on staged files under src/features/leads, src/lib/observability and src/app/api.
- .husky/pre-commit-checks.sh:43 runs `npx lint-staged --allow-empty`. :48 runs `npm run lint`, which is next lint, not biome.
- biome.json:9-13 is files.includes, with the three folder globs. The top-level rule noFloatingPromises is at :32. The src/app/api override is at :36-38 and repeats the rule at :52.
- Orchestrator measurement in scratch copies of the tracked tree:
  - the original config hangs;
  - with `!!mobile/**` the run finishes in 1 s, exit 0, "Checked 1 file in 188ms";
  - `!!mobile/src/lib/buildScene.ts` also finishes;
  - a bare `!!mobile` still hangs.
- There are 86 tracked files under src/app/api, all .ts.

## 3. The change (biome.json, one added line, no other key)
Before (biome.json:9-13):
```
    "includes": [
      "src/features/leads/**",
      "src/lib/observability/**",
      "src/app/api/**"
    ]
```
After:
```
    "includes": [
      "src/features/leads/**",
      "src/lib/observability/**",
      "src/app/api/**",
      "!!mobile/**"
    ]
```
- The diff is a comma added on one line and one line added: 1 file, 2 insertions, 1 deletion.
- JSON allows no comment, so the reason lives in the test (section 4).
- The entry force-ignores the phone folder (not indexed, not checked). No include glob or lint-staged glob names a mobile path, so no lint cover that exists today is lost. While the entry stays, no mobile file can be linted by this config.
- No file under src/features/leads, src/lib/observability or src/app/api imports from mobile/ (grep over relative and alias imports by two seats; dynamic imports not checked). So the force-ignore cannot change the type information noFloatingPromises uses. Mobile was never in the lint scope: no commit included or excluded it.

## 4. The new test: src/tests/biome-config.logic.test.ts
- **Pattern re-used (RR-1329):** the config pin in src/tests/hooks-composition.infra.test.ts:453. It reads `JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'package.json'), 'utf8'))` with `REPO_ROOT = path.resolve(__dirname, '../../')` (:21), and asserts on keys. :624-631 does the same for mobile/package.json.
- **Header:** `// SPEC LINK: docs/specs/00_engineering_standards.md §12.1 (:311-312)`.
- **Reason comment, at the top:**
  - The biome type scan, needed by the nursery rule noFloatingPromises, hangs on the phone engine file mobile/src/lib/buildScene.ts.
  - `!!mobile/**` force-ignores the phone folder (not indexed, not checked). The evidence is the measured runs; the installed schema is silent on the double bang. The bare form `!!mobile` does not work.
  - Measured with biome 2.4.12 (installed; the config schema line says 2.4.10). T1 pins the config text only, not that biome finishes. On any biome bump, re-run the AFTER probe command.
  - Remove the entry when that file is fixed.
- **What it reads:** biome.json with plain JSON.parse; the file has no comments. No DB, no network, no biome run.
- **Tests:**
  - **T1:** `files.includes` holds `!!mobile/**` exactly once (filter count equals 1) and as the last entry.
    - The failure message carries the removal instruction, a named constant REMOVE_WHEN: remove this entry and T1 together when mobile/src/lib/buildScene.ts no longer hangs the biome type scan.
    - Red before the edit: the count is 0. Green after the edit.
  - **T2:** `files.includes` still lists `src/features/leads/**`, `src/lib/observability/**` and `src/app/api/**`. Green both before and after; this is the survive pin.
- T1 and the entry go together.
- No count or pin moves anywhere (trap 7, census in section 8).

## 5. Evidence
Saved under docs/reports/lanes/<launch date>/mcfix573/. check-task-files.mjs:10 always allows that path for the code commit, so no Files entry is needed.

The probe file is src/app/api/admin/app-health/cache.ts. It is tracked, and neither running lane's Files line names it (trap 4).

**How every run is made and judged.**
- Runs use the worktree's node_modules/.bin/biome under a node spawnSync with a timeout. macOS has no `timeout` command. When the time runs out, spawnSync stops only the child it started.
- A stopped biome exits 0, so every run is judged on four things:
  - result.error is empty;
  - result.signal is null;
  - status is 0;
  - the Checked line is present.
- The AFTER pass needs all four, never the status alone.
- **Leftover check:** before the AFTER run, the lane lists biome processes read-only (ps).
  - A leftover process that the lane's own BEFORE or old-tree run started is stopped by its pid.
  - Any other biome process is not touched. The lane records it and waits or hands back.
- **Flag check:** --verbose and --max-diagnostics=0 are not confirmed as accepted by biome 2.4.12. The lane runs a --help check first and records the flags it used.

**The runs.**
- **(a) BEFORE.md** (base tree, before the edit): `biome check --no-errors-on-unmatched src/app/api/admin/app-health/cache.ts` with a 60 s limit.
  - Record: elapsed time, the signal, and the words NOT FINISHED.
  - It never counts as a pass.
- **(b) AFTER.md** (after the edit): the same command, 15 s limit. Record the four-part judgement and the "Checked 1 file" line (acceptance 3).
- **(b2)** One lint-staged parity run, in a scratch export of the post-edit tree outside the lane tree (its own throwaway git repo).
  - Stage src/app/api/admin/app-health/cache.ts and run the lane's hook line `npx lint-staged --allow-empty` through the same spawnSync script, 30 s limit.
  - Record the exit, the elapsed time, the signal, the error and the lint-staged output lines.
  - A stopped run is NOT FINISHED, never a pass.
- **(c) COVER.md** (acceptance 4):
  - Export the tree of commit b3058156e with git archive into a new empty scratch folder outside the lane tree, for example ~/Buildo-scratch/mcfix573-old/. The lane tree is never touched.
  - In that export, with the original biome.json, run `biome check --no-errors-on-unmatched --verbose --max-diagnostics=0 src/app/api` with a 15 s limit through the same spawnSync script.
  - Run the same command in the lane tree after the edit.
  - Save in COVER.md: the Checked N line of both runs (expected: Checked 86 files and zero diagnostics in both, as the reality seat measured), both file lists, and `git ls-tree -r --name-only b3058156e src/app/api` next to `git ls-files src/app/api` at the lane tip.
  - Name lists must match; the files whose content differs between the two trees are listed as content differences, not a file-list difference. Among them: parcels/house-details/route.ts, parcels/lookup/types.ts, parcels/tracked/route.ts, parcels/tracked/types.ts, possibly more.
  - Second line of evidence: `git diff biome.json` shows only the added `!!mobile/**` line. The three include globs and the src/app/api override (biome.json:36-38; its includes line is :38) are byte-identical.
  - If the old-tree run does not finish in 15 s, the lane records NOT FINISHED and hands back. It is not a pass.
- **T1-RED.out:** the new test run alone before the biome.json edit, red on T1. Run it by the route lane-guard allows: the command is kept in a file and run through ~/Buildo-scratch/panel-tools/guard.mjs --file, never the full suite (B6).
- **T1-GREEN.out:** the same run after the edit, green.

**Records this card needs and does not need.**
- rule-lists resolve on the Files line gives eng-all (rows middleware-config and tests), plan-protocol, inc-1 and ms-1. exempt and unmatched are empty.
- Neither path matches layer23, frontend or protected in mcbylaws/protected-paths.json. So the card needs no McBylaws-Task or McFrontend-Task trailer, no prereg file, no panel record and no docs/reports/red-evidence/ file; that folder is for an OWED register id (Spec 128:173).
- Neither path matches protected_paths in scripts/analysis/rule-lists.json:32.
- The only trailer is `Task: task-573`.

## 6. The lane's own hook run, and hangs
- The lane's commits stage biome.json, one file under src/tests, the task file (through the backlog CLI) and docs/reports/lanes/... None of these is under the three lint-staged globs.
- So biome does not run in the lane's own hook. That lint-staged invokes biome the same way for a staged src/app/api file is shown once, in (b2).
- The lane stages no file under src/features/leads, src/lib/observability or src/app/api.
- If any hook step hangs, the lane:
  - stops and does not commit;
  - never stops the linter or any hook process to get a pass, and uses no --no-verify, env override or local config;
  - records the step and the time in NOTES.md and hands back to the orchestrator.

## 7. Commits and size
- **C0 (records only):** the card's own task file through the backlog CLI (plan, launch note, red note) and NEXT.md with checklist A to F. No prereg or panel path is needed (section 5), so the Files line gets no commit-0 paths, as on task-513.
- **C1 (code):**
  - Contents: biome.json, src/tests/biome-config.logic.test.ts, the evidence files from section 5 and the task file.
  - Subject: `fix(00_engineering_standards): biome keeps the phone folder out of its project scan so the commit lint step finishes`.
  - Trailer: `Task: task-573`.
  - The body names no M-, LC-, R-XX, INV- or BOOT-1 id (trap 3).

| Part | Expected bytes | High |
|---|---|---|
| biome.json diff | 200 | 300 |
| test file | 3,000 | 4,000 |
| evidence (6 files) | 6,000 | 9,000 |
| card and plan text | 9,000 | 12,000 |
| Total review diff | about 18,000 | stop 40,000 |

If the diff passes 40,000 bytes, or any path off this list appears, the lane stops and reports to a grounder (E2).

## 8. Readers (plan-readers.mjs --task task-573)
- src/tests/fixtures/report-page/props/: not changed, the 16 *.mobile.json props fixtures never read biome.json; the tool tied them to rule-lists.logic.test.ts:1463, which passes this folder path as a string to show that lightErrors refuses a directory.
- src/tests/backlog/rule-lists.logic.test.ts: not changed, line 382 only passes the string biome.json to rule-lists resolve to prove it matches a row; it never opens or parses biome.json, so the new entry cannot move it.
- src/tests/non-null-assertion-comment.logic.test.ts: not changed, line 10 is a comment naming two biome folders and reads nothing from biome.json at run time.
- scripts/analysis/rule-lists.json: not changed, line 123 is the middleware-config glob that matches the path biome.json, not its content; the row and lists stay the same.
- There are no importers and no generated outputs (the tool lists 0 of each).

## 9. After the fold, and undo
- After the fold, the orchestrator tells mcchips557 and mcreport126 to merge the named board commit of the fold (Spec 137 section 7.4, git merge --no-ff --no-commit, then commit). This is not a lane step.
- Undo: a follow-up card removes the one `!!mobile/**` entry and T1, either when mobile/src/lib/buildScene.ts is fixed or at once. The test carries the instruction (REMOVE_WHEN).
- The false pass described in section 10 goes on the operator's morning list. It is not a lane step.

## 10. Out of scope
- Not changed: mobile/src/lib/buildScene.ts, the hook, lint-staged, every biome rule, light.allow, both running cards.
- The stopped-biome false pass stays unguarded on purpose: the card forbids changing the hook, lint-staged or any biome rule.
  - The false pass: a stopped biome exits 0 and lint-staged prints COMPLETED.
  - T1 and T2 pin only the config, not that biome finishes. A later hang from another file would pass silently again.
  - The gap is recorded as a line for the operator's morning list. No new card is opened (RR-0693, RR-1018).
  - The operator decides whether a card gets the hook guard (a timeout, or a check that biome printed a Checked N line). If he says no, nothing in this plan changes.

## Known traps
1: not applicable, one new test file and no existing count or pin is moved by either commit
2: not applicable, no generated output is moved; biome.json is hand-written and the test is new
3: applies, section 7 C1 (the body names no M, LC, R-XX, INV or BOOT-1 id)
4: applies, sections 2 and 5 (every cite read at 96bad965e; the probe file and all cites avoid the running lanes' covered paths)
5: not applicable, no page-table key is added or removed by a lint config entry and one pin test
6: not applicable, the new test is under src/tests, matched by no chk3 component glob
7: applies, section 8 (grep census: no test reads biome.json content; T2 is the survive pin)
8: not applicable, no flag is added; the test reads only the tracked biome.json at run time
9: not applicable, no golden or capture is written; the props fixtures are untouched
10: applies, the Files line stays in the Description and this plan does not repeat it
11: not applicable, no tool-written round record is part of this two-file lint fix
12: not applicable, no UI changes; one lint config file and one test file only
13: not applicable, no no-value or placeholder copy is written or changed by this fix
14: not applicable, task-573 is fresh and no earlier fold carried an item to it
15: not applicable, this is a type fix tooling card, not a McAdopt card

## Failure paths
null: not applicable, the test parses a tracked JSON file with fixed keys; there is no runtime null input
link expired: not applicable, no link, token or cached URL exists in a lint config change
request fails: not applicable, no network request is made by biome.json or the new test
row absent: not applicable, no database row is read; the test reads one tracked file
user not entitled: not applicable, no user, entitlement or access check is touched by this change
Reduce Motion: not applicable, no UI or animation is touched; the change is a lint config line
read error: applies, section 4 (a missing or broken biome.json makes JSON.parse throw, so the test fails red, never passes)

Database: adds no table, the card changes one lint settings file and adds one test file
Ids claimed: none

## Checklist A to F (RR-1242)
- A1 size, section 7: met, about 18,000 bytes with a stop at 40,000.
- A2 readers, section 8: met.
- A3 ids: met, none claimed.
- A4 open choices: met. The route is ruled (HOOK-REMEDY-RULING.txt) and the card sets the entry. Pending item: the false pass guard, see section 10.
- A5 trap texts: met, sha a3e9643dc17f.
- B1 not-changed readers, section 8: met.
- B2 generators: not applicable, none.
- B3 Files line: met, plain paths with no queue file.
- B4: met, the test, its red evidence and the fix are in C1.
- B5 size, section 7: met.
- B6 database: not applicable, none.
- B7 traps and failure paths: met.
- B8: met, no queue-file or card-file cite.
- B9 prereg: not applicable, none.
- B10 migration: not applicable, none.
- C1 to C6: plan-readers and the plan-prep review dry run come before the real run; this is the one fold; the post step is re-run after it.
- D1 to D5: the queue row before the grounder re-issue; notes before the fold check; launch dry run, then launch (backlog-lane.mjs --task task-573 --lane mcfix573).
- E1: the lane copies this checklist into NEXT.md.
- E2: section 7 stop line.
- E3: station before the output review.
- E4: reviewer brief with the close rules in full.
- E5: close, fold dry run, fold by the tool.
- E6: no board write after the push line until the operator pushes.
- F1: each result line comes from the saved evidence. Anything not measured is marked unverified.

Plan review round 1: 13 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-573/GROUNDER-PLAN.md; triage docs/reports/reviews/task-573/TRIAGE-PLAN.md
plan-error-paths#1 MED folded One lint-staged pari
plan-error-paths#2 MED folded stays unguarded on p
regression#1 MED folded A later hang from an
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-23 taken on the board at lane launch (lane mcfix573, worktree /Users/brettpreston_macmini/Buildo-wt-mcfix573, branch wf2/mcfix573), RR-0240

2026-12-23 C0 (lane mcfix573): checklist A to F copied into the lane NEXT.md (E1). BEFORE run on the base tree: biome check --no-errors-on-unmatched src/app/api/admin/app-health/cache.ts NOT FINISHED at 60.02 s (signal SIGKILL from the lane's 60 s limit, no Checked line); the wrapper and the native biome were stopped by their own process group, none left. Old tree b3058156e exported to the lane scratch folder: Checked 86 files in 8ms, exit 0.

2026-12-23 T1 red: a commit attempt with only src/tests/biome-config.logic.test.ts and this task file staged, before the biome.json edit; the pre-commit related run refuses it on T1 (evidence T1-RED.out).

2026-12-23 C1 (lane mcfix573): biome.json files.includes gains the last entry !!mobile/** (git diff: 1 file, 2 insertions, 1 deletion; no other key). AFTER: the probe command finished in 0.23 s, error empty, signal null, status 0, Checked 1 file in 151ms (docs/reports/lanes/2026-12-23/mcfix573/AFTER.md). b2: npx lint-staged --allow-empty in a scratch export of the post-edit tree with the probe file staged: exit 0 in 0.61 s, signal null; with --verbose the biome line prints Checked 1 file in 138ms (B2.md). COVER: Checked 86 files in both the old tree b3058156e and the lane tree, zero diagnostics both, the file lists and both git lists identical (COVER.md). T1 red: T1 failed (expected 1, received 0), T2 passed (T1-RED.out); green is this commit's hook run.

2026-12-23 T1 green: the landed commit 89f81af47; its pre-commit related run passed src/tests/biome-config.logic.test.ts (2 tests) (docs/reports/lanes/2026-12-23/mcfix573/T1-GREEN.out). Acceptance 1 to 5 met: 1 git diff biome.json (COVER.md); 2 T1-RED.out then T1-GREEN.out; 3 AFTER.md; 4 COVER.md; 5 the plan's checklist A to F section.

2026-12-23 STATION PASS on db8b66620 (the merge of board commit d2eab431e, MF-158 moved under convert-on-touch): suite 31346 passed, 4 skipped, 0 failed. Output review inputs: the single-form review diff (check-lane-close.mjs --review-diff task-573 at db8b66620, 3,005 bytes over 2 files, within the 40,000-byte stop, exempt paths not counted, nothing cut) saved once as docs/reports/lanes/2026-12-23/mcfix573/in-out-single.txt beside the TASK file.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-573, lane mcfix573: biome.json files.includes gains the last entry !!mobile/** so the biome type scan (needed by noFloatingPromises) no longer hangs on the phone engine file and the commit hook's lint step finishes; new pin test src/tests/biome-config.logic.test.ts. Commits: C0 8007188a2; C1 89f81af47 (biome.json, the test, evidence); 8f7436e39 (T1 green evidence); merge db8b66620 of the named board commit d2eab431e; review inputs 7d74eaa5e (in-out-single.txt, 3,005 bytes over 2 files, stop 40,000); grounder file 1d7e919f6. Evidence: BEFORE not finished at 60.02 s; AFTER Checked 1 file in 151ms in 0.23 s; b2 lint-staged exit 0 in 0.61 s (with --verbose Checked 1 file in 138ms); COVER Checked 86 files before and after, identical lists; T1 red then green. STATION PASS on db8b66620 (STATION.pass), suite 31346 passed, 0 failed.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-23/mcfix573/GROUNDER.md; triage none (no CONFIRMED or CONFLICT id; check-lane-close --outcomes: checked 0 ids (single form))
<!-- SECTION:FINAL_SUMMARY:END -->
