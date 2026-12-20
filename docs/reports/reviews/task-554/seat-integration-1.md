Seat: integration
Head: 55251c0afa2d13fd98c2cf90386e79e58d90f814
Plan: task-554 at 55251c0afa2d13fd98c2cf90386e79e58d90f814

Method: I read the whole card and the grounding pack. I checked the code at this head. `git diff --stat b49730d09 HEAD -- src scripts mobile` is empty, so the plan's "read at b49730d09" cites still hold. I found no CRITICAL or HIGH issue. The plan's pin table is sound against the test code I read. I sampled about 40 section 10 "not changed" lines (cites and claims) and found no wrong cite. The two claims that need qualifying are in integration#1 and #3.

### integration#1 MED: The shape move and the o7 rule both change Tracked Lots, and the plan says the opposite or says nothing
Plan 3.8 says "RECORD_SHAPE_SHA moves ... every stored report is recomputed once". Section 10 says tracked.ts is "not changed ... neither changes on this card".

**The list does not recompute.**
- `src/lib/parcels/tracked.ts:202-204`: `async function storedSize(...) { const stored = await readStoredRecord(db, parcelId, settingsSha); if (stored === null || pageForVerdict(stored) === null) return noLineagePick(favourite);`.
- A record stamped with the old shape is out_of_date (`project.ts:519`: `if (stamps.some((s) => s.shape_sha !== current.shape_sha)) moved.push('shape')`).
- `ensureLotRecord` runs only on the track POST (`tracked.ts:265`) and when a report is opened.
- So after deploy every tracked lot loses its size on the list, with no recompute, until the user reopens that lot's report.
- `src/tests/parcels-tracked.infra.test.ts:689` already pins this behaviour ("a record stamped with an earlier record shape: no size, Option 1"). No test change is needed.

**A favourite on o7 behaves differently.**
- `tracked.ts:152-158`: `favouritePick` reads `lineage.options[favourite]?.shown_as`; `if (!o || state !== SHOWN) return nameOnly;`.
- An o7 with no Back used to be `shown` with a computed 0, so it gave a size of "0 sq ft". Under 3.11 it becomes `not_evaluated` and gives the name only.
- That is the better result. Nothing in the plan states it or locks it.

Smallest change: reword 3.8 to "the Tracked Lots list shows no size until each lot's report is next opened". Reword the tracked.ts line in section 10 to say it is unchanged in code but its input moves. Add a twin to TA10, or to a test in `parcels-tracked.infra.test.ts`: a favourite o7 whose height row is not_applicable gives the name only. That test file is not on the Files line. Either add it, or put the twin in `customer-report-read` (already on the line) through `pickRowOption`.

### integration#2 MED: Section 4 says "all regenerated" but names no generator, and no order, for the 72 tree goldens or the phone props
Section 4 names the generators for decl, schema md, rule map, rule lists and handbook. It does not name the generator for the tree goldens or for the phone props.

- **72 tree goldens in `src/tests/fixtures/surfaces/report/`.** Written by `scripts/surfaces/report-capture.ts` (`npx tsx scripts/surfaces/report-capture.ts`, with `--check`). That file is not on the Files line or in section 10. It is run, not edited, so it needs no Files entry. It does need a line in section 4 and the build checklist.
- **Phone props.** `mobile/__tests__/reportScreens.golden.test.ts:33`: `if (process.env.REPORT_PROPS_WRITE === '1')`. The props member of `src/tests/fixtures/report-page/props/*.mobile.json` is rewritten only by that environment variable. `report-page-capture.ts` header: "The `props` member ... is carried over unchanged". Plan 4 says "props regenerated" and does not say how.
- **Landing sample.** It is written by `captureLandingSample` inside `report-page-capture.ts` (web-landing T8 re-runs it byte for byte). The plan does not say the capture run also rewrites the sample.
- **Order.** Every golden fingerprints `FP_FILES` plus `report-page.json` and its schema (`report-page-capture.ts` `PAGE_FP_FILES`). So `seed-report-v2.mjs --write` (presentation, decl provenance) must run first. After it come `report-capture.ts`, `report-page-capture.ts`, then `REPORT_PROPS_WRITE=1` for the phone test. `report-schema.mjs`, `rule-lists.mjs` and the handbook and rule-map generators come last. Plan 12 does not state this order.

