---
id: TASK-574
title: >-
  McAdopt card: the lot's corner, lane and storeys from one source for the
  loaders, the pictures and the main viewer, the corner scene ported, six sample
  lots (ADOPT.LOTSET; RR-1344, RR-1346, RR-1347, RR-1104)
status: BUILT
assignee:
  - '@lane-mclotset574'
created_date: '2026-12-23T14:50:00Z'
updated_date: '2026-12-23T21:27:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies: []
references:
  - docs/reports/reviews/task-574/GROUNDER-PLAN.md
  - docs/reports/reviews/task-574/seat-integration-1.md
  - docs/reports/reviews/task-574/seat-reality-check-1.md
  - docs/reports/reviews/task-574/seat-regression-1.md
  - docs/reports/reviews/task-574/TRIAGE-PLAN.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-23/mclotset574/REPORT.md
  - docs/reports/lanes/2026-12-23/mclotset574/GROUNDER.md
  - docs/reports/lanes/2026-12-23/mclotset574/TRIAGE.md
  - docs/reports/lanes/2026-12-23/mclotset574/FIX-CHECK.md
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

Size: expected about 235,000; high about 262,000; stop 265,000. Re-priced at the plan fold: the accepted review findings add the mock loader's neighbours and rows (L_NB, LOADER_ROWS), the lane column path, the per-option storeys table, the twelve-triple comparison sets and their tests; nothing is cut (RR-1221) and nothing is split after the plan (RR-1238); under the 350,000 ceiling (RR-1270 item 1). Undo: restore 181,000 / 211,000 / 215,000 and let the lane stop and report at 215,000.

Order (RR-1348): A (ADOPT.LOTSET), task-565, B (ADOPT.VIEWER-1), task-566, C (ADOPT.VIEWER-2), task-567, task-568, D (ADOPT.VIEWER-3), task-537. Cards 565 to 568 and B and C share ReportBinding.tsx and ReportPageHost.tsx, so they run one after another, and each is planned only after the one before it folds.

Ids claimed in the ledger: MF-161, round-304. FE ids are claimed at plan time.

Draft paths, which the planner confirms (no Files line is written at registration): src/lib/parcels/what-we-checked.ts, src/app/api/parcels/lookup/types.ts, src/lib/report-projection/read-stored.ts, src/lib/report-projection/pictures.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json and the census goldens, scripts/surfaces/_schema/report-page.json and the generator, mobile/src/lib/schemas.ts, mobile/src/lib/buildScene.ts, mobile/src/lib/buildFrame.ts, mobile/src/constants/buildAnimation.ts, mobile/src/constants/engine-port-record.json, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/hooks/useParcelLookup.ts, mobile/app/(auth)/report-compare.tsx, scripts/analysis/report-compare.mjs, tests/e2e/report-compare.measure.ts, src/tests/surfaces/report-compare.logic.test.ts, src/tests/fixtures/report-page/props/ (six new), src/tests/report-pictures.logic.test.ts, the mobile loader and parity tests, docs/specs/02-web-admin/mcadopt-standard.md.

Source: the scope grounder texts ~/Buildo-scratch/lanes-20261223/storeys-lot-lane/SCOPE-GROUNDER-V7.txt (the 38 viewer behaviours W1 to W38 and their card lines), SCOPE-GROUNDER-K4.txt and COMPONENT-CHECK.txt in the same folder.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-161-1.json, docs/reports/panels/MF-161.json, docs/reports/red-evidence/MF-161/, src/lib/parcels/what-we-checked.ts, src/lib/parcels/lookup-flow.ts, src/app/api/parcels/lookup/types.ts, src/lib/report-projection/read-stored.ts, src/lib/report-projection/pictures.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, scripts/surfaces/_schema/census/contracts.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, scripts/surfaces/_schema/report-page.json, scripts/surfaces/emit-mobile-surfaces.mjs, mobile/src/generated/surfaces/mobile_parcel_detail.json, scripts/steps/_schema/src-sql-ledger.json, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, src/tests/fixtures/report-lots/six-lots.json, src/lib/surfaces/report/core.ts, mobile/src/lib/schemas.ts, mobile/src/lib/buildScene.ts, mobile/src/lib/buildFrame.ts, mobile/src/constants/buildAnimation.ts, mobile/src/constants/engine-port-record.json, mobile/src/components/surfaces/BuildAnimation.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/app/(auth)/report-compare.tsx, scripts/analysis/report-compare.mjs, tests/e2e/report-compare.measure.ts, docs/specs/02-web-admin/mcadopt-standard.md, docs/specs/03-mobile/99_mobile_state_architecture.md, src/tests/report-lotset-mirror.logic.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/report-pictures.property.test.ts, src/tests/report-checked-producer.logic.test.ts, src/tests/parcel-lookup-gate.infra.test.ts, src/tests/parcels-lookup-page.logic.test.ts, src/tests/factories.ts, src/tests/fix-tune.logic.test.ts, src/tests/surfaces/report-compare.logic.test.ts, src/tests/surfaces/build-animation-content.logic.test.ts, src/tests/surfaces/report-gallery.logic.test.ts, mobile/__tests__/fixtures/engine/loader.parity.json, mobile/__tests__/engineParity.logic.test.ts, mobile/__tests__/buildFrame.logic.test.ts, mobile/__tests__/buildAnimation.behaviour.test.tsx, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/schemas.test.ts, src/tests/customer-report-read.logic.test.ts, scripts/steps/_schema/consumer-registry.json, docs/specs/01-pipeline/55_source_parcels.md, docs/specs/01-pipeline/62_source_centreline.md, mobile/__tests__/buildScene.logic.test.ts, src/tests/property/buildFrame.property.test.ts, src/tests/surfaces/option-literal-scan.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [x] #2 M2: applies; the switch subset's evidence from ADOPT.COMPARE for every option is regenerated at the current page-table sha and green, each failed pair fixed or ruled; the evidence is generated at the six-lot subset and the viewer settings: storeys 1 (paired to 2), 2 and 3 with 4 by server and headless-engine frames, lot i and c, lane 0 and 1, phone height s, m and l, width 390 and 360, text 100 and 130 (200 cut text accepted, standard rule 2), and state 0, rm and the data-poor states (RR-1347).
- [x] #3 M3: the schema check is green at the first step and at close, and RS-13 runs strict for every option the component draws.
- [x] #4 M4: every field the component shows traces to the signed field table or a page-text key; no literal in a binding.
- [x] #5 M5: lines added and removed in the three named source trees are reported, with the per-option drawing code it replaces named as deleted and the existing components named as reused.
- [x] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [x] #7 M7: the component is rebuilt with existing components; no mock page file, mock-only text or trial data is in the diff.
- [x] #8 The fast read's checked view carries `corner` and `lane` as boolean or null, nulled where centreline_dataset_version_when_enriched is NULL; a test pins the three states of each.
- [x] #9 A null corner draws the interior loader; a null lane draws no lane strip; a lane lot draws the strip; the lane strip is no longer always drawn (the loader sets lane on every instance; the module default at buildScene.ts:755 stays true for the web landing).
- [x] #10 A corner lot draws the side street, the corner neighbours and the corner city layer as the mock's `LE` does (M:7450-7463, M:7752-7762, M:7861-7870) and the neighbour list is the mock's one-storey L_NB; the neighbour list and city numbers are engine data; a keyed engine getter replaces the module constant (buildFrame.ts:39).
- [x] #11 The loader's storeys stay at 2 until the report is ready; no storeys input reaches it before the page.
- [x] #12 One resolver supplies corner, lane, storeys (nearest set) and roof to the loader, the picture facts, the scene facts and the renovation loader.
- [x] #13 pictureFactsOf reads a null corner as interior (RR-1040), with tests for storeys 1, 4, 5 and null.
- [x] #14 The response carries per-option scene facts as declared derived keys, fail closed to the saved picture when a fact is null; the page table and the generator declare them.
- [x] #15 Six fixtures and the compare pairing exist; `notPairedReason` (report-compare.mjs:120) no longer answers "no app test page" for storeys 1 and 3, lot c or lane 1; the compare map pairs mock st 1 to 2, 2 to 2, 3 to 3 and writes it in the standard.
- [x] #16 A mirror test over the six lots asserts the picture key, the concept set, the loader inputs, renoLoaderStoreys, drawLot and the o10 plus-one rule, and the scene facts agree.
- [x] #17 Frame tests at corner true and false and lane on and off exist for the loader, and engine parity covers the keyed instance with the loader rows and neighbours.
- [x] #18 The harness route (mobile/app/(auth)/report-compare.tsx) accepts dev-only lot, lane and storeys overrides over a captured page; a production bundle keeps none (the existing `__DEV__` form).
- [x] #19 A dated note in mcadopt-standard.md adds the six-lot subset and the viewer settings list to cards whose drawing depends on the lot.
- [x] #20 No option 5 or 6 or `lot.laneway` row is switched on by this card.
- [x] #21 The checklist stages A to F are in the plan (RR-1242).
- [x] #22 M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354).
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Standard: docs/specs/02-web-admin/mcadopt-standard.md
Card: task-574 ADOPT.LOTSET (McAdopt). Board head 5b07213d8, branch wf2/board. No code file changed since 91b7b5b89 (the diff names docs/ and backlog/ files only). Every line cite below was re-read at 5b07213d8.
Ids claimed: MF-161

0. Summary
The card builds the mock's main loader on the real lot and gives the later cards one source for the lot's facts:
- The lot's corner and lane flags reach the phone loader on the fast read.
- The loader is the mock's LE on both lots: its rows (LDR_ROWS), its one-storey neighbours (L_NB), the corner setters, city layer and glow, and the lane by flag.
- One resolver in pictures.ts supplies corner, lane, storeys and roof to the pictures, to per-option scene facts on the response, to the loader, and (for 537 and 577) to the renovation loader.
- Six sample lots and all twelve Storeys by Lot by Lane combinations drive the comparison tool; a mirror test holds the facts equal.
- The card draws no viewer (575 does).

Decisions taken (orchestrator, not rulings; each reversible):
- RR-1358, the planner's choices stand. (a) the resolver lives in pictures.ts, no new file; undo: move the functions to a new report-projection file. (b) scenes carry drawn booleans for corner and lane; undo: carry the raw null and let 575 apply drawLot. (c) the six lots are one table with harness overrides over one captured page, not six props pages; undo: add six page states (about 4.2 MB; re-pins report-page.logic.test.ts:1519 from 48 to 54 and reportScreens.golden PAGE_STATES). (d) the storeys override changes only scenes, never text rows; undo: none needed, text rows come from the server (fe.05). (e) the loaderEngine default lane stays true for the web landing, as the mock engine's own default is; undo: setLane(false) in loaderEngine, which moves the web landing goldens. (f) the loader parity is stored as hashes, not SVG text; undo: store frames.
- RR-1359: the size line becomes expected about 235,000, high about 262,000, stop 265,000 (section 6); undo: restore 181,000 / 211,000 / 215,000 and stop and report at 215,000. The mock loader's one-storey neighbours and rows are built on this card for interior and corner lots; undo: keep the neighbours task-572 drew.
- Orchestrator decision under RR-1357 and RR-1311 (2026-12-23): the standard gains line M8 in section 5 and one dated line under the integration seat question of section 3 (A19); undo: drop the two lines.

