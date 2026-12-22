Seat: integration
Head: 0d2278bfac78615647b36a439c433475f74ce549
Plan: task-560 at 0d2278bfac78615647b36a439c433475f74ce549 (PLAN-560-v1)

Method. I read the card and plan, the A4 scope ruling, the standard, and cards 559 and 561 to 568. I searched the v32 mock and its field table (FIELD-TABLE-v32.md; the mock sha starts c7bb8211). I ran only `plan-readers --task task-560` and compared its importer and test lists with plan section 9; every path matches except 10 files, all of which the plan treats as changed. Then I opened the tests that count, pin or list what the plan moves (section 9 plus ad-slot.golden, mcadopt-cards, report-compare logic and property, and the web-landing, mobile and tracked tests). I ran no test, suite or generator, and everything is by reading, so UNVERIFIED applies to any run-time claim below.

Held with no finding:
- ad-slot.golden.test.ts (not changed) holds. The decl count at :87-89 is unchanged because no decl field is added or removed. The placements checks at :196-200 read keys, max_slots and disclosure, never `on`. The tree ad goldens carry no ad_position field. admin-placements-seed, placements-preview (:66-76, refusal for position 1) and migration-349-350 read no `on`. ad-targeting-keys :172-181 is the only `on` pin, and it is on the Files line.
- mobile reportPage.behaviour :84-102 and reportScreens.golden :229-237 and :290 hold: ad_o2 stays unique and the `.ad.` refs are generic.
- The P11 target (:352 names the first ad section) is right.
- report-page.ui :90 holds because the ad is still an `aside` outside the option.
- The `option` anchor does not break report-page.ui :438, which selects articles by nth-of-type.
- customer-report-read :875 is correct: 13 - 6 - 3 = 4. The pins in lot-size-rule, roof-pair and admin-preview-live are the complete set of hidden-list assertions in src/tests and mobile/__tests__ (grepped).
- report-page.logic :302 and :356 hold (22 NO TASK gaps; 38 owed rows): the o3 D2 row is replaced by one NO TASK row.
- The user-key scan (report-favourite USER_KEY) and the digit audit of the `page` text block (admin-report-preview-live :317-336) pass for the new keys, which have no digits and no user words.
- report-compare.logic :213-220 (`ruled: []` in the header) keeps passing, and the property test does not use `ruled`.
- The mcfront-proof copy list (:50) holds report-schema.mjs but not report-compare.mjs, so the inlined drawnSha is needed.

### integration#1 HIGH: three assertions in report-page.logic.test.ts will fail and are missing from the pin table P1 to P18
Evidence:
- src/tests/surfaces/report-page.logic.test.ts:353 is `PINNED = {..., o3: 8, ...}`, compared with owedBySection at :355 and :361-369. Removing the o3 D2 row and adding the ad_o2 D1 row makes it o3: 7 plus ad_o2: 1. The :356 total of 38 holds, so the plan covers only :283-289.
- :634 asserts `some(x => x.id === 'ad_o4')` is false (test at :632, "Option 4 has no ad section"). The plan adds ad_o4.
- :844 `KINDS = ['title','address','summary','option','lot_size','option','ad','option',...]` is the exact kinds list of the v21 page view for each target (:848). v21 holds the ad value (the key sits in v21.web.json), so every shown option now gets an ad: o1, o2, o3, o4, o5, o6 and o8, seven in all. This list changes.
- All three are in a file already on the Files line, so this is a pin-table gap, not a Files gap. The card 11 failure was this kind.
Change asked: Add three rows to section 5, all in C4. (a) :353 becomes `o3: 7, ad_o2: 1`, with a prior-pin comment, and the :354 title and the :361-369 plants are re-checked. (b) :632-634 is rewritten: ad_o4 now exists and is bound to ad_position_1; keep the nbr.pointer half. (c) :844 KINDS gets an 'ad' after each shown option on the v21 view. Re-grep the file for any other literal array of section kinds or ids before the first edit.

