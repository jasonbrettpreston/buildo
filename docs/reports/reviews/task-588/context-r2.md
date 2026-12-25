# Review context for task-588 (no plan id) written 2026-12-25 by backlog-brief.mjs (round 2)

## Task
task-588 OLDCARDS.RECORD: the separate checker's verdicts on the 15 old cards put on record, task-377 and task-496 trued up, and 22 safe dead cards archived (records only; RR-1403, RR-1405, RR-0998, RR-1404)
status: RUNNING · milestone: m-3 · assignee: @lane-mcold588 · labels: McQueue, records

## Description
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

## Acceptance criteria
- #1 The three checker texts and the reader check text are in the repo unchanged under docs/reports/reviews/task-588/, each with its sha256 (b5077c9bf0ba, b210856a4b75, ca01d31c9051, 271370f2df94) in the final summary; an unreadable or empty source stopped the run before the first commit; exception none.
- #2 Each of the 15 cards carries one dated note in the E1 form: verdict, every open item with severity and path:line as read at the lane head, what the checker could not settle, the by-class clause with its count, the items of E3, the sentence on the task-583 separate-grounder text; the status of none moves to BUILT or DONE; exceptions: task-377 and task-496 by line 4, and a count the lane FINDINGS file cannot give reads UNVERIFIED.
- #3 Every medium open item has an owner or an operator line: the UNRESEARCHED crash has one acceptance line on task-545 (text H2) or a recorded reason it was not added; the renderer pin holes are confirmed on task-285 and named long-lived; the two task-90 points are on the operator list as policy wording with no code owner (RR-1018).
- #4 task-377 reads DROPPED with its ruling line, rewritten Grounded: and Recommendation: lines and the true basis of F1, or stays OPERATOR with the reason (F3); task-496 reads OPERATOR with the G2 lines and a dated note quoting RR-1404, and the content of 8594b9d84 is on the board.
- #5 RR-1405 and RR-1403 are entered as decision records on the board before launch; the safe list is recomputed at the lane head with the saved scripts before any other card edit, under the four conditions of A3; any card that fails, or that a ruling keeps, places or leaves owed, is left and named; the final list is 22 and is a subset of the reader check's 29.
- #6 The three open cards on the list are DROPPED first with a ruling line (A5); the 22 are archived with the card tool in the lane worktree in one commit of moves only, each file's text unchanged, nothing deleted; the undo is written in the final summary.
- #7 Before and after figures are recorded as in A4 (cards 588 to 566, READY 85 to 83, OVERDUE 195, DUE 0, OPERATOR 30), with the status check (8 FAIL b before; about 22 more after, advisory), check-tasks exit 0, page --check unchanged, doctor with no new duplicate ids, and the tests that read live cards (proof-slice, report-page TG2 and TG3, mcadopt-cards, the backlog tests) green in the one station run.
- #8 The cards not archived are listed once for the operator: the 7 taken off the list with reasons, the 49 named somewhere with where, the 5 with dependents, the 12 records-only cards, and the 203 stay-cards counted by reason; this asks for less than RR-1405's 29 and says so (Operator point 1).
- #9 The final list is a subset of the list the reader check passed; the diff is printed.
- #10 Every one of the 15 notes carries the by-class clause; this asks for less than RR-1403 read as finding by finding and says so (Operator point 2).
- #11 The three proof commands are re-run at the final tip and after any board merge and printed in the final summary; the separate output grounder lists the commands it re-ran.

## Implementation Plan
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

#### Decision records, before launch (the orchestrator's steps, design ruling B2)
1. git grep -n for RR-1405 and RR-1403 in backlog/decisions. None is expected, and the tool refuses a duplicate.
2. With board backlog/ clean (fold rule R2), run: node scripts/analysis/backlog-decision.mjs --title 'RR-1405 the safe dead cards archived on the old-cards records card after a reader check' --date 2026-12-24 --quote yes --cite ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:7619 --text '<the B1 sentence and the asked text>' --tasks task-588.
3. The same for RR-1403: --quote is the full verbatim string at :7608, --cite is :7608, and the text says the 15 are reviewed by a separate checker; the other two parts of his message were questions, not rulings.
4. Wait for the board-commit job (10 minutes), or confirm that git status --porcelain -- backlog is empty. Make no plan edit on task-588 after its plan is grounded and before launch.
5. The lane prints the two decision ids and runs no decision tool.
RR-1404 is not entered as a decision. It is an operator action report ('2. done.'), quoted in the task-496 note and in the summary.
B1 sentence for the RR-1405 text, exactly: This narrows RR-0447 (decision-232, 'Label only, nothing archived') for the cards that pass the archive conditions on the card named below, as RR-0998 of 2026-12-09 already allowed; decision-232 and the readings of RR-0462 and RR-0488 stay as prior text, and every other dead card keeps the label only.
The text names no card id. It quotes the asked question of RR-1405, 'Do you want me to add the archive of the safe dead cards to that records card, after a reader check?', and the answer 'yes' (MORNING-DECISIONS.md:7618-7619) as the basis for the records card holding its own list. Undo: a later decision record supersedes it, never a deletion.

