# Review context for task-583 (no plan id) written 2026-12-24 by backlog-brief.mjs (round 2)

## Task
task-583 QUEUE.TRUEUP: the stale queue rows and cards are brought in line with what is built or ruled (records only; RR-1377 item 2, RR-1375, RR-1376)
status: RUNNING · milestone: m-3 · assignee: @lane-mctrue583 · labels: McQueue, records, McAdopt-SwitchOn

## Description
Records only: no code, test, spec rule or database change. The six-area review of 2026-12-24 (RR-1375, RR-1376; seven read-only checkers, findings not re-verified) found about 30 McFrontend rows, about 15 McBylaws rows and about 17 cards that read RUNNING, WAITS or LATER although their work is built, dropped or superseded, so waits that are met look unmet. This card checks each one against git and the rulings file and updates the row or card by the queue rules of Spec 137: status word, since, an expiry or event, and the ruling quoted on FROZEN and DROPPED rows.

New card by the operator's word (RR-1377, verbatim: '1 yes 2 yes 3 after', item 2 as asked: one new records card to true up the stale queue rows; RR-0693).

Dated note 2026-12-24 (RR-1383): add to the stale rows this card trues up: MB-96 and task-99 to BUILT, evidence scripts/lib/compute/maxbld/catalogue.js:269 (commit ccc6d122d) and src/tests/steps/compute_maxbld_scenarios/switch-state-closed.logic.test.ts. Plan fold 2026-12-24 (grounder Plan-Grounder-K7, design ruling D4): the MB-96 row reads BUILT, and the card task-99 reads OPERATOR because the close check refuses BUILT on a build card with no lane assignee.

Split between the lane and the orchestrator (grounder design rulings C1 to C6):
- The lane checks every row and card against git, the cards on the board, the origin tip and the database job PASS files.
- The lane edits the 26 cards on the Files line, through the card tool only.
- The lane writes the row texts as reviewed records patches: docs/reports/reviews/task-583/QUEUE-ROWS.patch, plus QUEUE-ROWS-MB496.patch, which holds MB-113, MB-115, MB-116 and MB-119 for lane mcdb496.
- The patches are context patches (-U1), made from scratch copies of the queue files. TRUEUP.md records the base blob id and the expected blob id of each queue file.
- The orchestrator applies the patch on the board after the fold (Spec 137 rule 3 together with RR-0690 decision 4). The apply checks that the applied bytes equal the reviewed bytes. A rebuild by hand is never allowed.
- The patch replaces only Status: lines and adds dated-note lines and the four MB-26 rows. It never changes a heading, a table row, a header paragraph or a Next free id line.

Old lane cards (design rulings A1 to A6):
- Cards whose work landed but which the close check refuses to finish read OPERATOR, not WAITS. Each carries a Grounded: line and a Recommendation: line in its description, and a dated note of form A or form B. The three form C cards (task-372, 374, 384) carry no new note.
- The refusing leg is traced and written for each card separately.
- Three cards leave the scope and are listed in operator point 1:
  - task-307 and task-308: the card tool cannot read them (duplicated front matter).
  - task-236: labelled dead, with no drop ruling.

Size, re-measured at the plan fold (grounder design ruling J1, the grounded raise under RR-1238):
- The registration figure was about 90,000 expected, 130,000 high, stop 150,000.
- Part 1, the 26 card files: about 73,000 expected, about 90,000 high.
- Part 2, the two patches: about 90,000 expected, about 110,000 high.
- Total about 165,000 expected. The review is in two parts.
- Stop 190,000 total and 110,000 per part. A reading over either goes to a grounder.

Not touched by this card:
- task-496 (RUNNING, live worktree Buildo-wt-mcdb496). The orchestrator closes it through its own lane.
- task-578 and its row MF-165; the rows MF-171 and MB-124.
- task-307, task-308 and task-236.
- Any card or row of a RUNNING lane.
- Any label. The dead labels are recorded, not changed.

Not in this card:
- Building any of the open work it finds.
- Any change to a status word whose true state is not proven by a commit id or the operator's quoted words. Those are listed for the operator instead.
- Any change to the close check or other close code.

Ids: none claimed. No prereg or panel record: no gated path and no MF or MB id (the task-536 commit 0 form, e998fc18f).

Files: backlog/tasks/task-91 - 6c.1-Rule-Gemini-tie-break-McProof-three-way-split-MCPROOF-13-vs-13N.md, backlog/tasks/task-99 - 6c.8-MB-96-Switch-state-fails-closed.md, backlog/tasks/task-278 - PROOF.1-Proof-it-works-slice-1-detached-house-options-1-and-2-with-the-shared-page....md, backlog/tasks/task-354 - MOBILE.CI-1-Mobile-CI-baseline-on-the-pushed-tip-3-test-files-fail-lot-map-goldens-lot-map-page-behaviour-report-goldens-5-of-777-tests.md, backlog/tasks/task-366 - COMPLY.2-Launch-script-attaches-the-governing-rule-lists-by-touched-path-the-close-gate-refuses-a-task-without-the-compliance-lens-output-per-list-and-a-separate-grounder-verdict.md, backlog/tasks/task-368 - COMPLY.4-Grounding-and-fixes-of-the-handbook-compliance-pass-findings-on-the-pushed-1·B-change-3a36e8b26.md, backlog/tasks/task-372 - FIX.PROJ-Report-projection-freshness-compares-the-whole-stamp-the-sq-ft-factor-and-the-lot-size-window-are-settings-a-property-test-on-rounding-D1-D2-D9-D6.md, backlog/tasks/task-373 - FIX.SEMI-Semi-page-Continue-goes-through-the-query-layer-the-entitlement-query-key-is-registered-the-report-screen-gate-has-its-stability-test-D5-D4-D12.md, backlog/tasks/task-374 - FIX.FOOTER-Web-report-footer-links-use-the-router-and-meet-the-44-px-target-D7-D8.md, backlog/tasks/task-375 - FIX.TOOLS-Review-and-proof-tooling-the-lens-line-passes-the-rule-context-the-security-lens-fires-for-admin-and-PII-the-review-template-substitutes-safely-proof-slice-reads-its-limits-from-settings-D11-D10-two-review-tool-defects.md, backlog/tasks/task-376 - FIX.SPECS-Specs-and-contracts-brought-up-to-the-1·B-rulings-the-entitlement-contract-Spec-100-meter-rule-the-semi-hold-D3.md, backlog/tasks/task-377 - VERIFY.C-Verify-the-four-conflict-recommendations-C1-to-C4-before-the-operator-decides.md, backlog/tasks/task-378 - FIX.TUNE-Phone-tunables-are-data-not-code-lookup-and-entitlement-contract-entries-corrected-D14-D15.md, backlog/tasks/task-381 - STD.HOOKS-Three-shared-phone-hooks-replace-the-copied-redirect-back-and-debounce-code-in-the-parcel-tool-pages.md, backlog/tasks/task-383 - STD.ROUTE-Thin-lookup-route-the-flow-moves-into-src-lib-parcels-one-shared-parcel-tool-gate-helper-for-lookup-and-lot-size.md, backlog/tasks/task-384 - STD.REPORT-OWN-The-web-report-renderer-gets-a-census-owner-and-comes-under-the-existing-text-component-and-44-px-checks.md, backlog/tasks/task-387 - RULES.ACC-Rule-accuracy-retire-list-to-the-operator-conflicts-C1-to-C5-written-in-his-words-by-law-checked-count-corrected.md, backlog/tasks/task-389 - SRCH.LEGAL-The-legal-line-on-the-phone-search-page-moves-to-the-bottom-C3-ruled-b.md, backlog/tasks/task-395 - FIX.CONFIG-BOUNDS-Every-page-setting-carries-bounds-and-a-stated-failure-behaviour-Spec-128-Rule-3.md, backlog/tasks/task-396 - FIX.MASSING-The-two-massing-thresholds-become-registered-settings-20-and-60-square-metres.md, backlog/tasks/task-406 - V2.LIST-The-definitive-compliance-list-every-kind-of-work-and-every-increment-task-resolves-to-its-rule-documents.md, backlog/tasks/task-407 - V2.LAYOUT-The-brief-states-where-review-files-go-and-the-close-check-reads-that-place.md, backlog/tasks/task-411 - FIX.AREA-FACTOR-The-lead-detail-API-serves-the-area-already-converted-the-two-typed-phone-copies-of-the-factor-are-deleted.md, backlog/tasks/task-517 - MB119-RECAP-the-witness-re-capture-for-task-507-on-the-test-stack-tracking-card-for-the-database-job.md, backlog/tasks/task-533 - MB42-RECAP-the-witness-re-capture-for-task-97-on-the-test-stack-tracking-card-for-the-database-job.md, backlog/tasks/task-90 - ST.N1-Land-the-McStorage-policy-v2-amendments-in-one-M-246-batch-after-push-6-and....md, docs/reports/reviews/task-583/

