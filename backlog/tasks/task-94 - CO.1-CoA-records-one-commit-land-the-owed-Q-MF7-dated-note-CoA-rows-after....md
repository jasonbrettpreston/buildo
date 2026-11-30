---
id: TASK-94
title: >-
  CO.1 CoA records, one commit: land the owed Q-MF7 dated note (CoA rows
  after...
status: BUILT
assignee:
  - '@lane-BL-MB94'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-11-30T18:33:00Z'
due_date: '2026-11-26'
labels:
  - '1'
  - plan:CO.1
  - evidence:planned
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:AV3
  - comp:BYL
  - comp:RDG
  - comp:ID
  - comp:BLD
  - comp:HS
  - comp:DN
  - comp:REN
  - comp:STO
milestone: m-3
dependencies:
  - TASK-93
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1/CO.1
  - .cursor/MCBYLAWS-QUEUE.md#L1287 sha256=11d57bd3073c
  - ~/Buildo-scratch/mcfrontend/CARD-Q-FE.answered.md#L76 sha256=b45ba07af84f
  - >-
    ~/Buildo-scratch/lanes-20261117/replan/coa-regression/REGRESSION.md#L60
    sha256=c2539f943a46
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/coa/BUILD-PASS.md#L1
    sha256=d135bbb42913
  - docs/reports/reviews/task-94/GROUNDER-PLAN.md
  - docs/reports/reviews/task-94/TRIAGE-PLAN.md
  - docs/reports/reviews/task-94/seat-integration-1.md
  - docs/reports/reviews/task-94/seat-reality-check-1.md
  - docs/reports/reviews/task-94/seat-regression-1.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-11-30/BL-MB94/REPORT.md
  - docs/reports/lanes/2026-11-30/BL-MB94/GROUNDER.md
  - docs/reports/lanes/2026-11-30/BL-MB94/TRIAGE.md
  - docs/reports/lanes/2026-11-30/BL-MB94/out-code-review.txt
documentation:
  - backlog/docs/increments/doc-4 - Increment-1-requirements.md
priority: high
type: build
project: McIncrement
ordinal: 4005
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: CO.1 CoA records, one commit: land the owed Q-MF7 dated note (CoA rows after MB-35/MB-38 with the u fit as their entry condition); record row NOT-DOING-coa-ufit as it stands (DROPPED 2026-10-30, ruling "The CoA u-fit: LC-60.") and un-drop it only by a dated amendment if Q-COA rules the fit (M-246, prior text kept, never a silent restate); note that Spec 78 lines 1229 and 1237 (suite has no CoA figure) are stale against Q-4 (Spec 131:78); record how the catalogue field id (EI-D4 coa_gfa_max_m2) maps to the Spec 78 name coa_gfa_sqm. Aliases SL-COA0

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 0.5 hour

Plan text at the snapshot: WAITING rulings Q-COA, Q-COAN (this sitting)
landingPush: push 7 (records commit)
slicePart: SUPPORT S8 (slice part 7)
who (plan text): lane

Plan: PLAN-94-v1 (2026-11-30), in the Implementation Plan section.

Files: .cursor/MCBYLAWS-QUEUE.md, docs/specs/01-pipeline/78_optimal_lot_configuration.md, src/tests/spec-notes-1b.logic.test.ts, backlog/tasks/task-94 - CO.1-CoA-records-one-commit-land-the-owed-Q-MF7-dated-note-CoA-rows-after....md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- [x] #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- [ ] #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- [x] #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- [x] #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- [x] #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- [ ] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-94-v1, task-94 (CO.1 CoA records, one commit; increment 1·D, milestone m-3). Read-only planning; the only file written is this plan. Commands run: greps, git log/show reads, line hashes of the card's references, and the rule-list resolver (read-only).

## 1. Tip and what the card does
Tip read: 7058e77cb on wf2/board (an ancestor of the board head; the cited lines were re-read at 768bd881b and still hold). Go-ahead: RR-0607 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3118-3120), operator, verbatim: "yes to task 94 and 74".

