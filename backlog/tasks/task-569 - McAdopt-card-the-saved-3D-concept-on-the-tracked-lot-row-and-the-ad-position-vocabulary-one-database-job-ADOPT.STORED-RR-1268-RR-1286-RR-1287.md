---
id: TASK-569
title: >-
  McAdopt card: the saved 3D concept on the tracked lot row and the ad position
  vocabulary, one database job (ADOPT.STORED; RR-1268, RR-1286, RR-1287)
status: LATER
assignee: []
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-22T15:55:00Z'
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

Files: migrations/349_user_tracked_lots_saved_concept.sql, migrations/350_placements_ad_positions.sql, src/lib/parcels/tracked.ts, src/lib/report-projection/pictures.ts, src/lib/placements/preview.ts, src/app/api/parcels/tracked/route.ts, src/app/api/parcels/tracked/types.ts, mobile/src/hooks/useTrackedLots.ts, mobile/src/lib/trackedLots.ts, scripts/surfaces/_schema/ad-contract.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/placements-contract.json, scripts/surfaces/parcel_admin/F04/surfaces/admin_placements.content.json, scripts/surfaces/parcel_admin/F04/surfaces/admin_offers.content.json, scripts/surfaces/parcel_admin/F04/surfaces/admin_offers.descriptor.json, scripts/surfaces/_schema/census/admin-new.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_favourite.descriptor.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, scripts/steps/_schema/src-sql-ledger.json, src/lib/db/generated/schema.ts, src/lib/db/generated/relations.ts, docs/reference/maxbld-report-v2-schema.md, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, src/tests/fixtures/surfaces/report/, src/tests/fixtures/surfaces/admin_placements/, src/tests/fixtures/surfaces/admin_offers/, src/tests/fixtures/surfaces/admin_advertiser_entry/, src/tests/fixtures/report-page/, src/tests/parcels-tracked.infra.test.ts, src/tests/parcel-routes.security.test.ts, src/tests/db/user-tracked-lots.db.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/admin-placements-seed.logic.test.ts, src/tests/placements-preview.logic.test.ts, src/tests/migration-349-350-adopt-stored.infra.test.ts, src/tests/surfaces/ad-targeting-keys.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, mobile/__tests__/useTrackedLots.test.ts, mobile/__tests__/useConceptHeart.hook.test.tsx, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-157-1.json, docs/reports/panels/MF-157.json, docs/reports/red-evidence/MF-157/, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md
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

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-569-v2 · task-569 · ADOPT.STORED, McAdopt card 11 · lane mcadoptstored · board wf2/board at 8642414b3 (every cite below re-read at this head) · Standard: docs/specs/02-web-admin/mcadopt-standard.md, applied whole (section 13)

0. HEAD, IDS, PATH, ORDER
- Board head 8642414b3. Type build, milestone m-3, labels LANE-REPORT, McFrontend, McAdopt. Full plan stage (migrations and scripts/surfaces paths are not on the light allow list).
- Ids (A3): MF-157 and round-298 are in ~/Buildo-scratch/ids; mig-349 and mig-350 are claimed there; highest migration file at head is 348 (ls migrations: 328 files). FE ids: none (no register row is added). Round 298 goes only into the prereg file (the Ids line reads MF, FE, MB and migration only).
- The orchestrator writes the queue row MF-157 naming migrations 349 and 350 before the fold check (D1); this plan cites no queue line.
- Lane chain (RR-1291 reading, orchestrator decision): this card runs first in the report lane; task-560 then task-561 follow it. task-560 and task-568 wait on this card's FOLD, not on the dev apply.

