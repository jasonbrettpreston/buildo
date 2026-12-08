---
id: TASK-528
title: >-
  TOOLS.REFRESH - after a fold the tool refreshes each waiting plan's review
  records (moved line cites, re-made rule list lenses, successor file names);
  only new findings go to a grounder
status: LATER
assignee: []
created_date: '2026-12-08T17:49:00Z'
updated_date: '2026-12-08T22:54:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies:
  - TASK-527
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
Plan: PLAN-528-v1 (board head 178bb4fef), in the Implementation Plan field. Planner's size estimate: about 131,000 characters, range 110,000 to 165,000, two review parts (UNVERIFIED). Size ruling RR-0968 (operator, verbatim, "we do have the option of expanding the size first and then expand to another card - if expansion to a reasonable level fails then add the card as a lat resort"): over the two-part size the review takes more parts over the whole change; a further card is the last resort.
Files: scripts/analysis/backlog-fold.mjs, scripts/analysis/backlog-lane.mjs, scripts/analysis/rule-lists.mjs, scripts/hooks/check-lane-close.mjs, docs/specs/00-architecture/137_mcqueue.md, docs/reports/generated/rule-lists-by-kind.md, src/tests/backlog/backlog-fold.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 C: a lane whose leading pre-registration step already landed folds its remaining steps with the tool, no R6 refusal and no re-planned step; a board edit of the card after that step is still refused (FQ-C1, FQ-C1b, FQ-C1r)
- [ ] #2 B: a lane or plan grounder whose cites moved saves a corrected whole file under the next number through save-report; the close, the gate and the outcomes check read the highest number with every check the same (SV11, SV12, NR-S, CL-S1 to CL-S3, PG-S1, FQ-ST)
- [ ] #3 A: after a fold that only moves lines every waiting plan passes the launch gate again through the tool alone, in a record of the tool's own that the gate re-proves; no grounder file is written by anyone but its grounder (RP1, RP2, RF1 to RF7)
- [ ] #4 A: after a fold that changes a rule list's text the tool re-makes only that list's lens on demand and names the grounder file owed; every refusal names the finding or list and the remedy (RM1 to RM3)
- [ ] #5 D4: plan-prep and save-report refuse while a fold's merge or run lock is live (RF8)
- [ ] #6 E1: after a landing the fold refreshes the waiting plans and writes its status file with each waiting card's gate and refresh result; a refresh refusal does not change the fold's exit (FQ-RF, FQ-E1a to FQ-E1c)
- [ ] #7 E3: the launch prints the push check and the waiting cards' status before the plan gate result and adds no refusal (LE3a to LE3c)
- [ ] #8 The three real-history fold tests and the four task-527 round 2 low findings are built (FQ-D2r, FQ-D3r, FQ-D4r, FQ-N12, FQ-N13, FQ-O4)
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
PLAN-528-v1: TOOLS.REFRESH, after a fold the tool refreshes each waiting plan's review records (moved line cites, re-made rule list lenses, successor file names); only new findings go to a grounder
Board HEAD 178bb4fef80a617c50693072cc5f4ab4bd973898. Every cite below was read at that head. Type fix. Lane mctools528. Lane folder docs/reports/lanes/<date>/mctools528/. The Files line is the card's Description, written once there; this plan refers to it and never repeats it.
Rulings: RR-0945 item 2 (operator, verbatim, "yes to all - oh god another tooling card": a second tooling card for the plan refresh after a fold, the freeze lifted for it, numbered successor names in place of write-once); RR-0946 item 2 (E1 moves here with E3); RR-0962 ("After 519 we use the new tooling": every fold goes through the tool, and a lane the tool refuses is fixed on the tool side); RR-0964 ("task 528 should be moving right now"); RR-0958 (the task-79 hand copy, once, with the permanent fix here); grounder rulings Sonnet-Rule-R79 (B), Sonnet-Rule-F519 (C), Sonnet-Route-P519 section 4 (A, ~/Buildo-scratch/queues-20261113/grounder-route519-1208.txt.last).
The measure: after a fold, a waiting card whose plan was reviewed reaches the launch gate again with no file copied by hand. Where a change is a judgement, the tool refuses and names the remedy. No step depends on someone remembering a practice.