## Acceptance criteria
- #1 Every McFrontend row on the sweep list reads its true word at the apply: BUILT with an owed: step and expires when task-N is DONE; DONE only for MF-92, and MF-49 only on evidence; the rows held for the operator (MF-49, 52, 86, 101, 105) carry the step in next. The row text is the lane's reviewed QUEUE-ROWS.patch, applied by the orchestrator after the fold (AC 8). If the patch is not applied, this line is not met and the card stays BUILT.
- #2 McBylaws rows: INC-6 and its four sub-rows read DONE; INC-6c reads WAITS with the open m-8 cards named; INC-7 and INC-8 read WAITS with the operator's words '3 after' quoted (RR-1377); INC8-RECAP stays WAITS with the MB119-GO2 note; MB-27 and MB-42 read WAITS; MB-114, MB-117 and MB-118 read BUILT; MB-120 and MB-121 are corrected by note. A dated note under the Increments table subsection names the active increment. The exception is MB-113, MB-115, MB-116 and MB-119: they are in the held patch, applied once lane mcdb496 is folded or retired. Same patch route as AC 1.
- #3 task-496 is not touched; its close is listed for the orchestrator. The 22 cards that read RUNNING or LATER with finished or part-finished work read OPERATOR with a note giving the refusal reason traced for each card, and are listed once in operator point 1. task-517 and task-91 read DONE, and task-533 reads DONE if its notes allow. Exceptions: task-307 and task-308 (unreadable), task-236 (dead, untouched), and task-372, 374 and 384 (no second note). This asks for less than the card's original approved scope, and operator point 2 says so.
- #4 MB-26b to MB-26d read DROPPED with the operator's words; MB-26a reads LATER (unverified); AV3-RUNNER-T4 stays FROZEN with the saved copy named; MB-88 reads LATER with an event expiry; MB-90 reads WAITS until task-146 is BUILT; MB-95 reads LATER with the Q-H2 a note; MB-96 reads BUILT with the commit id; increments 7 and 8 come after the adoption cards. Rows resting on orchestrator decisions are marked as such and keep their word.
- #5 Rows and cards already ended by a ruling are closed with the ruling quoted: task-91 reads DONE (Spec 08 note 2026-11-13, operator Q4 b), and task-278's dependency is replaced. MB-86 is held (FROZEN, RR-0943 in full, scope named). MF-73 gets a dated note quoting RR-1019 (b) and keeps its status. AV3-F-SPEC08-28 reads DONE only if the lane's reading confirms it. This asks less than the original wording for MF-73, MB-86 and AV3, and operator point 2 says so.
- #6 Every open row past its expiry that this card cannot prove is listed once. The 21 named rows (MF-65, 66, 69, 70, 50, 75, 77, 59, MB-109, MB-100, MB-101, MB-74, INC5-A0553, INC5-ADDON-LABELS, MB-104, MB-80, ST-7, the increment 9 walk, MF-08, MF-22, the permits state audit, the task-574 frame-rate walk and MB-112) go in the final summary with what each waits on, grouped by the McAdoption sort. The other expired rows (MF-85, 47, 12, 19, 36, 60 to 64, 67, 68, 71, 79, 80, 82, 84, 88 to 90) go in a TRUEUP.md table made by reading both queue files, and the summary gives their count and ids. No status is invented.
- #7 No queue row or card changes its status word without a commit id or the operator's quoted words beside it. The listed exception: rows resting on orchestrator decisions change only their expiry, next field and note. The queue's own checks are green on both patched files in a scratch index: all arm Q functions (Q1 to Q6 for MF) and the promises check, with results in TRUEUP.md. The card checks are green. After the apply, the orchestrator runs the eight queue-reading tests and the promises check and records them. The checklist stages A to F are in the plan (RR-1242).
- #8 The orchestrator's queue commit applies the highest-numbered QUEUE-ROWS patch to the board head named in TRUEUP.md. After the apply, the blob id of each queue file equals the recorded expected id, or, when the board has moved, the diff of the apply equals the reviewed patch ignoring the @@ lines. The result is recorded in the final summary; rows not applied are listed by id, and the card stays BUILT.

## Implementation Plan
Ticket: task-583, QUEUE.TRUEUP, records card. Lane mctrue583, on the side lane while mcnav578 (task-578) builds.
Board head at this fold is 1ad287350. The lane re-prints the board head and the origin tip at launch.
Neither queue file and not Spec 137 has changed since 9a0366fe1; the lane re-checks this at launch.
Plan fold source: GROUNDER-PLAN.md by Plan-Grounder-K7, 64 verdicts, design rulings A1 to Z1, operator points 1 to 4.
Rule: Spec 137 rule 1 (137_mcqueue.md:59): every row has one status line, replaced when the status changes, never appended; the row prose stays.
Rule: Spec 137 (137_mcqueue.md:89 and :91): a heading that still carries an older word is prior text kept; a card carries its status as the first line of the card file.
Rule: Spec 137 rule 10 (137_mcqueue.md:125): a ruling enters a row as a verbatim dated note.
Rule: Spec 137 rule 12 (137_mcqueue.md:131): a row that waits on a named event takes that event as its expiry.
Rule: Spec 137 rule 3 with RR-0690 decision 4 (137_mcqueue.md:98 and :209): queue rows are written by the orchestrator on the board. The later apply by the orchestrator is this plan's own design.
Rule: Spec 137 line 25 (the section 1 note) for the DRIFT compare. The Definition of Done cites :84 and :63; those are stale and are left alone, and the right lines are :98 and :77.
Ruling: RR-1377 '1 yes 2 yes 3 after. we should sort these by McAdoption'
Ruling: RR-0690 '4. the orchestrator writes queue rows on the board at launch and at fold so lanes stop holding the queue files'
Ruling: RR-1383 'Decision: the row MB-96 and task-99 are trued up to BUILT by the records card task-583'
Ruling: RR-0943 'We don't need this test or testing right now - validate later? should be straight forward - I can see teh sq footage'
Ruling: RR-1242 'are A thru F in the plan - if not - you will forget or move forward to quickly - needs to actually happen'
Ruling: RR-1221 'I just want the plan to include all the things that you nomally fail on'
Ruling: RR-1018 'When you say not in this card you ned to find an existing card and add'
Also cited, each quoted verbatim by the lane from the rulings file: RR-1270 item 2, RR-1019 (b), RR-1023, RR-0852, RR-0488, RR-0659, RR-0447, RR-0672.
Orchestrator decisions, quoted as sources and not as rulings: RR-1376 decisions 1 to 6, RR-1384 item 1, RR-1375.

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: not applicable, no test count or pin moves: the lane changes card files and records only, and the queue patch changes no heading, table row or next-free line
2: applies, Generators section: no generated output moves; plan-readers lists 0 generated readers for this Files line, and the board station after the orchestrator's queue commit proves the queue side
3: applies, Commits section: no M-, LC-, R-, INV- or BOOT- token and no FE id in any commit message; rows and rules are named in words
4: applies, every cite is re-read at launch on the printed head; the refusing leg of each card is traced, never copied from a template line number
5: not applicable, no page-table key is added or removed; a card status or queue status-line edit reaches no response fixture, page golden or landing sample
6: not applicable, no file is created under a chk3 component glob; the only new files are records under docs/reports/reviews/task-583/ and the lane folder
7: applies, Readers block: plan-readers lists 0 path readers, and the directory-scanning readers of backlog/tasks are named in the Readers block with what each does with an OPERATOR card
8: applies, Verify-first tables: every status reads a named source; if that read fails, the row or card is left unchanged and listed UNVERIFIED
9: not applicable, no golden is captured or carried over by this card; no capture script runs in the lane or in the queue commit
10: applies, the Files line is rewritten once at this plan fold (26 cards), before launch, and not again
11: applies, TRUEUP.md and the patches are written once, last; a second patch takes the next number, the highest number supersedes, and TRUEUP.md marks each lower one superseded with its blob ids
12: not applicable, this records card changes no screen, layout or drawn element on any width or device
13: not applicable, no placeholder or no-value copy is written; notes quote rulings verbatim with their ids
14: applies, every earlier owed item (the RR-1383 note, the RR-1375 MB-26 sub-items, RR-1376 decisions 1 to 6, the bddcb8257 route) is in the tables or in Not built with an owner
15: applies, checklist A to F below with result lines; this is not an adoption card, so the mock, the seat questions and M1 to M8 are answered not applicable

