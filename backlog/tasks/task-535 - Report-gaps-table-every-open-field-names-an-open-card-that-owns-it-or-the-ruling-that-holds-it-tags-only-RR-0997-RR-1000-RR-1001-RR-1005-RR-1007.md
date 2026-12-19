---
id: TASK-535
title: >-
  Report gaps table: every open field names an open card that owns it, or the
  ruling that holds it (tags only; RR-0997, RR-1000, RR-1001, RR-1005, RR-1007)
status: BUILT
assignee:
  - '@lane-mcreport535'
created_date: '2026-12-09T14:21:00Z'
updated_date: '2026-12-09T16:22:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies: []
references:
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
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-09/mcreport535/REPORT.md
  - docs/reports/lanes/2026-12-09/mcreport535/GROUNDER.md
  - docs/reports/lanes/2026-12-09/mcreport535/TRIAGE.md
priority: high
type: build
ordinal: 1007
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Every waiting part and owed entry of report-page.json names, before its first bracket, only cards whose status is LATER, WAITS or RUNNING and that carry no dead label; any other, missing or unparseable status, or an absent card file, fails by card name, and TG3 checks exactly the pinned 10 ids.
- [x] #2 The NO TASK gap rows are exactly the 24 pinned by section, brief and role (VIEW-S on o1 to o5, R+15.C on o1 to o4, the four Option 6 rows, the eight Option 8 page rows, the Option 8 cost row, footer G2 and lot F8), and the 12 retire rows are pinned the same way; TG3b asserts both.
- [x] #3 The schema page count line reads "118 gaps, 94 with a task, 24 NO TASK, 12 task-132 retirements and 16 not a gap, over 146 rows."
- [x] #4 Only task values change in report-page.json, plus the why text of the 22 listed lines; no part or owed entry is added or removed.
- [ ] #5 The 32 page goldens and the landing sample differ only in their report-page.json fingerprint line, written by report-page-capture.ts on the tree merged with task-97, and a second capture run is a no-op.
- [x] #6 The card folds after task-97 and before task-132 launches, and changes no path on the lists of task-531, task-532 or task-534.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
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

## 1. What this card does
- It rewrites the `task` tags of report-page.json, plus the why text of 22 listed lines.
- After it, every waiting part and owed entry names, before its first bracket, only open cards that own it. Otherwise it reads NO TASK with "owed:" or "held:" and the ruling.
- It regenerates the Report gaps table.
- It adds TG3, so no tag names a dead or finished card before its first bracket. Bracket ids are only checked for existence, by TG2.
- No part is added, removed or re-worded, and the page shows exactly what it shows today.

## 2. Precedent and review record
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

## 3. The rule and the rulings, quoted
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

## 4. The row-by-row tag table
Columns: report-page.json line of the `"task"` value · section and brief (role for parts) · tag today → new tag · what makes it certain.

The tag strings are the grounder's, character for character. Every edit replaces one line in place; the why line is the next line.

### 4a. Owed entries (63 rows, lines 78 to 450)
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

### 4b. Parts (83 rows, lines 1103 to 3840)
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

### 4c. The 22 why lines (line: new why text; every other why is unchanged)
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

### 4d. Totals and the count line, recomputed from report-page.json at this head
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

## 5. Tests first (C1: staged alone, refused by the pre-commit related run; red lines saved under docs/reports/lanes/<date>/mcreport535/red.out)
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

## 6. Steps and commits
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