What the card does: lands, as dated notes with the prior text kept (M-246; Spec 137 rule 10, 137_mcqueue.md:125 "A ruling enters a row as a verbatim dated note."), the records the CoA work still owes: the Q-MF7 queue note, the row NOT-DOING-coa-ufit kept as it stands, a stale-text note on Spec 78's rear-suite line, and the name map coa_gfa_max_m2 to coa_gfa_sqm. No code, seed, catalogue row, vocab word, display word or migration.

Rule lists. `node scripts/analysis/rule-lists.mjs resolve --type build --letter 1 --files "<the line in section 6>"`, executed: eng-all, plan-protocol, inc-1, ms-1. Exempt: none. Unmatched: none. (The letter is 1: m-3 title "Increment 1·D Detached house + shared report page [1]"; letter 1-D is refused by the resolver.)

Principles served (.cursor/MCBYLAWS-QUEUE.md:104 "Each task names the ones it serves."): understandable (one name map, stale text marked), observable (the owed note is findable on its row).

Siblings and order. CO.1 (this card) first; then CO.2 task-188 (dependencies TASK-62, TASK-94, TASK-187; status LATER; the Layer 3 CoA rows, the vocab closed list and the INV-23 lock); then CO.S123 task-189 (dependency TASK-188; the per-form rows). CO.3 task-124 (dependency TASK-122; the display words in the text registry) runs on its own line. This card takes nothing of theirs: no catalogue row, no `layer3.not_applicable_reason`, no per-form row, no display word, no u row (CO.6 task-276), no cost line (CO.7 task-263). Nothing of theirs belongs here either: each of them is a build, this is records only.

## 2. Premises (file:line), item by item
Q = .cursor/MCBYLAWS-QUEUE.md. S78 = docs/specs/01-pipeline/78_optimal_lot_configuration.md. S131 = docs/specs/01-pipeline/131_lot_configuration_policy.md.

1. The owed Q-MF7 note. TRUE, still owed. Ruling: ~/Buildo-scratch/mcfrontend/CARD-Q-FE.answered.md:70 `## Q-MF7 (2026-11-04), operator verbatim: "Q-Mf7 a."`; :76 "A dated queue note is owed: the CoA catalogue rows come after MB-35/MB-38, with the u fit (M-70) as their entry condition." It is the McBylaws queue's note: ~/Buildo-scratch/mcfrontend/REPORT-LAYOUT-v2.md:137 "This is the Q-MF7 dated McBylaws queue note." Today: 0 hits for Q-MF7 under .cursor/; "u fit|u-fit" in Q only at :1153, :1386, :1387 (the Not doing entries); 0 hits for "entry condition" with CoA in Q. REGRESSION.md:60 "R-2 (FAIL, owed note never landed)" still holds.
2. Row NOT-DOING-coa-ufit "as it stands". ALREADY DONE as a row: Q:1386 "- Row NOT-DOING-coa-ufit · CoA u-fit (LC-60) · Not doing list", Q:1387 "Status: DROPPED · since 2026-10-30 · expires none · next: none · ruling: "The CoA u-fit: LC-60."". The list item is Q:1153 "- The CoA u-fit: LC-60.". The card's cite Q:1287 is STALE: that number is the origin tip 154e7b13f numbering (read there: line 1287 is the Status line); on this tip the card's line hash 11d57bd3073c falls on Q:1299 (an INC6-RECAP record). Owed here: only the note under the row (item 1 lands there). The Status line does not change (137_mcqueue.md:59 "Every row has ONE status line, REPLACED when the status changes").
3. Un-drop only if Q-COA rules the fit. Condition NOT MET: Q-COA and Q-COAN are open. ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:35 "| 20 | Q-COA and Q-COAN (CO.1, CO.2: on the critical path): (a) status-only CoA rows land in the increment 8 seed window and numbers at the Launch gate, with the DROPPED u-fit row un-dropped by a dated amendment; the size row is coa_gfa_max_m2 as the answered card declares it, the other four keep the Spec 78 names."; backlog/docs/doc-17 - Orchestrator-readings-not-rulings.md:42 lists it as a reading (RR-0034, "Open question 20"); 0 hits for Q-COA in MORNING-DECISIONS.md. Not to be confused with "Q-COA A" of 2026-11-03 (Q:1142, the V3-CoA park), a different question. So this commit lands no amendment (question 1).
4. Spec 78 lines 1229 and 1237. Line numbers STALE (origin 154e7b13f numbering; read there). On this tip they are S78:1241 and S78:1249.
   - S78:1241 TRUE, still stale, owed: "| rear-suite add-on | none | no CoA figure: `coa_gfa_sqm` covers the main building only; the suite columns carry none (RULED, LC-49) |". It contradicts S78:1203-1205 (`suite_coa_gfa_sqm`, `suite_coa_increment_sqm`, `suite_coa_status`, "Q-4 ... amends Spec 131 LC-49") and S131:78.
   - S78:1249 ALREADY DONE: the RULED paragraph already carries "**Amended 2026-10-20 (report schema rulings Q-4, operator: *"does the COA grant variances to these suites if so then we should keep it"*; ...): the rear-suite CoA is kept**". Nothing to add there.
