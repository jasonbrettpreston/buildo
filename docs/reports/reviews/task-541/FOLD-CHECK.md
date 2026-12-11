Checked by: Sonnet-Grounder-541-Plan
Board head read: 3ab9f3fbd9762a5df0dd2e832b4440438d66bbf2. Only the card file changed since 27aa7059b, so every cite of my ruling file is still true.

Count note: my first report's summary said 26 CONFIRMED and 12 REJECTED; the file is authoritative, with 29 CONFIRMED, 3 CONFLICT and 9 REJECTED.

Card text, Files line and header:
- Files line: PASS. It holds the 11 old paths plus scripts/analysis/backlog-fold.mjs and src/tests/backlog/backlog-fold.logic.test.ts.
- AC#2: PASS, word for word as ruled (6a7d848e8, the 640bc546a note, contents only).
- AC#3: PASS. The appended sentences are as ruled; the old "A red-then-green test exists." is kept before them, which is harmless repetition.
- AC#6: PASS, word for word.
- Header "Ids claimed: none": PASS. It is at column 0 (card line 143), and it is the only column-0 line that begins "Ids claimed:".

Per id (found in the plan on the card):
- plan-error-paths#1 PASS: the scan sentence is in 3.4, test IC2 is in section 4, and the header is replaced.
- plan-error-paths#2 PASS: the 3.1 sentence, test R5 and test PR1b are present.
- plan-error-paths#3 PASS: the 3.3 marked-forms replacement, the angle-bracket skip and test Q4 are present.
- plan-error-paths#4 PASS: the 3.5 trigger, the Table bullet and the 7.6 note are replaced, and DB2 is present.
- plan-error-paths#7 PASS: the 3.3 sentence is present and the minimum length is piled in section 9.
- integration#1 PASS: the section 8 example is replaced by mig-345 and mig-346.
- integration#2 PASS: R3 (1).
- integration#3 PASS: R3 (4).
- integration#4 PASS: the "ids: " prefix, the skip in "The scheduled fold", FW1, and the section 2 line are present.
- integration#5 PASS: 3.7 is replaced.
- integration#6 PASS: section 6 is replaced.
- integration#7 PASS: B0 item 4.
- integration#8 PASS: section 2.
- integration#9 PASS: section 2.
- reality-check#1 PASS: the section 10 line.
- reality-check#2 PASS: the R3 comment sentence and the stated limit.
- reality-check#3 PASS: the readers rule R1 is placed whole in 3.1, and test R6 is present.
- reality-check#4 PASS: "no first-five cut and no cap".
- reality-check#5 PASS: the stated limit.
- reality-check#6 PASS: :746, :807, :1038 and the header line.
- reality-check#7 PASS: R4 in 3.3 and the 7.6 note, test Q5, and the RR-1091 ellipsis removed.
- reality-check#8 PASS: the Table form in 3.5 and the 7.6 note, plus the DB1 additions.
- reality-check#9 PASS: the sentence in 3.2 and the 7.6 note, and the renamed case.
- reality-check#10 PASS: the section 8 notice.
- regression#1 PASS: points (1) to (4) in 3.4, (5) under ID1, (6) in section 8, and the AC#6 card text.
- regression#2 PASS.
- regression#3 PASS.
- regression#4 PASS: R7 in 3.1 and 3.3, and the :925-932 re-pin with two assertions.
- regression#5 PASS: the 3.1 sentence and test R7.
- regression#6 PASS.
- regression#7 PASS: 3.6, and PB2 covers the no-file case.
- regression#8 PASS: the 3.4 sentence and ID3.
- CONFLICT ids integration#1, reality-check#5 and reality-check#10 are folded as ruled: R3 and the stated limit, with no basename rule and no halt.

Departures in (c) of PLAN-541-v2-rest.txt, judged:
- 1 (R1 placed whole after the five groups; the group 1 and refusal sentences adjusted): accepted.
- 1, kept v1 text (the "reads as text" importer sentence and group 4's literal-name sentence): accepted. R1 narrows them and the ruling did not name them. One consistency note for the lane, not a miss: R1 governs.
- 2 to 6 (placement choices): accepted.
- 3 and 4 (section 8 second sentence, the 7.1 note wording, planner decision 2, the case-list parenthesis): accepted. They are consequences of R3 and the AC#6 wording.
- 5 (the separate AC#3 line removed from section 10): accepted.
- 7 (provenance line; the section 9 piled-quote line, which comes from the plan-error-paths#7 pile; a note on backlog-fold.mjs in the "Reused" heading): accepted. These are consequences, and no new rule.
- 8 (trap lines 4, 7 and 10 updated): accepted.
- 9 and 10 (size table and section 10 map not extended): accepted. The ruling asked for neither.

REJECTED ids (plan-error-paths#5, plan-error-paths#6, integration#10, regression#9 to regression#14): none was folded. No migration-exclusion rule, no "applies" requirement, no trimming of the dated notes. Nothing new was added that I did not rule.

One drafting note for the lane, not a miss: the 3.4 line "Every ids refusal line of planGateAt begins ids: ." sits beside refusal texts written as "<id>: ...". The lane must put the literal prefix "ids: " in front of every such line, so that the FW1 skip works.

Verdict: PASS
Plan: task-541 sha256:69790b6da9c2
