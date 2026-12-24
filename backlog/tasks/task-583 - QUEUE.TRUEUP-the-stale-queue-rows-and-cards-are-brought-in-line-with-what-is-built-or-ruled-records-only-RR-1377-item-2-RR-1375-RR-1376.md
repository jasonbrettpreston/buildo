---
id: TASK-583
title: >-
  QUEUE.TRUEUP: the stale queue rows and cards are brought in line with what is
  built or ruled (records only; RR-1377 item 2, RR-1375, RR-1376)
status: LATER
assignee: []
created_date: '2026-12-24T13:40:00Z'
updated_date: '2026-12-24T21:54:00Z'
labels:
  - McQueue
  - records
  - McAdopt-SwitchOn
milestone: m-3
dependencies: []
priority: medium
type: build
ordinal: 254210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Records only: no code, test, spec rule or database change. The six-area review of 2026-12-24 (RR-1375, RR-1376; seven read-only checkers, findings not re-verified) found about 30 McFrontend rows, about 15 McBylaws rows and about 17 cards that read RUNNING, WAITS or LATER although their work is built, dropped or superseded, so waits that are met look unmet. This card verifies each against git and the rulings file and updates the row or card, by the queue rules of Spec 137 (status word, since, expiry or event, the ruling quoted on FROZEN and DROPPED rows).

New card by the operator's word (RR-1377, verbatim: "1 yes 2 yes 3 after", item 2 as asked: one new records card to true up the stale queue rows; RR-0693).

Dated note 2026-12-24 (RR-1383): add to the stale rows this card trues up: MB-96 and task-99 to BUILT, evidence scripts/lib/compute/maxbld/catalogue.js:269 (commit ccc6d122d) and src/tests/steps/compute_maxbld_scenarios/switch-state-closed.logic.test.ts.