1. Rules quoted first
Ruling: RR-1040 "if no corner lot designation or unknow - run the interior lot"
Ruling: RR-1329 "yes re-use existing components and never build any component from scratch unless no alternatives exist"
Ruling: RR-1301 "Garden Suite + House is hidden until turned on"
Ruling: RR-1238 "seperating a card after the plan"
Ruling: RR-1346 "the main loader, the renovation loader and the main viewer all draw this picture/ animation that matches this setup"
Ruling: RR-1346 "5. the current main loader has the set-up we want."
Ruling: RR-1346 "The 3D concepts also have a corner vs interior distinction."
Ruling: RR-1344 "the loader needs the rules to load the right naimations"
Ruling: RR-1355 "you need to create the mock itself"
Ruling: RR-1354 "its an incredibly easy guide to getting this right the first time"
Ruling: RR-1352 "it is a physical representation of exactly what is needs and we test against it"
- RR-1346 (MORNING-DECISIONS.md:7327-7328), the answers that bind: 5 the main loader keeps its house and story and takes only corner and lane; 6 the lane runs from parcels.abuts_laneway, no lane where the flag is false or unknown; 7 an unknown corner reads interior everywhere, the pictures included; 8 the nearest picture set.
- RR-1344 (:7311-7312): Beyond 4 stories always gets the 4 storey picture, so new builds use storeys 2 to 4, clamped; one storey exists only for renovations.
- RR-1347 (:7332-7333): the viewer mirrors the mock 100% (cards 575, 576, 582); this card supplies their facts.
- RR-1348 (:7336-7340), orchestrator, reversible: item 2 the saved picture is the fallback when a fact is unknown; item 3 the first option is pitched (575); item 5 a dev-only switch through the comparison page.
- RR-1357 decision 2: every behaviour of the area is on a row of the M8 table (A22).
- RR-0661 Q3 and RR-1301: the Backs onto a laneway row stays held; o5 and o6 stay hidden, and so do their chips (RR-1356 item 1).
- RR-1221: nothing is cut. RR-1238: no split after the plan.
- McAdopt standard: section 1 (the mock is the standard; only the engine core enters the repo); rules 1, 4, 5, 7 and 10 of section 2; checklist A1-F1 (section 4); M1-M7 (section 5) and M8.

2. What exists today (head 5b07213d8)
Server:
- what-we-checked.ts:65-72 LotRow; LOT_SQL (:79-88) selects ravine and heritage with their lineage versions, and no is_corner_lot, abuts_laneway or centreline stamp.
- lookup-flow.ts:66-75 readFastChecked builds the core tree, then `CheckedViewSchema.parse(view.checked)`; the fast checked view is sent only when `fast && page === null && !held` (:192).
- core.ts:125 CHECKED_KEYS = groups, dates, skip_after_ms, ready_ms, address, min_ms; strayKeys refuses any other key. core.ts:588 validConcepts is the closed-key check of the concepts key (:455, :690).
- types.ts:234-249 CheckedViewSchema (strict); ReportPageViewSchema at :212-226.
- read-stored.ts:40 PARCEL_COLUMNS is derived from the page bindings, so no column joins it without a binding; :56 the stamp CASE of is_corner_lot; :70 the guard that every binding column is selected; :298 the copy loop into lot.columns. abuts_laneway is not read.
- migrations/191_parcels_accessory_columns.sql:15 abuts_laneway BOOLEAN NOT NULL DEFAULT false, written by scripts/enrich-centreline.js with COALESCE(pl.abuts_laneway, false) and the stamp (scripts/lib/compute/enrich-centreline.js:247). So false includes lots with no centreline match, which draw interior and no lane by design; the saved post-run counts (55,901 corner lots and 75,842 lane lots of 480,482 resolved) are the plausibility basis; the share of null-stamp parcels is UNVERIFIED until a database check.
- pictures.ts: :25 PictureFacts {corner, storeys, frontage_m, lot_size_m2, roof}; :33 STOREY_SETS (report-images.json storey_sets); :40-47 clampStoreys; :55 wholeOrNull; :66-72 pictureFactsOf, which keeps a null corner null and gives o1 and o2 no roof; :75 ENTERED_STOREYS_OPTIONS o9-o13 (o7 is not in it); :77 EXPAND_OPTION o10; :80 BASE_STOREYS_MAX; :86-90 renovationPictureStoreys, o10 plus one at :89. select.ts:104: a null corner matches no corner rule and falls to the default set.
- lookup-flow.ts:159-187: pictureFacts come from readOrComputeLot and are never stored (report-record.ts:89); images, concepts and sides are set after mobilePageView (:180-184).
- The descriptor whitelist has 115 names: fix-tune.logic.test.ts:85 pins 115 and :88 the last three; consumer-parcel-lookup.infra.test.ts:139-141 pins the census twin equal to the descriptor and :153 the pick-by-name count equal to the whitelist length.
- route.ts:20: a new lot past the allowance is 403 REPORT_LIMIT_REACHED with no payload.
Phone:
- buildScene.ts: the MKENG closure (from :115) holds each instance's flags, :741 __CORNER, :742 __CITYX, :755 __LANE true and __NBS null; :211 BUILD_NEIGHBOURS; :228 the CFG.rows hook; :797 draws __NBS or BUILD_NEIGHBOURS; lane strip :782, side street :783, plinth :777, trees :811; setters :939-943 with no app caller; :950 makeEngine; :952 setEngineTilt, module state shared by every instance; :962-968 loaderEngine = makeEngine(): default rows (existing house two storeys, option 1 at three, option 2 at four, M:5527 DEF_N), full-size neighbours, lane on, interior only; :972 glowOf at BX0.
- buildFrame.ts: :39 `const E = loaderEngine();` (the card and V7 say :38); :48 the timing functions; :50 camAt; :226-228 cityXmlOf with one cache for the process; :304-357 frameOf, modelSVG and glowOf at :323; :364 STILL_FRAME.
- BuildAnimation.tsx: :240 the stillFrameOf(sceneW) memo; :256 frameOf; :296 cityXmlOf(); props :103-127, no lot prop.
- ReportPageHost.tsx:262-266 mounts the Stage with `checked` in scope.
- buildAnimation.ts:349 CORNER {SIDE 6.0, WEST_SHIFT -22.8, VEIL 0.6}; no corner neighbours, limits or city numbers.
- engineParity.logic.test.ts: six configurations on the default rows with no neighbours; pins `want` toHaveLength(72) and the roles of scene.parity.json.
- sampleScene.ts:17 and :129: the web landing runs loaderEngine.
Tool:
- report-compare.mjs: :24-32 SWITCHES (storeys 2, 1, 3 at :26); :35 QUERY_KEY; :39 DEFAULT_LAYOUT; :53 viewportOf; :62-74 OPTIONS; :79 STATE_PAGE; :109-112 mockQuery; :120 notPairedReason pairs storeys 2, lot i, lane 0 only; :125 appPageOf; :128-134 subset (storeys 2, interior, no lane, heights s and m); :136 fullSet; :425 layoutsOf; :433 testPagesOf.
- report-compare.logic.test.ts: :137-138 subset counts 6 and 18; :145-146 the not-paired pins; :214 a data row handed to tableFor, not a pin.
- report-compare.tsx:23 spreads globalThis.__REPORT_COMPARE__ into ReportPageHost inside the __DEV__ branch (:6).
- report-compare.measure.ts:36 inputOf reads props/<page>.mobile.json; :151 the init script.
Mock (M = small-pages-v9/report-phone-v34.html, 5,143,058 bytes, sha256 156fcf35…f076): the CW block M:5302-5497 (14,066 bytes) holds TUNER_NB with NB_DEF, neighboursFor, sizedHouse and NB_LIMITS (M:5305-5333), CORNER_CITY (M:5344) and cityLayerCorner (M:5346-5471); the main loader's lines are in A10 and A22. The mock's MKENG also defaults the lane to true.

3. Readers not changed (A2; plan-readers result: unexplained 0, READER CHECK)
- scripts/violations/generate-surface-registry.mjs: not changed, the writer of both 127 files; --check runs at pre-commit
- mobile/app/(app)/[flight-job].tsx: not changed, imports flight schemas; only optional keys are added
- mobile/app/(app)/flight-board.tsx: not changed, imports flight schemas; only optional keys are added
- mobile/app/(app)/index.tsx: not changed, imports lead schemas; only optional keys are added
- mobile/app/(app)/map.tsx: not changed, imports lead schemas; only optional keys are added
- mobile/src/components/feed/FlightCard.tsx: not changed, imports feed schemas; only optional keys are added
- mobile/src/components/feed/LeadCard.tsx: not changed, imports feed schemas; only optional keys are added
- mobile/src/components/feed/LeadMapPane.tsx: not changed, imports feed schemas; only optional keys are added
- mobile/src/components/feed/SearchPermitsSheet.tsx: not changed, imports search schemas; only optional keys are added
- mobile/src/hooks/useFlightBoard.ts: not changed, imports flight schemas; only optional keys are added
- mobile/src/hooks/useFlightJobDetail.ts: not changed, imports flight schemas; only optional keys are added
- mobile/src/hooks/useLeadDetail.ts: not changed, imports lead schemas; only optional keys are added
- mobile/src/hooks/useLeadFeed.ts: not changed, imports lead schemas; only optional keys are added
- mobile/src/hooks/useSaveLead.ts: not changed, imports lead schemas; only optional keys are added
- mobile/src/hooks/useSearchPermits.ts: not changed, imports search schemas; only optional keys are added
- mobile/src/hooks/useTrackedLots.ts: not changed, reads neither the checked view lot nor the scenes key
- mobile/src/lib/lotForm.ts: not changed, imports the lot form schema, which is untouched
- mobile/src/lib/lotMap.ts: not changed, imports the lot map schema, which is untouched
- mobile/src/lib/parcelCostFormat.ts: not changed, imports cost schemas, which are untouched
- mobile/src/lib/parcelSearchMatch.ts: not changed, imports search schemas, which are untouched
- mobile/src/lib/semiQuestion.ts: not changed, imports the semi question schema, which is untouched
- mobile/app/(app)/parcel-tool/[parcelId].tsx: not changed, mounts ReportPageHost as before; the host reads checked.lot itself
- mobile/src/hooks/useParcelLookup.ts: not changed, hands the whole checked view to the host (:214, :262-266); its descriptor cites stay
- mobile/src/lib/buildSections.ts: not changed, reads ENGINE_NUMBERS members that keep their values; CORNER only gains members
- mobile/scripts/check-spec99-matrix.mjs: not changed, checks the profile table of Spec 99 section 3.1; the note adds no row
- scripts/analysis/report-schema.mjs: not changed, gates the members it names; scene_facts is read by emit only; --check runs each commit
- scripts/analysis/src-sql-ledger.mjs: not changed, parses LOT_SQL and PARCEL_SQL as written; its --write output is on the Files line
- scripts/surfaces/_schema/report-images.json: not changed, emit-mobile-surfaces.mjs now reads its storey_sets for the slice bounds
- scripts/surfaces/house-details-golden-capture.ts: not changed, its shapes are untouched; --check runs in the wide run
- scripts/surfaces/lotmap-golden-capture.ts: not changed, its shapes are untouched; --check runs in the wide run
- scripts/surfaces/semi-question-golden-capture.ts: not changed, its shapes are untouched; --check runs in the wide run
- scripts/surfaces/report-page-capture.ts: not changed, the page golden writer; no new page state is added (the six lots are a table)
- scripts/surfaces/report-capture.ts: not changed, imports buildTree from core.ts, which keeps its signature
- src/app/(maxbld)/parcel-tool/[parcelId]/page.tsx: not changed, the web page ignores the optional scenes key and checked lot
- src/app/admin/report-preview/goldens.ts: not changed, lists the page goldens; none is added and their values keep
- src/app/admin/report-preview/page.tsx: not changed, imports pageViewOf and viewOf; the view gains only optional scenes
- src/app/admin/placements-preview/page.tsx: not changed, imports ReportRenderError from core.ts, which keeps its shape
- src/app/api/parcels/lookup/route.ts: not changed, parses with the types.ts schemas; the schemas gain keys, the route code does not
- src/components/report/ReportPage.tsx: not changed, imports page view types; the web page ignores optional scenes
- src/components/report/ReportView.tsx: not changed, imports the loading view types, which are untouched
- src/components/surfaces/web/LandingSampleAnimation.tsx: not changed, imports view types from core.ts; the landing keeps loaderEngine
- src/components/surfaces/web/StaticBinding.tsx: not changed, imports view types from core.ts; only optional scenes is added
- src/components/surfaces/web/sampleScene.ts: not changed, the web landing calls loaderEngine and thumbSVG, which stay as they are
- src/lib/admin/report-preview-live/stored-page.ts: not changed, calls readStoredPage, whose signature stays
- src/lib/parcels/consumer-lookup.ts: not changed, its pick-by-name projection stays; the new keys sit in the views
- src/lib/parcels/lot-form.ts: not changed, uses neither the checked view nor the picture facts or new columns
- src/lib/parcels/lot-view-rule.ts: not changed, uses neither the checked view nor the picture facts or new columns
- src/lib/parcels/report-compute.ts: not changed, calls readLotFacts and projectStoredPage with the same signatures
- src/lib/parcels/report-page.ts: not changed, passes picture facts through by type; the type gains two members
- src/lib/parcels/report-record.ts: not changed, carries picture facts by type and never stores them (report-record.ts:89)
- src/lib/parcels/tracked.ts: not changed, uses lotAddress and picture facts by type, unchanged in shape for it
- src/lib/placements/preview.ts: not changed, imports two report surface goldens whose ad slots keep their values
- src/lib/report-projection/project.ts: not changed, calls pictureFactsOf with the same arguments (project.ts:928, entered storeys passed)
- src/lib/surfaces/maxbld-landing.ts: not changed, imports citywide helpers of what-we-checked.ts, which are untouched
- src/lib/surfaces/report/data.ts: not changed, reads the page-table members it names; scene_facts is not one
- src/tests/consumer-parcel-lookup.infra.test.ts: not changed, pins census to descriptor and the count; both move together
- src/tests/customer-report-read.logic.test.ts: not changed, pins 15 statements; PARCEL_SQL stays one statement
- src/tests/parcels-tracked.infra.test.ts: not changed, its FACTS is an untyped literal for a mocked read (:739); the first-step typecheck proves it
- src/tests/placements-serving-tripwire.logic.test.ts: not changed, plants an offers read into core.ts text; validScenes reads no table
- src/tests/non-null-assertion-comment.logic.test.ts: not changed, scans ReportBinding.tsx; the added member has no assertion
- src/tests/report-most-space.logic.test.ts: not changed, calls buildPage; an absent scenes key leaves its pages as they are
- mobile/__tests__/reportScreens.golden.test.ts: not changed, PAGE_STATES (:32) stays; no page state is added
- mobile/__tests__/buildScene.logic.test.ts: not changed, pins loaderEngine and interior numbers, which keep their values
- src/tests/: not changed, every other web test reader was read at 5b07213d8: factories.ts importers use factories other than StoredParcelRow; schema, page-table and fixture readers read members this card keeps; fixture goldens of other surfaces, layer3 and cost; surfaces/ (mcadopt-cards reads the standard for its one-copy check), backlog/, db/ (test:db only), property/, mctest/ and steps/ keep their inputs; moved pins are in section 8 step 2; the web suite runs at the first edit and at the station
- mobile/__tests__/: not changed, every other phone test reader imports schemas that keep their shape or reads page_v21, ready and the props by name, which move only in fingerprint lines; spec99.mandates reads Spec 99 mandate lines, which the note keeps; other parity files keep; the phone suite runs at the first edit
- docs/reports/golden/link_massing/: not changed, massing goldens naming parcels columns; no parcels column is written
- tests/e2e/: not changed, journeys read the response by key; new keys are optional, the compare spec is on the Files line

