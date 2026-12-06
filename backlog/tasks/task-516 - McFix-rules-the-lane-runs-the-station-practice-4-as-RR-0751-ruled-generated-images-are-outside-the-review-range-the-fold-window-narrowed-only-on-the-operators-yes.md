---
id: TASK-516
title: >-
  McFix rules: the lane runs the station (practice 4 as RR-0751 ruled);
  generated images are outside the review range; the fold window narrowed only
  on the operator's yes
status: BUILT
assignee:
  - '@lane-mcfix516'
created_date: '2026-12-06T16:56:00Z'
updated_date: '2026-12-06T19:42:00Z'
labels:
  - LANE-RECORDS
  - tooling
  - OPT(2026-12-06)
milestone: m-3
dependencies: []
references:
  - docs/reports/reviews/task-516/GROUNDER-PLAN.md
  - docs/reports/reviews/task-516/TRIAGE-PLAN.md
  - docs/reports/reviews/task-516/seat-integration-1.md
  - docs/reports/reviews/task-516/seat-reality-check-1.md
  - docs/reports/reviews/task-516/seat-regression-1.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-06/mcfix516/REPORT.md
  - docs/reports/lanes/2026-12-06/mcfix516/GROUNDER.md
  - docs/reports/lanes/2026-12-06/mcfix516/TRIAGE.md
priority: medium
type: fix
ordinal: 201210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened on the operator's rulings RR-0839 (verbatim 'There should be absolute clairty here.. a question shouldnt be asked and ruled if the protocol already covers it') and RR-0840 (verbatim 'how do we correct this? ... There should be no confusion.  Q1 yes Q2 Why haven't we narrowed the fold rule before and what are the implications - did the grounder recommend this as well. How will this be narrowed?'), ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md headings RR-0839 and RR-0840. Background and the grounded recommendation: ~/Buildo-scratch/lanes-20261206/process-rr0837/ (REGRESSION-Sanderling.md, RECOMMENDATION-draft1.md, GROUNDER-Turnstone.md).