5. Spec 131:78 is the Q-4 note. TRUE: S131:78 "*Dated note 2026-10-20 (report schema rulings Q-4, operator: "does the COA grant variances to these suites if so then we should keep it"):* **the rear-suite CoA is kept**, amending LC-49 for the suite only." The LC-49 row S131:77 ("the suite has no CoA figure") is already followed by it: ALREADY DONE in Spec 131; no edit (and S131 is a protected path).
6. Map EI-D4 coa_gfa_max_m2 to coa_gfa_sqm. TRUE, still owed. mcbylaws/sources/cards/CARD-COA-TIER-PLACEMENT.answered.md:3 "the Layer 3 `<building_type>/coa_gfa_max_m2` rows"; :10 operator, verbatim, 2026-11-12: "D all as recommended - please ensure this is addedd to the McFrontend decisions"; :12 "The field `<building_type>/coa_gfa_max_m2` is declared now". Repo hits for coa_gfa_max_m2: that card, this task and the plan-import snapshot only; no record maps it. Spec 78's name: S78:1200 (`coa_gfa_sqm`, "AOR(s) × u_form") and S78:1234 ("registry rows `coa_form`, `coa_factor`, `coa_gfa_sqm`, ..."). Constraint found: S78:1200 sits inside the generated block S78:1105-1217 ("<!-- do not hand-edit: node scripts/analysis/bylaw/generate-maxbld-lineage.mjs --write renders this block ...", :1106), so the note cannot go on :1200; it goes on S78:1234, outside the block.
7. Alias SL-COA0 and the card's queue id. 0 hits for task-94, CO.1 or SL-COA0 under .cursor/. The card has no MB or MF row. It needs none: records-only cards on the board were done without one (task-444, commit 1ff0eb575; task-422, commit 4b32de544).
8. Dependency TASK-93 (6c.3). Its status is LATER (task-93 :3), its text "R1 DONE, R2 DONE, R4 DONE (D-71); ... nothing asked". The edge came from sequence.json CO.1 dependsOn ["6c.3"] (the push-6 records order). RR-0607 brings task-94 forward by name; no other ruling is needed.
9. Card reference hashes (sha256 of the cited line, 12 characters). CARD-Q-FE.answered.md#L76 b45ba07af84f: matches today. REGRESSION.md#L60 c2539f943a46: matches. BUILD-PASS.md#L1 d135bbb42913: matches. Q#L1287 11d57bd3073c: STALE (item 2).
10. MB-35 and MB-38 as named in the note. Q:675 "the DB part of MB-35 is done"; Q:737 "**MB-38 Shadow and switch-over, groups 1–4" (heading status: WAITS MB-46). The note records Q-MF7's order only; neither row is edited.
11. Gate class of the files. Q is on the `protected` list (mcbylaws/protected-paths.json, `protected`: ".cursor/MCBYLAWS-QUEUE.md"); S78 and the test file are on no list. gate.mjs:265 takes the fast path at commit (no layer23, literal, DB or frontend path), so no trailer, no prereg file and no panel record are asked; at push gate.mjs:573-584 (protectedChange, then askTty at :583) asks the operator's tty "y" for the protected change. Same reading as task-444's plan (task-444 :92) and its landed commit 1ff0eb575.
12. The test. BUILD-PASS.md:10 lists CO.1's test as "none (text); the queue-row format check already in the commit hooks"; the card's DoD #2 asks "The tests were written first and proven red, then green". The existing lock src/tests/spec-notes-1b.logic.test.ts pins dated notes (its header :7 "Each case pins one confirmed stale line to the dated note"; task-444 added one describe block at :139-165, which the new block mirrors: findIndex for the prior text, a later findIndex for the note, a next-row or heading bound, and each lookup asserts its index is above -1 so a missing line fails the case and never passes empty; the new block goes after :165 with its own task-94 marker constant and does not reuse MARK or noteIn at :23-31, which are task-376's). The plan follows the card and task-444: one describe block in that file. No new file, no new tool.

