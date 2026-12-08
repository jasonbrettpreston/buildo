# Review context for task-528 (no plan id) written 2026-12-08 by backlog-brief.mjs (round 1)

## Task
task-528 TOOLS.REFRESH - after a fold the tool refreshes each waiting plan's review records (moved line cites, re-made rule list lenses, successor file names); only new findings go to a grounder
status: LATER · milestone: m-3 · assignee: none · labels: LANE-RECORDS

## Description
Second tooling card of RR-0945 item 2 (2026-12-08). Operator, verbatim: "yes to all - oh god another tooling card" and "make sure you attach the right lane labels - and priority it needs to run behind the parent". Parent: task-527; this card runs behind it (depends on TASK-527) in the Records lane and lands right after it.
What it brings: after a fold, a waiting card whose plan was already reviewed can launch again without files placed by hand. On 2026-12-08 four folds made the launch check refuse tasks 519 (43 lines), 521 (48), 485 (32) and 132 (21); task-519's refresh took five files placed by the operator.
Type: fix
Scope ruled by the task-527 planner (PLAN-527-v2 sections 9 and 10 E2, ~/Buildo-scratch/lanes-20261208/planners/PLAN-527-v2.md) and route grounder Sonnet-Route-P519 (~/Buildo-scratch/queues-20261113/grounder-route519-1208.txt.last section 4): a plan-prep refresh step. Mechanical: a cite whose quote of 20 or more characters occurs exactly once at the new head is re-pointed; a lens whose rule list material changed is re-made; the Plan stamp is recomputed. Not mechanical, stays with a separate grounder: a quote not found or found twice; every finding of a re-made lens; the round-block lines. It reads the status file task-527 writes (E1) to know which cards to refresh. No placement of a review file needs a hand copy (E4, second part).
Rule changes this card needs, allowed by RR-0945 item 2: the tooling freeze is lifted for it; numbered successor file names in place of 'a name is written once' (Spec 137 137_mcqueue.md:212; trap 11).
Not in scope: ruling any finding; pushes; queue rows; the fold itself (task-527).
Plan: PLAN-528-v1 (board head 178bb4fef), in the Implementation Plan field. Planner's size estimate: about 131,000 characters, range 110,000 to 165,000, two review parts (UNVERIFIED). Size ruling RR-0968 (operator, verbatim, "we do have the option of expanding the size first and then expand to another card - if expansion to a reasonable level fails then add the card as a lat resort"): over the two-part size the review takes more parts over the whole change; a further card is the last resort.
Files: scripts/analysis/backlog-fold.mjs, scripts/analysis/backlog-lane.mjs, scripts/analysis/rule-lists.mjs, scripts/hooks/check-lane-close.mjs, docs/specs/00-architecture/137_mcqueue.md, docs/reports/generated/rule-lists-by-kind.md, src/tests/backlog/backlog-fold.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts

## Acceptance criteria
- #1 C: a lane whose leading pre-registration step already landed folds its remaining steps with the tool, no R6 refusal and no re-planned step; a board edit of the card after that step is still refused (FQ-C1, FQ-C1b, FQ-C1r)
- #2 B: a lane or plan grounder whose cites moved saves a corrected whole file under the next number through save-report; the close, the gate and the outcomes check read the highest number with every check the same (SV11, SV12, NR-S, CL-S1 to CL-S3, PG-S1, FQ-ST)
- #3 A: after a fold that only moves lines every waiting plan passes the launch gate again through the tool alone, in a record of the tool's own that the gate re-proves; no grounder file is written by anyone but its grounder (RP1, RP2, RF1 to RF7)
- #4 A: after a fold that changes a rule list's text the tool re-makes only that list's lens on demand and names the grounder file owed; every refusal names the finding or list and the remedy (RM1 to RM3)
- #5 D4: plan-prep and save-report refuse while a fold's merge or run lock is live (RF8)
- #6 E1: after a landing the fold refreshes the waiting plans and writes its status file with each waiting card's gate and refresh result; a refresh refusal does not change the fold's exit (FQ-RF, FQ-E1a to FQ-E1c)
- #7 E3: the launch prints the push check and the waiting cards' status before the plan gate result and adds no refusal (LE3a to LE3c)
- #8 The three real-history fold tests and the four task-527 round 2 low findings are built (FQ-D2r, FQ-D3r, FQ-D4r, FQ-N12, FQ-N13, FQ-O4)

## Implementation Plan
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

## Implementation Notes
Dated note 2026-12-08 (orchestrator; carried from task-527 by the size ruling of plan grounder Sonnet-Rule-PG527, ~/Buildo-scratch/lanes-20261208/planners/GROUNDER-PLAN-527.md, and PLAN-527-v3 section 11; operator RR-0946 item 2: E1 moves here with E3). This card also carries, beside the plan refresh with successor file names (RR-0945 item 2):
(1) E1, the fold's board status file. After each landing, --next and --lane call planGateAt (check-lane-close.mjs:897-909, dynamic import as backlog-next.mjs:59) on every LATER or WAITS card with docs/reports/reviews/<id>/GROUNDER-PLAN.md at HEAD, lane from its Lane header. The result is for the card as on disk and the review folder at HEAD (readItems). The fold rewrites ~/Buildo-scratch/backlog-pilot/BOARD-STATUS-FOLD.txt whole, through a temp name and a rename. It is not BOARD-STATUS.txt, which auto-board.zsh rewrites. The file holds a header line (board sha, time, push check) and one line per card (id, lane, gate ok or refused n, first refusal). A read error becomes that card's line, and the fold still exits 0. --dry-run writes nothing. Tests FQ-E1a to FQ-E1c. Spec 137 7.4 status-file clause.
(2) E3. The launch command (backlog-lane.mjs gate block :91-94) prints "push: ..." from a new pushState() export of backlog-fold.mjs (pushCheck untouched) and "waiting cards: ..." from the E1 file before the gate result. It prints no status for a missing or unparseable file and adds no refusal. Tests LE3a to LE3c. Spec 137 7.2 sentence.
(3) The real-history read-only tests FQ-D2r (13fcaa2b3/daae44441), FQ-D3r (ec9039cf9..daae44441 at head 8fe7d41a3: steps 5d95ed2b2, 1ef17af2d) and FQ-D4r (217f9d763/0dbc9a6cf), each it.skipIf the objects are absent, writing no object.
(4) plan-prep and save-report refuse during a live fold: rule-lists.mjs checks MERGE_HEAD and <board git dir>/backlog-fold.lock before any write or commit, not only index.lock (rule-lists.mjs:928).
(5) Next to move here if task-527's measured review stop trips: FQ-N3b, FQ-N10, then FC7 and FC8.

