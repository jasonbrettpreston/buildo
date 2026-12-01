## Grounder record: task-480 plan review r2, web addition (tip 1c2a4b20c)

Rulings are on the files I opened. No QUESTION is needed.

### Checks you asked for

(a) **Item 6 against "pinned above the navigation bar".** There is no conflict.
- The card's item 6 text (task-480 card :70) is phone-only: "a sibling after the ScrollView, pinned", with "See Q3 for the footer tie".
- The web has no tab shelf.
- RR-0270's words "1. once -approved" (search-parity.golden.test.ts:50-54) put the legal sentence once, in the web footer, last (the :63 check "the web footer is not last").
- Static pages already use the same `screen: min-h-screen` beside the shared bar (StaticBinding.tsx:135). So the 64 px overflow question has precedent and is not a new defect.
- WEB_SEARCH_LAYOUT.footer is its own class set, `mt-auto w-full gap-3 border-t … px-4 py-6` (SearchBinding.tsx:92). So item 6's sentence "stays the same as every other web footer" is false for the classes (W5). It needs rewording.

(b) **eng-all#1, `scripts/surfaces/`.** Rejected.
- docs/specs/00_engineering_standards.md:224 reads: "Frontend WFs must NOT modify files in `scripts/`, `migrations/`, or `scripts/lib/`. If a frontend feature needs data that doesn't exist, add an API route… do not change how data enters the database."
- Its stated purpose is the data pipeline.
- The task-480 card's own Files line, PLAN-v2 and card 9 all edit `scripts/surfaces/...` content, descriptor, census and schema files. static-page.json under scripts/surfaces/_schema is one example.
- Surface content and descriptor files are the UI artifacts. The ban is not engaged, and no new exception is needed.

(c) **Clock icon.** It is allowed.
- staticIcons.tsx:1-3 says N1 is "the closed list" and states precedent: `skip` was added later by a "walk fix" note (:20).
- Spec 135 grows through dated notes. RR-0575 ruled the clock into the closed list.
- `StaticIcon` throws on an unknown name (staticIcons.tsx:32-33, FE-34).
- The generated handbook (Spec 136) may need regenerating, so the 136 line becomes a required run. See fold 8.

(d) **fe.61 "each hold one table".** It is satisfied.
- The search binding keeps its own single table (WEB_SEARCH_LAYOUT, SearchBinding.tsx:71).
- The bar classes are read from the exported WEB_STATIC_LAYOUT (StaticBinding.tsx:134, `export const`) and never copied. No second table is created.
- Card 9's handover (task-474 card :841) advises sharing the header builder. RR-0583 says "modularize the build".
- The only guard on FE-61 is web-daylight.logic.test.ts, which checks dark classes only. I found no lock forbidding the import. The only other reader of WEB_STATIC_LAYOUT is site-footer.logic.test.ts.

(e) **T3 equality.** The plan is wrong here (fold 4).
- static-page.logic.test.ts:166 reads `if (first['footer.legal'] !== SEARCH['search.legal']) out.push('footer.legal differs from search.legal')`.
- :165 pins `LEGAL`, the long line, at :40.
- Q3 A as built in QUESTIONS-RULED.md:~45 says "keep :153; replace :154 with an exact pinned search.legal string and a dated note". The line numbers drifted to :165 and :166.
- Shortening search.legal alone reds :166. So the addition's "its web side is unchanged under Q3 A" is false.

(f) **375 px and red-first.**
- 375 px: PARTLY true. The addition has no 375 case. search-web-binding.ui.test.tsx has none either (grep for 375 found nothing).
- Red-first: the claim is true only for item 6, whose red is "none new". The strings and T3 reds are not named. See fold 4.
- Q3 A and item 6 are otherwise fine, and W1 and W5 were already at their defaults.

### Rulings, one block per id

