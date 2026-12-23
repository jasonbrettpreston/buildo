# Review context for task-574 (no plan id) written 2026-12-23 by backlog-brief.mjs (round 1)

## Task
task-574 McAdopt card: the lot's corner, lane and storeys from one source for the loaders, the pictures and the main viewer, the corner scene ported, six sample lots (ADOPT.LOTSET; RR-1344, RR-1346, RR-1347, RR-1104)
status: LATER · milestone: m-3 · assignee: none · labels: LANE-PHONE, McApp, McAdopt

## Description
Full title: McAdopt card: the lot's corner, lane and storeys reach the main loader, the pictures, the renovation loader and the main viewer from one source, the corner scene is ported, and the mock's settings are proven on six sample lots (ADOPT.LOTSET; RR-1344, RR-1346, RR-1347, RR-1342, RR-1343, RR-1104, RR-1047, RR-1040, RR-1266)

This card is ADOPT.LOTSET, added to the McAdopt cards of the phone report adoption by the operator rulings RR-1344, RR-1346 and RR-1347 (card set: orchestrator decision RR-1348, scope grounder Scope-Grounder-V7).

Why: RR-1346 answer 1 says the loader, the renovation loader and the main viewer all draw the picture that matches the lot; the phone does not know the lot's corner or lane when the loader starts (K4 B), the corner loader lost its owner (RR-1104), and no stored picture or scene reads one resolver.

What: (1) one server resolver gives corner (null = interior), lane (abuts_laneway, null = no lane) and the nearest storeys set (new build 2 to 4; renovation 1 to 3), and the scene facts per option; (2) the fast read's checked view carries `{corner, lane}`; (3) the main loader draws corner or interior and lane or no lane at the mock's 2 storeys until the report is ready; the corner scene (TUNER_NB, CORNER_CITY, cityLayerCorner) is ported as engine data with a keyed engine getter; (4) pictures.ts reads the same resolver; (5) six page fixtures, the compare pairing, the mirror test, a dev-only lot override on the harness route, and a dated note in the standard.

Ruling: "the main loader, the renovation loader and the main viewer all draw this picture/ animation that matches this setup" and RR-1344: "we just don't know the max buidl size and best fit until the report is ready". RR-1347, operator, verbatim: "Everything the 3D main viewer does? ie the overhead view in teh corner - the animation it makes when it completes - the app should mirror the mock 100% - hence the settings on the mock to ensure it looks good an works". RR-1221: nothing is cut. RR-1238: sized at registration. RR-1329: existing components are reused.

Not in scope: the viewer drawing (cards B, C, D); the renovation loader (task-537); the report row `lot.laneway` (held, RR-0661 Q3); any option 5 or 6 switch-on.

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock, pinned by sha at this card's plan.

Size: R 77k (server 7k, corner engine and scene 21k, wiring 10k, loader tests 14k, resolver 5k, fixtures 12k, tool 8k), D 18k, G 5k, F 44k. Expected about 181,000; high about 211,000; stop 215,000. No split. Sized at registration, RR-1238; RR-1270 item 1.

Order (RR-1348): A (ADOPT.LOTSET), task-565, B (ADOPT.VIEWER-1), task-566, C (ADOPT.VIEWER-2), task-567, task-568, D (ADOPT.VIEWER-3), task-537. Cards 565 to 568 and B and C share ReportBinding.tsx and ReportPageHost.tsx, so they run one after another, and each is planned only after the one before it folds.

Ids claimed in the ledger: MF-161, round-304. FE ids are claimed at plan time.

Draft paths, which the planner confirms (no Files line is written at registration): src/lib/parcels/what-we-checked.ts, src/app/api/parcels/lookup/types.ts, src/lib/report-projection/read-stored.ts, src/lib/report-projection/pictures.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json and the census goldens, scripts/surfaces/_schema/report-page.json and the generator, mobile/src/lib/schemas.ts, mobile/src/lib/buildScene.ts, mobile/src/lib/buildFrame.ts, mobile/src/constants/buildAnimation.ts, mobile/src/constants/engine-port-record.json, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/hooks/useParcelLookup.ts, mobile/app/(auth)/report-compare.tsx, scripts/analysis/report-compare.mjs, tests/e2e/report-compare.measure.ts, src/tests/surfaces/report-compare.logic.test.ts, src/tests/fixtures/report-page/props/ (six new), src/tests/report-pictures.logic.test.ts, the mobile loader and parity tests, docs/specs/02-web-admin/mcadopt-standard.md.

Source: the scope grounder texts ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/SCOPE-GROUNDER-V7.txt (the 38 viewer behaviours W1 to W38 and their card lines), SCOPE-GROUNDER-K4.txt and COMPONENT-CHECK.txt in the same folder.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).

Files: src/lib/parcels/what-we-checked.ts, src/lib/parcels/lookup-flow.ts, src/app/api/parcels/lookup/types.ts, src/lib/report-projection/read-stored.ts, src/lib/report-projection/pictures.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, scripts/surfaces/_schema/census/contracts.json, docs/reports/generated/127-surface-registry.md, scripts/surfaces/_schema/report-page.json, scripts/surfaces/emit-mobile-surfaces.mjs, mobile/src/generated/surfaces/mobile_parcel_detail.json, scripts/steps/_schema/src-sql-ledger.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-lots/six-lots.json, mobile/src/lib/schemas.ts, mobile/src/lib/buildScene.ts, mobile/src/lib/buildFrame.ts, mobile/src/constants/buildAnimation.ts, mobile/src/constants/engine-port-record.json, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/app/(auth)/report-compare.tsx, scripts/analysis/report-compare.mjs, tests/e2e/report-compare.measure.ts, docs/specs/02-web-admin/mcadopt-standard.md, src/tests/report-lotset-mirror.logic.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/report-checked-producer.logic.test.ts, src/tests/parcel-lookup-gate.infra.test.ts, src/tests/fix-tune.logic.test.ts, src/tests/surfaces/report-compare.logic.test.ts, src/tests/surfaces/build-animation-content.logic.test.ts, mobile/__tests__/fixtures/engine/corner.parity.json, mobile/__tests__/engineParity.logic.test.ts, mobile/__tests__/buildFrame.logic.test.ts, mobile/__tests__/buildAnimation.behaviour.test.tsx, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/schemas.test.ts

