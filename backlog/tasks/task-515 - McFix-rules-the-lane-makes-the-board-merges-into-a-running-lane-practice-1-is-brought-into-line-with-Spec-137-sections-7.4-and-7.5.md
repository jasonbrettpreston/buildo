---
id: TASK-515
title: >-
  McFix rules: the lane makes the board merges into a running lane; practice 1
  is brought into line with Spec 137 sections 7.4 and 7.5
status: BUILT
assignee:
  - '@lane-mcfix515'
created_date: '2026-12-06T00:20:00Z'
updated_date: '2026-12-06T16:20:00Z'
labels:
  - LANE-RECORDS
  - tooling
milestone: m-3
dependencies: []
references:
  - docs/reports/reviews/task-515/GROUNDER-PLAN.md
  - docs/reports/reviews/task-515/TRIAGE-PLAN.md
  - docs/reports/reviews/task-515/seat-integration-1.md
  - docs/reports/reviews/task-515/seat-reality-check-1.md
  - docs/reports/reviews/task-515/seat-regression-1.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-06/mcfix515/REPORT.md
  - docs/reports/lanes/2026-12-06/mcfix515/GROUNDER.md
  - docs/reports/lanes/2026-12-06/mcfix515/TRIAGE.md
priority: medium
type: fix
ordinal: 200210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Opened on the operator's rulings RR-0819 (verbatim 'Can we run the small code fix for this?  What remains is that two written lines disagree: practice 1 says the orchestrator merges (docs/specs/00-architecture/137_mcqueue.md:154), and sections 7.4 and 7.5 say the lane does (137_mcqueue.md:218, :221).') and RR-0820 (verbatim 'frozen yes - lane merges yes'), by the small-fix path he ruled in RR-0539 ('A small fix card through a lane: the three one-line changes, the full suite'), which task-471 and task-513 ran. Grounded by the separate grounder Wren-Rule-T509 on 2026-12-05: practice 1 (docs/specs/00-architecture/137_mcqueue.md:154 and the brief sentence at scripts/analysis/backlog-lane.mjs:168) ends 'the orchestrator sends rulings as text and makes the board merges into the lane', while 137_mcqueue.md:218 says 'A running lane merges another lane's fold' and :221 'every running lane merges the pushed tip'. The commit check built on task-509 (3d41d1bb6) already refuses a wrong merge message whoever makes the merge, so only the text is left.

What changes: (1) scripts/analysis/backlog-lane.mjs, the practice 1 sentence said in every generated brief: its last clause says the lane makes the board merges into its own worktree, of a board commit the orchestrator names. (2) docs/specs/00-architecture/137_mcqueue.md: one dated note, prior text kept, stating the same and citing RR-0820. (3) Any test that pins the sentence is brought to the new wording. Nothing else: no fold code, no hook, no other practice.

Order: this card folds only after task-512, task-130 and task-503 have launched, because Spec 137 is a whole-file review list (scripts/analysis/rule-lists.json:54) and its change would send their reviewed plans back for a new round.
Files: scripts/analysis/backlog-lane.mjs, docs/specs/00-architecture/137_mcqueue.md, src/tests/backlog/backlog-lane.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The practice 1 sentence in every generated brief says the lane makes the board merges, of a board commit the orchestrator names, and no other brief text changes
- [x] #2 Spec 137 carries one dated note with the same statement and RR-0820, prior text kept, and practice 1, section 7.4 and section 7.5 no longer disagree
- [x] #3 Red is shown before the change on the test that pins the sentence and green after it; the push station suite passes on the lane tip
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
Planner: planner seat for task-515 (Opus)
Plan id: PLAN-515-v2
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

Head read: wf2/board b47ab56b16987faf4cb5c5922d045f7e4aa88f55 (/Users/brettpreston_macmini/Buildo-wt-board). Read-only. I wrote no files and ran no tests, hooks or generators. I ran read-only git and grep, the backlog CLI view, and `rule-lists.mjs resolve`.

