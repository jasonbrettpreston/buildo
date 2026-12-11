# Review context for task-525 (no plan id) written 2026-12-11 by backlog-brief.mjs (round 5)

## Task
task-525 McReport gallery card: the concept carousel and See blueprint on the report page (split from task-485)
status: RUNNING · milestone: m-3 · assignee: @lane-mcreport525 · labels: McFrontend, R03, LANE-REPORT

## Description
type: build

Opened on the operator ruling RR-0920 part (d) of 2026-12-08 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4752), verbatim: "yes picture card concept carousel and see blueprint can move to a new card - ensure it runs right after and is labeled with the right lane and priority". Split from task-485.

Order: the report lane runs task-485, then task-520, then this card, then task-132. RR-1075 item 4 (:5751): "4. yes". RR-1066 (:5700): "add 525 to behind 520". RR-1077 (:5765): five cards close before the push. Lane label LANE-REPORT; planned lane mcreport525; priority high.

Design source: draft v4 candidate 5 of 2026-12-08, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html. RR-1070 (:5724): "1 yes - only teh most recent approved." RR-1068 (:5712): no earlier edition is used. This replaces the draft v3 reference in the note of 2026-12-08.

What a person sees:
- A gallery behind each option's main picture: the concept photos chosen for the lot, a 1 / N counter, Previous and Next arrows, "See concepts", and a small inset of the main picture at the top left that returns to it. RR-1011 item 2 (:5370): "It has an arrow to move to the concept images but there is an arrow to move back. The main image becomes a small box in the top left corner as the user looks at the concept photos. Some concept images may have a link to blueprints." RR-1012 item 2: "we should use a existing component for the carousel".
- "See blueprint" on a concept that has blueprints. It opens the See details panel with its own address, holding that concept's blueprints in order (RR-1079 item 2, verbatim "2, yees"; the panel is 430 px wide at every width). RR-0621: "Teh see blueprint will open a blueprints page for that #D concept". RR-0874: "May have more than one blueprint with a #D concept photo or none. Maximum five".
- The From the side picture of each option with its labels (RR-1018; the card's notes of 2026-12-09).
- On the phone, candidate 5's frames for the lot-size box, About this lot box and Add lot size sheet; on the web, candidate 5's 768 px and 1100 px rules for the cover card, type sizes and tile look, and candidate 5's shadows. RR-1018 (:5411): "When you say not in this card you ned to find an existing card and add - but yes to all".

Scope:
- The concept and blueprint read and signing, beside task-485's main pictures, chosen by selectConcepts (task-502).
- The concepts response key, the gallery and See blueprint parts, page texts and flags, and one register row.
- The web and phone gallery, and the blueprint sheet (the existing See details sheet, RR-1079 item 2).
- The phone copy of every report picture by its asset id (RR-0923 (b); RR-1080 item 1: one WebP of about 2000 px per picture until the cloud move, the phone keeping a copy on the device).
- The frames, the wide-screen rules and the shadows.
- The saved From the side pictures (C7).
- All 11 GAL and BP task-525 tags in the page table close, and the five VIEW-S rows are re-tagged to this card and closed in C7.

Not in scope:
- The saved From the side pictures (VIEW-S: 58 placed label rows plus the 2 estimated rows approved at RR-1050) are built on this card as its last and separable commit C7, by RR-1018 ('yes to all') and task-485's 2026-12-09 hand-over; no new card is opened (RR-0693, RR-0968, RR-1062). Only the real side picture files are out of scope: none exist yet; the operator exports and loads them.
- The inner Other roof form galleries (task-132; o8 task-186).
- Option 6 and the Option 7 tracks (on hold; task-138).
- The batch import (task-126) and the conversion of the existing concept and blueprint photos to WebP (owed by the orchestrator; plan section 13).
- A store holding only a reference (RR-1071 item 2).
- Pictures in the pdf and the admin preview.
- See blueprint on o5 (the table owes none there).

Concepts are read by the stored fields task-485 writes (picture key option / house type / form, corner, storeys, lot_size_band, position), never by file name; task-126's import turns names into those fields (RR-1065, RR-1067).

Files: backlog/tasks/task-525 - McReport-gallery-card-the-concept-carousel-and-See-blueprint-on-the-report-page-split-from-task-485.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-135-1.json, docs/reports/panels/MF-135.json, docs/reports/red-evidence/MF-135/, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/03-mobile/99_mobile_state_architecture.md, scripts/surfaces/_schema/report-images.json, scripts/surfaces/_schema/media-contract.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json, scripts/surfaces/_schema/report-side-labels.json, scripts/surfaces/_schema/bindings.json, src/lib/report-projection/pictures.ts, src/lib/supabase/report-media-signer.ts, src/lib/parcels/lookup-flow.ts, src/lib/surfaces/report/core.ts, src/lib/media/list.ts, src/app/api/parcels/lookup/types.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, scripts/surfaces/_schema/census/contracts.json, docs/reports/generated/127-surface-registry.md, scripts/steps/_schema/src-sql-ledger.json, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-page.schema.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/report-page-capture.ts, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.schema.json, docs/reference/maxbld-report-v2.types.ts, docs/reference/maxbld-report-v2.sample.json, docs/reference/maxbld-report-field-inventory.md, docs/reference/maxbld-report-field-inventory.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/specs/00-architecture/00_system_map.md, src/components/report/ReportPage.tsx, src/components/report/ReportPageToggles.tsx, src/app/globals.css, src/components/surfaces/web/landing-sample.css, mobile/tailwind.config.js, mobile/src/lib/schemas.ts, mobile/src/hooks/useParcelLookup.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/constants/reportPage.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, src/tests/fixtures/surfaces/admin_media_upload/, src/tests/fixtures/surfaces/admin_media_delete/, src/tests/surfaces/report-gallery.logic.test.ts, src/tests/report-pictures.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/supabase-report-media-signer.security.test.ts, src/tests/media-contract.logic.test.ts, src/tests/parcels-lookup-page.logic.test.ts, src/tests/consumer-parcel-lookup.infra.test.ts, src/tests/fix-tune.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/report-schema.logic.test.ts, src/tests/surfaces/report-colours.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/parity.golden.test.ts, src/tests/surfaces/report-render.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/web-landing.logic.test.ts, src/tests/surfaces/nav-by-route.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/surfaceRenderer.smoke.test.tsx, mobile/__tests__/useParcelLookup.test.ts

## Acceptance criteria
- #1 On an option whose picture place holds stored concepts chosen for the lot (corner lot, the best-fit storeys at the nearest declared set, lot-size band), the picture box shows slide 1 (the main picture or its empty box), then each concept in position order, as many as are stored for the chosen set. It also shows the counter "1 / N", the Previous and Next arrows (disabled at each end), "See concepts" on slide 1 and, off slide 1, the 68 px inset at the top left that returns to slide 1. This holds on the web at 375 px, 768 px and 1100 px, and in the phone app.
- #2 See blueprint shows on a concept slide that has at least one stored blueprint and opens the See details panel at its own address (#o1/blueprints-2 form), 430 px wide at every width, holding that concept's blueprints in position order; Back or Escape returns focus to it. It is left off on a concept with none, on slide 1, on o5, on every CoA box and on every nearby-project card.
- #3 An option with no concept stored or chosen, a failed or timed-out read, an unsigned link or an expired link shows no gallery controls, and the page still serves; the main pictures are unaffected by a concept failure. A picture that fails to load is removed on the web and the phone, and a sheet whose last blueprint fails closes.
- #4 Concept and blueprint links are signed in the main pictures' one batch under the same deadline. The signer accepts the blueprint path shape blueprint/<uuid>.png, .jpg or .webp and refuses any other. Nothing shows while MAXBLD_WEB_LIVE is false, proved by a case.
- #5 The phone keeps a copy of every report picture by its asset id (the cache key inside the image source, a memory-disk cache). On the web, concept slides from slide 2 on and blueprints load lazily.
- #6 Every gallery word is a page text from candidate 5, filled on the server; the blueprint sheet reuses the See details texts and any word it adds is listed as having no mock source. The client does no counting (the FE-05 scan stays green).
- #7 At the close the page table holds no task-525 tag, and GAL, BP and VIEW-S are placed as parts. TG3, TG3b, TG4 and the E-GAP sentence are re-pinned from the regenerated table, and report-schema --check passes.
- #8 Candidate 5's frames for the lot-size box, the About this lot box and the Add lot size sheet are drawn on the phone. Its 768 px and 1100 px web rules (cover card, type sizes, tile look) are drawn on the web. Shadows follow candidate 5 line by line with only the three named shadow keys.
- #9 Each option's From the side picture is chosen at the best-fit storeys (the nearest set) under its own closed side key, with its label rows (58 placed and 2 estimated) from the repo label file; with no side picture stored, no part shows. Built and tested on fixture pictures; the labels follow Q5 (pending default until he rules).
- #10 Every named test went red, then green, and the station chain passed on the finished tip.

## Implementation Plan
PLAN-525-v2. Planner, read-only, 2026-12-10. This is PLAN-525-v1 with the round 1 plan review folded (grounder Sonnet-Plan-G525: 131 findings; the 108 CONFIRMED are folded, the 23 REJECTED are not), restructured in the grounder's order, with the operator's rulings RR-1079 item 2 and RR-1080 item 1. Every cite was read at board head 62515e9dc (three board-edit commits after 12232c7bf, touching the queue file and two cards only). task-485's lane was read at wf2/mcreport485 tip 9654d94ba (git -C log and git show only; the lane tree moved from 0d2eb3b4a while it was read).
Known traps: Spec 137 §7.6 sha256:dd765dcdab10
Domain: Cross-Domain (CLAUDE.md Domain Rules). The work covers the server read (src/lib), the lookup route types, the web page and the phone page.
Nothing was run, no database was read and no file was written. The Files line is in the Description; this plan refers to it and does not repeat it (trap 10).

0. Order and launch gate
The lane launches only when all of these hold:
- task-485 is folded into the board. At tip 9654d94ba it is RUNNING in lane mcreport485 with C0 to C2, C4 part A (the customer picture read, its signer, the lookup wiring) and the C4 phone part (the expo-image pictures, the expiry drop, departure ruling 6) committed; its web picture part is not committed there.
- task-520 is folded into the board. The lane order is 485, then 520, then 525, then 132: RR-1075 item 4, MORNING-DECISIONS.md:5751 ("4. yes"), and RR-1066 :5700 ("add 525 to behind 520").
- No lane whose Files line shares a path with this card is RUNNING, or BUILT and not folded (Spec 137:218).
- task-132 and task-317 (both LATER) share Files paths with this card. task-317: reportPage.ts, ReportBinding.tsx, ReportPageHost.tsx, report-page-capture.ts, the props goldens, reportPage.behaviour and reportScreens.golden. task-132: report-page.json, page-text.json, report-presentation.json, report-v2.decl.json, the four docs/reference report files, project.ts and the field inventory. task-505 shares src-sql-ledger.json. RR-1077 (MORNING-DECISIONS.md:5768) rules that five cards close before the push and no other task is begun or planned until then, so neither task-132 nor task-317 starts before this card closes (the five named as 485, 520, 525, 538 and 539 are the orchestrator's reading, not a ruling); if one starts first anyway, it re-reads these paths by content after this card folds. task-538 and task-539 are RUNNING; task-539 shares the field inventory and the migration number space.
- Q1 is answered (RR-1079 item 2, verbatim '2, yees': See blueprint opens the See details panel with its own address; the panel is 430 px wide at every width and he has not asked for it wider).
- Q4 is answered (RR-1080 item 1, verbatim '1. yes - you will have to tranform teh existing pictures is tha tokey'): until the cloud move each report picture is exported once as a WebP of about 2000 px on the long side, and the phone keeps a copy on the device; the two-files idea is dropped. C0 records both rulings verbatim in a dated note.
- Q2 and Q3 are not questions (section 14 as folded): the side pictures stay here (RR-1018), the size is a notice (section 9), and the shadows follow candidate 5 (RR-1070, RR-1068).
- Q5 (the label overlay of the side pictures) is the one open question. It is asked before C7, not at launch. If no answer has come when C6 starts, C6 and C7 build the recommended default of section 14 and say pending Q5 in the C7 notes and the close; what a no changes is in section 14.
The launch tools check none of these (Spec 137:209 lists their refusals, and a dependency is not one of them), so this step is the only gate.
At launch, ids are claimed with mkdir ~/Buildo-scratch/ids/<id> and an owner file:
- the queue row: next free MF id, GUESS MF-135;
- the register row: next free FE id after task-520's FE-68, GUESS FE-69;
- the prereg round: next free after round-272.
Launch step L1, before C1: re-derive every pin from the regenerated table after task-485 and task-520 fold: the TG3 owners, the TG4 per-section map (not the total), the E-GAP sentence, PAGE_RESPONSE_KEYS, the REPORT_UI_CLOSED key order after chip, the nav-by-route action names, the F02 whitelist count and names and the props goldens. The v1 GUESS figures (TG4 59 to 48, the whitelist plus 2) are replaced by the derived values, and every red pin is written from them. At board head TG4 pins 63 entries with o5 at 6; both earlier cards move it before this card launches.
Launch step L2: the FE-53 reading of section 3.
Every cite in a file task-485 or task-520 changes is by content (function, row or test title), never by line. Both cards fold before this one launches, and the lane re-reads each such cite after the second fold (trap 4).

1. What this card needs from the cards before it
From task-502 (BUILT, pushed, close bbe714fff):
- migration 341: role main/concept/blueprint, concept_asset_id, blueprints at positions 1 to 5 per concept (the position CHECK and the media_assets_blueprint_order index), and the role in media_assets_report_order; nothing caps concept positions;
- selectConcepts in src/lib/surfaces/report-images/select.ts: corner, then storeys, then lot-size band; it returns the chosen set in position order and takes no frame;
- the five lot-size edge rows report_image_lot_size_edge1..5_m2 (logic_variables, inserted by 341).
From task-485, read by content at lane tip 9654d94ba:
- the closed picture place list picture_keys and storey_sets in report-images.json;
- in pictures.ts: mainKeyOf, clampStoreys, STOREY_SETS, pictureFactsOf (corner, the storeys of <o>.side.storeys, lot_size_m2), REPORT_SIGNER, and readOptionPictures, which signs one batch under one deadline (media_storage_timeout_ms);
- PICTURES_SQL reads role = 'main' only (ORDER BY scenario_key, position), setsOf hard-codes role main, one catch covers the whole read, and the stages report_pictures_select, report_pictures_sign, report_pictures_read and report_pictures_deadline are logged through logError and logWarn;
- signReportPaths in report-media-signer.ts accepts only report_image/<uuid>.png, .jpg or .webp, and task-485's signer test lists a blueprint path among the refused paths;
- lookup-flow.ts runs mobilePageView(pageResponse), which calls buildPage, and only then reads and signs the main pictures and sets page.images; lot.response is the stored, unsigned, cached response;
- ViewImage with expires_at and desktop (core.ts); a desktop-only option is an entry with the desktop picture alone (departure ruling 6);
- on the phone: the expo-image Image node (source {derived: images.<o>.src}, contentFit contain, no cacheKey), the closed picture_failed action by which the host drops a picture that fails to load, the lenient images parse in mobile/src/lib/schemas.ts and the expiry drop in useReportScreen (useParcelLookup.ts, a compare of two instants);
- on the web: PictureImg, the load-failure leaf in ReportPageToggles.tsx, is in task-485's plan and not committed at the tip;
- the picture box: 204 px radius 18 on the phone and at 375 px on the web, 320 px radius 16 from 768 px, the three stage tokens;
- the admin library that loads concepts (corner, storeys, lot_size_band, position) and blueprints (concept_asset_id, position 1 to 5);
- the picture tool scripts/surfaces/report-pictures.ts, which renders the main pictures from the tuner and writes nothing to the repo, the database or storage.
From task-520: nothing functional. It shares files and moves pins this card moves again:
- PAGE_RESPONSE_KEYS gains bylaws;
- REPORT_UI_CLOSED gains chip, and ReportActions gains select_chip;
- the nav-by-route pinned report action names;
- the TG3 owners, the TG4 PINNED map and the E-GAP sentence;
- the props goldens and the report capture goldens.
Shared Files-line paths:
- With task-485: report-page.json, page-text.json, report-presentation.json, report-v2.decl.json, report-images.json, pictures.ts, report-media-signer.ts, lookup-flow.ts, core.ts, src/app/api/parcels/lookup/types.ts, the F02 lookup descriptor, census/contracts.json, 127-surface-registry.md, src-sql-ledger.json, 00_system_map.md, maxbld-report-v2-schema.md, web_landing.sample.json, bindings.json, Spec 99, Spec 126, ReportPage.tsx, ReportPageToggles.tsx, globals.css, mobile/tailwind.config.js, schemas.ts, useParcelLookup.ts, ReportBinding.tsx, ReportPageHost.tsx, SurfaceRenderer.tsx, reportPage.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, surface-validate.logic.
- Tests shared with task-485: report-pictures.logic, supabase-report-media-signer.security, parcels-lookup-page.logic, consumer-parcel-lookup.infra, fix-tune.logic, report-page.logic, report-page.ui, report-schema.logic, report-colours.logic, surface-conformance.logic, reportPage.behaviour, reportScreens.golden, surfaceRenderer.smoke, useParcelLookup.test.
- With task-520: Spec 135, Spec 136, surface-rule-map.json, report-page.json, page-text.json, report-v2.decl.json, report-presentation.json, report-page-capture.ts, core.ts, ReportPage.tsx, ReportPageToggles.tsx, ReportBinding.tsx, ReportPageHost.tsx, SurfaceRenderer.tsx, reportPage.ts, src-sql-ledger.json, the four docs/reference report files, web_landing.sample.json, 00_system_map.md, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/.
- Tests shared with task-520: report-page.logic, report-page.ui, report-schema.logic, surface-conformance, web-landing.logic, nav-by-route.logic, reportPage.behaviour, reportScreens.golden.
- With task-317 and task-132: the paths named in section 0.
task-126 (the batch import, LATER, not built): nothing here depends on it. Concepts and blueprints loaded one at a time through task-485's admin library show; the carousel shows what is stored (RR-0874 "professional photos"). RR-1067 item 1 ruled the batch import built; task-485's card places it on task-126 ("the batch import that turns saved concept file names into rows ... task-126"), so it is on neither task-485 nor this card. The file-name nomenclature (RR-1065, MORNING-DECISIONS.md:5694) is read only by task-126's import, which writes the stored fields this card reads (RR-1067 items 1 and 2, :5706-5707).

2. Design source and what it draws
The approved mock is candidate 5, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html ("B5"):
- RR-1070 :5724, verbatim: "1 yes - only teh most recent approved.";
- RR-1068 :5712, verbatim: "ensure the most recent addition of the mock report is followed (do not I repeat do not use an ealier addition)".
This replaces the card's 2026-12-08 reference to draft v3. The parts are below.

GAL, the gallery (B5:301-337, :464-466, :1092-1101, script :2170-2185):
- Slide 1 is the main picture with its caption (the .illus caption, bottom right, B5:334) and "See concepts" (B5:1094). Concept slides follow in position order, each a figure with the caption chip "Design concept, example" (the figcaption, B5:314; words :1095).
- The track scrolls sideways with snap. Each slide is calc(100% - 40px) wide with an 8 px gap, so the next slide peeks (B5:305-310). Scroll-driven stacked clip-path animation where supported, none under reduced motion (B5:315-320, :337).
- Previous and Next are 44 px round buttons drawn at every width (B5:464-465): top 50% from 768 px, top 62% below 768 px (B5:466). Each is disabled at its end (B5:330, :2175).
- The counter "<i> / <N>" sits top right at 40 px + 12 px, aria-live polite (B5:335, :1101).
- Off slide 1, the 68 px inset (radius 14, at 12/12) is shown; tapping it returns to slide 1 (B5:321-326, :1099, :2178-2182). "See concepts" is shown on slide 1 only (B5:2175). Arrow keys and Home/End move the track (B5:2183).
- Only the slide in view shows its caption (B5:338-339).
- See concepts and See blueprint are drawn where B5 draws them: right for fine pointers (B5:336), bottom left at 12/8 at touch widths (B5:331).
- The operator's ruling (RR-1011 item 2, :5370, verbatim): "Look at the mock report and try it. It has an arrow to move to the concept images but there is an arrow to move back. The main image becomes a small box in the top left corner as the user looks at the concept photos. Some concept images may have a link to blueprints. That's its".
- RR-1012 item 2 (:5377), verbatim: "we should use a existing component for the carousel - this is not difficult".

BP, See blueprint (B5:656, :1095-1097, note :1136):
- A chip "See blueprint" on a concept slide that has blueprints; none on slide 1; none where the slide has data-blueprint off.
- RR-0621 (:3187), verbatim: "Teh see blueprint will open a blueprints page for that #D concept".
- RR-0632 (:3235), verbatim: "the see blueprints are only for the concept drawings in the main image. Remove all of these for the COA".
- RR-0874 (:4613), verbatim: "May have more than one blueprint with a #D concept photo or none. Maximum five".
- B5 does not draw the blueprints page: "the page is not drawn, so the button does nothing here" (B5:1136). RR-0621 says a page; the form is the operator's answer RR-1079 item 2, the existing See details sheet with its own address.

Departures from B5, each with the rule that bars B5's way:
- D1, no mouse-drag: B5:2186-2190 uses pointer arithmetic and number literals; FE-05 bars both (report-no-maths.logic bans arithmetic and any number literal but 0 and 1). The arrows serve the mouse at every width (B5:464).
- D2, no inset fly-in transform: B5:2178 measures rects, which the same scan bars; the inset fades in by CSS only.
- D3 withdrawn: See concepts and See blueprint are drawn where B5 draws them (right for fine pointers, B5:336; bottom left at 12/8 at touch widths, B5:331). At touch widths B5 puts the concept caption (figcaption, B5:314) and See blueprint on one spot and the slide 1 caption (.illus, B5:334) bottom right, so moving the chips right everywhere would collide with that caption; the lane builds as drawn, looks at 375 px in a browser, records what it sees in the close, and the orchestrator tells the operator by notice. No change from B5 is made without his word (RR-1068, RR-1070).
- D4, no swipe on the phone: RR-1011 item 2 rules arrows, and a paged ScrollView would need offset arithmetic in a scanned binding module (the same scan).

Shadows, candidate 5 line by line (RR-1070, RR-1068; no longer a question): .rc-cover :366, .lotsize :194, the About this lot rows :213 (--sh-2), the Add lot size sheet :225 (--sh-3), .gnav :327 and .dock :323 (--sh-2), the .hint chips :332 (--sh-1). Only the three named keys (card, small, deep) are used; B5's one literal (.bpr-mark :346) is not copied; the phone carries the single-layer twin (mobile/tailwind.config.js:63).

Where the galleries sit:
- B5 draws them on o1 :1093, o2 :1164, o3 :1214, o4 :1275, o5 :1328, o6 :1367, o8 :1529, on the o7 scenario tracks :1428-:1517, and in the inner Other roof form blocks :1239, :1300, :1550.
- This card builds the main-box gallery on the sections the page table tags task-525: GAL on o1 to o5 and o8, BP on o1 to o4 and o8 (11 owed entries). o5 gets the GAL part only: the table owes no BP on o5 (TG4 o5 6 to 5), the card closes 11 tags, and B5's o5 See blueprint (B5:1330-1331) is left to the card that owns o5.
- The From the side pictures of o1 to o5 (VIEW-S) are built in C6 and C7. Section 11 lists the rest.

3. Rules
- FE-05 and Spec 128 Rule 16: no maths in a report surface. src/tests/surfaces/report-no-maths.logic.test.ts scans src/components/report and the binding modules, ReportBinding.tsx included.
- FE-41 / H pass: absent data leaves the part out.
- FE-42 note (4) and (6)(b): (6)(b) is answered by RR-1011 item 2, and this card records that in a dated note.
- FE-43: a sheet with its own address. FE-45 / fe.45: device state. fe.46 / Spec 126:75: existing components only.
- FE-53: the page's row in Spec 126 section 11b.3 (126:963) and the amendments of section 11b.7 (126:1032) are read at launch, before any report page change.
- fe.54: a visible state for every failure. fe.61: Daylight report-* tokens only. fe.63: the heart stays in the title row.
- FE-67: the response-key-plus-part precedent. Spec 126 item 4 (:75). Spec 99 (no new store). Engineering Standards 1.1 and Spec 90:87 (44 px targets). Spec 137 7.1.

4. Changes

C0: the prereg prereg-MF-<n>-1.json and the panel record docs/reports/panels/MF-<n>.json, committed alone with the card, each written once by its tool. rules[] holds FE-05, FE-41, FE-42, FE-43, FE-45, FE-54 and the new FE row, all RULED at commit. The card gains one dated note quoting RR-1079 item 2 and RR-1080 item 1 verbatim.

C2, the server (C1 is its red step).
(a) pictures.ts, one read with a concept stage of its own:
- PICTURES_SQL selects role as well and reads role = ANY($2) (main and concept) over the same keys; setsOf takes the row's role (no longer the hard-coded main); one key's rows are split by role before selectImage (main) and selectConcepts (concept). One read, ordered by scenario_key, role and position (media_assets_report_order).
- Each option's concept key is its main key (mainKeyOf; RR-0991 keys, Spec 135 FE-42 note (4) "Concepts use the same keys").
- selectConcepts runs on that key's concept sets with the corner fact as read; the storeys fact through clampStoreys, the main picture's nearest-set step (RR-1071 item 1, :5731, verbatim "1 yes"; applying it to concepts is a reading, not a ruling); lot_size_m2; and the five edges, read with the media limits in one logic_variables statement by key name.
- selectConcepts takes no frame and concept_selectors has none, so no frame filter or desktop twin applies to concepts; a concept has one src.
- One second statement reads the blueprints: kind = 'blueprint' AND concept_asset_id = ANY(the chosen concept ids), ordered by concept_asset_id and position.
- The concept and blueprint read is its own stage inside the one deadline and one sign batch: a failure of the edges statement, the concept read or the blueprint read (zero rows by key name included) logs stage report_concepts_read with the option key and gives no concepts, and the main pictures keep task-485's guarantee. A missing or non-rising edge set, on which select.ts throws ImageSelectError by design, ends the same way.
- Concepts do not depend on a main picture: an option whose main box is empty still gets its concepts (the early return for no chosen main must not skip them).
- If the single deadline itself expires, no link is signed: the page serves with no pictures and no concepts, task-485's stage report_pictures_deadline is logged, and the fe.54 empty states show.
- Every path (main, concept, blueprint) is signed in one batch under the existing single deadline. The response can grow by about 100 signed links (up to 3 concepts and 5 blueprints per option, six options; GUESS), and the batch is timed under that deadline.
- A new readOptionPictureSet returns {images, concepts, sides} (sides from C7); readOptionPictures stays as a thin wrapper that returns .images, so task-485's tests are unchanged.
- The output is concepts: Record<option, ConceptView[]>, where ConceptView = {asset_id, alt, src, expires_at, blueprints: {asset_id, alt, src, expires_at}[]}.
- A concept whose link is not signed is left out; a blueprint not signed is left out, and a concept left with none has no See blueprint.
- Logs carry stage, counts and ids only; a concept or blueprint left out (unsigned or invalid) is counted in the same log line with its option key and asset ids. Pictures never fail the page (fe.54).
- MAX_BLUEPRINTS (5, the position range of migration 341) is one constant in core.ts that pictures.ts imports.
- Both statements are registered in src-sql-ledger.json.
(b) report-media-signer.ts: the accepted shape widens from report_image to report_image or blueprint, the two kinds pathFor writes for report pictures. Blueprint objects are written at {kind}/{asset_id}.{ext} by pathFor (media-contract.json path_template; the extension from the three allowed types png, jpg and webp), so a blueprint path is blueprint/<uuid>.png, .jpg or .webp; no stored row was read. Any other shape is still skipped.
(c) lookup-flow.ts and pictures.ts. At the lane tip lookup-flow builds the page with mobilePageView(pageResponse) and only then reads and signs the main pictures and sets page.images; the stored response is unsigned and cached. So the picture set is read before the page is built. After readOrComputeLot, in the branch that is not the lot waiting for its semi answer, not findOnly and not the fast read, and that holds pictureFacts, lookup-flow calls readOptionPictureSet once under the one deadline. When concepts is not empty the page is built from a request-scoped copy mobilePageView({...pageResponse, concepts}); lot.response, the stored record and the pending record are never mutated. After the build page.images = images (task-485's line, unchanged) and page.concepts = concepts (the signed list the renderers draw from). The fast read, the waiting lot and findOnly skip the read and send no concepts key; with no concepts the page is task-485's byte for byte.
(d) core.ts:
- PageView gains concepts?: Record<string, ConceptView[]>, and concepts joins PAGE_RESPONSE_KEYS.
- validConcepts follows the validProjects form: closed keys, every leaf a non-empty string, at most five blueprints (migration 341, position 1 to 5, the MAX_BLUEPRINTS constant); the concept count is the stored count of the chosen set, since no stored cap exists (RR-1065's p1 to p3 is a file-name pattern only task-126 reads). An invalid concept is dropped and the option's other concepts stay (the validProjects form drops one card at a time); an option left with none has no gallery.
- buildPage derives gal_<o> itself from the validated entry: it sets the flag true in its own copy of the response flags before the section loop, so the stored response and the producer (project.ts) send no gal flag, and customer-report-read, report-projects-part and the landing flags are untouched. The table's closed flags list gains gal_o1 to gal_o5 and gal_o8. FE-67 is the response-key-plus-part precedent, not the producer flag form of nbr_cards_<o>.
- Before relying on that, the lane greps the tests for a lock that needs every table flag to be producer-sent. None was found at 62515e9dc: customer-report-read.logic and report-most-space.logic pin the producer's own flags, and the P2b case of report-page.logic refuses only a flag that is not in the table. If one is found, project.ts and its tests join the Files line instead.
- buildPage expands the slides and builds every count with no arithmetic: the slide list starts with slide 1, and each concept is pushed; the index is the length push returns, and N is the list length (the brief B15.n form). Each slide's counter and spoken name are content templates filled on the server.
- Per slide it builds brief GAL.n parts (caption, count, name) and, where blueprints exist, BP.n parts (the button and the sheet's items).
- assertPage refuses a gal or bp role anywhere but the picture-box parts of an option section, so no gallery or See blueprint can reach a CoA box or a nearby-project card.
(e) The page table:
- On o1 to o5 and o8, the GAL owed entries become content parts with brief GAL (roles gal.region, gal.concepts, gal.prev, gal.next, gal.dock, gal.caption, gal.count, gal.slide.first, gal.slide), gated by gal_<o>.
- On o1 to o4 and o8, the BP entries become parts bp.button and the sheet roles. o5 has no BP part (section 2).
- The roles join kinds.option, and the flags join flags.
- The 11 GAL and BP tags leave (Spec 126 gap rule: a card that closes a gap removes its tag in the same commit).
- The five VIEW-S owed rows (o1 to o5) are re-tagged from NO TASK to task-525 in this commit (the card's 2026-12-09 note; RR-1018); C7 closes them as parts.
(f) Page texts (page-text.json, then seed-report-v2 --write to report-presentation.json), each from B5:
- gal.region: "Pictures, {label}. Use the arrow keys to move." (:1093);
- gal.concepts: "See concepts" (:1094);
- gal.prev: "Previous picture, {label}"; gal.next: "Next picture, {label}" (:1100);
- gal.dock: "Back to the massing model, {label}" (:1099);
- gal.caption: "Design concept, example" (:1095);
- gal.count: "{i} / {n}" (:1101);
- gal.slide.first: "1 of {n}: massing model"; gal.slide: "{i} of {n}: design concept, example" (:1094-1095);
- bp.button: "See blueprint" (:1095);
- the sheet words: B5 draws no blueprints page (B5:1136), so none has a candidate 5 source. The sheet is the existing See details sheet (RR-1079 item 2) and reuses its existing page texts; any word it adds is a new page text listed in the dated note as having no mock source. AC6 reads 'from candidate 5' for the gallery words only.
(g) The register:
- a new FE row (claimed id) for the concepts response key, the gallery and BP parts, the flags and the device state, with its lock src/tests/surfaces/report-gallery.logic.test.ts and red evidence under docs/reports/red-evidence/MF-<n>/;
- a FE-42 dated note: (6)(b) is answered by RR-1011 item 2 and RR-1012 item 2, and (6)(d) is answered for concepts by FE-41 (no slide; no empty box);
- generate-surface-handbook.mjs --write rewrites Spec 136 and surface-rule-map.json.
(h) The response contract:
- lookup types.ts gains an optional strict concepts record;
- the F02 field_whitelist and its census twin gain concepts and blueprints (the other names already exist after task-485); consumer-parcel-lookup.infra and fix-tune re-pin the whitelist count and names from the value derived at L1, read by content after both folds;
- generate-surface-registry rewrites 127-surface-registry.md.
(i) report-page-capture.ts: the landing clone of o4 to o8 drops the gal and bp roles (the STRIP_ROLES form), and the landing fill sends no concepts, so the gallery is not drawn there; web_landing.sample.json keeps its full flags list.

C4, the renderers (C3 is its red step).
(a) Web, in ReportPage.tsx and ReportPageToggles.tsx, with no new component file (fe.46). With gal_<o> on and the entry present, the picture box becomes B5's .pic.gal:
- The track reuses the report page's existing sideways snap strip (ReportPage.tsx, the data-strip div of the neighbour cards: region, tabindex 0, flex, overflow-x-auto, snap-x snap-mandatory), with B5's slide width and peek classes and aria-roledescription carousel added. No carousel library is installed (package.json holds Mantine core, dates and hooks only) and none is added (Spec 126:75; FE-46). RR-1012 item 2 is met by this reuse.
- Slide 1 holds the main picture or task-485's empty box. Each concept is a figure (PictureImg, contain) with its caption chip.
- The Previous and Next buttons, the counter (aria-live polite), the inset button (68 px, the main picture's tile, hidden on slide 1) and "See concepts" are drawn with data-toggle values gal-prev, gal-next, gal-dock and gal-concepts.
- See concepts and See blueprint keep B5's pill with a hit area of at least 44 px (B5:332 draws a 44 px high chip with the pill inset 7 px). The counter and the caption chip over a photo are not tap targets; their text passes 4.5:1 against the stage gradient colours, the form task-485 pins for its caption chip.
- See blueprint is an anchor drawn through the PanelLink form (ReportPage.tsx PanelLink: a link with data-detail open and an href equal to the route), not a data-toggle button, because syncRoute returns focus only to a[data-detail=open][href=route] on Back and Escape. The route follows the existing style #<optionId>/blueprints-<n> (for example #o1/blueprints-2).
- The server writes the slide 1 state in the markup (Previous disabled, inset hidden, See concepts shown, count text 1 / n) and each slide's data-first, data-last and count text. The client copies them and does no counting.
- One function applies a slide's state (counter text, arrows from data-first and data-last, inset, See concepts). The IntersectionObserver (threshold 1; literals 0 and 1 only, FE-05 scan), built behind a feature check in the ref callback that already attaches hashchange and disconnected in that callback's cleanup, calls it; so does the delegated click after scrollIntoView, reading the target slide's data attributes, so the controls follow taps where the observer is absent or silent (jsdom has none).
- The one delegated onClick of ReportPageToggles handles the new data-toggle values by scrollIntoView of the sibling or first slide with behavior auto (never smooth, so reduced motion holds) and inline start, block nearest; B5 itself moves the track with scrollTo and offsetLeft arithmetic (B5:2170-2185), which FE-05 bans, so it is not the model.
- The existing onKeyDown handles ArrowLeft/Right and Home/End only when the event target is inside a gallery track (no preventDefault elsewhere, so the lot-size sheet inputs keep their arrows), and the Escape dialog path stays.
- The handler key 'onClick+onKeyDown' that nav-by-route pins does not change.
- Every concept slide picture from slide 2 on and every blueprint picture carries loading lazy and decoding async; slide 1 and the main picture do not; no srcset is added (one file per picture).
- CSS in globals.css: the stacked keyframes behind @supports (animation-timeline: view()); the stacked animation and the inset fade sit inside the existing prefers-reduced-motion block (globals.css:191), where both end. No new colour; shadows as in section 2.
- A concept slide whose picture fails to load loses its picture and its caption chip (PictureImg), and a slide left with no picture is removed with its See blueprint. The server's count texts are not recomputed (FE-05), so a removed middle slide leaves a gap in the i / n read; section 12 records that limit.
- On the web the links are signed at request; a link that lapses in an open tab is handled by the load-failure removal; the expires_at drop is the phone's (C4(d)).
(b) Phone, in ReportBinding.tsx, reportPage.ts, ReportPageHost.tsx and SurfaceRenderer.tsx, using the existing View, Button, Text, Icon and task-485's Image (RR-1012 item 2). The phone box shows one slide at a time through these existing parts, and no phone carousel exists to reuse.
- ReportUi gains slide: Record<option, slide id>, where absent means slide 1. REPORT_UI_CLOSED gains slide: {}. ReportActions gains select_slide(option, slide id) with its case, and REPORT_UI gains selectSlide.
- ReportUi.slide stores the slide id only, never a brief, so a stale brief or a stale link cannot be kept; a kept slide id that is not among the option's current slide ids after a re-read reads as slide 1.
- selectSlide returns the same ui object when the slide is unchanged (Spec 99 6.3 form).
- All four phone controls carry a select_slide brief taken in the same one pass, with a "last seen" variable and no index arithmetic: Previous and Next the neighbour slide's, See concepts the second slide's, the inset the first slide's. Each arrow is disabled at its end.
- Previous and Next are 44 px round Buttons at top 62% (B5:466). The inset Button (68 px, radius 14) sits at the top left at 12/12 on the phone as on the web (RR-1011 item 2: a small box in the top left corner); the counter sits top right.
- The counter Text carries accessibilityLiveRegion polite and the slide's spoken name text as its accessibilityLabel.
- On the phone each chip is a Button of at least 44 by 44 px (hitSlop where the pill is smaller).
- PanelName stays 'size' | 'cost'; the blueprint sheet is derived from the kept slide id (ui.slide) and a ui.blueprint flag, which closeDetail clears with panel and how (closeDetail keeps the slide, as ReportPageHost.tsx already does, and hardware back goes through closeDetail). See blueprint opens the sheet through the existing detail-sheet host.
- Only the shown slide and the open sheet draw an Image, so concept and blueprint pictures load on demand.
- The cache key is a field of the source object, source={{ uri, cacheKey }} with cacheKey = asset_id, and a memory-disk cachePolicy prop on the Image, not an Image prop on its own, for main, concept, inset and blueprint pictures. This is the stable picture cache key of RR-0923 (b) item 1 (:4791) and the phone copy of RR-1080 item 1; the cache key helps only after the first download.
- A concept slide whose picture fails to load reuses task-485's picture_failed removal: it loses its picture and its caption chip, and a slide left with no picture is removed with its See blueprint.
- D4: no swipe on the phone (section 2).
(c) The blueprint view (RR-1079 item 2, the answered form):
- the existing See details sheet with its own address: on the web one Detail dialog per concept that has blueprints (up to as many dialogs as concepts), each in the existing Detail frame, which is 430 px wide at every width, opened by the anchor of (a); on the phone the existing detail sheet host;
- the concept's blueprints in position order, contain, each with its alt words under it; the blueprints are as wide as the panel (the operator was told, RR-1079 item 2) and the plan no longer says full width;
- B5's sheet frame (B5:422-432);
- a blueprint that fails to load is removed; when the last blueprint picture of a sheet fails, the sheet closes (web: the hash is cleared; phone: closeDetail) and that concept's chip comes off.
(d) mobile/src/lib/schemas.ts parses concepts leniently: a bad entry is dropped and the lookup is kept. The page found is persisted under ['parcel-lookup', id] (mobile/src/lib/persistFilter.ts), so its links can be read after expires_at. useReportScreen drops an option's whole concepts entry when any of its concept links has expired and clears that option's gal_<o> flag in the page it hands the binding, so the server's counts, data-first and data-last never describe slides that are gone; where only a blueprint link has expired it drops that concept's See blueprint. The binding and the web draw the gallery only when the flag is true and the entry is present.
(e) Dated notes of at most 600 characters:
- Spec 126 11a.7: the concept gallery, which answers the MF-38 "no carousel" line for concepts (RR-1011 item 2); the web track reuses the neighbour-card snap strip and the phone shows one slide at a time with the existing parts, both recorded here;
- Spec 99: concept and blueprint links persist in the lookup cache and expire within media_signed_url_ttl_seconds. Report pictures are kept by expo-image's own disk cache under the key asset_id; no store, MMKV blob or bridge is added; they are the operator library's pictures, not the customer's data, so no sign-out reset is owed.
(f) The picture files (RR-1080 item 1). This card writes no export or conversion code. The media contract already accepts webp (png, jpeg and webp; media_upload_max_bytes 2,000,000 by default), so a WebP of a few hundred KB loads through task-485's admin library unchanged. The phone copy is the cache key of (b); the web loading rule is the lazy rule of (a). On-request sizes, AVIF, a delivery network and any stored width wait for the cloud move (section 11). The conversion of the existing concept and blueprint photos is owed by the orchestrator (section 13).

C5, the frames and the wide-screen rules (red then green; the operator's 2026-12-09 notes, RR-1018 :5411, verbatim "When you say not in this card you ned to find an existing card and add - but yes to all").
(a) Phone frames, as class changes in reportPage.ts:
- the lot-size box: radius 24, padding 20, shadow-report-card (B5:194);
- About this lot rows: radius 20, padding 4/16, the card shadow (B5:213);
- the Add lot size sheet: radius 24 24 0 0, padding 12/16/20, the deep shadow (B5:225).
(b) Web from 768 px (md:), the B5 lines task-485 does not build (B5:247-269, :388):
- intro h1 40/46; address 18/26;
- option padding 12 and option body padding 32/20/20; title 26/32;
- key tiles gap 0/12 and padding 20/16/16, pill left 16, value 34/40;
- the neighbour card basis 260 px; the lot-size box padding 32;
- the cover card padding 32/32/24 and --lh 46 (B5:378, :388).
The 768 px md: rules go on child elements, not on the root or column class strings, which report-page.ui.test.tsx pins (TODAY_ROOT and 'grid min-w-0 gap-6'); if a root or column class must change, both pins are re-pinned with a dated comment and an old-red check. The 40 px column gap (B5 s7) is set against the existing gap-x-16 at 1100 px, and the lane settles the two from B5:247-279 before the C5 red.
From 1100 px (min-[68.75rem]:): the side box rules task-485 does not build (B5:271-279: side-h, side-lot rows 14/20, side-link 44 px).
(c) Shadows follow candidate 5 (section 2). report-colours.logic.test.ts re-pins the web count (3 today) and the phone count (2 today) to the new numbers with dated comments and an old-red value, keeps the fix-5 comment that records the operator's Daylight-era approval, and records that this card follows the later mock as task-521 did. A new tailwind colour would re-stamp the input sha of mobile/theme.rnr.generated.js (scripts/surfaces/emit-mobile-theme.mjs --write) and src/lib/surfaces/web/theme.generated.json; none is planned, and if either moves it joins the Files line and section 6.

C6 (red) and C7 (green): the From the side pictures, the last and separable build step.
(a) Scope: the saved From the side pictures (58 placed label rows and the 2 estimated rows of RR-1050) are built here by RR-1018 and task-485's hand-over. If C6 and C7 are ever cut, the five VIEW-S rows go back to NO TASK and TG3b back to 24 in the cutting commit.
(b) Design, the default (no migration; Database Impact NO): a side picture is a media_assets row of kind report_image, role main, under its own closed scenario key. Each side key is a picture_keys entry with a new field view: side (for example o1/detached_house/pitched/side); mainKeyOf and the admin list filter on view, so a side key is never a main key; the media-contract scenario_key enum gains the side keys (the existing test joins enum and list both ways); the existing storeys selector (storey_sets 2, 3, 4) picks the picture by the fitted building's storeys (RR-1049, RR-1047 item 2, the nearest set); the one SQL of C2 (a) reads the side keys beside the main keys under the same deadline and one batch; the picture reaches the page as a third map, page.sides, beside images and concepts, through the existing closed image node kind (FE-29). The same request-scoped copy of C2 (c) carries the side entry, so buildPage derives side_<o> as it derives gal_<o>.
(c) Label rows live in a closed repo data file, scripts/surfaces/_schema/report-side-labels.json, one row per (side picture, storeys): the Storeys label place, the Height label place with its line (from and to) and the Main wall height label place with its side and line, all in percent of the picture box, each row marked placed or estimated (the two estimated rows are r3 and r4 at 2 storeys, RR-1050). The lane writes it by hand from the saved tuner files (the 2-3-4-storeys update1 text, sha256 0268278f..., and the r3 r4 estimate, sha256 31d2289d...). Labels go on side views only (RR-1013). The server sends each label as text from the lot's own data with its place as a string, and the client does no maths; a label whose value is absent is left out (FE-41). How the labels draw is Q5: the default is built marked pending Q5 (section 14).
(d) Image files: none exist as upload files (the tuner holds the engine and the label text; its check sheets are for checking). C7 builds the keys, the selection, the label file, the parts and the empty state (no picture, no part, FE-41), tested on fixture pictures; the close tells the operator that the real side pictures arrive when he exports them and loads them through the admin library.
(e) Page table: the C2 re-tag leaves TG3b at 19 NO TASK gaps, PINNED_NO_TASK_GAPS without the five VIEW-S names, and TG3 with task-525 as an owner; the TG3b plant (report-page.logic.test.ts, "a 25th NO TASK gap") still finds a task-525 row in C2, so it is NOT re-pointed there. C7 closes the five rows as parts (TG4 minus 5, the E-GAP sentence moves by 5 more); with no task-525 row left, C7 re-points the plant to a task-132 entry and TG3 loses task-525. AC7's 'no task-525 tag' therefore holds only at the close, and TG3 reads every owner as an open card, so the card cannot turn BUILT before C7.
(f) Fallback only if the lane shows the main selector cannot carry the side keys: a new role value is then a migration, its number claimed by mkdir ~/Buildo-scratch/ids/mig-<n> with an owner file (341 to 344 are claimed, 344 by task-539; take the next free, 345 or later), UP and DOWN, rehearsed on the local test stack with the real commit hooks (Spec 137 rule 9, MCINC-7), run on dev only on the operator's typed GO as its own DB job under ~/Buildo-scratch/dbjobs/<ID>-<n>, one DB job at a time, in its own separable commit, with the step scorecard refresh (step-validate --step=<slug> --fast --write, the task-487 precedent). It would add select.ts ImageRole, the admin library (MediaRole in src/lib/media/contract.ts, the zod enum in src/app/api/admin/media/types.ts, list.ts, the two admin media routes), media-contract.json, the admin media fixtures and tests, src/lib/db/generated/schema.ts after db:generate, 114_rls_policy_catalog.md and the migration-341 infra test to the Files line. Database Impact is YES only then, and the plan names the tension with RR-0477 (database steps on their own card): RR-1018 placed the pictures here, and the migration is its own commit and job.
(g) Size: section 9.

C8: records and the close. On the finished tip the lane runs the chain of .husky/pre-push-checks.sh (typecheck, mobile-typecheck, mobile-tests, the full web suite) and records the PASS lines in docs/reports/red-evidence/MF-<n>/c8-station.txt. The queue row is written by the orchestrator on the board (Spec 137:209).

5. Data sources and when they hold a value (trap 8)
- Concept rows: media_assets, kind report_image, role concept. A row exists only after the operator loads one through task-485's admin library, or after task-126's import.
- Blueprint rows: kind blueprint by concept_asset_id.
- Migration 341 is applied on dev (job MF124-341, 2026-12-07; its check found 0 concept and 0 blueprint rows). Today no concept or blueprint row is loaded on any lot, o3, o4 and o8 have no roof key (task-132, task-186), o5 needs the suite storeys (task-135) and only o1 and o2 have storeys, so the gallery shows on no lot until rows are loaded and then on o1 and o2 only. The lane runs against the gallery fixture state only, and the close tells the operator so.
- Facts: corner from parcels.is_corner_lot (null until the centreline enrichment; it then matches no corner set); storeys from the stored record field of <o>.side.storeys (o1 and o2 today); lot size from parcels.lot_size_sqm; edges from logic_variables (migration 341), read at request.
- The flags gal_<o> (and side_<o> in C7) are written by buildPage from the validated keys at request; the producer sends none.
- Side pictures: rows of role main under the side keys, loaded by the operator; none exist today. Label places: the repo file of C7, read at build time.
- On the customer path nothing shows while MAXBLD_WEB_LIVE is false (task-485's gate in report-record.ts); the concepts key is set only inside the branch that holds pictureFacts, which exists only when the gate lets a page through (C2(c)).

6. Generated outputs and their writers (trap 2)
- report-presentation.json and report-v2.decl.json: seed-report-v2.mjs --write.
- The four docs/reference report files: report-schema.mjs --write, then --check, which carries the E-GAP table.
- docs/reference/maxbld-report-field-inventory.md and .json: scripts/analysis/report-fields.mjs --write, then --check, because the page texts, the screen labels and the side labels this card adds move the generated inventory.
- src/tests/fixtures/report-page/ and web_landing.sample.json: report-page-capture.ts, then --check. The props member is written by the REPORT_PROPS_WRITE mode.
- src/tests/fixtures/surfaces/report/: report-capture.ts --write, then --check. The new page texts move the content sha, which re-stamps its 72 goldens.
- Spec 136 and surface-rule-map.json: generate-surface-handbook.mjs --write.
- 127-surface-registry.md: generate-surface-registry.mjs, then --check.
- src-sql-ledger.json: src-sql-ledger.mjs --write. 00_system_map.md: npm run system-map.
- census/contracts.json: by hand, as task-485 did. bindings.json: by hand where a binding export is added (task-485's form).
- report-side-labels.json: by hand by the lane from the saved tuner files named in C7 (no generator).
- Response fixtures (trap 9): the response_fixture member is authored and carried over unchanged by the captures, so its writer is the lane, by hand. The lane adds one new fixture state, gallery, holding the concepts key: o1 with three concepts and blueprints on two, o2 with one; C7 adds a side entry for o1. The captures then write its four targets.
- Theme outputs: none move unless a tailwind colour is added (C5 (c)).

7. Tests, written first (each file's own runner; the phone tests by the phone runner from mobile/)
(1) report-gallery.logic.test.ts, the new lock (C1). It is red on the old shape, and the old-shape plants (unknown key accepted, gal flag with no concept) stay as assertions:
- concepts is refused as an unknown key;
- validConcepts drops a bad entry (missing src, a sixth blueprint; a fourth concept is kept);
- gal_<o> is false with no valid concept, and the flag is false when the entry is absent;
- buildPage with a concepts key builds the GAL parts and the flag, and builds none without it;
- GAL.n and BP.n briefs are built in position order, with counts from push lengths;
- a gallery part outside an option is refused, and a bp part under a project strip card is refused.
(2) report-pictures.logic.test.ts (C1):
- the concept read uses the option's key only, and o3 never receives o8 rows;
- a best fit of 1 takes the 2-storey concept set and 5 or more takes the 4-storey set;
- an unknown corner matches no corner set;
- edges missing give no concepts and a log; a throwing edges statement gives no concepts and keeps the main pictures;
- an option with no main row still gets its concepts;
- an expired deadline gives no pictures, no concepts, a served page and one log line;
- a planted concept row never becomes the main picture and never throws a duplicate; a concept row reaches selectConcepts;
- blueprints are in position order; an unsigned concept or blueprint is left out and counted in the log line;
- one sign batch, under the deadline;
- PICTURES_SQL is re-pinned to the new text (the role = 'main' and ORDER BY scenario_key, position lines);
- readOptionPictures still returns the main pictures alone.
(3) supabase-report-media-signer.security.test.ts (C1): the blueprint path moves out of the refused list; a blueprint/<uuid>.jpg is signed; ad_creative, report_image/<uuid>.gif, ../ and not-a-uuid names stay refused and green; an svg or html name is refused.
(4) report-page.logic.test.ts (C1, with the C2 re-tag), old-red assertions first (the 24 and 12 pins are the old values that must fail first):
- the face, P1 and kinds cases accept the gal and bp roles;
- TG3 PINNED_OWNERS keeps task-525 (the VIEW-S rows) until C7;
- TG4 PINNED loses o1 2, o2 2, o3 2, o4 2, o5 1, o8 2, from the map derived at L1;
- TG3b moves from 24 to 19 NO TASK gaps, PINNED_NO_TASK_GAPS loses the five VIEW-S names, the 12 retire rows stay, and its plant is not re-pointed in C2.
(5) report-schema.logic.test.ts (C1): the E-GAP sentence is written from the derived value (11 gaps closed; five gaps move to a named task).
(6) parcels-lookup-page.logic, consumer-parcel-lookup.infra and fix-tune.logic (C1):
- the strict concepts record and the whitelist count and names;
- lookup-flow passes concepts to buildPage and leaves lot.response unchanged; the waiting lot and the fast read give no concepts key;
- with MAXBLD_WEB_LIVE false, report-record.ts returns no page and no pictureFacts, so lookup-flow sets neither images nor concepts (case in parcels-lookup-page.logic); report-record.ts is read, not edited, and stays off the Files line.
(7) report-page.ui.test.tsx (C3), class and DOM cases (jsdom draws no layout):
- at 375 px, the track classes (the strip's snap classes, peek calc(100%-40px), gap 8), the arrows at top 62%, the counter text "1 / 4", the inset hidden, and the 44 px hit-area class on both chips;
- at 768 px, the arrows at md:top-1/2; at 1100 px, the Rail unchanged;
- a click on gal-next calls scrollIntoView on slide 2 (stubbed) with behavior auto;
- the observer stub marks slide 2 on, so the counter reads "2 / 4", the inset shows and See concepts hides;
- with no IntersectionObserver, a click on gal-next shows slide 2's counter and enables Previous; this fallback is checked at 375 and 768 px, for the fractional slide widths;
- See blueprint opens #o1/blueprints-2 and Back or Escape returns focus to it;
- no gallery without concepts; no See blueprint inside any data-card (the nearby-project cards);
- a page rendered with no concepts key equals task-485's page markup exactly (the same props and the same DOM);
- slides from 2 on and blueprints carry loading lazy and decoding async, slide 1 does not;
- arrow keys outside a track are not intercepted; Escape still closes the dialog; the existing ui tests mount with no IntersectionObserver;
- a css check that the stacked animation and the inset fade sit inside the existing reduced-motion block;
- a contrast plant on the counter and caption chip that fails on a low-contrast colour;
- a failed concept picture removes its slide, and a failed last blueprint closes its sheet.
(8) nav-by-route.logic.test.ts (C3): the pinned report action names gain select_slide; the ReportPageToggles row keeps one handler key.
(9) reportPage.behaviour.test.tsx and surfaceRenderer.smoke.test.tsx (C3):
- select_slide moves the slide; Previous is disabled on slide 1; the inset is shown off slide 1;
- each of the four controls calls select_slide with its brief; an unknown slide id draws slide 1;
- See blueprint opens the blueprint sheet; closeDetail and hardware back clear it and keep the slide;
- every Image carries a cacheKey equal to its asset_id inside its source;
- each chip is at least 44 by 44; the counter carries its live region and spoken name;
- a failed concept picture removes its slide; a failed last blueprint closes the sheet;
- flag true with no entry draws no gallery.
(10) useParcelLookup.test.ts (C3): an expired concept link removes the entry and flag and the page still serves; an expired blueprint link drops only its See blueprint.
(11) reportScreens.golden.test.ts (C4 and C5): the props goldens carry slide: {} (C4) and the frame classes (C5). Part-index pins move only in the gallery state.
(12) report-colours.logic.test.ts (C5): the case "the card shadow is one named key equal to the mock --sh-2 ..." re-pins its web and phone counts to candidate 5's numbers (C5 (c)).
(13) web-landing.logic.test.ts (C2): no gallery part on the landing; a planted case that is red today: a landing clone that keeps a gal part, and a landing response with a gal flag true, both refused.
(14) surface-conformance.logic.test.ts (C4, C5): REPORT_RENDERER_PIN counts of ReportPage.tsx and ReportPageToggles.tsx (C-2b, C-8) are re-measured after the renderer commits; the pin is red on the new markup until re-pinned (the mismatch is the red) and green after, with a dated comment naming MF-<n>.
(15) parity.golden.test.ts (manifest.states 18 to 19), report-render.logic.test.ts (72 files to 76) and surface-validate.logic.test.ts (18 states, 148 goldens, with the matching line in surface-conformance.logic.test.ts:1103) (C2): each re-pinned in the commit that adds the gallery state and red first on the old value.
(16) The side pictures (C6): report-pictures.logic (a side key is never a main key; the side picture is chosen at the best-fit storeys, nearest set; it is read under the same deadline and batch; no side row gives no side entry); media-contract.logic (the enum and picture_keys joined both ways with the side keys); report-page.logic (the VIEW-S parts placed, TG4 minus 5, the plant re-pointed); the label file has 60 rows, the two r3 and r4 rows at 2 storeys marked estimated; report-page.ui and reportPage.behaviour (a side picture with its labels at the sent places; no picture, no part).
Every lock is proven in both directions before red is claimed.
Guards kept green, not on the Files line:
- report-no-maths.logic (it scans the toggles and the bindings);
- register-locks-resolve.infra; handbook-rule-map.logic; report-honest-k2b.logic;
- report-favourite.logic: no new aria-pressed is added, and it pins the reportProps signature with REPORT_UI_CLOSED;
- report-failure.logic and mobile/__tests__/buildAnimation.behaviour.test.tsx, which read reportPage.ts and ReportUi;
- customer-report-compute.logic; customer-report-read.logic (the producer's flags are unchanged);
- report-fields.infra and parcel-lookup-gate.infra: by grep at 62515e9dc neither pins a response key; the inventory they check is rewritten by its writer (section 6).
Any of these found red at launch by grep joins the Files line (trap 7).

8. Commit order and re-pins (trap 1)
- L1 and L2 at launch (section 0).
- C0: the records, alone with the card.
- C1 red, by the method task-485's grounder accepted (~/Buildo-scratch/lanes-20261210/mcreport485-GROUNDER-DEPARTURES-3.txt), six conditions: (1) stage only the test files and the card, check git diff --cached --stat before the attempt, never stage the stubs; (2) the stubs keep the real exports and types with bodies that return an empty value or throw 'not built' and must not pass a test vacuously, and the refusal lines must be assertion failures (expected ... to equal ..., 'not built'), not TS or import errors; (3) any typecheck fix the tests need is in the staged files, so the typecheck passes on the attempt; (4) the evidence file (c1-red.txt) states in order: HEAD and that the real code is committed, the real files copied to a named lane-folder path, overwritten with stubs, the attempt refused (time and the hook's exit), the real files copied back with cp, and git diff and a byte check showing them identical to HEAD; it names the stub bodies and labels any earlier typecheck-only refusal as the invalid red; (5) no git add -A; confirm git status shows no change to the source files before staging the evidence; (6) every later web red uses the same form and its evidence file says stubs were used; a test that stays green on the stubs is recorded as a survive-the-fix lock, never as red.
- C2 green: section 4 C2 and its writers. Re-pins:
  - the E-GAP sentence and TG4 by section (the 11 GAL and BP entries), from the L1 values;
  - TG3b (24 to 19; five VIEW-S names out); TG3 owners unchanged;
  - the whitelist count and names; PAGE_RESPONSE_KEYS;
  - the signer's refused list and the PICTURES_SQL pin;
  - the gallery fixture state's count pins (section 7 (15));
  - the new page texts re-stamp the 72 report goldens (report-capture.ts --write then --check).
- C3 red: the web tests by the C1 method (c3-red.txt); the phone reds run from mobile/ by the phone runner and the evidence says so (c3-phone-red.txt).
- C4 green: the renderers, the notes and the props goldens (first move). Re-pins: REPORT_UI_CLOSED gains slide in the phone props goldens, the nav-by-route action names and REPORT_RENDERER_PIN. Part-index pins do not move because gated parts are left out of the index when gal_<o> is false.
- C5 red, then green: the frames, the wide-screen rules and the shadows. Re-pins: the props goldens (second move), the report-colours shadow counts and REPORT_RENDERER_PIN where it moves again.
- C6 red (C1 method; c6-red.txt), then C7 green: the side pictures. Re-pins: TG4 minus 5, the E-GAP sentence by 5 more, TG3 owners without task-525, the TG3b plant re-pointed, the media-contract join, the field inventory, and the gallery state's four targets.
- C8: records and the close, with the station run.
Gates:
- C2, C4 and C7 run the related step for pictures.ts, core.ts and the signer; C2 and C7 also run report-schema.mjs --check.
- C1 to C7 run mobile-typecheck and mobile-tests by hand (.husky/pre-push-checks.sh); C8 runs the whole chain.
- Before each green step the lane writes a 5 to 10 item self-skeptical checklist (Engineering Standards :288).
- Commit messages name MF-<n> and the FE id in their own patterns, and every ruling in words.

9. Size, GUESS per commit (a notice, not a question)
| Commit | Characters (GUESS) |
|---|---|
| C2 server, page table, register, writers, gallery fixture state | 100,000-140,000 |
| C4 web and phone carousel, blueprint sheet, props | 90,000-130,000 |
| C5 frames, 768/1100 rules, shadows | 40,000-70,000 |
| C6 and C7 side pictures | 190,000-260,000 |
| Total | 420,000-600,000 |
The size is decided by the orchestrator at the measured size under RR-0968 and told to the operator as a notice (precedent task-531, task-528); review parts of about 80,000 characters, nothing exempt (Spec 137:209). All figures in this section are GUESS; the 190,000-260,000 for the side pictures and the sums 420,000-600,000 have no source in the plan and are measured at the close, not ruled on. The first three rows rest on task-485's own estimate of 233,000 (its plan section 5) and task-519's measured 320,044.

10. Known traps
1: applies, section 8: E-GAP, TG4 and TG3b move in C2 and again in C7 (TG4, E-GAP, TG3 owners, the TG3b plant), each move re-pinned in its own commit; the props goldens move in C4 and C5; REPORT_RENDERER_PIN in C4 and C5; the report-colours counts in C5; the whitelist count in C2.
2: applies, section 6: every generated output is on the Files line with its writer, each run with --write then --check in its commit, the field inventory included.
3: applies, section 8: messages name MF-<n> and the FE id by their own patterns and the rulings in words; no M-n, LC-n, R-XX, INV-n or BOOT-1 token.
4: applies, header and section 0: cites read at 62515e9dc and the lane tip 9654d94ba; cites in the files of task-485 and task-520 are by content and re-read after both folds; L1 re-derives the pins.
5: applies, sections 4 C2 (e), C7 and 6: the new flags, roles, the concepts and sides keys; every page golden, props golden and the landing fill are re-captured, and the gallery state adds a response fixture by hand.
6: not applicable, no file is added under a chk3 component glob (docs/reports/policy/policy-config.json): the renderers are edited in place, the new lock is a test file and report-side-labels.json sits under scripts/surfaces/_schema.
7: applies, section 7: the TG3b plant (kept in C2, re-pointed in C7), the fixture-state counts, REPORT_RENDERER_PIN and every count pin found by grep are on the Files line or re-pinned; guards are named.
8: applies, section 5: concept, blueprint and side rows hold a value only after a load (none today); facts and edges are read at request; gal_<o> and side_<o> come from the validated keys.
9: applies, section 6: response_fixture members and report-side-labels.json are written by the lane by hand; the captures and the props mode write the rest.
10: applies, the Description: the Files line is written once and this plan only refers to it.
11: applies, C0 and C8: the prereg, panel, red evidence, station record and grounder files are each written once by their tool; a second write takes the next number.
12: applies, section 4 C4 (a) and (b), C5 and section 7 (7): 375 px, tablet 768 px and 1100 px stated for the web; the phone at every width; the blueprint sheet 430 px at every width.
13: applies, section 4 C2 (f): every gallery word is B5's with its line; the sheet words reuse See details texts, new ones listed as having no mock source; no gallery is no part (FE-41); a failed picture is removed (fe.54).
14: applies, sections 1, 4 and 11: task-485 hands this card the carousel, See blueprint, selectConcepts, the cache key and the served sizes, the three box frames and the cover shadow, the side rows, the side pictures and B5's wide-screen rules; each is built here or listed in section 11. task-502's hand-offs (PLAN-502-v3 section 9) belong to task-485.

11. Not built here
- The gallery in the inner Other roof form blocks, where the inset is removed on compact pictures (RR-0633 :3239): the ROOF entries of task-132 (o3, o4) and the NO TASK entry naming task-186 (o8).
- See blueprint on o5 (no owed entry; the card that owns o5).
- Option 6 (on hold; NO TASK, RR-1001 item 2) and the Option 7 scenario tracks (task-138).
- The batch import and its name parsing (task-126; RR-1067 items 1 and 2), and the conversion of the existing photos (section 13).
- A store holding only a reference (RR-1071 item 2 :5731, "2 no").
- A delivery network, on-request sizes, AVIF and stored widths (RR-0923 (c) "item 3 waits for the cloud move"); two files per picture are dropped (RR-1080 item 1).
- Pictures in the pdf and the admin preview (MF-44).
- D1, D2 and D4 (mouse drag, the inset fly-in, phone swipe), each barred by FE-05 or RR-1011 item 2.
- The real side picture image files (the operator exports and loads them).
- The unit switch (RR-1075 item 1). Style as a selector (RR-0877).

12. UNVERIFIED
- The ids MF-135, FE-69 and the next round are free at launch.
- Any concept or blueprint row loaded since 2026-12-07 (Migration 341 on dev is verified, section 5).
- The final shape of task-485's web part (PictureImg and the web picture box) and its props goldens after its fold; at 9654d94ba they are not committed.
- task-520's final pin values.
- An IntersectionObserver with threshold 1 reports the snapped slide in the target browsers; it can miss a slide at fractional widths (calc(100% - 40px)); the fallback of C4 (a) covers it.
- expo-image 58's cacheKey and cachePolicy on the installed typings.
- B5 draws chip and caption at left 12 bottom 8 at touch widths (read from B5's CSS, no browser run); built as drawn.
- The i / n read after a removed middle slide: the server's count text stays (FE-05 bars a client recount; P4 single source), a limit recorded here.
- That the main selector carries the side keys with no change beyond mainKeyOf and the admin list (C7 (f) is the fallback).
- Which stated values feed each side label on o3 to o5.
- The lock search of C2 (d): settled by grep at 62515e9dc (none found); the lane greps again.
- The WebP converter for the owed conversion: cwebp is not installed on this machine and sips is; that sips writes WebP was not checked.
- All sizes.

13. Owed before plan-prep post
- Seat reports and GROUNDER-PLAN.md for round 2.
- TRIAGE-PLAN.md.
- The operator's answer to Q5 (before C7), recorded verbatim; RR-1079 item 2 for Q1 and RR-1080 item 1 for Q4, recorded in the C0 note.
- FOLD-CHECK.md, then the Plan line.
- Owed by the orchestrator, not by this card: the conversion of the existing concept and blueprint photos to one WebP of about 2000 px on the long side (RR-1080 item 1, "you will have to tranform teh existing pictures"). The batch import he approved at RR-1067 item 1 is on task-126 (LATER), and task-485's picture tool renders the main pictures only, so the conversion has no home on this card or on task-485; no tool is invented here. RR-1080 item 2's condition stands: it must not affect the schedule, the merges, the folds or the closes.
- The size notice to the operator (section 9), and at the close: the gallery shows on no lot until rows are loaded; the side pictures arrive when he exports and loads them; what the lane saw at 375 px for chip and caption.

14. Operator questions
Q5 (due before C7, not at launch; Spec 126:75 makes a new part kind an operator ruling and no ruling covers it; RR-1013 only places labels on side views): The saved side pictures carry label places: Storeys, Height (with a leader line) and Main wall height (with a leader line), each at a percentage across and down the picture. May the labels draw as text and lines laid over the picture by the places the server sends (the client does no maths), as one new picture-label part? The alternative is to draw them through the existing drawing part (FE-42, an inline SVG in a fixed frame the server builds).
- Recommended: the existing drawing part if the lane shows it can carry text, else yes to the new part. Until he rules, C7 builds that default marked pending Q5.
- A no: the side pictures draw with no labels until he rules; the label parts leave C7, and the label file stays as data.

Plan review round 1: 104 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-525/GROUNDER-PLAN.md; triage docs/reports/reviews/task-525/TRIAGE-PLAN.md
plan-compliance-inc-1#1 HIGH folded drops an option's wh
plan-compliance-inc-1#3 MED folded REPORT_RENDERER_PIN
plan-compliance-inc-1#4 MED folded D3 withdrawn: See co
plan-compliance-inc-1#5 MED folded o5 gets the GAL part
plan-compliance-mobile-90#2 MED folded keep B5's pill with
plan-compliance-mobile-90#3 MED folded No carousel library
plan-compliance-mobile-90#6 MED folded the lane builds as d
plan-compliance-mobile-98#1 MED folded the card closes 11 t
plan-compliance-mobile-98#2 MED folded the inset the first
plan-compliance-mobile-98#3 MED folded reuses task-485's pi
plan-compliance-mobile-98#4 MED folded the concept count is
plan-compliance-mobile-98#5 MED folded No change from B5 is
plan-compliance-mobile-98#6 MED folded runs the chain of .h
plan-compliance-mobile-99-p1#1 MED folded the 11 GAL and BP en
plan-compliance-mobile-99-p1#2 MED folded a failed concept pic
plan-compliance-mobile-99-p1#3 MED folded no See blueprint ins
plan-compliance-mobile-99-p1#5 MED folded (right for fine poin
plan-compliance-mobile-99-p1#6 MED folded the data-strip div o
plan-compliance-mobile-99-p1#7 MED folded the side pictures st
plan-compliance-mobile-99-p2#1 MED folded so no gallery or See
plan-compliance-mobile-99-p2#2 MED folded the phone shows one
plan-compliance-mobile-99-p2#3 MED folded D1, no mouse-drag: B
plan-compliance-mobile-99-p2#4 MED folded Shadows, candidate 5
plan-compliance-mobile-99-p2#5 MED folded a failed concept pic
plan-compliance-ms-1#1 MED folded The track reuses the
plan-compliance-ms-1#2 MED folded (case in parcels-loo
plan-compliance-ms-1#3 MED folded assertPage refuses a
plan-compliance-ms-1#5 MED folded o5 has no BP part (s
plan-compliance-ms-1#6 MED folded one DB job at a time
plan-compliance-plan-protocol#1 MED folded TG4 PINNED loses o1
plan-compliance-plan-protocol#2 MED folded An invalid concept i
plan-compliance-plan-protocol#3 MED folded a slide left with no
plan-compliance-plan-protocol#4 MED folded records the PASS lin
plan-compliance-plan-protocol#5 MED folded The five VIEW-S owed
plan-compliance-plan-protocol#7 MED folded so moving the chips
plan-compliance-step-132#1 MED folded C6 and C7 build the
plan-compliance-step-132#2 MED folded C8 runs the whole ch
plan-compliance-step-132#3 MED folded none is added (Spec
plan-compliance-step-132#4 MED folded RR-1065's p1 to p3 i
plan-compliance-step-132#5 MED folded A concept slide whos
plan-compliance-step-132#6 MED folded the orchestrator tel
plan-compliance-step-132#7 MED folded C7 closes them as pa
plan-compliance-surface-136#1 MED folded RR-1012 item 2 is me
plan-compliance-surface-136#2 MED folded Q1 is answered (RR-1
plan-compliance-surface-136#5 MED folded (B5:332 draws a 44 p
plan-compliance-surface-136#6 MED folded See blueprint on o5
plan-engineering-eng-all#8 MED folded Design, the default
plan-error-paths#1 HIGH folded The page found is pe
plan-error-paths#2 MED folded logs stage report_co
plan-error-paths#4 MED folded task-485's stage rep
plan-error-paths#5 MED folded so the controls foll
plan-ux#1 MED folded See concepts the sec
plan-ux#2 MED folded One function applies
plan-ux#7 MED folded On the phone each ch
reality-check#1 HIGH folded setsOf takes the row
reality-check#2 MED folded a side picture is a
reality-check#3 MED folded See blueprint is an
reality-check#4 MED folded the blueprints are a
reality-check#5 MED folded PanelName stays 'siz
reality-check#6 MED folded the slide 1 caption
reality-check#7 MED folded B5 itself moves the
reality-check#8 MED folded so the gallery shows
integration#1 MED folded parity.golden.test.t
integration#2 HIGH folded TG3b moves from 24 t
integration#4 MED folded the media-contract s
integration#6 MED folded because the page tex
integration#7 MED folded keeps the fix-5 comm
integration#8 MED folded report-failure.logic
integration#9 MED folded so neither task-132
regression#1 CRITICAL folded So the picture set i
regression#2 MED folded buildPage derives ga
regression#3 HIGH folded so the card cannot t
regression#4 HIGH folded Concepts do not depe
regression#5 HIGH folded the blueprint path m
regression#6 MED folded a sixth blueprint; a
regression#7 HIGH folded a test that stays gr
regression#8 HIGH folded The 768 px md: rules
regression#9 MED folded only when the event
regression#10 MED folded The route follows th
regression#11 MED folded a page rendered with
regression#12 MED folded carries loading lazy
regression#13 MED folded re-pins the web coun
regression#14 MED folded a landing clone that
regression#18 MED folded every red pin is wri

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

2026-12-11 taken on the board at lane launch (lane mcreport525, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport525, branch wf2/mcreport525), RR-0240

Dated note 2026-12-11 session 1 (lane mcreport525; plan section 0 and C0): operator rulings recorded verbatim. RR-1079 item 2 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5782): "2, yees" (See blueprint opens the See details panel with its own address; he was told the panel is 430 px wide at every screen size). RR-1080 item 1 (MORNING-DECISIONS.md:5788): "1. yes - you will have to tranform teh existing pictures is tha tokey" (until the cloud move each report picture is one WebP of about 2000 px on the long side and the phone keeps a copy on the device; the two-files idea is dropped). RR-1081 item 3 (MORNING-DECISIONS.md:5802): "3. No TASK 525 - yes" (Q5 answered: the three labels Storeys, Height and Main wall height are drawn over the side pictures at his saved positions; section 14's recommended form is built as ruled, not pending). C0 records commit: prereg-MF-135-1.json (round 274, claimed in ~/Buildo-scratch/ids/round-274) and docs/reports/panels/MF-135.json, written once by the lane tool from prereg-MF-125-1.json (round 273, the newest prereg on this tip), alone with the card before any surface path moves. rules[] holds FE-05, FE-41, FE-42, FE-43 and FE-54, the rows RULED at this commit; FE-45 reads OWED (parseRegisterRows of Spec 135) and FE-69 is not yet a row, and cite-arms.mjs runFrontend refuses a rules[] id that is neither RULED nor landing its lock (FAIL:C:not-ruled), so both are left out as task-520 and task-485 did; handed back to the orchestrator for a grounder ruling.

Dated note 2026-12-11 session 2 (lane mcreport525; grounder Sonnet-Depart-G525, ~/Buildo-scratch/lanes-20261211/mcreport525/GROUNDER-DEPARTURES-C0-handback.txt): departure 1 is COMPLIANT AS BUILT (rules[] of prereg-MF-135-1.json without the owed device-state row and the new register row; no second pre-registration). Departure 2, form a): no commit message of this card names any FE id; the register row is named in words (Spec 137 section 7.6 trap 3). Plan sections 4 and 8 ('messages name MF-n and the FE id') yield to scripts/analysis/mcbylaws/cite-arms.mjs:160-169. The new register row lands in the commit that carries its lock, in the form of task-520's fa0de2c81.

Dated note 2026-12-11 session 3 (lane mcreport525; departure, grounder Sonnet-State-G525, ~/Buildo-scratch/lanes-20261211/mcreport525/GROUNDER-STATE-715-handback.txt; orchestrator decision logged in MORNING-DECISIONS.md 2026-12-11 00:50): plan section 7 (15), the C2 red-list bullet 'the gallery fixture state's count pins (section 7 (15))', section 12 item 7 ('the fixture-state counts') and the folded plan-review finding integration#1 (F32, TRIAGE-PLAN.md:77) rest on the premise that the gallery state is a state of the old tree family (src/tests/fixtures/surfaces/report/states.json, buildTree). It is a page-table state: it goes in PAGE_STATES only (scripts/surfaces/report-page-capture.ts), four page goldens built by buildPage, so the parity.golden (18 states), report-render (72 files) and surface-validate (18 states, 148 goldens) pins do not move and leave the named red list; the old goldens are only re-stamped by report-capture.ts. The new page goldens are covered by the capture check and a count assertion on the page family in report-page.logic.test.ts. The plan text is not reworded.

Dated note 2026-12-11 session 4 (lane mcreport525; Files line widened by one path, scripts/surfaces/_schema/report-page.schema.json): the plan missed the schema. Plan C2 (d) and (e) build parts with brief GAL, GAL.n and BP, but the page tree is checked by AJV (assertPage, RR-SCHEMA) against report-page.schema.json $defs.brief, whose pattern ^([A-H][0-9]+([.][0-9]+){0,2}|R[+][0-9]+|[A-Z]{2}[.][0-9]+)$ refuses GAL, GAL.n and bare BP (measured with node). Grounder Sonnet-Schema-G525 ruled option (a) (~/Buildo-scratch/lanes-20261211/mcreport525/GROUNDER-SCHEMA-handback.txt): one added branch (GAL|BP)([.][0-9]+)?, a dated note in the schema $comment with prior text kept, and a both-ways pattern case in report-page.logic.test.ts, in the task-521 form (0155135a5). Basis: Spec 137 7.1 (the Files line names every path the work changes), the G520 model ruling (~/Buildo-scratch/lanes-20261211/mcreport520/GROUNDER-FILES-G520-handback.txt) and the orchestrator decision logged in MORNING-DECISIONS.md 2026-12-11 01:25 (RR-0570 form; not a ruling). The schema is in the page fingerprint, so the goldens re-stamp through the card's own writers. Lane readings on the table form (ruling 2, recorded, no shown word changes): the expanding gallery part per option is content-bound with its own marker and assertPage guard in the task-519/520 form.

Dated note 2026-12-11 session 5 (lane mcreport525; C2 lane readings, each within the open choices (i) to (iii) that grounder Sonnet-Schema-G525 left to the lane; no shown word changes): (1) the gallery is one content-bound table part per option, gal.slides (content gal.slide, gallery: true, when gal_<o>), the grounder's correction to the plan; See blueprint is a second content-bound part, bp.buttons (brief BP, content bp.button, blueprints: true), on Options 1 to 4 and 8 only, so BP stays a placed table id (P1, report-page.logic.test.ts:44-62) as the plan's "the BP entries become parts bp.button" reads; (2) per slide i the built parts are gal.slide.first or gal.slide, gal.caption (concept slides) and gal.count under GAL.i, and bp.button under BP.i for a concept with blueprints, numbered by push lengths as the slides are, so the route is blueprints-<slide number>; the blueprint sheet draws that concept's blueprints from the signed list and adds no page text; (3) the templates are page texts filled in code: {label} from the section's one built label part (FE-18), {i} and {n} from push lengths (FE-05); (4) the six gallery parts sit after the option's head parts (label, number, title, tag). The gallery words are the plan's quoted candidate 5 lines (C2 (f), B5 :1093-:1101), which the plan grounder ruled on; the lane did not re-read candidate 5 for them.

Dated note 2026-12-11 session 5 (lane mcreport525; station run on 0c7018f35 FAIL, 3 cases of one cause): the report no-maths scan (src/tests/surfaces/report-no-maths.logic.test.ts, FE-05: the report directories hold no number but 0 and 1) found MAX_BLUEPRINTS = 5 in core.ts; the limit moves into data, report-images.json max_blueprints (on the Files line), and core.ts reads it. No shown word or behaviour changes.

Dated note 2026-12-11 session 6 (lane mcreport525; grounder Sonnet-C2-G525, ~/Buildo-scratch/lanes-20261211/mcreport525/GROUNDER-C2-handback.txt, all seven points COMPLIANT AS BUILT): the first slide's page text is "{i} of {n}: massing model" (gal.slide.first) because the fe.05 digit audit of the admin preview refuses a digit in page-text.json; the grounder read candidate 5 and found the shown and spoken gallery words equal its lines 1092 to 1101 word for word (the lane had quoted them from the plan, not re-read).
Dated note 2026-12-11 session 6 (lane mcreport525; C3 web red, C4 web part; plan section 4 C4 (a) and (c), section 7 (7)): the web gallery is drawn only when the option carries the built gallery parts AND the page carries that option's signed concepts; slide i (brief GAL.i) and See blueprint (BP.i) are paired by brief, never renumbered. Lane readings, not rulings: See concepts and See blueprint sit inside their slides as candidate 5 draws them (B5:1094-1096); the concept slide and the blueprint item are two client leaves in ReportPageToggles.tsx (GallerySlide, BlueprintImg), no new file (fe.46); the blueprint sheet's Back link reuses the See details Back text (size.panel.hide), which only Options 1 to 3 carry, so on Options 4 and 8 that link has no text until a sheet word is added (handed back to the orchestrator, not built).

Dated note 2026-12-11 session 6 (lane mcreport525; C3 phone red, C4 phone part; plan section 4 C4 (b) and (d), section 7 (8) to (11); grounders Sonnet-C2-G525 item 1 and Sonnet-Files-G525): an expired concept link drops the option's WHOLE concepts entry on the phone (dropExpiredConcepts), and the binding draws a gallery only when the built gallery parts AND the option's concepts entry are both there; the built page carries no gallery flag for the phone to clear, so "clears gal_<o>" of C4 (d) is met by the entry's absence and the parts are left out (fe.41); nothing is renumbered. An expired blueprint link drops that concept's blueprints (its See blueprint goes). Lane readings, not rulings: See blueprint is select_slide with blueprint true (one new action name, as plan C4 (b) names); picture_failed gains the optional slide id and blueprint asset id fields (launch note 2 WATCH: the per-slide broken set; the main picture is never dropped by a slide); each Image source is { uri, cacheKey } built by the host from the asset id. The props golden page_gallery (MOBILE_PAGE_STATES, written by the capture and the props write mode) is the lane's reading of plan items (9) and (11); its name starts page_, so report-page.logic's props count (41 to 42) and the D-4 a check of report-mobile.logic apply to it; report-mobile.logic is unchanged and green. The existing props goldens did not move: REPORT_UI_CLOSED is not part of a props tree, so "the props goldens carry slide: {}" of plan (11) has no golden to move.

Dated note 2026-12-11 session 6 (lane mcreport525; station run on 374ffb51e, STATION FAIL, run ~/Buildo-scratch/push-station/runs/374ffb51e-20261211-014143): (1) C-12 REPORT_RENDERER_PIN re-measured as plan section 7 (14) says (ReportPage C-2b 113 to 126, C-8 256 to 277; ReportPageToggles C-2b 1 to 7, C-8 4 to 10); (2) report-colours counted the card shadow on the gallery arrows and inset (5, pinned 3): the gallery controls' shadows are taken off in C4 and come with C5's candidate 5 shadows and the report-colours re-pin (plan section 2 and C5 (c), commit order section 8).

Dated note 2026-12-11 session 7 (lane mcreport525; C5 part 1, plan section 4 C5 (a) to (c), section 7 (11), (12)): built where the plan and candidate 5 agree. Phone: the lot-size box radius 24 (B5 :194); the About this lot box radius 20, padding 4/16 and the card shadow (B5 :213); the card shadow on the cover (B5 :366), the gallery arrows and the inset (B5 :323, :327), the small shadow on See concepts / See blueprint (B5 :332). Web: from 768 px the title 40/46 (B5 :254), the address 18/26 (:255), the key tile value 34/40 (:266), the project card basis 260 (:267), the lot-size box padding 32 (:268); the card shadow on the About this lot box and on the gallery arrows and inset, the small shadow on the See chips (before:), the deep shadow on the Add lot size sheet (B5 :225). The 1100 px side rules (B5 :271-279: side-h 12/16 caps, side-lot rows 14/20 at 8 px, side-link 44 px 14/20) were already built by task-521 (RAIL_H and the rail rows and link) and are unchanged. report-colours re-pinned (web 3 to 6, phone 2 to 6, old values red first); the phone props goldens re-written (second move). HELD for a separate grounder, not built (each is a departure either from the plan's number or from B5): (1) the plan gives 20 where B5 uses var(--s5) = 24 px (B5 :33): the phone lot-size box padding, the phone Add lot size sheet bottom padding (today 24), the web key tile padding top and the option body padding 32/20/20; (2) the plan's 40 px column gap (B5 s7) where B5 .col at 768 px is var(--s7) = 48 px (:258), on the pinned column string; (3) the web has no cover card element for the cover padding 32/32/24 and the cover shadow; (4) the key tile pill at left 16 and the tile gap 0/12 on the web's centred tiles (B5 tiles are left-aligned); (5) the phone Add lot size sheet radius 24 24 0 0 and deep shadow live on the gorhom sheet's style props in ReportPageHost.tsx, not a reportPage.ts class as C5 (a) says; (6) B5's title letter-spacing -.035em at 768 px (:254), not in the plan's list.

Dated note 2026-12-11 session 7 (lane mcreport525; the C4 ruling of grounder Sonnet-C4-G525, ~/Buildo-scratch/lanes-20261211/mcreport525/GROUNDER-C4-handback.txt): (1) ruling 1 CHANGE built: the blueprint sheet's Back words are one content part bp.back (brief BP, content btn.hide_details, shown when gal_<o>) on o1 to o4 and o8, beside bp.buttons; sheet word: existing text btn.hide_details, no mock source (B5 draws no blueprint sheet, B5:1136). The web sheet takes its Back from bp.back; the phone places the part in gallery() and declares it unshown (UNSHOWN option bp.back): the phone sheet keeps its own detail bar Back (detail.back). The optional heading was not added (it would move the renderer pin for no ruled need). (2) phone: when every blueprint of the open concept has failed, the host clears the blueprint state as closeDetail does, so the first Back is not held. (3) web: a blueprint's caption is hidden from assistive tech (aria-hidden), the image keeps its alt, so the words are read once. (4) decision: See blueprint is drawn only where its sheet exists (details as a sheet: web and phone); on inline rows (admin, pdf) the gallery draws without it. Why: it is the smaller change, and plan section 11 keeps pictures in the pdf and the admin preview out of this card, so no sheet is built there. (5) the chevron after See concepts and See blueprint (B5 :1094-1095, .chev :44, .hint .chev :333) is drawn on web (the rail's chevron path, text-report-amber-ink) and phone (the project strip's chevron lines, the amber ink hex), existing tokens only.

Dated note 2026-12-11 session 7 (lane mcreport525; station run on af48c0236, STATION FAIL, run ~/Buildo-scratch/push-station/runs/af48c0236-20261211-022337): only the C-12 REPORT_RENDERER_PIN (both C-12 cases, one cause): ReportPage C-2b 126 to 129, C-8 277 to 281 (the See chips' chevron); ReportPageToggles C-2b 7 to 8 (the blueprint caption's aria-hidden). Re-measured with a dated comment as plan section 7 (14) says; the mismatch in the station run is the red.

Dated note 2026-12-11 session 8 (lane mcreport525; C5 part 2; grounder Sonnet-C5-G525, the six held items of the C5 part 1 note; basis RR-1070 "1 yes - only teh most recent approved.", RR-1068, RR-1018 "yes to all", RR-0989 "it needs to match the most recent mock"): the held items are settled by candidate 5. The plan's 20 and 40 were slips of its own cites (B5:194, :225, :262, :265 resolve to var(--s5) 24; B5:259 .col resolves to var(--s7) 48). C5 (a)'s "class change" was wrong for the phone sheet: it is a gorhom sheet styled through props. The mock's title size inside the cover is the cover's clamp rule (B5:369), not 40. Built: the phone lot-size box padding 24 on every side (prior 24/16; B5:194); the phone sheet body pb 24 stays as built (equals the mock); the web key tile from 768 px left-aligned, padding 24/16/16, the pill at left 16, the tile grid 12 across and 0 down, the unit tile 24 below (B5:102-103, :265); the column gap 48 from 768 px (B5:259; the 1100 px gap stays 64); the title letter-spacing -0.035em from 768 px (B5:257); the Add lot size sheet radius 24 on top and its deep shadow as one as-const object REPORT_SHEET in mobile/src/constants/reportPage.ts read by the host (no number in the host; one layer, the main layer of --sh-3, shadowRadius 32 for the 64 px blur, elevation 24: lane choices of the RN equivalents the ruling left to the lane). Below 768 px the web key tiles stay centred: the ruling's pending default (b), carried to the operator by the orchestrator (question: left-align at every width as candidate 5 draws them). NOT BUILT, with why: (1) the web cover card (ruling 3) and with it the title clamp (ruling 6's related finding): the landing sample hides the title, address and summary sections in its reveal state by a rule in src/components/surfaces/web/landing-sample.css (:104), which is not on this card's Files line; a cover wrapper around those sections would stay drawn there as an empty white card with its shadow, so building it needs that path (handed back for a ruling; standing stop); the web title stays 40/46 from 768 px until then; (2) the web option body wrapper (ruling 1): the article spreads what follows the picture over two sibling blocks (the inner grid ending with the panels, and the variances and question blocks after it), so one wrapper after the picture needs the inner grid split and its 12 px gap and 14 px bottom padding re-set below 768 px, a visible change below 768 px outside the card's md scope; recorded as not built under the ruling's own caution ("record it as not built and say why, do not stretch"). Also not built, as the ruling lists: the cover's wordmark, mark and TM; the address colour and weight; the phone sheet colour (#f4f1eb, the mock white); at 375 px on the web the column gap 24 (mock 32), the tiles centred, the title tracking -0.02em (mock -.03em), the tile padding 18/12/12 (mock 24/12/12/16); the phone box gap 10 (mock 12); the tile pill top -11 (mock -12); the single-layer phone shadow. NOT VERIFIED: gorhom's container shadow on Android and the safe-area part of the mock's sheet bottom padding (no simulator run); the look of the left-aligned tile's See details button (no browser run). Re-pins, red first: the column string (report-page.ui, two pins) and the phone props goldens (third move); the report-colours counts do not move (no cover). Evidence docs/reports/red-evidence/MF-135/c5b-red.txt.

Dated note 2026-12-11 session 9 (lane mcreport525; Files line widened by one path, src/components/surfaces/web/landing-sample.css; C5 part 3): a path the plan missed. The web cover card (plan C5 (b) "the cover card padding 32/32/24"; acceptance criterion 8; grounder Sonnet-C5-G525 ruling 3) wraps the title, address and summary sections, which the landing sample hides in its reveal state by the rule at landing-sample.css:104; the wrapper would stay drawn there as an empty white card with its shadow. Grounder Sonnet-Cover-G525 (~/Buildo-scratch/lanes-20261211/mcreport525/GROUNDER-COVER-handback.txt, rulings A and B) ruled: one added rule on its own line right after :104, `.landing-frame.lsa-rv .landing-sample [data-report-cover] { display:none }`, line :104 itself not edited (the landing pin web-landing.ui.test.tsx:715-717 reads it by exact text and stays green); only this path joins the Files line. Basis: Spec 137 7.1 (the Files line names every path the work changes), the commit check's own remedy (scripts/hooks/check-task-files.mjs:72 "Declare it on the task or move it to its own task"), the G520 form (~/Buildo-scratch/lanes-20261211/mcreport520/GROUNDER-FILES-G520-handback.txt) as task-485 used it, and the orchestrator decision logged in MORNING-DECISIONS.md 2026-12-11 03:55 (RR-0570 form; an orchestrator decision, not a ruling). Sharing: task-474 lists this path and is folded into the board (f169a266f); no open lane names it (grounder's grep).

Dated note 2026-12-11 session 9 (lane mcreport525; C5 part 3; grounder Sonnet-C5-G525 rulings 3 and 6, grounder Sonnet-Cover-G525 rulings A to D): built the web cover card and the title's cover clamp, the two items the C5 part 2 note left NOT BUILT (1). ReportPage.tsx draws the title, address and summary sections in one plain wrapper div carrying data-report-cover (no data-section, no rc-cover or bpr-cover class), at the first cover section's place in the column, with candidate 5's .rc-cover classes (B5:366, :388): white, radius 24, the card shadow, padding 24/14/16 and 32/32/24 from 768 px, gap 8, its own inline-size container. The address drops its -mt-4 (the gap spaces it). Inside the cover the title is text-[length:clamp(28px,7.6cqi,48px)] with leading 34 and 46 from 768 px (B5:369, the cover's clamp outranks .intro h1; prior 28/34 and 40/46 from 768 px); the base tracking -0.02em and md -0.035em stay. landing-sample.css gains one rule on its own line after :104 hiding [data-report-cover] in the landing's reveal state; :104 is not edited. Re-pins, red first (tools/c5c-red.mjs; evidence docs/reports/red-evidence/MF-135/c5c-red.txt): report-page.ui (column section children = sections less the three cover sections, the cover holds title, address, summary in order; the cover classes; the landing rule; the title clamp, prior md:text-[40px]/[46px]), report-colours web card-shadow count 6 -> 7, REPORT_RENDERER_PIN ReportPage C-8 281 -> 282. What changes on the landing (grounder ruling C): in the reveal state nothing (the wrapper is hidden with the sections); where the landing shows the sample report without its animation (the no-JS or no-animation case), the sample's heading block now sits in the cover card, the same Daylight card as the report page. Still not built, as ruling 3 lists: the cover's MaxBLD wordmark, house mark and TM; the address colour and weight. NOT VERIFIED (no browser run in this lane): the cover's real width at 375, 768 and 1100 px and so the clamp's rendered title size there (ruling 6 asked for that measure; by reading, the card is the column width less its padding: about 315 px at 375 (title 28 px, the floor), about 624 px at 768 (title 47 px) and wider at 1100 px (title 48 px, the cap)); the look of the no-JS landing with the card; whether a .lsa .rc-cover rule can reach the wrapper (the class names differ, DOM nesting not traced).

Dated note 2026-12-11 session 10 (lane mcreport525; C6 red and C7 green, the picture commit; grounder Sonnet-C7-G525 rulings A and B, grounder Sonnet-Labels-G525; the label parts follow in their own separable commit). Built: report-images.json picture_keys gains eight From the side keys of Options 1 to 5 (the main key + /side; view side; the main key's pick; drawn_by task-525; side_row 1, 2, 3, 3, 4, 4, 5, 5b, the picture tuner's side numbers). Lane reading (orchestrator: within ruling B's table-form choices): a side key carries side_row and NO tuner_row, because scripts/surfaces/report-pictures.ts rowToUpload picks keys by tuner_row and refuses two fits (its test src/tests/surfaces/report-pictures-render.logic.test.ts pins that); neither file is on the Files line and neither moves. Lane reading (orchestrator: fine): the admin words of a side key are the main key's words + " · " + the report's own face words lotview.side.label ("From the side"); no new word. media-contract.json scenario_key enum gains the eight keys (both-ways join kept; the join case now adds the view). pictures.ts: mainKeyOf reads only keys with no view; sideKeyOf reads the side keys by the same picks (o3 and o4 none until task-132 binds the roof, o5 none until task-135 binds the suite storeys); the one PICTURES_SQL read takes the side keys after the main keys; the side picture is chosen by the same storeys selector at the nearest set, phone and desktop separately, and signed in the one batch; PictureSet gains sides. core.ts: sides is a page response key (validSide, the main picture's ViewImage form, an invalid entry dropped whole), side_<o> is buildPage's own flag, the content-bound table part view.picture (brief VIEW-S, content lotview.side.label, side: true, when side_<o>) is kept only with a valid side picture (no picture, no part: FE-41 and AC9), and assertPage refuses a view.* part outside an option section or under another brief (the gal 519/520 form). The schema brief pattern admits bare VIEW-S (ruling A, exact text; dated $comment, prior pattern kept); the report-page.logic case flipped in the same commit. report-page.json: view.picture on o1 to o5 (after side.label on o1 and o2; after the gallery parts on o3 to o5, which carry no face yet), flags side_o1 to side_o5, kinds.option + view.picture, the five VIEW-S owed entries removed; no task-525 tag is left in the table (AC7). The lookup sends sides beside images and concepts (lookup-flow.ts, types.ts PageImageSchema form; F02 whitelist and census 104 -> 105). Web: the side face draws the side picture in its two framings (PictureImg, no caption chip; box aspect 400/206 from B5:1106). Phone: the side face draws the phone frame as an expo-image Image (memory-disk, cacheKey the asset id); a failed load calls picture_failed with slide VIEW-S and the host leaves only the side picture out; view.picture is a declared UNSHOWN option role (its words are the face label's own); the page key parses sides leniently; an expired side picture is dropped (dropExpiredImages over the sides key). The gallery fixture state gains sides (o1 both frames, o2 phone only) and the page_gallery props state with it. Re-pins: TG4 43 (o1 3, o2 3, o3 11, o4 11, o5 4), E-GAP 96 gaps, 77 with a task, 19 NO TASK over 124 rows and no task-525 row, TG3 owners without task-525, the TG3b plant re-pointed to a task-132 owed entry, the pictures params pin, the deadline shape, fix-tune 105. Re-count of the label file draft (grounder Sonnet-Labels-G525 F3, parse fixed): 60 rows, 57 placed, 1 start (side 5b garden suite: the tuner's "start places (the report draft's)"), 2 estimated (r3, r4 at 2 storeys); the plan's 58 placed counts the start row as placed. Measured (follow-up step 1): the existing drawing part cannot carry the labels (core validDrawing needs a lot outline ring and edges of classes front, side, rear; the lookup route's LotDrawingSchema is strict with numeric points only, src/app/api/parcels/lookup/types.ts:159-161; the renderers draw polygons only), so the label parts take the card's Q5 else branch in the label commit. What the operator will see: no side picture exists yet (he exports and loads them through the admin library); Options 3, 4 and 5 show no side picture until task-132 and task-135 supply the roof form and the suite storeys.

Dated note 2026-12-11 session 10 (lane mcreport525; Files line widened by three entries; C7 picture commit): paths the plan missed (trap 7). The first green attempt of the C7 picture commit was refused by the related run on two tests, both moved by plan C7 (b)'s own change (the eight side keys join picture_keys and the media-contract scenario_key enum): src/tests/media-contract.logic.test.ts:336 (the picture place help pin, 18 keys, and the help built from picture_keys in list order) and src/tests/surfaces/admin-media.golden.test.ts (the admin upload golden src/tests/fixtures/surfaces/admin_media_upload/static.web.json differs from a fresh build). The commit check's own remedy reads verbatim: "check-task-files: <path> is outside the Files: line of task-525 (Files: ...). Declare it on the task or move it to its own task." (scripts/hooks/check-task-files.mjs:72). Grounder Sonnet-Admin-G525 (~/Buildo-scratch/lanes-20261211/mcreport525/GROUNDER-ADMIN-handback.txt, rulings A to D) ruled the paths inside this card, mechanical outputs of plan C7 (b), no other open card listing them (task-485, folded and BUILT, is the only Files line naming them), the G520 form and Cover ruling B: three entries join, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json (the one help key admin_media_upload.help.scenario_key hand-edited to equal exactly the string the test builds from picture_keys in list order, so the eight side places "key (words)" come last; no generator exists), src/tests/fixtures/surfaces/admin_media_upload/ (6 goldens) and src/tests/fixtures/surfaces/admin_media_delete/ (4 goldens; their fingerprint is sha16 of the descriptor, the content file and media-contract.json, screen-checks.mjs fingerprintFiles, so all 10 re-stamp; written through buildGoldens, surface-goldens.ts, by tools/c7a-goldens.ts after the content file, with no other golden stale). Measured no-move: scripts/surfaces/_schema/census/admin-new.json holds only the key names, not the help words, the enum or a sha, so it is not added. Leaving the side places out of the help was ruled a defect (the operator types the key; the help is how he learns it). The plan's "the admin list filters on view" needs no code: src/lib/media/list.ts maps the words of every picture_keys entry with no view filter, so a side picture shows in the list with its words. The admin words of a side key are built from existing texts only (ruling C). Pin: media-contract.logic PICTURE_KEYS 18 -> 26 with a dated comment. Orchestrator decision logged in MORNING-DECISIONS.md 2026-12-11 04:50 (the task-520 and task-485 form, RR-0570; an orchestrator decision, not a ruling). The refused attempt's output is kept as evidence (docs/reports/red-evidence/MF-135/c7a-red.txt addendum).

Dated note 2026-12-11 session 10 (lane mcreport525; station fix after the C7 picture commit 0a89ba5ef): the station suite on 0a89ba5ef failed only the web report renderer pin (C-12, src/tests/surfaces/surface-conformance.logic.test.ts): 'ReportPage.tsx: C-8 structural findings 284, pinned 282 (a new finding)', from the side face's picture box and its frame figure. Re-pinned 282 -> 284 with a dated comment (plan section 7 (14)); the mismatch in the station run is the red (fail record ~/Buildo-scratch/push-station/fail/0a89ba5ef1a7cc5a96972029ae68032fc2cedddf.fail).

Dated note 2026-12-11 session 10 (lane mcreport525; C7, the separable label commit; plan C7 (c); card Q5; grounders Sonnet-Labels-G525, Sonnet-C7-G525 and its follow-up, Sonnet-PhoneLabel-G525). Operator ruling RR-1081 item 3 (MORNING-DECISIONS.md:5802), verbatim: "3. No TASK 525 - yes" (filed as "Task-525 Q5: yes, the three labels are drawn over the side pictures at his saved positions."). Card Q5's recommended line, verbatim: "the existing drawing part if the lane shows it can carry text, else yes to the new part". Measured (follow-up step 1; tools/drawing-proof.ts): the existing drawing part cannot carry the labels: core validDrawing needs a lot outline ring with one edge of class front, side or rear per point; the lookup route's LotDrawingSchema is strict with numeric points only (src/app/api/parcels/lookup/types.ts:159-161); the renderers draw polygons only. So the else branch applies, and no new question was asked (RR-0839). Built: scripts/surfaces/_schema/report-side-labels.json, written once from the two saved tuner files (sha256 0268278f..., 31d2289d...): 60 rows (57 placed, 1 start: side 5b garden suite "start places (the report draft's)", 2 estimated: r3 and r4 at 2 storeys, RR-1050), each label's shown or off flag, its place, its leader line and the wall label's side as strings; anchors from the tuner's header; keys naming the side keys of Options 1 to 4 only. pictures.ts sideLabelsOf sends, beside each side picture, the shown labels of its key's row at the chosen storeys set (strings only, FE-05); core.ts validSide closes them (names storeys, height, wall; anchors left middle, centre, right middle; an invalid member drops the side picture whole). The page parts: each label is two existing parts under brief VIEW-S with the same label name, its value (view.label.<name>: the fitted field the side row binds, its rule, its own key o<n>.view.<name>, FE-18) and its word (view.word.<name>: view.storeys, row.height, side.walls), on Options 1 and 2, shown when side_<o>; buildPage keeps both only when the side picture carries that label and the value is sent (FE-41: never a dash). Lane reading, for the output grounder: no new page part kind was needed: the places travel in the sides map (the PhoneLabel ruling's step 3, the host builds the style from the server's strings), so no part carries a place leaf and the value and content kinds carry the text; the kind enum, the page schema and the route's part schema are unchanged. One new page text: view.storeys "storeys" (B5:1106 "<b>3</b> storeys", the number first then the lower-case word; no digit); Height and Main wall height reuse row.height and side.walls. Values are the fitted ones (storeys_fit[_pitched], height_fit[_pitched]_m, main_wall_height_fit[_pitched]_m), lengths in the one form len_ft_m_paren (RR-1075 item 1; the mock's ft/m toggle is not built). Main wall height is not drawn on Option 2: his saved flat-roof rows switch it off (RR-1043), although the approved mock draws it (told, not asked). Options 3, 4 and 5 carry no label parts and draw nothing: no fitted field is bound there and no side key can be chosen until task-132 (o3, o4: the roof form and the fields) and task-135 (o5: the suite storeys and fields; which building draws on o5 is theirs), which own them; no gap row is added. Drawing (grounder Sonnet-PhoneLabel-G525, option (a); not a new component kind and not a new prop form: the shared renderer passes style through, the binding family already passes style objects at SearchBinding.tsx:258, TrackedBinding.tsx:280 and LotMapBinding.tsx:171; Spec 126:75 not engaged; (b) a new SvgText kind and (c) assembled SvgXml markup rejected): on the phone the picture sits in one relative box of its aspect; each label is a View whose style object the host builds whole from the server's strings ({position absolute, left, top}), anchored by a closed class table (zero-size anchor Views), holding one accessible pill of two Texts (Storeys: the bold amber number, then the word; Height and Main wall height: the word, then the bold value); the leader lines are SvgLine with the server's percent strings in an Svg inside a View hidden from assistive tech; tokens from the existing tables. On the web (parity) each label is a positioned span with inline left and top from the sent strings and a closed anchor class, the leader lines in one aria-hidden svg. The lookup contract whitelist gains labels and the nine label place names (105 -> 115). NOT VERIFIED (BUILT, not DONE): the phone layout of percent left and top over the aspect box, the zero-size anchors and percent SvgLine coordinates with no viewBox on a device (the tests show the props passed, not the layout); the web placement at 375, 768 and 1100 px in a browser; real side pictures (none stored yet).

Dated note 2026-12-11 session 10 (lane mcreport525; the C7 label commit; Files line widened by one path; grounder Sonnet-LabelCommit-G525 rulings 1 and 2; orchestrator decision MORNING-DECISIONS.md 2026-12-11 05:30, the 04:50 form, RR-0570). (1) src/tests/customer-report-read.logic.test.ts joins the Files line, a path the plan missed (trap 7; the plan named it for the producer's flags only). The first green attempt of the label commit was refused by its T4 case "returns exactly the expected response": the projection fills every table part key, so the response gains the six label keys o1.view.storeys, o1.view.height, o1.view.wall, o2.view.storeys, o2.view.height and o2.view.wall. The commit check's remedy reads verbatim: "Declare it on the task or move it to its own task." (scripts/hooks/check-task-files.mjs:73). No running card lists the path in its Files line (orchestrator's check; task-132, not started, does). Precedent re-pins of the same test by cards that added page parts: 6529a1d73 (task-497), 71ea15b22 (task-503), 0777bcdd2 (task-522). EXPECTED_CURRENT gains the six keys with a dated re-pin comment; their values are the o1.side.* and o2.side.* values the test already pins (same field and rule under the label's own key, FE-18); the gated expectation EXPECTED_GATED is not edited (the fitted values are not sent on a gated lot), and the commit's related run passes with it unchanged. The refusal is kept as an addendum of docs/reports/red-evidence/MF-135/c7b-red.txt. (2) The new picture-label part kind of card Q5's else branch and of the C7 follow-up ruling's step 3 was NOT built; the labels are carried by the existing value and content part kinds, with their places in the sides map the card added in C7 (b), which is the form grounder Sonnet-PhoneLabel-G525's step 3 describes (the host builds the style from the server's strings). Reasons: Spec 126:75 item 4 ("Every build reuses the existing components, bindings and patterns; nothing new is built where an existing one serves"); what the operator approved under RR-1081 is the behaviour, labels over the picture at his saved positions, not a part kind; the kind enum, the page schema and the lookup route's part schema are unchanged. The follow-up ruling's step 3 is superseded by the PhoneLabel ruling, and no operator question was asked (RR-0839: a question the protocol covers is not asked). This replaces the words "Lane reading, for the output grounder: no new page part kind was needed" of the session-10 label note. (3) The phone pill is one accessible View with two Texts (the form of ReportBinding.tsx's badge and PageTableBinding.tsx's rows); no space text exists between the number and the word, and a joined label would be text built on the client (FE-05), so none is built; PhoneLabel step 5's nested Text is not used for the same reason (it would read the number and the word with no separator).

Dated note 2026-12-11 session 10 (lane mcreport525; station fix after the C7 label commit 96476e9fc): the station suite on 96476e9fc failed only the web report renderer pin (C-12): 'ReportPage.tsx: C-2b structural findings 131, pinned 129' and 'C-8 structural findings 294, pinned 284', from the side labels (the leader svg and its lines, the positioned spans and pills). Re-pinned with a dated comment (plan section 7 (14)); the mismatch in the station run is the red (fail record ~/Buildo-scratch/push-station/fail/96476e9fc8e11b6d78cfcd7b61b9e379ee3519bf.fail).

## References
- docs/reports/reviews/task-525/GROUNDER-PLAN.md
- docs/reports/reviews/task-525/TRIAGE-PLAN.md
- docs/reports/reviews/task-525/seat-reality-check-1.md
- docs/reports/reviews/task-525/seat-integration-1.md
- docs/reports/reviews/task-525/seat-regression-1.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
- compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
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
- RR-0477 phone test now; batching rule adopted — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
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
- RR-0477 phone test now; batching rule adopted (names RR-0477) — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0794 the approved report design is draft v3 (names RR-0794) — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class (names task-525, RR-0923) — "what is the best in class approach for this? That's what we want!" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4790)
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock (names RR-0989) — "Worktrees removed.  Definetly, drop them from task 485 - it needs to match the most recent mock." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5240)

## Prior reviews and lane reports
### task-525 (this task)
- docs/reports/reviews/task-525/FINDINGS-PLAN.md
- docs/reports/reviews/task-525/FOLD-CHECK-2.md
- docs/reports/reviews/task-525/FOLD-CHECK.md
- docs/reports/reviews/task-525/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-525/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-525/GROUNDER-PLAN-4.md
- docs/reports/reviews/task-525/GROUNDER-PLAN.md
- docs/reports/reviews/task-525/REFRESH-PLAN-1.md
- docs/reports/reviews/task-525/REFRESH-PLAN-2.md
- docs/reports/reviews/task-525/TRIAGE-PLAN.md
- docs/reports/reviews/task-525/seat-integration-1.md
- docs/reports/reviews/task-525/seat-reality-check-1.md
- docs/reports/reviews/task-525/seat-regression-1.md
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
- docs/reports/lanes/2026-12-10/mcreport485/REPORT.md (lane report naming task-485)
### task-520 (dependency)
- docs/reports/reviews/task-520/FINDINGS-PLAN.md
- docs/reports/reviews/task-520/FOLD-CHECK-2.md
- docs/reports/reviews/task-520/FOLD-CHECK.md
- docs/reports/reviews/task-520/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-520/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-520/GROUNDER-PLAN-4.md
- docs/reports/reviews/task-520/GROUNDER-PLAN.md
- docs/reports/reviews/task-520/REFRESH-PLAN-1.md
- docs/reports/reviews/task-520/TRIAGE-PLAN.md
- docs/reports/reviews/task-520/seat-integration-1.md
- docs/reports/reviews/task-520/seat-reality-check-1.md
- docs/reports/reviews/task-520/seat-regression-1.md
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-520)
- docs/reports/lanes/2026-12-09/mcphone532/REPORT.md (lane report naming task-520)
- docs/reports/lanes/2026-12-11/mcreport520/REPORT.md (lane report naming task-520)

## Dependencies
- task-485 McReport card 2: the main pictures from the picture tuner, drawn as the most recent mock draws them, and the place to load all three kinds of picture · status: BUILT
  final summary: task-485 (McReport card 2, MF-130), lane mcreport485. C0 a92783f26 (prereg-MF-130-1, round 272, and the MF-130 panel record). C2 165754ba6, 81c1b848f, e3aadd231, 29b5ba5cb: the place to load main pictures, 3D concepts and blueprints, keyed by picture place, with the frame filter. C4: f7d97c348 the customer picture read, its signer and the lookup wiring; 2e0dc9798 and 0d2eb3b4a the phone pictures with the Expo image component, the number badge and the tiles; 9654d94ba departure ruling 6; 8d51dcfc6 departure rulings 1 and 2; 0794f0c91 and 2bb73e205 the web drawing as candidate 5 draws it; 72a826a28 the page table and the three spec notes; 2ba265a60 the render tool scripts/surfaces/report-pictures.ts. 2993d6f86 the live-database picture store evidence. Round 1 fix 574db3e8f (out-code-review-p5#1); STATION PASS on 574db3e8f, the last work commit (STATION.pass). Status BUILT: AC 1, 3, 9 and 10 are met; AC 2, 4, 5, 6, 7, 8 and 11 stay open (the session 9 note names each reason). NOT VERIFIED: the storage bucket check (media-assets.db arm d) and the signer against real Storage; expo-image on a device; the web drawing and the landing sample in a real browser; the four interior option sets of 2026-12-06, which the tool cannot render until the operator re-saves them.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 25 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261210/mcreport485/GROUNDER-round1-as-committed-574db3e8f.md (round 1 as ruled, Sonnet-Out-G485, outputs at f95381ba5, fix 574db3e8f); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261210/mcreport485/TRIAGE-round1-as-committed-574db3e8f.md

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 25 pile; grounder docs/reports/lanes/2026-12-10/mcreport485/GROUNDER.md; triage docs/reports/lanes/2026-12-10/mcreport485/TRIAGE.md
- task-520 Sides and the By-laws that apply list in the size sheet (Options 1 to 4) · status: BUILT
  final summary: task-520 (card B, MF-125), lane mcreport520, BUILT. C0 ced3eeaa9 (prereg and panel); C1 fa0de2c81 (the bylaw_results source FE-68, its contract and view resolver, the by-law read on the admin preview, the customer read and the computed page, Sides on the Option 1 and 2 faces); C2 51312e667 (the By-laws that apply list on Options 1 and 2, web, admin preview and phone); station fixes a3657afc3, a05379050, 7aebec780; round 1 fixes cce73f342; STATION PASS 7aebec780 and 27e38384e; every commit through the real hooks. Open: AC1 and AC4 live data (a real lot on a stack with migration 329 and the by-law night), AC7 real device and browser, AC10 and DoD 2 the phone red (unproven). Report: docs/reports/lanes/2026-12-11/mcreport520/REPORT.md.

Review round 1: 4 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261211/mcreport520/GROUNDER-round1-as-committed-cce73f342.md (round 1 as ruled, Sonnet-Out-G520R1, outputs at 54ed5c293, fix cce73f342); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261211/mcreport520/TRIAGE-round1-as-committed-cce73f342.md
Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 5 pile; grounder docs/reports/lanes/2026-12-11/mcreport520/GROUNDER.md; triage docs/reports/lanes/2026-12-11/mcreport520/TRIAGE.md
