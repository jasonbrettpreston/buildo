---
id: TASK-574
title: >-
  McAdopt card: the lot's corner, lane and storeys from one source for the
  loaders, the pictures and the main viewer, the corner scene ported, six sample
  lots (ADOPT.LOTSET; RR-1344, RR-1346, RR-1347, RR-1104)
status: LATER
assignee: []
created_date: '2026-12-23T14:50:00Z'
updated_date: '2026-12-23T15:38:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies: []
priority: high
type: build
ordinal: 245210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [ ] #2 M2: applies; the switch subset's evidence from ADOPT.COMPARE for every option is regenerated at the current page-table sha and green, each failed pair fixed or ruled; the evidence is generated at the six-lot subset and the viewer settings: storeys 1 (paired to 2), 2 and 3 with 4 by server and headless-engine frames, lot i and c, lane 0 and 1, phone height s, m and l, width 390 and 360, text 100 and 130 (200 cut text accepted, standard rule 2), and state 0, rm and the data-poor states (RR-1347).
- [ ] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the component draws.
- [ ] #4 M4: every field the component shows traces to the signed field table or a page-text key; no literal in a binding.
- [ ] #5 M5: lines added and removed in the three named source trees are reported, with the per-option drawing code it replaces named as deleted and the existing components named as reused.
- [ ] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [ ] #7 M7: the component is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [ ] #8 The fast read's checked view carries `corner` and `lane` as boolean or null, nulled where centreline_dataset_version_when_enriched is NULL; a test pins the three states of each.
- [ ] #9 A null corner draws the interior loader; a null lane draws no lane strip; a lane lot draws the strip; the lane strip is no longer always drawn (buildScene.ts:755 default).
- [ ] #10 A corner lot draws the side street, the corner neighbours and the corner city layer as the mock's `LE` does (M:7462-7463); the neighbour list and city numbers are engine data; a keyed engine getter replaces the module constant (buildFrame.ts:38).
- [ ] #11 The loader's storeys stay at 2 until the report is ready; no storeys input reaches it before the page.
- [ ] #12 One resolver supplies corner, lane, storeys (nearest set) and roof to the loader, the picture facts, the scene facts and the renovation loader.
- [ ] #13 pictureFactsOf reads a null corner as interior (RR-1040), with tests for storeys 1, 4, 5 and null.
- [ ] #14 The response carries per-option scene facts as declared derived keys, fail closed to the saved picture when a fact is null; the page table and the generator declare them.
- [ ] #15 Six fixtures and the compare pairing exist; `notPairedReason` (report-compare.mjs:120) no longer answers "no app test page" for storeys 1 and 3, lot c or lane 1; the compare map pairs mock st 1 to 2, 2 to 2, 3 to 3 and writes it in the standard.
- [ ] #16 A mirror test over the six lots asserts the picture key, the concept set, the loader inputs, the renovation-loader version and the scene facts agree.
- [ ] #17 Frame tests at corner true and false and lane on and off exist for the loader, and engine parity covers the keyed instance.
- [ ] #18 The harness route (mobile/app/(auth)/report-compare.tsx) accepts dev-only lot, lane and storeys overrides over a captured page; a production bundle keeps none (the existing `__DEV__` form).
- [ ] #19 A dated note in mcadopt-standard.md adds the six-lot subset and the viewer settings list to cards whose drawing depends on the lot.
- [ ] #20 No option 5 or 6 or `lot.laneway` row is switched on by this card.
- [ ] #21 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [ ] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [ ] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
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
<!-- SECTION:PLAN:END -->
