---
id: TASK-525
title: >-
  McReport gallery card: the concept carousel and See blueprint on the report
  page (split from task-485)
status: LATER
assignee: []
created_date: '2026-12-08T02:13:00Z'
updated_date: '2026-12-10T21:26:00Z'
labels:
  - McFrontend
  - R03
  - LANE-REPORT
milestone: m-3
dependencies:
  - TASK-485
  - TASK-520
priority: high
type: build
ordinal: 1015
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
type: build

Opened on the operator ruling RR-0920 part (d) of 2026-12-08 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4752), verbatim: "yes picture card concept carousel and see blueprint can move to a new card - ensure it runs right after and is labeled with the right lane and priority". Split from task-485.

Order: the report lane runs task-485, then task-520, then this card, then task-132. RR-1075 item 4 (:5751): "4. yes". RR-1066 (:5700): "add 525 to behind 520". Lane label LANE-REPORT; planned lane mcreport525; priority high.

Design source: draft v4 candidate 5 of 2026-12-08, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html. RR-1070 (:5724): "1 yes - only teh most recent approved." RR-1068 (:5712): no earlier edition is used. This replaces the draft v3 reference in the note of 2026-12-08.

What a person sees:
- A gallery behind each option's main picture: the concept photos chosen for the lot, a 1 / N counter, Previous and Next arrows, "See concepts", and a small inset of the main picture that returns to it. RR-1011 item 2 (:5370): "It has an arrow to move to the concept images but there is an arrow to move back. The main image becomes a small box in the top left corner as the user looks at the concept photos. Some concept images may have a link to blueprints." RR-1012 item 2: "we should use a existing component for the carousel".
- "See blueprint" on a concept that has blueprints. It opens that concept's blueprints. RR-0621: "Teh see blueprint will open a blueprints page for that #D concept". RR-0874: "May have more than one blueprint with a #D concept photo or none. Maximum five".
- On the phone, candidate 5's frames for the lot-size box, About this lot box and Add lot size sheet; on the web, candidate 5's 768 px and 1100 px rules for the cover card, type sizes and tile look. RR-1018 (:5411): "When you say not in this card you ned to find an existing card and add - but yes to all".

Scope:
- The concept and blueprint read and signing, beside task-485's main pictures, chosen by selectConcepts (task-502).
- The concepts response key, the gallery and See blueprint parts, page texts and flags, and one register row.
- The web and phone gallery, and the blueprint sheet.
- The stable picture cache key on the phone (RR-0923 (b)). Served sizes are settled by the operator's answer (RR-1067 item 3).
- The frames, the wide-screen rules and the shadows.
- All 11 task-525 tags in the page table close.