Dated note 2026-12-08 (orchestrator, not a ruling; planner hand-back ~/Buildo-scratch/lanes-20261208/planners/planner-528.txt.last): PLAN-528-v1 is on the card. Note (5) above is moot: FQ-N3b, FQ-N10, FC7 and FC8 landed in task-527. Carried here from task-527's close: the R6 base for a lane whose commit 0 already landed (item C; grounder Sonnet-Rule-F519; the task-519 hand fold of RR-0961), the successor names (item B; grounder Sonnet-Rule-R79; the one-time copy of RR-0958), and the four round 2 low findings. Left, named for a later card only on the operator's word: a test for a throw out of the fold's own failure path, and the dead-run-lock takeover race. The planner's questions Q1 (the scheduled job never calls the review model), Q3 (one function picks the cards and writes the status file) and Q4 (no shell guard in the push checks; RR-0370) go to the plan grounder.

## References
- (none)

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
- RR-0370 Task-419 closing round approved on condition; station option C plus the one line; spec rules sections as later board tasks — "if so approved. 2. The station: option C (one list of push checks kept in the repo, used by both the hook and the station), plus the one line today. Also want to add the spec rules section as a later task to the board." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1787)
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
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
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
- RR-0370 Task-419 closing round approved on condition; station option C plus the one line; spec rules sections as later board tasks (names RR-0370) — "if so approved. 2. The station: option C (one list of push checks kept in the repo, used by both the hook and the station), plus the one line today. Also want to add the spec rules section as a later task to the board." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1787)

## Prior reviews and lane reports
### task-528 (this task)
- docs/reports/lanes/2026-12-08/mctools527/REPORT.md (lane report naming task-528)
### task-527 (dependency)
- docs/reports/reviews/task-527/FINDINGS-PLAN.md
- docs/reports/reviews/task-527/FOLD-CHECK.md
- docs/reports/reviews/task-527/GROUNDER-PLAN.md
- docs/reports/reviews/task-527/TRIAGE-PLAN.md
- docs/reports/reviews/task-527/seat-integration-1.md
- docs/reports/reviews/task-527/seat-reality-check-1.md
- docs/reports/reviews/task-527/seat-regression-1.md
- docs/reports/lanes/2026-12-08/mctools527/REPORT.md (lane report naming task-527)

## Dependencies
- task-527 TOOLS.FOLDQ - the fold lands closed lanes by itself, backs out cleanly, and its four failures of 2026-12-08 are fixed · status: BUILT
  final summary: Review round 1: 8 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261208/mctools527/GROUNDER-527-final.md (round 1 as issued by Sonnet-Rule-OG527 at bc3566451, sha256 246e1bfc1c78, never placed in the lane folder); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261208/mctools527/TRIAGE-r1.md (fixes e541b5447, 16f3e2018, 19b6b1770; STATION PASS on 9aeaa8c2a)

task-527: commits 72834f5e4 (D1, D2, D4), ed25e6971 (D3), 1ca9a6158 (--next, run lock, output, launchd job, E4, Spec 137 7.4), 0ae137d7e (the close proves the fold, protected path), 5036f0d13 (practice 1), afaa2c981 and bc3566451 (review round 1 records), e541b5447, 16f3e2018, 19b6b1770 (round 1 fixes), 9aeaa8c2a (board merge 90559fdb9; STATION PASS ~/Buildo-scratch/push-station/pass/9aeaa8c2a7af96cd2287c42bb515014c0cd8f977.pass), 3d2899386 (round 2 records), a4a6c299b, 6e035466f; hooks green on every work commit, red then green per test (lane scratch red-N.out, green-N.out). Acceptance evidence: 1 FQ-D1, FQ-D1b, FQ-D1c, FQ-D1d; 2 FQ-D2 (107 conflicts), FQ-D2b to D2d, FQ-M; 3 FQ-D3, FQ-D3b; 4 FQ-D4, FQ-D4b, FQ-D4c; 5 FQ-N1 to FQ-N11, FQ-N3b, FQ-N4b, FQ-N4c, FQ-N6b, FQ-O, FQ-O2, FQ-O3; 6 FC1 to FC8, FQ-CIRC; 7 FQ-E4, FQ-D1e. Open facts, not passes: --next has never run on the real board; the launchd job com.maxbld.board-fold is not loaded (the operator loads it once after the fold); the second-layer catch in foldNext (a throw out of fail itself) has no test; the lock takeover race the grounder noted (two ticks on the same stale lock) is not fixed; the three derived constants (child bounds 30 and 60 minutes, lock age 60 seconds) are pending the operator's view.

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 4 pile; grounder docs/reports/lanes/2026-12-08/mctools527/GROUNDER.md; triage docs/reports/lanes/2026-12-08/mctools527/TRIAGE.md
