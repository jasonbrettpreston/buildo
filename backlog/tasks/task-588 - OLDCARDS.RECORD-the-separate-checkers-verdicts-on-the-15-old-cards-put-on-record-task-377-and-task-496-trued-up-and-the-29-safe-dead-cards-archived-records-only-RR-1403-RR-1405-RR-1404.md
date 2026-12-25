---
id: TASK-588
title: >-
  OLDCARDS.RECORD: the separate checker's verdicts on the 15 old cards put on
  record, task-377 and task-496 trued up, and 22 safe dead cards archived
  (records only; RR-1403, RR-1405, RR-0998, RR-1404)
status: BUILT
assignee:
  - '@lane-mcold588'
created_date: '2026-12-25T02:36:00Z'
updated_date: '2026-12-25T04:18:00Z'
labels:
  - McQueue
  - records
milestone: m-3
dependencies: []
references:
  - docs/reports/reviews/task-588/GROUNDER-PLAN.md
  - docs/reports/reviews/task-588/TRIAGE-PLAN.md
  - docs/reports/reviews/task-588/seat-integration-1.md
  - docs/reports/reviews/task-588/seat-reality-check-1.md
  - docs/reports/reviews/task-588/seat-regression-1.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-25/mcold588/REPORT.md
  - docs/reports/lanes/2026-12-25/mcold588/GROUNDER.md
  - docs/reports/lanes/2026-12-25/mcold588/TRIAGE.md
priority: medium
type: build
ordinal: 254220
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Files: backlog/tasks/task-90 - ST.N1-Land-the-McStorage-policy-v2-amendments-in-one-M-246-batch-after-push-6-and....md, backlog/tasks/task-354 - MOBILE.CI-1-Mobile-CI-baseline-on-the-pushed-tip-3-test-files-fail-lot-map-goldens-lot-map-page-behaviour-report-goldens-5-of-777-tests.md, backlog/tasks/task-366 - COMPLY.2-Launch-script-attaches-the-governing-rule-lists-by-touched-path-the-close-gate-refuses-a-task-without-the-compliance-lens-output-per-list-and-a-separate-grounder-verdict.md, backlog/tasks/task-372 - FIX.PROJ-Report-projection-freshness-compares-the-whole-stamp-the-sq-ft-factor-and-the-lot-size-window-are-settings-a-property-test-on-rounding-D1-D2-D9-D6.md, backlog/tasks/task-373 - FIX.SEMI-Semi-page-Continue-goes-through-the-query-layer-the-entitlement-query-key-is-registered-the-report-screen-gate-has-its-stability-test-D5-D4-D12.md, backlog/tasks/task-374 - FIX.FOOTER-Web-report-footer-links-use-the-router-and-meet-the-44-px-target-D7-D8.md, backlog/tasks/task-376 - FIX.SPECS-Specs-and-contracts-brought-up-to-the-1·B-rulings-the-entitlement-contract-Spec-100-meter-rule-the-semi-hold-D3.md, backlog/tasks/task-377 - VERIFY.C-Verify-the-four-conflict-recommendations-C1-to-C4-before-the-operator-decides.md, backlog/tasks/task-378 - FIX.TUNE-Phone-tunables-are-data-not-code-lookup-and-entitlement-contract-entries-corrected-D14-D15.md, backlog/tasks/task-381 - STD.HOOKS-Three-shared-phone-hooks-replace-the-copied-redirect-back-and-debounce-code-in-the-parcel-tool-pages.md, backlog/tasks/task-383 - STD.ROUTE-Thin-lookup-route-the-flow-moves-into-src-lib-parcels-one-shared-parcel-tool-gate-helper-for-lookup-and-lot-size.md, backlog/tasks/task-384 - STD.REPORT-OWN-The-web-report-renderer-gets-a-census-owner-and-comes-under-the-existing-text-component-and-44-px-checks.md, backlog/tasks/task-389 - SRCH.LEGAL-The-legal-line-on-the-phone-search-page-moves-to-the-bottom-C3-ruled-b.md, backlog/tasks/task-395 - FIX.CONFIG-BOUNDS-Every-page-setting-carries-bounds-and-a-stated-failure-behaviour-Spec-128-Rule-3.md, backlog/tasks/task-411 - FIX.AREA-FACTOR-The-lead-detail-API-serves-the-area-already-converted-the-two-typed-phone-copies-of-the-factor-are-deleted.md, backlog/tasks/task-496 - DB-card-the-task-486-recompute-rehearsed-on-the-test-stack-then-run-on-dev-on-the-operators-typed-GO-three-fitted-rows-for-every-stored-lot.md, backlog/tasks/task-545 - McApp-card-the-phones-non-report-pages-match-their-approved-mocks-the-splash-and-connecting-screen-the-lookup-bottom-two-lines-the-loading-animation-departures-from-Mock-10-Tracked-Lots-and-Account-layout-RR-1101.md, backlog/tasks/task-385 - GATE.B-EXT-Typed-behaviour-numbers-refused-in-routes-and-server-libs-as-on-the-phone-Gate-B-widened.md, backlog/tasks/task-403 - FOLD.TABLE-Rule-list-rows-for-generated-reports-and-the-settings-seed.md, backlog/tasks/task-413 - GOLDEN.EXEMPT-generated-golden-before-images-are-exempt-from-review-material.md, backlog/tasks/task-405 - FOLD.RETRO-The-tasks-folded-on-2026-11-20-get-their-grounder-files-or-a-recorded-ruling.md, backlog/tasks/task-428 - MCFIX.CLEANUP-The-board-made-to-match-the-operators-rulings-on-finished-and-dropped-McFix-tasks-the-unused-pack-files-removed.md, docs/reports/reviews/task-588/

Records only: no code, test or spec rule changes. This card carries two operator rulings of 2026-12-24: RR-1403 (the old cards) and RR-1405 (the archive, added to the old-cards records card). The archive also rests on RR-0998 of 2026-12-09.

Part 1, the old cards (RR-1403, operator: the 15 old cards that no separate checker had ruled are reviewed by a separate checker). On 2026-12-24 three separate read-only checkers ruled the 15 cards against today's code: task-354, 366, 372, 373, 374, 376, 377, 378, 381, 383, 384, 389, 395, 411 and 90.
- No HIGH defect is live among the findings the checkers read.
- Four medium items are open:
  - A page setting may hold the placeholder word UNRESEARCHED (task-378 and task-395). The gate for converted surfaces already refuses it. What is missing is the planted-defect proof for a page setting. No generated slice carries the word today.
  - The report renderer pin counts only (task-384). It is owed on task-285, a long-lived card with no date.
  - Two storage policy points on task-90 are unruled in the register: the A-ST3 ceiling clause, and A-ST5b, which has the operator answer 'whatever is prudent' but still reads OPEN.
- task-377 is closed superseded by the operator's approval of 2026-11-20.
The three texts were saved unchanged and are the source: ~/Buildo-scratch/mcfrontend/oldcards/CHECKER-A.txt, CHECKER-B.txt and CHECKER-C.txt.

This card does the following:
- It puts the three texts on record in the repo.
- It writes each card's verdict and open items as one dated note. Each note says how many findings were ruled by class rather than one by one.
- It gives every medium item an owner or an operator line (RR-1018).
- It sets task-377 DROPPED with the ruling quoted.
- It sets task-496 to OPERATOR (lane mcdb496 was retired by the operator, RR-1404). The unfolded note in commit 8594b9d84 is carried onto the board.
- It adds pointer notes on task-405 and task-428.
No card is marked BUILT or DONE against the close check, and no close code changes (RR-0672). Status: none of the 15 moves to BUILT or DONE; only task-377 (DROPPED) and task-496 (OPERATOR) change status. Labels: none change (RR-0659 and RR-0488 are recorded, not acted on). The Grounded: and Recommendation: lines that task-583 wrote on the 14 cards other than task-377 stay as they are, because RR-1403 answers only the review part of task-583 operator point 1 and not the close route.

Part 2, the archive (RR-1405, operator: yes to archiving the safe dead cards after a reader check, nothing deleted; RR-0998, operator, 2026-12-09: dead cards may be removed from the board with limited review). The reader check is ~/Buildo-scratch/mcfrontend/oldcards/SEAT-ARCHIVE.txt, with dead-225-table.tsv and the scripts dead-scan.mjs and dead-scan2.mjs. It passed 29 cards. Under a fourth condition, 22 of the 29 are archived with the card tool (backlog task archive; restore reverses it; never delete). The archive runs in the lane worktree, in one commit of moves only.
- Archived as they read, 14 MERGED: task-10, 103, 106, 107, 108, 109, 145, 158, 159, 166, 169, 171, 206, 261.
- Archived as they read, 5 DROPPED: task-13, 398, 400, 408, 416.
- Set DROPPED first with the rulings quoted, then archived, 3 LATER: task-385, 403, 413.
- Staying, 7: task-379 and 409, which an operator ruling keeps or places; task-426 and 428, the only repo copies of two operator approvals, with work still owed; task-405, 415 and 417, which the approved cleanup plan left for his decision.

The four conditions:
1. The card is MERGED, DROPPED, or LATER or WAITS with no Task trailer on origin.
2. No live card or draft depends on it.
3. No test, tool, hook, spec, queue row, decision, draft, milestone or live card names it. docs/reports and dead-labelled cards are not counted as naming. This card's own body names the list, and the operator's yes answered exactly that ask.
4. The card is not the only repo record of an operator ruling and owns no work still owed. No operator ruling in the rulings file, found by the card id or by its title or purpose words, is carried only by this card and still unbuilt. No ruling keeps it, cuts its scope or places it in an increment. No live card or dated note names it as the owner of an open item.

The orchestrator enters the RR-1405 and RR-1403 decision records on the board before launch. The RR-1405 text narrows the label-only reading of RR-0447 (decision-232) for the archived set only.

Of the 225 dead cards, 203 stay:
- 142 fail condition 1: DONE 53, BUILT 55, OPERATOR 20, RUNNING 1, WAITS 4, LATER with a trailer 9. The 12 records-only cards are among them.
- 5 fail condition 2.
- 49 are named somewhere.
- 7 are taken off the list.
The operator gets, listed once: the 7, the 49 with where, the 5 and the 12. The other 130 are counted by status. The 22 archive destinations are not on the Files line. No hook checks the archive; equal blob ids prove it, and the separate output grounder re-runs the proof.

