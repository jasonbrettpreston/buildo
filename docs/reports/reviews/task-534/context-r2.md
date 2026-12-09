# Review context for task-534 (no plan id) written 2026-12-09 by backlog-brief.mjs (round 2)

## Task
task-534 RECORDS.SWEEP The board cleared: old record cards closed on evidence, joined cards closed, owed plan notes written, milestone notes brought up to date, and the dead cards checked for removal (RR-0993, RR-0997, RR-0998, RR-0999)
status: RUNNING · milestone: none · assignee: @lane-mcrecords534 · labels: LANE-RECORDS

## Description
Record card for the Records lane. Rulings (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): RR-0993, operator, verbatim: "2 yes 3. these cards arent important right now"; RR-0997, operator, verbatim: "for 3. approved 1. let's do it - properly label the card.  Also most tasks have been labelled dead - see label - because we couldn't remove them.  The big test is in the future increments with the changes that have been made to the mocks - reports - how relevant are they and can they be merged.  IC, ID and then the increments.  Also check for milestone goals and plans."; RR-0998, operator, verbatim: "For those labelled dead - I beleive they are all dead and can be removed from teh board with limited review. They are also in milestones that have for the most part been achieved"; RR-0999, operator, verbatim: "I'm more interested in the tasks 1D and forward and how they cover off completing the report/mock and teh database to support it". Planned by the Records planner (/Users/brettpreston_macmini/Buildo-scratch/lanes-20261209/RECORDS-SWEEP-handback-2.txt) and ruled before launch by grounder Sonnet-Rule-RS1209 (/Users/brettpreston_macmini/Buildo-scratch/lanes-20261209/route-rs1209.txt.last, section F); where the two differ the ruling is followed.

What it brings: old November record cards that are already done stop showing as open work; joined cards stop showing as pending; the cards later planners read say what task-79 and task-97 already decided; each milestone page stops listing problems fixed weeks ago; and the dead cards get a checked list for removal from the board. The card changes no code, migration, queue file or spec.

Out of scope, brought to the operator as lists instead: the relevancy review of later increments, every card merge or widening (the coverage map is ~/Buildo-scratch/lanes-20261209/COVERAGE-MAP-20261209.md), the ten push-6 cards (tasks 26 to 32, 34, 59, 61), and the removal of the dead cards itself (the orchestrator does that as board edits after this card folds, from a list recomputed at that time). The lane merges, drops and rewrites nothing beyond what is listed here. Never changed by one byte: the cards of tasks 97, 531, 132, 485, 496, 520, 532, 277, 100 and 163.

