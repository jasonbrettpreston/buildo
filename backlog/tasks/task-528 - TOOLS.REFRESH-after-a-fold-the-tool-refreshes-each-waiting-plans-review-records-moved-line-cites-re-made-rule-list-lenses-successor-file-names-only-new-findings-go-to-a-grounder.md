---
id: TASK-528
title: >-
  TOOLS.REFRESH - after a fold the tool refreshes each waiting plan's review
  records (moved line cites, re-made rule list lenses, successor file names);
  only new findings go to a grounder
status: BUILT
assignee:
  - '@lane-mctools528'
created_date: '2026-12-08T17:49:00Z'
updated_date: '2026-12-09T04:14:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies:
  - TASK-527
references:
  - docs/reports/reviews/task-528/GROUNDER-PLAN.md
  - docs/reports/reviews/task-528/TRIAGE-PLAN.md
  - docs/reports/reviews/task-528/seat-integration-1.md
  - docs/reports/reviews/task-528/seat-reality-check-1.md
  - docs/reports/reviews/task-528/seat-regression-1.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-08/mctools528/REPORT.md
  - docs/reports/lanes/2026-12-08/mctools528/GROUNDER.md
  - docs/reports/lanes/2026-12-08/mctools528/TRIAGE.md
priority: high
type: fix
ordinal: 3995
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Second tooling card of RR-0945 item 2 (2026-12-08). Operator, verbatim: "yes to all - oh god another tooling card" and "make sure you attach the right lane labels - and priority it needs to run behind the parent". Parent: task-527; this card runs behind it (depends on TASK-527) in the Records lane and lands right after it.
What it brings: after a fold, a waiting card whose plan was already reviewed can launch again without files placed by hand. On 2026-12-08 four folds made the launch check refuse tasks 519 (43 lines), 521 (48), 485 (32) and 132 (21); task-519's refresh took five files placed by the operator.
Type: fix
Scope ruled by the task-527 planner (PLAN-527-v2 sections 9 and 10 E2, ~/Buildo-scratch/lanes-20261208/planners/PLAN-527-v2.md) and route grounder Sonnet-Route-P519 (~/Buildo-scratch/queues-20261113/grounder-route519-1208.txt.last section 4): a plan-prep refresh step. Mechanical: a cite whose quote of 20 or more characters occurs exactly once at the new head is re-pointed; a lens whose rule list material changed is re-made; the Plan stamp is recomputed. Not mechanical, stays with a separate grounder: a quote not found or found twice; every finding of a re-made lens; the round-block lines. It reads the status file task-527 writes (E1) to know which cards to refresh. No placement of a review file needs a hand copy (E4, second part).
Rule changes this card needs, allowed by RR-0945 item 2: the tooling freeze is lifted for it; numbered successor file names in place of 'a name is written once' (Spec 137 137_mcqueue.md:212; trap 11).
Not in scope: ruling any finding; pushes; queue rows; the fold itself (task-527).
Plan: PLAN-528-v2 (board head 430df22e1), in the Implementation Plan field; it folds the 33 confirmed findings of plan grounder Sonnet-Rule-PG528 (plan review round 1). Size, as that grounder ruled from Spec 137 7.1, RR-0968 and the RR-0947 precedent: derived 130,000 to 200,000 characters (UNVERIFIED), three review parts planned, back to the operator only past five parts. RR-0968 (operator, verbatim, "we do have the option of expanding the size first and then expand to another card - if expansion to a reasonable level fails then add the card as a lat resort").
Files: scripts/analysis/backlog-fold.mjs, scripts/analysis/backlog-lane.mjs, scripts/analysis/backlog-brief.mjs, scripts/analysis/rule-lists.mjs, scripts/hooks/check-lane-close.mjs, docs/specs/00-architecture/137_mcqueue.md, docs/reports/generated/rule-lists-by-kind.md, src/tests/backlog/backlog-fold.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, src/tests/backlog/backlog-brief.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 (C) A lane whose leading pre-registration step landed folds its remaining steps with the tool. There is no R6 refusal and no re-planned step. A board card edit after that step, or before a hand landing, is still refused. R8 reads today's base.
- [x] #2 (B) A re-issued grounder or fold-check file is saved through save-report under the next number, which the grounder brief names. The close, the gate, plan-prep post and commit, and laneStage read the highest number through one name rule. A verdict word on an unchanged lens cannot change. No hand copy is needed.
- [x] #3 (A, tool alone) After a fold, a waiting plan whose quotes all move cleanly passes the launch gate through plan-prep refresh alone. A clean move means the quote was on the cited line at the grounder's commit and the diff maps that line to one line that holds it. Today this is task-524.
- [x] #4 (A, grounder owed) A plan with a gone, doubled or changed-hunk quote, or a changed rule list, gets every clean move committed and every owed id and lens named. `--remake` re-makes only the changed lens, all or nothing. One separate grounder ruling, saved as GROUNDER-PLAN-<n>.md, is then owed. No file is copied by hand. Today tasks 485 and 132 owe it.
- [x] #5 (D4) plan-prep and save-report refuse while a fold's merge or run lock is live, by the same lock rule takeLock uses.
- [x] #6 (E1, refresh step) After a fold, outside its lock, waiting cards whose gate refuses are refreshed. The status file holds the gate, push and refresh result of each waiting card. The fold's exit code does not depend on it.
- [x] #7 (E3) The launch prints the push check and the status file's state before its gate result.
- [x] #8 (Carried) The three real-history tests and the four task-527 round 2 piles. The two open facts are named for a later tooling card.
- [x] #9 (Size) Planned at three review parts, derived 130,000 to 200,000 characters. Only a review past five parts goes back to the operator (RR-0968).
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-528-v3: TOOLS.REFRESH, after a fold the tool refreshes each waiting plan's review records (moved line cites, re-made rule list lenses, successor file names); only new findings go to a grounder. Board HEAD 0106f42c60ec9d6df2bad61f3f2bad6f737e1e7d (every cite below re-read at 430df22e1; 0106f42c6 adds only task-528's own review records, so no cited line moved).
Type fix. Lane mctools528. Lane folder docs/reports/lanes/<date>/mctools528/. The Files line is the card's Description, written once there; this plan refers to it and never repeats it. v3 replaces v2: it folds the six confirmed findings of plan review round 2 (Sonnet-Rule-PG528, GROUNDER-PLAN-528-r2.md) and the ruling on objection P1; v2 folded the 33 confirmed findings of round 1 (docs/reports/reviews/task-528/GROUNDER-PLAN.md, sha256 fd6e86d14acf).
Rulings:
- RR-0945 item 2 (operator, verbatim, "yes to all - oh god another tooling card").
- RR-0946 item 2 (E1 moves here with E3).
- RR-0962 ("After 519 we use the new tooling"; it is an inline line under RR-0961, not a ## header).
- RR-0964 ("task 528 should be moving right now").
- RR-0958 (the task-79 hand copy, once; the permanent fix is here).
- RR-0968 ("we do have the option of expanding the size first and then expand to another card - if expansion to a reasonable level fails then add the card as a lat resort").
- Grounders: Sonnet-Rule-R79 (B), Sonnet-Rule-F519 (C), Sonnet-Route-P519 section 4 (A), Sonnet-Rule-PG528 (this fold, and its ruled lines on Q1, Q3, Q4, the refresh placement and the size bound).
The measure: after a fold, a waiting card whose plan was reviewed reaches the launch gate again with no file copied by hand. Two classes:
- Cleared by the tool alone, with no grounder owed: a card whose every quote is still on its cited line, or has moved to one line that the diff from the grounder's commit maps cleanly. Today that is task-524 (72 verdicts: 71 on their line, 1 moved).
- One separate grounder ruling owed: a card with a gone or doubled quote, a quote whose line sits in a changed hunk, or a rule list whose text changed. The tool writes every clean move, names each owed id and the owed lens, and re-makes the lens on demand. One separate grounder then rules and saves the whole ruling as GROUNDER-PLAN-<n>.md through save-report, with no file copied by hand. Today that is two cards:
- task-485: 121 verdicts; 30 clean moves; owed 5 gone (plan-compliance-ms-1#3, plan-compliance-plan-protocol#5, integration#2, integration#4, reality-check#1), 1 in a changed hunk (integration#13), and the surface-136 lens.
- task-132: 96 verdicts; 19 clean moves; owed 2 gone (plan-compliance-inc-3#7, integration#7), 1 in a changed hunk (plan-compliance-mobile-99-p1#2), and the surface-136 lens.
A CONFIRMED or CONFLICT finding of that ruling moves the card (round line, Plan hash, fold check), as it did for task-521. task-521 was refreshed by hand at 63de71e2f (4 new findings, 2 confirmed) and is now RUNNING.
- The tool rules nothing. A grounder rules every finding (Spec 08 section 7 rule 4, 08_agents.md:351).

0. Line-stable rule (keeps live cites true)
Cites into the files this card changes, re-read at 430df22e1 (including task-521's re-issued files at 63de71e2f):
- backlog-fold.mjs:208-212 and :292 are cited by Spec 137 137_mcqueue.md:218, backlog-lane.mjs:173 and backlog-brief.logic.test.ts:163, and pinned by test FQ-L (backlog-fold.logic.test.ts:871).
- check-lane-close.mjs:57-70, :172-174, :604, :692-712, :1013-1015 and :1060 are cited by rule-lists.mjs:777 and :803, backlog-fold.mjs:415, :418 and :496, and 08_agents.md:497.
- backlog-lane.mjs:84 is cited by rule-lists.mjs:712. backlog-lane.mjs:39, :133, :191 and :192 are cited by task-524's GROUNDER-PLAN.md (:191 and :192 in verdicts read by the launch gate).
- 137_mcqueue.md :77, :78, :123, :125, :209, :212, :215 and :218 are cited by the ruling files of tasks 132, 521 and 524.
- .husky/pre-push-checks.sh:12 is cited by task-485's GROUNDER-PLAN.md. This card does not edit it.
- backlog-brief.mjs: no cite into it (git grep at 430df22e1).
- rule-lists.mjs: the only cites into it are two prose cites "rule-lists.mjs:96" in the FOLD-CHECK.md of tasks 485 and 521 (already off: knownTrapsError is at :88; the gate reads a fold check's form only, check-lane-close.mjs:864) and rule-lists.json:24 ":866-874" (already stale; the protected table is left alone). New rule-lists.mjs code goes in two places: new exports after stationLockError (:967-975), before saveReport; the refresh phase inside planPrep. No line at or above :975 moves except by the in-place edits named below.
- task-521 is RUNNING on lane mcreport521. Its Files line names none of this card's code or test files. It names docs/reports/generated/rule-lists-by-kind.md, which this card's Files line also names (section 6).
Therefore:
- backlog-fold.mjs lines 1 to 292: in-place edits only, no net line added or removed:
- :10 (one appended sentence);
- :20 (names added to the existing rule-lists.mjs import);
- :87-88 (laneStage reads the highest grounder file);
- :205 (the base read);
- :207 and :225 (R6 and R9 take the fold base);
- :232 (the walk takes the fold base).
The v1 edit at :235 is dropped; :235 does not change. New functions go below walkPast (:603) and after foldNext (:737).
- check-lane-close.mjs:
- nothing is inserted or removed above :1106;
- in place: :55 (names added to the rule-lists.mjs import), :437, :473-479, :744, :831, :838, :865 and :909 (one property appended in planGateAt's call);
- in place below :1106: :1228 and :1266;
- new functions after reviewDiffCli (:1332), before :1333.
- backlog-brief.mjs: in place at :20 (import), :257, :275 and :276. New tests are appended at the end of backlog-brief.logic.test.ts.
- backlog-lane.mjs: in place at :24 (a second import statement on the same line) and :94. The new function goes at the end of the file. :39, :84, :133, :173, :191 and :192 keep their numbers and text.
- Spec 137: :212 gains appended text on the same line. Every other new sentence goes in a new "### 7.7" after :238. The 7.6 hash does not change (knownTraps stops at the next heading and squashes whitespace, rule-lists.mjs:81, :85).
- Spec 08 is not edited (its sections 7 and 11 are the list agents-s7-s11, which task-524's plan review carries).

1. Item C: the fold for a lane whose leading step already landed (commit 1)
Cause, from the real shape:
- The board 90559fdb9 and the lane tip 2f6949fbd have two merge bases: d7895f848 (a board commit the lane merged) and 36847260e (the lane's commit 0, landed as fold step 1).
- :205 takes one base and gets d7895f848.
- cardEditRefusal (:505-510) compares head blob 40e13c7c7 with b7b096d61 and refuses R6. At 36847260e the blob is 40e13c7c7.
- The walk (:232-243) over that base would have re-planned 36847260e.
Fix (Sonnet-Rule-F519; PG528 fold item 1):
- New export foldBase({ cwd, head, T }), below :603:
- Run `git merge-base --all head T`.
- No base printed: return null.
- One base: return it (today's result).
- Several: return the base on T's first-parent chain nearest T. If none lies on that chain, return the one `git merge-base head T` prints.
- :205, in place: `const mb = g('merge-base', head, T).stdout.trim(); const fb = foldBase({ cwd: board, head, T }); if (!fb) return refuse(...)`. The refusal uses the :746 wording: the merge base of head and T cannot be read (fail closed). Today an empty base reaches R6 as a misleading card-edit refusal.
- R8 keeps today's base. R8's path list (:215) still reads `git merge-base head T`. On the task-519 shape the new base would widen R8 from 170 to 224 paths, and in other shapes narrow it. Only R6, R9 and applyResolution read foldBase. In place, :207 and :225 take fb. :232, in place, walks fb..T, so a landed leading step is never re-planned.
- applyResolution (:559) uses foldBase for HEAD and the step sha. A conflicted generated file at a later step then takes the side mergeRefusal named.
- foldProof (:745) uses foldBase, so the close proves the same base.
- R6 with several bases (in cardEditRefusal, below :292) also requires:
- a landing merge is found: the first-parent commit of the head whose second parent is the chosen base;
- for every other base B, `git log --first-parent B..<landing>^1 -- <cardRel>` is empty.
Any doubt refuses. This closes the case where a hand landing overwrote a board card edit. For task-519 the range is empty (90559fdb9^1 is d7895f848, the other base); for task-79 it is empty too.
- The v1 is-ancestor skip at :235 is not built. foldBase already returns the nearest common ancestor on T's first-parent chain, so no later commit on that chain is an ancestor of the head and the skip could never fire. With the fallback base it would turn a landed non-prereg commit into a step-past and let a later prereg-looking commit become step 1.
- The base changes on purpose for a lane with a landed step. For the task-79 close (head 104c3cd9a, tip 0aec8e62d) the base moves from 90559fdb9 to 2c9dfe072, and the card blob at the head equals the blob at 2c9dfe072. task-527 has a single base and is unchanged.
- R4 (:197-198) still reads the base GROUNDER.md, which a successor never replaces (item B).
Tests (backlog-fold.logic.test.ts):
- FQ-C1, red today. The task-519 shape:
- The lane makes c0 (a prereg alone with the card). The board adds B1. The lane merges B1, works, and closes.
- Run 1 lands step 1; the fixture pre-commit flag refuses step 2.
- Run 2 today: exit 3, "R6: ... was edited on the board after the branch point".
- After the fix: exit 0, one merge, parents [s1, T].
- The case gains two checks: a generated file conflicted at step 2 takes the side mergeRefusal named (applyResolution on foldBase); and a landed step followed by merged board commits gives R8 today's outcome.
- FQ-C1b: the board edits the card after step 1: refused.
- FQ-C1c: the board edits the card before a hand landing of step 1: refused.
- FQ-C1d: no merge base: refused naming "cannot be read".
- FQ-C1e: a landed code commit c1 after c0: the base is c1 and the plan has one merge, with no prereg step.
- FQ-C1r, real history (skipped when absent, writes no object): foldBase is 36847260e for 90559fdb9 and 2f6949fbd, and foldProof returns null.
- FQ-C1r2, real history: foldBase is 2c9dfe072 for 104c3cd9a and 0aec8e62d, and foldProof returns null.
Acceptance: a lane whose leading pre-registration step landed folds its remaining steps with the tool, with no R6 refusal and no re-planned step. A board edit to the card after that step, or before a hand landing, is still refused. R8 reads the paths it reads today.

2. Item B: numbered successor names (commit 2, protected paths: rule-lists.mjs, check-lane-close.mjs)
Ruled by Sonnet-Rule-R79: accept GROUNDER-<n>.md (n of 2 or more) only when GROUNDER.md exists; the close reads the highest number; every check stays the same. The same mechanism covers GROUNDER-PLAN-<n>.md and FOLD-CHECK-<n>.md.
- One pure name rule in rule-lists.mjs (new exports after :975):
- RECORD_RE (^STEM-([2-9]|[1-9]\d+)\.md$, so -r1 copies and GROUNDER-A.md never count);
- latestRecord(names, stem): the base when it is absent or has no successor, else the highest by the parsed number, so -10 is above -9;
- nextRecord(names, stem).
- Readers:
- laneStage (backlog-fold.mjs:87-88, import at :20);
- the close (check-lane-close.mjs:744), the gate (:831, :865), --outcomes (:1228, :1266), all through the import at :55;
- save-report, plan-prep post and commit;
- the grounder brief (backlog-brief.mjs:257, :275, :276, import at :20).
No second copy of the rule exists.
- The close and the gate label refusals with the name actually read. The references check (:668, :861) and the round-line paths (:755, :852) keep the base name, because the base always exists. That is accepted, so no card edit follows a successor.
- save-report (:976-1063):
- NAMES (:984) accepts GROUNDER-<n>.md, GROUNDER-PLAN-<n>.md and FOLD-CHECK-<n>.md as the base kind.
- A successor is refused unless the base exists and n is nextRecord.
- An existing name is refused with the kept text "already exists: a name is written once", followed by "; save it as <next name>" (SV8 pins the first part).
- The temp name carries the pid. On EEXIST the run re-reads the folder and refuses with "save it as <next name>" when a peer won the next number. No .tmp file is left.
- A successor must carry the same Lane header as its base.
- It refuses a changed verdict word for any id whose lens file or seat has the same Ruled or Seat sha as in the file it supersedes, naming the id. A finding of a re-made lens is new and exempt.
- It prints the ids whose cite lines changed.
- Every other check is the base kind's. The fold-check Lane header is read from the latest grounder plan file (:1020).
- plan-prep post (:853-914) and commit (:932) read latestRecord(names, 'GROUNDER-PLAN'). backlog-next.mjs:72 and waitingCards read the base file's Lane header, which a successor must share, so backlog-next.mjs needs no edit.
- --new-round (:815-838) reads the latest grounder file for the earlier round's Plan line. It keeps every GROUNDER-PLAN-<n>.md and FOLD-CHECK-<n>.md as GROUNDER-PLAN-r<N>-<n>.md and FOLD-CHECK-r<N>-<n>.md (names the pattern never matches) and removes the numbered originals. The base stays as today. REFRESH-PLAN records stay (bound to the grounder sha).
- The grounder brief prints the next free name (GROUNDER-PLAN-<n>.md, FOLD-CHECK-<n>.md, GROUNDER-<n>.md) through nextRecord, and today's text when no base exists.
- Spec 137 :212: one appended sentence (section 6).
Tests:
- backlog-lane.logic.test.ts:
- SV11, red today: the base-required, next-number and "save it as" cases for each stem.
- SV12: a successor with a quote off its line is refused with the base's text.
- SV13: two runs for one stem; the loser is told the next name, and no .tmp stays.
- SV14: a flipped verdict word on an unchanged lens is refused.
- SV15: only cite lines changed: accepted, and those ids are printed.
- BN-S1: a successor with another Lane header is refused.
- NR-S and NR-S2: --new-round reads the latest Plan line, keeps the -r<N>-<n> copies and removes the numbered originals.
- RM5: post after a GROUNDER-PLAN-2.md exists reads -2 (an unruled finding of -2 is refused; a stale base finding is not asked).
- check-lane-close.logic.test.ts:
- CL-S1, red today: a stale base with a correct -2 passes; the reverse is refused.
- CL-S2: -2 alone gives "is missing".
- CL-S3: --outcomes reads the highest.
- CL-S4: with -9 and -10 present, -10 is read, for each stem.
- CL-S5: the two legacy shapes (section 7).
- PG-S1: the gate reads GROUNDER-PLAN-2.md and FOLD-CHECK-2.md, never -r1.
- backlog-brief.logic.test.ts:
- BR-S1: a base exists, so the next name is printed.
- BR-S2: no base, so today's text. The pins at :231-238 and :253 stay green.
- backlog-fold.logic.test.ts:
- FQ-ST: laneStage reads "grounded" when GROUNDER-2.md is newer than the out-*-r2 files.
Acceptance: a grounder whose cites moved or whose ruling must be re-issued saves a whole new file under the next number through save-report, as the brief names it. The close, the gate, post and commit read the highest number, with every check the same. A verdict word cannot change silently. No hand copy is needed (the task-79 case of RR-0958).

3. Item A: the plan-record refresh (commit 3 mechanical; commit 4 lens re-make; protected paths)
3.1 What a tool may do without a grounder, and the rule that decides
The rule: a tool may write only what is a function of committed bytes with exactly one result and no judgement. It never writes or alters a verdict, reason, quote, Ruled line, seat, triage outcome, or any line of a grounder's file. It never decides that a changed rule text, template or card does not matter.
Sources:
- Spec 08 section 5.3 (08_agents.md:225) and section 7 rule 4 (:351, "Every DeepSeek finding is adjudicated by a tool-having grounder before folding").
- Spec 137 7.2 (:212) and 7.3 (:215, "no tool gets round the intention of a rule (RR-0672)").
- MORNING-DECISIONS.md:1971 ("mine, not rulings").
- The caveat check-lane-close.mjs:41 keeps: "THIS CHECK CANNOT PROVE THAT THE GROUNDER DID THE WORK WELL".
Mechanical:
(a) A verdict's cite is re-pointed only when all three hold:
- the quote (squashed, 20 or more characters) was on the from-line at the ground commit, the commit that added the grounder file (git log --diff-filter=A);
- git diff -U0 from that commit to the head maps the from-line to a single new line outside any changed hunk;
- the quote is on that new line and on no other line of the file, and the new line passes the boilerplate rule (:479).
(b) A rule list whose text is unchanged, whitespace aside, needs nothing (3.3).
Not mechanical, refused per finding and named: a gone or doubled quote; a from-line inside a changed hunk (the line may now be another statement); a from-line that never held the quote; a cited file gone; a changed rule list text; a lens template or context change (a new round, rule-lists.mjs:765); a card changed after the ruling (Plan hash).
3.2 Where the refreshed cites live: a tool-written companion record
- The tool writes docs/reports/reviews/<id>/REFRESH-PLAN-<n>.md (n = 1, 2, ..., written once, committed). It never writes a grounder's file. The record:
Refreshed by: rule-lists.mjs plan-prep refresh (a tool; it rules nothing)
Board: <head sha>
Grounder file: <latest grounder plan file> sha256:<12>
Ground commit: <sha of the commit that added that file>
Moved: <finding id> <file>:<from> -> <to> quote sha256:<12>
Plan: <task id> sha256:<12>
- Why a companion and not a numbered grounder copy:
- grounderErrors (:437-482) takes the Grounder and Lane headers and their separation checks (:439-446), the Ruled lines (:448-454) and the verdicts (:455-480) from one text.
- A tool-written copy would carry a "Grounder:" header over bytes that grounder never wrote, and the clash checks would pass on a copied name.
- The companion leaves the grounder's bytes as the source of every judgement and changes only which line the quote check reads.
- Gate (check-lane-close.mjs, protected):
- New refreshMoves(files, gName, gText, line, gitRun), after :1332. It takes the highest REFRESH-PLAN-<n>.md and returns moves only when its Grounder file line and Ground commit match the file the gate reads and its last Plan line equals the expected line. Otherwise it returns none, and the stale cites refuse as today.
- :838 passes `moved`.
- :909 gives planGateErrors the board's git reader (gitRun: g), in place.
- :437 gains `moved = null`.
- :473-479, in place: a move is accepted only after the gate re-proves, by its own git reads, the quote on the from-line at the Ground commit, the diff map to the to-line outside any changed hunk, the quote on the to-line and on no other line, and the boilerplate rule. Otherwise the cite refuses as today.
- A record whose from-line never held the quote is ignored. Whoever wrote a record, it can only re-point a line the diff itself maps.
- The close (:747), save-report and --outcomes pass no moves: unchanged.
- New pure export repointCites({ g, readRepo, gitRun }) -> { moved, refused }, the one copy of the rule; refresh imports it.
3.3 Rule-list lenses: how the tool tells a moved list from a changed one
- Lists are whole files or heading-selected sections (listBlocks, rule-lists.mjs:182-191; sectionText :172-180), so a list's text does not depend on its line position.
- The test is the gate's own (:516-520): the committed parts joined, whitespace removed, against the list at HEAD, whitespace removed.
- Equal: only position or byte hash moved. Nothing is re-made, and the gate already passes for it (RF7).
- Unequal, newly resolved, or a selector that now fails: the rule text changed, and that list's lens (plan-<seat>-<id>[-pN].txt and its in- input, seat by seatOf :197), and only it, is re-made by `plan-prep refresh --remake`, on demand (Q1 below). The re-make uses the same lens-input and review argv as plan-prep review (:779, :775) on the newest committed context-rN.md, under the same names, as a fix round re-makes every review file (08_agents.md:357).
- --remake writes every re-made input and output under temp names in the folder. It renames them in only after all calls and the header and count checks (:804-808) have passed. A failed call leaves the folder byte-identical, says so, and exits 3. The renames run in a fixed order; on a rename error every file already moved is renamed back, and if that rollback fails the files of the mixed set are printed by name and the exit is 3. So a failed rename is rolled back or named; a mixed set cannot reach a grounder unnoticed, because the gate refuses an output whose REVIEW file_sha256 is not its committed input's (check-lane-close.mjs:109).
- Expected on today's cards: the task-519 fold added rule fe.67 under the handbook's Rules section, the whole surface-136 list (rule-lists.json:47). tasks 485 and 132 carry plan-compliance-surface-136, so after a perfect cite refresh both still stop at "lens re-make owed".
- Who rules: a separate grounder rules every finding of the re-made output and saves the whole ruling as GROUNDER-PLAN-<n>.md (item B). The orchestrator appends triage lines to TRIAGE-PLAN.md (last line wins, :752). The operator rules a CONFLICT, as today.
- Any new CONFIRMED or CONFLICT finding, of any severity, changes the round-line counts (:365-369). The card then changes and so does the Plan hash, so the tool refuses and names the two remedies:
- fold and run --new-round; or
- post with plan-prep post (which reads the latest grounder file) and have the grounder save GROUNDER-PLAN-<n>.md and FOLD-CHECK-<n>.md with the new Plan line.
- A joined-form plan review is refused for --remake, with --new-round named.
3.4 The Plan stamps
- Refresh runs only when the latest grounder plan file's last Plan line equals planHash of the card on disk (planGateAt :899-908). No stamp moves.
- The tool never re-stamps a grounder's or fold checker's line; its record carries its own Plan line.
- A changed hash is refused, naming both hashes and the remedy.
- FINDINGS-PLAN.md has no gate reader and is left alone.
3.5 The command
`node scripts/analysis/rule-lists.mjs plan-prep refresh --task task-N --lane <name> [--board dir] [--dry-run] [--remake]`: a new phase of planPrep (the phase list :689, the usage text, the header comment :15).
1. Refuse during a live fold (D4).
2. Refuse on the index lock (:928), the station lock, or a board dirty outside backlog/ and the folder.
3. The card must be LATER or WAITS and of type build or fix. The latest grounder plan file, latestRecord(names, 'GROUNDER-PLAN') taken on disk, must be the same name as latestRecord taken at HEAD and be committed unmodified there; a dirty or uncommitted successor is refused, naming it, so a record is never bound to a worktree text the gate does not read.
4. The Plan stamp must match (3.4).
5. Run planGateAt. If it passes: "plan-prep refresh: nothing to refresh"; the launch dry run is still run and its exit code passed on, so a refusal after an earlier record landed is shown on every run.
6. Run repointCites. Every clean move is kept. Every refused finding is named with its remedy in one message.
7. Compute the changed lists (3.3).
8. Run planGateErrors in memory on the folder plus the candidate record. Any remaining refusal outside the classes above is named.
9. Write and commit the next REFRESH-PLAN-<n>.md when there is at least one clean move and either the fresh clean move set (finding id, file, from-line, to-line) differs from the latest record's move set, or the latest record's Ground commit, grounder sha or Plan line differs from the current ones. When the move set and those three are all equal, nothing is written; the Board sha is not part of the key.
- The record is written once: a temp name carrying the pid, then a hard link onto the next free number. On EEXIST the run re-reads the folder. If the winner's record holds the same move set, the step is taken as done. Otherwise the next free number is taken. The temp file is unlinked on every path, success and failure alike.
- It is added and committed as the one file, in the commitPhase form (rule-lists.mjs:929-951), with the message "docs(08_agents): plan review refresh for task-N after the board moved to <sha9>", through the real hooks.
- On a refused commit, the new file is removed only when `git cat-file -e HEAD:<file>` fails.
- board-commit.zsh (:13-14, `git add backlog` then a commit with no pathspec) could sweep the staged file into a board-edits commit between the add and the commit. That window is accepted. The file is then kept, and board-commit.zsh is not changed.
10. Run the launch dry run and pass on its exit code.
Exit 3 when any finding or lens is owed, after the clean moves are committed. --dry-run writes nothing.
Tests:
- check-lane-close.logic.test.ts:
- RP1: a clean moved quote gives one move. Refused cases: a gone quote, a doubled quote, a missing file, a quote surviving only in a comment, and a from-line inside a changed hunk.
- RP2, red today: a stale cite plus a matching record passes. A record for another grounder sha or Ground commit is ignored. A record whose from-line never held the quote is ignored. A record whose to-line lacks the quote is refused. A record with another Plan line is ignored.
- RP-real, read-only, skipped when objects are absent: repointCites at 430df22e1 counts tasks 485, 132 and 524 by class (clean, gone, changed hunk).
- backlog-lane.logic.test.ts:
- RF1, red today (exit 2): lines inserted above a cited line; refresh commits REFRESH-PLAN-1.md, the launch dry run passes, and GROUNDER-PLAN.md is unchanged.
- RF2: a second move gives -2, with from-lines equal to the grounder's own.
- RF3: a gone quote plus a clean move: the move is committed and exit 3 names the id.
- RF4: a changed card is refused, naming both hashes.
- RF5: a changed list: the record is committed and exit 3 names the list and --remake.
- RF6: the gate passes: no file, and the dry run's exit is passed on.
- RF7: a whitespace-only rewrap: nothing re-made, and the gate passes.
- RF9: a committed record and a refused dry run give exit 3; the rerun prints the refusal again and exits 3.
- RF10: a record already committed by the board job is kept after a refused commit.
- RF11: an unchanged second run writes no new record.
- RF12: a second fold moves the same quote again: -2 is written with the new to-line, and the gate passes.
- RF13: two refresh runs for one card at once: one record per distinct move set, and no .tmp file left.
- RF14: a dirty or uncommitted GROUNDER-PLAN-2.md is refused at step 3, naming it, and nothing is written.
- Commit 4:
- RM1: --remake with the --review-bin stub re-makes only the changed list's files, names the owed GROUNDER-PLAN-<n>.md, and the gate passes after a good -2 is saved.
- RM2: no changed list gives "nothing to re-make".
- RM3: joined form is refused.
- RM4: the second of two calls fails; the folder is byte-identical and the exit is 3.
- RM6, read-only real history: surface-136 at 430df22e1 differs from task-485's committed input.
- RM7: the second rename fails: the moved files are renamed back, or, when the rollback also fails, the mixed files are named and the exit is 3.
Acceptance:
- After a fold, every waiting plan whose quotes all move cleanly passes the launch gate through the tool alone (task-524 today).
- A plan with a gone, doubled or changed-hunk quote, or a changed list, gets every clean move committed, and every owed id and lens named. --remake re-makes only the changed lens. It then owes one separate grounder ruling, saved through save-report under the next number, and reaches the gate with no file copied by hand. Owed today: tasks 485 and 132.
- No grounder file is written by anyone but its grounder.

4. Item D
D4, plan-prep and save-report refuse during a live fold (commit 3):
- One exported lock decision, foldLockState(lockPath, now) in rule-lists.mjs (after :975), using the takeLock rule:
- a lock with no pid and younger than LOCK_STALE_MS is held;
- a live pid (EPERM counts as alive) whose ps start time matches is held;
- a live pid whose ps start time cannot be read (ps fails or prints nothing, the empty string startOf returns at backlog-fold.mjs:613) is held too, never read as a recycled pid; its refusal says the start time could not be read, retry in a minute;
- a dead or recycled pid is not held.
- takeLock (backlog-fold.mjs:627-638) calls it, through the :20 import. A live pid with an unreadable start time is therefore refused, not taken over (today :635 would take a live lock over when ps fails). LOCK_STALE_MS moves with it; backlog-fold.mjs re-exports it so tests that import it keep working.
- liveFoldError(root) refuses when the root's MERGE_HEAD exists or foldLockState says held. The refusal text: "a fold run holds the lock <path> (<age> old), retry in a minute". There is no parent-pid exception: the refresh runs outside the lock (section 5).
- It is called in planPrep for every phase before any write or commit (after :707, dry runs excepted) and in saveReport after the station lock (:999-1000).
- RF8 pins an empty young lock (held), a recycled pid (not held), a live foreign pid (held), a live pid whose stub ps prints nothing (held, naming the unread start time), a dead pid (not held), and MERGE_HEAD, for review, post, commit, refresh and save-report.
E1, the fold's board status file (commit 5):
- waitingCards(board): the LATER or WAITS cards with GROUNDER-PLAN.md at HEAD, with the lane read from the base file's Lane header (the backlog-next.mjs:72-73 form). One function serves both the refresh and the status file, so the two cannot drift (Q3).
- Written after the refresh step, whole, through a temp name and a rename, to ~/Buildo-scratch/backlog-pilot/BOARD-STATUS-FOLD.txt (not BOARD-STATUS.txt).
- Header line: "board <sha read before the refresh> at <ISO time> push <verdict from a new pushState(); pushCheck :141-156 untouched>".
- Then "head after refresh <sha>".
- Then per card: id, lane, "gate ok" or "refused n: <first refusal>", and "refresh: <committed sha | nothing | refused: first line | timed out after <ms> | owed: ids, lenses>". A read error is that card's line.
- The same lines go in the run's dated file. The status write never changes the exit code. When the temp write or the rename fails, the fold prints one stderr line, status not written: <first line of the error>, and unlinks the temp, leaving the old file (as writeRun does at :687). --dry-run writes nothing.
- Tests:
- FQ-E1a: refused after a rule-list fold; no line for a card with no review folder.
- FQ-E1b: a read error is written as that card's line.
- FQ-E1c: --dry-run writes no file.
- FQ-E1d: the pilot folder is unwritable: one stderr line, no temp left, exit unchanged.
E3, the launch printout (commit 6):
- backlog-lane.mjs :94, in place, calls launchStatus(board) (at the file's end). It prints to stdout, before the gate's line:
- "push: <clear | blocked: lane task stage; ... | unread: ...>";
- "waiting cards: <time>, <k> refused", or "waiting cards: board moved since <sha9>" when the file's "head after refresh" sha is not the HEAD.
- Nothing is printed for a missing or unparseable file. No refusal is added.
- stderr stays plan-gate lines only, so LG1 (backlog-lane.logic.test.ts:1694) stays green.
- Tests: LE3a, LE3b, LE3c.
The three real-history tests (commit 7): FQ-D2r, FQ-D3r and FQ-D4r, as in the card note (3). Each is skipped when absent and writes no object; all eight objects exist at 430df22e1.
The four LOW piles of task-527 round 2 (commit 7):
- (a) foldNext :723-725: a landPlan exit 3 skips that lane as a refused candidate, kept in refusals and logged, with no marker, and the run goes on. The run exit becomes 0 on purpose when lanes landed (today it is 3, "nothing written"). Test FQ-N12.
- (b) The marker catch (:724) takes only EEXIST. Any other error is said and added to the summary line as "marker not written, will retry" (an unwritten marker means the same failing merge is retried every 1200 s). Test FQ-N13.
- (c) The --lane lock refusal (:400-401) writes the dated file. Test FQ-O4.
- (d) The dead `from < 0` guard (backlog-fold.logic.test.ts:800) is removed.
The two open facts of task-527's close are left, named for a later tooling card:
- A throw out of fail() needs a test-only seam no ruling names (DoD 8).
- The takeLock takeover race needs a rename-based takeover, a design change of a ruled lock.
Card note (5) is moot: FQ-N3b, FQ-N10, FC7 and FC8 landed in task-527.

5. The refresh step after a fold (commit 5)
- The refresh is a separate step outside the fold's lock, ruled from the rules: the fold's own writes are its merge commits (Spec 137 :218, "writes neither").
- --next and --lane run refreshWaiting after the fold lock is released, in the same process (no new job), unless the run refused its start (STOP, station, merge, lock) or failed (exit 1).
- The trigger is per card: every run, each waitingCards card whose planGateAt refuses gets one child, `node <scripts/analysis>/rule-lists.mjs plan-prep refresh --task <id> --lane <lane> --board <board>`. It is never run with --remake (Q1). A passing card costs no child. A refusal that wrote nothing is simply retried on the next tick.
- Each child is spawned detached in its own process group and bounded by CHILD_MAX_MS.commit, because it commits. On expiry the group is killed, and the card's line says "timed out after <ms>". The fold removes no lock; startRefusal (:644) names a stale index.lock at the next start.
- Each child is registered with the SIGINT/SIGTERM handler (:375). A signal stops further children and waits for the running one.
- The children pass D4 only when no merge or other fold is live. Otherwise they refuse and the next tick retries.
- Lines: "station owed on <last landing sha>" keeps its meaning, and "board head after refresh <sha>" is printed when a refresh committed.
- The header comment at :10 gains: "After a run, a separate refresh step outside the lock runs rule-lists.mjs plan-prep refresh for waiting cards whose launch gate refuses; it is the only other writer." The F7 word list is unchanged.
Tests:
- FQ-RF: a landing that moves a waiting card's cited line ends with REFRESH-PLAN-1.md committed after the merge, both station lines printed, "gate ok refresh: committed" in the status file, and exit 0. A gone quote gives "refresh: owed: <id>" and exit 0.
- FQ-RF2: an index lock refuses the child; a later tick with nothing landed and an unchanged head retries and commits.
- FQ-RF3: a stub child sleeps past a small bound: the group is killed, the line says "timed out after", and exit 0.
- FQ-RF4: SIGTERM during a child: no further child, and the running one finishes.
- FQ-RF5: the fold lock file is absent while the child runs.

6. Spec 137 text
(a) :212, appended after "writes it once": "; a later file of the same kind is saved under the next number (GROUNDER-2.md, GROUNDER-PLAN-2.md, FOLD-CHECK-2.md), only when the first exists, and the checks read the highest number (§7.7)".
(b) New section after :238: "### 7.7 After a fold: waiting plans, the status file, successor names", with a dated note (M-246; task-528, lane mctools528; operator, verbatim, RR-0945 "yes to all - oh god another tooling card", RR-0946, RR-0962, RR-0968; grounders Sonnet-Rule-R79, Sonnet-Rule-F519, Sonnet-Route-P519, Sonnet-Rule-PG528). It says:
- After a run, outside its lock, the fold runs plan-prep refresh for each waiting card whose launch gate refuses, writes the gate, push and refresh result of every waiting card to ~/Buildo-scratch/backlog-pilot/BOARD-STATUS-FOLD.txt, and the launch prints the push check and that file's state before its gate result.
- The refresh re-points a grounder's cite only when the quote was on the cited line at the grounder's commit and the diff maps that line to one line holding it, in its own record REFRESH-PLAN-<n>.md, which the gate re-proves. It never writes a grounder's file.
- A gone, doubled or changed quote, or a changed rule list, owes one separate grounder ruling, saved as the next GROUNDER-PLAN-<n>.md; --remake re-makes only the changed list's lens, on demand.
- plan-prep and save-report refuse while a fold's merge or run lock is live.
- With several merge bases the fold takes the one on the lane's first-parent chain for R6, R9 and the generated-file resolution, after proving no board card edit was overwritten; R8 keeps the plain base.
The rule-lists page cannot move with Spec 137, because no row of rule-lists.json attaches queue-137. page --check at commit decides for every other edit, and the page stays on the Files line as the card names it. The running task-521 also names it; this card writes it only if page --check fails at a commit, and a fold resolves a generated-file conflict by its writer.

7. What this card must not change, and the proof
Not changed:
- R1 to R5, R7 (:208-212) and R8's base;
- verifyParents and the merge call (:292);
- D1 to D4 of task-527;
- pushCheck and the four close keys;
- the gate's checks other than the cited-line read and the file names read;
- save-report's checks per kind (plus the successor rules of section 2);
- .husky/*, Spec 08, rule-lists.json, board-commit.zsh, backlog-next.mjs;
- the round-line format.
Legacy folders, read on purpose under the new rule: docs/reports/lanes/2026-11-20/BL-GROUND holds GROUNDER.md and a hand-placed GROUNDER-2.md, so --outcomes now reads -2. BL-COMPLY3 holds GROUNDER-2.md alone, so --outcomes now says "is missing". No gate re-reads a closed lane. CL-S5 pins both.
Tests that stay green unchanged:
- backlog-fold.logic.test.ts: F1-F23, FW, FQ-* of task-527 incl. FQ-L, FQ-E4, F7.
- check-lane-close.logic.test.ts: the whole file.
- backlog-lane.logic.test.ts: L2, L3, LG1, NX2, SV1-SV10.
- backlog-brief.logic.test.ts: SP1, SP2, SP4, KT1, KT2, GF2, and the pins at :231-238 and :253.
- backlog-next, board-jobs, hooks-composition (T2).

8. Item E: a station-shell guard: left out (ruled Q4: no)
hooks-composition.infra.test.ts:522-526 and T2 (:562-568) hold RR-0370 option C's "no function and no branch", and .husky is protected. The remedy is the operator's own station.sh, outside the repo, run under bash.

9. Commits, size, lens set
Every commit carries Task: task-528 and Operator-Ruling: RR-0945, RR-0946, RR-0962, RR-0968. Each is red first, with evidence in the lane folder, and no row id appears in a message. Commits 2 and 3 change protected paths and land before the close.
1. fix(137_mcqueue): the fold takes the merge base on the lane's first-parent chain for R6, R9 and the generated files, after proving no card edit was overwritten (task-528 commit 1, C).
2. fix(137_mcqueue): numbered successor names for grounder and fold-check files, one name rule read by the close, the gate, plan-prep, save-report and the grounder brief (task-528 commit 2, B).
3. fix(137_mcqueue): plan-prep refresh re-points cites the diff maps, in its own record the gate re-proves, and plan-prep and save-report refuse during a live fold (task-528 commit 3, A mechanical and D4).
4. fix(137_mcqueue): plan-prep refresh --remake re-makes only the rule list lenses whose text changed, all or nothing (task-528 commit 4, A lens).
5. fix(137_mcqueue): after a fold a separate refresh step outside the lock refreshes waiting plans and writes the board status file; Spec 137 7.7 (task-528 commit 5, E1).
6. fix(137_mcqueue): the launch prints the push check and the waiting cards' status before the plan gate (task-528 commit 6, E3).
7. fix(137_mcqueue): three real-history fold tests and the four task-527 round 2 piles (task-528 commit 7).
Size: 130,000 to 200,000 review characters, derived from task-527's measured 138,742 and the added folds, UNVERIFIED. Three review parts are planned. Spec 137 7.1 (137_mcqueue.md:209) gives about 80,000 a part with one size ruling per card. RR-0968 is that ruling, and RR-0947 is the precedent for extra parts. All seven commits stay. Only a review past five parts, about 400,000 characters, comes back to the operator, with the cut proposed.
Lens set (rule-lists.mjs:278-287, type fix): plan error-paths; out code-review. The card needs milestone m-3 before launch.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
Known traps:
1: not applicable, no test count of the backlog-fold, check-lane-close, backlog-lane, backlog-brief or rule-lists tests is pinned in src, scripts or .husky (task-527's grep; export pins re-checked at 430df22e1)
2: applies, section 6: the rule-lists page cannot move with Spec 137 and stays on the Files line with its generator rule-lists.mjs page --write; the system map unchanged
3: applies, section 9: commit subjects carry no row id; M-246 only inside the Spec 137 note text
4: applies, section 0: every cite re-read at 430df22e1, task-521's re-issued files included; the running task-521 names none of this card's code or test files, and the shared generated page is handled in section 6
5: not applicable, no page-table key is added or removed and no golden, fixture or landing sample is edited in the repository
6: not applicable, no new tracked file under a chk3 component glob; REFRESH-PLAN and successor files are runtime records under docs/reports/reviews
7: applies, sections 2, 3.5 and 7: SV8's phrase kept, FQ-L, LG1 (E3 on stdout), F7's word list, T2, backlog-brief.logic.test.ts:231-238 and :253, GF2
8: applies, sections 3.4, 4 and 5: the card on disk for the Plan hash, the review folder and the ground commit at HEAD, MERGE_HEAD and the lock decision read at each write, the status file's head-after-refresh sha read at launch
9: not applicable, no golden member and no capture writer is touched by this card
10: applies, the Files line is written once in the Description; this plan refers to it
11: applies, sections 2 and 3.5: REFRESH-PLAN-<n> and every successor take the next number, written once; an unchanged refresh writes nothing; the status file is a view rewritten whole by rename
12: not applicable, the change has no user interface; tools, hooks and a status file only
13: not applicable, no placeholder copy is shown to a user; tool output lines only
14: applies, section 4: E1, E3, the three real-history tests, the live-fold refusal, the four piles and both open facts are built or named as left; F19 and F13 stay green

10. Risks
- The board-commit job can sweep a staged record into its own commit: the window is accepted, and the file is kept (RF10).
- A record from another round is ignored, being bound to the grounder file's sha and ground commit.
- A forged record can only re-point a line the diff maps and the gate re-proves.
- The close and the gate now import the name rule. A syntax error there blocks every commit, the fix included; the pre-commit typecheck and these tests guard it.
- The gate change touches every launch. A revert of commit 3 restores today's gate.

11. Ruled questions (Sonnet-Rule-PG528 section 4)
- Q1, no: the scheduled job never calls the review model; --remake stays on demand, and the status line names it owed.
- Q2: dropped (the size bound above).
- Q3, yes: one function, waitingCards.
- Q4, no: no shell guard.
- Refresh commits: not inside the fold's lock.
Operator questions: none.

Superseded plan review round 1: 33 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-528/GROUNDER-PLAN.md; triage docs/reports/reviews/task-528/TRIAGE-PLAN.md
Superseded round 1 plan-error-paths#1 HIGH folded The trigger is per c
Superseded round 1 plan-error-paths#2 MED folded Each child is spawne
Superseded round 1 plan-error-paths#3 MED folded the launch dry run i
Superseded round 1 plan-error-paths#4 MED folded --remake writes ever
Superseded round 1 plan-error-paths#5 MED folded One exported lock de
Superseded round 1 integration#1 MED folded The grounder brief p
Superseded round 1 integration#2 MED folded applyResolution (:55
Superseded round 1 integration#3 MED folded Any new CONFIRMED or
Superseded round 1 integration#4 MED folded Each child is regist
Superseded round 1 reality-check#1 HIGH folded Today that is task-5
Superseded round 1 reality-check#2 HIGH folded so after a perfect c
Superseded round 1 reality-check#3 MED folded a from-line inside a
Superseded round 1 reality-check#4 MED folded On the task-519 shap
Superseded round 1 reality-check#7 MED folded Only a review past f
Superseded round 1 regression#1 MED folded a landing merge is f
Superseded round 1 regression#2 HIGH folded the quote (squashed,
Superseded round 1 regression#3 MED folded It refuses a changed
Superseded round 1 regression#4 MED folded plan-prep post (:853
Superseded round 1 regression#5 MED folded It keeps every GROUN
Superseded round 1 regression#6 MED folded The refresh is a sep
Superseded round 1 regression#7 MED folded The v1 is-ancestor s
Superseded round 1 regression#8 MED folded There is no parent-p

Plan review round 1: 31 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-528/GROUNDER-PLAN.md; triage docs/reports/reviews/task-528/TRIAGE-PLAN.md
plan-error-paths#1 HIGH folded either the fresh cle
plan-error-paths#2 MED folded If the winner's reco
plan-error-paths#4 MED folded is held too, never r
plan-error-paths#5 MED folded must be the same nam
integration#1 MED folded The grounder brief p
integration#2 MED folded applyResolution (:55
integration#3 MED folded Any new CONFIRMED or
integration#4 MED folded Each child is regist
reality-check#1 HIGH folded Today that is task-5
reality-check#2 HIGH folded so after a perfect c
reality-check#3 MED folded a from-line inside a
reality-check#4 MED folded On the task-519 shap
reality-check#7 MED folded Only a review past f
regression#1 MED folded a landing merge is f
regression#2 HIGH folded the quote (squashed,
regression#3 MED folded It refuses a changed
regression#4 MED folded plan-prep post (:853
regression#5 MED folded It keeps every GROUN
regression#6 MED folded The refresh is a sep
regression#7 MED folded The v1 is-ancestor s
regression#8 MED folded There is no parent-p
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-08 (orchestrator; carried from task-527 by the size ruling of plan grounder Sonnet-Rule-PG527, ~/Buildo-scratch/lanes-20261208/planners/GROUNDER-PLAN-527.md, and PLAN-527-v3 section 11; operator RR-0946 item 2: E1 moves here with E3). This card also carries, beside the plan refresh with successor file names (RR-0945 item 2):
(1) E1, the fold's board status file. After each landing, --next and --lane call planGateAt (check-lane-close.mjs:897-909, dynamic import as backlog-next.mjs:59) on every LATER or WAITS card with docs/reports/reviews/<id>/GROUNDER-PLAN.md at HEAD, lane from its Lane header. The result is for the card as on disk and the review folder at HEAD (readItems). The fold rewrites ~/Buildo-scratch/backlog-pilot/BOARD-STATUS-FOLD.txt whole, through a temp name and a rename. It is not BOARD-STATUS.txt, which auto-board.zsh rewrites. The file holds a header line (board sha, time, push check) and one line per card (id, lane, gate ok or refused n, first refusal). A read error becomes that card's line, and the fold still exits 0. --dry-run writes nothing. Tests FQ-E1a to FQ-E1c. Spec 137 7.4 status-file clause.
(2) E3. The launch command (backlog-lane.mjs gate block :91-94) prints "push: ..." from a new pushState() export of backlog-fold.mjs (pushCheck untouched) and "waiting cards: ..." from the E1 file before the gate result. It prints no status for a missing or unparseable file and adds no refusal. Tests LE3a to LE3c. Spec 137 7.2 sentence.
(3) The real-history read-only tests FQ-D2r (13fcaa2b3/daae44441), FQ-D3r (ec9039cf9..daae44441 at head 8fe7d41a3: steps 5d95ed2b2, 1ef17af2d) and FQ-D4r (217f9d763/0dbc9a6cf), each it.skipIf the objects are absent, writing no object.
(4) plan-prep and save-report refuse during a live fold: rule-lists.mjs checks MERGE_HEAD and <board git dir>/backlog-fold.lock before any write or commit, not only index.lock (rule-lists.mjs:928).
(5) Next to move here if task-527's measured review stop trips: FQ-N3b, FQ-N10, then FC7 and FC8.

Dated note 2026-12-08 (orchestrator, not a ruling; planner hand-back ~/Buildo-scratch/lanes-20261208/planners/planner-528.txt.last): PLAN-528-v1 is on the card. Note (5) above is moot: FQ-N3b, FQ-N10, FC7 and FC8 landed in task-527. Carried here from task-527's close: the R6 base for a lane whose commit 0 already landed (item C; grounder Sonnet-Rule-F519; the task-519 hand fold of RR-0961), the successor names (item B; grounder Sonnet-Rule-R79; the one-time copy of RR-0958), and the four round 2 low findings. Left, named for a later card only on the operator's word: a test for a throw out of the fold's own failure path, and the dead-run-lock takeover race. The planner's questions Q1 (the scheduled job never calls the review model), Q3 (one function picks the cards and writes the status file) and Q4 (no shell guard in the push checks; RR-0370) go to the plan grounder.

2026-12-08 taken on the board at lane launch (lane mctools528, worktree /Users/brettpreston_macmini/Buildo-wt-mctools528, branch wf2/mctools528), RR-0240

2026-12-08 lane mctools528 commit 1 (C): foldBase (backlog-fold.mjs, after walkPast) reads git merge-base --all and takes the base on the lane tip's first-parent chain; R6, R9, applyResolution, the walk and foldProof read it, R8 keeps the plain base; cardEditRefusal with several bases requires the landing merge and no board card edit before it. Tests FQ-C1, FQ-C1 (generated), FQ-C1 (R8), FQ-C1b to FQ-C1e, FQ-C1r, FQ-C1r2; red evidence red-1.out in the lane folder.

2026-12-08 lane mctools528: commit 1 (C) landed at 9e32a99f2 through the real hooks (red: 8 of the 9 new tests failed on the old code, FQ-C1b passes both ways as the guard it is; green: 511 passed in the related run). The launch review context context-r4.md is committed with the work.

2026-12-08 lane mctools528 commit 2 (B): rule-lists.mjs exports RECORD_RE, latestRecord and nextRecord after stationLockError; the close (check-lane-close.mjs:744, :747), the gate (:831, :838, :865), --outcomes (:1228, :1266), laneStage (backlog-fold.mjs:88), plan-prep --new-round (:820, :834), post (:853), commit (:932), save-report and the grounder brief (backlog-brief.mjs:257, :275, :276) read through them, every edit in place. save-report saves GROUNDER-<n>.md, GROUNDER-PLAN-<n>.md and FOLD-CHECK-<n>.md only after the base and under the next number, keeps the base's Lane header, refuses a changed verdict word on an unchanged lens output or seat report, prints the ids whose cite moved, and names the next name on an existing name or a lost race (pid temp name). Spec 137 :212 gains the successor sentence. Tests CL-S1 to CL-S5, PG-S1, SV11 to SV15 (task-528), BN-S1, NR-S, NR-S2, RM5, BR-S1, BR-S2, FQ-ST.

2026-12-08 lane mctools528 commit 3 (A mechanical and D4): plan-prep refresh (a phase of planPrep, its body refreshPhase after the name rule block of rule-lists.mjs) re-points a ruled plan's cites by the one rule repointCites/proveMove (the quote on the from-line at the ground commit, the -U0 diff maps the line outside any changed hunk, the quote on that line and no other, the boilerplate rule) into its own record REFRESH-PLAN-<n>.md, commits it through the real hooks and runs the launch dry run; the gate (check-lane-close.mjs refreshMoves, grounderErrors moved) re-proves every move by its own git reads. foldLockState and liveFoldError (rule-lists.mjs) are the one lock rule: takeLock reads it, and plan-prep (every phase, dry runs excepted) and save-report refuse during a live fold. Tests RP1, RP2, RP-real (check-lane-close), RF1 to RF7, RF9 to RF14 and RF8 (backlog-lane); red evidence red-3.out in the lane folder.

2026-12-08 lane mctools528 commit 4 (A lens): plan-prep refresh --remake re-makes only the rule list lenses whose text changed (changedLists, the gate's own whitespace-free test, one exported copy that refresh and --remake read), with the lens-input and review argv of plan-prep review (reviewTools and reviewCalls at module level; :772-:775 and :779 edited in place, no line moves) on the newest committed context-rN.md, under .remake-<pid>- temp names in the folder; renamed in only after every call, the REVIEW header and VERDICT check and lensCountErrors pass, in a fixed order with the old files set aside; a failed call or rename leaves the folder byte-identical (renamed back), or names the mixed files when the rollback fails; exit 3. A joined-form review is refused naming --new-round. Tests RM1 to RM4, RM6 (real history, read only), RM7; red evidence red-4.out in the lane folder.

2026-12-08 lane mctools528 commit 5 (E1, section 5, Spec 137 7.7): backlog-fold.mjs runs a refresh step after the fold lock is released, on --next (every run that neither refused its start nor failed; dry runs excepted) and --lane (after a landing): waitingCards (LATER or WAITS cards with GROUNDER-PLAN.md at HEAD, lane from its Lane header) and, for each whose planGateAt refuses, one detached child rule-lists.mjs plan-prep refresh (never --remake) in its own process group bounded by CHILD_MAX_MS.commit, stopped from further children by SIGINT or SIGTERM; pushState gives the push verdict with pushCheck's reads (pushCheck unchanged); the status file ~/Buildo-scratch/backlog-pilot/BOARD-STATUS-FOLD.txt is rewritten whole by temp and rename (header, head after refresh, one line per card), the same lines go in the dated file, and a failed write is one stderr line. refreshBin is the test-only seam of foldNext and refreshWaiting. Tests FQ-RF, FQ-RF (gone quote, --lane), FQ-RF2 to FQ-RF5, FQ-E1a to FQ-E1d; red evidence red-5.out in the lane folder.

2026-12-08 lane mctools528 commit 6 (E3): the launch (backlog-lane.mjs :94, in place) calls launchStatus(board) (at the file's end), which prints on stdout before the plan gate's line "push: <clear | blocked: ... | unread: ...>" from backlog-fold.mjs pushState and "waiting cards: <time>, <k> refused" or "waiting cards: board moved since <sha9>" from ~/Buildo-scratch/backlog-pilot/BOARD-STATUS-FOLD.txt; nothing for a missing or unparseable file, and no refusal is added. Spec 137 7.7 gains the launch clause on its note line. Tests LE3a, LE3b, LE3c; red evidence red-6.out in the lane folder.

2026-12-08 lane mctools528 commit 7: the three real-history reads and the task-527 round 2 piles. FQ-D2r (13fcaa2b3/daae44441: the 107 paths git merge-tree reads as conflicted are the both-sides paths inside generatedSet(head), each takes the board's copy through resolveGenerated; the 6 both-sides paths outside it merge clean), FQ-D3r (ec9039cf9..daae44441 at 8fe7d41a3: 28e059388 walked past, steps 5d95ed2b2 and 1ef17af2d) and FQ-D4r (217f9d763/0dbc9a6cf: the landing sample changed on the lane side only; the lane blob holds the fill, the board blob 53c8553ea does not), each skipped when an object is absent; the git merge-tree --write-tree reads run in a throw-away bare repository that borrows the objects through objects/info/alternates, so no object is written into the repository (FQ-D3r asserts the throw-away store stays empty). walkPast is exported in place on its own line (backlog-fold.mjs:618), nothing more (route ruling Sonnet-Rule-R528G point 1); the test repeats the loop of planFold with the exported prereg-name.mjs patterns. Piles: (a) foldNext: a landPlan exit 3 skips that lane as a refused candidate, logged, no marker, the run goes on (exit 0) FQ-N12; (b) the marker catch takes only EEXIST, any other error is said and added to the summary as marker not written, will retry FQ-N13; (c) the --lane lock refusal writes the dated file FQ-O4; (d) the dead from < 0 clause removed inside the FQ-M helper on backlog-fold.logic.test.ts:800, the line kept so FQ-L stays at :871 (ruling point 2). Red evidence red-7.out in the lane folder.

2026-12-08 review size (the size decision logged by the orchestrator in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5243, orchestrator log of 2026-12-08 night on RR-0968 and the same-night task-531 precedent, an orchestrator log, not operator words; this card's one size decision): the whole-range diff measured 213,673 characters at f8c5c9c8e (check-lane-close.mjs --review-diff task-528; ten files), over the plan's derived 130,000 to 200,000; the output review runs on the whole range at the default 120,000 bound in the parts the lens-input tool cuts (three expected), the bound not raised, nothing exempt, no further card.

2026-12-08 output review round 1 (lane mctools528): after STATION PASS f8c5c9c8e (~/Buildo-scratch/push-station/pass/f8c5c9c8ea0ba5acf9d14b10143ce796f929582d.pass), the code-review lens on the whole range (10 files, 213,673 characters) in three parts at the default bound, nothing exempt, by this card's one size decision (MORNING-DECISIONS.md:5243); context docs/reports/reviews/task-528/context-r5.md; inputs p1 49,543, p2 70,497, p3 95,436. Part 2's first run returned no review text (the model's 65,536 output tokens all spent on reasoning; kept outside the repo) and was run again once. 14 findings (MED 4, LOW 7, NIT 3; no CRITICAL or HIGH) in docs/reports/lanes/2026-12-08/mctools528/FINDINGS.md, untriaged. Grounder owed (a separate grounder, not this lane).

Dated note 2026-12-08 (lane mctools528, task-528; a correction of a test list line, not a ruling). Replace, quoted: 'every path changed on both sides is inside generatedSet(head)' (the FQ-D2r line of the task-527 card). On the real history (head 13fcaa2b3, T daae44441, fold base 1ef17af2d) 113 paths changed on both sides, 6 of them outside the generated set, and those 6 merge clean. FQ-D2r asserts instead that the 107 paths git merge-tree reads as conflicted are exactly the both-sides paths inside generatedSet(head), that none of the 6 is conflicted, and that resolveGenerated takes the board's copy for each. That is the rule the fold enforces (R9: a conflict outside the generated set refuses). rule-lists.mjs :743, :772-:775 and :779 were edited in place, with no line moved, in commit 4.

2026-12-08 session 8: grounder Sonnet-Rule-OG528 ruled the 14 round-1 findings (8 CONFIRMED, 6 REJECTED; 0 CONFLICT). Confirmed, all LOW or NIT, every fold line pile: out-code-review-p1#2 and p1#3 (lens MED, ruled LOW), p2#3, p2#4 (LOW), p1#7, p3#1, p3#2, p3#3 (NIT). Rejected on the code: p1#1, p2#1 (the lens MEDs), p1#4, p1#5, p1#6, p2#2. No MED confirmed, no operator question, no fix commit: the eight ids are piled in TRIAGE.md (check-lane-close.mjs --outcomes: checked 8 ids). GROUNDER.md placed once by save-report (sha256 985063a86bc2) in docs/reports/lanes/2026-12-08/mctools528/. The grounder's difference 1 note above is added as it gives it, with the optional difference 7 sentence.

2026-12-08 close (lane mctools528): round 1 grounder Sonnet-Rule-OG528 at 68ada45ef: 8 CONFIRMED all LOW or NIT, piled (p1#2, p1#3, p2#3, p2#4 LOW; p1#7, p3#1, p3#2, p3#3 NIT), 6 REJECTED; no CRITICAL, HIGH or MED, no fix commit, no round 2 (round 1 resolves CRITICAL, HIGH and MED; none confirmed). GROUNDER.md placed once by save-report (124e73126). STATION PASS on f8c5c9c8e, after which only records changed. Acceptance 1 to 9 ticked with the evidence in the Final Summary (3 and 4 on fixture boards; the open facts are named there). DoD 6 (queue row) is the orchestrator's; DoD 9 and 10 left open (the card names no principles; the close-out reply is the hand-back). Not folded.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-528: commits 9e32a99f2 (C, the fold's merge base on the lane's first-parent chain), 8b77600d2 (launch context), 4128aa3a1 (B, numbered successor names), bdbc4c85e (A mechanical and D4), 4f9c4fdcb (A lens, --remake), 343aef6c6 (E1, the refresh step and the status file; Spec 137 7.7), 0d078b672 (E3), f8c5c9c8e (the three real-history tests and the four task-527 round 2 piles; STATION PASS ~/Buildo-scratch/push-station/pass/f8c5c9c8ea0ba5acf9d14b10143ce796f929582d.pass), 68ada45ef (review round 1 records, three parts at the default 120,000 bound by this card's one size decision, MORNING-DECISIONS.md:5243), 124e73126 (round 1 grounder Sonnet-Rule-OG528 and TRIAGE.md); hooks green on every work commit, red then green per commit (lane scratch red-1.out to red-7.out, green-1.out to green-7.out). Acceptance evidence: 1 FQ-C1, FQ-C1b, FQ-C1e, FQ-C1r; 2 BN-S1, BR-S1, BR-S2, NR-S2, RM5; 3 RF1, RF6, RF7, RP1, RP2, RP-real; 4 RF3 to RF5, RF9 to RF14, RM1, RM4, RM6, RM7; 5 RF8; 6 FQ-E1a, FQ-E1d, FQ-RF2 to FQ-RF5; 7 LE3a to LE3c; 8 FQ-D2r, FQ-D3r, FQ-D4r, FQ-N12, FQ-N13, FQ-O4, the open facts named in the plan; 9 measured 213,673 characters in three parts (above the derived 130,000 to 200,000; under five parts). Open facts, not passes: plan-prep refresh and the refresh step have run only on fixture boards, never on the real board or on tasks 524, 485 and 132; FQ-D2r reads 'changed on both sides' as conflicted (the dated note above).

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 8 pile; grounder docs/reports/lanes/2026-12-08/mctools528/GROUNDER.md; triage docs/reports/lanes/2026-12-08/mctools528/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
