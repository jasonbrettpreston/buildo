---
id: TASK-535
title: >-
  Report gaps table: every open field names an open card that owns it, or the
  ruling that holds it (tags only; RR-0997, RR-1000, RR-1001, RR-1005, RR-1007)
status: LATER
assignee: []
created_date: '2026-12-09T14:21:00Z'
updated_date: '2026-12-09T14:21:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies: []
priority: high
type: build
ordinal: 1007
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
What it brings: the Report gaps table on the schema page will, for every unfinished part of the approved report, name a card that is still open and owns it, or say NO TASK and name the ruling that holds it. Today 20 rows point at a parked cost-capture card, 8 at a finished card and 8 at a dead one, so the table no longer tells you who finishes the report. After this card, 106 of the 114 open parts name an open card. Two are held by your rulings (Option 8 cost, RR-0940; the laneway row, RR-0661 Q3). Six are owed with no card yet: the five From the side pictures (RR-1005) and the footer Sources sentence (RR-1001 item 6). A new check stops any tag from naming a dead or finished card again. Nothing on the page changes. It launches now and folds right after task-97, because every page golden pins the page table's fingerprint.

Files: backlog/tasks/task-535 - Report-gaps-table-every-open-field-names-an-open-card-that-owns-it-or-the-ruling-that-holds-it-tags-only-RR-0997-RR-1000-RR-1001-RR-1005-RR-1007.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-132-1.json, docs/reports/panels/MF-132.json, scripts/surfaces/_schema/report-page.json, scripts/analysis/report-schema.mjs, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/report-page-capture.ts, src/tests/fixtures/report-page/*.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/surfaces/report-page.logic.test.ts, src/tests/report-schema.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every waiting part and owed entry of report-page.json names, before any bracket, only cards whose status is not BUILT, DONE, DROPPED or MERGED and that carry no dead label; TG3 asserts it and fails on a planted BUILT card.
- [ ] #2 Every NO TASK gap names its ruling or says owed with its reason, and the NO TASK gap rows are exactly the 8 pinned: VIEW-S on o1 to o5, footer G2, o8 cost, and the lot laneway row.
- [ ] #3 The schema page count line reads "114 gaps, 106 with a task, 8 NO TASK, 12 task-132 retirements and 20 not a gap, over 146 rows."
- [ ] #4 Only task values change: no part or owed entry is added or removed, TG1, TG2, TG4 (63 owed by section) and P1 are unchanged, and report-schema.mjs --check passes.
- [ ] #5 The 32 page goldens and the landing sample differ only in their report-page.json fingerprint line, written by report-page-capture.ts on the tree merged with task-97.
- [ ] #6 The card folds after task-97 and before task-132 launches, and changes no file of task-531, task-532 or task-534.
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
PLAN-TAGS-v1.
Head read: wf2/board at 9186baf30f7a34a43941be52ba65c8e34d26d074 ("docs(137_mcqueue): board edits 2026-12-09 09:15").
- Since my first report (0606c7505) the board has changed one file only: the task-532 card.
- report-page.json is byte-identical: sha16 1834eae84f553fe3, the same value pinned in all 33 golden and landing-sample fingerprints.
- So every report-page.json line below holds at this head. report-schema.logic.test.ts:303 and report-page.logic.test.ts are unchanged too.
- I changed nothing, ran no tests and no Python, opened no env file, and made no git state change. No hook refused anything.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10
1: applies, the E-GAP count line (report-schema.logic.test.ts:303) moves once here, in C2; task-132, task-520 and task-485 each re-pin it again at their own folds (§7).
2: applies, docs/reference/maxbld-report-v2-schema.md is written by scripts/analysis/report-schema.mjs; the 32 page goldens and the landing sample are written by scripts/surfaces/report-page-capture.ts. All four are on the Files line (§6).
3: applies, commit messages name rows in words ("the cost rows of Options 1 to 5"); the only ids are task ids and MF-132, as the prereg allows.
4: applies, no line of the 33 files task-97 stages is cited. Their only change here is the one fingerprint line, re-read after the task-97 fold (§5).
5: not applicable, no page-table key, part or owed entry is added or removed: only task values change, so no response fixture or landing-sample fill moves.
6: not applicable, no file is added under the chk3 component globs (mobile/src/components/**, src/components/report/**, mobile/src/constants/report*).
7: applies, grep finds tag strings pinned only in src/tests/report-schema.logic.test.ts (E-GAP :303 and :310). TG1, TG2, TG4 and P1 in report-page.logic.test.ts hold unchanged (§4).
8: not applicable, the card reads no data source at run time and sets no flag; TG3 reads card front matter in the test only.
9: applies, report-page-capture.ts is the named writer of every golden and landing-sample member. All members except the report-page.json fingerprint line are carried over unchanged.
10: applies, the Files list is written once, in the card Description.
11: applies, the panel record and any loop round record are written once, last; a second write takes the next number.
12: not applicable, nothing on any screen changes at any width: no part is added, removed, re-worded or restyled.
13: applies, every NO TASK bracket names its ruling (RR-0940, RR-0661 Q3, RR-1005, RR-1001 item 6, RR-1001 item 3), or says "owed" with the reason.
14: applies, task-345's carried OP-2 (size-sheet Confidence stays NO TASK, RR-0868) is superseded here by RR-1001 item 3 (row 8 of the table).

## 1. What this card does
- It rewrites the `task` tags of report-page.json so that every waiting part and every owed entry names an open card that owns it, or reads NO TASK with the ruling that holds it.
- It regenerates the Report gaps table and adds a lock (TG3) so a tag can never again name a dead or finished card.
- It adds, removes and re-words no part. The page shows exactly what it shows today.

## 2. The rule, quoted
- src/tests/surfaces/report-page.logic.test.ts:145-152, TG2: "every task a tag names has a card on the board". It checks only that a card file exists:
`missing = ids.filter((id) => !cards.some((f) => f.startsWith(`${id} - `)))`
It does not check the card's status or its dead label, so a dead or BUILT card passes today.
- report-page.logic.test.ts:128-131, TG1: "every waiting part and every owed entry carries a task tag, and every owed entry a section".
- src/tests/report-schema.logic.test.ts:303, the count-line pin:
`'117 gaps, 66 with a task, 51 NO TASK, 6 task-132 retirements and 23 not a gap, over 146 rows.'`
- scripts/analysis/report-schema.mjs:
- :537 is the tag form, `TAG_RE = /^(task-\d+(, task-\d+)*|NO TASK)( \(.+\))?$/`.
- :580-581 set the classes: "(retire:" makes a retirement; a tag starting "NO TASK (not a gap:" is not a gap; every other row is a gap.
- :561 and :573 throw on a missing or malformed tag.
- docs/specs/02-web-admin/126_maxbld_surface_standard.md:1190: "Every waiting part and owed entry of report-page.json carries `task`: the card that owns the gap, or NO TASK, optionally with a bracket; NO TASK (not a gap: ...) keeps a row draft v3 does not draw. ... A card that closes a gap removes its tag in the same commit."
- task-345 card, :53: "Each row names the task that owns a gap, or says NO TASK ... so a gap with no task cannot be hidden or forgotten. Each later card that closes a gap removes that gap's tag in the same commit."
- task-345 card, :346: "Where no card wires a data item onto the page, the row says NO TASK with its data owner."
- The phrase "the card a tag names closes it" is PLAN-277's paraphrase (plan277/PLAN-277-handback.txt:133), not board text.
- Spec 136 has no line on the tag rule.

## 3. The row-by-row tag table
Columns: report-page.json line of the `"task"` value · section and brief (role for parts) · tag today · new tag · what makes it certain.

Every edit replaces the value on that one line, so no line in report-page.json moves.

### 3a. Owed entries (63 rows, lines 78 to 450)
1. :78 · options B4 · "task-485, task-502" → "task-485" · task-502 is BUILT; the picture wiring left is task-485's (PLAN-485 v7.3).
2. :84 · o3 D2 (ad after Option 3) · "task-216" → "task-132" · task-216 is dead (RR-0998); RR-1001 item 1 merges the work into the 12 cards; COVERAGE-MAP-20261209.md §4 R1 "the ad after Option 3 (from dead task-216)".
3. :90 · summary A4 · "task-485" · unchanged.
4. :96, :138, :180, :258, :342, :408 · GAL on o1, o2, o3, o4, o5, o8 · "task-485" → "task-525" · RR-0920 d split the gallery out to task-525; PLAN-485 v7.3:570 "GAL and BP are tagged task-525".
5. :102, :144, :186, :264, :414 · BP on o1, o2, o3, o4, o8 · "task-485" → "task-525" · same sources as row 4.
6. :108, :150, :192, :270, :348 · VIEW-S on o1 to o5 · "task-485" → "NO TASK (owed card: From the side is a saved image on every option, RR-1005; no views card yet)" · RR-1005 settles the kind; no views card exists; PLAN-485 v7.3:571 does not build it.
7. :114, :156 · B9.22 on o1, o2 · "task-520" · unchanged.
8. :126, :168, :246, :330 · R+15.C (size-sheet Confidence) on o1 to o4 · "NO TASK (no confidence stored, RR-0868 OP-2)" → "NO TASK (not a gap: removed by RR-1001 item 3)" · RR-1001 item 3 (and RR-0997).
 - These are owed entries, so no part exists to remove.
 - They are retagged, not deleted. Deleting would shift every section line and break P1 (report-page.logic.test.ts:72) and TG4.
9. :120, :162 · B9 note 1 on o1, o2 · "NO TASK (no stored field holds the floor-area limit sentence)" → "task-132" · RR-1007 item 1.
10. :132, :174, :252, :336 · B13 Building bigger title on o1 to o4 · "NO TASK (wording, open item 19)" → "task-132" · RR-1007 item 1.
11. :198, :204, :210, :216, :222, :228 · o3 B17, B9.2, B9.11, B9.21, B9.14.1, R+15 · "task-132" · unchanged.
12. :234 · o3 B9.22 · "task-132" → "task-520" · RR-0871 option A; PLANNER-132 item 9; PLAN-520-v2:60.
13. :240 · o3 ROOF · "task-132" → "task-132, task-277" · task-277's card note of 2026-12-04 (RR-0793, RR-0631) gives it the block's size and cost; PLAN-277 §3.3; task-132 builds the o3 section the block sits in.
14. :276, :282, :288, :294, :300, :306 · o4 B17, B5, B6, B7, B9, B10 · "task-132" · unchanged.
15. :312 · o4 ROOF · "task-132" → "task-132, task-277" · same sources as row 13.
16. :318 · o4 SUITE · "task-132, task-289" → "task-132" · RR-1001 item 1; COVERAGE-MAP §4 R1 absorbs task-289's Option 4 part.
17. :324 · o4 B9.22 · "task-132" → "task-520" · same sources as row 12.
18. :354, :372 · o5 GS-HS, R+22 · "task-135, task-78" → "task-135, task-134" · RR-1000 item 4 merges task-78 into task-134; PLAN-134 handback:1.
19. :360 · o5 GS-SS · "task-135, task-78, task-289" → "task-135, task-134" · RR-1000 item 4; RR-1001 item 1 with COVERAGE-MAP R6, which absorbs task-289's Option 5 part.
20. :366 · o5 GS-SC (suite cost) · "task-135, task-78" → "task-135, task-277" · RR-1000 item 3 (the one standard cost card); PLAN-277 §3.3.
21. :378 · o6 B17 · "NO TASK (held: RR-0060)" → "task-135" · RR-1001 item 2 (Option 6 built as the mock draws it); COVERAGE-MAP R6.
22. :384, :390, :402 · o7 REN, REN-UB, R+24 · "task-138, task-137, task-78" → "task-138, task-191" · RR-1000 item 4 merges task-137 into task-138; PLAN-138-191 §3 (page) and §2 (engine).
23. :396 · o7 RIMG · "task-138, task-137, task-78" → "task-138" · RR-1000 item 4; PLAN-138-191 §3.
24. :420, :426, :432, :438, :444 · o8 R+31, B8, B17, ROOF, B5 · "task-186, task-187" → "task-186" · task-187 is dead (RR-0998); task-186 is the live increment-8 card. A later Option 8 page card retags these.
25. :450 · footer G2 (Sources sentence) · "NO TASK (not a gap: ruled, fe.64, task-127)" → "NO TASK (owed: RR-1001 item 6 shows the sources sentence; no card carries it)" · RR-1001 item 6 overturns fe.64.
 - PLAN-532-v2 §H does not carry it. Its open item 5 defaults to no page-table change, and RR-1004 holds task-532 to phone files.
 - No other plan carries it either. The row becomes a gap with no card.

### 3b. Parts (83 rows, lines 1103 to 3840)
26. :1103, :1906 · o1, o2 B9.16 above.row.value (face Sides) · "task-520" · unchanged.
27. :1224, :2027 · o1, o2 B7 cost.badge · "NO TASK (not a gap: v3 draws no such row)" → "task-132 (retire: RR-0997, one cost form)" · RR-0997.
  - PLAN-277 §2, PLAN-532-v1 Q2 and COVERAGE-MAP R1 all put the removal on Options 1 to 4 on task-132.
  - Tag only: task-132 removes the part.
28. :1248, :2051 · o1, o2 B7 cost.rate · same change as row 27 · same sources.
29. :1595, :2404 · o1, o2 B10.5 · same change as row 27 · same sources.
30. :2647, :2673, :2954 · o3 B7 cost.badge, B7 cost.rate, B10.5 · "task-132 (retire: v3 draws no such row)" → "task-132 (retire: RR-0997, one cost form)" · RR-0997; reason text only.
31. :1241, :2044, :2666, :3119, :3238 · B7 cost.value on o1 to o5 · "NO TASK (data: task-214)" → "task-277" · RR-1000 item 3; RR-1001 item 5; PLAN-277 §3.3.
32. :1547, :1559, :1571, :1583 (o1), :2356, :2368, :2380, :2392 (o2), :2906, :2918, :2930, :2942 (o3) · B10.1 to B10.4 cost.row.value · "NO TASK (data: task-214)" → "task-277" · same sources as row 31.
33. :3329 · o6 B7 cost.value · "NO TASK (data: task-214)" → "task-277, task-300" · PLAN-277 §1: the Option 6 values wait for MB-107, which is task-300 (LATER, live).
34. :3411 · o7 B7 cost.value · "NO TASK (data: task-214)" → "task-277, task-138" · PLAN-277 §3.1 declares the Option 7 keys; task-138 binds them.
35. :3502 · o8 B7 cost.value · "NO TASK (data: task-214)" → "NO TASK (held: RR-0940, Option 8 cost waits)" · RR-0940 ("Option 8 should wait").
36. :1614, :2423, :2973 · o1 to o3 B10 cost.panel.note · "NO TASK (cost wording, open item 24)" → "task-277" · RR-1007 item 2.
37. :1621, :2430, :2980 · o1 to o3 B10 cost.panel.ver · "NO TASK (no cost date stored, open item 24)" → "task-277" · RR-1007 item 2.
38. :1643, :2452, :3002, :3136, :3255, :3346, :3519 · B12 bigger.answer on o1, o2, o3, o4, o5, o6, o8 · "NO TASK (data: task-188)" → "task-262, task-276" · RR-1007 item 3.
39. :3428 · o7 B12 bigger.answer · "NO TASK (data: task-188)" → "task-138" · RR-1007 item 3 as it was put to him (task-138 for Option 7). PLAN-138-191:37 holds this answer on the page.
40. :1655, :2464 · o1, o2 B13 bigger.how.steps · "NO TASK (How? steps, open item 19)" → "task-132" · RR-1007 item 1.
41. :3214, :3226 · o5 B6 size.badge, size.value · "task-135, task-78" → "task-135, task-134" · RR-1000 item 4.
42. :3305, :3317, :3358 · o6 B6 size.badge, size.value, B14 nbr.answer · "NO TASK (held: RR-0060)" → "task-135" · RR-1001 item 2.
43. :3387, :3399 · o7 B6 size.badge, size.value · "task-138, task-78" → "task-138, task-191" · RR-1000 item 4; PLAN-138-191 §2.
44. :3478, :3490, :3531 · o8 B6 size.badge, size.value, B14 nbr.answer · "task-186, task-187" → "task-186" · task-187 is dead (RR-0998).
45. Unchanged parts (28):
  - :1428, :1440, :2237, :2249 · B9.12 and B9.13 · not a gap.
  - :1482, :2291 · size-sheet Sides · not a gap.
  - :1607, :2416, :2966 · B10.6 · not a gap.
  - :1676, :2485, :3023, :3157, :3276, :3449 · neighbours fallback · not a gap.
  - :2640, :2659, :2697, :2735, :2841, :2884 · o3 · "task-132".
  - :2805, :2853, :2877 · o3 B9.6, B9.8, B9.10 · "task-132 (retire: v3 draws no such row)".
  - :3643 · F8 · "NO TASK (held: RR-0661 Q3)".
  - :3840 · H0 · MF-19, not a gap.

### 3c. Totals
- Tags changed: 103 of 146 (48 owed entries, 55 parts). Unchanged: 43.
- Cards named after the change: task-485, 525, 520, 132, 277, 135, 134, 138, 191, 186, 300, 262, 276. Each is LATER or WAITS, and none carries the dead label (read at this head).
- No tag names task-187, 216, 502, 78, 137, 289, 214 or 188 any more.

### 3d. The count line, recomputed
- Not a gap, 20: B9.12/13 (4), size-sheet Sides (2), B10.6 (3), neighbours fallback (6), H0 (1), R+15.C (4).
- Retirements, 12: o3 (6, of which 3 are cost parts) and the o1/o2 cost parts (6).
- Gaps: 146 − 20 − 12 = 114.
- NO TASK gaps, 8: VIEW-S (5), G2 Sources (1), o8 cost (1), laneway (1).
- With a task: 114 − 8 = 106.
- The new line: "114 gaps, 106 with a task, 8 NO TASK, 12 task-132 retirements and 20 not a gap, over 146 rows."

The 8 that stay NO TASK:
- 2 are held by a ruling: RR-0940 (Option 8 cost) and RR-0661 Q3 (laneway).
- 6 are owed with no card:
- VIEW-S ×5: RR-1005 settles the kind, but no views card exists yet.
- G2 Sources ×1: RR-1001 item 6 rules it shown, but no card carries it.

## 4. Tests first
Written and staged alone in C1. The pre-commit related run refuses the commit, and the failing lines are saved to docs/reports/lanes/<date>/<lane>/red.out (that path is always allowed).

1. New TG3 in src/tests/surfaces/report-page.logic.test.ts: "a tag names only open cards".
 - For each waiting part and owed entry, take the task ids before the first " (" only, so the bracket is excluded. Read each card's front matter from backlog/tasks.
 - Fail when the status is BUILT, DONE, DROPPED or MERGED, or when the labels include dead.
 - At this head it is red on task-187 (dead), task-216 (dead) and task-502 (BUILT).
 - Planted case: a clone whose first owed entry names a BUILT card fails.
 - Second planted case: a NO TASK bracket naming a BUILT card passes, because brackets are not read.
2. New pinned list (TG3b): the NO TASK gap rows, exactly 8, each as section, brief and tag:
 - o1 to o5 VIEW-S
 - footer G2
 - o8 B7 cost.value
 - lot F8
 - A ninth NO TASK gap then needs a re-pin with its reason.
3. E-GAP re-pin in src/tests/report-schema.logic.test.ts:303, with a dated note above it giving the prior pin:
 - The count line becomes "114 gaps, 106 with a task, 8 NO TASK, 12 task-132 retirements and 20 not a gap, over 146 rows."
 - The "Size sheet notes" expectation at :310 now ends "| task-132 |" on o1 and o2.
 - New expectations: no row contains "task-187", "task-216", "task-502" or "data: task-214".
 - The o1/o2 Sides expectation (task-520) is kept.
4. Unchanged and must stay green: TG1, TG2, TG4 (63 owed, by section), P1, and the two capture-equals tests (report-page.logic.test.ts:260-266, web-landing.logic.test.ts:367-373) once re-captured.

## 5. Steps, commits and fold order
- C0 (records): prereg-MF-132-1.json, committed alone with the card file, as task-345 commit 0 did (96c3c9395).
- The orchestrator first claims ~/Buildo-scratch/ids/MF-132 and the next free round id by mkdir. round-266 is named by PLAN-485 and PLAN-277; take the first free id above it.
- C1 (red): the tests of §4 alone, refused.
- C2 (green):
1. Edit the 103 tag values in report-page.json, in place.
2. Run `node scripts/analysis/report-schema.mjs` to regenerate the md, then `--check` (RS-0 to RS-11 PASS).
3. Run report-page-capture.ts at the lane head. Only the report-page.json fingerprint line of the 32 goldens and of web_landing.sample.json moves.
4. Tests green; the panel record last.
- Launch: now, on the Report lane, which is idle (the running lanes are 97 Engine, 531 Phone, 534 Records).
- Fold: right after task-97, and before task-132 launches.
- task-97 stages all 33 fingerprinted files. Their report-v2.decl.json hash line sits next to the report-page.json hash line (for example entered_used.web.json:3570-3571), so the merge conflicts.
- The fold re-runs report-page-capture.ts and report-schema.mjs on the merged tree (Spec 137 §7.4): a fingerprint-only re-capture. Then the suite runs.
- Folding before task-97 would force a re-capture onto task-97's staged set, which is in review. Not done.
- Files of task-531 and task-534: none touched.
- task-532 (RR-1004) owns src/tests/fixtures/report-page/props/. This card's golden entry is the glob src/tests/fixtures/report-page/*.json, which does not reach props/.

## 6. Generated outputs and their generators
- docs/reference/maxbld-report-v2-schema.md ← scripts/analysis/report-schema.mjs (not changed).
- Its other outputs (.schema.json, .types.ts, .sample.json) carry no tags and do not move. `--check` proves it.
- src/tests/fixtures/report-page/*.json (32 files) and scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json ← scripts/surfaces/report-page-capture.ts (not changed). Fingerprint line only.
- Not moved:
- src/tests/fixtures/report-page/props/*.mobile.json and the tranche-1 goldens: report-page.json is not one of their fingerprint inputs.
- report-presentation.json and page-text.json.

## 7. What each waiting planner is told
Every report-page.json line number in every plan stays valid, because the edits are in place. Only report-schema.logic.test.ts:303 moves down, by the lines of the dated note; re-read it.

- **task-132 (PLANNER-132):**
- B9.22 on o3/o4 already reads task-520. Drop replacement item 9 and the :177 retag.
- New scope:
  - the ad after Option 3 (:84);
  - note 1 on o1/o2;
  - the Building bigger title on o1 to o4;
  - the How? steps on o1/o2 (RR-1007 item 1);
  - removing the cost badge, the per-sq-ft line and B10.5 on o1 to o3 (tags now "(retire: RR-0997, one cost form)"). This overtakes its handback:205 question.
- ROOF is shared with task-277. SUITE no longer names task-289.
- New count-line baseline (§3d).
- **task-277 (PLAN-277):**
- The 20 "data: task-214" rows already read task-277, or "task-277, task-300", "task-277, task-138", or the RR-0940 hold on Option 8. Its §3.3 retag bullet becomes "remove each task-277 tag as the part binds".
- The cost wording and date rows (six) are now its scope by RR-1007 item 2. Drop that §3.5 exclusion.
- ROOF reads "task-132, task-277".
- Its MF-131 is also named by task-532 and MF-132 is taken here, so it takes the next free id.
- PLAN-532-v2 §H names task-277 for the RR-0997 removal, while the tags and PLAN-277 §2 name task-132 on Options 1 to 3. Whichever card folds first removes the parts and their tags.
- **task-485 (PLAN-485 v7.3):**
- B4, GAL and BP are already in the form v7.3:568-572 asserts, so its retag edits become no-ops.
- VIEW-S now carries the RR-1005 bracket, not v7.3's "kind unruled" text. Update that assertion.
- Its "18 rows tagged task-485" (:168) is now 2 (A4, B4).
- **task-520 (PLAN-520-v2):** the :60 and :67 premise (B9.22 on o3/o4 tagged task-132) is resolved. New E-GAP baseline.
- **task-532 (PLAN-532-v2):**
- No tag names it, and nothing in its card changes.
- The G2 Sources row is owed, with no card. Its open item 5 stays as it is.
- **task-134, task-135, task-138, task-191, task-262, task-276, task-186, task-300:** each is now named by the tags listed in §3. Each card that closes a gap removes its tag in the same commit.
- **task-534 (Records):** after the fold the table no longer names task-187, task-216 or task-127. DEAD-CHECK.md:58, :63 and :67 lose that hold; other holds may remain.

## 8. Not built
- No part is added, removed or re-worded. The parts are removed later by task-132 (cost parts on o1 to o3; the cost.panel parts) and task-277; the owed entries go with the cards named.
- The R+15.C owed entries are not deleted (see row 8). The B5 mock still draws the Confidence row: mock lane.
- G2 Sources: no card. It needs a card or a ruling naming one.
- VIEW-S: no card until the views card exists (RR-1005, RR-1006).
- No Option 8 page card.
- No Spec 126 dated note. TG3 enforces the existing sentence at Spec 126:1190. If a note is wanted, it rides with the RR-1007 handbook card.
- No queue-row text: the orchestrator writes it (RR-0690 decision 4).
- No card is merged, dropped or relabelled.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-09 (board record by the orchestrator): PLAN-TAGS-v1 placed as the planner handed it back (read at board head 9186baf30; saved at ~/Buildo-scratch/lanes-20261209/plan-tags/PLAN-TAGS-v1.txt, hand-back PLAN-TAGS-v1-handback.txt). Rulings: RR-1007 (operator, verbatim: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design.  Also the search and others . yes to all"), RR-1000, RR-1001, RR-1005, RR-0997. The Description, the list of changed paths and the six acceptance criteria are the planner's texts, placed through the card tool. Queue id MF-132 claimed in ~/Buildo-scratch/ids/MF-132. Ordinal 1007 (the planner named 1008, which is in use). No dependency is set, by the planner's finding on the next-card list; the order (fold right after task-97, before task-132 launches) is in the Description, criterion 6 and plan section 5.
<!-- SECTION:NOTES:END -->
