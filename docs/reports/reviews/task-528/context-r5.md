# Review context for task-528 (no plan id) written 2026-12-09 by backlog-brief.mjs (round 5)

## Task
task-528 TOOLS.REFRESH - after a fold the tool refreshes each waiting plan's review records (moved line cites, re-made rule list lenses, successor file names); only new findings go to a grounder
status: RUNNING · milestone: m-3 · assignee: @lane-mctools528 · labels: LANE-RECORDS

## Description
Second tooling card of RR-0945 item 2 (2026-12-08). Operator, verbatim: "yes to all - oh god another tooling card" and "make sure you attach the right lane labels - and priority it needs to run behind the parent". Parent: task-527; this card runs behind it (depends on TASK-527) in the Records lane and lands right after it.
What it brings: after a fold, a waiting card whose plan was already reviewed can launch again without files placed by hand. On 2026-12-08 four folds made the launch check refuse tasks 519 (43 lines), 521 (48), 485 (32) and 132 (21); task-519's refresh took five files placed by the operator.
Type: fix
Scope ruled by the task-527 planner (PLAN-527-v2 sections 9 and 10 E2, ~/Buildo-scratch/lanes-20261208/planners/PLAN-527-v2.md) and route grounder Sonnet-Route-P519 (~/Buildo-scratch/queues-20261113/grounder-route519-1208.txt.last section 4): a plan-prep refresh step. Mechanical: a cite whose quote of 20 or more characters occurs exactly once at the new head is re-pointed; a lens whose rule list material changed is re-made; the Plan stamp is recomputed. Not mechanical, stays with a separate grounder: a quote not found or found twice; every finding of a re-made lens; the round-block lines. It reads the status file task-527 writes (E1) to know which cards to refresh. No placement of a review file needs a hand copy (E4, second part).
Rule changes this card needs, allowed by RR-0945 item 2: the tooling freeze is lifted for it; numbered successor file names in place of 'a name is written once' (Spec 137 137_mcqueue.md:212; trap 11).
Not in scope: ruling any finding; pushes; queue rows; the fold itself (task-527).
Plan: PLAN-528-v2 (board head 430df22e1), in the Implementation Plan field; it folds the 33 confirmed findings of plan grounder Sonnet-Rule-PG528 (plan review round 1). Size, as that grounder ruled from Spec 137 7.1, RR-0968 and the RR-0947 precedent: derived 130,000 to 200,000 characters (UNVERIFIED), three review parts planned, back to the operator only past five parts. RR-0968 (operator, verbatim, "we do have the option of expanding the size first and then expand to another card - if expansion to a reasonable level fails then add the card as a lat resort").
Files: scripts/analysis/backlog-fold.mjs, scripts/analysis/backlog-lane.mjs, scripts/analysis/backlog-brief.mjs, scripts/analysis/rule-lists.mjs, scripts/hooks/check-lane-close.mjs, docs/specs/00-architecture/137_mcqueue.md, docs/reports/generated/rule-lists-by-kind.md, src/tests/backlog/backlog-fold.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, src/tests/backlog/backlog-brief.logic.test.ts

## Acceptance criteria
- #1 (C) A lane whose leading pre-registration step landed folds its remaining steps with the tool. There is no R6 refusal and no re-planned step. A board card edit after that step, or before a hand landing, is still refused. R8 reads today's base.
- #2 (B) A re-issued grounder or fold-check file is saved through save-report under the next number, which the grounder brief names. The close, the gate, plan-prep post and commit, and laneStage read the highest number through one name rule. A verdict word on an unchanged lens cannot change. No hand copy is needed.
- #3 (A, tool alone) After a fold, a waiting plan whose quotes all move cleanly passes the launch gate through plan-prep refresh alone. A clean move means the quote was on the cited line at the grounder's commit and the diff maps that line to one line that holds it. Today this is task-524.
- #4 (A, grounder owed) A plan with a gone, doubled or changed-hunk quote, or a changed rule list, gets every clean move committed and every owed id and lens named. `--remake` re-makes only the changed lens, all or nothing. One separate grounder ruling, saved as GROUNDER-PLAN-<n>.md, is then owed. No file is copied by hand. Today tasks 485 and 132 owe it.
- #5 (D4) plan-prep and save-report refuse while a fold's merge or run lock is live, by the same lock rule takeLock uses.
- #6 (E1, refresh step) After a fold, outside its lock, waiting cards whose gate refuses are refreshed. The status file holds the gate, push and refresh result of each waiting card. The fold's exit code does not depend on it.
- #7 (E3) The launch prints the push check and the status file's state before its gate result.
- #8 (Carried) The three real-history tests and the four task-527 round 2 piles. The two open facts are named for a later tooling card.
- #9 (Size) Planned at three review parts, derived 130,000 to 200,000 characters. Only a review past five parts goes back to the operator (RR-0968).

## Implementation Plan
#### PLAN-528-v3: TOOLS.REFRESH, after a fold the tool refreshes each waiting plan's review records (moved line cites, re-made rule list lenses, successor file names); only new findings go to a grounder. Board HEAD 0106f42c60ec9d6df2bad61f3f2bad6f737e1e7d (every cite below re-read at 430df22e1; 0106f42c6 adds only task-528's own review records, so no cited line moved).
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

## Implementation Notes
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

## References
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
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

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
- docs/reports/reviews/task-528/FINDINGS-PLAN.md
- docs/reports/reviews/task-528/FOLD-CHECK.md
- docs/reports/reviews/task-528/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-528/GROUNDER-PLAN.md
- docs/reports/reviews/task-528/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-528/TRIAGE-PLAN.md
- docs/reports/reviews/task-528/seat-integration-1.md
- docs/reports/reviews/task-528/seat-reality-check-1.md
- docs/reports/reviews/task-528/seat-regression-1.md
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
