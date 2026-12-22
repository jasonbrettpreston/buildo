Grounder: Output-Reviewer-R7
Lane: mcadoptgen
Form: single
Reviewed: 42328686ec29a6360b44028d42695c44552ee047
Diff-sha256: 49d8bcac52111c168caf992887834ed0d2898ca9f057a22b932fea4e90918356
Findings: 6
Dropped after verifying: 6

# GROUNDER task-560 (MF-148), single-form output review

Read-only review of the saved whole-range diff (2409 lines), the context file with the plan record and all fifteen acceptance lines, and the head files cited below. I ran no test, generator or job. The three seat questions in section 3 of the mock standard get their answers under "Seat answers (M6)".

## Findings

review#1 MED. M2 (AC #2) is current but not green, and the --ruled mechanism cannot express two of the failed row classes.
- After 90 ruled entries, 124 failed rows stay open: 88 hit rows with no group, and 36 bubble rows whose group is not in ELEMENT_MAP.
- The check that refuses an unknown group is at scripts/analysis/report-compare.mjs:344. The match rule at :308 needs row.group === e.group, so a null-group row never matches an entry.
- The sum of the open rows by option (12+12+12+6+12+14x5 = 124) agrees with the dry report. RS-15 reads "red", not "stale", for every ready option with rows. That means the evidence is current at the page-table sha, so the "current" half of M2 holds.
- AC #2 literally says "green, each failed pair fixed or ruled". The plan's own fallback (section 3.7 Undo) is "reported as current, not green, under a grounder ruling (E2)". That fallback is the only licence for leaving rows open.
- Ruling on point 1:
  - M2 does not literally require green on this card. It is met as current evidence with every failed group ruled and owned by a later card, but only for the 90 rulable entries. The 124 rows have no durable owner record beyond the dry report text.
  - Leaving them open, owned by task-566 (hit rows) and task-567 (bubble rows), is inside the plan as reviewed only through the E2 fallback. Read against AC #2 as written, it is a miss.
  - It blocks nothing today, because accepted is empty and RS-15 passes. Each switch-on card must reach open 0 by drawing the fixes. The tool gives no other way to reach open 0 for these rows.
- Fold: task:task-566 (its text names the 88 hit rows) and task:task-567 (its text names the 36 bubble rows). Alternatively a tool fix that lets --ruled take a null-group and a bubble group.
- Honesty of the ruled file: all 90 entries carry option, group, count, ruling and why. ruledProblems at :344 and the count-drift refusal enforce this, and the dry report confirms the same row totals. The ruled file hides no row the card should have fixed. The two concerns are in review#2.

review#2 LOW. Two ruling entries in the ruled file are weakly supported.
- The lot_size and lot_details groups (10 entries each, 6 rows each) are ruled to task-566 "by task-566's standard-element sentence, a weaker reading". They are page sections that this card declares in the standard block, not option parts. They are the only entries whose owner rests on the grounder asking task-566 to note them.
- The nine ad entries each repeat "(o1: app 358x78 against mock 330x58)", so the geometry figure is copied from o1 into o2 to o13 rather than measured per option.
- The page-table line that declares these two cells as this card's own standard elements is report-page.json:635.
- Fold: task:task-566 (its text names the lot_size and lot_details ownership and the per-option ad geometry).

review#3 LOW. Point 3, the customer pages and the tracked list.
- The tracked list still sends the stored favourite and its saved concept for an option that is not ready. The row's option falls back to Option 1 through favouritePick and noLineagePick, but concept is sent whenever favourite is non-null (src/lib/parcels/tracked.ts:252).
- The write route accepts any option of the closed FAVOURITE_OPTIONS list, not only ready ones (src/app/api/parcels/tracked/route.ts:141).
- The phone hook useConceptHeart (mobile/src/hooks/useTrackedLots.ts:197) reads lot.favourite and lot.concept as they are stored. No component draws the concept today; task-568 draws it. Until task-568 gates by ready, a saved concept for o5 could reach a screen whose row shows Option 1.
- Answer to the first half of point 3: no customer page can show an option that is not ready.
  - The only path that builds the customer page response is projectStoredPage. Its loop at src/lib/report-projection/project.ts:695 pushes every option outside ready into hidden, in table order. It also removes the option from not_evaluated and from the shown set.
  - The stored record is untouched, as planned.
  - The ready list is data, read from the page table at project.ts:343. The option-literal scan guards the code side. Its baseline holds only four files, and neither project.ts nor tracked.ts is among them.
- Folds: task:task-568 (its text names the gating of the concept heart by ready). The write acceptance of a non-ready option is a pile item.

review#4 LOW. The evidence glob is data, but RS-15 does not read it.
- standard.evidence holds the glob, and RS-13 checks only that it contains the text "<option>". readEvidence ignores it and hard-codes the base path and a filename regex (report-schema.mjs:200).
- The "ad_oN_pK bound to ad_position_K" naming convention for positions 2 to 4 lives only in the same $comment line. No check enforces it, so task-566 can drift from it.
- Two homes for one path can drift. Nothing fails today.
- Fold: pile, to be fixed or accepted by task-561 (RS-14 and the manifest).