#### Archive list (design rulings A1 to A5)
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

#### The three open cards set DROPPED first (C3, design ruling A5)
Order per card: -d from backlog task view --plain, adding one description line starting ruling:. Then one dated note, then the git diff proof, then -s DROPPED last. The lane greps for the ruling line before inserting it.
- task-385: ruling: 'For those labelled dead - I beleive they are all dead and can be removed from teh board with limited review' (operator, RR-0998, 2026-12-09); 'yes' (operator, RR-1405, 2026-12-24); 'approved' (operator, 2026-11-20, to 'Record 385, 397, 400 and 404 as dropped, and 371 and 377 as closed superseded. Recommended yes.'; MORNING-DECISIONS.md:1609-1610, which overtakes the 1·B entry at :1385).
- task-403 and task-413: ruling: the RR-0998 and RR-1405 quotes as above. The cleanup plan's verdicts (403 superseded by the definitive list; 413 done by task-406) are quoted as the orchestrator's plan lines, not as rulings, and no card is called done.
- Note form: Dated note D (M-246, prior text kept; task-N · Backlog card · task-588 · lane mcold588; RR-0998, operator, verbatim, quoted in the ruling line): status DROPPED set before archive under RR-0998 and RR-1405, route-rs1209 section D; archived in the same lane; restore with backlog task restore task-N.
- If a hook refuses DROPPED, that card is archived as it reads and listed. Undo: restore, then backlog task edit -s LATER with a note.

#### Recompute, frozen at C1 (design rulings A3 and L2)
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

#### Archive (C4) and proof (C5), design rulings D1 and D2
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

#### task-496 (C2 and C6b, design rulings G1 to G3)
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

#### task-377 (C6b, design rulings F1 to F3)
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

#### Notes on the 15 cards (C6a and C6b, design rulings E1 to E5)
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

#### UNRESEARCHED owner, task-545 (C6b, design rulings H1 to H3)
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

#### Readers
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

#### Status check and tools
- Baseline at HEAD: 8 FAIL b and 123 warnings. Expected after: about 22 new FAIL b (the 15 old cards, task-496 at its status commit, task-545, 428, 405, 385, 403, 413) and no new FAIL a. The check is advisory and wired to no hook, so a rise is not breakage. The cherry-pick commit names a RUNNING card and adds none.
- Jobs: the board-fold job runs every 20 minutes (scripts/board/launchd/com.maxbld.board-fold.plist:8) and the board-commit job every 10, so after a clean close the card folds on its own.
- Quiet window: the orchestrator edits none of the 22 Files-line card files or the 22 archived files from launch until the fold, and makes no plan edit on task-588 between the grounded plan and launch.
- Board edits that reach an archived path merge silently onto it. The lane records the blob-equality proof on the merged tree and never resolves a card file by hand.

#### Commits (design ruling C1)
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

#### Operator points (the lane waits on none, RR-1229, RR-1311)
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

#### Checklist A to F (RR-1242)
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

#### Not built (owner)
- The UNRESEARCHED planted-defect proof: task-545.
- The pin holes: task-285, long-lived.
- The task-90 policy points, the close route of the OPERATOR cards, task-404, and the seven kept cards: the operator.
- The Spec 137 archive note and the weekly-check line: the orchestrator.
- Deleting branch wf2/mcdb496: the operator.

#### Grounder fold map (one line per verdict)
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

## Implementation Notes
2026-12-25 taken on the board at lane launch (lane mcold588, worktree /Users/brettpreston_macmini/Buildo-wt-mcold588, branch wf2/mcold588), RR-0240

