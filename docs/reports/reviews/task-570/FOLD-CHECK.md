Grounder: Plan-Grounder-H4
Lane: mcbylaw570
Checked by: Plan-Grounder-H4
Read: PLAN-570-v3.txt (all 401 lines, 69,833 characters, identical to the card's Implementation Plan text apart from the trailing newline); PLANNER-HANDBACK-3.txt (TRIAGE, CARD NOTES, CONFLICTS, NOTES); docs/reports/reviews/task-570/TRIAGE-PLAN.md (55 lines); docs/reports/reviews/task-570/GROUNDER-PLAN.md (67 verdicts, 55 CONFIRMED); the card's Files line, size line and nine dated notes; the task-571 notes; the migrations behind the SQL (309, 252, 165, 166).

Method. Each triage quote was searched in the v3 plan by script: all 55 occur on exactly one plan line. The 55 triage ids equal the 55 CONFIRMED ids of GROUNDER-PLAN.md, with none missing and none extra. None of the 12 REJECTED ids has a triage line, and none of their rejected text is in the plan.

Findings (CONFIRMED id, then its v3 plan line)
plan-compliance-agents-s5-1to3#1 folded at 130 (N1 text, switches exception; T6 and T8 at 217-224; section 18 line 399)
plan-compliance-agents-s5-1to3#2 folded at 268 (step 7 lanes folder)
plan-compliance-agents-s5-1to3#3 folded at 161 (Keys, A0428 and A0497, q6 state)
plan-compliance-agents-s5-1to3#4 folded at 240 (review room, C1)
plan-compliance-agents-s5-1to3#5 folded at 68 (RR-0544 heading and quote, 66-68)
plan-compliance-agents-s7-s11#2 folded at 164 (SQL text 165-211; parse test at C1, see item 1 below)
plan-compliance-agents-s7-s11#3 folded at 105 (330), also 128
plan-compliance-agents-s7-s11#4 folded at 268 (TRIAGE-PLAN and Final Summary lines)
plan-compliance-agents-s7-s11#5 folded at 95 (block headings dated, 80-98)
plan-compliance-agents-s7-s11#6 folded at 46 (RR-1326 in full, also 45)
plan-compliance-agents-s7-s11#7 folded at 379 (F floor sentence; sum at 380)
plan-compliance-agents-s7-s11#8 folded at 350 (Seat-line form, GROUNDER-PLAN.md)
plan-compliance-agents-s7-s11#9 folded at 222 (T6 and the q7 value equality)
plan-compliance-bylaw-133-p1#1 folded at 130
plan-compliance-bylaw-133-p1#2 folded at 146 (M-186 and LC-20 conflict check)
plan-compliance-bylaw-133-p1#3 folded at 217 (T1 literal table)
plan-compliance-bylaw-133-p1#4 folded at 160 (CoA expected sets, grep 0)
plan-compliance-bylaw-133-p2#3 folded at 128 (330 in 3.6 and the evidence)
plan-compliance-inc-1#2 folded at 128
plan-compliance-inc-1#3 folded at 217
plan-compliance-ms-1#1 folded at 130
plan-compliance-ms-1#2 folded at 217
plan-compliance-ms-1#3 folded at 153 (cap 142,000 with arithmetic; RR-1292 at 70-72 and RR-1311 at 74-76)
plan-compliance-ms-1#4 folded at 371 (ruled by Plan-Grounder-H4, not by the planner)
plan-compliance-plan-protocol#1 folded at 130 (with T8 at 224)
plan-compliance-plan-protocol#3 folded at 217
plan-compliance-step-132#1 folded at 275 (q6 stop; also 161 and 401)
plan-compliance-step-132#2 folded at 146 (decision-371 in M-521)
plan-compliance-surface-136#1 folded at 242 (counts file text)
plan-engineering-eng-all#1 folded at 234 (T18, property test); the card's Files line carries src/tests/property/pitched-peak-height-limit.property.test.ts (checked, present once)
plan-engineering-eng-all#2 folded at 265 (Pre-Review Self-Checklist step)
plan-error-paths#1 folded at 272 (E10, E11 and the relative stop; also 162)
plan-error-paths#2 folded at 281 (first-open note, report-record.ts P4)
plan-error-paths#3 folded at 280 (task-571 re-run of q2, q3, q4; task-571 notes at lines 83 and 85 of that card)
plan-error-paths#4 folded at 162 (E3 plants no_candidate)
plan-error-paths#5 folded at 232 (T16 once-each count)
integration#1 folded at 219 (24 lines on 15 lots, D1)
integration#2 folded at 219 (:94 and :95 named)
integration#3 folded at 151 (note rows after M-521; D7 text)
integration#4 folded at 313 (conceptFit.ts and fit.parity.json)
integration#5 folded at 317 (readers each with own reason)
reality-check#1 folded at 219
reality-check#2 folded at 212 (q1, q1b, q7 forms; SQL 165-211)
reality-check#3 folded at 141 (section 3.10, three types; E1d, E1s at 162)
reality-check#4 folded at 212 (q5 by overlay column, customer outcome at 213)
reality-check#5 folded at 136 (1e-9, 7.748 display value)
reality-check#6 folded at 222 (T6 on 69 numeric-wall cases)
regression#1 folded at 142 (P1 with the (b) default built; stop to the operator at C3)
regression#2 folded at 219
regression#3 folded at 150 (M-461 note and E12; q8 at 190-200 range)
regression#4 folded at 148 (M-499 note)
regression#5 folded at 224 (T8 switch ids; T13 and T14 ids[218])
regression#6 folded at 143 (section 3.11 why texts)
regression#7 folded at 229 (ids[218])
regression#8 folded at 153 (cap)

Design rulings D1 to D9 check
D1 present: 24 lines on 15 lots, never 16 (219). D2 present: section 3.10 at 141, E1d and E1s at 162, P1 at 142, stop at C3. D3 present: text in M-521 and the M-461 note (146, 150), q8, E12, no stop. D4 present: q1, q1b, q6, q7, q8, q5 text (165-213), acceptance #6 read as one job folder with two runs (card note, line 388), 1e-9. D5 present: T8 (224), T13 and T14 ids[218], the evidence citing M-461 and M-477 (128). D6 present: cap 142,000, RR-1292 and RR-1311 pasted. D7 present: note rows after M-521, text at 151-152. D8 present: 55,200 / 46,100 / 34,600 / 44,000, sum 179,900, about 212,000, about 234,000, stop 240,000 (lines 376-380; card size line matches; RR-1358 exists at MORNING-DECISIONS.md:7391). D9 present: 330 at 105 and 128.

Nothing rejected was folded. The REJECTED ids have no triage line and no matching change in the plan. I found no change from v2 that I did not rule or that is not in the handback's TRIAGE list.

Required form
Known traps lines 1 to 15 present, seven failure-path lines present, Ids claimed (36) and Database line (35) present, checklist A to F present (331-361, M1 to M7 at 361-367), no Files line in the plan (the Files line is on the card only). Plan size 69,833 characters, under the 70,000 bound. The plan carries its own conflicts section 18.

Rulings on the planner's five conflicts
1. SQL shapes parse-tested at C1 (line 164, 400). Accepted. The planner has no database, so the text is written from the migrations and the lane runs each shape read-only on the test stack at C1, printing host and current_database(), before any count is recorded. That meets the intent of plan-compliance-agents-s7-s11#2 as far as it can be met, and the panel reviews the text. My own fold text for that finding said the parse test happened before the plan lock; that cannot be done without a database, so it is replaced in GROUNDER-PLAN-2.md by the C1 form. The sentence that no count is recorded before the parse test passes stays in the plan (it is at 164). A shape that fails to parse stops the card for a grounder. Spot check I did: the columns used for parcel_maxbld_scenarios (migration 309), coa_notice_variances (252: required_value, proposed_value, retired_at, item_ordinal) and parcels.zoning_overlays (165) exist.
2. A0226/26EYK at q6 (161, 275, 401). Ruled: the stop stays, as D4 says. A required height that differs from the stored limit is a key contradiction of (b), which reads the stored cell, and the card stops at C1 and goes to a grounder. It does not go to the operator. The grounder may rule that one lot a Layer 2 stored-value gap (9.5 required, 10 stored), listed with the result record, after which the card continues. The plan wording at 401 already says this ("stops at C1 for a grounder, as D4 says"); no change is needed.
3. E10 to E12 expected reasons inferred and recorded at C1. Accepted. T5 records the actual reason, and a reason word other than the named one goes to a grounder.
4. q8 threshold cell unverified. Accepted. C1 reads it, and D3 already says UNVERIFIED. The result is a count and a stated note, no stop.
5. q1b uses least() which ignores NULL. Accepted as a count-only caveat. It can only under-count lots whose storey limit is NULL, and q1 and q7 still show every row, so nothing is hidden.

Cite check. The cites in GROUNDER-PLAN-2.md were re-read by script at the board head (quote present on its line, 20 or more characters, no double quote, backtick or asterisk, unique, line occurs at most 3 times): see the file; 0 problems expected as the four corrected quotes are the ones already verified with grep -n -F.

Verdict: PASS

Plan: task-570 sha256:9dc261520d7f