Smallest change: add to section 4 and build step 5 one ordered list with these five commands and their `--check` forms. Say that a red from any "is it current" test means the order was wrong, not that the golden needs hand-editing.

### integration#3 MED: The landing sample's `common` fills silently answer four of the new rows, so the "49 fills" count and the o7 values are unsafe
`scripts/surfaces/report-page-capture.ts:84-90`: `fillOf` tries the option's own fills first, then `illustrative.common`, for each of `role#brief` and bare `role`. Today's `illustrative.common` in `web_landing.sample.json` holds, among others, `size.row.value#B9.15`, `size.row.value#B9.21`, `above.row.value#B9.15` and `above.row.value#B17`.

- The new o7 sheet Rear (B9.15) and Width (B9.21), and the o7 face Rear (B9.15) and Width (B17), match them. So do the five's pending face Rear and Width parts (B9.15 and B17).
- With no own fill, those parts are filled with Option 1's figures ("24.6 ft (7.50 m)" and so on). The Width fill is Option 2's buildable-width text.
- Nothing throws, because the common keys are already "used".
- The plan counts 14 + 35 own fills but never says that those four briefs must be overridden. The five's face briefs B9.17, B9.11, B9.2, B9.3 and B9.18 and o7's B9.17, B9.11, B9.2, B9.3 and B9.18 are not in `common`. They throw "cloned value left unfilled" only for clones; o7 and o9 to o13 are own sections, so a missed fill there is not caught either.
- The "nothing pending" lock (`web-landing.logic.test.ts:403-411`) catches only a part left pending, not a wrong figure.

Smallest change: in 3.x or 4, list the own keys per section (`above.row.value#B17`, `#B9.15`, `size.row.value#B9.15`, `#B9.21`, plus the unshared briefs). Add a TA9 assertion that o7's Width and Rear values differ from o1's.

### integration#4 LOW: One open point about pin 12 and the owed count
I checked that the gap arithmetic holds.
- `scripts/analysis/report-schema.mjs:640-650` groups pending parts by `[section, brief, role, task, why]`.
- The seven face rows per option have distinct (brief, role) pairs: B9.17, B17, B9.15 and B9.11 on `above.row.value`; B9.2, B9.3 and B9.18 on `side.row.value`.
- So 35 rows are added and six removed: gaps 124 to 153, with-task 102 to 131, rows 173 to 202. That matches the plan's expectation.
- `TAG_RE` accepts `task-276`.
- `task-276` is WAITS, and TG3 (`report-page.logic.test.ts:223-228`) accepts LATER, WAITS or RUNNING.
- `task-554` appears in `report-page.json` as six owed entries plus notes. The only test naming it is the PINNED_OWNERS line.

No change needed. This item is only a record of what was verified.

### integration#5 LOW: The "No Back fits" rule does what it says, but a few reachable cases are not in the plan
Checked against `project.ts:609-628` and `renovation.js:62-109`.

- **Rule is sound for no_back_room and back_below_min_depth.** `renovation.js:75-80` sets `back = 0` and `below = true`, and `:99-100` writes the height row as `noBack ? noBackWord`, which is `NA(word)`. The word is in `not_applicable_reasons` (`building-types.json:390-392`). The size row `reno_back_gfa_m2` stays computed 0 (`:84-87`). So only the height arm can see it, as the plan says.
- **Rule order is safe.** The new arm applies only to `shown`, after `implausible`, so `reason` priority is kept. `flags` come out right: `sheet_o7` false, `reason_o7` true, `most_space` excludes o7 (`sized` is built from `shownPermitted`), `est_o7` is not computed.
- **Phone loader is safe.** `storyRowsOf` (`ReportBinding.tsx:1129-1138`) reads o7 by id and gets a pending row.
- **Meter is safe.** `hasEvaluatedOption` (`consumer-lookup.ts:66`) reads the legacy payload, not `shown_as`.
- **No test plants the case.** No test plants a not_applicable height row with a computed size. The only `not_applicable` plant is `customer-report-read.logic.test.ts:872`, on a renovation_interior size row.
- **Edge case with no screen path.** If `capped === 0` and the divisor is missing, `fitNE` is non-null but `floorNE` is null, so `noBack` is true and the height row reads `no_back_room` (`renovation.js:99-100`, `:68-70`), though inputs are what is missing. The sentence is "Not yet evaluated" either way, so nothing breaks. The rule must not claim "no_back_room means no room".