## 3. Commits in order (red first, real hooks, a lane branch in its own worktree, folded to wf2/board as task-444 was in 34fe2ad6c)
0. Plan review evidence and the go-ahead. docs/reports/reviews/task-94/ (the PLAN panel lens outputs, seats and grounder file, as 033ced480 did for task-444) and the task file: status WAITS to RUNNING, and one dated note:
   `Dated note 2026-11-30 (M-246, prior text kept; RR-0607 · task-94 · Backlog; operator, verbatim: "yes to task 94 and 74"): task-94 comes forward before the refreshed report mock; the TASK-93 (6c.3) edge is passed by this ruling. Q-COA and Q-COAN (ONE-SITTING.md:35, question 20) stay open, so no un-drop lands here.`
   No queue row, no prereg, no panel record file (premises 7 and 11). AC #1, #7 and #8 are marked on the task as not applicable with those two cites, as task-444 did.
1. The records. Red: one describe block appended to src/tests/spec-notes-1b.logic.test.ts:
   `describe('CO.1: the CoA records carry the task-94 dated notes, prior text kept', ...)`, three cases, each (a) prior text still there, (b) the note after it, (c) its words:
   - Q: the line starting `- Row NOT-DOING-coa-ufit` exists; the next line still contains `Status: DROPPED · since 2026-10-30` and `"The CoA u-fit: LC-60."` (a); a later line starting `  Record 2026-11-30 (M-246, prior text kept; NOT-DOING-coa-ufit` comes before the next line starting `- Row `, is the only such Record line there, with exactly one line starting `  Status:` between the Row line and it, and holds no < (so a re-run, a second Status line or an unreplaced lane id fails red) (b); it contains `"Q-Mf7 a."`, `after MB-35/MB-38`, `u fit (M-70)`, `entry condition`, `Q-COA`, `"yes to task 94 and 74"`, `changes no status`, `re-opens nothing`, `MB-46`, `MB-38 / MB-44` (c).
   - S78 rear-suite row: the line starting `| rear-suite add-on |` still contains `no CoA figure` and `(RULED, LC-49)` (a); it contains `Dated note 2026-11-30 (M-246, prior text kept; task-94` after `(RULED, LC-49)` and before its last ` |` (b); the marker occurs once in the line, the note holds no pipe and no word OWED, and the row still splits into 3 cells on ` | ` (b); the note contains `Q-4`, `suite_coa_gfa_sqm`, `suite_coa_status`, `"does the COA grant variances to these suites if so then we should keep it"` (c).
   - S78 CoA fields line: the line starting `**The CoA fields** (registry rows` still contains `` `coa_gfa_sqm` `` (a); it contains `Dated note 2026-11-30 (M-246, prior text kept; task-94` once, with no pipe in the note (b); the note contains `<building_type>/coa_gfa_max_m2`, `coa_gfa_sqm`, `EI-D4`, `Q-COAN`, `not a ruling` (c).
   Red run: `npm test -- src/tests/spec-notes-1b.logic.test.ts` fails on the three (b) checks; then a commit attempt with only the test and the task file staged is refused by pre-commit (the task-444 red pattern, task-444 :183). The red output and exit code go in the task file; a red commit that is not refused stops the lane before it writes the notes.
   Then the three notes, exact text:
   - N1, a new line directly after Q:1387 (before `- Row NOT-DOING-family-map-arm`), in the rows' Record form (Q:1298):
     `  Record 2026-11-30 (M-246, prior text kept; NOT-DOING-coa-ufit · McBylaws queue · lane BL-MB94, task-94 (CO.1); operator, verbatim, Q-MF7 2026-11-04: "Q-Mf7 a."; record `~/Buildo-scratch/mcfrontend/CARD-Q-FE.answered.md`:70-76; go-ahead RR-0607, operator, verbatim, 2026-11-30: "yes to task 94 and 74"): this note changes no status and re-opens nothing, and the Status line above stays as written; it is the note Q-MF7 (a) owed (:76, "A dated queue note is owed"): the CoA catalogue rows come after MB-35/MB-38, with the u fit (M-70) as their entry condition. That order applies only if and when a later ruling un-drops this row. Two rulings give two anchors: Q-MF7 names MB-35/MB-38 and EI-D4 (2026-11-12) names MB-38 / MB-44 for the u fit, and on 2026-11-30 the MB-38 heading reads WAITS MB-46. This row stands as it is: DROPPED since 2026-10-30, ruling "The CoA u-fit: LC-60.". It is un-dropped only by a dated amendment on this row if Q-COA rules the fit; Q-COA and Q-COAN are open (`~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md`:35, question 20).`
   - N2, appended inside the third cell of S78:1241, after "(RULED, LC-49)" and before the closing " |" (M-246 in-cell form, no line moves):
     ` *Dated note 2026-11-30 (M-246, prior text kept; task-94 (CO.1); Q-4, operator, verbatim, 2026-10-20: "does the COA grant variances to these suites if so then we should keep it"; record Spec 131 LC-49 note, 131:78): "no CoA figure" and "the suite columns carry none" in this cell are stale against Q-4. The rear-suite CoA is kept as its own figure (`suite_coa_gfa_sqm`, `suite_coa_increment_sqm`, `suite_coa_status`), `not_evaluated:coa_factor_unfitted:suite` until a suite cohort is calibrated, as the RULED paragraph below says (amended 2026-10-20). `coa_gfa_sqm` still covers the main building only.*`
   - N3, appended at the end of S78:1234 (after its closing colon; outside the generated block, premise 6):
     ` *Dated note 2026-11-30 (M-246, prior text kept; task-94 (CO.1); EI-D4, operator, verbatim, 2026-11-12: "D all as recommended - please ensure this is addedd to the McFrontend decisions"; record `mcbylaws/sources/cards/CARD-COA-TIER-PLACEMENT.answered.md`:3, :10-12): the catalogue field the EI-D4 card declares, `<building_type>/coa_gfa_max_m2`, is read here as the CoA size this section names `coa_gfa_sqm` (main_gfa_sqm × u_form). That is a reading, not a ruling: whether the two are one quantity under two names, and which name the catalogue row takes, is Q-COAN, open (ONE-SITTING.md:35, question 20). This note renames nothing and settles nothing.*`
   No pipe character and no word OWED in N2 or N3 (a pipe would split the cell). Green: the same run passes; the pre-commit generator checks (including the lineage --check, which reads only the S78 generated blocks) stay green because no block is touched.
   Task file in the same commit (137_mcqueue.md:98 "The status line changes in the same commit as the work."): the red and green record, the three note locations, a line that S78:1249 (the RULED paragraph, the second line the card names) was read and already carries the Q-4 amendment so it gets no note, Final Summary; status BUILT as task-444 used.
   Message: `docs(78_optimal_lot_configuration): CO.1 CoA records: the owed Q-MF7 note on NOT-DOING-coa-ufit, the Q-4 stale-suite note and the coa_gfa_max_m2 name map, prior text kept`; body names the three notes, "No code, seed, catalogue, vocab or migration change", `Task: task-94`, and the attribution line. Push: the operator answers the gate's tty "y" for the queue file.
   After: the lane's usual close (output review, grounder, report, fold), as task-444 did; no new file on the Files line.