null: applies, MB-26a to MB-26d have no status line today; the patch adds a Row line and a Status line for each in existing subsections, and no other missing line is filled without proof
link expired: not applicable, the card reads no signed link, cached URL or expiring token at any step of its work
request fails: applies, a refused commit or failed card-tool call stops that commit; before any retry the lane greps the card for its exact dated-note line and appends only if absent
row absent: applies, a sweep id with no row (MB-112, MB-124) gets no row from this card; MB-112 is listed and MB-124 is the orchestrator's
user not entitled: not applicable, the card touches no route, account, plan or entitlement check of the app
Reduce Motion: not applicable, the card draws and animates nothing; it edits records only
read error: applies, when a git read, a job log or a card cannot be read, the row is left unchanged and listed as UNVERIFIED (Spec 137 section 5 step 5)
merge conflict: applies, on any conflict in a card file during the board merge the lane runs git merge --abort and asks the orchestrator for a fresh named board commit, or asks a grounder; it never resolves a card file by hand
patch fails at apply: applies, git apply is atomic; nothing is rebuilt by hand; a fresh read-only agent regenerates the patch from the TRUEUP.md replacement table and a second agent diffs it against that table (design ruling C5)

Database: adds no table, no migration and no SQL; the card reads job log files outside the repo and changes no database

Ids claimed: none

Size (design ruling J1, the grounded raise under RR-1238):
- Part 1, the 26 card files: about 3,000 bytes each for the 22 OPERATOR cards, about 1,800 for each of the three DONE cards, about 1,500 for task-278; about 73,000 expected, about 90,000 high.
- Part 2, the two patches at -U1: about 1,500 per row for about 60 rows; about 90,000 expected, about 110,000 high.
- Total about 165,000 expected. Stop 190,000 total and 110,000 per part. A reading over either goes to a grounder, not to the operator.
- Measure after each commit with node scripts/hooks/check-lane-close.mjs --review-diff task-583 | wc -c; measure the patch files with wc -c at C4.
- Undo: shorten the dated notes (about 450 bytes each) to the single-line form.

#### Verify first
Each status reads a named source, at the head printed at launch:
- card front matter on the board;
- a fold merge on the first-parent chain, or a lane commit inside a later merge (997915538 and 4e697904e are lane commits, not first-parent folds);
- git merge-base --is-ancestor against the origin tip;
- a dbjobs job log.
VERIFIED means checked by the planner at 9a0366fe1. TO VERIFY means the lane runs the check and writes the result into TRUEUP.md.

Status line forms in the patch (D = the date the lane read the evidence):
BUILT form: Status: BUILT · since D · expires when task-N is DONE · next: owed: <step> or owed: none (checked <where>); task-N BUILT, folded at <sha>, on origin
DONE form: Status: DONE · since D · expires none · next: none; MF-nn@<sha>; for each DONE row TRUEUP.md records whether it would pass Q3 and Q6 on a flipped heading
No row takes a D+7 expiry; BUILT and WAITS rows take an event expiry, and DONE, FROZEN and DROPPED take none
Row note form: Dated note D (M-246, prior text kept; <row> · <queue> · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): status trued up from <OLD> to <NEW>; evidence <shas or job file>
Orchestrator-decision note form: Dated note D (M-246, prior text kept; <row> · McBylaws queue · task-583 · lane mctrue583; orchestrator decision RR-1376 decision <n>, not an operator ruling, reversible; undo: restore the prior line from git)
Rows that rest only on an orchestrator decision keep their word and change only expiry, next and a dated note; no ruling: field is written on them

McFrontend rows (QUEUE-ROWS.patch; headings unchanged):
| Row | Reads now | Proof | New | Owed step in next | Check |
| --- | --- | --- | --- | --- | --- |
| MF-49 | RUNNING | task-313 DONE, fold af9924543 | BUILT; DONE only if task-313's DONE note shows the App Store Connect and Play Console confirmation | that confirmation | TO VERIFY |
| MF-51 | RUNNING | task-531 78a29bc63, task-269 92fab6e9d | BUILT | alerts are MF-59 (task-270 LATER); done-condition only part met | VERIFIED |
| MF-52 | RUNNING | task-271 bcca1df05, task-468 a99a48fa6 | BUILT | owner y at the push, the new sentences, the portal payment-method update, the walk | VERIFIED |
| MF-86 | RUNNING | task-466 fold 3fbe55f59 | BUILT (no FE rows line, so not DONE) | amounts saved in admin and the walk; migration 336 shown applied on dev from the MF86-336 job log | TO VERIFY the job log |
| MF-87 | RUNNING | task-71 d77535211 | BUILT | the Stripe test-mode drill and the admin save of price ids and portal id | VERIFIED |
| MF-91 | RUNNING | task-332 d2cd0d5a2, c168b4ef4 | BUILT | from the row text | VERIFIED |
| MF-92 | RUNNING | task-322 fdb6cd266, goldens 246ceb424 | DONE, MF-92@fdb6cd266, only after the lane quotes the done-condition against both | none | TO VERIFY |
| MF-93 | RUNNING | task-319 9fea46277, cf46353e0, dc21bb069 | BUILT | from the row text | VERIFIED |
| MF-95 | RUNNING | task-430 06e0e542c | BUILT | from the row text | VERIFIED |
| MF-96 | RUNNING | task-446 2fe7fa150 | BUILT | from the row text | VERIFIED |
| MF-97 | RUNNING | task-442 f3857b1d8 | BUILT | from the row text | VERIFIED |
| MF-98 | RUNNING | task-367 ad4caeff5, task-513 712777a37 | BUILT | from the row text | VERIFIED |
| MF-99 | RUNNING | task-267 fb6f838a9 (task-317 DROPPED) | BUILT | from the row text | VERIFIED |
| MF-100 | RUNNING | task-474 1c2a4b20c | BUILT | from the row text | VERIFIED |
| MF-101 | OPERATOR | task-467 lane commit 997915538 | stays OPERATOR, with a dated note naming the commit | the operator's step word for word | VERIFIED |
| MF-102 | RUNNING | task-480 5b94cd51a | BUILT | recheck of the search page's shorter line before launch | VERIFIED |
| MF-103 | RUNNING | task-479 lane commit 4e697904e, task-512 a64946aa0 | BUILT | from the row text | VERIFIED |
| MF-104 | RUNNING | task-74 31a00d24f | BUILT | from the row text | VERIFIED |
| MF-105 | RUNNING | task-476 fb05aa1ef | BUILT | the operator's walk | VERIFIED |
| MF-106 | RUNNING | task-484 09b43367a, task-489 af56aba22 | BUILT | from the row text | VERIFIED |
| MF-108 | RUNNING | task-486 e9d3bc8b5, task-491 fe6a2205a, task-497 9ef946351 | BUILT | from the row text | VERIFIED |
| MF-109 | RUNNING | task-481 9c53e65cb, task-499 ec383fa77 | BUILT | task-505 and the task-574 frame-rate walk | VERIFIED |
| MF-110 | RUNNING | task-500 ad3a173bd, task-506 e7d876921 | BUILT | from the row text | VERIFIED |
| MF-111 | RUNNING | task-492 7be7f8e39, task-499 ec383fa77 | BUILT | task-505 and the task-574 frame-rate walk | VERIFIED |
| MF-112 | RUNNING | task-494 0ec47667e | BUILT, with a note that the twin MB row is held for lane mcdb496 | from the row text | VERIFIED |
| MF-113 | RUNNING | task-497 9ef946351, task-503 43b61c2ab | BUILT, twin-held note; next cleaned to say the dev re-run is done (MB119-GO2 PASS 2026-12-07) | page card binds Option 1 after task-495, checked | TO VERIFY |
| MF-114 | LATER | task-499 ec383fa77 | BUILT | task-574 frame-rate walk | VERIFIED |
| MF-115 | RUNNING | task-495 508dbef03 | BUILT, twin-held note | from the row text | VERIFIED |
| MF-116 | RUNNING | task-501 9efccddf6 | BUILT | part B is task-505 (LATER); walk read owed by the orchestrator | VERIFIED |
| MF-117 | WAITS | task-130 78b60a0cc | BUILT | from the row text | VERIFIED |
| MF-118 | WAITS | task-508 7ee9b9c24 | BUILT | from the row text | VERIFIED |
| MF-73 | WAITS | page wiring not found; RR-1019 (b) dropped task-217, not the row | keeps its word; dated note quoting RR-1019 (b), wait on MB-94 c has no live card | listed | TO VERIFY the quote |

