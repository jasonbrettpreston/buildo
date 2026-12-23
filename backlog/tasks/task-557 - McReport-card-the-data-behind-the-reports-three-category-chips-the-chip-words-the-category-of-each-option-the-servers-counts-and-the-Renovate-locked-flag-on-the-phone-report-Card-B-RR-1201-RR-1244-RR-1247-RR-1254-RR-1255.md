---
id: TASK-557
title: >-
  McReport card: the data behind the report's three category chips: the chip
  words, the category of each option, the server's counts and the Renovate
  locked flag, on the phone report (Card B; RR-1201, RR-1244, RR-1247, RR-1254,
  RR-1255)
status: LATER
assignee: []
created_date: '2026-12-21T18:12:00Z'
updated_date: '2026-12-23T01:31:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - 6c
  - R09
  - McAdopt
milestone: m-3
dependencies:
  - TASK-556
priority: high
type: build
ordinal: 228210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McReport card: the data behind the report's three category chips: the chip words, the category of each option, the server's counts and the Renovate locked flag, on the phone report (Card B; RR-1201, RR-1244, RR-1247, RR-1254, RR-1255)

What it builds: the data the three category chips need; it draws nothing. The chip words New Build, Renovate Existing and Rental Build as page-text keys (RR-1247). A fixed category on each option section. The count for each category, calculated by the server over what the lot draws (RR-1201). The Renovate locked flag, true until house details are stored: before details the Renovate chip's data is the lot's renovation count with the lock, 6 on a lot that draws all six (RR-1254). The short titles for the top bubble. The counts carried on the page the phone reads, for the loading screen.

Not on this card: anything drawn (the chips, the count display, the locked and unlocked words, the loader closing: Cards C2 and D, task-537); the house-details page, its flags and form (task-556); the renovation sections (task-138, task-554); lot-detail refs, the model key and the corner or lane flags (the engine cards, by the route grounder's ruling of 2026-12-21, pending the operator's word); share controls; any web report change beyond the shared page table, the regenerated landing sample and its pins (RR-1255).

Design source: the approved phone report mock (the chips, their counts and the lock), ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v28.html.