Size (RR-1238), re-measured at the plan fold by the real rule. The review diff holds only the paths the Files line covers, less the exempt paths and this card's own file.
- Part 1, the 22 card paths on the line: about 72,000 expected, including the three DROPPED cards as whole-file deletions of about 11,000. High 87,000.
- Part 2, the archive: 0 measured, plus the mechanical proof.
- Stop 100,000. A reading over the stop goes to a separate grounder, never to the operator.
- The review is one part, or two parts by commit if the reading after C6b is above 80,000. The card is never split (RR-1238, RR-1221).
- The 22 archived files are 92,984 bytes. The alternative with the moves on the Files line costs about 241,000. It is set aside by choice.
It is one card by the operator's word (RR-1405, RR-0544).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The three checker texts and the reader check text are in the repo unchanged under docs/reports/reviews/task-588/, each with its sha256 (b5077c9bf0ba, b210856a4b75, ca01d31c9051, 271370f2df94) in the final summary; an unreadable or empty source stopped the run before the first commit; exception none.
- [x] #2 Each of the 15 cards carries one dated note in the E1 form: verdict, every open item with severity and path:line as read at the lane head, what the checker could not settle, the by-class clause with its count, the items of E3, the sentence on the task-583 separate-grounder text; the status of none moves to BUILT or DONE; exceptions: task-377 and task-496 by line 4, and a count the lane FINDINGS file cannot give reads UNVERIFIED.
- [x] #3 Every medium open item has an owner or an operator line: the UNRESEARCHED crash has one acceptance line on task-545 (text H2) or a recorded reason it was not added; the renderer pin holes are confirmed on task-285 and named long-lived; the two task-90 points are on the operator list as policy wording with no code owner (RR-1018).
- [x] #4 task-377 reads DROPPED with its ruling line, rewritten Grounded: and Recommendation: lines and the true basis of F1, or stays OPERATOR with the reason (F3); task-496 reads OPERATOR with the G2 lines and a dated note quoting RR-1404, and the content of 8594b9d84 is on the board.
- [x] #5 RR-1405 and RR-1403 are entered as decision records on the board before launch; the safe list is recomputed at the lane head with the saved scripts before any other card edit, under the four conditions of A3; any card that fails, or that a ruling keeps, places or leaves owed, is left and named; the final list is 22 and is a subset of the reader check's 29.
- [x] #6 The three open cards on the list are DROPPED first with a ruling line (A5); the 22 are archived with the card tool in the lane worktree in one commit of moves only, each file's text unchanged, nothing deleted; the undo is written in the final summary.
- [x] #7 Before and after figures are recorded as in A4 (cards 588 to 566, READY 85 to 83, OVERDUE 195, DUE 0, OPERATOR 30), with the status check (8 FAIL b before; about 22 more after, advisory), check-tasks exit 0, page --check unchanged, doctor with no new duplicate ids, and the tests that read live cards (proof-slice, report-page TG2 and TG3, mcadopt-cards, the backlog tests) green in the one station run.
- [x] #8 The cards not archived are listed once for the operator: the 7 taken off the list with reasons, the 49 named somewhere with where, the 5 with dependents, the 12 records-only cards, and the 203 stay-cards counted by reason; this asks for less than RR-1405's 29 and says so (Operator point 1).
- [x] #9 The final list is a subset of the list the reader check passed; the diff is printed.
- [x] #10 Every one of the 15 notes carries the by-class clause; this asks for less than RR-1403 read as finding by finding and says so (Operator point 2).
- [x] #11 The three proof commands are re-run at the final tip and after any board merge and printed in the final summary; the separate output grounder lists the commands it re-ran.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Ticket: task-588, OLDCARDS.RECORD, records card. Lane mcold588, worktree Buildo-wt-mcold588, branch wf2/mcold588. It runs on the side while mcnav578 (task-578) builds.
Board head read by the grounder: 124bc7216. At launch the lane re-prints the board head, its own HEAD and the origin tip.
Plan fold source: docs/reports/reviews/task-588/GROUNDER-PLAN.md by Plan-Grounder-W4: 60 verdicts (59 CONFIRMED or CONFLICT, 1 REJECTED), design rulings A1 to M2, operator points 1 to 5. Where a verdict fold and a design ruling differ, the design ruling is applied.