## Acceptance criteria
- #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- #2 M2: applies; the switch subset's evidence from ADOPT.COMPARE for every option is regenerated at the current page-table sha and green, each failed pair fixed or ruled; the evidence is generated at the six-lot subset and the viewer settings: storeys 1 (paired to 2), 2 and 3 with 4 by server and headless-engine frames, lot i and c, lane 0 and 1, phone height s, m and l, width 390 and 360, text 100 and 130 (200 cut text accepted, standard rule 2), and state 0, rm and the data-poor states (RR-1347).
- #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the component draws.
- #4 M4: every field the component shows traces to the signed field table or a page-text key; no literal in a binding.
- #5 M5: lines added and removed in the three named source trees are reported, with the per-option drawing code it replaces named as deleted and the existing components named as reused.
- #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- #7 M7: the component is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- #8 The fast read's checked view carries `corner` and `lane` as boolean or null, nulled where centreline_dataset_version_when_enriched is NULL; a test pins the three states of each.
- #9 A null corner draws the interior loader; a null lane draws no lane strip; a lane lot draws the strip; the lane strip is no longer always drawn (buildScene.ts:755 default).
- #10 A corner lot draws the side street, the corner neighbours and the corner city layer as the mock's `LE` does (M:7462-7463); the neighbour list and city numbers are engine data; a keyed engine getter replaces the module constant (buildFrame.ts:38).
- #11 The loader's storeys stay at 2 until the report is ready; no storeys input reaches it before the page.
- #12 One resolver supplies corner, lane, storeys (nearest set) and roof to the loader, the picture facts, the scene facts and the renovation loader.
- #13 pictureFactsOf reads a null corner as interior (RR-1040), with tests for storeys 1, 4, 5 and null.
- #14 The response carries per-option scene facts as declared derived keys, fail closed to the saved picture when a fact is null; the page table and the generator declare them.
- #15 Six fixtures and the compare pairing exist; `notPairedReason` (report-compare.mjs:120) no longer answers "no app test page" for storeys 1 and 3, lot c or lane 1; the compare map pairs mock st 1 to 2, 2 to 2, 3 to 3 and writes it in the standard.
- #16 A mirror test over the six lots asserts the picture key, the concept set, the loader inputs, the renovation-loader version and the scene facts agree.
- #17 Frame tests at corner true and false and lane on and off exist for the loader, and engine parity covers the keyed instance.
- #18 The harness route (mobile/app/(auth)/report-compare.tsx) accepts dev-only lot, lane and storeys overrides over a captured page; a production bundle keeps none (the existing `__DEV__` form).
- #19 A dated note in mcadopt-standard.md adds the six-lot subset and the viewer settings list to cards whose drawing depends on the lot.
- #20 No option 5 or 6 or `lot.laneway` row is switched on by this card.
- #21 The checklist stages A to F are in the plan (RR-1242).

## Implementation Plan
Standard: docs/specs/02-web-admin/mcadopt-standard.md
Card: task-574 ADOPT.LOTSET (McAdopt). Board head 91b7b5b89, branch wf2/board. Every line cite below was re-read at that head.
Ids claimed: MF-161

0. Summary
The card does five things:
- The lot's corner and lane flags reach the phone loader on the fast read.
- The loader draws an interior or corner lot, with or without a lane, the way the mock's LE does.
- One resolver in pictures.ts supplies corner, lane, storeys and roof to the pictures, to new per-option scene facts on the response, to the loader, and (for 537 and 577) to the renovation loader.
- A six-lot table drives the comparison tool and a mirror test.
- The card draws no viewer (575 does).

1. Rules quoted first
Ruling: RR-1040 "if no corner lot designation or unknow - run the interior lot"
Ruling: RR-1329 "yes re-use existing components and never build any component from scratch unless no alternatives exist"
Ruling: RR-1301 "Garden Suite + House is hidden until turned on"
Ruling: RR-1238 "seperating a card after the plan"
- RR-1346 (MORNING-DECISIONS.md:7327-7328), operator, fragment: the main loader, the renovation loader and the main viewer all draw this picture/ animation that matches this setup. The answers that bind here:
  - 5: the main loader keeps its house and story and takes only corner and lane.
  - 6: the lane runs from parcels.abuts_laneway, and there is no lane where the flag is false or unknown.
  - 7: an unknown corner reads interior everywhere, the pictures included.
  - 8: the nearest picture set.
- RR-1344 (:7311-7312), operator, fragment: Beyond 4 stories always gets the 4 storey picture. So new builds use storeys 2 to 4, clamped. One storey exists only for renovations.
- RR-1347 (:7332-7333): the viewer mirrors the mock 100%. That is card 575 and card 576; this card supplies only their facts.
- RR-1348 (:7336-7340), orchestrator, reversible:
  - item 2: the saved picture is the fallback when a fact is unknown;
  - item 3: the first option is pitched (575);
  - item 5: a dev-only switch through the comparison page.
- RR-0661 Q3 and RR-1301: the Backs onto a laneway row stays held, and o5 and o6 stay hidden.
- RR-1221: nothing is cut. RR-1238: no split after the plan.
- McAdopt standard (mcadopt-standard.md):
  - section 1: the mock is the standard, and only the engine core enters the repo;
  - rules 1, 4, 5, 7 and 10 of section 2;
  - checklist A1-F1 of section 4;
  - M1-M7 of section 5.

2. What exists today (head 91b7b5b89)
Server:
- what-we-checked.ts:65-72: LotRow. LOT_SQL (:79-88) selects ravine and heritage with their lineage versions. It has no is_corner_lot, no abuts_laneway and no centreline stamp.
- lookup-flow.ts:66-75: readFastChecked builds the core tree from readWhatWeChecked, then runs `CheckedViewSchema.parse(view.checked)`. The fast checked view is sent only when `fast && page === null && !held` (:192).
- core.ts:125: CHECKED_KEYS = groups, dates, skip_after_ms, ready_ms, address, min_ms. strayKeys refuses any other key, so no lot fact can pass through core.
- types.ts:234-249: CheckedViewSchema (strict). ReportPageViewSchema at :212-226 holds images, concepts, sides, house and counts.
- read-stored.ts:56: `CASE WHEN centreline_dataset_version_when_enriched IS NULL THEN NULL ELSE is_corner_lot END AS is_corner_lot`. abuts_laneway is not read.
- migrations/191_parcels_accessory_columns.sql:15: abuts_laneway BOOLEAN NOT NULL DEFAULT false, written by scripts/enrich-centreline.js. So "unknown" exists only through the missing centreline stamp.
- pictures.ts:
  - :25 PictureFacts {corner, storeys, frontage_m, lot_size_m2, roof};
  - :40-47 clampStoreys;
  - :66-72 pictureFactsOf, which keeps a null corner null;
  - :86-90 renovationPictureStoreys.
  - src/lib/surfaces/report-images/select.ts:104: a null corner matches no corner rule and falls to the default set.
- lookup-flow.ts:159-187: pictureFacts come from readOrComputeLot. They are never stored (report-record.ts:89). images, concepts and sides are set on the page after mobilePageView (:180-184).
- contract_parcels_lookup.descriptor.json: the field_whitelist has 115 names. fix-tune.logic.test.ts pins 115 and the last three names. consumer-parcel-lookup.infra.test.ts:139-153 pins the census row equal to the descriptor, and the pick-by-name count equal to the whitelist length.

Phone:
- buildScene.ts:
  - :741 `__CORNER=false`, :742 `__CITYX=0`, :755 `let __LANE = true, __NBS = null`;
  - lane strip :782, side street :783, corner plinth :777, corner trees :811;
  - setters :939-943 (setCityX, setCorner, setLane, setNeighbours), with no app caller;
  - loaderEngine :966-968; glowOf :972-977, which uses BX0.
- buildFrame.ts:
  - :39 `const E = loaderEngine();` (the card and V7 say :38);
  - :48 destructures optionAt, turnStart, landAt, thetaAt, piecesAt;
  - :50 camAt;
  - :228 cityXmlOf;
  - :304-357 frameOf, with modelSVG and glowOf at :323.
- BuildAnimation.tsx:256 `frameOf(heldAt(t), undefined, sizeRef.current, room)`; :240 stillFrameOf(sceneW); :296 `cityXmlOf()`. Props are at :103-127; there is no lot prop.
- ReportPageHost.tsx:262-266 mounts the Stage. `checked` is in scope.
- buildAnimation.ts:349: CORNER {SIDE 6.0, WEST_SHIFT -22.8, VEIL 0.6}. No corner neighbours or corner city numbers exist.
- engineParity.logic.test.ts: scene configs include corner and nolane. It pins `want` toHaveLength(72) and the roles of scene.parity.json.