### integration#2 MED: --ruled is keyed by option and group, which differs from the ruled contract task-559 built and the next cards inherit
Evidence:
- task-559's header contract (card text, 7b) is "ruled: a list of key, ruling id and tolerance; open = failed minus ruled".
- report-compare.mjs:285-286 computes `open = failed - ruled.length` from header.ruled, and the existing test passes `ruled: []` (report-compare.logic.test.ts:208).
- Plan 3.7 matches whole groups ({option, group, ruling, why}). One entry silences every failed row of that group on every layout, including a new failure that appears later. Cards 563 to 568 each carry M2 "each failed pair fixed or ruled" and will reuse this format.
- 3.7 does not say whether `ruled` is a 6th tableFor parameter or still header.ruled, or how `open` is computed from them. `parseArgs` (:337-346) and the usage line (:335) also change, and the "ruled entry matches nothing" refusal would fire only after a full browser measure.
Change asked: Make the entry `{option, group, key?, ruling, why}`, where `key` is optional and narrows the match to one pair. Say that tableFor takes the entries as an optional last parameter and keeps header.ruled as the list of matched entries with row counts. Set `open = failed rows matched by no entry`, and keep `ruled.length` working when the array is empty. Validate the file's shape and its option and group names before any spawn. Add tests: a narrowed `key` match, a stale entry, and an absent flag giving byte-identical output.

### integration#3 MED: "standard.elements has exactly the 12 names" collides with task-566 and leaves task-561 to bridge two other name sets
Evidence:
- task-566 AC #8 and what-it-builds item 2: "the confidence word is a standard element". Today it is the `rule: "confidence"` parts and the R+15.C owed rows on o1 to o4. RS-13 as planned (3.2) refuses any elements block that is not exactly the 12, and task-561 keys its manifest on the 12.
- FIELD-TABLE-v32.md (per option) has 11 element rows: 3D concepts, Title, By-law specifications, Cost to build, Max build size, From above / from the side, By-law variances, Build bigger with projects, Ad slot, Known lot size, Lot details. report-compare ELEMENT_MAP has 10 groups. The standard has 12 keys. The plan's `$comment` records only the compare grouping (3.1).
- task-561 reads the signed field table and keys on the standard element, so it needs the table-to-key map. The plan gives none.
Change asked: In 3.1 and 3.2, state which of the 12 carries the confidence word (the plan reads as `size`, since it is the size-sheet row), so 566 adds no 13th key. Alternatively, define RS-13's name check as "at least the 12, each named key valid" and let 566 add a key by a ruled edit. In standard.$comment, record the field-table element to key map (the table's "From above / from the side" is `above` plus `side`; "Max build size" is `size`; "Known lot size" is `lot_size`) next to the ELEMENT_MAP grouping, so 561 writes no second map.

### integration#4 MED: positions 2 to 4 have no declared section shape, so task-566 would add 39 sections against ids, pins and goldens this card fixes
Evidence:
- Plan 3.6 gives each option one `ad_oN` section bound to the single shared field ad_position_1, and says positions 2 to 4 get no section here. task-566 (what it builds, 3) draws positions 1 to 4 stacked beneath each option's slot, which needs a section or part per position.
- The standard cell for `ad` (3.1) is "filled by an ad section whose option key names the option" and does not say how position K is named, ordered or bound.
- The ordering pins P1 to P10, the goldens, the landing sample and the mobile id lists are all re-pinned here for `ad_oN` alone.
Change asked: In 3.1 and 3.6 (and in the standard.$comment), fix the convention now, without adding sections. For example: `ad_oN` is position 1; position K is `ad_oN_pK`, bound to ad_position_K, with the same `option` key; the anchor places every ad whose option is oN in table order; and RS-13 reads position 1 only. State that 566 adds only table rows and pins, with no change to core.ts.

