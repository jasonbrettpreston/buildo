# Fold check: task-495 plan review, round 1
Checked by: Alder-Check-M5
Lane: mcengine495

Card file: backlog/tasks/task-495 - McEngine-card-B-... (852 lines at fad8576a5). This was a read-only check.

1. PASS. TRIAGE-PLAN.md has 59 folded lines (lines 1-59), one per CONFIRMED id, plus 4 ruling lines (60-63). I read each quoted phrase against the card text and all 59 appear word for word.
- TRIAGE-PLAN.md line 39 now reads folded:"exact storeys. 18 lines on 10 lots". The card has that at line 494: "Tolerance 0.001 m and 0.001 m², exact storeys. 18 lines on 10 lots:".
- The card text above line 806 is unchanged since 47b91694b. The diff to fad8576a5 touches only the header (updated_date and the references list) and the round block after line 805. So every card line number below is unchanged.

2. PASS. Each change the CONFIRMED verdicts required is now stated in the plan, in place, with no older text contradicting it.
- Old row name: attic_counted_fit_m2 appears only at lines 284 and 794, both saying it was renamed floor_above_walls_fit_m2.
- Size stop: 160,000 appears only at line 664, as "removed". The Description (lines 89-93) and section 10 (lines 661-664) both give the 210,000 ceiling and three parts. No second size ruling is left.
- Storeys-above-max word: line 308 and line 347 make it an asserted bound with count 0. The ridge-b lots are counted under fitted_ridge_runs_other_way (lines 307, 346, 532). Line 538 uses the word only as a planted refusal test.
- Option 5 audit text: "expected until card B" survives only at line 155 (the head fact as card A left it) and at line 363, quoted as the text being replaced. Lines 59, 363, 385 and 600 re-point it to the later Option 5 pitched card with the 25 count pinned.
- The 40 seconds: lines 480 and 482 say "count bound only... measures no time". The other "measured" hits are the work-guard constant or the size estimate.
- Work-guard test file: it is on the Files line (line 32), in the §7 re-pin table (line 565), in §6 (line 481) and in the Known traps (lines 747-748).

3. PASS.
- scripts/seeds/bylaw/layer3-catalogue.json:
  - Lines 136-147 are refuse_reasons, drop_reasons, flag_words and audit_counts. Line 144 is addon_fitted_storeys_above_max, expected, with the "expected until card B (MB-116)" text.
  - Line 221 is the fitted_family comment.
  - Line 231 is the gfa_max_m2 row, and it contains the best_of(gfa_flat_m2; gfa_pitched_a_m2; gfa_pitched_b_m2; ceiling...) revision the plan cites.
  - Lines 239 (half_span_a_m) to 256 (roof_assembly_depth_b_m) match the plan's cites.
- increment5-work-guard.logic.test.ts:
  - Line 17 reads `W3 = { runs: 5, rows_times_runs: 1_870, measured: 1_695 }`, with the comment "339 stored rows (A0175, six types) x 5 runs after MB-115".
  - Lines 8-10 are the header "339 x 5 = 1,695; 1,695 x 1.10 = 1,864.5, rounded up".
  - The test title the plan cites at line 155 I did not open.
- docs/specs/00-architecture/137_mcqueue.md:209 is the §7.1 size rule. My shell output cut off before the "80,000 characters... two parts at most... a size ruling is made once per card" wording, so I did not see it directly; the grounder quotes that wording.
- RR-0740, RR-0741 and RR-0746 text in MORNING-DECISIONS.md matches the card's verbatim quotes.