Tool:
- report-compare.mjs:
  - :24-32 SWITCHES;
  - :120 `if (layout.storeys !== '2' || layout.lot !== 'i' || layout.lane !== '0' || STATE_PAGE[layout.state] === null) return 'not paired: no app test page';`;
  - :125 appPageOf;
  - :433 testPagesOf.
- report-compare.tsx: spreads `globalThis.__REPORT_COMPARE__` into ReportPageHost inside `__DEV__`.
- report-compare.measure.ts: inputOf reads `props/<page>.mobile.json`.

Mock (M = small-pages-v9/report-phone-v34.html, sha256 156fcf35…f076):
- M:7462 `var LE = CORNER ? MKENG({ garden: 'back', corner: true, rows: LDR_ROWS }) : MKENG({ garden: 'back', rows: LDR_ROWS });`
- M:7463 `if (CORNER) { LE.setCorner(true); LE.setNeighbours(CW.TUNER_NB.corner); LE.setCityX(CW.CORNER_CITY.x0); }`
- M:6084: setLane(!!state.lane) per frame. M:7862: glowX `CORNER ? -15 * LS.LW : LS.BX0`. M:7868: cityLayerCorner when CORNER.
- CW block: M:5302-5497, 14,066 bytes. TUNER_NB is M:5304-5344. The mock's MKENG also defaults the lane to true.