**Group: newest first (inc-1-2#1)**
- plan-compliance-inc-1-2#1 | HIGH | TRUE. The card says "newest first holds (recentSearchesStore.ts:58)", which is the phone store. The web renders `s.recent` in source order (SearchBinding.tsx:189-200) and the addition names no order. | FOLD. Item 5: rows keep `s.recent` order (the source supplies newest first). WUI (f2) seeds three recents and asserts the rendered row order equals the array order. Lands in item 5 and WUI (f2).

**Group: ruled questions re-asked (inc-1-2#3)**
- plan-compliance-inc-1-2#3 | MED | TRUE. §5 still lists W3 and W4 as "carried". RR-0651 (MD:3326) rules all five at their defaults, and its reading says they are ruled as stated. | FOLD. Delete W3 and W4. Cite RR-0651 in the "Rests on" lines of items 1 and 6. Keep W1 and W5 as defaults, since RR-0651 leaves them unruled. Lands in §5 and items 1 and 6.

**Group: shared strings written out (inc-1-2#4)**
- plan-compliance-inc-1-2#4 | LOW | TRUE. SC:14, :15 and :18 still hold the old strings (SC:14 "Enter a Toronto address"; SC:15 the long line; SC:18 "Lots are only available in Toronto."). The addition never writes the new values. | FOLD. Under "Shared strings" write verbatim:
  - SC:14 → "Search Toronto Addresses"
  - SC:15 → "This is an estimate, not 100% accurate."
  - SC:18 → "MaxBLD covers Toronto addresses only."
  Name the reds: T7 (admin-media.golden.test.ts:43) on the fingerprint, the CON:282 string pin, the parcelScreens.golden.test.ts pins, and the static-page :166 equality (fold 4). Lands in the Shared strings section and commit 5.
- plan-compliance-ms-1-2#1 | HIGH | as inc-1-2#4
- plan-compliance-ms-1-2#3 | MED | as inc-1-2#4
- plan-ux#1 | HIGH | as inc-1-2#4
- plan-ux#4 | MED | as inc-1-2#4
- plan-engineering-eng-all#4 | MED | as inc-1-2#4. The red is named there and in fold 4.

**Group: the rest of inc-1-2**
- plan-compliance-inc-1-2#2 | MED | FALSE. The card's "pinned above the navigation bar" is the phone shelf (see check a). RR-0270 and PAR:50-54 put the web legal line in the footer. | REJECTED (RR-0270 at PAR:50-54; precedent StaticBinding.tsx:135).
- plan-compliance-inc-1-2#5 | LOW | TRUE. RR-0651 item 2 says no district line. | FOLD. Add "no district line (RR-0651)" to item 7. Lands in item 7.
- plan-compliance-inc-1-2#6 | LOW | PARTLY. MOCK is not defined in the addition's own short names. | PILE.

**Group: ms-1-2**
- plan-compliance-ms-1-2#2 | HIGH | as inc-1-2#1
- plan-compliance-ms-1-2#4 | MED | as inc-1-2#3
- plan-compliance-ms-1-2#5 | MED | PARTLY. The Small Pages bar draws three links, but Tracked Lots has no host row (per the addition's own citation host-policy.ts:40-73, not re-opened). RR-0651 leaves W1 at its default. | REJECTED. The ruling is RR-0651 ("W1 … stay at their defaults"), and W1 already records the reason.
- plan-compliance-ms-1-2#6 | LOW | TRUE. The footer classes differ, as shown at SearchBinding.tsx:92. | FOLD. Reword item 6 to "position and size unchanged; the footer keeps the search page's own classes (W5 default)", and drop "the same as every other web footer". Lands in item 6.

**Group: plan-protocol**
- plan-compliance-plan-protocol#1 | HIGH | as inc-1-2#3
- plan-compliance-plan-protocol#2 | HIGH | UNVERIFIED. I did not find the plan-protocol file in the repo (file not found). On its quoted words, §4 item 3 is a later step (push review) and not a content rule for the plan addition. | REJECTED. The addition is a delta to PLAN-v2, which owns the commit gates. Per-commit gates belong to the push review step.
- plan-compliance-plan-protocol#3 | HIGH | TRUE. scripts/surfaces/search-golden-capture.ts:7-9 and :41 say the phone goldens' fingerprints move with the content file. Commit 5 edits SC, so they go stale until 6a. | FOLD. Commit 5 also runs `search-golden-capture.ts --write`, then `emit-mobile-surfaces.mjs --write`. Lands in commit 5.
- plan-compliance-plan-protocol#4 | MED | PARTLY. §5 already says no ruling names W1 or W5. | REJECTED (RR-0651: W1 and W5 stay at their defaults).
- plan-compliance-plan-protocol#5 | MED | as inc-1-2#1
- plan-compliance-plan-protocol#6 | LOW | PARTLY. nav.account is sourced to RR-0587 D2 and static-page.json:1769-1779 in W1. | PILE.

**Group: surface-136**
- plan-compliance-surface-136#1 | HIGH | TRUE (check e). | FOLD. Commit 5: in static-page.logic.test.ts replace the :166 equality with an exact pin of the new search.legal plus a dated note naming the dropped phrase "Not legal advice. Confirm with a lot survey and the City." Keep :165. Add the file to §3 as edited. Delete the "unchanged under Q3 A" line. Lands in commit 5 and §3.
- plan-compliance-surface-136#2 | MED | PARTLY. The search footer is its own node with its own ruling (RR-0270, MF-91, SearchBinding.tsx:91 and :164). | REJECTED. W5 is unruled and stays at its default per RR-0651. Adopting the static footer is the W5 question.
- plan-compliance-surface-136#3 | MED | TRUE. The 136 line is conditional in §3. | FOLD. Commit 6: run the 136 and 127 generator `--check` and include whichever moves. This is a required step, not a maybe. List the 135 FE-62 note as a required edit. Lands in commit 6 and §3.
- plan-compliance-surface-136#4 | MED | as inc-1-2#1
- plan-compliance-surface-136#5 | MED | as inc-1-2#3
- plan-compliance-surface-136#6 | MED | TRUE (fe.53, Spec 126 §11b.3 and §11b.7). The read list names neither. | FOLD. Add 126:963 (§11b.3 row) and 126:1032 (§11b.7) to the preamble read list. The planner must actually read them before lock. Lands in the preamble.
- plan-compliance-surface-136#7 | MED | FALSE (check d). | REJECTED (StaticBinding.tsx:134 export; task-474 card :841; RR-0583).

**Group: eng-all**
- plan-engineering-eng-all#1 | HIGH | FALSE (check b). | REJECTED (docs/specs/00_engineering_standards.md:224, its stated purpose; card 9 and PLAN-v2 precedent).
- plan-engineering-eng-all#2 | HIGH | PARTLY (check f). | FOLD. Add one case to WUI (g). It asserts that the bar, the lockup, a clock row and the drop carry no fixed width and that the column stays `w-full max-w-md px-5`. jsdom cannot measure layout, so record a real 375 px look as owed to the switch-on card. Lands in WUI (g).
- plan-engineering-eng-all#3 | MED | as plan-compliance-surface-136#3
- plan-engineering-eng-all#5 | LOW | FALSE. The drop sits inside the box in normal flow (SearchBinding.tsx:80-82, `w-full`), so it is not a popover. | REJECTED (the §1.1 cap is for popovers).

**Group: error-paths**
- plan-error-paths#1 | HIGH | TRUE. The chips builder returns `[]` when `s.recent.length === 0` (SearchBinding.tsx:189). The title would be a separate node, so the title must sit in the same branch. The static situation has no recents (MW:27-30). | FOLD. The title and rows share one conditional (hidden at zero recents). Add a WUI case that the title ref is absent on the static golden. Lands in item 5 and WUI (f2). Check that PAR does not demand the title in the static state. PAR compares block order between the two targets, so the phone must hide it too. Mark this under UNVERIFIED if the phone shows it at zero.
- plan-error-paths#2 | MED | TRUE. jsdom does not resolve @layer cascade. | REJECTED. The fallback (a classNames prop in the TextInput case) is already named, and the page is switched off (fact B). Put the check on the operator's look when the switch is turned on.
- plan-error-paths#3 | MED | TRUE. `without` strips every matching node, so a duplicate bar would pass. | FOLD. Add one PAR assertion that exactly one `parcel-search-bar` node exists and its refs appear once. Lands in commit 6a.
- plan-error-paths#4 | LOW | PARTLY. The web keeps no history store (MW:26), so dupes depend on the source. | PILE.
- plan-error-paths#5 | LOW | FALSE. StaticIcon throws on an unknown name (staticIcons.tsx:32-33; FE-34). | REJECTED (staticIcons.tsx:32).

**Group: ux**
- plan-ux#2 | HIGH | PARTLY. The card's item 2 (the task-480 card, "decoration only (the mock draws a span, not a button), hidden from screen readers") settles it. | REJECTED (task-480 card item 2; RR-0587 D2 "as on the phone").
- plan-ux#3 | MED | as plan-error-paths#1
- plan-ux#5 | MED | as inc-1-2#1
- plan-ux#6 | MED | PARTLY. RR-0587 D2 keeps the Small Pages bar, and the card's item 3 draws the lockup. The mock is not at hand. | REJECTED (RR-0587 D2 and the card's item 3).
- plan-ux#7 | LOW | as plan-compliance-surface-136#2. RR-0546 is the Daylight colour table. The search footer already uses report-* classes. | REJECTED.

### Count
FOLD 26, REJECTED 13, PILE 3, QUESTION 0. (The 42 ids sum to 42.)

### FOLD changes, in the order they go into the plan addition

1. **Preamble.** Add 126:963 (§11b.3) and 126:1032 (§11b.7) to the read list, and record the reading before lock.
2. **Item 1.** Rests on RR-0651 (report-soft). SC:14 becomes "Search Toronto Addresses" and is pinned in the red.
3. **Item 5.** Title and rows share one conditional, hidden when `s.recent` is empty. Rows keep `s.recent` order (the source is newest first). WUI (f2) seeds three recents and asserts that row order. It also asserts the title is absent on the static golden.
4. **Item 6.** Reword to "position and size unchanged; the footer keeps its own classes (W5 default)". Cite RR-0651 and RR-0577. SC:15 becomes "This is an estimate, not 100% accurate."
5. **Item 7.** Add "no district line (RR-0651)".
6. **Shared strings.** Write SC:14, SC:15 and SC:18 verbatim (SC:18 "MaxBLD covers Toronto addresses only."). Name the reds: T7 (admin-media.golden.test.ts:43), the CON:282 pin, the parcelScreens pins, and the static-page pin.
7. **Commit 5.** Also run `search-golden-capture.ts --write` then `emit-mobile-surfaces.mjs --write` (phone fingerprints). Add static-page.logic.test.ts: replace the :166 equality with an exact pin of the new search.legal plus a dated note naming the dropped phrase, keep :165, and make it red first.
8. **Commit 6.** Run the 136 and 127 generator `--check` and include whichever moves. List the Spec 135 FE-62 note as required. Add WUI (g) a 375 px class case: no fixed width on the bar, lockup, clock row or drop, and the column stays `w-full max-w-md px-5`.
9. **Commit 6a.** One PAR assertion: exactly one `parcel-search-bar` node, and its refs appear once.
10. **§3 Files.** Remove "static-page.logic.test.ts: its web side is unchanged under Q3 A". List it as edited. List 136 as required if its `--check` moves.
11. **§5.** Delete W3 and W4 (ruled, RR-0651). Keep W1 and W5 as stated defaults (RR-0651: they "stay at their defaults").

### Could not verify
- The plan-protocol file was not found in the repo, so plan-compliance-plan-protocol#2 is ruled on its quoted words only.
- I did not open the phone plan's title node, so I cannot confirm the phone hides the title at zero recents (fold 3 and PAR block order, PAR:74).
- I did not open host-policy.ts:40-73 to re-check the Tracked Lots refusal (ms-1-2#5).
- I did not run anything: the fingerprint writes, CON:282 and the generators.
- I did not measure the sticky bar height at 1440 px.
- MOCK's sha256 was not computed (inc-1-2#6, piled).