## 4. Proof
The lock in commit 1 (red, then green), the hooks' exit codes, and `git diff --stat` showing: Q one line added, S78 two lines changed (in place, line count unchanged), the test file one block added, the task file.

## 5. Readers and pins of what moves
ON: the four files on the Files line.
OFF, must stay green unedited: scripts/analysis/bylaw/generate-maxbld-lineage.mjs --check (S78 blocks :1105-1217 and :1463-1493 untouched); scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs (reads headings and the DONE list; a Record line under a Row is the existing form, Q:1286-1300); the other blocks of spec-notes-1b.logic.test.ts. No test, script or backlog file cites a Q line after :1387 (grep 0), so the one-line shift under N1 moves no cite. Not touched though stale in the same way: .cursor/maxbld-fold5-compliance-2026-10-18.md:55 (an old compliance record; the card does not name it). S131, Spec 135 FE-39 and Spec 126 need nothing.

## 6. Files
Commit 0 also carries the plan review evidence under docs/reports/reviews/task-94/ (the panel's own output files, named by the run).
Files: .cursor/MCBYLAWS-QUEUE.md, docs/specs/01-pipeline/78_optimal_lot_configuration.md, src/tests/spec-notes-1b.logic.test.ts, backlog/tasks/task-94 - CO.1-CoA-records-one-commit-land-the-owed-Q-MF7-dated-note-CoA-rows-after....md

## 7. Queue row and id
None. No MB or MF id exists for this card (premise 7), and no glob that the gate ties to a row is touched (premise 11). Note for whoever claims ids: ~/Buildo-scratch/ids/MB-112 is claimed (disk clean, 2026-11-17) though Q:27 still reads "Next free id: **MB-112**"; this card claims nothing.

## 8. Open questions for the operator
1. Q-COA and Q-COAN (ONE-SITTING.md:35, question 20) are unanswered. The card un-drops the u-fit row only if Q-COA rules the fit, and Q-COAN decides which name the CoA size row takes.
   A (recommended, and the built default: the question is carried to the operator and the lane does not wait for his answer): land the records now as above; the notes say both are open. Cost: when he rules, one more Record line on the same row (and, for Q-COAN, one more in-line note on S78:1234), about 15 minutes plus another tty "y" at push. If he answers before commit 1 is made, the amendment joins commit 1 (same files, one more lock check), not a new card.
   B: hold the card until he rules. Cost: the Q-MF7 note, owed since 2026-11-04, stays unlanded; CO.2 (task-188) waits on this card either way.

## 9. Size
Two commits (0 and 1), both for push 7 (the card's landingPush; what else push 7 carries is not this card's). 4 files on the Files line (1 queue, 1 spec, 1 existing test file, 1 task file). Under an hour of lane time plus the panel. No migration, no code, no API route.

## 10. UNVERIFIED
- No test was run; the red count and the exact refusal line are the lane's to record.
- That the pre-commit related run picks up spec-notes-1b.logic.test.ts for the red commit attempt (task-444's record at task-444 :183 says it did).
- That no other pre-commit check parses the Not doing rows' Record lines (only the form at Q:1286-1300 was read, and the queue check script's header).
- Whether push 6 has landed (the reason behind the TASK-93 edge); RR-0607 makes it moot for this card.
- The lane id for N1 is the lane's own name (planned BL-MB94); the lock fails red on a Record line holding <, so an unreplaced placeholder cannot land.
- The panel's evidence file names under docs/reports/reviews/task-94/ are not known before the run.

### Critical Files for Implementation
- /Users/brettpreston_macmini/Buildo-wt-board/.cursor/MCBYLAWS-QUEUE.md
- /Users/brettpreston_macmini/Buildo-wt-board/docs/specs/01-pipeline/78_optimal_lot_configuration.md
- /Users/brettpreston_macmini/Buildo-wt-board/src/tests/spec-notes-1b.logic.test.ts
- /Users/brettpreston_macmini/Buildo-wt-board/backlog/tasks/task-94 - CO.1-CoA-records-one-commit-land-the-owed-Q-MF7-dated-note-CoA-rows-after....md

Plan review round 1: 18 folded, 0 task, 0 ruling, 0 wontfix, 6 pile; grounder docs/reports/reviews/task-94/GROUNDER-PLAN.md; triage docs/reports/reviews/task-94/TRIAGE-PLAN.md
plan-compliance-inc-1#5 MED folded S78:1249 (the RULED
plan-compliance-inc-1#6 MED folded McBylaws queue · lan
plan-compliance-ms-1#4 MED folded S78:1249 (the RULED
plan-compliance-ms-1#5 MED folded the lock fails red o
plan-compliance-plan-protocol#5 MED folded both for push 7 (the
plan-error-paths#1 MED folded is the only such Rec
plan-error-paths#2 MED folded the note holds no pi
plan-error-paths#3 MED folded is the only such Rec
integration#1 MED folded the new block goes a
reality-check#1 MED folded EI-D4 (2026-11-12) n
regression#1 MED folded this note changes no
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-30 taken on the board at lane launch (lane BL-MB94, worktree /Users/brettpreston_macmini/Buildo-wt-mb94, branch wf2/mb94), RR-0240

Dated note 2026-11-30 (M-246, prior text kept; RR-0607 · task-94 · Backlog; operator, verbatim: "yes to task 94 and 74"): task-94 comes forward before the refreshed report mock; the TASK-93 (6c.3) edge is passed by this ruling. Q-COA and Q-COAN (ONE-SITTING.md:35, question 20) stay open, so no un-drop lands here.

Red 2026-11-30 (lane BL-MB94): the CO.1 describe block added to src/tests/spec-notes-1b.logic.test.ts; a commit attempt with only the test and this task file staged was refused by pre-commit, exit 1, "Tests  3 failed | 17 passed (20)", each on its (b) check: "not exactly one task-94 Record line under the row: expected [] to have a length of 1 but got +0", "rear-suite row: no task-94 note: expected -1 to be greater than -1", "CoA fields line: no task-94 note: expected -1 to be greater than -1". Output: ~/Buildo-scratch/lanes-20261130/BL-MB94/red.out (copied to the lane report folder at close).

Notes landed (exact plan text, PLAN-94-v1 section 3): N1 .cursor/MCBYLAWS-QUEUE.md:1388 (a Record line under Row NOT-DOING-coa-ufit, :1386; its Status line :1387 unchanged); N2 docs/specs/01-pipeline/78_optimal_lot_configuration.md:1241 (in the third cell of the rear-suite add-on row, after "(RULED, LC-49)"; line count unchanged); N3 docs/specs/01-pipeline/78_optimal_lot_configuration.md:1234 (end of the CoA fields line, outside the generated block :1105-1217). S78:1249 (the RULED paragraph, the second line the card names) was read and already carries the Q-4 amendment of 2026-10-20, so it gets no note. Q-COA and Q-COAN stay open: no un-drop, no rename. AC #1, #7 and #8 do not apply to this records card (plan premises 7 and 11; QUESTIONS-RULED.md point 1). Green: the landed work commit (its pre-commit tail is green.out). Output review and grounder owed.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Landed: three dated notes (M-246, prior text kept) for CO.1: N1 the owed Q-MF7 note as a Record under Row NOT-DOING-coa-ufit (.cursor/MCBYLAWS-QUEUE.md:1388; Status line unchanged, row stays DROPPED); N2 the Q-4 stale-suite note in the Spec 78 rear-suite add-on cell (78_optimal_lot_configuration.md:1241); N3 the coa_gfa_max_m2 to coa_gfa_sqm name map as a reading (78:1234). Q-COA and Q-COAN stay open (built default, plan section 8 A). Lock: one describe block in src/tests/spec-notes-1b.logic.test.ts, red (pre-commit refused, 3 failed on the (b) checks) then green in work commit ba6cfbc78 (20 passed). No code, seed, catalogue, vocab or migration change. AC #1, #3, #7, #8 not applicable (plan premises 7 and 11; QUESTIONS-RULED.md point 1). Output review cdf0c9a21 (code-review lens run by the orchestrator, RR-0612 item 1).

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile, 3 rejected; grounder docs/reports/lanes/2026-11-30/BL-MB94/GROUNDER.md; triage docs/reports/lanes/2026-11-30/BL-MB94/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
