# Seat report: integration, round 1, task-535 PLAN-TAGS-v1

Head read: wf2/board at 9186baf30f7a34a43941be52ba65c8e34d26d074. report-page.json sha16 is 1834eae84f553fe3, as the plan says. task-97 worktree HEAD is 6dd806cd0, with 144 staged files. Nothing was changed, run or opened, and no hook refused anything.

### integration#1 HIGH: backlog/tasks/task-535 - Report-gaps-table-...-RR-1007.md:205 "- New expectations: no row contains "task-187", "task-216", "task-502" or "data: task-214"." The planned E-GAP assertion cannot go green. report-schema.mjs:675 prints each row as `| section | element | why | task |`, and the `why` text stays untouched. report-page.json:3479 and :3491 (o8 B6 size.badge and size.value) read "why": "task-186 and task-187: Increment 8 (the sixplex) is not built". Those two rows would still contain task-187. Smallest fix: either assert on the last cell (the Task column) only, or add the `why` edits of integration#2 to the Files-line scope.

### integration#2 HIGH: scripts/surfaces/_schema/report-page.json:3503 "why": "task-214: no scenario cost run yet (parcel_cost_menu scenario keys; J10 run on the operator GO); RR-0656 item 2" The schema page prints the `why` as "Waiting on", next to the new Task column. A jq/grep count finds 20 `why` strings that still name task-214 (8), task-188 (5), task-78 (2), task-186/187 (2), task-289 (2) or task-127 (1). Three more `why` texts contradict their new tags.
- :451 G2 reads "left off the page as ruled (fe.64; task-127)", but the new tag says owed under RR-1001 item 6.
- :127 R+15.C reads "no card owns it (RR-0868 OP-2)", but the new tag says removed by RR-1001 item 3.
- :109 VIEW-S reads "judgement: task-485 holds the pictures", but the new tag says no card.
The table would therefore still send a reader to dead or finished cards, which is the Description's own problem. AC #4 "Only task values change" blocks the fix. Smallest fix: allow `why` text edits on these rows, name them on the Files line (same file), and give the plan a row list for them.

### integration#3 HIGH: backlog/tasks/task-485 - McReport-card-2-pictures-and-concept-images-main-image-concept-carousel-blueprint-link.md:109 "- [ ] #6 The page table changes only as follows: A4 and B4 closed; GAL and BP on task-525; VIEW-S "NO TASK (side-elevati" The task-485 card still asserts the old VIEW-S text, "kind unruled" at :622, :80 and :109. Task-535 writes a different RR-1005 text on the same five lines. When task-485 folds, report-page.json conflicts. The file is outside the generated set, so backlog-fold.mjs:540 R9 refuses. Task-485's own test would also assert the wrong text. The task-535 card only says "Update that assertion" (card :255). Smallest fix: before launch, the orchestrator edits task-485 AC #6 and :622 to the RR-1005 text (GAL and BP edits are identical on both sides and merge cleanly). The card :178 "146 rows" and the :305 E-GAP citation are re-read at 485's fold.

### integration#4 MED: src/tests/surfaces/report-page.logic.test.ts:145 "describe('TG2 task-345: every task a tag names has a card on the board', () => {" The new TG3 reads card front matter by fs from the test, as TG2 already reads the directory. This couples the suite to board state. A card moving to BUILT, DONE, DROPPED or MERGED, or gaining a `dead` label, turns the suite red.
- The pre-commit related run cannot catch it, because there is no import edge from the test to the card.
- The cause can be a board-only commit that touches no report-page.json.
- Cards that will plausibly go BUILT next:
  - task-485 (LATER) holds the A4 and B4 tags, and its card :785 says "A4 and B4 closed", so it removes them in its own commit.
  - task-520 (LATER) holds 8 tags (B9.16 and B9.22 on o1 to o4), and its card :70 says "Element ids delivered: B9.16 above.row.value (o1 to o4), B9.22 (o1 to o4)", so it removes them in its own commit.
  - task-132 (LATER) holds about 20 tags after this card. Its card :149 plan is pre-535 and says nothing about removing tags in the same commit. Plan §7 only says "each card ... removes its tag".
  - task-97 is named by no tag, so its fold is unaffected.
  - task-534's Files line names the task-138 card (6 tags) and "dead cards checked". A relabel or status change there flips TG3.
- Smallest fix: add one line to every named card's plan saying "remove the tag in the same commit, and re-pin E-GAP". Also add a TG3 failure message naming the card and the tag line.

### integration#5 MED: backlog/tasks/task-132 - 3.4-Houseplex-detached_houseplex_2_4-ordered-headline-list-in-row-presentation.json-....md:149 "2. Page table (scripts/surfaces/_schema/report-page.json):" The task-132 card text (:149 onward, with the B9.22 retag item and the cost parts) still pre-dates this card. Plan §7 only tells the planner in a handback, not on the card. Task-132's fold also re-pins the count line at report-schema.logic.test.ts:303 and report-page.json rows, so it must start from the post-535 tree. The ordering rule "before task-132 launches" exists only in the 535 card. Smallest fix: a dated note on task-132 saying it is blocked until the 535 fold, with the new count baseline.

