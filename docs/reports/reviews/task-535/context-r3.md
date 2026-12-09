# Review context for task-535 (no plan id) written 2026-12-09 by backlog-brief.mjs (round 3)

## Task
task-535 Report gaps table: every open field names an open card that owns it, or the ruling that holds it (tags only; RR-0997, RR-1000, RR-1001, RR-1005, RR-1007)
status: RUNNING · milestone: m-3 · assignee: @lane-mcreport535 · labels: LANE-REPORT, McFrontend

## Description
What it brings: the Report gaps table on the schema page will say, for every unfinished part of the approved report, which open card finishes it, or that no card does yet and which ruling explains why.

Today the table points to cards that will not finish the work:
- 20 rows point at a parked cost-capture card (task-214);
- 9 at finished cards (task-188 on 8, task-502 on 1);
- 10 at dead cards (task-187 on 8, task-216 and task-127 on 1 each);
- the merged-away cards are mentioned on 18 rows (task-78 on 12, task-137 on 4, task-289 on 2).

After this card:
- 94 of the 118 open parts name an open card;
- 24 say NO TASK and why: 2 held by your rulings (Option 8 cost, RR-0940; the laneway row, RR-0661 Q3) and 22 owed with no card yet (the five From the side pictures, RR-1005; the four size-sheet Confidence rows, RR-1001 item 3; the four Option 6 states; the eight Option 8 page parts; the footer Sources sentence, RR-1001 item 6);
- 12 cost parts on Options 1 to 3 are marked for removal by task-132 (RR-0997).

