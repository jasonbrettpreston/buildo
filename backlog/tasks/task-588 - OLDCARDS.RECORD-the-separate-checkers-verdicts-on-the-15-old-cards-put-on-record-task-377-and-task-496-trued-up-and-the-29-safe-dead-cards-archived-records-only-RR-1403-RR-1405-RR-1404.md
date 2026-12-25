---
id: TASK-588
title: >-
  OLDCARDS.RECORD: the separate checker's verdicts on the 15 old cards put on
  record, task-377 and task-496 trued up, and the 29 safe dead cards archived
  (records only; RR-1403, RR-1405, RR-1404)
status: LATER
assignee: []
created_date: '2026-12-25T02:36:00Z'
updated_date: '2026-12-25T02:50:00Z'
labels:
  - McQueue
  - records
milestone: m-3
dependencies: []
priority: medium
type: build
ordinal: 254220
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Files: backlog/tasks/task-90 - ST.N1-Land-the-McStorage-policy-v2-amendments-in-one-M-246-batch-after-push-6-and....md, backlog/tasks/task-354 - MOBILE.CI-1-Mobile-CI-baseline-on-the-pushed-tip-3-test-files-fail-lot-map-goldens-lot-map-page-behaviour-report-goldens-5-of-777-tests.md, backlog/tasks/task-366 - COMPLY.2-Launch-script-attaches-the-governing-rule-lists-by-touched-path-the-close-gate-refuses-a-task-without-the-compliance-lens-output-per-list-and-a-separate-grounder-verdict.md, backlog/tasks/task-372 - FIX.PROJ-Report-projection-freshness-compares-the-whole-stamp-the-sq-ft-factor-and-the-lot-size-window-are-settings-a-property-test-on-rounding-D1-D2-D9-D6.md, backlog/tasks/task-373 - FIX.SEMI-Semi-page-Continue-goes-through-the-query-layer-the-entitlement-query-key-is-registered-the-report-screen-gate-has-its-stability-test-D5-D4-D12.md, backlog/tasks/task-374 - FIX.FOOTER-Web-report-footer-links-use-the-router-and-meet-the-44-px-target-D7-D8.md, backlog/tasks/task-376 - FIX.SPECS-Specs-and-contracts-brought-up-to-the-1·B-rulings-the-entitlement-contract-Spec-100-meter-rule-the-semi-hold-D3.md, backlog/tasks/task-377 - VERIFY.C-Verify-the-four-conflict-recommendations-C1-to-C4-before-the-operator-decides.md, backlog/tasks/task-378 - FIX.TUNE-Phone-tunables-are-data-not-code-lookup-and-entitlement-contract-entries-corrected-D14-D15.md, backlog/tasks/task-381 - STD.HOOKS-Three-shared-phone-hooks-replace-the-copied-redirect-back-and-debounce-code-in-the-parcel-tool-pages.md, backlog/tasks/task-383 - STD.ROUTE-Thin-lookup-route-the-flow-moves-into-src-lib-parcels-one-shared-parcel-tool-gate-helper-for-lookup-and-lot-size.md, backlog/tasks/task-384 - STD.REPORT-OWN-The-web-report-renderer-gets-a-census-owner-and-comes-under-the-existing-text-component-and-44-px-checks.md, backlog/tasks/task-389 - SRCH.LEGAL-The-legal-line-on-the-phone-search-page-moves-to-the-bottom-C3-ruled-b.md, backlog/tasks/task-395 - FIX.CONFIG-BOUNDS-Every-page-setting-carries-bounds-and-a-stated-failure-behaviour-Spec-128-Rule-3.md, backlog/tasks/task-411 - FIX.AREA-FACTOR-The-lead-detail-API-serves-the-area-already-converted-the-two-typed-phone-copies-of-the-factor-are-deleted.md, backlog/tasks/task-496 - DB-card-the-task-486-recompute-rehearsed-on-the-test-stack-then-run-on-dev-on-the-operators-typed-GO-three-fitted-rows-for-every-stored-lot.md, backlog/tasks/task-545 - McApp-card-the-phones-non-report-pages-match-their-approved-mocks-the-splash-and-connecting-screen-the-lookup-bottom-two-lines-the-loading-animation-departures-from-Mock-10-Tracked-Lots-and-Account-layout-RR-1101.md, docs/reports/reviews/task-588/

Records only: no code, test or spec rule changes. This card carries two operator rulings of 2026-12-24 (RR-1405 adds the archive to the old-cards records card).

Part 1, the old cards (RR-1403, operator: the 15 old cards that no separate checker had ruled are reviewed by a separate checker). Three separate read-only checkers ruled the 15 cards against today's code on 2026-12-24 (task-354, 366, 372, 373, 374, 376, 377, 378, 381, 383, 384, 389, 395, 411, 90). Results:
- No HIGH defect is live.
- Four medium items are open. (1) A page setting may hold the placeholder word UNRESEARCHED, and the phone then throws at load (task-378 and task-395; latent, no slice carries it today). (2) The report renderer pin counts only (task-384; owed on task-285). (3) and (4) Two storage policy points were never ruled (task-90).
- task-377 is superseded. The operator approved recording it closed superseded on 2026-11-20.
The three texts were saved unchanged and are the source: ~/Buildo-scratch/mcfrontend/oldcards/CHECKER-A.txt, CHECKER-B.txt, CHECKER-C.txt. This card:
- puts the three texts on record in the repo;
- writes each card's verdict and open items as one dated note;
- gives every medium open item an owner on an existing card (RR-1018);
- records task-377 as DROPPED with the operator's word quoted (Spec 137 has no superseded word; DROPPED is closed by an operator ruling, quoted);
- trues up task-496 to OPERATOR with the retirement of lane mcdb496 (RR-1404) and job MB119-GO2 named.
No card is marked BUILT or DONE against the close check. No close code changes (RR-0672). The Grounded: and Recommendation: lines task-583 wrote on the 14 OPERATOR cards stay as they are.