0. Line-stable rule (keeps live cites true)
Cites into the files this card changes, re-read at 178bb4fef:
- backlog-fold.mjs:208-212 and :292 are cited by Spec 137 137_mcqueue.md:218, backlog-lane.mjs:173 and backlog-brief.logic.test.ts:163, and pinned by test FQ-L (backlog-fold.logic.test.ts:871).
- check-lane-close.mjs:57-70, :172-174, :604, :692-712, :1013-1015 and :1060 are cited by rule-lists.mjs:777 and :803, backlog-fold.mjs:415, :418 and :496, and 08_agents.md:497.
- backlog-lane.mjs:84 is cited by rule-lists.mjs:712. backlog-lane.mjs:191 and :192 are cited by verdicts in docs/reports/reviews/task-524/GROUNDER-PLAN.md, a waiting card the launch gate reads.
- 137_mcqueue.md :77, :78, :123, :125, :209, :212, :215 and :218 are cited by verdicts in the waiting GROUNDER-PLAN.md files of tasks 132, 521 and 524. Lines :220 to :238 are cited by closed records.
- .husky/pre-push-checks.sh:12 is cited by task-485's GROUNDER-PLAN.md. This card does not edit that file.
Therefore:
- backlog-fold.mjs lines 1 to 292: edits in place only, with no net line added or removed (the edits at :87-88, :205 and :235). New functions go below walkPast (:603).
- check-lane-close.mjs: no line is inserted or removed above :1106. The edits at :437, :473-479, :744, :831, :838 and :865 are in place. New functions go after reviewDiffCli (:1332) and before :1333. The edits at :1227-1228 and :1266, below :1106, are in place too.
- backlog-lane.mjs: the new import is a second statement on the same physical line :24, and the status print is appended to :94. The new function goes at the end of the file. :84, :173, :191 and :192 keep their numbers and text.
- Spec 137: :212 gains text appended to the same line (its quoted text stays on it). Every other new sentence goes in a new "### 7.7" section after the last line, :238. The 7.6 known-traps hash does not change, because knownTraps stops at the next heading (rule-lists.mjs:81) and squashes whitespace (:85).
- Spec 08 is not edited. Its sections 7 and 11 are the list agents-s7-s11, which task-524's plan review carries.
- rule-lists.mjs has no live line cite into it except rule-lists.json:24 ":866-874", which is already stale (page --check is now at :1124-1132). This card does not touch it, because the table is protected and the card does not name it.
Test FQ-L stays green unchanged.

