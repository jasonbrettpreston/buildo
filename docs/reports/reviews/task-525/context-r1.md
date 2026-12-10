# Review context for task-525 (no plan id) written 2026-12-10 by backlog-brief.mjs (round 1)

## Task
task-525 McReport gallery card: the concept carousel and See blueprint on the report page (split from task-485)
status: LATER · milestone: m-3 · assignee: none · labels: McFrontend, R03, LANE-REPORT

## Description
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

## Acceptance criteria
- #1 On an option whose picture place holds stored concepts chosen for the lot (corner lot, the best-fit storeys at the nearest declared set, lot-size band), the picture box shows slide 1 (the main picture or its empty box), then each concept in position order. It also shows the counter "1 / N", the Previous and Next arrows (disabled at each end), "See concepts" on slide 1 and, off slide 1, the 68 px inset that returns to slide 1. This holds on the web at 375 px, 768 px and 1100 px, and in the phone app.
- #2 See blueprint shows on a concept slide that has at least one stored blueprint and opens that concept's blueprints in position order (in the form the operator answers). It is left off on a concept with none, on slide 1 and on every nearby-project card.
- #3 An option with no concept stored or chosen, a failed or timed-out read, an unsigned link or an expired link shows no gallery controls, and the page still serves. A picture that fails to load is removed on the web and the phone.
- #4 Concept and blueprint links are signed in the main pictures' one batch under the same deadline. The signer accepts the blueprint path shape and refuses any other. Nothing shows while MAXBLD_WEB_LIVE is false.
- #5 The phone caches every report picture by its asset id.
- #6 Every gallery and blueprint word is a page text from candidate 5, filled on the server. The client does no counting (the FE-05 scan stays green).
- #7 The page table holds no task-525 tag, and GAL and BP are placed as parts. TG3, the TG3b plant, TG4 and the E-GAP sentence are re-pinned, and report-schema --check passes.
- #8 Candidate 5's frames for the lot-size box, the About this lot box and the Add lot size sheet are drawn on the phone. Its 768 px and 1100 px web rules (cover card, type sizes, tile look) are drawn on the web. Shadows follow the operator's answer.
- #9 Every named test went red, then green, and the station suite passed.

## Implementation Plan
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

## Implementation Notes
Dated note 2026-12-08 (orchestrator; operator ruling RR-0960, verbatim: "Also all the report tasks should be referencing the mock design not that other weird built code you assemebled - we need to build the actual mock"; RR-0794): the design this card builds is the approved mock report, ~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html (draft v3, 2026-11-30, built by build.mjs beside it). The planner starts from that file and names the frames and elements of it this card builds. The built-page render of 2026-12-08 (lanes-20261208/report-current-1208) is not a design reference for any card. A v4 candidate with the titles ruled since 2026-11-30 exists at ~/Buildo-scratch/lanes-20261208/report-draft-v4/B-draft-v4-candidate.html and is not approved; it replaces nothing until the operator approves it.

Dated note 2026-12-08 (orchestrator; PLAN-485-v7 section 2; RR-0874, RR-0923 (b)): task-485 changes the picture key from the scenario key to the page option id (o1 to o8) for main pictures and 3D concepts alike. This card reads concepts by option id, and keeps the stable picture cache key and the right-sized files of RR-0923 (b).

Dated note 2026-12-09 (operator, RR-1018, verbatim: "When you say not in this card you ned to find an existing card and add - but yes to all"; RR-0544; task-532 plan section H item 4; route ruling ~/Buildo-scratch/lanes-20261209/mcphone532/route-p532-homes.txt): this card also brings B5's frame (radius 24, padding, shadow, as class changes) for the lot-size box (GAP-LIST 7.1), the About this lot box (7.4) and the Add lot size sheet frame (8.3). It also carries the operator's open question on the cover shadow: B5 draws a shadow on the cover card and report-colours.logic.test.ts:87,100 pins shadow-report-card to two uses; add the cover (recommended yes). Paths: mobile/src/constants/reportPage.ts, ReportBinding.tsx, ReportPageHost.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/props/, src/tests/surfaces/report-colours.logic.test.ts. Runs after task-485 and after task-532 folds.

Dated note 2026-12-09 (orchestrator; RR-1018, operator, verbatim: "When you say not in this card you ned to find an existing card and add - but yes to all", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5411; RR-0544; RR-1005 :5335; RR-1012; RR-1013 :5383; RR-1015; RR-1029 :5476-5477; PLAN-485-v8 section 7; grounders Sonnet-Rule-P485Q item 1 and Sonnet-Rule-PR485B section E): this card also takes the From the side pictures: the 60 saved side rows of the picture tuner (~/Buildo-scratch/artifacts/picture-tuner/index.html, REPORT-17.md) with their label places, loaded and drawn on the report page. For the saved side pictures this note supersedes this card's sentence "Not here: the VIEW-S side drawing (NO TASK: its part kind is unruled; task-497 card and Spec 126)"; that sentence still holds for any new side drawing part kind. Labels go on side views only (RR-1013). Round 17 (RR-1029) redrew Options 2, 3a and 4b with no inset top floor, Option 7 with the house's pitched roof and an addition of the same storeys with no roof, and Renovation 4 all white; the side pictures are taken as the tuner then stands. VIEW-S is NO TASK on the page table today (task-535; report-page.logic TG3b pins 24 NO TASK rows), so this card's plan re-tags VIEW-S and re-pins TG3b. The figures drawn over a saved side picture need a part-kind answer before they are built (Spec 126:75; task-497 card :62); this card's plan asks it only if no ruling answers it. task-485 stores no side picture.