A new check makes sure no tag names a dead or finished card before its first bracket. Nothing on the page changes. It launches now and folds right after task-97, because every page golden pins the page table's fingerprint. The two generators on the list below are run only, never changed.
Files: backlog/tasks/task-535 - Report-gaps-table-every-open-field-names-an-open-card-that-owns-it-or-the-ruling-that-holds-it-tags-only-RR-0997-RR-1000-RR-1001-RR-1005-RR-1007.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-132-1.json, docs/reports/panels/MF-132.json, scripts/surfaces/_schema/report-page.json, scripts/analysis/report-schema.mjs, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/report-page-capture.ts, src/tests/fixtures/report-page/*.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/surfaces/report-page.logic.test.ts, src/tests/report-schema.logic.test.ts

## Acceptance criteria
- #1 Every waiting part and owed entry of report-page.json names, before its first bracket, only cards whose status is LATER, WAITS or RUNNING and that carry no dead label; any other, missing or unparseable status, or an absent card file, fails by card name, and TG3 checks exactly the pinned 10 ids.
- #2 The NO TASK gap rows are exactly the 24 pinned by section, brief and role (VIEW-S on o1 to o5, R+15.C on o1 to o4, the four Option 6 rows, the eight Option 8 page rows, the Option 8 cost row, footer G2 and lot F8), and the 12 retire rows are pinned the same way; TG3b asserts both.
- #3 The schema page count line reads "118 gaps, 94 with a task, 24 NO TASK, 12 task-132 retirements and 16 not a gap, over 146 rows."
- #4 Only task values change in report-page.json, plus the why text of the 22 listed lines; no part or owed entry is added or removed.
- #5 The 32 page goldens and the landing sample differ only in their report-page.json fingerprint line, written by report-page-capture.ts on the tree merged with task-97, and a second capture run is a no-op.
- #6 The card folds after task-97 and before task-132 launches, and changes no path on the lists of task-531, task-532 or task-534.

## Implementation Plan
PLAN-TAGS-v3.
Head read: wf2/board at f581c0439add1e18edbd730edee2dd0cf3de5aef ("docs(08_agents): plan grounder ruling for task-532 round 1: folds F1 to F15, all found on the card").
- Since the grounder's head (c1b6c0ff1), only card and review-evidence files have changed. The git diff of scripts, src and docs/specs from 92e6f691f to this head is empty.
- report-page.json is byte-identical. Its sha16 is still 1834eae84f553fe3, the value pinned in all 33 golden and landing-sample fingerprints.
- So every report-page.json line below was re-read and holds at this head. So do report-schema.logic.test.ts:303 and :311, and report-page.logic.test.ts:71-74 and :145-152.
- I changed nothing, ran no tests and no Python, opened no env file, and made no git state change. No hook refused anything.
- Card task-535, lane mcreport535, queue id MF-132 (claimed), ordinal 1007.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: applies, the E-GAP pin (report-schema.logic.test.ts:303) and its :311 expectation move in C1, the red commit with the dated note; C2 only turns them green. task-132, task-520 and task-485 each re-pin them again at their own folds (section 9).
2: applies, docs/reference/maxbld-report-v2-schema.md is written by scripts/analysis/report-schema.mjs; the 32 page goldens and the landing sample are written by scripts/surfaces/report-page-capture.ts. Both generators are run only, never changed (section 7).
3: applies, commit messages name rows in words ("the cost rows of Options 1 to 5"); the only ids are task ids and MF-132, as the prereg allows.
4: applies, no line of a file task-97 stages is cited. The 32 page goldens and web_landing.sample.json are named by file only and re-read after the task-97 fold (section 8).
5: not applicable, no page-table key, part or owed entry is added or removed: only task values and 22 why texts change, so no response fixture or landing-sample fill moves.
6: not applicable, no file is added under the chk3 component globs (mobile/src/components/**, src/components/report/**, mobile/src/constants/report*).
7: applies, grep finds tag strings pinned only in src/tests/report-schema.logic.test.ts (E-GAP :303, :311); TG1, TG2, TG4 and P1 in report-page.logic.test.ts hold unchanged (section 6).
8: not applicable, the card reads no data source at run time and sets no flag; TG3 reads card front matter inside the test only.
9: applies, report-page-capture.ts is the named writer of every golden and landing-sample member; every member except the report-page.json fingerprint line is carried over unchanged.
10: applies, the list of changed paths is written once, in the card Description.
11: applies, the panel record and any loop round record are written once, last; a second write takes the next number.
12: not applicable, nothing on any screen changes at any width: no part is added, removed, re-worded or restyled.
13: applies, every NO TASK bracket starts "owed:" or "held:" and names its ruling (RR-1005, RR-1001 items 2, 3 and 6, RR-0060, RR-0940, RR-0661 Q3) or says that no card carries it (section 4).
14: applies, task-345's carried OP-2 (size-sheet Confidence NO TASK, RR-0868) is superseded here by RR-1001 item 3, and the rows stay owed gaps (rows 8 and 8w).

#### 1. What this card does
- It rewrites the `task` tags of report-page.json, plus the why text of 22 listed lines.
- After it, every waiting part and owed entry names, before its first bracket, only open cards that own it. Otherwise it reads NO TASK with "owed:" or "held:" and the ruling.
- It regenerates the Report gaps table.
- It adds TG3, so no tag names a dead or finished card before its first bracket. Bracket ids are only checked for existence, by TG2.
- No part is added, removed or re-worded, and the page shows exactly what it shows today.

#### 2. Precedent and review record
- Precedent: task-345 (commit 4912fe9a4, MF-120) changed the same report-page.json, the same report-schema.mjs output and the same landing sample, under the same labels and the same form of the list of changed paths. The page table is a surface definition, not pipeline ingestion.
- Reviews: no review round ran on this card before round 1.
- Round 1 (grounder Sonnet-Rule-P535, ~/Buildo-scratch/lanes-20261209/plan-tags/GROUNDER-PLAN-r1.txt) rejected, with reasons:
- plan-compliance-agents-s7-s11#1: the three seats were provisioned at plan altitude in that round.
- plan-compliance-ms-1#4: B9.6, B9.8 and B9.10 are not cost parts and keep their own reason.
- plan-engineering-eng-all#2: report-schema.logic.test.ts:54 already runs the generator in check mode on every suite.
- plan-engineering-eng-all#3: the Green Light checklist belongs to the lane, not the plan.
- plan-engineering-eng-all#4: the plants are clone(table()) copies and no factory exists.
- plan-error-paths#5: the fold tool re-runs the writers on fingerprint-only members.
- regression#12: the reason text of the o3 retire tags is harmless.
- This v2 folds F1 to F10 of that ruling.

#### 3. The rule and the rulings, quoted
The rule:
- report-page.logic.test.ts:145-152, TG2: "every task a tag names has a card on the board". It checks only that a card file exists:
`missing = ids.filter((id) => !cards.some((f) => f.startsWith(`${id} - `)))`
- report-page.logic.test.ts:128-131, TG1: "every waiting part and every owed entry carries a task tag, and every owed entry a section".
- report-schema.logic.test.ts:303: `'117 gaps, 66 with a task, 51 NO TASK, 6 task-132 retirements and 23 not a gap, over 146 rows.'`
- scripts/analysis/report-schema.mjs:
- :537 `TAG_RE = /^(task-\d+(, task-\d+)*|NO TASK)( \(.+\))?$/`
- :580-581: "(retire:" makes a retirement; a tag starting "NO TASK (not a gap:" is not a gap; every other row is a gap.
- :671 prints the fixed label "task-132 retirements".
- Spec 126, 126_maxbld_surface_standard.md:1190: "Every waiting part and owed entry of report-page.json carries `task`: the card that owns the gap, or NO TASK, optionally with a bracket; NO TASK (not a gap: ...) keeps a row draft v3 does not draw. ... A card that closes a gap removes its tag in the same commit."
- task-345 card :53: "Each later card that closes a gap removes that gap's tag in the same commit."

Ruling table, pasted verbatim from ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:

| Ruling | Operator, verbatim | Ruled (record text) |
|---|---|---|
| RR-0060 (2026-11-15, :339) | "I think we hold on the laneway suite - but I think we still provides it as a scenario in the report" then "a" | "laneway suite shown as a scenario card (title, "Possible where your lot backs onto a public lane. Not checked against the by-law yet", low confidence, no numbers); the parcel_cost_menu laneway cost line moves into See details as an estimate; numbers when MB-57 lands. ... Laneway keying held (MB-57 / O-5)." |
| RR-0661 (2026-12-01) | "A1 yes A2 yes Q1 Not on this card 2. Yes approve it 3. Not available yet for now 4. Fixed 5. yes 6. No 7. Two, to match the mockA3 yes . All recommendations are approved for these" | Reading: "Q3 Backs onto a laneway shows Not yet available for now" |
| RR-0940 (2026-12-08) | "This is important to change - for all teh cost related tasks - they should have a lane label, dependencies and a label showing cost related. These should be optimized as well. We should inlcude option 7 as well because the increment creating it is complete. Option 8 should wait. List all the cost cards that now include Option 7 below - what they accomplish and show the approach is standardized and they are all optimized" | "every cost-related card gets a lane label, dependencies and a cost label; the cards are optimized; Option 7's cost is included now (its increment is complete); Option 8's cost waits." |
| RR-0997 (2026-12-09) | "for 3. approved 1. let's do it - properly label the card. ..." | "(3) approved: the cost badge, the cost per sq ft row and the confidence row are removed from every option that has them, Option 2 included; one standard cost form." |
| RR-0998 (2026-12-09) | "For those labelled dead - I beleive they are all dead and can be removed from teh board with limited review. ..." | "the cards labelled dead are all dead and may be removed from the board with limited review." |
| RR-1000 items 3, 4 (2026-12-09) | "1. y 2.y 3 y 4 y" | "3. task-277 is widened into the one standard cost card. 4. the Option 5 cards are merged (task-134 with task-78; task-135 with task-212) and the Option 7 cards are merged (tasks 137, 138, 139)." |
| RR-1001 items 1 to 6 (2026-12-09) | Question: "1. Merge into the 12 cards above? 2. Build Option 6 as the mock draws it now ("Not yet evaluated" / "Not Applicable"), not held? 3. Does your cost ruling also remove the size-sheet "Confidence" row? 4. Option 7: follow the mock and show "By-law variances: Not yet available"? 5. Move the cost card from the launch milestone into 1·D? 6. Footer sources sentence: the mock draws it, but an earlier ruling left it off. No recommendation; your call." Answer: "... 1. As per teh Questions. yes - but which milestone do they go into and is this updated 2. yes 3. yes 4. I have a question about this ... 5. y 6. footer is a must 7 yes" | "1. the work is merged into the 12 cards; he asks which milestone each goes into and whether the milestones are updated. 2. Option 6 is built as the mock draws it now. 3. the size-sheet Confidence row is removed too. 4. Option 7 needs best fit ... 5. the cost card moves from the launch milestone into 1·D. 6. the footer sources sentence is shown ("footer is a must")." |
| RR-1005 (2026-12-09) | "Well let's stick with the side view images and then get the picture tuner and use the picture tuner to create them now." | "From the side stays a saved image on every option; the picture tuner is used to create the side view images now." |
| RR-1007 (2026-12-09) | "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design. Also the search and others . yes to all" | "yes to all three: 1. the Options 1 to 4 wording rows go to task-132; 2. the cost sheet's wording and date rows go to task-277; 3. the "Can you build bigger?" rows go to tasks 262 and 276." |

How the rulings are applied:
- Rule 12 applies: RR-1001 item 1 rules a merge into the 12 cards; it does not name a card per field.
- Where a ruling names the card (RR-1007 items 1 to 3), the bracket cites it.
- Where only a plan or the coverage map names a card (Option 6, Option 8, the size-sheet Confidence row, G2), the row stays NO TASK owed until the card tool writes a dated note on that card.

#### 4. The row-by-row tag table
Columns: report-page.json line of the `"task"` value · section and brief (role for parts) · tag today → new tag · what makes it certain.

The tag strings are the grounder's, character for character. Every edit replaces one line in place; the why line is the next line.

#### 4a. Owed entries (63 rows, lines 78 to 450)
1. :78 · options B4 · "task-485, task-502" → "task-485" · task-502 is BUILT; task-485 wires the picture (PLAN-485 v7.3).
2. :84 · o3 D2 (ad after Option 3) · "task-216" → "task-132" · task-216 carries the dead label (RR-0998); COVERAGE-MAP-20261209.md §4 R1.
3. :90 · summary A4 · "task-485" · unchanged.
4. :96, :138, :180, :258, :342, :408 · GAL on o1, o2, o3, o4, o5, o8 · "task-485" → "task-525" · RR-0920 d split; PLAN-485 v7.3:570.
5. :102, :144, :186, :264, :414 · BP on o1, o2, o3, o4, o8 · "task-485" → "task-525" · same sources as row 4.
6. :108, :150, :192, :270, :348 · VIEW-S on o1 to o5 · "task-485" → "NO TASK (owed: From the side is a saved image on every option, RR-1005; no views card yet)" · RR-1005; F10.
7. :114, :156 · B9.22 on o1, o2 · "task-520" · unchanged.
8. :126, :168, :246, :330 · R+15.C on o1 to o4 · "NO TASK (no confidence stored, RR-0868 OP-2)" → "NO TASK (owed: RR-1001 item 3 removes the size-sheet Confidence row; the mock still draws it; no card removes it)" · RR-1001 item 3; F2.
 - The rows stay owed gaps, because the mock still draws the row.
 - They are kept, not deleted, so P1 (report-page.logic.test.ts:72-74) holds.
9. :120, :162 · B9 note 1 on o1, o2 · "NO TASK (no stored field holds the floor-area limit sentence)" → "task-132" · RR-1007 item 1.
10. :132, :174, :252, :336 · B13 Building bigger title on o1 to o4 · "NO TASK (wording, open item 19)" → "task-132" · RR-1007 item 1.
11. :198, :204, :210, :216, :222, :228 · o3 B17, B9.2, B9.11, B9.21, B9.14.1, R+15 · "task-132" · unchanged.
12. :234 · o3 B9.22 · "task-132" → "task-520" · RR-0871 option A; PLAN-520-v2:60.
13. :240 · o3 ROOF · "task-132" → "task-132, task-277" · RR-1000 item 3; task-277 card text :80-81 ("The inner "Other roof form" block of Options 3 and 4 ... Size (up to), Cost to Build (estimate)").
14. :276, :282, :288, :294, :300, :306 · o4 B17, B5, B6, B7, B9, B10 · "task-132" · unchanged.
15. :312 · o4 ROOF · "task-132" → "task-132, task-277" · same sources as row 13.
16. :318 · o4 SUITE · "task-132, task-289" → "task-132" · RR-1001 item 1; COVERAGE-MAP R1.
17. :324 · o4 B9.22 · "task-132" → "task-520" · same sources as row 12.
18. :354, :372 · o5 GS-HS, R+22 · "task-135, task-78" → "task-135 (data: task-134, RR-1000 item 4)" · F9.
19. :360 · o5 GS-SS · "task-135, task-78, task-289" → "task-135 (data: task-134, RR-1000 item 4)" · F9.
20. :366 · o5 GS-SC · "task-135, task-78" → "task-135, task-277" · RR-1000 item 3.
21. :378 · o6 B17 · "NO TASK (held: RR-0060)" → "NO TASK (owed: RR-1001 item 2 lifts the hold on the Option 6 states; no card carries them; the laneway numbers stay held, RR-0060, task-300)" · F1.
22. :384, :390 · o7 REN, REN-UB · "task-138, task-137, task-78" → "task-138" · RR-1000 item 4; F9.
23. :396 · o7 RIMG · "task-138, task-137, task-78" → "task-138" · F9.
24. :402 · o7 R+24 · "task-138, task-137, task-78" → "task-138, task-191" · F9.
25. :420, :426, :432, :438, :444 · o8 R+31, B8, B17, ROOF, B5 · "task-186, task-187" → "NO TASK (owed: no Option 8 page card; the engine card is task-186; Option 8 waits for Increment 8)" · F3.
26. :450 · footer G2 · "NO TASK (not a gap: ruled, fe.64, task-127)" → "NO TASK (owed: RR-1001 item 6 rules the Sources sentence shown; no open card carries it)" · RR-1001 item 6; F5.
- PLAN-532-v2 §H does not carry it (its open item 5 defaults to no page-table change).

#### 4b. Parts (83 rows, lines 1103 to 3840)
27. :1103, :1906 · o1, o2 B9.16 above.row.value · "task-520" · unchanged.
28. :1224, :2027 · o1, o2 B7 cost.badge · "NO TASK (not a gap: v3 draws no such row)" → "task-132 (retire: RR-0997, one cost form)" · RR-0997; F4.
29. :1248, :2051 · o1, o2 B7 cost.rate · same change and source as row 28.
30. :1595, :2404 · o1, o2 B10.5 cost.row.value · same change and source as row 28.
31. :2647, :2673, :2954 · o3 B7 cost.badge, B7 cost.rate, B10.5 · "task-132 (retire: v3 draws no such row)" → "task-132 (retire: RR-0997, one cost form)" · RR-0997; F4.
32. :1241, :2044, :2666, :3119, :3238 · B7 cost.value on o1 to o5 · "NO TASK (data: task-214)" → "task-277" · RR-1000 item 3; RR-1001 item 5.
33. :1547, :1559, :1571, :1583, :2356, :2368, :2380, :2392, :2906, :2918, :2930, :2942 · B10.1 to B10.4 on o1 to o3 · "NO TASK (data: task-214)" → "task-277" · same sources as row 32.
34. :3329 · o6 B7 cost.value · "NO TASK (data: task-214)" → "task-277 (Option 6 laneway values wait for MB-107, task-300)" · F1. task-300 expires 2027-01-14 (task-300 card :48, :52).
35. :3411 · o7 B7 cost.value · "NO TASK (data: task-214)" → "task-277, task-138" · RR-0940 (Option 7 cost included); PLAN-277 §3.1.
36. :3502 · o8 B7 cost.value · "NO TASK (data: task-214)" → "NO TASK (held: RR-0940, Option 8 cost waits)" · RR-0940.
37. :1614, :2423, :2973 · B10 cost.panel.note on o1 to o3 · "NO TASK (cost wording, open item 24)" → "task-277" · RR-1007 item 2.
38. :1621, :2430, :2980 · B10 cost.panel.ver on o1 to o3 · "NO TASK (no cost date stored, open item 24)" → "task-277" · RR-1007 item 2.
39. :1643, :2452, :3002, :3136, :3255, :3346, :3428, :3519 · B12 bigger.answer on o1 to o8 · "NO TASK (data: task-188)" → "task-262, task-276 (RR-1007 item 3)" · RR-1007 item 3; F3.
40. :1655, :2464 · o1, o2 B13 bigger.how.steps · "NO TASK (How? steps, open item 19)" → "task-132" · RR-1007 item 1.
41. :3214, :3226 · o5 B6 size.badge, size.value · "task-135, task-78" → "task-135 (data: task-134, RR-1000 item 4)" · F9.
42. :3305, :3317, :3358 · o6 B6 size.badge, size.value, B14 nbr.answer · "NO TASK (held: RR-0060)" → the row 21 string · F1.
43. :3387, :3399 · o7 B6 size.badge, size.value · "task-138, task-78" → "task-138" · F9.
- The task-191 card text names only renovation CoA rows ("coa_status = not_applicable:no_coa_form (LC-49) on RA RI RB"). It does not name the size element, so these rows read task-138.
44. :3478, :3490, :3531 · o8 B6 size.badge, size.value, B14 nbr.answer · "task-186, task-187" → the row 25 string · F3.
45. Unchanged parts (26 here, plus the two of row 27):
- :1428, :1440, :2237, :2249 (B9.12 and B9.13, not a gap)
- :1482, :2291 (size-sheet Sides, not a gap)
- :1607, :2416, :2966 (B10.6, not a gap)
- :1676, :2485, :3023, :3157, :3276, :3449 (neighbours fallback, not a gap)
- :2640, :2659, :2697, :2735, :2841, :2884 (o3, "task-132")
- :2805, :2853, :2877 (o3 B9.6, B9.8, B9.10, "task-132 (retire: v3 draws no such row)")
- :3643 (lot F8, "NO TASK (held: RR-0661 Q3)")
- :3840 (sheet H0, MF-19, not a gap)

F4 fallback, for rows 28 to 30 only:
- If the dated note on task-132 is absent when C2 starts, the six o1 and o2 rows read exactly: "NO TASK (retire: RR-0997 removes this part; task-132 owns it once its dated note lands)".
- Both forms count as retirements, so the count line is unchanged.
- task-132 is the single owner of all 12 retirements. The source is narrowed to Options 1 to 3, and task-132 does not add these parts on Option 4.
- task-277 only asserts they are absent and extends the same-parts test to Options 5 to 7.

#### 4c. The 22 why lines (line: new why text; every other why is unchanged)
The eight task-214 whys (:1242, :2045, :2667, :3120, :3239, :3330, :3412, :3503) stay as they are. Their data source is still true and RR-0943 defers it.

The regression#10 conflict is resolved: the 8 task-214 whys stay; the task-188, task-78, task-289, task-186 and task-187 whys are edited.

- :109, :151, :193, :271, :349 (VIEW-S): "Side picture: the From the side image per option; RR-1005 rules it a saved image made with the picture tuner; no views card exists yet"
- :127, :169, :247, :331 (R+15.C): "Size sheet Confidence: the Confidence line of the size sheet; RR-1001 item 3 removes it, the approved mock still draws it and no card removes it yet"
- :319 (o4 SUITE): "Suite Size: the Suite Size (up to) tile and its See details; suite_interior_sqm is declared and not placed; task-132 places it on Option 4"
- :361 (o5 GS-SS): "Garden suite Max Build Size: one of the four ruled tiles, with the house and garden-suite views; task-135 places it from the task-134 split outputs (RR-1000 item 4)"
- :379 (o6 B17): "Laneway suite face: the house and laneway-suite views, the suite tiles and the lane line; RR-1001 item 2 builds the states as the mock draws them; the laneway numbers stay held until MB-107 (task-300)"
- :451 (G2): "Sources sentence: the footer line naming the sources; RR-1001 item 6 rules it shown, replacing the fe.64 drop; no open card carries it yet"
- :3137, :3256, :3347, :3429, :3520 (B12 on o4 to o8): "Can you build bigger: the answer is not built for this option (RR-0762 D2: Not yet available on Options 4 to 8); tasks 262 and 276 produce the real answer (RR-1007 item 3)"
- :3388, :3400 (o7 size): "The Option 7 card: the renovation gain is stored only after house details (MB-42, INC-6c); task-138 binds it"
- :3479, :3491 (o8 size): "Increment 8 (the sixplex) is not built; the engine card is task-186 and no Option 8 page card exists"

The why lines of :3359 and :3532 (task-487) and of the neighbours fallback rows (task-143) state facts and are left unchanged.

#### 4d. Totals and the count line, recomputed from report-page.json at this head
I recounted in memory with these strings: 146 rows, 103 tags changed, 0 tags failing TAG_RE.
- Not a gap: B9.12/13 (4) + size-sheet Sides (2) + B10.6 (3) + neighbours fallback (6) + H0 (1) = 16.
- Retirements: o1/o2 cost parts (6) + o3 cost parts (3) + o3 B9.6, B9.8, B9.10 (3) = 12.
- Gaps: 146 − 16 − 12 = 118.
- NO TASK gaps: VIEW-S (5) + G2 (1) + R+15.C (4) + Option 6 (4) + Option 8 owed (5) + Option 8 parts (3) + Option 8 cost (1) + lot F8 (1) = 24.
- With a task: 118 − 24 = 94.
- **"118 gaps, 94 with a task, 24 NO TASK, 12 task-132 retirements and 16 not a gap, over 146 rows."** This is identical to the grounder's line; my count does not differ.

Ids named before the first bracket (10, pinned by TG3): task-485, task-525, task-520, task-132, task-277, task-135, task-138, task-191, task-262, task-276.
- Each is LATER or WAITS at this head, with no dead label.
- Ids named only inside brackets: task-134, task-186, task-300 (expires 2027-01-14), plus the rulings.

The red list at the head, with statuses:

| Card | Status | Where it is named | Rows | Red under TG3? |
|---|---|---|---|---|
| task-187 | RUNNING, labelled dead | before the bracket | 8 | yes |
| task-216 | LATER, labelled dead | before the bracket | 1 | yes |
| task-502 | BUILT | before the bracket | 1 | yes |
| task-188 | BUILT | inside "data:" brackets only | 8 | no |
| task-127 | LATER, labelled dead | inside the G2 bracket only | 1 | no |
| task-78 | WAITS | before the bracket | 12 | no (removed anyway: RR-1000 item 4) |
| task-137 | WAITS | before the bracket | 4 | no (removed anyway: RR-1000 item 4) |
| task-289 | LATER | before the bracket | 2 | no (removed anyway: RR-1001 item 1) |

#### 5. Tests first (C1: staged alone, refused by the pre-commit related run; red lines saved under docs/reports/lanes/<date>/mcreport535/red.out)
1. **TG3, new in src/tests/surfaces/report-page.logic.test.ts: "a tag names only open cards before its first bracket".**
 - For every waiting part and owed entry, take the substring before the first " (". Read every id in it by matchAll(/task-\d+/g).
 - Find the card file in backlog/tasks and read its front matter.
 - Allow-list: status LATER, WAITS or RUNNING, and no dead label.
 - Any other status, a missing or unparseable status, or an absent card file fails, naming the card, its status and the row (section, brief, role).
 - The failure message reads: retag to the next owner or to NO TASK with the ruling; never just delete the tag.
 - It asserts the number of distinct ids checked is non-zero and equals the pinned 10: task-485, task-525, task-520, task-132, task-277, task-135, task-138, task-191, task-262, task-276.
 - Planted cases (clone(table()) copies):
 - a BUILT card before a bracket fails;
 - a bracket naming a BUILT card passes (bracket ids are only checked for existence, by TG2);
 - a tag naming an absent card file fails by name.
 - Red at the head on task-187, task-216 and task-502, and on the pinned count.
 - Coupling accepted: TG2 already reads backlog/tasks. Spec 126:1190 says a card that closes a gap removes its tag in the same commit, so red after a board-only status change is the intended signal. No guard is added to the close check in this card.
2. **TG3b, new: the NO TASK gap rows and the retire rows, pinned by section, brief and role.**
 - The 24 NO TASK gaps:
 - VIEW-S owed on o1, o2, o3, o4, o5
 - R+15.C owed on o1, o2, o3, o4
 - o6 B17 owed; o6 B6 size.badge; o6 B6 size.value; o6 B14 nbr.answer
 - o8 owed R+31, B8, B17, ROOF, B5; o8 B6 size.badge; o8 B6 size.value; o8 B14 nbr.answer
 - o8 B7 cost.value
 - footer G2 owed
 - lot F8 row.value
 - The 12 retire rows:
 - B7 cost.badge, B7 cost.rate and B10.5 cost.row.value on each of o1, o2 and o3
 - o3 B9.6, B9.8 and B9.10 size.row.value
 - A 25th NO TASK gap, or a swapped retire row, needs a re-pin with its reason.
3. **E-GAP re-pin in src/tests/report-schema.logic.test.ts, with a dated note above it.**
 - The note gives the prior pin and says the :311 pin moved under RR-1007 item 1.
 - :303 becomes "118 gaps, 94 with a task, 24 NO TASK, 12 task-132 retirements and 16 not a gap, over 146 rows."
 - :311: only the tail changes, so the o1 and o2 Size sheet notes rows end "| task-132 |".
 - New no-row expectations, read on the Task cell only (the last cell): no Task cell contains task-187, task-216, task-502, task-78, task-137, task-289, task-188 or "data: task-214".
 - The o1/o2 Sides expectation (task-520) is kept.
4. **Unchanged and must stay green:**
 - TG1, TG2, TG4 (63 owed, by section), P1.
 - The capture-equals tests (report-page.logic.test.ts:260-266, web-landing.logic.test.ts:367-373) once re-captured.
 - report-schema.logic.test.ts:54 (generator check mode).
 - In C2, a dated comment note at report-page.logic.test.ts:71 (test code unchanged) says RR-1001 item 3 now holds the R+15.C rows owed until the mock drops the row.

#### 6. Steps and commits
- **C0 (records):** prereg-MF-132-1.json, committed alone with the card file, as task-345 commit 0 did (96c3c9395).
- The lane checks that ~/Buildo-scratch/ids/MF-132 holds an owner file naming lane mcreport535 and branch wf2/mcreport535, and writes it if absent.
- It claims the next free round id above round-266 by mkdir, with the same owner file (Spec 08 MCINC-8, 08_agents.md:534).
- **C1 (red):** the tests of section 5 alone, refused; the red lines saved.
- **C2 (green):**
1. Edit the 103 tag values and the 22 why lines in report-page.json, in place.
2. Run `node scripts/analysis/report-schema.mjs`, then `--check` (RS-0 to RS-11 PASS).
3. Run report-page-capture.ts twice and require `git diff --exit-code` between the two runs. Only the report-page.json fingerprint line of the 32 goldens and of web_landing.sample.json moves.
4. Tests green; the panel record written last.
- **Reviews:**
- Plan: the lens set of Spec 08 section 7 as the launch script runs it (compliance lists surface-136, agents-s5-1to3, agents-s7-s11, plan-protocol, inc-1, ms-1; engineering eng-all; ux; error-paths), plus the integration, reality-check and regression seats, ruled by a separate grounder.
- Output: the build-card output set (code review plus the compliance lists), ruled by a separate grounder.
- PASS lines: the plan fold check and the output ruling.
- The plan grounder writes docs/reports/reviews/task-535/FOLD-CHECK.md after the last fold. It is the grounder's output, not a lane file.
- **Queue row:** the MF-132 row in .cursor/MCFRONTEND-QUEUE.md is a board-only edit by the orchestrator after the fold (RR-0690 decision 4). It is not a lane path.

#### 7. Generated outputs and their generators (both generators run only, never changed: a changed generator would break the tags-only scope)
- docs/reference/maxbld-report-v2-schema.md ← scripts/analysis/report-schema.mjs.
- Its .schema.json, .types.ts and .sample.json outputs carry no tags and do not move; `--check` proves it.
- Same 146 rows in the same order, so no md line moves.
- src/tests/fixtures/report-page/*.json (32) and scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json ← scripts/surfaces/report-page-capture.ts. Fingerprint line only.
- Not moved: src/tests/fixtures/report-page/props/, the tranche-1 goldens, report-presentation.json, page-text.json.

#### 8. Fold order and the running lanes
- **Launch** now, on the idle Report lane.
- **Fold** right after task-97, and before task-132 launches.
- task-97 stages all 32 page goldens and web_landing.sample.json. In each of them its report-v2.decl.json hash line sits next to the report-page.json hash line, so the merge conflicts.
- The fold re-runs report-page-capture.ts and report-schema.mjs on the merged tree (Spec 137 §7.4): a fingerprint-only re-capture. Then the suite runs.
- **Overlap with the running lanes: none of the 11 changed paths matches any of these three cards' lists.**
- task-531's list: its card file, prereg-MF-51-2.json, panels/MF-51.json, red-evidence/MF-51/, src/lib/parcels/tracked.ts, src/app/api/parcels/tracked/types.ts, the mobile tracked-lots hooks, lib, binding, constants, content, generated and test files, the census and contract descriptors, docs/reports/generated/127-surface-registry.md and 127-surface-review-queue.md, docs/reference/maxbld-report-field-inventory.md and .json, src/tests/fixtures/surfaces/mobile_tracked_lots/, src/tests/parcels-tracked.infra.test.ts, src/tests/report-lot-size-rule.logic.test.ts, src/tests/db/user-tracked-lots.db.test.ts, Spec 100 and Spec 117.
- task-532's list: its card file, prereg-MF-131-1.json, panels/MF-131.json, red-evidence/MF-131/, .cursor/MCFRONTEND-QUEUE.md, mobile/src/constants/reportPage.ts, ReportBinding.tsx, ReportPageHost.tsx, mobile_parcel_detail.content.json and .json, src/tests/fixtures/report-page/props/, reportScreens.golden.test.ts, reportPage.behaviour.test.tsx.
- This card's entry src/tests/fixtures/report-page/*.json is a one-segment glob, so it does not reach props/.
- task-534's list: card files of tasks 33 to 98 and the milestone files m-0 to m-14. None is task-535's.
- **task-534 hand-off:** after the fold no tag names task-187, task-216 or task-127. That lane re-reads its DEAD-CHECK.md, which is on branch wf2/mcrecords534 (docs/reports/lanes/2026-12-09/mcrecords534/DEAD-CHECK.md) and not in the board repo. No edit is made here.

#### 9. What each waiting planner is told
All report-page.json line numbers in every plan stay valid. report-schema.logic.test.ts:303 moves down by the lines of the dated note; re-read it.

- **task-132:**
- It is the single owner of all 12 retirements: it removes the cost badge, the cost per sq ft line and the Confidence row on Options 1 to 3, and does not add them on Option 4.
- New scope: the wording rows (note 1, the Building bigger title, the How? steps; RR-1007 item 1) and the ad after Option 3.
- B9.22 on o3/o4 already reads task-520. ROOF reads "task-132, task-277". SUITE no longer names task-289.
- New count baseline.
- Its dated note precedes its plan (section 11).
- **task-277:**
- The 20 "data: task-214" rows now read task-277, "task-277 (Option 6 laneway values wait for MB-107, task-300)", "task-277, task-138" or the RR-0940 hold.
- The cost wording and date rows are its scope (RR-1007 item 2); drop the PLAN-277 §3.5 exclusion.
- Assert-absence only for the cost parts on Options 1 to 3; the same-parts test is extended to Options 5 to 7.
- MF-132 is taken, so its id is the next free.
- **task-485:** its grounded card is not edited. Its re-placed plan asserts what section 11 lists, and it does not fold before this card.
- **task-520:** the PLAN-520-v2:60 and :67 premise is resolved. New E-GAP baseline.
- **task-532:** no tag names it. G2 stays owed with no open card (PLAN-532-v2 §H, open item 5).
- **tasks 135, 138, 191, 262, 276:** they are named as listed in section 4. Each card that closes a gap removes or retags its tag in the same commit.

#### 10. Not built
- No part is added, removed or re-worded:
- task-132 removes the cost parts on Options 1 to 3;
- the B5 mock still draws the size-sheet Confidence row (a mock-lane question for the operator);
- G2, VIEW-S, the Option 6 states and the Option 8 page parts are owed with no card.
- No Spec 126 or Spec 136 edit:
- the sentence "a tag names only open cards before its first bracket" lands in Spec 126 with the RR-1007 handbook card, and AC 1 (TG3) is the lock until then;
- fe.64 is amended by a dated note carried by the same RR-1007 handbook card.
- No card is merged, dropped, relabelled or noted by the lane. The dated notes are orchestrator board edits (section 11) and none is a launch precondition.
- The why lines naming task-487 and task-143 are left.
- Estimate (GUESS): one lane session of about two hours; one output review part of about 60,000 characters.

#### 11. Notes owed by the orchestrator, and what task-485's re-placed plan asserts
These are board edits by the orchestrator through the card tool, not lane work. None is a precondition of this launch. The F4 fallback string applies only if the task-132 note is absent when C2 starts.

Dated notes owed:
- task-132: "Dated note 2026-12-09 (task-535 PLAN-TAGS-v3, grounder Sonnet-Rule-P535 F4 and F9; RR-0997, RR-1007 item 1; prior text kept). This card is the single owner of the removal of the cost badge (B7 cost.badge), the cost per sq ft line (B7 cost.rate) and the cost Confidence row (B10.5) on Options 1 to 3. The page table tags them "task-132 (retire: RR-0997, one cost form)": report-page.json :1224, :1248, :1595 (o1), :2027, :2051, :2404 (o2), :2647, :2673, :2954 (o3). It does not add them on Option 4. By RR-1007 item 1 it also carries the Options 1 to 4 wording rows: the size-sheet note 1 on Options 1 and 2 (:120, :162), the Building bigger title on Options 1 to 4 (:132, :174, :252, :336) and the How? steps on Options 1 and 2 (:1655, :2464). It also carries the ad after Option 3 (:84; task-216 is dead-labelled). The o3 and o4 B9.22 entries are task-520's (:234, :324) and the ROOF entries are shared with task-277 (:240, :312). New count baseline after task-535: "118 gaps, 94 with a task, 24 NO TASK, 12 task-132 retirements and 16 not a gap, over 146 rows." Each part it closes removes its tag in the same commit."
- task-262: "Dated note 2026-12-09 (task-535 PLAN-TAGS-v3, grounder Sonnet-Rule-P535 F9; RR-1007 item 3, operator verbatim "yes to all"; prior text kept). The operator named this card and task-276 for the "Can you build bigger?" answer on every option: the page table tags report-page.json :1643, :2452, :3002, :3136, :3255, :3346, :3428, :3519 "task-262, task-276 (RR-1007 item 3)". Until the answer is served, the page shows the ruled fallback (RR-0762 D2). The card that serves the answer removes these tags in the same commit."
- task-276: "Dated note 2026-12-09 (task-535 PLAN-TAGS-v3, grounder Sonnet-Rule-P535 F9; RR-1007 item 3, operator verbatim "yes to all"; prior text kept). The operator named this card and task-262 for the "Can you build bigger?" answer on every option: the page table tags report-page.json :1643, :2452, :3002, :3136, :3255, :3346, :3428, :3519 "task-262, task-276 (RR-1007 item 3)". Until the answer is served, the page shows the ruled fallback (RR-0762 D2). The card that serves the answer removes these tags in the same commit."
- task-277: "Dated note 2026-12-09 (task-535 PLAN-TAGS-v3, grounder Sonnet-Rule-P535 F1, F4 and F9; RR-1000 item 3, RR-1007 item 2, RR-0940; prior text kept). The page table names this card on the cost value and sheet rows B10.1 to B10.4 of Options 1 to 5 (report-page.json :1241, :1547, :1559, :1571, :1583, :2044, :2356, :2368, :2380, :2392, :2666, :2906, :2918, :2930, :2942, :3119, :3238), the cost wording and date rows of Options 1 to 3 (:1614, :1621, :2423, :2430, :2973, :2980; RR-1007 item 2), the Option 5 suite cost (:366, with task-135), the ROOF entries of Options 3 and 4 (:240, :312, with task-132), Option 7 cost (:3411, with task-138) and Option 6 cost (:3329), which is tagged "task-277 (Option 6 laneway values wait for MB-107, task-300)"; MB-107 is task-300, LATER, operator expiry 2027-01-14. Option 8 cost stays "NO TASK (held: RR-0940, Option 8 cost waits)". The removal of the cost badge, cost per sq ft line and Confidence row on Options 1 to 3 is task-132's; this card only asserts they are absent and extends the same-parts test to Options 5 to 7. Its queue id is the next free after MF-132."
- task-135, only if the operator wants it to carry the Option 6 states: "Dated note 2026-12-09 (RR-1001 item 2; task-535 F9): this card also carries the Option 6 states as the mock draws them ("Not yet evaluated" / "Not Applicable") at report-page.json :378, :3305, :3317, :3358. The laneway numbers stay held (RR-0060, MB-107 task-300)." Until such a note exists, those four rows stay owed NO TASK.

What task-485's re-placed plan asserts. The orchestrator adds this at the re-place, before task-485 launches; its grounded card text is not edited.
- B4 (:78) and A4 (:90) read "task-485". These are the only two rows tagged task-485 (v7.3's "18 rows" becomes 2).
- The 11 GAL and BP rows read "task-525".
- VIEW-S (:108, :150, :192, :270, :348) reads exactly "NO TASK (owed: From the side is a saved image on every option, RR-1005; no views card yet)". It replaces v7.3's "side-elevation drawing part kind unruled" text, and its AC 6 is re-worded to match.
- Its retag edits for B4, GAL, BP and VIEW-S become no-ops.
- TG3's pinned 10 ids and TG3b's 24 NO TASK and 12 retire rows hold, unless task-485 itself closes a row, in which case it re-pins with a dated note.
- The count-line baseline is "118 gaps, 94 with a task, 24 NO TASK, 12 task-132 retirements and 16 not a gap, over 146 rows."
- It re-captures fingerprints again at its own fold, and it does not fold before task-535.

Plan review round 1: 72 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-535/GROUNDER-PLAN.md; triage docs/reports/reviews/task-535/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 HIGH folded The rows stay owed g
plan-compliance-agents-s5-1to3#4 MED folded move in C1, the red
plan-compliance-agents-s5-1to3#5 MED folded no Task cell contain
plan-compliance-agents-s7-s11#3 MED folded task-132 is the sing
plan-compliance-inc-1#1 MED folded 3. the size-sheet Co
plan-compliance-inc-1#2 MED folded task-132 is the sing
plan-compliance-plan-protocol#1 HIGH folded NO TASK (owed: RR-10
plan-compliance-plan-protocol#2 MED folded NO TASK (owed: RR-10
plan-compliance-plan-protocol#3 MED folded 6. Footer sources se
plan-compliance-plan-protocol#6 MED folded The source is narrow
plan-compliance-surface-136#1 HIGH folded fe.64 is amended by
plan-compliance-surface-136#2 MED folded NO TASK (owed: RR-10
plan-compliance-surface-136#3 MED folded Rule 12 applies: RR-
plan-error-paths#1 HIGH folded Allow-list: status L
plan-error-paths#2 MED folded Read every id in it
plan-error-paths#3 MED folded a tag naming an abse
plan-error-paths#6 MED folded task-277 only assert
plan-ux#2 MED folded no tag names a dead
plan-ux#3 MED folded the B5 mock still dr
integration#1 HIGH folded read on the Task cel
integration#2 HIGH folded Edit the 103 tag val
integration#3 MED folded Its re-placed plan a
integration#4 MED folded Coupling accepted: T
integration#5 MED folded Its dated note prece
reality-check#1 HIGH folded :1643, :2452, :3002,
reality-check#2 HIGH folded NO TASK (owed: RR-10
reality-check#3 HIGH folded NO TASK (owed: no Op
reality-check#4 HIGH folded NO TASK (owed: RR-10
reality-check#7 MED folded NO TASK (owed: RR-10
reality-check#12 MED folded the laneway numbers
regression#1 HIGH folded RR-1001 item 2 build
regression#2 HIGH folded RR-1001 item 6 rules
regression#3 MED folded They are kept, not d
regression#4 MED folded task-262, task-276 (
regression#5 MED folded A 25th NO TASK gap,
regression#6 HIGH folded NO TASK (owed: no Op

## Implementation Notes
Dated note 2026-12-09 (board record by the orchestrator): PLAN-TAGS-v1 placed as the planner handed it back (read at board head 9186baf30; saved at ~/Buildo-scratch/lanes-20261209/plan-tags/PLAN-TAGS-v1.txt, hand-back PLAN-TAGS-v1-handback.txt). Rulings: RR-1007 (operator, verbatim: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design.  Also the search and others . yes to all"), RR-1000, RR-1001, RR-1005, RR-0997. The Description, the list of changed paths and the six acceptance criteria are the planner's texts, placed through the card tool. Queue id MF-132 claimed in ~/Buildo-scratch/ids/MF-132. Ordinal 1007 (the planner named 1008, which is in use). No dependency is set, by the planner's finding on the next-card list; the order (fold right after task-97, before task-132 launches) is in the Description, criterion 6 and plan section 5.

Dated note 2026-12-09 (board record by the orchestrator): PLAN-TAGS-v2, the amended Description and acceptance criteria 1 to 6 placed as the planner handed them back (read at board head 8292d27de; saved at ~/Buildo-scratch/lanes-20261209/plan-tags/PLAN-TAGS-v2.txt, hand-back PLAN-TAGS-v2-handback.txt). They fold F1 to F10 of plan review round 1 as ruled by the separate grounder Sonnet-Rule-P535 (~/Buildo-scratch/lanes-20261209/plan-tags/GROUNDER-PLAN-r1.txt). The count line is now "118 gaps, 94 with a task, 24 NO TASK, 12 task-132 retirements and 16 not a gap, over 146 rows." The MF-132 queue row is a board-only edit by the orchestrator after the fold (RR-0690 decision 4), which is how Definition of Done item 6 is to be read. The grounder's six questions are with the operator; none blocks the launch.

Dated note 2026-12-09 (board record by the orchestrator): PLAN-TAGS-v3 (v2 plus folds F11 and F12 of the re-grounding, commit 0832bb36b), the amended Description and acceptance criteria 1 to 6 placed as the planner handed them back (read at board head f581c0439; saved at ~/Buildo-scratch/lanes-20261209/plan-tags/PLAN-TAGS-v3.txt, hand-back PLAN-TAGS-v3-handback.txt). They fold F1 to F12 of plan review round 1 as ruled by the separate grounder Sonnet-Rule-P535 (docs/reports/reviews/task-535/GROUNDER-PLAN.md). The count line is now "118 gaps, 94 with a task, 24 NO TASK, 12 task-132 retirements and 16 not a gap, over 146 rows." The MF-132 queue row is a board-only edit by the orchestrator after the fold (RR-0690 decision 4), which is how Definition of Done item 6 is to be read. The grounder's six questions are with the operator; none blocks the launch.

2026-12-09 taken on the board at lane launch (lane mcreport535, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport535, branch wf2/mcreport535), RR-0240

2026-12-09 commit 0 (lane mcreport535): prereg-MF-132-1.json, round 267 (claimed in ~/Buildo-scratch/ids/round-267 by the lane by mkdir; MF-132 owner file written naming lane mcreport535 and branch wf2/mcreport535), committed alone with this card file. Every CoA total is copied by script from prereg-MF-126-1.json (round 264, the newest prereg on this tip). task-97 is RUNNING (not folded) at launch, so the lane captures the fingerprints on its own tree; the fold re-runs report-page-capture.ts and report-schema.mjs on the tree merged with task-97 (plan section 8).

2026-12-09 C1 (red, lane mcreport535): TG3 and TG3b added to src/tests/surfaces/report-page.logic.test.ts, the E-GAP re-pin with its dated note in src/tests/report-schema.logic.test.ts, and the dated comment on the P1 R+15.C plant; staged alone with this card file, the commit attempt is refused by the pre-commit related run (red.out in docs/reports/lanes/2026-12-09/mcreport535/).

2026-12-09 C2 (green, lane mcreport535): 103 task values and the 22 listed why texts of report-page.json edited in place by a line script that asserted each old value (0 mismatches); report-schema.mjs --write then --check (RS-0 to RS-11 PASS), count line '118 gaps, 94 with a task, 24 NO TASK, 12 task-132 retirements and 16 not a gap, over 146 rows.'; report-page-capture.ts run twice: first run 33 changed (32 page goldens and web_landing.sample.json, the report-page.json fingerprint line only, 1834eae84f553fe3 -> f68ab87cf224ea94), second run 0 changed, --check current. Deviation (plan F4 fallback, as the plan provides): the task-132 dated note of plan section 11 is absent at C2 start (task-132 carries only the G2 note of 2026-12-09), so the six o1 and o2 rows (:1224, :1248, :1595, :2027, :2051, :2404) read 'NO TASK (retire: RR-0997 removes this part; task-132 owns it once its dated note lands)'; both forms count as retirements, the count line is unchanged. task-97 is not folded at C2, so the fingerprints are captured on this tree; the fold re-captures on the merged tree (AC 5, plan section 8). The task-132 G2 note (pending the operator's choice of owner) leaves G2 as planned: NO TASK owed.

2026-12-09 C2 deviation (lane mcreport535): the first C2 commit attempt was refused by the related run on T8 task-506 (report-page.logic.test.ts:1316-1319, 'every Not yet available part of the neighbours and of Can you build bigger? names its owner task in why', /task-\d+/), which the plan's grep of tag strings did not find: the plan's B12 why text for Options 4 to 8 read 'tasks 262 and 276 produce the real answer'. The five why lines (:3137, :3256, :3347, :3429, :3520) now read 'task-262 and task-276 produce the real answer (RR-1007 item 3)'; no test changed. Fingerprint re-captured: f68ab87cf224ea94 superseded, second capture 0 changed.

## References
- docs/reports/reviews/task-535/GROUNDER-PLAN.md
- docs/reports/reviews/task-535/TRIAGE-PLAN.md
- docs/reports/reviews/task-535/seat-integration-1.md
- docs/reports/reviews/task-535/seat-reality-check-1.md
- docs/reports/reviews/task-535/seat-regression-1.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
- compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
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
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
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
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready — "I think we hold on the laneway suite" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:339)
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
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130 (names RR-0762) — "D1 yes, D2 yes Task 498 D1 yes D2 wide D3 a) yes b) No D4 a) yes b) yes Task 130 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3969)
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready (names RR-0060) — "I think we hold on the laneway suite" (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:339)

## Prior reviews and lane reports
### task-535 (this task)
- docs/reports/reviews/task-535/FINDINGS-PLAN.md
- docs/reports/reviews/task-535/FOLD-CHECK.md
- docs/reports/reviews/task-535/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-535/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-535/GROUNDER-PLAN.md
- docs/reports/reviews/task-535/TRIAGE-PLAN.md
- docs/reports/reviews/task-535/seat-integration-1.md
- docs/reports/reviews/task-535/seat-reality-check-1.md
- docs/reports/reviews/task-535/seat-regression-1.md

## Dependencies
- (none)