4. Design, acceptance line by line

A8: the checked view carries the lot.
- LOT_SQL (what-we-checked.ts:79) selects the same two stamp CASE expressions as PARCEL_SQL (is_corner_lot as at read-stored.ts:56, and abuts_laneway the same way) instead of the raw columns and the stamp; LotRow gains is_corner_lot and abuts_laneway as boolean or null.
- readOnce returns `{ ...paced(...), lot: lotFactsOf(row) }`; the type is CheckedRead = WhatWeChecked & { lot: LotFacts }.
- readFastChecked strips lot before buildTree (core refuses stray keys, core.ts:125), parses the view, then returns `{ ...checked, lot }`.
- CheckedViewSchema (types.ts:234) gains `lot: z.object({ corner: z.boolean().nullable(), lane: z.boolean().nullable() }).strict()`, required on the server; the mobile mirror (schemas.ts:494-504) adds it `.optional()` so an older server still parses; the ReportBinding.tsx:84-87 hand type adds `lot?: { corner: boolean | null; lane: boolean | null }`.
- The stamp rule is the SQL CASE that nulls the value when centreline_dataset_version_when_enriched is NULL, in PARCEL_SQL and in LOT_SQL. lotFactsOf(columns) in pictures.ts only shapes already masked values to {corner, lane}, each boolean or null, and carries no stamp. A null means no stamp; false includes no-match lots (section 2).

A9: unknown corner draws interior, unknown lane draws no lane.
- The phone reads `lot?.corner === true` and `lot?.lane === true` in one helper in buildFrame (drawLotOf); T21 pins it equal to the server drawLot.
- engineFor sets lane explicitly on every instance; the module default at buildScene.ts:755 stays true for the web landing and thumbSVG, as the mock engine's own default is true (decision RR-1358 choice e).

