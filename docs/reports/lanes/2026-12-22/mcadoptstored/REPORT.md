# REPORT · lane mcadoptstored · task-569 (PLAN-569-v3) · 2026-12-22

STATUS: BUILT. The work is committed through the real hooks. The station passed on 15377cbdd, the last work commit. Output review round 1 is ruled. The closing commit holds records only. Migrations 349 and 350 are rehearsed on the test stack and are not on dev: the dev apply waits for the operator's own typed GO after the fold.

## Commits
- Commit 0 6a761e06e (11:42:22): prereg-MF-157-1.json (round 298), docs/reports/panels/MF-157.json, docs/reports/reviews/task-569/context-r3.md, the card.
- C1 7fdc0269d (12:03:31), the work commit:
  - migrations 349 (user_tracked_lots.saved_concept_asset_id, FK to media_assets ON DELETE SET NULL) and 350 (placements ad_position_1 to 4), written, not applied here;
  - the tracked PATCH and list: concept in the body and the response, checked against the lot's current stored record before the write;
  - pictures.ts: pickConcepts and servedConceptIds;
  - preview.ts: the refusal of the four positions;
  - the phone schemas, the write, the cache and useConceptHeart;
  - the ad contract, the seed, the placements contract, the admin labels and the census;
  - the generated files and the tests;
  - the Spec 99 dated note;
  - c1-red.txt.
  - The first attempt was refused by two defects in the new migration file test itself. Both were fixed in that test before the landing.
- C2 c02c1c749 (12:13:05): 29 step reports, row 1 only (328 to 330, measured), and c1-green.txt.
- C3 6befed473 (12:32:08): schema.ts and relations.ts hand-followed from the rehearsal's generator diff. Compared with gen/: the userTrackedLots block and its relations are equal; mediaAssetsRelations is equal except offers: many(offers), which this card does not take. The 127 pages were regenerated.
- F1 15377cbdd (12:49:24): the station fix.
  - Plan miss: the plan listed src/tests/surfaces/ad-slot.golden.test.ts as not moved. Station 1 on 6befed473 failed two of its arms, which read the ad contract's slot list and the report's ad field count.
  - The lane grounder ruled a re-pin of :83 and :192, source unchanged. The ruling is saved unchanged in the lane folder as GROUNDER-E2-station1.md.
  - The path was declared on the Files line by the orchestrator's ruling; a dated card note records it.
  - Red evidence: station1-red.txt.
- Review inputs db1718e72 (13:02:15): in-out-single.txt (228,723 bytes, 76 files), TASK, station1-green.txt.
- Grounder file b2a919d97 (13:07:16): GROUNDER.md (reviewer-569-out): 1 finding, review#1 CONFIRMED LOW; 6 dropped after verifying; 0 CONFLICT.
- Round 1 records 4abdd9627 (13:08:28): TRIAGE.md.

## Checks
- Database rehearsal: MF157-349 passed on the test stack. REHEARSAL.pass names 349 sha256 d155f002c0eea7d42216a0c4657c54e46dc5a6bdc21c271f666e0caea1d490c8 and 350 sha256 df155497b15ea6b65de067fa87c0e29d508304884590515c83ae74e1f0808b34, with hooks rc 0 and the restore PASS. Its database tests passed: user-tracked-lots 7 of 7 (part g, the saved concept and its SET NULL) and admin-placements 9 of 9.
- Schema check: report-schema --check and seed-report-v2 --check are green at C1 and before the station. Strict RS-13 does not apply, because ADOPT.GEN-1 (task-560) has not landed.
- Current checks before the station: emit-mobile-surfaces, generate-surface-registry, rule-lists page, report-capture and report-page-capture, all exit 0.
- Station 1 on 6befed473: FAIL, the one file above.
- Station 2 on 15377cbdd: PASS at 18:01:32Z. 7153 of 7153 suites passed; 31,244 tests passed, 0 failed.
- Measured counts:
  - C1: S-sbind strings 742 (re-pinned 734 to 742).
  - C2: migrations count 330; row 52 did not move.
- Review diff 228,723 bytes, under the 250,000 stop.
- sqlfluff is not installed on this host.
- Web and phone typecheck are clean. Phone tests: 135 of 135 passed.
- M5: mobile/src +61 -16, src/lib +125 -31 (11 of those lines are the hand-followed generated schema), src/components 0 (git diff --numstat b09102b4a..15377cbdd). Reused: the lot heart's row, setFavourite, the PATCH and its gate, readOrComputeLot, the concept selection of chooseConcepts, useTrackedLotWrites and the useHeart form. Deleted: nothing.

## Triage
review#1 is piled (LOW). No fix was made after the review. The absolute path in docs/reports/red-evidence/MF-157/station1-red.txt (line 20, the station FILE line) is to be rewritten from ~ by the next card that touches that folder.
- gate.mjs gate: GATE FAIL only on refs moved since the start snapshot: this lane's own HEAD b09102b4a -> 4abdd9627 (its own commits), and Buildo-wt-board b09102b4a -> edcb6144e and Buildo-wt-mcadoptcompare 613c1828c -> 7ff327c87 (moved by other sessions; this lane only read the board). Every output exists. Scope: 280 changed, 280 in scope, 0 attributed to other lanes, 0 unexplained. --allow-ref-move was not passed (it is for push lanes). This is reported, not waived, as on task-559.

## Owed
- The operator: the dev apply of migrations 349 and 350 by their own typed GO after the fold, then c4.
- Later cards:
  - schema.ts lacks the placements and offers tables and their relations (drift since migration 302, shown by the generator).
  - The evidence line drift at contract_parcels_tracked_favourite.descriptor.json:70.
  - The Spec 99 note does not say outright that the option heart clears a saved concept.
  - useConceptHeart has no loading-state line for an unloaded list (task-568).