Size, ruled at registration (RR-1238; route grounder Sonnet-Route-CardB, 2026-12-21, ~/Buildo-scratch/plan-phone-adoption-20261216/cardB/ROUTE-RULING-CARDB.txt): one card, not split; expected about 245,000 bytes of review diff, range 165,000 to 335,000; stop 376,000 (the grounder's derivation; a separate grounder rules any new figure at the stop). Re-measured at plan time on the tree that holds the folded task-556.

Order: planned only after task-556 folds; the Files line, the flag names and every pin are taken at plan time from the folded tree, so none is written here. Ids claimed in ~/Buildo-scratch/ids: MF-145, FE-75, round-286. No migration.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
Standard: docs/specs/02-web-admin/mcadopt-standard.md

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-145-1.json, docs/reports/panels/MF-145.json, docs/reports/red-evidence/MF-145/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-page.schema.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, scripts/analysis/report-schema.mjs, src/lib/report-projection/counts.ts, src/lib/report-projection/project.ts, src/lib/surfaces/report/core.ts, src/lib/parcels/lookup-flow.ts, src/app/api/parcels/lookup/types.ts, mobile/src/lib/schemas.ts, src/tests/report-categories.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, mobile/__tests__/schemas.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, docs/reference/maxbld-report-v2-schema.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/02-web-admin/mcadopt-standard.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The chip words are page-text keys, read and never typed in a client (fe.31).
- [ ] #2 Every option section has exactly one category; a pin fails on none or two, with a planted twin.
- [ ] #3 The counts are made on the server from what the lot draws; the client counts nothing (fe.05); a hidden option is in no count; a lot with five renovation options gives 5, not 6.
- [ ] #4 Before house details are stored the renovation count is the count for the lot and locked is true; after details locked is false and the count is unchanged (RR-1254).
- [ ] #5 The locked function is total and pinned over its input states, including a lot marked empty only.
- [ ] #6 The counts field is in both strict schemas, the server one and the phone one, with a parse test in both directions.
- [ ] #7 Every new part is placed or listed as not shown on the phone; the phone report draws every state without a throw.
- [ ] #8 The web report and the landing sample keep passing: the sample is rebuilt and each pin is re-pinned with its prior value in a dated comment.
- [ ] #9 The decisions register row and the dated spec notes are recorded; every generator check passes.
- [ ] #10 The checklist stages A to F are in the plan (RR-1242).
- [ ] #11 The operator sees nothing new on the page; the records say so.
- [ ] #12 Owed rows go on existing cards (RR-1018).
- [ ] #13 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- [ ] #14 M2: not applicable: this card adds the chip data and draws nothing; the chips, counts and lock are drawn by later cards (Description, Not on this card).
- [ ] #15 M3: report-schema.mjs --check green with one category on every option section and the counts field declared; RS-13 strict for each option it touches once task-560 has landed RS-13.
- [ ] #16 M4: the three chip words are page-text keys and every count is served by the server; no word or number is typed in a binding.
- [ ] #17 M5: lines added and removed in mobile/src, src/lib and src/components are reported, with what was deleted and reused (the existing page table, schemas and landing sample generator).
- [ ] #18 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- [ ] #19 M7: the diff holds no mock page file, mock-only text or trial data; the chip words come from page text, not from the mock file.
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
PLAN-557-v1 (lane mcchips557; MF-145, FE-75, round-286; board head 0d1a01f210e252bf11cf72829df17c05c447699f, every cite re-read at this head)

## 0. Basis

- Card: task-557.
- Scope ruling: Scope-Grounder-H6, A4-SCOPE-RULING.txt. It is binding except where RR-1312 replaces it (section 2.3).
- Standard: docs/specs/02-web-admin/mcadopt-standard.md, applied whole.
- Mock and table pinned as in the Description.

Ruling quotes, copied with rule-lists.mjs quote:

Ruling: RR-1312 "1. count roof forms"
Ruling: RR-1254 "6 with a lock like the mock"
Ruling: RR-1247 "Rental Build like in the MOCK"
Ruling: RR-1201 "yes, 6,6,4 is correct - this should be calculated by the server and subject to change depending on the lot"
Ruling: RR-1175 "Counting should be 6,6,4."
Ruling: RR-1301 "Garden Suite + House is hidden until turned on"
Ruling: RR-1255 "Let's stick with the phone report."
Ruling: RR-1303 "Let's sign off on the mock"
Ruling: RR-1313 "2. yes - as long as this was validated"
Ruling: RR-1238 "seperating a card after the plan"
Ruling: RR-1242 "are A thru F in the plan"
Ruling: RR-1221 "all the tasks need to be done"
Ruling: RR-1018 "you ned to find an existing card and add"
Ruling: RR-1292 "that we can reverse later if I disagree"
Ruling: RR-1311 "make the decision - inform me and make it reversible"
Ruling: RR-1244 "Yes, card B is a go."

Mock quotes, copied with rule-lists.mjs quote:

Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "With the sample data they read 6 / 6 / 4."
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "a hidden option is in neither the list nor the count"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "var CAT_ORDER = ['nb', 'ren', 'rent'];"

Rules the work rests on. Each is read RULED in Spec 135 at the head and goes into prereg rules[]:
- FE-05: single source, no maths in the UI.
- FE-18: every field binds to the table.
- FE-31: descriptor and content.
- FE-34: the one page tree contract.
- FE-74: the house details lock.

FE-48 (no mock page text in the repo) is OWED. It is named in words only and is not in rules[].

Principles served: P4 single source (the server counts), P5 honest display (a hidden option is in no count), P6 same everywhere (one page table for phone and web).

Database: adds no table. The card adds page-table data, one response key and pure server functions; nothing is stored and no migration or dev database write is made.

## 1. Checklist A to F (RR-1242; each item names the section that meets it, then its result line)

**A. Before the planner**
- A1 Size at registration (Description; section 9). Result: registered at 245,000 expected, 165,000 to 335,000, stop 376,000 (RR-1238). The A1 file priced 148,000 / 316,000. Re-priced here at 127,100 expected and 170,300 high, roof forms included. One card.
- A2 Readers gathered first (section 6). Result: plan-readers on the ruled Files line at the folded board ef672dd89 gave A2-READERS-tool-folded.out, 3,559 lines: 103 importers, 89 tests, 2,890 snapshot or golden, 308 count or pin, 151 generated outputs. Head 0d1a01f21 moved only the queue docs since then, so the list holds. This plan adds one test path found by grep (src/tests/admin-report-preview-live.logic.test.ts:557), which is already a reader in the list.
- A3 Ids (section 5). Result: MF-145, FE-75 and round-286 are claimed in ~/Buildo-scratch/ids. Each is free at the head: no panels/MF-145.json, no red-evidence/MF-145, no prereg-MF-145-*.json, and Spec 135 line 17 reads `FE-75`.
- A4 Scope ruled before the planner (section 2). Result:
- Scope-Grounder-H6 ruled the 11 points at 19:06.
- Operator RR-1312 replaces the F1 default (count roof forms).
- RR-1313 answers F5.
- F2 (the lock whatever the switch, and on a vacant lot) and F3 (a not-evaluated card counts) keep their defaults.
- F4 (the mock's category assignment) is taken as the standard.
- A5 Spec 137 section 7.6 texts. Result: landed before this plan. The brief line is "Known traps: Spec 137 §7.6 sha256:a3e9643dc17f".

**B. The plan**
- B1 Not-changed readers traced by reading (section 6). Result: every reader that is not on the Files line is named with a reason. Folder lines are used only for tests, goldens and pins where one reason holds for all.
- B2 Generators, run order and every file written (section 8). Result: five writers and three checks are named with their flags. Off-list writes (report-v2.rulings.json and the other docs/reference outputs) are restored and named in the evidence.
- B3 Files line (Description). Result: plain paths and generated outputs. No queue file and no card file. No new spec path, so no system map.
- B4 Id row, its test and its red evidence in one commit (section 7, C2). Result: the FE-75 row, report-categories.logic.test.ts and c2-red.txt land together in C2. No FE id appears in any commit message.
- B5 Size by group (section 9). Result: per row and per commit, with the registered figures and the stop. No split.
- B6 Database steps. Result: not applicable. No migration and no dev database write.
- B7 Known traps and the failure-path block (sections 3 and 4). Result: both present in the tool's form.
- B8 No cite of the queue file or a card file. Result: none.
- B9 Prereg rule ids RULED (section 0). Result: FE-05, FE-18, FE-31, FE-34 and FE-74 are RULED. FE-48 is OWED and is named in words.
- B10 Migration report refresh. Result: not applicable. No migration.

**C. Plan review (orchestrator and grounder)**
- C1 Measure the lens prompt before the first run and set the bound once. Result: PENDING (orchestrator).
- C2 plan-readers on this Files line, then the plan-prep dry run. Ruling quotes are found under `## RR-NNNN (` headings. Result: PENDING (orchestrator).
- C3 Seats asked as in standard section 3. The integration seat gets the whole reader list and the section 6 list. The reality seat reads real stored lots through the admin preview, read only. Result: PENDING (orchestrator).
- C4 The grounder rules every finding before any fold. Result: PENDING (grounder).
- C5 One planner fold, replacing text, with the length before and after. Result: PENDING (planner).
- C6 A plan edit wipes the review block, so run the post step again. Result: PENDING (orchestrator).

**D. Before launch**
- D1 Queue row MF-145 committed before the re-issue. Result: PENDING (orchestrator).
- D2 Card notes for task-564, task-566 and task-537 (NOTES OWED) before the fold check. Result: PENDING (orchestrator).
- D3 Fold check and re-issue; save and commit by dry run, then for real. Result: PENDING (orchestrator).
- D4 Name scan of the brief. Result: PENDING (orchestrator).
- D5 Launch dry run, launch, one Agent call with the BRIEF-FILE line; Task trailer task-557. Result: PENDING (orchestrator).

**E. The lane**
- E1 Copy this checklist into NEXT.md and tick it in order. Run a wide related test run at the first edit. Result: PENDING (lane).
- E2 An off-list path, a size over 245,000 or a contradiction goes to a grounder; the lane goes on. Result: PENDING (lane).
- E3 Station before the output review; the reviewer file committed before any fix. Result: PENDING (lane).
- E4 The reviewer brief carries the close rules and the fix commit's files from git. A re-issued record takes the next number. Result: PENDING (lane).
- E5 Close, fold dry run, fold by the tool, queue row BUILT, station on the board, push check. Result: PENDING (lane and orchestrator).
- E6 No board write after the push line until the operator pushes. Result: PENDING (orchestrator).

**F. Reporting**
- F1 Counts come from files. Nothing is called done without its result line. Unverified items are marked (section 13). Result: PENDING (lane at close).

## 2. Design (the scope ruling, with RR-1312 applied)

### 2.1 Page table (scripts/surfaces/_schema/report-page.json)

**New top-level key `categories`**, placed after `accepted`:
```
[{"id":"nb","text":"report.new_build"},
 {"id":"ren","text":"report.renovate_existing","unlock_flag":"house_details_entered"},
 {"id":"rent","text":"report.rental_build"}]
```
- The order is the mock's CAT_ORDER.
- `unlock_flag` names a flag of the closed `flags` list. A category with no unlock_flag is never locked.

**On each of the 13 option sections**, two short lines beside `scenario`: `category` and `roof_forms`.
- nb: o1 (1), o2 (1), o4 (2), o5 (1), o6 (1).
- ren: o7, o9, o10, o11, o12, o13 (1 each).
- rent: o3 (2), o8 (2).

These come from the mock's OPTION_ROWS (report-phone-v34.html:6272-6279) and buildScenes (:5576-5592):
- option-4 and option-4F; option-3 and option-3F; option-8 and option-8P are the two roof forms of o4, o3 and o8.
- o1 and o2 are their own sections.
- r1 to r6 are o7 and o9 to o13, matched by title (page-text.json:203-222).

Lines left alone: line 2 ($comment, 21,905 bytes) and line 635 (standard.$comment). Neither is edited.

### 2.2 Page text and tree contract

- scripts/surfaces/_schema/report-v2-seed/page-text.json `texts` gains the three keys, with the values New Build, Renovate Existing and Rental Build (RR-1247; table keys at FIELD-TABLE-v34.md:218-221).
- The seed writes them into report-presentation.json `page`.
- report-page.schema.json `$defs/section` gains `"category":{"type":"string","minLength":1}`. `roof_forms` stays table-only and is not carried on the tree.

### 2.3 Counts (new src/lib/report-projection/counts.ts; pure, total, no I/O, no option-id literal)

**`categoryCounts({ page, hidden, flags, texts })`** returns `CountItem[]`, where `CountItem = { category, word, count, locked }`. For each entry c of `page.categories`, in order:
- `locked = lockedOf(c, flags)`.
- The members are the option sections with `category === c.id` whose id is in `page.ready`.
- `count` is the sum of `roof_forms` over the members, counting a member only when `locked` is true or its id is not in `hidden`.
- `word` is `texts[c.text]`.

**`lockedOf(c, flags)`** = `typeof c.unlock_flag === 'string' && flags[c.unlock_flag] !== true`.
- It is total: a flag that is absent, false or not a boolean reads locked.

**Treatment rules, each pinned in section 11:**
- An option outside ready (o5, o6 and o8 today; RR-1301, RR-1270 item 4) is in no count.
- An option in `hidden` is in no count, all its roof forms dropped together, except in a locked category. Before details every renovation option is hidden for lack of a row (project.ts:669), and RR-1254 rules "6 with a lock".
- An option shown as not yet evaluated counts (F3 default).
- A shown roof option counts both its roof forms whatever its stored roof arm, plain title included, as the mock counts rows and not arms.
- Options with no stored rows: the not-renovation options read not_evaluated (project.ts:666-670) and count. The renovation options are hidden and count only while locked.

**Numbers:**
- Today, everything ready shown: 4 / 6 / 2, with ren locked before details and unlocked after.
- With every option in ready: 6 / 6 / 4 (the mock).
- After details with no stored renovation rows: ren 0, unlocked.

**Lock data source (trap 8):** the response flag `house_details_entered`.
- project.ts:843-845 sets it from houseDetailsPageFlags (project.ts:133-142) over the active owner rows. read-stored.ts readRecordInputs / houseInputOf (read-stored.ts:358, :373-384) reads them at each page request.
- It holds a value only when a house input is passed: the customer read and the one-lot compute.
- The admin preview and the Tracked Lots list pass none, so they read locked.
- The entry switch does not enter the lock (F2 default).
- A lot marked empty only (`{empty_lot: true}`, no footprint_m2, storeys or basement) reads entered false, so it is locked with the lot's count.

### 2.4 project.ts

- Import counts.ts.
- At load, a guard throws (`MF-145: the page text <key> of category <id> is missing`) when a categories text has no page text. This is the MF-110 form at project.ts:404-405.
- After the house flags (project.ts:845), set `response.counts = categoryCounts(...)`. It is always sent.
- `PageResponse` (project.ts:107) gains the optional `counts?: CountItem[]`, so no existing typed literal breaks.

### 2.5 core.ts

- PAGE_RESPONSE_KEYS (core.ts:457) gains `counts`.
- A closed `validCounts(x, T)`, in the validHouse form (core.ts:462-468): an array whose items are exactly {category, word, count, locked} in the order and ids of T.categories, with word a non-empty string, count an integer of 0 or more, and locked a boolean.
- buildPage pushes `RR-PAGE response: counts is not the closed counts value` beside the house check (core.ts:689).
- The built option section carries `category` when the table section has it (core.ts:855, beside `scenario`).
- `PageSection` (core.ts:427) gains `category?`; `PageView` (core.ts:432) gains `counts?`.

### 2.6 lookup-flow.ts, types.ts and the phone schema

- lookup-flow.ts copies `pageResponse.counts` onto the page view beside `house` (lookup-flow.ts:184-186). buildPage inside mobilePageView has already validated it.
- types.ts (strict): PageSectionSchema (types.ts:181) gains `category: z.string().optional()`. ReportPageViewSchema (types.ts:211) gains `counts: z.array(z.object({category, word, count: int>=0, locked: boolean}).strict()).optional()`.
- mobile/src/lib/schemas.ts (plain and lenient, the rule at schemas.ts:402-404):
- The section object (schemas.ts:452-458) gains `category`, lenient: a non-string is dropped.
- The view gains `counts: ReportCountsLenientSchema`, in the ReportHouseLenientSchema form (schemas.ts:438-442). A malformed value is dropped to undefined and the view is kept; extra item keys are stripped.

### 2.7 Gate RS-16 (scripts/analysis/report-schema.mjs, after RS-15)

The gate reads only the page table and presentation.page and executes no repo code (header line 34). It FAILs on:
- categories not a list, an id empty or twice, a text with no non-empty presentation.page text, an unlock_flag not in `flags`, or a category with no option section;
- an option section whose `category` is not exactly one string from the ids (none, a list or an unknown id);
- `roof_forms` that is not a whole number of 1 or more;
- `roof_forms` that differs from the number of roof_<fit>_<id> flags other than roof_none_<id>, when that number is above 0 (o3 and o4 read 2 from flags);
- a non-option section carrying either key.

RS-13, RS-14 and RS-15 are unchanged.

### 2.8 Not changed, with the ruling's reasons

- No new part, section kind or binding, so ReportBinding.tsx, ReportPageHost.tsx, reportPage.ts and the manifest are unchanged.
- The three title/report.* mock_only manifest rows stay with task-566.
- Short bubble titles: a pin only (T13).

### 2.9 Layout (trap 12)

Nothing is drawn, so no 375 px or tablet layout changes. The web ReportPage.tsx:524 renders `data-scenario` only, and the phone binding builds props by section kind (ReportBinding.tsx:773-863).

## 3. Known traps

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: not applicable, no count or exact-list pin is moved by two commits; the one re-pin (admin preview response keys, T36) moves in C2 only and the gate table row moves in C1 only
2: applies, section 8 names every generated output (decl, presentation, schema md, page goldens, surface report goldens, landing sample, Spec 136) with its writer, all on the Files line
3: applies, section 7 commit messages name the work in words: no M-n, LC-n, R-XX, INV-n, BOOT-1 or FE token; the new gate is called the category gate, not by its RS number
4: applies, every cite is re-read at 0d1a01f21; the running lane mcdb496 changes only its own card and a review context, which this plan does not cite
5: applies, sections 7 and 8: the three table keys move every page golden (fingerprint and tree category), the surface report goldens (fingerprint) and the landing sample (fingerprint, 13 category lines), all regenerated by their writers; the response fixtures are authored and stay unchanged (CONFLICTS 9)
6: not applicable, the one new source file src/lib/report-projection/counts.ts is under src/lib, outside every chk3_component_globs entry in docs/reports/policy/policy-config.json
7: applies, section 6 and T36: grep found src/tests/admin-report-preview-live.logic.test.ts:557 (response keys toEqual) turning red, so it is on the Files line and re-pinned; no other whole-response or key-list pin exists (grep of Object.keys(response) and response toEqual)
8: applies, section 2.3 (lock data source) names the flag, its source rows, when it holds a value and the no-house-input reading
9: applies, section 8: the props member of src/tests/fixtures/report-page/props/*.mobile.json is carried over by the capture; its writer is the phone binding reportProps, asserted by mobile/__tests__/reportScreens.golden.test.ts; the house-details goldens' props come from houseSectionProps (house-details-golden-capture.ts --check)
10: applies, the Files line is written once, in the Description; the plan refers to it and never repeats it
11: applies, section 7 C0: prereg-MF-145-1.json (round-286) and the panel record are written once; a second prereg would be prereg-MF-145-2 with the next round claimed by mkdir
12: not applicable, the card draws nothing on phone or web, so neither the 375 px layout nor the tablet layout moves; drawing belongs to task-564 and task-537
13: applies, section 2.2: the only new copy is the three chip words, sourced from RR-1247 and FIELD-TABLE-v34.md:218-221; the card adds no placeholder or no-value copy
14: applies, sections 1 (A4) and 12 carry the scope ruling's operator items F1 (replaced by RR-1312), F2 and F3 (defaults kept), F4 (taken as the standard) and F5 (answered by RR-1313), and the folded task-560, task-561 and task-563 effects
15: applies, the whole plan applies mcadopt-standard.md: the mock pinned, both seat questions (C3), checklist A to F with result lines (section 1) and M1 to M7 (section 10)

## 4. Failure paths

null: applies, sections 2.3 and 2.6 and T23, T26, T28, T34: owner null or no house input reads locked; a missing unlock flag value reads locked; counts absent from an older server parses to undefined on the phone and the view is kept; a missing categories text throws at load (section 2.4) and RS-16 refuses it first
link expired: not applicable, counts and categories carry no signed link, expires_at or cached URL, so nothing can lapse; the picture links stay task-485 and task-525 data
request fails: applies, section 2.6 and T29, T34: a failed lookup sends no page and so no counts (the phone keeps its existing error state); a failed house settings read is logged and read closed (read-stored.ts:376-379) and counts are still sent
row absent: applies, sections 2.3 and T22, T23, T28: no stored renovation row hides the six, counted only while locked; a lot with no engine rows counts its not-evaluated options; a lot with no record sends no page and no counts
user not entitled: not applicable, counts are the same for every user and ride only on a page the existing parcel_tool access gate already serves or withholds; the card adds no entitlement branch
Reduce Motion: not applicable, the card draws nothing and adds no motion; the chips and the closing that will show these numbers are drawn by task-564 and task-537, which own Reduce Motion
read error: applies, T29: a thrown house settings read leaves the switch closed while entered still follows the stored rows, so locked follows the stored rows; a thrown stored read propagates to the route's 500 unchanged (read-stored.ts:307), with no counts

## 5. Ids

Ids claimed: MF-145, FE-75

round-286 is named only in the prereg $comment.

## 6. Readers (A2, folded board; Files-line paths and the paths under its folders are left out)

Importers:
.husky/pre-commit-checks.sh: not changed, it runs report-schema.mjs --check; the new gate RS-16 runs inside that call with no new flag
mobile/app/(app)/[flight-job].tsx: not changed, imports flight schemas from schemas.ts that this card leaves untouched
mobile/app/(app)/flight-board.tsx: not changed, imports flight board schemas only; the report view schema is not read here
mobile/app/(app)/index.tsx: not changed, imports lead and feed schemas; the page view gains only optional lenient keys
mobile/app/(app)/map.tsx: not changed, imports the lot map schemas, which the card does not touch
mobile/src/components/feed/FlightCard.tsx: not changed, imports flight types from schemas.ts, unchanged by this card
mobile/src/components/feed/LeadCard.tsx: not changed, imports lead feed types only; no report view type is read
mobile/src/components/feed/LeadMapPane.tsx: not changed, imports lead and map types only; no report view type is read
mobile/src/components/feed/SearchPermitsSheet.tsx: not changed, imports search permit types only, unchanged here
mobile/src/hooks/useFlightBoard.ts: not changed, parses flight board payloads whose schemas this card leaves as they are
mobile/src/hooks/useFlightJobDetail.ts: not changed, parses flight job payloads; no report page view key moves
mobile/src/hooks/useLeadDetail.ts: not changed, parses lead detail payloads; the report view schema is not read
mobile/src/hooks/useLeadFeed.ts: not changed, parses the lead feed; no schema it reads gains or loses a key
mobile/src/hooks/useParcelLookup.ts: not changed, parses the lookup through ParcelLookup; counts and category parse leniently and the hook passes the view through untouched
mobile/src/hooks/useSaveLead.ts: not changed, parses the save lead response only; untouched by the counts key
mobile/src/hooks/useSearchPermits.ts: not changed, parses search permit payloads only; untouched by this card
mobile/src/lib/lotForm.ts: not changed, reads ParcelLotForm types, which this card leaves exactly as they are
mobile/src/lib/lotMap.ts: not changed, reads the lot map types only; no report section or view key is read
mobile/src/lib/parcelCostFormat.ts: not changed, reads the cost types only; the page view additions are not read
mobile/src/lib/parcelSearchMatch.ts: not changed, reads search result types only, unchanged by this card
mobile/src/lib/semiQuestion.ts: not changed, reads the semi question types only, unchanged by this card
scripts/analysis/gates/rule-map.mjs: not changed, reads Spec 136 rule ids as text; the regenerated handbook keeps every rule id and adds the FE-75 row only
scripts/analysis/mcbylaws/mcbylaws-queue-check.mjs: not changed, reads Spec 135 row form as text; the FE-75 row and line 17 keep the register's row form
scripts/analysis/report-compare.mjs: not changed, computes the drawn sha over the page table; the new keys change the sha, which matters only for accepted options and accepted is empty
scripts/surfaces/emit-mobile-surfaces.mjs: not changed, reads only the lifecycle texts of report-presentation.json; the new page texts are not emitted (run with --check, unchanged)
scripts/surfaces/generate-surface-handbook.mjs: not changed, the writer of Spec 136; run with --write after the FE-75 row, its code untouched
scripts/surfaces/house-details-golden-capture.ts: not changed, builds props through houseSectionProps, which ignores section category; run with --check, unchanged
scripts/surfaces/lotmap-golden-capture.ts: not changed, imports the lot map schemas, which this card does not move
scripts/surfaces/report-capture.ts: not changed, the writer of src/tests/fixtures/surfaces/report/; run, because its fingerprint reads presentation and decl (report-checks.mjs:22-28); its code untouched
scripts/surfaces/report-page-capture.ts: not changed, the writer of the page goldens and the landing sample; run; the landing clones copy the source section's category (o5 and o6 from o1 read nb, o8 from o3 reads rent), which matches the table and is pinned by T16
scripts/surfaces/semi-question-golden-capture.ts: not changed, imports the semi question schemas only, unchanged here
src/app/(maxbld)/parcel-tool/[parcelId]/page.tsx: not changed, imports lookup types; counts and category are optional and the web page reads neither (RR-1255)
src/app/admin/placements-preview/page.tsx: not changed, uses core's ad placement functions, which this card does not alter
src/app/admin/report-preview/goldens.ts: not changed, imports golden JSON whose fingerprints and tree category lines are regenerated by the writers; no import path moves
src/app/admin/report-preview/page.tsx: not changed, renders core trees; the extra section key and the validated counts change nothing it draws
src/app/api/parcels/lookup/route.ts: not changed, passes the lookup-flow result through the strict types, which accept the new optional keys
src/components/report/ReportPage.tsx: not changed, renders sections by kind with data-scenario only; no category attribute is added, so the web shows nothing new
src/components/report/ReportView.tsx: not changed, reads the old node tree and presentation keys that this card does not alter
src/components/surfaces/web/LandingSampleAnimation.tsx: not changed, reads the landing sample tree; the category section key is ignored there
src/components/surfaces/web/sampleScene.ts: not changed, reads core types for the landing scene; nothing it uses moves
src/components/surfaces/web/StaticBinding.tsx: not changed, binds static page parts and presentation keys that this card does not alter
src/lib/admin/report-preview-live/stored-page.ts: not changed, calls projectStoredPage; its response gains counts, which buildPage validates (no house input, so locked)
src/lib/parcels/consumer-lookup.ts: not changed, uses projectStoredPage and the lookup types; counts flows through unchanged code
src/lib/parcels/lot-form.ts: not changed, reads the lot form types only, untouched by this card
src/lib/parcels/lot-size-entry.ts: not changed, reads presentation page texts by its own keys; the three new keys do not collide
src/lib/parcels/lot-view-rule.ts: not changed, reads the drawing block of report-page.json, which this card leaves alone
src/lib/parcels/report-compute.ts: not changed, the one-lot compute calls projectStoredPage with the house input; counts is added inside the projection
src/lib/parcels/report-page.ts: not changed, builds the mobile view through buildPage; counts is validated there, and the copy onto the view is in lookup-flow
src/lib/parcels/report-record.ts: not changed, stores rows, not the response; the response is projected again at every read
src/lib/parcels/tracked.ts: not changed, reads the ready ids and option names from project.ts and ignores counts
src/lib/parcels/what-we-checked.ts: not changed, uses project.ts helpers for the checked lines, which do not move
src/lib/placements/contract.ts: not changed, reads the ad texts of presentation, which this card leaves alone
src/lib/placements/preview.ts: not changed, reads core ad functions and two surface report goldens whose content is unchanged (fingerprint only)
src/lib/report-projection/pictures.ts: not changed, uses core image types; no picture logic reads category or counts
src/lib/report-projection/read-stored.ts: not changed, calls projectStoredPage with neighbours, bylaws and house as today; counts is added inside the projection
src/lib/surfaces/maxbld-landing.ts: not changed, imports the landing sample tree and core; the new section key is ignored by the landing
src/lib/surfaces/report/data.ts: not changed, loads the table, tree schema, presentation and decl into ctx; the new keys travel inside those files
src/tests/factories.ts: not changed, builds stored rows and inputs for tests; PageResponse.counts is optional, so its literals still type

Tests and pins (folder lines cover the tests, goldens and pins under them):
src/tests/property/: not changed, the five property tests assert formatting, rounding, most space and neighbours fields of projectStoredPage, never the response key set
src/tests/db/: not changed, live-DB tests (run by test:db) parse lookup payloads with the strict types, whose new keys are optional, and read placements and neighbours unrelated to counts
src/tests/backlog/: not changed, the backlog tool tests read these paths as text fixtures or path lists (check-task-files, rule-lists-table, backlog-fold, check-lane-close), not their new keys
src/tests/steps/compute_maxbld_scenarios/: not changed, the fitted family test reads the roof pairing data of report-page.json, which this card does not alter
src/tests/mctest/: not changed, the sweep test reads page_v21 props for its own sweep; the props member is unchanged and the view gains only category
tests/e2e/: not changed, the e2e journeys parse lookup responses with optional new keys and measure presentation texts they already name
mobile/__tests__/flightCardSwipe.ui.test.tsx: not changed, renders flight cards with flight schemas only, untouched here
mobile/__tests__/lotForm.test.ts: not changed, tests the lot form parse, which this card leaves exactly as it is
mobile/__tests__/lotMapScreens.golden.test.ts: not changed, lot map props goldens built from lot map schemas, untouched
mobile/__tests__/parcelCostFormat.test.ts: not changed, cost format tests over cost types; no report view key is asserted
mobile/__tests__/parcelSearchMatch.test.ts: not changed, search match tests over search types; no report view key is asserted
mobile/__tests__/reportChecked.behaviour.test.tsx: not changed, renders the checked screen from props goldens whose props member is unchanged
mobile/__tests__/reportPage.behaviour.test.tsx: not changed, renders report page props goldens; the binding ignores category and counts, so behaviour is unchanged
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx: not changed, mounts page_v21 and ready views; the extra key is not read by the screen
mobile/__tests__/reportScreen.mount.behaviour.test.tsx: not changed, mounts page views; the extra section key is ignored by the binding
mobile/__tests__/reportScreens.golden.test.ts: not changed, asserts reportProps of every rewritten props view equals the carried props; it is the no-throw instrument for category (T35) and stays green with no edit
mobile/__tests__/semiQuestionScreens.golden.test.ts: not changed, semi question props goldens from their own schemas, untouched
mobile/__tests__/useFlightBoard.test.ts: not changed, flight board hook tests; no report schema is read
mobile/__tests__/useLeadFeed.test.ts: not changed, lead feed hook tests; no report schema is read
mobile/__tests__/useParcelLookup.test.ts: not changed, parses page_v21 through the lookup schema; the optional lenient keys keep it green
src/tests/admin-placements-seed.logic.test.ts: not changed, reads presentation ad texts, which this card does not alter
src/tests/consumer-parcel-lookup-legacy-hide.logic.test.ts: not changed, asserts legacy hide fields of the lookup types, not the page view keys
src/tests/consumer-parcel-lookup.infra.test.ts: not changed, drives lookup-flow with fixtures whose page carries no counts; the optional key leaves it green (CONFLICTS 10)
src/tests/customer-report-compute.logic.test.ts: not changed, asserts named fields of the computed response, never its whole key set
src/tests/customer-report-read.logic.test.ts: not changed, asserts named fields, flags and the reader file list (:776) that this card does not move
src/tests/fix-tune.logic.test.ts: not changed, reads tunables in the lookup types that this card does not touch
src/tests/format.logic.test.ts: not changed, formatter tests over project.ts exports that do not move
src/tests/hooks-composition.infra.test.ts: not changed, pins the hook step list; the report-schema --check step is unchanged
src/tests/mcbylaws-frontend.logic.test.ts: not changed, reads Spec 135 row form; the FE-75 row follows the form
src/tests/mcbylaws-gate.logic.test.ts: not changed, reads Spec 135 RULED and OWED states; FE-75 lands RULED with its lock
src/tests/media-contract.logic.test.ts: not changed, reads the picture keys of report-page.json, which do not move
src/tests/non-null-assertion-comment.logic.test.ts: not changed, the repo rule 2.3 check; every non-null assertion in new code carries a why comment and this file runs in the green evidence
src/tests/parcel-cost-scenario.logic.test.ts: not changed, reads scenario keys of the table and decl; category and roof_forms are not scenario data
src/tests/parcel-lookup-gate.infra.test.ts: not changed, gate tests parse responses with the strict types; the new keys are optional
src/tests/parcel-lot-form.logic.test.ts: not changed, lot form tests over the lookup types, untouched
src/tests/parcel-lot-view.logic.test.ts: not changed, reads the drawing block of the table, untouched
src/tests/parcels-lookup-page.logic.test.ts: not changed, asserts the web lookup page fields; counts is optional and not drawn on the web
src/tests/parcels-tracked.infra.test.ts: not changed, Tracked Lots reads names and ready ids; counts is ignored there
src/tests/placements-preview.logic.test.ts: not changed, ad preview over a surface golden whose content is unchanged
src/tests/placements-serving-tripwire.logic.test.ts: not changed, scans core ad serving code that this card leaves alone
src/tests/report-checked-producer.logic.test.ts: not changed, checked-lines producer over core functions that do not move
src/tests/report-compute-phases.logic.test.ts: not changed, times lookup-flow phases; the counts copy adds no phase
src/tests/report-house-details-flags.logic.test.ts: not changed, pins houseDetailsPageFlags, which this card reuses unchanged
src/tests/report-lot-size-rule.logic.test.ts: not changed, asserts the values keys under the lot size rule, not the response key set
src/tests/report-mock-manifest.logic.test.ts: not changed, pins manifest rows to page-text and decl; the three new page-text keys bind no part, so no row is forced
src/tests/report-most-space.logic.test.ts: not changed, Most space flags over projectStoredPage, unaffected by counts
src/tests/report-page-expiry-floor.logic.test.ts: not changed, the pin test for expires_at in report-page goldens; regeneration adds no expires_at
src/tests/report-pictures.logic.test.ts: not changed, picture facts over project.ts; no picture input moves
src/tests/report-projection-settings.logic.test.ts: not changed, pinned settings in project.ts that do not move
src/tests/report-record.infra.test.ts: not changed, record rows and their stamps; the response is not stored
src/tests/report-record.logic.test.ts: not changed, the pending record build; the response is not stored
src/tests/report-roof-pair.logic.test.ts: not changed, roof arm and title flags; roof_forms is a separate table key and the arms do not move
src/tests/spec-notes-1b.logic.test.ts: not changed, reads Spec 135 dated note form; the new notes follow it
src/tests/surfaces/ad-slot.golden.test.ts: not changed, ad slot goldens of the old tree, fingerprint only
src/tests/surfaces/ad-targeting-keys.logic.test.ts: not changed, ad kind page-text keys; the new keys are not ad kinds
src/tests/surfaces/build-animation-content.logic.test.ts: not changed, compares option names with page texts; option titles are unchanged
src/tests/surfaces/contract-binding.logic.test.ts: not changed, the pin test reading schema files as text; no binding is added
src/tests/surfaces/engine-inputs-bind.logic.test.ts: not changed, engine field bindings that this card does not move
src/tests/surfaces/handbook-rule-map.logic.test.ts: not changed, the Spec 136 rule map; the regenerated handbook keeps it
src/tests/surfaces/mcadopt-cards.logic.test.ts: not changed, checks the Standard line, M1 to M7 and forward names; the standard gains a dated note only and the card keeps its lines
src/tests/surfaces/mcfront-proof.infra.test.ts: not changed, the gate copy proof; RS-16 imports nothing new, so its COPY list holds
src/tests/surfaces/new-row-zero-code.golden.test.ts: not changed, old tree goldens; this card adds no catalogue row
src/tests/surfaces/parity.golden.test.ts: not changed, target parity over old tree goldens, fingerprint only
src/tests/surfaces/register-locks-resolve.infra.test.ts: not changed, every RULED lock path resolves; FE-75's lock file exists in C2
src/tests/surfaces/render-smoke.logic.test.ts: not changed, the pin test reading schema files and Spec 135 as text; the new keys render nothing
src/tests/surfaces/report-binding.logic.test.ts: not changed, the closed binding set; category and counts are not bindings
src/tests/surfaces/report-bylaw-results-source.logic.test.ts: not changed, bylaw result bindings, untouched
src/tests/surfaces/report-checked.logic.test.ts: not changed, checked texts and the old name scan; the new words hold no old name
src/tests/surfaces/report-compare.logic.test.ts: not changed, the compare tool over page_v21 props; the props member is unchanged
src/tests/surfaces/report-favourite.logic.test.ts: not changed, favourite options from the table; no favourite logic reads category
src/tests/surfaces/report-footer-date.logic.test.ts: not changed, the footer Data as of binding and its rule do not move; no new table key is a footer part
src/tests/surfaces/report-gallery.logic.test.ts: not changed, gallery parts in core, untouched
src/tests/surfaces/report-generator-fields.logic.test.ts: not changed, generator field rows of report-schema.mjs, which do not move
src/tests/surfaces/report-golden-parity.logic.test.ts: not changed, golden fingerprint parity, refreshed by the writers in the same commit
src/tests/surfaces/report-honest-k2.logic.test.ts: not changed, banned wording in page texts; the three new words carry none
src/tests/surfaces/report-honest-k2b.logic.test.ts: not changed, honest-display rules over the table, untouched
src/tests/surfaces/report-honest.logic.test.ts: not changed, honest presentation states, untouched
src/tests/surfaces/report-image-select.logic.test.ts: not changed, image selection exports of report-schema.mjs that do not move
src/tests/surfaces/report-mobile.logic.test.ts: not changed, the mobile old-tree view; no page section key is read
src/tests/surfaces/report-neighbourhood-source.logic.test.ts: not changed, neighbourhood binding, untouched
src/tests/surfaces/report-neighbours-source.logic.test.ts: not changed, neighbours texts and binding, untouched
src/tests/surfaces/report-no-maths.logic.test.ts: not changed, the pin test that no UI file computes; the phone schema only parses counts
src/tests/surfaces/report-page.ui.test.tsx: not changed, web page rendering; no category attribute is drawn
src/tests/surfaces/report-projects-part.logic.test.ts: not changed, project card parts over v21.web, unchanged content
src/tests/surfaces/report-render.logic.test.ts: not changed, old tree rendering, fingerprint only
src/tests/surfaces/report-sheet-a11y.ui.test.tsx: not changed, sheet accessibility on the web, untouched
src/tests/surfaces/report-shell-fields.logic.test.ts: not changed, shell fields over v21.web, unchanged content
src/tests/surfaces/report-view.ui.test.tsx: not changed, old tree view rendering, untouched
src/tests/surfaces/rules-acc-notes.logic.test.ts: not changed, Spec 135 acceptance note form, followed by the new notes
src/tests/surfaces/search-follow-ups.logic.test.ts: not changed, search schema follow-ups; the report view keys are not asserted
src/tests/surfaces/search-reports-left.logic.test.ts: not changed, it checks the reports-left part of the phone schemas, which gains no key from this card
src/tests/surfaces/site-footer-route.ui.test.tsx: not changed, footer route rendering, untouched
src/tests/surfaces/site-footer.ui.test.tsx: not changed, it asserts only the footer section's links, texts and order in the v21 web view; counts and category are never read
src/tests/surfaces/spec-paths.infra.test.ts: not changed, spec path references; no new spec path is added
src/tests/surfaces/surface-conformance.logic.test.ts: not changed, pairs surface goldens with lookup types by name; no surface is added
src/tests/surfaces/surface-validate.infra.test.ts: not changed, SV gate over goldens; the regenerated trees validate against the widened tree schema
src/tests/surfaces/surface-validate.logic.test.ts: not changed, the pin test over the schema files; category is allowed in the tree schema in the same commit
src/tests/surfaces/user-input-provenance.logic.test.ts: not changed, user_input sources; this card adds none

Golden folders:
mobile/__tests__/fixtures/: not changed, the phone situations and surface goldens (house details entry and others) are props trees from their own captures, which never read the page table, category or counts
src/tests/fixtures/cost/: not changed, cost fixtures read by the cost scenario test against decl scenario keys, which do not move
src/tests/fixtures/layer3/golden-25/: not changed, the Layer 3 goldens read by the roof pair test through project.ts roof arms, which do not move
src/tests/fixtures/mcbylaws-gate/: not changed, gate fixtures read against Spec 135 row states; FE-75 lands RULED in form
The 26 surface golden folders below are not changed for one shared reason: each holds props goldens of another surface, written by that surface's own capture, carrying no page section and no page response; surface-conformance pairs them with core, types and the phone schemas by name only.
src/tests/fixtures/surfaces/admin_advertiser_entry/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/admin_lot_size_revert/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/admin_media_delete/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/admin_media_upload/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/admin_media/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/admin_offers/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/admin_placements/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/mobile_parcel_account/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/mobile_parcel_opening/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/mobile_parcel_search/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/mobile_parcel_semi_question/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/mobile_parcel_wall/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/mobile_tracked_lots/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/report_house_details_entry/: not changed, built through houseSectionProps, which ignores category (house-details-golden-capture.ts --check)
src/tests/fixtures/surfaces/report_lot_size_entry_area/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/report_lot_size_entry/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/web_account_delete/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/web_account/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/web_checkout_cancel/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/web_checkout_success/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/web_help/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/web_landing/: not changed, the landing surface props; the landing sample tree is a separate file, on the Files line
src/tests/fixtures/surfaces/web_maxbld_error/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/web_plans/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/web_privacy/: not changed, props goldens of another surface; no page section or page response inside
src/tests/fixtures/surfaces/web_terms/: not changed, props goldens of another surface; no page section or page response inside

Generated outputs: every generated output in the list (the decl, presentation, schema md, Spec 136, landing sample, page goldens and surface report goldens) is on the Files line.

## 7. Commits (tests first; red, then green; each under its own cap)

**C0 (records)**
- Message: `docs(137_mcqueue): task-557 commit 0, prereg-MF-145-1 (round 286) alone with the card file and the panel record`.
- Content: prereg-MF-145-1.json (rules[] FE-05, FE-18, FE-31, FE-34, FE-74; no by-law move, no engine row; CoA totals copied by script from the newest prereg) and docs/reports/panels/MF-145.json.
- It lands before any frontend path moves, because cite-arms reads the newest prereg at the parent.

**C1 (the chip data on the table and the tree)**
- Message: `feat(126_maxbld_surface_standard): MF-145 C1, the category and roof-form count of every option section and the three chip words as page text, with the category gate, carried on the page tree (task-557)`.
- Tests first: T1-T18. Save c1-red.txt, then write the code and data:
- report-page.json, page-text.json, report-page.schema.json;
- RS-16 in report-schema.mjs;
- core.ts: the section carry and the PageSection type;
- types.ts: section `category`;
- schemas.ts: section `category`, lenient.
- Generators, in order: seed `--write`, report-schema `--write`, `npx tsx scripts/surfaces/report-capture.ts`, `npx tsx scripts/surfaces/report-page-capture.ts`. Then all four `--check` runs, plus `emit-mobile-surfaces.mjs --check` and `house-details-golden-capture.ts --check` (section 8).
- Evidence: c1-red.txt, c1-green.txt, c1-generators.txt, c1-mobile.txt.

**C2 (the counts, the response key, the register row)**
- Message: `feat(135_mcfrontend_decisions_register): MF-145 C2, the chip counts made on the server by roof form with the Renovate lock, sent on the page response and read by the phone, and the register row, the handbook regenerated (task-557)`.
- Tests first: T19-T36. Save c2-red.txt, then write the code:
- counts.ts and project.ts;
- core.ts: PAGE_RESPONSE_KEYS, validCounts and PageView;
- lookup-flow.ts; types.ts counts; schemas.ts counts.
- Records:
- the Spec 135 FE-75 row (lock src/tests/report-categories.logic.test.ts, red evidence c2-red.txt);
- the line 17 rewrite to `FE-76`, with a dated note in the rule 3 form;
- the dated note on mcadopt-standard.md (a section key and the categories list are not a 13th element; RR-1312);
- generate-surface-handbook `--write` (Spec 136).
- Evidence: c2-red.txt, c2-green.txt, c2-generators.txt, c2-mobile.txt.

**Red evidence method.** The new tests are staged with no code. Run `npx vitest run <the commit's test files>`; the phone part runs with `npm --prefix mobile run test:ci -- --coverage=false __tests__/schemas.test.ts`. Each new case must fail for its stated reason. Save the output to cN-red.txt (about 2,000 bytes; trimmed to the failing names and their reasons).

**Green evidence method (the task-561 form).**
- Stage the whole commit set less the evidence files. Commit with a message that has no Task trailer: pre-commit runs the cheap gates, typecheck, lint, the related run and the hook pin tests, and the commit-msg hook then refuses.
- Save that output to cN-green.txt. Add explicit runs of src/tests/surfaces/option-literal-scan.logic.test.ts and src/tests/non-null-assertion-comment.logic.test.ts (the related run cannot see a text-reading lock; the null-assertion rule is otherwise only checked by the full suite).
- Fallback: if the hook run is refused for a reason other than the trailer, or the host memory floor (free 25 %) is not met, run `VITEST_MIN_FORKS=4 VITEST_MAX_FORKS=4 npx vitest run <files>` per file. Save each output to the same file with the reason. Then commit for real with `Task: task-557`.

**Non-null assertions.** New code avoids `!`. Any that remains carries a why comment on or above its line (repo rule 2.3).

## 8. Generators (B2)

1. `node scripts/surfaces/_schema/seed-report-v2.mjs --write` writes report-presentation.json (three page lines) and report-v2.decl.json (one provenance sha line). report-v2.rulings.json must stay unchanged; restore it if written and name it in the evidence. Check with `--check`.
2. `node scripts/analysis/report-schema.mjs --write` writes docs/reference/maxbld-report-v2-schema.md (the RS-16 gate row). The other five docs/reference outputs must stay unchanged; restore any that are written and name them. Check with `--check` (exit 0; RS-13 stays WARN as today).
3. `npx tsx scripts/surfaces/report-capture.ts` writes src/tests/fixtures/surfaces/report/* (fingerprint lines only: presentation and decl are in FP_FILES). Check with `--check`.
4. `npx tsx scripts/surfaces/report-page-capture.ts` writes:
 - src/tests/fixtures/report-page/*.json: fingerprint, and `category` on every built option section;
 - props/*.mobile.json: the view gains `category`; the props member is carried over unchanged;
 - the landing sample: fingerprint and 13 category lines.
 Check with `--check`.
5. C2 only: `node scripts/surfaces/generate-surface-handbook.mjs --write` writes Spec 136 (no check; git diff shows only the FE-75 row).
6. Checks only:
 - `node scripts/surfaces/emit-mobile-surfaces.mjs --check` (unchanged);
 - `node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/house-details-golden-capture.ts --check` (unchanged).

Not run, because no input moves: generate-surface-registry (no surface added) and the system map (no new spec path).

## 9. Size (bytes of review diff; tests at 1.4 times plan; evidence about 2,000 bytes a file; rewritten long lines counted twice; deleted lines counted in full)

| Row | Expected | High |
|---|---|---|
| Code: counts.ts 6,500; project.ts 2,500 (PageResponse line rewrite); core.ts 4,500 (three long type lines rewritten); lookup-flow 700; types.ts 1,600; schemas.ts 2,500; RS-16 5,000 | 23,300 | 35,700 |
| Data: report-page.json (26 short section lines and the 12-line list; lines 2 and 635 untouched) 1,800; tree schema section line rewrite 1,400; page-text, decl and presentation 700 | 3,900 | 6,100 |
| Tests (raw 28,000 / 36,000 at 1.4: report-categories new about 14,000; RS-16 cases 4,000; report-page 4,000; web-landing 1,200; phone schemas 3,500; admin re-pin 600; rest margin) | 40,000 | 51,000 |
| Generated, not exempt (landing sample in C1, schema md row) | 2,400 | 5,800 |
| Spec 135: line 17 is 11,558 bytes at the head, rewritten whole: about 23,900; FE-75 row 3,500 | 27,400 | 31,000 |
| Spec 136 regenerated 2,600; standard note 1,800 | 4,400 | 7,000 |
| Prereg | 6,800 | 6,800 |
| Panel | 2,900 | 2,900 |
| Evidence (8 files; high 10) | 16,000 | 24,000 |
| **Total** | **127,100** | **170,300** |

Exempt and not counted: the page goldens, props and surface report goldens (rule-lists.json `exempt`).

RR-1312 re-price: the roof_forms lines, the unlock_flag and their gate and test cases add about 4,000 bytes expected and 6,000 high over the scope ruling's 141,000. The ruling's lower Spec 135 figure (39,000) is replaced by the measured 27,400.

Per commit:

| Commit | Expected | High | Cap |
|---|---|---|---|
| C0 | 9,700 | 9,700 | 12,000 |
| C1 | 39,300 | 58,900 | 70,000 |
| C2 | 78,100 | 101,700 | 120,000 |

Output-review fix commits come out of the remaining 43,000 under the stop-and-report figure. Stop-and-report: 245,000 bytes measured by the station's review diff. Past it the builder stops and a grounder rules (E2). The registered stop is 376,000.

## 10. Acceptance lines, each with its instrument

- AC1 met: chip words are page-text keys read through `categories`, typed in no client. Instruments: T12, T19 (words from page text), T37.
- AC2 met: exactly one category per option section; fails on none or two, with planted twins. Instruments: T2, T3, T4, T5.
- AC3 met as ruled: counts made on the server; client counts nothing; a hidden option in no count; five renovation options give 5. Instruments: T21, T22, T25 (five via a five-id ready list, and after details via a stored row that hides one), T34 (the phone only parses). The engine cannot produce five before details (project.ts:669), so the lock rule (AC4) governs then (CONFLICTS 4).
- AC4 met: before details ren is the lot's ready count with locked true; after, locked false and the count unchanged when the stored rows hide none. Instruments: T23, T24, T28.
- AC5 met: the locked function is total over the input states, including a lot marked empty only. Instruments: T26, T30.
- AC6 NOT MET as written ("both strict schemas"); met as ruled. Strict on the server (types.ts) and plain and lenient on the phone, with parse tests both ways. Instruments: T18, T32 (server), T17, T34 (phone). Reason: a strict phone schema breaks installed builds against an older server (schemas.ts:402-404; scope ruling point 5).
- AC7 NOT APPLICABLE for "every new part placed or listed": no new part; category and counts are a section key and a response key. Second half met (the phone draws every state without a throw). Instrument: T35, using reportScreens.golden.test.ts over every rewritten props view plus a counts view.
- AC8 met: the web report and landing sample keep passing; the sample is rebuilt by its writer. Instruments: T16, report-page-capture `--check`. The only re-pin is the admin response keys, with its prior value in a dated comment (T36). No web or landing pin moves.
- AC9 met at C2: the FE-75 row, line 17, and the dated notes on Spec 135 and the standard. Instruments: every generator check in section 8; mcbylaws-gate and register-locks-resolve tests green.
- AC10 met: section 1.
- AC11 met: the operator sees nothing new. Instruments: props members unchanged (reportScreens.golden test), house-details capture `--check`, web report-page.ui and report-view.ui tests unchanged. The FE-75 row says "draws nothing".
- AC12 met: owed rows go on existing cards (NOTES OWED: task-564, task-566, task-537; RR-1018).
- AC13 to AC19: section 11.

## 11. M1 to M7

- M1 met: section 3, line 15, and section 1, A1 to F1 with result lines.
- M2 NOT APPLICABLE: the card adds the chip data and draws nothing. The drawn sha moves, but `accepted` is empty, so no switch-subset evidence is due. The chips, counts and lock are drawn by task-564 and task-537.
- M3 met by `node scripts/analysis/report-schema.mjs --check` at exit 0, with RS-14, RS-15 and RS-16 PASS and RS-13 in today's WARN state. RS-13 strict for each option touched is NOT APPLICABLE: `accepted` is empty and this card adds nothing to it; only a switch-on card does (standard rule 7).
- M4 met: the three chip words are page-text keys, and every count is served by the server. No word or number is typed in a binding. Instruments: T12, T19, T31, T37.
- M5 met at close from `git diff --numstat` against the C0 parent, counted for mobile/src, src/lib and src/components. Expected: src/lib about +115 / -6, mobile/src about +16 / -1, src/components 0. Deleted: nothing. Reused: the page table, the ready and hidden lists, houseDetailsPageFlags, PAGE_TEXT, the validHouse form, the lenient house schema form and the landing sample generator.
- M6 PENDING (C3): the integration and reality seat answers on record as finding lines, each ruled by the grounder.
- M7 met: `git diff --name-only` holds no .html and no mock file. The words are authored in page-text.json from RR-1247 and the signed table keys. FE-48 (OWED) is named in words.
- Short bubble titles (Description item; no AC lists it): met by the pin T13.

## 12. The numbered test list (the output reviewer ticks each; R = proven red before code, G = green after)

Every row is proven red before the code and green after, with the following exceptions. T6 is not added because it duplicates an existing guard; T9 only becomes testable at the new gate; T16 has one planted case red; T37 and T38 are existing tests listed as checks.

Each row shows: test number. Commit. File: what the case proves.

**C1**
1. C1. report-schema.logic: RS-16 PASS on the committed table (red: no RS-16 gate).
2. C1. report-schema.logic: RS-16 FAIL on a planted option section with no category.
3. C1. report-schema.logic: RS-16 FAIL on the planted twin category ['nb','rent'] (a list of two).
4. C1. report-schema.logic: RS-16 FAIL on the planted twin duplicate id in categories.
5. C1. report-schema.logic: RS-16 FAIL on a category id not in the list.
6. C1. report-schema.logic: RS-16 FAIL on a categories text with no page text (planted key), and on an unlock_flag not in flags. This case is not added: it duplicates an existing guard.
7. C1. report-schema.logic: RS-16 FAIL on roof_forms missing, 0 or 1.5.
8. C1. report-schema.logic: RS-16 FAIL on a roof option (found from the roof_flat_ flag prefix) planted with roof_forms 1.
9. C1. report-schema.logic: RS-16 FAIL on a non-option section carrying category or roof_forms (testable only once the new gate exists), and on a category with no option section.
10. C1. report-schema.logic: the gate table row RS-16 is in docs/reference/maxbld-report-v2-schema.md after `--write`.
11. C1. report-schema.logic: `--dry-report` still prints 13 option lines (pin unchanged, 13).
12. C1. report-categories.logic: membership from the table equals the mock's rows (nb o1, o2, o4, o5, o6; ren o7, o9-o13; rent o3, o8); roof_forms 2 on o3, o4, o8 and 1 elsewhere; categories order nb, ren, rent; the text keys and their page-text values New Build, Renovate Existing, Rental Build (RR-1247).
13. C1. report-categories.logic: every option section has a title part whose content key has a non-empty page text (the bubble titles).
14. C1. report-page.logic: buildPage carries `category` on every built option section equal to the table's, and on no other section; the tree validates against report-page.schema.json.
15. C1. report-page.logic: the tree schema refuses a section with category '' (planted).
16. C1. web-landing.logic: every option section of the landing sample tree, including the clones o5, o6 and o8, carries the page table's category for its id (13). Red only on a planted wrong category.
17. C1. mobile schemas.test: a view whose sections carry category parses and keeps it; a non-string category is dropped and the view kept.
18. C1. report-categories.logic: server types.ts accepts a section with category and refuses a stray section key.

**C2**
19. C2. report-categories.logic: categoryCounts on the committed table, nothing hidden, house_details_entered true gives 4 / 6 / 2, locked [false, false, false], words from page text.
20. C2. report-categories.logic: every option section in ready (a planted ready list taken from the table's own ids) gives 6 / 6 / 4.
21. C2. report-categories.logic: a hidden o3 gives rent 0; a hidden o4 gives nb 2 (both roof forms dropped together).
22. C2. report-categories.logic: a section outside ready and not listed in hidden is in no count.
23. C2. report-categories.logic: locked (flag false) gives ren 6 with all six in hidden.
24. C2. report-categories.logic: unlocked gives ren 6 with none hidden and locked false; the count is unchanged by entering the details.
25. C2. report-categories.logic: five renovation options give 5, both by a five-id ready list (locked and unlocked) and after details by one renovation in hidden.
26. C2. report-categories.logic: lockedOf over the states, through houseDetailsPageFlags:
 - owner null, switch on: locked;
 - owner null, switch off: locked;
 - one key stored: locked;
 - two keys stored: locked;
 - all three stored: unlocked;
 - empty_lot only: locked;
 - all three plus empty_lot: unlocked;
 - no house input: locked;
 - a flag value that is absent or not a boolean: locked.
27. C2. report-categories.logic: a category with no unlock_flag is never locked, whatever the flags.
28. C2. report-categories.logic: projectStoredPage always sends counts:
 - admin preview (no house input) with ready rows: ren locked, 6;
 - a lot with no stored rows: 4 / 6 locked / 2;
 - an implausible lot: 4 / 6 / 2;
 - details entered with no renovation rows: ren 0, unlocked.
29. C2. report-categories.logic: the house input of a failed settings read (enabled false) with all three stored gives ren unlocked (the read error path).
30. C2. report-categories.logic: projectStoredPage with empty_lot only gives ren locked, 6 (vacant lot).
31. C2. report-page.logic: buildPage accepts a valid counts and refuses with `RR-PAGE response: counts`:
 - not an array;
 - wrong order;
 - an unknown category;
 - a count of -1 or 1.5;
 - a non-boolean locked;
 - an empty word;
 - a stray item key;
 - a missing item.
32. C2. report-categories.logic: the server types.ts view with counts parses; a stray item key and a count of -1 are refused.
33. C2. report-categories.logic: lookup-flow.ts copies `counts` from the page response onto the page view beside house (a text pin of the copy; CONFLICTS 10).
34. C2. mobile schemas.test: counts absent gives undefined; a valid value is kept; malformed values (a count as a string, locked missing, not an array) are dropped and the view kept; an extra item key is stripped.
35. C2. mobile schemas.test: reportProps over the page_v21 view with counts and category added draws without a throw.
 - Fallback (E2): if ReportBinding cannot load in the node environment of schemas.test, the case moves to reportScreens.golden.test.ts by a grounder ruling.
 - The existing reportScreens.golden.test.ts over every rewritten props view is the category half.
36. C2. admin-report-preview-live: response keys re-pinned to ['counts', 'flags', 'hidden', 'not_evaluated', 'page', 'values'], with a dated comment holding the prior pin (red: the old pin fails once counts is sent; green after the re-pin).

**Checks run in the green evidence (existing tests)**
37. C1 and C2. option-literal-scan.logic: green, baseline unchanged (counts.ts and core.ts type no option id).
38. C1 and C2. non-null-assertion-comment.logic: green.

## 13. Not built, and who owns it

- The chips, the count display, the locked and unlocked words and the main loader closing: task-564.
- The renovation loader closing: task-537.
- Title bindings of the chip words: none. The rows stay mock_only with task-566.
- The option lists moved out of code: task-564.
- o5, o6 and o8 entering ready: their switch-on cards (task-278 to task-284; o6 has none, RR-1270 item 4).
- Share controls: carried in the next-session file under RR-1201 item 3; no card yet; not a task-557 item.
- Engine refs, model key, corner and lane flags: the engine cards (route grounder ruling of 2026-12-21).
- Response fixtures gaining `counts`: not built (CONFLICTS 9).
- A behavioural lookup-flow test: CONFLICTS 10.

Unverified until the lane runs:
- what each generator actually writes beyond the headers (B2 checks in the evidence);
- whether ReportBinding loads in schemas.test's node environment (T35 fallback);
- the exact Spec 135 line 17 byte count after the rewrite.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1265, operator, verbatim: "we need to eliminate all tasks designed to do the same thing"; RR-1267, operator, verbatim: "3. yes" (placement: shared report parts in 1·D) and "4. yes" (the label McAdopt); RR-1270, operator, verbatim: "1-4 yes"; adoption plan revision 9, Part 2): this card is now a McAdopt card and applies docs/specs/02-web-admin/mcadopt-standard.md whole; it carries the Standard line in its Description and the acceptance lines M1 to M7, each answered for this card. Milestone m-8 to m-3 (increment 1·D, with the shared report parts). The design source is named by role: the approved phone report mock, pinned by path and sha256 at this card's plan; the v28 file named in the Description is no longer the pointer. The category of each option is one standard element of the standard element set that task-560 (ADOPT.GEN-1) declares, not a field of its own per option. Size, scope and order in the Description are unchanged.
<!-- SECTION:NOTES:END -->