## 1. Rules quoted first
- RR-0820, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4327: "frozen yes - lane merges yes". Ruled (:4329): "the lane makes the board merges into a running lane (Spec 137 sections 7.4 and 7.5 stand; practice 1's last clause is corrected to agree)".
- RR-0819, same file :4321: "practice 1 says the orchestrator merges (docs/specs/00-architecture/137_mcqueue.md:154), and sections 7.4 and 7.5 say the lane does (137_mcqueue.md:218, :221)."
- RR-0821, same file :4332: "let's run it and get this right." Ruled (:4334): task-515 runs through the lean review set and folds after tasks 512, 130 and 503 have launched. At b47ab56b1 all three are RUNNING, with worktrees on wf2/mcapp512, wf2/mcengine130 and wf2/mcreport503, so that condition already holds.
- RR-0539, same file :2783: "A small fix card through a lane: the three one-line changes, the full suite". This is the small-fix path that task-471 and task-513 ran.
- Spec 137 7.4, 137_mcqueue.md:218: "A running lane merges another lane's fold before its own close only when that fold touches none of its covered paths ... it merges a named board commit, never the latest tip."
- Spec 137 7.5, 137_mcqueue.md:221: "After a push every running lane merges the pushed tip before its next station run".
- Spec 137 rule 10, 137_mcqueue.md:125: "A ruling enters a row as a verbatim dated note."
- Spec 124a, docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:992: "no change adds a tool, field or rule its card or ruling did not name".
- Spec 08, docs/specs/00-architecture/08_agents.md:500: "Every lock is proven in BOTH directions". :528: "Red tests first, then the code, through the real hooks."

## 2. What the text says today
- scripts/analysis/backlog-lane.mjs:168 is entry 1 of PRACTICE_LINES (:167). It goes into every brief through `extra` at :216. It ends: "...through the backlog CLI in its own worktree; the orchestrator sends rulings as text and makes the board merges into the lane.'"
- docs/specs/00-architecture/137_mcqueue.md:154 is the dated note of 2026-12-02. Its practice (1) ends: "the orchestrator sends rulings as text and makes the board merges into the lane;". Practices (2) to (4) follow on the same line. The next line is :155 (blank), then :156 "## 5. The weekly snapshot".
- src/tests/backlog/backlog-lane.logic.test.ts:399 (case L2, :397-405) pins only the head of the sentence: 'Lane practice 1 (RR-0679, RR-0683; Spec 137 note 2026-12-02): after launch only the lane writes its card file'. No test pins the last clause today.

## 3. The change (three files)
(a) scripts/analysis/backlog-lane.mjs:168. Only the end of the string changes. The head stays as it is, so :399 stays green.
Old: `the orchestrator sends rulings as text and makes the board merges into the lane.',`
New: `the orchestrator sends rulings as text; the lane makes the board merges into its own worktree, of a board commit the orchestrator names (RR-0820; Spec 137 7.4, 7.5).',`
Nothing else in the file changes: not the :166 comment, not the :172 comment (its cite 137_mcqueue.md:218 stays right because no line of Spec 137 moves), not practices 2 to 4, not MERGE_LINE.
No clause on who resolves a card-file conflict is added. Practice 1's first half (only the lane writes its card file) is kept word for word. RR-0820 (:4329) settles who makes the merge, not conflict handling, and a conflict clause is a rule neither the card nor a ruling names (124a:992). Reading (mine, not a ruling): the lane that makes the merge resolves a conflict in its merge commit. Pending, not built: a written conflict rule would be a new card on the operator's word (RR-0693).

(b) docs/specs/00-architecture/137_mcqueue.md. Line :154 is kept byte for byte (prior text kept). Append the note at the end of line :154, on the same line after one space; insert no line, so no later line of the spec moves (7.4 stays at :218, 7.5 at :221, "## 5." at :156, the file at 238 lines) and the spec diff is one changed line. The 2026-12-04 practice 4 addition took this form ("Dated 2026-12-04 (task-498; RR-0751" is inside :154), and it keeps Rule 4 (:103) and Rule 10 (:125): a verbatim dated note on its row, prior text kept. A new line would stale line cites: check-lane-close.mjs reads a cited line from the lane's own tree (:62, :473-480), at close (:747) and in --outcomes (:1252), so a lane that merges the fold after writing a GROUNDER.md that cites a Spec 137 line after :154 would fail. Use the date of the work commit; 2026-12-06 if it is built today.
New text, appended to :154 after one space: `Dated note 2026-12-06 (M-246, prior text kept; task-515, lane mcfix515; operator, verbatim, RR-0820, `~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4327` "frozen yes - lane merges yes"): practice 1's last clause now reads "the orchestrator sends rulings as text; the lane makes the board merges into its own worktree, of a board commit the orchestrator names", as sections 7.4 and 7.5 say.`
The new note holds no backticked src/ path: scripts/generate-system-map.mjs:90 scans a spec with no Target Files section for backticked src/ paths, and Spec 137 has none.
Sections 7.4, 7.5 and 7.6 do not change, and no line of Spec 137 other than :154 changes, so the Known traps hash dd765dcdab10 does not move.