What changes, three parts:
(A) Lane practice 4 says who runs the station, as the operator ruled. RR-0751 (2026-12-04, MORNING-DECISIONS.md:3898) ruled yes to 'lanes run the full station suite before their output review, not after'. task-498 wrote it as 'the orchestrator runs the station suite on the last work commit' (scripts/analysis/backlog-lane.mjs:174, PRACTICE_4; pinned at src/tests/backlog/backlog-lane.logic.test.ts:425; the dated practice 4 sentence in docs/specs/00-architecture/137_mcqueue.md). Correct the sentence in the brief, the Spec 137 dated sentence (prior text kept, one dated note) and the test pin so all three say the lane runs the station suite on its last work commit and makes its review inputs only after STATION PASS on that commit; the orchestrator writes nothing into a lane worktree while its run is live and reads station.sh status.
(B) Generated image files are outside the review range (RR-0840 Q1 yes). The review tool's own refusal names the remedy: 'a generated file may get an exempt row by the operator's ruling'. Add the exempt row(s) in scripts/analysis/rule-lists.json for the brand images the generator script writes (mobile/assets/icon.png, adaptive-icon.png, splash-lockup.png (corrected 2026-12-06 from splash-icon.png by PLAN-516-v1 section 2: the generator scripts/surfaces/brand-images.ts writes these three and does not write splash-icon.png); the planner confirms the exact list and the generator from task-512's files and says how the images stay guarded, e.g. the decoded-pixel tests), and whatever the table's own tests and generated page require.
(C) PENDING THE OPERATOR, not ruled (RR-0840: Q2 is asked, not answered): the fold tool's refusal R5 narrowed from 'any lane in the review-to-close window' to: a lane in the window whose covered paths the fold touches, OR a fold that changes any of the four close-check keys of scripts/analysis/rule-lists.json (base_ref, finished_statuses, protected_paths, exempt), OR a lane whose state cannot be read (fail closed, as today); no override flag; --dry-run refuses exactly what a live run refuses; the Spec 137 7.4 sentence edited in the same change, naming the rule intention kept (RR-0672); the push rule (7.5, --push-check) unchanged. The planner plans (C) as its own commit so it can be dropped whole, and states plainly why R5 was built blanket, what the narrowing gives up, and every harm a merge-commit fold can do to a lane in its window (grounder Turnstone-Rule-P837 Q4 is the starting list). (C) is built only if the operator rules yes before the launch; otherwise the card is planned and built as (A) and (B).

Order: part (B) changes the exempt key, one of the four keys a lane's close compares with the board's (scripts/hooks/check-lane-close.mjs:1013-1015, :1060), and Spec 137 is a whole-file review list, so this card folds only when no lane is between its review and its close.
Files: scripts/analysis/backlog-lane.mjs, docs/specs/00-architecture/137_mcqueue.md, src/tests/backlog/backlog-lane.logic.test.ts, scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists-table.logic.test.ts, scripts/analysis/backlog-fold.mjs, src/tests/backlog/backlog-fold.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Lane practice 4 in every build and fix brief, the Spec 137 dated sentence and the test pin all say the lane runs the station suite on its last work commit and makes its review inputs only after STATION PASS; no line says the orchestrator runs it; prior spec text is kept with one dated note citing RR-0751 and RR-0839
- [x] #2 The generated brand images are exempt from the review range by a row in scripts/analysis/rule-lists.json citing RR-0840, and the check-lane-close review diff of a card that changes them no longer counts them
- [x] #3 Part (C) is built only if the card carries the operator's verbatim yes; if built, R5 refuses a fold only for a window lane whose covered paths the fold touches, a change to the four close-check keys, or an unreadable lane, with no override flag, and Spec 137 7.4 says the same
- [x] #4 Red is shown before each change on the test that pins it and green after it; the push station suite passes on the lane tip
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
Planner: planner seat for task-516 (Opus), lane mcfix516
Plan id: PLAN-516-v2
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

Head read: wf2/board 9aed25e8c0a4c68ce63d1a7f02c6c2c91c167f72, as the brief states. The board moved to ed50789be while I read; that commit adds only the task-516 card (54 lines), so every code and spec cite below holds at both heads. This was read-only. I wrote no files and ran no tests, hooks, suites or generators. I ran read-only git and grep, the backlog CLI view, and `rule-lists.mjs resolve`. Lane branches were read with git show and git diff only.

## 1. Rules quoted first
- RR-0751, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3899. The operator answered "yes to both" to the question "1 lanes run the full station suite before their output review, not after".
- RR-0839, same file :4435: "There should be absolute clairty here.. a question shouldnt be asked and ruled if the protocol already covers it". Finding (:4438): the wording "the orchestrator runs the station suite" in backlog-lane.mjs:174 and in Spec 137 practice 4 "has no ruling behind it and differs from RR-0751. The lane runs the station."
- RR-0840, same file :4440. The operator: "There should be no confusion. Q1 yes". Ruled: "generated image files get an exempt row, so they are outside the review range".
- RR-0842, same file :4452. The operator: "Q2 yes". Ruled: "The fold tool's refusal R5 is narrowed in that form, on task-516 part (C)." The form put to him: "The fold is refused only when a lane is in review and one of these holds: 1. The fold changes a file that lane covers. 2. The fold changes one of the four settings that a lane's close compares with the board. 3. The lane's state cannot be read (refused, as today). There is no override flag, and the dry run refuses exactly what a live run refuses. The Spec 137 §7.4 sentence changes in the same commit. The push rule is untouched." The ruling is also on the card as a dated note.
- RR-0672, same file :3440: "1 yes as long as these dont circumvent the interntion of the rules".
- RR-0762, same file :3968. D2 is "wide", the push rule. D3 (b) is "No": no fold before the close.
- RR-0820, same file :4326: "frozen yes - lane merges yes". Practice 1 is corrected by task-515.
- Spec 137 Rule 10, 137_mcqueue.md:125: "A ruling enters a row as a verbatim dated note."
- Spec 137 7.1, :209: "about 80,000 characters of diff per part, two parts at most, no phases".
- Spec 137 7.4, :218. Today it refuses "a running lane (a RUNNING task whose branch is checked out in a worktree) between its review inputs and its close".
- Spec 08, 08_agents.md:500: "Every lock is proven in BOTH directions". At :528: "Red tests first, then the code, through the real hooks."
- Grounder Turnstone-Rule-P837 (GROUNDER-Turnstone.md:42-47). Five conditions bind part (C):
  1. The condition is a union of three tests.
  2. Fail closed on an unreadable lane.
  3. No override flag, and --dry-run refuses what a live run refuses.
  4. Edit the 7.4 sentence in the same change and name the rule intention kept (RR-0672).
  5. Keep the push rule wide.

## 2. What the code and text say today
- scripts/analysis/backlog-lane.mjs:174 is PRACTICE_4: "...: the orchestrator runs the station suite on the last work commit, and the lane makes its review inputs only after STATION PASS on that commit." It goes only into build and fix briefs, at :216.
- src/tests/backlog/backlog-lane.logic.test.ts:425 (case SO1, :422-431) pins "...: the orchestrator runs the station suite on the last work commit".
- docs/specs/00-architecture/137_mcqueue.md:154 is the 2026-12-02 dated note. It holds "Dated 2026-12-04 (task-498; RR-0751, verbatim "yes to both")" and "(4) the orchestrator runs the station suite on the last work commit, ... said in build and fix briefs." 7.2 (:212) says only "The station suite passes on the last work commit before the review inputs" and names no actor. It does not change.
- src/tests/backlog/backlog-brief.logic.test.ts:325 (SP3) pins the kept prior text "(4) the orchestrator runs the station suite" in the 2026-12-02 note.
- Task-515 is folded (ce4e644a9): backlog-lane.mjs:168, the L2 case (:397-413) and Spec 137 :154 hold its change and its dated note.
- scripts/analysis/rule-lists.json:261 is "exempt", 17 globs, read four ways:
  - the close compares it with the board's copy (check-lane-close.mjs:1059-1060);
  - coverageOf drops exempt paths from "expected" (:189);
  - --review-diff reads the board's copy (:1300-1304, :1324);
  - resolveTask files an entry under exempt only when no rule row matches it (rule-lists.mjs:360). List resolution is unchanged by exempt.
  - lens-input does not read exempt. Its material is the --review-diff output.
- validateTable refuses an exempt glob that matches no tracked path (rule-lists.mjs:237). The real table is validated in src/tests/backlog/rule-lists.logic.test.ts:1212.
- rule-lists-table.logic.test.ts:205-206 pins the count of non-record exempt globs at 15. Its test "every exempt glob ... names its proving check in $comment" uses OWN (:152) or CHECKS (:150).
- The rules page docs/reports/generated/rule-lists-by-kind.md renders neither exempt nor $comment (no match for "exempt", "proved by" or "package-lock").
- Task-512's generator, scripts/surfaces/brand-images.ts at wf2/mcapp512 7a6eee690, has `ASSETS = { icon: 'mobile/assets/icon.png', adaptive: 'mobile/assets/adaptive-icon.png', splash: 'mobile/assets/splash-lockup.png' }`. With --write it writes exactly these three files.
  - On the board, icon.png and adaptive-icon.png are tracked (512 modifies them). splash-lockup.png is new (A in 512's diff).
  - mobile/assets/splash-icon.png is on the board, but task-512 does not write it. Its appIcon.test.ts TEMPLATE comment names it as an Expo template file. The card's "splash-icon.png" is wrong: the third file is splash-lockup.png.
- scripts/analysis/backlog-fold.mjs:
  - R5 is at :199-203. Any live lane in "output review" or "grounded" refuses the fold (:202-203). Any liveLanes error refuses it (:201).
  - The fold's changed paths are `paths`, git diff mb..T, at :215, after R5.
  - merge-tree runs at :225.
  - generatedSet runs at :224. Its writers in gs.set run on every fold when their output is tracked (:304-311). The family runs when paths or conflicts hit it (:314).
  - pushCheck is at :141-156.
  - Imports from rule-lists.mjs are at :20.
- check-lane-close.mjs:
  - launchCommitOf (:172-174) runs `git` with no cwd (:60). From the fold it would read the caller's repository, not --board.
  - coveredBy (rule-lists.mjs:326) and filesEntries (:261) are exported pure functions.
- Line cites into the fold tool must keep their numbers:
  - backlog-fold.mjs:208-212 and :292, cited in backlog-lane.mjs:173 (MERGE_LINE);
  - Spec 137 :218;
  - backlog-brief.logic.test.ts:163 (SP4).
  - L3 (backlog-lane.logic.test.ts:415-420) reads `/A merge of a named board commit into a lane, whoever makes it,[^\n]*/` to the end of line :218. Nothing may be appended at the end of :218.

## 3. The change, three parts, each its own commit

### Part A: the lane runs the station (RR-0751, RR-0839)
(a) scripts/analysis/backlog-lane.mjs:174. Replace the whole string. Nothing else in the file changes.
New: `const PRACTICE_4 = 'Lane practice 4 (RR-0751, RR-0839; Spec 137 note 2026-12-02, dated 2026-12-04, corrected 2026-12-06): the lane runs the station suite on its last work commit (bash ~/Buildo-scratch/push-station/station.sh suite <lane worktree>) with the worktree clean (everything committed, saved reports included), and writes and commits nothing until the run ends (the station refuses a dirty worktree and fails a run whose worktree changed); the station allows one suite at a time, so a refusal for a held lock means wait and run it again, never run two at once; the lane makes its review inputs only after STATION PASS on that commit, read with station.sh status <lane worktree>; the orchestrator writes nothing into the lane worktree while the run is live.';`
Sources: station.sh:30 (a dirty worktree is refused at the start), :37 (SUITE.lock, one suite at a time), :46 (a run whose worktree changed fails), :23-28 (status). The clean-first and no-write clauses come from these lines and the memory note station-before-review.md, not from RR-0751; the card names the orchestrator no-write clause. In the background is dropped: the script runs in the foreground and how the lane waits is its own choice.

(b) Spec 137 :154. Prior text is kept byte for byte, task-515's appended note included. Append one dated note at the end of the same line, after one space. Insert no line.
Text: `Dated note 2026-12-06 (M-246, prior text kept; task-516 part A, lane mcfix516; operator, verbatim, RR-0751, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3899 "yes to both" to "lanes run the full station suite before their output review, not after", and RR-0839 (:4435) "There should be absolute clairty here.. a question shouldnt be asked and ruled if the protocol already covers it"): practice (4) now reads "the lane runs the station suite on its last work commit (bash ~/Buildo-scratch/push-station/station.sh suite <lane worktree>) with the worktree clean (everything committed, saved reports included), and writes and commits nothing until the run ends (the station refuses a dirty worktree and fails a run whose worktree changed); the station allows one suite at a time, so a refusal for a held lock means wait and run it again, never run two at once; the lane makes its review inputs only after STATION PASS on that commit, read with station.sh status <lane worktree>; the orchestrator writes nothing into the lane worktree while the run is live"; the earlier wording of practice (4) named the orchestrator as the runner and had no ruling behind it.`
The note holds no backticked src/ path (generate-system-map.mjs:90).

(c) Test, case SO1 (:422-431). Replace the :425 pin with:
`expect(e, ty).toContain('Lane practice 4 (RR-0751, RR-0839; Spec 137 note 2026-12-02, dated 2026-12-04, corrected 2026-12-06): the lane runs the station suite on its last work commit (bash ~/Buildo-scratch/push-station/station.sh suite <lane worktree>)');`
Add these further toContain pins on the brief: 'with the worktree clean (everything committed, saved reports included)', 'writes and commits nothing until the run ends', 'one suite at a time', 'never run two at once', 'only after STATION PASS on that commit', 'read with station.sh status <lane worktree>', 'the orchestrator writes nothing into the lane worktree while the run is live', and not.toContain('the orchestrator runs the station suite'). Keep :426 and the record-only negatives.
After the loop, add the spec checks, by the 2026-12-02 prefix as task-515's L2 does:
- the marker `(M-246, prior text kept; task-516 part A, lane mcfix516;` occurs exactly once;
- the note line (found by the 2026-12-02 prefix) still holds `(4) the orchestrator runs the station suite`;
- it holds `RR-0839`;
- it holds S4 whole: `the lane runs the station suite on its last work commit (bash ~/Buildo-scratch/push-station/station.sh suite <lane worktree>) with the worktree clean (everything committed, saved reports included), and writes and commits nothing until the run ends (the station refuses a dirty worktree and fails a run whose worktree changed); the station allows one suite at a time, so a refusal for a held lock means wait and run it again, never run two at once; the lane makes its review inputs only after STATION PASS on that commit, read with station.sh status <lane worktree>; the orchestrator writes nothing into the lane worktree while the run is live`;
- the whole spec holds the phrase `the orchestrator runs the station suite` exactly once (the kept prior text).

Dated-note cap: no test caps dated notes. I searched src/tests, scripts/hooks and .husky. The only cap is KT1 (backlog-brief.logic.test.ts:124-145): Spec 137 7.6 has 1 to 15 numbered lines, each at most 320 characters with a source path:line. Line 154 is 1,321 characters at head and 1,719 at task-515's tip. With this note it is about 2,500. No test fails on that, and :218 is already 2,904. The 7.6 hash does not move.

Acceptance #1 says "no line says the orchestrator runs it". Under prior-text-kept (Rule 4 and Rule 10; the card's own "prior text kept, one dated note"), the old clause stays inside :154 as superseded prior text. SP3 pins it, so it must stay. I read #1 as applying to the brief, the test pin and the words of the new note; the kept prior clause in :154 stays, as the card's own words in the same criterion (prior spec text is kept with one dated note) and Rule 10 (:125) require, and SP3 pins it. Stop 9 covers the other reading.

### Part C: R5 narrowed (RR-0842)
backlog-fold.mjs. Every line from :1 to :292 keeps its number, so :208-212 (R7) and :292 (the merge) stay true. The new logic goes in one exported function declared after main() and before the main guard.
- :20: same line, the import becomes `import { coveredBy, dirtyOutside, filesEntries, gitFreeEnv } from './rule-lists.mjs';`
- :71: same line. Each live lane also carries `cardFile`: `{ const cardFile = path.relative(board, t.file).split(path.sep).join('/'); lanes.push({ lane, task: t.id, label, branch, worktree, tip, cardFile, ...laneStage({ worktree, lane, task: t.id, cardFile }) }); }`. LV1 reads only lane, stage and branch, so it is unaffected.
- :199: the comment becomes `// R5 (RR-0842; Spec 137 7.4): a window lane blocks the fold only when the fold changes its covered paths or a close-check key, or its state cannot be read`.
- :200-202 are unchanged.
- :203 becomes `{ const w5 = windowRefusal({ board, head, T, win, showAt }); if (w5) return refuse(w5); }`
- Header comment lines :11-12 may be reworded on their own lines. No line is added.

windowRefusal({ board, head, T, win, showAt }) is read-only and returns a refusal line or null:
1. If `win` is empty, return null. This is unchanged behaviour.
2. The fold's touched set P, recomputed with gitIn(board):
   - mb = merge-base head T;
   - the paths of `git diff --name-only --no-renames mb T` (the same command as :215);
   - every output of generatedSet(show at head).set, because those writers run on every fold;
   - when the lane paths or the merge-tree conflicts hit a family writer (inSet, as :314 and :388 test): every family output, the landing sample, and every tracked file under each family dir at head and at T (ls-tree -r).
   - A failed git step returns `R5: cannot read the fold's changed paths (<git step>: <stderr first line>); the window cannot be proved untouched (fail closed)`.
3. The four keys, read only when P holds scripts/analysis/rule-lists.json:
   - mt = `git merge-tree --write-tree --name-only --no-messages head T`; its first line is the merged tree.
   - Compare JSON.stringify of base_ref, finished_statuses, protected_paths and exempt between showAt(head, table) and `git show <tree>:scripts/analysis/rule-lists.json`.
   - mt exits 1 on a content conflict and still writes a tree (backlog-fold.mjs:225-227). If mt.status is above 1, refuse `R5: cannot read the fold's changed paths (git merge-tree: <stderr first line>); the window cannot be proved untouched (fail closed)`. If mt.status is 1 and scripts/analysis/rule-lists.json is among the conflict names (the lines of mt.stdout after the first), refuse `R5: the fold conflicts in scripts/analysis/rule-lists.json while lane(s) are in the review-to-close window: <lane task stage; ...>; the four keys cannot be compared (resolve by hand in a merge commit of the same form; Spec 137 7.4)`. If a copy that is not in conflict cannot be read or parsed, refuse as unreadable, as before.
   - If any key differs: `R5: this fold changes <keys> of scripts/analysis/rule-lists.json while lane(s) are in the review-to-close window: <lane task stage; ...> (their close compares these keys with the board's, check-lane-close.mjs:1060; Spec 137 7.4; fold after their close)`.
4. For each window lane w, its covered paths:
   - L = the first line of `gitIn(board, 'log', 'refs/heads/wf2/board', '--first-parent', '--reverse', '--format=%H', '-S@lane-' + w.lane, '--', w.cardFile)`. This is the same command as launchCommitOf (check-lane-close.mjs:172-174), run in --board.
   - entries = filesEntries(card at L) ∪ filesEntries(card at w.tip) ∪ filesEntries(the card file on disk in w.worktree, when present) ∪ filesEntries(the card at head, showAt(head, w.cardFile)). The close counts the Files line of the range base and the current copy in the lane's tree (check-lane-close.mjs:1125; the review diff, :1321-1322); a lane that merges the board takes the board's copy as its current copy, so the board's copy is read too. Disk and head are added to fail closed.
   - Refuse `R5: cannot read the covered paths of lane <lane> <task> (<worktree>): <no launch commit | card unreadable at <sha> | card unreadable at head | no Files line>; the fold cannot be proved to leave its window untouched (fail closed)` when L is null, the card at head cannot be read, another read fails, or all four entry sets are null.
   - hits = P filtered by coveredBy(entries, p). Also count any backlog/tasks/ path in P whose text at head or at T holds `@lane-<w.lane>`; showAt returns null for a side where the path is absent, and an absent side counts as empty text (a path the fold adds is absent at head, a path it deletes is absent at T); when both sides are null the path cannot be read, and the refusal `R5: cannot read the covered paths of lane <lane> <task> (<worktree>): card unreadable at <path>; ...` is returned. That is the lane's own card: its board copy gives the close its type and assignee (check-lane-close.mjs:1085-1095), and the grounder's Q4 assumed, without a check, that a fold never touches it.
   - Refuse `R5: lane(s) in the review-to-close window whose covered paths this fold changes: <lane> <task> <stage> (<folder>): <up to 5 paths>[, ...] (Spec 137 7.4; fold after their close)`.
5. Order: the liveLanes errors (:201, text unchanged), then unreadable paths, then the four keys, then covered paths. One refusal per run.

No override flag: main's `known` set (:363) is unchanged. --dry-run calls the same planFold, so it refuses the same text. pushCheck (:141-156) and liveLanes' window definition (:95) are unchanged.

The coverage test is stricter than the close in two respects: exempt paths are not dropped, and every writer output counts whether or not this fold changes it (a window lane whose Files covers one is refused on every fold). RR-0842 says "a file that lane covers", and dropping them would make the test depend on the key it guards.

Spec 137 :218 (7.4) is edited in place, mid-line: the refusal list there was written by task-498 (58e2ef097), and task-509 (3d41d1bb6) added its merge sentence at the end of the line, which this edit leaves untouched. Nothing is appended at the end of the line.
Old: `a running lane (a RUNNING task whose branch is checked out in a worktree) between its review inputs and its close;`
New: `a running lane (a RUNNING task whose branch is checked out in a worktree) between its review inputs and its close whose covered paths the fold changes (its Files entries at its launch commit and at its tip, and its own card, against the paths the lane's diff changes and the outputs the fold's writers rewrite), any such lane when the fold changes base_ref, finished_statuses, protected_paths or exempt in scripts/analysis/rule-lists.json, which its close compares with the board's, and any lane whose stage or covered paths cannot be read (dated 2026-12-06, task-516 part C; operator, verbatim, RR-0842 "Q2 yes"; before it every fold waited for any lane in that window; the intention kept, RR-0672: no fold makes a lane in its window review again or its close refuse; no override flag, and --dry-run refuses the same);`
7.5 (:221) is unchanged.

### Part B: the brand images are exempt (RR-0840 Q1)
rule-lists.json:
- Append three literal globs to "exempt" (:261, same line): "mobile/assets/icon.png", "mobile/assets/adaptive-icon.png", "mobile/assets/splash-lockup.png". Not a directory glob: favicon.png and splash-icon.png are not generated by the script and stay in the review.
- Add three $comment lines after the rule-lists-by-kind.md line (:24), one per glob. No line cite into rule-lists.json exists, so the shift is safe.
- Form of each: `exempt mobile/assets/icon.png: proved by brand-images.logic.test.ts (g) (src/tests/surfaces/brand-images.logic.test.ts: the written file is decoded with node:zlib and held to the drawing's rules: 1024 RGB, paper corners, every non-paper pixel inside the clear space, not the task-313 file; with mobile/__tests__/appIcon.test.ts: size, colour type, not an Expo template file; this is the shape-only kind of exempt row, weaker than the rows proved by a rebuild: it is not a rebuild compared with the file and no hash is pinned, so a hand-made PNG of the right shape would pass; the image is rasterised on macOS by Chromium and the generator only reports whether its bytes repeat (scripts/surfaces/brand-images.ts:197-199); the SVG builders stay in the review with their tests (a) to (f)) (task-516, RR-0840 Q1, MORNING-DECISIONS.md:4440)`.
- The adaptive line says "1024 RGBA, alpha 0 outside the 626 px circle".
- The splash line says "600 RGBA, alpha 0 outside radius 288 px, imageWidth 200 in app.json".

Why the exemption matters in size: the review diff carries --text (rule-lists.mjs:39), so binary bytes count as text. The three images changed by task-512 sum to 151,613 bytes (adaptive-icon.png 33,961 to 15,982; icon.png 54,036 to 34,639; splash-lockup.png 0 to 12,995), against the 80,000 characters per part of Spec 137 7.1 (:209). The exact character count of the review diff was not measured (UNVERIFIED).

How the images stay guarded once outside the review:
- the decoded-pixel tests (g) at brand-images.logic.test.ts:125-161 (wf2/mcapp512);
- appIcon.test.ts (IHDR size and colour type, not a template, splash 600 RGBA);
- the generator source and its pure builder tests (a) to (f), which stay covered;
- app.json, which stays covered.

What is not proved: that the bytes are what the generator draws. A hand-made PNG of the right shape would pass. The comment lines say so in words and a test pins the words.

rule-lists-table.logic.test.ts:
- OWN (:152) gains the three globs, each mapped to `brand-images.logic.test.ts (g)`.
- The count at :206 moves 15 to 18. This is the only count pin, moved once, in this commit.
- The positive list (:158) gains the three paths.
- The negative list (:165) gains `mobile/assets/favicon.png`, `mobile/assets/splash-icon.png`, `scripts/surfaces/brand-images.ts` and `mobile/app.json`.
- Add one case, in the form of the :219 and :233 cases: "the named check of the brand images exists". It reads src/tests/surfaces/brand-images.logic.test.ts and requires `decodePng(ASSET('icon.png'))`, `decodePng(ASSET('adaptive-icon.png'))` and `decodePng(ASSET('splash-lockup.png'))`. A planted copy with one removed fails. The three comment lines must not match /byte.for.byte/i (the honesty check of :227-230) and must each match /shape-only kind/; a planted line without those words fails.

Precondition (no refusal only after task-512's fold): splash-lockup.png and brand-images.logic.test.ts exist on the board only after task-512 folds. Before that:
- the new named-check case fails at commit (ENOENT);
- validateTable fails in the station through rule-lists.logic.test.ts:1212 ("exempt glob mobile/assets/splash-lockup.png matches no tracked path").
- icon.png and adaptive-icon.png alone would not refuse.
So the lane is launched only after task-512 is folded (section 7).

The exempt key must reach the board before task-516's close. check-lane-close.mjs:1059-1060 refuses a close whose table differs from the board's in exempt. The remedy is the one in the tool's own text (:999): "land the row on the board under its ruling (a board commit, the form of b0338f0d2), then merge that named board commit into the lane (the form of 80ef23f5a)". The card's Files line names rule-lists.json at launch, so the lane's own table commit passes tableLaunchErrors (:973-1000).

## 4. Tests: red first, then green, per part (no session runs a test file; the pre-commit related run is the evidence)
Part A:
- Red: a test-only commit (SO1 plus the card) is refused. SO1 fails at the first new toContain. Keep docs/reports/lanes/<date>/mcfix516/red-A-SO1.out.
- Green: the commit with (a), (b) and (c). SO1, L2, L3 and SP3 pass. Keep green-A-SO1.out.

Part C, cases in backlog-fold.logic.test.ts. Each checks exit, stderr and unchanged(b, before), as F3 does:
- F3, first block, re-pinned. t2's card gets `Files: src/y.ts, src/x.ts`. t1 changes src/x.ts. Expect `R5: lane(s) in the review-to-close window whose covered paths this fold changes: t2 <task> output review (docs/reports/lanes/2026-12-04/t2): src/x.ts`. The three controls are kept.
- FO1, re-pinned. t2 covers src/x.ts, so R5 still reports before R6.
- FW1: t2 in the window with `Files: src/y.ts`, t1 changes src/x.ts. The fold succeeds, exit 0, with two parents. Afterwards `--push-check` exits 3 naming t2. The push rule is unchanged.
- FW2, one fresh board per key. t1 changes base_ref, then finished_statuses, then protected_paths, then exempt in the fixture rule-lists.json, with t2 in the window covering src/y.ts. Each is refused with the R5 four-key line naming that key. Control: t1 changes only `lists` in the table; it is not refused by R5.
- FW3: t2 covers docs/gen.md. t1 changes src/x.ts only. Refused, because the fixture writer scripts/gen.mjs rewrites docs/gen.md on every fold.
- FW4: t1's diff edits t2's card file. Refused, naming that card path.
- FW5, unreadable:
  - t2's branch deletes its card file in a commit (card unreadable at the tip). Refused `R5: cannot read the covered paths of lane t2`.
  - A listed worktree whose branch ref is deleted (the PK3 setup) gives the existing liveLanes R5 line on the fold.
  - FW5c: t1 changes the table and the head copy of scripts/analysis/rule-lists.json is invalid JSON; refused as unreadable.
  - FW5d: t1 and the board edit the same key line of the table so the merge conflicts; refused with the conflict line, not the parse line.
  - FW5e: windowRefusal called on its own with board set to an empty temporary folder and a non-empty window returns the line starting `R5: cannot read the fold's changed paths`.
- FW6: for the FW4 refusal, `--dry-run` and the live run both exit 3 with identical stderr. For FW1, `--dry-run` exits 0 and writes nothing.
- FW7: windowRefusal's launch commit for t2 equals `launchCommitOf` from check-lane-close.mjs, run by a child `node` process whose cwd is the fixture board.
- FW8: Spec 137 7.4 holds `RR-0842`, `whose covered paths the fold changes`, `base_ref, finished_statuses, protected_paths or exempt` and `cannot be read`.
- FW9: after t2's tip a board commit adds src/x.ts to the Files line of t2's card at the board head; t1 changes src/x.ts; refused naming t2.
- Red: these tests with the card, before the code, are refused. F3, FO1, FW1 to FW5, FW8 and FW9 fail, with FW5c to FW5e; F3 and FW1 do so because the blanket R5 refuses. Keep red-C-fold.out.
- Green: the commit with the tool, the test and the spec. Keep green-C-fold.out. LV1, PK1 to PK3, F9 and SP1, SP2, SP4 and L3 stay green.

Part B:
- Red: a test-only commit is refused. The count is expected 15 to be 18, the three positives fail, and OWN fails. Keep red-B-exempt.out.
- Green: the table plus the test. Keep green-B-exempt.out. rule-lists.logic.test.ts:1212 passes because all three files are tracked.

No test count moves in two commits. In the fold test file, F3 and FO1 are rewritten in place and FW1 to FW8 are new it() cases; nothing pins that file's count.

## 5. Census of other places (git grep at head, records excluded)
- Practice 4 occurs only at backlog-lane.mjs:166 (comment, unchanged) and :174, Spec 137 :154, and the tests at :413-422 and backlog-brief :325.
- Spec 08, CLAUDE.md, .claude templates and the rules page do not state who runs the station. CLAUDE.md:33 names only the pre-push suite.
- .cursor queue rows and backlog cards quote RR-0751 as records and do not change.
- The layout text (backlog-lane.mjs:191, "the orchestrator copies ... STATION.pass") is a copy made after a run, not the run itself, so it is unchanged.
- The four exempt readers are listed in section 2. check-lane-close.logic.test.ts:627 uses its own fixture table and is unaffected.
- Fold cites: none moves (section 3C).
- scripts/analysis/backlog-next.mjs:63 reads liveLanes and only label, task and stage of each lane; the added cardFile field does not change it. LV1 reads only lane, stage and branch; pushCheck (:141-156) reads lane, task, stage, tip and worktree.

## 6. Generated outputs
None moves in any part.
- The rules page renders no exempt and no $comment.
- The system map's 137 row reads number, title and status only.
- No generated document names backlog-fold.mjs.
- `page --check` runs at pre-commit (.husky/pre-commit:44). The fold's regeneration expects no change. A move is a stop.

## 7. Order of work and commits
Preconditions for launch, all three required:
- task-515 (ce4e644a9) and task-512 (a64946aa0) are folded on the board: both preconditions are met.
- Re-read every cite at the lane base.

0. Commit 0: none. The card has no MB or MF id.
1. Plan review in the lean set. Launch: `node scripts/analysis/backlog-lane.mjs --task task-516 --lane mcfix516`.
2. Part A: the red attempt, then work commit A. Subject `fix(137_mcqueue): practice 4 says the lane runs the station suite on its last work commit, as RR-0751 ruled`.
3. Part C: the red attempt, then work commit C. Subject `fix(137_mcqueue): the fold waits only for a window lane whose covered paths or close-check settings it changes (RR-0842)`.
4. Part B: the red attempt, then work commit B. Subject `fix(137_mcqueue): the generated brand images leave the lane review range, each with its named check (RR-0840 Q1)`.
5. The board copy of part B, by the orchestrator, only while no lane is between its review inputs and its close.
   - It is a board commit holding the two B hunks unchanged (rule-lists.json and rule-lists-table.logic.test.ts) and the task-516 card file with one dated line added to its Implementation Notes naming the commit, in the form of b0338f0d2 (whose diff holds the card file as well, because a commit that changes scripts/ or src/ carries its task file in the same diff, Spec 137 Rule 3), with the trailer `Task: task-516`; the lane takes the card line with the board merge. Stop at step 5 if the commit gate refuses any of it.
   - Every other live lane must then merge that named board commit before its own close (check-lane-close.mjs:1060 applies to every close).
   - The lane then makes the board merge itself (RR-0820): `git merge --no-ff --no-commit <that sha>`, then `git commit` with `Task: task-516` (the MERGE_LINE form). Before merging, `git diff --name-only <merge-base> <sha>` must touch no covered path of 516 other than those two files.
6. The lane runs `bash ~/Buildo-scratch/push-station/station.sh suite <worktree>` on its last commit, in the background. The lane makes its review inputs only after STATION PASS (RR-0751).
7. Output review in the lean set, then the separate grounder.
8. The two-commit close.
9. Fold with the board's existing tool. At fold time the board still has the blanket R5, so the fold waits for an empty window. The narrowed R5 applies from the fold after this one.

Every commit carries only the `Task: task-516` trailer. Bodies name rulings by RR number. No M-, LC-, R-XX, INV- or BOOT-1 token, so the note's "M-246" is never quoted. Each commit changes the spec or names an N-A line if check-spec-diff asks.

## 8. Stops
1. Stop if backlog-lane.mjs:174, Spec 137 :154 (with task-515's note) or :218 at the lane base differ from section 2.
2. Stop if any red does not show.
3. Stop if any test outside the named files turns red. No re-pin outside the Files line.
4. Stop if, after part C, `sed -n '208,212p;292p'` on backlog-fold.mjs no longer shows R7 and the --no-commit merge.
5. Stop if the end of :218 moves.
6. Stop if any generated output moves at commit or at the fold.
7. Stop at step 5 if any lane is in the review-to-close window, or if task-512 is not folded.
8. Stop if the commit gate asks for a McBylaws-Task or McFrontend-Task trailer, or if the Files-line check refuses a path.
9. Stop if the operator reads acceptance #1 as forbidding the kept prior clause at :154. That would need his ruling against Rule 10's prior-text-kept.
10. Add no flag, field or rule beyond sections 3A to 3C. In particular, do not change check-lane-close.mjs (protected).

## 9. Rule lists
`resolve --files "<Files line with the additions of section 11>" --type fix --letter 1` gives agents-s5-1to3, agents-s7-s11 (lane-tools), eng-all (lane-tools, specs-docs, tests), plan-protocol, inc-1 and ms-1. Exempt and unmatched are empty.

## 10. Size and fold order
- Estimated diff characters: A about 7,000 (the :154 line shown twice dominates). B about 8,000. C about 35,000 to 40,000 (tool about 8,000 to 10,000; tests about 20,000, 9 new cases at about 1,200 each plus F3 and FO1 re-pinned and context lines; the :218 line shown twice about 7,000; derived estimates, not rulings).
- Total about 45,000 to 55,000: one review part, under the 80,000 per part of Spec 137 7.1 (:209).
- Part B changes exempt, so it reaches the board at step 5 only with an empty window. That step, not the fold, is where the card's order condition binds.
- Part C lands before part B in the lane. A and C have no board gate and can be built at once. B is the only step that waits on task-512's fold and an empty window, so it goes last, right before the station run.
- At 516's own fold the board already holds the same exempt, so the fold changes no key.

## 11. Files line additions (plain paths)
- Part A: none. The three existing paths cover it.
- Part B: src/tests/backlog/rule-lists-table.logic.test.ts. rule-lists.json is already listed. No generated output.
- Part C: scripts/analysis/backlog-fold.mjs and src/tests/backlog/backlog-fold.logic.test.ts. The spec is already listed. No generated output.

## 12. For the operator: narrowing the fold window
1. Why R5 was built blanket, and why it was not narrowed before:
   - It came from the orchestrator's memory rule after a fast-forward fold moved launch commits (MORNING-DECISIONS.md :3586, item 34). There is no operator ruling of its own. RR-0716 moved it into task-498, and RR-0762 D1 approved that card.
   - Folds became merge commits, which leave launch commits alone (Spec 137 :218; check-lane-close.mjs:172-174 reads the first-parent chain). The blanket window stayed as a cheap fail-closed stand-in.
   - The fold had no covered-path test. The close's own reader is not usable from the fold, because its git runs in the caller's folder (check-lane-close.mjs:60).
   - Tooling was frozen (RR-0809; RR-0820 (2)).
   - It cost little until task-512's range reached about 406,000 characters in four parts (RR-0830).
   - The grounder recommended narrowing with five conditions, as "a real and narrow improvement" that only you could rule (GROUNDER-Turnstone.md:37).
2. What the narrowing gives up. Each harm a merge-commit fold can still do to a window lane, checked in the code:
   - Launch commit, range base and coverage: no harm (check-lane-close.mjs:172-174, :1062-1064, :183-190).
   - Lens templates and table rows: no harm. They are read at the range base (:1066-1077).
   - The four keys: harm (:1013-1015, :1060). It is refused by the narrowed test.
   - The board copy of the lane's own card: harm. A fold whose diff edits that card changes the type and assignee the close reads (:1085-1095). Nothing refuses this today except the blanket window. The grounder assumed a fold never touches it. I added it to the covered set.
   - The fold's writers rewrite generated files the lane diff never touched (backlog-fold.mjs:304-330). R5 runs before the merge (:199-203) and the writers run after it, so which outputs a fold will change cannot be known at R5 without running them; the test counts every writer output (the system map and the rules page on every fold, each rule list that has generated_by, and the report family outputs when the diff or a conflict hits the family), so it fails closed. A window lane whose Files line covers one of those outputs (for example docs/specs/00-architecture/ or docs/specs/, which cover the system map) is still refused on every fold until its close; for that lane the narrowing gives nothing. This is the fail-closed reading of RR-0842 item 1; counting only the outputs a fold actually changes would need a trial run of the writers, which no card names.
   - The STATION.pass sha and the origin tip: no harm (:590-600; station.sh:36).
   - Not covered by R5, and not covered today either:
     - A key change also makes every building lane's close refuse until it merges the board, because :1060 applies to every close. R5 guards only the window.
     - A hand board commit (like part B's step 5) is never seen by R5.
     - Waiting cards' lens inputs go stale (item 42), whatever the window holds.
   - The one thing truly given up: a window lane that later merges the board meets the new board on uncovered paths only. Those paths do not enter its review set, because coverageOf filters by its Files entries.
3. What it does not change: the push. pushCheck (backlog-fold.mjs:141-156) and station.sh:60 still refuse while any live lane holds unfolded build work (Spec 137 :221, RR-0762 D2). Every push still waits for task-512.
4. Today's folds against window lane mcapp512 (task-130 and task-515 folded today; task-503 has not folded and is checked before its fold). I compared each lane's `git diff --name-only <merge-base>..<branch>` with task-512's Files entries at launch 04abf9b2b and at tip 7a6eee690, with the four keys, and with task-512's card. Under narrowed R5 the folds of task-130 and task-515 would pass; the other refusals (R1 to R4, R6 to R9) still apply:
   - task-130 (5aadfca56: 3 paths, b2aa65e10: 2, 4f5bed7fb: 2, 78b60a0cc: 160): 0 covered, no rule-lists.json, task-512's card untouched. Pass.
   - task-503 (not folded; the branch diff against its merge-base b47ab56b1): 150 paths, 0 covered, none of the above. This is a pre-fold test, not a history check.
   - task-515 (ce4e644a9): 18 paths, 0 covered, none of the above. Pass.
   - The writer outputs (the Spec 132, 133 and 136 handbooks, the rules page, the system map, and the report family under src/tests/fixtures/surfaces/report, src/tests/fixtures/report-page and the landing sample) are not on task-512's Files line.
5. The brand-image exemption is the shape-only kind: the three images are proved by decoded-pixel checks (shape, colour type, clear space), not by a rebuild or a hash, because the generator needs macOS Chromium and its bytes are not pinned. RR-0840 Q1 asked only for an exempt row and no rule requires a rebuild; the row comment says so.

## 13. Round 1 folds (GROUNDER-PLAN.md CONFIRMED)
1. plan-error-paths#1. Section 3C step 4. Replaced "entries = filesEntries(card at L) ∪ filesEntries(card at w.tip) ∪ filesEntries(the card file on disk in w.worktree, when present). The close counts both the launch and the current lines (check-lane-close.mjs:1320-1321). Disk is added to fail closed." and "when L is null, a read fails, or all three entry sets are null". "card unreadable at head" was added to that refusal's list. FW9 was added in section 4, and the Red line "F3, FO1, FW1 to FW5 and FW8 fail" now reads "F3, FO1, FW1 to FW5, FW8 and FW9 fail".
2. integration#2. Section 12 item 2: replaced "- The fold's writers rewrite generated files the lane diff never touched (backlog-fold.mjs:304-330). The narrowed test counts them, so it fails closed." Section 3C: replaced "The coverage test is stricter than the close in one respect: exempt paths are not dropped."
3. integration#1. Section 2: replaced "src/tests/backlog/backlog-lane.logic.test.ts:417 (case SO1, :414-423)", "L3 (backlog-lane.logic.test.ts:407-412)" and "- Task-515 (lane mcfix515, tip 1f7cd8e54, card BUILT, fold owed) changes the same three files: backlog-lane.mjs:168, the L2 case (:397-405) and Spec 137 :154, where it appends its own note. Its merge-base is the board head." Section 3A(c): replaced "Test, case SO1 (:414-423). Replace the :417 pin with:" and "Keep :418". Section 7: replaced "- task-515 is folded. It changes backlog-lane.mjs:168, the L2 case and Spec 137 :154, and trap 4 forbids building on files a running lane changes." and "- task-512 is folded (part B, section 3)." The card Description sentence is given after the plan.
4. integration#3. Section 5: no v1 sentence replaced; the backlog-next.mjs:63 bullet was added.
5. regression#4. Section 3C: replaced "Spec 137 :218 (7.4) is edited in place, mid-line, as task-498 (58e2ef097) and task-509 (3d41d1bb6) edited it. Nothing is appended at the end of the line, and the MERGE_LINE sentence is untouched."
6. regression#1, regression#2, reality-check#4 and Point 6.
   - Section 3A(a): replaced the New string ("... the lane runs the station suite on its last work commit (bash ~/Buildo-scratch/push-station/station.sh suite <lane worktree>, in the background), and makes its review inputs only after STATION PASS on that commit; while that run is live the orchestrator writes nothing into the lane worktree (the station fails a run whose worktree changed) and reads station.sh status <lane worktree> for the result.';") and "Sources: station.sh:46 "worktree changed during the run"; station.sh:23-28 status. The no-write clause comes from the memory note station-before-review.md, not from RR-0751. The card names it, and the brief text says why."
   - Section 3A(b): replaced "practice (4) now reads "the lane runs the station suite on its last work commit, and makes its review inputs only after STATION PASS on that commit; while that run is live the orchestrator writes nothing into the lane worktree and reads station.sh status for the result"; the earlier wording "the orchestrator runs the station suite" had no ruling behind it."
   - Section 3A(c): replaced the :417 pin line `expect(e, ty).toContain('Lane practice 4 (RR-0751, RR-0839; Spec 137 note 2026-12-02, dated 2026-12-04, corrected 2026-12-06): the lane runs the station suite on its last work commit');` and "Add `toContain('the orchestrator writes nothing into the lane worktree')`, `toContain('station.sh status <lane worktree>')` and `not.toContain('the orchestrator runs the station suite')`." The four spec checks after the loop became five.
   - Section 3A Acceptance paragraph: replaced "I read #1 as applying to the brief and the test pin."
7. reality-check#1. Section 12 item 4: replaced "4. Today's three folds against window lane mcapp512.", "- mcengine130: 164 paths, 0 covered, no rule-lists.json, task-512's card untouched. Pass.", "- mcreport503: 150 paths, 0 covered, none of the above. Pass.", "- mcfix515: 18 paths, 0 covered, none of the above. Pass." and "Under narrowed R5 all three would pass".
8. reality-check#3. Section 3B: no v1 sentence replaced; the size line was added after the first bullet list.
9. plan-error-paths#2. Section 3C step 4: replaced "Also count any backlog/tasks/ path in P whose text at head or at T holds `@lane-<w.lane>`."
10. plan-error-paths#4 and plan-error-paths#5. Section 3C step 3: replaced "If either cannot be read or parsed (a conflicted table included), refuse as unreadable." Section 4: FW5c, FW5d and FW5e were added under FW5, and ", with FW5c to FW5e" was added to the Red line.
11. regression#3.
   - Section 3B $comment form: replaced "it is not a rebuild compared with the file: the image is rasterised on macOS by Chromium from the SVG builders of scripts/surfaces/brand-images.ts, which stay in the review with their tests (a) to (f), and no hash is pinned)".
   - Named-check case: replaced "The three comment lines must not match /byte.for.byte/i, the honesty check of :229-231."
   - Replaced "What is not proved: that the bytes are what the generator draws. A hand-made PNG of the right shape would pass. The comment line says so."
   - Section 12: item 5 was added.
12. reality-check#5. Section 10: replaced "C about 30,000 (tool about 8,000; tests about 15,000; the :218 line shown twice about 7,000)." and "Total about 45,000: one review part, under the 80,000 per part".
13. Point 7. Section 7 step 5: replaced "It is a board commit holding the two B hunks unchanged (rule-lists.json and rule-lists-table.logic.test.ts), in the form of b0338f0d2, with the trailer `Task: task-516`."

## Known traps
1: applies, sections 3B and 4 (the one count pin, 15 to 18 at rule-lists-table.logic.test.ts:206, moves in commit B only; the board copy carries the same hunk)
2: applies, section 6 (no generated output moves in any part; page --check and the fold's regeneration are a stop if one does)
3: applies, section 7 (commit bodies name rulings by RR number and carry no M-246 or other gated id)
4: applies, sections 2 and 7 (cites re-read at 9aed25e8c and ed50789be; task-515 changes three of these files, so launch waits for its fold)
5: not applicable, no page-table key is added or removed by a brief line, an exempt row and a fold refusal
6: not applicable, no new file is created under any chk3 component glob; red and green outputs go in the lane report dir
7: applies, sections 4 and 5 (SO1, F3, FO1 and the exempt count re-pinned; SP3, L2, L3, LV1, PK1-3, SP1, SP2, SP4 and rule-lists.logic :1212 survive)
8: applies, section 3C (R5 reads live lanes from disk and git at call time, keys from board HEAD and the merge-tree tree, entries from L, tip and disk)
9: not applicable, no golden or capture is carried over or rewritten by any of the three parts
10: applies, section 11 gives only the additions; the Files line stays written once in the Description
11: not applicable, no tool-written round record is part of this card's commits; each red and green output is written once
12: not applicable, no UI changes; the paths are scripts, a spec, a table and tests
13: applies, section 3C (the R5 refusal texts follow RR-0842's three conditions word for word)
14: not applicable, task-516 is a fresh card and no earlier fold carried items to it

Plan review round 1: 15 folded, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/reviews/task-516/GROUNDER-PLAN.md; triage docs/reports/reviews/task-516/TRIAGE-PLAN.md
plan-error-paths#1 MED folded filesEntries(the car
integration#1 MED folded src/tests/backlog/ba
integration#2 MED folded is still refused on
reality-check#1 MED folded Today's folds agains
reality-check#3 MED folded The exact character
regression#1 MED folded with the worktree cl
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-06 Operator ruling RR-0842, verbatim: "Q2 yes" (asked: narrow the fold rule so it refuses only when the fold touches what the lane in review covers, or changes one of the four close-check settings, or the lane cannot be read; no override flag; the dry run equals the live run; Spec 137 7.4 changed in the same commit; the push rule untouched). Part (C) is ruled and is built. ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md heading RR-0842.

2026-12-06 taken on the board at lane launch (lane mcfix516, worktree /Users/brettpreston_macmini/Buildo-wt-mcfix516, branch wf2/mcfix516), RR-0240

2026-12-06 part A (plan section 7 step 2): stop 1 re-read at the lane base 76d73f7be: backlog-lane.mjs:174, Spec 137 :154 (with task-515's note) and :218 match plan section 2. Red attempt: case SO1 re-pinned to the lane running the station, committed with the card only, before the code.

2026-12-06 part A landed in 840f5b6c1 (SO1 red in red-A-SO1.out: 1 failed of 132; green in green-A-SO1.out: 132 passed).

2026-12-06 part C (plan section 7 step 3): red attempt: F3 and FO1 re-pinned and FW1 to FW9 (with FW5c to FW5e) added in backlog-fold.logic.test.ts, committed with the card only, before the code.

2026-12-06 part C landed in 7a09b22d2 (red in red-C-fold.out: 18 failed of 49; green in green-C-fold.out: 49 passed). Deviation: 7a09b22d2 carries by mistake the message of the part A evidence commit (subject 'docs(137_mcqueue): task-516 green evidence for the work commit 840f5b6c1'), because the lane's commit read a stale COMMIT_EDITMSG; its diff is part C whole (backlog-fold.mjs, the fold test, Spec 137 7.4, red-C-fold.out, the card). The planned subject was 'fix(137_mcqueue): the fold waits only for a window lane whose covered paths or close-check settings it changes (RR-0842)'. No amend (standing rule); the orchestrator decides whether a revert and re-commit is wanted.

2026-12-06 part B (plan section 7 step 4): red attempt: the exempt count 15 to 18, the three positives, four negatives, OWN and the named-check case of the brand images, committed with the card only, before the table rows.

2026-12-06 part B landed in 39dda717f (red in red-B-exempt.out: 3 failed of 41; green in green-B-exempt.out: 41 passed). Stopped before plan section 7 step 5 (the board copy of part B is the orchestrator's).

2026-12-06 Board copy of part B (plan section 7 step 5; grounder Knot-Rule-P516 item 13): the two part B hunks of lane commit 39dda717f (scripts/analysis/rule-lists.json and src/tests/backlog/rule-lists-table.logic.test.ts), unchanged, land on the board in the commit that carries this line, so the close check reads the exempt rows from the board table (check-lane-close.mjs:1060); made while no lane was between its review inputs and its close; the lane takes this line with its merge of that board commit.

2026-12-06 STATION PASS on 4ff6d0eb6 (~/Buildo-scratch/push-station/pass/4ff6d0eb64893398594c46f6a80977f8abf4c440.pass), after the board merge 5994dc7ce of board commit 0805861e4. Output review round 1: the code-review lens on the whole range (check-lane-close.mjs --review-diff task-516: 7 files, 64,283 characters) in one part, context-r4.md; 5 findings (MED 2, LOW 3) in FINDINGS.md, untriaged; grounder owed.

2026-12-06 round 1 fixes (grounder Marten-Rule-O516): red attempt: FW10 (#3), FW11 (#2) and FW12 (#1) added, and the FW5e window typed (#5, type-only), committed with the card only, before the code.

2026-12-06 round 1 fixes, second red attempt: FW10 (#3) and FW12 (#1) and the #5 type only. The first red attempt (red-r1fix-fold-with-FW11.out) also held FW11 for #2; it went red for a reason no fix reaches (window: none, since a lane whose board card lacks its @lane assignee is not live), the grounder re-ruled #2 REJECTED as unreachable (FW4 pins the reachable case), and FW11 was removed.

2026-12-06 STATION PASS on 7155eb577 (~/Buildo-scratch/push-station/pass/7155eb5772c31cf8557d902773bce2412e0fed43.pass) after the round 1 fix ad2391878. Output review round 2: the code-review lens on the whole range (check-lane-close.mjs --review-diff task-516: 7 files, 67,044 characters) in one part, context-r6.md; 5 findings (LOW 3, NIT 2) in FINDINGS.md, untriaged; round 2 grounder owed.

2026-12-06 round 2 fix (grounder Vale-Rule-O516b, #3): red attempt: FW8 also requires 'on disk in its worktree and on the board head' in the Spec 137 7.4 line, committed with the card only, before the spec edit.

2026-12-06 extra output review pass (RR-0853, operator verbatim 'allow one extra review pass for this card only'): the code-review lens on the whole range at HEAD e7ff1935d (check-lane-close.mjs --review-diff task-516: 7 files, 67,137 bytes) in one part, context-r10.md; 4 findings (LOW 2, NIT 2) in FINDINGS.md, untriaged; grounder owed. The last work commit is 920fba64c; STATION PASS bb6d2cb23, records only since. The staged closing content of the refused close is kept in ~/Buildo-scratch/lanes-20261206/mcfix516/close-staged/.

2026-12-06 close: AC1 by backlog-lane.mjs PRACTICE_4 and SO1 (840f5b6c1), the Spec 137 :154 dated note citing RR-0751 and RR-0839 with the prior text kept (pinned by SO1 and SP3); AC2 by the three exempt rows citing RR-0840 in rule-lists.json (39dda717f, board copy 0805861e4 merged in 5994dc7ce), the review diff of this card leaving the images out; AC3 by RR-0842 on this card, R5 in backlog-fold.mjs (7a09b22d2, ad2391878) with FW1 to FW10 and FW12, no override flag, Spec 137 7.4 (7a09b22d2, 920fba64c); AC4 by the red and green outputs in the lane folder and STATION PASS bb6d2cb23. 7a09b22d2 is part C whole despite its evidence subject (the deviation line above stands; both grounders ruled it compliant). Not folded: the fold is the orchestrator's. The third output review pass was allowed by the operator for this card only (RR-0853); grounder Reed-Rule-O516c ruled its four findings wontfix.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Review round 1: 3 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261206/mcfix516/grounder-r1/GROUNDER.md (round 1 as ruled and re-issued by Marten-Rule-O516, committed in the lane folder at 31336554f); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261206/mcfix516/grounder-r1/TRIAGE.md (committed in the lane folder at 578a6f4bc)

Review round 2: 1 fixed, 0 task, 0 ruling, 4 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261206/mcfix516/grounder-r2/GROUNDER.md (round 2 as ruled and re-issued by Vale-Rule-O516b, committed in the lane folder at 8db7cbc6c); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261206/mcfix516/grounder-r2/TRIAGE.md (committed in the lane folder at bb6d2cb23)

Practice 4 now says the lane runs the station suite on its last work commit (840f5b6c1, RR-0751, RR-0839); the generated brand images are exempt from the review range (39dda717f, RR-0840 Q1); R5 of the fold waits only for a window lane whose covered paths or close-check keys the fold changes, or whose state cannot be read (7a09b22d2, which is part C whole despite its evidence subject; fixes ad2391878 and 920fba64c; RR-0842). Every commit through the real hooks; STATION PASS bb6d2cb23.

Review round 3: 0 fixed, 0 task, 0 ruling, 4 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-06/mcfix516/GROUNDER.md; triage docs/reports/lanes/2026-12-06/mcfix516/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