A10: the loader engine (the mock's LE, M:7450-7463, M:7752-7762, M:7861-7870).
What the mock draws:
- LE is MKENG({garden: "back", rows: LDR_ROWS}), plus corner: true on a corner lot (M:7462). LDR_ROWS (M:7450-7461) builds the rows of L2 in A22 from V10S.loaderRow("house", 1 or 2, 2) and loaderRow("suite", 4, 2, false); row 8 is rebuilt only when SW.st is not 2 (M:7460).
- On a corner M:7463 calls setCorner(true), setNeighbours(CW.TUNER_NB.corner) and setCityX(CW.CORNER_CITY.x0). Every frame M:6084 calls E.setNeighbours(state.nb) with nb: L_NB (M:7861), so that full-size corner list is never shown. L_NB (M:7752-7762) is one storey on BOTH lots: walls 3.0 m (west h x 3 / NR[0].b[5], east h x 3 / NR[2].b[5]) over NB_DEF, neighboursFor(nb, "corner") or neighboursFor(nb, "interior"), then each gable rises V21S.nbRoof above the wall, west 2.4 m, east 2.2 m (M:3410).
- Per frame also: setLane(!!state.lane) with lane: LANE (M:6084, M:7862); glowX = CORNER ? -15 * LW : BX0 (M:7862); city = CORNER ? cityLayerCorner() : LE.cityLayer() (M:7864-7870); setCorner(CFG.corner) with CFG.corner = CORNER (M:6084, M:6252).
The port:
- buildAnimation.ts gains: NB_LIMITS {w: [3.0, 6.5], d: [6, 24], h: [4, 15]}; NB_ROOF {west: 2.4, east: 2.2} (M:3410); CITY {i: 0, j: 0, lots: [13, 14, 15]} with x0 = BX0 + 15 * LW computed once and read by setCityX and glowXOf; LOADER_ROWS, the typed rows 0, 1, 2, 4 and 5 that M:7450-7459 leaves at storeys 2, made by the scratch generator from the v34 run (rows 1, 2 and 4 are the scene's rows at 2 storeys; card 575 holds them equal by its #24). SHIFT stays WEST_SHIFT -22.8.
- buildScene.ts gains: neighboursFor(nb, kind) typed, kind "interior" or "corner", the port of M:5305-5333 with NB_DEF (from E.neighbourRows, as M:5308 reads NBR), sizedHouse and the corner shift -22.8; cornerNeighbours() = neighboursFor(NB_DEF, "corner"); loaderNeighbours(corner), the port of M:7752-7762 (walls 3.0 m, neighboursFor, gable rise from NB_ROOF); cityLayerCorner() (M:5346-5471, seeded by BUILD_CITY.seed, cached per module); glowXOf(corner) (M:7862).
- engineFor({corner, lane}) is a four-key cache: makeEngine({garden: "back", corner, rows: LOADER_ROWS}); setCorner(corner); setNeighbours(loaderNeighbours(corner)); setLane(lane); on a corner setCityX(CITY.x0). The key is corner then lane. The lot cannot change within a run, so setting once equals the mock's per-frame calls at M:6084. Card 575 calls neighboursFor and adds no second copy.
- The flags sit inside the MKENG closure, so each instance holds its own; the camera tilt (setEngineTilt, buildScene.ts:952) is module state shared by all. Its instances are reserved for the loader and read-only after creation: no card calls setNeighbours, setOverlays, setLane, setCorner, setCityX or setEngineTilt on one; cards 575 to 577 build their own with makeEngine; nothing on the loader or landing path calls setEngineTilt (T30 greps for it).
- loaderEngine() stays unchanged for the landing, thumbSVG and glowOf. glowOf (buildScene.ts:972) stays the landing glow at BX0; the loader uses glowXOf. The comment at buildScene.ts:962 becomes: "built at its first read and kept; task-574 (2026-12-23) adds engineFor beside it for the loader; loaderEngine keeps lane on as the mock engine default for the landing; task-537 reads engineFor".
- buildFrame.ts:39 `const E = loaderEngine();` is deleted; one getter returns engineFor of the interior no-lane key for the timing functions only (optionAt, turnStart, landAt, thetaAt, piecesAt, marks); T13 pins the timing equal on all four keys.
- camAt, the modelSVG call in frameOf (:323), the glow x, cityXmlOf and stillFrameOf take a lot argument and use engineFor(lot). cityXmlOf(lot) caches one string per corner value (the city does not depend on lane), replacing the process cache at :226; on a corner it wraps cityLayerCorner. stillFrameOf(width, lot) takes the lot; STILL_FRAME stays the interior, no-lane still and is a test-only export.
- Not built, ruled: M:7460 (Option 8 rebuilt at storeys other than 2), by RR-1346 answer 5 and because storeys is unknown at loader start (RR-1344). Not built here: option 4 played by the report's planner (planP4, M:7763, M:7830-7831): card 576 #26.
- engine-port-record.json gains two files[] entries on the v34 path, bytes 5143058 and its sha256: role corner (lines 5302-5497) and role loader (lines 3410, 7450-7461, 7752-7762), each portedTo buildScene.ts and buildAnimation.ts; the generator and its sha go in the record's generator. No mock file is copied (FE-48); any ADOPT INTO marker is stripped.

A11: storeys stay at 2 before the page.
- BuildAnimation gets no storeys input; the props gain only lot. The mock's storeys input to the loader (M:7460) is not ported (answer 5). BuildAnimation.tsx memos and effects take lot.corner and lot.lane in their dependencies (the still at :240 and the frame effect). T17 asserts frames identical for any page storeys and no storeys key in BuildAnimationProps.

A12: one resolver, in pictures.ts.
- lotFactsOf(columns) returns {corner, lane}, each boolean or null; drawLot(facts) returns booleans, null read as false.
- newBuildStoreys(raw) is null for null, 0, a negative or a non-finite value, else clampStoreys(raw).
- renoLoaderStoreys(entered) is null for the same values, else min(max(ceil(entered), renovation_min), BASE_STOREYS_MAX); it equals the mock's storeysPick (M:6450) at 0.5, 1, 1.5, 2, 2.5, 3, 3.5 and 4.
- renovationPictureStoreys (:86) stays. sceneFactsOf(facts) gives per option {corner, lane, storeys, roof}, reading facts.entered for renovation options.
- One source for the bounds: the new-build bounds are the ends of STOREY_SETS (pictures.ts:33), now 2 and 4; the renovation maximum is BASE_STOREYS_MAX (:80), now 3; the renovation minimum is 1 (RR-1344); the rounding is up (RR-1039).
- Callers: readOnce (A8), pictureFactsOf (A13), lookup-flow scenes (A14) and the mirror test (A16). Tasks 537 and 577 import renoLoaderStoreys and drawLot from the same module, through the slice data (section 10).

A13: pictures.
- PictureFacts gains lane: boolean and entered: number | null (the raw entered house storeys for o7 and o9 to o13, null otherwise), both required and added to every typed literal.
- pictureFactsOf reads corner and lane through lotFactsOf and drawLot, so it changes only null to false and never nulls a stored true (a stamped corner lot whose columns carry no stamp key still picks the corner set).
- The lane column path: read-stored.ts gains LANE_COLUMNS with abuts_laneway, a list that is not a page binding (the held row lot.laneway keeps no binding, RR-0661 Q3). PARCEL_SQL gains `CASE WHEN centreline_dataset_version_when_enriched IS NULL THEN NULL ELSE abuts_laneway END AS abuts_laneway` (still one statement, so customer-report-read keeps 15); PARCEL_SELECTED names abuts_laneway; the guard at :70 gets a twin line for LANE_COLUMNS; the copy loop at :298 reads [...PARCEL_COLUMNS, ...LANE_COLUMNS, ...RESOLUTION_COLUMNS]. src/tests/factories.ts StoredParcelRow gains abuts_laneway. The SQL ledger fingerprints move (section 7).
- Re-pin report-pictures.logic.test.ts:100-103: a null corner now reads false.

A14: scene facts on the response.
- lookup-flow.ts sets page.scenes = scenesOf(pictureFacts) after mobilePageView, beside images (:180-184), whenever the page and pictureFacts both exist, the fast stored path included.
- One entry by option id, for 575: `scenes: Record<OptionId, { corner: boolean; lane: boolean; storeys: number | null; roof: string | null }>`; corner and lane are drawn booleans (answers 6 and 7; choice b).
- The table (option | kind | scene storeys | range | roof | mock):
o1 new build | newBuildStoreys(raw o1.side.storeys) | 2 to 4, null if no value | fixed "pitched" (scene_facts.forms) | M:5576, M:6258
o2 | new build | same | 2 to 4 | fixed "flat_or_shallow_roof" | M:5577, M:6258
o3 | new build | same | 2 to 4 | the stored roof word of o3, null until bound (then saved picture) | M:5588-5589
o4 | new build | same | 2 to 4 | the stored roof word of o4, the same | M:5578-5579
o5 | new build, hidden | raw o5.side.storeys, null until task-135 binds it | 2 to 4 | fixed "pitched" | M:5585
o6 | new build, hidden | as o5 | 2 to 4 | fixed "pitched" | M:5586
o7 renovation (fe.71) | renoLoaderStoreys(entered) | 1 to 3 | none, null | M:5593 (option-r1), M:6450, M:6976
o8 | new build, hidden | as o1 (575 #11 reads its extra storey when o8 is switched on; UNVERIFIED) | 2 to 4 | the stored roof word of o8, null until bound | M:5590-5591
o9 | renovation | renoLoaderStoreys(entered) | 1 to 3 | none, null | M:5593 (option-r2)
o10 | renovation | renoLoaderStoreys(entered); the engine draws the extra storey itself (RR-1035); the picture rule stays loader plus 1, 2 to 4 (pictures.ts:89) | 1 to 3 | none, null | M:5593 (option-r3)
o11, o12, o13 | renovation | renoLoaderStoreys(entered) | 1 to 3 | none, null | M:5593 (option-r4, r5, r6)
- PENDING (operator, decision RR-1311, default built, reversible): does Addition Back's saved picture follow the entered house storeys like the other renovation pictures (RR-1346 answer 4), or keep the fitted Back storeys (task-554)? Built default: the live scene reads the entered storeys (the mock draws option-r1 at RN, M:5593, M:6976) and the saved picture keeps reno_back_storeys. A yes adds o7 to ENTERED_STOREYS_OPTIONS (pictures.ts:75) and removes the exception row; a no leaves the mirror test naming o7 as the exception.
- Fail closed: a null storeys or roof means 575 draws the saved picture (RR-1348 item 2; 575 #8); so does an absent scenes key or a dropped entry.
- validScenes in core.ts (the validConcepts form, core.ts:588) drops an entry with an unknown key, a non-boolean corner or lane, a non-integer storeys or a non-string roof; none left is null.
- ReportPageViewSchema (types.ts:212) and the mobile page schema gain scenes as optional.
- report-page.json gains the top-level member scene_facts: keys ["corner", "lane", "storeys", "roof"], fallback "saved_picture", forms {o1: "pitched", o2: "flat_or_shallow_roof", o5: "pitched", o6: "pitched"}, roof_flip ["o3", "o4", "o8"], renovation_min 1, round "up", expand {option: "o10", plus: 1}; it carries no duplicate bound numbers (fe.47).
- emit-mobile-surfaces.mjs reads report-images.json and writes the slice's scene_facts with the bounds from it into mobile_parcel_detail, as the loader rows are (:127-131); checkSceneFacts mirrors checkLoader (:130, :141) and verifies them. 577 and 537 read the slice's bounds, rounding and plus-one; they add no member.
- Moving report-page.json moves the page fingerprints: the 40 goldens in src/tests/fixtures/report-page/ and the props fingerprints, web_landing.sample.json, drawnSha in report-compare, and the report surface goldens if report-capture records the sha; each by its writer (section 7).
- Descriptor: C1 appends lot, corner, lane; C2 appends scenes, roof (storeys is listed). The census twin and both 127 files move in the same commits.
- V7 card B lines: B8 575 draws o1-o4 from these facts with the saved-picture fallback on null; B10 corner and lane per option; B15 six lots x N 2, 3, 4 come from six-lots.json; B19 575 adds the A4 frame text and reuses this member and its rules.

A15: the six lots and the pairing.
- six-lots.json holds the six lots, the storeys_map and no pairing table; notPairedReason pairs every triple. The lots, {id, mock: {st, lot, lane}, app: {corner, lane, storeys}} over page_v21: (st1, i, 0) false, false, 2; (st1, c, 1) true, true, 2; (st2, i, 1) false, true, 2; (st2, c, 0) true, false, 2; (st3, i, 0) false, false, 3; (st3, c, 1) true, true, 3. The six are a pairwise cover of the twelve (checked by hand). storeys_map is {1: 2, 2: 2, 3: 3} (RR-1344). Renovation pages pair page_renovation with entered storeys equal to the mock's Storeys.
- Overrides over one captured page, not 700 KB page files (decision RR-1358 choice c; dated line in the standard, A19); six props pages would add about 4.2 MB.
- report-compare.mjs: notPairedReason keeps only the stub test and the STATE_PAGE test; its storeys, lot and lane conditions at :120 are deleted, so all twelve Storeys by Lot by Lane combinations pair. Only state long and the stub options stay unpaired. appPageOf returns {page, override}, override = {corner: lot is c, lane: lane is 1, storeys: storeys_map[storeys]}; the tool reads storeys_map from six-lots.json, no code literal. The standard note quotes the map. testPagesOf hashes six-lots.json.
- subset() is kept unchanged, so the pins at report-compare.logic.test.ts:137-138 do not move. Two new sets, each with a --set value, usage text and test: set lots = the six lots x text 100, 130 x viewports 390 s, 360 s, 390 m, 390 l x states 0 and rm (96), plus six lots x text 100, 130 x 390 s x states part, empty, nf (36), 132 in all; set triples = the twelve combinations at text 100, 390 s, state 0 (12).
- Loader state: for state slow mockQuery omits st so the mock loader runs at 2; the pairing map is per surface (pages: storeys_map; loader: 2 for all). The mock rebuilds Option 8 only when Storeys is not 2 (M:7457-7460): inside RR-1346 answer 5 and storeys is unknown at loader start (RR-1344); recorded as a dated line in the standard and a ruled difference, not a failed pair.
- Evidence limits: only the loader and the lot, lane and scene facts respond to the override; the saved pictures and text rows stay the captured page's. The ruled-open line is in the standard note (A19) and the --ruled file, applied only where a pair fails. The tool compares boxes and text, so a text pair that fails at lot c or storeys 1 or 3 is a real finding. Storeys 4 has no mock switch (the mock picks 1, 2, 3); it is proved by server frames here and by the headless engine in 575 #15.
- The measure spec's inputOf adds override to the harness input.

A16: the mirror test, src/tests/report-lotset-mirror.logic.test.ts. For each of the six lots it builds the server facts from the row and asserts these agree: the picture key from select (corner and storeys set); the concept set (nearest storeys set, corner or interior, RR-1346); the loader inputs (the phone drawLotOf and the engineFor key); renoLoaderStoreys, drawLot and the o10 plus-one rule; sceneFactsOf. The mirror relation: picture storeys = clampStoreys(scene storeys) for o9, o11, o12, o13; picture storeys = clampStoreys(scene storeys + 1) for o10; o7's picture reads the fitted Back storeys and is the one named exception. It imports the phone modules through vi.mock path mapping, as src/tests/property/buildFrame.property.test.ts:22-24 does.

A17: frame tests.
- buildFrame.logic.test.ts gets frameOf at four keys: corner true or false, lane on or off.
- mobile/__tests__/fixtures/engine/loader.parity.json is a NEW file generated by the scratch generator, which runs the v34 CW block, MKENG, LDR_ROWS and the L_NB code in a vm at SW.st 2 for the four keys, refuses on a sha mismatch, and stores per key hashes of: the rows after LDR_ROWS, the neighbour list, the city layer, the marks, glowX, and the model SVG at the middle of the slots of options 1, 2, 4, 5 and 8 (as ~/Buildo-scratch/lanes-20261222/mcadoptengine/gen-parity.mjs does). engineParity gets a loader describe: engineFor(key) must equal every hash. scene.parity.json, its 72 frames and its roles pin stay untouched.
- What parity proves: engineFor's engine on each key equals the mock's LE at storeys 2 (rows, neighbours, city, glow, lane, marks, frames); not the stage composition (task-572's pins) nor option 4's planner move. UNVERIFIED until run: that the rows change no timing; T13 asserts it and the lane records any task-572 pin that moves.

A18: the harness overrides.
- report-compare.tsx destructures override out of f before the spread, so the host never receives it; it reads override only inside if (__DEV__); it applies corner and lane to checked.lot and the three values to view.page.scenes where scenes exist; it shows the applied corner, lane and storeys on screen (dev only) and says storeys is read by card 575; when an override is requested and scenes are absent it throws in dev.
- The text rows keep the base page's values (choice d). The override is read only in this file and is removed with the harness route; the production bundle keeps only the redirect (T38).

A19: the standard and Spec 99 edits (C6), exact text.
- mcadopt-standard.md section 2 rule 1, dated note: "Dated note 2026-12-23 (M-246, prior text kept; task-574, MF-161; RR-1344, RR-1346, RR-1347): a card whose drawing depends on the lot runs, beside its baseline, set lots (the six lots of src/tests/fixtures/report-lots/six-lots.json x text 100 and 130 x phone sizes 390 s, 360 s, 390 m, 390 l x states 0 and rm, and the data-poor states part, empty, nf at 390 s) and set triples (all twelve Storeys by Lot by Lane combinations). The viewer settings list is: storeys, lot, lane, heights s, m, l, widths 390 and 360, text 100 and 130, states 0, rm, part, empty, nf; roof and option join the list on the cards that add them. The mock's Storeys 1, 2, 3 pair to the app's 2, 2, 3 (RR-1344); the map is the storeys_map member of six-lots.json. The loader state (slow) is drawn at storeys 2 at every setting, so its mock run uses Storeys 2 (the mock rebuilds Option 8 at M:7460 only when Storeys is not 2; RR-1346 answer 5). The six lots with harness overrides over one captured page are the accepted fixture form, not six page fixtures. Ruled open until task-575: group concepts (the main picture) at every layout whose lot is c, whose lane is 1 or whose storeys is not 2, because the live scene is card 575; at Storeys 1 the mock draws one storey and the app two (RR-1344), a ruled difference."
- Section 5, after M7: "Dated note 2026-12-23 (M-246, prior text kept; task-574, MF-161; RR-1357 decision 2): M8: the plan lists every behaviour of this card's area that the mock performs (cite the mock function and lines, the mock setting or query key that drives it, and the test that fails if the app does not do it); a behaviour in the mock's area that no row and no test names fails the card (RR-1352, RR-1354)."
- Section 3 says the questions are pasted unchanged, so the question text is not edited; a dated line follows the integration question: "Dated note 2026-12-23 (M-246, prior text kept; task-574, MF-161; RR-1357): Whole mock (RR-1357): for this card's area, read the mock's own code, list every behaviour the mock performs there, and say for each whether the plan builds it as the mock does, a named later card line owns it, or it is on no card (a finding)."
- 99_mobile_state_architecture.md, beside the 2026-12-10 note (:249; the matrix rule is :107): "Dated note 2026-12-23 (M-246, prior text kept; task-574, MF-161; RR-1346): the fast read's whatWeChecked.lot {corner, lane} and the page's scenes ride in the existing ['parcel-checking', parcelId] and ['parcel-lookup', parcelId] entries; no store, no mirror, no new query key."

A20: ready, accepted, o5, o6 and lot.laneway are untouched. T23 asserts this from report-page.json.

A21: checklist A to F is in section 12.

A22 (M8): every behaviour the mock performs in this card's area, one row each: behaviour | mock function and lines | mock setting (query key) | built here (section; test that fails without it) or the owner card line.
Main loader:
- L1 engine kind by lot, with the loader rows | LE = MKENG M:7462 | lot | A10; T12
- L2 loader rows: one-storey existing house (e1 top 3 m, eroof 3 to 5.4), options 1 and 2 at 2 storeys, option 4 the suite row, option 5 from f1 | LDR_ROWS M:7450-7459 | none, always | A10; T12
- L3 Option 8 rebuilt when Storeys is not 2 | LDR_ROWS M:7460 | st | ruled out (RR-1346 answer 5, RR-1344), the standard note (A19); the loader pairs at storeys 2 (T37)
- L4 corner setters and the city shift | M:7463; the camera offset __CITYX M:4481 | lot | A10; T12, T15
- L5 one-storey neighbours on both lots, gables raised by nbRoof | L_NB M:7752-7762, V21S.nbRoof M:3410, nb: L_NB M:7861, E.setNeighbours M:6084 | lot | A10; T12
- L6 the corner neighbour list and its sizing | TUNER_NB.neighboursFor, NB_DEF, NB_LIMITS M:5305-5333 | lot | A10; T12
- L7 lane strip by flag | E.setLane(!!state.lane) M:6084, lane: LANE M:7862, LANE M:6191 | lane | A9, A10; T16
- L8 glow x | glowX M:7862 | lot | A10; T15
- L9 city layer | drawCity M:7864-7870, cityLayerCorner M:5346-5471 | lot | A10; T15, T18, T31
- L10 corner plinth, disc, side street and trees | engine M:4535, M:4554-4567, M:4595 (ported at buildScene.ts:777, :783, :811) | lot, through setCorner | A10; T12, T15
- L11 setCorner per frame | M:6084, CFG.corner M:6252 | lot | A10 (set once per instance); T30
- L12 an unknown lot reads interior, no lane | CORNER and LANE compare to c and 1 only (M:6191); RR-1040 | lot, lane | A8, A9; T19, T22
- L13 storeys stay 2 until the page | no storeys input but M:7460 | st | A11; T17
- L14 option 4 played by the report planner | planP4 M:7763, M:7830-7831, V10S.planLoader M:6105-6112 | none | card 576 #26
Facts for the renovation loader:
- R1 the entered storeys pick the version | storeysPick M:6450, answer M:6973-6976 | entered storeys (QV.sto, from SW.st M:6442) | A12; T10, T21, T27; the loader frames card 537 #9
- R2 the version per lot and storeys | setNL M:5297, VRSL M:5292, setReno M:5521-5522 | lot, st | A12 (drawLot); T21; frames card 537 #8, card 577 #10
- R3 renovation neighbours per lot | rNbB M:7500 | lot | card 577 #14
Stored pictures:
- P1 the saved picture by corner and storeys | none: the mock's slide 1 is the live model (M:300) | lot, st | A13; T7, T9, T28 (the app's fallback, RR-1348 item 2)
- P2 renovation picture storeys, o10 plus one | none (the mock draws option-r3 live, M:5593) | st | A12, A16; T21, T36
Viewer:
- V1 the viewer set by lot, lane and storeys | V10S.configure M:6252, M:6976 | lot, lane, st | scene facts A14; T10, T36; the drawing card 575 #8
- V2 scenes at N storeys and the roof form per option | buildScenes M:5574-5593, FORMS M:6258 | st | A14 table; card 575 #11, #12
- V3 the viewer engine and plate per corner | M:6070-6071, plateTs M:5691, plinth M:7537, M:7561 | lot | card 575 #10
- V4 the viewer neighbour lists per lot | nbListFor M:5675-5676 | lot | neighboursFor A10 (T12); the lists card 575 #10, #14
- V5 the lane during a move | M:5872 | lane | card 576 #8
- V6 the overhead frame depth with a lane, the lot rectangle | M:7123, lotRectNow M:7257 | lane | card 582 #11
- V7 the circle drawn per storeys | M:7156 | st | card 582 #8
Concept set:
- C1 concepts by corner or interior and the nearest storeys set | none in the gallery code: the three settings are read only at M:6191, M:6251-6252, M:6442, M:6976, M:7123, M:7156, M:7257, M:7460-7463, M:7500, M:7537, M:7561, M:7756, M:7862, M:7868, M:10206, M:10271; ruled by RR-1346 (the distinction; answer 8) | lot, st | A16; T21
Rear-suite chip:
- S1 the rear option and its chip word follow the lane: option-6 Laneway suite with a lane, option-5 Garden suite without | REAR and REARW M:6251, the chip M:6774, the rear part M:7307 | lane | inert while o5 and o6 are hidden (RR-1301; hidden chip, RR-1356 item 1); this card sends lane on scenes.o5 and scenes.o6 (T10); the rule is card 575 #10
Mock-only hooks, not ported (FE-48): proofLoader M:6102 (look proof), the test settings M:10206 and rPrepTest and cityHTML M:10271-10272 (the comparison reads them).

5. Tests (through the real code; each with a planted change that turns it red)
Tests T2, T17, T23, T33 and the without-lot half of T6 are guards: they pass on the parent and carry planted-change evidence (plant, run red, restore), not red-before evidence. Old T8 (clampStoreys at 1, 4, 5 and null) is dropped as a new test; it already passes at report-pictures.logic.test.ts:142-143. T13 and T15 are red because engineFor and the lot argument do not exist, and each also carries a planted behaviour change. The prereg names T1 to T38.
T1 src/tests/report-checked-producer.logic.test.ts "readWhatWeChecked carries the lot's corner and lane, null without the centreline stamp": w.lot is {corner: true, lane: false} with the fake lot and {corner: null, lane: null} with a null stamp. Red: w.lot undefined before C1. Plant: drop the CASE.
T2 the same file, "the lot key never reaches core: the paced lines are unchanged". Plant: pass lot into buildTree.
T3 src/tests/parcel-lookup-gate.infra.test.ts "fast=1 sends whatWeChecked.lot as read": the three states of each flag. Red: absent before C1. Plant: send drawLot instead of the raw facts.
T4 the same file, "a stray key inside whatWeChecked.lot is refused (strict) and the view is null with its problem": it first adds a valid lot, then plants a stray key inside it (today any lot key is refused whole, red for the wrong reason). Plant: drop .strict().
T5 src/tests/fix-tune.logic.test.ts: C1 appends lot, corner, lane: whitelist.length 118 and slice(-3) equals [lot, corner, lane]; C2 appends scenes, roof: 120 and slice(-3) equals [lane, scenes, roof]. The descriptor edits the same count in field_whitelist, docs.data_story (115 names) and checks[].why (pick-by-name of 115 field(s), pinned at consumer-parcel-lookup.infra.test.ts:153), and the census twin, in the same commit. Two re-pins (trap 1).
T6 mobile/__tests__/schemas.test.ts "the checked view parses with and without lot; scenes optional". Plant: make lot required on the phone.
T7 src/tests/report-pictures.logic.test.ts:100-103 re-pin "corner true, false and null, as read": null now reads false (RR-1040). Red: the test expects null. Plant: revert to typeof.
T8 the same file, "newBuildStoreys and sceneFactsOf at raw 0, 1, 4, 5 and null give null, 2, 4, 4 and null; mainKeyOf unchanged for them" (red before: the functions do not exist; mainKeyOf is a guard). Plant: clamp max 3.
T9 the same file, "lane true, false and null without the stamp read true, false and false". Plant: lane read raw.
T10 the same file, "sceneFactsOf over every option: corner and lane booleans, storeys 2-4 for new builds and 1-3 for renovations o7, o9, o10, o11, o12, o13, o1 and o2 with their fixed roof, a null storeys or roof kept null". Plant: clamp renovations to 2.
T11 src/tests/surfaces/build-animation-content.logic.test.ts "the slice carries scene_facts; checkSceneFacts refuses a bad member". Plant: skip the check.
T12 mobile/__tests__/engineParity.logic.test.ts "engineFor equals the mock LE (loader.parity.json) at the four keys: rows, neighbours, city layer, marks, glowX and the model at options 1, 2, 4, 5 and 8". Plant: WEST_SHIFT -22.7, or NB_ROOF west 2.3.
T13 the same file, "timing is key-independent: marks, landAt and optionAt equal on all four engineFor keys". Plant: a corner start offset.
T14 the same file, "engine-port-record names the roles corner and loader with the v34 sha and lines". Plant: wrong bytes.
T15 mobile/__tests__/buildFrame.logic.test.ts "corner false: no side street, interior neighbours and city; corner true: side street, corner neighbours, corner city, glow x -15 LW". Plant: glowXOf returns BX0.
T16 the same file, "lane false and null: no lane strip; lane true: the strip". Plant: setLane omitted, which leaves the default true.
T17 the same file, "frames identical for any page storeys; no storeys input". Plant: read storeys from rows.
T18 mobile/__tests__/buildAnimation.behaviour.test.tsx "the stage passes its lot to frameOf, cityXmlOf and stillFrameOf (Reduce Motion), and the still is re-made when the lot changes". Plant: drop it in the still path.
T19 mobile/__tests__/reportChecked.behaviour.test.tsx "the host hands checked.lot to the stage; a checked view without lot draws interior, no lane". Plant: default lane true.
T20 the same file, "a corner lot's loader draws the corner city layer through the host". Plant: the host drops lot.
T21 src/tests/report-lotset-mirror.logic.test.ts "six lots: picture key, concept set, loader key, renoLoaderStoreys, drawLot and the o10 plus-one rule, scene facts agree". Plant: the phone drawLotOf reading !== false.
T22 the same file, "unknown corner and lane read interior and no lane on server and phone". Plant: the server drawLot keeps null.
T23 the same file, "ready, accepted, o5, o6 and lot.laneway unchanged". Plant: add o6 to ready.
T24 report-compare.logic.test.ts:145 re-pin: lot c now pairs (null); all twelve triples pair; state long and the stubs stay unpaired; appPageOf returns the override; storeys_map is {1: 2, 2: 2, 3: 3}. Plant: map st 1 to 1.
T25 the same file, "testPagesOf hashes six-lots.json; the storeys_map the tool reads equals six-lots.json and the map quoted in the standard". Plant: edit the note.
T26 the same file, a text test of report-compare.tsx: override is taken out before the spread and read only inside if (__DEV__). Plant: move the read above the branch.
T27 src/tests/report-pictures.property.test.ts "newBuildStoreys in [2, 4] or null, renoLoaderStoreys in [1, 3] or null, the o10 picture = clamp(scene + 1)". Plant: drop the ceiling.
T28 src/tests/report-pictures.logic.test.ts "the lane column": readLotFacts over a fake row with abuts_laneway true gives columns.abuts_laneway true; projectStoredPage gives picture_facts.o1.lane true; with the stamp null both flags are null and lane reads false; the lot.laneway row still renders Not yet available. Red: columns.abuts_laneway is undefined. Plant: leave the loop at :298 alone.
T29 src/tests/report-checked-producer.logic.test.ts "the stamp CASE texts of read-stored.ts and what-we-checked.ts are equal" (read as text). Plant: select the raw column in LOT_SQL.
T30 mobile/__tests__/buildFrame.logic.test.ts "engine isolation": a loader frame, then a viewer instance built with makeEngine is mutated (setNeighbours, setLane, setCorner), and the same frame redraws identically; key A, key B, key A give equal A frames; no setEngineTilt call on the loader or landing path. Plant: engineFor returns loaderEngine.
T31 the same file, "two lots in one module: interior, corner, interior again, with the right city string and still frame each time". Plant: one city cache.
T32 mobile/__tests__/buildAnimation.behaviour.test.tsx "a 375 wide mount of an interior and a corner stage". Plant: drop the lot at the stage.
T33 src/tests/parcel-lookup-gate.infra.test.ts "a refused or not_produced open carries no whatWeChecked.lot and no page.scenes". Plant: attach the lot before the gate.
T34 src/tests/surfaces/report-gallery.logic.test.ts "validScenes drops an unknown key, a non-boolean corner or lane, a non-integer storeys, a non-string roof; a dropped entry leaves the saved picture". Plant: accept any key.
T35 src/tests/surfaces/build-animation-content.logic.test.ts "the slice bounds equal the STOREY_SETS ends and BASE_STOREYS_MAX". Plant: hand-write 5.
T36 src/tests/report-pictures.logic.test.ts "the per-option table": every option at entered 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4 and null, and o7 at Back storeys 1, 3, 5 and null; the o1 and o2 rows have a non-null roof with no roof word stored. Plant: o7 scene from Back storeys.
T37 src/tests/surfaces/report-compare.logic.test.ts "set lots holds 132 layouts and set triples 12; all twelve pair; the slow state query has no st". Plant: drop height l.
T38 the export-bundle gate at close: npx expo export --platform android into lane scratch (the task-562 export check); the bundle holds neither __REPORT_COMPARE__ nor the key override; recorded in the lane report.

6. Commits (each green; size = check-lane-close --review-diff running total)
C0 (records; about 14,000; total 14,000): the prereg scripts/analysis/bylaw-validation/coa-expected/prereg-MF-161-1.json naming T1-T38; the lane's NEXT.md with this checklist; the panel record.
C1 (server lot facts; T1-T6, T29, T33; about 42,000; total 56,000): pictures.ts lotFactsOf and drawLot; what-we-checked.ts, lookup-flow.ts and types.ts; schemas.ts and the ReportBinding type; the descriptor, census and both 127 files (+3 names); the ledger; fix-tune to 118.
C2 (resolver, lane path, scenes, page member; T7-T11, T27, T28, T34-T36; about 61,000; total 117,000): pictures.ts newBuildStoreys, renoLoaderStoreys, sceneFactsOf and pictureFactsOf; read-stored LANE_COLUMNS and factories.ts; the ledger; lookup-flow scenes, types and schemas scenes; core.ts validScenes; report-page.json scene_facts; emit with checkSceneFacts and the slice; parcels-lookup-page.logic.test.ts; the page goldens and props fingerprints, web_landing.sample.json, the report surface goldens if stale; the descriptor, census and both 127 files (+2); fix-tune to 120.
C3 (loader engine; T12-T14, T30; about 57,000; total 174,000): buildAnimation.ts numbers and LOADER_ROWS; buildScene.ts neighboursFor, cornerNeighbours, loaderNeighbours, cityLayerCorner, glowXOf, engineFor and the comment; engine-port-record.json; loader.parity.json and the engineParity tests.
C4 (loader wiring; T15-T20, T31, T32; about 30,000; total 204,000): buildFrame.ts keyed; BuildAnimation.tsx lot prop; ReportPageHost.tsx lot={checked.lot}; the Release-build phone frame-rate run (90_mobile_engineering_protocol.md:112) on an interior and a corner never-opened lot, recorded in the lane report, or recorded OWED if no device is attached.
C5 (six lots, pairing, harness, mirror; T21-T26, T37; about 36,000; total 240,000): six-lots.json; report-compare.mjs and the measure spec; the report-compare.tsx override; the mirror test; the report-compare tests.
C6 (the A19 edits and M2 evidence; T38 at close; about 8,000; total 248,000).
Review fix allowance about 12,000: total 260,000, under the 265,000 stop. Size line (RR-1359): expected about 235,000; high about 262,000; stop 265,000. Groups: R 72,900; D 23,200; G 23,700; F 94,000 (the method of mcadopt-standard.md:36: expected 1.3 R + D + G + F, about 236,000; high 1.67 R + D + G + F, about 262,000); the D figure holds 900 bytes for the two lines of the standard decided at this fold, inside the margin.
Each test id lands with its red or plant evidence (docs/reports/red-evidence/MF-161/) in the same commit. No row id appears in a commit message (B4, trap 3).

7. Generated files that move: writer, check, changed-line evidence
- scripts/steps/_schema/src-sql-ledger.json: writer `node scripts/analysis/src-sql-ledger.mjs --write`; check `--check`; evidence: fingerprint lines only for the two files (C1, C2).
- mobile/src/generated/surfaces/mobile_parcel_detail.json: writer `node scripts/surfaces/emit-mobile-surfaces.mjs --write`; check the same command without a flag (exit 1 on drift); evidence: the scene_facts member and the input_sha line.
- src/tests/fixtures/report-page/ and web_landing.sample.json: writer `npx tsx scripts/surfaces/report-page-capture.ts` without a flag; check `--check`; evidence: a numstat with only fingerprint lines (a grep of the diff for lines other than sha is empty).
- The props files: written by REPORT_PROPS_WRITE=1 over mobile/__tests__/reportScreens.golden.test.ts, checked by that test without it.
- src/tests/fixtures/surfaces/report/: writer `npx tsx scripts/surfaces/report-capture.ts` without a flag; check `--check`; moved only if --check reports stale after C2, same evidence form.
- docs/reports/generated/: writer `node scripts/violations/generate-surface-registry.mjs` writes BOTH 127-surface-registry.md and 127-surface-review-queue.md (generate-surface-registry.mjs:1630); check `--check` compares both; expected diff the C-001 row in each and its rank (1022 may move: UNVERIFIED).
- scripts/surfaces/_schema/census/contracts.json: the census twin, edited with the descriptor and pinned equal at consumer-parcel-lookup.infra.test.ts:139-141; no writer found (task-572 hand-edited both).
- mobile/__tests__/fixtures/engine/loader.parity.json and LOADER_ROWS: written by the scratch generator outside the repo, its sha in engine-port-record; checked by T12.
- The report-compare evidence (M2): written by the tool into the lane's evidence folder, current to the new drawnSha.

8. Lane process, in order
1. Before the first edit, the wide related run: the phone suite (mobile-typecheck and mobile-tests through the push station's named steps, never by calling the root runner or joining its name, rule 18); the web files src/tests/surfaces/ (surface-conformance C-2b caught 572; mcadopt-cards reads the standard), consumer-parcel-lookup.infra, fix-tune, customer-report-read, report-pictures.logic and .property, parcel-lookup-gate.infra, parcels-lookup-page.logic, report-checked-producer.logic and src/tests/property/; engineParity (it caught 572 at b7c745fd7); report-schema.mjs --check (M3 first record). Names the lane guard blocks are split in the environment and rejoined in node.
2. Pins that move, named before the first edit: fix-tune 115 to 118 to 120 with the slice(-3) pins (T5); report-pictures.logic.test.ts:100-103; report-compare.logic.test.ts:145 only; parcels-lookup-page.logic.test.ts: both FACTS literals (:239, :285) gain lane and entered, the cases at :241-257, :311 and :317 expect page.scenes built from FACTS where picture facts exist, and a new case pins it; the 40 page fingerprints and the props fingerprints; the ledger fingerprints, the slice input_sha and both 127 files. No count pin moves: report-page.logic.test.ts:1519 stays 48, reportScreens.golden PAGE_STATES stays, engineParity's 72 stays, subset :137-138 stay.
3. Commits C1-C6 in order, each with its wide related run and the pin route (pre-commit pin-tests).
4. The station suite runs before the review inputs, at the head of C6.
5. Review inputs: one commit.
6. Review-fix rule: the reviewer file is committed before any fix (E3); the fixes are one commit, red then green, with the fix commit's files taken from git (E4).
7. After the review inputs, no commit under a covered path except that one fix commit; then the station runs again on it.
8. Close, fold dry run, fold by the tool, queue row BUILT. No board write after the push line (E5, E6).

9. What the operator sees on the phone after this card
He will see:
- An interior lot's loader as the mock draws it: the existing house one storey (today two), options 1 and 2 at two storeys (today three and four), option 4 the House + Secondary Suite, option 5 grown from the ground floor, one-storey neighbours with roofs 2.4 m and 2.2 m above the wall, and no lane strip (today it always draws one).
- A lane lot with the strip.
- A corner lot with the side street, the corner neighbours (the west house and the second house 22.8 m west, both one storey), the corner city layer, the city shift and the glow at -15 LW.
- An unknown lot drawn as interior with no lane.
- The loader house still at 2 storeys until the report is ready.
- The pictures on an unknown-corner lot taken from the interior set.
- On the dev comparison page, the six sample lots and the twelve triples switchable by override, the applied values shown.
He will not yet see:
- the live 3D resting model in the main viewer (575);
- the overhead circle, motion and completion animation (576, 582);
- the renovation scenes (577 and 537);
- option 4's move played by the report's planner (576);
- o5 or o6.

10. Hand-overs
- 575: reads page.scenes (A14) and slice scene_facts; adds the A4 frame text (B19), the parity per six lots x N 2-4 under mobile/__tests__/fixtures/engine/ from six-lots.json (575 #15) and the first pitched option (575 #9); calls neighboursFor and builds its own engines with makeEngine; holds LOADER_ROWS equal to its scene rows (575 #24).
- 576: uses engineFor(lot) and glowXOf for the overhead and motion; adds the planP4 move (576 #26).
- 577: the renovation data module reads the slice's bounds, rounding and plus-one (scene_facts) and adds no member; the phone cannot import src/lib, so renoLoaderStoreys and drawLot reach it as slice data, with the mirror test extended (577 #15).
- 565 (#11, #12): the corner and lane flags on the lot rows read lotFactsOf.
- 537 (#8): corner comes from lotFactsOf/drawLot (unknown reads interior), and its engine from engineFor. (#10): T21 asserts renoLoaderStoreys, drawLot and the o10 plus-one rule now; 537 adds the loader frames.
- 582 (#8, #11): reads the lane and lot from page.scenes and checked.lot.

11. Spec rules that bind
- Spec 136: fe.05 the server formats and the UI does no maths (storeys clamping is server-side, the phone reads booleans); fe.06 never a 0; fe.18 closed sources; fe.34 one page contract; fe.39 engine inputs bind; fe.42 the drawing is server-built and the saved picture is the fallback; fe.47 tunables are data (scene_facts, storeys_map); fe.48 no scratch mock in the repo; fe.54 a visible state for every failure (a null lot draws interior; a thrown frame keeps onFailed); fe.69 a new response key travels in the page with a closed-key check (validScenes); fe.71 o7 is a renovation.
- Spec 132 (step standard): no step is changed; the SQL ledger (Spec 122 section 6.6.1) is regenerated; Spec 132 handbook (132_step_standard_handbook.md:154): storeys_map is data in six-lots.json, not a code literal.
- Spec 126 section 0b item 8: only engine code enters, typed.
- Spec 90 (90_mobile_engineering_protocol.md:112): the loading story keeps its frame-rate pass mark (C4 run).
- Spec 99 (99_mobile_state_architecture.md:107): the two new keys are recorded by the dated note in A19.
- 00_engineering_standards.md:259: the 375px case is T32.
- Spec 137 section 7: lane life 7.1-7.5 and the known traps of 7.6, below.

12. Checklist A to F (section 4 of the standard)
- A1: met, at registration (expected 181,000, high 211,000, stop 215,000; RR-1348) and re-priced at this fold (RR-1359). Result: expected about 235,000, high about 262,000, stop 265,000; commit estimate 260,000 with the review-fix allowance.
- A2: met, section 3. Result: plan-readers on 48 entries, unexplained 0.
- A3: met, by Ids claimed MF-161. Result: confirmed free by the orchestrator at registration (not re-run here).
- A4: met, by V7 and K4 at 91b7b5b89. Result: the choices are decided (section 0).
- A5: met. Result: the Spec 137 7.6 text sha is the one quoted below.
- B1: met, section 3. Result: every not-changed line traced by reading; folder lines only for test, golden and count groups.
- B2: met, section 7. Result: eight writers, run in commit order.
- B3: met, the Files line. Result: plain paths, no queue file, no new spec path.
- B4: met, section 6. Result: ids with red or plant evidence in their commit, none in messages.
- B5: met, sections 0 and 6. Result: no split.
- B6 and B10: not applicable. Result: no migration and no database step.
- B7: met, READER CHECK. Result: tool form.
- B8: met. Result: no queue-file or card-file cite.
- B9: met. Result: no prereg rule id is used; FE ids are named in words.
- C1: met, the lens set is scripts/analysis/rule-lists.mjs lensSet (rule-lists.mjs:546) over the type and files, run by scripts/hooks/check-lane-close.mjs. Result: 14 lens files ruled.
- C2: met for plan-readers. Result: plan-prep dry run owed to the orchestrator.
- C3: met, three seats asked as in section 3 of the standard and ruled by the separate grounder Plan-Grounder-J6. Result: 32 seat findings ruled.
- C4: met, GROUNDER-PLAN.md rules every finding before this fold. Result: 89 CONFIRMED or CONFLICT, 7 REJECTED.
- C5: met, this one fold replaces text. Result: 50,287 characters before; the length after is in the fold record.
- C6 and D1 to D5: owed, orchestrator steps. Result: open.
- E1 to E6: section 8 (step 1; steps 4-6; step 6; step 8). Result: planned; departures go to a grounder (E2).
- F1: met. Result: counts from files; unverified items marked UNVERIFIED.

13. Fixed acceptance lines
- M1: met. This plan answers trap 15 and applies the standard whole (sections 1, 11, 12).
- M2: met at C6. The tool runs set lots (132 layouts) and set triples (12) for every paired option, current to the new drawnSha: storeys 1 (paired to 2), 2 and 3; lot i and c; lane 0 and 1; heights s, m and l; widths 390 and 360; text 100 and 130; states 0, rm, part, empty and nf. Storeys 4 is proved by server frames (T8, T36, T21) and by the headless engine in card 575 #15 (the mock has no storeys 4 switch). Each failed pair is fixed or ruled by the lines in A15 and A19.
- M3: met. report-schema.mjs --check is green at the first step and at close; RS-13 strict holds for no new option (the card touches no option's elements) and RS-14 holds.
- M4: met. No shown field is added; scenes is engine input, declared in report-page.json and the descriptor, not display text.
- M5: owed at close. Lines added and removed in mobile/src, src/lib and src/components. Deleted: the module constant E (buildFrame.ts:39), the module cityXml cache (:226), STILL_FRAME as an unkeyed default (kept as the interior test still). Reused: makeEngine, the setters, clampStoreys, renovationPictureStoreys, the loader-slice member form, validConcepts's form, the harness route and the compare tool.
- M6: met. seat-integration-1.md, seat-reality-check-1.md and seat-regression-1.md are on record and ruled in GROUNDER-PLAN.md.
- M7: met. No mock page, mock text or trial data; the loader port is engine code, typed rows and parity hashes only.
- M8: met, A22.

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: applies, fix-tune is re-pinned at C1 (118) and again at C2 (120), both re-pins named in sections 5 and 6
2: applies, every generated output with its writer and check is in section 7 and on the Files line, both 127 files included
3: applies, commit messages name rows in words; ids sit only in the prereg file (section 6)
4: applies, every cite was re-read at 5b07213d8; no running lane changes these files (all four lanes merged)
5: applies, the scene_facts member moves every page golden and props fingerprint and the landing sample (section 7)
6: not applicable, no new file falls under the chk3 component globs of docs/reports/policy/policy-config.json
7: applies, every red test and count pin is in section 5 and section 8 step 2, found by grep
8: applies, corner and lane read parcels.is_corner_lot and abuts_laneway, null only without the centreline stamp; false includes no-match lots (section 2, A8)
9: applies, the props member carried over by the capture keeps its writer reportScreens.golden in REPORT_PROPS_WRITE mode; no props value changes
10: applies, the Files list is written once in the Description
11: applies, the review record and fix check are written once and last; a re-issue takes the next number
12: applies, the loader stage keeps its box at 375px and tablet; the corner and lane change only the drawing inside it (section 9; T32)
13: not applicable, no no-value or placeholder copy is added; a null fact draws interior or the saved picture
14: applies, the earlier fold items carried for this card are the V7 card A lines A8-A21, all in section 4, and the plan fold rulings of GROUNDER-PLAN.md
15: applies, the McAdopt standard is applied whole in sections 1, 11, 12 and 13

null: applies, a null corner or lane reads interior or no lane (A8, A9); a null, 0 or negative storeys or a null roof keeps the saved picture (A12, A14), and validScenes drops a bad entry (T34)
link expired: not applicable, this card signs no link; the picture links keep their existing expiry handling
request fails: applies, a failed lookup leaves checked null, so no loader plays (useParcelLookup.ts:214-215); a thrown checked read is null with its problem (lookup-flow.ts:66-75)
row absent: applies, an unknown parcel gives readWhatWeChecked null and no checked view; a missing centreline row gives null facts
user not entitled: applies, the lot facts ride inside the response the route's meter and refusal already gate (route.ts:20, a refusal returns no payload); T33 pins a refused open with no whatWeChecked.lot and no page.scenes
Reduce Motion: applies, stillFrameOf takes the lot, so the still house is drawn on the right lot and re-made when it changes (T18)
read error: applies, the producer catch logs and returns null (what-we-checked.ts:171-178); a frame error keeps onFailed

Database: adds no table, it reads two existing parcels columns through the centreline stamp, and writes nothing

Plan review round 1: 89 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-574/GROUNDER-PLAN.md; triage docs/reports/reviews/task-574/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 HIGH folded The tool runs set lo
plan-compliance-agents-s5-1to3#2 MED folded The mock's Storeys 1
plan-compliance-agents-s7-s11#1 MED folded The viewer settings
plan-compliance-agents-s7-s11#2 MED folded the map is the store
plan-compliance-agents-s7-s11#3 MED folded set triples = the tw
plan-compliance-agents-s7-s11#5 HIGH folded its storeys, lot and
plan-compliance-inc-1#1 HIGH folded subset() is kept unc
plan-compliance-inc-1#2 HIGH folded T24 report-compare.l
plan-compliance-inc-1#3 MED folded the tool reads store
plan-compliance-inc-1#4 MED folded states 0, rm, part,
plan-compliance-mobile-90#1 HIGH folded and the data-poor st
plan-compliance-mobile-90#2 MED folded the Release-build ph
plan-compliance-mobile-90#3 MED folded The standard note qu
plan-compliance-mobile-99#2 HIGH folded viewports 390 s, 360
plan-compliance-mobile-99#3 HIGH folded appPageOf returns {p
plan-compliance-mobile-99#4 MED folded Dated note 2026-12-2
plan-compliance-mobile-99#5 MED folded the fast read's what
plan-compliance-ms-1#1 HIGH folded heights s, m and l;
plan-compliance-plan-protocol#1 HIGH folded Storeys 4 has no moc
plan-compliance-plan-protocol#4 MED folded set lots (the six lo
plan-compliance-step-132#1 HIGH folded plus six lots x text
plan-compliance-step-132#3 MED folded The loader state (sl
plan-compliance-surface-136#1 HIGH folded o7 renovation (fe.71
plan-compliance-surface-136#2 HIGH folded Renovation pages pai
plan-compliance-surface-136#3 MED folded Ruled open until tas
plan-compliance-surface-136#6 MED folded validScenes in core.
plan-compliance-surface-136#7 MED folded Only state long and
plan-error-paths#2 MED folded newBuildStoreys(raw)
plan-ux#2 HIGH folded LOADER_ROWS, the typ
plan-ux#4 HIGH folded L5 one-storey neighb
integration#1 HIGH folded the copy loop at :29
integration#2 HIGH folded o1 new build | newBu
integration#3 HIGH folded Two new sets, each w
integration#4 HIGH folded both FACTS literals
integration#5 HIGH folded neighboursFor(nb, ki
integration#6 MED folded Card 575 calls neigh
integration#7 MED folded writes BOTH 127-surf
integration#8 MED folded check the same comma
integration#9 MED folded for state slow mockQ
integration#10 MED folded One source for the b
reality-check#1 HIGH folded a list that is not a
reality-check#2 HIGH folded picture storeys = cl
reality-check#3 HIGH folded engineFor({corner, l
reality-check#4 MED folded storeys 2-4 for new
reality-check#5 MED folded the pairing map is p
reality-check#6 MED folded The tool compares bo
reality-check#7 MED folded Tests T2, T17, T23,
regression#1 HIGH folded cityXmlOf(lot) cache
regression#2 HIGH folded lotFactsOf(columns)
regression#3 MED folded the guard at :70 get
regression#4 MED folded then plants a stray
regression#5 MED folded PictureFacts gains l
regression#6 MED folded o7's picture reads t
regression#7 MED folded the renovation maxim
regression#8 MED folded Its instances are re
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-23 (plan fold of Plan-Grounder-J6; RR-1358, RR-1359; orchestrator decision under RR-1357 and RR-1311): the Files line gains docs/reports/generated/127-surface-review-queue.md, src/lib/surfaces/report/core.ts, docs/specs/03-mobile/99_mobile_state_architecture.md, src/tests/report-pictures.property.test.ts, src/tests/parcels-lookup-page.logic.test.ts, src/tests/factories.ts and src/tests/surfaces/report-gallery.logic.test.ts; mobile/__tests__/fixtures/engine/loader.parity.json replaces corner.parity.json. The standard gains M8 in section 5 and a whole-mock line under the integration seat question, both as dated lines (undo: drop the two lines).

2026-12-23 taken on the board at lane launch (lane mclotset574, worktree /Users/brettpreston_macmini/Buildo-wt-mclotset574, branch wf2/mclotset574), RR-0240

2026-12-23 commit 0 (lane mclotset574): prereg-MF-161-1.json (round 304) with the panel record docs/reports/panels/MF-161.json and the review context context-r2.md, records only, before any frontend path moves.

Dated note 2026-12-23 (lane mclotset574; grounder ruling GROUNDER-FILES-1 in the lane dir): the Files line gains scripts/analysis/bylaw-validation/coa-expected/prereg-MF-161-1.json, docs/reports/panels/MF-161.json and docs/reports/red-evidence/MF-161/ (the commit 0 paths and the plan's red evidence folder, as task-572's line had); the plan hash moves with this edit and its re-grounding is owed to the orchestrator's plan grounder.

2026-12-23 C1 (lane mclotset574): server lot facts; tests T1-T6, T29, T33 written first. Departure (test-only): the three existing producer cases that pass readWhatWeChecked's result to buildTree strip the lot (pacedOf), and the gate test's mocks carry lot (CHECKED_READ), since the producer now returns the lot beside the paced lines.

2026-12-23 C2 (lane mclotset574): tests T7-T11, T27, T28, T34-T36 and the re-pins (report-pictures pure-facts pin gains lane and entered, beside the :100-103 re-pin; parcels-lookup-page FACTS and scenes; fix-tune 120) written first. Departure: the phone page schema's scenes landed in C1 with T6.

Dated note 2026-12-23 (lane mclotset574; grounder ruling GROUNDER-FILES-2 in the lane dir): the Files line gains src/tests/customer-report-read.logic.test.ts; its route page pin gains scenes (A14) and its lot columns pin gains abuts_laneway (A13), test-only; the 15-statement pin holds. Plan section 3 called the file not changed.

Dated note 2026-12-23 (lane mclotset574, C3): engineFor and its loader parity landed; the four keys equal the v34 LE at first run. The generator runs the v34 page itself in headless Chromium per key rather than a vm over the same code (the page edited in memory only to expose closure values). cityLayerCorner is the engine's cityLayer(true), one function with two caches.

Dated note 2026-12-23 (lane mclotset574; grounder ruling GROUNDER-FILES-3 in the lane dir): the Files line gains scripts/steps/_schema/consumer-registry.json and the Target Files lines of specs 55 and 62 (generator output for the C1 reads; gate D is enforced at src/tests/gate-consumer-registry.infra.test.ts:153). The plan named only the SQL ledger.

Dated note 2026-12-23 (lane mclotset574, C4; grounder ruling GROUNDER-FILES-4): the Files line gains mobile/__tests__/buildScene.logic.test.ts. The loader's samples move to the mock loader's own L_SAMPLE [2123, 2123, 2198, 3165, 2476, 2847, 2045, 3484] (prior 3184 for options 1, 2 and 4); S5, S6 and S14 re-pinned test-only. The Release-build frame-rate run is OWED (it needs the operator at the phone).

Dated note 2026-12-23 (lane mclotset574, C5; grounder ruling GROUNDER-HARNESS-5): the captured pages carry no scenes and no checked lot, so the harness applies the override to the checked view's lot and to page scenes only where they exist, shows the values on screen, and throws only when nothing carries it (A18 read literally would throw on every page pair, against A15). T25 moves to C6 with the standard note it reads.

Dated note 2026-12-23 (lane mclotset574, C6): the A19 exact texts landed (standard rule 1 note, M8, the whole-mock line, the Spec 99 note); T25 reads the map the standard quotes.

Dated note 2026-12-23 (lane mclotset574; grounder ruling GROUNDER-SIZE-6): the review diff was 270,330 over the 265,000 stop after C6; the red evidence c1, c2 and c4 is trimmed to the failing names, the error lines and the totals (the full runs kept in the lane folder), as task-572 did. No code moves; the red proof is kept (names and reasons).

2026-12-23 M2 set triples ran at f8157dc47: 120 pairs passed, every triple pairs, no open row depends on storeys, lot or lane; open rows are report-page groups with owners task-566, task-579, task-567, task-575 (GROUNDER-COMPARE-7); evidence docs/reports/red-evidence/MF-161/m2-compare-after.txt. Set lots running.

2026-12-23 C7 (GROUNDER-HARNESS-8, a build commit before the station): set lots timed out at every state nf layout because appPageOf sent an override to the miss page, which carries neither a checked view nor a page, and the harness throws (GROUNDER-HARNESS-5). Fix: NO_LOT_CARRIER (miss, error) gets no override; those rows carry 'measured, no override applied (page carries none)'; the measure spec sends the override key only when given. T39-T41 added, red at eff78a9a2 (c7-red.txt). Plan correction: lines 328 and 341 read with the HARNESS-5 and HARNESS-8 wording (no override for a page that carries no lot; the throw stays for a pair that asks for one); the A19 note carries the evidence limit.

2026-12-23 C8 (GROUNDER-STATION-9): the station on 5bc9c88d0 failed two tests: the option-literal scan (C2 added the 'o7' literal list and left the 'o10' baseline entry stale) and buildFrame.property (it read loaderEngine timing while the frame reads engineFor(INTERIOR) since C4; GROUNDER-FILES-4 had called it shape-only). Fix: pictures.ts reads the renovation sections from the page table; the scan baseline shrinks by 'o10'; the property reads engineFor(frame.INTERIOR). Files line widened with the two test paths.

2026-12-23 M2 set lots at 5bc9c88d0: 1320 pairs passed, no open row depends on the lot (lotDependentLayouts 0 for every option); the 60 nf rows per option are marked no override; owners per GROUNDER-COMPARE-7 follow-up, with the nf miss-screen rows unowned (question to the orchestrator). State slow re-run at 6ca1c32a3: 120 pairs passed. Evidence docs/reports/red-evidence/MF-161/m2-compare-lots-after.txt.

2026-12-23 output review round 1 (GROUNDER.md, Output-Reviewer-574): 3 findings. review#1 LOW fixed (validScenes takes a storeys of one or more; T42 red first); review#2 LOW and review#3 NIT closed in TRIAGE.md as the plan's own choices.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Built (lane mclotset574, MF-161, ADOPT.LOTSET): the lot's corner and lane come from one source for the loader, the pictures and the scene facts. The phone report's loader draws the customer's lot as the mock v34 LE does: a corner lot gets the side street, the corner neighbours and the corner city layer; a laneway lot gets the lane strip; an unknown corner or lane reads interior and no lane. The page carries per-option scene facts (fail closed to the saved picture). Six sample lots, all twelve Storeys by Lot by Lane triples paired in the comparison tool, and the dev harness override.

Work commits: C0 37cacb439, C1 5c1605402, C2 72953b2ac, C3 b84fdc93d, C3b c5a3ad31b, C4 827d81c0d, C5 43da2202e, C6 2ec408430; evidence trim f8157dc47; M2 triples eff78a9a2; C7 5bc9c88d0 (no override to the pages that carry no lot, GROUNDER-HARNESS-8); C8 6ca1c32a3 (renovation sections read from the page table; two re-pins, GROUNDER-STATION-9); M2 lots 3dd258191; records 5a399082a; review inputs f5068ca97; grounder file bd123fa74; review fix d00db2912; round records 351cfb3bb.
Size: 289,675 at 5a399082a (check-lane-close --review-diff), over the 265,000 stop and under the 350,000 bound (mcadopt-standard.md:38); ruled under E2 by GROUNDER-SIZE-6.
Station: FAIL 5bc9c88d0 (option-literal scan, buildFrame.property; fixed in C8); 6ca1c32a3 suite green, refused (the lane wrote a file during the run); PASS 3dd258191; PASS d00db2912.
M2 (#2): report-compare against mock v34, drawnSha 1fe6a22b: set triples 120 pairs passed (every triple pairs; the twelve layouts of each option fail the same key set); set lots 1320 pairs passed (lotDependentLayouts 0 for all 10 drawn options; the 60 nf rows per option marked no override); state slow 120 passed. Open rows are report-page and state-screen groups this card does not draw, ruled with owners (GROUNDER-COMPARE-7 and follow-up): task-566, task-579, task-567, task-575, task-565; the nf miss-screen rows have no owner on record (question to the orchestrator). Not proven: counts equal to the base's. Evidence docs/reports/red-evidence/MF-161/m2-compare-after.txt and m2-compare-lots-after.txt.
M3 (#3): report-schema.mjs --check exit 0 at the first step (m3-first.txt) and at close (docs/reports/lanes/2026-12-23/mclotset574/m3-close.txt): RS-13 WARN (12), RS-14 PASS.
M5 (#5): mobile/src +237 -40, src/lib +111 -16, src/components 0 (git diff --numstat 488059648..HEAD); mobile/app +25 -2, scripts/surfaces +67 -8, scripts/analysis +172 -10. Deleted: the module constant E of buildFrame.ts (now engineFor), the module cityXml cache (now per corner), the always-on lane strip, notPairedReason's storeys, lot and lane conditions, the EXPAND_OPTION literal. Reused: makeEng (engineFor), cityLayer, drawLot, the existing harness route and ReportPageHost.
Departures (each ruled, in the lane rulings RULING-*.md): Files line widened four times plus C8 (FILES-1 to 4, STATION-9); harness throw form (HARNESS-5) and no override to miss and error pages (HARNESS-8); the size over the stop (SIZE-6). Plan hash re-grounding after the Files-line widenings is owed to the orchestrator.
UNVERIFIED on a device: the corner city, neighbours and glow, the lane strip, the samples; the Release-build frame-rate run (Spec 90 :112, 30 frames a second, no stall over 100 ms) on a never-opened corner lot and interior lot is owed to the operator's phone walk (steps in REPORT.md).
Validation (the reviewer's, GROUNDER.md "## Validation"):
- plan: plan body lines 116-300 (A8 to A14, A10, A11, A12).
- findings: core.ts:601, buildFrame.ts:47, report-compare.tsx:41.
- descriptors: types.ts CheckedViewSchema lot and ReportPageViewSchema scenes.
- milestone: report-compare.mjs, six-lots.json, mcadopt-standard.md dated notes.
- exploit: acceptance #8, #9, #13 traced; null corner or lane reads false.
- red-green: c1 to c8 red evidence read.

Review round 1: 1 fixed, 0 task, 0 ruling, 2 wontfix, 0 pile; grounder docs/reports/lanes/2026-12-23/mclotset574/GROUNDER.md; triage docs/reports/lanes/2026-12-23/mclotset574/TRIAGE.md

review#1 LOW fixed d00db29
<!-- SECTION:FINAL_SUMMARY:END -->