3. Readers not changed (A2; plan-readers result: unexplained 0, section 9 of CHECKS)
- scripts/violations/generate-surface-registry.mjs: not changed, the registry writer reads the descriptors and rewrites the registry file on the Files line; its --check runs in the pre-commit list
- src/tests/surface-registry.infra.test.ts: not changed, pins the registry against the descriptors by regeneration; the registry and descriptor move together in C1 and C2
- mobile/app/(app)/[flight-job].tsx: not changed, imports flight schemas from schemas.ts; only the checked view and the page view gain optional keys
- mobile/app/(app)/flight-board.tsx: not changed, imports flight schemas from schemas.ts; only the checked view and the page view gain optional keys
- mobile/app/(app)/index.tsx: not changed, imports lead schemas from schemas.ts; only the checked view and the page view gain optional keys
- mobile/app/(app)/map.tsx: not changed, imports lead schemas from schemas.ts; only the checked view and the page view gain optional keys
- mobile/src/components/feed/FlightCard.tsx: not changed, imports feed schemas from schemas.ts; only the checked view and the page view gain optional keys
- mobile/src/components/feed/LeadCard.tsx: not changed, imports feed schemas from schemas.ts; only the checked view and the page view gain optional keys
- mobile/src/components/feed/LeadMapPane.tsx: not changed, imports feed schemas from schemas.ts; only the checked view and the page view gain optional keys
- mobile/src/components/feed/SearchPermitsSheet.tsx: not changed, imports search schemas from schemas.ts; only the checked view and the page view gain optional keys
- mobile/src/hooks/useFlightBoard.ts: not changed, imports flight schemas from schemas.ts; only the checked view and the page view gain optional keys
- mobile/src/hooks/useFlightJobDetail.ts: not changed, imports flight schemas from schemas.ts; only the checked view and the page view gain optional keys
- mobile/src/hooks/useLeadDetail.ts: not changed, imports lead schemas from schemas.ts; only the checked view and the page view gain optional keys
- mobile/src/hooks/useLeadFeed.ts: not changed, imports lead schemas from schemas.ts; only the checked view and the page view gain optional keys
- mobile/src/hooks/useSaveLead.ts: not changed, imports lead schemas from schemas.ts; only the checked view and the page view gain optional keys
- mobile/src/hooks/useSearchPermits.ts: not changed, imports search schemas from schemas.ts; only the checked view and the page view gain optional keys
- mobile/src/hooks/useTrackedLots.ts: not changed, imports schemas.ts and the lookup hook for tracked lots; it reads neither the checked view lot nor the scenes key
- mobile/src/lib/lotForm.ts: not changed, imports the lot form schema from schemas.ts, which this card does not touch
- mobile/src/lib/lotMap.ts: not changed, imports the lot map schema from schemas.ts, which this card does not touch
- mobile/src/lib/parcelCostFormat.ts: not changed, imports cost schemas from schemas.ts, which this card does not touch
- mobile/src/lib/parcelSearchMatch.ts: not changed, imports search schemas from schemas.ts, which this card does not touch
- mobile/src/lib/semiQuestion.ts: not changed, imports the semi question schema from schemas.ts, which this card does not touch
- mobile/app/(app)/parcel-tool/[parcelId].tsx: not changed, mounts ReportPageHost with its existing props; the host reads the lot from checked itself, so the call site keeps its shape
- mobile/src/hooks/useParcelLookup.ts: not changed, it already hands the whole checked view to the host (useParcelLookup.ts:214, :262-266); the lot rides inside that object, and the descriptor cites into this file stay put
- mobile/src/lib/buildSections.ts: not changed, it reads ENGINE_NUMBERS members and buildScene exports that keep their values; CORNER only gains members
- scripts/analysis/report-schema.mjs: not changed, it gates the page-table members it names; the new scene_facts member is read by emit-mobile-surfaces only, and report-schema --check runs at every commit
- scripts/analysis/src-sql-ledger.mjs: not changed, it parses LOT_SQL and PARCEL_SQL as written; its --write rewrites the ledger file, which is on the Files line
- scripts/surfaces/house-details-golden-capture.ts: not changed, captures the house details surface from shapes this card does not change; its --check runs in the wide run
- scripts/surfaces/lotmap-golden-capture.ts: not changed, captures the lot map surface from shapes this card does not change; its --check runs in the wide run
- scripts/surfaces/semi-question-golden-capture.ts: not changed, captures the semi question surface from shapes this card does not change; its --check runs in the wide run
- scripts/surfaces/report-page-capture.ts: not changed, its --write rewrites the page goldens whose fingerprint records the page-table sha; no new state is added (the six lots are a table, not pages)
- src/app/(maxbld)/parcel-tool/[parcelId]/page.tsx: not changed, the web report page reads the page view; the new optional scenes key and checked lot are ignored on the web
- src/app/admin/report-preview/goldens.ts: not changed, the admin preview lists the four-target page goldens; no golden is added and their values keep
- src/app/api/parcels/lookup/route.ts: not changed, the route parses the response with the schemas in types.ts; the schemas gain keys, the route code does not
- src/components/surfaces/web/sampleScene.ts: not changed, the web landing calls loaderEngine and thumbSVG, which stay as they are (the keyed getter is added beside them)
- src/lib/admin/report-preview-live/stored-page.ts: not changed, it calls readStoredPage, whose signature stays; the lot columns gain abuts_laneway only
- src/lib/parcels/consumer-lookup.ts: not changed, its pick-by-name projection of the parcel stays; the new keys sit in whatWeChecked and the page view
- src/lib/parcels/lot-form.ts: not changed, the lot form read does not use the checked view, the picture facts or the lot columns this card adds
- src/lib/parcels/lot-view-rule.ts: not changed, the lot view rule does not use the checked view, the picture facts or the lot columns this card adds
- src/lib/parcels/report-compute.ts: not changed, it calls readLotFacts and projectStoredPage with the same signatures; the columns gain abuts_laneway only
- src/lib/parcels/report-page.ts: not changed, it passes picture facts through by type; PictureFacts gains one lane member
- src/lib/parcels/report-record.ts: not changed, it carries picture facts by type and never stores them (report-record.ts:89); PictureFacts gains one lane member
- src/lib/parcels/tracked.ts: not changed, it uses lotAddress and picture facts by type, neither of which changes shape for it
- src/lib/placements/preview.ts: not changed, imports two report surface goldens for the ad preview; a rewrite by report-capture moves only fingerprint lines, the ad slots keep their values
- src/lib/report-projection/project.ts: not changed, it calls pictureFactsOf with the same arguments (project.ts:928); the corner and lane reading moves inside pictures.ts
- src/lib/surfaces/maxbld-landing.ts: not changed, it imports the citywide helpers of what-we-checked.ts, which this card does not change
- src/lib/surfaces/report/data.ts: not changed, it reads the page-table members it names; the new scene_facts member is not one of them
- mobile/__tests__/reportPage.behaviour.test.tsx: not changed, reads the props fixtures by name; their existing members keep their values and the loader slice keys stay
- mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx: not changed, reads page_v21 and ready by name; those fixtures change only in fingerprint lines
- mobile/__tests__/reportScreen.mount.behaviour.test.tsx: not changed, reads page_v21 and ready by name; those fixtures change only in fingerprint lines
- mobile/__tests__/reportScreens.golden.test.ts: not changed, its PAGE_STATES list (reportScreens.golden.test.ts:32) stays because no page state is added; the props values keep
- mobile/__tests__/useParcelLookup.test.ts: not changed, the hook is not changed and page_v21 changes only in its fingerprint line
- mobile/__tests__/buildScene.logic.test.ts: not changed, pins loaderEngine and the interior engine numbers, which keep their values; the corner instance is tested in engineParity
- mobile/__tests__/flightCardSwipe.ui.test.tsx: not changed, imports flight schemas from schemas.ts, which keep their shape
- mobile/__tests__/lotForm.test.ts: not changed, imports the lot form schema, which this card does not touch
- mobile/__tests__/lotMapScreens.golden.test.ts: not changed, the lot map goldens come from schemas this card does not touch
- mobile/__tests__/parcelCostFormat.test.ts: not changed, imports cost schemas, which this card does not touch
- mobile/__tests__/parcelSearchMatch.test.ts: not changed, imports search schemas, which this card does not touch
- mobile/__tests__/semiQuestionPage.behaviour.test.tsx: not changed, imports the semi question schema, which this card does not touch
- mobile/__tests__/semiQuestionScreens.golden.test.ts: not changed, the semi question goldens come from schemas this card does not touch
- mobile/__tests__/trackedScreens.golden.test.ts: not changed, the tracked goldens come from schemas this card does not touch
- mobile/__tests__/useFlightBoard.test.ts: not changed, imports flight schemas, which this card does not touch
- mobile/__tests__/useLeadFeed.test.ts: not changed, imports lead schemas, which this card does not touch
- src/tests/admin-report-preview-live.logic.test.ts: not changed, names report-page.json for members other than scene_facts; the preview keeps its page
- src/tests/biome-config.logic.test.ts: not changed, names buildScene.ts in the lint config list; the file keeps its path
- src/tests/consumer-parcel-lookup.infra.test.ts: not changed, pins census row equal to the descriptor and the whitelist count to its sentence; both files move together in C1 and C2
- src/tests/consumer-parcel-lookup-legacy-hide.logic.test.ts: not changed, checks hidden legacy fields of the response; the new keys are not legacy fields
- src/tests/customer-report-read.logic.test.ts: not changed, pins the customer read statement count (15) and lookup-flow text it names; PARCEL_SQL stays one statement
- src/tests/gate-consumer-registry.infra.test.ts: not changed, names the ledger file path; the ledger is rewritten by its own writer and checked by --check
- src/tests/hooks-composition.infra.test.ts: not changed, names a page golden path in the hook list; the path stays and only its fingerprint line moves
- src/tests/media-contract.logic.test.ts: not changed, names report-page.json for its picture members, which this card does not change
- src/tests/non-null-assertion-comment.logic.test.ts: not changed, scans ReportBinding.tsx for bare non-null assertions; the one added type member adds none
- src/tests/parcel-cost-scenario.logic.test.ts: not changed, names report-page.json for its cost members, which this card does not change
- src/tests/parcel-lot-view.logic.test.ts: not changed, pins the lot view of the response, which this card does not change
- src/tests/parcel-tool-meter.logic.test.ts: not changed, pins the meter lines of the lookup route, which this card does not change
- src/tests/parcels-lookup-page.logic.test.ts: not changed, checks the page key of the response; scenes is optional and absent on its inputs
- src/tests/placements-preview.logic.test.ts: not changed, names page fixtures for ad placements; their placements keep their values
- src/tests/report-mock-manifest.logic.test.ts: not changed, pins the manifest against the field table; no binding is added by this card
- src/tests/report-page-expiry-floor.logic.test.ts: not changed, pins signed picture expiry in page fixtures; the pictures keep their values
- src/tests/report-roof-pair.logic.test.ts: not changed, names report-page.json for the roof pair rows, which this card does not change
- src/tests/report-schema.logic.test.ts: not changed, runs the RS gates on fixtures of its own; the gates keep their ids and counts
- src/tests/spec-notes-1b.logic.test.ts: not changed, pins dated notes in other specs; the McAdopt standard note is not one of them
- src/tests/supabase-report-media-signer.security.test.ts: not changed, pins the media signer, which this card does not call
- src/tests/factories.ts: not changed, the shared factories build parcels rows; the two read columns already exist in them or default to null
- src/tests/parcel-lot-form.logic.test.ts: not changed, tests the lot form read, which this card does not change
- src/tests/parcels-tracked.infra.test.ts: not changed, tests the tracked lots read, which keeps its picture facts by type
- src/tests/report-categories.logic.test.ts: not changed, tests the category chips, which this card does not change
- src/tests/report-compute-owner-input.logic.test.ts: not changed, tests owner inputs in the compute; readLotFacts keeps its signature
- src/tests/report-compute-phases.logic.test.ts: not changed, tests compute phases; readLotFacts keeps its signature
- src/tests/report-house-details-flags.logic.test.ts: not changed, tests the house details flags, which this card does not change
- src/tests/report-lot-size-rule.logic.test.ts: not changed, calls lotLines, whose keys stay; the lot facts are read beside the lines
- src/tests/report-neighbours.logic.test.ts: not changed, imports DECIDED_COA_PATTERN, which stays
- src/tests/report-pictures.property.test.ts: not changed, its properties pass facts to select directly; a boolean corner keeps every property true
- src/tests/report-record.infra.test.ts: not changed, the record carries picture facts by type; a missing lane reads no lane
- src/tests/report-record.logic.test.ts: not changed, the record carries picture facts by type; a missing lane reads no lane
- src/tests/surfaces/: not changed, surface tests that read changed files as text or by import for members this card keeps; the whole web suite runs at the first edit and at the station
- src/tests/backlog/: not changed, lane tool tests that name these paths as sample strings in their own fixtures; no tool behaviour changes
- src/tests/db/: not changed, live database tests run under test:db only; this card adds no table and no write, and reads two existing columns
- src/tests/property/: not changed, property tests of the compare tool and counts; the compare tests on the Files line carry the new pairing pins
- src/tests/mctest/: not changed, the sweep names page_v21 by path; the fixture keeps its path and members
- src/tests/steps/compute_maxbld_scenarios/: not changed, the step tests name a shared fixture path; this card writes no step and no scenario column
- src/tests/fixtures/surfaces/: not changed, surface state goldens of other surfaces; only the report folder may move and it is on the Files line
- src/tests/fixtures/layer3/: not changed, layer3 golden-25 inputs and expectations of the engine; this card reads no layer3 field
- src/tests/fixtures/cost/: not changed, cost goldens of the scenario areas; this card reads no cost field
- mobile/__tests__/fixtures/: not changed, phone goldens and engine parity files of other surfaces and the interior engine; the corner parity is a new file on the Files line
- docs/reports/golden/link_massing/: not changed, massing link goldens that name parcels columns; this card writes no parcels column
- tests/e2e/: not changed, browser journeys read the lookup response by key; the new keys are optional and the compare spec is on the Files line