McBylaws rows (QUEUE-ROWS.patch unless marked held; headings unchanged):
| Row | Reads now | Proof | New | Check |
| --- | --- | --- | --- | --- |
| INC-6 | RUNNING | 517df6c22, 385b796f0, a8ce7ad79 and their job logs | DONE | VERIFIED |
| INC6-MIG330 | WAITS | 517df6c22; dev job log with PASS and the typed OPERATOR-GO INC6-MIG330 line quoted | DONE after the lane reads the c1 to c4 lines | TO VERIFY |
| INC6-RECAP | WAITS | its own test-stack job log (PASS 2026-11-18) and a8ce7ad79; MB119-GO2 is not its evidence | DONE after the lane reads and quotes the c1 to c4 lines | TO VERIFY |
| INC6-PARTB | WAITS | 517df6c22 | DONE | VERIFIED |
| INC6-NIGHT-COMMIT | WAITS | 385b796f0 | DONE | VERIFIED |
| INC-6c | RUNNING | task-97 c1a279537, task-191 d95d21e46 | WAITS; next written last from the final card statuses: 17 open m-8 cards plus the switch-on proof task-282 | VERIFIED; list re-read at write time |
| INC-7, INC-8 | WAITS | RR-1377 '3 after' | WAITS; expires when the McAdopt cards are folded; ruling quoted | VERIFIED |
| INC8-RECAP | WAITS | MB119-GO2 PASS 2026-12-07 recomputed dev; no increment 8 night yet | WAITS unchanged; dated note with that evidence | VERIFIED |
| Increments table subsection | — | RR-1377 | one dated note naming McAdopt (m-3) as the active stage, then McAdopt-SwitchOn; the table is not edited | VERIFIED |
| MB-27 | RUNNING | INC-6 DONE; RR-1377 | WAITS; expires when the McAdopt cards are folded | VERIFIED |
| MB-42 | RUNNING | task-97 c1a279537; the shadow part waits on MB-38 | WAITS | VERIFIED |
| MB-113 | RUNNING | task-486 e9d3bc8b5; MB119-GO2 PASS | BUILT, held patch | VERIFIED |
| MB-114 | RUNNING | task-82 a3e3eb653, build 92f89d5da | BUILT; owed: O3 timing and the operator's acceptance before MB-38 | VERIFIED |
| MB-115 | RUNNING | task-494 0ec47667e; MB119-GO2 PASS; task-571 BUILT | BUILT, held patch | VERIFIED |
| MB-116 | RUNNING | task-495 508dbef03; MB119-GO2 PASS | BUILT, held patch | VERIFIED |
| MB-117 | WAITS | task-130 78b60a0cc | BUILT; migration 339 evidence in the note | TO VERIFY |
| MB-118 | WAITS | task-508 7ee9b9c24; job MB118-339 and MB119-GO2 show 339 present | BUILT; evidence in the note | TO VERIFY |
| MB-119 | RUNNING | task-507 cc64627fb; MB119-GO2 PASS (migration 340) | BUILT, held patch | VERIFIED |
| MB-120, MB-121 | BUILT | task-188 be89b3751; task-191 d95d21e46 | word unchanged; note corrects the stale text naming dropped task-124 | TO VERIFY |
| MB-26a (MB-53) | no status line | RR-1376 decision 4 (orchestrator) | Row added in the subsection Database jobs planned 2026-11-17, after INC8-NIGHT: Status: LATER (unverified 2026-12-24) · since 2026-12-24 · expires when INC8-NIGHT closes · next: parked, rides INC8-NIGHT (task-197, task-186) | VERIFIED |
| MB-26b, MB-26c, MB-26d (MB-54, 55, 56) | no status line | RR-1377 '1 yes' | Rows added in the subsection Withdrawn or merged after MB-27-E8-1b: Status: DROPPED · since 2026-12-24 · expires none · next: none · ruling: '1 yes' (operator, RR-1377, to 'Drop MB-54, MB-55 and MB-56?') | VERIFIED |
| AV3-RUNNER-T4 | FROZEN | RR-1376 decision 5 | FROZEN unchanged; note names ~/Buildo-scratch/worktree-saves-20261224/rfx4.tracked.patch | VERIFIED |
| MB-86 | RUNNING | RR-0943 in full | FROZEN, scope limited to the stored cost capture job and the one-time Q5 sameness check; next: validate later; Reading line: RR-0852 said MB-86 and MB-27 were not changed by it; planner's reading of FROZEN | VERIFIED |
| MB-88 | LATER | RR-1376 decision 3 (orchestrator) | LATER; expires when task-205 is planned; orchestrator-decision note | VERIFIED |
| MB-90 | WAITS | RR-1376 decision 2, RR-1384 item 1 (orchestrator) | WAITS until task-146 is BUILT; orchestrator-decision note | VERIFIED |
| MB-95 | LATER | Q-H2 a dropped only the J5 storeys backfill chain (items 7.7 to 7.9 and 7.23) | LATER; the note quotes Q-H2 a and says that mapping the loader part to J5 is the lane's reading; no DROPPED branch | TO VERIFY the cite only |
| MB-96 | LATER | ccc6d122d on origin; catalogue.js:269 to :272; switch-state test; RR-1383 | BUILT; note: run-time fail-closed is not built and the saved patch is kept (RR-1383); expected DRIFT against task-99 OPERATOR, route is operator point 1 | VERIFIED |
| AV3-F-SPEC08-28 | LATER | Spec 08 line 28 and rule 9 (:369) now say PLANNED (3b9df6527) | DONE with the commit from git log -S only if the row text matches; otherwise unchanged and listed | TO VERIFY |

Patch grep invariant (C4 and D6): no changed or added line starts with ## or ###, a bold marker followed by MF- or MB-, a table bar, or a bullet followed by MB- or MF-; no Next free id line changes
Added lines start only with - Row, Status: or Dated note, never with an id; no cited path is a docs/specs path, an answered card file or a path under mcbylaws/sources
The MB-26 rows use the sub-item Row form: a line - Row MB-26b (MB-54) · <title> · sub-item of MB-26 (queue note), then the Status: line.
No new heading or subsection is added, so the promises owner scan (promise-ids.mjs) sees no new owner