Rule: Spec 137 word list (137_mcqueue.md:84): DROPPED means closed by an operator ruling; the ruling is quoted; no expiry.
Rule: Spec 137 (137_mcqueue.md:68): ruling appears on FROZEN and DROPPED rows and quotes the operator's words.
Rule: Spec 137 (137_mcqueue.md:166): the weekly check wants every FROZEN or DROPPED row to have a quoted ruling.
Rule: Spec 137 fold (137_mcqueue.md:220): how a lane is folded into the board, its refusals, and a merge of a named board commit.
Rule: rule-lists.json finished_statuses are BUILT, DONE and MERGED (scripts/analysis/rule-lists.json:31). DROPPED and OPERATOR are skipped by the close check (check-lane-close.mjs:1301).
Ruling: RR-1403 'need to review the 15 of the 22 old cards with a seperate checker'
Ruling: RR-1404 '2. done.'
Ruling: RR-1405 'yes'
Ruling: RR-0998 'For those labelled dead - I beleive they are all dead and can be removed from teh board with limited review'
Ruling, 2026-11-20 approval (MORNING-DECISIONS.md:1609-1610): 'approved'. What was put to him: 'Record 385, 397, 400 and 404 as dropped, and 371 and 377 as closed superseded. Recommended yes.'
Ruling: RR-1018 'When you say not in this card you ned to find an existing card and add'
Ruling: RR-1221 'I just want the plan to include all the things that you nomally fail on'
Ruling: RR-1238 'seperating a card after the plan - which meanss the plan we need to be redone on the card again for the portion makes no sense'
Ruling: RR-1229 'yes and stop asking - just move forward and if there is an issue let me know'
Ruling: RR-1311 'keep with our decision model - make the decision - inform me and make it reversible'
Ruling: RR-0672 '1 yes as long as these dont circumvent the interntion of the rules'
Ruling: RR-0659 'If they have a label dead - they are not vaild'
Ruling: RR-0488 'But tasks that finish and are pushed then move through as normal as done.'
Ruling: RR-0852 'just label then as dead.'
Also cited, each quoted verbatim by the lane from the rulings file:
- RR-0447 (decision-232, Label only, nothing archived);
- RR-0462;
- RR-0385 item 5 (398, 400, 408 and 416 withdrawn; 371 DROPPED on its own move);
- RR-1270 item 2 (372, 374, 384 marked built rather than dropped);
- RR-1379 L1 (the station runs once, on the finished card);
- the keeping rulings at MORNING-DECISIONS.md:1385 (task-379 kept, cut scope) and :1609-1610 (task-409 in Increment 1·B, approved);
- the approvals at :1749 (Yes change the working - obviously) and :1797 (Mcfix cleanup is approved).
Orchestrator decisions are sources, not rulings, and are never written as rulings: RR-1400, RR-1406 (this plan's fold), the Reading lines under RR-0998, RR-1403 and RR-1404, and the verdicts of the approved cleanup plan MCFIX-CLEANUP-PLAN-v1.
Route source: ~/Buildo-scratch/lanes-20261209/route-rs1209.txt.last, section D. Open cards are DROPPED first with a dated note quoting RR-0998 verbatim, then archived. Finished cards are archived only.

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: not applicable, no test count or exact-list pin moves; the reader check found no card-count pin and the lane re-greps for 588 and 566 at launch
2: not applicable, no generated output moves; plan-readers on this Files line is re-run at the plan-prep step and must list 0 generated readers
3: applies, Commits section: commit messages carry no M-, LC-, R-XX, INV- or BOOT- token and no FE id; the id gate parses commit messages only (cite-arms.mjs:149), card notes keep M-246 (Spec 137 rule 4) and carry ids only inside quoted words
4: applies, Note form: each path:line is re-read at the lane head with the head sha; mcnav578 changes emit-mobile-surfaces.mjs, mobile/__tests__/reportScreens.golden.test.ts, Spec 126 and Spec 135, so drift is marked, and the task-545 line is re-read against the emitter, schema and test at the lane head
5: not applicable, no page-table key is added or removed; card notes and archive moves reach no fixture, golden or landing sample
6: not applicable, no file is created under a chk3 component glob; the new files are records under docs/reports/reviews/task-588/ and the cherry-picked docs/reports/reviews/task-496/context-r2.md
7: applies, Readers section: the directory readers of backlog/tasks and backlog/archive/tasks are named with what each does with an archived, DROPPED or OPERATOR card
8: applies, Recompute step: every condition reads a named source (card front matter, git log of origin/wf1/mb-rulings and of the lane branch, git ls-files text, the rulings file); a failing or unobtainable script stops the archive with nothing moved
9: not applicable, no golden is captured or carried over; no capture script runs in the lane
10: applies, the Files line is written once at this fold (22 card paths and the review folder), before launch, and not again
11: applies, RECOMPUTE.md is written once at C1 and not again; OLDCARDS.md and ARCHIVE-PROOF.md are written once, last; a second write takes the next number
12: not applicable, this records card draws nothing and changes no layout on any width or device
13: not applicable, no placeholder copy is written; notes copy the checkers' words and quote rulings with their ids
14: applies, earlier owed items are in the plan: the task-285 pin-hole note (confirmed, long-lived), the stale task-583 open point 3 on task-90 (corrected), the task-583 separate-grounder text (answered in part), the unfolded commit 8594b9d84 (carried), card 428's owed drop moves (done here for 377, 385, 400, 403 and 413)
15: not applicable, this is a records card and not a McAdopt card, so section 5 lines M1 to M7, the mock and the seat questions do not apply and the McAdopt label is not used

null: applies, task-496 has no Grounded: line and gets one through -d; no other missing line is filled
link expired: not applicable, the card reads no signed link, cached URL or expiring token at any step of its work
request fails: applies, a refused commit or a failed card-tool call stops that commit; before any retry the lane greps the card notes for the stable text task-N · Backlog card · task-588 · lane mcold588 and appends nothing if it is present; a failed archive call stops the run and the lane uses the undo of D2, never a reset
row absent: applies, a list id with no card file at the lane head is named in RECOMPUTE.md and does not move
user not entitled: not applicable, the card touches no route, account, plan or entitlement check of the app
Reduce Motion: not applicable, the card draws and animates nothing; it edits records only
read error: applies, an unreadable or empty source text, or one whose sha256 differs from b5077c9bf0ba, b210856a4b75, ca01d31c9051 or 271370f2df94, stops the run before C0; an unreadable card, git read or rulings line leaves that card unchanged and listed UNVERIFIED
merge conflict: applies, on any conflict during a board merge or the cherry-pick the lane runs git merge --abort for a board merge; for the cherry-pick, made with --no-commit so that it may leave no cherry-pick state to abort, the lane tries git cherry-pick --abort and, if that is refused, restores the card file and the new review file from HEAD (git restore only with the lane's claim confirmed, otherwise copy the HEAD blob over the card file and delete the new context-r2.md); it never resolves a card file by hand, and asks for a named board commit or uses the fallback of G1

Database: no table, migration, SQL or job.
Ids claimed: none
No prereg or panel record.

### Decision records, before launch (the orchestrator's steps, design ruling B2)
1. git grep -n for RR-1405 and RR-1403 in backlog/decisions. None is expected, and the tool refuses a duplicate.
2. With board backlog/ clean (fold rule R2), run: node scripts/analysis/backlog-decision.mjs --title 'RR-1405 the safe dead cards archived on the old-cards records card after a reader check' --date 2026-12-24 --quote yes --cite ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:7619 --text '<the B1 sentence and the asked text>' --tasks task-588.
3. The same for RR-1403: --quote is the full verbatim string at :7608, --cite is :7608, and the text says the 15 are reviewed by a separate checker; the other two parts of his message were questions, not rulings.
4. Wait for the board-commit job (10 minutes), or confirm that git status --porcelain -- backlog is empty. Make no plan edit on task-588 after its plan is grounded and before launch.
5. The lane prints the two decision ids and runs no decision tool.
RR-1404 is not entered as a decision. It is an operator action report ('2. done.'), quoted in the task-496 note and in the summary.
B1 sentence for the RR-1405 text, exactly: This narrows RR-0447 (decision-232, 'Label only, nothing archived') for the cards that pass the archive conditions on the card named below, as RR-0998 of 2026-12-09 already allowed; decision-232 and the readings of RR-0462 and RR-0488 stay as prior text, and every other dead card keeps the label only.
The text names no card id. It quotes the asked question of RR-1405, 'Do you want me to add the archive of the safe dead cards to that records card, after a reader check?', and the answer 'yes' (MORNING-DECISIONS.md:7618-7619) as the basis for the records card holding its own list. Undo: a later decision record supersedes it, never a deletion.

### Archive list (design rulings A1 to A5)
Archive as they read, 14 MERGED, status line untouched so the close check sees no move: task-10, 103, 106, 107, 108, 109, 145, 158, 159, 166, 169, 171, 206, 261.
Archive as they read, 5 DROPPED, each closed by its own ruling: task-13 (ruling line and decision-43); task-398, 400, 408 and 416 (withdrawn by RR-0385 item 5 of 2026-11-22; 400 also by the 2026-11-20 approval).
Archive after DROPPED, 3 LATER: task-385, 403, 413.
Stay, 7:
- task-379: kept with cut scope (MORNING-DECISIONS.md:1385, 'task-379 kept, cut scope'); it owns the report-compute parity lock (report-compute.ts:146 passes two of four context keys).
- task-409: placed in Increment 1·B by 'approved' (:1609-1610); the typed storey height is still at src/lib/massing/geometry.ts:14, and task-396 names it owner of 8 CONFLICT findings.
- task-426: the only repo copy of 'Yes change the working - obviously' (:1749); the three wording copies are still owed (.claude/workflows.md:57, :106, :146).
- task-428: the only repo copy of 'Mcfix cleanup is approved' (:1797); part 2 is still owed (45 unused pack files and the README section).
- task-405: the only repo copy of 'I dont want to rule on every single fold'; its scope overlaps RR-1403, but the per-task GROUNDER.md files are not made; cleanup verdict e.
- task-415: verdict e, a deferral candidate carrying a MED grounder finding.
- task-417: verdict e, merge into 386 recommended; it carries the 410 outcome lines.
Undo for a stay: add the id back only after the matching condition of Operator point 1 is met.
Fourth condition, exact words: 4. The card is not the only repo record of an operator ruling and owns no work still owed: no operator ruling in the rulings file, found by the card id or by its title or purpose words, is carried only by this card and still unbuilt; no ruling keeps it, cuts its scope or places it in an increment; and no live card or dated note names it as the owner of an open item.
Condition 3 in words: docs/reports (lane and review records, counted as history) and dead-labelled cards are not counted as naming.
Both rest on RR-0998's own limit: a card is held back if it holds the only record of a ruling or an owed item.
task-398 holds @lane-BL-FOLDCHECK. No lane folder of that name exists under docs/reports/lanes, so neither the fold's lane scan nor the close check's H10 scan (check-lane-close.mjs:1446) fires. 398 and 408 (which depends on 398) move together. At launch the lane re-greps for live cards naming either id.
Figures, design ruling A4:
- Before (board head 124bc7216; the lane re-prints): cards 588; READY 86, which is 85 once task-588 is RUNNING at launch; OVERDUE 195; DUE 0; OPERATOR 30.
- After (22 moved; 385, 403, 413 and 377 DROPPED; 496 OPERATOR): cards 566; READY 83 (385 and 403 leave; 379, 405, 409 and 428 stay READY; 413 was never READY); OVERDUE 195; DUE 0; OPERATOR 30 (377 leaves, 496 joins).
- The lane re-measures and explains any difference in OLDCARDS.md without moving the figure.
- Undo: restoring the 22 returns 588 and READY 85.

### The three open cards set DROPPED first (C3, design ruling A5)
Order per card: -d from backlog task view --plain, adding one description line starting ruling:. Then one dated note, then the git diff proof, then -s DROPPED last. The lane greps for the ruling line before inserting it.
- task-385: ruling: 'For those labelled dead - I beleive they are all dead and can be removed from teh board with limited review' (operator, RR-0998, 2026-12-09); 'yes' (operator, RR-1405, 2026-12-24); 'approved' (operator, 2026-11-20, to 'Record 385, 397, 400 and 404 as dropped, and 371 and 377 as closed superseded. Recommended yes.'; MORNING-DECISIONS.md:1609-1610, which overtakes the 1·B entry at :1385).
- task-403 and task-413: ruling: the RR-0998 and RR-1405 quotes as above. The cleanup plan's verdicts (403 superseded by the definitive list; 413 done by task-406) are quoted as the orchestrator's plan lines, not as rulings, and no card is called done.
- Note form: Dated note D (M-246, prior text kept; task-N · Backlog card · task-588 · lane mcold588; RR-0998, operator, verbatim, quoted in the ruling line): status DROPPED set before archive under RR-0998 and RR-1405, route-rs1209 section D; archived in the same lane; restore with backlog task restore task-N.
- If a hook refuses DROPPED, that card is archived as it reads and listed. Undo: restore, then backlog task edit -s LATER with a note.

### Recompute, frozen at C1 (design rulings A3 and L2)
Scripts: ~/Buildo-scratch/mcfrontend/oldcards/dead-scan.mjs (sha256 bd7969e2da80) and dead-scan2.mjs (sha256 9993bc08e013). The lane copies both into a scratch folder outside the repo, never into the repo, and changes only these constants:
- dead-scan.mjs:2 the root, to the lane worktree;
- dead-scan.mjs:76 the output path;
- dead-scan.mjs:23 reads origin/wf1/mb-rulings (the origin tip, not the lane head, so the lane's own commits are seen only by dead-scan2);
- dead-scan2.mjs:2 the root;
- dead-scan2.mjs:3 the input path (the dead-scan.json the first script wrote);
- dead-scan2.mjs:22 the output path;
- dead-scan2.mjs:15 sees the lane branch through git log --all.
Run order: dead-scan.mjs first, then dead-scan2.mjs, from the scratch folder. live-lines.mjs only if needed, from the same folder; it reads and writes files in the current directory.
The run is at the lane head, before any note, status edit or lane commit that names a list id.
- task-588's own body is not counted as naming: the operator's yes answered the question of adding the archive to this card.
- Every other naming by a live card fails the card.
- The lane applies condition 4 by reading the rulings file for each id and its title words.
RECOMPUTE.md records:
- both script paths and their sha256, the origin sha and the lane head;
- the scan output;
- the dead cards that name a listed id (375 names 400; 396 and 406 name 403);
- the asked text and 'yes' of RR-1405;
- the final list of 22 and its diff against the reader check's 29 (it must be a subset).
A card the lane would add, or whose verdict turns safe, goes to a separate reader before it moves.
An unobtainable or failing script stops the archive with nothing moved, and the 22 are listed UNVERIFIED.

### Archive (C4) and proof (C5), design rulings D1 and D2
In the lane worktree only, never on the board (the board-commit job runs every 10 minutes and would commit the calls in pieces): node_modules/.bin/backlog task archive task-N for each of the 22.
git status --porcelain must show exactly the 22 pairs, backlog/tasks to backlog/archive/tasks, and nothing else.
For each pair, git hash-object of the new file equals git rev-parse HEAD:backlog/tasks/<same name>. The status line of each MERGED file is unchanged.
The commit holds exactly the 22 moves and no card edit.
- Trailer: Task: task-588 only. check-backlog-task.mjs:27-34 checks only AM paths under backlog/tasks.
- No list id appears in any trailer or in the message.
- The 14 MERGED adds pass the close check's S9 as no move (check-lane-close.mjs:1308). The DROPPED and LATER ones are skipped at :1301, and the staged deletions at :1298.
- The message says that RR-0998 and decision-232 are reconciled.
No hook checks the archive, and the card says so. The close hashes only the covered diff (check-lane-close.mjs:152). The archive paths are optional, not covered (:190-191). Backlog paths are exempt from the outside-Files refusal (:831).
The three proof commands:
- blob equality per pair;
- git diff --find-renames=100% --name-status <C4>^ <C4>, showing 22 R100 lines and nothing else;
- git status --porcelain, showing only the pairs before the commit.
They are written to ARCHIVE-PROOF.md (C5) with a table: id, old path, new path, blob before, blob after, equal yes.
The proof is re-run at the final tip and after any board merge, on the merged tree, and printed in the final summary with the sha256 of ARCHIVE-PROOF.md and of the C4 commit.
RECOMPUTE.md, the list diff and the proof table are pasted into the output-review context. The separate output grounder states the commands it re-ran.
No moved file is rebuilt by hand. A board edit of a moved file would merge silently onto the archive path (backlog-fold R9 refuses only a real conflict, backlog-fold.mjs:537). The orchestrator therefore edits none of the 22 Files-line card files or the 22 archived files from launch until the fold.
The 22 carry no note. The archive note on task-588 and the final summary say so: a later ruling that names one needs restore, edit and archive again; the id list is on task-588 and in RECOMPUTE.md.
Undo:
- backlog task restore task-N per id in the lane worktree, or git revert of the C4 commit (one commit, one revert).
- No git reset (lane-guard B4).
- git restore only after the lane's claim is confirmed; otherwise copy the HEAD blob over the file.
- Never backlog task delete.
- If any blob differs after the move: stop, revert, ask a grounder.

### task-496 (C2 and C6b, design rulings G1 to G3)
task-496 becomes OPERATOR, not BUILT. The lane that would close it was retired by RR-1404, and the close check refuses BUILT or DONE at leg 3 (check-lane-close.mjs:841, no lane report folder names it). task-583 ruling F2 wanted BUILT with task-571 named, which only a lane close can give.
C2:
- git cherry-pick of 8594b9d84 first, while the card is RUNNING. The card is unchanged on the board since the commit's base. Lane-guard B4 and B5 do not refuse cherry-pick. Its Task: task-496 trailer names the one card it stages, and the status check adds no FAIL b because the card is RUNNING.
- The lane cherry-picks with --no-commit, then commits with the original message (git commit -C 8594b9d84), so the real hooks run.
- If the cherry-pick conflicts, or the commit hooks refuse the commit: abort or restore as the merge conflict line says, leaving no staged change, then copy the stage-1 note with its six deviations verbatim into the dated note, and copy context-r2.md byte for byte to docs/reports/reviews/task-588/ with its sha256.
C6b: -d adding the two lines below, then the dated note quoting RR-1404, the git diff proof, and -s OPERATOR last. A failed -d restores the file text only; the card stays RUNNING and is listed.
Grounded line, exactly: Grounded: job MB119-GO2 PASS 2026-12-07 on dev (migration 340); its stored figures were later superseded by the recompute of task-571, which is BUILT; lane mcdb496 was retired by the operator, RR-1404, operator, verbatim: '2. done.'; per the orchestrator's record the four held McBylaws rows were applied unchanged after the retirement; the stage 1 build note and context-r2.md of commit 8594b9d84 are carried onto the board in lane mcold588; the close check refuses BUILT or DONE here at leg 3 because no lane report folder holds a TASK file naming task-496.
Recommendation line, exactly: Recommendation: leave at OPERATOR until the close route of RR-1400 point 1 is ruled; nothing is owed by a lane.
The final summary says: branch wf2/mcdb496 holds the one commit 8594b9d84, now carried by cherry-pick in this lane (sha printed); do not merge the branch, because it would conflict on the card's updated_date line and the notes tail; do not prune it until the operator has seen the fold; deleting the branch is the operator's act, not the lane's.
Undo: backlog task edit task-496 -s RUNNING and revert the commits.

### task-377 (C6b, design rulings F1 to F3)
task-377 is set DROPPED. The true basis, in exact words:
- the operator's 'approved' of 2026-11-20 (MORNING-DECISIONS.md:1610) to the item as put to him, 'Record 385, 397, 400 and 404 as dropped, and 371 and 377 as closed superseded. Recommended yes.';
- the approved cleanup plan (approved by 'Mcfix cleanup is approved', 2026-11-21, :1797) lists 377 under verdict c, closed superseded, with the move to DROPPED;
- decision-126 (RR-0341) carries the word approved and the cite :1610 for the loading-screen item (task-267). It does not carry the put-to text for 377, so the ruling line quotes the put-to text from the rulings file and says that decision-126 holds the same quote and cite for another item of the same approval;
- Spec 137 has no superseded word, and DROPPED is the closed-by-ruling word (137_mcqueue.md:84), skipped by the close check (check-lane-close.mjs:1301);
- RR-1270 item 2 does not apply: 372, 374 and 384 landed code, 377 landed only evidence (9dc3f9ee9), and the operator ruled this exact card closed superseded;
- card 428 was the registered owner of this move. task-588 carries out that part for 377, 385, 400, 403 and 413 and says so in a note on 428.
The earlier claim that task-371 already reads DROPPED on this approval is withdrawn. 371 went DROPPED on its own later move, under RR-0385 item 5.
Order: one -d that adds the ruling line and rewrites the Grounded: and Recommendation: lines, plus the note; the git diff proof; then -s DROPPED last. The lane greps for the ruling line before inserting it.
After the change, the description carries at line starts:
- ruling: 'approved' (operator, 2026-11-20, to 'Record 385, 397, 400 and 404 as dropped, and 371 and 377 as closed superseded. Recommended yes.'; MORNING-DECISIONS.md:1609-1610; decision-126 holds the same quote and cite for the loading-screen item).
- Grounded: closed by that ruling; the landed part is 9dc3f9ee9 (evidence only), on origin; the open part (AC 3, a separate grounder verdict) was overtaken by the ruling; status DROPPED set by task-588 (lane mcold588).
- Recommendation: none, closed; the parity lock that the checker names (report-compute.ts:146) is owed to task-379, not to this card; the earlier Recommendation (leave at OPERATOR until the close route is ruled) is prior text kept in the 2026-12-24 note.
The diff proof expects the status, the updated date, the ruling line, the two rewritten lines and the note, and nothing else.
Fallback: if a hook or the diff proof refuses, task-377 stays OPERATOR with the note, its old Grounded: and Recommendation: lines are restored from HEAD, and the point goes on the operator list with the default that it stays OPERATOR. A failed -s after -d leaves OPERATOR with the ruling line, listed; no reset is used.
Undo after success: backlog task edit task-377 -s OPERATOR with a note quoting the old lines.

### Notes on the 15 cards (C6a and C6b, design rulings E1 to E5)
Note form, one per card; D is the lane's date: Dated note D (M-246, prior text kept; task-N · Backlog card · task-588 · lane mcold588; RR-1403, operator, verbatim: 'need to review the 15 of the 22 old cards with a seperate checker', first clause of his message): separate checker Old-Card-Checker-X (read-only, ran no test, 2026-12-24; text unchanged at docs/reports/reviews/task-588/CHECKER-X.txt, sha256 <12 hex>) rules VERDICT. Open: <item, SEVERITY, path:line, drift marked>; ... Fixed or met: <items>. Not settled by the checker: <items>. <by-class clause>. <items the checker gave that the older text dropped>. Earlier review outside the repo: <path or none found>. The 'Separate grounder owed' of the task-583 note is answered in part by this separate checker; the close check's own GROUNDER.md is still absent. Cites read at board head <sha>. Status unchanged; this note does not mark the card BUILT or DONE.
The lane greps each card's task-583 note for Separate grounder owed. The sentence on it goes in every one of the 15 notes whose task-583 note holds that text.
No double quotes, backticks or asterisks are used. Code goes in single quotes.
The lane greps each note for the 22 archived ids before commit. An archived id may appear only inside a quoted ruling or checker word, or in the task-428 pointer note, which design ruling F1 requires.
Undo: restore the card file from HEAD before the commit; after it, a later note supersedes.
By-class clause, on all 15 notes: Ruled by class, not one by one: the checker ruled the named, HIGH, MED and code-level findings against today's code; the other N lens findings of this card were ruled by class or not read.
- N is counted from the lane FINDINGS file. The checker's own count is named where it differs. A count the file cannot give reads UNVERIFIED.
- Known counts to check: task-366 178, 376 162, 383 70, 389 about 200, 373 121, 411 232 (about 190 by class), 378 125, 395 325, 374 129, 384 two lanes of 229 and 359 untriaged lines.
- For 377 the clause says VERIFY.md C2 to C4 were read only through REPORT.md. For 354, 372, 381 and 90 it says the checker stated none.
Cite-drift rule: each path:line is written as the checker gave it, then re-read at the lane head with the head sha. A moved line is written as read, plus the word drift. Known drifts:
- mobile/src/lib/sliceConfig.ts: throw at :16 (checker :15; write :14-16);
- surface-conformance.logic.test.ts: pin function :1111-1122 (checker :1105-1117); isDisplayText :1100 and the count compare :1119 are right;
- mobile/src/hooks/useParcelPageHooks.ts: signature :16, latch :21, router.replace :22, first-value debounce :35 (checker :15, :20-21, :34);
- fix-tune.logic.test.ts is src/tests/fix-tune.logic.test.ts;
- Spec 69a: the ceiling clause waits at docs/specs/01-pipeline/69a_mcbylaw_register.md:700 and A-ST5b is at :697 (checker :698);
- useParcelLookup.ts:362 against the staleTime at :368 is the checker's own drift.
A table of card, cite, reads-as-quoted yes or drift goes in OLDCARDS.md.

Per-card content, copied from the checker sections without softening, with the dropped items of design ruling E3 added as one clause each:
- task-354 (A): SOUND, no open item.
  - Fixed or present: K4/F-1 (reportScreens.golden.test.ts:33, task-532); F-2 (Spec 100:191); K1 and K2 (parcelScreens.golden.test.ts:393, :127).
  - Not settled: Mobile CI run 46457949621 green; the old min-h-[44px] literal at reportScreens.golden.test.ts:354.
  - The findings were folded by the lane itself. The card sits at OPERATOR only because of close-check leg 3. Earlier review: none found.
- task-366 (A): SOUND WITH OPEN ITEMS, all LOW.
  - Open: unanchored Files: regex (rule-lists.mjs:407, :412); no_files_default.types unvalidated (rule-lists.mjs:384, :619; not live, rule-lists.json:271); silent continue (check-lane-close.mjs:1298); the fm.id fallback (:1347, partly fixed :1351); the 178 findings never ruled by a separate grounder; the label dead on a finished pushed card (RR-0488).
  - Fixed: :1327, :1317, :1289, :60.
  - Not settled: verifyResolved on a missing milestone letter (rule-lists.mjs:560-565, :875-880); AC3 and AC4 today; AC 2, whether the brief text names every list, which backlog-lane.logic.test.ts covers, not run.
  - Earlier review: none found.
- task-376 (A): SOUND WITH OPEN ITEMS. The heading says all LOW, but defect 4 is a record gap and AC 3 is not met.
  - Defect 1: 100_mobile_parcel_cost_tool.md:136 (mitigated at :134).
  - Defect 2: contract_parcels_lookup.descriptor.json:6 against route.ts:124-129.
  - Defect 3: 135_mcfrontend_decisions_register.md:53.
  - Defect 4: lens/, the wrong increment list, no GROUNDER.md.
  - Defect 5: spec-notes-1b.logic.test.ts pins prose only.
  - Not settled: AC2 today.
  - Earlier review: ~/Buildo-scratch/lanes-20261119/inc1b/retro/BL-FIXSPECS/RETRO-376.md (DEFECTS: 5), re-ruled against today's files.
- task-381 (A): SOUND WITH OPEN ITEMS, all LOW.
  - Open: the latch before navigation (useParcelPageHooks.ts:21-22, drift); no isError input (:16, drift); the debounce starts at the first value (:35, drift); the label dead.
  - Not settled: the actions-memo deps (code-review#3); phone tests. No TRIAGE.md or GROUNDER.md.
  - Earlier review: none found.
- task-383 (A): SOUND WITH OPEN ITEMS, all LOW.
  - Open: lookup-flow.ts:38 imports route types; no lot-size gate-order lock (lot-size/route.ts:61 before :74); the surface-135 output never produced; the NIT tmpdir leak (customer-report-read.logic.test.ts:824); the label dead.
  - The double tap on the semi answer was rejected, not exercised by the checker.
  - Not settled: Queryable export; empty parcelId 400; a later reach gate; the T10 libuv assumption (:809).
  - Earlier review: none found.
- task-389 (B): SOUND WITH OPEN ITEMS, LOW.
  - Open: stale under-the-input prose at src/tests/surfaces/site-footer.logic.test.ts:78, src/tests/surfaces/search-parity.golden.test.ts:51, :81, :118 and mobile/src/constants/parcelSearch.ts:324; the 2026-11-11 Spec 100 note.
  - Confirmed as history: red never proven (commit 669de1246 skipped the related run) and stale compliance outputs.
  - Not settled: phone tests; that only the line moved, today.
  - Earlier review: ~/Buildo-scratch/lanes-20261119/inc1b/retro/BL-LEGAL/GROUNDER.md (195 findings: 37 CONFIRMED, 158 REJECTED).
- task-411 (B): SOUND WITH OPEN ITEMS, all LOW.
  - Open: schemas.ts:204 against types.ts:15; no Spec 99 note; mobile/src/constants/buildAnimation.ts:61; phone tests unproven.
  - Confirmed as history: no grounder, red proven only by a refused commit, phone tests unrun.
  - Not settled: the surface_descriptors seed row (surface-126-p5#1); the --check scripts.
  - Earlier review: none found.
- task-90 (B): SOUND WITH OPEN ITEMS.
  - MED, docs only: the A-ST3 ceiling clause (ST-OP1) is unruled. No operator number was found, and the register says the ceiling clause waits (docs/specs/01-pipeline/69a_mcbylaw_register.md:700, drift from the checker's :698). task-273 (L.5a measure) is LATER.
  - MED, docs only: A-ST5b (the tester's 309 rows, ST-OP4) has an operator answer, 'whatever is prudent' (2026-11-18, MORNING-DECISIONS.md:719). The orchestrator's reading there, no special case for testers (A-ST5b not adopted), is not a ruling. The register still reads until ruled this is OPEN (69a:697), so a ruling or an explicit acceptance is owed.
  - Both points are policy wording with no code owner (RR-1018) and go to the operator list.
  - LOW: REPORT.md OPEN items 1-5; the statements left for the orchestrator, not re-checked.
  - Closed: A-S88, rule P9 and the FE-39 cost sentence (RR-0934, RR-0939, task-526, 5f97e93d3 and 9ca06f2ff), so the open point 3 waits wording of the task-583 note is stale.
  - Met: Spec 126:814.
  - AC5: no GROUNDER.md, though an in-lane round ran (bc48872bf, aa8b5a7b0).
  - Earlier review: none outside the repo.
- task-373 (B): SOUND WITH OPEN ITEMS, LOW.
  - Open: unaborted timed-out fetch (mobile/src/lib/semiQuestion.ts:28-36); the residual named in the task-583 note survives only as the mount gate (semi-question.tsx:88-90, useParcelLookup.ts:314-317); the Files line omits three test files.
  - Not settled: a server double count; the gate-test mock; AC4.
  - Earlier review: ~/Buildo-scratch/lanes-20261119/inc1b/retro/BL-FIXPROJ/RETRO-372-373.md.
- task-377 (B): SUPERSEDED.
  - Consumed by the rulings at MORNING-DECISIONS.md:1397-1404 and by task-387's notes (126:814, 126:1025, 100:134).
  - C1 is still true at src/lib/parcels/report-compute.ts:146. The parity lock is owed to task-379.
  - The approval covers the pasted text as a whole. 397 was named in it and its keeping was put to him again, so no status of 397 was moved on those words.
  - Earlier review: none found.
- task-378 (C): SOUND WITH OPEN ITEMS.
  - MED: the UNRESEARCHED gap (mobile/src/lib/sliceConfig.ts:14-16, throw at :16). The lane read at head that the converted gate already refuses it (screen-checks.mjs:215-216), and that the missing part is the planted-defect proof. Owner task-545.
  - LOW: the descriptor wording at line 280 not re-read; useParcelLookup.ts:362 against :368; src/tests/fix-tune.logic.test.ts:33, :76; the round-1 red.out and commit.out missing; the plain-string sliceNumber key.
  - Earlier review: ~/Buildo-scratch/lanes-20261119/inc1b/retro/BL-FIXTUNE/GROUNDER.md (125 findings).
- task-395 (C): SOUND WITH OPEN ITEMS.
  - MED: the UNRESEARCHED gap (mobile/src/lib/sliceConfig.ts:14-16, throw at :16). The commit that built this card, 4ad8c840e, deliberately kept UNRESEARCHED countable for drafts, pinned today at surface-conformance.logic.test.ts:1273-1275 and :1331-1333. This card's own line, to refuse it with a planted-defect test, is met for drafts by design and not met for converted mobile surfaces. The lane read at head that the converted gate already refuses it (screen-checks.mjs:215-216), and that the missing part is the planted-defect proof. Owner task-545.
  - LOW: lookup_stale_ms clamps to 0.
  - Met: the eight maxbld_page_* rows; Spec 128:45.
  - Earlier review: none (no retro/BL-CFGBOUNDS).
- task-372 (C): SOUND WITH OPEN ITEMS, LOW.
  - Open: src/components/admin/lead-inspector/CoaClassificationPanel.tsx:280 types 10.764. The other typed 10.7639 copies, buildAnimation.ts:61, scripts/lib/units.js:32 and write.js:312, were not ruled further.
  - D1 was fixed by task-265 (project.ts:618-621, :639).
  - Not settled: the route always passing a record.
  - Earlier review: RETRO-372-373.md.
- task-374 (C): SOUND WITH OPEN ITEMS, LOW.
  - Open: stale plain-tags comments (src/components/report/ReportPage.tsx:679, src/components/surfaces/web/footerNode.ts:7); a class-token-only test; the Files line omits site-footer-route.ui.test.tsx.
  - The HIGH that min-h-11 is 2.75rem and not 44px is a design note. The process HIGHs were rejected as plan-round points.
  - Earlier review: ~/Buildo-scratch/lanes-20261119/inc1b/retro/BL-FIXFOOT/RETRO-374.md.
- task-384 (C): SOUND WITH OPEN ITEMS.
  - MED: the three shrink-only pin holes (surface-conformance.logic.test.ts:1111-1122, drift; isDisplayText :1100; count compare :1119). Owed on task-285: WAITS, m-13 Launch gate, priority Low, due 2026-11-19, the report card. It carries them in its dated note of 2026-12-22, and a correction note says the owed line stands. The hole has no date and may stay open a long time.
  - LOW: no Details-label test.
  - RR-1270 item 2 says the card is to be marked BUILT. The status was never changed, because the close check refused.
  - Earlier reviews: ~/Buildo-scratch/lanes-20261119/inc1b/retro/BL-REPORTOWN/GROUNDER.md and the grounder read in this card's notes.
Pointer notes (C6a), same opening form:
- task-405: RR-1403 had three separate checkers rule 15 of the folded cards; the texts are under docs/reports/reviews/task-588; the per-task GROUNDER.md files are not made; the card stays open for the operator's word.
- task-428: task-588 carries out the drop and closed-superseded part for 377, 385, 400, 403 and 413; part 2 (the 45 unused pack files and the README section) is still owed here.

### UNRESEARCHED owner, task-545 (C6b, design rulings H1 to H3)
Facts, re-read at the lane head before the line is written:
- unresearchedCount (src/lib/surfaces/generated/validate-descriptor.mjs:35) walks the whole descriptor, config included.
- screen-checks.mjs:215-216 fails any converted surface with a count above 0.
- The emitter loops over converted surfaces only (emit-mobile-surfaces.mjs:103) and skips non-numbers (:69).
- sliceConfig.ts:16 throws at load only if such a slice were emitted. No generated slice carries the word today.
- Missing: a planted-defect test for a config page setting (the existing ones plant programme.phase only, screen-checks.logic.test.ts:64-66), and an emitter-side refusal if the emitter can run without the screen checks (UNVERIFIED).
- Spec 126:398 and :960 make the draft and converted split deliberate. The two conformance tests (:1273-1275 and :1331-1333) stay as they are.
Owner: task-545. It is LATER with no review folder, so --ac is allowed. It is a mock-matching card with no plan, and the fix may wait long. It is the only live LATER or WAITS card that names the emitter: task-390 is dead, and task-578 is RUNNING with mcnav578 changing the emitter. task-545's Files line holds the emitter only as prose inside a parenthesis, which the Files reader splits on commas (rule-lists.mjs:408). Its planner rewrites that line.
The line is added with backlog task edit task-545 --ac <text>. git diff must show one acceptance line and the updated date. On any other difference, the lane restores the card file from HEAD and lists it, with no retry.
Exact text, which does not begin with M and a number: A converted surface whose descriptor declares the mobile platform cannot carry the placeholder word UNRESEARCHED in any config page setting: the refusal that already exists (scripts/surfaces/screen-checks.mjs SV-DESC through unresearchedCount, which counts config) is proved for a page setting by a planted-defect test that is red with the word in debounce_ms, min_query_len or lookup_stale_ms of a converted mobile descriptor and green without it, and the emitter (scripts/surfaces/emit-mobile-surfaces.mjs, converted ids only) refuses the same case unless the planner shows the screen checks always run first; draft descriptors keep the word (Spec 126:398) and the two validator tests in src/tests/surfaces/surface-conformance.logic.test.ts that pin the draft case (:1273 and :1333) are not changed; owed from task-378 and task-395 (MED, latent: no generated slice carries the word today and mobile/src/lib/sliceConfig.ts throws at module load if one did); RR-1018; its planner adds the schema, emitter and test paths to the Files line at its plan, and the line may wait long because this card's subject is matching the phone pages to their mocks.
If mcnav578 has folded and its change already refuses the word, or the lane head shows otherwise, the lane records what it read and does not add the line.
task-285 is confirmed by reading only. Nothing is edited (design ruling I2).

### Readers
- scripts/analysis/backlog-lib.mjs:77 readItems reads backlog/tasks and backlog/drafts only. Every tool built on it stops seeing an archived card.
- backlog-next.mjs:34 ref and :44 READY: an archived dependency reads as not done.
- backlog-brief.mjs:176 prints (no such task or draft file) for an archived dependency and goes on.
- backlog-status-check.mjs:86: check (b) flags every non-RUNNING card named in a Task: trailer.
- check-lane-close.mjs:1446 H10 reads backlog/tasks at the board ref.
- backlog-fold R5 at :483 reads covered paths and own cards of window lanes. R9 at :537 refuses only a real conflict.
- mcadopt-cards reads every card folder and keeps only the McAdopt label. None of the 22 carries McAdopt.
- proof-slice reads ids 123, 265, 266, 267 and 287. report-page TG2 and TG3 read 134, 135, 186, 262, 276, 277, 288 and 300. None is archived.
The final summary:
- says the READY drop from 85 to 83 is a correction, not a loss;
- lists the dead cards still READY: 379, 404, 405, 409, 428, 429, 434, 443, 447;
- says Spec 137 section 5 names backlog/tasks only. A first-use archive note in Spec 137 and a weekly-check line for the archive folder are spec edits, left to the orchestrator and listed. None is made on this card (design ruling M2).

### Status check and tools
- Baseline at HEAD: 8 FAIL b and 123 warnings. Expected after: about 22 new FAIL b (the 15 old cards, task-496 at its status commit, task-545, 428, 405, 385, 403, 413) and no new FAIL a. The check is advisory and wired to no hook, so a rise is not breakage. The cherry-pick commit names a RUNNING card and adds none.
- Jobs: the board-fold job runs every 20 minutes (scripts/board/launchd/com.maxbld.board-fold.plist:8) and the board-commit job every 10, so after a clean close the card folds on its own.
- Quiet window: the orchestrator edits none of the 22 Files-line card files or the 22 archived files from launch until the fold, and makes no plan edit on task-588 between the grounded plan and launch.
- Board edits that reach an archived path merge silently onto it. The lane records the blob-equality proof on the merged tree and never resolves a card file by hand.

### Commits (design ruling C1)
Message form: docs(137_mcqueue): task-588 ... (records only), with a Spec-diff line (card files and records only, no spec rule text moves). Task: task-588 plus one Task: task-N line for each staged card. No McBylaws-Task or McFrontend-Task trailer.
Operator-Ruling trailers: RR-1403 on C0, C6a and C6b; RR-1405, RR-0998 and RR-0447 on C3 and C4.
Size is MEASURED after each commit with node scripts/hooks/check-lane-close.mjs --review-diff task-588 | wc -c. Time is a GUESS.
- C0 records: the four texts byte for byte with sha256, context-r1.md, and the pre-registration note on task-588. Size 0. Time GUESS under 10 minutes.
- C1 RECOMPUTE.md, frozen, before any other card edit or lane commit that names a list id. Size 0. Time GUESS under 10 minutes.
- C2 cherry-pick of 8594b9d84 (Task: task-496). Size about 1,500. Time GUESS under 10 minutes.
- C3 the three DROPPED cards (Task: task-588, task-385, task-403, task-413). Size about 7,500. Time GUESS under 10 minutes.
- C4 archive: exactly the 22 moves, Task: task-588 only, no list id in any trailer or message. Size about 12,500 (the three DROPPED cards now show as whole deletions). Time GUESS under 10 minutes.
- C5 ARCHIVE-PROOF.md. Size unchanged. Time GUESS under 10 minutes.
- C6a notes on task-354, 366, 376, 381, 383, 389, 411, 90 and 373, and the pointer notes on 405 and 428. Size about 44,500. Time GUESS about 20 minutes.
- C6b notes on task-378, 395, 372, 374 and 384; task-377; task-496; the task-545 line. Size about 72,000. Time GUESS about 20 minutes.
- C7 OLDCARDS.md, the baselines after, and task-588's own dated note and final summary. Size unchanged. Time GUESS 10 minutes.
A board merge, if needed: git merge --no-ff --no-commit of a named board commit, then git commit with Task: task-588, then the proof re-run. Undo for any commit: revert it; never reset.
Station: once, on the finished tip with a clean worktree (RR-1379 L1). One more run only after a fix. It includes src/tests/backlog/**, src/tests/proof-slice.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts and src/tests/surfaces/mcadopt-cards.logic.test.ts.
Push review:
- contents: records, card notes, the 22 moves and 6 record files, no code;
- suite: selected per commit (a backlog-only commit selects none), and the full suite runs once at the push;
- gates: the commit-msg hooks;
- trailers: as above;
- the operator's tty step is the single push, which the lane hands over as the push-station command (lane-guard B4). Nothing else.
Review: form single.
- in-out-single.txt comes from --review-diff. One part, or two parts by commit (C0 to C5, then C6a to C7) if the reading after C6b is above 80,000.
- RECOMPUTE.md, the list diff and the proof table go into the review context.
- GROUNDER.md comes from a separate reviewer before any fix. The lane writes TRIAGE.md. FIX-CHECK.md and STATION.pass come after any fix.
Close: records only, --outcomes first. The Final Summary gives:
- the sha256 of the four texts, the measured sizes, the before and after figures;
- the 22 ids with the restore undo, and the three proof commands re-run;
- the decision ids, the task-496 branch sentence, the READY list;
- the operator points.
Status BUILT. The report gate's ref-move failure is expected when another lane commits; re-run it.
Size and stop:
- Part 1 is about 72,000 expected, 87,000 high, stop 100,000. Part 2 is 0 measured, plus the proof.
- A reading over the stop goes to a separate grounder, never to the operator.
- Undo: shorten the notes to verdict plus open items plus cites.
- The alternative with the 22 moves on the line costs about 241,000 and fits under 350,000. It is set aside by choice, because 22 identical files read twice prove less than equal blob ids.

### Operator points (the lane waits on none, RR-1229, RR-1311)
Operator point 1: Seven cards were taken off the archive list because they hold his words or work still owed: 379 and 409 (kept or placed by his rulings), 426 and 428 (the only repo copies of 'Yes change the working - obviously' and 'Mcfix cleanup is approved'; work owed), 405, 415 and 417 (his approved cleanup plan left them for his decision; 405 holds the only copy of 'I dont want to rule on every single fold'). This archives 22 of the 29, less than his yes.
Recommended: keep the seven; they can go when the two quotes are entered as decision records and the owed work (three wording copies, 45 pack files) sits on a live card, and when he says merge into 386 or keep for 405, 415 and 417; 379 and 409 only by a new ruling.
Default if unanswered: all seven stay and the archive is 22.
Keeping rulings quoted in this entry: task-379, 'task-379 kept, cut scope' (MORNING-DECISIONS.md:1385); task-409, 'approved' to 'Task 409, storey heights, is in Increment 1·B. Recommended yes.' (:1609-1610).
Operator point 2: Did he mean every old finding on the 15 cards ruled one by one? Several hundred per card were ruled by class, with the named, HIGH, MED and code-level ones one by one, and each note says the count.
Recommended: no, class ruling with counts stated is enough; name any card to get a one-by-one pass on a new card.
Default if unanswered: by class, counts stated.
Operator point 3: Task-385 was approved dropped on 2026-11-20 and read LATER; the lane sets it DROPPED with his word quoted, then archives it (undo: restore). Task-404 was approved dropped too, still reads LATER and stays on the board only because Spec 08 names it.
Recommended: set 404 DROPPED on his same approval (card 428 still owns that move).
Default if unanswered: 385 dropped and archived, 404 left unchanged and listed.
Operator point 4: Two storage policy points on task-90: the A-ST3 ceiling clause is unruled, and for A-ST5b (the tester's 309 rows) he answered 'whatever is prudent' but the register still reads OPEN.
Recommended: rule the ceiling after the task-273 measure; accept 'whatever is prudent' as no special case for testers (A-ST5b not adopted).
Default if unanswered: both stay open and listed.
Operator point 5: The 49 dead cards that pass the first two conditions but are named somewhere, the 5 with dependents and the 12 records-only cards are listed once with where, and none is archived.
Recommended: leave them; the 11 named only in live card bodies (110, 112, 125, 144, 212, 218, 219, 220, 349, 371, 382) are the first candidates once those notes are re-pointed.
Default if unanswered: all stay on the board with the label dead.
Operator list detail, in the final summary:
- the 49 by place, as SEAT-ARCHIVE.txt C(2) gives them;
- the 5 with their dependents: task-179 (197, 221, 297, 299), task-187 (196, 202, 221, 295), task-215 (221, 233), task-217 (221), task-139 (draft-15);
- the 12: 80, 81, 190, 216, 357, 391, 392, 393, 394, 401, 414, 504 (357 and 391 to 394 are McAdopt-SwitchOn);
- the 203 counted: 142 by status, 5, 49, 7;
- if F3 fell back, task-377 at OPERATOR.

### Checklist A to F (RR-1242)
A1 size re-measured by the real rule. Result: done, about 72,000, stop 100,000.
A2 readers gathered and traced (Readers section). Result: done; plan-readers is re-run on this Files line at plan-prep.
A3 no ids. Result: not applicable.
A4 operator points 1 to 5, each with a default, none blocking. Result: done.
A5 the section 7.6 hash line is kept as printed; the lane re-prints it at launch. Result: pending.
B1 readers traced by reading. Result: done.
B2 no generator. Result: not applicable.
B3 plain paths, 22 card paths and the review folder, no queue file. Result: done.
B4 no id row. Result: not applicable.
B5 size by commit with time GUESS. Result: done.
B6 no database. Result: not applicable.
B7 traps and failure block. Result: done.
B8 no queue or card file cited as evidence. Result: done.
B9 no prereg. Result: not applicable.
B10 no migration. Result: not applicable.
B11 a records card has no mock. Result: not applicable.
C1 to C6 one fold made (this one, from Plan-Grounder-W4); a plan edit wipes the review block, so the post step runs again. Result: fold done, re-run pending.
D1 no queue row. Result: not applicable.
D2 all card notes and the task-545 line are written in the lane after launch; the decision records are entered on the board before launch. Result: pending.
D3 to D5 fold check, name scan, launch with one Task trailer per card. Result: pending.
E1 NEXT.md copy of this checklist. E2 an off-list path, a size over the stop or a contradiction goes to a grounder. E2a and E2b do not apply (no mock). E3 to E6 station, review, close, fold. Result: lane.
F1 counts from the files; UNVERIFIED marked. Result: lane.

### Not built (owner)
- The UNRESEARCHED planted-defect proof: task-545.
- The pin holes: task-285, long-lived.
- The task-90 policy points, the close route of the OPERATOR cards, task-404, and the seven kept cards: the operator.
- The Spec 137 archive note and the weekly-check line: the orchestrator.
- Deleting branch wf2/mcdb496: the operator.

### Grounder fold map (one line per verdict)
plan-compliance-inc-1#1 fold: both scan scripts are named with sha256 bd7969e2da80 and 9993bc08e013 and run from a scratch folder outside the repo
plan-compliance-inc-1#2 fold: the two task-90 storage points are policy wording with no code owner, named in the note and the operator list under RR-1018
plan-compliance-inc-1#3 fold: both UNRESEARCHED entries cite sliceConfig.ts:14-16 and the task-90 entries cite 69a:697 and 69a:700
plan-compliance-ms-1#1 fold: the self-exemption is written into the RR-1405 decision text and RECOMPUTE.md with the asked question and the word yes
plan-compliance-ms-1#2 fold: 203 stay-cards split as 142 by status, 5, 49 and 7, with only the 49, 5, 12 and 7 listed
plan-compliance-ms-1#3 fold: RECOMPUTE.md records both script paths and sha256, the origin sha and the lane head
plan-compliance-ms-1#4 fold: task-385 is set DROPPED with its quoted approval before the move, 400 moves as it reads, 404 is operator point 3
plan-compliance-plan-protocol#1 fold: the archive commit holds exactly the 22 moves and no card edit; the task-588 note goes in C7
plan-compliance-plan-protocol#2 fold: dead-scan.mjs runs first and dead-scan2.mjs second; neither script is dropped
plan-compliance-plan-protocol#3 fold: the RR-1405 asked text and yes at MORNING-DECISIONS.md:7618-7619 are quoted as the basis for the own list
plan-compliance-plan-protocol#4 fold: A-ST5b at 69a:697 with the answer at MORNING-DECISIONS.md:719 and the ceiling at 69a:700, drift marked
plan-compliance-plan-protocol#5 fold: every commit C0 to C7 carries a MEASURED size and a time GUESS
plan-compliance-plan-protocol#6 fold: one push-review line names contents, suite, gates, trailers and the single tty push
plan-error-paths#1 fold: for task-496 the cherry-pick, then -d and the note, then the diff proof, then -s OPERATOR last
plan-error-paths#2 fold: the retry guard greps the stable text task-N · Backlog card · task-588 · lane mcold588
plan-error-paths#3 fold: for task-377 one -d, the diff proof, then -s DROPPED last, with no reset on any failure
plan-error-paths#4 fold: the recompute is frozen at C1 before any note, status edit or commit that names a list id
plan-error-paths#5 fold: a failing or unobtainable scan script stops the archive with nothing moved and the 22 listed UNVERIFIED
plan-error-paths#6 fold: on any task-545 diff beyond one acceptance line and the updated date the card file is restored from HEAD and listed, no retry
plan-error-paths#7 fold: a missing, empty or different source text stops the run before C0, checked against the four known sha256
integration#1 fold: notes come after the archive and each note is grepped for the 22 archived ids before commit
integration#2 fold: the status check expects 8 FAIL b before and about 22 new FAIL b after, advisory and wired to no hook
integration#3 fold: no hook checks the archive; the proof is pasted into the review context and re-run by the separate output grounder
integration#4 fold: no refusal is claimed for a board edit of a moved file; the quiet window and the merged-tree proof replace it
integration#5 fold: the orchestrator enters RR-1405 and RR-1403 on the board before launch and the lane runs no decision tool
integration#6 fold: the B1 sentence goes into the decision text and RR-0447 and RR-0998 go into the archive commit trailers
integration#7 fold: no reset in any failure path; the undo is git revert or backlog task restore, and restore only with the claim confirmed
integration#8 fold: task-398 holds @lane-BL-FOLDCHECK with no lane folder, so R5 and H10 do not fire; 398 and 408 move together
integration#9 fold: every constant of both scan scripts is listed with its line
integration#10 fold: the task-545 Files line holds the emitter only as prose and its planner rewrites it; the new line does not begin with M and a number
integration#11 fold: the board-fold job runs every 20 minutes and the board-commit job every 10, with a quiet window from launch to fold
integration#12 fold: the S9 no-move continue is cited at check-lane-close.mjs:1308 and mcadopt-cards keeps only the McAdopt label
reality-check#1 fold: task-379 and task-409 stay, the archive is 22, and both keeping rulings are quoted in operator point 1
reality-check#2 fold: task-405 stays and gets one pointer note on the RR-1403 checkers, open for the operator's word
reality-check#3 fold: task-385 DROPPED first, its ruling line quoting 1609-1610 and saying the approval overtakes the 1·B entry at 1385
reality-check#4 fold: decision-126 is described as holding the same quote and cite for the loading-screen item, and no second decision is entered
reality-check#5 fold: the task-377 -d rewrite replaces its Grounded: and Recommendation: lines; the other 14 cards keep theirs
reality-check#6 fold: A-ST5b has the answer whatever is prudent and the register still reads OPEN; the description says unruled in the register
reality-check#7 fold: the by-class clause with N counted from the lane FINDINGS file goes on all 15 notes, in AC 2 and AC 10
reality-check#8 fold: every item the checkers gave that the older text dropped is one clause in its card note
reality-check#9 fold: task-545 stays the owner, its subject and long wait are said, and emitter, schema and test are re-read at the lane head
reality-check#10 fold: the 384 note and the final summary say the task-285 owner is long-lived and undated
reality-check#11 fold: the known drifts are listed and the pin function is written as surface-conformance.logic.test.ts:1111-1122
reality-check#12 fold: condition 3 says in words that docs/reports and dead-labelled cards are not counted as naming
reality-check#13 fold: the task-496 Grounded: line uses the G2 text, per the orchestrator's record, with task-571 superseding the figures
reality-check#14 fold: trap 3 applies to commit messages only and card notes keep M-246 with ids only inside quoted words
reality-check#15 fold: the Files line holds 22 card paths, written once, and the 22 archived files are 92,984 bytes
regression#1 fold: the archive rests on RR-0998 with RR-1405 and the decision text narrows RR-0447 for the archived set only
regression#2 fold: task-426, 428, 405, 415 and 417 stay under the fourth condition and are listed in operator point 1
regression#3 fold: the 29 or 27 branch is removed; 379 and 409 stay with their keeping rulings quoted
regression#4 fold: an open card on the list is set DROPPED with a quoted ruling before it moves, or left on the board and listed if a hook refuses
regression#5 fold: task-377 DROPPED on its true basis, card 428 named as owner, RR-1270 item 2 shown not to apply
regression#6 fold: 8594b9d84 is cherry-picked first while task-496 is RUNNING, with a verbatim-copy fallback
regression#7 fold: the task-545 line is narrowed to converted mobile surfaces, proving the existing refusal and keeping the draft tests
regression#8 fold: each note whose task-583 note says separate grounder owed gets the answered-in-part sentence
regression#9 fold: the archive stays off the Files line with the stated safeguards; the 241,000 alternative is set aside by choice
regression#10 fold: the by-class count comes from the lane FINDINGS file on all 15 notes, and the description says among the findings the checkers read
regression#11 fold: the final summary calls the READY drop from 85 to 83 a correction and lists the dead cards still READY
regression#12 fold: the 22 carry no note and the summary says a later ruling naming one needs restore, edit and archive

Plan review round 1: 59 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-588/GROUNDER-PLAN.md; triage docs/reports/reviews/task-588/TRIAGE-PLAN.md
plan-compliance-inc-1#1 MED folded both scan scripts ar
plan-compliance-ms-1#1 MED folded the self-exemption i
plan-compliance-ms-1#2 MED folded 203 stay-cards split
plan-compliance-ms-1#4 MED folded task-385 is set DROP
plan-compliance-plan-protocol#1 MED folded the archive commit h
plan-error-paths#1 MED folded for task-496 the che
plan-error-paths#2 MED folded the retry guard grep
plan-error-paths#3 MED folded for task-377 one -d,
plan-error-paths#4 MED folded the recompute is fro
plan-error-paths#5 MED folded a failing or unobtai
integration#1 MED folded notes come after the
integration#2 MED folded the status check exp
integration#3 MED folded no hook checks the a
integration#5 MED folded the orchestrator ent
reality-check#1 MED folded task-379 and task-40
reality-check#2 MED folded task-405 stays and g
reality-check#3 MED folded task-385 DROPPED fir
reality-check#4 MED folded decision-126 is desc
reality-check#5 MED folded the task-377 -d rewr
reality-check#6 MED folded A-ST5b has the answe
reality-check#7 MED folded the by-class clause
reality-check#8 MED folded every item the check
reality-check#9 MED folded task-545 stays the o
regression#1 HIGH folded the archive rests on
regression#2 HIGH folded task-426, 428, 405,
regression#3 MED folded the 29 or 27 branch
regression#4 MED folded an open card on the
regression#5 MED folded task-377 DROPPED on
regression#6 MED folded 8594b9d84 is cherry-
regression#7 MED folded the task-545 line is
regression#9 MED folded the archive stays of
regression#10 MED folded the by-class count c
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-25 taken on the board at lane launch (lane mcold588, worktree /Users/brettpreston_macmini/Buildo-wt-mcold588, branch wf2/mcold588), RR-0240

Pre-registration 2026-12-25 (lane mcold588, commit 0, records only; heads printed at launch: board wf2/board 75455b5c5, lane HEAD 75455b5c5, origin wf1/mb-rulings 53cee2dbf; decision records on the board at the branch point: decision-373 (RR-1405) and decision-374 (RR-1403), board commit 34a749bd4, entered by the orchestrator; the lane runs no decision tool). Sources read and copied byte for byte into docs/reports/reviews/task-588/: CHECKER-A.txt sha256 b5077c9bf0ba, CHECKER-B.txt b210856a4b75, CHECKER-C.txt ca01d31c9051, SEAT-ARCHIVE.txt 271370f2df94 (all four equal the plan's hashes); context-r2.md sha256 882bc34a6e01 committed with them. Scan scripts present: dead-scan.mjs bd7969e2da80, dead-scan2.mjs 9993bc08e013. Baselines at launch (backlog-next --today 2026-12-24): cards 588, archive 0, READY 85, OVERDUE 195, DUE 0, OPERATOR 30; status check 8 findings (FAIL b), 123 warnings; rule-lists check-tasks exit 0; rule-lists page --check current; doctor no duplicate ids. Expected moves, all through the card tool, in the plan's order: C1 RECOMPUTE.md frozen; C2 cherry-pick of 8594b9d84 (task-496 stays RUNNING); C3 three LATER cards set DROPPED with a ruling line; C4 exactly 22 moves to backlog/archive/tasks, no card edit; C5 ARCHIVE-PROOF.md; C6a and C6b one dated note on each of the 15 old cards, pointer notes on task-405 and task-428, task-377 DROPPED, task-496 OPERATOR, one acceptance line on task-545; C7 OLDCARDS.md and the after figures. No label, title, type or assignee changes; no queue file, spec rule or code changes.

Dated note 2026-12-25 (M-246, prior text kept; task-588 · Backlog card · task-588 · lane mcold588; RR-1403 and RR-1405, operator, verbatim, quoted in the description): the work of C0 to C6b is landed in lane mcold588: C0 e75926366 (the four source texts, sha256 b5077c9bf0ba, b210856a4b75, ca01d31c9051, 271370f2df94), C1 95ee4852c (RECOMPUTE.md: 29 pass conditions 1 to 3, the same 29 as the reader check; 22 after condition 4, a subset), C2 2917ffb90 (cherry-pick of 8594b9d84, same patch id), C3 d6aeb2caa (task-385, 403, 413 DROPPED with the rulings quoted), C4 99e044fd1 (22 R100 moves to backlog/archive/tasks, nothing deleted), C5 fb0039071 (ARCHIVE-PROOF.md, blob equal 22 of 22), C6a b0f213156 and C6b 4b37d1b37 (dated notes on the 15 old cards, pointer notes on task-405 and task-428, task-377 DROPPED, task-496 OPERATOR, acceptance line #15 on task-545). Archive note: the 22 archived cards carry no note; a later ruling that names one needs backlog task restore, the edit, and archive again; the id list is on this card and in docs/reports/reviews/task-588/RECOMPUTE.md. No hook checks the archive; equal blob ids prove it. Figures before and after (backlog-next --today 2026-12-24): cards 588 to 566, READY 85 to 83, OVERDUE 195, DUE 0, OPERATOR 30; status check 8 findings before and after (the Task lines of these messages sit before a separate Co-Authored-By paragraph, so git's trailer parser does not read them, as for task-583); check-tasks exit 0; page --check current; doctor no duplicate ids. Size of the review diff after C6b: 94,504, under the stop of 100,000 and above 80,000, so the review runs in two parts by commit (C0 to C5, then C6a to C7). The five operator points are applied at their defaults and listed in docs/reports/reviews/task-588/OLDCARDS.md section 7; deviations from the plan text are in its section 9.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
BUILT by lane mcold588 on 2026-12-25 (records only). Commits: C0 e75926366 (source texts, pre-registration), C1 95ee4852c (recompute, RECOMPUTE.md), C2 2917ffb90 (cherry-pick of 8594b9d84, patch-ids equal), C3 d6aeb2caa (task-385, 403, 413 DROPPED, RR-0998 and RR-1405 quoted), C4 99e044fd1c97d1ab280e5871da64deb989b90d39 (22 archived, moves only), C5 fb0039071 (ARCHIVE-PROOF.md), C6a b0f213156, C6b 4b37d1b37 (15 verdict notes, two pointer notes, task-377 DROPPED, task-496 OPERATOR, task-545 line 15), C7 bf3027ecd (OLDCARDS.md), 57665c6a2 (review input), 771c5938b (GROUNDER.md, TRIAGE.md). Station PASS on bf3027ecd, run 1 (2026-12-25T04:11:11Z), every step rc=0.
Source texts sha256: CHECKER-A b5077c9bf0ba, CHECKER-B b210856a4b75, CHECKER-C ca01d31c9051, SEAT-ARCHIVE 271370f2df94 (all equal to the plan's hashes).
Review-diff size: C2 3,322; C3 13,644; C5 15,668; C6a 60,072; C6b and C7 94,504 (under the 100,000 stop; reviewed in two parts, K1).
Archived (22): task-10, 13, 103, 106, 107, 108, 109, 145, 158, 159, 166, 169, 171, 206, 261, 385, 398, 400, 403, 408, 413, 416. The recompute at the lane head passed 29, the same 29 as the reader check; condition 4 kept task-379, 405, 409, 415, 417, 426, 428. Diff to the 29: none added, those seven left out. Undo: node_modules/.bin/backlog task restore task-N per card (the file moves back unchanged); for task-385, 403 and 413 also set the status back as recorded in their 2026-12-25 notes.
Proofs re-run at 771c5938b and printed in ARCHIVE-PROOF.md form: 22 of 22 blob pairs equal (before, C4, HEAD); git diff --find-renames=100% --name-status on C4 shows 22 R100 and 0 other lines; 22 files in backlog/archive/tasks and none of the old paths at HEAD, git status clean. ARCHIVE-PROOF.md sha256 5016a831bcb7. The output reviewer re-ran all three and listed them.
Figures, before at 75455b5c5 and after at 4b37d1b37: cards 588 to 566 on the board (archive 0 to 22), READY 85 to 83, OVERDUE 195, DUE 0, OPERATOR 30 (task-377 left, task-496 joined). Status check 8 FAIL b and 123 warnings both times (not about 22 more: the Task lines sit before a separate Co-Authored-By paragraph, so git's trailer parser at backlog-status-check.mjs:32 does not read them; review#2 confirms). check-tasks exit 0, page --check current, doctor clean, both times.
Decision records: decision-373, decision-374 (entered by the orchestrator before launch).
task-496: reads OPERATOR with the G2 lines and a dated note quoting RR-1404 '2. done.'; the content of 8594b9d84 is on this branch through C2.
Dead cards still READY after the archive (15, the plan listed 9): task-379, 390, 391, 392, 393, 394, 401, 404, 405, 409, 428, 429, 434, 443, 447.
Operator points, defaults applied: 1 archive 22, not RR-1405's 29 (stay list in OLDCARDS.md section 7: the 7, the 49, the 5, the 12 and the 203 by reason); 2 the by-class clause on every note, less than RR-1403 read finding by finding; 3 task-377 DROPPED on the 2026-11-20 approval; 4 task-496 OPERATOR; 5 the two task-90 points are policy wording with no code owner (RR-1018).
Principles served: observable (the board matches the work done), accurate (verdicts and cites as read at the lane head), understandable (one note form per card), standardized (card tool moves only).
Correction from review#1 (piled, not written on the card): the task-395 note cites the UNRESEARCHED pin as surface-conformance.logic.test.ts:1331-1333; the test opens at :1332, its first expect at :1333.
Deviations: the task-377 Recommendation names the 2026-12-25 note (the plan said 2026-12-24, which does not hold the old line; review#3 confirms); the C3 RR-0447 trailer has no date; the archived files total 95,694 bytes, not 92,984 (measured before C3). UNVERIFIED: the N counts for task-354 and task-90; the 69a A-ST5b wording.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 4 pile; grounder docs/reports/lanes/2026-12-25/mcold588/GROUNDER.md; triage docs/reports/lanes/2026-12-25/mcold588/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