4. Design, acceptance line by line

A8: the checked view carries the lot.
- LOT_SQL (what-we-checked.ts:79) gains `p.is_corner_lot, p.abuts_laneway, p.centreline_dataset_version_when_enriched`, and LotRow gains those three members.
- readOnce returns `{ ...paced(...), lot: lotFactsOf(row) }`. The type is CheckedRead = WhatWeChecked & { lot: LotFacts }.
- readFastChecked strips `lot` before buildTree, since core refuses stray keys (core.ts:125). It parses the view, then returns `{ ...checked, lot }`.
- CheckedViewSchema (types.ts:234) gains `lot: z.object({ corner: z.boolean().nullable(), lane: z.boolean().nullable() }).strict()`. It is required on the server.
- The mobile mirror (schemas.ts:494-504) adds the same shape as `.optional()`, so an older server still parses.
- The ReportBinding.tsx:84-87 hand type adds `lot?: { corner: boolean | null; lane: boolean | null }`.
- lotFactsOf(columns) in pictures.ts returns null for both flags when the centreline stamp is null. Otherwise it returns the stored booleans. This is the read-stored.ts:56 rule written once in TS. The rule's sources:
  - abuts_laneway is NOT NULL, so "unknown" means the stamp is missing;
  - is_corner_lot is written by the same centreline step.

A9: unknown corner draws interior, unknown lane draws no lane.
- The phone reads `lot?.corner === true` and `lot?.lane === true` in one helper in buildFrame (drawLotOf). The mirror test (T21) pins it equal to the server's drawLot.
- The loader's engine instance always gets setLane(drawn lane). The buildScene.ts:755 default stays true for parity with the mock and for the web landing, which keeps loaderEngine. The loader never uses that default.

A10: the corner engine.
- buildAnimation.ts CORNER gains the numbers the port needs:
  - CITY {i: 0, j: 0, lots: [13, 14, 15]};
  - NB_LIMITS;
  - SHIFT stays WEST_SHIFT -22.8.
- buildScene.ts gains three typed ports from mock CW (M:5302-5497):
  - cornerNeighbours(), the port of TUNER_NB.neighboursFor(nb, 'corner'), M:5304-5344;
  - cityLayerCorner(), the procedural corner city layer seeded by BUILD_CITY.seed and cached, M:5349-5471;
  - glowXOf(corner), returning -15 * LW for a corner and BX0 otherwise (M:7862).
- buildScene.ts also gains `engineFor({ corner, lane })`, a four-key cache:
  - a corner instance is `makeEngine({ garden: 'back', corner: true })` with setCorner(true), setNeighbours(cornerNeighbours()) and setCityX(BX0 + 15 * LW), as at M:7462-7463;
  - every instance gets setLane(lane).
- loaderEngine (:966) is unchanged; the landing, thumbSVG and glowOf use it.
- buildFrame.ts:39 `const E = loaderEngine()` becomes a timing instance (engineFor interior, no lane) for the timing functions only: optionAt, turnStart, landAt, thetaAt, piecesAt and marks. T13 proves the timing is the same on all four keys.
- camAt, the modelSVG call in frameOf (:323), the glow x, cityXmlOf (:228) and stillFrameOf take a `lot` argument and use engineFor(lot). On a corner, cityXmlOf wraps cityLayerCorner.
- Mock source enters only as typed code with its sha in engine-port-record.json. The new files[] entry:
  - role "corner";
  - the v34 path, bytes 5143058 and its sha256;
  - lines 5302-5497;
  - portedTo buildScene.ts and buildAnimation.ts.
  No mock file is copied (FE-48). Any ADOPT INTO marker is stripped.

A11: storeys stay at 2 before the page.
- BuildAnimation gets no storeys input; the props gain only `lot`. The mock's storeys input to the loader (M:7460) is not ported, as ruled by answer 5.
- T17 asserts that frames are identical for any page storeys, and that BuildAnimationProps has no storeys key.

A12: one resolver, in pictures.ts:
- lotFactsOf(columns) returns {corner, lane}, each boolean or null;
- drawLot(facts) returns {corner, lane} as booleans, with null read as false;
- newBuildStoreys(n) = clampStoreys(n), so below 2 reads 2 and above 4 reads 4;
- renoLoaderStoreys(entered) = min(max(ceil(v), 1), 3), per RR-1039 and the mock's storeysPick M:6450;
- the existing renovationPictureStoreys (:86) stays;
- sceneFactsOf(pictureFacts) gives per option {corner, lane, storeys, roof}.
Callers: readOnce (A8), pictureFactsOf (A13), lookup-flow scenes (A14), and the mirror test (A16). Tasks 537 and 577 import renoLoaderStoreys and drawLot from the same module, through the slice data (section 8).

A13: pictures.
- pictureFactsOf (:66-72) reads corner through lotFactsOf and drawLot, so null reads false (interior). It adds `lane` the same way, which means PictureFacts gains `lane: boolean`.
- read-stored PARCEL_SQL adds `CASE WHEN centreline_dataset_version_when_enriched IS NULL THEN NULL ELSE abuts_laneway END AS abuts_laneway`, and PARCEL_COLUMNS adds abuts_laneway. It is still one statement, so customer-report-read keeps its count of 15. The SQL ledger fingerprints move and are rewritten by src-sql-ledger.mjs --write.
- Re-pin in report-pictures.logic.test.ts:101-103: a null corner now reads false.
- New cases in the same file pin the storeys picture set for 1, 4, 5 and null: 2, 4, 4 and null.

A14: scene facts on the response.
- lookup-flow.ts sets `page.scenes = scenesOf(pictureFacts)` after mobilePageView, beside images (:180-184), whenever the page and pictureFacts both exist, including on the fast stored path.
- The shape of one entry, by option id, for 575 to read:
  `scenes: Record<OptionId, { corner: boolean; lane: boolean; storeys: number | null; roof: string | null }>`
- corner and lane are always drawn booleans, since unknown reads interior and no lane (answers 6 and 7).
- storeys:
  - new builds o1-o8: newBuildStoreys(raw), 2 to 4, null when there is no raw value;
  - renovations o9-o13: renoLoaderStoreys(entered), 1 to 3, null when there is no entry.
- roof: the option's roof id, null when unknown.
- Fail closed: a null storeys or roof means 575 draws the saved picture (RR-1348 item 2, B8). So does an absent scenes key.
- ReportPageViewSchema (types.ts:212) and the mobile page schema gain `scenes` as optional.
- report-page.json gains a top-level member `scene_facts` with:
  - `keys` ["corner", "lane", "storeys", "roof"];
  - `new_build_storeys` {min: 2, max: 4};
  - `renovation_storeys` {min: 1, max: 3};
  - `fallback` "saved_picture".
  The resolver reads its bounds from there (fe.47, tunables are data).