## 7. Generated outputs and their generators (both generators run only, never changed: a changed generator would break the tags-only scope)
- docs/reference/maxbld-report-v2-schema.md ← scripts/analysis/report-schema.mjs.
- Its .schema.json, .types.ts and .sample.json outputs carry no tags and do not move; `--check` proves it.
- Same 146 rows in the same order, so no md line moves.
- src/tests/fixtures/report-page/*.json (32) and scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json ← scripts/surfaces/report-page-capture.ts. Fingerprint line only.
- Not moved: src/tests/fixtures/report-page/props/, the tranche-1 goldens, report-presentation.json, page-text.json.

## 8. Fold order and the running lanes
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

## 9. What each waiting planner is told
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

## 10. Not built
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

## 11. Notes owed by the orchestrator, and what task-485's re-placed plan asserts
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-09 (board record by the orchestrator): PLAN-TAGS-v1 placed as the planner handed it back (read at board head 9186baf30; saved at ~/Buildo-scratch/lanes-20261209/plan-tags/PLAN-TAGS-v1.txt, hand-back PLAN-TAGS-v1-handback.txt). Rulings: RR-1007 (operator, verbatim: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design.  Also the search and others . yes to all"), RR-1000, RR-1001, RR-1005, RR-0997. The Description, the list of changed paths and the six acceptance criteria are the planner's texts, placed through the card tool. Queue id MF-132 claimed in ~/Buildo-scratch/ids/MF-132. Ordinal 1007 (the planner named 1008, which is in use). No dependency is set, by the planner's finding on the next-card list; the order (fold right after task-97, before task-132 launches) is in the Description, criterion 6 and plan section 5.

Dated note 2026-12-09 (board record by the orchestrator): PLAN-TAGS-v2, the amended Description and acceptance criteria 1 to 6 placed as the planner handed them back (read at board head 8292d27de; saved at ~/Buildo-scratch/lanes-20261209/plan-tags/PLAN-TAGS-v2.txt, hand-back PLAN-TAGS-v2-handback.txt). They fold F1 to F10 of plan review round 1 as ruled by the separate grounder Sonnet-Rule-P535 (~/Buildo-scratch/lanes-20261209/plan-tags/GROUNDER-PLAN-r1.txt). The count line is now "118 gaps, 94 with a task, 24 NO TASK, 12 task-132 retirements and 16 not a gap, over 146 rows." The MF-132 queue row is a board-only edit by the orchestrator after the fold (RR-0690 decision 4), which is how Definition of Done item 6 is to be read. The grounder's six questions are with the operator; none blocks the launch.

Dated note 2026-12-09 (board record by the orchestrator): PLAN-TAGS-v3 (v2 plus folds F11 and F12 of the re-grounding, commit 0832bb36b), the amended Description and acceptance criteria 1 to 6 placed as the planner handed them back (read at board head f581c0439; saved at ~/Buildo-scratch/lanes-20261209/plan-tags/PLAN-TAGS-v3.txt, hand-back PLAN-TAGS-v3-handback.txt). They fold F1 to F12 of plan review round 1 as ruled by the separate grounder Sonnet-Rule-P535 (docs/reports/reviews/task-535/GROUNDER-PLAN.md). The count line is now "118 gaps, 94 with a task, 24 NO TASK, 12 task-132 retirements and 16 not a gap, over 146 rows." The MF-132 queue row is a board-only edit by the orchestrator after the fold (RR-0690 decision 4), which is how Definition of Done item 6 is to be read. The grounder's six questions are with the operator; none blocks the launch.

2026-12-09 taken on the board at lane launch (lane mcreport535, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport535, branch wf2/mcreport535), RR-0240

2026-12-09 commit 0 (lane mcreport535): prereg-MF-132-1.json, round 267 (claimed in ~/Buildo-scratch/ids/round-267 by the lane by mkdir; MF-132 owner file written naming lane mcreport535 and branch wf2/mcreport535), committed alone with this card file. Every CoA total is copied by script from prereg-MF-126-1.json (round 264, the newest prereg on this tip). task-97 is RUNNING (not folded) at launch, so the lane captures the fingerprints on its own tree; the fold re-runs report-page-capture.ts and report-schema.mjs on the tree merged with task-97 (plan section 8).

2026-12-09 C1 (red, lane mcreport535): TG3 and TG3b added to src/tests/surfaces/report-page.logic.test.ts, the E-GAP re-pin with its dated note in src/tests/report-schema.logic.test.ts, and the dated comment on the P1 R+15.C plant; staged alone with this card file, the commit attempt is refused by the pre-commit related run (red.out in docs/reports/lanes/2026-12-09/mcreport535/).

2026-12-09 C2 (green, lane mcreport535): 103 task values and the 22 listed why texts of report-page.json edited in place by a line script that asserted each old value (0 mismatches); report-schema.mjs --write then --check (RS-0 to RS-11 PASS), count line '118 gaps, 94 with a task, 24 NO TASK, 12 task-132 retirements and 16 not a gap, over 146 rows.'; report-page-capture.ts run twice: first run 33 changed (32 page goldens and web_landing.sample.json, the report-page.json fingerprint line only, 1834eae84f553fe3 -> f68ab87cf224ea94), second run 0 changed, --check current. Deviation (plan F4 fallback, as the plan provides): the task-132 dated note of plan section 11 is absent at C2 start (task-132 carries only the G2 note of 2026-12-09), so the six o1 and o2 rows (:1224, :1248, :1595, :2027, :2051, :2404) read 'NO TASK (retire: RR-0997 removes this part; task-132 owns it once its dated note lands)'; both forms count as retirements, the count line is unchanged. task-97 is not folded at C2, so the fingerprints are captured on this tree; the fold re-captures on the merged tree (AC 5, plan section 8). The task-132 G2 note (pending the operator's choice of owner) leaves G2 as planned: NO TASK owed.

2026-12-09 C2 deviation (lane mcreport535): the first C2 commit attempt was refused by the related run on T8 task-506 (report-page.logic.test.ts:1316-1319, 'every Not yet available part of the neighbours and of Can you build bigger? names its owner task in why', /task-\d+/), which the plan's grep of tag strings did not find: the plan's B12 why text for Options 4 to 8 read 'tasks 262 and 276 produce the real answer'. The five why lines (:3137, :3256, :3347, :3429, :3520) now read 'task-262 and task-276 produce the real answer (RR-1007 item 3)'; no test changed. Fingerprint re-captured: f68ab87cf224ea94 superseded, second capture 0 changed.

2026-12-09 station (lane mcreport535): STATION PASS on the work commit d86da8800 (run d86da8800-20261209-103137; step-validate, spec-split, typecheck, mobile-typecheck, mobile-tests and the suite rc=0); the pass file is copied into the lane folder as STATION.pass, with red.out (the refused C1 attempt).

2026-12-09 output review round 1 inputs (lane mcreport535): after STATION PASS on d86da8800, the whole-range diff (check-lane-close.mjs --review-diff task-535: 102,945 characters, 7 paths) went through lens-input as one part (in-out-code-review-p1.txt, 103,757 characters); the code-review lens ran once with --context docs/reports/reviews/task-535/context-r3.md and the five sections. 2 findings (LOW 2; the lens also wrote one NIT and two REJECT lines, which the findings list does not count) in FINDINGS.md, none triaged or folded; verdict line PASS on code correctness. Task stays RUNNING: grounder owed.

2026-12-09 dated note (lane mcreport535, the close): the separate grounder Sonnet-Rule-O535 ruled output review round 1 at 76a025597: 2 ids, 2 CONFIRMED (2 LOW), 0 REJECTED, 0 CONFLICT; GROUNDER.md placed unedited by the save tool (6e0193705). Outcomes in TRIAGE.md: 2 LOW pile; check-lane-close.mjs --outcomes: checked 2 ids, exit 0. The four lane deviations (F4 fallback on the six o1/o2 cost rows; the five B12 why lines naming task-262 and task-276 for T8 task-506; fingerprints captured before task-97 folds; the two owner files in ~/Buildo-scratch/ids) are ALLOWED by the grounder. One review round; round 2 not owed (both LOW, piled, no code or test change). STATION PASS on d86da8800, after which only records changed. Acceptance 1 to 4 ticked; 5 (fingerprints on the tree merged with task-97) and 6 (fold after task-97, before task-132 launches) are met at the fold, which re-runs report-page-capture.ts twice and report-schema.mjs --write and --check on the merged tree and re-checks TG3, TG3b and the count line. Definition of Done 1 to 5, 7 and 8 ticked (6 is the orchestrator's MF-132 queue row on the board after the fold; 9 and 10 open). Not folded.

Dated note 2026-12-09 (orchestrator; grounder route ruling Sonnet-Rule-O535, hand-back saved at ~/Buildo-scratch/lanes-20261209/mcreport535/route-o535-foldorder.txt): this card was folded by the scheduled fold tool at 2e3c82828 (step 1 at 0fea30eff) before task-97 folded. The grounder's order sentence (after task-97, before task-132) was not met as written, with no harm: task-97 changes none of this card's files (in the report area only report-v2.decl.json and census/jobs.json), and at board 605683177 all 33 fingerprint lines match the board's report-page.json (aa8f1fa5b6e28dd7). task-132 is still LATER, so criterion 6 holds and is ticked now. Criterion 5 is ticked at the task-97 fold, once the post-fold check shows the 33 files current.

Dated note 2026-12-19 (task-535 · MF-132 · after the fold; RR-1204, operator, verbatim: "yes"; asked: may one line of one test be changed directly on the board, as a one-off, so the task-132 fold can finish): the fold of task-132 by the tool landed its step 1 (d7515a82f) and was refused at step 2 by the hook's tests, 1 failed of 2393: this card's test 'a bracket naming a BUILT card passes' (src/tests/surfaces/report-page.logic.test.ts) planted task-132 as its example of an open card before the bracket, and the task-132 close made that card BUILT. Test only: the planted open card is now task-135 (WAITS on the board and on the lane tip), with a dated comment and the prior value. Made directly on the board by the orchestrator as a one-off exception ruled by the operator (form of RR-1087, commit 3801978dc), checked by one separate grounder (Sonnet-DirectFix-132) before the commit; route ruled by Sonnet-Route-132-fold (a lane fix after the close is refused by R4, RR-0854; no hand fold, RR-0962).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Landed on wf2/mcreport535: 2e4bd59eb commit 0, prereg-MF-132-1 (round 267) with the card file; C1 red refused by the pre-commit related run (red.out, 7 failed); d86da8800 C2 green (175 passed): 103 task values and 22 why texts of report-page.json, the regenerated schema page (118 gaps, 94 with a task, 24 NO TASK, 12 task-132 retirements and 16 not a gap, over 146 rows), the 32 page goldens and the landing sample by the fingerprint line only, TG3, TG3b, the E-GAP re-pin, panel record MF-132.json; b0cc87292 STATION.pass (STATION PASS d86da8800); 76a025597 output review round 1; 6e0193705 grounder file and TRIAGE.md.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/lanes/2026-12-09/mcreport535/GROUNDER.md; triage docs/reports/lanes/2026-12-09/mcreport535/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