Cards (card tool only, in the lane worktree; no card has a GROUNDER-PLAN.md, so lane-guard N1 cannot fire):
| Card | Group | New | Proof (open part for form B) | Check |
| --- | --- | --- | --- | --- |
| task-517 | job | DONE | MB119-RECAP PASS 2026-12-06 23:34:56 and undo PASS; b10aeffc1 on origin | VERIFIED |
| task-91 | decision | DONE | Spec 08 note 2026-11-13; operator Q4 b | VERIFIED |
| task-533 | job | DONE only if the notes of 2026-12-10 and 2026-12-11 show no owed job step; otherwise unchanged and listed | MB42-RECAP PASS 2026-12-09 09:57:34 | TO VERIFY |
| task-278 | build | LATER unchanged; dependency edit (G1) | see below | TO VERIFY |
| task-99 | Form A | OPERATOR | ccc6d122d; RR-1383; leg 1 (:808) | VERIFIED |
| task-354 | Form A | OPERATOR | 247026905, 9ec753794, c35105324 | TO VERIFY leg |
| task-366 | Form A | OPERATOR | cb026342c to 8c8e5fe99; grounder file missing | TO VERIFY leg |
| task-376 | Form A | OPERATOR | 35574d8c7, 70d85f509 | TO VERIFY leg |
| task-381 | Form A | OPERATOR | 5d812e3f7, fold cfc001d3e; separate grounder owed | TO VERIFY leg |
| task-383 | Form A | OPERATOR | 3ef8a95ac, 26a4a928c, fold 572ebe54a | TO VERIFY leg |
| task-389 | Form A | OPERATOR | c32217704, cd3ba3a50; separate grounder owed | TO VERIFY leg |
| task-396 | Form A | OPERATOR | 1a0fcfa96, 49ed6b7bb | TO VERIFY leg |
| task-406 | Form A | OPERATOR | rounds 1 to 6, GROUNDER.md present | TO VERIFY leg |
| task-411 | Form A | OPERATOR | 6bf322314, fold da49bc702 | TO VERIFY leg |
| task-90 | Form B | OPERATOR | landed b44c739d7, d5b7ca8f4, bc48872bf, aa8b5a7b0, e397aae12; open AC 2, 4 (part), 5 (grounder), 6, 7, 8 | TO VERIFY |
| task-368 | Form B | OPERATOR | landed 65b1d6dce, bdcca8e74; open AC 2 (fix task or OPERATOR draft per CONFIRMED finding) | TO VERIFY |
| task-373 | Form B | OPERATOR | landed 87f5889fd, f57c0ad52, 54f7d8a16; open the mount-gated storeLookup residual for the operator to accept | TO VERIFY |
| task-375 | Form B | OPERATOR | landed parts A, B, D and D11b (d9f2143a7, 01c707bca); open D10b and A8 on the operator's database GO | VERIFIED by seat |
| task-377 | Form B | OPERATOR | landed 9dc3f9ee9 (evidence only); open AC3 separate grounder verdict per recommendation | TO VERIFY |
| task-378 | Form B | OPERATOR | landed d5f239cec, 25bc874c7, ef93041bf; open the UNRESEARCHED slice crash defect | TO VERIFY |
| task-387 | Form B | OPERATOR | landed 3a78798da, 7f9b941ae, e2b2523e3; open 32 unfixed step 4 findings, retire list and C1 to C5 | TO VERIFY |
| task-395 | Form B | OPERATOR | landed 4ad8c840e, 29912ef52, fold 0b7d64336; open the UNRESEARCHED gap | TO VERIFY |
| task-407 | Form B | OPERATOR | landed f0c3ad833, 29e8e537b, bbb0b31f2, e8dbffb0f, 7148c8c8c; open 6 unaddressed step 4 findings | TO VERIFY |
| task-372 | Form C | OPERATOR, no second dated note | bddcb8257 notes; RR-1270 item 2 | VERIFIED |
| task-374 | Form C | OPERATOR, no second dated note | bddcb8257 notes; RR-1270 item 2 | VERIFIED |
| task-384 | Form C | OPERATOR, no second dated note | bddcb8257 notes; RR-1270 item 2 | VERIFIED |
| task-307, task-308 | out | not edited; card tool cannot read them (status key twice); operator point 1 | RR-0852 hand repair refused | VERIFIED by seat |
| task-236 | out | not edited; labelled dead, no drop ruling; operator point 1 | RR-0852 labelled dead | VERIFIED by seat |
| task-496 | out | not touched; orchestrator closes it through lane mcdb496 | MB119-GO2 PASS 2026-12-07; task-571 BUILT | VERIFIED |

Counts: 22 cards to OPERATOR (21 old lane cards plus task-99): 10 Form A, 9 Form B and 3 Form C; plus 3 DONE cards and task-278, which makes 26 on the Files line.

The OPERATOR status for the 22 cards is chosen because backlog-next.mjs:39 and backlog-lane.mjs:69 make LATER and WAITS launchable and OPERATOR is neither, so no finished card becomes launchable.
Rule-lists finished_statuses are BUILT, DONE and MERGED only, so no close check runs on an OPERATOR move.
Description lines, A2: the lane rewrites the description through -d from backlog task view --plain, adding exactly one Grounded: line and one Recommendation: line at the start of description lines.
Grounded: names the shas on origin, the refusing leg read, and the note; for Form C it cites bddcb8257 and RR-1270 item 2, marked built rather than dropped.
Recommendation: leave at OPERATOR until task-583 operator point 1 is ruled (UNVERIFIED route, a grounder rules it under RR-0672); for Form C it says the route is ruled here by a grounder as OPERATOR.
After each card edit the lane runs git diff on that card and proves only the status, the updated date, the two added lines and the appended note differ; otherwise it restores the file, leaves the card RUNNING with the dated note, and lists it in operator point 1.
Note form A: Dated note D (M-246, prior text kept; task-N · Backlog card · task-583 · lane mctrue583; RR-1377 authorising this card, operator, verbatim: '1 yes 2 yes 3 after.'): the work landed at <shas>, on origin. The card read RUNNING. It reads OPERATOR because the close check refuses BUILT or DONE here: <leg read>. Separate grounder owed (no GROUNDER.md in the lane folder), where true. The route is the operator's point 1 on task-583.
Note form B: the same opening, then the landed part is <shas>, on origin; open: <the open part named from the card>. It reads OPERATOR because <leg read>. The words the true status is BUILT never appear.
For task-99 the form A note quotes RR-1383 and cites ccc6d122d and leg 1.
Refusal legs, A3: leg 1 no @lane-name assignee (check-lane-close :808, task-99 only); leg 2 no launch commit on the board first-parent chain (:1369), read by git log refs/heads/wf2/board --first-parent --reverse -S on the card file; leg 3 no lane report folder holds a TASK file naming the card (:841); leg 4 another refusal not traced, written as not traced.
The lane never prints a line number it did not derive for that card, and does not claim to have run the close check.
TRUEUP.md records per card: the three-way leg result, whether the lane folder holds GROUNDER.md, TRIAGE.md and the outputs, and whether the card carries the dead label (labelled dead by RR-0852 or RR-0447, or dead, finished, RR-0488).
No label is changed by this card (B1).
Before each append the lane greps the card for the exact dated-note line, and the Grounded: and Recommendation: lines, and adds only what is absent.
task-278 G1: replace TASK-124 by TASK-276 only if the lane reads the carry note naming task-276 on the dropped card and quotes RR-1023 verbatim; otherwise remove TASK-124 only and list it.
task-278 G1: DRAFT-6 and DRAFT-15 must survive; the lane tries the edit on a dry copy first, and if the card tool rejects them it lists them for the operator; status stays LATER; a dated note quotes RR-1023 and names the carried ids.

Never touched:
- task-496, task-578, task-307, task-308, task-236, and task-583's own card from the board.
- The rows MF-165, MF-170, MF-171 and MB-124.
- Any card of a RUNNING lane with a live worktree (re-check git worktree list at launch).
- Any card title.

#### Readers of the cards
plan-readers lists 0 path readers for this Files line. The directory-scanning readers of backlog/tasks are:
- backlog-next: OPERATOR cards are advisory, and a card missing its Grounded: or Recommendation: line is marked MISSING with no change to the exit code. The lane copies the READY count and ids into TRUEUP.md before the first card commit and after the last.
- backlog-fold: liveLanes and waitingCards.
- backlog-lane.
- backlog-status-check: about 23 FAIL b lines are expected (22 OPERATOR cards and task-278), as the tool's rule. No hook wires it.
- mcadopt-cards.logic.test.ts (task-278 only).
- proof-slice.logic.test.ts.
- report-page.logic.test.ts TG3: its open set is LATER, WAITS and RUNNING, so a pinned owner moved to OPERATOR would fail it. None of its pinned owners is a card here, and the lane records that in TRUEUP.md.
The lane also greps for any loop-door reader of backlog/tasks (loop-task-file.mjs) and records that none reads these cards.
mcadopt-cards, proof-slice and report-page join the station list.