## References
- docs/reports/reviews/task-588/GROUNDER-PLAN.md
- docs/reports/reviews/task-588/TRIAGE-PLAN.md
- docs/reports/reviews/task-588/seat-integration-1.md
- docs/reports/reviews/task-588/seat-reality-check-1.md
- docs/reports/reviews/task-588/seat-regression-1.md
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
- RR-0341 Loading screen gives up after 60 seconds — "approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1610)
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
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus — "proceed. Are there any more questions - Label all realted tasks McFix Final. Ensure the previously mentioned tasks outside this plan are either updated or deleted or kept" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1915)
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
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks — "(1) all tasks that are no longer needed or merged are given the label dead - this should be all McFix labels" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2308)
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
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead — "If a task has a dead label it should be the only label" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2392)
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
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split — "But tasks that finish and are pushed then move through as normal as done." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2547)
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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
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
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
- RR-1096 Migration 342: the measured rolled-back write is enough for the storage-sizing line
- RR-0167 Answer ONE-13
- RR-1135 task-550 lands as built; acceptance item 3 (the bottom checklist fully visible) closes as not met; a fit card follows if the phone look shows it still cut off
- RR-1340 the pitched-roof peak where the by-law limits overall height but not wall height is the overall height limit less any dropped storey, reading b
- RR-1377 MB-54, MB-55 and MB-56 are dropped; one records card trues up stale queue rows; increments 7 and 8 run after the adoption cards; the stage after McAdopt is labelled McAdopt-SwitchOn
- RR-1405 the safe dead cards archived on the old-cards records card after a reader check — "yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:7619)
- RR-1403 the 15 old cards reviewed by a separate checker — "1. need to review the 15 of the 22 old cards with a seperate checker - do we need to remove the 4 databse rows - what is the command - when is the station run." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:7608)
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
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "Customer report returns nothing (page:null until MB-44)" is overtaken: the report shell, task-484, is BUILT (fold 09b43367a). "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "Report declaration generated from the catalogue, not designed (design-fit)" is overtaken: task-345 built the report page table that gives every gap of the approved report its task (fold cf2f16acf). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). RR-1001, asked "5. Move the cost card from the launch milestone into 1·D?", operator, verbatim: "5. y": the cost card, task-277, belongs to 1·D (m-3), not to the launch gate (the card's own milestone field is not changed by this note). RR-1001 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), asked "1. Merge into the 12 cards above?", operator, verbatim: "As per teh Questions. yes - but which milestone do they go into and is this updated". The 12 cards are a proposal in ~/Buildo-scratch/lanes-20261209/COVERAGE-MAP-20261209.md, not built and not yet placed in milestones. RR-1005 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5333), operator, verbatim: "Well let's stick with the side view images and then get the picture tuner and use the picture tuner to create them now." RR-1006 (:5338), verbatim: "We need to record this stadnardization policy as well.  This should be held in McFrotnend or McReport as our standard and the Mcokc report should note this as well - so there is no confusion". RR-1007 (:5344), verbatim in part: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design." The side view is a saved image on every option, and the standard is to be held in the McFrontend handbook; neither is written yet.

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
- RR-0341 Loading screen gives up after 60 seconds (names RR-0341) — "approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1610)
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus (names RR-0385) — "proceed. Are there any more questions - Label all realted tasks McFix Final. Ensure the previously mentioned tasks outside this plan are either updated or deleted or kept" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1915)
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks (names RR-0447) — "(1) all tasks that are no longer needed or merged are given the label dead - this should be all McFix labels" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2308)
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead (names RR-0462) — "If a task has a dead label it should be the only label" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2392)
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split (names RR-0488) — "But tasks that finish and are pushed then move through as normal as done." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2547)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-1405 the safe dead cards archived on the old-cards records card after a reader check (names task-588, RR-1405) — "yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:7619)
- RR-1403 the 15 old cards reviewed by a separate checker (names task-588, RR-1403) — "1. need to review the 15 of the 22 old cards with a seperate checker - do we need to remove the 4 databse rows - what is the command - when is the station run." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:7608)

## Prior reviews and lane reports
### task-588 (this task)
- docs/reports/reviews/task-588/FINDINGS-PLAN.md
- docs/reports/reviews/task-588/FOLD-CHECK.md
- docs/reports/reviews/task-588/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-588/GROUNDER-PLAN.md
- docs/reports/reviews/task-588/READERS-PLAN.md
- docs/reports/reviews/task-588/TRIAGE-PLAN.md
- docs/reports/reviews/task-588/seat-integration-1.md
- docs/reports/reviews/task-588/seat-reality-check-1.md
- docs/reports/reviews/task-588/seat-regression-1.md

## Dependencies
- (none)