Part 2, the archive (RR-1405, operator: yes to archiving the safe dead cards after a reader check; nothing deleted). The reader check is ~/Buildo-scratch/mcfrontend/oldcards/SEAT-ARCHIVE.txt, with dead-225-table.tsv and dead-scan2.mjs. It found 29 cards that meet all of these:
- they carry the label dead and are MERGED, DROPPED or never built;
- no live card or draft depends on them;
- no test, tool, hook, spec, queue row, decision or live card names them.
The 29: task-10, 13, 103, 106, 107, 108, 109, 145, 158, 159, 166, 169, 171, 206, 261, 379, 385, 398, 400, 403, 405, 408, 409, 413, 415, 416, 417, 426, 428.
This card archives them with the card tool (backlog task archive, which restore reverses; never delete). The archive runs in the lane worktree, after the list is recomputed at the lane's head. The recompute leaves out this card's own body. It also reads the operator rulings file. task-379 (kept with cut scope; owner of the report-compute parity lock) and task-409 (placed in Increment 1·B) are named there. The plan's grounder rules whether they stay.

The other 196 dead cards stay. These are listed for the operator and not archived:
- the 49 that pass the first two conditions but are named somewhere;
- the 5 with dependents;
- the 12 records-only cards.

The 29 card files are not on the Files line, and the close check does not need them there. A backlog path is exempt from the outside-Files refusal (check-lane-close.mjs:831). An uncovered backlog path is only optional in the coverage set (:184-191). The archive commit is proven by equal blob ids (ARCHIVE-PROOF.md), not by reading the text.

Size, re-measured at the plan (RR-1238). The measure prints only the paths the Files line covers, minus the exempt paths and the card's own file (check-lane-close.mjs:190, :1623). docs/reports/reviews/** is exempt, and the archive paths are not covered, so neither is measured. Part 1, the 17 card files: about 55,000 expected, 70,000 high. Part 2, the archive: 0 measured; the reviewer gets the mechanical proof. Total about 55,000. Stop 100,000. A reading over the stop goes to a separate grounder, never to the operator. Under the alternative in open choice 1 (the 29 source and destination paths on the line), the total is about 305,000 and the stop stays 350,000 (RR-1270 item 1). It is one card by the operator's word (RR-1405, RR-0544), so it is not split.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The three checker texts and the reader check text are in the repo unchanged under docs/reports/reviews/ for this card, each with its sha256 in the card's final summary.
- [ ] #2 Each of the 15 cards carries one dated note with its checker's verdict, every open item with its severity and where it is in today's code, and what the checker could not settle; the status of none is moved to BUILT or DONE; the earlier reviews found outside the repo are named in the note where they exist.
- [ ] #3 Every medium open item has an owner: an acceptance line on an existing card named by the plan's grounder (the UNRESEARCHED load crash of task-378 and task-395; the renderer pin holes already on task-285 are confirmed there; the two storage policy points of task-90 are listed for the operator).
- [ ] #4 task-377 is recorded closed superseded with the operator's word of 2026-11-20 quoted, by the status word and route the plan's grounder rules; task-496 is trued up with the retirement of lane mcdb496 (RR-1404) and job MB119-GO2 named, by the same kind of ruling.
- [ ] #5 The ruling RR-1405 is entered as a decision record before any card moves; the safe list is recomputed at the lane's head with the saved script, and any card that no longer passes all three conditions, or that an operator ruling in the rulings file keeps or places in an increment, is left and named.
- [ ] #6 The safe dead cards are archived with the card tool in the lane worktree in one commit: only moves from backlog/tasks to backlog/archive/tasks, each file's text unchanged; nothing is deleted; the undo (restore) is written in the final summary.
- [ ] #7 Before and after figures are recorded: the card count, the ready, overdue, due and operator counts of the next-card tool, the status check and the task check; the tests that read live cards (proof-slice, report-page TG2 and TG3, mcadopt-cards, the backlog tests) pass in the station run.
- [ ] #8 The cards not archived are listed once for the operator: the 49 named somewhere, with where; the 5 with dependents; and the 12 records-only cards the reader check set apart.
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
Ticket: task-588, OLDCARDS.RECORD, records card. Lane mcold588, worktree Buildo-wt-mcold588, branch wf2/mcold588. It runs on the side while mcnav578 (task-578) builds.
Board head at this plan: c9fc7acab. At launch the lane re-prints the board head, its own HEAD and the origin tip.
Spec 137 section 7.6: the lane re-prints the line that backlog-brief.mjs --planner prints. task-583 printed sha256:a3e9643dc17f.