### integration#5 MED: the F4 rename makes the marketing landing sample draw an ad under all 13 options, with no mention in the plan
Evidence:
- web_landing.sample.json:440 holds `"ad_scenario_detached_house_flat_or_shallow_roof": "Get your lot surveyed"`. The plan renames it to ad_position_1 (L1). The sample shows all 13 options with no hidden list, so by reading it now draws 13 sponsored boxes where it drew one under Option 2. I did not run it.
- Sections 3.6 and 13 do not state this visible change. Section 9 names web-landing.logic :678 only.
- web-landing.ui.test.tsx reads the sample (sampleView, readLanding; :708 and :808-813 select option articles and the glance list). It is missing from section 9. The tool did not list it either, but it reads the file.
- task-563 moves the landing onto the shared engine and deletes sampleScene.ts, so it inherits this.
Change asked: Decide explicitly in 3.6. Either drop the key from the landing sample values (the sample then shows no ad, as a real report does with no sponsor, and no test pins the sample's ad), or keep it and record it as an accepted visible change. Add web-landing.ui.test.tsx to section 9 with a "not changed" and a reason, after reading :700-815.

### integration#6 LOW: P13 cites customer-report-read.logic.test.ts:189, which is a shared constant used for flags
Evidence: line 189 is `const RENO6 = ['o7','o9',...]`, also used for RENO_FLAGS (:192) and RENO_LOT (:196). The `hidden:` assertions are at :243 and :261 (`hidden: RENO6`). Changing :189 would put o5, o6 and o8 into the flags and lot-fact expectations. The lot-size-rule edit at :168 has two arms (`noRows ? RENO_IDS : []`), and both change.
Change asked: In P13, edit :243 and :261 only, as `[...RENO6, 'o5', 'o6', 'o8']`, and leave :189 alone. In P14, give :168 as "RENO_IDS or [], each followed by o5, o6, o8".

### integration#7 LOW: src/tests/surfaces/mcadopt-cards.logic.test.ts (the task-559 card test) is missing from section 9
Evidence: it reads every McAdopt card at test time. For task-560 it pins the phrases at :26 (including 'RS-13: report-schema', 'RS-15: report-schema' and 'o6 is the laneway suite option section'), the Standard line alone on a line, M1 to M7, and one copy of the standard (COPY_MARKERS). The plan edits only the card's plan and notes (C0). The Description and the standard file stay as they are, so the test holds. The plan never says so, and the "note owed to the standard's owner" (section 1) could be done as an edit that trips COPY_MARKERS.
Change asked: Add a section 9 line: mcadopt-cards.logic.test.ts: not changed. Add a rule to C0 and section 1 that the Description text and the stems are not edited, and that a note to the standard's owner goes in the card notes, not in docs/.

### integration#8 LOW: a stub table has no verdict, so RS-15 would show a stub as "red"
Evidence: OPTIONS o5, o6 and o8 have `page: null` (report-compare.mjs:66-69) and write stubTable (:303-306): `stub: true`, no verdict, no rows. Plan 3.3 defines red as "verdict is not exactly green: open 0" and the dry-report states as missing, stale, red or green. The L12 run writes stub tables for those three options.
Change asked: Add a fifth RS-15 state, "stub (no app test page)", which fails for an accepted option and reads differently from red. The dry report should print it. Section 8 should say that o5 and o8 need a test page before their switch-on cards (281 and 284) can go green; card 560's mapping names no switch-on card for o6.

### integration#9 LOW: every later `accepted` edit restamps about 49 goldens, although the page sha is built to ignore it
Evidence: plan 3.1 notes that the drawn sha ignores standard, ready and accepted. report-page-capture.ts:28 (PAGE_FP_FILES) hashes the whole report-page.json, so each of the seven switch-on cards (task-278 to 284) that adds one id to `accepted` also forces report-page-capture --write over 40 page goldens, 8 props goldens and the landing sample. `ready` and `standard` edits do the same.
Change asked: Either make the page fingerprint hash the page table minus the same three keys (an edit to report-page-capture.ts, which goes on the Files line with its test and L7), or write the churn down in section 8 as accepted. I prefer the first, because the card already moves report-page.json twice.

### integration#10 NIT: parts shaped only for this card
Evidence and change asked, one line each:
- `ad_o3` takes brief D2 and the other 12 take D1 only so that the P1 brief-placement test stays green (3.6). The labels no longer mean "ad after Option 2 or 3". Say so in a comment on the section, or name the briefs after the ad element if the brief list allows.
- The drawnSha copy is inlined, with a parity test, only because of the mcfront-proof COPY list (3.3). The plan's own undo describes the cleaner route. Add a note that the parity test covers `DEFAULT_SHA_EXCLUDES` as well as the function body.
- The option-literal scan keeps its baseline inside the test file, so task-564 edits that test; it is the only later card that does. Fine as written; name it in section 8.

STATUS: complete