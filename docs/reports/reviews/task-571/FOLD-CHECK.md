Grounder: Plan-Grounder-T2
Lane: mcdata571
Checked by: Plan-Grounder-T2
Read: the card as it stands (Description, Files line, 14 acceptance lines, Implementation Plan v2 with the round line, the dated notes), PLAN-571-v2 (cited P:n), the v1 plan, the planner's hand-back (CARD NOTES, OPERATOR, NOTES), the triage file (58 lines), decision RR-1368, and the task-205 and task-544 cards. All at board HEAD cf50014c6. No database was touched.

1. The card's plan text is the same as the scratch PLAN-571-v2 apart from leading whitespace (diffed). The plan is about 49,600 bytes, under 70,000. The Size line (P:38) and A1 (P:354) carry the folded parts and the 45,000 to 50,000 expected figure (D7). Header and body keep the ids claimed line (P:37), the 15: trap (P:26), A1 to F1 (P:354-372), S1 to S6 (P:375-380), M1 to M8 (P:383-390) and the READER CHECK (P:397-411).
2. The card's round line reads "58 folded, 0 task, 0 ruling, 0 wontfix, 0 pile". The card shows 44 outcome lines because the tool lists only the HIGH and MED ids. The 14 LOW and NIT ids are in the triage file. They are plan-error-paths#3 and #5, integration#11 and #13 to #17, reality-check#3, #9, #11 and #12, and regression#7 and #8. That is 44 + 14 = 58. Nothing is missing.
3. The triage quote of every one of the 58 sits on exactly one plan line, no quote is used twice, and each line carries the fold I asked for. The fold is not a heading and not weaker, and where a fold spanned several plan sentences the other sentences are present too. Checked pairs and groups:
 - F2: plan-compliance-inc-1#1 and ms-1#2, P:296.
 - Class R: inc-1#2, ms-1#3 and plan-protocol#1, P:283. D holds three items plus permitted, and R is listed, not failed (built default), PENDING the operator.
 - Hidden fields: inc-1#3, ms-1#1 and plan-protocol#3, P:277, with the sha, count and option-section-map conditions all in the one line.
 - No seat save: inc-1#4, P:85, plus P:141 and P:246.
 - M2 two parts: inc-1#5, ms-1#4 and plan-protocol#5, P:313, with the owner card id at P:316 (plan-protocol#4).
 - Pushed guard: ms-1#5, P:145.
 - By-label count: ms-1#6 and plan-protocol#6, P:290.
 - F1: plan-protocol#2, P:295. It now holds all three sha columns, the settings stamp and layer2_table_version (also integration#5, P:289 and P:104).
 - c2 resume, c4 and d1 lock order, hooks tree, VACUUM: error-paths#1, #2, #3 and #5, at P:262, P:109, P:71 and P:99.
 - Load set and inputs guard: integration#1 and #7, P:146-149, with TREE_SHAS, KEYS_END, TREE_TV and LOT_EV recomputed and migrations listed, refusing only for the table or the 37 settings.
 - Renovation figures and permitted: integration#2 and reality-check#1, P:280, with d03 at P:158 and the F3 correction at P:307.
 - Disk floors: integration#3 and regression#1, P:133 and P:97, with d21, d22 and failure point 9 at P:342.
 - Driver suite lock: integration#4, P:202.
 - Orchestrator-only pf on dev: integration#6 and regression#5, P:77, plus dc-before inside c1 (P:92).
 - Dev port rule: integration#8, P:75, with d13 at P:171 and the p0 and rehearse assert at P:78.
 - Restore file: integration#9, P:116, with d09 at P:168 and P:111.
 - Option 5, 6 and 8 table: integration#10, P:304, with B empty at P:276.
 - C0b: integration#12, P:62.
 - F7 copy into keys: integration#13, P:80, with V1 against F7 at P:128 and the RUN.md line at P:246.
 - Cost menu count: integration#14, q18 at P:195, d1 at P:110, reader at P:409.
 - Records-only commits: integration#16, P:56 and P:65.
 - Neighbour notes: integration#17, P:322-325, with the dcgen parameters at P:115.
 - Exact 1,700: integration#15 and reality-check#3, P:308.
 - Reality-check folds: #2 (38 coa rows, P:43 and P:223), #4 (F5 and the 5-point listing, P:299-305), #5, #6 (the gate, P:89 and P:350), #7 (INPUTS_FP widened, P:130, plus the dev q5b store at P:190 and the dev END_FP c3 FAIL at P:107), #8, #9, #10 (P:293), #11 (P:235, P:254 and P:258) and #12 (P:51 and P:255).
 - Regression folds: #2 (pre-start list at P:94, the 20 s start, the lock refusal at P:95, and the markers and report marker at P:96), #3 (P:103-105), #4 (P:74, with d10 and d15 to d19 at P:169-174), #6 (P:91, with d23), #7 (mem at P:86 and P:94, the MIGS check at P:87, the MIGS_STATE record at P:132 and the restore-file check at P:92) and #8 (P:225).
 I give no replacement quotes: none is needed.