Dated note 2026-12-09 (orchestrator; RR-1018, operator, verbatim: "When you say not in this card you ned to find an existing card and add - but yes to all", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5411; RR-0989, operator, verbatim: "Definetly, drop them from task 485 - it needs to match the most recent mock.", :5240; RR-0544; PLAN-485-v8 section 7; grounder Sonnet-Rule-P485Q item 4): this card also takes the wide-screen web rules of the newest mock (~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html, "B5") that task-485 does not build: the cover card, the type sizes and the tile look at 768 px and 1100 px, the web twin of task-532. task-485 builds the picture box, the title row with the number badge, the caption chip, the 3-column glance with its tiles, the side-box tiles and the 688 px and 1100 px root (PLAN-485-v8 section 6). This card builds the rest of B5's wide-screen page and names each B5 line it draws. It runs after task-485.

Dated note 2026-12-09 (orchestrator; RR-0991, operator, verbatim: "The other challenge is that we need the option and house type (roof type) in some options - so we can properly sort them.", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5253; RR-0994 (1); RR-0995 :5275; RR-0652 (b); PLAN-485-v8 section 2; the note of 2026-12-08 is kept as written): task-485's picture key is option id / house type / form (for example o3/detached_houseplex/flat_or_shallow_roof), from one closed list, picture_keys in scripts/surfaces/_schema/report-images.json. It is not the bare option id o1 to o8 that the note of 2026-12-08 names. 3D concepts use the same keys (Spec 135 FE-42 note (4)); this card reads concepts by that key.

Dated note 2026-12-09 (orchestrator; RR-1044, operator, verbatim: "That ruling was wrong - we use the set the max build for each options demands - ie the max stories.  Sorry for the confusion", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5567; RR-1045, operator, verbatim: "Confirm now we have the full set.  And the rules for usage for both Main image and Side view - dictacted by the best fit max- build", :5573; RR-1049, operator, verbatim: "yes best fitted maximum", :5598; RR-1047 item 2, operator, verbatim: "2. Yes nearest set", :5586; RR-1048, :5592; RR-1050, :5603; RR-1038 :5530; RR-1041 :5548; RR-1042 :5555; RR-1043 :5561; the earlier note on this card about the From the side pictures is kept): the From the side picture of each option is drawn at the storeys of that option's best-fit max build, the fitted building's storeys (RR-1049). That is the same storey count task-485 uses for its main picture, including the nearest set when the best fit is 1 storey or 5 or more (RR-1047 item 2; task-525's plan applies the same rule to the side pictures unless he says otherwise, a reading, not a ruling). The current label places are ~/Buildo-scratch/artifacts/picture-tuner/saved/from-the-side-label-places-2-3-4-storeys-20261209-update1.txt (RR-1043, sha256 0268278f...): 58 rows, the house rows at 2, 3 and 4 storeys and six suite rows. The earlier note's "60 saved side rows" was before the files of RR-1038 to RR-1043; the files of RR-1038, RR-1041 and RR-1042 are earlier versions. Sides r3 and r4 have no 2 storey row in that file. The operator approved the orchestrator's estimate for those two rows (RR-1050, operator, verbatim: "given the results from the other sets by format and stories - it should be obvious what the right settings are. I approve your estimate for the images.  All the data points are there", MD:5603). The estimate is stored at ~/Buildo-scratch/artifacts/picture-tuner/saved/from-the-side-label-places-r3-r4-2-storeys-estimate-20261209.txt (read-only, sha256 31d2289d..., marked estimated): r3 at 2 storeys 38.7% across, 26.6% down; r4 at 2 storeys 39.8% across, 32.7% down. Method: the mean step from 3 to 2 storeys on r1, r2 and r5 (-1.5 across, +12.0 down). Those two rows are estimated, not placed by him, and the approval covers those two rows only (MD:5606). With them the side rows are 58 plus 2 estimated, 60. Side 5b (garden suite, single slope, 1 storey) keeps the start places of the file as pasted ("The suites do not change", RR-1038, MD:5531). His question "what is the issue here" (RR-1047 item 4) is answered by RR-1050.

2026-12-10 operator rulings to carry into this card's plan (not yet grounded): RR-1066: the image tasks 485, 525 and 502 run together, and this card runs behind task-520 on the report lane (order 485, 520, 525), then the push; photo storage yes, a photo uploader only if it batches photos to the cloud. RR-1065: the saved 3D concept pictures are read by their file-name nomenclature so the right ones are used; they are held today in the Google Drive folder MaxBLD_3DConcepts and one day in the cloud, in the cheapest location, where the system may hold only a reference; built for both; each image is 4.1 MB today. File-name pattern as saved (read from the folder 2026-12-10): concept__<scenario key with the slash as a hyphen>__<corner|interior>__<N>storey__<lot-size band id>__p<position 1 to 3>-<style>.jpeg. Which part lands here, in task-485 or on the picture store of task-502 (BUILT) is the planner's and the plan grounder's to place.

Dated note 2026-12-10 (orchestrator; RR-1065, operator, verbatim: "One note ensure that TASK 485 has the ability to read the nomenclature for the saved 3D concepts to use the right ones. They are currently held in the MaxBLD_3DConcepts folder. However, this will one day be in the cloud and the images will be stored in the cheapest location and may just have a reference.  Ensure it is built for both.  Each Image is currenly 4.1MB", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5694; RR-1067, operator, verbatim: "yes,yes,yes", :5706, item 3 asked at :5705 "Export copies under 3 MB to load now, and settle served sizes on task-525?"; RR-0923 (b) and (c), :4791; PLAN-485-v11 sections 2 and 3): the concept carousel reads concepts by the stored fields task-485 builds (picture key option / house type / form, corner, storeys, lot_size_band, position), not by file names. task-126's batch import turns the names (concept__o<option number>__..., RR-1067 item 2) into those fields when it loads them. The originals are 4.1 to 4.4 MB; copies under 3 MB are exported and loaded now (RR-1067 item 3). This card settles the served sizes (RR-1067 item 3; the right-sized-files item of RR-0923 (b)). Reads and signed links go through the MediaStorage seam (storage.ts:50). Whether a row holds only a reference to an outside location is not ruled (RR-1067 item 4 unanswered; RR-0923 (c) "item 3 waits for the cloud move").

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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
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
- RR-0794 the approved report design is draft v3 — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class — "what is the best in class approach for this? That's what we want!" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4790)
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock — "Worktrees removed.  Definetly, drop them from task 485 - it needs to match the most recent mock." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5240)
- RR-0167 Answer ONE-13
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
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0794 the approved report design is draft v3 (names RR-0794) — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class (names task-525, RR-0923) — "what is the best in class approach for this? That's what we want!" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4790)
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock (names RR-0989) — "Worktrees removed.  Definetly, drop them from task 485 - it needs to match the most recent mock." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5240)