Smallest change: none required. If you want the edge case recorded, add one clause to 3.11.

### integration#6 NIT: Section 12 checklist 2 should name the extra loops it already depends on
These tests loop over all option sections of the table and read no new part: `report-honest-k2.logic.test.ts:18` and `report-shell-fields.logic.test.ts:81,113`. I checked both; they stay green, because `size.sub` is not `size.row.sub`, and `bigger.answer` and the other pending whitelists exclude the new roles. The plan lists them in section 10 and they hold. No change needed.

## Items I checked and found correct (no finding)
- **RECORD_FIELDS.** None of the seven fields is bound in `report-page.json` today, so 31 to 38 holds. All seven are declared in `report-v2.decl.json` and `catalogue-fields.json` as `catalogue:<field>`.
- **Brief pattern.** `report-page.schema.json` admits `B9.17.1` (`[A-H][0-9]+([.][0-9]+){0,2}`). `BRIEF_IDS` already holds B9.17 and B9.21, so only B9.17.1 is added (pin 1).
- **Sub join.** `ofBrief` in both renderers (`ReportBinding.tsx:123-125`, `ReportPage.tsx:64`) joins by `startsWith(b + '.')`. So B9.17.1 joins B9.17 only and does not clash with B9.1.
- **Owed pins.** The owed pin by section reconciles (o7 3 to 2, o9 and o10 2 to 1, o11 to o13 1 to 0; total 27).
- **Gallery flags.** `side_<o>` flags are buildPage's own: `core.ts:671` sets them from `sides` only for flags declared in the table. `est_o7` is the only projection flag to add.
- **Stored flags.** Row `flags` are persisted in the record (`report-record.ts:~122`: `flags: Array.isArray(r.flags) ? [...r.flags] : []`), so est_o7 survives the record path.
- **Bound-number lock.** `admin-report-preview-live.logic.test.ts:213` and `:217-220` (a2) will move, as pin 10 says. With no house entry, the "exactly six pairs" list gains seven o7 pairs.
- **Presentation status_text.** `report-checks.mjs:58,82` only require a text per `not_evaluated:` reason, so the three new keys are accepted. `report-tree.schema.json:133` already admits `not_evaluated:.+`.
- **Light-path rules.** The `check-task-files` and `rule-lists` "changed outside page" rules apply to light cards only (`rule-lists.mjs:515`). They do not bite this build card.

## Unverified
- **Test results.** I ran no suite and no generator. All counts (12 for the landing sample, the owed 27, the gaps 153/131/202) are from reading code and the table, not from a run. The first two B1 floors, T2's exact role list and the `report-pictures` o7 storeys (:76, :83) come "from the run" in the plan and I could not confirm them.
- **Common-fill collision.** Whether the `common` collision in integration#3 actually changes a value, or a later own fill makes it moot, only the capture run shows.
- **Tracked Lots tests.** Whether any `parcels-tracked.infra.test.ts` case plants a favourite o7 with a size row, so that integration#1's name-only result would flip a pin, I did not read to the end of that file.
- **Dated-note edits.** Whether the three dated notes of 9.1 to 9.3 are on task-276, task-126 and task-288 (commit d23a9d7e9 says so) I did not open.
- **Process note.** One of my grep commands used a `>` redirect to `/tmp/x` and created an empty file there. Nothing in the repo or git state was touched; it can be deleted.