How it is split between the lane and the orchestrator (planner's design; orchestrator decision under RR-0690 decision 4, reversible):
- The lane checks every row and card against git, the cards on the board, the origin tip and the database job PASS files.
- The lane edits the 29 cards on the Files line through the card tool.
- The lane writes the row texts as a records patch: docs/reports/reviews/task-583/QUEUE-ROWS.patch, plus QUEUE-ROWS-MB496.patch for MB-113, MB-115, MB-116 and MB-119. The patch is read in the output review.
- The orchestrator applies the patch on the board at the fold, because the queue rows are written by the orchestrator on the board (Spec 137 §7.1; RR-0690 decision 4).
- The patch replaces only Status: lines and adds dated-note lines. It never changes a heading, a table row, a header paragraph or a next-free line.

Size: the original registration figure was about 90,000 expected, 130,000 high and 150,000 stop, sized before the plan (RR-1238). Re-measured at the plan, before any plan review: with the queue files in the lane, the status lines alone come to about 194,000 of review diff (McFrontend 105,383, McBylaws 88,723), which is over the stop and the two-part rule. With the split above, the review diff is the 29 card files only: about 55,000 expected, about 75,000 high. The stop stays 150,000.

Not touched by this card: task-496 (RUNNING, live worktree Buildo-wt-mcdb496); task-578 and its row MF-165; the rows MF-171 and MB-124; any card or row of a RUNNING lane.

Not in this card:
- Building any of the open work it finds.
- Any change to a row whose true state is not proven by a commit id or a quoted ruling. Those are listed for the operator instead.
- Any change to the close check. Cards it refuses to finish are listed for the operator (P1).

Ids: none claimed. No prereg or panel record: no gated path and no MF or MB id (the task-536 commit 0 form, e998fc18f).

Files: backlog/tasks/task-91 - 6c.1-Rule-Gemini-tie-break-McProof-three-way-split-MCPROOF-13-vs-13N.md, backlog/tasks/task-99 - 6c.8-MB-96-Switch-state-fails-closed.md, backlog/tasks/task-236 - 9.10-MB-27-Expand-in-the-loop-to-the-MB-13-thresholds.md, backlog/tasks/task-278 - PROOF.1-Proof-it-works-slice-1-detached-house-options-1-and-2-with-the-shared-page....md, backlog/tasks/task-307 - R8b-Milestone-Documents-sections-requirements-doc-McStorage-section-McFrontend-elements-per-increment.md, backlog/tasks/task-308 - R8c-Lane-reports-in-the-repo-docs-reports-lanes-date-lane-REPORT.md-at-the-lane-close-step.md, backlog/tasks/task-354 - MOBILE.CI-1-Mobile-CI-baseline-on-the-pushed-tip-3-test-files-fail-lot-map-goldens-lot-map-page-behaviour-report-goldens-5-of-777-tests.md, backlog/tasks/task-366 - COMPLY.2-Launch-script-attaches-the-governing-rule-lists-by-touched-path-the-close-gate-refuses-a-task-without-the-compliance-lens-output-per-list-and-a-separate-grounder-verdict.md, backlog/tasks/task-368 - COMPLY.4-Grounding-and-fixes-of-the-handbook-compliance-pass-findings-on-the-pushed-1·B-change-3a36e8b26.md, backlog/tasks/task-372 - FIX.PROJ-Report-projection-freshness-compares-the-whole-stamp-the-sq-ft-factor-and-the-lot-size-window-are-settings-a-property-test-on-rounding-D1-D2-D9-D6.md, backlog/tasks/task-373 - FIX.SEMI-Semi-page-Continue-goes-through-the-query-layer-the-entitlement-query-key-is-registered-the-report-screen-gate-has-its-stability-test-D5-D4-D12.md, backlog/tasks/task-374 - FIX.FOOTER-Web-report-footer-links-use-the-router-and-meet-the-44-px-target-D7-D8.md, backlog/tasks/task-375 - FIX.TOOLS-Review-and-proof-tooling-the-lens-line-passes-the-rule-context-the-security-lens-fires-for-admin-and-PII-the-review-template-substitutes-safely-proof-slice-reads-its-limits-from-settings-D11-D10-two-review-tool-defects.md, backlog/tasks/task-376 - FIX.SPECS-Specs-and-contracts-brought-up-to-the-1·B-rulings-the-entitlement-contract-Spec-100-meter-rule-the-semi-hold-D3.md, backlog/tasks/task-377 - VERIFY.C-Verify-the-four-conflict-recommendations-C1-to-C4-before-the-operator-decides.md, backlog/tasks/task-378 - FIX.TUNE-Phone-tunables-are-data-not-code-lookup-and-entitlement-contract-entries-corrected-D14-D15.md, backlog/tasks/task-381 - STD.HOOKS-Three-shared-phone-hooks-replace-the-copied-redirect-back-and-debounce-code-in-the-parcel-tool-pages.md, backlog/tasks/task-383 - STD.ROUTE-Thin-lookup-route-the-flow-moves-into-src-lib-parcels-one-shared-parcel-tool-gate-helper-for-lookup-and-lot-size.md, backlog/tasks/task-384 - STD.REPORT-OWN-The-web-report-renderer-gets-a-census-owner-and-comes-under-the-existing-text-component-and-44-px-checks.md, backlog/tasks/task-387 - RULES.ACC-Rule-accuracy-retire-list-to-the-operator-conflicts-C1-to-C5-written-in-his-words-by-law-checked-count-corrected.md, backlog/tasks/task-389 - SRCH.LEGAL-The-legal-line-on-the-phone-search-page-moves-to-the-bottom-C3-ruled-b.md, backlog/tasks/task-395 - FIX.CONFIG-BOUNDS-Every-page-setting-carries-bounds-and-a-stated-failure-behaviour-Spec-128-Rule-3.md, backlog/tasks/task-396 - FIX.MASSING-The-two-massing-thresholds-become-registered-settings-20-and-60-square-metres.md, backlog/tasks/task-406 - V2.LIST-The-definitive-compliance-list-every-kind-of-work-and-every-increment-task-resolves-to-its-rule-documents.md, backlog/tasks/task-407 - V2.LAYOUT-The-brief-states-where-review-files-go-and-the-close-check-reads-that-place.md, backlog/tasks/task-411 - FIX.AREA-FACTOR-The-lead-detail-API-serves-the-area-already-converted-the-two-typed-phone-copies-of-the-factor-are-deleted.md, backlog/tasks/task-517 - MB119-RECAP-the-witness-re-capture-for-task-507-on-the-test-stack-tracking-card-for-the-database-job.md, backlog/tasks/task-533 - MB42-RECAP-the-witness-re-capture-for-task-97-on-the-test-stack-tracking-card-for-the-database-job.md, backlog/tasks/task-90 - ST.N1-Land-the-McStorage-policy-v2-amendments-in-one-M-246-batch-after-push-6-and....md, docs/reports/reviews/task-583/
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every McFrontend row whose card is BUILT or DONE reads so, each with the fold or landing commit id (sweep list: MF-49, 51, 52, 86, 87, 91, 92, 93, 95 to 100, 102 to 106, 108 to 113, 115 to 118, 114, 101). A row deliberately held for the operator's walk says that in its next field. The row texts are the lane's reviewed patch docs/reports/reviews/task-583/QUEUE-ROWS.patch, written on the board by the orchestrator at the fold (RR-0690 decision 4).
- [ ] #2 Every McBylaws row and increments-table row whose work landed reads so with its commit id: increment 6 and its sub-rows, increment 6c, MB-42, MB-113 to MB-119, MB-120, MB-121, the INC6 and INC8 recapture rows against job MB119-GO2 (PASS 2026-12-07). The table names the active increment, and MB-27 is brought current. Same patch route as #1. The MB-113, MB-115, MB-116 and MB-119 hunks are in docs/reports/reviews/task-583/QUEUE-ROWS-MB496.patch and are applied once the orchestrator has closed or retired lane mcdb496.
- [ ] #3 task-496 is not touched by this lane, because it has a live worktree (Buildo-wt-mcdb496). Its close against job MB119-GO2 (dbjobs/MB119-GO2/dev/job.log, PASS 2026-12-07), with task-571 named as the live successor, is listed for the orchestrator. The MB-115 row carries that evidence in the held patch. Every other card that reads RUNNING with no lane worktree is checked against git and set to its true status (sweep list: task-307, 308, 354, 236, 517, 533, 372, 374, 384, 90 and the 2026-11-24 group). Where the close check refuses BUILT or DONE (a lane card whose lane left no report naming it, or a build card with no lane assignee: scripts/hooks/check-lane-close.mjs), the card is set to WAITS instead, its commit ids go in a dated note, and it is listed once for the operator.
- [ ] #4 The rulings of RR-1377 and RR-1376 are on their rows: MB-54, MB-55 and MB-56 (queue rows MB-26b to MB-26d) read DROPPED with the operator's quoted words; MB-53 reads parked, riding INC8-NIGHT; AV3-RUNNER-T4 keeps FROZEN with the saved copy named; MB-88, MB-90, MB-95 (loader part dropped by Q-H2 a) and MB-96 read as ruled; increments 7 and 8 read after the adoption cards
- [ ] #5 Rows and cards already ended by a ruling are closed with that ruling quoted: task-91 (Gemini tie-break, Spec 08 section 11.7 note 2026-11-13), MF-73 (waits on the dropped task-217), MB-86 cost capture (RR-0943), AV3-F-SPEC08-28, the dangling dependency on the dropped task-124 in task-278
- [ ] #6 Every open row past its expiry that this card cannot prove built or dropped is listed once for the operator in the card's final summary with what it waits on (no status invented), including: MF-65, 66, 69, 70, 50, 75, 77, 59, MB-109, MB-100, MB-101, MB-74, INC5-A0553, INC5-ADDON-LABELS, MB-104, MB-80, ST-7, the increment 9 walk, MF-08, MF-22, the permits state audit, the frame-rate walk for task-574 and MB-112 (id claimed, no row)
- [ ] #7 No queue row or card changes status without a commit id or a quoted ruling beside it. The queue's own checks are green: arm Q on both queue files with the patch applied in a scratch index, and the card checks. The checklist stages A to F are in the plan (RR-1242).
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
Ticket: task-583, QUEUE.TRUEUP, records card. Main lane: mctrue583, on the side lane while mcnav578 (task-578) builds. Head 9a0366fe1. Origin tip origin/wf1/mb-rulings 53cee2dbf, an ancestor of the head.
Rule: Spec 137 §3 rule 1 (137_mcqueue.md:59): every row has one status line, replaced when the status changes, never appended; the row prose stays.
Rule: Spec 137 §3 (137_mcqueue.md:89): a heading that still carries an older status word is prior text kept; the Status: line is the current word.
Rule: Spec 137 rule 10 (137_mcqueue.md:125): a ruling enters a row as a verbatim dated note.
Rule: Spec 137 §7.1 (137_mcqueue.md:209): queue rows are written by the orchestrator on the board (RR-0690 decision 4).
Ruling: RR-1377 "1 yes 2 yes 3 after. we should sort these by McAdoption"
Ruling: RR-0690 "4. the orchestrator writes queue rows on the board at launch and at fold so lanes stop holding the queue files"
Ruling: RR-1383 "Decision: the row MB-96 and task-99 are trued up to BUILT by the records card task-583"
Ruling: RR-0943 "We don't need this test or testing right now - validate later? should be straight forward - I can see teh sq footage"
Ruling: RR-1242 "are A thru F in the plan - if not - you will forget or move forward to quickly - needs to actually happen"
Ruling: RR-1221 "I just want the plan to include all the things that you nomally fail on"
Ruling: RR-1018 "When you say not in this card you ned to find an existing card and add"
Orchestrator decisions quoted as sources, not rulings: RR-1376 decisions 1 to 6, RR-1384 item 1, RR-1375.

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: not applicable, no test count or pin moves: the lane changes card files and its records only, and the queue patch changes no heading, table row or next-free line
2: applies, Generators section: no generated output moves; plan-readers lists 0 generated readers for this Files line, and the board station after the orchestrator's queue commit proves the queue side
3: applies, Commits section: no M-, LC-, R-, INV- or BOOT- token and no FE id in any commit message; rows and rules are named in words (M-246 appears only inside card and queue note text)
4: applies, every cite was read at 9a0366fe1 (check-lane-close.mjs:808 and :841, 08_agents.md:521, catalogue.js:269); the lane re-reads them at launch; neither running lane changes these files
5: not applicable, no page-table key is added or removed; a card status or queue status-line edit reaches no response fixture, page golden or landing sample
6: not applicable, no file is created under a chk3 component glob; the only new files are records under docs/reports/reviews/task-583/ and the lane folder
7: applies, Readers block: the 38 count-or-pin readers of the two queue files (PLAN-READERS-1.txt) are listed by group in the readers check; under the patch invariant none moves; the 29 card files have 0 readers
8: applies, Verify-first tables: every status reads a named source (card front matter at the board head, the first-parent fold merge, the origin tip 53cee2dbf, a dbjobs PASS file); no status is set when that read fails
9: not applicable, no golden is captured or carried over by this card; no capture script runs in the lane or in the queue commit
10: applies, the Files line is written once, in the card Description, by the plan-prep save
11: applies, TRUEUP.md, QUEUE-ROWS.patch and QUEUE-ROWS-MB496.patch are written once, last, before the review inputs; a second write takes the next number (QUEUE-ROWS-2.patch)
12: not applicable, this records card changes no screen, layout or drawn element on any width or device
13: not applicable, no placeholder or no-value copy is written; notes quote rulings verbatim with their ids
14: applies, the earlier owed items (the RR-1383 note on this card, RR-1375 MB-26 sub-items, RR-1376 decisions 1 to 6) are in the tables below or in Not built with an owner
15: applies, checklist A to F below with result lines; this card is not an adoption card, so the mock, the seat questions and M1 to M8 are answered not applicable there

null: applies, MB-26a to MB-26d have no status line today; the patch adds one each in the status section, and no other row with a missing line is filled without proof
link expired: not applicable, the card reads no signed link, cached URL or expiring token at any step of its work
request fails: applies, Commits section: a refused commit or a failed backlog CLI call stops that commit; the lane fixes only by the refusal's own remedy, else a grounder rules (E2)
row absent: applies, a sweep id with no row or card (MB-112, MB-124) gets no row from this card; MB-112 is listed for the operator (AC #6) and MB-124 is the orchestrator's
user not entitled: not applicable, the card touches no route, account, plan or entitlement check of the app
Reduce Motion: not applicable, the card draws and animates nothing; it edits records only
read error: applies, Verify-first: when a git read, a PASS file or a card cannot be read, the row is left unchanged and listed as UNVERIFIED (Spec 137 §5 step 5)

Database: adds no table, no migration and no SQL; the card reads job PASS files outside the repo and changes no database

Ids claimed: none

Size: measured, not guessed.
- Precedent 3facda6eb: 20 cards in 33,326 bytes, about 1,670 a card.
- This card: 29 cards at about 1,900 each (status line, updated date, one dated note), so about 55,000 expected and about 75,000 high. Stop 150,000, unchanged. One review part.
- Records under docs/reports/reviews/task-583/ and the lane folder are exempt from the review diff.
- Measure after each commit: node scripts/hooks/check-lane-close.mjs --review-diff task-583 | wc -c
- Stop and ask a grounder if any reading passes 110,000.
- Rejected design, for the record: with the queue files on the Files line, the status-line hunks alone come to about 194,000 (McFrontend 105,383, McBylaws 88,723).

### Verify first (VERIFIED = run by the planner at 9a0366fe1; TO VERIFY = the lane runs it and writes the result into TRUEUP.md)

Commands used:
- card status: the card's front matter on the board head;
- fold: git log --first-parent --merges --grep "fold task-N" HEAD;
- pushed: git merge-base --is-ancestor <sha> origin/wf1/mb-rulings (tip 53cee2dbf);
- job: the PASS file named.

Patch forms (D = the lane's date):
- BUILT row: Status: BUILT · since D · expires D+7 · next: the row's done-condition check for DONE; task-N BUILT, folded at <sha>, on origin
- DONE row: Status: DONE · since D · expires none · next: none; MF-nn@<sha> (task-N DONE)
  - Arm Q's Q1 checks that the stamp's sha is an ancestor of the tip. Every stamp below is on origin.
- One dated note line under each changed status line:
  - Dated note D (M-246, prior text kept; <row> · <queue> · task-583 · lane mctrue583; RR-1377, operator, verbatim: "1 yes 2 yes 3 after."): status trued up from <OLD> to <NEW>; evidence <shas or job file>; prior status line kept in git.
- Never write the MB-nn@sha form in a McBylaws note.
- Never cite CARD-*.answered.md, a docs/specs path that is not tracked, or any path containing mcbylaws/sources/ (the promises arm reads cited paths).

McFrontend rows (patch QUEUE-ROWS.patch; headings unchanged):

| Row | Reads now | Proof | New | Check |
| --- | --- | --- | --- | --- |
| MF-49 | RUNNING | task-313 DONE, fold af9924543 (2026-11-26), on origin | DONE, MF-49@af9924543 | VERIFIED |
| MF-51 | RUNNING | task-531 BUILT, fold 78a29bc63; task-269 DONE, fold 92fab6e9d; alert delivery is MF-59 (task-270 LATER) | BUILT | VERIFIED; lane re-reads the done-condition |
| MF-52 | RUNNING | task-271 DONE, fold bcca1df05 (app); task-468 DONE, fold a99a48fa6 (web) | DONE, MF-52@a99a48fa6 | VERIFIED |
| MF-86 | RUNNING | task-466 DONE, fold 3fbe55f59 | DONE, MF-86@3fbe55f59 | VERIFIED |
| MF-87 | RUNNING | task-71 BUILT, fold d77535211 | BUILT | VERIFIED |
| MF-91 | RUNNING | task-332 BUILT; build d2cd0d5a2, pin move c168b4ef4 | BUILT | VERIFIED |
| MF-92 | RUNNING | task-322 DONE; build fdb6cd266, goldens 246ceb424 | DONE, MF-92@fdb6cd266 | VERIFIED |
| MF-93 | RUNNING | task-319 BUILT; 9fea46277, cf46353e0, dc21bb069 | BUILT | VERIFIED |
| MF-95 | RUNNING | task-430 BUILT, fold 06e0e542c | BUILT | VERIFIED |
| MF-96 | RUNNING | task-446 BUILT, fold 2fe7fa150 | BUILT | VERIFIED |
| MF-97 | RUNNING | task-442 BUILT, fold f3857b1d8 | BUILT | VERIFIED |
| MF-98 | RUNNING | task-367 BUILT, ad4caeff5; task-513 BUILT, 712777a37 | BUILT | VERIFIED |
| MF-99 | RUNNING | task-267 BUILT, fold fb6f838a9 (task-317 DROPPED) | BUILT | VERIFIED |
| MF-100 | RUNNING | task-474 BUILT, fold 1c2a4b20c | BUILT | VERIFIED |
| MF-101 | OPERATOR | task-467 BUILT, fold 997915538 | BUILT; next keeps the operator's step word for word (held for him) | VERIFIED |
| MF-102 | RUNNING | task-480 BUILT, close 5b94cd51a | BUILT | VERIFIED |
| MF-103 | RUNNING | task-479 BUILT, 4e697904e; task-512 BUILT, a64946aa0 | BUILT | VERIFIED |
| MF-104 | RUNNING | task-74 BUILT, fold 31a00d24f | BUILT | VERIFIED |
| MF-105 | RUNNING | task-476 BUILT, fold fb05aa1ef | BUILT; next: held for the operator's walk before DONE | VERIFIED |
| MF-106 | RUNNING | task-484 BUILT, 09b43367a; task-489 BUILT, af56aba22 | BUILT | VERIFIED |
| MF-108 | RUNNING | task-486 e9d3bc8b5, task-491 fe6a2205a, task-497 9ef946351, all BUILT | BUILT | VERIFIED |
| MF-109 | RUNNING | task-481 BUILT, 9c53e65cb; task-499 BUILT, ec383fa77 | BUILT | VERIFIED |
| MF-110 | RUNNING | task-500 BUILT, ad3a173bd; task-506 BUILT, e7d876921 | BUILT | VERIFIED |
| MF-111 | RUNNING | task-492 BUILT, 7be7f8e39; task-499 ec383fa77 | BUILT | VERIFIED |
| MF-112 | RUNNING | task-494 BUILT, 0ec47667e | BUILT | VERIFIED |
| MF-113 | RUNNING | task-497 9ef946351, task-503 43b61c2ab, both BUILT; dev re-run MB119-GO2 PASS 2026-12-07 | BUILT | VERIFIED |
| MF-114 | LATER | task-499 BUILT, ec383fa77 | BUILT | VERIFIED |
| MF-115 | RUNNING | task-495 BUILT, 508dbef03 | BUILT | VERIFIED |
| MF-116 | RUNNING | task-501 BUILT, 9efccddf6 (part A; part B is task-505, LATER, its own card) | BUILT | VERIFIED |
| MF-117 | WAITS | task-130 BUILT, 78b60a0cc | BUILT | VERIFIED |
| MF-118 | WAITS | task-508 BUILT, 7ee9b9c24 | BUILT | VERIFIED |
| MF-73 | WAITS | no landing found under src/app/admin/report-preview/; RR-0852 names task-217, not MF-73 | no proof: listed for the operator (AC #6) | TO VERIFY |

McBylaws rows (patch QUEUE-ROWS.patch unless marked "held"; headings unchanged):

| Row | Reads now | Proof | New | Check |
| --- | --- | --- | --- | --- |
| INC-6 | RUNNING | Part B 517df6c22, night recapture 385b796f0, records a8ce7ad79 (2026-11-18), on origin | DONE, expires none | VERIFIED |
| INC6-MIG330 | WAITS | migration 330 is in 517df6c22; the dev job closed 2026-11-17 13:55 (~/Buildo-scratch/mcbylaws/inc6/mig330/dev/job.log) | DONE | TO VERIFY the c1 to c4 lines |
| INC6-RECAP | WAITS | the row's own ST-3 note of 2026-11-18 (the D7 test-stack job closed); a8ce7ad79 | DONE | TO VERIFY ~/Buildo-scratch/mcbylaws/inc6/recap/teststack/job.log |
| INC6-PARTB | WAITS | 517df6c22, on origin | DONE | VERIFIED |
| INC6-NIGHT-COMMIT | WAITS | 385b796f0, on origin | DONE | VERIFIED |
| INC-6c | RUNNING (lane mcengine191) | task-97 BUILT, c1a279537; task-191 BUILT, d95d21e46; 19 milestone m-8 cards still open (task-91, 93, 95, 99, 101, 102, 104, 116 to 120, 136, 140, 164, 282, 311, 312, 537) | WAITS; next names the open m-8 cards and the switch-on proof task-282 | VERIFIED |
| INC-7, INC-8 | WAITS until push 6 lands | push 6 landed (517df6c22); RR-1377 "3 after" | WAITS; expires when the McAdopt cards are folded; ruling quoted | VERIFIED |
| INC8-RECAP | WAITS on INC8-NIGHT | MB119-GO2 PASS 2026-12-07 recomputed dev Layer 3 (804,899 rows, 1,921 lots), so dev no longer holds increment-5 content; no increment 8 night yet | WAITS unchanged; dated note with that evidence | VERIFIED |
| Increments table | — | RR-1377 | one dated note under the increments status lines: the active stage is McAdopt (milestone m-3), then McAdopt-SwitchOn; increments 7 and 8 follow the adoption cards | VERIFIED |
| MB-27 | RUNNING | INC-6 DONE; RR-1377 "3 after" | WAITS; expires when the McAdopt cards are folded | VERIFIED |
| MB-42 | RUNNING | task-97 BUILT, fold c1a279537 (the non-shadow part and part b); the shadow part waits on MB-38 | WAITS; next: the shadow-dependent part after MB-38 | VERIFIED |
| MB-113 | RUNNING | task-486 BUILT, e9d3bc8b5; rows stored by MB119-GO2 PASS | BUILT, held patch | VERIFIED |
| MB-114 | RUNNING | task-82 BUILT, fold a3e3eb653, build 92f89d5da | BUILT | VERIFIED |
| MB-115 | RUNNING | task-494 BUILT, 0ec47667e; MB119-GO2 PASS; successor task-571 | BUILT, held patch | VERIFIED |
| MB-116 | RUNNING | task-495 BUILT, 508dbef03; MB119-GO2 PASS | BUILT, held patch | VERIFIED |
| MB-117 | WAITS | task-130 BUILT, 78b60a0cc | BUILT | VERIFIED |
| MB-118 | WAITS | task-508 BUILT, 7ee9b9c24 | BUILT | VERIFIED |
| MB-119 | RUNNING | task-507 BUILT, cc64627fb; MB119-GO2 PASS (migration 340) | BUILT, held patch | VERIFIED |
| MB-120, MB-121 | BUILT | task-188 be89b3751; task-191 d95d21e46 | unchanged; a note only if the line lacks its commit | TO VERIFY |
| MB-26a (MB-53) | no status line | RR-1376 decision 4 (orchestrator) | LATER; parked, rides INC8-NIGHT (task-197, task-186); in a new status subsection "MB-26 held sub-items" | VERIFIED |
| MB-26b, MB-26c, MB-26d (MB-54, 55, 56) | no status line | RR-1377 "1 yes", to "1. Drop MB-54, MB-55 and MB-56?" | DROPPED; ruling quoted; dated note | VERIFIED |
| AV3-RUNNER-T4 | FROZEN | RR-1376 decision 5 | FROZEN unchanged; dated note naming ~/Buildo-scratch/worktree-saves-20261224/rfx4.tracked.patch | VERIFIED |
| MB-86 | RUNNING | RR-0943 "We don't need this test or testing right now - validate later?" | FROZEN; ruling quoted | VERIFIED |
| MB-88 | LATER, expired | RR-1376 decision 3 (orchestrator): stays parked; rides task-205 if wanted | LATER; expires when task-205 is planned | VERIFIED |
| MB-90 | WAITS | RR-1376 decision 2 and RR-1384 item 1: built on task-146 before task-277 | WAITS until task-146 is BUILT | VERIFIED |
| MB-95 | LATER | Q-H2 a (decision-70) dropped the loader part | LATER with a dated note naming the dropped part; DROPPED only if the whole row was the ruled item | TO VERIFY |
| MB-96 | LATER | ccc6d122d (2026-11-09, on origin); catalogue.js:269-272; switch-state-closed test; RR-1383 | BUILT | VERIFIED |
| AV3-F-SPEC08-28 | LATER | no ruling found | no proof: listed for the operator | TO VERIFY |

Cards (card tool, in the lane worktree; plan-bound check: none of the 29 has a GROUNDER-PLAN.md, so lane-guard N1 cannot fire):

| Card | Type, assignee | Reads now | Proof | New | Check |
| --- | --- | --- | --- | --- | --- |
| task-517 | job, @orchestrator | RUNNING | MB119-RECAP test-stack PASS 2026-12-06 23:34:56; the build commit b10aeffc1 is on origin | DONE (the close check exempts it) | VERIFIED |
| task-533 | job, @orchestrator | RUNNING | MB42-RECAP test-stack PASS 2026-12-09 09:57:34; task-97 fold c1a279537 | DONE | TO VERIFY which task-97 commit took the capture |
| task-91 | decision, @operator | LATER | 08_agents.md:521 note 2026-11-13 ("item 2's Gemini tie-break is not run"), operator "Q4 b" | DONE | VERIFIED |
| task-236 | record, bare @lane | RUNNING | MB-27 card; RR-1377 | WAITS | VERIFIED |
| task-278 | build | LATER | dependency TASK-124 is DROPPED | --dep set to the full list minus TASK-124; status unchanged | VERIFIED |
| task-99 | build, bare @lane | LATER | ccc6d122d; RR-1383 | BUILT is refused (:808), so WAITS, note, P1 | VERIFIED by reading |
| task-307 | record, @lane-BL-R8b | RUNNING | 9ce1f3b8e | WAITS (refused :841), P1 | TO VERIFY scope |
| task-308 | record, @lane-BL-R8c | RUNNING | 1c47f4c79 | WAITS, P1 | TO VERIFY |
| task-354 | build, BL-MOBILECI | RUNNING | 247026905, 9ec753794, c35105324 | WAITS, P1 | TO VERIFY |
| task-372 | build, BL-FIXPROJ | RUNNING | lane report 83f7dc9e3 only | WAITS if the code landed, else LATER with a note | TO VERIFY |
| task-374 | build, BL-FIXFOOT | RUNNING | 49fb1bd92 | WAITS, P1 | TO VERIFY |
| task-384 | build, BL-REPORTOWN2 | RUNNING | fold c8121a5e3 | WAITS, P1 | TO VERIFY |
| task-90 | build, BL-STN1 | RUNNING | e397aae12, bc48872bf, aa8b5a7b0 | WAITS, P1 | TO VERIFY |
| task-366 | build, BL-COMPLY2 | RUNNING | d1b2b9c06, 5943a369e (the close check exists) | WAITS, P1 | TO VERIFY |
| task-368 | build, BL-GROUND | RUNNING | 65b1d6dce, bdcca8e74 | WAITS, P1 | TO VERIFY |
| task-373 | build, BL-FIXSEMI | RUNNING | 87f5889fd, 54f7d8a16 | WAITS, P1 | TO VERIFY |
| task-375 | build, BL-GATE375 | RUNNING | 440cac070; suite-fix fold 01c707bca | WAITS, P1 | TO VERIFY |
| task-376 | build, BL-FIXSPECS | RUNNING | 35574d8c7, 70d85f509 | WAITS, P1 | TO VERIFY |
| task-377 | build, BL-VERIFYC | RUNNING | 9dc3f9ee9 | WAITS, P1 | TO VERIFY |
| task-378 | build, BL-FIXTUNE | RUNNING | 25bc874c7, ef93041bf | WAITS, P1 | TO VERIFY |
| task-381 | build, BL-HOOKS3 | RUNNING | fold cfc001d3e ("task stays RUNNING") | WAITS, P1 | TO VERIFY |
| task-383 | build, BL-THINROUTE | RUNNING | fold 572ebe54a | WAITS, P1 | TO VERIFY |
| task-387 | build, BL-RULESACC | RUNNING | 7f9b941ae, e2b2523e3 | WAITS, P1 | TO VERIFY |
| task-389 | build, BL-LEGAL | RUNNING | c32217704, cd3ba3a50 | WAITS, P1 | TO VERIFY |
| task-395 | fix, BL-CFGBOUNDS | RUNNING | fold 0b7d64336 | WAITS, P1 | TO VERIFY |
| task-396 | fix, BL-MASSING | RUNNING | 36542b417, 49ed6b7bb | WAITS, P1 | TO VERIFY |
| task-406 | build, BL-V2LIST | RUNNING | c8efb23f5, 8df36482b | WAITS, P1 | TO VERIFY |
| task-407 | build, BL-V2LAYOUT | RUNNING | bbb0b31f2, e8dbffb0f | WAITS, P1 | TO VERIFY |
| task-411 | build, BL-AREAFACTOR | RUNNING | fold da49bc702 | WAITS, P1 | TO VERIFY |
| task-496 | build, @lane-mcdb496 | RUNNING, live worktree | MB119-GO2 PASS 2026-12-07 | EXCLUDED: not touched (P2) | VERIFIED |

Card note text for a refused card, exact:
Dated note D (task-583 QUEUE.TRUEUP, lane mctrue583; RR-1377, operator, verbatim: "1 yes 2 yes 3 after."): the work landed on the board at <shas>, on origin. The true status is BUILT, but the close check refuses BUILT or DONE on this card (scripts/hooks/check-lane-close.mjs:<808 or 841>: <no lane assignee | its lane left no report naming it>), so it reads WAITS until the operator's point P1 on task-583 is ruled. It read RUNNING (or LATER).

Never touched:
- task-496, task-578, task-583's own card from the board;
- the rows MF-165, MF-170, MF-171 and MB-124;
- any card of a RUNNING lane with a live worktree (re-check git worktree list at launch).
- A card title is never edited (the file would be renamed and its Files entry would go stale).

### Operator list (AC #6, written once in the card's Final Summary, each with what it waits on; no status invented)
- MF-65, MF-66, MF-69, MF-70 (the RR-1376 ask on account deletion, Stripe and in-app purchase is unanswered); MF-50, MF-75, MF-77, MF-59 (wait on MF-49, MF-51 or both; MF-59 alerts are task-270).
- MB-109, MB-100, MB-101, MB-74, MB-104, MB-80; INC5-A0553, INC5-ADDON-LABELS; ST-7.
- The increment 9 walk (INC-9, OPERATOR, expired 2026-11-16); MF-08 (task-311); MF-22 (task-312); the permits state audit; the frame-rate walk for task-574; MB-112 (id claimed, no row).
- MF-73 and AV3-F-SPEC08-28 (no proof found); MB-95 if the lane's check does not settle it.
- P1: 24 cards whose work landed but which the close check refuses to finish: the 23 old lane cards (task-307, 308, 354, 372, 374, 384, 90 and the 16 cards of the 2026-11-24 group) and task-99.
  - Recommended: an owed line on the existing tooling card task-584 for a one-time listed close of cards launched before the close check (RR-1018: an existing card, no new card).
  - Until then they read WAITS.
- P2 (orchestrator): close task-496 through its own lane mcdb496 (its plan's records close), then apply QUEUE-ROWS-MB496.patch.

### Commits (each through the real hooks; message trailers: one Task: task-583 line plus one Task: task-N line for every card staged, as check-backlog-task.mjs D14 requires; Spec-diff line; Operator-Ruling: RR-1377 ("1 yes 2 yes 3 after."); no McBylaws-Task or McFrontend-Task trailer; form docs(137_mcqueue): ... (records only), as in 3facda6eb and e998fc18f)

- C0 records: docs/reports/reviews/task-583/context-r1.md (the launch context) and this card.
  - The card gets a pre-registration note listing every card move and the patch invariant.
  - No prereg json and no panel record: no gated path, no MF or MB id.
  - Check: the hooks pass. Size: --review-diff reads about 0.
- C1 exempt cards: task-517 DONE, task-533 DONE, task-91 DONE, task-236 WAITS, task-278 dependency edit. Five Task trailers.
  - The close check runs on the three DONE moves and must pass (job and decision cards with no lane assignee return no error). If it refuses, stop and ask a grounder.
  - Size: about 10,000.
- C2 named lane cards: task-307, 308, 354, 372, 374, 384, 90 and task-99 to WAITS, each with its note. Eight Task trailers.
  - No finished word is used, so the close check does not run. Size: about 25,000.
- C3 the 2026-11-24 group: task-366, 368, 373, 375, 376, 377, 378, 381, 383, 387, 389, 395, 396, 406, 407, 411 to WAITS with notes. Sixteen Task trailers.
  - Size: about 55,000. Stop for a grounder at 110,000.
- Board merge: git merge --no-ff --no-commit <board commit the orchestrator names>, then git commit, as backlog-fold.mjs:292 does, with Task: task-583. This merge comes before the last station run.
- C4 records: docs/reports/reviews/task-583/TRUEUP.md (the tables with each command's output), QUEUE-ROWS.patch and QUEUE-ROWS-MB496.patch.
  - Both patches are made with git diff -U0 against the merged board head and are written once.
  - Checks:
    - git apply --check --unidiff-zero for each patch.
    - In a scratch index (GIT_INDEX_FILE in the lane's scratch folder, git read-tree HEAD, git apply --cached --unidiff-zero), run statusWordErrors, doneWithoutCommitErrors, readyDerivedErrors and missingCommitErrors (mcbylaws-queue-check.mjs) on both patched texts. All must be [].
    - A grep proves the patch changes no line starting with **MF-, **MB-, | or ## and no "Next free id" line.
- Station: one run of the station suite on the tip with a clean worktree (lane practice 4). The target is this one run and one more only after a fix (RR-1379 L6).
- Review: single form. The review diff is the 29 cards.
  - The reviewer is told, through this plan in the context, to read TRUEUP.md and both patches against the git evidence.
  - The reviewer file is committed before any fix. A FIX-CHECK.md from a separate agent comes before any fold of findings.
- Close: the closing commit stages records only (lane folder, review folder, this card).
  - --outcomes runs first. The Final Summary carries the operator list and the measured size.
  - Status BUILT.

### Generators and checks
- Generators: none in the lane. Card files have no generated reader (plan-readers: 0 in all five groups).
- The orchestrator's queue commit at the fold:
  - apply QUEUE-ROWS.patch;
  - run arm Q on both files at the new head;
  - run node scripts/analysis/mcbylaws-promises/mcbylaws-promises.mjs --check before and after, with the same result;
  - then the station on the board, which runs the 7 tests that read the real queue (mcfrontend-queue.infra, mcfrontend-status.infra, search-follow-ups, lot-map-help-link, auth-class-parity, web-landing, spec-notes-1b).
  - None can move under the invariant.

### Conflicts
- The lane never edits a queue file. It is not on the Files line, so the close check would refuse the change.
- The orchestrator holds the queue files throughout and may write MF-165 (at task-578's fold) and MB-124 (task-587) at any time.
  - Before applying the patch it runs git apply --check. If a hunk fails, it rebuilds that row from TRUEUP.md by hand.
  - It must not edit, before the fold, the status line of any row in TRUEUP.md.
- While the lane runs, the orchestrator does not edit task-583 or any of the 29 card files. It sends rulings as text.
- The lane merges only a board commit the orchestrator names, before its last station run, never after. A later merge needs a new close.

### Checklist A to F
A. Registration
- A1: size re-measured at the plan, about 55,000 against 150,000. Result: done.
- A2: plan-readers run on this line at 9a0366fe1 (0 readers), and PLAN-READERS-1.txt for the queue files. Result: done.
- A3: no ids. Result: not applicable.
- A4: operator points P1 to P4 listed. None stops the lane. Result: done.
- A5: §7.6 hash a3e9643dc17f recomputed. Result: re-print at launch.

B. Plan
- B1: readers traced (readers check). Result: done.
- B2: no generator runs. Result: not applicable.
- B3: plain paths, not the queue file. Result: done.
- B4: no id row. Result: not applicable.
- B5: size by commit above. Result: done.
- B6: no database step. Result: not applicable.
- B7: traps and failure block in the tool's form. Result: done.
- B8: no queue or card file cited as evidence. Result: done.
- B9: no prereg. Result: not applicable.
- B10: no migration. Result: not applicable.

C. Review (C1 to C6): lens prompt measured, plan-readers then the plan-prep dry run, seats (Integration, Reality-Check, Regression; the Files line names tracked paths), grounder before any fold, one fold, post re-run after any edit. Result: pending.

D. Launch (D1 to D5): no queue row is written at launch (the rows are the subject of the card); card notes before the fold check; launch dry run. Result: pending.

E. Lane
- E1: copy this checklist into NEXT.md.
- E2: an off-list path, a size reading over 110,000 or a refused commit goes to a grounder.
- E3 to E6: station, review, fold, push line.
- Result: lane.

F. Close
- F1: counts from the files; UNVERIFIED rows marked; the mock, the seat questions and M1 to M8 not applicable (not an adoption card).
- Result: lane.

### Open choices (default; undo)
1. Queue rows written by the orchestrator from the lane's reviewed patch.
   - Undo: both queue files on the Files line and the review split into a third part. That needs the operator's word against RR-0690 decision 5, or a split against RR-1377.
2. Headings left unchanged (Spec 137 §3).
   - Undo: an orchestrator commit flips the heading words with MF-nn@sha and FE rows lines (arm Q Q3, Q6). MF-86 has no FE rows line today.
3. A row's word mirrors its card's word (BUILT stays BUILT though pushed). This avoids DRIFT under Spec 137 §5 step 4a.
   - Undo: DONE with stamps.
4. Refused cards read WAITS.
   - Undo: leave them RUNNING with the note. For the two record cards only, dropping the stale @lane- assignee would pass the close check, but this is not taken, because it would get round the rule's intention (RR-0672).
5. MB-86 FROZEN, not DROPPED, because "validate later" holds the work rather than closing it.
   - Undo: DROPPED needs his words.
6. MB-113, MB-115, MB-116 and MB-119 held in a second patch.
   - Undo: apply both patches together once mcdb496 is retired.
7. Type build kept, so the card has a plan stage.
   - Undo: retype to record before plan-prep, as task-534 was.

### Not built (owner)
- The close route for the P1 cards: the operator; recommended an owed line on task-584.
- task-496's close: the orchestrator, through lane mcdb496.
- The open rows of the operator list: the operator.

### Files-line section
The queue files are not on the line (B3; Spec 137 §7.1; RR-0690 decision 4). The 29 cards are named one by one, as in task-534, not as backlog/tasks/. With a folder entry, any card the board edits and the lane merges would become reviewed covered work after the review.

### Readers block
plan-readers on this Files line at 9a0366fe1 lists 0 readers in all five groups (importer, test, snapshot or golden, count or pin, generated output). docs/reports/reviews/task-583/ is absent at the head. No not-changed line is owed.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-24 (RR-1383): add to the stale rows this card trues up: MB-96 and task-99 to BUILT, evidence scripts/lib/compute/maxbld/catalogue.js:269 (commit ccc6d122d) and src/tests/steps/compute_maxbld_scenarios/switch-state-closed.logic.test.ts.
<!-- SECTION:NOTES:END -->