### integration#6 MED: .cursor/MCFRONTEND-QUEUE.md:5 "This file is the ONE source of MF task ids. A task not listed here is not done. Next free id: **MF-130**" The card's DoD #6 requires the queue row in the same commit, and MF-132 has no row. The Files line omits the queue file, though task-132's Files line names it. Plan §8 says "the orchestrator writes it". If the row lands in the lane commit it is outside the Files line, and if it lands later on the board, the DoD line is false. Smallest fix: name the file on the Files line, or record on the card that the row is a board-only edit after the fold.

### integration#7 LOW: backlog/tasks/task-535 - Report-gaps-table-...-RR-1007.md:262 "- **task-534 (Records):** after the fold the table no longer names task-187, task-216 or task-127. DEAD-CHECK.md:58, :63 and :67 lose that hold" I found no DEAD-CHECK.md at the board head (`git ls-files`) or under ~/Buildo-scratch, so the three cites are unverifiable here. The page table also still names task-127 in the G2 `why` (integration#2). Smallest fix: give the repo-relative path, or drop the line numbers.

### integration#8 LOW: src/tests/surfaces/report-page.logic.test.ts:71 "entries holding R+15.C (Options 1 to 4), which stay owed after task-522 (NO TASK, RR-0868 OP-2); prior plant: the only owed entry holding F2.1." This comment goes stale once row 8 retags R+15.C as not a gap (RR-1001 item 3). The plan does not list it. Smallest fix: a dated note on this comment in C2 (the file is already on the Files line).

### integration#9 NIT: backlog/tasks/task-535 - Report-gaps-table-...-RR-1007.md:19 "Files: backlog/tasks/task-535 - ..., scripts/analysis/bylaw-validation/coa-expected/prereg-MF-132-1.json, docs/reports/panels/MF-132.json, scripts/surfaces/_schema/report-page.json, scripts/analysis/report-schema.mjs, docs/reference/maxbld-report-v2-schema.md, scripts/surfaces/report-page-capture.ts" The Files line lists report-schema.mjs and report-page-capture.ts, but plan §6 says "(not changed)" for both. Listing them licenses edits the card does not intend. Smallest fix: keep them, but add "run only" to the card, or drop them. Red evidence (docs/reports/lanes/<date>/<lane>/red.out) is allowed by hook and needs no entry.

## What checks out

**Readers of the page table.**
- The `task` field is read only by report-schema.mjs:537-581, the TG1/TG2/P1/TG4 tests in report-page.logic.test.ts, and the E-GAP test (report-schema.logic.test.ts:303 and :311). All are on the Files line.
- The other readers of report-page.json (project.ts, core.ts, data.ts, lot-view-rule.ts, tracked.ts, the 11 other tests, and the F14 descriptors and census) read structure only. No `.task` read exists in src/lib, src/components or scripts/surfaces.
- No mobile file reads report-page.json.

**Fingerprint and registry pins.**
- PAGE_FP_FILES (report-page-capture.ts:26) is the only pin of the page sha. It is carried in exactly 32 goldens plus web_landing.sample.json, 33 files, all with 1834eae84f553fe3. A repo-wide grep finds no other pin.
- The props goldens (src/tests/fixtures/report-page/props/*.mobile.json) carry no fingerprint and no page text.
- The tranche goldens use FP_FILES, which does not include report-page.json.
- docs/reports/generated/127-surface-registry.md has no page pin. The plan is right that rule-lists-by-kind.md does not move here, because there is no Spec 126 note, unlike task-345.
- The decl and seed hashes are unrelated.

**Fold behavior.**
- REBUILT_MEMBERS (backlog-fold.mjs:551) lists `fingerprint` and `rendered_tree` for golden and landing. In resolveGenerated, a lane that changed only those members resolves to the board side, so task-97's both-sides fingerprint conflict does not refuse. The fold then re-runs the writers.
- The md is not in a family, so it also takes the board side and is regenerated.
- task-97's 144 staged files are 32 goldens, web_landing.sample.json, project.ts, the decl, parcels-tracked.infra.test.ts and others. None is report-schema.mjs, the schema md or a tag test.
- task-531, task-532 and task-534 Files lines have no report-page.json, fixture or schema-md path. task-532 owns props/, which the glob does not reach.

**Line numbers.** I checked about 50 row line numbers from sections 3a and 3b against the file, including section and brief/role through the section ids. These are all correct, for example :78, :84, :120, :126, :318, :360, :450, :1224, :1241, :1547, :2647, :2906, :3329, :3411, :3502, :3643 and :3840. The count of 146 tag lines is correct, as are the 63 owed entries and 83 waiting parts.

**Counts.**
- Current tag-value tallies match the plan's row groupings exactly.
- 48 owed and 55 part rows change, 103 in all, and 43 stay.
- New not-a-gap is 23 − 1 (G2) − 6 (cost rows) + 4 (R+15.C) = 20.
- Retirements are 6 + 6 = 12.
- Gaps are 146 − 20 − 12 = 114.
- NO TASK gaps are VIEW-S 5 + G2 + o8 cost + F8 = 8, so 106 have a task.
- The count line of AC #3 follows from report-schema.mjs:580-581.
- No two rows share a `(section, brief, role, why)` key, so retagging cannot dedupe a row and break the 146.

**Cards.** All 13 named cards are LATER or WAITS and none carries a `dead` label. task-187 and task-216 are `dead`, task-502 and task-188 are BUILT, so TG3 is red at this head as the plan says. The brackets after the retag hold no task ids, so TG2's whole-tag scan stays green. Spec 126:1190 exists.