- emit-mobile-surfaces.mjs carries it into the mobile_parcel_detail slice, as the loader rows already are (:127-131). checkSceneFacts mirrors checkLoader (:141).
- Moving report-page.json moves the page fingerprints. Generated moves, all one line each:
  - the 40 goldens in src/tests/fixtures/report-page/, plus the props fixtures whose fingerprint records the table sha;
  - web_landing.sample.json;
  - drawnSha in report-compare;
  - the report surface goldens if report-capture records the sha.
  Every one is rewritten by its writer (section 7).
- The descriptor whitelist gains lot, corner, lane (C1), scenes and roof (C2); storeys is already listed. The pick-by-name count goes 115 → 118 (C1) → 120 (C2). The census twin and the 127 registry move in the same commits.
- Check against V7's card B lines:
  - B8: 575 draws o1-o4 from these facts, with saved-picture fallback on null;
  - B10: corner and lane booleans per option;
  - B15: six lots × N 2, 3, 4 come from six-lots.json;
  - B19: 575 adds the A4 frame text for the scene keys; this card declares the member and the rules, and B19 reuses them.

A15: the six lots and pairing.
- src/tests/fixtures/report-lots/six-lots.json has six rows, each {id, mock: {st, lot, lane}, app: {page, corner, lane, storeys}}:
  - (st1, i, 0) → page_v21, false, false, 2;
  - (st1, c, 1) → page_v21, true, true, 2;
  - (st2, i, 1) → page_v21, false, true, 2;
  - (st2, c, 0) → page_v21, true, false, 2;
  - (st3, i, 0) → page_v21, false, false, 3;
  - (st3, c, 1) → page_v21, true, true, 3.
  The renovation pairing uses page_renovation with the entered storeys equal to st.
- These are overrides over a captured page, not new 700 KB page files. The six props pages would have added about 4.2 MB.
- report-compare.mjs:
  - notPairedReason (:120) pairs any layout whose (storeys, lot, lane) is a six-lots row, and still answers not paired for the rest;
  - appPageOf returns {page, override};
  - mockQuery keeps st, lot and lane;
  - a STOREYS_MAP {1: 2, 2: 2, 3: 3} for new builds;
  - testPagesOf hashes six-lots.json.
- The measure spec's inputOf adds `override` to the harness input.

A16: the mirror test, src/tests/report-lotset-mirror.logic.test.ts. For each of the six lots it builds the server facts from the row and asserts all of these agree:
- the picture key from select (corner and storeys set);
- the concept set (nearest storeys set);
- the loader inputs, i.e. the phone drawLotOf and the engineFor key;
- renoLoaderStoreys and renovationPictureStoreys (picture = clamp of loader);
- sceneFactsOf.
It imports the phone modules through vi.mock path mapping, as src/tests/property/buildFrame.property.test.ts:22-24 does.

A17: frame tests.
- buildFrame.logic.test.ts gets frameOf at four keys: corner true or false, lane on or off.
- engineParity gets a corner describe reading corner.parity.json. It is a NEW file, so scene.parity.json, its 72 frames and its roles pin are untouched.
- The corner parity hashes are generated by a scratch generator outside the repo. It runs the v34 CW block and MKENG in a vm, as ~/Buildo-scratch/lanes-20261222/mcadoptengine/gen-parity.mjs does, refusing on a sha mismatch. Its sha goes in engine-port-record `generator`.

A18: harness overrides.
- report-compare.tsx reads `f.override` ({corner, lane, storeys}) inside the `__DEV__` branch.
- It applies corner and lane to `checked.lot`. It applies all three to `view.page.scenes[*]` where scenes exist (575 reads them).
- The text rows keep the base page's values (section 10, NOTES).
- The production bundle keeps only the redirect. The Hermes export check from task-562 is re-run.

A19: a dated note in mcadopt-standard.md section 2 rule 1. A card whose drawing depends on the lot runs the six-lot subset of src/tests/fixtures/report-lots/six-lots.json and lists the viewer settings: storeys, lot, lane, and later roof and option.

A20: ready, accepted, o5, o6 and lot.laneway are untouched. T23 asserts this from report-page.json.

A21: checklist A to F is in section 12.

5. Tests (red before, green after, through the real code; each with a planted change that turns it red)
T1 src/tests/report-checked-producer.logic.test.ts "readWhatWeChecked carries the lot's corner and lane, null without the centreline stamp"
- Asserts: with the fake DB lot, w.lot is {corner: true, lane: false}; with a null stamp it is {corner: null, lane: null}.
- Red: before C1, w.lot is undefined. Plant: drop the stamp check.
T2 the same file, "the lot key never reaches core: the paced lines are unchanged"
- Asserts: the groups and dates deep-equal the prior output.
- Plant: pass lot into buildTree, and the core refusal turns it red.
T3 src/tests/parcel-lookup-gate.infra.test.ts "fast=1 sends whatWeChecked.lot as read"
- Asserts: the three states of each flag.
- Red: the key is absent before C1. Plant: send drawLot instead of the raw facts.
T4 the same file, "a stray key inside whatWeChecked.lot is refused (strict) and the view is null with its problem"
- Plant: drop .strict().
T5 src/tests/fix-tune.logic.test.ts "the whitelist count and last names"
- Re-pinned to 118 and ['corner', 'lane', 'lot'] order as appended in C1; to 120 in C2.
- Red: the old pin fails at each step. Two re-pins (trap 1).
T6 mobile/__tests__/schemas.test.ts "the checked view parses with and without lot; scenes optional"
- Plant: make lot required on the phone.
T7 src/tests/report-pictures.logic.test.ts:101 re-pin "corner true, false and null, as read": null now reads false (RR-1040).
- Red: the current test expects null. Plant: revert to typeof.
T8 the same file, "storeys 1, 4, 5 and null pick sets 2, 4, 4 and none". Plant: clamp max 3.
T9 the same file, "lane true, false and null without the stamp read true, false and false". Plant: lane read raw.
T10 the same file, "sceneFactsOf: booleans for corner and lane, storeys 2-4 for o1-o8 and 1-3 for o9-o13, null storeys or roof kept null"
- Plant: clamp renovations to 2.
T11 src/tests/surfaces/build-animation-content.logic.test.ts "the slice carries scene_facts; checkSceneFacts refuses a bad member"
- Asserts: buildOutputs on a copy with a planted member throws.
- Plant: skip the check.
T12 mobile/__tests__/engineParity.logic.test.ts "corner instance equals the mock (corner.parity.json): neighbours, corner city layer and frames at corner true/false x lane on/off"
- Plant: WEST_SHIFT -22.7.
T13 the same file, "timing is key-independent: marks, landAt and optionAt equal on all four engineFor keys". Plant: corner start offset.
T14 the same file, "engine-port-record names the corner role with the v34 sha and the CW lines". Plant: wrong bytes.
T15 mobile/__tests__/buildFrame.logic.test.ts "corner false: no side street, interior neighbours, interior city; corner true: side street, corner neighbours, corner city, glow x -15 LW"
- Red: before C4 there is no lot argument.
T16 the same file, "lane false and null: no lane strip; lane true: the strip". Plant: setLane omitted, which leaves the default true.
T17 the same file, "frames identical for any page storeys; no storeys input". Plant: read storeys from rows.
T18 mobile/__tests__/buildAnimation.behaviour.test.tsx "the stage passes its lot to frameOf, cityXmlOf and stillFrameOf (Reduce Motion)". Plant: drop it in the still path.
T19 mobile/__tests__/reportChecked.behaviour.test.tsx "the host hands checked.lot to the stage; a checked view without lot draws interior, no lane". Plant: default lane true.
T20 the same file, "a corner lot's loader draws the corner city layer through the host". Plant: the host drops lot.
T21 src/tests/report-lotset-mirror.logic.test.ts "six lots: picture key, concept set, loader key, renovation loader and picture storeys, scene facts agree"
- Plant: the phone drawLotOf reading `!== false`.
T22 the same file, "unknown corner and lane read interior and no lane on server and phone". Plant: the server drawLot keeps null.
T23 the same file, "ready, accepted, o5, o6 and lot.laneway unchanged". Plant: add o6 to ready.
T24 src/tests/surfaces/report-compare.logic.test.ts:145 and :214 re-pin
- lot c with lane 1 at st 1 pairs. A layout outside the six (st 3, i, 1) still answers "not paired: no app test page".
- appPageOf returns the override; STOREYS_MAP is {1: 2, 2: 2, 3: 3}.
- Plant: map st 1 to 1.
T25 the same file, "testPagesOf hashes six-lots.json". Plant: drop it.
T26 the same file, "the harness route applies override only under __DEV__"
- A text test of report-compare.tsx (the override read sits inside the `if (__DEV__)` block), plus the export check in section 6.
- Plant: move the read above the branch.

