# Review context for task-588 (no plan id) written 2026-12-25 by backlog-brief.mjs (round 1)

## Task
task-588 OLDCARDS.RECORD: the separate checker's verdicts on the 15 old cards put on record, task-377 and task-496 trued up, and the 29 safe dead cards archived (records only; RR-1403, RR-1405, RR-1404)
status: LATER · milestone: m-3 · assignee: none · labels: McQueue, records

## Description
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

## Acceptance criteria
- #1 The three checker texts and the reader check text are in the repo unchanged under docs/reports/reviews/ for this card, each with its sha256 in the card's final summary.
- #2 Each of the 15 cards carries one dated note with its checker's verdict, every open item with its severity and where it is in today's code, and what the checker could not settle; the status of none is moved to BUILT or DONE; the earlier reviews found outside the repo are named in the note where they exist.
- #3 Every medium open item has an owner: an acceptance line on an existing card named by the plan's grounder (the UNRESEARCHED load crash of task-378 and task-395; the renderer pin holes already on task-285 are confirmed there; the two storage policy points of task-90 are listed for the operator).
- #4 task-377 is recorded closed superseded with the operator's word of 2026-11-20 quoted, by the status word and route the plan's grounder rules; task-496 is trued up with the retirement of lane mcdb496 (RR-1404) and job MB119-GO2 named, by the same kind of ruling.
- #5 The ruling RR-1405 is entered as a decision record before any card moves; the safe list is recomputed at the lane's head with the saved script, and any card that no longer passes all three conditions, or that an operator ruling in the rulings file keeps or places in an increment, is left and named.
- #6 The safe dead cards are archived with the card tool in the lane worktree in one commit: only moves from backlog/tasks to backlog/archive/tasks, each file's text unchanged; nothing is deleted; the undo (restore) is written in the final summary.
- #7 Before and after figures are recorded: the card count, the ready, overdue, due and operator counts of the next-card tool, the status check and the task check; the tests that read live cards (proof-slice, report-page TG2 and TG3, mcadopt-cards, the backlog tests) pass in the station run.
- #8 The cards not archived are listed once for the operator: the 49 named somewhere, with where; the 5 with dependents; and the 12 records-only cards the reader check set apart.

## Implementation Plan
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

#### Part 1, the 15 cards (card tool only, in the lane worktree)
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

#### Owners of the four medium items (RR-1018)
- UNRESEARCHED load crash: an acceptance line on task-545. task-545 is LATER and not running. It has no review folder, so lane-guard N1 cannot fire, and --ac is allowed. Its Files line already holds the outputs emit-mobile-surfaces.mjs writes and the phone search page. It is the only live LATER or WAITS card whose line touches this path. The lane adds it with backlog task edit task-545 --ac <text>, then proves with git diff that only one acceptance line and the updated date changed.
  Exact text: A page setting that holds the placeholder word UNRESEARCHED can no longer reach a phone slice: the surface schema or the emitter (scripts/surfaces/emit-mobile-surfaces.mjs, pageSettingBounds) refuses it for every registered page setting, a planted-defect test proves the refusal red then green, and the validator case in src/tests/surfaces/surface-conformance.logic.test.ts that accepts lookup_stale_ms set to UNRESEARCHED is changed to expect the refusal (owed from task-378 and task-395, MED, latent; separate checker 2026-12-24; today mobile/src/lib/sliceConfig.ts throws at module load for useParcelLookup.ts, semiQuestion.ts and SearchBinding.tsx; RR-1018; its planner adds the schema, emitter and test paths to the Files line at its plan).
  If mcnav578 has folded by then and its emitter change already refuses the word, the lane records that and does not add the line.
- Renderer pin holes: task-285 (WAITS, no review folder). The lane confirms with the card tool that its dated note of 2026-12-22 owes the three holes from task-384. No edit (AC3).
- task-90 storage points, A-ST3 ceiling and A-ST5b: the operator list.

#### task-377 and task-496 (traced)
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

#### Part 2, the archive, step by step (SEAT-ARCHIVE.txt section D)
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

#### Size (measure: node scripts/hooks/check-lane-close.mjs --review-diff task-588 | wc -c after each commit)
C0 0. C1 0 (backlog/decisions is optional and not covered). C2 about 25,000. C3 about 55,000. C4 0. C5 about 55,000 (moves not covered). C6 0. Close about 55,000.
Stop 100,000. A reading over it goes to a separate grounder. Undo: shorten the notes to verdict plus open items with their cites.

#### Commits (form docs(137_mcqueue): task-588 ... (records only); a Spec-diff line: card files and records only, no spec rule text moves; Operator-Ruling: RR-1403 or RR-1405 with the cite; Task: task-588 plus one Task: task-N for every staged card; no McBylaws-Task or McFrontend-Task trailer)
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

#### Operator list (final summary; the lane waits on none, RR-1229, RR-1311)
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

#### Checklist A to F (RR-1242)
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

#### Open choices for the grounder (default; undo)
1. The 29 off the Files line. Undo: add the source and destination paths at this plan (about 305,000, stop 350,000, review part 2 of moved text).
2. task-379 and task-409 left out of the archive (rulings file: 379 kept with cut scope and owning the C1 parity lock; 409 placed in Increment 1·B). Undo: archive them in C5.
3. Grounded: and Recommendation: lines unchanged on the 14 cards. Undo: a -d rewrite replacing the Recommendation line.
4. task-377 to DROPPED with a ruling: line. Undo: backlog task edit -s OPERATOR and remove the line.
5. task-496 to OPERATOR. Undo: -s RUNNING.
6. The UNRESEARCHED owner is task-545. Undo: remove the acceptance line and name another card.
7. task-285 confirmed only, with no acceptance line. Undo: add one AC line (no review folder, so N1 does not fire).
8. Only RR-1405 is entered as a decision record. Undo: also enter RR-1403 and RR-1404 with --tasks task-588.
9. No note on the 29. Undo: notes before C5, which would also change their blobs before the move.

#### Not built (owner)
- The UNRESEARCHED fix: task-545.
- The pin holes: task-285.
- The storage points and the close route: the operator.
- Re-pointing the dependents of the five: the operator.

## Implementation Notes
(none)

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
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks (names RR-0447) — "(1) all tasks that are no longer needed or merged are given the label dead - this should be all McFix labels" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2308)
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split (names RR-0488) — "But tasks that finish and are pushed then move through as normal as done." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2547)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)

## Prior reviews and lane reports
### task-588 (this task)
- docs/reports/reviews/task-588/READERS-PLAN.md

## Dependencies
- (none)
