# Fold check: task-480 plan, round 3 folds

Checked by: Ledger-Fold-Check
Verdict: PASS

Item 1 (folded phrases). Every folded:"<phrase>" line in TRIAGE-PLAN.md is literally present in the Implementation Plan. I checked each distinct phrase with a fixed-string search and none came back missing. TRIAGE-PLAN.md has 45 folded lines and 8 pile lines, which makes 53, and that matches "45 folded ... 8 pile" in the outcome block.

Item 2 (the 19 folds plus fold 20). All 20 are present in "Round 3 folds" (card lines 482 to 504) with the same quoted text and the same meaning as the grounder's FOLDS.md. I found no omissions and no changes.
- The one difference is wording. Fold 20 (the min-h-11 sentence) is in the card but not in FOLDS.md, which stops at 19.
- Fold 12 keeps "WEB_BAR_REFS" and the RED cases for a fourth bar ref and for the bar placed last.
- Fold 19 keeps "136 stays conditional on its --check".

Item 3 (Files line). All five paths are on the Description Files line (card line 32):
- src/tests/surfaces/surface-validate.logic.test.ts
- docs/reports/generated/127-surface-review-queue.md
- src/tests/surfaces/site-footer.logic.test.ts
- docs/reports/generated/127-surface-registry.md
- src/tests/surfaces/static-page.logic.test.ts

The same line is repeated in section 4 and has the same content.

Item 4 (stale sentences). I found no unresolved contradiction. Each stale sentence below has a later fold that overrides it:
- **"Q1 stays carried", "Q4 carried", "Q5 carried", "the question stays carried":** these are in phone items 1, 8 and 10, in Q1, Q2, Q4 and Q5 (lines 83 to 93), and in the web "Rests on" lines for Q1 and Q3 (lines 232 and 286). Fold 1 overrides all of them. Round 2 fold 2 already cites RR-0651.
- **W3 and W4 paragraphs and "unchanged under Q3 A":** fold 1 deletes them, and round 2 folds 10 and 11 say the same.
- **"accent report-amber-ink" (line 249):** fold 13 replaces it.
- **SC:14 in web commit 5:** web commit 5 ("Commit 5 (strings): SC changes") and round 2 fold 6 ("Write SC:14, SC:15 and SC:18") both still put SC:14 in commit 5. Fold 10 moves it to commit 6 only. Phone commit 6 already lists parcelScreens:293 as red, so it agrees with fold 10.
- **"carry none" in item 11 (line 30):** fold 5 replaces it.
- **Old line cites:** these are static-page.json:1769, the :154 and :166 cites, "sections[7]", and the schema :768-778 cite. Fold 18 supplies the re-measured cites and tells the lane to re-measure before editing.
- **":122 list" for the parcelScreens footer keys (lines 299 and 327):** fold 17 gives :123.
- **"Add only if its generator --check moves" for 127-registry:** fold 19 makes it required.
- **Round 2 fold 9:** fold 12 replaces it by name.
- **Round 2 fold 7 (:166 equality):** fold 11 replaces it.

Residual points, none of them a FAIL:
- **site-footer.logic.test.ts listed twice:** section 3's "Readers checked and left unchanged" list names "site-footer.logic.test.ts:61 ... footer is unchanged". Folds 12 and 19 then edit site-footer.logic.test.ts at :82 and put it on the Files line. No fold names the old line, so a careful builder will see the override only by inference. It is the weakest spot.
- **Fold 17 "eight F06" target:** fold 17 says to change "eight F06 web descriptors" to "nine". That phrase survives only in the historical round-1 outcome list (line 161), not in web section 3. Fold 17 states "nine" itself, so there is no conflict.
- **Phone commit 6 "search-parity ... stay green unedited":** this is consistent with fold 12, because the search-parity edits are in commit 6a.

Item 5 (W6, keep both wordmarks). Nothing in the folds is inconsistent with it.
- Fold 13 keeps both wordmarks in one amber, and the W6 line cites fold 13.
- Fold 12's bar subtree holds nav.account, search.wordmark.bld and search.wordmark.max once each, and "the header keeps its own two".
- The old lockup item still has "wordmark links to / (search.wordmark.max and .bld)" at line 253. That fits keeping both.
- The old "W1 and W2 ... Replaced by the narrower W1" line concerns bar links only.

What I could not verify. I did not check whether the line cites in the folds (:123, :82, :4002, :759 and so on) are correct on disk. That was the grounder's job. I ran no tests and no generators.

Plan: task-480 sha256:d59330420757