1. RULINGS AND MOCK QUOTED (copied by rule-lists.mjs quote; each sits under its ## RR-NNNN ( heading)
Ruling: RR-1268 "So when they come back to look again from the tracked lot - the favorite option and favorite 3D concept displays."
Ruling: RR-1286 "Saving the 3D concepts is on"
Ruling: RR-1286 "I just want to ability to add these - switch on and off."
Ruling: RR-1287 "each slot's sponsor should come from data per user, not per option."
Ruling: RR-1288 "the heart for saving favorite 3d concepts should also go in the builder top bubble on the main viewer"
Ruling: RR-1259 "it should always be on - we have no users"
Ruling: RR-1292 "move forward on a grounded recommendation - that we can reverse later if I disagree"
Ruling: RR-1238 "seperating a card after the plan"
Ruling: RR-1242 "are A thru F in the plan - if not - you will forget or move forward to quickly - needs to actually happen"
Ruling: RR-1270 "1-4 yes and you can check these"
Mock: ~/Buildo-scratch/lanes-20261221/mock-phone-report-v32/v31lane/src/v31-bm.js "saving a concept saves its option too"
The four kind values (land_surveyor, architect_designer, developer_contractor, real_estate_agent) are data values set by the scope grounder from the kinds named in RR-1286; the mock in progress (v33) is not yet accepted and is not quoted.
Readings used: one saved concept per lot, and a concept belongs to its option (mock line 53 of v31-bm.js: pressing another concept's heart moves it). RR-1259 "no users": the strict phone and server schemas change in lockstep. RR-1292: open choices are grounded, logged with their undo, never waited on. The mock's data-kind values are the four kind ids this card declares.

2. THE FILES LINE
The Files line is written once, in the Description, by the card tool; this plan refers to it and does not repeat it (trap 10). It holds no queue file and no card file.
Rule-list rows (scripts/analysis/rule-lists.json): migrations/** step-pipeline; src/lib/** and src/app/api/** api-lib (and storage); mobile/** mobile; scripts/surfaces/** surfaces (frontend); scripts/steps/** step-pipeline; docs/reference/** reference-docs; docs/reports/*-assessment.md step-scorecards; docs/reports/generated/127-* generated-127 (also exempt); docs/reports/panels/** and prereg-MF-* panel-records; docs/reports/red-evidence/** loop-and-red-evidence-records; src/tests/** tests; the fixture folders are under the exempt globs at rule-lists.json:264.
Name scan: no Files path holds a guarded step's script name or the web test runner's name; the orchestrator's read-only name scan (D4) runs on the brief text as usual.
Generated outputs on the line: report-v2.decl.json, report-presentation.json (seed-report-v2.mjs); maxbld-report-v2-schema.md (report-schema.mjs); the report goldens folder (report-capture.ts); the page goldens folder and web_landing.sample.json (report-page-capture.ts); the two F17 descriptors and admin_offers.descriptor.json (generate-surface-registry.mjs --emit-descriptors from the census); the two 127 pages (generate-surface-registry.mjs); the admin goldens folders (surface-goldens.ts buildGoldens); src-sql-ledger.json (src-sql-ledger.mjs); schema.ts and relations.ts (hand-followed from the rehearsal introspect); the 29 step reports (step-validate.mjs). Exact report list: the 29 paths of git show --stat 28a261736, which equal grep -l "migrations count=328" docs/reports/*-assessment.md at this head (comm: no difference).

3. WHAT IS BUILT
3.1 Migration 349 (DDL only), migrations/349_user_tracked_lots_saved_concept.sql. Header in the 335 form: MF-157, task-569, RR-1268 and RR-1286; one nullable column on the lot heart's row; ON DELETE SET NULL because a concept is admin data and a user's heart must never block an admin delete (the delete route src/app/api/admin/media/[asset_id]/route.ts has no RESTRICT handler); Class B unchanged (335:39 RLS on, 335:43 REVOKE ALL; adding a column grants nothing); no index (AC #8: the migration only adds a column; the table is small and the SET NULL lookup on an admin delete scans it; 335:30-33 indexed a cascade lookup by precedent, left out here and logged); "WRITTEN, NOT APPLIED here: the orchestrator's DB job MF157-349 rehearses it on the test stack; the operator's typed GO applies it on dev". UP: BEGIN; ALTER TABLE user_tracked_lots ADD COLUMN IF NOT EXISTS saved_concept_asset_id uuid NULL REFERENCES media_assets(asset_id) ON DELETE SET NULL; COMMIT. DOWN comment-only (validate-migrations.sh:3, :92-93; check-migration-down-comments.sh): the commented ALTER TABLE ... DROP COLUMN IF EXISTS, with the runbook line that dropping it loses every saved concept. Idempotent by IF NOT EXISTS (the whole clause, FK included, is skipped on a second run). No CREATE TABLE, no policy, no grant.
3.2 Migration 350 (DML only), migrations/350_placements_ad_positions.sql. Header: RR-1286 item 5, RR-1287; slot vocabulary only, no sponsor, nothing serves (placements-serving-tripwire.logic.test.ts:4-6); Class E unchanged (302:12); WRITTEN, NOT APPLIED. UP: BEGIN; INSERT INTO placements (placement_key, surface_archetype, max_slots, disclosure_required) VALUES ('ad_position_1', 'REPORT', 1, true), ('ad_position_2', 'REPORT', 1, true), ('ad_position_3', 'REPORT', 1, true), ('ad_position_4', 'REPORT', 1, true) ON CONFLICT (placement_key) DO NOTHING; COMMIT. The column list and tuple form are exactly the regex of admin-placements-seed.logic.test.ts:37-39. DOWN comment-only: the commented DELETE of the four keys, with the runbook line that it refuses while an offer references a key (302:53 offers FK, no ON DELETE).
3.3 Server write and read (src/app/api/parcels/tracked/types.ts, route.ts, src/lib/parcels/tracked.ts). Reused, not replaced: the row (335:25), setFavourite (tracked.ts:279-284), the PATCH (route.ts:138-157), gate() (route.ts:39-56).
(a) types.ts: TrackedFavouriteBodySchema (:23-25) gains concept: z.string().uuid().nullable().optional(); omitted reads null. TrackedFavouriteResponseSchema (:27) gains concept: z.string().uuid().nullable(), always sent. TrackedLotSchema (:36-50) gains concept: z.string().uuid().nullable().optional() (the favourite form) and one refine: concept is null when favourite is null. A dated header line (2026-12-22, task-569, MF-157) records the change; favouriteBodyFromForm (:59) is unchanged (the web form never sends concept).
(b) tracked.ts: TRACKED_LIST_SQL (:82) selects t.saved_concept_asset_id; ListRow (:113-122) gains it; TrackedLot (:76-77) gains concept: string | null; the push at :234 sends concept = favourite === null ? null : r.saved_concept_asset_id, so a stored concept under a favourite that is no longer a page option (favouriteOf, :198) is never sent and the refine holds. FAVOURITE_SQL (:111) becomes UPDATE user_tracked_lots SET favourite_scenario_key = $3, saved_concept_asset_id = $4 WHERE user_id = $1 AND parcel_id = $2 RETURNING parcel_id, favourite_scenario_key, saved_concept_asset_id. setFavourite(db, uid, parcelId, option, concept: string | null = null) throws when concept is set with a null option (the :280 form), returns { parcelId, favourite, concept }, and maps a 23503 on the concept FK (the asset deleted between the check and the write; the addTrackedLot :246 form) to 'bad_concept'. Any write that omits the concept clears it: the option heart and its clear both clear the concept, as one concept belongs to one option.
(c) route.ts favouriteOf (:128-136) returns concept; a concept with a null favourite answers err('INVALID_CONCEPT', 'concept needs its option', 400). PATCH: after the body, when concept is set, conceptServed (3.4) runs; 'no_record' answers notFound('Lot report not stored') and writes nothing; 'not_served' answers err('INVALID_CONCEPT', 'concept is not a concept picture of this option', 400) and writes nothing; then setFavourite; 'not_found' answers 404 as today; 'bad_concept' answers the INVALID_CONCEPT 400. 200 body { parcel_id, favourite, concept }. g.done outcomes: set, cleared, not_found, bad_request, no_record, bad_concept; extra { concept: boolean } only, never an id. Header lines 13-16 gain a dated line. 401 and 403 stay in gate() before any read (route.ts:40-48).
3.4 The served check, no compute, no signing.
- Settled (the scope ruling left it unverified): the picture facts of a stored record come from readOrComputeLot(parcelRef, { compute: false }) (src/lib/parcels/report-record.ts:147-154). With compute false it never computes (:154); it returns picture_facts only for a current stored record (:152), built at read time by projectStoredPage (src/lib/report-projection/project.ts:896); the data switch MAXBLD_REPORT_DATA_LIVE is true (src/lib/surfaces/maxbld-web.ts:30); it never meters (the meter lives in the lookup route).
- Departure from the scope ruling's words "re-run readOptionPictureSet", with cite: readOptionPictureSet signs every chosen path through storage under a deadline (pictures.ts:331-335, :248) and drops a concept whose link did not sign (pictures.ts:289-290); its failures return no pictures (:336-340). Re-running it in a PATCH would make a storage call on every save and refuse a real concept on a storage hiccup. The plan runs the same selection without signing: pictures.ts extracts the selection part of chooseConcepts (:181-209: the edges read and the per-option selectConcepts loop, ImageSelectError still caught per option) into pickConcepts, which throws on a read failure; chooseConcepts keeps its try/catch, calls pickConcepts and reads blueprints exactly as today (the report path is byte-for-byte the same behaviour). New export servedConceptIds(db, facts): Record<string, string[]>: keys by mainKeyOf (:100), one PICTURES_SQL read (:119) with roles ['concept'], pickConcepts, asset ids per option. The same selection the report uses, so a concept is accepted exactly when the report would offer it.
- tracked.ts gains conceptServed(db, parcelId, option, assetId): 'served' | 'not_served' | 'no_record': readOrComputeLot(parcelId, { compute: false }); no stored source or no facts for the option is 'no_record'; else servedConceptIds(db, { [option]: facts }) holds the asset id or not. A thrown read propagates (the PATCH catch answers the sanitised 500, nothing written).
3.5 Phone (mobile/src/hooks/useTrackedLots.ts, mobile/src/lib/trackedLots.ts). TrackedLotSchema (:41-55) gains concept (optional nullable) and the same refine; TrackedFavouriteSchema (:63) gains concept: z.string().min(1).nullable().optional(). writeFavourite(parcelId, favourite, concept?) sends the concept key only when given; the echo check compares parcel_id, favourite and (concept ?? null) against (sent ?? null). useTrackedLotWrites.favourite(parcelId, option, concept?) passes it through and writes the cache with withFavourite(prev, parcelId, option, concept ?? null). trackedLots.ts: TrackedLot gains concept?: string | null; withFavourite(list, parcelId, favourite, concept = null) sets both. New hook useConceptHeart(parcelId, list, tracked) beside useHeart, for task-568 (task-568 item 5 "The heart writes through the hook ADOPT.STORED (task-569) adds"): null when not tracked or no lot (the useHeart :168-169 form); state { option, concept, busy, failed }; onConceptHeart(option, assetId): pressing the saved concept clears it and keeps its option (write(parcelId, option, null)); pressing another concept saves it and its option (write(parcelId, option, assetId)); the same busy guard and haptics as useHeart. useHeart is unchanged, so HeartState and ReportBinding.tsx (a frontend path) do not move; this departs from the ruling's "useHeart pass it through" for that reason, and the option heart still clears the concept through the server rule. Nothing is drawn; the phone binding is task-568's.
3.6 Ad contract and placements entries.
- scripts/surfaces/_schema/ad-contract.json: slots gains "ad_position_1", "ad_position_2", "ad_position_3", "ad_position_4" (appended; every join compares sorted, contract.ts:47-54); new top-level caller_resolved_slots: the four ids (RR-1287: these slots' sponsor is resolved per signed-in caller on the server; the old three are not listed); new top-level position_kinds: ["land_surveyor", "architect_designer", "developer_contractor", "real_estate_agent"] (the mock's data-kind values; the closed list, owned by this card). $comment gains one dated sentence naming both keys. No key holds target, identity, user, income or audience.
- seed-report-v2.mjs: the placements array (:721-724) gains four entries after scenario_card: { key: 'ad_position_N', position: 'beneath the option, position N', declared_on: null, max_slots: 1, targeting: [], disclosure: { label: 'Sponsored', check_id: 'report_ad_position_N_offers_disclosure', severity: 'FAIL', blocking: true }, on: false, kind: <position N's kind> }. Kinds in the operator's order (RR-1286 item 5): 1 land_surveyor, 2 architect_designer, 3 developer_contractor, 4 real_estate_agent. on is false for all four (AC #11 "on false"; the scope ruling allowed this one-word choice; nothing is sent to any slot, so nothing draws either way; task-560 turns a position on when it binds it). The decl field note at :535 is chosen per slot: a caller-resolved slot gets "RR-1286 item 5, RR-1287: a position beneath the option; its sponsor is resolved per signed-in caller on the server; nothing serves it yet" instead of the Q-8 note. The existing three entries are untouched (no on, no kind).
- scripts/surfaces/_schema/placements-contract.json: offer_request.properties.placement_key.enum (:20-27) gains the four ids (the join, contract.ts:52-54).
3.7 Admin vocabulary (scope ruling point 6). admin_placements.content.json and admin_offers.content.json gain four option keys each, admin_placements.field.placement_key.option.ad_position_N and admin_offers.col.placement_key.option.ad_position_N, text "Beneath each option, position N" (no kind word: kind has no admin surface; source: the scope ruling point 6 and RR-1286 item 5 "beneath today's one on each option"). The admin_offers list column enum (census admin-new.json:3368-3373, emitted to admin_offers.descriptor.json:155-159) gains the four ids. admin_placements.descriptor.json takes its options from the contract enum and is not edited. The on switch is data in report-presentation.json, not an admin control (RR-1286 item 5 read with task-560 item 3); a later card may add an admin toggle.
3.8 Preview refusal (a visible state, FE-54). src/lib/placements/list.ts:44-46 marks any non-scenario offer resolvable, and the preview page defaults to the newest offer (src/app/admin/placements-preview/page.tsx:23). An offer on ad_position_N would reach previewResponse (src/lib/placements/preview.ts:39-41), whose base response has no such field, and throw a plain Error that page.tsx:33-34 rethrows: the whole preview page would fail. preview.ts throws ReportRenderError(['RR-SLOT <key>: not drawn on the report yet']) there instead, so the page shows its existing refusal line (page.tsx:35). It heals by itself when task-566 adds the field to the synthetic golden.
3.9 Census and descriptors. scripts/surfaces/_schema/census/contracts.json: the list contract (tables :23523-23529 gains saved_concept_asset_id; field_whitelist gains concept); the favourite contract (outputs tables :24411-24413 gains saved_concept_asset_id; the body and response prose in under_126 and data_story name concept; inputs answer and why name the stored record read and the media_assets concept read). Line cites inside evidence arrays are not renumbered: they are already stale at head (FAVOURITE_SQL is cited :94, it sits at :111) and no test checks them. The add and remove contracts are not edited (their table lines name the insert and delete columns only).

4. GENERATORS (B2), in C1, in this order; each check form after its write
1. node scripts/surfaces/_schema/seed-report-v2.mjs --write (usage at :21-22): writes report-v2.decl.json, report-presentation.json, report-v2.rulings.json and report-v2-seed/catalogue-fields.json (:618-620, :753). The last two must not move: git diff --quiet on each; a move is restored with git checkout and named for a grounder (E2). Then --check.
2. node scripts/analysis/report-schema.mjs --write (:24), then --check (:25). Writes the four docs/reference/maxbld-report-v2-* files; only maxbld-report-v2-schema.md is expected to move (four ui.ad_slots rows; precedent 7b152d7e1 moved that file only); the other three are checked with git diff --quiet and restored and named if they move.
3. npx tsx scripts/surfaces/report-capture.ts, then --check (header :6-7): the 72 report goldens restamp their fingerprint (FP_FILES, report-checks.mjs:24-30); rendered_tree does not change (settled below).
4. npx tsx scripts/surfaces/report-page-capture.ts, then --check (:10-11): the page goldens restamp (PAGE_FP_FILES :28) and web_landing.sample.json restamps (:268-276). Props goldens carry no fingerprint and are expected unchanged.
5. node scripts/surfaces/emit-mobile-surfaces.mjs --check (:11-12): expected "surfaces ok"; it reads only the lifecycle states of report-presentation.json (:123) and no mobile golden copies a report or admin golden. A STALE line is a STOP for a grounder (E2), not a write.
6. Census edits of 3.7 and 3.9, then node scripts/violations/generate-surface-registry.mjs --emit-descriptors (writes the descriptors from the census and src/lib/surfaces/generated/surface-descriptor.d.ts and validate-descriptor.mjs, :1596-1603; the two generated src files must not move: git diff --quiet, else restore and E2), then the same script with no flag (the two 127 pages, :1628-1632), then --check, then --self-test.
7. The admin goldens: npx tsx of a one-line caller (kept in the lane folder, not the repo) of buildGoldens (src/tests/surfaces/surface-goldens.ts:106; header :8-9), writing only the files it returns; git status must show only src/tests/fixtures/surfaces/admin_placements/, admin_offers/ and admin_advertiser_entry/ moved (admin_advertiser_entry's form schema_ref is placements-contract.json, admin_advertiser_entry.descriptor.json:130, so its six goldens restamp the fingerprint only; their props do not move); check: src/tests/surfaces/admin-media.golden.test.ts T7.
8. node scripts/analysis/src-sql-ledger.mjs --write, then --check: the tracked.ts entry (src-sql-ledger.json:2847-2860) gains saved_concept_asset_id in reads and writes.
9. node scripts/analysis/gates/consumer-registry.mjs --check: expected clean (user_tracked_lots has no producer row in consumer-registry.json); a finding is a STOP for a grounder.
10. node scripts/surfaces/surface-validate.mjs --check: the measured string count for the two re-pins of section 5 (expected 734 to 742: sbindArm counts content keys, screen-checks.mjs:390).
In C3 (after REHEARSAL.pass): schema.ts and relations.ts hand-followed from the orchestrator's test-stack introspect output (only the userTrackedLots column and FK hunk and the media_assets relation pair; the MANUAL PATCH blocks at the top of schema.ts kept), then generate-surface-registry.mjs with no flag and --check (the 127 pages print introspected columns, :568-571).
Not run: npm run db:generate (it introspects the live dev database, package.json:18; the lane never connects); npm run system-map (no spec file moves; generate-system-map.mjs reads docs/specs only); generate-surface-handbook.mjs (no register row or note); capture-witness (user_tracked_lots is uncatalogued, src-sql-ledger.logic.test.ts:377-383).

5. TESTS FIRST, AND THE PIN TABLE
Red evidence: before any source file is staged, the new and re-pinned tests run against the unchanged source; the trimmed failing lines (test name and assertion, not the whole log, under 15,000 bytes) go to docs/reports/red-evidence/MF-157/c1-red.txt; the green run of the same files after the change to c1-green.txt.
New tests (each red before the change, and why):
T1 src/tests/parcels-tracked.infra.test.ts, new arms in describe H: concept saved with its option (200, body { parcel_id, favourite, concept }, params [UID, 'P-1', 'o2', ASSET]); concept with a null favourite (400 INVALID_CONCEPT, no UPDATE); a concept not in the served set (400, no UPDATE); a lot with no current stored record (404, no UPDATE, computeLot not called); an omitted concept writes null (params [UID, 'P-1', 'o2', null], body concept null); a stored concept under a favourite that is no longer a page option is sent as null; each list lot carries concept. readOrComputeLot is mocked by a partial vi-style module mock of @/lib/parcels/report-record that keeps every other export real; the pool fake answers PICTURES_SQL and CONCEPT_EDGES_SQL. Red: the strict body refuses the concept key (400 unrecognized key) and the params have three items.
T2 src/tests/report-pictures.logic.test.ts (the existing fakeDb, :39): servedConceptIds gives the same asset ids per option as readOptionPictureSet's concepts for the same rows and facts; it never calls the signer; a failed edges read throws (readOptionPictureSet gives none); an option with no key gives none. Red: the export does not exist.
T3 src/tests/migration-349-350-adopt-stored.infra.test.ts (new; the migration-347 infra test form, SPEC LINK header): 349 holds exactly one ADD COLUMN IF NOT EXISTS saved_concept_asset_id uuid NULL REFERENCES media_assets(asset_id) ON DELETE SET NULL, no CREATE TABLE, no CREATE INDEX, no GRANT, REVOKE or POLICY, UP and DOWN with every DOWN line commented, the WRITTEN, NOT APPLIED header; 350 holds one placements INSERT whose keys equal ad-contract caller_resolved_slots, ON CONFLICT (placement_key) DO NOTHING, no other statement. Red: neither file exists.
T4 src/tests/admin-placements-seed.logic.test.ts: reads 302 and 350 (MIGRATION list at :22); seeded keys are the union; 350 restates no 302 key; 350's keys equal caller_resolved_slots; the CHECK (disclosure_required) text is still read from 302 only (:63); a RED plant drops a 350 tuple. Red: the expectations name four keys 302 does not seed.
T5 src/tests/surfaces/ad-targeting-keys.logic.test.ts, new describe: caller_resolved_slots lists only contract slots and none of detail_footer, renovation_section, scenario_card; position_kinds is exactly the four ids; every placement carrying kind has a kind in position_kinds; every caller-resolved placement carries on (boolean) and kind; RED plants on copies (an unknown kind; an old slot listed as caller-resolved). Red: the keys are absent.
T6 src/tests/placements-preview.logic.test.ts, new arm: previewView of an ad_position_1 offer throws ReportRenderError naming "not drawn on the report yet". Red: it throws a plain Error.
T7 mobile/__tests__/useTrackedLots.test.ts, new cases: writeFavourite with a concept sends { parcel_id, favourite, concept }; without one sends the old two-key body; an echo with another concept rejects; an echo with no concept key equals null; withFavourite sets concept; the list schema refuses a concept with a null favourite. Red: the third argument is ignored.
T8 mobile/__tests__/useConceptHeart.hook.test.tsx (new; renderHook as in mobile/__tests__/useAnswerParcelLookup.hook.test.tsx): null when untracked; a press saves option and concept; a press on the saved concept clears the concept and keeps the option; busy guard; failure sets failed. Red: the export does not exist.
T9 src/tests/db/user-tracked-lots.db.test.ts (live DB, runs only in the orchestrator's rehearsal under npm run test:db with zero skipped): (a) the column list gains 'saved_concept_asset_id uuid YES -'; the FK list (ORDER BY 1) becomes parcel_id, saved_concept_asset_id ('FOREIGN KEY (saved_concept_asset_id) REFERENCES media_assets(asset_id) ON DELETE SET NULL'), user_id; (f) setFavourite results gain concept: null; new arm (g): a concept media_assets row inserted in the transaction, setFavourite with it stores it, deleting the asset sets the column NULL and keeps the favourite, a write without a concept clears it; arms 6 to 7 (:68). The lane cannot show this red; its file-side twin is T3.
Re-pins (each moved once, all in C1; dated comment with the prior pin):
P1 parcels-tracked.infra.test.ts:424 the eight lot keys gain 'concept' (nine, sorted).
P2 parcels-tracked.infra.test.ts:549, :552, :556-558 the 200 body gains concept: null and the params gain a fourth null.
P3 parcel-routes.security.test.ts:121 the UPDATE fake returns saved_concept_asset_id: params[3].
P4 mobile/__tests__/useTrackedLots.test.ts:79 the keep-every-field compare also blanks concept.
P5 src/tests/surfaces/surface-validate.logic.test.ts:115 'S-sbind ok (27 surfaces, 734 strings)' to the measured count (expected 742).
P6 src/tests/surfaces/surface-conformance.logic.test.ts:348 the same string, same count.
P7 user-tracked-lots.db.test.ts:68 arms 6 to 7 (T9).
Not moved, by grep and by reading: placements-contract.logic.test.ts (joins read the files at run time); admin-placements.db.test.ts (reads CONTRACT.slots at run time, green once 350 is applied in the rehearsal); report-favourite.logic.test.ts (the parsed body without concept keeps its two keys); ad-slot.golden.test.ts and report-honest.logic.test.ts (settled below); admin-media.golden.test.ts T7 (golden count unchanged; contents rewritten by their writer).
Settled points (the scope ruling and A2 left them open):
- The ad preview and slot goldens only restamp: buildTree picks only response keys (src/lib/surfaces/report/core.ts:255-266) and no response fixture carries the new fields (the capture never changes a fixture, report-capture.ts:4-5), so rendered_tree and every slot count stay; previewResponse copies only base keys (preview.ts:41-43).
- No RS check refuses a declared, unbound ad field: detail_footer is declared and bound nowhere in report-page.json (0 hits), and RS-8 (report-schema.mjs:418-438) checks only the disclosure, max_slots and duplicates.
- Row 52 of the step reports prints the pre-commit budget with "hook sha matches" (e.g. docs/reports/2026-08-25-pilot1-assert-schema-assessment.md:510); 28a261736 records it "did not move". This card changes no hook, so only row 1 moves (328 to 330). If row 52 moves at the refresh, another card changed the hook in range: the generator output is kept and a grounder rules the size (E2).

6. COMMITS AND TRAILERS
C0, records alone, before any frontend path moves (the 8402d8adf, 826284bb2 and 069872285 form): the card file, prereg-MF-157-1.json (round 298; owner written by the orchestrator; CoA totals copied by script from prereg-MF-146-1.json, the newest prereg at head; rules[] FE-22, FE-23, FE-54, FE-63, each read RULED at the C0 parent by cite-parse.mjs isRuled), docs/reports/panels/MF-157.json (plan ruled, output owed; MF-146 form). First line of the lane's NEXT.md: the A1 to A5 results of section 14. Trailers: Operator-Ruling: RR-1268 (2026-12-21, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:6919, the saved concept), RR-1286 (2026-12-22, :7023, items 4 and 5), RR-1287 (2026-12-22, :7030, per-user sponsor); Spec-diff: prereg, panel record and card file only; Task: task-569; McFrontend-Task: MF-157; Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>.
C1, the work commit: migrations 349 and 350; tracked.ts, pictures.ts, preview.ts, route.ts, types.ts; the phone hook and lib; ad-contract.json, seed-report-v2.mjs, placements-contract.json, the two admin content files; the census edits; every output of section 4 steps 1 to 10; every test of section 5; c1-red.txt and c1-green.txt. Message names the rows in words (the ad targeting row, the ad slot row, the failure-state row, the favourite heart row), never an FE-n, M-n, LC-n, R-XX, INV-n or BOOT-1 token. Trailers: Operator-Ruling (the three of C0), Spec-diff: N-A migrations, contract data, code, tests and generated outputs; no spec rule text moves, Task: task-569, McFrontend-Task: MF-157, Co-Authored-By. Before it: the wide related run (CLAUDE.md Allowed Commands, related-tests form) on every changed source; a red outside the pin table is a STOP with a grounder route ruling, never a re-pin. After it the lane sends the orchestrator the sha256 of both migration files and the commit hash.
C2, the step-report refresh (precedents 83aa24a3c, 28a261736): each of the 29 reports run alone, node scripts/analysis/step-validate.mjs --step=<slug> --fast --write (header :165-168), slug as each report names its step, no --all, no database target; numstat 1/1 per file (row 1, migrations count 328 to 330); no hand edit; outputs kept in the lane folder. Trailers: Spec-diff: N-A generated step reports only, Task: task-569, McFrontend-Task: MF-157 (28a261736 form), Co-Authored-By.
C3, after REHEARSAL.pass names both sha256 (b8ccecc2a form): schema.ts and relations.ts hand-followed from the rehearsal introspect; the two 127 pages regenerated. Trailers: Spec-diff: N-A generated schema follow, Task: task-569, Co-Authored-By. If the operator's later dev apply shows a different introspect, a one-file chore follows (bd4cfbad8 precedent), outside this card's fold.
Then: the station on the tip that goes to review (a second station run if C3 lands after a station run, since schema.ts is under src/lib); check-lane-close.mjs --review-diff only when REHEARSAL.pass names both files (137_mcqueue.md:214); the output review; close and fold by the tools (E3 to E5). A refused hook is a stop and a report, never a bypass. Protected paths (docs/reports/panels/**, src/tests/fixtures/surfaces/**) take the operator's own y at push on /dev/tty (gate.mjs:609-641); no trailer stands in for it.

7. DATABASE SCHEDULE AND JOB CONSTANTS (B6, B10; the lane never connects to a database and never runs the schema generator)
1. Lane, after C1: sends both sha256 and the C1 hash.
2. Orchestrator, no operator needed (RR-0709): builds job MF157-349 in ~/Buildo-scratch/dbjobs/MF157-349 in the TOOLS539-344 two-migration form (lane-written copies of c1, c2, c3 and common are the orchestrator's to make there); a separate idempotency-lens seat reads it; zsh -f rehearse.zsh on the test stack (127.0.0.1:55322, buildo-mctest), the real hooks in a hooks tree, r-restore to c1's fingerprint; REHEARSAL.pass names migration=349_user_tracked_lots_saved_concept.sql sha256=<64 hex> and migration=350_placements_ad_positions.sql sha256=<64 hex>; npm run test:db for src/tests/db/user-tracked-lots.db.test.ts and src/tests/db/admin-placements.db.test.ts with zero skipped; the introspect output for C3 saved in the job folder. The lane runs C2 and the station meanwhile.
Job constants: go token export GO='OPERATOR-GO MF157-349'; JOB_TARGET dev (default) or teststack. Needs: migrations 300, 302, 335 and 341 applied; 349 and 350 not applied. c1: pinned tree and both blobs, host, target, locks (SUITE.lock and the dblock), copies of the ledger rows, the user_tracked_lots column list and constraint definitions, the placements rows. c2: migrate.js --only=349,350 --dry-run, run list checked to be exactly those two, then the real run; c2.done only after both ledger rows are recorded. c3 POST: the column is uuid, nullable, its FK definition equals FOREIGN KEY (saved_concept_asset_id) REFERENCES media_assets(asset_id) ON DELETE SET NULL; RLS on, zero policies and no anon or authenticated grant on user_tracked_lots; placements holds the four new rows ('REPORT', 1, true) and the three old ones unchanged; both checksums equal the pinned sha256. r-restore: deletes the four placements rows (refuses if any offer references one), drops the column (refuses if any value is not NULL), deletes both ledger rows; the fingerprint must equal c1's.
3. Lane: --review-diff only after the pass.
4. OPERATOR ONLY: the dev apply, cd ~/Buildo-scratch/dbjobs/MF157-349/blocks; export JOB_TARGET=dev GO='OPERATOR-GO MF157-349'; c1 to c4 typed in his terminal. RR-1292 does not cover it. It is not needed to build, review or fold; it is asked after the rehearsal passes, preferably when the fold lands. Until then, on dev, an admin save of an offer on an ad_position key meets the offers FK (23503) and the form shows the route's sanitised 500 (offers/route.ts:134-138); nobody uses ads yet.

8. LEFT TO OTHER CARDS, AND NOT BUILT
Left to task-560 (ADOPT.GEN-1), so its plan does not claim these edits: reading on and kind in src/lib/surfaces/report/core.ts and the standard block; the kinds' words as page-text keys (its AC #4); declaring the position fields with a per-caller server source; rebinding ad_o2 and adding position sections and their goldens; turning a position on; the dated notes on the report-presentation.json :208 text (written in seed-report-v2.mjs), on the ad slot register row (Spec 135:45) with Spec 136 regenerated, and on Spec 126 11a.10. task-560 must not declare or re-add position_kinds, caller_resolved_slots, the four slots, the four placements entries or migration 350; it edits the same seed block after this card folds and restamps the goldens and reference docs again. Its item 3 "Today's slot is position 1" is read as: position 1 is ad_position_1, the per-user slot that takes today's slot's place on the report; scenario_card, detail_footer and renovation_section stay until task-216.
Left to task-568 (ADOPT.BUILDIT): drawing the concept heart in the swiped-up view and the name bubble (RR-1286 item 2, RR-1288) with useConceptHeart; the returning open on the saved option with the saved concept first, and the fallback to the first concept when the saved one is no longer offered (its items 7 and AC #14); any page-text keys for the heart.
Not built: serving and any sponsor data (RR-1287; tripwire unchanged); an admin on/off control; a Spec 135 row or any spec note (scope ruling points 6 and 13); the index on the new column (AC #8); a witness recapture.

9. READERS (B1; every reader of A2-READERS.txt, traced by reading at 8642414b3; the ones the work changes are on the Files line)
migrations/335_user_tracked_lots.sql: not changed, it creates the table and its Class B REVOKE at :39 and :43; migration 349 alters the table in its own file and 335 stays frozen as applied
migrations/300_media_assets_surface_media.sql: not changed, it defines media_assets.asset_id uuid PRIMARY KEY at :20-21, the column the new FK references; nothing in it moves
migrations/341_media_assets_picture_role_blueprint.sql: not changed, it adds the concept role and the RESTRICT self-FK at :29; the new SET NULL FK lives on user_tracked_lots and leaves 341's rules alone
migrations/302_admin_ads_placements.sql: not changed, its seed at :38-42 keeps the three slots; the four new rows are in migration 350, which the seed test now reads beside it
mobile/src/components/surfaces/TrackedBinding.tsx: not changed, it reads lots[].favourite and the row fields only; the optional concept key is not read or drawn by the Tracked Lots row on this card
mobile/src/components/surfaces/AccountBinding.tsx: not changed, it reads the tracked count and list length only; an added optional concept key changes neither value
src/components/report/ReportPage.tsx: not changed, the web heart form posts parcel_id and favourite through favouriteBodyFromForm (:11 comment), which never sends a concept
src/lib/surfaces/maxbld-account.ts: not changed, it reads the tracked count for the web Account row; the count SQL (tracked.ts:104) is untouched
src/lib/surfaces/report/core.ts: not changed, ConceptView.asset_id at :428-430 is read only; buildTree picks only response keys (:255-266), so the four declared fields draw nothing; on and kind reading is task-560's
src/lib/surfaces/report/data.ts: not changed, it imports the ad contract and presentation as data at :10 and :17; the added keys are read by no code here
src/lib/parcels/lookup-flow.ts: not changed, its readOptionPictureSet call at :174 keeps the same behaviour because chooseConcepts keeps its try/catch around the extracted selection
src/lib/parcels/report-record.ts: not changed, readOrComputeLot at :147-154 is called with compute false and is used as written; no export is added
src/lib/placements/contract.ts: not changed, the sorted enum join at :47-54 reads the files at run time and passes once the enum, slots and placements gain the same four ids
src/lib/placements/list.ts: not changed, resolvable at :44-46 marks a non-scenario key resolvable; the preview refusal of 3.8 gives such offers a visible state
src/lib/placements/over-cap.ts: not changed, the partition at :12-16 groups by placement_key and pairs only scenario_card; four non-scenario keys need no change
src/app/api/admin/placements/types.ts: not changed, its placement_key schema comes from placements-contract.json at :15, so the enum edit reaches it with no code edit
src/app/api/admin/placements/offers/route.ts: not changed, it validates against the contract and inserts through the offers FK; new keys are accepted once 350 is applied (section 7 item 4)
src/app/(maxbld)/admin/placements/PlacementsPageClient.tsx: not changed, it renders the admin_placements form whose select options come from the contract enum and the content file
src/app/admin/placements-preview/page.tsx: not changed, its ReportRenderError branch at :33-35 already shows the refusal line that preview.ts now raises for an undrawn slot
src/app/admin/report-preview/goldens.ts: not changed, it lists report golden states at :15-16 by name; the restamped goldens keep their names and states
scripts/analysis/report-schema.mjs: not changed, RS-1 at :258 accepts the new ad_slot members because they are contract slots, and RS-8 at :418-438 passes the new placements
scripts/surfaces/report-checks.mjs: not changed, FP_FILES at :24-30 already lists ad-contract.json, report-presentation.json and report-v2.decl.json, so the goldens restamp with no edit
scripts/surfaces/report-page-capture.ts: not changed, it nulls declared ad fields at :192 and rewrites the page goldens and landing sample as its own writer; its code does not move
scripts/surfaces/emit-mobile-surfaces.mjs: not changed, it reads only states.lifecycle of report-presentation.json at :123; the check is run in step 5 and expected clean
scripts/violations/generate-surface-registry.mjs: not changed, it is the writer run in section 4 step 6 and in C3; its code and flags at :1594-1633 are used as they are
scripts/analysis/src-sql-ledger.mjs: not changed, it is the writer run in step 8; the tracked.ts entry gains the new column by its own parse
scripts/surfaces/parcel_admin/F04/surfaces/admin_placements.descriptor.json: not changed, its placement_key select at :349-352 takes options from the contract enum, so only its goldens restamp
scripts/surfaces/parcel_admin/F04/contracts/contract_admin_offer_upsert.descriptor.json: not changed, it names placement_key as a field with no enum literal, so the vocabulary needs no edit here
scripts/surfaces/parcel_admin/F04/contracts/contract_admin_placements_list.descriptor.json: not changed, it lists offers with placement_key as a field and holds no enum of slot ids
scripts/surfaces/parcel_admin/F04/surfaces/admin_advertiser_entry.descriptor.json: not changed, the advertiser form has no placement_key field or slot list; grep finds no slot id in it
scripts/surfaces/parcel_admin/F04/surfaces/advertiser_self_metrics.descriptor.json: not changed, it names placement_key and max_slots as prose only, with no enum of slot ids to extend
scripts/surfaces/parcel_admin/F04/surfaces/admin_advertiser_accounts.descriptor.json: not changed, it mentions placements in prose only and carries no slot enum or slot count
scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_add.descriptor.json: not changed, its table line at :105 names the insert columns user_id and parcel_id, which the add SQL keeps
scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_remove.descriptor.json: not changed, its table line at :90 names the delete key columns, which the remove SQL keeps
scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.descriptor.json: not changed, the Tracked Lots surface at :21 names the list contract and draws no concept on this card
scripts/surfaces/parcel_product/F06/surfaces/web_account.descriptor.json: not changed, it reads the tracked count at :23 and :136; the count contract and SQL do not move
scripts/surfaces/estate_other/F93/jobs/job_offboarding_sweep_30day.descriptor.json: not changed, the sweep deletes auth.users rows and the cascade at :148 removes whole user_tracked_lots rows, new column included
scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json: not changed, its offers and detail_footer declaration is the old slot; the new slots are declared_on null
scripts/surfaces/parcel_product/F04/surfaces/overlay_sponsor_slot.descriptor.json: not changed, the overlay sponsor slot is a different surface with no placement enum from the ad contract
scripts/surfaces/_schema/census/jobs.json: not changed, the offboarding job row at :1058 names user_tracked_lots by table only, with no column list to extend
scripts/surfaces/_schema/census/mobile-product.json: not changed, the Tracked Lots surface row at :9512 names the list contract by id only, with no column or field list
scripts/surfaces/_schema/census/web-product.json: not changed, the web account rows at :7506 and :7636 read the tracked count only, which this card leaves alone
scripts/surfaces/_schema/report-tree.schema.json: not changed, $defs.slot stays closed with no targeting or identity property; the new keys live in the ad contract, not the slot object
scripts/surfaces/_schema/surface.schema.json: not changed, census rows keep the same shape; only values inside existing arrays change, which the schema already allows
scripts/surfaces/_schema/binding-sources.json: not changed, the ad_slot source kind already exists; the four new members are contract slots, no new source kind is needed
scripts/surfaces/_schema/report-v2.decl.schema.json: not changed, the four new decl fields use the existing field shape (path, name, label, type, status, source, render, note)
scripts/surfaces/_schema/report-v2-seed/schema-v2-proposal.json: not changed, the reviewed proposal is a seed input; the new fields are generated from the contract slots, not from the proposal
scripts/surfaces/_schema/report-v2.rulings.json: not changed, written by seed-report-v2.mjs --write but not from the ad contract; step 1 checks it byte-identical and restores and names any move
scripts/surfaces/_schema/report-v2-seed/catalogue-fields.json: not changed, written by the same seed run from the catalogue only; step 1 checks it byte-identical
docs/reference/maxbld-report-v2.schema.json: not changed, report-schema.mjs rewrites it but the slot fields do not appear in it (7b152d7e1 moved only the schema.md); step 2 checks it
docs/reference/maxbld-report-v2.types.ts: not changed, the same writer rewrites it and no ad slot field appears in it today; step 2 checks it with git diff
docs/reference/maxbld-report-v2.sample.json: not changed, the same writer rewrites it and no ad slot field appears in it today; step 2 checks it with git diff
src/lib/surfaces/generated/surface-descriptor.d.ts: not changed, emitted with the descriptors from surface.schema.json, which does not move; step 6 checks it byte-identical
src/lib/surfaces/generated/validate-descriptor.mjs: not changed, emitted from the unchanged surface schema in step 6; a move is restored and named for a grounder
mobile/src/generated/surfaces/: not changed, emit-mobile-surfaces writes these from lifecycle texts and converted mobile surfaces; none reads the ad placements or the admin content
mobile/__tests__/fixtures/surfaces/: not changed, these eight mobile goldens copy mobile surfaces only (account, map, opening, search, semi question, wall, tracked lots, house details)
src/lib/db/generated/0000_living_the_initiative.sql: not changed, written only by the introspect, which the lane never runs; C3 hand-follows schema.ts and relations.ts only
src/lib/db/generated/meta/: not changed, the introspect journal and snapshot are written only by npm run db:generate on the live database, which no lane runs
scripts/steps/_schema/consumer-registry.json: not changed, user_tracked_lots has no producer row and its reads are not registry rows; step 9 runs the check form to prove it
scripts/steps/_schema/schema-baseline.json: not changed, it records step descriptor schema fields from generate-schema-baseline.mjs, not database columns
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-51-1.json: not changed, a closed history record of MF-51; records are never edited after their commit
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-51-2.json: not changed, a closed history record of MF-51; records are never edited after their commit
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-106-1.json: not changed, a closed history record of the favourite heart card; records are never edited
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-106-2.json: not changed, a closed history record of the favourite heart card; records are never edited
src/tests/surfaces/report-favourite.logic.test.ts: not changed, its body cases at :118-127 parse without concept and keep two keys, and :71 still finds no column name in ReportBinding.tsx
src/tests/src-sql-ledger.logic.test.ts: not changed, the uncatalogued pin at :377-383 holds because the witness catalog is not recaptured and user_tracked_lots stays uncatalogued
src/tests/surfaces/web-account.logic.test.ts: not changed, its :78 case reads the tracked count, and the count SQL and route do not move
src/tests/db/parcel-report-records.db.test.ts: not changed, its line 1 mention of user_tracked_lots is a comment; it tests the record table only
supabase/tests/rls_class_b.test.sql: not changed, its RLS and policy-count checks at :42-47, :83-85, :105-107 hold no column list; a new column keeps RLS on and zero policies
src/tests/customer-report-read.logic.test.ts: not changed, its pick-logic cases at :776 and :979 read the favourite option rule, which this card keeps
src/tests/report-lot-size-rule.logic.test.ts: not changed, its :35 case reads the favourite pick through the stored record; the concept never enters the row's option pick
src/tests/backlog/rule-lists-table.logic.test.ts: not changed, :77 and :138 read the census routes; no route is added and api/parcels/tracked keeps its one census entry
mobile/__tests__/trackedPage.behaviour.test.tsx: not changed, its list fixtures parse with the optional concept absent and the page draws no concept
mobile/__tests__/trackedScreen.mount.behaviour.test.tsx: not changed, it mounts Tracked Lots on fixture lists that omit the optional concept key, which the strict schema allows
mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx: not changed, it checks legacy keys stay hidden; concept is neither legacy nor drawn on the row
mobile/__tests__/reportChecked.behaviour.test.tsx: not changed, its module mock at :35 lists useTrackedLots, useTrackedLotWrites and useHeart; the new useConceptHeart export is unused there
mobile/__tests__/reportPage.behaviour.test.tsx: not changed, it drives useHeart and the option heart, whose signature and HeartState are unchanged
mobile/__tests__/reportScreen.mount.behaviour.test.tsx: not changed, its hook mock keeps the three exports the report screen calls; nothing calls the new hook yet
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx: not changed, its module mock at :29 lists the three used exports; the added export is not read
mobile/__tests__/accountPage.behaviour.test.tsx: not changed, it spreads the real module at :28 and reads the list length only; the optional key changes no count
mobile/__tests__/semiQuestionPage.behaviour.test.tsx: not changed, it mocks useHeart for the report path; the option heart contract is unchanged
mobile/__tests__/fixtures/tracked.situations.json: not changed, its lots omit the optional concept key, which both strict schemas accept
src/tests/report-pictures.property.test.ts: not changed, its properties drive the selection through readOptionPictureSet, whose behaviour the extraction keeps
src/tests/migration-341-media-assets-picture-role.infra.test.ts: not changed, it reads migration 341 text at :16 only; 341 is not edited
src/tests/parcels-lookup-page.logic.test.ts: not changed, it exercises the lookup flow and its picture set, which the chooseConcepts extraction keeps the same
src/tests/db/admin-placements.db.test.ts: not changed, arm (d) at :138-147 and the count at :172 read CONTRACT.slots at run time; green after 350 in the rehearsal, a dev run needs the GO
src/tests/placements-contract.logic.test.ts: not changed, joins clean at :39 and its plants at :49-50 read the real files at run time; the four ids join both ways
src/tests/report-schema.logic.test.ts: not changed, its plant at :195 and the seed --check case at :268-275 pass once the presentation is regenerated, never hand-edited
src/tests/surfaces/ad-slot.golden.test.ts: not changed, the response fixtures carry no new field, so :44 four slots, :54 the two slot names and :70 count 2 hold
src/tests/surfaces/report-honest.logic.test.ts: not changed, :30 still counts 72 goldens (18 states times 4 targets) and :107-108 plant only scenario_fields
src/tests/surfaces/report-binding.logic.test.ts: not changed, the closed source set at :57-60 already holds ad_slot, and RS-1 cases at :136-147 use their own members
src/tests/surfaces/report-golden-parity.logic.test.ts: not changed, :21 and :45 check four targets per golden; restamped goldens keep all four targets
src/tests/surfaces/binding-standard.logic.test.ts: not changed, :34, :41 and :77 use the test's own fixture enum, not the contract file
src/tests/surfaces/screen-checks.logic.test.ts: not changed, its SV-DESC cases use a temporary copy of admin_placements.descriptor.json, which this card does not edit
src/tests/surfaces/screen-fixture.ts: not changed, it copies the real admin_placements descriptor into temporary goldens at :21-71; that descriptor is unchanged
src/tests/report-preview.ui.test.tsx: not changed, :23 renders report goldens by state; restamped fingerprints do not change any rendered tree
src/tests/placements-over-cap.logic.test.ts: not changed, :20-35 self-check the partition SQL, which groups by any placement key and is not edited
src/tests/admin-placements.infra.test.ts: not changed, :68-69 and :188-190 test route rules on existing keys; the new keys take targeting [] like renovation_section
src/tests/placements-serving-tripwire.logic.test.ts: not changed, :4-6 and :26-30 allow three non-test offers readers; this card adds no offers reader and walks no migration
src/tests/surfaces/surface-goldens.ts: not changed, buildGoldens at :106 is the writer run in step 7; its code does not move
src/tests/surfaces/admin-media.golden.test.ts: not changed, T7 compares committed goldens with buildGoldens output and the golden count stays; the rewritten admin goldens make it green
src/tests/surfaces/report-page.logic.test.ts: not changed, :2256-2269 and :2330 bind ad_reno to renovation_section, which keeps its field; the page table is not touched
scripts/hooks/validate-migrations.sh: not changed, it checks UP and DOWN blocks and runs the node validator; both new files carry the blocks and no large-table index
scripts/validate-migration.js: not changed, its CONCURRENTLY rule at :245-257 covers large tables only and the new files add no index at all
scripts/hooks/check-migration-down-comments.sh: not changed, it refuses an uncommented DOWN line; both DOWN blocks are comment-only, checked by T3
src/tests/migration-hooks.behaviour.test.ts: not changed, :79-106 lock the hook behaviour on synthetic files, not on any real migration
src/tests/migration-342-parcel-owner-inputs.infra.test.ts: not changed, it reads migration 342 text at :16 only, which no edit touches
src/tests/migration-344-precommit-budget.infra.test.ts: not changed, it reads migration 344 text at :14 only, which no edit touches
src/tests/mcbylaws-id-ledger.logic.test.ts: not changed, :123-124 test the id arm on synthetic migrations; the real 349 and 350 carry their claims in ~/Buildo-scratch/ids
src/tests/schema-authority.logic.test.ts: not changed, :28 requires supabase/migrations to stay empty; both files go in migrations/
docs/specs/00-architecture/114_rls_policy_catalog.md: not changed, :52-53 keep user_tracked_lots Class B and placements Class E; a column and four rows change no class
scripts/analysis/rule-lists.mjs: not changed, databaseErrors at :177-203 reads this plan's Database line and idsClaimed reads its Ids line; no code moves
scripts/analysis/plan-readers.mjs: not changed, it reads this section in the form of :286-295; the tool is run by the orchestrator (C2) and not edited
docs/specs/00-architecture/137_mcqueue.md: not changed, Rule 9 at :122 and the rehearsal rule at :214 are followed in section 7; no spec text moves
scripts/hooks/check-lane-close.mjs: not changed, the REHEARSAL.pass read at :1716-1724 and coverageOf at :183-191 are used as written
docs/specs/00-architecture/08_agents.md: not changed, MCINC-7 at :534 is the test-stack procedure the orchestrator follows; no text moves
docs/specs/02-web-admin/mcadopt-standard.md: not changed, this card applies it whole (section 13); card 1 owns the dated note on its line A1
scripts/analysis/mcbylaws/cite-arms.mjs: not changed, arm C at :7-13 reads prereg-MF-157-1 at each frontend commit's parent; C0 lands it first
scripts/analysis/mcbylaws/panel.mjs: not changed, arm P at :12-16 reads docs/reports/panels/MF-157.json in each frontend commit's tree; C0 lands it
scripts/analysis/mcbylaws/cite-parse.mjs: not changed, the McFrontend-Task trailer regex at :30 and isRuled are used as written for MF-157 and the four RULED rows
scripts/analysis/mcbylaws/paths.mjs: not changed, isFrontend classifies scripts/surfaces/** and src/tests/surfaces/** as frontend, which section 6 follows
mcbylaws/protected-paths.json: not changed, the frontend list at :20-31 and the protected list at :55 and :69 are read by the gates; the operator answers the push ask
scripts/surfaces/_schema/report-page.json: not changed, the page table is task-560's; no ad section is added or rebound on this card
src/lib/report-projection/project.ts: not changed, projectStoredPage at :639 and :896 builds the picture facts the served check reads; option hiding is task-560's
src/tests/surfaces/handbook-rule-map.logic.test.ts: not changed, no register row or note is added, so no handbook Status line moves
docs/specs/00-architecture/00_system_map.md: not changed, generate-system-map.mjs reads docs/specs only and no spec file moves
docs/specs/02-web-admin/135_mcfrontend_decisions_register.md: not changed, four RULED rows are cited by the prereg (:44, :45, :76, :85) and no row or note is added
docs/specs/02-web-admin/126_maxbld_surface_standard.md: not changed, the 11a.10 note quoting RR-1287 is task-560's; this card edits no spec text
docs/specs/02-web-admin/136_mcfrontend_handbook.md: not changed, the handbook regenerates only from register rows, and none moves on this card
docs/reference/logic-variables-registry.md: not changed, no logic variable is added or read differently by this card
docs/reports/witness/_catalog.json: not changed, it has no user_tracked_lots entry and is captured from a live database by capture-witness, not by a card step
mobile/app/(app)/parcel-tool/[parcelId].tsx: not changed, it imports useHeart, useTrackedLots and useTrackedLotWrites at :29 and calls useHeart at :75; useHeart is unchanged and favourite gains only an optional third argument
mobile/app/(app)/parcel-tool/account.tsx: not changed, it imports logTrackedReadFailure and useTrackedLots at :22 and reads the list length and count, which an optional concept key on each lot does not change
mobile/app/(app)/parcel-tool/tracked.tsx: not changed, it imports useTrackedLots and useTrackedLotWrites at :16 for the list and remove; it never calls favourite and draws no concept on this card
scripts/analysis/bylaw/code-link.mjs: not changed, createContext at :151 reads schema.ts columns for by-law code_refs; no ref names user_tracked_lots, and the findings input sha (bylaw-code-findings.md:20, 0d919f4e) is already stale at head (b25e44f4); the 341 follow b8ccecc2a did not regenerate it either
scripts/surfaces/house-details-golden-capture.ts: not changed, :26 reads props/page_house_details_open.mobile.json; props goldens carry no fingerprint, and the page capture rewrites them byte-identical (section 4 step 4)
src/components/report/ReportView.tsx: not changed, :10-13 import report-presentation.json for the states.view labels only; the four new ad_placements entries are not read here
src/components/surfaces/web/StaticBinding.tsx: not changed, :86 and :126 read the states.checked citywide keys of the presentation; the seed rewrite moves only ad_placements
src/lib/parcels/lot-size-entry.ts: not changed, :23 and :27 read the presentation's page texts only; the seed rewrite moves ad_placements and leaves page byte-identical
src/lib/placements/surfaces.ts: not changed, at :6 and :13 it passes the regenerated admin_offers descriptor to the offers list as data; the column enum gains four ids whose labels the content file gains in the same commit (3.7)
src/lib/report-projection/read-stored.ts: not changed, :29 imports only the PictureFacts type, which pictures.ts keeps as is; pickConcepts and servedConceptIds are added beside it
src/lib/surfaces/maxbld-landing.ts: not changed, it reads sample.address (:74) and sample.rendered_tree (:136); the page capture restamps only the sample's fingerprint, and the tree stays the same because the fixtures carry no new field
mobile/__tests__/trackedLots.test.ts: not changed, :9 imports trackedKind, trackedLotRoute, withoutLot and the types, not withFavourite; the exact toEqual at :35-38 builds lots with no concept, which the optional field allows
mobile/__tests__/reportScreens.golden.test.ts: not changed, at :888 it reads view and house of props/page_house_details_open.mobile.json; props carry no fingerprint and are rewritten byte-identical
mobile/__tests__/useParcelLookup.test.ts: not changed, at :177 it parses the view of props/page_v21.mobile.json, a props golden with no fingerprint that the page capture rewrites byte-identical
src/tests/mctest/sweep.logic.test.ts: not changed, at :35 it reads the view of props/page_v21.mobile.json, rewritten byte-identical by the page capture (props have no fingerprint)
src/tests/admin-report-preview-live.logic.test.ts: not changed, PAGE_TEXT at :328 reads report-presentation.json .page, and the seed rewrite moves only ad_placements; the golden-25 rows read at :52 are not touched
src/tests/backlog/backlog-fold.logic.test.ts: not changed, :85 names the decl and landing sample paths as constants for synthetic fold cases built in the test; no real file content is compared
src/tests/backlog/check-lane-close.logic.test.ts: not changed, :2641 names props/ready.mobile.json as a path inside a synthetic light-card Files line; that file's content is never read
src/tests/backlog/check-task-files.logic.test.ts: not changed, :185-188 name the presentation and decl paths as constants for a synthetic marked-card case; their contents are not compared
src/tests/bylaw-code-link.logic.test.ts: not changed, :70 writes its own SCHEMA_TS fixture into a temp root; the real schema.ts column that C3 follows is never read here
src/tests/consumer-parcel-lookup.infra.test.ts: not changed, :139-143 compare the census row of contract_parcels_lookup with its descriptor; 3.9 edits only the tracked list and favourite contracts
src/tests/gate-consumer-registry.infra.test.ts: not changed, :382 checks the registry's generated_from string, which names the ledger file and not its entries; T8 at :223 reads link_massing goldens only
src/tests/gate-registries.infra.test.ts: not changed, :239 passes the assert-schema report path with synthetic defect rows to defectIdUniqueness; the real report text is not read there
src/tests/hooks-composition.infra.test.ts: not changed, :712 lists surface-conformance.logic.test.ts as an expected pin-test name; re-pinning a count inside that test changes no pin row
src/tests/non-null-assertion-comment.logic.test.ts: not changed, :44 counts one non-null assertion in mobile/src/lib/trackedLots.ts; the concept field and the withFavourite default add none, so the count holds (the lane writes no new ! there)
src/tests/parcel-cost-scenario.logic.test.ts: not changed, :381 collects decl fields whose source is parcels:parcel_cost_menu; the four new ad position fields have source ad_slot, so the set holds
src/tests/parcel-tool-meter.logic.test.ts: not changed, :241 reads guards, metering and deviations of contract_parcels_tracked.descriptor.json; 3.9 edits only its tables and field_whitelist, so T14 holds after the emit
src/tests/report-fields.infra.test.ts: not changed, :82-85 require TrackedLot to document no parcels column and no DERIVED word; the concept field's comment names user_tracked_lots.saved_concept_asset_id only
src/tests/report-page-expiry-floor.logic.test.ts: not changed, its pin row (pin-tests.mjs:63) refuses an expires_at before 2090 (:15); the page capture restamps only fingerprints and keeps every expires_at of the response fixtures
src/tests/report-roof-pair.logic.test.ts: not changed, TEXTS at :192 reads report-presentation.json .page; the regenerated presentation moves only ad_placements and no page text
src/tests/spec-notes-1b.logic.test.ts: not changed, :19-21 read the entitlement and lookup contracts and the census; 3.9 edits neither of those two contracts
src/tests/supabase-report-media-signer.security.test.ts: not changed, :34 requires pictures.ts to be the only src importer of the signer; pickConcepts and servedConceptIds stay in pictures.ts, and tracked.ts never names the signer
src/tests/surface-registry.infra.test.ts: not changed, :27 names the six census shards and the 127 pages; the pages are regenerated in section 4 step 6, so the byte-identical case at :113 is green
src/tests/surfaces/contract-binding.logic.test.ts: not changed, its pin row (pin-tests.mjs:53) runs it for any _schema change; the restamped goldens gain no contract ref, so every ref (:64 form) still resolves in the census
src/tests/surfaces/render-smoke.logic.test.ts: not changed, its pin row (pin-tests.mjs:58) runs it for any _schema change; the admin select gains four options whose labels the two content files gain in the same commit
src/tests/surfaces/engine-inputs-bind.logic.test.ts: not changed, :42 reads one status_text entry of report-presentation.json; the seed rewrite moves only ad_placements
src/tests/surfaces/mcfront-proof.infra.test.ts: not changed, :52-53 list the folders its gate copy needs; the copy takes the regenerated schema md and goldens as committed, and the card adds no folder it must read
src/tests/surfaces/report-checked.logic.test.ts: not changed, :364 scans report-presentation.json for "Build Possibilities"; the new placement texts ("Sponsored", "beneath the option, position N") hold no such name
src/tests/surfaces/report-footer-date.logic.test.ts: not changed, :78 reads page footer.data_as_of, a page text the seed rewrite leaves byte-identical
src/tests/surfaces/report-honest-k2.logic.test.ts: not changed, :16 loads the presentation for page texts and trust_label (:19, :29, :57), none of which the ad placements touch
src/tests/surfaces/report-mobile.logic.test.ts: not changed, :23 reads states.lifecycle only, which the seed rewrite leaves byte-identical
src/tests/surfaces/report-neighbourhood-source.logic.test.ts: not changed, :46 flattens decl fields to find one neighbourhood field by name; four added ad fields leave that field and its source alone
src/tests/surfaces/report-projects-part.logic.test.ts: not changed, :27 takes response_fixture of report-page/v21.web.json, which the page capture carries unchanged (only the fingerprint restamps)
src/tests/surfaces/report-shell-fields.logic.test.ts: not changed, :68 reads response_fixture of report-page/v21.web.json, carried unchanged by the page capture; only its fingerprint restamps
src/tests/surfaces/search-reports-left.logic.test.ts: not changed, :29, :107 and :145 read mobile_parcel_search goldens, the parcelSearch situations and the entitlement census row; this card edits none of them
src/tests/surfaces/user-input-provenance.logic.test.ts: not changed, :89 reads page entered.source, a page text the seed rewrite leaves byte-identical
src/tests/surfaces/web-landing.logic.test.ts: not changed, :54 loads the presentation for the states.checked citywide lines (:198), which the ad placements do not touch
src/tests/steps/: not changed, the step tests name their own step report as a path constant (assert_schema :53, link_wsib :72, massing :859 and the rest) and read sections, tables and markers plus their own fixtures; the row 1 migrations count restamp (328 to 330, the 28a261736 form) touches none of them
docs/reports/golden/: not changed, step goldens captured by capture-step-golden.js from pipeline runs; the step tests read them beside the report path (assert_schema :54, link_wsib :73) and gate-consumer-registry T8 reads link_massing/post (:223); the lane runs no step, and neither the report count nor the ledger reaches them
scripts/steps/_schema/fixtures/: not changed, the two compute stubs are read by step tests (assert_schema :57 and :911, load_ravines :89, link_massing :96, link_wsib :79, link_parcel_addresses :98); the report restamp reaches no stub
src/tests/fixtures/cost/: not changed, the golden-25 area rows and cost key are read at parcel-cost-scenario :25-26 as engine inputs; they hold no decl field and no ad slot
src/tests/fixtures/layer3/: not changed, the golden-25 inputs, expected rows and manifest are read at admin-report-preview-live :52 to build stored rows; no presentation text or ad slot is in them
mobile/__tests__/fixtures/account.situations.json: not changed, rule-lists-table :590 names it as a tracked path judged by the exempt list; neither this file nor the exempt patterns move
mobile/__tests__/fixtures/parcelSearch.situations.json: not changed, rule-lists-table :165 uses it as a not-exempt path and search-reports-left :107 reads its reports_left entitlement; neither moves
mobile/__tests__/fixtures/wall.situations.json: not changed, rule-lists-table :595 names it in a path list of an earlier round fix; the file and the rule-lists patterns are not edited
src/tests/fixtures/surfaces/admin_lot_size_revert/: not changed, its fingerprint covers only its descriptor, content and lot-size-entry-contract.json (screen-checks.mjs:232-236), none edited; mcfront-proof :53 and rule-lists-table :265 copy it as is
src/tests/fixtures/surfaces/admin_media/: not changed, its fingerprint covers only its own descriptor and content file (screen-checks.mjs:232-236); contract-binding :64 reads its media list refs, which do not move
src/tests/fixtures/surfaces/admin_media_delete/: not changed, its fingerprint covers its descriptor, content and media-contract.json (screen-checks.mjs:232-236), none edited by this card
src/tests/fixtures/surfaces/admin_media_upload/: not changed, its fingerprint covers its descriptor, content and media-contract.json (screen-checks.mjs:232-236), none edited by this card
src/tests/fixtures/surfaces/mobile_parcel_account/: not changed, its fingerprint covers mobile_parcel_account descriptor and content only (degraded.mobile.json:346-350); contract_parcels_tracked appears as a binding path, not a hashed file
src/tests/fixtures/surfaces/mobile_parcel_disambiguation_map/: not changed, its fingerprint covers only its own descriptor and content (screen-checks.mjs:232-236); the map surface reads no tracked or ad data
src/tests/fixtures/surfaces/mobile_parcel_opening/: not changed, its fingerprint covers only its own descriptor and content (screen-checks.mjs:232-236); neither file is edited by this card
src/tests/fixtures/surfaces/mobile_parcel_search/: not changed, its fingerprint covers only its own descriptor and content; search-reports-left :29 reads it for the entitlement line, which does not move
src/tests/fixtures/surfaces/mobile_parcel_semi_question/: not changed, its fingerprint covers only its own descriptor and content (screen-checks.mjs:232-236); neither file is edited
src/tests/fixtures/surfaces/mobile_parcel_wall/: not changed, its fingerprint covers only its own descriptor and content (screen-checks.mjs:232-236); rule-lists-table :592-595 name its paths only
src/tests/fixtures/surfaces/mobile_tracked_lots/: not changed, its fingerprint covers mobile_tracked_lots descriptor and content only (lots.mobile.json:1004-1008), both unchanged; the row draws no concept and the contract paths are binding names
src/tests/fixtures/surfaces/report_house_details_entry/: not changed, its fingerprint covers its descriptor, content and house-details-entry-contract.json (screen-checks.mjs:232-236), none edited
src/tests/fixtures/surfaces/report_lot_size_entry/: not changed, its fingerprint covers its descriptor, content and lot-size-entry-contract.json (screen-checks.mjs:232-236), none edited
src/tests/fixtures/surfaces/report_lot_size_entry_area/: not changed, its fingerprint covers its descriptor, content and lot-size-entry-contract.json (screen-checks.mjs:232-236), none edited
src/tests/fixtures/surfaces/web_account/: not changed, its fingerprint covers web_account descriptor and content only; the tracked count it shows and its descriptor do not move
src/tests/fixtures/surfaces/web_account_delete/: not changed, its fingerprint covers only its own descriptor and content (screen-checks.mjs:232-236); neither file is edited
src/tests/fixtures/surfaces/web_checkout_cancel/: not changed, its fingerprint covers only its own descriptor and content (screen-checks.mjs:232-236); neither file is edited
src/tests/fixtures/surfaces/web_checkout_success/: not changed, its fingerprint covers only its own descriptor and content (screen-checks.mjs:232-236); neither file is edited
src/tests/fixtures/surfaces/web_help/: not changed, its fingerprint covers only its own descriptor and content (screen-checks.mjs:232-236); neither file is edited
src/tests/fixtures/surfaces/web_landing/: not changed, its fingerprint covers web_landing descriptor and content only; web_landing.sample.json is not a hashed input, so the sample restamp leaves these two goldens alone
src/tests/fixtures/surfaces/web_maxbld_error/: not changed, its fingerprint covers only its own descriptor and content (screen-checks.mjs:232-236); neither file is edited
src/tests/fixtures/surfaces/web_plans/: not changed, its fingerprint covers only its own descriptor and content (screen-checks.mjs:232-236); neither file is edited
src/tests/fixtures/surfaces/web_privacy/: not changed, its fingerprint covers only its own descriptor and content (screen-checks.mjs:232-236); neither file is edited
src/tests/fixtures/surfaces/web_terms/: not changed, its fingerprint covers only its own descriptor and content (screen-checks.mjs:232-236); neither file is edited

10. SEAT QUESTIONS (section 3 of the standard, pasted unchanged into the seat prompts; the orchestrator gives the approved mock's path and sha256, its signed field table, the whole McAdopt plan with every later card, and this card)
Integration seat: as the standard writes it; asked for every file and test that reads user_tracked_lots, the PATCH and list schemas, the ad contract, the placements entries, placements-contract.json, the placements table and the admin content keys.
Reality-check seat: as the standard writes it. Expected answer: the card shows no field; its instruments may read, read only, whether media_assets holds concept rows (role 'concept') for real lots, so that the saved-concept check has something to accept.

11. SIZE BY GROUP (B5; bytes of review diff, A1-SIZE.txt groups; registered expected 220,000, stop 250,000, RR-1238 and RR-1270 item 1; no split)
- Migrations 349, 350: 4,000 expected / 6,000 high.
- Server and phone code (tracked.ts, route.ts, types.ts, pictures.ts extraction, preview.ts, hook, lib): 14,000 / 20,000.
- Contract, seed, placements-contract, two admin content files: 7,000 / 12,000.
- Tests (T1 to T9, P1 to P7): 32,000 / 48,000.
- Step reports, 29 files, row 1 only: 24,000 / 24,000 (63,000 if row 52 moves).
- F17 and F04 descriptors: 11,000 / 18,000.
- Census shards (contracts.json, admin-new.json): 11,000 / 18,000.
- src-sql-ledger.json: 1,000 / 1,500.
- schema.ts and relations.ts: 2,000 / 4,000.
- Reference docs (schema.md only): 4,000 / 9,000.
- Presentation and decl: 6,000 / 9,000.
- mobile/src/generated: 0 / 1,500 (no move expected).
- web_landing.sample.json restamp (added by this plan): 1,500 / 2,500.
- Floor (prereg, panel, red evidence): 25,000 / 52,000.
- Exempt and not counted: the report, page and admin goldens, the 127 pages, lane and review records, the card file.
Expected total about 142,500, call it 145,000; high about 225,500; stop 250,000 (under). What would reach the stop: row 52 moving (another card's hook change in range, +39,000, about 264,500) or census and descriptor prose rewritten beyond 3.9. The lane edits only the named arrays and the favourite contract's inputs and prose and never renumbers stale evidence cites. Over the stop at --review-diff: a grounder rules (E2), the lane goes on, not asked of the operator.

12. FIXED ACCEPTANCE LINES M1 TO M7 FOR THIS CARD
M1: met; trap 15 answered in the Known traps block and every part of the standard has a result line (section 13).
M2: not applicable; the card draws nothing; the four declared fields are absent from every response, so buildTree emits no slot (core.ts:255-266), and the goldens only restamp.
M3: report-schema.mjs --check and seed-report-v2.mjs --check green at the first edit and at close (section 4 steps 1 and 2); strict RS-13 does not apply, because ADOPT.GEN-1 (task-560) has not landed and waits on this card.
M4: not applicable; the card shows no field; the new slot fields are generated from the ad contract (seed-report-v2.mjs:533-537), and the admin labels are content keys.
M5: the lane reports lines added and removed in mobile/src (useTrackedLots.ts, trackedLots.ts), src/lib (tracked.ts, pictures.ts, preview.ts, schema.ts, relations.ts) and src/components (none) from git numstat at close; reused: the lot heart's row, setFavourite, the PATCH and gate(), readOrComputeLot, the concept selection of chooseConcepts, useTrackedLotWrites and the useHeart form; deleted: nothing.
M6: both seat answers recorded as finding lines and ruled by the grounder before any fold (C3, C4).
M7: the diff holds migrations, contract data, code, tests and generated outputs; no mock page file, mock-only text or trial data; the four kind ids are schema data that equal the mock's data-kind values, and no mock label (v33.ad.*) enters.

13. THE STANDARD, PART BY PART (result lines)
Banner and Standard line: the Description carries the line alone; result: present at head.
Section 1, the mock is the standard: the saved-concept rule and the kinds are read from the mock (section 1 Mock lines); no mock file enters; result: applied.
Section 2 rule 1 (switch proof once COMPARE folds): not applicable, nothing drawn (M2).
Rule 2 (130% and 200% text): not applicable, no text drawn.
Rule 3 (one element set in the existing schema and generator): applied; positions are added through the existing ad contract and seed generator, no second structure.
Rule 4 (existing components and patterns; say deleted and reused): applied (M5; 3.3, 3.5).
Rule 5 (server formats, closed sources): applied; the server checks the concept; the phone does no maths; slot fields bind ad_slot.
Rule 6 (Not yet evaluated, disclosures): applied; each new placement carries the FAIL, blocking Sponsored disclosure; no value is shown.
Rule 7 (accepted list, o6 hidden): not applicable, no option is shown or hidden here.
Rule 8 (concepts at best fit, no City trial plan): not applicable, nothing drawn; no trial data enters.
Rule 9 (engine fit and bubble lines): not applicable, no engine work.
Rule 10 (route, data tunables, visible failures): applied; on and kind are data; every failure has a state (failure-path block, 3.8).
Rule 11 (nothing cut, no split): applied (section 11).
Rule 12 (ruling lands as a register row or dated note): applied in the scope ruling's form; the RR-1287 notes are task-560's (section 8); this card records its choices as a dated note on its own card.
Section 3, seat questions: applied (section 10).
Section 4, checklist A to F: applied (section 14).
Section 5, M1 to M7: applied (section 12).

14. CHECKLIST A TO F (item: met by; result)
A1: A1-SIZE.txt, section 11; result: PART 1 (registration): sized at registration before any plan, expected 220,000, stop 250,000 (R 70k, D 0, G 85k, F 44k); commit 21d7ff731; RR-1238, RR-1270 item 1. PART 2 DONE 2026-12-22 (done after A2, which it needs; before any planner): file by file from git precedents, saved as A1-SIZE.txt. Expected about 145,000; defensible high about 224,000; registered stop 250,000 stands (UNDER THE STOP). One case goes over: if the step reports' budget row also moves (not caused by this card), add about 39,000; the plan checks that at B10. The registered expected (220,000) was high: the step reports move one row (24,064 measured on 28a261736), not 72,000.
A2: A2-READERS.txt, section 9; result: A2 DONE 2026-12-22: reader search back, saved as A2-READERS.txt in this folder (7 sections, path:line). Tests it found that a sixth column or new placement keys break: user-tracked-lots.db.test.ts:69-85, parcels-tracked.infra.test.ts:424 and :542-566, mobile useTrackedLots.test.ts:55-72, admin-placements-seed.logic.test.ts:22 (reads migration 302 only), admin-placements.db.test.ts:138-147 and :172. Files shared with task-560 named (section 7). Left unverified by the search: 10 items, listed at its end; each goes to the planner as a point to settle.
A3: section 0; result: A3 DONE 2026-12-22: MF-157 and round-298 held for this card in the ledger (owner files); no queue row uses MF-157 at board head bddcb8257. Migration ids claimed now by mkdir: mig-349 (saved concept column) and mig-350 (placement rows); the highest migration file on the board is 348, and 345 and 346 are held by task-546 and task-543. FE ids: none known; any found by the planner is claimed before the plan is written to the card.
A4: A4-SCOPE-RULING.txt, followed in sections 3, 6, 7, 8; result: A4 DONE 2026-12-22: a separate scope grounder ruled 9 points, saved as A4-SCOPE-RULING.txt; it found no choice that is truly the operator's. Rulings the planner follows, each with its undo in the file: saved concept stored as the picture's asset id with SET NULL; the existing PATCH extended by one optional key, one write saves option and concept; two migration files, one database job (MF157-349); four per-user ad position keys (ad_position_1 to 4), this card owns the closed kinds list and task-560 owns their words; the lane never touches a database, the rehearsal is the orchestrator's, the dev apply is the operator's typed GO and is not needed to fold; no spec note on this card. Owed by the orchestrator from it: a dated note on task-560 that the kinds list is declared by task-569 (before task-560's fold check). To tell the operator: the on/off switch is data, not an admin control (RR-1286 item 5); position 1 is a new per-user slot beside today's per-option slot (RR-1287). Planner departures, with cites: 3.4 (no signing in the check), 3.5 (useHeart unchanged, sibling hook), 3.6 (all four on false, the allowed one-word choice, by AC #11).
A5: none pending; result: A5 DONE 2026-12-22: not engaged. No Spec 137 section 7.6 text is changed by this card, and none is waiting to land (card zero's trap 15 landed and was pushed at b80c87129 before this plan is written).
B1: section 9; result ticked by the orchestrator at this step, recorded at close.
B2: section 4; result ticked by the lane in NEXT.md at this step.
B3: section 2 (plain paths, generated outputs, no system map needed: no new spec path; no queue file); result ticked by the orchestrator at this step.
B4: not applicable, no register row or id row is added; result: not applicable.
B5: section 11; result: expected about 145,000, high about 225,500, stop 250,000, no split.
B6: section 7; result: scheduled; rehearsal is the orchestrator's; the dev apply is the operator's typed GO.
B7: the tail (Known traps block and failure-path block); result ticked by the orchestrator at this step.
B8: whole plan; no queue line and no card file is cited as a source; result ticked by the orchestrator at this step.
B9: section 6 C0; result: the prereg rules are FE-22 (135:44, "RULED 2026-11-09, lock landed 7b152d7e1 (MF-20)"), FE-23 (135:45, "RULED 2026-11-09, lock landed 7b152d7e1 (MF-20)"), FE-54 (135:76, "RULED 2026-11-23 (RR-0413)"), FE-63 (135:85, "RULED 2026-12-01 (RR-0661 A1, RR-0662)"); no OWED row is cited (the "Not yet evaluated, never 0" row is OWED and is named here in words only, not in rules[]).
B10: sections 2, 6 C2, 7, 11; result: 29 step reports on the Files line and in the size; job constants in section 7.
C1 to C6: orchestrator (lens prompt measured, plan-readers then the dry run, seats as section 10, grounder rules every finding, one planner fold with length before and after, post step re-run after any edit); results ticked by the orchestrator at each step, recorded at close.
D1: queue row MF-157 naming migrations 349 and 350 before the final re-issue; result by the orchestrator.
D2: the owed card note on task-560 (NOTES) before the fold check; result by the orchestrator.
D3 to D5: orchestrator (fold check and re-issue, save, plan-prep commit; name scan; launch dry run, launch, one Agent call; one Task trailer per card); results by the orchestrator.
E1: the lane copies this checklist into NEXT.md and ticks it in order; the wide related run before C1; result by the lane.
E2: off-list write, size over the stop, a red outside the pin table, row 52 moving: a grounder rules, the lane goes on; result by the lane.
E3: station on the review tip before the output review; reviewer file committed before any fix; result by the lane.
E4: reviewer brief with the close rules in full and the fix commit's files from git; a re-issued record takes the next number; result by the orchestrator.
E5: close, fold dry run, fold by the tool, queue row BUILT, station on the board, push check, push line; result by the orchestrator.
E6: no board write after the push line until he has pushed; result by the orchestrator.
F1: counts from the files (string count, golden count, step report count measured by tools); nothing called done without its result line; unverified marked in section 15; result checked at close.

15. UNVERIFIED (each with the first step that settles it)
- Which mock version is the approved one (v33 is the newest in scratch); the orchestrator names it with its sha256 for the seats.
- That the infra harness can serve readOrComputeLot through a partial module mock without moving the existing list arms; first step of T1: write the mock and run the H and C describes before any source edit.
- The exact S-sbind count after the content edits (expected 742); measured by step 10 before P5 and P6 are written.
- That src-sql-ledger.mjs records the new column in both arrays without other moves; step 8 git diff shows only the tracked.ts entry.
- That no test compares census columns with schema.ts between C1 and C3; the wide related run before C1 and the station show it.
- That the pre-commit hooks accept C1 with migrations and no schema.ts move; precedent task-269 (335 in the work commit, schema in bd4cfbad8 after the apply).
- The test-stack introspect hunk for C3 (the FK name user_tracked_lots_saved_concept_asset_id_fkey and the relation pair); read from the rehearsal output.

Failure-path block:
null: applies, section 3.3 (an omitted or null concept writes null; a concept with a null favourite is refused 400; the list sends concept null under a null favourite) and 3.5 (the echo treats a missing concept as null)
link expired: not applicable, the card stores an asset id and never a signed link; the served check selects without signing, and the report re-signs on every open
request fails: applies, section 3.5 (writeFavourite throws on a non-200 or a wrong echo; the cache is written only after a 200; useConceptHeart sets failed) and 3.3 (a database failure is the sanitised 500)
row absent: applies, sections 3.3 and 3.4 (an untracked lot is 404; no current stored record is 404 with no write; a deleted concept is cleared by SET NULL; the 23503 race is a 400) and section 7 item 4 (offers on a new key before the GO)
user not entitled: applies, section 3.3 (gate() answers 401 and 403 before the body and every read, route.ts:40-48; the admin routes keep their admin check)
Reduce Motion: not applicable, no motion, animation or drawn change is added; the hook and the schemas carry data only
read error: applies, section 3.4 (a failed stored-record or concept read in the PATCH is the sanitised 500 with nothing written) and 3.8 (the preview of an undrawn slot shows the page's refusal line)

Database: adds no table, migration 349 adds one nullable column to the existing user_tracked_lots table and migration 350 inserts four rows into the existing placements table; neither creates a table, index or policy

Ids claimed: MF-157, migration 349, migration 350

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: applies, section 5 (P1 to P7 each move once, all in C1; C2 and C3 move no pin)
2: applies, sections 2 and 4 (every generated output with its generator, flags, order and check form)
3: applies, section 6 (messages name the rows in words, no M-n, LC-n, R-XX, INV-n, BOOT-1 or FE-n token)
4: applies, the plan heading and section 15 (cites re-read at 8642414b3; the orchestrator re-checks running lanes, task-559 included, at launch)
5: not applicable, no page-table key is added or removed; report-page.json and its fixtures' response data are not touched
6: not applicable, no new file falls under a chk3 component glob; the new files are migrations, two tests and records
7: applies, section 5 (the pin table, found by grep, and the not-moved list) and section 9
8: applies, section 3.6 (on is read from report-presentation.json ad_placements and holds false for all four from C1; no code reads it on this card) and 3.4 (the data switch MAXBLD_REPORT_DATA_LIVE, maxbld-web.ts:30, always true)
9: applies, section 4 steps 3, 4 and 7 (report goldens by report-capture.ts, page goldens and the landing sample by report-page-capture.ts, admin goldens by buildGoldens; each response fixture carried unchanged by its named writer)
10: applies, section 2 (the Files list is written once, in the Description)
11: applies, section 6 (the loop round record is written once, last, by the tool)
12: applies, section 3.7 (the admin select is the existing desktop-first form, breakpoints desktop_first_md, with four more options; no phone or tablet surface changes)
13: applies, section 3.7 (the admin labels name their source, the scope ruling point 6 and RR-1286 item 5) and 3.3 (refusal texts)
14: applies, section 8 (what task-560 and task-568 carry, and the not-built list)
15: applies, sections 12, 13 and 14 (the standard applied whole: the mock as the standard, both seat questions with their instruments, checklist A to F with result lines, M1 to M7)
<!-- SECTION:PLAN:END -->