4. PASS.
- The four CONFLICT ids (bylaw-133-p1#7, ms-1#2, plan-protocol#3, step-132#5) carry ruling:RR-0746 in TRIAGE-PLAN.md lines 60-63.
- MORNING-DECISIONS.md:3869 reads "1 yes 2. reco approved". Line 3871 rules item 2: the recommendation is approved, the pairing stays a check in the tests on task-495, stored later when the houseplex pages are built.
- The plan claims only that: lines 326, 463, 703 and 766-769 give the pairing as test constants in R5, stored later via task-132, and no roof_select block is added. Line 802 records the fold. Description lines 103-105 and the note at line 808 (which I read earlier) match. No line still calls the question open. Q3 is marked RULED at line 766.
- Decision record decision-343 exists and quotes him exactly: "1 yes 2. reco approved". It cites MORNING-DECISIONS.md:3869.
- Still open for the operator (Description line 107): Q1, Q4 and Q7 to Q10 (section 17, lines 764 and 770-776). Each has a stated default, and the section 17 heading (line 762) says "a no stops the lane". Q2, Q3, Q5 and Q6 are ruled.

5. PASS, with notes.
- None of the 44 REJECTED findings was folded. Spot checks:
  - No upper-storey-setback member was added (p1#2).
  - No pitched units row was added (p3#7).
  - No flag or property test was added (eng-all#2, #4).
  - No page wording was added (ux#1-5).
  - No building-types.json edit was made (ms-1#3).
  - No Option 5 guard fix was taken. Lines 697-701 keep it for the later Option 5 card.
- Note 1: line 774 (Q8) says "A line is added to task-77 to read footprint_fit_pitched_m2 when the headline word is pitched". The grounder rejected adding a task-77 delivery (plan-protocol#7) and confirmed only the reader-list line (surface-136#4). The Q8 line goes slightly past that. It is a plan recommendation, not a file change on this card.
- Note 2: the P6a audit-counter test (lines 527-529) is the plan's own safeguard for an UNVERIFIED item (lines 356-358, 780). The grounder did not ask for it. It adds a test, not scope.

6. The size section (lines 659-686 and 89-93) states a ceiling of 210,000 characters of review diff, reviewed in three parts of at most 80,000 each. The lane stops and reports if over 210,000. It cites RR-0740 item 1 as the one size ruling per card, with 137_mcqueue.md:209. RR-0740's words, "1. raise the size", give no number. The 210,000 figure and the three-part split are the planner's own, derived from the 181,600 estimate plus the +5 to +11% calibration from card A. Reported, not failed. The operator has not approved the number itself.

7. PASS.
- Files line (line 32): 138 plain comma-separated paths, with no globs, brackets or parentheses. 105 are src/tests/fixtures paths, which is the 104 goldens plus fitted-pitched.json.
- It covers every file the plan changes: catalogue, switchboard, labels, specs 78, 69a and 133, the new test, the fixture, the family test, the work guard and the re-pinned tests, preregs and panels, the generated outputs, and round-89.
- The Known traps line is at line 132 ("Known traps: Spec 137 §7.6 sha256:dd765dcdab10"). The block is at lines 745-760.

8. PASS, with one note. The round block at card lines 809-845 agrees with TRIAGE-PLAN.md for the ids it lists.
- The header "59 folded, 0 task, 4 ruling, 0 wontfix, 0 pile" matches TRIAGE-PLAN.md (59 folded lines, 4 ruling lines).
- The block lists 34 ids, all HIGH or MED. regression#1 is HIGH and every severity matches the grounder file.
- The three listed ruling lines (ms-1#2, plan-protocol#3, step-132#5) read "ruling RR-0746", matching TRIAGE-PLAN.md lines 61-63.
- The block omits plan-compliance-bylaw-133-p1#7, a MED CONFLICT that TRIAGE-PLAN.md line 60 has as ruling:RR-0746. The header still counts 4 rulings. This is not a content disagreement: the full outcomes are in TRIAGE-PLAN.md and the omission falls under the coordinator's description of the tool's design, so I do not fail on it. If the tool is meant to list every MED outcome, this missing line is a defect in the tool's block.
- The block carries the five References: GROUNDER-PLAN.md, TRIAGE-PLAN.md and the three seat files.

- Re-read at board commit fad8576a5: the end of the card (lines 806-852), the references header and TRIAGE-PLAN.md line 39. Plan sections 1 to 7 are unchanged from 47b91694b (the diff touches only the header and the round block).
Verdict: PASS

Plan: task-495 sha256:e8d797a168ac