6. Commits (each green; size = check-lane-close --review-diff running total)
C0 (records; size about 12,000; total 12,000):
- the prereg scripts/analysis/bylaw-validation/coa-expected/prereg-MF-161-1.json naming T1-T26;
- the lane's NEXT.md with this checklist;
- the panel record.
C1 (server lot facts; T1-T6; about 34,000; total 46,000):
- pictures.ts lotFactsOf and drawLot;
- what-we-checked.ts, lookup-flow.ts and types.ts CheckedViewSchema;
- schemas.ts and the ReportBinding type;
- the descriptor, census and 127 registry (+3 names);
- the ledger;
- fix-tune to 118.
C2 (resolver, scenes, page member; T7-T11; about 48,000; total 94,000):
- pictures.ts newBuildStoreys, renoLoaderStoreys, sceneFactsOf and pictureFactsOf;
- read-stored abuts_laneway, the ledger, lookup-flow scenes, types and schemas scenes;
- report-page.json scene_facts;
- emit plus checkSceneFacts and the slice;
- the page goldens and props fingerprints, web_landing.sample.json, and the report surface goldens if stale;
- the descriptor, census and registry (+2);
- fix-tune to 120.
C3 (corner engine; T12-T14; about 42,000; total 136,000):
- buildAnimation.ts numbers;
- buildScene.ts cornerNeighbours, cityLayerCorner, glowXOf and engineFor;
- engine-port-record.json;
- corner.parity.json and the engineParity tests.
C4 (loader wiring; T15-T20; about 24,000; total 160,000):
- buildFrame.ts keyed;
- BuildAnimation.tsx lot prop;
- ReportPageHost.tsx `lot={checked.lot}`.
C5 (six lots, pairing, harness, mirror; T21-T26; about 22,000; total 182,000):
- six-lots.json;
- report-compare.mjs and the measure spec;
- the report-compare.tsx override;
- the mirror test;
- report-compare tests.
C6 (standard note A19 and M2 evidence; about 6,000; total 188,000).
Review fix allowance: about 12,000, total 200,000. Against 181,000 expected and the 215,000 stop: under the stop, about 10% over expected.
Each test id lands with its red evidence (docs/reports/red-evidence/MF-161/) in the same commit. No row id appears in a commit message (B4, trap 3).

7. Generated files that move: writer, check, changed-line evidence
- scripts/steps/_schema/src-sql-ledger.json:
  - writer `node scripts/analysis/src-sql-ledger.mjs --write`; check `--check`;
  - evidence: git diff --numstat shows fingerprint lines only for the two files (C1, C2).
- mobile/src/generated/surfaces/mobile_parcel_detail.json:
  - writer `node scripts/surfaces/emit-mobile-surfaces.mjs`; check `--check` (GEN-STALE);
  - evidence: the diff is the scene_facts member and the input_sha line.
- src/tests/fixtures/report-page/ and web_landing.sample.json:
  - writer `npx tsx scripts/surfaces/report-page-capture.ts`; check `--check`;
  - evidence: a numstat over the 41 goldens plus props with only fingerprint lines (a grep of the diff for lines other than "sha" is empty).
- src/tests/fixtures/surfaces/report/:
  - writer `npx tsx scripts/surfaces/report-capture.ts`; check `--check`;
  - it is moved only if --check reports stale after C2, with the same evidence form.
- docs/reports/generated/127-surface-registry.md:
  - writer `node scripts/violations/generate-surface-registry.mjs`; check `--check` (pre-commit list);
  - evidence: the C-001 row line only.
- scripts/surfaces/_schema/census/contracts.json is the census twin of the descriptor, edited with it and pinned equal by consumer-parcel-lookup.infra.test.ts:139-141. If a census writer exists, the lane uses it. I found none (section 10).
- The report-compare evidence (M2) is written by the tool into the lane's evidence folder, current to the new drawnSha.

