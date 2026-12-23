---
id: TASK-574
title: >-
  McAdopt card: the lot's corner, lane and storeys from one source for the
  loaders, the pictures and the main viewer, the corner scene ported, six sample
  lots (ADOPT.LOTSET; RR-1344, RR-1346, RR-1347, RR-1104)
status: LATER
assignee: []
created_date: '2026-12-23T14:50:00Z'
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
