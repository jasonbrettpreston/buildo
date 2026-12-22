---
id: TASK-569
title: >-
  McAdopt card: the saved 3D concept on the tracked lot row and the ad position
  vocabulary, one database job (ADOPT.STORED; RR-1268, RR-1286, RR-1287)
status: LATER
assignee: []
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-22T15:26:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - McAdopt
milestone: m-3
dependencies: []
priority: high
type: build
ordinal: 240210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the saved 3D concept on the tracked lot row and the ad position vocabulary, one database job (ADOPT.STORED; RR-1268, RR-1286, RR-1287)

This card is ADOPT.STORED, card 11 of the 11 McAdopt cards. It holds the two stored changes of RR-1286, which share one database job and one step-report refresh.

What it builds, part 1, the saved concept, reusing the lot heart's row:
1. user_tracked_lots already stores the saved option: favourite_scenario_key at migrations/335_user_tracked_lots.sql:25, Class B, REVOKE at :43. Its write is setFavourite (src/lib/parcels/tracked.ts:279-284, SQL at :111), favouriteOf at src/app/api/parcels/tracked/route.ts:128-136, the PATCH at route.ts:138-157, the schemas at src/app/api/parcels/tracked/types.ts:23-28, and the phone's writeFavourite and useHeart (mobile/src/hooks/useTrackedLots.ts:102-109, :151-171).
2. One nullable column on the same row. Proposed: saved_concept_asset_id uuid NULL REFERENCES media_assets(asset_id) ON DELETE SET NULL; the name is settled at plan. A concept is identified by its media asset (ConceptView.asset_id, src/lib/surfaces/report/core.ts:430); offers already reference media_assets(asset_id) (migrations/302_admin_ads_placements.sql:53).
3. The PATCH body and the list read are extended, with a server check that the asset is a concept picture of that lot's served options (core.ts:427-428, readOptionPictureSet in pictures.ts). Both the body schema and the response schema are strict, and writeFavourite checks the echo exactly (useTrackedLots.ts:104-106), so the body schema, the response schema and the phone's echo check change together. The phone write is added.
4. After the apply, npm run db:generate (335:11).

Part 2, the ad position vocabulary:
1. ad-contract.json slots gain the position slots and mark them as resolved per user (RR-1287). The mark's name keeps clear of the words the FE-22 lock refuses (src/tests/surfaces/ad-targeting-keys.logic.test.ts:53-57).
2. The ad_placements placements of report-presentation.json gain their entries: position, max_slots 1, the Sponsored disclosure, on false, kind. They are authored in scripts/surfaces/_schema/seed-report-v2.mjs (the block at :713-725, written at :753) and regenerated, never hand-edited. The ad slot fields in report-v2.decl.json are generated from the contract slots by seed-report-v2.mjs:533-537.
3. A migration seeds them into placements. Seeding the new placement keys adds rows the admin Placements page can attach offers to. That is an admin-facing change: slot vocabulary, not a sponsor.
4. src/tests/admin-placements-seed.logic.test.ts reads the new migration as well as 302 (it reads only 302, at :22). scripts/surfaces/_schema/placements-contract.json gains its enum literals, joined by src/tests/placements-contract.logic.test.ts. src/tests/surfaces/ad-targeting-keys.logic.test.ts keeps keys equal to contract slot ids (:46) and max_slots 1 (:60).

Not on this card: serving, and any data that names a sponsor (RR-1287); declaring the positions in the standard element set (ADOPT.GEN-1, task-560); drawing (ADOPT.OPTION, task-566); the hearts (ADOPT.BUILDIT, task-568).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock (the saved concept and the ad positions).

Size: expected about 220,000 bytes of review diff, stop 250,000. R 70k, D 0, G 85k (72k step reports, about 13k generated schema.ts, census, descriptors and ledger rows), F 44k. Sized at registration, RR-1238; RR-1270 item 1.

Order and dependencies: card zero (task-558) is built and folded, so this card lists no dependency. It can run beside ADOPT.COMPARE (task-559) and ADOPT.ENGINE-1 (task-562). ADOPT.GEN-1 (task-560) and ADOPT.BUILDIT (task-568) wait on it.

Ids claimed in the ledger: MF-157, round-298. Migration ids are claimed at plan time (A3); mig-349 is the next free at b80c87129. Recommended: two files, 349 the saved concept and 350 the placements, applied by one job.

Database: adds no table, because both migrations only add a column or insert rows; the check asks for Table lines only for new tables (scripts/analysis/rule-lists.mjs:182-196). B6: test-stack rehearsal, then the dev apply by the operator's own typed GO.

Named readers: scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json:105; contract_parcels_tracked_favourite.descriptor.json:93; scripts/surfaces/_schema/census/contracts.json:23529 and :24413; scripts/steps/_schema/src-sql-ledger.json:2849 and :2857; src/tests/db/user-tracked-lots.db.test.ts; src/lib/placements/over-cap.ts:12-15 and list.ts:16; src/lib/placements/contract.ts:54; src/tests/db/admin-placements.db.test.ts:138; scripts/surfaces/parcel_admin/F04/surfaces/admin_offers.descriptor.json; seed-report-v2.mjs and its regenerated outputs; the 29 step reports (B10).

Known failure points: a hand edit of report-presentation.json fails seed-report-v2 --check (src/tests/report-schema.logic.test.ts:268-275). Unverified: whether a migration number released by task-543 may be reused. Shared failure points: readers in the plan-readers form, one path per line (scripts/analysis/plan-readers.mjs:286-295); triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: not applicable; this card draws nothing. It stores a value and declares slot vocabulary.
- [ ] #3 M3: the schema check is green at the first step and at close, with seed-report-v2 --check green; strict RS-13 is stated as applying or not, by whether ADOPT.GEN-1 has landed.
- [ ] #4 M4: not applicable; the card shows no field. The new slot fields come from the ad contract.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the lot heart's row, setFavourite and the PATCH named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the diff holds migrations, contract data and code only; no mock page file, mock-only text or trial data.
- [ ] #8 One nullable column on user_tracked_lots holds the saved concept; the migration only adds a column and keeps the row's REVOKE class.
- [ ] #9 The PATCH body schema, the response schema and the phone's echo check change together; the server refuses an asset that is not a concept picture of that lot's served options.
- [ ] #10 The list read returns the saved concept and the phone writes it through useTrackedLots.ts.
- [ ] #11 The contract slots and the placements entries (authored in seed-report-v2.mjs) gain the positions with max_slots 1, the Sponsored disclosure, on false and kind; a migration seeds them.
- [ ] #12 admin-placements-seed reads the new migration as well as 302; placements-contract and ad-targeting-keys pass.
- [ ] #13 One job applies both migrations: test-stack rehearsal first, the dev apply by the operator's typed GO; npm run db:generate after; the step reports are refreshed.
- [ ] #14 No serving and no sponsor data are added.
- [ ] #15 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->
