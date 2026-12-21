Checked by: Sonnet-Grounder-Plan-556
Verdict: PASS
Board head read: 254c8c39433efc5a4dd66d729deee26b63ac35a2
Checked:
1. The card's plan hash read with planHash from the card on disk is 5f63a041167d. The diff of the card from d35ca86d0 to this head holds only the four corrections, the Description line, criterion 25, the updated date and the inc-6c#4 outcome line in TRIAGE-PLAN.md; nothing else moved. The scratch copy PLAN-556-v5.txt has every one of its lines on the card.
2. Correction 1 (RR-1039) is in: plan section 1 carries the third clause (4 or more picks the 3-storey version for now, named a loader ruling); section 3.8 table rows 3.5 and 4 read 3 and 4; the paragraph after the table says the base pictures follow RR-1039 and Expand Envelope shows 4; section 14 Q2 names the ruling and what a no changes. Description and criterion 9 stay true because Expand Envelope still shows 4.
3. Correction 2 is in: section 12 row A4 reads Q1 to Q5 and the open point in section 14.
4. Correction 3 is in: the Description line and criterion 25 both carry the fallback that the 429 line stays a page part only if surface-validate refuses the state at C1, matching plan 3.7 c.
5. Correction 4 is in: section 9 says R+25 is not built here (RR-1222 item 4), names 6c.7 as deliverer in its doc-9 row with that card DROPPED at head, and adds no owed row; the triage outcome line for inc-6c#4 quotes that sentence and it is present in the plan text.
6. The round block on the card and TRIAGE-PLAN.md still agree: 54 folded, 38 block lines of CRITICAL, HIGH and MED, the 16 LOW and NIT lines recorded in TRIAGE-PLAN.md only, severities equal to my ruling.
7. Planner point 1 (order of refusals): the planner is right. Field guard, then rate limit, then the transaction (404, 409, field guard again, ratio check, INSERT); section 3.4 and criterion 18 say so, and FOOTPRINT_NOT_ALLOWED outranks FOOTPRINT_EXCEEDS_LOT. My earlier order was wrong and is corrected in GROUNDER-PLAN-2.md.
8. Planner point 2 (RR-1039 4 or more): the planner is right that the ruling speaks to 4; my claim that 4 is not ruled was wrong. Now carried by correction 1.
9. Planner point 3 (owed ad note): the plan is right and applies my fallback. Section 9 and criterion 16 put the ad_reno note on this card as a recorded close condition; task-216 is LATER with the dead label, no card carries MF-40, no open ad card exists. The planner note saying the fallback is unused is stale.
10. Planner point 4 (D4 label): the planner is right. Checklist D4 is the name scan; plan 12 keeps D4 and adds D4a and F1b.
11. Tail blocks pass in form (Known traps hash fada09fc2c1c equals the board hash with 14 traps, 7 failure cases, marked quotes found in source, one Ids claimed line, one Database line). Files line: 134 paths, plan 13 and Description agree, 124 tracked at head and 10 named new. Queue row MF-144 states nothing the plan does not, apart from the lens figures; its 335,000 byte estimate differs from the plan's 336,700 and is the queue row only.
Plan: task-556 sha256:5f63a041167d
