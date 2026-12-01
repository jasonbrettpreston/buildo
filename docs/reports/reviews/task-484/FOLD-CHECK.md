# Fold check: task-484 plan, round 1 folds

Checked by: Ledger-Fold-S4
Verdict: PASS

Item 1 PASS. I re-ran the check on the current card text. Every folded:"<phrase>" in TRIAGE-PLAN.md (78 of them) appears literally in the card, with exact characters and capitals. None is missing.

Item 2 PASS. I re-compared every non-blank line of FOLDS.md (folds 1 to 19 and the three sentences the grounder added after the gate check) and of QUESTIONS.md against the card, using exact whole-line matches. All are present and unchanged. Nothing was dropped, softened or reworded.

Item 3 PASS. The list under "## Files:" (card line 411) is now byte-identical to the Files line in the Description (card line 39). It has no ad-contract.json and no MF-105 names. It carries prereg-MF-106-1.json and panels/MF-106.json. Every path the folds add is on it, including these:
- binding-sources.json
- factories.ts
- report-footer-date.logic.test.ts
- report-most-space.property.test.ts
- parcel-routes.security.test.ts
- 99_mobile_state_architecture.md

Existing paths exist in the repo. The paths that do not exist yet are the new files the plan names as new: the two MF-106 renames in commit 0, the footer-date test, the most-space property test and the report-favourite and report-shell-fields tests. The plan's MF-105 text in the commit 0 body is superseded by fold 3, as noted before.

Item 4 PASS. The RR-0661 answers on the card match the operator's verbatim words: heart approved, Not yet available wording, no favourite-first on this card, footer date source approved, laneway Not yet available for now, fixed option numbers, Most space at read time, no units switch, rail or options sheet, and two decimals. RR-0662 item 1 is the Track-this-lot pattern as a dated exception to Spec 90 sections 7 and 14, which the decision file confirms. Option 5 in the summary is kept as an open default, not claimed as ruled. One minor note stands: "built like Track this lot" in A1 comes from the orchestrator's own reading, but RR-0662 supports it.

Item 5 PASS. TRIAGE-PLAN.md lines 91 and 92 read plan-compliance-mobile-90#4 and #6 with ruling:RR-0662. The plan's RR-0662 paragraph states the ruled behaviour: the heart waits for the server, shows a busy state, updates the cache on 200 and has no offline queue.

Item 6. Nothing must be fixed before launch. The earlier blocker, the stale plan Files line, is resolved. The remaining leftovers in the original plan text are harmless because the card says the ruling and folds win. They cover the len1 frontage text, the abuts_laneway decl text, D2 and ad_o3, the MF-105 prose in commit 0, the "one total" wording in the Description for Option 5, and the old question defaults. Each is explicitly replaced by a numbered fold.

Item 7 PASS. MF-106 is for this card, MF-107 is registered for the Option 5 total, and MF-105 is left to task-476 (fold 3, card line 461). The Next free id moves to MF-108.

Plan: task-484 sha256:b44b415fe7b4
