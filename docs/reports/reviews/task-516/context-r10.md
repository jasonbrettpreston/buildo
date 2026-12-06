# Review context for task-516 (no plan id) written 2026-12-06 by backlog-brief.mjs (round 10)

## Task
task-516 McFix rules: the lane runs the station (practice 4 as RR-0751 ruled); generated images are outside the review range; the fold window narrowed only on the operator's yes
status: BUILT · milestone: m-3 · assignee: @lane-mcfix516 · labels: LANE-RECORDS, tooling

## Description
Opened on the operator's rulings RR-0839 (verbatim 'There should be absolute clairty here.. a question shouldnt be asked and ruled if the protocol already covers it') and RR-0840 (verbatim 'how do we correct this? ... There should be no confusion.  Q1 yes Q2 Why haven't we narrowed the fold rule before and what are the implications - did the grounder recommend this as well. How will this be narrowed?'), ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md headings RR-0839 and RR-0840. Background and the grounded recommendation: ~/Buildo-scratch/lanes-20261206/process-rr0837/ (REGRESSION-Sanderling.md, RECOMMENDATION-draft1.md, GROUNDER-Turnstone.md).

What changes, three parts:
(A) Lane practice 4 says who runs the station, as the operator ruled. RR-0751 (2026-12-04, MORNING-DECISIONS.md:3898) ruled yes to 'lanes run the full station suite before their output review, not after'. task-498 wrote it as 'the orchestrator runs the station suite on the last work commit' (scripts/analysis/backlog-lane.mjs:174, PRACTICE_4; pinned at src/tests/backlog/backlog-lane.logic.test.ts:425; the dated practice 4 sentence in docs/specs/00-architecture/137_mcqueue.md). Correct the sentence in the brief, the Spec 137 dated sentence (prior text kept, one dated note) and the test pin so all three say the lane runs the station suite on its last work commit and makes its review inputs only after STATION PASS on that commit; the orchestrator writes nothing into a lane worktree while its run is live and reads station.sh status.
(B) Generated image files are outside the review range (RR-0840 Q1 yes). The review tool's own refusal names the remedy: 'a generated file may get an exempt row by the operator's ruling'. Add the exempt row(s) in scripts/analysis/rule-lists.json for the brand images the generator script writes (mobile/assets/icon.png, adaptive-icon.png, splash-lockup.png (corrected 2026-12-06 from splash-icon.png by PLAN-516-v1 section 2: the generator scripts/surfaces/brand-images.ts writes these three and does not write splash-icon.png); the planner confirms the exact list and the generator from task-512's files and says how the images stay guarded, e.g. the decoded-pixel tests), and whatever the table's own tests and generated page require.
(C) PENDING THE OPERATOR, not ruled (RR-0840: Q2 is asked, not answered): the fold tool's refusal R5 narrowed from 'any lane in the review-to-close window' to: a lane in the window whose covered paths the fold touches, OR a fold that changes any of the four close-check keys of scripts/analysis/rule-lists.json (base_ref, finished_statuses, protected_paths, exempt), OR a lane whose state cannot be read (fail closed, as today); no override flag; --dry-run refuses exactly what a live run refuses; the Spec 137 7.4 sentence edited in the same change, naming the rule intention kept (RR-0672); the push rule (7.5, --push-check) unchanged. The planner plans (C) as its own commit so it can be dropped whole, and states plainly why R5 was built blanket, what the narrowing gives up, and every harm a merge-commit fold can do to a lane in its window (grounder Turnstone-Rule-P837 Q4 is the starting list). (C) is built only if the operator rules yes before the launch; otherwise the card is planned and built as (A) and (B).

Order: part (B) changes the exempt key, one of the four keys a lane's close compares with the board's (scripts/hooks/check-lane-close.mjs:1013-1015, :1060), and Spec 137 is a whole-file review list, so this card folds only when no lane is between its review and its close.
Files: scripts/analysis/backlog-lane.mjs, docs/specs/00-architecture/137_mcqueue.md, src/tests/backlog/backlog-lane.logic.test.ts, scripts/analysis/rule-lists.json, src/tests/backlog/rule-lists-table.logic.test.ts, scripts/analysis/backlog-fold.mjs, src/tests/backlog/backlog-fold.logic.test.ts

## Acceptance criteria
- #1 Lane practice 4 in every build and fix brief, the Spec 137 dated sentence and the test pin all say the lane runs the station suite on its last work commit and makes its review inputs only after STATION PASS; no line says the orchestrator runs it; prior spec text is kept with one dated note citing RR-0751 and RR-0839
- #2 The generated brand images are exempt from the review range by a row in scripts/analysis/rule-lists.json citing RR-0840, and the check-lane-close review diff of a card that changes them no longer counts them
- #3 Part (C) is built only if the card carries the operator's verbatim yes; if built, R5 refuses a fold only for a window lane whose covered paths the fold touches, a change to the four close-check keys, or an unreadable lane, with no override flag, and Spec 137 7.4 says the same
- #4 Red is shown before each change on the test that pins it and green after it; the push station suite passes on the lane tip

## Implementation Plan
Planner: planner seat for task-516 (Opus), lane mcfix516
Plan id: PLAN-516-v2
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

Head read: wf2/board 9aed25e8c0a4c68ce63d1a7f02c6c2c91c167f72, as the brief states. The board moved to ed50789be while I read; that commit adds only the task-516 card (54 lines), so every code and spec cite below holds at both heads. This was read-only. I wrote no files and ran no tests, hooks, suites or generators. I ran read-only git and grep, the backlog CLI view, and `rule-lists.mjs resolve`. Lane branches were read with git show and git diff only.

#### 1. Rules quoted first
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

#### 2. What the code and text say today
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

#### 3. The change, three parts, each its own commit

#### Part A: the lane runs the station (RR-0751, RR-0839)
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

#### Part C: R5 narrowed (RR-0842)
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

#### Part B: the brand images are exempt (RR-0840 Q1)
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

#### 4. Tests: red first, then green, per part (no session runs a test file; the pre-commit related run is the evidence)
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

#### 5. Census of other places (git grep at head, records excluded)
- Practice 4 occurs only at backlog-lane.mjs:166 (comment, unchanged) and :174, Spec 137 :154, and the tests at :413-422 and backlog-brief :325.
- Spec 08, CLAUDE.md, .claude templates and the rules page do not state who runs the station. CLAUDE.md:33 names only the pre-push suite.
- .cursor queue rows and backlog cards quote RR-0751 as records and do not change.
- The layout text (backlog-lane.mjs:191, "the orchestrator copies ... STATION.pass") is a copy made after a run, not the run itself, so it is unchanged.
- The four exempt readers are listed in section 2. check-lane-close.logic.test.ts:627 uses its own fixture table and is unaffected.
- Fold cites: none moves (section 3C).
- scripts/analysis/backlog-next.mjs:63 reads liveLanes and only label, task and stage of each lane; the added cardFile field does not change it. LV1 reads only lane, stage and branch; pushCheck (:141-156) reads lane, task, stage, tip and worktree.

#### 6. Generated outputs
None moves in any part.
- The rules page renders no exempt and no $comment.
- The system map's 137 row reads number, title and status only.
- No generated document names backlog-fold.mjs.
- `page --check` runs at pre-commit (.husky/pre-commit:44). The fold's regeneration expects no change. A move is a stop.

#### 7. Order of work and commits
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

#### 8. Stops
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

#### 9. Rule lists
`resolve --files "<Files line with the additions of section 11>" --type fix --letter 1` gives agents-s5-1to3, agents-s7-s11 (lane-tools), eng-all (lane-tools, specs-docs, tests), plan-protocol, inc-1 and ms-1. Exempt and unmatched are empty.

#### 10. Size and fold order
- Estimated diff characters: A about 7,000 (the :154 line shown twice dominates). B about 8,000. C about 35,000 to 40,000 (tool about 8,000 to 10,000; tests about 20,000, 9 new cases at about 1,200 each plus F3 and FO1 re-pinned and context lines; the :218 line shown twice about 7,000; derived estimates, not rulings).
- Total about 45,000 to 55,000: one review part, under the 80,000 per part of Spec 137 7.1 (:209).
- Part B changes exempt, so it reaches the board at step 5 only with an empty window. That step, not the fold, is where the card's order condition binds.
- Part C lands before part B in the lane. A and C have no board gate and can be built at once. B is the only step that waits on task-512's fold and an empty window, so it goes last, right before the station run.
- At 516's own fold the board already holds the same exempt, so the fold changes no key.

#### 11. Files line additions (plain paths)
- Part A: none. The three existing paths cover it.
- Part B: src/tests/backlog/rule-lists-table.logic.test.ts. rule-lists.json is already listed. No generated output.
- Part C: scripts/analysis/backlog-fold.mjs and src/tests/backlog/backlog-fold.logic.test.ts. The spec is already listed. No generated output.

#### 12. For the operator: narrowing the fold window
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

#### 13. Round 1 folds (GROUNDER-PLAN.md CONFIRMED)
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

#### Known traps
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

## Implementation Notes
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

2026-12-06 close: AC1 by backlog-lane.mjs PRACTICE_4 and SO1 (840f5b6c1), the Spec 137 :154 dated note citing RR-0751 and RR-0839 with the prior text kept (pinned by SO1 and SP3); AC2 by the three exempt rows citing RR-0840 in rule-lists.json (39dda717f, board copy 0805861e4 merged in 5994dc7ce), the review diff of this card leaving the images out; AC3 by RR-0842 on this card, R5 in backlog-fold.mjs (7a09b22d2, ad2391878) with FW1 to FW10 and FW12, no override flag, Spec 137 7.4 (7a09b22d2, 920fba64c); AC4 by the red and green outputs in the lane folder and STATION PASS bb6d2cb23. 7a09b22d2 is part C whole despite its evidence subject (the deviation line above stands; both grounders ruled it compliant). Not folded: the fold is the orchestrator's.

## References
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
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md
- docs/reports/lanes/2026-12-06/mcfix516/REPORT.md
- docs/reports/lanes/2026-12-06/mcfix516/GROUNDER.md
- docs/reports/lanes/2026-12-06/mcfix516/TRIAGE.md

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
- RR-0743 Migration 338: the measured seven-row write is enough for the storage-sizing line
- RR-0746 task-489 major street row shows the stored value; task-495 roof pairing stays in tests
- RR-0749 task-501 builds the measure first; the child process and its plan review findings go to task-505
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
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
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)

## Prior reviews and lane reports
### task-516 (this task)
- docs/reports/reviews/task-516/FINDINGS-PLAN.md
- docs/reports/reviews/task-516/FOLD-CHECK.md
- docs/reports/reviews/task-516/GROUNDER-PLAN.md
- docs/reports/reviews/task-516/TRIAGE-PLAN.md
- docs/reports/reviews/task-516/seat-integration-1.md
- docs/reports/reviews/task-516/seat-reality-check-1.md
- docs/reports/reviews/task-516/seat-regression-1.md
- docs/reports/lanes/2026-12-06/mcfix516/REPORT.md (lane report naming task-516)

## Dependencies
- (none)