#### Patch route (design rulings C1 to C6)
C3 making: from a scratch copy of each queue file at the merged board head, git diff --no-index -U1 with a/ and b/ paths rewritten to .cursor/..., no --unidiff-zero; the lane never writes into a queue file in its worktree
C4 recording: TRUEUP.md holds for each queue file the board head, the base blob id (git rev-parse head:path), the expected blob id after the patch (git hash-object of the patched scratch copy), and for each row the exact old line, the exact new line and the dated note
C4 review input: the patch bytes go into the review context's pasted-context slot or a second review part; failing both, the reviewer gets the files by path and must quote each blob id; the lane records the route used
C5 apply, same base: git apply --check, git apply, then git hash-object of each queue file equals the recorded expected id
C5 apply, moved base: git apply --check with no unidiff-zero or fuzz, then the git diff of the apply with @@ lines removed equals the patch with @@ lines removed
C5 failure: nothing applied and no hand rebuild; a fresh read-only agent regenerates the patch from the TRUEUP.md table, a second agent diffs it against the table, it is saved as QUEUE-ROWS-2.patch and checked the same way; unapplied rows are listed and the card stays BUILT
C5 after apply: arm Q (all arms) and the promises check before and after with the same result, then the eight queue-reading tests
C2: the no-hand-edit ruling of 2026-11-19 afternoon governs card statuses, and this card moves card statuses by the lane's own commits only; a mechanical apply of reviewed bytes is not a hand edit
C1 and C6: a lane commit of the queue files is rejected (about 194,000 bytes, task-496 holds the McBylaws queue on its Files line, practice 1)
The first line of TRUEUP.md and the Final Summary say QUEUE-ROWS.patch is owed after the fold, because the launchd job com.maxbld.board-fold folds a closed lane alone and writes no queue row
Held patch F1 to F3: MB-113, MB-115, MB-116 and MB-119 stay in QUEUE-ROWS-MB496.patch; the MF twins MF-112, MF-113 and MF-115 are in the main patch with a twin-held note
Held patch trigger: the event lane mcdb496 is folded or retired; if its records commit wrote the four rows, the orchestrator diffs against TRUEUP.md and drops the held patch as superseded, else applies it by the C5 procedure and re-records its base blob ids
Orchestrator tells lane mcdb496 by text: the main patch board commit to merge before its close; the intended text of its four rows is in TRUEUP.md; close evidence MB119-GO2 PASS 2026-12-07 and task-571 BUILT; it does not touch the three MF twins

#### Commits
Message rules for every commit:
- form docs(137_mcqueue): task-583 ... (records only);
- a Spec-diff line;
- Task: task-583 plus one Task: task-N line for every staged card (check-backlog-task.mjs D14);
- Operator-Ruling: RR-1377;
- no McBylaws-Task or McFrontend-Task trailer, no FE id, no M-, LC-, R-, INV- or BOOT- token.
C0 records: docs/reports/reviews/task-583/context-r1.md and this card's pre-registration note listing every card move and the patch invariant. No prereg json. Size about 0.
C1: task-517 DONE, task-91 DONE, task-533 DONE if allowed, task-278 dependency edit. The close check runs on the DONE moves and must pass, because job and decision cards with no lane assignee are exempt. If it refuses, a grounder is asked. Size about 7,000 (the first cumulative figure).
C2: Form A cards and task-99 to OPERATOR (10 cards). Size about 37,000 cumulative.
C3: Form B and Form C cards to OPERATOR (12 cards). Size about 73,000 cumulative (part 1 total). Stop for a grounder at 110,000 for part 1.
Board merge: git merge --no-ff --no-commit <named board commit>, then git commit with Task: task-583, before the last station run. On any card-file conflict: git merge --abort, and the orchestrator or a grounder is asked.
C4 records: TRUEUP.md, QUEUE-ROWS.patch and QUEUE-ROWS-MB496.patch, written once.
C4 checks:
- Every arm Q function (Q1, Q2, Q3, Q4, Q5 and, for the MF file, Q6) runs on both patched texts in a scratch index (GIT_INDEX_FILE in the lane scratch folder, read-tree, apply --cached).
- The promises --check runs on the patched files.
- The grep invariant runs.
- git apply --check runs for each patch.
- The patch files are measured with wc -c against the 110,000 part stop.
- All results go into TRUEUP.md.
Station: one run of the station suite on the tip with a clean worktree, and one more only after a fix (RR-1379 L6).
Review: two parts. Part 1 is the cards; part 2 is the patches (C4 route). The reviewer file is committed before any fix, and FIX-CHECK.md comes from a separate agent before any fold of findings.
Close: records only, --outcomes first. The Final Summary carries the operator list, the measured sizes, and the line that QUEUE-ROWS.patch is owed after the fold. Status BUILT.
Orchestrator after the fold: the C5 apply and its record per AC 8, then arm Q and the promises check, then the board station running the eight queue tests:
- mcfrontend-queue.infra
- mcfrontend-status.infra
- search-follow-ups
- lot-map-help-link
- auth-class-parity
- web-landing
- spec-notes-1b
- surface-conformance.logic.test.ts

#### Conflicts
- The lane never edits a queue file.
- While the lane is live, the orchestrator does not edit task-583 or any of the 26 cards (practice 1). Rulings come by text.
- Before the apply, the orchestrator does not edit the status line of any row in TRUEUP.md. MF-165 and MB-124 may land at any time; C5 handles a moved base.
- The lane merges only a named board commit, before its last station run. A later merge needs a new close.

#### Operator list (AC 6; final summary, grouped by the McAdoption sort)
Group 1, the RR-1377 SwitchOn list: MF-22 and task-312, MB-100, task-270 and MF-59, the task-574 frame-rate walk; increments 7 and 8 come after.
Group 2, the rest of the 21 named rows:
- MF-65, 66, 69, 70, 50, 75, 77;
- MB-109, MB-101, MB-74, MB-104, MB-80;
- INC5-A0553, INC5-ADDON-LABELS, ST-7;
- the increment 9 walk, MF-08, the permits state audit, MB-112.
Each row is given with what it waits on. The costemits card and the MB-112 id with no row are listed, not asked.
TRUEUP.md table of the other expired rows: MF-85, 47, 12, 19, 36, 60 to 64, 67, 68, 71, 79, 80, 82, 84, 88 to 90. The summary gives their count and ids.
Orchestrator duty, not an operator point: close task-496 through lane mcdb496, naming task-571 as BUILT, then the held patch.

