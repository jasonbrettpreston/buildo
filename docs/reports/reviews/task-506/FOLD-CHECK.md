# Fold check: task-506 plan review, round 1
Checked by: Cedar-Check-K3
Verdict: PASS

Read at board head 51b5d3333 (Read tool and plain grep only): the card (Description, Acceptance, Files line, PLAN-506-v2 sections 0 to 15, Known traps, UNVERIFIED, the review block, the notes), GROUNDER-PLAN.md, TRIAGE-PLAN.md, decision-345 (RR-0762), the task-500 FOLD-CHECK.md model. For check 8 I also grepped neighbours.ts:36-50 (variance columns) and report-page-capture.ts (golden paths).

Count checked: 62 of 62. GROUNDER-PLAN.md holds 57 CONFIRMED and 5 CONFLICT lines, and I counted them by id (inc-1 3+1, ms-1 2+2, plan-protocol 3+1, step-132 1+1, surface-136 5, eng 6, ep 4, ux 2, integration 11, reality-check 8, regression 12). TRIAGE-PLAN.md holds 62 outcome lines: 57 folded and 5 ruling:RR-0762. No id is missing or doubled. The card's block "57 folded, 0 task, 5 ruling, 0 wontfix, 0 pile" matches.

Checks 1 to 4 per id:
- Every one of the 57 folded quotes is in the card text, verbatim. The lines are 138, 260, 383 (twice), 278 (five times), 475 (twice), 540, 590, 352, 478, 353, 414, 445, 331, 338, 389, 411, 409, 417, 277, 253, 356, 464, 354, 421, 603, 385, 169, 172, 484, 358, 468, 279, 536, 600, 663, 275, 252, 568, 312, 313, 320, 436, 426, 432, 483, 477, 328, 319, 339 and 280.
- The text around each quote does what the verdict asks, not just mentions it:
  - ms-1#2, step-132#3, surface-136#3, ep#5 and ux#1 (role pair): the dash fallback is gone, the fallback is the NYA value part, and the pair is pinned in T8 (lines 278, 327). reality-check#9 moves the item out of UNVERIFIED (line 663).
  - inc-1#3 and ux#4 ({since}): the slot is in all three templates (260-266), filled only when the date is not 0 (253, 429), and T6 pins both sentences (266, 314).
  - ms-1#4, plan-protocol#4 and surface-136#5 (landing): one named sample (3 approved, 1 refused, 400 m), nbr_read true on all eight options, every repeat of the old sentence replaced, the capture's three throws named, and the byte compare and web-landing run (475-478).
  - inc-1#2, reality-check#1 and regression#13 (re-point): section 0 re-points the cites to PLAN-500-v3 and section 14 maps each v3 section 12 line. The only "PLAN-500-v2" left in the card is the re-point sentence itself and its block line. No "round-239" is left.
  - regression#1, #2 and #3 (the three red pins): each is a once-only re-pin with a dated comment and the prior pin kept (312, 313, 320). The new REACH_SQL and NEIGHBOURS_SQL matchers sit before :128, with seven keyed rows. report-most-space.logic.test.ts is on the Files line.
  - ep#1 and ep#2: the 1/cos(lat) widening, and T10 rows at exactly 400.000 m and due east and west (300-302). The statement-timeout form is used, and a timeout goes to logError and NYA (417-418, 306).
  - eng#3: step 0 holds nine PASS/FAIL items, before the station suite (445).
  - surface-136#2: section 12 item 8 has canaries a to f, each executable, with owners named.
  - integration#1 to #6, #8 to #12: each is a kept-green, ordering, board-commit or Files-line step. The Files-line additions for the field inventory are conditional dated notes, which is what the verdict asks.
  - regression#5, #6, #7, #8, #9, #10, #11 and #14: each is stated as asked (lines 436, 426, 432, 483, 477, 328, 319, 280).
  - plan-protocol#7: the successor card is created with LANE-REPORT, McFrontend, priority high and an ordinal after task-506 (540).
  - reality-check#4: the sentence is in section 8 (536).
- "Same change as" ids are each carried by their partner's folded change: ms-1#2 with step-132#3, surface-136#3, ep#5, ux#1 and reality-check#9. ms-1#4 goes with plan-protocol#4 and surface-136#5. inc-1#3 goes with ux#4. integration#2 goes with regression#7. inc-1#6 goes with plan-protocol#2. reality-check#1 goes with inc-1#2 and regression#13.
- Check 4, the five ruling:RR-0762 ids (inc-1#1, ms-1#1, plan-protocol#1, step-132#4, ms-1#6). The operator's words are "D1 yes, D2 yes", and decision-345 names task-506 for both.
  - The first four are D1 (three review parts, the card's one size ruling). All four carry the ruled answer: Description line 30, size at 70, rulings at 51 and 206, and section 8 (536-540). C0 to C2 are built on this card.
  - ms-1#6 is D2 (Not yet available on Options 4 to 8). It is carried at Description lines 36 and 75, Acceptance 3, section 3 (257), T8 (329) and trap 13.
  - All five are questions the operator's ruling settles.
- Check 5: there are no task:, wontfix: or pile: outcomes, so nothing to test on severity or on a named card.

Whole-card checks:
- Check 6, no rejected verdict changed scope. The card holds no cache for the admin read (ep#7), no unplaced-row count (ep#3), no rewording of the ruled sentences (ux#3) and no toggle (surface-136#1). Variances stay in the read (inc-1#5). Not in scope is unchanged, and so is the Description's Options 1 to 5 and 7.
- Check 7, the Files line covers every file the plan says it edits. None is missing. The checked files are:
  - the six lib files, RP, PT, the seed, decl, presentation and the four reference docs;
  - ledger, registry, Spec 55, the system map and the landing sample;
  - the two golden folders (src/tests/fixtures/report-page/ holds the page goldens and props; src/tests/fixtures/surfaces/report/ holds the report goldens);
  - factories, prereg, panel and card;
  - every test the plan edits, including report-most-space, report-compute-phases and report-neighbours.property.
  - The field inventory, rulings, catalogue-fields, rule-map and rule-lists files are conditional by dated note, as the plan says. .cursor/MCFRONTEND-QUEUE.md is written by the orchestrator in a board commit and is rightly off the lane's Files line.
- Check 8, the dated note of the grounder's re-read does not contradict the plan text. It leaves two gaps for the lane, and I would not call either a failure.
  - Its (b) says the UNVERIFIED line on the timeout client is settled: the read takes its own client in the report-record.ts:174-175 form. Plan line 666 still words that item as "re-read at C1, if not ... takes a client from the pool". That reads the same way, but the line was not rewritten as settled.
  - The plan's matcher lists for the :128 pool, T9 and the phases pool (:81 throws on an unexpected query) name only REACH_SQL and NEIGHBOURS_SQL. The note adds that the fake pools also need BEGIN and set_config matchers. T6's sequence pin does name "the timeout statements" (line 312).
  - Its (c), the admin preview gap, is left to the lane at commit 1. Plan line 434 does not say how the preview read is bounded. The two do not conflict.
- The review block's 34 id lines match the HIGH and MED confirmed and conflict verdicts. They are 30 folded and 4 ruling. ms-1#4 and ms-1#6 are LOW under the grounder, so they are correctly absent. Severities and the 20-character quotes agree with the verdict file.

Defects: none.

Plan: task-506 sha256:8c9b45681140
