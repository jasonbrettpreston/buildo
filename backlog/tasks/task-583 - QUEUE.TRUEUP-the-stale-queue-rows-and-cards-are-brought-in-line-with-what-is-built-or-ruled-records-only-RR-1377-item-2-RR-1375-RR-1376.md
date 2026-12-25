---
id: TASK-583
title: >-
  QUEUE.TRUEUP: the stale queue rows and cards are brought in line with what is
  built or ruled (records only; RR-1377 item 2, RR-1375, RR-1376)
status: BUILT
assignee:
  - '@lane-mctrue583'
created_date: '2026-12-24T13:40:00Z'
updated_date: '2026-12-24T23:12:00Z'
labels:
  - McQueue
  - records
  - McAdopt-SwitchOn
milestone: m-3
dependencies: []
references:
  - docs/reports/reviews/task-583/GROUNDER-PLAN.md
  - docs/reports/reviews/task-583/TRIAGE-PLAN.md
  - docs/reports/reviews/task-583/seat-integration-1.md
  - docs/reports/reviews/task-583/seat-reality-check-1.md
  - docs/reports/reviews/task-583/seat-regression-1.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-24/mctrue583/REPORT.md
  - docs/reports/lanes/2026-12-24/mctrue583/GROUNDER.md
  - docs/reports/lanes/2026-12-24/mctrue583/TRIAGE.md
priority: medium
type: build
ordinal: 254210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every McFrontend row on the sweep list reads its true word at the apply: BUILT with an owed: step and expires when task-N is DONE; DONE only for MF-92, and MF-49 only on evidence; the rows held for the operator (MF-49, 52, 86, 101, 105) carry the step in next. The row text is the lane's reviewed QUEUE-ROWS.patch, applied by the orchestrator after the fold (AC 8). If the patch is not applied, this line is not met and the card stays BUILT.
- [ ] #2 McBylaws rows: INC-6 and its four sub-rows read DONE; INC-6c reads WAITS with the open m-8 cards named; INC-7 and INC-8 read WAITS with the operator's words '3 after' quoted (RR-1377); INC8-RECAP stays WAITS with the MB119-GO2 note; MB-27 and MB-42 read WAITS; MB-114, MB-117 and MB-118 read BUILT; MB-120 and MB-121 are corrected by note. A dated note under the Increments table subsection names the active increment. The exception is MB-113, MB-115, MB-116 and MB-119: they are in the held patch, applied once lane mcdb496 is folded or retired. Same patch route as AC 1.
- [x] #3 task-496 is not touched; its close is listed for the orchestrator. The 22 cards that read RUNNING or LATER with finished or part-finished work read OPERATOR with a note giving the refusal reason traced for each card, and are listed once in operator point 1. task-517 and task-91 read DONE, and task-533 reads DONE if its notes allow. Exceptions: task-307 and task-308 (unreadable), task-236 (dead, untouched), and task-372, 374 and 384 (no second note). This asks for less than the card's original approved scope, and operator point 2 says so.
- [ ] #4 MB-26b to MB-26d read DROPPED with the operator's words; MB-26a reads LATER (unverified); AV3-RUNNER-T4 stays FROZEN with the saved copy named; MB-88 reads LATER with an event expiry; MB-90 reads WAITS until task-146 is BUILT; MB-95 reads LATER with the Q-H2 a note; MB-96 reads BUILT with the commit id; increments 7 and 8 come after the adoption cards. Rows resting on orchestrator decisions are marked as such and keep their word.
- [ ] #5 Rows and cards already ended by a ruling are closed with the ruling quoted: task-91 reads DONE (Spec 08 note 2026-11-13, operator Q4 b), and task-278's dependency is replaced. MB-86 is held (FROZEN, RR-0943 in full, scope named). MF-73 gets a dated note quoting RR-1019 (b) and keeps its status. AV3-F-SPEC08-28 reads DONE only if the lane's reading confirms it. This asks less than the original wording for MF-73, MB-86 and AV3, and operator point 2 says so.
- [x] #6 Every open row past its expiry that this card cannot prove is listed once. The 21 named rows (MF-65, 66, 69, 70, 50, 75, 77, 59, MB-109, MB-100, MB-101, MB-74, INC5-A0553, INC5-ADDON-LABELS, MB-104, MB-80, ST-7, the increment 9 walk, MF-08, MF-22, the permits state audit, the task-574 frame-rate walk and MB-112) go in the final summary with what each waits on, grouped by the McAdoption sort. The other expired rows (MF-85, 47, 12, 19, 36, 60 to 64, 67, 68, 71, 79, 80, 82, 84, 88 to 90) go in a TRUEUP.md table made by reading both queue files, and the summary gives their count and ids. No status is invented.
- [ ] #7 No queue row or card changes its status word without a commit id or the operator's quoted words beside it. The listed exception: rows resting on orchestrator decisions change only their expiry, next field and note. The queue's own checks are green on both patched files in a scratch index: all arm Q functions (Q1 to Q6 for MF) and the promises check, with results in TRUEUP.md. The card checks are green. After the apply, the orchestrator runs the eight queue-reading tests and the promises check and records them. The checklist stages A to F are in the plan (RR-1242).
- [ ] #8 The orchestrator's queue commit applies the highest-numbered QUEUE-ROWS patch to the board head named in TRUEUP.md. After the apply, the blob id of each queue file equals the recorded expected id, or, when the board has moved, the diff of the apply equals the reviewed patch ignoring the @@ lines. The result is recorded in the final summary; rows not applied are listed by id, and the card stays BUILT.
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