Not in scope:
- The saved From the side pictures (pending the operator's answer on the cut).
- The inner Other roof form galleries (task-132; o8 task-186).
- Option 6 and the Option 7 tracks (held; task-138).
- The batch import (task-126).
- A store holding only a reference (RR-1071 item 2).
- Pictures in the pdf and the admin preview.

Concepts are read by the stored fields task-485 writes (picture key option / house type / form, corner, storeys, lot_size_band, position), never by file name; task-126's import turns names into those fields (RR-1065, RR-1067).

Files: backlog/tasks/task-525 - McReport-gallery-card-the-concept-carousel-and-See-blueprint-on-the-report-page-split-from-task-485.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-135-1.json, docs/reports/panels/MF-135.json, docs/reports/red-evidence/MF-135/, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/03-mobile/99_mobile_state_architecture.md, scripts/surfaces/_schema/report-images.json, src/lib/report-projection/pictures.ts, src/lib/supabase/report-media-signer.ts, src/lib/parcels/lookup-flow.ts, src/lib/surfaces/report/core.ts, src/app/api/parcels/lookup/types.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, scripts/surfaces/_schema/census/contracts.json, docs/reports/generated/127-surface-registry.md, scripts/steps/_schema/src-sql-ledger.json, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/report-page-capture.ts, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-v2.sample.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/00-architecture/00_system_map.md, src/components/report/ReportPage.tsx, src/components/report/ReportPageToggles.tsx, src/app/globals.css, mobile/tailwind.config.js, mobile/src/lib/schemas.ts, mobile/src/hooks/useParcelLookup.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/constants/reportPage.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/surfaces/report-gallery.logic.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/supabase-report-media-signer.security.test.ts, src/tests/parcels-lookup-page.logic.test.ts, src/tests/consumer-parcel-lookup.infra.test.ts, src/tests/fix-tune.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/report-schema.logic.test.ts, src/tests/surfaces/report-colours.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/nav-by-route.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/surfaceRenderer.smoke.test.tsx, mobile/__tests__/useParcelLookup.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 On an option whose picture place holds stored concepts chosen for the lot (corner lot, the best-fit storeys at the nearest declared set, lot-size band), the picture box shows slide 1 (the main picture or its empty box), then each concept in position order. It also shows the counter "1 / N", the Previous and Next arrows (disabled at each end), "See concepts" on slide 1 and, off slide 1, the 68 px inset that returns to slide 1. This holds on the web at 375 px, 768 px and 1100 px, and in the phone app.
- [ ] #2 See blueprint shows on a concept slide that has at least one stored blueprint and opens that concept's blueprints in position order (in the form the operator answers). It is left off on a concept with none, on slide 1 and on every nearby-project card.
- [ ] #3 An option with no concept stored or chosen, a failed or timed-out read, an unsigned link or an expired link shows no gallery controls, and the page still serves. A picture that fails to load is removed on the web and the phone.
- [ ] #4 Concept and blueprint links are signed in the main pictures' one batch under the same deadline. The signer accepts the blueprint path shape and refuses any other. Nothing shows while MAXBLD_WEB_LIVE is false.
- [ ] #5 The phone caches every report picture by its asset id.
- [ ] #6 Every gallery and blueprint word is a page text from candidate 5, filled on the server. The client does no counting (the FE-05 scan stays green).
- [ ] #7 The page table holds no task-525 tag, and GAL and BP are placed as parts. TG3, the TG3b plant, TG4 and the E-GAP sentence are re-pinned, and report-schema --check passes.
- [ ] #8 Candidate 5's frames for the lot-size box, the About this lot box and the Add lot size sheet are drawn on the phone. Its 768 px and 1100 px web rules (cover card, type sizes, tile look) are drawn on the web. Shadows follow the operator's answer.
- [ ] #9 Every named test went red, then green, and the station suite passed.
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
PLAN-525-v1. Planner, read-only, 2026-12-10. Every cite was read at board head 12232c7bf; task-485's lane was read at wf2/mcreport485 tip f7d97c348 (git log and git show only).
Known traps: Spec 137 §7.6 sha256:dd765dcdab10
Domain: Cross-Domain (CLAUDE.md Domain Rules). The work covers the server read (src/lib), the lookup route types, the web page and the phone page.
Nothing was run, no database was read and no file was written. The Files line is in the Description; this plan refers to it and does not repeat it (trap 10).

0. Order and launch gate
STOP unless all of these hold at launch:
- task-485 is folded into the board. It is RUNNING in lane mcreport485 with C0 to C2 and C4 part A built (a92783f26, 165754ba6, 81c1b848f, e3aadd231, 29b5ba5cb, f7d97c348); its C3/C4 parts B to D (phone and web drawing, page table, tool, notes) are still to come (~/Buildo-scratch/lanes-20261210/mcreport485/NEXT.md).
- task-520 is folded into the board. The operator ruled the lane order "485, then 520, then 525, then 132": RR-1075 item 4, MORNING-DECISIONS.md:5751 ("4. yes"), and RR-1066 :5700 ("add 525 to behind 520").
- No lane whose Files line shares a path with this card is RUNNING, or BUILT and not folded (Spec 137:218).
- The operator has answered Q2 (the cut and the size) in section 14.
The launch tools check none of these (Spec 137:209 lists their refusals, and a dependency is not one of them), so this step is the only gate.
At launch, ids are claimed with mkdir ~/Buildo-scratch/ids/<id> and an owner file:
- the queue row: next free MF id, GUESS MF-135 (MF-134 is the highest dir today);
- the register row: next free FE id after task-520's FE-68, GUESS FE-69;
- the prereg round: next free after round-272.
Every cite in a file task-485 or task-520 changes is by content (function, row or test title), never by line. Both cards fold before this one launches, and the lane re-reads each such cite after the second fold (trap 4).

1. What this card needs from the cards before it
From task-502 (BUILT, pushed, close bbe714fff):
- migration 341: role main/concept/blueprint, concept_asset_id, at most five blueprints per concept (the media_assets_blueprint_order index), and the role in media_assets_report_order;
- selectConcepts in src/lib/surfaces/report-images/select.ts: corner, then storeys, then lot-size band; it returns the chosen set in position order;
- the five lot-size edge rows report_image_lot_size_edge1..5_m2 (logic_variables, inserted by 341).
From task-485 (by content, its Files line):
- the closed picture place list picture_keys and storey_sets in report-images.json;
- in pictures.ts: mainKeyOf, clampStoreys, pictureFactsOf (corner, the storeys of <o>.side.storeys, lot_size_m2), the read-and-sign flow under one deadline (media_storage_timeout_ms), and REPORT_SIGNER;
- signReportPaths in report-media-signer.ts;
- ViewImage with expires_at and desktop (core.ts), and page.images set in lookup-flow.ts after mobilePageView;
- the lenient images parse in mobile/src/lib/schemas.ts and the expired-image drop in useReportScreen (mobile/src/hooks/useParcelLookup.ts);
- on the web, PictureImg (the load-failure leaf in ReportPageToggles.tsx); on the phone, the expo-image Image in COMPONENTS;
- the picture box: 204 px radius 18 on the phone and at 375 px on the web, 320 px radius 16 from 768 px, the three stage tokens;
- the admin library that loads concepts (rule corner, storeys, lot_size_band, position) and blueprints (concept_asset_id, position 1 to 5).
From task-520: nothing functional. It shares files and moves pins this card moves again:
- PAGE_RESPONSE_KEYS gains bylaws;
- REPORT_UI_CLOSED gains chip, and ReportActions gains select_chip;
- the nav-by-route pinned report action names;
- the TG3 owners, the TG4 PINNED map and the E-GAP sentence;
- the props goldens and the report capture goldens.
Shared Files-line paths:
- With task-485: report-page.json, page-text.json, report-presentation.json, report-v2.decl.json, report-images.json, pictures.ts, report-media-signer.ts, lookup-flow.ts, core.ts, src/app/api/parcels/lookup/types.ts, the F02 lookup descriptor, census/contracts.json, 127-surface-registry.md, src-sql-ledger.json, 00_system_map.md, maxbld-report-v2-schema.md, web_landing.sample.json, Spec 99, Spec 126, ReportPage.tsx, ReportPageToggles.tsx, globals.css, mobile/tailwind.config.js, schemas.ts, useParcelLookup.ts, ReportBinding.tsx, ReportPageHost.tsx, SurfaceRenderer.tsx, reportPage.ts, src/tests/fixtures/report-page/.
- Tests shared with task-485: report-pictures.logic, supabase-report-media-signer.security, parcels-lookup-page.logic, consumer-parcel-lookup.infra, fix-tune.logic, report-page.logic, report-page.ui, report-schema.logic, report-colours.logic, surface-conformance.logic, reportPage.behaviour, reportScreens.golden, surfaceRenderer.smoke, useParcelLookup.test.
- With task-520: Spec 135, Spec 136, surface-rule-map.json, report-page.json, page-text.json, report-v2.decl.json, report-presentation.json, report-page-capture.ts, core.ts, ReportPage.tsx, ReportPageToggles.tsx, ReportBinding.tsx, ReportPageHost.tsx, SurfaceRenderer.tsx, reportPage.ts, src-sql-ledger.json, the four docs/reference report files, web_landing.sample.json, 00_system_map.md, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/.
- Tests shared with task-520: report-page.logic, report-page.ui, report-schema.logic, surface-conformance, web-landing.logic, nav-by-route.logic, reportPage.behaviour, reportScreens.golden.
task-126 (the batch import, LATER, not built): nothing here depends on it. Concepts and blueprints loaded one at a time through task-485's admin library show; the carousel shows what is stored (card Description; RR-0874 "professional photos"). The file-name nomenclature (RR-1065, MORNING-DECISIONS.md:5694) is read only by task-126's import, which writes the stored fields this card reads (RR-1067 items 1 and 2, :5706-5707).

2. Design source and what it draws
The approved mock is candidate 5, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html ("B5"):
- RR-1070 :5724, verbatim: "1 yes - only teh most recent approved.";
- RR-1068 :5712, verbatim: "ensure the most recent addition of the mock report is followed (do not I repeat do not use an ealier addition)".
This replaces the card's 2026-12-08 reference to draft v3. The parts are below.

GAL, the gallery (B5:301-337, :464-466, :1092-1101, script :2170-2185):
- Slide 1 is the main picture with its caption and "See concepts" (B5:1094). Concept slides follow in position order, each a figure with the caption chip "Design concept, example" (B5:1095).
- The track scrolls sideways with snap. Each slide is calc(100% - 40px) wide with an 8 px gap, so the next slide peeks (B5:305-310). Scroll-driven stacked clip-path animation where supported, none under reduced motion (B5:315-320, :337).
- Previous and Next are 44 px round buttons. They are drawn at every width (F16, B5:464-465): top 50% from 768 px, top 62% below 768 px (B5:466). Each is disabled at its end (B5:330, :2175).
- Counter "<i> / <N>", top right at 40 px + 12 px, aria-live polite (B5:334, :1101).
- Off slide 1, the 68 px inset (radius 14, at 12/12) is shown; tapping it returns to slide 1 (B5:321-326, :1099, :2178-2182). "See concepts" is shown on slide 1 only (B5:2175). Arrow keys and Home/End move the track (B5:2183).
- Only the slide in view shows its caption (B5:338-339).
- The operator's ruling (RR-1011 item 2, :5370, verbatim): "Look at the mock report and try it. It has an arrow to move to the concept images but there is an arrow to move back. The main image becomes a small box in the top left corner as the user looks at the concept photos. Some concept images may have a link to blueprints. That's its".
- RR-1012 item 2 (:5377), verbatim: "we should use a existing component for the carousel - this is not difficult".

BP, See blueprint (B5:656, :1095-1097, note :1136):
- A chip "See blueprint" on a concept slide that has blueprints; none on slide 1; none where the slide has data-blueprint off.
- RR-0621 (:3187), verbatim: "Teh see blueprint will open a blueprints page for that #D concept".
- RR-0632 (:3235), verbatim: "the see blueprints are only for the concept drawings in the main image. Remove all of these for the COA".
- B5 does not draw the blueprints page: "the page is not drawn, so the button does nothing here" (B5:1136). Its form is Q1.
- RR-0874 (:4613), verbatim: "May have more than one blueprint with a #D concept photo or none. Maximum five".

Where the galleries sit:
- B5 draws them on o1 :1093, o2 :1164, o3 :1214, o4 :1275, o5 :1328, o6 :1367, o8 :1529, on the o7 scenario tracks :1428-:1517, and in the inner Other roof form blocks :1239, :1300, :1550.
- This card builds the main-box gallery on the sections the page table tags task-525: GAL on o1 to o5 and o8, BP on o1 to o4 and o8 (11 owed entries). Section 11 lists the rest.

3. Rules
- FE-05 and Spec 128 Rule 16: no maths in a report surface. src/tests/surfaces/report-no-maths.logic.test.ts scans src/components/report and the binding modules, ReportBinding.tsx included.
- FE-41 / H pass: absent data leaves the part out.
- FE-42 note (4) and (6)(b): (6)(b) is answered by RR-1011 item 2, and this card records that in a dated note.
- FE-43: a sheet with its own address. FE-45 / fe.45: device state. fe.46 / Spec 126:75: existing components only.
- fe.54: a visible state for every failure. fe.61: Daylight report-* tokens only. fe.63: the heart stays in the title row.
- FE-67: the response-key-plus-part precedent. Spec 126 item 4 (:75). Spec 99 (no new store). Engineering Standards 1.1 (44 px targets). Spec 137 7.1.

4. Changes

C0: the prereg prereg-MF-<n>-1.json and the panel record docs/reports/panels/MF-<n>.json, committed alone with the card, each written once by its tool. rules[] holds FE-05, FE-41, FE-42, FE-43, FE-45, FE-54 and the new FE row, all RULED at commit.

C2, the server (C1 is its red step).
(a) pictures.ts, the concept and blueprint read:
- The main read's SQL becomes role = ANY($2), with main and concept, over the same keys. One read, ordered by scenario_key, role and position (media_assets_report_order).
- Each option's concept key is its main key (mainKeyOf; RR-0991 keys, Spec 135 FE-42 note (4) "Concepts use the same keys").
- selectConcepts runs on that key's concept sets with:
  - the corner fact as read;
  - the storeys fact through clampStoreys. This is the same nearest-set step as the main picture (RR-1071 item 1, :5731, verbatim "1 yes"; applying it to concepts is a reading, not a ruling, as the card's 2026-12-09 note reads it for the side pictures);
  - lot_size_m2;
  - the five edges, read with the media limits in one logic_variables statement by key name. A missing or non-rising edge set throws ImageSelectError, which is logged, and that option gets no concepts.
- One second statement reads the blueprints: kind = 'blueprint' AND concept_asset_id = ANY(the chosen concept ids), ordered by concept_asset_id and position.
- Every path (main, concept, blueprint) is signed in one batch under the existing single deadline.
- The output is concepts: Record<option, ConceptView[]>, where ConceptView = {asset_id, alt, src, expires_at, blueprints: {asset_id, alt, src, expires_at}[]}.
- What is left out: a concept whose link is not signed is left out; a blueprint not signed is left out, and a concept left with none has no See blueprint.
- Logs carry stage, counts and ids only. Pictures never fail the page (fe.54).
- Both statements are registered in src-sql-ledger.json.
(b) report-media-signer.ts: the accepted shape widens from report_image/<uuid>.<ext> to report_image or blueprint, the two kinds pathFor writes for report pictures (contract path_template). Any other shape is still skipped. A plant proves that ad_creative/<uuid>.png is refused.
(c) lookup-flow.ts: page.concepts is set beside page.images, from the same call; the fast read still skips it.
(d) core.ts:
- PageView gains concepts.
- validConcepts follows the validProjects form: closed keys, every leaf a non-empty string, at most three concepts (positions 1 to 3 of RR-1065's names) and at most five blueprints. An invalid entry is dropped whole.
- concepts joins PAGE_RESPONSE_KEYS.
- buildPage sets the page flag gal_<o> true only when the validated list holds a concept (the nbr_cards_<o> form, FE-67).
- buildPage expands the slides and builds every count with no arithmetic: the slide list starts with slide 1, and each concept is pushed; the index is the length push returns, and N is the list length (the brief B15.n form). Each slide's counter and spoken name are content templates filled on the server.
- Per slide it builds brief GAL.n parts (caption, count, name) and, where blueprints exist, BP.n parts (the button and the sheet's items).
- assertPage refuses a gallery part outside an option section.
(e) The page table:
- On o1 to o5 and o8, the GAL owed entries become content parts with brief GAL (roles gal.region, gal.concepts, gal.prev, gal.next, gal.dock, gal.caption, gal.count, gal.slide.first, gal.slide), gated by gal_<o>.
- On o1 to o4 and o8, the BP entries become parts bp.button and the sheet roles of Q1. On o5, BP is placed as a part as well, because B5:1330-1331 draws it.
- The roles join kinds.option, and the flags join flags.
- All 11 task-525 tags leave (Spec 126 gap rule: a card that closes a gap removes its tag in the same commit).
(f) Page texts (page-text.json, then seed-report-v2 --write to report-presentation.json), each from B5:
- gal.region: "Pictures, {label}. Use the arrow keys to move." (:1093);
- gal.concepts: "See concepts" (:1094);
- gal.prev: "Previous picture, {label}"; gal.next: "Next picture, {label}" (:1100);
- gal.dock: "Back to the massing model, {label}" (:1099);
- gal.caption: "Design concept, example" (:1095);
- gal.count: "{i} / {n}" (:1101);
- gal.slide.first: "1 of {n}: massing model"; gal.slide: "{i} of {n}: design concept, example" (:1094-1095);
- bp.button: "See blueprint" (:1095);
- the Q1 sheet words.
(g) The register:
- a new FE row (claimed id) for the concepts response key, the gallery and BP parts, the flags and the device state, with its lock src/tests/surfaces/report-gallery.logic.test.ts and red evidence under docs/reports/red-evidence/MF-<n>/;
- a FE-42 dated note: (6)(b) is answered by RR-1011 item 2 and RR-1012 item 2, and (6)(d) is answered for concepts by FE-41 (no slide; no empty box);
- generate-surface-handbook.mjs --write rewrites Spec 136 and surface-rule-map.json.
(h) The response contract:
- lookup types.ts gains an optional strict concepts record;
- the F02 field_whitelist and its census twin gain concepts and blueprints (the other names already exist after task-485); consumer-parcel-lookup.infra and fix-tune are re-pinned by the launch-read count plus 2 (GUESS);
- generate-surface-registry rewrites 127-surface-registry.md.
(i) report-page-capture.ts: the landing clone of o4 to o8 drops the gal and bp roles (the STRIP_ROLES form), and the landing fill sends no concepts, so the gallery is not drawn there.

C4, the renderers (C3 is its red step).
(a) Web, in ReportPage.tsx and ReportPageToggles.tsx, with no new component file (fe.46). With gal_<o> on, the picture box becomes B5's .pic.gal:
- The track is a div with role region, aria-roledescription carousel and tabindex 0, using the scroll-snap and peek classes of section 2.
- Slide 1 holds the main picture or task-485's empty box. Each concept is a figure (PictureImg, contain) with its caption chip.
- The Previous and Next buttons, the counter (aria-live polite), the inset button (68 px, the main picture's tile, hidden on slide 1), "See concepts" and per-slide "See blueprint" are drawn with data-toggle values gal-prev, gal-next, gal-dock, gal-concepts and bp.
- The server writes data-first and data-last and each slide's count text. The client copies them and does no counting.
- The one delegated onClick of ReportPageToggles handles the new data-toggle values by scrollIntoView of the sibling or first slide (inline start, block nearest), as the dock does in B5.
- The existing onKeyDown handles ArrowLeft/Right and Home/End on a focused track.
- The ref callback that already attaches hashchange also attaches one IntersectionObserver per track, with threshold 1 (literals 0 and 1 only, FE-05 scan). It is the slide-in-view signal: it toggles "on", copies the slide's count text into the counter, sets disabled on the arrows from data-first and data-last, hides the inset on slide 1 and hides "See concepts" off it.
- The handler key 'onClick+onKeyDown' that nav-by-route pins does not change.
- CSS in globals.css: the stacked keyframes behind @supports (animation-timeline: view()), with none under prefers-reduced-motion. No new colour; shadows by Q3.
- Expired concept or blueprint links are dropped by the same expires_at compare task-485 adds.
- Deviations from B5, each with its source:
  - D1: no mouse-drag. B5:2186-2190 needs pointer arithmetic, which the FE-05 scan bans. The arrows serve the mouse (F16, B5:464).
  - D2: no inset fly-in transform. B5:2178 measures rects; the inset fades in by CSS only.
  - D3: the See blueprint and See concepts chips sit at the right at every width. B5 puts them right only for fine pointers (B5:336), and at touch widths B5's chip and caption both sit bottom-left at 12/8 and overlap (B5:313, :331).
(b) Phone, in ReportBinding.tsx, reportPage.ts, ReportPageHost.tsx and SurfaceRenderer.tsx, using the existing View, Button, Text, Icon and task-485's Image (RR-1012 item 2):
- ReportUi gains slide: Record<option, slide brief>, where absent means slide 1. REPORT_UI_CLOSED gains slide: {}. ReportActions gains select_slide(option, slide) with its case, and REPORT_UI gains selectSlide.
- The box shows the current slide.
- Previous and Next are 44 px round Buttons at top 62% (B5:466). Each carries the neighbour slide's brief, taken from the server order in one pass with a "last seen" variable and no index arithmetic. Each is disabled at its end.
- The counter Text sits top right. The inset Button (68 px, radius 14) is shown off slide 1. "See concepts" is on slide 1. "See blueprint" opens the blueprint sheet: PanelName gains 'blueprint', and the existing toggle_panel and detail-sheet host are used.
- closeDetail resets panel. The slide is kept.
- Every Image gets cacheKey = asset_id with a memory-disk cache policy, for main, concept, inset and blueprint pictures. This is the stable picture cache key of RR-0923 (b) item 1 (:4791; grounder Sonnet-Rule-P485: "carried on task-525 by default").
- D4: no swipe on the phone. The operator's ruled behaviour is arrows (RR-1011 item 2). A paged ScrollView would need offset arithmetic in a scanned binding module.
(c) The blueprint view (form per Q1). The default:
- the existing See details sheet with its own address, #<option>/blueprints-<n> on the web (dialog data-route, FE-43) and the detail sheet on the phone;
- the concept's blueprints in position order, full width, contain, each with its alt words under it;
- B5's sheet frame (B5:422-432);
- a blueprint that fails to load is removed.
(d) mobile/src/lib/schemas.ts parses concepts leniently: a bad entry is dropped and the lookup is kept. useReportScreen drops expired concepts and blueprints.
(e) Dated notes of at most 600 characters:
- Spec 126 11a.7: the concept gallery, which answers the MF-38 "no carousel" line for concepts (RR-1011 item 2);
- Spec 99: concept and blueprint links persist in the lookup cache and expire within media_signed_url_ttl_seconds.

C5, the frames and the wide-screen rules (red then green; the operator's 2026-12-09 notes, RR-1018 :5411, verbatim "When you say not in this card you ned to find an existing card and add - but yes to all").
(a) Phone frames, as class changes in reportPage.ts:
- the lot-size box: radius 24, padding 20, shadow-report-card (B5:194);
- About this lot rows: radius 20, padding 4/16 (B5:213), shadow per Q3;
- the Add lot size sheet: radius 24 24 0 0, padding 12/16/20 (B5:225), shadow per Q3.
(b) Web from 768 px (md:), the B5 lines task-485 does not build (B5:247-269, :388):
- intro h1 40/46; address 18/26; column gap 40 (s7);
- option padding 12 and option body padding 32/20/20; title 26/32;
- key tiles gap 0/12 and padding 20/16/16, pill left 16, value 34/40;
- the neighbour card basis 260 px; the lot-size box padding 32;
- the cover card padding 32/32/24 and --lh 46 (B5:378, :388).
From 1100 px (min-[68.75rem]:): the side box rules task-485 does not build (B5:271-279: side-h, side-lot rows 14/20, side-link 44 px).
(c) Shadows per Q3: the cover (B5:366) and the rest, with the existing three named keys (globals.css shadow-report-card, -small, -deep and their phone twins).

C6: records and the close. The queue row is written by the orchestrator on the board (Spec 137:209).

5. Data sources and when they hold a value (trap 8)
- Concept rows: media_assets, kind report_image, role concept. A row exists only after the operator loads one through task-485's admin library, or after task-126's import. Before that every option shows no gallery.
- Blueprint rows: kind blueprint by concept_asset_id.
- Facts:
  - corner: parcels.is_corner_lot (null until the centreline enrichment; it then matches no corner set);
  - storeys: the stored record field of <o>.side.storeys (o1 and o2 today; o3 to o8 are null until their cards add the line);
  - lot size: parcels.lot_size_sqm;
  - edges: logic_variables from migration 341, read at request.
- The keys of o3, o4 and o8 need the headline roof word (null until task-132 and task-186), so those boxes have no gallery until then. o5 needs the suite storeys (task-135).
- The flags gal_<o> are written by buildPage from the validated concepts key at request.
- On the customer path nothing shows while MAXBLD_WEB_LIVE is false (task-485's gate in report-record.ts).

6. Generated outputs and their writers (trap 2)
- report-presentation.json and report-v2.decl.json: seed-report-v2.mjs --write.
- The four docs/reference report files: report-schema.mjs --write, which carries the E-GAP table.
- src/tests/fixtures/report-page/ and web_landing.sample.json: report-page-capture.ts, then --check. The props member is written by the REPORT_PROPS_WRITE mode.
- src/tests/fixtures/surfaces/report/: report-capture.ts --write, then --check. New page texts move the content sha, which re-stamps its goldens (task-485 NEXT.md item 3).
- Spec 136 and surface-rule-map.json: generate-surface-handbook.mjs --write.
- 127-surface-registry.md: generate-surface-registry.mjs, then --check.
- src-sql-ledger.json: src-sql-ledger.mjs --write. 00_system_map.md: npm run system-map.
- census/contracts.json: by hand, as task-485 did.
- Response fixtures (trap 9): the response_fixture member is authored and carried over unchanged by the captures, so its writer is the lane, by hand. The lane adds one new fixture state, gallery, holding the concepts key: o1 with three concepts and blueprints on two, o2 with one. The captures then write its four targets.

7. Tests, written first (each file's own runner; the phone tests by the phone runner from mobile/)
(1) report-gallery.logic.test.ts, the new lock (C1). It is red on the old shape:
- concepts is refused as an unknown key;
- validConcepts drops a bad entry whole (missing src, a fourth concept, a sixth blueprint);
- gal_<o> is false with no valid concept;
- GAL.n and BP.n briefs are built in position order, with counts from push lengths;
- a gallery part outside an option is refused.
(2) report-pictures.logic.test.ts (C1):
- the concept read uses the option's key only, and o3 never receives o8 rows;
- a best fit of 1 takes the 2-storey concept set and 5 or more takes the 4-storey set;
- an unknown corner matches no corner set;
- edges missing give no concepts and a log;
- blueprints are in position order;
- an unsigned concept or blueprint is left out;
- one sign batch, under the deadline.
(3) supabase-report-media-signer.security.test.ts (C1): a blueprint/<uuid>.jpg is signed and an ad_creative path is refused.
(4) report-page.logic.test.ts (C1):
- the face, P1 and kinds cases accept the gal and bp roles;
- TG3 PINNED_OWNERS loses task-525;
- TG4 PINNED loses o1 2, o2 2, o3 2, o4 2, o5 1, o8 2 (the total from the launch value minus 11, GUESS 59 to 48);
- the TG3b case "a 25th NO TASK gap, or a retire row swapped for a gap, breaks the pins" plants on the first task-525 owed entry, which no longer exists, so its plant is re-pointed to a task-132 entry (trap 7). TG3b itself is unchanged (24 and 12).
(5) report-schema.logic.test.ts (C1): the E-GAP sentence moves by 11 gaps and 11 with a task.
(6) parcels-lookup-page.logic, consumer-parcel-lookup.infra and fix-tune.logic (C1): the strict concepts record and the whitelist count and names.
(7) report-page.ui.test.tsx (C3), class and DOM cases (jsdom draws no layout):
- at 375 px, the track classes (snap, peek calc(100%-40px), gap 8), the arrows at top 62%, the counter text "1 / 4", the inset hidden;
- at 768 px, the arrows at md:top-1/2;
- at 1100 px, the Rail unchanged;
- a click on gal-next calls scrollIntoView on slide 2 (stubbed);
- the observer stub marks slide 2 on, so the counter reads "2 / 4", the inset shows and See concepts hides;
- See blueprint opens #option-1/blueprints-2;
- no gallery without concepts.
(8) nav-by-route.logic.test.ts (C3): the pinned report action names gain select_slide; the ReportPageToggles row keeps one handler key.
(9) reportPage.behaviour.test.tsx and surfaceRenderer.smoke.test.tsx (C3):
- select_slide moves the slide; Previous is disabled on slide 1; the inset is shown off slide 1;
- See blueprint opens the 'blueprint' panel; closeDetail keeps the slide;
- every Image carries cacheKey equal to its asset_id.
(10) useParcelLookup.test.ts (C3): expired concepts and blueprints are dropped.
(11) reportScreens.golden.test.ts (C4 and C5): the props goldens carry slide: {} (C4) and the frame classes (C5). Part-index pins move only in the gallery state.
(12) report-colours.logic.test.ts (C5): the case "the card shadow is one named key equal to the mock --sh-2 ..." moves its counts per Q3.
(13) web-landing.logic.test.ts (C2): no gallery part on the landing.
Every lock is proven in both directions before red is claimed.
Guards kept green, not on the Files line:
- report-no-maths.logic (it scans the toggles and the bindings);
- register-locks-resolve.infra; handbook-rule-map.logic; report-honest-k2b.logic;
- report-favourite.logic: no new aria-pressed is added;
- customer-report-compute.logic.
Any of these found red at launch by grep joins the Files line (trap 7).

8. Commit order and re-pins (trap 1)
- C0: the records, alone with the card.
- C1 red: the C1 tests staged alone; the pre-commit related run refuses the commit, and the failing lines go to red-evidence/MF-<n>/c1-red.txt.
- C2 green: section 4 C2 and its writers. Re-pins:
  - the E-GAP sentence (minus 11);
  - TG4 (minus 11 by section) and TG3 owners (task-525 leaves);
  - the TG3b plant;
  - the whitelist count and names;
  - PAGE_RESPONSE_KEYS;
  - the report capture goldens (content sha).
- C3 red: the web tests staged alone and refused (c3-red.txt); the phone tests made red by the phone runner (c3-phone-red.txt).
- C4 green: the renderers, the notes and the props goldens (first move). Re-pins: REPORT_UI_CLOSED and the nav-by-route action names.
- C5 red, then green: the frames, the wide-screen rules and the shadows. Re-pins: the props goldens (second move) and the report-colours shadow counts.
- C6: records and the close.
Gates:
- C2 and C4 run the related step for pictures.ts, core.ts and the signer.
- C1 to C5 run mobile-typecheck and mobile-tests by hand (.husky/pre-push-checks.sh).
- Before each green step the lane writes a 5 to 10 item self-skeptical checklist (Engineering Standards :288).
- Commit messages name MF-<n> and the FE id in their own patterns, and every ruling in words.

9. Size, GUESS per commit
| Commit | Characters (GUESS) |
|---|---|
| C2 server, page table, register, writers, gallery fixture state | 100,000-140,000 |
| C4 web and phone carousel, blueprint sheet, props | 90,000-130,000 |
| C5 frames, 768/1100 rules, shadows | 40,000-70,000 |
| Total | 230,000-340,000 |
Sources: task-485's own estimate of 233,000 (its plan section 5) and task-519's measured 320,044 (the nearest analog for a response key plus a part).
Spec 137:209 allows about 80,000 a part, two parts; RR-0968 (:5114) lets the size expand first. Q2 asks the one size ruling. With the side pictures kept here the GUESS is 420,000-600,000, plus a database migration: hence the cut in Q2.

10. Known traps
1: applies, section 8: E-GAP, TG4, TG3 owners and the TG3b plant move in C2; the props goldens move in both C4 and C5, and each move is re-pinned in its own commit; the report-colours counts move in C5; the whitelist count moves in C2.
2: applies, section 6: every generated output is on the Files line with its writer, each run with --write then --check in its commit.
3: applies, section 8: messages name MF-<n> and the FE id by their own patterns and the rulings in words; no M-n, LC-n, R-XX, INV-n or BOOT-1 token.
4: applies, header and section 0: cites read at 12232c7bf; cites in the files of task-485 and task-520 are by content and re-read after both folds.
5: applies, sections 4 C2 (e) and 6: the new flags, roles and the concepts response key; every page golden, props golden and the landing fill are re-captured, and the gallery state adds a response fixture by hand.
6: not applicable, no file is added under a chk3 component glob: the renderers are edited in place and the new lock is a test file.
7: applies, section 7: the TG3b plant that names task-525 and every count pin found by grep are on the Files line or re-pinned; guards are named.
8: applies, section 5: concept and blueprint rows hold a value only after a load; facts and edges are read at request; gal_<o> comes from the validated key.
9: applies, section 6: response_fixture members are written by the lane by hand; the captures and the props mode write the rest.
10: applies, the Description: the Files line is written once and this plan only refers to it.
11: applies, C0 and C6: the prereg, panel, red evidence and grounder files are each written once by their tool; a second write takes the next number.
12: applies, section 4 C4 (a) and (b), section 7 (7): 375 px, tablet 768 px and 1100 px stated for the web; the phone at every width; the blueprint sheet at every width.
13: applies, section 4 C2 (f): every gallery word is B5's with its line; no-gallery is no part (FE-41); a failed picture is removed (fe.54); the blueprint sheet words wait on Q1.
14: applies, sections 1 and 11: task-485 plan section 7 hands this card the carousel, See blueprint, selectConcepts, the cache key and right-sized files, the three box frames and the cover shadow, the side rows and B5's wide-screen rules. Each is built here or listed in section 11. task-502's hand-offs (PLAN-502-v3 section 9) belong to task-485.

11. Not built here
- The saved From the side pictures (VIEW-S, 58 placed plus 2 estimated rows, RR-1038 to RR-1050). They need a new picture role (the role check is main/concept/blueprint, migration 341), a render tool for the side rows and the label overlay. Their home is Q2. The VIEW-S rows stay NO TASK until then, and TG3b is unchanged.
- The gallery in the inner Other roof form blocks, where the inset is removed on compact pictures (RR-0633 :3239): the ROOF entries of task-132 (o3, o4) and the NO TASK entry naming task-186 (o8).
- Option 6 (held; NO TASK, RR-1001 item 2) and the Option 7 scenario tracks (task-138).
- The batch import and its name parsing (task-126; RR-1067 items 1 and 2).
- A store holding only a reference (RR-1071 item 2 :5731, "2 no").
- A delivery network and two-file right-sizing (RR-0923 (c) "item 3 waits for the cloud move"; Q4).
- Pictures in the pdf and the admin preview (MF-44).
- The D1 to D4 deviations: mouse drag, the inset fly-in, B5's touch chip placement, phone swipe.
- The unit switch (RR-1075 item 1). Style as a selector (RR-0877).

12. UNVERIFIED
- The ids MF-135, FE-69 and the next round are free at launch.
- Migration 341 is applied on dev (RR-0920 (c) gave the go; job MF124-341).
- Any concept or blueprint row is loaded anywhere.
- The final shape of task-485's pictures.ts, ViewImage, PictureImg, picture box classes and props goldens after its fold (C3/C4 parts B to D are not built).
- task-520's final pin values.
- An IntersectionObserver with threshold 1 reports the snapped slide in the target browsers (tested only by stub).
- expo-image's cacheKey on the pinned version.
- Blueprint objects sit in surface-media under blueprint/<uuid>.<ext>.
- The overlap of chip and caption read from B5's CSS (no browser was run).
- All sizes.

13. Owed before plan-prep post
- Seat reports and GROUNDER-PLAN.md.
- TRIAGE-PLAN.md.
- The operator's answers to Q1 to Q4, recorded verbatim.
- FOLD-CHECK.md, then the Plan line.

14. Operator questions
Q1 (no ruling or mock: RR-0621 reading :3188, "The blueprints page itself is not designed or scoped yet"; B5:1136): May See blueprint open the existing See details sheet, with its own address, holding that concept's blueprints in order, full width, each with its description under it?
- Recommended: yes.
- A no: See blueprint is left off everywhere until the page is designed, and the BP entries stay owed on this card.
Q2 (Spec 137:209; RR-0968; RR-1018 asks for an existing card, and no open card draws views):
(a) May the saved From the side pictures move to a new card behind this one? They need a database change for a new picture kind.
(b) May this card's output review run in as many parts of about 80,000 characters as the build needs (GUESS 230,000-340,000), nothing exempt?
- Recommended: yes to both.
- A no to (a): the side pictures stay here, the GUESS is 420,000-600,000, and a migration GO is owed.
Q3 (the colour test's fix-5 case limits shadows to the option cards and the lot-size box; B5:213, :225, :323, :327, :332, :366): May the cover card, the About this lot box, the Add lot size sheet, the gallery arrows and inset, and the See concepts and See blueprint chips carry B5's shadows, using the three existing named shadows?
- Recommended: yes.
- A no: they draw without shadows and the pins stay.
Q4 (RR-1067 item 3 :5707 "the served sizes are settled on task-525"; RR-0923 (b) grounder line :4794): May each picture be served as the one file loaded, at most 3,000,000 bytes as exported now, with the phone keeping each file by its picture id so it downloads once? Two files per picture, a small tile and a large box, would wait for the cloud move on their own database card.
- Recommended: yes.
- A no: a database card for the second file is opened, and this card builds nothing more for sizes.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-08 (orchestrator; operator ruling RR-0960, verbatim: "Also all the report tasks should be referencing the mock design not that other weird built code you assemebled - we need to build the actual mock"; RR-0794): the design this card builds is the approved mock report, ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html (draft v3, 2026-11-30, built by build.mjs beside it). The planner starts from that file and names the frames and elements of it this card builds. The built-page render of 2026-12-08 (lanes-20261208/report-current-1208) is not a design reference for any card. A v4 candidate with the titles ruled since 2026-11-30 exists at ~/Buildo-scratch/lanes-20261208/report-draft-v4/B-draft-v4-candidate.html and is not approved; it replaces nothing until the operator approves it.

Dated note 2026-12-08 (orchestrator; PLAN-485-v7 section 2; RR-0874, RR-0923 (b)): task-485 changes the picture key from the scenario key to the page option id (o1 to o8) for main pictures and 3D concepts alike. This card reads concepts by option id, and keeps the stable picture cache key and the right-sized files of RR-0923 (b).

Dated note 2026-12-09 (operator, RR-1018, verbatim: "When you say not in this card you ned to find an existing card and add - but yes to all"; RR-0544; task-532 plan section H item 4; route ruling ~/Buildo-scratch/lanes-20261209/mcphone532/route-p532-homes.txt): this card also brings B5's frame (radius 24, padding, shadow, as class changes) for the lot-size box (GAP-LIST 7.1), the About this lot box (7.4) and the Add lot size sheet frame (8.3). It also carries the operator's open question on the cover shadow: B5 draws a shadow on the cover card and report-colours.logic.test.ts:87,100 pins shadow-report-card to two uses; add the cover (recommended yes). Paths: mobile/src/constants/reportPage.ts, ReportBinding.tsx, ReportPageHost.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/props/, src/tests/surfaces/report-colours.logic.test.ts. Runs after task-485 and after task-532 folds.

Dated note 2026-12-09 (orchestrator; RR-1018, operator, verbatim: "When you say not in this card you ned to find an existing card and add - but yes to all", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5411; RR-0544; RR-1005 :5335; RR-1012; RR-1013 :5383; RR-1015; RR-1029 :5476-5477; PLAN-485-v8 section 7; grounders Sonnet-Rule-P485Q item 1 and Sonnet-Rule-PR485B section E): this card also takes the From the side pictures: the 60 saved side rows of the picture tuner (~/Buildo-scratch/artifacts/picture-tuner/index.html, REPORT-17.md) with their label places, loaded and drawn on the report page. For the saved side pictures this note supersedes this card's sentence "Not here: the VIEW-S side drawing (NO TASK: its part kind is unruled; task-497 card and Spec 126)"; that sentence still holds for any new side drawing part kind. Labels go on side views only (RR-1013). Round 17 (RR-1029) redrew Options 2, 3a and 4b with no inset top floor, Option 7 with the house's pitched roof and an addition of the same storeys with no roof, and Renovation 4 all white; the side pictures are taken as the tuner then stands. VIEW-S is NO TASK on the page table today (task-535; report-page.logic TG3b pins 24 NO TASK rows), so this card's plan re-tags VIEW-S and re-pins TG3b. The figures drawn over a saved side picture need a part-kind answer before they are built (Spec 126:75; task-497 card :62); this card's plan asks it only if no ruling answers it. task-485 stores no side picture.

Dated note 2026-12-09 (orchestrator; RR-1018, operator, verbatim: "When you say not in this card you ned to find an existing card and add - but yes to all", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5411; RR-0989, operator, verbatim: "Definetly, drop them from task 485 - it needs to match the most recent mock.", :5240; RR-0544; PLAN-485-v8 section 7; grounder Sonnet-Rule-P485Q item 4): this card also takes the wide-screen web rules of the newest mock (~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html, "B5") that task-485 does not build: the cover card, the type sizes and the tile look at 768 px and 1100 px, the web twin of task-532. task-485 builds the picture box, the title row with the number badge, the caption chip, the 3-column glance with its tiles, the side-box tiles and the 688 px and 1100 px root (PLAN-485-v8 section 6). This card builds the rest of B5's wide-screen page and names each B5 line it draws. It runs after task-485.

Dated note 2026-12-09 (orchestrator; RR-0991, operator, verbatim: "The other challenge is that we need the option and house type (roof type) in some options - so we can properly sort them.", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5253; RR-0994 (1); RR-0995 :5275; RR-0652 (b); PLAN-485-v8 section 2; the note of 2026-12-08 is kept as written): task-485's picture key is option id / house type / form (for example o3/detached_houseplex/flat_or_shallow_roof), from one closed list, picture_keys in scripts/surfaces/_schema/report-images.json. It is not the bare option id o1 to o8 that the note of 2026-12-08 names. 3D concepts use the same keys (Spec 135 FE-42 note (4)); this card reads concepts by that key.

Dated note 2026-12-09 (orchestrator; RR-1044, operator, verbatim: "That ruling was wrong - we use the set the max build for each options demands - ie the max stories.  Sorry for the confusion", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5567; RR-1045, operator, verbatim: "Confirm now we have the full set.  And the rules for usage for both Main image and Side view - dictacted by the best fit max- build", :5573; RR-1049, operator, verbatim: "yes best fitted maximum", :5598; RR-1047 item 2, operator, verbatim: "2. Yes nearest set", :5586; RR-1048, :5592; RR-1050, :5603; RR-1038 :5530; RR-1041 :5548; RR-1042 :5555; RR-1043 :5561; the earlier note on this card about the From the side pictures is kept): the From the side picture of each option is drawn at the storeys of that option's best-fit max build, the fitted building's storeys (RR-1049). That is the same storey count task-485 uses for its main picture, including the nearest set when the best fit is 1 storey or 5 or more (RR-1047 item 2; task-525's plan applies the same rule to the side pictures unless he says otherwise, a reading, not a ruling). The current label places are ~/Buildo-scratch/artifacts/picture-tuner/saved/from-the-side-label-places-2-3-4-storeys-20261209-update1.txt (RR-1043, sha256 0268278f...): 58 rows, the house rows at 2, 3 and 4 storeys and six suite rows. The earlier note's "60 saved side rows" was before the files of RR-1038 to RR-1043; the files of RR-1038, RR-1041 and RR-1042 are earlier versions. Sides r3 and r4 have no 2 storey row in that file. The operator approved the orchestrator's estimate for those two rows (RR-1050, operator, verbatim: "given the results from the other sets by format and stories - it should be obvious what the right settings are. I approve your estimate for the images.  All the data points are there", MD:5603). The estimate is stored at ~/Buildo-scratch/artifacts/picture-tuner/saved/from-the-side-label-places-r3-r4-2-storeys-estimate-20261209.txt (read-only, sha256 31d2289d..., marked estimated): r3 at 2 storeys 38.7% across, 26.6% down; r4 at 2 storeys 39.8% across, 32.7% down. Method: the mean step from 3 to 2 storeys on r1, r2 and r5 (-1.5 across, +12.0 down). Those two rows are estimated, not placed by him, and the approval covers those two rows only (MD:5606). With them the side rows are 58 plus 2 estimated, 60. Side 5b (garden suite, single slope, 1 storey) keeps the start places of the file as pasted ("The suites do not change", RR-1038, MD:5531). His question "what is the issue here" (RR-1047 item 4) is answered by RR-1050.

2026-12-10 operator rulings to carry into this card's plan (not yet grounded): RR-1066: the image tasks 485, 525 and 502 run together, and this card runs behind task-520 on the report lane (order 485, 520, 525), then the push; photo storage yes, a photo uploader only if it batches photos to the cloud. RR-1065: the saved 3D concept pictures are read by their file-name nomenclature so the right ones are used; they are held today in the Google Drive folder MaxBLD_3DConcepts and one day in the cloud, in the cheapest location, where the system may hold only a reference; built for both; each image is 4.1 MB today. File-name pattern as saved (read from the folder 2026-12-10): concept__<scenario key with the slash as a hyphen>__<corner|interior>__<N>storey__<lot-size band id>__p<position 1 to 3>-<style>.jpeg. Which part lands here, in task-485 or on the picture store of task-502 (BUILT) is the planner's and the plan grounder's to place.

Dated note 2026-12-10 (orchestrator; RR-1065, operator, verbatim: "One note ensure that TASK 485 has the ability to read the nomenclature for the saved 3D concepts to use the right ones. They are currently held in the MaxBLD_3DConcepts folder. However, this will one day be in the cloud and the images will be stored in the cheapest location and may just have a reference.  Ensure it is built for both.  Each Image is currenly 4.1MB", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5694; RR-1067, operator, verbatim: "yes,yes,yes", :5706, item 3 asked at :5705 "Export copies under 3 MB to load now, and settle served sizes on task-525?"; RR-0923 (b) and (c), :4791; PLAN-485-v11 sections 2 and 3): the concept carousel reads concepts by the stored fields task-485 builds (picture key option / house type / form, corner, storeys, lot_size_band, position), not by file names. task-126's batch import turns the names (concept__o<option number>__..., RR-1067 item 2) into those fields when it loads them. The originals are 4.1 to 4.4 MB; copies under 3 MB are exported and loaded now (RR-1067 item 3). This card settles the served sizes (RR-1067 item 3; the right-sized-files item of RR-0923 (b)). Reads and signed links go through the MediaStorage seam (storage.ts:50). Whether a row holds only a reference to an outside location is not ruled (RR-1067 item 4 unanswered; RR-0923 (c) "item 3 waits for the cloud move").
<!-- SECTION:NOTES:END -->