Rule: Spec 137 word list (137_mcqueue.md:84): DROPPED, Closed by an operator ruling. The ruling is quoted. No expiry.
Rule: Spec 137 (137_mcqueue.md:85): MERGED means the row is the same task as another row, MERGED into <id>.
Rule: Spec 137 section 1 (137_mcqueue.md:21): ruling: is a description line on FROZEN and DROPPED.
Rule: Spec 137 fold (137_mcqueue.md:220): the fold refuses a card edited on the board since the branch point and a conflict in a hand-written file.
Rule: rule-lists.json finished_statuses are BUILT, DONE and MERGED (scripts/analysis/rule-lists.json:31). DROPPED and OPERATOR are not finished, so the close check skips them (check-lane-close.mjs:1301).
Ruling: RR-1403 'need to review the 15 of the 22 old cards with a seperate checker'
Ruling: RR-1404 '2. done.'
Ruling: RR-1405 'yes'
Ruling, 2026-11-20 approval (MORNING-DECISIONS.md, the entry headed Operator APPROVES four items, at about :1608-1610): 'approved'. What was asked, as he pasted it back: 'Record 385, 397, 400 and 404 as dropped, and 371 and 377 as closed superseded. Recommended yes.' The repo record of the same approval is decision-126 (RR-0341). task-371 already reads DROPPED on it.
Ruling: RR-1018 'When you say not in this card you ned to find an existing card and add'
Ruling: RR-1221 'I just want the plan to include all the things that you nomally fail on'
Ruling: RR-1238 'seperating a card after the plan - which meanss the plan we need to be redone on the card again for the portion makes no sense'
Ruling: RR-1229 'yes and stop asking - just move forward and if there is an issue let me know'
Ruling: RR-1311 'keep with our decision model - make the decision - inform me and make it reversible'
Ruling: RR-0672 '1 yes as long as these dont circumvent the interntion of the rules'
Ruling: RR-0659 'If they have a label dead - they are not vaild'
Ruling: RR-0488 'But tasks that finish and are pushed then move through as normal as done.'
Ruling: RR-0852 'just label then as dead.'
Also cited, each quoted verbatim by the lane from the rulings file: RR-0447 (label only, nothing archived; decision-232), RR-1270 item 2 (task-372, 374 and 384 marked built rather than dropped), RR-1379 L1 (the station runs once, on the finished card).
Orchestrator decisions are sources, not rulings, and are never written as rulings: RR-1400, and the Reading lines under RR-1403 and RR-1404.

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: not applicable, no test count or exact-list pin moves; the reader check found no card-count pin and the lane re-greps for 588 and 559 at launch
2: not applicable, no generated output moves; plan-readers on this Files line is re-run at the plan-prep step and must list 0 generated readers
3: applies, Commits section: no M-, LC-, R-XX, INV- or BOOT- token and no FE id in any commit message or card note; rows are named in words
4: applies, Part 1 notes: each path:line is re-read at the lane head; mcnav578 changes emit-mobile-surfaces.mjs, mobile/__tests__/reportScreens.golden.test.ts, Spec 126 and Spec 135, so every note gives the head sha it was read at, and the task-545 line names the emitter without a line number
5: not applicable, no page-table key is added or removed; card notes and archive moves reach no fixture, golden or landing sample
6: not applicable, no file is created under a chk3 component glob; the only new files are records under docs/reports/reviews/task-588/ and backlog/decisions
7: applies, Readers section: directory readers of backlog/tasks and backlog/archive/tasks are named with what each does with an archived or OPERATOR card
8: applies, Recompute step: every condition reads a named source (card front matter, git log of origin/wf1/mb-rulings, git ls-files text, the rulings file); a failed read leaves the card unarchived and named
9: not applicable, no golden is captured or carried over; no capture script runs in the lane
10: applies, the Files line is written once at this plan, before launch, and not again
11: applies, OLDCARDS.md, RECOMPUTE.md and ARCHIVE-PROOF.md are written once, last; a second write takes the next number
12: not applicable, this records card draws nothing and changes no layout on any width or device
13: not applicable, no placeholder copy is written; notes copy the checkers' words and quote rulings with their ids
14: applies, every earlier owed item is in the plan: the task-285 pin-hole note (confirmed), the stale task-583 open point 3 on task-90 (corrected by note), the task-583 operator point 1 (route still unruled, default kept)
15: not applicable, this is a records card and not a McAdopt card, so section 5 lines M1 to M7, the mock and the seat questions do not apply and the McAdopt label is not used

null: applies, a card with no Grounded: line (task-496) gets one through -d; no other missing line is filled
link expired: not applicable, the card reads no signed link, cached URL or expiring token at any step
request fails: applies, a refused commit or failed card-tool call stops that commit; before any retry the lane greps the card for its exact dated-note line and appends only if absent; a failed archive call stops the run, and the lane restores what moved or resets the worktree to the commit before, then asks a grounder
row absent: applies, a safe-list id with no card file at the lane head is named in RECOMPUTE.md and skipped
user not entitled: not applicable, the card touches no route, account, plan or entitlement check of the app
Reduce Motion: not applicable, the card draws and animates nothing; it edits records only
read error: applies, when a git read, a card or the rulings file cannot be read, the card is left unchanged and listed UNVERIFIED
merge conflict: applies, on any conflict in a card file during a board merge the lane runs git merge --abort and asks for a fresh named board commit or a grounder; it never resolves a card file by hand

Database: no table, migration, SQL or job.
Ids claimed: none
No prereg or panel record.

### Part 1, the 15 cards (card tool only, in the lane worktree)
Status: none moves except task-377 (OPERATOR to DROPPED). Nothing moves to BUILT or DONE.
Labels: none change (RR-0659, RR-0488 recorded, not acted on).
Grounded: and Recommendation: lines: unchanged on all 14 OPERATOR cards. They stay true: the refusing leg and the shas are unchanged, and RR-1403 answers only the review part of task-583 operator point 1, not the close route. Editing them would mean a -d rewrite of 14 descriptions for no new fact. The undo is open choice 3.