(c) src/tests/backlog/backlog-lane.logic.test.ts, case L2 (:397-405). Add assertions to the existing case; add no new it().
Inside the for loop, after :399:
`expect(e).toContain('the orchestrator sends rulings as text; the lane makes the board merges into its own worktree, of a board commit the orchestrator names');`
`expect(e).not.toContain('makes the board merges into the lane');`
After the loop (fs, path and ROOT are already used by L3 in this file):
The first after-loop assertion counts the marker: the whole spec holds exactly one occurrence of the marker (M-246, prior text kept; task-515, lane mcfix515; and a missing note fails there as expected 0 to be 1. The test finds the note by the 2026-12-02 prefix that SP3 uses, not by task-515, and pins the kept old clause (prior text kept).
`const specText = fs.readFileSync(path.join(ROOT, 'docs/specs/00-architecture/137_mcqueue.md'), 'utf8');`
`expect(specText.split('(M-246, prior text kept; task-515, lane mcfix515;').length - 1).toBe(1);`
`const note = specText.split('\n').find((l) => l.startsWith('Dated note 2026-12-02 (M-246, prior text kept; task-483 item 5a')) ?? '';`
`expect(note).toContain('the orchestrator sends rulings as text and makes the board merges into the lane;');`
`expect(note).toContain('RR-0820');`
`expect(note).toContain('the lane makes the board merges into its own worktree, of a board commit the orchestrator names');`

## 4. Tests: red first, then green
- Red: stage only the test change, with the task file, and commit through the real hooks. The pre-commit related run fails L2 at the first new toContain with: AssertionError: expected '<brief text>' to contain 'the orchestrator sends rulings as text; the lane makes the board merges into its own worktree, of a board commit the orchestrator names'. The summary is "× ... L2: every brief, build or record-only, holds lane practice lines 1 to 3; ..." and "Tests 1 failed". The commit is refused. Keep that output as docs/reports/lanes/<date>/mcfix515/red-L2.out, in the form task-509 used for red-C2.out. Do not run the test file or the suite from the session (lane-guard B6).
- Green: make edits (a) and (b), then commit all three files with the task file. The related run passes L2: all six new assertions pass, along with :399 to :403. Keep the output as green-L2.out.
- Survive both ways:
  - backlog-lane L3 reads the 7.4 merge sentence, and 7.4 does not change.
- backlog-brief.logic.test.ts SP3 (:325) finds the line that starts 'Dated note 2026-12-02 (M-246, prior text kept; task-483 item 5a' and checks it holds '(4) the orchestrator runs the station suite'. That line is kept. It gains the note at its end and SP3 still passes.
  - backlog-brief KT1 (:138) caps the 7.6 lines, and 7.6 does not change.
- No test count and no exact-list pin moves.

## 5. Every other place that states or pins the sentence (git grep at b47ab56b1)
- scripts/analysis/backlog-lane.mjs:168: changes (section 3a).
- docs/specs/00-architecture/137_mcqueue.md:154: kept as prior text; the dated note is appended at the end of the same line (section 3b).
- src/tests/backlog/backlog-lane.logic.test.ts:399: unchanged, because it pins only the head of the sentence, which is kept. L2 gains the new assertions.
- backlog/tasks/task-483, task-491 and task-509 quote the old clause, and task-492 (line 514) and task-494 (line 464) also state the old rule in their standing lane rules. They are BUILT records of earlier cards, outside the Files line, and do not change.
- Records under docs/reports quote the old clause and do not change:
  - lane records: docs/reports/lanes/2026-12-02/mctool483/in-out-code-review-p1.txt; 2026-12-04/mctool498/red-C1.out and in-out-code-review-p1.txt; 2026-12-03/mctool493/red-A1.out, red-A1-R3-draft.out, red-A2.out and red-A4.out;
  - review records: docs/reports/reviews/task-483, task-491 and task-509 (context-rN.md, in-plan-*.txt, FINDINGS-PLAN.md, GROUNDER-PLAN.md, seat-regression-1.md).
  These are dated evidence (lane brief snapshots and review inputs), never rewritten.
- The briefs already made for the running lanes 512, 130 and 503 keep the old line until they are relaunched. Sections 7.4 and 7.5 and this note govern. Nothing is regenerated for them.
- docs/reports/generated/rule-lists-by-kind.md: does not change. It holds no queue-137 row, because no row of rule-lists.json attaches queue-137 (its only entry is the definition at :54), and the page has no characters column.
- scripts/analysis/rule-lists.json: does not change. It names the spec, not the sentence.
- No other script, src/tests file, .cursor file, CLAUDE.md or docs/specs file states who makes the board merges. backlog-fold.mjs:207 says "merge the board into the lane first" without naming who does it, and it does not change.

## 6. Generated outputs
None moves. The fold regenerates the rule lists, the rule-lists page and 00_system_map.md, and expects no change:
- the 137 row of the system map (:22) reads the spec's number, title and status, none of which change;
- the rule-lists page does not list queue-137.
If the fold's --check shows any of them moving, stop (section 8).

## 7. Order of work
0. Commit 0: none. The card names no MF, MB or .cursor queue row; the fold prints any queue row owed and the orchestrator writes it (7.4).
1. Record this plan with the backlog CLI. The plan gets a review in the lean set (RR-0821). Launch: `node scripts/analysis/backlog-lane.mjs --task task-515 --lane mcfix515`.
2. Red (section 4): run the test-only commit attempt; it is refused; keep red-L2.out.
3. Work commit: the three files, the task file (red and green evidence on the card through the backlog CLI), and red-L2.out and green-L2.out under docs/reports/lanes/. Through the real hooks.
 - Subject: `fix(137_mcqueue): practice 1 says the lane makes the board merges into its own worktree, as sections 7.4 and 7.5 do`.
 - Trailer: `Task: task-515` only, as on 3d41d1bb6.
 - The body names the rulings in words or by RR number only. It carries no M-, LC-, R-XX, INV- or BOOT-1 token, so it does not quote the note's "M-246".
 - `git diff --stat` shows 3 work files and the task file.
 - Spec-diff: the spec changes in this commit, so no N-A line is owed.
4. The orchestrator runs the station suite on the work commit: `bash ~/Buildo-scratch/push-station/station.sh suite <lane worktree>`. The lane makes its review inputs only after STATION PASS on that commit (practice 4).
5. Output review: the lean set, one code-review lens on the whole diff, unsplit. Then the separate output grounder and TRIAGE.md if GROUNDER.md holds a CONFIRMED or CONFLICT id.
6. Close: the two-commit close. The closing commit carries only the lane report dir and records; the task goes to BUILT.
7. Fold onto wf2/board with `node scripts/analysis/backlog-fold.mjs --lane mcfix515`, which holds because 512, 130 and 503 have launched. The running lanes merge the fold only per 7.4, as a named board commit; 137_mcqueue.md is on none of their Files lines.
8. Station suite on the board tip: acceptance criterion 3.

## 8. Stops
- Stop if line :168 or :154 at the lane base differs from the text quoted in section 2.
- Stop if red does not show: if L2 passes before edit (a), the test is wrong.
- Stop if, after the change, any test other than L2 fails in the related run or the station. No re-pin outside the three files.
- Stop if the commit gate asks for a McBylaws-Task or McFrontend-Task trailer, or if the Files-line check refuses a path.
- Stop if the fold's regeneration moves any generated output.
- Stop if the spec diff changes more than line :154.
- Do not touch sections 7.4, 7.5 or 7.6, practices 2 to 4, MERGE_LINE, fold code or hooks. Add no tool, field or rule.

## 9. Rule lists
`resolve --files "<the Files line>" --type fix --letter 1` (m-3 is "[1]") gives: agents-s5-1to3, agents-s7-s11 (lane-tools row), eng-all (lane-tools, specs-docs, tests), plan-protocol, inc-1 and ms-1. exempt and unmatched are empty. queue-137 is not attached.

## Known traps
1: not applicable, no test is added or removed; six assertions join the existing L2 case so no count moves in any commit
2: applies, sections 5 and 6 (no generated output moves; the fold's regeneration is a stop if it does)
3: applies, section 7 step 3 (the commit body names rulings by RR number or in words and carries no M-246 or other gated id)
4: applies, sections 1 to 3 (every cite re-read at b47ab56b1; lanes 512, 130 and 503 change none of the three files, their merge-base diffs are empty)
5: not applicable, no page-table key is added or removed by a sentence change in a brief and a spec note
6: not applicable, no new file under any chk3 component glob; the red and green outputs go in the lane report dir
7: applies, sections 4 and 5 (grep census: only L2 pins the sentence; SP3, L3 and KT1 survive both ways)
8: not applicable, no flag is added; the sentence is a constant string in PRACTICE_LINES read by no data source
9: not applicable, no golden or capture is touched by a text change in a brief line and a spec note
10: applies, the Files line stays in the Description only and this plan does not repeat it
11: not applicable, no tool-written round record is part of this one-commit text fix; red and green outputs are written once each
12: not applicable, no UI changes; the three paths are a script, a spec and a test
13: not applicable, no no-value or placeholder copy is written or changed by this fix
14: not applicable, task-515 is a fresh card and no earlier fold carried items to it

Plan review round 1: 9 folded, 0 task, 0 ruling, 0 wontfix, 3 pile; grounder docs/reports/reviews/task-515/GROUNDER-PLAN.md; triage docs/reports/reviews/task-515/TRIAGE-PLAN.md
integration#1 MED folded insert no line, so n
regression#2 MED folded task-492 (line 514)
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-06 taken on the board at lane launch (lane mcfix515, worktree /Users/brettpreston_macmini/Buildo-wt-mcfix515, branch wf2/mcfix515), RR-0240

2026-12-06 lane mcfix515 session 1: red first (plan section 4): L2 gains the six assertions of plan section 3(c); the test-only commit attempt with the task file is kept as docs/reports/lanes/2026-12-06/mcfix515/red-L2.out.

2026-12-06 red shown: the test-only attempt was refused by the pre-commit related run, L2 failing at the first new toContain (Tests 1 failed | 131 passed); evidence docs/reports/lanes/2026-12-06/mcfix515/red-L2.out. Work commit: edits (a) backlog-lane.mjs:168 end of the practice 1 string and (b) the dated note appended to 137_mcqueue.md:154 after one space (one changed line, file stays 238 lines), with the six L2 assertions (c). Green is this commit's hook output, kept as docs/reports/lanes/2026-12-06/mcfix515/green-L2.out; it cannot be inside the commit that produces it, so it lands with the lane's next records commit (deviation from plan section 7 step 3 wording, as task-509 carried green-C2.out in its next commit).

2026-12-06 green: work commit ffdb6ec27 landed through the real hooks, pre-commit related run Tests 132 passed (132), GATE OK, POLICY CHECKS OK; evidence docs/reports/lanes/2026-12-06/mcfix515/green-L2.out, committed after the work commit because the station refused an unclean worktree (remedy: commit first).

2026-12-06 stage 1 handback. One deviation from plan section 7 step 3: green-L2.out (the hook output of the work commit ffdb6ec27) landed in the next commit d7328696f, not in the work commit, following the task-509 precedent 7976f4a26 (green-C2.out in its next commit). Station: STATION PASS d7328696f. Two UNVERIFIED assumptions: (1) the station leaves the untracked mobile/node_modules link out of its clean-worktree count (its refusal counted 1 entry of 2 untracked, and the second run passed with the link present); (2) a STATION PASS on d7328696f meets practice 4 for the last work commit ffdb6ec27, since d7328696f adds only green-L2.out and a card note. Also UNVERIFIED by a run: the brief generator outside the repo has no length cap on a practice line (read, not run).

2026-12-06 close: AC1 by backlog-lane.mjs:168 and L2 :400-401 (ffdb6ec27); AC2 by the dated note on 137_mcqueue.md:154, prior text kept, pinned by L2 :407-412; AC3 by red-L2.out (refused, 1 failed) and green-L2.out (132 passed), STATION PASS d7328696f. UNVERIFIED (grounder Dunlin-Rule-O515): the test that caps dated notes was not found by grep; the 2026-12-06 note adds about 520 characters to line 154; the station pass on d7328696f covers that test if it is in the suite.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Practice 1 of every generated brief now says the lane makes the board merges into its own worktree, of a board commit the orchestrator names (RR-0820), matching Spec 137 sections 7.4 and 7.5; Spec 137 line 154 carries the dated note 2026-12-06, prior text kept. Work commit ffdb6ec27 through the real hooks (related run 132 passed, GATE OK, POLICY CHECKS OK); green evidence d7328696f; STATION PASS d7328696f; review inputs c0cdd5130.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 3 pile; grounder docs/reports/lanes/2026-12-06/mcfix515/GROUNDER.md; triage docs/reports/lanes/2026-12-06/mcfix515/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
