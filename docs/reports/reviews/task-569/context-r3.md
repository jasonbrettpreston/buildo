# Review context for task-569 (no plan id) written 2026-12-22 by backlog-brief.mjs (round 3)

## Task
task-569 McAdopt card: the saved 3D concept on the tracked lot row and the ad position vocabulary, one database job (ADOPT.STORED; RR-1268, RR-1286, RR-1287)
status: RUNNING · milestone: m-3 · assignee: @lane-mcadoptstored · labels: LANE-REPORT, McFrontend, McAdopt

## Description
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

Files: migrations/349_user_tracked_lots_saved_concept.sql, migrations/350_placements_ad_positions.sql, src/lib/parcels/tracked.ts, src/lib/report-projection/pictures.ts, src/lib/placements/preview.ts, src/app/api/parcels/tracked/route.ts, src/app/api/parcels/tracked/types.ts, mobile/src/hooks/useTrackedLots.ts, mobile/src/lib/trackedLots.ts, scripts/surfaces/_schema/ad-contract.json, scripts/surfaces/_schema/seed-report-v2.mjs, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/placements-contract.json, scripts/surfaces/parcel_admin/F04/surfaces/admin_placements.content.json, scripts/surfaces/parcel_admin/F04/surfaces/admin_offers.content.json, scripts/surfaces/parcel_admin/F04/surfaces/admin_offers.descriptor.json, scripts/surfaces/_schema/census/admin-new.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_favourite.descriptor.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, scripts/steps/_schema/src-sql-ledger.json, src/lib/db/generated/schema.ts, src/lib/db/generated/relations.ts, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, src/tests/fixtures/surfaces/report/, src/tests/fixtures/surfaces/admin_placements/, src/tests/fixtures/surfaces/admin_offers/, src/tests/fixtures/surfaces/admin_advertiser_entry/, src/tests/fixtures/report-page/, src/tests/parcels-tracked.infra.test.ts, src/tests/parcel-routes.security.test.ts, src/tests/db/user-tracked-lots.db.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/admin-placements-seed.logic.test.ts, src/tests/placements-preview.logic.test.ts, src/tests/migration-349-350-adopt-stored.infra.test.ts, src/tests/surfaces/ad-targeting-keys.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, mobile/__tests__/useTrackedLots.test.ts, mobile/__tests__/useConceptHeart.hook.test.tsx, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-157-1.json, docs/reports/panels/MF-157.json, docs/reports/red-evidence/MF-157/, docs/reports/2026-08-25-pilot1-assert-schema-assessment.md, docs/reports/2026-08-25-pilot2-load-ravines-assessment.md, docs/reports/2026-08-27-pilot3-link-massing-assessment.md, docs/reports/2026-08-28-pilot4-link-wsib-assessment.md, docs/reports/2026-08-29-pilot5-link-parcel-addresses-assessment.md, docs/reports/2026-08-29-pilot6-compute-centroids-assessment.md, docs/reports/2026-08-30-pilot7-link-parcels-assessment.md, docs/reports/2026-08-31-pilot8-refresh-snapshot-assessment.md, docs/reports/2026-09-04-pilot9-enrich-parcels-assessment.md, docs/reports/2026-09-11-batch1-i1-assert-global-coverage-assessment.md, docs/reports/2026-09-12-batch1-i2-assert-data-bounds-assessment.md, docs/reports/2026-09-14-batch1-i3-assert-engine-health-assessment.md, docs/reports/2026-09-16-batch2-i4-link-neighbourhoods-assessment.md, docs/reports/2026-09-16-batch2-i5-geocode-permits-assessment.md, docs/reports/2026-09-18-batch2-p1-1-assert-parcel-sanity-assessment.md, docs/reports/2026-09-18-batch2-p2-1-enrich-ravines-assessment.md, docs/reports/2026-09-20-batch2-p2-2-enrich-heritage-assessment.md, docs/reports/2026-09-21-batch2-p2-4-compute-parcel-cost-estimates-assessment.md, docs/reports/2026-09-23-batch2-p3-1-address-points-assessment.md, docs/reports/2026-09-24-batch2-p3-2-load-centreline-assessment.md, docs/reports/2026-09-24-batch2-p3-6-massing-assessment.md, docs/reports/2026-09-24-batch2-p3-7-parcels-assessment.md, docs/reports/2026-09-28-batch2-p3-8-neighbourhoods-assessment.md, docs/reports/2026-09-29-batch2-p3-5-load-wsib-assessment.md, docs/reports/2026-09-30-batch2-p3-10-enrich-centreline-assessment.md, docs/reports/2026-09-30-batch2-p3-4-load-heritage-assessment.md, docs/reports/2026-10-02-batch2-p3-3-load-zoning-assessment.md, docs/reports/2026-10-16-batch3-p1-2-load-bylaw-map-areas-assessment.md, docs/reports/2026-10-16-batch3-p1-3-link-parcel-abutments-assessment.md

## Acceptance criteria
- #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- #2 M2: not applicable; this card draws nothing. It stores a value and declares slot vocabulary.
- #3 M3: the schema check is green at the first step and at close, with seed-report-v2 --check green; strict RS-13 is stated as applying or not, by whether ADOPT.GEN-1 has landed.
- #4 M4: not applicable; the card shows no field. The new slot fields come from the ad contract.
- #5 M5: lines added and removed in the three named source trees are reported, with the lot heart's row, setFavourite and the PATCH named as reused.
- #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- #7 M7: the diff holds migrations, contract data and code only; no mock page file, mock-only text or trial data.
- #8 One nullable column on user_tracked_lots holds the saved concept; the migration only adds a column and keeps the row's REVOKE class.
- #9 The PATCH body schema, the response schema and the phone's echo check change together; the server refuses an asset that is not a concept picture of that lot's served options.
- #10 The list read returns the saved concept and the phone writes it through useTrackedLots.ts.
- #11 The contract slots and the placements entries (authored in seed-report-v2.mjs) gain the positions with max_slots 1, the Sponsored disclosure, on false and kind; a migration seeds them.
- #12 admin-placements-seed reads the new migration as well as 302; placements-contract and ad-targeting-keys pass.
- #13 One job applies both migrations: test-stack rehearsal first, the dev apply by the operator's typed GO; npm run db:generate after; the step reports are refreshed.
- #14 No serving and no sponsor data are added.
- #15 The checklist stages A to F are in the plan (RR-1242).

## Implementation Plan
PLAN-569-v3 · task-569 · ADOPT.STORED, McAdopt card 11 · lane mcadoptstored · board wf2/board: cites read at 8642414b3, reviewed at ff5341f84, board now 69647e005 (card files only since 8642414b3) · Standard: docs/specs/02-web-admin/mcadopt-standard.md, applied whole (section 13) · one fold of the plan grounder's rulings (docs/reports/reviews/task-569/GROUNDER-PLAN.md)

0. HEAD, IDS, PATH, ORDER
- Type build, milestone m-3, labels LANE-REPORT, McFrontend, McAdopt. Full plan stage (migrations and scripts/surfaces are not on the light allow list).
- Ids (A3): MF-157 and round-298 are in ~/Buildo-scratch/ids; mig-349 and mig-350 are claimed there; the highest migration file at head is 348 (328 files). FE ids: none. Round 298 goes only into the prereg file (the Ids line reads MF, FE, MB and migration ids only).
- The orchestrator writes the queue row MF-157 naming migrations 349 and 350 before the fold check (D1); this plan cites no queue line.
- Lane chain (RR-1291 reading): this card goes first in the report lane; task-560 and then task-561 follow. task-560 and task-568 wait on this card's FOLD, not on the dev apply. Fold order against the step-report writers: see C2.