## Prior reviews and lane reports
### task-525 (this task)
- docs/reports/lanes/2026-12-09/mcphone510/REPORT.md (lane report naming task-525)
- docs/reports/lanes/2026-12-09/mcphone532/REPORT.md (lane report naming task-525)
### task-485 (dependency)
- docs/reports/reviews/task-485/FINDINGS-PLAN.md
- docs/reports/reviews/task-485/FOLD-CHECK-2.md
- docs/reports/reviews/task-485/FOLD-CHECK.md
- docs/reports/reviews/task-485/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-485/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-485/GROUNDER-PLAN-r1.md
- docs/reports/reviews/task-485/GROUNDER-PLAN.md
- docs/reports/reviews/task-485/TRIAGE-PLAN-r1.md
- docs/reports/reviews/task-485/TRIAGE-PLAN.md
- docs/reports/reviews/task-485/seat-integration-1.md
- docs/reports/reviews/task-485/seat-integration-2.md
- docs/reports/reviews/task-485/seat-reality-check-1.md
- docs/reports/reviews/task-485/seat-reality-check-2.md
- docs/reports/reviews/task-485/seat-regression-1.md
- docs/reports/reviews/task-485/seat-regression-2.md
- docs/reports/lanes/2026-12-07/mcrecords502/REPORT.md (lane report naming task-485)
- docs/reports/lanes/2026-12-09/mcphone510/REPORT.md (lane report naming task-485)
- docs/reports/lanes/2026-12-09/mcphone532/REPORT.md (lane report naming task-485)
### task-520 (dependency)
- docs/reports/reviews/task-520/FINDINGS-PLAN.md
- docs/reports/reviews/task-520/FOLD-CHECK.md
- docs/reports/reviews/task-520/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-520/GROUNDER-PLAN.md
- docs/reports/reviews/task-520/TRIAGE-PLAN.md
- docs/reports/reviews/task-520/seat-integration-1.md
- docs/reports/reviews/task-520/seat-reality-check-1.md
- docs/reports/reviews/task-520/seat-regression-1.md
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-520)
- docs/reports/lanes/2026-12-09/mcphone532/REPORT.md (lane report naming task-520)

## Dependencies
- task-485 McReport card 2: the main pictures from the picture tuner, drawn as the most recent mock draws them, and the place to load all three kinds of picture · status: RUNNING
  final summary: (none yet)
- task-520 Sides and the By-laws that apply list in the size sheet (Options 1 to 4) · status: LATER
  final summary: (none yet)