1. Item C: the fold for a lane whose leading step already landed (commit 1)
Cause, from the real shape: the board 90559fdb9 and the lane tip 2f6949fbd have two merge bases. `git merge-base --all` prints d7895f848 (the board commit the lane merged into itself) and 36847260e (the lane's commit 0, already landed as fold step 1).
- planFold takes one base at backlog-fold.mjs:205 (`git merge-base head T`), which gave d7895f848.
- cardEditRefusal (:505-510) compares the card blob at the head (40e13c7c7) with the blob at d7895f848 (b7b096d61). They differ, so R6 refused.
- At 36847260e the card blob is 40e13c7c7, equal to the head's.
- The walk (:232-243) over mb..T would have re-planned 36847260e as step 1, and foldStep would have failed with "did not begin a merge" (:296).
Fix (grounder Sonnet-Rule-F519, both of its forms; the second guards the first):
- New export foldBase({ cwd, head, T }), below :603:
  - Run `git merge-base --all head T`.
  - With one base, return it (today's result, unchanged).
  - With several, return the base that lies on T's first-parent chain, nearest to T (the lane's landed leading step).
  - If no base lies on that chain, return the one `git merge-base head T` prints (today's choice).
- :205, in place: `const mb = foldBase({ cwd: board, head, T });`. R6, R8 (:215) and R9 (:225) read this base.
- :235, in place, in the same statement: a first-parent commit that is already an ancestor of the head is stepped past (`merge-base --is-ancestor c head`).
- foldProof (:744-753): its base read (:745) uses foldBase, so the close check proves the same base.
Tests (backlog-fold.logic.test.ts):
- FQ-C1, red today. The task-519 shape in a fixture:
  - The lane makes c0 (a prereg alone with the card). The board adds B1. The lane merges B1 (a proving merge), then does its work and closes.
  - Fold run 1 lands step 1, and the fixture pre-commit flag refuses step 2 (backed out by D1).
  - Run 2 today: exit 3 with "R6: ... was edited on the board after the branch point".
  - Run 2 after the fix: exit 0, one merge, the commit's parents [s1, T]. The dry run lists 1 merge, with sha T.
- FQ-C1b, the control: the same shape, but the board edits the card after step 1. R6 still refuses (exit 3, the same text).
- FQ-C1r, real history. It is read-only, skipped (it.skipIf) when the objects are absent, and writes no object.
  - foldBase gives 36847260e for head 90559fdb9 and T 2f6949fbd.
  - foldProof with the task-519 card path at 90559fdb9 returns null.
  - Today foldProof returns the R6 line.
Acceptance: a lane whose leading pre-registration step landed folds its remaining steps with the tool, with no R6 refusal and no re-planned step. A board edit to the card after that step is still refused.

2. Item B: numbered successor names (commit 2, protected paths: rule-lists.mjs, check-lane-close.mjs)
Ruled by grounder Sonnet-Rule-R79: accept GROUNDER-<n>.md (n of 2 or more) only when GROUNDER.md exists; the close reads the highest number; every check stays the same. The same mechanism serves the plan names GROUNDER-PLAN-<n>.md and FOLD-CHECK-<n>.md, which A needs (section 3) and which ends the task-519 placement by hand (E4, second part).
- New export latestRecord(names, stem), in check-lane-close.mjs after :1332:
  - Returns `${stem}.md` when no `${stem}-<n>.md` with n of 2 or more exists, or when `${stem}.md` is absent. A missing base therefore keeps today's "is missing" refusal.
  - Otherwise returns the highest-numbered name.
  - The pattern is ^STEM-([2-9]|[1-9]\d+)\.md$, so GROUNDER-PLAN-r1.md (the --new-round copy) and GROUNDER-A.md never count.
- check-lane-close.mjs, in place:
  - :744: the close reads textOf(latestRecord(names, 'GROUNDER')). The label in grounderErrors (:747) is the name actually read. The references check (:668) and the summary paths (:755) keep the base name, so no card edit is needed.
  - :831: the gate reads latestRecord(names, 'GROUNDER-PLAN').
  - :865: the gate reads latestRecord(names, 'FOLD-CHECK').
  - :1228 (--outcomes on a lane folder) and :1266 (--outcomes on a plan folder) read the highest too.
- rule-lists.mjs save-report (:976-1063):
  - NAMES (:984) accepts GROUNDER-<n>.md, GROUNDER-PLAN-<n>.md and FOLD-CHECK-<n>.md, each the same kind as its base. The usage text (:980) names them.
  - A successor is refused (exit 3, nothing written) unless the base exists and n is the next number (the base counts as 1).
  - An existing name is refused with the kept text "already exists: a name is written once", followed by "; save it as <next name>" (SV8 pins the first part).
  - Every check is the base kind's: grounderErrors, the Plan line (:1033-1036), foldCheckErrors. The fold-check Lane header is read from the latest grounder plan file (:1020, in place).
- rule-lists.mjs --new-round (:820): it reads the latest grounder plan file for the earlier round's Plan line and keeps that file as GROUNDER-PLAN-r<N>.md.
- backlog-fold.mjs laneStage (:87-88, in place): it reads the mtime of the highest-numbered lane grounder file. A GROUNDER-2.md saved after the round 2 outputs therefore reads as "grounded".
- Spec 137 :212: one appended sentence (section 6).
Tests:
- backlog-lane.logic.test.ts:
  - SV11, red today (usage exit 2): GROUNDER-2.md with --lane-dir is refused when GROUNDER.md is absent, accepted when it exists, and GROUNDER-3.md is refused while GROUNDER-2.md is absent. The same three cases run for GROUNDER-PLAN-2.md and FOLD-CHECK-2.md. Asking for GROUNDER.md again names "save it as GROUNDER-2.md".
  - SV12: a successor whose verdict quote is not on its cited line is refused with the same line as the base.
  - NR-S: --new-round with a GROUNDER-PLAN-2.md takes that file's Plan line and keeps it as -r1.
- check-lane-close.logic.test.ts:
  - CL-S1, red today: GROUNDER.md with a moved cite and a correct GROUNDER-2.md: the close passes. The reverse (a stale -2, a correct base) is refused, naming the finding.
  - CL-S2: GROUNDER-2.md alone gives "GROUNDER.md is missing".
  - CL-S3: --outcomes reads the highest.
  - PG-S1: planGateErrors reads GROUNDER-PLAN-2.md and FOLD-CHECK-2.md, and never GROUNDER-PLAN-r1.md.
- backlog-fold.logic.test.ts:
  - FQ-ST: laneStage reads "grounded" when GROUNDER-2.md is newer than the out-*-r2 files.
Acceptance: a lane or plan grounder whose cites moved after its file was placed saves a corrected whole file under the next number through save-report. The close and the gate read it, with every check the same. No hand copy is needed (the task-79 case of RR-0958).

3. Item A: the plan-record refresh after a fold (commit 3 mechanical; commit 4 lens re-make; protected paths)
3.1 What a tool may do without a grounder, and the rule that decides
The rule: a tool may write only what is a function of committed bytes with exactly one result and no judgement in it. It never writes or alters a verdict, a reason, a quote, a Ruled line, a seat, a triage outcome, or any line of a grounder's file. It never decides that a changed rule text, a changed template or a changed card does not matter.
Sources:
- Spec 08 section 5.3 (08_agents.md:225).
- Spec 08 section 7 rule 4 (08_agents.md:351): "Every DeepSeek finding is adjudicated by a tool-having grounder before folding".
- Spec 137 7.2 (137_mcqueue.md:212): "The review and grounding rules are Spec 08 §5.3, §7 and §11".
- Spec 137 7.3 (:215): "no tool gets round the intention of a rule (RR-0672)".
- The orchestrator's own readings are "mine, not rulings" (MORNING-DECISIONS.md:1971), and a tool's output is less than that.
- check-lane-close.mjs:41: "THIS CHECK CANNOT PROVE THAT THE GROUNDER DID THE WORK WELL".
Mechanical, so the tool does it:
(a) A verdict's cite whose quote is unchanged (squashed, 20 or more characters) and found on exactly one line of the same file at the board HEAD gets its line number re-pointed. The new line must pass the boilerplate rule (no more than 3 identical lines, :479). The verdict, quote, reason and file stay as the grounder wrote them.
(b) A rule list whose text is unchanged, whitespace aside, needs nothing (3.3).
Not mechanical: the tool refuses (exit 3, nothing written) and names the finding and the remedy:
- a quote no longer in the file, or on two or more lines (a grounder decides which line the finding is about);
- a cited file gone;
- a rule list whose text changed (a new lens output means new findings, rule 4);
- a lens template or context change: every prompt hash moves, so it is a new round (rule-lists.mjs:765);
- a card changed after the ruling: the Plan hash moved, and a grounder decides whether it matters (FOLD-CHECK).
3.2 Where the refreshed cites live: a tool-written companion record, not numbered grounder successors
Choice: the tool writes docs/reports/reviews/<id>/REFRESH-PLAN-<n>.md (n = 1, 2, ..., written once through a temp name and a hard link, like save-report :1050-1059, then committed). The grounder's GROUNDER-PLAN.md and its successors are never written by the tool. The record:
  Refreshed by: rule-lists.mjs plan-prep refresh (a tool; it rules nothing)
  Board: <head sha>
  Grounder file: <the latest grounder plan file name> sha256:<12>
  Moved: <finding id> <file>:<grounder's line> -> <new line> quote sha256:<12>
  Plan: <task id> sha256:<12>
Each record is complete against the grounder's own lines, not against an earlier record. The gate reads only the highest n.
Justification, against the code as it reads today:
- grounderErrors (check-lane-close.mjs:437-482) takes from one text the Grounder and Lane headers and their separation checks (:439-446), the Ruled lines (:448-454), the verdicts and the quotes (:455-480).
- A tool-written copy under a grounder name would carry a "Grounder: <name>" header over bytes that grounder never wrote. The clash checks would pass on a copied name, which is exactly the separation they exist to prove. That is the misattribution of MORNING-DECISIONS.md:1001.
- The companion keeps the grounder's bytes and sha as the source of every judgement and changes only which line number the quote check reads.
- The gate re-proves each move itself, so the record is checkable rather than trusted: whoever wrote it, it only re-points a quote that exists exactly once.
- backlog-lane.mjs needs no change: the launch gate is planGateAt (:94), the same function.
- The close check is untouched for lanes: a lane grounder file whose cites moved takes a successor written by its grounder (item B).
Gate change (check-lane-close.mjs, protected):
- New export refreshMoves(files, gName, gText, line), after :1332. It takes the highest REFRESH-PLAN-<n>.md and returns its moves only when:
  - its "Grounder file:" line equals the name and sha12 of the grounder file the gate reads, and
  - its last Plan line equals the expected line.
  Otherwise it returns no moves, so the stale cites are refused as today (fail closed).
- :838, in place: planGateInner passes `moved` to grounderErrors.
- :437 gains `moved = null`. :473-479, in place: a finding with a move whose file and from-line equal its verdict's is checked at the to-line, accepted only when:
  - the quote is on that line,
  - the quote is on no other line of the file, and
  - that line passes the boilerplate rule.
- The close (:747), save-report and --outcomes pass no moves: unchanged.
- New pure export repointCites({ g, readRepo }) -> { moved: [{id, file, from, to, quoteSha}], refused: [{id, why}] }. It holds the one copy of the quote rule; refresh imports it.
3.3 Rule-list lenses: how the tool tells a moved list from a changed one
- Lists are taken whole or by section heading (listBlocks, rule-lists.mjs:182-191; sectionText :172-180). A list's text therefore does not depend on its line position, and a fold that inserts lines above a section leaves it unchanged.
- The gate's own test is the whole-list comparison (check-lane-close.mjs:516-520): the committed input parts joined, with every whitespace character removed, against the list at HEAD, with every whitespace character removed.
- The tool uses that same comparison:
  - Equal: only the position, or the byte hash under whitespace, moved. Nothing is re-made, because the committed input and output are still valid at the gate (proof: test RF7).
  - Unequal, or a list newly resolved for the card, or a list whose selector now fails: the rule text really changed.
- In the second case the lens of that list, and only it, is re-made: plan-<seat>-<id>[-pN].txt and its in- input, with the seat from seatOf (rule-lists.mjs:197).
  - This is done by `plan-prep refresh --remake` (commit 4), with the same lens-input and review argv as plan-prep review (:779, :775), on the newest committed context-rN.md.
  - The old files are kept in history. They are re-made under the same names, as a fix round re-makes every review file (08_agents.md:357), because the gate reads fixed names (:492-496).
- Who rules: a separate grounder rules every finding of the re-made output and saves the whole ruling as GROUNDER-PLAN-<n>.md through save-report (item B, with the new Ruled line). The orchestrator appends triage lines to TRIAGE-PLAN.md, its own record (last line wins, :752). The operator rules a CONFLICT, as today.
- If a confirmed MED or higher finding needs a round-block line, the card changes and so does the Plan hash. The tool then refuses, naming the two remedies: fold the finding and run plan-prep review --new-round, or post the line with backlog task edit and have the grounder save GROUNDER-PLAN-<n>.md and FOLD-CHECK-<n>.md with the new Plan line.
- A joined-form plan review (plan-compliance-rules*) is refused for --remake, with --new-round named.
3.4 The Plan stamps
- Refresh runs only when the last Plan line of the latest grounder plan file equals planHash of the card as on disk (the gate's reading, planGateAt :899-908). Since the hash is unchanged, no stamp moves.
- The tool never re-stamps a grounder's or fold checker's Plan line. Its own record carries its own Plan line, which binds the moves to that card text.
- A changed hash is refused, naming both hashes and the remedy (a separate grounder checks the change and saves GROUNDER-PLAN-<n>.md and FOLD-CHECK-<n>.md, or --new-round when the plan text changed).
- FINDINGS-PLAN.md has no gate reader and is left alone.
3.5 The command
`node scripts/analysis/rule-lists.mjs plan-prep refresh --task task-N --lane <name> [--board dir] [--dry-run] [--remake]`. A new phase of planPrep: the phase list (:689), the usage text and the header comment (:15) gain "refresh".
Order:
1. Refuse during a live fold (item D4).
2. Refuse when the index lock (:928) or the station lock (stationLockError) is held, or the board is dirty outside backlog/ and the folder (notDirty).
3. The card must be LATER or WAITS and of type build or fix, with GROUNDER-PLAN.md committed unmodified at HEAD.
4. Check the Plan stamp (3.4).
5. Run planGateAt. If it passes: "plan-prep refresh: nothing to refresh", exit 0, nothing written.
6. Run repointCites. Any refusal: exit 3 with every refused finding and its remedy, nothing written.
7. Compute the changed lists (3.3). Without --remake, they are named as "lens re-make owed: <lists>; run plan-prep refresh --task ... --lane ... --remake" (exit 3) after the cite record is written and committed.
8. Run planGateErrors in memory on the folder plus the new record. Any remaining refusal outside the classes above is refused, naming it.
9. Write REFRESH-PLAN-<n>.md, then git add and git commit through the real hooks, with the message "docs(08_agents): plan review refresh for task-N after the board moved to <sha9>". A refused commit unstages and removes the new file, so a retry takes the same number.
10. Run the launch dry run, as commitPhase does (:949-951), and pass on its exit code.
--dry-run prints the moves and the commands and writes nothing.
Tests:
- check-lane-close.logic.test.ts:
  - RP1, pure: a quote moved 3 lines down gives one move; a gone quote gives refused "gone"; a quote on two lines gives refused "on 2 lines"; an unmoved quote gives no entry; a missing file is refused.
  - RP2, gate, red today: a stale cite plus a matching REFRESH-PLAN-1.md passes. A record for another grounder sha is ignored (the stale-cite refusal stands). A record pointing to a line without the quote is refused. A record whose Plan line differs is ignored.
- backlog-lane.logic.test.ts, on prepFixture:
  - RF1, red today (exit 2, unknown phase): the evidence passes the gate; a board commit inserts lines above a cited line, and the gate refuses. Then refresh writes and commits REFRESH-PLAN-1.md, the launch dry run passes, and GROUNDER-PLAN.md's bytes are unchanged.
  - RF2: a second move gives REFRESH-PLAN-2.md, with from-lines equal to the grounder's own.
  - RF3: a gone quote gives exit 3, naming the id and the remedy; nothing is written.
  - RF4: a card edited after the ruling gives exit 3, naming both hashes.
  - RF5: a list whose rule text changed: the cite record is committed, then exit 3 names the list and --remake.
  - RF6: the gate already passes: exit 0, no file.
  - RF7: a whitespace-only rewrap inside a list's section: nothing re-made, and the gate passes.
- Commit 4:
  - RM1: --remake with the --review-bin stub re-makes only the changed list's in-/plan- files (the other outputs are byte-identical) and prints the owed GROUNDER-PLAN-<n>.md. The gate refuses the Ruled line until a good GROUNDER-PLAN-2.md is saved through save-report, then passes.
  - RM2: --remake with no changed list gives "nothing to re-make", exit 0.
  - RM3: a joined-form folder is refused, naming --new-round.
Acceptance:
- After a fold that only moves lines, every waiting plan passes the launch gate again through the tool alone, and no grounder file is written by anyone but its grounder.
- After a fold that changes a rule list's text, the tool re-makes that list's lens on demand and names the grounder file owed. Nothing else is re-made.
- Every refusal names the finding or list and the remedy.

4. Item D
D4, plan-prep and save-report refuse during a live fold (commit 3):
- A new liveFold(root) helper in rule-lists.mjs refuses when <root>/MERGE_HEAD exists (git-path), or when <board git dir>/backlog-fold.lock names a pid that is alive and is not process.ppid. The fold's own refresh child is the one exception (section 5).
- It is called in planPrep for every phase before any write or commit (after :707, dry runs excepted), and in saveReport after the station lock (:999-1000). So a plan-prep commit can no longer conclude a fold's merge (today only caught as backlog-fold.mjs:345's hand case).
- Test RF8: MERGE_HEAD, and a live foreign lock, each refuse review, post, commit, refresh and save-report (exit 3, nothing written). A lock whose pid is the caller's parent passes. A dead pid's lock passes.
E1, the fold's board status file (commit 5). Text as the card note (1). Changes from the note:
- It is written once per run after the last landing. The file is rewritten whole each time, so a write per landing would leave only the last.
- --next also writes it when nothing landed but the board head differs from the file's header sha.
- Each card line gains the refresh result.
- Enumeration: a new waitingCards(board) gives the LATER or WAITS cards with GROUNDER-PLAN.md at HEAD and the lane from its Lane header (the backlog-next.mjs:72-73 form). Refresh and the status file use this one function.
- Content:
  - header "board <sha> at <ISO time> push <verdict>", from a new pushState() export (pushCheck :141-156 untouched);
  - one line per card: id, lane, "gate ok" or "refused n: <first refusal>", "refresh: <result>";
  - a read error becomes that card's line;
  - the same lines go into the run's dated file.
- It is written to ~/Buildo-scratch/backlog-pilot/BOARD-STATUS-FOLD.txt through a temp name and a rename (not BOARD-STATUS.txt). The fold still exits 0. --dry-run writes nothing.
- Tests: FQ-E1a (refused after a rule-list fold; no line for a card with no review folder), FQ-E1b (a read error is written as that card's line), FQ-E1c (--dry-run writes no file).
E3, the launch printout (commit 6):
- backlog-lane.mjs :94, in place, calls launchStatus(board) (new, at the file's end), which prints to stdout, before the gate's error or ok line:
  - "push: <clear | blocked: lane task stage; ... | unread: ...>" from pushState;
  - "waiting cards: <header time>, <k> refused", or "waiting cards: no status since <sha>" when the header sha is not the HEAD.
- Nothing is printed for a missing or unparseable file. It adds no refusal. stderr stays only "refused: plan gate:" lines, so LG1 (backlog-lane.logic.test.ts:1694) stays green.
- Tests: LE3a (both lines before "plan gate ok"), LE3b (the push line names an unfolded lane), LE3c (a stale file is said).
The three real-history tests (commit 7):
- FQ-D2r, FQ-D3r and FQ-D4r, as in the card's note (3). Each is skipped (it.skipIf) when the objects are absent, uses git show and git diff only, and writes no object.
- All eight objects exist at 178bb4fef.
The four LOW piles of task-527 round 2 (commit 7), all in this card. Each is a few lines below :292:
- (a) foldNext :723-725: a landPlan exit 3 (the board moved while the refusals ran) now skips that lane as a refused candidate (logged, no marker) and the run goes on. Today an exit 3, meaning nothing written, is reported after lanes landed. Test FQ-N12.
- (b) The marker catch (:724) swallows only EEXIST. Any other error is said and named in the summary line. Test FQ-N13: the failed/ path is a file.
- (c) The --lane lock refusal (:400-401) writes the dated file before returning 3. Test FQ-O4.
- (d) The dead `from < 0` guard (backlog-fold.logic.test.ts:800) is removed. FQ-M and its anchor case stay green.
The two open facts of task-527's close: left, named for the later tooling card.
- A test for a throw out of fail() itself needs an injection seam inside abortOwn. That is a new test-only flag no ruling names (DoD 8), and no such failure has been seen.
- The stale-lock takeover race in takeLock (:627-638): two takers of one dead lock can both remove and create. The fix changes the lock protocol to a rename-based takeover, which is a design change of a ruled mechanism. The risk is low (one job every 1200 s plus a rare --lane).
Card note (5) (FQ-N3b, FQ-N10, FC7, FC8): already landed in task-527 (backlog-fold.logic.test.ts:936, :1045; check-lane-close.logic.test.ts:2082, :2091). Nothing to carry.

5. The fold runs the refresh (commit 5)
After the run's last landing (main after landPlan succeeds; foldNext before finish(0) when landed > 0, or when the head differs from the status file's sha), a new refreshWaiting({ board, say, err, dry }) below :737:
- For each waitingCards card, spawns `node <scripts/analysis>/rule-lists.mjs plan-prep refresh --task <id> --lane <lane> --board <board>`. This runs the mechanical part only, never --remake (Q1).
- Bounds each spawn by CHILD_MAX_MS.child.
- Records exit and first line, then writes E1.
- The lock is still held, and the child passes D4 because its parent pid is the lock's.
- The child's commit goes through the real hooks. The fold's exit code is not changed by a refresh refusal.
- --dry-run prints the gate lines only.
- No argv or message carries the canary words (F7).
Test FQ-RF: a landing that moves a waiting card's cited line ends with REFRESH-PLAN-1.md committed after the merge, a status line "gate ok refresh: committed", and exit 0. A gone quote gives "refresh refused: ..." in the status file and still exit 0.

6. Spec 137 text
(a) :212, appended after "writes it once": "; a later file of the same kind is saved under the next number (GROUNDER-2.md, GROUNDER-PLAN-2.md, FOLD-CHECK-2.md), only when the first exists, and the checks read the highest number (§7.7)".
(b) A new section after :238:
"### 7.7 After a fold: waiting plans, the status file, successor names"
"Dated note 2026-12-08 (M-246; task-528, lane mctools528; operator, verbatim, RR-0945 "yes to all - oh god another tooling card", RR-0946 "1 y 2whatever is recommended", RR-0962; grounders Sonnet-Rule-R79, Sonnet-Rule-F519, Sonnet-Route-P519)."
- After each run that lands a lane, the fold runs `rule-lists.mjs plan-prep refresh` on every LATER or WAITS card with a committed plan review. It writes the launch gate result of each, the push check and the refresh result to its own status file, ~/Buildo-scratch/backlog-pilot/BOARD-STATUS-FOLD.txt, and the launch command prints the push check and that file's state before its plan gate result.
- The refresh re-points a grounder's cite only when its quote is on exactly one line of the same file, in a record of its own, REFRESH-PLAN-<n>.md, which the gate re-proves. It never writes a grounder's file.
- A rule list whose text changed is re-made by `plan-prep refresh --remake`, and a separate grounder rules its findings in the next GROUNDER-PLAN-<n>.md.
- A quote gone or doubled, a changed card, template or context is refused with its remedy.
- plan-prep and save-report refuse while a fold's merge or run lock is live.
- The fold takes, among several merge bases, the one on the lane's first-parent chain, so a lane whose leading step landed is not refused as edited.
Generated outputs: the rule-lists page may move with Spec 137's length (it counts parts per list, rule-lists.mjs:634-660). page --check at commit decides, and the page is on the Files line with its generator `rule-lists.mjs page --write`. The system map holds the title only.

7. What this card must not change, and the proof
Not changed:
- R1 to R5, R7 (:208-212), R9's rule, verifyParents, the merge call (:292), D1 to D4 of task-527.
- pushCheck.
- The four close keys.
- The gate's checks other than the cited-line read (:473-479) and the file names read.
- save-report's checks per kind.
- .husky/*.
- Spec 08.
- rule-lists.json.
- The card round-block format.
- plan-prep review, post and commit outside the D4 refusal and the latest-file read (:820).
Tests that stay green unchanged:
- backlog-fold.logic.test.ts: F1-F23, FW, FQ-* of task-527 incl. FQ-L, FQ-E4, F7.
- check-lane-close.logic.test.ts: the whole file.
- backlog-lane.logic.test.ts: L2, L3, LG1, NX2, SV1-SV10 (SV8's phrase kept).
- backlog-brief.logic.test.ts: SP1, SP2, SP4, KT1, KT2 (7.6 hash unchanged).
- backlog-next.logic.test.ts, board-jobs.logic.test.ts.
- hooks-composition.infra.test.ts (T2 untouched).

8. Item E: a station-shell guard: left out
The checks file is pinned whole: hooks-composition.infra.test.ts:545-568 (T2) holds its exact executable lines, under task-424's ruled contract "eight step lines joined by &&, no function and no branch" (RR-0370, :524-526). .husky/* is protected (rule-lists.json:32). A zsh refusal there is a branch the ruling excludes. Nothing in the repo can lawfully guard it without the operator's word.
The remedy is the operator's own file: ~/Buildo-scratch/push-station/station.sh is #!/bin/bash and must run under bash. Under zsh, :44-45 source the list with $GATE_MODE unsplit.

9. Commits, size, lens set
Every commit carries Task: task-528 and Operator-Ruling: RR-0945, RR-0946, RR-0962. Each is red first, with red evidence in the lane folder, and no row id appears in a message. Commits 2 and 3 change protected paths and land before the close.
1. fix(137_mcqueue): the fold takes the merge base on the lane's first-parent chain, so a lane whose leading step landed folds the rest (task-528 commit 1, C). About 9,000.
2. fix(137_mcqueue): numbered successor names for the lane grounder, plan grounder and fold check files, read at the highest number by the close, the gate and the outcomes check (task-528 commit 2, B). About 20,000.
3. fix(137_mcqueue): plan-prep refresh re-points moved cites in its own record, which the gate re-proves, and plan-prep and save-report refuse during a live fold (task-528 commit 3, A mechanical and D4). About 45,000.
4. fix(137_mcqueue): plan-prep refresh --remake re-makes only the rule list lenses whose text changed (task-528 commit 4, A lens). About 16,000.
5. fix(137_mcqueue): the fold refreshes the waiting plans after a landing and writes its board status file; Spec 137 7.7 (task-528 commit 5, E1). About 24,000.
6. fix(137_mcqueue): the launch prints the push check and the waiting cards' status before the plan gate (task-528 commit 6, E3). About 8,000.
7. fix(137_mcqueue): three real-history fold tests and the four task-527 round 2 piles (task-528 commit 7). About 9,000.
Size: derived from task-527's measured 138,742 for about 810 changed lines (171 characters a line, task-516's figure, and long lines on in-place hunks counted twice). It is not measured. Total about 131,000, range 110,000 to 165,000. Part 1 is the code and spec, about 60,000; part 2 is the tests, about 70,000.
Stop and ask (Spec 137 7.1, 137_mcqueue.md:209: 80,000 a part, two parts) if check-lane-close.mjs --review-diff task-528 measures more than 140,000 after commit 5. Then commits 6 and 7 move to a later card only on the operator's yes (Q2). Never moved: C, B, A, D4, E1.
Lens set (rule-lists.mjs:278-287, type fix): plan error-paths; out code-review. The card needs milestone m-3 before launch.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
Known traps:
1: not applicable, no test count of the backlog-fold, check-lane-close, backlog-lane or rule-lists tests is pinned in src, scripts or .husky (task-527's grep, re-checked for export pins at 178bb4fef)
2: applies, section 6 last line: the rule-lists page with its generator on the Files line, decided by page --check; the system map unchanged
3: applies, section 9: commit subjects carry no row id; M-246 only inside the Spec 137 note text
4: applies, section 0: every cite read at 178bb4fef; the running lanes (task-79 and the Report and Engine lanes) change none of the cited files
5: not applicable, no page-table key is added or removed and no golden, fixture or landing sample is edited in the repository
6: not applicable, no new tracked file under a chk3 component glob; REFRESH-PLAN and successor files are runtime records under docs/reports/reviews
7: applies, sections 2 and 7: SV8's phrase kept, FQ-L, LG1 (E3 prints to stdout only), F7 canary words kept out, T2 untouched
8: applies, sections 3.4, 4 and 5: the card on disk (planGateAt) for the Plan hash, the review folder at HEAD, MERGE_HEAD and the run lock read at the moment of each write, the status file read at launch time
9: not applicable, no golden member and no capture writer is touched by this card
10: applies, the Files line is written once in the Description; this plan refers to it
11: applies, sections 2 and 3.2: REFRESH-PLAN-<n> and every successor take the next number, written once; the status file is a view rewritten whole by rename
12: not applicable, the change has no user interface; tools, hooks and a status file only
13: not applicable, no placeholder copy is shown to a user; tool output lines only
14: applies, section 4: E1, E3, the three real-history tests, the live-fold refusal, the four piles and both open facts are each built or named as left; F19 and F13 stay green

10. Risks
- The fold's refresh commits race the board-commit job: the index lock refuses, the refusal goes in the status file, and the next tick redoes it.
- A refresh record from another round is ignored, because it is bound to the grounder file's sha.
- A forged record can only re-point a quote that exists exactly once, which the gate proves.
- The close check now loads latestRecord. A syntax error there blocks every commit, the fix included (task-527's stated cost); the pre-commit typecheck and these tests guard it.
- The gate change touches every launch. Fallback: a git revert of commit 3 restores today's gate, and the records stay harmless.

11. Operator questions: Q1 to Q3 below (outside this plan).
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
<!-- SECTION:NOTES:END -->