8. Lane process, in order
1. Before the first edit, the wide related run, i.e. the suites that caught 569, 573 and 572:
   - the phone suite (mobile-typecheck and mobile-tests through the push station's named steps, never by calling the root runner or joining its name, rule 18);
   - the web suite files src/tests/surfaces/ (surface-conformance C-2b caught 572), src/tests/consumer-parcel-lookup.infra.test.ts, src/tests/fix-tune.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/parcel-lookup-gate.infra.test.ts and src/tests/property/;
   - engineParity (it caught 572 at b7c745fd7);
   - report-schema.mjs --check (M3 first record).
   Names that the lane guard blocks are split in the environment and rejoined in node.
2. Pins that move, named before the first edit:
   - fix-tune 115 → 118 → 120;
   - report-pictures.logic.test.ts:101-103;
   - report-compare.logic.test.ts:145 and :214;
   - the 41 page fingerprints and the props fingerprints;
   - the ledger fingerprints, the slice input_sha and the 127 registry row.
   No count pin moves: report-page.logic.test.ts:1519 stays 48, reportScreens.golden PAGE_STATES stays, and engineParity's 72 stays.
3. Commits C1-C6 in order, each with its wide related run and the pin route (pre-commit pin-tests).
4. The station suite runs before the review inputs. The station runs at the head of C6.
5. Review inputs: one commit.
6. Review-fix rule: the reviewer file is committed before any fix (E3). The fixes are one commit, red then green, with the fix commit's files taken from git (E4).
7. After the review inputs, no commit under a covered path except that one fix commit. Then the station runs again on the fix commit.
8. Close, fold dry run, fold by the tool, queue row BUILT. No board write after the push line (E5, E6).

9. What the operator sees on the phone after this card
He will see:
- An interior lot's loader with no lane strip (today it always draws one).
- A lane lot with the strip.
- A corner lot with the side street, corner neighbours, the corner city layer and the glow shifted as in the mock.
- An unknown lot drawn as interior with no lane.
- The loader house still at 2 storeys until the report is ready.
- The pictures on an unknown-corner lot taken from the interior set.
- On the dev comparison page, the six sample lots switchable by override.
He will not yet see:
- the live 3D resting model in the main viewer (575);
- the overhead circle, motion and completion animation (576);
- the renovation scenes (577 and 537);
- one-storey neighbours in the loader (the mock's L_NB, section 10);
- o5 or o6.

10. Hand-overs
- 575: reads page.scenes (shape in A14) and slice scene_facts. It adds the A4 frame text (B19), the parity per six lots × N 2-4 under mobile/__tests__/fixtures/engine/ from six-lots.json (B15), and the first pitched option (B9).
- 576: uses engineFor(lot) and glowXOf for the overhead and motion.
- 577: the renovation data module imports renoLoaderStoreys and drawLot (D8). Since the phone cannot import src/lib, 577 carries them as slice data, as scene_facts.renovation_storeys does, with the mirror test extended.
- 565 (#11, #12): the corner and lane flags on the lot rows read lotFactsOf.
- 537 (#8): corner comes from lotFactsOf/drawLot (unknown → interior), and its engine comes from engineFor. (#10): the mirror test T21 gains the renovation loader version when 537 lands.

11. Spec rules that bind
- Spec 136:
  - fe.05: the server formats and the UI does no maths; storeys clamping is server-side and the phone reads booleans;
  - fe.06: never a 0;
  - fe.18: closed sources;
  - fe.34: one page contract;
  - fe.39: engine inputs bind;
  - fe.42: the drawing is server-built and the saved picture is the fallback;
  - fe.47: tunables are data (scene_facts bounds);
  - fe.48: no scratch mock in the repo;
  - fe.54: a visible state for every failure (a null lot draws interior; a thrown frame keeps onFailed);
  - fe.69: a new response key travels in the page (scenes follows the concepts form).
- Spec 132 (step standard): no step is changed. The SQL ledger (Spec 122 §6.6.1) is regenerated.
- Spec 126 §0b item 8: only engine code enters, typed.
- Spec 137 §7: lane life 7.1-7.5, and the known traps of 7.6, below.

12. Checklist A to F (section 4 of the standard)
- A1: met, at registration (expected 181,000, high 211,000, stop 215,000; RR-1348); section 6 re-measures. Result: estimate 200,000, under the stop.
- A2: met, section 3. Result: plan-readers unexplained 0.
- A3: met, by Ids claimed MF-161. Result: confirmed free by the orchestrator at registration (not re-run here).
- A4: met, by V7 and K4 at 91b7b5b89. Result: choices are in NOTES with defaults.
- A5: met. Result: the Spec 137 7.6 text sha is the one quoted below.
- B1: met, section 3. Result: every not-changed line traced by reading; folder lines only for test, golden and count groups.
- B2: met, section 7. Result: six writers, run in C1/C2 order.
- B3: met, the Files line. Result: plain paths, no queue file, no new spec path.
- B4: met, section 6. Result: ids with red evidence in their commit, none in messages.
- B5: met, section 6 and NOTES. Result: no split.
- B6: not applicable. Result: no migration and no database step.
- B7: met, CHECKS. Result: tool form.
- B8: met. Result: no queue-file or card-file cite.
- B9: met. Result: no prereg rule id is used; FE ids are named in words.
- B10: not applicable. Result: no migration.
- C1: owed, to the orchestrator. Result: lens prompt measured at the review step.
- C2: met for plan-readers. Result: plan-prep dry run owed to the orchestrator.
- C3: owed. Result: seat questions are section 3 of the standard, unchanged.
- C4 to C6, and D1 to D5: owed, orchestrator steps. Result: open.
- E1: section 8 step 1. Result: planned.
- E2: met. Result: departures go to a grounder.
- E3: section 8 steps 4-6. Result: planned.
- E4: section 8 step 6. Result: planned.
- E5: section 8 step 8. Result: planned.
- E6: section 8 step 8. Result: planned.
- F1: met. Result: counts from files; unverified items in NOTES.

13. Fixed acceptance lines
- M1: met. This plan answers trap 15 and applies the standard whole (sections 1, 11, 12).
- M2: met at C6. The comparison tool runs the six-lot subset with text 100/130 over three viewports, current to the new drawnSha. Each failed pair is fixed or ruled.
- M3: met. report-schema.mjs --check is green at the first step and at close. RS-13 strict holds for no new option, since the card touches no option's elements, and RS-14 holds.
- M4: met. No shown field is added. scenes is engine input, declared in report-page.json and the descriptor; it is not display text.
- M5: owed at close. Lines added and removed in mobile/src, src/lib and src/components. Deleted: none planned. Reused: makeEngine, the setters, clampStoreys, renovationPictureStoreys, the loader-slice member form, the harness route and the compare tool.
- M6: owed to the orchestrator, both seats.
- M7: met. No mock page, mock text or trial data. The corner port is engine code and parity hashes only.

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: applies, fix-tune is re-pinned at C1 (118) and again at C2 (120), both re-pins named in section 6
2: applies, every generated output with its writer and check is in section 7 and on the Files line
3: applies, commit messages name rows in words; ids sit only in the prereg file (section 6)
4: applies, every cite was re-read at 91b7b5b89; no running lane changes these files (all four lanes merged)
5: applies, the scene_facts member moves every page golden and props fingerprint and the landing sample (section 7)
6: not applicable, no new file falls under the chk3 component globs of docs/reports/policy/policy-config.json
7: applies, every red test and count pin is in section 5 and section 8 step 2, found by grep
8: applies, corner and lane read parcels.is_corner_lot and abuts_laneway, holding a value only with the centreline stamp (A8)
9: applies, the props member carried over by the capture keeps its writer reportScreens.golden in REPORT_PROPS_WRITE mode; no props value changes
10: applies, the Files list is written once in the Description
11: applies, the review record and fix check are written once and last; a re-issue takes the next number
12: applies, the loader stage keeps its box at 375px and tablet; the corner and lane change only the drawing inside it (section 9)
13: not applicable, no no-value or placeholder copy is added; a null fact draws interior or the saved picture
14: applies, the earlier fold items carried for this card are the V7 card A lines A8-A21, all in section 4
15: applies, the McAdopt standard is applied whole in sections 1, 11, 12 and 13

null: applies, a null corner or lane reads interior or no lane (A8, A9), and a null storeys or roof keeps the saved picture (A14)
link expired: not applicable, this card signs no link; the picture links keep their existing expiry handling
request fails: applies, a failed lookup leaves checked null, so no loader plays (useParcelLookup.ts:214-215); a thrown checked read is null with its problem (lookup-flow.ts:66-75)
row absent: applies, an unknown parcel gives readWhatWeChecked null and no checked view; a missing centreline row gives null facts
user not entitled: not applicable, the fast read and its lot flags run before and apart from entitlement, as today
Reduce Motion: applies, stillFrameOf takes the lot, so the still house is drawn on the right lot (T18)
read error: applies, the producer catch logs and returns null (what-we-checked.ts:171-178); a frame error keeps onFailed

Database: adds no table, it reads two existing parcels columns and the centreline stamp, and writes nothing

## Implementation Notes
(none)

## References
- (none)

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
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows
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
- RR-0662 heart follows Track pattern; terms page for now; storage-gate rule-list row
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
- (none)

## Prior reviews and lane reports
### task-574 (this task)
- docs/reports/reviews/task-574/READERS-PLAN.md

## Dependencies
- (none)