Operator point 1: what should close the old lane cards whose work landed, and what about the dead label?
- Facts: 22 cards read OPERATOR, none is launchable, and the refusal is traced per card. Nine lack GROUNDER.md. Twenty carry dead (every moved old lane card except task-354), though RR-0488 says a card that finished and was pushed is not dead. task-307 and task-308 are unreadable. task-236 carries dead with no drop ruling.
- Recommended: change no close code (RR-0672: no tool gets round a rule's intention) and let the cards stay at OPERATOR as the record. Do not mark them BUILT. If you want any closed, rule the route and name the existing tooling card for it (RR-1018). Drop task-236 on your word. Allow the two header repairs.
- Default if unanswered: the cards stay OPERATOR and unlaunchable, and the labels, task-236, task-307 and task-308 stay as they are, and the weekly snapshot lists them once.

Operator point 2: do you accept three departures from RR-1377 item 2?
- (a) Rows change only at the orchestrator's apply after the fold, and four McBylaws rows wait for mcdb496.
- (b) The old cards read OPERATOR, not BUILT.
- (c) A row reads BUILT until its done-condition and your steps are shown. MF-73, MB-86 and AV3-F-SPEC08-28 are held or conditional, not closed.
- (d) task-533 reads DONE only if its notes allow, otherwise unchanged and listed; task-307, task-308 and task-236 are out of scope (point 1).
- Recommended: yes, because each reading claims no more than the evidence shows and each is reversible.
- Default if unanswered: all three proceed and are listed in the final summary.

Operator point 3: have you done these steps?
- MF-49: confirm in App Store Connect and Play Console that ca.maxbld.app has no public release.
- MF-52: turn on the portal's payment-method update and walk the account page.
- MF-86: save the amounts in admin and walk.
- Recommended: walk them in the McAdopt-SwitchOn proof walk you listed in RR-1377, and tell the orchestrator which are done.
- Default if unanswered: the rows read BUILT and expire when you accept the card.

Operator point 4: are MF-65, 66, 69 and 70 (account deletion, Stripe, in-app purchase) carded now? RR-1376 asked this and it is unanswered.
- Recommended: yes, one card in the McAdopt-SwitchOn stage, because account deletion is an app-store rule (named in MF-52's heading) and RR-1221 says all of the work is to be done.
- Default if unanswered: the rows stay expired and listed, and no card is made.

The lane never waits on any operator point (RR-1229, RR-1311).

#### Checklist A to F
A. Registration:
- A1: size re-measured at the plan fold (J1, two parts, stop 190,000). Result: done.
- A2: plan-readers run, plus the directory scanners named. Result: done.
- A3: no ids. Result: not applicable.
- A4: operator points 1 to 4 listed, none blocking. Result: done.
- A5: §7.6 hash a3e9643dc17f. Result: re-print at launch.
B. Plan:
- B1: readers traced. Result: done.
- B2: no generator runs. Result: not applicable.
- B3: plain paths, not the queue file. Result: done.
- B4: no id row. Result: not applicable.
- B5: size by commit. Result: done.
- B6: no database step. Result: not applicable.
- B7: traps and failure block in the tool's form. Result: done.
- B8: no queue or card file cited as evidence. Result: done.
- B9: no prereg. Result: not applicable.
- B10: no migration. Result: not applicable.
C. Review: lens prompt measured; plan-readers then the plan-prep dry run; three seats; grounder before any fold (done: Plan-Grounder-K7); one fold (this one); post re-run after any edit. Result: fold done, re-run pending.
D. Launch: no queue row is written at launch; card notes before the fold check; launch dry run; the head printed. Result: pending.
E. Lane:
- E1: copy this checklist into NEXT.md.
- E2: an off-list path, a part reading over 110,000, a total over 190,000 or a refused commit goes to a grounder.
- E3 to E6: station, two-part review, fold, push line.
- Result: lane.
F. Close: counts from the files; UNVERIFIED rows marked; QUEUE-ROWS.patch owed line; the mock, the seat questions and M1 to M8 not applicable. Result: lane.

#### Open choices (default; undo)
1. Patch route with the C5 checks. Undo: both queue files on the Files line and the card re-planned.
2. Headings unchanged. Undo: an orchestrator commit flips headings with stamps and FE rows lines.
3. A row mirrors its card word (BUILT, awaiting the operator's acceptance), with event expiry, which is operator point 2 (c). Undo: DONE where the stamp exists and the done-condition is quoted.
4. Old cards read OPERATOR. Undo per card: backlog task edit -s RUNNING, or git revert of the card commit.
5. MB-86 FROZEN, scope named. Undo: restore the prior line from git.
6. The held MB496 patch. Undo: move the three MF twins to the held patch.
7. Type build kept. Undo: retype to record before plan-prep.
8. The four MB-26 rows. Undo: remove the four rows.

#### Not built (owner)
- The close route for the 22 OPERATOR cards and the dead labels: the operator, point 1. No owed line on task-584.
- task-496's close: the orchestrator, through lane mcdb496.
- The open rows of the operator list: the operator.
- The FE rows line for MF-86 before any later DONE: the orchestrator.

#### Files-line section
The queue files are not on the line (B3; RR-0690 decision 4). The 26 cards are named one by one. task-307, task-308 and task-236 left at this fold (A5). The line is written once, at this fold.

#### Readers block
plan-readers on this Files line lists 0 path readers in all five groups. The directory-scanning readers are named in Readers of the cards. docs/reports/reviews/task-583/ holds records only.

#### Grounder fold map (one line per verdict)
inc-1#1 fold: task-99 reads OPERATOR with Grounded and Recommendation lines and a Form A note quoting RR-1383 and ccc6d122d, no type or assignee change
inc-1#2 fold: MF-73 keeps its word with a dated note quoting RR-1019 (b), listed in TRUEUP.md and the final summary
inc-1#3 fold: AV3-F-SPEC08-28 reads DONE with the git log -S commit only if the row text matches Spec 08 line 28 and rule 9, else listed
inc-1#4 fold: INC6-RECAP reads DONE on its own test-stack job log and a8ce7ad79; MB119-GO2 is cited only on INC8-RECAP and the MB-113 to MB-119 notes
inc-1#5 fold: rows resting only on an orchestrator decision keep their word and change only expiry, next and a dated note
inc-1#6 fold: MB-86 reads FROZEN with RR-0943 in full, scope limited to the cost capture job and the sameness check
ms-1#1 fold: MF-73 handled the same as inc-1#2, rule 10 met by the RR-1019 (b) dated note with no word change
ms-1#2 fold: Spec 08 rule 9 read together with line 28 for the conditional AV3-F-SPEC08-28 DONE
ms-1#4 fold: no new subsection; MB-26b to MB-26d go into Withdrawn or merged and MB-26a into Database jobs planned 2026-11-17
ms-1#5 fold: MB-95 stays LATER with the Q-H2 a note naming the dropped J5 part, and the DROPPED branch is deleted
ms-1#6 fold: INC-6 and its four sub-rows are ordinary patch rows reading DONE; the increments table text is not edited
ms-1#7 fold: operator list and TRUEUP.md tables grouped as group 1 the RR-1377 SwitchOn list, then group 2 the rest
ms-1#8 fold: operator point 1 recommends no close-code change and names no mechanism
plan-protocol#1 fold: no heading line is added, so promise-ids.mjs reads no new owner
plan-protocol#2 fold: MF-73 gets a note and stays listed; AV3 is conditional DONE; AC 5 reworded
plan-protocol#3 fold: no owed line on task-584 and task-584 is not on the Files line
plan-protocol#4 fold: at C4 every arm Q function including Q4 and Q6 runs on both patched texts, plus the promises check
plan-protocol#5 fold: the active increment is named in INC next fields and one dated note under the Increments table subsection
plan-protocol#6 fold: TRUEUP.md states in one line why the test-stack job log is the INC6-RECAP evidence
plan-protocol#7 fold: MB-95 is LATER with the dated note and no DROPPED branch
plan-protocol#8 fold: no operator question on MB-86; undo is restoring the prior status line from git
error-paths#1 fold: the held patch is applied by the same C5 procedure and its base blob ids are re-recorded at mcdb496 close
error-paths#2 fold: no row takes D+7; since is the evidence read date and BUILT and WAITS rows take an event expiry
error-paths#3 fold: TRUEUP.md carries the exact old and new line for every row and a failed patch is re-made, never rebuilt by hand
error-paths#4 fold: on a card-file conflict in the board merge the lane runs git merge --abort and asks for a fresh named commit or a grounder
error-paths#5 fold: the highest-numbered patch supersedes and lower patches are marked superseded with their blob ids
error-paths#6 fold: grep the card for the exact dated-note line before each append, also for the Grounded and Recommendation lines
integration#1 fold: context patch at -U1 from scratch copies, base and expected blob ids, applied-equals-reviewed check
integration#2 fold: 22 cards to OPERATOR, and backlog-next READY count and ids copied into TRUEUP.md before and after
integration#3 fold: directory scanners named, report-page TG3 open set recorded, three tests join the station list
integration#4 fold: the note names only the refusing leg the lane read for that card, never an untraced line number
integration#5 fold: added queue lines start only with - Row, Status: or Dated note, never with an id
integration#6 fold: about 23 FAIL b lines from backlog-status-check are expected and stated
integration#7 fold: surface-conformance.logic.test.ts added as the eighth queue-reading test after the apply
integration#8 fold: TRUEUP.md first line and the Final Summary say QUEUE-ROWS.patch is owed after the fold
integration#9 fold: the stale Definition of Done cites are left alone and the plan body cites :98 and :77
reality-check#1 fold: task-307 and task-308 leave the Files line, are not edited, and go in operator point 1
reality-check#2 fold: task-375 reads OPERATOR with a Form B note, open D10b and A8 on the operator database GO
reality-check#3 fold: 10 Form A cards, 9 Form B cards and 3 Form C cards, each Form B with its open part named
reality-check#4 fold: the refusal reason comes from the per-card trace, with no fixed template line number
reality-check#5 fold: task-372, 374 and 384 get no second dated note; Grounded cites bddcb8257 and RR-1270 item 2
reality-check#6 fold: task-236 is not edited, leaves the Files line and goes into operator point 1
reality-check#7 fold: MF-52, MF-86 and MF-49 read BUILT with the owed step; only MF-92 reads DONE after its done-condition is quoted
reality-check#8 fold: a row mirrors its card word with event expiry; MB-96 BUILT against task-99 OPERATOR is expected DRIFT
reality-check#9 fold: TRUEUP.md records the table of results and AC 5 no longer calls MF-73 and AV3 closed
reality-check#10 fold: every note says RR-1377 authorising this card, and MB-86 quotes RR-0943 in full with its scope
reality-check#11 fold: INC-6c next lists 17 open m-8 cards, the omitted expired rows go in a TRUEUP.md table, task-571 named BUILT
reality-check#12 fold: sizes per design ruling J1 with a measure after each commit
reality-check#13 fold: 997915538 and 4e697904e are called lane commits and the head is printed at launch
regression#1 fold: OPERATOR for the 22 moved cards; a card whose line edit is not proven safe stays RUNNING and is listed
regression#2 fold: plan cites RR-1270 item 2, bddcb8257, RR-0852, RR-0488 and RR-0659; dead label recorded per card, none changed
regression#3 fold: TRUEUP.md records GROUNDER.md, TRIAGE.md and outputs per lane folder; notes add separate grounder owed where missing
regression#4 fold: blob ids, applied-equals-reviewed check, patch bytes in the review input, and acceptance line 8
regression#5 fold: DONE limited to MF-92 and MF-49 on evidence, with the Q3 and Q6 flipped-heading result recorded per DONE row
regression#6 fold: each BUILT line carries owed step or owed none with where it was checked
regression#7 fold: event expiry for BUILT rows, and the DRIFT cite reads Spec 137 line 25
regression#8 fold: MB-86 FROZEN only for the capture job and sameness check, with a Reading line on RR-0852
regression#9 fold: task-278 TASK-124 replaced by TASK-276 only on the read carry note, with DRAFT-6 and DRAFT-15 checked on a dry copy
regression#10 fold: MF-112, MF-113 and MF-115 in the main patch with a twin-held note; held patch trigger is an event
regression#11 fold: all acceptance lines reworded with their exceptions in the line, line 8 added, departures in operator point 2
regression#12 fold: the INC-6c next field is written last from the final card statuses
regression#13 fold: operator point 1 says the close route is not ruled and recommends no mechanism
regression#14 fold: rule 3 and RR-0690 decision 4 cited together; the later apply is the plan's own design

Plan review round 1: 63 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-583/GROUNDER-PLAN.md; triage docs/reports/reviews/task-583/TRIAGE-PLAN.md
plan-compliance-inc-1#1 HIGH folded task-99 reads OPERAT
plan-compliance-inc-1#2 MED folded MF-73 keeps its word
plan-compliance-inc-1#3 MED folded AV3-F-SPEC08-28 read
plan-compliance-inc-1#4 MED folded INC6-RECAP reads DON
plan-compliance-inc-1#5 HIGH folded rows resting only on
plan-compliance-inc-1#6 MED folded MB-86 reads FROZEN w
plan-compliance-ms-1#1 MED folded rule 10 met by the R
plan-compliance-ms-1#2 MED folded Spec 08 rule 9 read
plan-compliance-ms-1#4 HIGH folded no new subsection; M
plan-compliance-ms-1#5 MED folded MB-95 stays LATER wi
plan-compliance-ms-1#6 MED folded INC-6 and its four s
plan-compliance-plan-protocol#1 HIGH folded no heading line is a
plan-compliance-plan-protocol#2 MED folded MF-73 gets a note an
plan-compliance-plan-protocol#3 MED folded no owed line on task
plan-compliance-plan-protocol#4 MED folded at C4 every arm Q fu
plan-error-paths#1 MED folded the held patch is ap
plan-error-paths#2 MED folded no row takes D+7; si
plan-error-paths#3 MED folded TRUEUP.md carries th
plan-error-paths#4 MED folded on a card-file confl
integration#1 HIGH folded context patch at -U1
integration#2 MED folded 22 cards to OPERATOR
integration#3 MED folded directory scanners n
integration#4 MED folded the note names only
integration#5 MED folded added queue lines st
reality-check#1 HIGH folded task-307 and task-30
reality-check#2 HIGH folded task-375 reads OPERA
reality-check#3 MED folded 10 Form A cards, 9 F
reality-check#4 HIGH folded the refusal reason c
reality-check#5 MED folded task-372, 374 and 38
reality-check#6 MED folded task-236 is not edit
reality-check#7 MED folded MF-52, MF-86 and MF-
reality-check#8 MED folded a row mirrors its ca
reality-check#9 MED folded TRUEUP.md records th
regression#1 HIGH folded OPERATOR for the 22
regression#2 HIGH folded plan cites RR-1270 i
regression#3 MED folded TRUEUP.md records GR
regression#4 HIGH folded blob ids, applied-eq
regression#5 MED folded DONE limited to MF-9
regression#6 MED folded each BUILT line carr
regression#7 MED folded event expiry for BUI
regression#8 MED folded MB-86 FROZEN only fo
regression#9 MED folded task-278 TASK-124 re
regression#10 MED folded MF-112, MF-113 and M
regression#11 MED folded all acceptance lines

## Implementation Notes
Dated note 2026-12-24 (RR-1383): add to the stale rows this card trues up: MB-96 and task-99 to BUILT, evidence scripts/lib/compute/maxbld/catalogue.js:269 (commit ccc6d122d) and src/tests/steps/compute_maxbld_scenarios/switch-state-closed.logic.test.ts.

2026-12-24 taken on the board at lane launch (lane mctrue583, worktree /Users/brettpreston_macmini/Buildo-wt-mctrue583, branch wf2/mctrue583), RR-0240

## References
- docs/reports/reviews/task-583/GROUNDER-PLAN.md
- docs/reports/reviews/task-583/TRIAGE-PLAN.md
- docs/reports/reviews/task-583/seat-integration-1.md
- docs/reports/reviews/task-583/seat-reality-check-1.md
- docs/reports/reviews/task-583/seat-regression-1.md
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
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
- RR-1096 Migration 342: the measured rolled-back write is enough for the storage-sizing line
- RR-0167 Answer ONE-13
- RR-1135 task-550 lands as built; acceptance item 3 (the bottom checklist fully visible) closes as not met; a fit card follows if the phone look shows it still cut off
- RR-1340 the pitched-roof peak where the by-law limits overall height but not wall height is the overall height limit less any dropped storey, reading b
- RR-1377 MB-54, MB-55 and MB-56 are dropped; one records card trues up stale queue rows; increments 7 and 8 run after the adoption cards; the stage after McAdopt is labelled McAdopt-SwitchOn — "1 yes 2 yes 3 after" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:7483)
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
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks (names RR-0447) — "(1) all tasks that are no longer needed or merged are given the label dead - this should be all McFix labels" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2308)
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split (names RR-0488) — "But tasks that finish and are pushed then move through as normal as done." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2547)
- RR-1377 MB-54, MB-55 and MB-56 are dropped; one records card trues up stale queue rows; increments 7 and 8 run after the adoption cards; the stage after McAdopt is labelled McAdopt-SwitchOn (names RR-1377) — "1 yes 2 yes 3 after" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:7483)

## Prior reviews and lane reports
### task-583 (this task)
- docs/reports/reviews/task-583/FINDINGS-PLAN.md
- docs/reports/reviews/task-583/FOLD-CHECK.md
- docs/reports/reviews/task-583/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-583/GROUNDER-PLAN.md
- docs/reports/reviews/task-583/READERS-PLAN.md
- docs/reports/reviews/task-583/TRIAGE-PLAN.md
- docs/reports/reviews/task-583/seat-integration-1.md
- docs/reports/reviews/task-583/seat-reality-check-1.md
- docs/reports/reviews/task-583/seat-regression-1.md

## Dependencies
- (none)