1. RULINGS AND MOCK QUOTED (each sits under its ## RR-NNNN ( heading)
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
The approved mock is v32: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v32.html, sha256 c7bb82118f733c422bef7a1921844aa7f0c7780427289090407175c07d8b51b2. RR-1286 is the review of v32, with its settings accepted. v32 carries none of the four kinds. The four kind ids (land_surveyor, architect_designer, developer_contractor, real_estate_agent) and the position labels are data values from RR-1286 item 5 and A4 point 6. They match the unaccepted v33 field table and are not read from v32.
Readings used:
- One saved concept per lot, and a concept belongs to its option (v31-bm.js line 53: pressing another concept's heart moves it).
- RR-1259 "no users": the strict phone and server schemas change in lockstep.
- RR-1292: open choices are grounded, logged with their undo, and never waited on.

2. THE FILES LINE
The card tool writes the Files line once, in the Description. This plan refers to it and does not repeat it (trap 10). It holds no queue file and no card file.
Rule-list rows (rule-lists.json):
- migrations/** step-pipeline.
- src/lib/** and src/app/api/** api-lib (and storage).
- mobile/** mobile.
- docs/specs/03-mobile/** the mobile lists (:248).
- scripts/surfaces/** surfaces (frontend).
- scripts/steps/** step-pipeline.
- docs/reference/** reference-docs.
- docs/reports/*-assessment.md step-scorecards.
- docs/reports/generated/127-* generated-127 (also exempt).
- panels and prereg-MF-* panel-records.
- red-evidence loop-and-red-evidence-records.
- src/tests/** tests.
- The fixture folders are under the exempt globs (rule-lists.json:264).
Name scan: no Files path holds a guarded step's script name or the web test runner's name.
Generated outputs on the line, each with its writer:
- report-v2.decl.json and report-presentation.json: seed-report-v2.mjs.
- maxbld-report-v2-schema.md: report-schema.mjs.
- The two report-field inventory files: report-fields.mjs.
- The report goldens: report-capture.ts.
- The page goldens and web_landing.sample.json: report-page-capture.ts.
- The two F17 descriptors and admin_offers.descriptor.json: generate-surface-registry.mjs --emit-descriptors.
- The two 127 pages: generate-surface-registry.mjs.
- The admin goldens (admin_placements, admin_offers, admin_advertiser_entry): buildGoldens.
- src-sql-ledger.json: src-sql-ledger.mjs.
- schema.ts and relations.ts: hand-followed in C3.
- The 29 step reports: step-validate.mjs. They are the 29 paths of git show --stat 28a261736.
Hand-written spec text on the line: one dated note in Spec 99 (C1).

3. WHAT IS BUILT
3.1 Migration 349 (DDL only), migrations/349_user_tracked_lots_saved_concept.sql.
- Header: in the 335 form. It names MF-157, task-569, RR-1268 and RR-1286, and says one nullable column is added on the lot heart's row.
- ON DELETE SET NULL, a stated departure from migration 341. 341:7 says the concept link is ON DELETE RESTRICT, so that "nothing clears a link silently". This card's FK is ON DELETE SET NULL, because a user's heart must not block an admin delete (302:53 already lets an offer block one, with only a sanitised 500).
- Consequence: clearing writes no audit row and no log. This is accepted and not built (undo: count cleared hearts in the delete route in a later card).
- The list read and task-568's fallback accept a null or a stale id.
- The database does not tie a concept to its favourite (no CHECK), so that rule lives in server code only (3.3).
- Class B is unchanged (335:39 RLS on, 335:43 REVOKE ALL; adding a column grants nothing).
- No index (AC #8; the table is small). Logged.
- Header text: "WRITTEN, NOT APPLIED here: the orchestrator's DB job MF157-349 rehearses it on the test stack; the operator's typed GO applies it on dev"; also "Rollback: the commented DOWN and the job MF157-349 r-restore, which refuses a non-NULL column".
- UP: BEGIN; ALTER TABLE user_tracked_lots ADD COLUMN IF NOT EXISTS saved_concept_asset_id uuid NULL REFERENCES media_assets(asset_id) ON DELETE SET NULL; COMMIT.
- DOWN: comment-only (validate-migrations.sh:3, :92-93; check-migration-down-comments.sh), the commented DROP COLUMN IF EXISTS. A runbook line says dropping it loses every saved concept.
- Idempotent: IF NOT EXISTS skips the whole clause, FK included.
- No CREATE TABLE, no policy, no grant.
3.2 Migration 350 (DML only), migrations/350_placements_ad_positions.sql.
- Header: RR-1286 item 5, RR-1287; slot vocabulary only, no sponsor, nothing serves (placements-serving-tripwire.logic.test.ts:4-6); Class E unchanged (302:12); WRITTEN, NOT APPLIED; "Rollback: the commented DOWN and the job MF157-349 r-restore, which refuses a key an offer references".
- UP: BEGIN; INSERT INTO placements (placement_key, surface_archetype, max_slots, disclosure_required) VALUES ('ad_position_1', 'REPORT', 1, true), ('ad_position_2', 'REPORT', 1, true), ('ad_position_3', 'REPORT', 1, true), ('ad_position_4', 'REPORT', 1, true) ON CONFLICT (placement_key) DO NOTHING; COMMIT.
- The column list and tuple form are the regex of admin-placements-seed.logic.test.ts:37-39.
- DOWN: comment-only, the commented DELETE of the four keys. It refuses while an offer references a key (302:53).
3.3 Server write and read (types.ts, route.ts, tracked.ts). Reused, not replaced: the row (335:25), setFavourite (tracked.ts:279-284), the PATCH (route.ts:138-157), gate() (route.ts:39-56).
(a) types.ts:
- TrackedFavouriteBodySchema (:23-25) gains concept: z.string().uuid().nullable().optional(). An omitted concept reads as null.
- TrackedFavouriteResponseSchema (:27) gains concept: z.string().uuid().nullable(), always sent.
- TrackedLotSchema (:36-50) gains concept: z.string().uuid().nullable().optional() and one refine: concept is null when favourite is null.
- A dated header line (2026-12-22, task-569, MF-157). favouriteBodyFromForm (:59) is unchanged; the web form never sends concept.
(b) tracked.ts:
- TRACKED_LIST_SQL (:82) selects t.saved_concept_asset_id; ListRow (:113-122) gains it; TrackedLot (:76-77) gains concept: string | null.
- The push at :234 sends concept = favourite === null ? null : r.saved_concept_asset_id, so the refine holds.
- FAVOURITE_SQL (:111) becomes UPDATE user_tracked_lots SET favourite_scenario_key = $3, saved_concept_asset_id = $4 WHERE user_id = $1 AND parcel_id = $2 RETURNING parcel_id, favourite_scenario_key, saved_concept_asset_id.
- setFavourite(db, uid, parcelId, option, concept: string | null = null):
- throws when concept is set with a null option (the :280 form);
- returns { parcelId, favourite, concept };
- maps a 23503 on the concept FK (the addTrackedLot :246 form) to 'bad_concept'.
- New isTracked(db, uid, parcelId): SELECT 1 FROM user_tracked_lots WHERE user_id = $1 AND parcel_id = $2.
- Any write that omits the concept clears it. So the web heart and the phone's option heart both clear a saved concept silently. This is the grounder's ruled behaviour, because one concept belongs to one option (v31-bm.js line 53). Undo: one SQL CASE that keeps the concept while the option is unchanged.
(c) route.ts. favouriteOf (:128-136) returns concept. The order of checks in the PATCH (firm ruling):
1. gate(): 401 and 403 before any read (route.ts:40-48).
2. The strict body: 400 on a bad body.
3. favouriteOf: an option outside the closed list is INVALID_OPTION. A concept with a null favourite answers err('INVALID_CONCEPT', 'concept needs its option', 400).
4. Ownership, only when a concept is set: isTracked runs first. An untracked lot answers notFound('Lot not tracked') with g.done not_found, before any record read: no readOrComputeLot call and no PICTURES_SQL query.
5. conceptServed (3.4):
 - 'no_record' answers err('REPORT_NOT_CURRENT', 'The lot report is not stored or is out of date; open the lot again', 409), writes nothing, and g.done logs no_record. It covers no current stored record: missing, out of date after a settings change, or a lookup whose record write was skipped.
 - 'not_served' answers err('INVALID_CONCEPT', 'concept is not a concept picture of this option', 400) and writes nothing.
6. setFavourite. Its uid-scoped UPDATE stays: 'not_found' answers 404 'Lot not tracked' on a race, and 'bad_concept' answers the INVALID_CONCEPT 400.
- The 404 'Lot not tracked' is only for an untracked lot.
- 200 body: { parcel_id, favourite, concept }.
- g.done outcomes: set, cleared, not_found, bad_request, no_record, bad_concept. Extra { concept: boolean } only, never an id.
- Header lines 13-16 gain a dated line.
What the phone shows on the 409: writeFavourite throws on any non-200 (useTrackedLots.ts:101) and the cache is not written. useConceptHeart sets failed, and the user sees task-568's existing heart.failed line with the heart unchanged. A repeat press retries, and succeeds once a lookup has stored a current record.
(d) How a saved concept goes (dated 2026-12-22), by two routes:
- Route 1, an admin re-upload at the same place. The admin media routes only insert and delete, so a re-upload is a delete then an insert under a new asset_id. The FK SET NULL clears the column, and the user sees no concept saved with the option heart still on (mock state 1).
- Route 2, a change of lot facts, edge settings, storeys or rule sets. Nothing clears the id. The list still sends it while the favourite is a page option, so the phone gets an id that is absent from the page's concepts for that option (mock state 3). It stays in the column until an option-heart write clears it.
- The web option heart clears a phone-saved concept: ruled, as in (b), with the same undo.
3.4 The served check: no compute, no signing.
- Settled: the picture facts of a stored record come from readOrComputeLot(parcelRef, { compute: false }) (report-record.ts:147-154). With compute false it never computes (:154) and never meters, and it returns picture_facts only for a current stored record (:152, built by projectStoredPage, project.ts:896). MAXBLD_REPORT_DATA_LIVE is true (maxbld-web.ts:30).
- Known wrong-refusal case: a viewed report that was computed and not stored (lookup route.ts:140 skips the record write when the meter does not count) answers the retryable 409 of 3.3(c).
- Departure from the scope ruling's words "re-run readOptionPictureSet":
- readOptionPictureSet signs every chosen path under a deadline (pictures.ts:331-335, :248), drops a concept whose link did not sign (:289-290), and returns no pictures on failure (:336-340). A storage call on every save would refuse a real concept on a storage hiccup.
- pictures.ts therefore extracts the selection part of chooseConcepts (:181-209) into pickConcepts, which throws on a read failure. chooseConcepts keeps its try/catch, still logs report_concepts_read and returns NO_CONCEPTS on a read failure, and reads blueprints as today.
- New export servedConceptIds(db, facts): Record<string, string[]>. It keys by mainKeyOf (:100), does one PICTURES_SQL read (:119) with roles ['concept'], runs pickConcepts, and returns asset ids per option.
- pickConcepts and servedConceptIds are defined in pictures.ts, so the signer import stays there (supabase-report-media-signer.security.test.ts:34).
- It is the same selection the report makes, before signing. Signing, and whether the option is shown or locked, are not checked: a selected but unsigned concept, or a concept of a hidden or locked option, is accepted (undo: add a shown check in a later card).
- tracked.ts gains conceptServed(db, parcelId, option, assetId), with three outcomes:
- 'no_record' only when readOrComputeLot gives no current stored record;
- 'not_served' when the current record holds no facts for the option, or when servedConceptIds lacks the asset id;
- 'served' otherwise.
A thrown read propagates, and the PATCH answers the sanitised 500 with nothing written.
- Options that can hold a concept: o1, o2, o7 and o9 to o13 by fixed keys; o3, o4 and o8 only when the stored roof word is known; o5 and o6 none.
3.5 Phone (useTrackedLots.ts, trackedLots.ts).
- TrackedLotSchema (:41-55) gains concept (optional, nullable) and the same refine. TrackedFavouriteSchema (:63) gains concept: z.string().min(1).nullable().optional().
- writeFavourite(parcelId, favourite, concept?) sends the concept key only when given. Its echo check compares parcel_id, favourite, and (concept ?? null) against (sent ?? null).
- useTrackedLotWrites.favourite(parcelId, option, concept?) passes the concept through and writes the cache with withFavourite(prev, parcelId, option, concept ?? null). That call stays on the pinned line prefix (report-favourite.logic.test.ts:85-86).
- trackedLots.ts:
- TrackedLot gains concept?: string | null. Its doc comment says concept is an identity property, with no parcels. token and no DERIVED word.
- withFavourite(list, parcelId, favourite, concept = null) sets both. It returns the previous list unchanged when favourite and concept already equal the sent pair (Spec 99 6.3, "don't write the same value back").
- New hook useConceptHeart(parcelId, list, tracked) beside useHeart, for task-568 (task-568 item 5: "The heart writes through the hook ADOPT.STORED (task-569) adds"):
- null when not tracked or there is no lot (the useHeart :168-169 form);
- state { option, concept, busy, failed };
- onConceptHeart(option, assetId): pressing the saved concept clears it and keeps its option (write(parcelId, option, null)); pressing another concept saves it and its option (write(parcelId, option, assetId));
- the same haptics as useHeart.
- One shared in-flight guard per lot across useHeart and useConceptHeart:
- a module-level set of parcel ids in flight, in useTrackedLots.ts, checked and set before the write and cleared in the finally;
- a press while one is in flight for that lot is ignored;
- the useHeart edit is that guard only. Its finally keeps the pinned form .finally(() => { pressing.current = false; ... (report-favourite.logic.test.ts:82), with the set cleared after it. HeartState and ReportBinding.tsx do not move.
- This departs from the ruling's "useHeart pass it through", so that HeartState and the frontend binding stay unmoved. The option heart still clears the concept through the server rule.
- The concept write takes the favourite heart's exception to Spec 90 sections 7 and 14 (FE-63, RR-0662), recorded in the C1 Spec 99 note: no offline queue, no instant flip, the press waits for the server with a busy state. This is the grounder's reading under RR-1292. If the operator says no, the concept write moves into the offline mutation cache and the busy guard is dropped for it.
- Text constraints:
- The new text keeps the words offline, mutationQueue and persistMutation out (report-favourite.logic.test.ts:89 scans to the end of the file).
- No bare ! goes into useTrackedLots.ts, trackedLots.ts or the server files. Any needed one carries an inline why-comment (UNDOCUMENTED_BANG_PIN; the trackedLots.ts count stays 1, non-null-assertion-comment.logic.test.ts:44).
- The always-sent concept key is safe only because no released phone build is in use (RR-1259: it should always be on - we have no users). The orchestrator confirms this in one line before the dev apply.
- Nothing is drawn; the phone binding is task-568's.
3.6 Ad contract and placements entries. Four positions in all (firm ruling):
- ad_position_1 is a new per-user key that takes today's slot's place; positions 2 to 4 are added beneath it. Sources: RR-1286 item 5 (up to 3 more beneath today's one, each switchable, four kinds named) and RR-1287 (each slot's sponsor from data per user, which today's per-scenario slot scenario_card, the ad_o2 field, is not).
- scenario_card, detail_footer and renovation_section stay until task-216.
- All four are seeded on false (AC #11). Turning position 1 on, with its kind, is task-560's edit in the same seed block.
- Open choice, pending the operator (four keys are assumed meanwhile). If he wants three new keys beside today's slot, the undo is one tuple: delete ad_position_1 from migration 350, from ad-contract.json (slots, caller_resolved_slots), from the placements entries and from placements-contract.json before the dev apply, or add a migration 351 after it.
The edits:
- ad-contract.json:
- slots gains "ad_position_1" to "ad_position_4", appended (joins compare sorted, contract.ts:47-54);
- new top-level caller_resolved_slots: the four ids (RR-1287; the old three are not listed);
- new top-level position_kinds: ["land_surveyor", "architect_designer", "developer_contractor", "real_estate_agent"]. This is the closed list and its lock, owned by this card, from RR-1286 item 5 in the operator's order and A4 point 6, kept clear of the FE-22 words;
- $comment gains one dated sentence naming both keys.
- seed-report-v2.mjs:
- The placements array (:721-724) gains four entries after scenario_card: { key: 'ad_position_N', position: 'beneath the option, position N', declared_on: null, max_slots: 1, targeting: [], disclosure: { label: 'Sponsored', check_id: 'report_ad_position_N_offers_disclosure', severity: 'FAIL', blocking: true }, on: false, kind: <kind N> }. Kinds by position: 1 land_surveyor, 2 architect_designer, 3 developer_contractor, 4 real_estate_agent. The existing three entries are untouched.
- The generator already writes one ad_slot decl row per new slot (:535-537): ui.ad_slots.ad_position_N, source ad_slot:ad_position_N, status new. Note text: "RR-1286 item 5, RR-1287: a position beneath the option; its sponsor is resolved per signed-in caller on the server; nothing serves it yet". task-560 overwrites the source and note in the same loop.
- FE-22: the lock does not read the new top-level keys. T5 pins what keeps the positions inside FE-22: targeting [] and the ad_slot:<id> decl source with no user provenance. Under RR-1287 ("each slot's sponsor should come from data per user, not per option"), the targeting_excludes text (seed-report-v2.mjs:720) is knowingly stale for these four until task-560 rewrites it. This card adds no targeting.
- Dated 2026-12-22: position_kinds and the position text come from RR-1286 item 5 and A4, not from the signed mock. The per-option placement of a per-report field is task-560's open choice.
- placements-contract.json: offer_request.properties.placement_key.enum (:20-27) gains the four ids (contract.ts:52-54).
3.7 Admin vocabulary (A4 point 6).
- Before the first edit, the lane reads the admin_placements and admin_offers rows of Spec 126 11b.3 (:987) and the rules of 11b.7 (:1070), and writes the result line in NEXT.md.
- admin_placements.content.json gains four option keys, admin_placements.field.placement_key.option.ad_position_N. admin_offers.content.json gains four, admin_offers.col.placement_key.option.ad_position_N.
- All eight read 'Beneath each option, position N (not shown yet)'.
- No kind word: kind has no admin surface.
- Re-read against RR-1286 item 5, "beneath today's one on each option".
- These eight strings are the only content that moves. No other key is added, so the string pin is 742 when measured alone.
- The help line stays.
- The admin_offers list column enum (census admin-new.json:3368-3373, emitted to admin_offers.descriptor.json:155-159) gains the four ids. admin_placements.descriptor.json takes its options from the contract enum and is not edited.
- The on switch is data in report-presentation.json, not an admin control.
3.8 Preview refusal (FE-54).
- list.ts:44-46 marks any non-scenario offer resolvable, and the preview page defaults to the newest offer (placements-preview/page.tsx:23). previewResponse throws a plain Error for a field the base response lacks (preview.ts:42), and page.tsx:33-34 rethrows it.
- preview.ts throws ReportRenderError(['This position is not drawn on the report yet']) only when the placement key is in caller_resolved_slots: no RR-SLOT prefix, no raw key. page.tsx:35 prints it after "The renderer refused this preview".
- Every other missing field keeps the plain Error, so fixture drift is not hidden.
- The offer nav's raw key (page.tsx:46) is existing behaviour and is not touched.
- The refusal stays until a later card adds the four position fields to the ad_present fixture. The dated notes on task-560 and task-566 say so.
3.9 Census and descriptors. contracts.json:
- The list contract: tables (:23523-23529) gains saved_concept_asset_id; field_whitelist gains concept.
- The favourite contract: output tables (:24411-24413) gain saved_concept_asset_id. The body and response prose (under_126, data_story) name concept. Inputs answer and why name the ownership check, the stored record read and the media_assets concept read.
- Evidence line cites are not renumbered: they are already stale at head (FAVOURITE_SQL is cited :94 and sits at :111).
- The add and remove contracts are not edited.

4. GENERATORS AND CHECKS (B2), in C1, in this order, each check form after its write
1. node scripts/surfaces/_schema/seed-report-v2.mjs --write (:21-22).
 - It writes report-v2.decl.json (the four ui.ad_slots.ad_position_N rows of 3.6 move), report-presentation.json (the four ad_placements entries), report-v2.rulings.json and catalogue-fields.json (:618-620, :753).
 - The last two must not move: git diff --quiet on each; a move is restored and named (E2).
 - Then --check.
2. node scripts/analysis/report-schema.mjs --write (:24), then --check (:25).
 - Only maxbld-report-v2-schema.md is expected to move (7b152d7e1 precedent).
 - The other three docs/reference/maxbld-report-v2-* files are checked with git diff --quiet and restored and named if they move.
3. npx tsx scripts/surfaces/report-capture.ts, then --check (:6-7). The 72 report goldens restamp their fingerprint (report-checks.mjs:24-30); rendered_tree does not change.
4. npx tsx scripts/surfaces/report-page-capture.ts, then --check (:10-11). The page goldens restamp (:28) and web_landing.sample.json restamps (:268-276). The props goldens are expected unchanged.
5. node scripts/surfaces/emit-mobile-surfaces.mjs --check (:11-12): expected "surfaces ok". A STALE line is a STOP for a grounder (E2).
6. The census edits of 3.7 and 3.9, then generate-surface-registry.mjs in four runs:
 - --emit-descriptors (:1596-1603). The two generated src files must not move: git diff --quiet, else restore and E2.
 - no flag (the two 127 pages, :1628-1632);
 - --check;
 - --self-test.
7. The admin goldens: npx tsx of a one-line caller of buildGoldens (surface-goldens.ts:106; header :8-9), kept in the lane folder.
 - git status must show only admin_placements/, admin_offers/ and admin_advertiser_entry/ moved under src/tests/fixtures/surfaces/.
 - admin_advertiser_entry's form schema_ref is placements-contract.json (admin_advertiser_entry.descriptor.json:130), so its six goldens restamp their fingerprint only.
 - Check: admin-media.golden.test.ts T7.
8. node scripts/analysis/src-sql-ledger.mjs --write, then --check. The tracked.ts entry (src-sql-ledger.json:2847-2860) gains saved_concept_asset_id in reads and writes.
9. node scripts/analysis/gates/consumer-registry.mjs --check: expected clean. A finding is a STOP.
10. node scripts/surfaces/surface-validate.mjs --check gives the string count for P5 and P6. It is measured at C1 and at C2, and is expected to be 742 only if no sibling card has landed first.
11. node scripts/analysis/report-fields.mjs --write, then --check.
  - The inventory fingerprints mobile/src/lib/trackedLots.ts and contract_parcels_tracked.descriptor.json (maxbld-report-field-inventory.md:98, :110). Both change, so the two input hashes move in both inventory files (the d574dd410 precedent). RF-4 (:631-637) passes concept as an identity property.
  - Only those hashes and any concept row RF-4 adds may move. Anything else is named for a grounder (E2).
12. sqlfluff lint --dialect postgres on migrations/349 and migrations/350 if installed, and the result line printed. If it is not installed, the result line says so, and the gate stands on validate-migration.js, the pre-commit migration hooks and the orchestrator's rehearsal read.
13. npm run system-map is run, and only what it moves is staged. Nothing is expected to move: the map reads Spec 99's Target Files, which the note does not touch (896a4b7b7 added a Spec 99 note and the map's Spec 99 row did not move).
14. npm run typecheck after C1 (a read-only compile), result line recorded. It runs again as the closing step of C3.
In C3, after REHEARSAL.pass:
- The lane never runs npm run db:generate.
- After REHEARSAL.pass the orchestrator runs npm run db:generate against the test stack (the J6 precedent, schema.ts:1106 'J6 (task-100) runs npm run db:generate on the test stack and diffs this block'). It diffs the output with the C3 hand-follow. A mismatch is a fix commit on the lane before the close.
- schema.ts and relations.ts are hand-followed from that output: only the userTrackedLots column and FK hunk and the media_assets relation pair. The MANUAL PATCH blocks at the top of schema.ts (:5-10), which a generator run would lose, are kept and re-applied.
- Then generate-surface-registry.mjs with no flag and --check (the 127 pages print introspected columns, :568-571), then npm run typecheck.
Not run:
- generate-surface-handbook.mjs: no register row or note.
- capture-witness: user_tracked_lots is uncatalogued (src-sql-ledger.logic.test.ts:377-383).

5. TESTS FIRST, AND THE PIN TABLE
Red evidence: before any source file is staged, the new and re-pinned tests run against the unchanged source. The trimmed failing lines (test name and assertion, under 15,000 bytes) go to docs/reports/red-evidence/MF-157/c1-red.txt, and the green run of the same files to c1-green.txt.
New tests, each red before the change:
T1 src/tests/parcels-tracked.infra.test.ts, new arms in describe H.
- Setup:
- readOrComputeLot is mocked by a partial vi-style module mock of @/lib/parcels/report-record that keeps every other export real.
- The pool fake answers isTracked's SELECT 1, PICTURES_SQL and CONCEPT_EDGES_SQL.
- Arms:
- A concept saved with its option: 200, body { parcel_id, favourite, concept }, params [UID, 'P-1', 'o2', ASSET].
- A concept with a null favourite: 400 INVALID_CONCEPT, no UPDATE.
- An untracked lot with a concept: 404 'Lot not tracked', no PICTURES_SQL query and no readOrComputeLot call.
- A concept not in the served set: 400, no UPDATE.
- An option with no facts in a current record: 400 INVALID_CONCEPT.
- No current record, in three arms (out of date, missing, a skipped write): each 409 REPORT_NOT_CURRENT with no UPDATE and computeLot not called.
- The stored-record or concept read throws: the sanitised 500, no UPDATE, and no raw message text in the body.
- An omitted concept writes null: params [UID, 'P-1', 'o2', null], body concept null.
- A stored concept under a favourite that is no longer a page option is sent as null.
- Each list lot carries concept.
- Red: the strict body refuses the concept key, and the params have three items.
T2 src/tests/report-pictures.logic.test.ts (the existing fakeDb, :39).
- servedConceptIds gives the same asset ids per option as readOptionPictureSet's concepts for the same rows and facts, and never calls the signer.
- A selected but unsigned concept is accepted by servedConceptIds and absent from readOptionPictureSet.
- A concept of a hidden or locked option is accepted (the option need not be shown).
- A failed edges read throws in servedConceptIds, while chooseConcepts still logs report_concepts_read and returns NO_CONCEPTS.
- An option with no key gives none.
- Red: the export does not exist.
T3 src/tests/migration-349-350-adopt-stored.infra.test.ts (new; the migration-347 form, SPEC LINK header).
- 349 holds exactly one ADD COLUMN IF NOT EXISTS saved_concept_asset_id uuid NULL REFERENCES media_assets(asset_id) ON DELETE SET NULL; no CREATE TABLE, CREATE INDEX, GRANT, REVOKE or POLICY; every DOWN line commented; the WRITTEN, NOT APPLIED and Rollback header lines.
- 350 holds one placements INSERT whose keys equal caller_resolved_slots, with ON CONFLICT (placement_key) DO NOTHING, and no other statement.
- Red: neither file exists.
T4 src/tests/admin-placements-seed.logic.test.ts.
- Parses 302 and 350 each with its own upOf and seededPlacements.
- The seeded keys are the union. 350 restates no 302 key. 350's keys equal caller_resolved_slots. The CHECK (disclosure_required) text is still read from 302 only (:63).
- Plants over 350's tuples: max_slots 2, disclosure false, a key outside the contract, a key repeated from 302; plus a dropped 350 tuple.
- Red: the expectations name four keys 302 does not seed.
T5 src/tests/surfaces/ad-targeting-keys.logic.test.ts, new describe.
- caller_resolved_slots lists only contract slots, and none of the old three.
- position_kinds is exactly the four ids.
- Every placement carrying kind has a kind in position_kinds.
- Every caller-resolved placement carries on (boolean) and kind, has targeting equal to [], and its decl source stays ad_slot:<id> with no user provenance.
- RED plants on copies: an unknown kind; an old slot listed as caller-resolved; a non-empty targeting.
- Red: the keys are absent.
T6 src/tests/placements-preview.logic.test.ts.
- An ad_position_1 offer throws ReportRenderError with exactly 'This position is not drawn on the report yet'.
- A planted non-position missing field still throws the plain Error.
- Red: a plain Error is thrown for both.
T7 mobile/__tests__/useTrackedLots.test.ts.
- writeFavourite with a concept sends { parcel_id, favourite, concept }; without one it sends the old two-key body.
- An echo with another concept rejects. An echo with no concept key equals null.
- writeFavourite throws on a 409.
- withFavourite sets concept, and returns the previous list (same reference) when the pair already holds.
- The list schema refuses a concept with a null favourite.
- Red: the third argument is ignored.
T8 mobile/__tests__/useConceptHeart.hook.test.tsx (new; renderHook as in useAnswerParcelLookup.hook.test.tsx).
- null when untracked.
- A press saves option and concept.
- A press on the saved concept clears it and keeps the option.
- A concept press while the option heart is in flight is ignored (the shared guard).
- A failure sets failed.
- The hook passes the stored concept through unfiltered. The fallback when it is absent from the page's concepts is task-568's (AC 14).
- Red: the export does not exist.
T9 src/tests/db/user-tracked-lots.db.test.ts (live DB; only in the orchestrator's rehearsal, under npm run test:db with zero skipped).
- (a) The column list gains 'saved_concept_asset_id uuid YES -'. The FK list (ORDER BY 1) becomes parcel_id, saved_concept_asset_id ('FOREIGN KEY (saved_concept_asset_id) REFERENCES media_assets(asset_id) ON DELETE SET NULL'), user_id.
- (f) The setFavourite results gain concept: null.
- New (g): it inserts its own concept media_assets row in the transaction. setFavourite with it stores it; deleting the asset sets the column NULL and keeps the favourite; a write without a concept clears it.
- Its file-side twin is T3.
Re-pins, each moved once, all in C1, each with a dated comment carrying the prior value:
- P1 parcels-tracked.infra.test.ts:424: the eight lot keys gain 'concept'.
- P2 parcels-tracked.infra.test.ts:553-558 and :564-565: the 200 bodies gain concept: null; the params become [UID, 'P-1', 'o2', null] and [UID, 'P-1', null, null].
- P3 parcel-routes.security.test.ts:121: the UPDATE fake returns saved_concept_asset_id: params[3] ?? null. At :258: four params, [UID, 'P-1', 'o1', null].
- P4 mobile/__tests__/useTrackedLots.test.ts:79: the keep-every-field compare also blanks concept.
- P5 surface-validate.logic.test.ts:115: 'S-sbind ok (27 surfaces, 734 strings)' to the measured count.
- P6 surface-conformance.logic.test.ts:348: the same string, the same count.
- P7 user-tracked-lots.db.test.ts:68: arms 6 to 7.
- P8 parcels-tracked.infra.test.ts:199-203: the pool fake's UPDATE (regex and returned row) returns saved_concept_asset_id: params[3] ?? null and stores it. The response schema requires concept, so every 200 arm of describe H would otherwise answer 500.
Not moved, by grep and reading:
- placements-contract.logic.test.ts.
- admin-placements.db.test.ts.
- report-favourite.logic.test.ts (its (d) pins at :79-89 hold under 3.5).
- ad-slot.golden.test.ts.
- report-honest.logic.test.ts.
- admin-media.golden.test.ts T7.
src/tests/factories.ts is not changed. It has no user_tracked_lots factory, and T1 and the pin table extend the files' existing inline fakes.
Settled points:
- The ad and slot goldens only restamp. buildTree picks only response keys (core.ts:255-266), and no response fixture carries the new fields.
- No RS check refuses a declared, unbound ad field (RS-8, report-schema.mjs:418-438).
- Counts are measured, never fixed: migrations count 330 and strings 742 are expected only if no sibling card has landed first (task-546 holds 345, task-543 holds 346).
- Row 52 (pre-commit budget, "hook sha matches", e.g. pilot1-assert-schema-assessment.md:510) moves only if a hook changed in range. If it moves, it is 546's hook re-pin; the size ruling is in section 11.

6. COMMITS AND TRAILERS
C0, records alone, before any frontend path moves (the 8402d8adf form):
- The card file.
- prereg-MF-157-1.json: round 298; owner written by the orchestrator; CoA totals copied by script from prereg-MF-146-1.json; rules[] FE-22, FE-23, FE-54, FE-63, each read RULED at the C0 parent by isRuled.
- docs/reports/panels/MF-157.json (MF-146 form).
- The first line of NEXT.md holds the A1 to A5 results.
- Trailers:
- Operator-Ruling: RR-1268 (2026-12-21, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:6919, the saved concept), RR-1286 (2026-12-22, :7023, items 4 and 5), RR-1287 (2026-12-22, :7030, per-user sponsor);
- Spec-diff: prereg, panel record and card file only;
- Task: task-569;
- McFrontend-Task: MF-157;
- Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>.
C1, the work commit.
- Contents:
- migrations 349 and 350;
- tracked.ts, pictures.ts, preview.ts, route.ts, types.ts;
- the phone hook and lib;
- ad-contract.json, seed-report-v2.mjs, placements-contract.json and the two admin content files;
- the census edits;
- every output of section 4 steps 1 to 13;
- the Spec 99 note;
- every test of section 5;
- c1-red.txt and c1-green.txt.
- The Spec 99 note, on the ['parcel-tracked'] row of docs/specs/03-mobile/99_mobile_state_architecture.md (:247, the B1 query-key table), appended after the MF-106 note: "Dated note 2026-12-22 (M-246, prior text kept; task-569, MF-157; RR-1268, operator, verbatim: "So when they come back to look again from the tracked lot - the favorite option and favorite 3D concept displays."): each lot of the list gains an optional `concept` (the saved concept's media asset id, or null; null whenever the favourite is null); the heart's PATCH answering 200 writes favourite and concept together into this cache, then invalidates the key as above; the concept write takes the favourite heart's exception to Spec 90 sections 7 and 14 above (no offline queue, no instant flip, the press waits for the server with a busy state; the grounder's reading under RR-1292, pending the operator). No ownership, bridge or routing rule moves, so no section 10 amendment is owed." Undo: delete the note.
- The message names the rows in words, never an FE-n, M-n, LC-n, R-XX, INV-n or BOOT-1 token.
- Trailers:
- Operator-Ruling: the three of C0;
- Spec-diff: one dated note on the Spec 99 parcel-tracked row;
- Task: task-569; McFrontend-Task: MF-157; Co-Authored-By.
- Before it: the wide related run on every changed source. A red outside the pin table is a STOP with a grounder route ruling, never a re-pin.
- After it: the lane sends the orchestrator both migration sha256 and the commit hash.
C2, the step-report refresh (83aa24a3c, 28a261736 precedents).
- Each of the 29 reports is run alone: node scripts/analysis/step-validate.mjs --step=<slug> --fast --write (:165-168), no --all, no database target. Generator output only, numstat 1 and 1 per file, no hand edit.
- Row 1, migrations count, is measured at C1 and C2. It is expected to read 330 only if no sibling card has landed first.
- Fold order:
- task-569 goes first (the report lane chain: 560 and 568 wait on it, RR-1291 reading). The orchestrator names the order of 546, 543 and 569 at launch.
- C2 is re-run on the tip if 543 or 546 folds before this card.
- Trailers: Spec-diff: N-A generated step reports only; Task: task-569; McFrontend-Task: MF-157; Co-Authored-By.
C3, after REHEARSAL.pass names both sha256 (the b8ccecc2a form).
- Contents: schema.ts and relations.ts hand-followed as in section 4; the two 127 pages regenerated; npm run typecheck last.
- Trailers: Spec-diff: N-A generated schema follow; Task: task-569; Co-Authored-By.
- The operator's c4, typed after his dev apply, repeats npm run db:generate against dev. Any difference is a one-file chore after the fold, named on the card as the owed tail of AC 13. It is not needed to fold.
Then:
1. The station on the tip that goes to review (again if C3 lands after a station run).
2. At that tip the lane re-runs report-schema.mjs --check and seed-report-v2.mjs --check after C3, and records both exit codes.
3. check-lane-close.mjs --review-diff, only when REHEARSAL.pass names both files (137_mcqueue.md:214).
4. The output review; close and fold by the tools (E3 to E5).
A refused hook is a stop and a report, never a bypass. Protected paths (docs/reports/panels/**, src/tests/fixtures/surfaces/**) take the operator's own y at push on /dev/tty (gate.mjs:609-641).

7. DATABASE SCHEDULE AND JOB CONSTANTS (B6, B10; the lane never connects to a database and never runs the schema generator)
1. The lane, after C1, sends both sha256 and the C1 hash.
2. The orchestrator, with no operator needed (RR-0709), builds job MF157-349 in ~/Buildo-scratch/dbjobs/MF157-349 in the TOOLS539-344 two-migration form.
 - A separate idempotency-lens seat reads it.
 - zsh -f rehearse.zsh on the test stack (127.0.0.1:55322, buildo-mctest), with the real hooks and r-restore to c1's fingerprint.
 - REHEARSAL.pass names migration=349_user_tracked_lots_saved_concept.sql sha256=<64 hex> and migration=350_placements_ad_positions.sql sha256=<64 hex>.
 - npm run test:db runs user-tracked-lots.db.test.ts and admin-placements.db.test.ts with zero skipped.
 - Then npm run db:generate against the test stack, its output saved in the job folder for C3 and diffed with C3.
 - The lane runs C2 and the station meanwhile.
Job constants:
- Go token export GO='OPERATOR-GO MF157-349'; JOB_TARGET dev (default) or teststack.
- Needs: 300, 302, 335 and 341 applied; 349 and 350 not applied.
- c1: the pinned tree and both blobs, host, target, locks (SUITE.lock, the dblock), the ledger rows, the user_tracked_lots columns and constraints, the placements rows.
- c2: migrate.js --only=349,350 --dry-run, the run list checked to be exactly those two, then the real run. c2.done is written only after both ledger rows are recorded.
- c3 POST:
- the column is a nullable uuid, with FK FOREIGN KEY (saved_concept_asset_id) REFERENCES media_assets(asset_id) ON DELETE SET NULL;
- RLS is on, with zero policies and no anon or authenticated grant;
- placements has the four new rows ('REPORT', 1, true) and the old three unchanged;
- both checksums equal the pinned sha256.
- r-restore: deletes the four rows (refused if an offer references one), drops the column (refused if any value is non-NULL), deletes both ledger rows; the fingerprint must equal c1's.
3. The lane: --review-diff only after the pass.
4. OPERATOR ONLY: the dev apply. cd ~/Buildo-scratch/dbjobs/MF157-349/blocks; export JOB_TARGET=dev GO='OPERATOR-GO MF157-349'; c1 to c4 typed in his terminal, c4 being npm run db:generate against dev.
 - RR-1292 does not cover it.
 - It is not needed to build, review or fold. It is asked after the rehearsal passes, preferably when the fold lands, after the orchestrator's one-line confirmation that no released phone build is in use.
 - Until then, on dev, an admin save of an offer on an ad_position key meets the offers FK (23503), and the form shows the route's sanitised 500 (offers/route.ts:134-138). The labels say not shown yet.

8. LEFT TO OTHER CARDS, AND NOT BUILT
Left to task-560 (ADOPT.GEN-1):
- reading on and kind in core.ts and the standard block;
- the kinds' words as page-text keys (its AC #4);
- changing the source and note of the four position decl fields this card's generator already writes (seed-report-v2.mjs:535-537) to the per-caller form;
- rebinding ad_o2, and adding position sections and their goldens. task-560 places each ad_position_N outside the card list and variants[] (FE-23, R-34); this card adds decl rows only;
- turning a position on, and rewriting targeting_excludes;
- the dated notes on the report-presentation.json :208 text, on the ad slot register row (Spec 135:45, with Spec 136 regenerated), and on Spec 126 11a.10.
task-560 must not re-declare position_kinds, caller_resolved_slots, the four slots, the four placements entries or migration 350. It edits the same seed block after this card folds, and restamps the goldens and reference docs again.
Its item 3 'Today's slot is position 1' is read as: position 1 is ad_position_1, the per-user slot that takes today's slot's place on the report. Open choice with its undo: four keys, not three; the undo is the one tuple in 3.6. scenario_card, detail_footer and renovation_section stay until task-216.
Left to task-568 (ADOPT.BUILDIT):
- Drawing the concept heart with useConceptHeart in the swiped-up view and the name bubble (RR-1286 item 2, RR-1288).
- The returning open on the saved option with the saved concept first, and the fallback to the first concept when it is no longer offered (its item 7, AC #14).
- Any page-text keys for the heart.
- Whether it shows a notice when the option heart clears a concept.
- A 409 REPORT_NOT_CURRENT from the concept save is a normal state: 568 shows heart.failed and reopens the lookup, so the record is written.
- The four states (dated 2026-12-22):
1. no concept saved: the list concept is null, the option heart on;
2. concept saved: the PATCH 200 echoes it, and the list carries the id;
3. saved but no longer offered: the list still sends the id, the page's concepts lack it, and 568 falls back to the first concept;
4. signed out: the gate answers 401 or 403 before any read, and the hook returns null.
- How a concept goes (dated 2026-12-22): the two routes of 3.3(d). The web option heart clears a phone-saved concept (ruled; undo: the SQL CASE).
Not built:
- serving and any sponsor data (RR-1287; the tripwire is unchanged);
- an admin on/off control;
- a Spec 135 row, or a Spec 126 or 135 note (A4 points 6 and 13). The only spec text is the Spec 99 dated note of C1;
- the index on the new column (AC #8);
- a witness recapture.

9. READERS (B1; every reader of A2-READERS.txt and of the tool's lists, traced by reading; the ones the work changes are on the Files line)
migrations/335_user_tracked_lots.sql: not changed, it creates the table and its Class B REVOKE at :39 and :43; migration 349 alters the table in its own file and 335 stays frozen as applied
migrations/300_media_assets_surface_media.sql: not changed, it defines media_assets.asset_id uuid PRIMARY KEY at :20-21, the column the new FK references; nothing in it moves
migrations/341_media_assets_picture_role_blueprint.sql: not changed, its rule at :7 (concept link ON DELETE RESTRICT, nothing clears a link silently) and the self-FK at :29 stay; the new SET NULL FK on user_tracked_lots is a stated departure (3.1)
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
src/app/admin/placements-preview/page.tsx: not changed, its ReportRenderError branch at :33-35 already prints the plain refusal sentence that preview.ts now raises for a caller-resolved slot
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
scripts/surfaces/_schema/census/mobile-product.json: not changed, the Tracked Lots surface row at :9512 names the list contract by id only, and its Spec 99 cites name sections, not rows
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
src/lib/db/generated/0000_living_the_initiative.sql: not changed, written only by the generator run, which the orchestrator runs on the test stack for a diff and the operator's c4 on dev; the lane stages only schema.ts and relations.ts
src/lib/db/generated/meta/: not changed, the journal and snapshot are written only by npm run db:generate, run outside the lane (section 7); any difference after the dev run is the owed one-file chore
scripts/steps/_schema/consumer-registry.json: not changed, user_tracked_lots has no producer row and its reads are not registry rows; step 9 runs the check form to prove it
scripts/steps/_schema/schema-baseline.json: not changed, it records step descriptor schema fields from generate-schema-baseline.mjs, not database columns
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-51-1.json: not changed, a closed history record of MF-51; records are never edited after their commit
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-51-2.json: not changed, a closed history record of MF-51; records are never edited after their commit
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-106-1.json: not changed, a closed history record of the favourite heart card; records are never edited
scripts/analysis/bylaw-validation/coa-expected/prereg-MF-106-2.json: not changed, a closed history record of the favourite heart card; records are never edited
src/tests/surfaces/report-favourite.logic.test.ts: not changed, its body cases at :118-127 parse without concept; the (d) arms at :79-89 hold because useHeart's finally keeps its pinned prefix, the withFavourite call keeps its prefix and no offline word is added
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
mobile/__tests__/reportPage.behaviour.test.tsx: not changed, it drives useHeart and the option heart, whose signature and HeartState are unchanged; the shared guard ignores only an overlapping press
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
mcbylaws/protected-paths.json: not changed, the frontend list at :20-31 and the protected list at :55 and :69 are read by the gates; Spec 99 is not on the protected list
scripts/surfaces/_schema/report-page.json: not changed, the page table is task-560's; no ad section is added or rebound on this card
src/lib/report-projection/project.ts: not changed, projectStoredPage at :639 and :896 builds the picture facts the served check reads; option hiding is task-560's
src/tests/surfaces/handbook-rule-map.logic.test.ts: not changed, no register row or note is added, so no handbook Status line moves
docs/specs/00-architecture/00_system_map.md: not changed, the generator reads each spec's Target Files; the Spec 99 note leaves them alone (896a4b7b7 added a Spec 99 note and the 99 row did not move); step 13 stages only a real move
docs/specs/02-web-admin/135_mcfrontend_decisions_register.md: not changed, four RULED rows are cited by the prereg (:44, :45, :76, :85) and no row or note is added
docs/specs/02-web-admin/126_maxbld_surface_standard.md: not changed, 11b.3 (:987) and 11b.7 (:1070) are read before the admin label edit; the 11a.10 note quoting RR-1287 is task-560's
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
src/tests/steps/: not changed, the step tests name their own step report as a path constant (assert_schema :53, link_wsib :72, massing :859 and the rest) and read sections, tables and markers plus their own fixtures; the row 1 migrations count restamp (the 28a261736 form) touches none of them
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
mobile/scripts/check-spec99-matrix.mjs: not changed, it parses only the Spec 99 section 3.1 profile table (:99) against userProfile.schema.ts; the note sits on the ['parcel-tracked'] row at Spec 99:247, outside 3.1
mobile/__tests__/spec99.mandates.lint.test.ts: not changed, :519-522 require the section 7 and 8 headings of Spec 99, which a note on one B1 row leaves in place; its mandate cases read code, not row text
mobile/__tests__/subscriptionGate.test.ts: not changed, :90-100 read the section 6.5 isFetching rule and its carve-out text in Spec 99; the note is appended to the row at :247 and leaves 6.5 alone
scripts/analysis/rule-lists.json: not changed, row mobile-99 at :54 takes Spec 99 whole as lens text and :248 already routes a mobile spec edit to the lists this card is reviewed under
scripts/hooks/check-spec-diff.mjs: not changed, C1 stages a docs/specs path and carries a Spec-diff line, so the spec_staged arm passes; the other commits carry N-A whys over ten characters
src/tests/factories.ts: not changed, it has no user_tracked_lots factory; T1 and the pin table extend the test files' existing inline fakes (the describe H pool fake)
scripts/analysis/report-fields.mjs: not changed, it is the writer run in section 4 step 11; RF-4 at :631-637 passes concept as an identity property and the input hashes move by its own run

10. SEAT QUESTIONS (section 3 of the standard, pasted unchanged into the seat prompts with the approved mock v32, path and sha256 of section 1, its signed field table, the whole McAdopt plan and this card)
Integration seat: as the standard writes it. It is asked for every file and test that reads user_tracked_lots, the PATCH and list schemas, the ad contract, the placements entries, placements-contract.json, the placements table and the admin content keys.
Reality-check seat: as the standard writes it. The card shows no field. Its instruments may read, read only, whether media_assets holds role 'concept' rows for real lots.

11. SIZE BY GROUP (B5; bytes of review diff; registered expected 220,000, stop 250,000, RR-1238 and RR-1270 item 1; no split). Each group: expected / high.
- Migrations 349 and 350, with the rollback and departure header lines: 4,500 / 6,500.
- Server and phone code (tracked.ts with isTracked and conceptServed, route.ts, types.ts, the pictures.ts extraction, preview.ts, the hook with the shared guard, the lib): 18,000 / 25,000.
- Contract, seed, placements-contract, the two admin content files: 7,000 / 12,000.
- Tests (T1 to T9, P1 to P8): 41,000 / 58,000.
- Step reports, 29 files, row 1 only: 24,000 / 24,000.
- F17 and F04 descriptors: 11,000 / 18,000.
- Census shards: 11,000 / 18,000.
- src-sql-ledger.json: 1,000 / 1,500.
- schema.ts and relations.ts: 2,000 / 4,000.
- Reference docs (schema.md and the two inventory files): 5,000 / 10,500.
- Presentation and decl: 6,000 / 9,000.
- Spec 99 dated note: 1,800 / 2,500.
- mobile/src/generated: 0 / 1,500.
- web_landing.sample.json restamp: 1,500 / 2,500.
- Floor (prereg, panel, red evidence): 25,000 / 52,000.
- Exempt and not counted: the report, page and admin goldens, the 127 pages, lane and review records, the card file.
Roll-up, measured by the planner at --review-diff: expected about 145,000 to about 160,000; high about 224,000 to about 245,000; under the 250,000 stop.
Size ruling for the row 52 case (standard line 60, E2):
- If row 52 moves, the step-report group grows by about 39,000, and the card by about 264,500, over the stop through that generated row only.
- The lane goes on, with no split (standard rule 11). The measured figure is written in the close record, and the operator is not asked.
The lane edits only the named census arrays and the favourite contract's inputs and prose, and never renumbers stale evidence cites.

12. FIXED ACCEPTANCE LINES M1 TO M7 FOR THIS CARD
M1: met; trap 15 answered in the Known traps block, and every part of the standard has a result line (section 13).
M2: not applicable; the card draws nothing. The four declared fields are absent from every response, so buildTree emits no slot (core.ts:255-266), and the goldens only restamp.
M3: report-schema.mjs --check and seed-report-v2.mjs --check are green at the first edit and at the review tip after C3 (sections 4 and 6). Strict RS-13 does not apply until task-560 lands.
M4: not applicable; the card shows no field. The slot fields are generated from the ad contract (seed-report-v2.mjs:533-537), and the admin labels are content keys.
M5: the lane reports lines added and removed in mobile/src, src/lib and src/components (none) from git numstat at close. Reused: the lot heart's row, setFavourite, the PATCH and gate(), readOrComputeLot, the concept selection of chooseConcepts, useTrackedLotWrites and the useHeart form. Deleted: nothing.
M6: both seat answers recorded as finding lines and ruled by the grounder before the fold (done: GROUNDER-PLAN.md).
M7: the diff holds migrations, contract data, code, tests, generated outputs and one Spec 99 dated note; no mock page file, mock-only text or trial data. The kind ids and labels are ruled data (RR-1286 item 5, A4), not mock text.

13. THE STANDARD, PART BY PART (result lines)
- Banner and Standard line: present at head.
- Section 1, the mock is the standard: applied. The saved-concept rule is read from the mock (section 1). The approved mock v32 is named with its sha256. The kinds and position labels are ruled data (RR-1286 item 5, A4) and are not read from a mock.
- Section 2, rules 1, 2, 7, 8, 9: not applicable, nothing drawn and no engine work (M2).
- Rule 3: applied; the positions go through the existing ad contract and seed generator.
- Rule 4: applied (M5; 3.3, 3.5).
- Rule 5: applied; the server checks the concept, and the phone does no maths.
- Rule 6: applied; each new placement carries the FAIL, blocking Sponsored disclosure.
- Rule 10: applied; on and kind are data, and every failure has a state (failure-path block, 3.3(c), 3.8).
- Rule 11: applied (section 11).
- Rule 12: applied. One dated note on the Spec 99 parcel-tracked row at C1. The card notes on task-560, task-566 and task-568 are on those cards. The RR-1287 spec notes are task-560's.
- Sections 3, 4, 5: applied (sections 10, 14, 12).

14. CHECKLIST A TO F (item: met by; result)
A1: A1-SIZE.txt, section 11; result: sized at registration (expected 220,000, stop 250,000; commit 21d7ff731; RR-1238, RR-1270 item 1); part 2 done 2026-12-22, file by file: expected about 145,000, high about 224,000, under the stop. The row 52 case is ruled in section 11.
A2: A2-READERS.txt, section 9; result: done 2026-12-22. The breaking tests found are in section 5; the 10 unverified items were settled by the planner.
A3: section 0; result: done 2026-12-22. MF-157 and round-298 are held; mig-349 and mig-350 are claimed; 345 and 346 are held by task-546 and task-543.
A4: A4-SCOPE-RULING.txt, followed in sections 3, 6, 7, 8; result: done 2026-12-22, 9 points, no choice that is truly the operator's.
- Its "no spec note on this card" is superseded for Spec 99 by the plan grounder (mobile-99-p1#1).
- Planner departures, with cites: 3.4 (no signing), 3.5 (sibling hook with a shared guard), 3.6 (all four on false).
A5: none pending; result: not engaged. No Spec 137 section 7.6 text changes.
B1: section 9; result ticked by the orchestrator, recorded at close.
B2: section 4; result ticked by the lane in NEXT.md.
B3: section 2 (plain paths, generated outputs, no new spec path; no queue file); result ticked by the orchestrator.
B4: not applicable, no register row or id row is added.
B5: section 11; result: expected about 145,000 to 160,000, high about 224,000 to 245,000, stop 250,000, no split.
B6: section 7; result: scheduled. The rehearsal and the test-stack generator run are the orchestrator's; the dev apply and c4 are the operator's.
B7: the tail (Known traps and failure-path blocks); result ticked by the orchestrator.
B8: whole plan; no queue line and no card file cited as a source; result ticked by the orchestrator.
B9: section 6 C0; result: the prereg rules are FE-22 (135:44, "RULED 2026-11-09, lock landed 7b152d7e1 (MF-20)"), FE-23 (135:45, same), FE-54 (135:76, "RULED 2026-11-23 (RR-0413)"), FE-63 (135:85, "RULED 2026-12-01 (RR-0661 A1, RR-0662)"). No OWED row is cited.
B10: sections 2, 6 C2, 7, 11; result: 29 step reports on the Files line and in the size; job constants in section 7.
C1 to C6: orchestrator; results ticked at each step, recorded at close.
D1: queue row MF-157 naming migrations 349 and 350 before the final re-issue; result by the orchestrator.
D2: the card notes on task-560, task-566 and task-568, and the Spec 99 path on the Files line; result: done by the orchestrator before the fold check.
D3 to D5: orchestrator; results by the orchestrator.
E1: the lane copies this checklist into NEXT.md and ticks it in order; the wide related run before C1.
E2: off-list write, size over the stop, a red outside the pin table, row 52 moving: a grounder rules, and the lane goes on (row 52 already ruled, section 11).
E3: station on the review tip before the output review; the reviewer file committed before any fix.
E4: reviewer brief with the close rules in full; a re-issued record takes the next number.
E5: close, fold dry run, fold by the tool, queue row BUILT, station on the board, push check, push line.
E6: no board write after the push line until he has pushed.
F1: counts from the files (string count, golden count, migrations count measured by tools at C1 and C2); nothing called done without its result line; unverified items in section 15.

15. UNVERIFIED (each with the first step that settles it)
- That a viewed report always has a current stored record. First step: the orchestrator's read-only look at lookup route.ts:140 (the record write is skipped when the meter does not count). Until then, the 409 of 3.3(c) is the answer.
- Whether dev holds role concept rows. First step: the orchestrator's read-only count per scenario_key at the rehearsal's c1 (the lane never connects). T9 inserts its own row.
- That the infra harness can serve readOrComputeLot through a partial module mock without moving the existing list arms. First step of T1: write the mock and run the H and C describes before any source edit.
- The exact S-sbind and migrations counts. Measured by steps 10 and C2 at C1 and C2 before P5, P6 and the reports are written.
- That report-fields --write moves only the two input hashes (plus any concept row). Step 11 git diff.
- That src-sql-ledger.mjs records the new column in both arrays without other moves. Step 8 git diff.
- That no test compares census columns with schema.ts between C1 and C3. The wide related run before C1 and the station.
- That the pre-commit hooks accept C1 with migrations and no schema.ts move. Precedent task-269 (335 in the work commit, schema in bd4cfbad8).
- The test-stack hunk for C3 (the FK name user_tracked_lots_saved_concept_asset_id_fkey and the relation pair). Read from the orchestrator's db:generate output.

Failure-path block:
null: applies, section 3.3 (an omitted or null concept writes null; a concept with a null favourite is refused 400; the list sends concept null under a null favourite) and 3.5 (the echo treats a missing concept as null)
link expired: not applicable, the card stores an asset id and never a signed link; the served check selects without signing, and the report re-signs on every open
request fails: applies, section 3.5 (writeFavourite throws on a non-200 or a wrong echo; the cache is written only after a 200; useConceptHeart sets failed) and 3.3 (a database failure is the sanitised 500)
row absent: applies, sections 3.3 and 3.4 (an untracked lot is 404 before any read; no current stored record is the retryable 409 REPORT_NOT_CURRENT with no write; a deleted concept is cleared by SET NULL; the 23503 race is a 400) and section 7 item 4 (offers on a new key before the GO)
user not entitled: applies, section 3.3 (gate() answers 401 and 403 before the body and every read, route.ts:40-48; the admin routes keep their admin check)
Reduce Motion: not applicable, no motion, animation or drawn change is added; the hook and the schemas carry data only
read error: applies, section 3.4 (a failed stored-record or concept read in the PATCH is the sanitised 500 with nothing written and no raw message) and 3.8 (the preview of a caller-resolved slot shows the plain refusal sentence)

Database: adds no table, migration 349 adds one nullable column to the existing user_tracked_lots table and migration 350 inserts four rows into the existing placements table; neither creates a table, index or policy

Ids claimed: MF-157, migration 349, migration 350

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: applies, section 5 (P1 to P8 each move once, all in C1; C2 and C3 move no pin)
2: applies, sections 2 and 4 (every generated output with its generator, flags, order and check form)
3: applies, section 6 (messages name the rows in words, no M-n, LC-n, R-XX, INV-n, BOOT-1 or FE-n token)
4: applies, the plan heading and section 15 (cites read at 8642414b3, reviewed at ff5341f84; the orchestrator re-checks running lanes, task-559 included, at launch)
5: not applicable, no page-table key is added or removed; report-page.json and its fixtures' response data are not touched
6: not applicable, no new file falls under a chk3 component glob; the new files are migrations, two tests and records
7: applies, section 5 (the pin table, found by grep, and the not-moved list) and section 9
8: applies, section 3.6 (on is read from report-presentation.json ad_placements and holds false for all four from C1; no code reads it on this card) and 3.4 (the data switch MAXBLD_REPORT_DATA_LIVE, maxbld-web.ts:30, always true)
9: applies, section 4 steps 3, 4, 7 and 11 (report goldens by report-capture.ts, page goldens and the landing sample by report-page-capture.ts, admin goldens by buildGoldens, the inventory by report-fields.mjs; each response fixture carried unchanged by its named writer)
10: applies, section 2 (the Files list is written once, in the Description)
11: applies, section 6 (the loop round record is written once, last, by the tool)
12: applies, section 3.7 (the admin select is the existing desktop-first form, breakpoints desktop_first_md, with four more options; no phone or tablet surface changes)
13: applies, section 3.7 (the admin labels name their source, RR-1286 item 5 and A4 point 6, and say not shown yet), 3.3 (refusal texts) and 3.8 (the plain preview sentence)
14: applies, section 8 (what task-560 and task-568 carry, and the not-built list)
15: applies, sections 12, 13 and 14 (the standard applied whole: the mock as the standard, both seat questions with their instruments, checklist A to F with result lines, M1 to M7)

Plan review round 1: 57 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-569/GROUNDER-PLAN.md; triage docs/reports/reviews/task-569/TRIAGE-PLAN.md
plan-compliance-inc-1#1 MED folded c4, typed after his
plan-compliance-mobile-90#1 MED folded After REHEARSAL.pass
plan-compliance-mobile-90#2 MED folded The concept write ta
plan-compliance-mobile-98#1 MED folded named on the card as
plan-compliance-mobile-99-p1#1 MED folded appended after the M
plan-compliance-mobile-99-p1#3 MED folded c1 to c4 typed in hi
plan-compliance-mobile-99-p2#1 MED folded A mismatch is a fix
plan-compliance-mobile-99-p2#3 MED folded No ownership, bridge
plan-compliance-ms-1#1 MED folded which a generator ru
plan-compliance-plan-protocol#2 MED folded its output saved in
plan-compliance-step-132#1 MED folded The lane never runs
plan-compliance-surface-136#1 MED folded It diffs the output
plan-engineering-eng-all#3 MED folded npm run typecheck af
plan-engineering-eng-all#4 MED folded The stored-record or
plan-error-paths#2 MED folded a module-level set o
integration#1 MED folded Open choice, pending
integration#2 MED folded The generator alread
integration#3 MED folded C2 is re-run on the
integration#4 MED folded Known wrong-refusal
reality-check#1 HIGH folded answers err('REPORT_
reality-check#3 MED folded Route 1, an admin re
reality-check#4 MED folded signed out: the gate
reality-check#7 MED folded All eight read 'Bene
regression#1 MED folded An untracked lot ans
regression#2 MED folded P8 parcels-tracked.i
regression#3 MED folded a stated departure f
regression#4 MED folded T5 pins what keeps t

## Implementation Notes
2026-12-22 taken on the board at lane launch (lane mcadoptstored, worktree /Users/brettpreston_macmini/Buildo-wt-mcadoptstored, branch wf2/mcadoptstored), RR-0240

## References
- docs/reports/reviews/task-569/GROUNDER-PLAN.md
- docs/reports/reviews/task-569/TRIAGE-PLAN.md
- docs/reports/reviews/task-569/seat-integration-1.md
- docs/reports/reviews/task-569/seat-reality-check-1.md
- docs/reports/reviews/task-569/seat-regression-1.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
- compliance:eng-all docs/specs/00_engineering_standards.md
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
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows — "yes to both A. Status flip." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2108)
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
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row — "1. reco approved 2. yes approved b approved 3. approved add rule list Question Option1 0 that's fine its temproary - question 2 - sure q3 - unclear what this is asking - seven examples - approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3384)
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
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows (names RR-0413) — "yes to both A. Status flip." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2108)
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row (names RR-0662) — "1. reco approved 2. yes approved b approved 3. approved add rule list Question Option1 0 that's fine its temproary - question 2 - sure q3 - unclear what this is asking - seven examples - approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3384)

## Prior reviews and lane reports
### task-569 (this task)
- docs/reports/reviews/task-569/FINDINGS-PLAN.md
- docs/reports/reviews/task-569/FOLD-CHECK-2.md
- docs/reports/reviews/task-569/FOLD-CHECK.md
- docs/reports/reviews/task-569/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-569/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-569/GROUNDER-PLAN.md
- docs/reports/reviews/task-569/READERS-PLAN.md
- docs/reports/reviews/task-569/TRIAGE-PLAN.md
- docs/reports/reviews/task-569/seat-integration-1.md
- docs/reports/reviews/task-569/seat-reality-check-1.md
- docs/reports/reviews/task-569/seat-regression-1.md

## Dependencies
- (none)