### Verify first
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

### Readers of the cards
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

### Patch route (design rulings C1 to C6)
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

### Commits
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

### Conflicts
- The lane never edits a queue file.
- While the lane is live, the orchestrator does not edit task-583 or any of the 26 cards (practice 1). Rulings come by text.
- Before the apply, the orchestrator does not edit the status line of any row in TRUEUP.md. MF-165 and MB-124 may land at any time; C5 handles a moved base.
- The lane merges only a named board commit, before its last station run. A later merge needs a new close.

### Operator list (AC 6; final summary, grouped by the McAdoption sort)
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

### Checklist A to F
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

### Open choices (default; undo)
1. Patch route with the C5 checks. Undo: both queue files on the Files line and the card re-planned.
2. Headings unchanged. Undo: an orchestrator commit flips headings with stamps and FE rows lines.
3. A row mirrors its card word (BUILT, awaiting the operator's acceptance), with event expiry, which is operator point 2 (c). Undo: DONE where the stamp exists and the done-condition is quoted.
4. Old cards read OPERATOR. Undo per card: backlog task edit -s RUNNING, or git revert of the card commit.
5. MB-86 FROZEN, scope named. Undo: restore the prior line from git.
6. The held MB496 patch. Undo: move the three MF twins to the held patch.
7. Type build kept. Undo: retype to record before plan-prep.
8. The four MB-26 rows. Undo: remove the four rows.

### Not built (owner)
- The close route for the 22 OPERATOR cards and the dead labels: the operator, point 1. No owed line on task-584.
- task-496's close: the orchestrator, through lane mcdb496.
- The open rows of the operator list: the operator.
- The FE rows line for MF-86 before any later DONE: the orchestrator.

### Files-line section
The queue files are not on the line (B3; RR-0690 decision 4). The 26 cards are named one by one. task-307, task-308 and task-236 left at this fold (A5). The line is written once, at this fold.

### Readers block
plan-readers on this Files line lists 0 path readers in all five groups. The directory-scanning readers are named in Readers of the cards. docs/reports/reviews/task-583/ holds records only.

### Grounder fold map (one line per verdict)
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-24 (RR-1383): add to the stale rows this card trues up: MB-96 and task-99 to BUILT, evidence scripts/lib/compute/maxbld/catalogue.js:269 (commit ccc6d122d) and src/tests/steps/compute_maxbld_scenarios/switch-state-closed.logic.test.ts.

2026-12-24 taken on the board at lane launch (lane mctrue583, worktree /Users/brettpreston_macmini/Buildo-wt-mctrue583, branch wf2/mctrue583), RR-0240

Pre-registration 2026-12-24 (lane mctrue583, commit 0, records only; heads printed at launch: board wf2/board 70018f733, lane HEAD 70018f733, origin wf1/mb-rulings 53cee2dbf; neither queue file nor Spec 137 changed since 9a0366fe1, checked by git diff --stat 9a0366fe1 HEAD; Spec 137 section 7.6 hash re-printed in TRUEUP.md). Expected card moves, all through the card tool: C1 task-517 RUNNING to DONE, task-91 LATER to DONE, task-533 RUNNING to DONE (its notes after 2026-12-09 hold no owed job step: the 2026-12-10 note is the job form for the next database job), task-278 dependency TASK-124 replaced by TASK-276 (status stays LATER; DRAFT-6 and DRAFT-15 kept, tried on a dry copy). C2 Form A to OPERATOR with a Grounded: line, a Recommendation: line and a form A note: task-99 (from LATER), task-354, 366, 376, 381, 383, 389, 396, 406, 411. C3 Form B to OPERATOR with the open part named: task-90, 368, 373, 375, 377, 378, 387, 395, 407; Form C to OPERATOR with the two lines and no second note: task-372, 374, 384. No label, title, type or assignee changes. Not touched: task-496, task-578, task-307, task-308, task-236, task-584. Queue rows: none written by the lane; QUEUE-ROWS.patch and QUEUE-ROWS-MB496.patch are written once at C4 from scratch copies at -U1 and applied by the orchestrator after the fold. Patch invariant: only Status: lines replaced, Dated note lines added and the four MB-26 Row and Status lines added; no changed or added line starts with ## or ###, a table bar, a bold marker followed by MF- or MB-, or a bullet followed by MB- or MF-; no Next free id line changes.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
BUILT by lane mctrue583 on 2026-12-24 (records only). Commits: C0 a22a76a97 (context, pre-registration), C1 0a0aecb96 (task-517, 533, 91 DONE; task-278 dependency TASK-124 to TASK-276), C2 4f3b5225b (Form A: task-99, 354, 366, 376, 381, 383, 389, 396, 406, 411 to OPERATOR), C3 d2c729f1c (Form B: task-90, 368, 373, 375, 377, 378, 387, 395, 407; Form C, no note: task-372, 374, 384 to OPERATOR), C4 fc12b4e51 (QUEUE-ROWS.patch, QUEUE-ROWS-MB496.patch, TRUEUP.md, size ruling), 99a514d1c (review input), 0470e911a (GROUNDER.md, TRIAGE.md). Station PASS on fc12b4e51 (2026-12-24T23:06:40Z).
QUEUE-ROWS.patch is owed after the fold: the orchestrator applies docs/reports/reviews/task-583/QUEUE-ROWS.patch to wf2/board 70018f733 (MF blob cb63fcd65 to 2ed64580a; MB blob 44d697ece to b4fd83646) and records the blob ids or the @@-free diff (AC 8); AC 1, 2, 4, 5 (MB-86, MF-73 rows), 7 (post-apply tests) and 8 stay open until then, and the card stays BUILT. Held patch QUEUE-ROWS-MB496.patch (MB-113, 115, 116, 119; base b4fd83646, expected d30f2593e) is applied when lane mcdb496 is folded or retired. Apply checklist from the review (both piled): MF-92's heading flip carries MF-92@fdb6cd266 on the heading line (Q3); the MB-96 expiry may be set to when task-99 is DONE.
Checks in a scratch index: arm Q 0 errors (MB and MF) at base and both patched revs; promises check output identical at base and both revs (base not green: 1052 red); grep invariant clean; git apply --check both pass.
Size: part 1 118,228 (over J1's 110,000 stop); patches 110,746 + 8,663; a separate grounder raised the stops under J1 and RR-1238 to part 1 125,000, part 2 215,000, total 345,000, two parts (SIZE-RULING-2.md).
Operator point 1 (default: leave at OPERATOR): the 22 OPERATOR cards with work on origin the close check refuses — leg 1 task-99; leg 3 task-354, 90, 368, 373, 377, 372, 374; leg 4 untraced task-366, 376, 381, 383, 389, 396, 406, 411, 375, 378, 387, 395, 407, 384. task-377 carries an operator approval (MORNING-DECISIONS.md:1610) to record task-371 and 377 as closed superseded. Only 6 of 22 lane folders hold GROUNDER.md (plan said 9 lack it; 15 do).
Operator point 2 (default: accept): this card asks less than the original scope: task-307, 308 unread, task-236 untouched, MF-73 note only, MB-86 FROZEN on RR-0943 scope, AV3-F-SPEC08-28 unchanged (no target text; UNVERIFIED).
Operator point 3 (default: rows stay BUILT): operator steps owed on MF-49 (store-console check), MF-52 (owner y, portal update, walk), MF-86 (admin amounts, walk).
Operator point 4 (default: none): MB-117 stored rows on dev UNVERIFIED (no database read).
Orchestrator: close task-496 through lane mcdb496, naming task-571 BUILT; task-496 untouched here.

Expired rows (AC 6). The 21 named rows, by the McAdoption sort (RR-1377). Wait on McAdopt / McAdopt-SwitchOn cards: MF-50, MF-59, MF-70, MF-75, MF-77 (wait on MF-49 shipping, now BUILT, operator store check owed); the task-574 frame-rate walk (McAdopt card task-574); MF-65, MF-66 (MF-52 and MF-47 push); MF-69 (operator read-only check after MF-47). Wait on an operator ruling or walk: MF-08 (report performance numbers), INC5-A0553 (pitch cap), INC5-ADDON-LABELS (label home), the increment 9 walk (INC-9 decision list), the permits state audit (AV3-PERMITS2, FROZEN), MB-74 (build or hold). After the adoption cards (increments 7 and 8, '3 after'): MB-109 (M14 dev run), MB-80 (item audit), MB-100, MB-104 (Hold), MB-101 (first POST capture), MF-22 (test-stack golden pass). No row in either queue: ST-7 (a McStorage rule applied at the INC6 night), MB-112 (sweep id with no row; listed only). The other expired rows, 20, are in the TRUEUP.md table: MF-85, 47, 12, 19, 36, 60, 61, 62, 63, 64, 67, 68, 71, 79, 80, 82, 84, 88, 89, 90 (MF-62 reads DONE without a flipped heading). No status invented.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/lanes/2026-12-24/mctrue583/GROUNDER.md; triage docs/reports/lanes/2026-12-24/mctrue583/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
