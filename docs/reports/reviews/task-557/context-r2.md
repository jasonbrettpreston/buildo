# Review context for task-557 (no plan id) written 2026-12-23 by backlog-brief.mjs (round 2)

## Task
task-557 McReport card: the data behind the report's three category chips: the chip words, the category of each option, the server's counts and the Renovate locked flag, on the phone report (Card B; RR-1201, RR-1244, RR-1247, RR-1254, RR-1255)
status: RUNNING · milestone: m-3 · assignee: @lane-mcchips557 · labels: LANE-REPORT, McFrontend, 6c, R09, McAdopt

## Description
Full title: McReport card: the data behind the report's three category chips: the chip words, the category of each option, the server's counts and the Renovate locked flag, on the phone report (Card B; RR-1201, RR-1244, RR-1247, RR-1254, RR-1255)

What it builds: the data the three category chips need; it draws nothing. The chip words New Build, Renovate Existing and Rental Build as page-text keys (RR-1247). A fixed category on each option section. The count for each category, calculated by the server over what the lot draws (RR-1201). The Renovate locked flag, true until house details are stored: before details the Renovate chip's data is the lot's renovation count with the lock, 6 on a lot that draws all six (RR-1254). The short titles for the top bubble. The counts carried on the page the phone reads, for the loading screen.

Not on this card: anything drawn (the chips, the count display, the locked and unlocked words, the loader closing: Cards C2 and D, task-537); the house-details page, its flags and form (task-556); the renovation sections (task-138, task-554); lot-detail refs, the model key and the corner or lane flags (the engine cards, by the route grounder's ruling of 2026-12-21, pending the operator's word); share controls; any web report change beyond the shared page table, the regenerated landing sample and its pins (RR-1255).

Design source: the approved phone report mock (the chips, their counts and the lock), ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v28.html.