review#5 LOW. Reality seat: the cell checks are declaration-level.
- RS-13 passing for o1 to o4 shows that a part exists with no "why". It does not show that real stored data fills it.
- The waiting-value roles are the listed set at report-schema.mjs:182. On o1 to o4 the dry report prints bigger.answer, cost.value and nbr.answer as waiting.
- Page-table line 1591 holds cost.value pending "available", task-277 (no scenario cost run yet). Line 1986 holds bigger.answer pending "estimated" (no CoA field declared).
- The ad cell is filled by a section whose field has no stored data. The decl note says "nothing serves it yet", and the concept window is runtime data (RR-1295).
- The plan accepts this (reality-check#4, folded). The dry report's waiting column exposes it, so nothing is hidden.
- Fold: pile. Each switch-on card must prove its option's cells against real data.

review#6 LOW. RS-13 is WARN for a ready option, strict only for an accepted one, which does not meet the literal text of AC #3.
- The gate text is at report-schema.mjs:598. AC #3 says "RS-13 runs strict for every option this card touches". The card touches o1 to o13 through the position-1 sections. Strict on o7 and o9 to o13 would fail the check today (bylaw_specs and bigger are empty), against the same AC's "schema check is green".
- The plan's reading (section 12, M3) resolves the conflict, and the plan grounder ruled it. It is consistent with the plan and with the 12 warnings: 6 options x 2 cells = 12, the same figure as the regenerated schema page (docs/reference/maxbld-report-v2-schema.md line 9 of the diff).
- Ruling on point 4's second half: WARN for ready and strict for accepted is consistent with the plan, not with the literal AC text. The card text was not amended; a record ruling is enough.
- Fold: ruling.

## Verdicts

review#1 CONFIRMED scripts/analysis/report-compare.mjs:344 "if (!Object.hasOwn(ELEMENT_MAP, e.group)) out.push(" [MED because AC #2 says green, 124 rows stay open, and --ruled cannot rule null-group hit rows or a group outside ELEMENT_MAP; the plan's current-not-green fallback is the only licence; fold task:task-566 and task:task-567 naming 88 hit rows and 36 bubble rows]
review#2 CONFIRMED scripts/surfaces/_schema/report-page.json:635 "the standard element set, declared once. elements maps the 12 RR-1260 names" [LOW because lot_size and lot_details are page sections ruled to task-566 on a weaker reading and the nine ad entries copy the o1 geometry; fold task:task-566 naming both]
review#3 CONFIRMED src/lib/parcels/tracked.ts:252 "concept: favourite === null ? null : r.saved_concept_asset_id" [LOW because the list still sends a saved concept for a favourite the row no longer shows and the write route accepts a non-ready option; no screen draws it before task-568; fold task:task-568 naming the ready gate on the concept heart, and pile for the write route]
review#4 CONFIRMED scripts/analysis/report-schema.mjs:200 "const base = path.join(root, 'docs/reports/lanes');" [LOW because the standard.evidence glob is data that RS-15 never reads and the ad_oN_pK naming convention is comment-only; fold pile, for task-561 to decide]
review#5 CONFIRMED scripts/analysis/report-schema.mjs:182 "const WAITING_ROLES = Object.freeze(" [LOW because a clean RS-13 on o1 to o4 is declaration-level and cost.value, bigger.answer, nbr.answer and the ad cell have no stored data; the dry report lists them, so fold pile and each switch-on card proves its option]
review#6 CONFIRMED scripts/analysis/report-schema.mjs:598 "gate('RS-13', 'every accepted option fills every standard element cell (FAIL)" [LOW because AC #3 says strict for every option the card touches while the plan and the plan grounder made it strict only for accepted and WARN for ready (12 warnings); fold ruling, the card text not amended]

## Rulings on the lane's reported points

Ruled: point 1 (M2 evidence). Current, not green. AC #2 read literally is a miss. The plan's E2 fallback covers it only for the rulable entries, and review#1 asks for owner records on the 124 rows. The ruled file is honest on its face (review#2 lists the two weak spots).

Ruled: point 2 (ad behaviour). It matches the card.
- Thirteen ad sections bind ad_position_1 in the page table, each carrying its own option key: ad_o1 to ad_o13, with ad_o2 rebound in place and ad_o8 after o8.
- Position 1 is on (seed-report-v2.mjs:737, the seed line for the position entries). Positions 2 to 4 stay off and have no sections. That is correct for AC #11, because task-566 adds the ad_oN_pK rows.
- core.ts:93 returns no section when a placement entry is missing. core.ts:94 returns none when a caller-resolved position is not on. The ad is placed at its option's turn (core.ts:970) and dropped when the option is hidden or not evaluated (D-7).
- One shared field serves all 13 sections, so the sponsor is per caller (the decl note says it is resolved per signed-in caller and nothing serves it yet), never per option.
- The plan's claim that the app draws no ad box held at plan time. The pair fails on its edges only, so Option 9 has no failed ad row: 9 ad entries, not 10, is consistent with o1 to o4, o7 and o9 to o13 minus o9, and with the stub tables for o5, o6 and o8.
- RR-1287 text appears verbatim in all three notes: the FE-23 row (135:45), Spec 126 (126:934) and the targeting text (report-presentation.json:208). AC #14 holds. The FE-22 lock lines are untouched in the diff, so AC #13 holds.

Ruled: point 3. See review#3. The ready list is page-table data (project.ts:343), not a literal; the scan baseline holds only the four older files.

Ruled: point 4.
- The 49 fixtures and the phone props.
  - At the head the old ad key is gone from every report-page golden and props member. It remains only in the 8 tree ad_slot goldens, which the plan keeps (tree path).
  - The regenerated files carry the capture form, and the capture and props writers restamped the fingerprints afterwards. I could not run the --check modes and report this as unverified by execution.
  - The lane's own claim ("report-schema --check green: RS-13 WARN (12), RS-15 PASS") agrees with the diff's schema page rows.
- RS-13 WARN is consistent with the plan (see review#6).

Ruled: point 5. I found no other literal list, count or per-key map that the change moves and that is not re-pinned. The planted-table pin at src/tests/surfaces/report-page.logic.test.ts:719 is re-pinned, and the 22 NO TASK gaps, the 38 owed entries by section, the SCREEN_ORDER, T11, and the KINDS lists are all re-pinned in the diff.

Ruled: point 6 (the two seat answers). See "Seat answers (M6)".

## Seat answers (M6)

Integration (forward): the standard block, the ready and accepted lists and the two gates fit what task-561 and the drawing cards 564 to 568 need, with nothing to redo.
- The 12 names are the manifest key set.
- The combined ELEMENT_MAP groups (above_side, variances) are documented in standard.$comment, so task-561 translates rather than reworks.
- ready, accepted and standard are excluded from the drawn sha, so a switch-on edit does not stale evidence.
- ad_oN_pK rows need no core.ts change.
- Parts shaped only for this card: ad_o3 carries brief D2 only so every brief stays placed; the ad_o2 owed row; the position-1-only RS-13 ad cell. Each is commented or recorded.
- The card's own backward trace (the readers list in section 9) holds: the diff touches only the paths the plan names, plus the phone golden and the tracked files that the plan added.

Ruled: Integration seat answer accepted. The one drift risk is review#4.

Reality-check: for every standard element on the four ready options (o1 to o4), the schema field exists. Real stored data fills size, the title parts and the by-law specs. It does not fill the cost value, the bigger answer, the neighbours answer, the ad position, or the concept window (the concept window is runtime data). See review#5.

Ruled: Reality seat answer accepted as stated in review#5.

## Dropped

src/lib/surfaces/report/core.ts:970 The ad behaviour (point 2) matches the card, so it is not a finding; verified against the table, seed and core lines above.
src/tests/surfaces/report-page.logic.test.ts:719 No other unmoved pin found in this file or in report-schema.logic.test.ts; the planted-table filter is re-pinned and the other count lists were read.
src/tests/fixtures/report-page/entered.web.json:1 The fixture rename and props were not run through the writers' --check modes by this reviewer; the head shows the key renamed everywhere but the 8 kept tree goldens, so no finding is raised.
scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json:487 The landing sample holds 12 ad sections, not 13, because o1 is in not_evaluated and D-7 drops its ad; the plan expected 13 but accepted illustrative content, so it is not a finding.
src/lib/report-projection/project.ts:695 Hiding by ready for o5, o6 and o8 works at every read and compute through projectStoredPage; no customer page can show a non-ready option, so that half of point 3 is not a finding.
scripts/surfaces/_schema/report-presentation.json:208 The RR-1287 note on the targeting text is verbatim and keeps the prior text, so the :208 text satisfies the dated-note criterion; not a finding.

## Validation

- plan: docs/reports/reviews/task-560/context-r2.md:57 "applied whole (sections 12, 13 and 14)"
- findings: src/lib/report-projection/project.ts:695 "if (READY_IDS.has(id) || hidden.includes(id)) continue;"
- descriptors: scripts/surfaces/_schema/seed-report-v2.mjs:737 "on: i === 0, kind }))"
- milestone: scripts/analysis/report-schema.mjs:600 "RS-15 the comparison evidence (MF-148, task-560 plan 3.3)"
- exploit: scripts/analysis/report-schema.mjs:256 "const sha = drawnSha(JSON.stringify(page));"
- red-green: docs/reports/red-evidence/MF-148/c2-rs13-red.txt:8 "AssertionError: expected undefined to deeply equal []"