Note form (one note per card, appended with backlog task edit <id> --append-notes; D is the lane's date; no double quotes, backticks or asterisks; code quoted by the checker is written in single quotes or in words):
Dated note D (M-246, prior text kept; task-N · Backlog card · task-588 · lane mcold588; RR-1403, operator, verbatim: 'need to review the 15 of the 22 old cards with a seperate checker'): separate checker Old-Card-Checker-X (read-only, ran nothing, 2026-12-24; text unchanged at docs/reports/reviews/task-588/CHECKER-X.txt, sha256 <12 hex>) rules VERDICT. Open: <item, SEVERITY, path:line>; ... Not settled by the checker: <items>. Earlier review outside the repo: <path, or none found>. Cites read at board head <sha>. Status unchanged; this note does not mark the card BUILT or DONE.

Cite handling:
- path:line is written as the checker gave it.
- The lane prefixes the full repo path it finds with git ls-files, and checks that the line still reads as quoted at its head.
- A line that moved is written as read with the word drift. One is known: sliceConfig.ts:15 is the read and the throw is at :16, so it is written mobile/src/lib/sliceConfig.ts:14-16. useParcelPageHooks.ts is mobile/src/hooks/useParcelPageHooks.ts.
- The results go in OLDCARDS.md, a table of card, cite, reads-as-quoted yes or drift.

Per-card content (copied from the checker texts, not softened; the lane copies the item wording from the named section):
- task-354 (A): SOUND. Open: none. Fixed or present: K4/F-1 (reportScreens.golden.test.ts:33, task-532); F-2 (Spec 100:191, task-389); K1 and K2 (parcelScreens.golden.test.ts:393, :127). Not settled: Mobile CI run 46457949621 green (AC2); reportScreens.golden.test.ts:354 still carries the old min-h-[44px] literal, not checked against the current helper message. The findings were folded by the lane itself, never by a separate checker. Earlier review: none found. Not labelled dead.
- task-366 (A): SOUND WITH OPEN ITEMS, all LOW:
  - unanchored Files: regex, rule-lists.mjs:407 and :412;
  - no_files_default.types unvalidated, rule-lists.mjs:384 and :619 (not live, rule-lists.json:271);
  - silent continue, check-lane-close.mjs:1298 (fires only for a staged deletion);
  - the fm.id fallback unchanged at check-lane-close.mjs:1347 (partly fixed :1351);
  - the 178 findings never ruled by a separate grounder (the checker ruled the final-round code-review and error-paths lines and the HIGH and BUG compliance lines only);
  - the label dead on a finished pushed card (RR-0488).
  Fixed: the table trusted from the working tree (check-lane-close.mjs:1327, :1317, :1289); git stderr (:60). Not settled: verifyResolved on a missing milestone letter (rule-lists.mjs:560-565, :875-880); AC3 and AC4 red or green today. Earlier review: none found.
- task-376 (A): SOUND WITH OPEN ITEMS, all LOW:
  - defect 1, the Spec 100 note over-claims the operator's words (100_mobile_parcel_cost_tool.md:136; mitigated by the task-387 note at :134);
  - defect 2, the lookup descriptor labels (contract_parcels_lookup.descriptor.json:6) against route.ts:124-129;
  - defect 3, the Spec 135 FE-31 footer note mis-attributes orchestrator text as operator, verbatim (135_mcfrontend_decisions_register.md:53);
  - defect 4, a record gap: lens/, wrong increment list, no GROUNDER.md, 162 lines ungrounded;
  - defect 5, spec-notes-1b.logic.test.ts pins prose only.
  AC3 not met. Not settled: AC2 today; the 162 lines one by one. Earlier review: ~/Buildo-scratch/lanes-20261119/inc1b/retro/BL-FIXSPECS/RETRO-376.md (retro grounder of task-405, DEFECTS: 5), re-ruled against today's files.
- task-381 (A): SOUND WITH OPEN ITEMS, all LOW:
  - the latch closes before navigation (mobile/src/hooks/useParcelPageHooks.ts:20-21);
  - no isError input (:15);
  - the debounce starts at the first value (:34);
  - the label dead.
  Judged against the Description (the card has no acceptance lines). Not settled: the actions-memo deps (code-review#3); phone tests green. No TRIAGE.md or GROUNDER.md. Earlier review: none found.
- task-383 (A): SOUND WITH OPEN ITEMS, all LOW:
  - src/lib imports route types (lookup-flow.ts:38);
  - no lot-size gate-order lock (lot-size/route.ts:61 before :74 is right today);
  - the surface-135 output never produced;
  - a NIT, the tmpdir leak (customer-report-read.logic.test.ts:824);
  - the label dead.
  The ALLOWED_REACHERS edit is moot as named. Not settled: Queryable export; empty parcelId 400; a later reach gate; the T10 libuv sort assumption (:809); the 222 tests not re-run. Earlier review: none found.
- task-389 (B): SOUND WITH OPEN ITEMS, LOW: stale under-the-input prose at src/tests/surfaces/site-footer.logic.test.ts:78, src/tests/surfaces/search-parity.golden.test.ts:51, :81, :118 (:122/:124 assert after, not last), and mobile/src/constants/parcelSearch.ts:324; the 2026-11-11 Spec 100 note keeps the old placement. Behaviour holds (SearchBinding.tsx:266, locked by parcelScreens.golden.test.ts:386). The grounder verdict is not in the repo. Not settled: phone tests; that only the line moved, today. Earlier review: ~/Buildo-scratch/lanes-20261119/inc1b/retro/BL-LEGAL/GROUNDER.md (195 findings: 37 CONFIRMED, 158 REJECTED).
- task-411 (B): SOUND WITH OPEN ITEMS, all LOW:
  - the phone schema is looser than the server, deliberately (schemas.ts:204 against types.ts:15);
  - no Spec 99 note;
  - mobile/src/constants/buildAnimation.ts:61 types 10.7639 (task-499, pinned by build-animation-content.logic.test.ts:90);
  - phone tests unproven.
  Not settled: the surface_descriptors seed row (surface-126-p5#1); the --check scripts; about 190 lines ruled by class. Earlier review: none found.
- task-90 (B): SOUND WITH OPEN ITEMS.
  - MED, docs only: the A-ST3 ceiling clause (ST-OP1) is unruled (69a:698; doc-16:9 Two WAIT); A-ST5b, the tester's 309 rows (ST-OP4), is unruled.
  - LOW: the REPORT.md OPEN items 1-5; the stale statements left for the orchestrator (MB-75, MB-76 Status lines; texts 265, 267, 281, 292) were not re-checked.
  - Now closed: A-S88, rule P9 and the FE-39 cost sentence, ruled RR-0934 and RR-0939 and landed by task-526 in 5f97e93d3 and 9ca06f2ff. The open point 3 waits wording of the task-583 note is stale.
  - Met: the Spec 126:810 correction, at Spec 126:814.
  - AC5: no GROUNDER.md, although an in-lane round ran (bc48872bf, aa8b5a7b0).
  The two MED points go on task-588's operator list. Not settled: a ceiling ruling after the lines the checker read. Earlier review: none outside the repo.
- task-373 (B): SOUND WITH OPEN ITEMS, LOW:
  - an unaborted timed-out fetch, and Try again sends a second GET (mobile/src/lib/semiQuestion.ts:28-36);
  - the residual named in the task-583 note survives only as the mount gate (semi-question.tsx:88-90 through useStoreAnsweredLookup, useParcelLookup.ts:314-317);
  - the Files line omits useParcelLookup.test.ts, useAnswerParcelLookup.hook.test.tsx and the gate test.
  AC2 red was a mobile typecheck only; AC3 not in the repo. Not settled: a server double count; the gate-test mock after task-267, 556, 565; AC4. Earlier review: ~/Buildo-scratch/lanes-20261119/inc1b/retro/BL-FIXPROJ/RETRO-372-373.md.
- task-377 (B): SUPERSEDED. The evidence was consumed by the operator's rulings at MORNING-DECISIONS.md:1397-1404 and by task-387's notes (126:814, 126:1025, 100:134). C1 is still true: src/lib/parcels/report-compute.ts:146 passes two of four context keys, and the parity lock is owed to task-379; that is not a defect of this card. AC3 was overtaken by the rulings. Not settled: VERIFY.md C2-C4 read only through REPORT.md. Earlier review: none found. Close part: see the task-377 step.
- task-378 (C checker; task-583 form B): SOUND WITH OPEN ITEMS.
  - MED: the UNRESEARCHED crash, shared with task-395; owner task-545 by this card.
  - LOW: the semi descriptor wording at line 280 not re-read; the contract cite useParcelLookup.ts:362 against the staleTime at :368 (drift); fix-tune.logic.test.ts:33, :76 pin text; the round-1 red.out and commit.out are missing; the sliceNumber key is a plain string.
  AC2 partly met; AC3 not met. Not settled: phone tests. Earlier review: ~/Buildo-scratch/lanes-20261119/inc1b/retro/BL-FIXTUNE/GROUNDER.md (125 findings).
- task-395 (C): SOUND WITH OPEN ITEMS.
  - MED: the UNRESEARCHED gap. The card's own line, refuse UNRESEARCHED with a planted-defect test, is NOT met. Owner task-545.
  - LOW: lookup_stale_ms below 0 clamps to 0.
  Met: the eight maxbld_page_* rows; one reader; Spec 128:45. Not settled: mobile/__tests__/sliceConfig.test.ts run; 325 findings by class; overlay_search_permits_sheet unconverted, inferred. Earlier review: none (no retro/BL-CFGBOUNDS).
- task-372 (C): SOUND WITH OPEN ITEMS, LOW: src/components/admin/lead-inspector/CoaClassificationPanel.tsx:280 types 10.764. D1 was fixed by task-265 (project.ts:618-621, :639); D2, D6 and D9 met; the seed text fixed by task-454. AC3 not met. Not settled: the route always passing a record; goldens. Earlier review: RETRO-372-373.md. The RR-1270 item 2 reading and the bddcb8257 notes stand.
- task-374 (C): SOUND WITH OPEN ITEMS, LOW:
  - stale plain-tags comments at src/components/report/ReportPage.tsx:679 and src/components/surfaces/web/footerNode.ts:7;
  - a class-token-only 44 px test;
  - the Files line omits site-footer-route.ui.test.tsx.
  D7 (:14, :695) and D8 (:684) fixed. Not settled: red.out; the parity tests. Earlier review: ~/Buildo-scratch/lanes-20261119/inc1b/retro/BL-FIXFOOT/RETRO-374.md.
- task-384 (C): SOUND WITH OPEN ITEMS.
  - MED: the three shrink-only pin holes (surface-conformance.logic.test.ts:1105-1117 counts only; isDisplayText :1100). Owed on task-285, confirmed there.
  - LOW: no test asserts the Details label.
  Not settled: five lists with no output review; MF-57 against MF-14; the 105 goldens and the task-411 collision; the current REPORT_RENDERER_PIN counts. Earlier reviews: ~/Buildo-scratch/lanes-20261119/inc1b/retro/BL-REPORTOWN/GROUNDER.md (part one) and the grounder read in this card's notes (part two).

### Owners of the four medium items (RR-1018)
- UNRESEARCHED load crash: an acceptance line on task-545. task-545 is LATER and not running. It has no review folder, so lane-guard N1 cannot fire, and --ac is allowed. Its Files line already holds the outputs emit-mobile-surfaces.mjs writes and the phone search page. It is the only live LATER or WAITS card whose line touches this path. The lane adds it with backlog task edit task-545 --ac <text>, then proves with git diff that only one acceptance line and the updated date changed.
  Exact text: A page setting that holds the placeholder word UNRESEARCHED can no longer reach a phone slice: the surface schema or the emitter (scripts/surfaces/emit-mobile-surfaces.mjs, pageSettingBounds) refuses it for every registered page setting, a planted-defect test proves the refusal red then green, and the validator case in src/tests/surfaces/surface-conformance.logic.test.ts that accepts lookup_stale_ms set to UNRESEARCHED is changed to expect the refusal (owed from task-378 and task-395, MED, latent; separate checker 2026-12-24; today mobile/src/lib/sliceConfig.ts throws at module load for useParcelLookup.ts, semiQuestion.ts and SearchBinding.tsx; RR-1018; its planner adds the schema, emitter and test paths to the Files line at its plan).
  If mcnav578 has folded by then and its emitter change already refuses the word, the lane records that and does not add the line.
- Renderer pin holes: task-285 (WAITS, no review folder). The lane confirms with the card tool that its dated note of 2026-12-22 owes the three holes from task-384. No edit (AC3).
- task-90 storage points, A-ST3 ceiling and A-ST5b: the operator list.

### task-377 and task-496 (traced)
task-377:
- Type build, assignee @lane-BL-VERIFYC, label dead.
- BUILT, DONE or MERGED would run the full lane close on it, and leg 3 refuses (no TASK file names it; task-583 traced this).
- MERGED is also a finished word (rule-lists.json:31). It means the same task as another row, which this card is not.
- DROPPED is not finished (check-lane-close.mjs:1301 skips it). It is the Spec 137 word for closed by an operator ruling, quoted (:84). task-371 already reads DROPPED on the same approval.
- Route: backlog task edit task-377 -s DROPPED. Then -d with the description from backlog task view --plain, plus one line at the start of a description line: ruling: 'approved' (operator, 2026-11-20, to 'Record 385, 397, 400 and 404 as dropped, and 371 and 377 as closed superseded. Recommended yes.'; decision-126, RR-0341).
- Plus the one checker note. The note ends: Closed superseded: status DROPPED by the operator's 'approved' of 2026-11-20 (MORNING-DECISIONS.md at the 2026-11-20 approval heading, about :1610); the Grounded: and Recommendation: lines of task-583 are prior text.
- git diff proves that only the status, the updated date, the ruling line and the note differ.
- If a hook refuses DROPPED, the card stays OPERATOR with the note, and the point goes on the operator list.
task-496:
- Type build, @lane-mcdb496, RUNNING. There is no lane report folder for mcdb496, so leg 3 refuses BUILT or DONE. Its worktree is gone (RR-1404).
- New word: OPERATOR. This is the A1 reasoning of task-583: not launchable, and no close check runs. RUNNING is false (no lane works on it).
- Route: -s OPERATOR. Then -d adding one Grounded: line and one Recommendation: line at the start of description lines, followed by the git diff proof:
  - Grounded: job MB119-GO2 PASS 2026-12-07 (recomputed dev, migration 340); successor task-571 BUILT; the four held McBylaws rows applied unchanged after the retirement (RR-1404); lane mcdb496 retired by the operator, RR-1404, operator, verbatim: '2. done.'; its unfolded records commit 8594b9d84 stays on branch wf2/mcdb496; the close check refuses BUILT or DONE here: leg 3, no lane report folder holds a TASK file naming task-496.
  - Recommendation: leave at OPERATOR until the close route of RR-1400 point 1 is ruled; nothing is owed by a lane.
- Plus one dated note in the same form, quoting RR-1404.
- The card is 58,089 bytes. If the -d rewrite changes any other line, the lane restores the file. The card then stays RUNNING with the note only and is listed.

### Part 2, the archive, step by step (SEAT-ARCHIVE.txt section D)
1. Decision first (C1). Command: node scripts/analysis/backlog-decision.mjs --title 'RR-1405 the safe dead cards archived on the old-cards records card after a reader check' --date 2026-12-24 --quote yes --cite ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:<the line holding Operator, verbatim: yes under the RR-1405 heading, 7619 at this plan> --text <the asked and ruled text> --tasks task-588.
   - The tool writes backlog/decisions/decision-N and appends its M-246 note to task-588 only.
   - The text names no card id. It points to the list on task-588, so that the decision itself never names the 29 (condition 3).
   - The tool refuses a duplicate RR-1405 title. The lane checks first that none exists.
   - No note goes on the 29: an archived card is read-only, the history is in the archive commit and on task-588, and noting 29 dead cards would name nothing new.
2. Recompute at the lane head (C4).
   - The lane copies dead-scan.mjs and dead-scan2.mjs into its own scratch folder, never into the repo. It changes only the root constant (to the lane worktree) and the output paths. dead-scan.mjs is not in the saved oldcards folder; see NOTES.
   - It runs both scripts and treats task-588's own body as not naming (it holds the list). Every other new naming fails the card.
   - It greps the rulings file for each id and lists the hits.
   - RECOMPUTE.md records the origin sha, the board head, the scan output, every card that changed verdict, and the final list. Expected: 29, or 27 if task-379 and task-409 stay (open choice 2).
3. Baselines before (read-only, into OLDCARDS.md):
   - card count (ls backlog/tasks);
   - node scripts/analysis/backlog-next.mjs --today D (READY, OVERDUE, DUE, OPERATOR, and the READY ids);
   - node scripts/analysis/backlog-status-check.mjs;
   - node scripts/analysis/rule-lists.mjs check-tasks;
   - node scripts/analysis/rule-lists.mjs page --check;
   - backlog doctor without --fix.
   At this plan: 588 cards; READY 86 (task-588 is LATER; 85 once it is RUNNING); OVERDUE 195; DUE 0; OPERATOR 30.
4. Archive (C5), in the lane worktree only, never on the board (the board-commit job, board-commit.zsh:9-13, would commit 29 calls in pieces).
   - node_modules/.bin/backlog task archive task-N for each id of the final list.
   - Then git status --porcelain must show exactly the D and A pairs, backlog/tasks to backlog/archive/tasks, and nothing else (no config, milestone or other card).
   - For each pair, git hash-object of the new file equals git rev-parse HEAD:backlog/tasks/<same name>.
   - The status line of each of the 14 MERGED files is unchanged (the S9 path depends on it).
   - If any blob differs, git restore and git clean undo the moves, and a grounder is asked.
5. One commit: the moves plus task-588's own card with a dated note listing the moved ids.
   - Trailer: Task: task-588 only. check-backlog-task.mjs:27-34 checks only AM paths under backlog/tasks, so the 29 deletions and the archive adds need no trailer, and task-588's staged card is named.
   - The commit must not name an archived id in a Task: line. backlog-status-check (b) would fail: names no task file.
   - The 14 MERGED adds go through S9 as no move (check-lane-close.mjs:1306). The DROPPED and LATER ones are skipped at :1301. The staged deletions are skipped at :1298.
6. Proof (C6), into ARCHIVE-PROOF.md:
   - git diff --find-renames=100% --name-status <C5>^ <C5> lists exactly N R100 lines plus the task-588 card;
   - git diff --no-renames --name-status lists N D and N A;
   - a table: id, old path, new path, blob before, blob after, equal yes.
7. Baselines after, same commands. Expected:
   - With 29 moved: cards 588 to 559; READY 85 to 79 at launch (379, 385, 403, 405, 409, 428 leave).
   - With 27 moved: 561 and READY 81.
   - OVERDUE 195 unchanged.
   - OPERATOR 30: task-496 joins and task-377 leaves.
   - check-tasks exit 0; page --check unchanged; doctor shows no new duplicate ids.
   The lane re-measures, because task-588 and other cards move these figures.
8. The station run includes src/tests/backlog/**, src/tests/proof-slice.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts (TG2, TG3) and src/tests/surfaces/mcadopt-cards.logic.test.ts.
   - Their ids are 123, 265, 266, 267, 287; 134, 135, 186, 262, 276, 277, 288, 300; and 559 to 569. None is archived.
   - mcadopt-cards reads backlog/archive/tasks only for McAdopt-labelled cards. The lane checks that none of the archived cards carries McAdopt.
9. Fold:
   - backlog-fold R5 (backlog-fold.mjs:483) reads, for a lane in its review window, any backlog/tasks path of this fold that holds that lane's assignee. None of the archived cards holds a lane assignee.
   - R9 refuses a conflict outside the generated set, so a board edit to any moved card after the branch point refuses the fold (Spec 137:220). The orchestrator therefore edits none of the 18 Files-line cards or the archived cards while the lane is live.
   - At this plan, no running lane branch (mcnav578, mcroof586, mcadoptgen) changes any of them. The lane re-checks this with git diff on each branch at launch and before the close.
10. Undo: node_modules/.bin/backlog task restore task-N per id in a lane worktree, or git revert of the C5 commit. Never task delete.

### Size (measure: node scripts/hooks/check-lane-close.mjs --review-diff task-588 | wc -c after each commit)
C0 0. C1 0 (backlog/decisions is optional and not covered). C2 about 25,000. C3 about 55,000. C4 0. C5 about 55,000 (moves not covered). C6 0. Close about 55,000.
Stop 100,000. A reading over it goes to a separate grounder. Undo: shorten the notes to verdict plus open items with their cites.

### Commits (form docs(137_mcqueue): task-588 ... (records only); a Spec-diff line: card files and records only, no spec rule text moves; Operator-Ruling: RR-1403 or RR-1405 with the cite; Task: task-588 plus one Task: task-N for every staged card; no McBylaws-Task or McFrontend-Task trailer)
- C0 records: CHECKER-A.txt, CHECKER-B.txt, CHECKER-C.txt and SEAT-ARCHIVE.txt, copied byte for byte with sha256 recorded; context-r1.md; the pre-registration note on task-588 (every card move, the archive list, the expected figures).
- C1 decision RR-1405.
- C2 notes: task-354, 366, 376, 381, 383, 389, 411, 90, 373.
- C3 notes: task-378, 395, 372, 374, 384; task-377 DROPPED; task-496 OPERATOR; task-545 acceptance line.
- C4 RECOMPUTE.md and baselines before.
- C5 archive.
- C6 ARCHIVE-PROOF.md, baselines after, OLDCARDS.md.
- If needed, a board merge: git merge --no-ff --no-commit <named board commit>, then git commit with Task: task-588.
- Station: once, on the finished tip, clean worktree (RR-1379 L1). One more run only after a fix.
- Review: form single. in-out-single.txt from --review-diff (part 1, the cards). The reviewer is also given ARCHIVE-PROOF.md and re-runs the rev-parse and name-status commands itself, never reading the moved text. GROUNDER.md comes from a separate reviewer before any fix. The lane writes TRIAGE.md. FIX-CHECK.md and STATION.pass come after any fix.
- Close: records only, --outcomes first. The Final Summary gives the sha256 of the four texts, the measured sizes, the before and after figures, the archived ids and the restore undo, and the operator list. Status BUILT. The report gate's ref-move failure is expected when another lane commits; re-run it.

### Operator list (final summary; the lane waits on none, RR-1229, RR-1311)
1. The 49 named somewhere, grouped with where, as SEAT-ARCHIVE.txt C(2) gives them:
   - live card bodies only: 110, 112, 125, 144, 212, 218, 219, 220, 349, 371, 382;
   - decisions only: 6, 65, 148, 149, 165, 397, 386, 425, 427, 429, 443, 447;
   - specs: 255, 402, 404;
   - queue prose: 72, 75, 76, 133, 455, 420, 434;
   - code, test or data text: 2, 7, 9, 67, 77, 98, 127, 128, 129, 189, 210, 211, 317, 370, 380, 131.
   Default: stay. A safer first batch, if wanted, is the 11 live-body-only ones.
2. The 5 with dependents: task-179 (197, 221, 297, 299), task-187 (196, 202, 221, 295), task-215 (221, 233), task-217 (221), task-139 (draft-15). Default: stay; re-pointing dependents is a separate card.
3. The 12 records-only trailer cards: 80, 81, 190, 216, 357, 391, 392, 393, 394, 401, 414, 504. 357 and 391 to 394 are McAdopt-SwitchOn and stay regardless. Default: stay.
4. task-90: the A-ST3 ceiling clause (ST-OP1) and A-ST5b, the tester's 309 rows (ST-OP4). Default: open, docs only, listed weekly.
5. task-379 and task-409, if left (open choice 2). Default: not archived.
6. task-385 was approved as dropped on 2026-11-20 but reads LATER. Default: archived as it reads; restore and drop on his word.
7. task-496 and the 14 OPERATOR cards: the close route (RR-1400 point 1) is still unruled. Default: they stay OPERATOR.
8. Only if a tool refused DROPPED: task-377 stays OPERATOR with the note. Default: listed.

### Checklist A to F (RR-1242)
A1 size re-measured by the real rule (only covered paths count). Result: done, about 55,000, stop 100,000.
A2 readers gathered (Readers check). Result: done; plan-readers is re-run on this Files line at plan-prep.
A3 no ids. Result: not applicable.
A4 open choices listed for the grounder, each with an undo. Result: done.
A5 section 7.6 hash re-printed at launch. Result: pending.
B1 readers traced by reading. Result: done.
B2 no generator. Result: not applicable.
B3 plain paths, no queue file, no guarded name. Result: done.
B4 no id row. Result: not applicable.
B5 size by commit. Result: done.
B6 no database. Result: not applicable.
B7 traps and failure block. Result: done.
B8 no queue or card file cited as evidence. Result: done (cards are named by id and read with the card tool).
B9, B10 not applicable.
B11 a records card has no mock. Result: not applicable.
C1 to C6 lens measure, plan-readers and the dry run, seats, a grounder before the fold, one fold, a re-run after any plan edit (a plan edit wipes the review block). Result: pending.
D1 no queue row. Result: not applicable.
D2 the task-545 line and all notes are written in the lane, after launch. Result: lane.
D3 to D5 fold check, name scan, launch with one Task trailer per card. Result: pending.
E1 NEXT.md copy of this checklist. E2 off-list path, size over stop or contradiction: a grounder. E2a and E2b not applicable (no mock). E3 to E6 station, review, close, fold. Result: lane.
F1 counts from the files; UNVERIFIED marked. Result: lane.

### Open choices for the grounder (default; undo)
1. The 29 off the Files line. Undo: add the source and destination paths at this plan (about 305,000, stop 350,000, review part 2 of moved text).
2. task-379 and task-409 left out of the archive (rulings file: 379 kept with cut scope and owning the C1 parity lock; 409 placed in Increment 1·B). Undo: archive them in C5.
3. Grounded: and Recommendation: lines unchanged on the 14 cards. Undo: a -d rewrite replacing the Recommendation line.
4. task-377 to DROPPED with a ruling: line. Undo: backlog task edit -s OPERATOR and remove the line.
5. task-496 to OPERATOR. Undo: -s RUNNING.
6. The UNRESEARCHED owner is task-545. Undo: remove the acceptance line and name another card.
7. task-285 confirmed only, with no acceptance line. Undo: add one AC line (no review folder, so N1 does not fire).
8. Only RR-1405 is entered as a decision record. Undo: also enter RR-1403 and RR-1404 with --tasks task-588.
9. No note on the 29. Undo: notes before C5, which would also change their blobs before the move.

### Not built (owner)
- The UNRESEARCHED fix: task-545.
- The pin holes: task-285.
- The storage points and the close route: the operator.
- Re-pointing the dependents of the five: the operator.
<!-- SECTION:PLAN:END -->