Size, ruled at registration (RR-1238; route grounder Sonnet-Route-CardB, 2026-12-21, ~/Buildo-scratch/plan-phone-adoption-20261216/cardB/ROUTE-RULING-CARDB.txt): one card, not split; expected about 245,000 bytes of review diff, range 165,000 to 335,000; stop 376,000 (the grounder's derivation; a separate grounder rules any new figure at the stop). Re-measured at plan time on the tree that holds the folded task-556.

Order: planned only after task-556 folds; the Files line, the flag names and every pin are taken at plan time from the folded tree, so none is written here. Ids claimed in ~/Buildo-scratch/ids: MF-145, FE-75, round-286. No migration.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
Standard: docs/specs/02-web-admin/mcadopt-standard.md

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-145-1.json, docs/reports/panels/MF-145.json, docs/reports/red-evidence/MF-145/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-page.schema.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, scripts/analysis/report-schema.mjs, src/lib/report-projection/counts.ts, src/lib/report-projection/project.ts, src/lib/surfaces/report/core.ts, src/lib/parcels/lookup-flow.ts, src/app/api/parcels/lookup/types.ts, mobile/src/lib/schemas.ts, src/tests/report-categories.logic.test.ts, src/tests/property/report-counts.property.test.ts, src/tests/report-schema.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/admin-report-preview-live.logic.test.ts, src/tests/parcels-lookup-page.logic.test.ts, mobile/__tests__/schemas.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, docs/reference/maxbld-report-v2-schema.md, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/02-web-admin/mcadopt-standard.md

## Acceptance criteria
- #1 The chip words are page-text keys, read and never typed in a client (fe.31).
- #2 Every option section has exactly one category; a pin fails on none or two, with a planted twin.
- #3 The counts are made on the server from what the lot draws; the client counts nothing (fe.05); a hidden option is in no count; a lot with five renovation options gives 5, not 6.
- #4 Before house details are stored the renovation count is the count for the lot and locked is true; after details locked is false and the count is unchanged (RR-1254).
- #5 The locked function is total and pinned over its input states, including a lot marked empty only.
- #6 The counts field is in both strict schemas, the server one and the phone one, with a parse test in both directions.
- #7 Every new part is placed or listed as not shown on the phone; the phone report draws every state without a throw.
- #8 The web report and the landing sample keep passing: the sample is rebuilt and each pin is re-pinned with its prior value in a dated comment.
- #9 The decisions register row and the dated spec notes are recorded; every generator check passes.
- #10 The checklist stages A to F are in the plan (RR-1242).
- #11 The operator sees nothing new on the page; the records say so.
- #12 Owed rows go on existing cards (RR-1018).
- #13 M1: this card's plan carries a 15: line in its Known traps block and every checklist item A1 to F1 with the section that meets it and its result line.
- #14 M2: not applicable: this card adds the chip data and draws nothing; the chips, counts and lock are drawn by later cards (Description, Not on this card).
- #15 M3: report-schema.mjs --check green with one category on every option section and the counts field declared; RS-13 strict for each option it touches once task-560 has landed RS-13.
- #16 M4: the three chip words are page-text keys and every count is served by the server; no word or number is typed in a binding.
- #17 M5: lines added and removed in mobile/src, src/lib and src/components are reported, with what was deleted and reused (the existing page table, schemas and landing sample generator).
- #18 M6: the integration seat and the reality-check seat answers for this card are on record as finding lines, each ruled by the grounder.
- #19 M7: the diff holds no mock page file, mock-only text or trial data; the chip words come from page text, not from the mock file.

## Implementation Plan
PLAN-557-v2 (lane mcchips557; board head 23f9e6f48ce62c7ea70b65e64aac38d0b2631cbd. Every cite named in the fold was re-read at this head. git diff --stat 0d1a01f21 23f9e6f48 over src, mobile/src, scripts/surfaces, report-schema.mjs and docs/specs/02-web-admin is empty, so the v1 cites still hold.)

#### 0. Basis

- Card: task-557. The card file is not edited by this plan; its Description already names v34 with both shas.
- Scope ruling: Scope-Grounder-H6, A4-SCOPE-RULING.txt. It is binding except where RR-1312, RR-1326 and the plan grounder (docs/reports/reviews/task-557/GROUNDER-PLAN.md) replace it (section 2.3).
- Standard: docs/specs/02-web-admin/mcadopt-standard.md, applied whole.
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html, sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076 (RR-1303).
- Field table: ~/Buildo-scratch/lanes-20261222/mock-phone-report-v34/FIELD-TABLE-v34.md, sha256 cf2a3c8cb1c3e196459d708123e68cd9451aadb5c3f514acd7925394d9befe3f (RR-1313).
- The v28 file is no longer the design pointer. That change is made in this plan, not on the card.
- Engineering standards section 10.2 (Frontend WFs do not modify scripts/) is read as covering data-entry scripts. The seven scripts paths here are the surface schema and the report-schema generators, which earlier cards of this lane edited the same way (commits 8b1e9e884 for task-560 and d92a6af62 for task-561). The reading is reversible: if a grounder rules otherwise, the scripts edits move to a pipeline-domain card.

Ruling quotes, copied with rule-lists.mjs quote:

Ruling: RR-1326 "it should read what the lot can deliver"
Ruling: RR-1326 "we assume if its not a vacant lot that an existing house has 6 removation options"
Ruling: RR-1326 "they can build either in all cases"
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

The mock sentence that a hidden option is in neither the list nor the count is the rule for an unlocked chip. RR-1254 overrides it for the locked Renovate chip only (section 2.3).

Rules the work rests on. Each reads RULED in Spec 135 at the head and goes into prereg rules[]:
- FE-05: single source, no maths in the UI.
- FE-18: every field binds to the table.
- FE-31: descriptor and content.
- FE-34: the one page tree contract.
- FE-74: the house details lock.

FE-48 (no mock page text in the repo) is OWED. It is named in words only and is not in rules[].

Principles served:
- P4 single source: the server counts.
- P5 honest display: the chip reads what the lot can deliver (RR-1326), and a hidden option is in no unlocked count.
- P6 same everywhere: one page table for phone and web.

Database: adds no table. The card adds page-table data, one response key and pure server functions. Nothing is stored, and no migration or dev database write is made.

#### 1. Checklist A to F (RR-1242; each item names the section that meets it, then its result line)

**A. Before the planner**
- A1 Size at registration (Description; section 9).
Result: registered at 245,000 expected, range 165,000 to 335,000, stop 376,000 (RR-1238). The A1 file priced 148,000 / 316,000. Re-priced at 143,000 expected and 193,600 high: roof forms, the RR-1326 vacant rule, and the grounder's added tests are included. One card.
- A2 Readers gathered first (section 6).
Result: plan-readers on the ruled Files line at the folded board ef672dd89 gave A2-READERS-tool-folded.out, 3,559 lines: 103 importers, 89 tests, 2,890 snapshot or golden, 308 count or pin, 151 generated outputs.
This plan adds three paths:
- src/tests/admin-report-preview-live.logic.test.ts:557, found by grep;
- src/tests/parcels-lookup-page.logic.test.ts (integration#2), a reader already in the list;
- the new src/tests/property/report-counts.property.test.ts (eng#2).
Section 6 adds six lines the one-hop list missed (integration#3). Code paths have not moved between 0d1a01f21 and 23f9e6f48.
- A3 Ids (section 5).
Result: MF-145, FE-75 and round-286 are claimed in ~/Buildo-scratch/ids. Each is free at the head: there is no panels/MF-145.json, no red-evidence/MF-145 and no prereg-MF-145-*.json, and Spec 135 line 17 reads `FE-75`.
- A4 Scope ruled before the planner (section 2).
Result:
- Scope-Grounder-H6 ruled the 11 points at 19:06.
- Operator RR-1312 replaces the F1 default: count roof forms. RR-1326 confirms it ("they can build either in all cases").
- RR-1313 answers F5.
- F2: the lock whatever the switch is kept. The vacant-lot half is replaced by the plan grounder's reversible default under RR-1326: a lot with empty_lot stored reads Renovate 0, locked.
- F3 (a not-evaluated card counts) keeps its default, pending the operator.
- F4 (the mock's category assignment) is taken as the standard.
- The card note that the category is a standard element is replaced by a dated note (section 2.1).
- A5 Spec 137 section 7.6 texts (section 3).
Result: landed before this plan. The brief line is "Known traps: Spec 137 §7.6 sha256:a3e9643dc17f".
- A6 Ground truth against spec and card text (sections 2.1, 7 and 9).
Result: drifts were measured at the head.
- Spec 135 line 17 is 11,558 bytes and still reads FE-75. The brief said 15,300 and said it held task-561's rewrite.
- task-561 rewrote line 61 (FE-34, 14,178 bytes).
- The card note binding category to the task-560 element set cannot be built: STANDARD_ELEMENTS is exactly 12 (report-schema.mjs:185).

**B. The plan**
- B1 Not-changed readers traced by reading (section 6).
Result: every reader not on the Files line is named with a reason of 40 or more characters. Folder lines are used only where one reason holds for every file under them.
- B2 Generators, run order and every file written (section 8).
Result: five writers and three checks are named with their flags. The seed's four outputs are named. Off-list writes are restored and named in the evidence: report-v2.rulings.json, catalogue-fields.json if it changes, and the other docs/reference outputs.
- B3 Files line (Description).
Result: plain paths and generated outputs. No queue file and no card file. No new spec path, so no system map.
- B4 Id row, its test and its red evidence (section 7, C1 and C2).
Result: the register lock src/tests/report-categories.logic.test.ts is created in C1 with c1-red.txt and extended in C2 with c2-red.txt. The FE-75 row lands in C2 and names both red files. No FE id appears in any commit message.
- B5 Size by group (section 9).
Result: given per row and per commit, with the registered figures and the stop. No split.
- B6 Database steps (section 0, Database).
Result: not applicable. No migration and no dev database write.
- B7 Known traps and the failure-path block (sections 3 and 4).
Result: both present in the tool's form.
- B8 No cite of the queue file or a card file (sections 0 to 13).
Result: none.
- B9 Prereg rule ids RULED (section 0).
Result: FE-05, FE-18, FE-31, FE-34 and FE-74 are RULED. FE-48 is OWED and is named in words.
- B10 Migration report refresh (section 0, Database).
Result: not applicable. No migration.

**C. Plan review (orchestrator and grounder)**
- C1 Measure the lens prompt before the first run and set the bound once (process step, no section).
Result: done by the orchestrator for round 1.
- C2 plan-readers on this Files line, then the plan-prep dry run (section 6). Ruling quotes are found under `## RR-NNNN (` headings.
Result: done for v1. It is re-run on v2 because the Files line gained two paths.
- C3 Seats and lenses (process step; record in docs/reports/reviews/task-557/).
Result: done. The enforced Spec 08 section 7 lens set (lensSet, scripts/analysis/rule-lists.mjs:546, and the close check) was run, with 13 lens files ruled. The integration, reality-check and regression seats answered in seat-integration-1.md, seat-reality-check-1.md and seat-regression-1.md. A separate grounder (Plan-Grounder-T4, not the Lane) ruled them.
- C4 The grounder rules every finding before any fold (process step).
Result: done. GROUNDER-PLAN.md has 79 lines ruled CONFIRMED, CONFLICT or REJECTED.
- C5 One planner fold, replacing text, with the length before and after (this plan; FOLD RECORD).
Result: this is the one fold.
- C6 A plan edit wipes the review block, so the post step runs again (process step).
Result: PENDING (orchestrator).

**D. Before launch**
- D1 Queue row MF-145 committed before the re-issue (process step). Result: PENDING (orchestrator).
- D2 Card notes for task-564, task-566, task-537, task-284 and task-278 to task-283 (NOTES OWED) before the fold check (section 13). Result: PENDING (orchestrator).
- D3 Fold check and re-issue; save and commit by dry run, then for real (process step). Result: PENDING (orchestrator).
- D4 Name scan of the brief (process step). Result: PENDING (orchestrator).
- D5 Launch dry run, launch, and one Agent call with the BRIEF-FILE line; Task trailer task-557 (section 7). Result: PENDING (orchestrator).

**E. The lane**
- E1 Copy this checklist into NEXT.md and tick it in order. Run a wide related test run at the first edit (section 7). Result: PENDING (lane).
- E2 An off-list path, a size over 245,000 or a contradiction goes to a grounder, and the lane goes on (section 9). Result: PENDING (lane).
- E3 Station before the output review; the reviewer file committed before any fix (process step). Result: PENDING (lane).
- E4 The reviewer brief carries the close rules and the fix commit's files from git. A re-issued record takes the next number (process step). Result: PENDING (lane).
- E5 Close (process step).
The close check (scripts/hooks/check-lane-close.mjs grounderErrors) reads:
- the compliance lens outputs of the output review;
- a separate grounder file GROUNDER.md whose Grounder line is not the Lane;
- the grounder-owed state, which leaves the task RUNNING until that file exists.
Then: the fold dry run, the fold by the tool, the queue row BUILT, the station on the board, and the push check.
Result: PENDING (lane and orchestrator).
- E6 No board write after the push line until the operator pushes (process step). Result: PENDING (orchestrator).

**F. Reporting**
- F1 Counts come from files. Nothing is called done without its result line. Unverified items are marked (section 13). Result: PENDING (lane at close).

#### 2. Design (the scope ruling, with RR-1312, RR-1326 and the plan grounder applied)

#### 2.1 Page table (scripts/surfaces/_schema/report-page.json)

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
- option-4 and option-4F, option-3 and option-3F, and option-8 and option-8P are the two roof forms of o4, o3 and o8.
- o1 and o2 are their own sections.
- r1 to r6 are o7 and o9 to o13, matched by title (page-text.json:203-222).

Lines left alone: line 2 ($comment, 21,905 bytes) and line 635 (standard.$comment). Neither is edited (section 2.8 gives the reason).

Dated note 2026-12-22 (plan grounder Plan-Grounder-T4, conflict at plan-compliance-mobile-90#2 and plan-compliance-ms-1#5, under RR-1292 and RR-1311, reversible). The card note sentence is: The category of each option is one standard element of the standard element set that task-560 (ADOPT.GEN-1) declares, not a field of its own per option. It cannot be built, because STANDARD_ELEMENTS is exactly 12 with no 13th key (report-schema.mjs:185; standard.$comment at report-page.json:635) and RS-13 refuses another. It is replaced by this reading: the category is a per-section key, and `categories` is a table list, not a 13th element. The standard gets the matching dated note in C2. Undo: delete the key and the list.

#### 2.2 Page text and tree contract

- scripts/surfaces/_schema/report-v2-seed/page-text.json `texts` gains three keys, with the values New Build, Renovate Existing and Rental Build (RR-1247; table keys at FIELD-TABLE-v34.md:218-221).
- The seed writes them into report-presentation.json `page`.
- report-page.schema.json `$defs/section` gains `"category":{"type":"string","minLength":1}`. `roof_forms` stays table-only and is not carried on the tree.

#### 2.3 Counts (new src/lib/report-projection/counts.ts; pure, total, no I/O, no option-id literal)

**`categoryCounts({ page, hidden, not_evaluated, flags, texts, vacant })`** returns `CountItem[]`, where `CountItem = { category, word, count, locked }`. For each entry c of `page.categories`, in order:
- `locked = lockedOf(c, flags)`.
- The members are the option sections with `category === c.id` whose id is in `page.ready`.
- `count` = the sum of `unitsOf(section)` over the members for which `memberCounts(id, { locked, vacant, hidden, not_evaluated })` is true.
- `word` is `texts[c.text]`.

**`unitsOf(section)`** returns `section.roof_forms`. It is the one place the counting unit is decided, and no other line of code counts.
- Basis: RR-1312 (count roof forms) and RR-1326 ("they can build either in all cases"). So a shown o3 or o4 counts both forms whatever its stored roof arm. A plain-title card counts 2, and a not-evaluated card counts 2.
- Undo, to count cards: return 1.

**`memberCounts(id, s)`** = `(shownCounts(id, s)) || (s.locked && !s.vacant)`, where `shownCounts(id, s)` = `!s.hidden.includes(id) && (NOT_EVALUATED_COUNTS || !s.not_evaluated.includes(id))`.
- `NOT_EVALUATED_COUNTS = true` is the F3 default, pending the operator. It is one named constant; the undo is to set it false.
- The `!s.vacant` term is the RR-1326 vacant default. The undo is to delete that term.

**`lockedOf(c, flags)`** = `typeof c.unlock_flag === 'string' && flags?.[c.unlock_flag] !== true`.
- It is total. A flags object that is null or undefined reads locked, and so does a flag that is absent, false or not a boolean.

**`vacant`** is set by project.ts as `input.house?.owner?.empty_lot === true`.
- The server knows a lot is vacant only from a stored empty_lot.
- A lot with no owner rows is not known to be vacant. It reads 6 by the RR-1326 assumption ("we assume if its not a vacant lot that an existing house has 6 removation options").

**Treatment rules, each pinned in section 12:**
- An option outside ready is in no count: o5, o6 and o8 today (RR-1301, RR-1270 item 4).
- An option in `hidden` is in no count, with all its roof forms dropped together. This is the mock's rule for an unlocked chip.
- **The RR-1254 exception to AC3 and to the mock sentence:**
- In a locked category on a lot not known to be vacant, a hidden ready member still counts. Before details every renovation option is hidden for lack of a row (project.ts:669).
- RR-1254 (6 with a lock like the mock) governs, and RR-1326 confirms that a lot which is not vacant reads 6.
- The rule is stated on `locked`, not on the reason a member is hidden. A member hidden by a stored hidden state while still locked also counts (T23 variant).
- **Vacant lot (RR-1326 grounder default, operator-only to confirm, one term):**
- A lot with empty_lot stored reads Renovate 0, locked.
- renovation.js:130 gives every renovation row not_applicable vacant_lot, which is a hidden state. With no row the option is hidden too (project.ts:669).
- With `!s.vacant`, nothing counts and ren reads 0 while locked stays true. The lot cannot deliver a renovation.
- Reachability: the route never writes empty_lot (house-details-entry.ts:17) and dev holds no owner rows, so no lot reads this state today.
- An option shown as not yet evaluated counts 2 if it is a roof option, else 1. This is the F3 default, one constant.
- Options with no stored rows: the options that are not renovations read not_evaluated (project.ts:666-670) and count. The renovation options are hidden and count only while locked on a lot not known to be vacant.

**Numbers:**
- Today, everything ready shown: 4 / 6 / 2. Ren is locked before details and unlocked after.
- With every option in ready: 6 / 6 / 4 (the mock).
- On dev today every cohort lot reads ren 6, locked true. The switch house_details_entry_enabled is 0 and there are no parcel_owner_inputs rows, so no dev lot reaches the unlocked state before the turn-on card. Source: seat-reality-check-1.md, from its own SELECTs; the grounder did not verify them.
- Cohort, forms against cards (same source):
- nb reads 4 on all 1,921 lots against 3 cards (o1, o2, o4);
- rent reads 2 on 1,914 lots against 1 card;
- rent reads 0 on 7 lots whose houseplex the engine hides (12389, 58666, 58723, 151285, 198197, 313775, 359836). The server sends the 0 unchanged, because the lot cannot deliver it (RR-1326).
- The numbers count forms, not cards, by ruling. The not-evaluated cards (o3 on 13 lots, o4 on 14) and the plain-title cards (o3 on 85, o4 on 8) count 2 each.
- A lot whose options are not evaluated (gated, or under the lot-size rule) reads 4 / 6 locked / 2.
- A lot whose o3 is hidden before the lot-size rule runs (lot 198197, 17.76 m2) reads 4 / 6 locked / 0. The hidden test at project.ts:669-674 runs before the implausible rule at :675.
- After details with no stored renovation rows: ren 0, unlocked. This is the failed-store state only. The house-details route awaits ensureLotRecord after the insert has committed (src/app/api/parcels/house-details/route.ts:103), so rows exist at the next read. The no-rows state arises only when that store fails, and the writer logs it. T28 pins it as the defensive case. Undo, one condition: at the counts call site in project.ts, read ren as locked while the lot has no stored renovation row.

**Lock data source (trap 8):** the response flag `house_details_entered`.
- project.ts:843-846 sets it from houseDetailsPageFlags (project.ts:133-142) over the active owner rows. read-stored.ts readRecordInputs and houseInputOf (read-stored.ts:358, :373-384) read them at each page request.
- It holds a value only when a house input is passed: the customer read and the one-lot compute.
- The admin preview and the Tracked Lots list pass none, so they read locked 6 (task-556 rule, project.ts:842). No customer sees that reading.
- The entry switch does not enter the lock (F2 default).
- A lot marked empty only (`{empty_lot: true}`, with no footprint_m2, storeys or basement) reads entered false, so it is locked. Because it is vacant, it counts 0 (vacant default above).

#### 2.4 project.ts

- Import counts.ts.
- At load, a guard throws when a categories text has no page text: `MF-145: the page text <key> of category <id> is missing`. This is the MF-110 form at project.ts:404-405.
- After the house flags (project.ts:846), set `response.counts = categoryCounts({ page, hidden, not_evaluated, flags, texts: PAGE_TEXT, vacant })`. It is always sent.
- `PageResponse` (project.ts:107) gains the optional `counts?: CountItem[]`, so no existing typed literal breaks.
- RECORD_SHAPE_SHA (project.ts:537) is not touched; T41 pins it.

#### 2.5 core.ts

- PAGE_RESPONSE_KEYS (core.ts:457) gains `counts`.
- A closed `validCounts(x, T)`, in the validHouse form (core.ts:462-468): an array whose items are exactly {category, word, count, locked}, in the order and with the ids of T.categories. word is a non-empty string, count an integer of 0 or more, and locked a boolean.
- validCounts is a defect only when counts is present and T.categories is a list. A ctx that plants no categories never fails on counts.
- buildPage checks counts only when `response.counts !== undefined`, the house form at core.ts:688-689. It then pushes `RR-PAGE response: counts is not the closed counts value` beside the house check (core.ts:689).
- An authored response fixture with no counts passes unchanged.
- The built option section carries `category` when the table section has it (core.ts:855, beside `scenario`).
- `PageSection` (core.ts:427) gains `category?`. `PageView` (core.ts:432) gains `counts?`.

#### 2.6 lookup-flow.ts, types.ts and the phone schema

- lookup-flow.ts copies `pageResponse.counts` onto the page view beside `house` (lookup-flow.ts:185-187). buildPage inside mobilePageView has already validated it.
- types.ts (strict):
- PageSectionSchema (types.ts:181) gains `category: z.string().optional()`.
- ReportPageViewSchema (types.ts:211) gains `counts: z.array(z.object({category, word, count: int>=0, locked: boolean}).strict()).optional()`.
- mobile/src/lib/schemas.ts (plain and lenient, the rule at schemas.ts:402-404):
- The section object (schemas.ts:452-458) gains `category`, lenient: a non-string is dropped and the section kept.
- The view gains `counts: ReportCountsLenientSchema`, in the ReportHouseLenientSchema form (schemas.ts:438-442).
- The phone parses the whole counts value or drops it to undefined, and the view is kept. One bad item drops the whole value. Extra item keys are stripped.
- An array of any length that parses is kept: the server closes the length and the order, and the phone cannot know the categories.

#### 2.7 Gate RS-16 (scripts/analysis/report-schema.mjs, after RS-15)

The gate reads only the page table and presentation.page, and executes no repo code (header line 34). It FAILs on:
- categories not a list, an id empty or twice, a text with no non-empty presentation.page text, an unlock_flag not in `flags`, or a category with no option section;
- an option section whose `category` is not exactly one string from the ids (none, a list, or an unknown id);
- `roof_forms` that is not a whole number of 1 or more;
- `roof_forms` that differs from the number of roof_<fit>_<id> flags other than roof_none_<id>, when that number is above 0 (o3 and o4 read 2 from flags);
- a non-option section carrying either key.

o8's roof_forms of 2 is the one declared value that no flag backs. T12 pins it against the mock rows option-8 and option-8P, and o8's switch-on card (task-284) cross-checks it (NOTES OWED).

The counts declaration the gate checks is the `categories` list (id, text, unlock_flag). The closed response key is `counts` in core.ts PAGE_RESPONSE_KEYS. RS-16, T12 and T31 are its cases.

RS-13, RS-14 and RS-15 are unchanged. task-560 has landed RS-13 (report-schema.mjs:714). Its strict FAIL arm covers accepted options, and `accepted` is empty (report-page.json:720). The touched options are ready and stay on the WARN arm.

#### 2.8 Not changed, with reasons, and what moves silently

- There is no new part, section kind or binding, so ReportBinding.tsx, ReportPageHost.tsx, reportPage.ts and the manifest are unchanged.
- The three title/report.* mock_only manifest rows stay with task-566.
- Short bubble titles: a pin only (T13).
- **The drawn sha moves.** The new keys (`categories`, and `category` and `roof_forms` on every option section) are outside DEFAULT_SHA_EXCLUDES (report-schema.mjs:192).
- After C1, every existing comparison table reads stale (report-schema.mjs:372-373). Today the ten ready options read RS-15 green on their task-560 subset tables, and o5, o6 and o8 read stub (measured at 23f9e6f48 with --dry-report).
- RS-15 stays PASS, because accepted is empty.
- The switch-on cards (task-278 to task-284) re-run the compare before any option enters accepted (NOTES OWED).
- T40 pins the after-C1 states with a dated comment that holds the prior states. The FE-75 row says the staling is deliberate.
- **Prior text kept.** Every rewritten comment or register line keeps its prior text in the dated form (commit 82182bbbd is the precedent). The Spec 135 line 17 rewrite is checked with `git diff --word-diff` to show only the id token and the appended dated note.
- **No $comment note.** The page table $comment (line 2) gets no note: the scope ruling prices an edit there at about 44,000 bytes. The note lives in the FE-75 row and the standard note.

#### 2.9 Layout (trap 12)

Nothing is drawn, so no 375 px or tablet layout changes. The web ReportPage.tsx:524 renders `data-scenario` only, and the phone binding builds props by section kind (ReportBinding.tsx:773-863).

#### 3. Known traps

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: not applicable, no count or exact-list pin is moved by two commits; the one re-pin (admin preview response keys, T36) moves in C2 only and the gate table row and the RS-15 state pin (T40) move in C1 only
2: applies, section 8 names every generated output (decl, presentation, the seed's catalogue-fields.json expected byte-identical, schema md, page goldens, surface report goldens, landing sample, Spec 136) with its writer; each is on the Files line or restored and named
3: applies, section 7 commit messages name the work in words: no M-n, LC-n, R-XX, INV-n, BOOT-1 or FE token; the new gate is called the category gate, not by its RS number
4: applies, every cite named in the fold is re-read at 23f9e6f48 and the code paths are unchanged since 0d1a01f21 (git diff --stat empty); the running lanes change only their own cards and review contexts, which this plan does not cite
5: applies, sections 7 and 8: the three table keys move every page golden (fingerprint and tree category), the surface report goldens (fingerprint) and the landing sample (fingerprint, 13 category lines), all regenerated by their writers; the response fixtures are authored and stay unchanged because buildPage accepts an absent counts (section 2.5)
6: not applicable, the one new source file src/lib/report-projection/counts.ts is under src/lib, outside every chk3_component_globs entry in docs/reports/policy/policy-config.json
7: applies, section 6 and T33, T36: grep found src/tests/admin-report-preview-live.logic.test.ts:557 (response keys toEqual) turning red, so it is on the Files line and re-pinned; src/tests/parcels-lookup-page.logic.test.ts keeps its three GOLDEN.view equalities and gains T33; no other whole-response or key-list pin exists (grep of Object.keys(response) and response toEqual)
8: applies, section 2.3 (lock data source) names the flag, its source rows, when it holds a value, the no-house-input reading and the vacant reading
9: applies, section 8: the props member of src/tests/fixtures/report-page/props/*.mobile.json is carried over by the capture; its writer is the phone binding reportProps, asserted by mobile/__tests__/reportScreens.golden.test.ts; the house-details goldens' props come from houseSectionProps (house-details-golden-capture.ts --check)
10: applies, the Files line is written once, in the Description; the plan refers to it and never repeats it
11: applies, section 7 C0: prereg-MF-145-1.json (round-286) and the panel record are written once; a second prereg would be prereg-MF-145-2 with the next round claimed by mkdir
12: not applicable, the card draws nothing on phone or web, so neither the 375 px layout nor the tablet layout moves; drawing belongs to task-564 and task-537
13: applies, section 2.2: the only new copy is the three chip words, sourced from RR-1247 and FIELD-TABLE-v34.md:218-221; the card adds no placeholder or no-value copy
14: applies, section 1 A4 lines, section 2.1 (the dated note replacing the card's standard-element sentence) and section 11 M3 (task-560 landed, accepted empty) carry the scope ruling's operator items F1 (replaced by RR-1312, confirmed by RR-1326), F2 (switch default kept, vacant half replaced by the RR-1326 grounder default) and F3 (default kept, pending), F4 (taken as the standard) and F5 (answered by RR-1313), and the task-560, task-561 and task-563 effects
15: applies, the whole plan applies mcadopt-standard.md: the mock pinned with its sha, both seat questions (C3), checklist A to F with result lines and sections (section 1) and M1 to M7 (section 11)

#### 4. Failure paths

null: applies, sections 2.3 and 2.6 and T23, T26, T28, T34: owner null or no house input reads locked; a null or undefined flags object and a missing unlock flag value read locked; counts absent from an older server parses to undefined on the phone and the view is kept; a missing categories text throws at load (section 2.4) and RS-16 refuses it first
link expired: not applicable, counts and categories carry no signed link, expires_at or cached URL, so nothing can lapse; the picture links stay task-485 and task-525 data
request fails: applies, sections 2.3 and 2.6 and T28, T29, T34: a failed lookup sends no page and so no counts (the phone keeps its existing error state); a failed house settings read is logged and read closed (read-stored.ts:376-379) and counts are still sent; a failed record store after the details insert is logged and the next read gives ren 0 unlocked (T28 defensive case)
row absent: applies, sections 2.3 and T22, T23, T28, T30: no stored renovation row hides the six, counted only while locked on a lot not known to be vacant; a vacant lot reads ren 0 locked; a lot with no engine rows counts its not-evaluated options; a lot with no record sends no page and no counts
user not entitled: not applicable, counts are the same for every user and ride only on a page the existing parcel_tool access gate already serves or withholds; the card adds no entitlement branch
Reduce Motion: not applicable, the card draws nothing and adds no motion; the chips and the closing that will show these numbers are drawn by task-564 and task-537, which own Reduce Motion
read error: applies, T29 and T34: a thrown house settings read leaves the switch closed while entered still follows the stored rows, so locked follows the stored rows; a thrown stored read propagates to the route's 500 unchanged (read-stored.ts:307), with no counts; a counts value the phone cannot parse is dropped whole and the view kept

#### 5. Ids

Ids claimed: MF-145

FE-75 is the register id whose row lands in C2 (section 7). round-286 is named only in the prereg $comment. Both are claimed in ~/Buildo-scratch/ids (A3).

#### 6. Readers (A2, folded board; Files-line paths and the paths under its folders are left out)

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
scripts/analysis/report-compare.mjs: not changed, computes the drawn sha over the page table; the new keys move it, so the ten ready options' task-560 subset tables read stale after C1 (section 2.8, T40) while RS-15 stays PASS with accepted empty
scripts/hooks/pin-tests.mjs: not changed, it maps scripts/surfaces/, report-schema.mjs and the report fixtures to surface-validate.logic, contract-binding, render-smoke and report-page-expiry-floor (pin-tests.mjs:34), which decides the pin tests each commit runs; its map gains no path
scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json: not changed, the seed's fourth output (seed-report-v2.mjs:50), expected byte-identical after --write because no catalogue field moves; restored and named in the evidence if it is written
scripts/surfaces/emit-mobile-surfaces.mjs: not changed, reads only the lifecycle texts of report-presentation.json; the new page texts are not emitted (run with --check, unchanged)
scripts/surfaces/generate-surface-handbook.mjs: not changed, the writer of Spec 136; run with --write after the FE-75 row, its code untouched
scripts/surfaces/house-details-golden-capture.ts: not changed, builds props through houseSectionProps, which ignores section category; run with --check, unchanged
scripts/surfaces/lotmap-golden-capture.ts: not changed, imports the lot map schemas, which this card does not move
scripts/surfaces/report-capture.ts: not changed, the writer of src/tests/fixtures/surfaces/report/; run, because its fingerprint reads presentation and decl (report-checks.mjs:22-28, FP_FILES); its code untouched
scripts/surfaces/report-page-capture.ts: not changed, the writer of the page goldens and the landing sample; run; the landing clones copy the source section's category (o5 and o6 from o1 read nb, o8 from o3 reads rent), which matches the table and is pinned by T16
scripts/surfaces/semi-question-golden-capture.ts: not changed, imports the semi question schemas only, unchanged here
scripts/surfaces/surface-validate.mjs: not changed, it runs seed-report-v2.mjs and report-schema.mjs with --check as GENERATORS (surface-validate.mjs:27) inside mcfront-proof and the SV gate; green once the seed and report-schema writers have run in the same commit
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
src/lib/parcels/report-record.ts: not changed, stores rows, not the response; the response is projected again at every read and RECORD_SHAPE_SHA is pinned unchanged by T41
src/lib/parcels/tracked.ts: not changed, reads the ready ids and option names from project.ts and ignores counts
src/lib/parcels/what-we-checked.ts: not changed, uses project.ts helpers for the checked lines, which do not move
src/lib/placements/contract.ts: not changed, reads the ad texts of presentation, which this card leaves alone
src/lib/placements/preview.ts: not changed, reads core ad functions and two surface report goldens whose content is unchanged (fingerprint only)
src/lib/report-projection/pictures.ts: not changed, uses core image types; no picture logic reads category or counts
src/lib/report-projection/read-stored.ts: not changed, calls projectStoredPage with neighbours, bylaws and house as today; counts and the vacant reading are made inside the projection from the house input it already passes
src/lib/surfaces/maxbld-landing.ts: not changed, imports the landing sample tree and core; the new section key is ignored by the landing
src/lib/surfaces/report/data.ts: not changed, loads the table, tree schema, presentation and decl into ctx; the new keys travel inside those files
src/tests/factories.ts: not changed, builds stored rows and inputs for tests; PageResponse.counts is optional, so its literals still type

Tests and pins (folder lines cover the tests, goldens and pins under them):
src/tests/property/report-card-format.property.test.ts: not changed, asserts card number formatting from project.ts exports, never the response key set or counts
src/tests/property/report-length.property.test.ts: not changed, asserts length formatting from project.ts exports, never the response key set or counts
src/tests/property/report-most-space.property.test.ts: not changed, asserts the Most space fields of projectStoredPage by name, never the response key set
src/tests/property/report-neighbours.property.test.ts: not changed, asserts the neighbours fields of projectStoredPage by name, never the response key set
src/tests/property/report-sqft-rounding.property.test.ts: not changed, asserts square-foot rounding from project.ts exports, never the response key set or counts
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
src/tests/consumer-parcel-lookup.infra.test.ts: not changed, drives lookup-flow with fixtures whose page carries no counts; the optional key leaves it green, and the behavioural counts case lives in parcels-lookup-page.logic (T33)
src/tests/customer-report-compute.logic.test.ts: not changed, asserts named fields of the computed response, never its whole key set
src/tests/customer-report-read.logic.test.ts: not changed, its whole-page equalities (:656, :676) use the authored EXPECTED_CURRENT with no counts, which buildPage accepts (section 2.5); the reader file list (:776) does not move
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
src/tests/surfaces/register-locks-resolve.infra.test.ts: not changed, every RULED lock path resolves; FE-75's lock file exists from C1
src/tests/surfaces/render-smoke.logic.test.ts: not changed, the pin test reading schema files and Spec 135 as text; the new keys render nothing
src/tests/surfaces/report-binding.logic.test.ts: not changed, the closed binding set; category and counts are not bindings
src/tests/surfaces/report-bylaw-results-source.logic.test.ts: not changed, it pins the by-law result bindings and their source, which no table key of this card touches
src/tests/surfaces/report-checked.logic.test.ts: not changed, checked texts and the old name scan; the new words hold no old name
src/tests/surfaces/report-compare.logic.test.ts: not changed, the compare tool over page_v21 props; the props member is unchanged
src/tests/surfaces/report-favourite.logic.test.ts: not changed, favourite options from the table; no favourite logic reads category
src/tests/surfaces/report-footer-date.logic.test.ts: not changed, the footer Data as of binding and its rule do not move; no new table key is a footer part
src/tests/surfaces/report-gallery.logic.test.ts: not changed, it asserts the gallery parts built in core, which neither category nor counts reaches
src/tests/surfaces/report-generated-only.infra.test.ts: not changed, it treats catalogue-fields.json and the other seed outputs as generated-only (:35); green once the seed outputs are staged with page-text.json in C1
src/tests/surfaces/report-generator-building-type-list.logic.test.ts: not changed, it compares the decl and presentation with the seed output (:62); green once the seed has run and its outputs are staged in the same commit
src/tests/surfaces/report-generator-fields.logic.test.ts: not changed, generator field rows of report-schema.mjs, which do not move
src/tests/surfaces/report-generator.logic.test.ts: not changed, it compares the decl and presentation with the seed output (:30); green once the seed has run and its outputs are staged in the same commit
src/tests/surfaces/report-golden-parity.logic.test.ts: not changed, golden fingerprint parity (:78 checks freshness, no literal value), refreshed by the writers in the same commit
src/tests/surfaces/report-honest-k2.logic.test.ts: not changed, banned wording in page texts; the three new words carry none
src/tests/surfaces/report-honest-k2b.logic.test.ts: not changed, honest-display rules over the table, untouched
src/tests/surfaces/report-honest.logic.test.ts: not changed, it asserts the honest presentation states, which gain no state and no key from this card
src/tests/surfaces/report-image-select.logic.test.ts: not changed, image selection exports of report-schema.mjs that do not move
src/tests/surfaces/report-mobile.logic.test.ts: not changed, the mobile old-tree view; no page section key is read
src/tests/surfaces/report-neighbourhood-source.logic.test.ts: not changed, it pins the neighbourhood binding and its source, which no key of this card reaches
src/tests/surfaces/report-neighbours-source.logic.test.ts: not changed, it pins the neighbours texts and binding, which neither category nor counts reaches
src/tests/surfaces/report-no-maths.logic.test.ts: not changed, the pin test that no UI file computes; the phone schema only parses counts
src/tests/surfaces/report-page.ui.test.tsx: not changed, web page rendering; no category attribute is drawn
src/tests/surfaces/report-projects-part.logic.test.ts: not changed, project card parts over v21.web, unchanged content
src/tests/surfaces/report-render.logic.test.ts: not changed, it renders the old node tree, whose goldens move by fingerprint only and gain no category
src/tests/surfaces/report-sheet-a11y.ui.test.tsx: not changed, sheet accessibility on the web, untouched
src/tests/surfaces/report-shell-fields.logic.test.ts: not changed, shell fields over v21.web, unchanged content
src/tests/surfaces/report-view.ui.test.tsx: not changed, it renders the old tree view on the web, which reads no page section key and no counts
src/tests/surfaces/rules-acc-notes.logic.test.ts: not changed, Spec 135 acceptance note form, followed by the new notes
src/tests/surfaces/search-follow-ups.logic.test.ts: not changed, search schema follow-ups; the report view keys are not asserted
src/tests/surfaces/search-reports-left.logic.test.ts: not changed, it checks the reports-left part of the phone schemas, which gains no key from this card
src/tests/surfaces/site-footer-route.ui.test.tsx: not changed, it renders the footer route page, which reads no page section, category or counts
src/tests/surfaces/site-footer.ui.test.tsx: not changed, it asserts only the footer section's links, texts and order in the v21 web view; counts and category are never read
src/tests/surfaces/spec-paths.infra.test.ts: not changed, spec path references; no new spec path is added
src/tests/surfaces/surface-conformance.logic.test.ts: not changed, pairs surface goldens with lookup types by name; no surface is added
src/tests/surfaces/surface-validate.infra.test.ts: not changed, SV gate over goldens; the regenerated trees validate against the widened tree schema
src/tests/surfaces/surface-validate.logic.test.ts: not changed, the pin test over the schema files; category is allowed in the tree schema in the same commit
src/tests/surfaces/user-input-provenance.logic.test.ts: not changed, it lists the user_input sources of the report, and this card adds no user input source

Shared with task-126: task-126's Files line holds no path under src/tests/fixtures/report-page/, no landing sample and no capture script, so there is no shared write path. Both cards read media-contract.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, reportChecked.behaviour.test.tsx and useParcelLookup.test.ts. A merge needs no golden change from task-126: PAGE_FP_FILES (report-page-capture.ts:28) does not read media-contract.json. Whichever card folds second re-runs `report-page-capture.ts --check` and those four tests. The page_gallery and renovation props states read gallery.mobile.json and renovation.mobile.json, which keep their authored responses.

Golden folders:
mobile/__tests__/fixtures/: not changed, the phone situations and surface goldens (house details entry and others) are props trees from their own captures, which never read the page table, category or counts
src/tests/fixtures/cost/: not changed, cost fixtures read by the cost scenario test against decl scenario keys, which do not move
src/tests/fixtures/layer3/golden-25/: not changed, the Layer 3 goldens read by the roof pair test through project.ts roof arms, which do not move
src/tests/fixtures/mcbylaws-gate/: not changed, gate fixtures read against Spec 135 row states; FE-75 lands RULED in form
The 26 surface golden folders below are not changed, for one shared reason: each holds props goldens of another surface, written by that surface's own capture, carrying no page section and no page response. surface-conformance pairs them with core, types and the phone schemas by name only.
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

Generated outputs: every generated output in the list is on the Files line: the decl, presentation, schema md, Spec 136, landing sample, page goldens and surface report goldens. The seed's catalogue-fields.json is named above as expected byte-identical.

#### 7. Commits (tests first; red, then green; each under its own cap)

**C0 (records)**
- Message: `docs(137_mcqueue): task-557 commit 0, prereg-MF-145-1 (round 286) alone with the card file and the panel record`.
- Content: prereg-MF-145-1.json and docs/reports/panels/MF-145.json.
- rules[] holds FE-05, FE-18, FE-31, FE-34 and FE-74.
- No by-law move and no engine row.
- CoA totals are copied by script from the newest prereg.
- It lands before any frontend path moves, because cite-arms reads the newest prereg at the parent.

**C1 (the chip data on the table and the tree)**
- Message: `feat(126_maxbld_surface_standard): MF-145 C1, the category and roof-form count of every option section and the three chip words as page text, with the category gate, carried on the page tree (task-557)`.
- Tests first: T1-T18, T40, T41, and the C1 half of T42. Save c1-red.txt.
- Then write the code and data:
- report-page.json, page-text.json, report-page.schema.json;
- RS-16 in report-schema.mjs;
- core.ts: the section carry and the PageSection type;
- types.ts: section `category`;
- schemas.ts: section `category`, lenient.
- Generators, in order: seed `--write`, report-schema `--write`, `npx tsx scripts/surfaces/report-capture.ts`, `npx tsx scripts/surfaces/report-page-capture.ts`. Then all four `--check` runs, plus `emit-mobile-surfaces.mjs --check` and `house-details-golden-capture.ts --check` (section 8).
- Staging: page-text.json and both seed outputs (report-presentation.json, report-v2.decl.json) are staged together in C1, so that surface-validate, report-generator and report-generated-only see one consistent set.
- Phone coverage, once in C1: `npm --prefix mobile run test:ci -- __tests__/schemas.test.ts --collectCoverageFrom=src/lib/schemas.ts --coverageDirectory=$HOME/Buildo-scratch/lanes-20261222/card557/cov`.
- Record the line figure for mobile/src/lib/schemas.ts in c1-mobile.txt against the 80 % of Spec 90 line 96. No coverageThreshold enforces it.
- The coverage folder points outside the repo, because mobile/coverage is not git-ignored.
- Evidence: c1-red.txt, c1-green.txt, c1-generators.txt, c1-mobile.txt.

**C2 (the counts, the response key, the register row)**
- Message: `feat(135_mcfrontend_decisions_register): MF-145 C2, the chip counts made on the server by roof form with the Renovate lock and the vacant reading, sent on the page response and read by the phone, and the register row, the handbook regenerated (task-557)`.
- Tests first: T19-T36, T39, and the C2 half of T42. Save c2-red.txt.
- Then write the code: counts.ts and project.ts; core.ts PAGE_RESPONSE_KEYS, validCounts and PageView; lookup-flow.ts; types.ts counts; schemas.ts counts.
- Records:
- The Spec 135 FE-75 row. It names the lock src/tests/report-categories.logic.test.ts and the red evidence c1-red.txt and c2-red.txt, and puts FE-34 in the Amends cell (the tree contract gains `category`; line 61 stays).
- The FE-75 row also says the card draws nothing and that the drawn-sha staling is deliberate.
- The line 17 rewrite to `FE-76`, with a dated note in the rule 3 form and the prior text kept, checked by `git diff --word-diff`.
- The dated note on mcadopt-standard.md: a section key and the categories list are not a 13th element (RR-1312, RR-1326).
- generate-surface-handbook `--write` (Spec 136).
- Evidence: c2-red.txt, c2-green.txt, c2-generators.txt, c2-mobile.txt.

**Red evidence method.**
- The new tests are staged with no code.
- Run `npx vitest run <the commit's test files>`. The phone part runs with `npm --prefix mobile run test:ci -- --coverage=false __tests__/schemas.test.ts`.
- Each new case must fail for its stated reason. Save the output to cN-red.txt: about 2,000 bytes, trimmed to the failing names and their reasons.
- Survive locks (T41, T42) are green before the code. They are proven red by a planted change shown in the same file, then restored.

**Green evidence method (the task-561 form).**
- Stage the whole commit set less the evidence files. Commit with a message that has no Task trailer. Pre-commit runs the cheap gates, typecheck, lint, the related run and the hook pin tests, and the commit-msg hook then refuses.
- Save that output to cN-green.txt.
- Add explicit runs of src/tests/surfaces/option-literal-scan.logic.test.ts and src/tests/non-null-assertion-comment.logic.test.ts. The related run cannot see a text-reading lock, and the null-assertion rule is otherwise only checked by the full suite.
- Fallback: if the hook run is refused for a reason other than the trailer, or the host memory floor (25 % free) is not met, run `VITEST_MIN_FORKS=4 VITEST_MAX_FORKS=4 npx vitest run <files>` per file. Save each output to the same file with the reason. Then commit for real with `Task: task-557`.

**Non-null assertions.** New code avoids `!`. Any that remains carries a why comment on or above its line (repo rule 2.3).

#### 8. Generators (B2)

1. `node scripts/surfaces/_schema/seed-report-v2.mjs --write` writes the seed's four outputs:
 - report-presentation.json: three page lines;
 - report-v2.decl.json: one provenance sha line;
 - report-v2-seed/catalogue-fields.json: expected byte-identical;
 - report-v2.rulings.json: must stay unchanged.
 Restore catalogue-fields.json or the rulings file if either is written, and name it in the evidence. Check with `--check`.
2. `node scripts/analysis/report-schema.mjs --write` writes docs/reference/maxbld-report-v2-schema.md (the RS-16 gate row). The other five docs/reference outputs must stay unchanged; restore any that are written and name them. Check with `--check`: exit 0, with RS-13 WARN as today.
3. `npx tsx scripts/surfaces/report-capture.ts` writes src/tests/fixtures/surfaces/report/*. Only fingerprint lines change, because presentation and decl are in FP_FILES (report-checks.mjs:22-28). Check with `--check`.
4. `npx tsx scripts/surfaces/report-page-capture.ts` writes:
 - src/tests/fixtures/report-page/*.json: fingerprint, and `category` on every built option section;
 - props/*.mobile.json: the view gains `category`, and the props member is carried over unchanged;
 - the landing sample: fingerprint and 13 category lines.
 It rewrites every golden, props file and the landing sample in one run (report-page-capture.ts:274-276). After the write, `git diff` must show category and fingerprint lines only in the page goldens, and fingerprint lines only in the lifecycle props files. Anything else is restored and named. Check with `--check`.
5. C2 only: `node scripts/surfaces/generate-surface-handbook.mjs --write` writes Spec 136. It has no check; git diff shows only the FE-75 row.
6. Checks only:
 - `node scripts/surfaces/emit-mobile-surfaces.mjs --check` (unchanged);
 - `node_modules/.bin/tsx --tsconfig mobile/tsconfig.json scripts/surfaces/house-details-golden-capture.ts --check` (unchanged);
 - `node scripts/analysis/report-schema.mjs --dry-report`, whose RS-15 states are pinned by T40.

Not run, because no input moves: generate-surface-registry (no surface added) and the system map (no new spec path).

#### 9. Size (bytes of review diff; tests at 1.4 times plan; evidence about 2,000 bytes a file; rewritten long lines counted twice; deleted lines counted in full)

| Row | Expected | High |
|---|---|---|
| Code: counts.ts 7,400 (unitsOf, memberCounts, vacant, null-safe lockedOf); project.ts 2,500 (PageResponse line rewrite); core.ts 4,500 (three long type lines rewritten); lookup-flow 700; types.ts 1,600; schemas.ts 2,500; RS-16 5,000 | 24,200 | 37,100 |
| Data: report-page.json (26 short section lines and the 12-line list; lines 2 and 635 untouched) 1,800; tree schema section line rewrite 1,400; page-text, decl and presentation 700 | 3,900 | 6,100 |
| Tests (v1 40,000 / 51,000, plus: property test 3,500 / 5,000; lookup test 1,100 / 2,000 net of the dropped T33 text pin; vacant, T23, T26 and T28 cases 3,700 / 5,300; regression cases T31, T40, T41, T42 4,900 / 7,000; phone cases 1,400 / 2,000) | 54,600 | 72,300 |
| Generated, not exempt (landing sample in C1, schema md row) | 2,400 | 5,800 |
| Spec 135: line 17 is 11,558 bytes at the head, rewritten whole, about 23,900; FE-75 row 3,900 (Amends FE-34, both red files, the sha staling) | 27,800 | 31,600 |
| Spec 136 regenerated 2,600; standard note 1,800 | 4,400 | 7,000 |
| Prereg | 6,800 | 6,800 |
| Panel | 2,900 | 2,900 |
| Evidence (8 files; high 10; the coverage figure goes inside c1-mobile.txt) | 16,000 | 24,000 |
| **Total** | **143,000** | **193,600** |

Exempt and not counted: the page goldens, props and surface report goldens (rule-lists.json `exempt`).

Re-price record:
- RR-1312: the roof_forms lines, the unlock_flag and their gate and test cases add about 4,000 bytes expected and 6,000 high over the scope ruling's 141,000. The ruling's lower Spec 135 figure (39,000) is replaced by the measured figure.
- The plan grounder's SIZE (RR-1221, nothing cut) adds 15,900 expected and 23,300 high: code +900 / +1,400, tests +14,600 / +21,300, Spec 135 and notes +400 / +600.
- My own count of the added rows foots to the same figures. The six new section 6 lines and the task-126 line are plan text, not diff.

Per commit:

| Commit | Expected | High | Cap |
|---|---|---|---|
| C0 | 9,700 | 9,700 | 12,000 |
| C1 | 41,900 | 62,700 | 70,000 |
| C2 | 91,400 | 121,200 | 130,000 |

The C2 cap rises from 120,000 to 130,000. This is a grounded raise under RR-1238 (one card, not split), logged in GROUNDER-OUTSIDE.txt SIZE. C2 high is 8,800 under it. Output-review fix commits come out of the remaining 102,000 under the stop-and-report figure. Stop-and-report: 245,000 bytes, measured by the station's review diff; past it the builder stops and a grounder rules (E2). The registered stop is 376,000. Both are untouched.

#### 10. Acceptance lines, each with its instrument

- AC1 met: the chip words are page-text keys read through `categories`, typed in no client. Instruments: T12, T19 (words from page text), T37.
- AC2 met: exactly one category per option section; it fails on none or two, with planted twins. Instruments: T2, T3, T4, T5.
- AC3 met as ruled. Counts are made on the server; the client counts nothing; a hidden option is in no unlocked count; five renovation options give 5.
- The exception is named: RR-1254 (6 with a lock like the mock), confirmed by RR-1326 for a lot that is not vacant. In a locked category on a lot not known to be vacant, a hidden ready member counts (section 2.3).
- The engine cannot produce five before details (project.ts:669).
- Instruments: T21, T22, T23 and its variant, and T25 (five via a five-id ready list, and after details via a stored row that hides one). T34: the phone only parses.
- AC4 met as ruled (RR-1254, RR-1326).
- Before details, ren is the lot's ready renovation count with locked true: 6 on a lot not known to be vacant, 0 on a vacant lot.
- After details, locked is false. When the stored rows hide none, the count is unchanged: entering the details does not itself change it.
- The route recomputes the record after the insert (src/app/api/parcels/house-details/route.ts:103). The after-details no-rows state (ren 0, unlocked) is the failed-store state only. T28 pins it as the defensive case, and its undo is one condition (section 2.3).
- Instruments: T23, T24, T28, T30.
- AC5 met: the locked function is total over the input states, including null and undefined flags and a lot marked empty only. That lot reads locked with count 0 under the RR-1326 vacant default. Instruments: T26, T30, T39.
- AC6 NOT MET as written ("both strict schemas"); met as ruled. The ruling is the scope ruling's point 5, confirmed by the plan grounder (GROUNDER-PLAN.md, plan-compliance-agents-s5-1to3#1, under RR-1292 and RR-1311, reversible). Undo: make the phone view strict in one place. Point 5, verbatim:
**5. Strict or plain for the phone schema.**
- Plain and lenient. That is the house form at mobile/src/lib/schemas.ts:435-441 and :463, and the stated rule at :370 and :402-404 ("older server or server-added field never raises").
- `counts` is parsed leniently: a bad value drops to undefined and the lookup is kept.
- The new section key `category` is `z.string().optional()` on the phone section object.
- The server side stays strict, as lookup/types.ts:182 and :221 already are. `category` on the section and a closed `counts` are added there.
- AC#6's "both strict schemas" cannot be built for the phone. It would break an installed build against an older server. Ruled: strict on the server, plain on the phone.
- Parse tests in both directions:
  - the phone parses a view with no `counts`;
  - it strips an extra key;
  - it drops a malformed `counts` and keeps the rest;
  - the server rejects a stray key.
- Precedent test: mobile/__tests__/schemas.test.ts:351-356.
The phone `category` is made lenient rather than `z.string().optional()`, which the grounder confirmed (GROUNDER-OUTSIDE planner conflict 6). Spec 90 section 4 drift is not widened, because the phone key is plain like house. Instruments: T18, T32 (server); T17, T34, T42 (phone).
- AC7 NOT APPLICABLE for "every new part placed or listed": there is no new part; category and counts are a section key and a response key. The second half is met: the phone draws every state without a throw. Instrument: T35, using reportScreens.golden.test.ts over every rewritten props view plus a counts view.
- AC8 met: the web report and landing sample keep passing, and the sample is rebuilt by its writer.
- src/tests/surfaces/report-golden-parity.logic.test.ts:78 checks the fingerprint is fresh, and src/tests/surfaces/web-landing.logic.test.ts reads the sample. Neither holds a literal value, so no pin moves and no dated prior-value comment is owed there.
- The only re-pins are the admin response keys (T36) and the RS-15 states (T40), each with its prior value in a dated comment.
- Instruments: T16, report-page-capture `--check`.
- AC9 met at C2: the FE-75 row, line 17, and the dated notes on Spec 135 and the standard. Instruments: every generator check in section 8; the mcbylaws-gate and register-locks-resolve tests green.
- AC10 met: section 1.
- AC11 met: the operator sees nothing new. Instruments: props members unchanged (reportScreens.golden test), house-details capture `--check`, and the web report-page.ui and report-view.ui tests unchanged. The FE-75 row says "draws nothing".
- AC12 met: owed rows go on existing cards (NOTES OWED: task-564, task-566, task-537, task-284, task-278 to task-283; RR-1018).
- AC13 to AC19: section 11.

#### 11. M1 to M7

- M1 met: section 3, line 15, and section 1, A1 to F1, each with its section and result line.
- M2 NOT APPLICABLE: the card adds the chip data and draws nothing. The drawn sha moves, but `accepted` is empty, so no switch-subset evidence is due. The stale tables are re-run by the switch-on cards (section 2.8). The chips, counts and lock are drawn by task-564 and task-537.
- M3 met by `node scripts/analysis/report-schema.mjs --check` at exit 0, with RS-14, RS-15 and RS-16 PASS and RS-13 in today's WARN state.
- task-560 has landed RS-13 (report-schema.mjs:714). Its strict arm FAILs accepted options, and `accepted` is empty (report-page.json:720).
- The touched options are ready and stay on the WARN arm. Running strict on them would FAIL empty cells that only a switch-on card fills, so RS-13 strict for each option touched is NOT APPLICABLE. Standard rule 7's prior text is at docs/specs/02-web-admin/mcadopt-standard.md:20, read with its dated note.
- The counts declaration the gate checks is the categories list and the closed key in PAGE_RESPONSE_KEYS. RS-16, T12 and T31 are its cases (section 2.7).
- M4 met: the three chip words are page-text keys, and every count is served by the server. No word or number is typed in a binding. Instruments: T12, T19, T31, T37.
- M5 met at close from `git diff --numstat` against the C0 parent, counted for mobile/src, src/lib and src/components.
- Expected: src/lib about +125 / -6, mobile/src about +18 / -1, src/components 0. Deleted: nothing.
- Reused: the page table, the ready, hidden and not_evaluated lists, houseDetailsPageFlags, PAGE_TEXT, the validHouse form, the lenient house schema form and the landing sample generator.
- M6 met: the seat answers are on record (seat-integration-1.md, seat-reality-check-1.md, seat-regression-1.md), and each finding is ruled in docs/reports/reviews/task-557/GROUNDER-PLAN.md.
- M7 met: `git diff --name-only` holds no .html and no mock file. The words are authored in page-text.json from RR-1247 and the signed table keys. FE-48 (OWED) is named in words.
- Short bubble titles (a Description item; no AC lists it): met by the pin T13.

#### 12. The numbered test list (the output reviewer ticks each; R = proven red before code, G = green after)

Every row is proven red before the code and green after, with these exceptions:
- T6 is not added, because it duplicates an existing guard.
- T9 only becomes testable at the new gate.
- T16 has one planted case red.
- T11, T37 and T38 are existing tests listed as checks.
- T41 and T42 are survive locks: green before and after, and proven red by a planted change.

Each row shows: test number. Commit. File: what the case proves.

**C1**
1. C1. report-schema.logic: RS-16 PASS on the committed table (red: no RS-16 gate).
2. C1. report-schema.logic: RS-16 FAIL on a planted option section with no category.
3. C1. report-schema.logic: RS-16 FAIL on the planted twin category ['nb','rent'] (a list of two).
4. C1. report-schema.logic: RS-16 FAIL on the planted twin duplicate id in categories.
5. C1. report-schema.logic: RS-16 FAIL on a category id not in the list.
6. C1. report-schema.logic: RS-16 FAIL on a categories text with no page text (planted key), and on an unlock_flag not in flags. Not added: it duplicates an existing guard.
7. C1. report-schema.logic: RS-16 FAIL on roof_forms missing, 0 or 1.5.
8. C1. report-schema.logic: RS-16 FAIL on a roof option (found from the roof_flat_ flag prefix) planted with roof_forms 1.
9. C1. report-schema.logic: RS-16 FAIL on a non-option section carrying category or roof_forms (testable only once the new gate exists), and on a category with no option section.
10. C1. report-schema.logic: the gate table row RS-16 is in docs/reference/maxbld-report-v2-schema.md after `--write`.
11. C1. report-schema.logic: `--dry-report` still prints 13 option lines (pin unchanged, 13). Kept as a check; T40 carries the weight.
12. C1. report-categories.logic:
  - membership from the table equals the mock's rows: nb o1, o2, o4, o5, o6; ren o7, o9-o13; rent o3, o8;
  - roof_forms is 2 on o3, o4 and o8 and 1 elsewhere; o8's 2 is pinned against the mock rows option-8 and option-8P, with no flag behind it;
  - the categories order is nb, ren, rent;
  - the text keys and their page-text values are New Build, Renovate Existing and Rental Build (RR-1247).
13. C1. report-categories.logic: every option section has a title part whose content key has a non-empty page text (the bubble titles).
14. C1. report-page.logic: buildPage carries `category` on every built option section, equal to the table's, and on no other section; the tree validates against report-page.schema.json.
15. C1. report-page.logic: the tree schema refuses a section with category '' (planted).
16. C1. web-landing.logic: every option section of the landing sample tree, including the clones o5, o6 and o8, carries the page table's category for its id (13). Red only on a planted wrong category.
17. C1. mobile schemas.test: a view whose sections carry category parses and keeps it; a non-string category is dropped and the view kept.
18. C1. report-categories.logic: server types.ts accepts a section with category and refuses a stray section key.
40. C1. report-schema.logic: the `--dry-report` RS-15 state after C1 reads stale for the ten ready options and stub for o5, o6 and o8. A dated comment holds the prior states (green for the ten, stub for three, measured at 23f9e6f48). Red before the table change, because the ten read green.
41. C1. report-categories.logic: RECORD_SHAPE_SHA (project.ts:537) equals its value at 23f9e6f48, with the prior value in a dated comment. A survive lock: a planted category field in RECORD_FIELDS turns it red.
42. C1 half. mobile schemas.test: the current ReportPageViewSchema parses a view carrying an unknown section key, keeps the view and strips the key. This pins the older phone against a newer server. A survive lock.

**C2**
19. C2. report-categories.logic: categoryCounts on the committed table, nothing hidden, house_details_entered true, vacant false, gives 4 / 6 / 2 with locked [false, false, false] and words from page text.
20. C2. report-categories.logic: every option section in ready (a planted ready list taken from the table's own ids) gives 6 / 6 / 4.
21. C2. report-categories.logic:
  - a hidden o3 gives rent 0, and a hidden o4 gives nb 2 (both roof forms dropped together);
  - an o3 shown with roof_none_o3 true (plain title) counts 2;
  - an o3 in not_evaluated counts 2 (F3 default, NOT_EVALUATED_COUNTS);
  - with NOT_EVALUATED_COUNTS false planted, it counts 0.
22. C2. report-categories.logic: a section outside ready and not listed in hidden is in no count.
23. C2. report-categories.logic:
  - locked (flag false), vacant false, all six in hidden: ren 6;
  - the variant: locked with one ready renovation id hidden by a stored hidden state still counts it, so ren 6 (RR-1254);
  - locked with vacant true: ren 0, locked true.
24. C2. report-categories.logic: unlocked gives ren 6 with none hidden and locked false; entering the details does not change the count.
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
  - a flag value that is absent or not a boolean: locked;
  - a flags object that is null, and one that is undefined: locked, with no throw.
27. C2. report-categories.logic: a category with no unlock_flag is never locked, whatever the flags.
28. C2. report-categories.logic: projectStoredPage always sends counts. The unlocked cases are planted, because no dev lot reaches them before the turn-on card.
  - Admin preview (no house input) with ready rows: ren locked, 6.
  - A lot with no stored rows: 4 / 6 locked / 2.
  - A lot whose options are not evaluated (the lot-size rule): 4 / 6 locked / 2.
  - A lot whose houseplex is hidden by a stored hidden state before the lot-size rule runs (implausible size): 4 / 6 locked / 0.
  - Details entered with no renovation rows, the failed-store state: ren 0, unlocked.
29. C2. report-categories.logic: the house input of a failed settings read (enabled false) with all three stored gives ren unlocked (the read error path).
30. C2. report-categories.logic: projectStoredPage with owner {empty_lot: true} only (vacant lot):
  - with no renovation rows: ren 0, locked true;
  - with stored renovation rows in the vacant_lot not_applicable state (the hidden state name read from presentation): ren 0, locked true;
  - the same lot with no owner rows: ren 6, locked true (the RR-1326 assumption);
  - all three stored plus empty_lot: ren 0, unlocked.
31. C2. report-page.logic: buildPage accepts a valid counts, and accepts an authored response with no counts. A ctx with no categories and no counts passes, and a ctx with no categories but with counts raises no counts defect. It refuses with `RR-PAGE response: counts` on:
  - not an array;
  - wrong order;
  - an unknown category;
  - a count of -1 or 1.5;
  - a non-boolean locked;
  - an empty word;
  - a stray item key;
  - a missing item.
32. C2. report-categories.logic: the server types.ts view with counts parses; a stray item key and a count of -1 are refused.
33. C2. parcels-lookup-page.logic (behavioural, through the real route handler and lookup-flow):
  - a mocked stored response, GOLDEN.response_fixture plus a valid counts value, gives page.counts equal to it, and the rest of the page equals GOLDEN.view;
  - with counts absent, page equals GOLDEN.view.
  The three existing GOLDEN.view equalities (:127, :203, :246) stay as they are.
34. C2. mobile schemas.test:
  - counts absent gives undefined, and a valid value is kept;
  - malformed values are dropped whole and the view kept: a count as a string, locked missing, not an array, and item 2 of 3 with a string count;
  - a two-item array that parses is kept;
  - an extra item key is stripped.
35. C2. mobile schemas.test: reportProps over the page_v21 view with counts and category added draws without a throw.
  - Fallback (E2): if ReportBinding cannot load in the node environment of schemas.test, the case moves to reportScreens.golden.test.ts by a grounder ruling.
  - The existing reportScreens.golden.test.ts over every rewritten props view is the category half.
36. C2. admin-report-preview-live: the response keys are re-pinned to ['counts', 'flags', 'hidden', 'not_evaluated', 'page', 'values'], with a dated comment holding the prior pin. Red: the old pin fails once counts is sent; green after the re-pin.
39. C2. src/tests/property/report-counts.property.test.ts (fast-check, the house-details.property form), over arbitrary hidden and not_evaluated subsets, flags (including null and non-boolean values), vacant, and ready lists drawn from the table's own ids:
  - the result has length 3 in the order nb, ren, rent, and never throws;
  - for an unlocked category the count never rises when hidden grows;
  - for a locked category on a lot that is not vacant, the count does not depend on hidden;
  - every count is between 0 and the sum of unitsOf over the ready members;
  - with vacant true, a locked category's count equals the unlocked count for the same hidden.
  Red before code: counts.ts is absent.
42. C2 half. mobile schemas.test: the current schema parses a view carrying an unknown top-level key beside counts, keeps the view and strips the key.

**Checks run in the green evidence (existing tests)**
37. C1 and C2. option-literal-scan.logic: green, baseline unchanged (counts.ts and core.ts type no option id).
38. C1 and C2. non-null-assertion-comment.logic: green.

#### 13. Not built, and who owns it

- The chips, the count display, the locked and unlocked words and the main loader closing: task-564. Whether a zero chip is drawn or dimmed is task-564's call.
- The renovation loader closing: task-537.
- Title bindings of the chip words: none. The rows stay mock_only with task-566, and must end mock_only or table, never legacy.
- The option lists moved out of code: task-564. The gap: the phone view carries category only on built sections, o5, o6 and o8 are absent from it, and roof_forms is not on the tree. task-564 is asked to read the eight slots through an emitted slice of the table (emit-mobile-surfaces.mjs) and not through a second list in code. This plan does not decide that for task-564.
- Each roof form drawn as its own card, as in the mock: task-564 and task-566 (RR-1326 reading).
- o5, o6 and o8 entering ready: their switch-on cards (task-278 to task-284; o6 has none, RR-1270 item 4). o8's roof_forms cross-check: task-284. Re-running the stale compare evidence: each switch-on card.
- Share controls: carried in the next-session file under RR-1201 item 3; no card yet; not a task-557 item.
- Engine refs, model key, corner and lane flags: the engine cards (route grounder ruling of 2026-12-21).
- Response fixtures gaining `counts`: task-564, which draws the chips and needs them. buildPage accepts their absence here (section 2.5).
- The behavioural lookup-flow test: built here as T33 and no longer owed.
- The operator's answer on a vacant lot (0 by the grounder default) and on a not-evaluated card counting: the orchestrator relays both. Each undo is one term or one constant in counts.ts.

Unverified until the lane runs:
- what each generator actually writes beyond the headers (B2 checks in the evidence);
- whether ReportBinding loads in schemas.test's node environment (T35 fallback);
- the exact Spec 135 line 17 byte count after the rewrite;
- the seat cohort figures in section 2.3 (seat SELECTs, not re-run by the grounder or the planner);
- the name of the presentation hidden state for vacant_lot rows (read by the lane for T30; the grounder cites renovation.js:130 and presentation states.hidden).

Plan review round 1: 73 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-557/GROUNDER-PLAN.md; triage docs/reports/reviews/task-557/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 MED folded The ruling is the sc
plan-compliance-agents-s5-1to3#2 MED folded Field table: ~/Build
plan-compliance-agents-s5-1to3#3 MED folded The counts declarati
plan-compliance-agents-s5-1to3#7 MED folded The after-details no
plan-compliance-agents-s7-s11#1 MED folded Undo: make the phone
plan-compliance-agents-s7-s11#2 MED folded entering the details
plan-compliance-agents-s7-s11#3 MED folded A member hidden by a
plan-compliance-inc-1#1 MED folded It would break an in
plan-compliance-inc-1#2 MED folded The no-rows state ar
plan-compliance-inc-1#3 MED folded The exception is nam
plan-compliance-mobile-90#1 MED folded Spec 90 section 4 dr
plan-compliance-mobile-90#2 MED folded The card note senten
plan-compliance-mobile-90#3 MED folded Mock: ~/Buildo-scrat
plan-compliance-mobile-90#4 MED folded Instruments: T23, T2
plan-compliance-mobile-90#5 MED folded RS-16, T12 and T31 a
plan-compliance-mobile-98#1 MED folded Instruments: T18, T3
plan-compliance-mobile-98#2 MED folded It cannot be built,
plan-compliance-mobile-98#3 MED folded The mock sentence th
plan-compliance-mobile-99#1 MED folded Plain and lenient. T
plan-compliance-mobile-99#2 MED folded The v28 file is no l
plan-compliance-mobile-99#3 MED folded Before details, ren
plan-compliance-mobile-99#4 MED folded The closed response
plan-compliance-ms-1#1 MED folded The server side stay
plan-compliance-ms-1#3 MED folded After details, locke
plan-compliance-ms-1#4 MED folded In a locked category
plan-compliance-ms-1#5 MED folded It is replaced by th
plan-compliance-plan-protocol#1 MED folded Parse tests in both
plan-compliance-plan-protocol#2 MED folded 24. C2. report-categ
plan-compliance-surface-136#1 MED folded which the grounder c
plan-engineering-eng-all#1 MED folded Engineering standard
plan-engineering-eng-all#2 MED folded (fast-check, the hou
plan-ux#1 MED folded T28 pins it as the d
plan-ux#2 MED folded RR-1254 (6 with a lo
integration#1 MED folded report-v2-seed/catal
integration#2 MED folded a mocked stored resp
integration#4 MED folded task-564 is asked to
reality-check#1 MED folded The numbers count fo
reality-check#2 MED folded rent reads 0 on 7 lo
reality-check#3 MED folded On dev today every c
regression#1 MED folded An authored response
regression#2 MED folded After C1, every exis

## Implementation Notes
Dated note 2026-12-22 (M-246, prior text kept; board record by the orchestrator; RR-1265, operator, verbatim: "we need to eliminate all tasks designed to do the same thing"; RR-1267, operator, verbatim: "3. yes" (placement: shared report parts in 1·D) and "4. yes" (the label McAdopt); RR-1270, operator, verbatim: "1-4 yes"; adoption plan revision 9, Part 2): this card is now a McAdopt card and applies docs/specs/02-web-admin/mcadopt-standard.md whole; it carries the Standard line in its Description and the acceptance lines M1 to M7, each answered for this card. Milestone m-8 to m-3 (increment 1·D, with the shared report parts). The design source is named by role: the approved phone report mock, pinned by path and sha256 at this card's plan; the v28 file named in the Description is no longer the pointer. The category of each option is one standard element of the standard element set that task-560 (ADOPT.GEN-1) declares, not a field of its own per option. Size, scope and order in the Description are unchanged.

2026-12-23 taken on the board at lane launch (lane mcchips557, worktree /Users/brettpreston_macmini/Buildo-wt-mcchips557, branch wf2/mcchips557), RR-0240

## References
- docs/reports/reviews/task-557/GROUNDER-PLAN.md
- docs/reports/reviews/task-557/TRIAGE-PLAN.md
- docs/reports/reviews/task-557/seat-integration-1.md
- docs/reports/reviews/task-557/seat-reality-check-1.md
- docs/reports/reviews/task-557/seat-regression-1.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
- compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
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
- RR-0762 task-506 three review parts and Not yet available on Options 4 to 8; task-498 the cut, the wide push check and the fold rules; the count card cut from task-130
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
- RR-1096 Migration 342: the measured rolled-back write is enough for the storage-sizing line
- RR-0167 Answer ONE-13
- RR-1135 task-550 lands as built; acceptance item 3 (the bottom checklist fully visible) closes as not met; a fit card follows if the phone look shows it still cut off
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
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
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
- Dated note 2026-12-09 (M-246, prior text kept; task-534 RECORDS.SWEEP, lane mcrecords534; this direct edit allowed by RR-1008, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5350, operator, verbatim: "yes. the planner can update the milestones"; the problem lines above stay as written): "Customer report returns nothing (page:null until MB-44)" is overtaken: the report shell, task-484, is BUILT (fold 09b43367a). "All-lot headline fill not built (MB-38)" is overtaken: the 2026-11-18 storage ruling computes a lot's numbers on its first open and stores them, with no all-lot fill (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:702-705; McStorage policy v2, backlog/docs/doc-16). "Report declaration generated from the catalogue, not designed (design-fit)" is overtaken: task-345 built the report page table that gives every gap of the approved report its task (fold cf2f16acf). "CoA: no owner, no catalogue rows" is overtaken: task-188 built the CoA catalogue rows (fold be89b3751). RR-1001, asked "5. Move the cost card from the launch milestone into 1·D?", operator, verbatim: "5. y": the cost card, task-277, belongs to 1·D (m-3), not to the launch gate (the card's own milestone field is not changed by this note). RR-1001 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5309), asked "1. Merge into the 12 cards above?", operator, verbatim: "As per teh Questions. yes - but which milestone do they go into and is this updated". The 12 cards are a proposal in ~/Buildo-scratch/lanes-20261209/COVERAGE-MAP-20261209.md, not built and not yet placed in milestones. RR-1005 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5333), operator, verbatim: "Well let's stick with the side view images and then get the picture tuner and use the picture tuner to create them now." RR-1006 (:5338), verbatim: "We need to record this stadnardization policy as well.  This should be held in McFrotnend or McReport as our standard and the Mcokc report should note this as well - so there is no confusion". RR-1007 (:5344), verbatim in part: "We have a number of things for the handbook - standard forms for the costs, main image, side view, top view, blueprints, bylaw variances. We need to ensure the McFront-end handbook reflects the mock report design." The side view is a saved image on every option, and the standard is to be held in the McFrontend handbook; neither is written yet.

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
- (none)

## Prior reviews and lane reports
### task-557 (this task)
- docs/reports/reviews/task-557/FINDINGS-PLAN.md
- docs/reports/reviews/task-557/FOLD-CHECK-2.md
- docs/reports/reviews/task-557/FOLD-CHECK.md
- docs/reports/reviews/task-557/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-557/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-557/GROUNDER-PLAN.md
- docs/reports/reviews/task-557/READERS-PLAN.md
- docs/reports/reviews/task-557/TRIAGE-PLAN.md
- docs/reports/reviews/task-557/seat-integration-1.md
- docs/reports/reviews/task-557/seat-reality-check-1.md
- docs/reports/reviews/task-557/seat-regression-1.md
### task-556 (dependency)
- docs/reports/reviews/task-556/FINDINGS-PLAN.md
- docs/reports/reviews/task-556/FOLD-CHECK.md
- docs/reports/reviews/task-556/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-556/GROUNDER-PLAN.md
- docs/reports/reviews/task-556/READERS-PLAN.md
- docs/reports/reviews/task-556/TRIAGE-PLAN.md
- docs/reports/reviews/task-556/seat-integration-1.md
- docs/reports/reviews/task-556/seat-reality-check-1.md
- docs/reports/reviews/task-556/seat-regression-1.md
- docs/reports/lanes/2026-12-20/mcreno138/REPORT.md (lane report naming task-556)
- docs/reports/lanes/2026-12-21/mchouseapi555/REPORT.md (lane report naming task-556)
- docs/reports/lanes/2026-12-21/mchousepage556/REPORT.md (lane report naming task-556)
- docs/reports/lanes/2026-12-22/mcadoptstd/REPORT.md (lane report naming task-556)

## Dependencies
- task-556 McReport card: the house-details page: the existing house, the prompt and the form before details, the six renovation options after, on the phone and the web (card four of four with task-138; RR-1226, RR-1222) · status: BUILT
  final summary: Review round 1: 2 fixed, 0 task, 0 ruling, 0 wontfix, 2 pile; grounder docs/reports/lanes/2026-12-21/mchousepage556/GROUNDER.md; triage docs/reports/lanes/2026-12-21/mchousepage556/TRIAGE.md