4. Design rulings:
 - G1: P:280-283 and P:296-304. D plus permitted, R listed not failed and pending the operator, and o5, o6 and o8 listed with owner cards.
 - G2: P:62.
 - G3: P:277.
 - G4: P:25, P:327 and the task-205 card note.
 - G5: P:316 and P:313.
 - G6: P:53, P:235-237 and P:258.
 - G7: asked now, built on the default, the GO waits (P:205, P:243 and the card note). One departure from my ruling: I said to put it before the rehearsal so a no costs no re-rehearsal, and the plan runs the rehearsal meanwhile and costs a re-rehearse on a no. I accept this, because the question is asked now and the GO waits. If the orchestrator wants no risk, it can hold the rehearsal start for his answer, with no plan change.
 - G8: P:196.
 - G9: P:85, P:141 and P:246.
 - G10: P:109 and P:271.
 - D1: P:77 and P:180-185. The orchestrator alone runs pf on dev, SELECT-only, read-only session, with the lock empty. The lane never reads dev. The c1 token (the first thing c1 checks, P:84) precedes any dev read in a lane block. RR-1368 is cited as an orchestrator decision under RR-1311, not as a ruling (P:3).
 - D2: P:133 and P:97.
 - D3: P:89, P:195 and P:350.
 - D4: P:146-150.
 - D5: P:200-202, with the rehearsal first, the station and push next, and the GO last. d1 releases the lock last (P:109, P:140).
 - D6: P:299-305. The card's 5-point sentence is kept verbatim beside F5.
 - D7: P:38 and P:354.
5. The rejected id (plan-error-paths#4) changed nothing: the poll loop and failure point 8 (P:341) are as in v1.
6. Nothing is cut, deferred or split. The golden recapture, P1, LAYER 2 GAP, sixplex and garden-suite H pairs each have an owner (P:327-331), and RR-1221 and RR-1238 are respected.
7. Acceptance walk (14):
 - #1 and #2: sections 3 and 5.3.
 - #3: c3 (P:103) with the 3.4 guards.
 - #4: F8.
 - #5: section 7, with F1 to F3, the H set from the signed table, and the 5-point listing as the card words it.
 - #6: P:85, P:140 and P:141.
 - #7: the 15: line and the checklist.
 - #8: two parts, with the card's own fallback naming task-559.
 - #9 to #13: the M lines.
 - #14: DC9 with the stored and label_height_m counts and the STALE ROW and LAYER 2 GAP classes.
 No acceptance line is settled for less.
8. The unfixed code-line cite check: the compute-input diff the plan states as empty is also empty from 0fe0227f4 to cf50014c6 over the seeds, scripts/lib, scripts/analysis/bylaw, the layer 2 input and the step glob. The local origin/wf1/mb-rulings is still f4e289c13, and cbc2d4c83 is still not on it. F3 and F5 hold at the card's head.
9. Notes written on the other cards say what the folds asked:
 - The task-205 note names the replacement, the recapture start fingerprint, the golden recapture owner and the houseplex_6 and o8 pairs.
 - The task-544 note names the bar during the SUITE.lock window.
 - The task-496 card note was not written. That is correct. The fold asked only for a section-9 line (integration#17), which is present at P:324 ("The task-496 card still reads RUNNING and needs closing by the orchestrator"). A running lane's card is not edited here, so no fold is unmet. The orchestrator's close of task-496 is the right place.
10. The three PENDING notes (class R, M2 reading, Roywood) are the operator's open points, each with a default built and what a no changes. No fold decided them.
Verdict: PASS
Plan: task-571 sha256:b0c534a8670c