Scope.
S1. Record cards set DONE, each with the landing commit sha and the landed line quoted: tasks 33, 35, 36, 37, 38, 40, 41, 42, 43, 44, 48, 49, 50, 51, 52, 53, 54, 55, 56, 60, 104, 172, 238 (evidence: push 6 commits 517df6c22, a8ce7ad79, bd1f246cc; task-90 commits b44c739d7, bc48872bf; the record map ~/Buildo-scratch/lanes-20261117/inc6-records/RECORDS.md). The lane re-finds each cite on the current tree before the move (task-53: the quote is no longer at the line the map names). A card whose evidence does not match stays open and is listed. task-57: DONE only if the card asks only for the recorded approval (the table row it expected was withdrawn); otherwise it is listed as owed.
Owed text: task-115, the launch definition written as a dated note in the Description of the launch-gate milestone (m-13), quoting the operator verbatim from the rulings file line 567 ("1. launch is users on live reprot ."), then task-115 DONE on that commit. task-117 and task-119: written only if the lane finds the drafted texts still match the current specs; a spec file is not changed by this card, so if a text is owed in a spec the card is listed as owed, not written. task-39 and task-47: the lane reads the source; DONE if covered, otherwise listed.
Drop list for the operator (the lane changes none of these): tasks 58, 83, 116, 118, 120, 157, 168, plus 117 or 119 if found overtaken.
Future-increment cards stay open and untouched: tasks 151, 153, 155, 156, 170, 173, 174, 184, 225, 226, 227, 242.
S2. task-98 set DROPPED with a dated note quoting RR-0998 verbatim and a description line "merged-into: task-97". task-504: a dated note only (the task-97 plan names it; the dev recompute owner is a new database card of the orchestrator's). task-208: not changed; it waits for the operator's word.
S3. Dated notes, as plain plan findings and not as rulings, on task-138 and task-213 (what the task-97 plan split to them) and task-79 (its stale-lines note).
S4. One dated note (prior text kept) on each milestone whose Problems lines are overtaken by later work, placed only under its Description or Problems section. No edit inside "Project objectives" or "Increment objectives": those sections are rule lists other plans are stamped against.
S5. DEAD-CHECK.md in the lane report folder: one line per card labelled dead, removable or held with its reason, counts per milestone, and the command list. A dead card is held when an open card depends on it (dependencies, drafts, when: and merged-into lines all read; a DONE dead card with an open dependent is held too), a live plan or the report page table names it as an owner, it holds the only record of a ruling or an owed item, it is RUNNING with a live worktree, or a test or data file reads its card file (known: tasks 266, 317, 412, 419 through rule-lists.logic.test.ts and proof-slices.json; the lane greps for others).

Commit form (a hook refuses otherwise, scripts/hooks/check-backlog-task.mjs:27-33): every commit that stages other cards carries one Task: line for each card staged, plus this card's. The lane measures the diff size of its first status commit before going on; if the card tool re-writes far more than the changed lines, it stops and reports. Stop also when: a hook refusal names a card outside the list; the review would need more than two parts; a protected card would change; a DROPPED would lack a quoted ruling.

Files: backlog/tasks/task-33 - 6.16-UNCHANGED-while-D7-runs-caveat-lots-07bc0ba7b615-rows-70bcf4259d2d....md, backlog/tasks/task-35 - 6.17-with-the-A-ST3-amendment-of-policy-v2-in-the-same-batch-ST.N1.md, backlog/tasks/task-36 - 6.19-Regenerate-loop-record-round-85-at-the-final-commit.md, backlog/tasks/task-37 - 6.20-Record-D7-once-ruling-dated-note-R-LR-carve-out-db_target-55322.md, backlog/tasks/task-38 - 6.21-Keep-hold-the-inc-6-C2a-expiry.md, backlog/tasks/task-39 - 6.22-Run-owed-decision-log-batch.md, backlog/tasks/task-40 - 6.23-Tidy-two-LOW-records-329-widths-relief-setting-name.md, backlog/tasks/task-41 - 6.24-Write-card-6-stair-rows-on-10.5.40.603.md, backlog/tasks/task-42 - 6.25-Verify-ST-1..ST-3-follow-through-landed-alignment-orders-1-to-5.md, backlog/tasks/task-43 - 6.26-the-ST-4-text-is-A-ST4-owner-input-stored-on-entry-stamped.md, backlog/tasks/task-44 - 6.27-Apply-suite-runs-on-latest-suite-green-tip-one-dated-line-records-operator-P3.md, backlog/tasks/task-47 - 6.30-Apply-TKT-1-header-and-TKT-2-status-line-form.md, backlog/tasks/task-48 - 6.31-Land-corner-floor-through-lot-rulings-P1-P2-P3-M-198.md, backlog/tasks/task-49 - 6.32-Land-fitted-storeys-and-A0553-rulings-Q1-Q4-Spec-78-AR-7.md, backlog/tasks/task-50 - 6.33-Land-principal-coverage-target-B5A-1-B5A-2-M-198-M-234.md, backlog/tasks/task-51 - 6.34-Land-D-65-refined-crossing-method-note-M-403.md, backlog/tasks/task-52 - 6.35-Land-713-citation-correction-Spec-78-N2-Spec-131-LC-24.md, backlog/tasks/task-53 - 6.36-Land-literal-gate-hybrid-note-Spec-124a-R-LA.md, backlog/tasks/task-54 - 6.37-Land-dated-exception-for-14-by-law-literals-on-MB-67.md, backlog/tasks/task-55 - 6.38-Land-test-stack-guard-line-Spec-08-11.8-queue-lanes-row-D.md, backlog/tasks/task-56 - 6.39-Land-M-2111-FSI-wording-note-in-the-Part-B-commit.md, backlog/tasks/task-57 - 6.40-Land-hash-and-digest-pin-pre-approval-rule-E1C-S.md, backlog/tasks/task-58 - 6.41-Add-disk-clean-queue-row-MB-112-and-dated-note.md, backlog/tasks/task-60 - 6.18-Refresh-scorecards-Rule-13-after-the-Part-B-commit.md, backlog/tasks/task-83 - 6.44-Operator-removes-the-rehearsal-worktrees.md, backlog/tasks/task-104 - 6c.15-the-ST-3-to-ST-6-texts-are-the-policy-v2-amendments-A-ST3-A-ST4-A-ST5....md, backlog/tasks/task-115 - 6c.30-Land-the-launch-definition-users-on-live-report.md, backlog/tasks/task-116 - 6c.32-Land-McTest-persona-seed-move-to-MF-79-step-1.md, backlog/tasks/task-117 - 6c.33-Land-merge-plan-rulings-R-A-and-R-D-R-C-not-applied.md, backlog/tasks/task-118 - 6c.34-Land-CoA-map-rebuild-note-coa-target-map-3.md, backlog/tasks/task-119 - 6c.35-Land-design-for-launch-scope-row-Spec-135-Spec-126-11b.md, backlog/tasks/task-120 - 6c.36-Land-MF-83-colour-entry-condition-on-the-done-condition.md, backlog/tasks/task-151 - 7.11-One-dated-note-on-table-rows-7-10-M-246-prior-text-kept-and.md, backlog/tasks/task-153 - 7.13-Land-the-M-246-dated-note-on-MB-97-and-the-OFF-until-90.md, backlog/tasks/task-155 - 7.15-Land-semi-walk-notes-Spec-78-O-4-131-LC-17-126-11a-M-481.md, backlog/tasks/task-156 - 7.16-Land-semi-shadow-and-switch-on-note-M-71.md, backlog/tasks/task-157 - 7.17-Fix-stale-migration-number-MB-MERGE-PLAN-20261117.md-X2-X3-lines-33-34-next-free.md, backlog/tasks/task-168 - 8.2-Rewrite-BUILD-PLAN-17-98-111-138-242-and-the-storage-figures.md, backlog/tasks/task-170 - 8.4-Land-the-M-246-dated-note-on-M-396-naming-the-successor-trigger.md, backlog/tasks/task-172 - 8.7-the-list-names-the-records-queryable-columns-A-ST6.md, backlog/tasks/task-173 - 8.8-Land-sixplex-walk-effects-W-1-to-W-6-U-1-M-394-M-366.md, backlog/tasks/task-174 - 8.9-Land-headline-catalogue-row-note-M-397.md, backlog/tasks/task-184 - 8.5-One-records-commit-lane-R-before-the-build-listing-each-note.md, backlog/tasks/task-225 - 9.6-Land-M-362-and-SC-19-dated-notes-12-and-4-y-one-commit.md, backlog/tasks/task-226 - 9.7-Keep-PROPOSED-fold-into-the-F2-F3-note-effect-on-the-25-is.md, backlog/tasks/task-227 - 9.8-Record-the-breach-treat-pasted-sentence-edits-as-overrides-in-the-count.md, backlog/tasks/task-238 - 10.1-Record-MB-111-after-increment-9-ruled-2026-11-16.md, backlog/tasks/task-242 - 10.6-Layer-3-includes-the-record-store-at-the-operators-ceiling-lot-count....md, backlog/tasks/task-98 - 6c.7-MB-42-Product-inputs.md, backlog/tasks/task-504 - DB-card-the-dev-re-run-that-stores-card-As-rows-task-494-the-Option-5-fitted-house-and-the-house-plus-suite-total.md, backlog/tasks/task-208 - R6-COST-Renovation-cost-line-HELD-pending-a-ruling.-Rule-today-a-cost-line-is....md, backlog/tasks/task-138 - R6-CARD-Renovation-card-section-RA-RI-RB-RE-RF-UB-excluded-until-a-designed-element....md, backlog/tasks/task-213 - GAP.12-Semi-owner-inputs-placed-at-increment-7-as-MB-103-says-each-input-on-its-own....md, backlog/tasks/task-79 - 5.6-Garden-suite-cost-lines-one-SCENARIO_COST_LINES-entry-one-parcel_cost_lines-row....md, backlog/milestones/m-0 - increment-1·a-foundations-[f].md, backlog/milestones/m-1 - increment-1·b-search-[s].md, backlog/milestones/m-2 - increment-1·c-launch-shared-parts-[1-2].md, backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md, backlog/milestones/m-4 - increment-3-detached-houseplex-(2-4-units)-[3].md, backlog/milestones/m-5 - increment-4-house-with-a-secondary-suite-[4].md, backlog/milestones/m-6 - increment-5-garden-suite-add-on-[5].md, backlog/milestones/m-7 - increment-6-renovations-finish-[6].md, backlog/milestones/m-8 - increment-6c-owner-inputs-[6c].md, backlog/milestones/m-9 - increment-7-semi-detached-(renovation-only)-[7].md, backlog/milestones/m-10 - increment-8-sixplex-(houseplex-5-6-units)-[8].md, backlog/milestones/m-11 *, backlog/milestones/m-12 - increment-10-mcproof-proof-set-[10].md, backlog/milestones/m-13 - launch-gate-[l].md, backlog/milestones/m-14 - after-launch-[al].md

## Acceptance criteria
- #1 Each S1 card has its listed outcome: a DONE move carries its landing commit sha and the landed line; an owed note quotes the ruling verbatim with prior text kept; a card whose evidence does not match stays open and is listed
- #2 task-98 is DROPPED quoting RR-0998 verbatim with the line merged-into: task-97; task-504 carries its note; task-208 is unchanged
- #3 The S3 notes are written as plain findings; the cards of tasks 97, 531, 132, 485, 496, 520, 532, 277, 100 and 163 are unchanged by one byte
- #4 Each milestone note keeps prior text and sits under Description or Problems; no objectives section changes
- #5 DEAD-CHECK.md lists every dead card, removable or held with its reason, and the counts per milestone
- #6 No queue file, spec, code or migration changes; every commit that stages other cards names each in a Task: line
- #7 The compliance output and a separate GROUNDER.md are committed and the close check passes

## Implementation Plan
(none)

## Implementation Notes
2026-12-09 taken on the board at lane launch (lane mcrecords534, worktree /Users/brettpreston_macmini/Buildo-wt-mcrecords534, branch wf2/mcrecords534), RR-0240

Dated note 2026-12-09 (lane mcrecords534; ruling RR-1000, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5303, operator, verbatim: "1. y 2.y 3 y 4 y", answering "1. Close task-208 as dropped? It was joined into task-79 (RR-0942)."; sent to the lane as text by the orchestrator; prior text kept): item 1 replaces the Description line "task-208: not changed; it waits for the operator's word." task-208 is now in scope: it is set DROPPED with a dated note quoting RR-1000 item 1 verbatim and naming the join into task-79. Items 2 to 4 of RR-1000 are not this card's (the ten push-6 cards, task-277, the Option 5 and Option 7 cards stay untouched).

Dated note 2026-12-09 (lane mcrecords534; orchestrator text sent to the lane; prior text kept): (1) S3's task-138 note is withdrawn: task-138 is an Option 7 card that RR-1000 item 4 merges with tasks 137 and 139 (MORNING-DECISIONS.md:5305, operator, verbatim: "1. y 2.y 3 y 4 y"), so it is left untouched and its note goes to the Option 7 planner as text from the orchestrator. (2) S4 and the task-115 note are written directly in the milestone files, allowed by RR-1008 (MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones") under the conditions of grounder Sonnet-Rule-MS1209 (~/Buildo-scratch/lanes-20261209/mcrecords534/route-ms1209.txt.last): one dated note per file, under Description or Problems only, prior text kept, no new heading, front matter and objectives sections untouched, in a work commit.

## References
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md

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
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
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
(no milestone file for "none" under backlog/milestones)

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

(no linked documents)

## Decisions naming this task
- (none)

## Prior reviews and lane reports
### task-534 (this task)
- (none)

## Dependencies
- (none)
