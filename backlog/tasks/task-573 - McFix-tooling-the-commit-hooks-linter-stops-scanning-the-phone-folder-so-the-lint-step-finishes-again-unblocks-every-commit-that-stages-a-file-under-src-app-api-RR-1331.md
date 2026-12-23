---
id: TASK-573
title: >-
  McFix tooling: the commit hook's linter stops scanning the phone folder, so
  the lint step finishes again (unblocks every commit that stages a file under
  src/app/api; RR-1331)
status: LATER
assignee: []
created_date: '2026-12-23T04:01:00Z'
labels:
  - LANE-RECORDS
  - tooling
milestone: m-3
dependencies: []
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
- [ ] #1 biome.json files.includes ends with the entry !!mobile/** and no other key differs (the diff of biome.json is that one entry).
- [ ] #2 src/tests/biome-config.logic.test.ts reads biome.json, asserts the entry is present, asserts includes still lists src/features/leads/**, src/lib/observability/** and src/app/api/**, and carries the reason in a comment (the type scan hangs on the phone engine file; remove the entry when that file is fixed). The test is red before the entry and green after.
- [ ] #3 With the fix, biome check --no-errors-on-unmatched on a tracked file under src/app/api finishes within 15 seconds with exit 0 in the lane worktree, and the finish line (Checked 1 file) is saved as evidence; a stopped run is never counted as a pass.
- [ ] #4 Lint cover of the three listed folders is unchanged: the same files are checked before and after for src/app/api (evidence saved).
- [ ] #5 The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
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
