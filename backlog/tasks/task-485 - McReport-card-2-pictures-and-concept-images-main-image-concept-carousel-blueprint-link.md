---
id: TASK-485
title: >-
  McReport card 2: pictures and concept images (main image, concept carousel,
  blueprint link)
status: LATER
assignee: []
created_date: '2026-12-01T14:40:00Z'
updated_date: '2026-12-08T02:23:00Z'
labels:
  - McFrontend
  - R03
  - LANE-REPORT
milestone: m-3
dependencies:
  - TASK-502
  - TASK-518
  - TASK-519
  - TASK-520
  - TASK-521
  - TASK-522
  - TASK-188
references:
  - >-
    decision:RR-0646 RR-0652 RR-0653 RR-0654 RR-0655 RR-0656 RR-0657
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
priority: high
type: build
ordinal: 1014
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
type: build

What a person sees:
- **Admin media library (the place to load them).** The operator loads one of the three kinds of picture (RR-0874):
  - **A main picture.** He chooses the option, corner or interior lot, storeys, and phone or desktop framing.
  - **A 3D concept.** He chooses the option, corner or interior lot, storeys, and optionally one of the six lot-size bands (IMG-1 b).
  - **A blueprint.** He chooses the concept it belongs to and its place, 1 to 5.
  - The list shows each picture's kind and its set in words, for example "Corner lot · 3 storeys · Phone". A blueprint also shows its concept.
  - Deleting a concept deletes its blueprints too, and the confirm step says so.
- **Report** (the phone app; the web report once it goes live with MF-44):
  - Options 1 to 4 each show the main picture made for this lot: corner or interior, and that option's fitted storeys, in the phone framing.
  - The summary rows show the same picture, small, on the left.
  - When no picture is loaded for this lot's corner and storeys, the picture box stays empty, as today (MF-38: "the ruled empty state (no figure, no caption)"). A picture with a different storey count is never shown instead.
  - Options 5 to 8 stay as they are today, because they have no scenario key.
  - No concept slides and no See blueprint button in this card. They belong to task-525 (RR-0920 (d)).

Scope:
1. The place to load all three kinds of picture (the task-502 hand-offs, PLAN-502-v3 §9): the media contract with its kinds and roles; the upload, delete and list routes; the F08 descriptors and their content; the census entry; the admin goldens and tests; the two media_assets columns in the witness catalog.
2. The chooser, select.ts (arrives with the task-502 fold):
   - Main sets get a `frame` rule key (phone or desktop, RR-0915) that filters before the main list is matched. A set that names no frame serves every frame.
   - The frontage edges are checked only when a main set names frontage_band (the lazy lot-edge form task-502 uses).
3. The customer picture read:
   - The facts per option come from the stored record or the compute.
   - One indexed read of the main rows.
   - selectImage on the phone frame.
   - One batch of signed URLs from a storage-only signer in src/lib/supabase/.
   - The result is injected as PageView.images, outside the tree.
4. Drawing, on the web report page and in the phone app: the picture box at the draft v3 phone height of 204 px, a 76 × 54 thumbnail tile on each summary row, and the phone app's Image.
5. The page table:
   - B4 moves from owed to frames.
   - The A4 owed entry is removed.
   - GAL and BP are re-tagged task-525.
   - VIEW-S is re-tagged "NO TASK: side-elevation drawing part kind unruled (task-497 card :62; Spec 126:75)".
   - The gap table is regenerated.

Not in scope:
- **The concept carousel, the 1 / N counter, the inset thumbnail and See blueprint (GAL, BP).** They move to task-525, which runs right after this card (RR-0920 (d), operator, verbatim: "yes picture card concept carousel and see blueprint can move to a new card - ensure it runs right after and is labeled with the right lane and priority"). The concept photos do not exist yet (RR-0874: "professional photos").
- **The From the side drawing (VIEW-S).** Its drawing part kind is unruled (task-497 card :62: "a side elevation drawing (a new part kind, not ruled)"; Spec 126 §4 item 4: "a new library, a new component kind or a new binding outside §11b.5 is an operator ruling before it is built"). It stays owed with NO TASK. It does not move to task-525 (orchestrator log on RR-0920 (d)).
- **The desktop report layout.** The page is one column of at most 430 px (A0 in the report-page.json frames: "page frame: one column, max 430, gutter 16 (component)"). Desktop files can be loaded, and are drawn only when a desktop layout exists.
- **Making the picture files.** The operator renders them from the picture tuner settings and uploads them through the admin library after this card. No commit is involved.
- **The RR-0915 correction (Option 3 must look different from Option 8).** It is a dependency, not this card.
- **The inner "Other roof form" picture.** Those ROOF owed entries belong to task-132 and task-186/187.
- **The witness catalogue recapture.** It is a database step (RR-0477).
- **Production.**

Dependencies:
- Launch gate: task-502 is folded.
- Migration 341 on dev was the operator's gate for uploads and for live serving, never a gate on the lane. It has run: RR-0920 (c) gave his go-ahead, and he ran job MF124-341 in his own terminal (orchestrator log on RR-0920 (c): c1, c2 and c3 PASS).
- Lane order: after task-522, task-520, task-519 and task-521 fold, and after task-188 folds or regenerates the gap table.
- Task-525 (the gallery card) depends on this card and runs right after it (RR-0920 (d)).

Files: backlog/tasks/task-485 - McReport-card-2-pictures-and-concept-images-main-image-concept-carousel-blueprint-link.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-129-1.json, docs/reports/panels/MF-129.json, docs/reports/red-evidence/MF-129/, scripts/surfaces/_schema/media-contract.json, src/lib/media/contract.ts, src/lib/media/list.ts, src/lib/supabase/report-media-signer.ts, src/app/api/admin/media/types.ts, src/app/api/admin/media/route.ts, src/app/api/admin/media/[asset_id]/route.ts, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_upload.descriptor.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_list.descriptor.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_delete.descriptor.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.descriptor.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media.descriptor.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media.content.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_delete.descriptor.json, scripts/surfaces/_schema/census/admin-new.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/reports/witness/_catalog.json, src/tests/fixtures/surfaces/admin_media_upload/, src/tests/fixtures/surfaces/admin_media/, src/tests/fixtures/surfaces/admin_media_delete/, src/tests/media-contract.logic.test.ts, src/tests/admin-media.infra.test.ts, src/tests/admin-media.security.test.ts, src/tests/db/media-assets.db.test.ts, scripts/surfaces/_schema/report-images.json, src/lib/surfaces/report-images/select.ts, src/tests/surfaces/report-image-select.logic.test.ts, src/lib/report-projection/pictures.ts, src/lib/report-projection/project.ts, src/lib/report-projection/read-stored.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/report-record.ts, src/lib/parcels/lookup-flow.ts, src/app/api/parcels/lookup/types.ts, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/constants/reportPage.ts, mobile/src/lib/schemas.ts, scripts/surfaces/_schema/bindings.json, scripts/surfaces/_schema/report-page.json, docs/reference/maxbld-report-v2-schema.md, scripts/steps/_schema/src-sql-ledger.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/00-architecture/114_rls_policy_catalog.md, docs/specs/00-architecture/00_system_map.md, src/tests/fixtures/report-page/props/page_all_null.mobile.json, src/tests/fixtures/report-page/props/page_no_ad.mobile.json, src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json, src/tests/fixtures/report-page/props/page_option_hidden.mobile.json, src/tests/fixtures/report-page/props/page_v21.mobile.json, src/tests/report-pictures.logic.test.ts, src/tests/supabase-report-media-signer.security.test.ts, src/tests/parcels-lookup-page.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A main picture is chosen by its role, its option and roof form, then corner lot, then fitted storeys, in its frame (RR-0877, RR-0915); a concept carries corner, storeys and an optional lot-size band; style is variation inside a concept set, not a selector.
- [ ] #2 In the admin library a blueprint can be loaded and linked to a concept at place 1 to 5; a sixth place and a link to a non-concept are refused with a message; deleting a concept deletes its blueprints.
- [ ] #3 A lot whose fitted storeys are 3 shows only a 3-storey main picture, and with none loaded it shows the empty box, never another storey count; corner lots show corner pictures.
- [ ] #4 The phone app and the web page draw the same chosen picture in a 204 px box and in the summary tile; with no picture both draw the MF-38 empty state.
- [ ] #5 A picture failure never fails the report: it is logged and the box stays empty.
- [ ] #6 Today's uploads still insert and read "main"; the page table, response fixtures and page goldens are otherwise unchanged.
- [ ] #7 The gap table shows A4 and B4 closed, GAL and BP on task-525, and VIEW-S as "NO TASK: side-elevation drawing part kind unruled (task-497 card :62; Spec 126:75)".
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
PLAN-485-v3. Planner, read-only, 2026-12-07.
- Read at board head c634b0ee4 (`git log -1` in ~/Buildo-wt-board: c634b0ee4f3060398824016cb1041d3a01b0f53c, "board edits 2026-12-07 21:13"). The brief named c16a08746. The head moved while the plan was being read, and c634b0ee4 changes only the task-485 and task-525 cards.
- Files changed since v2's head 74f6763ba:
  - .cursor/MCFRONTEND-QUEUE.md: the MF-128 row (4 lines) was inserted above MF-83. The MF-83 line "the gallery in task-485" is now :720 (it was :716). The :5, :294 and :296 cites were re-read and stand.
  - the task-485 card: ordinal 1012, dependencies TASK-502, 518, 519, 520, 521, 522 and 188;
  - the task-525 card (new);
  - the task-523 card and its review documents. The plan cites neither.
  - No other cited file changed. Every other cite stands at c634b0ee4.
- Running lanes: mcreport522, mcphone523 and mcrecords502. A file one of them changes is named here by a quoted string, not a line. Those files are:
  - from mcreport522: report-page.json, ReportPage.tsx, ReportBinding.tsx, core.ts, project.ts, read-stored.ts, report-page.logic.test.ts, report-page.ui.test.tsx, reportScreens.golden.test.ts, maxbld-report-v2-schema.md, the props goldens and src-sql-ledger.json;
  - from mcrecords502: select.ts, report-images.json, report-image-select.logic.test.ts, media-assets.db.test.ts, scripts/seeds/logic_variables.json, Spec 126 and the task-502 card;
  - from mcphone523: src-sql-ledger.json and the two 127-surface outputs (mcrecords502 changes the 127-surface outputs too).
- Task-502 strings were read in ~/Buildo-wt-mcrecords502 at dd3178217 (its head, unchanged) and are marked "arrives with the task-502 fold".
- Nothing was run and no database was read.
- This v3 folds RR-0920 (d) into v2 and moves its cites to head c634b0ee4.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

### Known traps
1: applies, C1, C3 and C4. In C1 the media-assets db arm count moves once, from 7 to 8. The pin is `afterAll(() => { expect(arms).toBe(7); });` (task-502 fold). In the same commit, arm "(g) the upload route's INSERT column list inserts a picture that reads main with no link" is re-pinned to the new column list. The media-contract.logic.test.ts:131 scenario pin moves once, in C1. P1 moves once, in C3. The `expect(bindings.mapping.mobile.REPORT).toEqual([... 'SvgXml'])` pin in reportScreens.golden.test.ts gains 'Image' once, in C3, and bindings.json follows in C4.
2: applies, sections 2 and 5. Generated outputs and their generators:
   - docs/reference/maxbld-report-v2-schema.md: `node scripts/analysis/report-schema.mjs --write`. It holds the gap table, and report-page.json is the only input this card changes.
   - docs/specs/00-architecture/00_system_map.md: `npm run system-map`.
   - scripts/steps/_schema/src-sql-ledger.json: `node scripts/analysis/src-sql-ledger.mjs --write`.
   - docs/reports/generated/127-surface-registry.md and 127-surface-review-queue.md: `node scripts/violations/generate-surface-registry.mjs`, which writes them together. The census data_story text is rendered in the registry, for example "It reads media_assets through the admin list contract".
   - Hand-kept: the census, the admin goldens, the five props goldens (scratch run, trap 9) and the witness catalog entry (trap 9).
3: applies, section 5. Commit messages name the queue row MF-129 and the rulings in words. No M-n, LC-n, R-XX, INV-n or BOOT-1 token.
4: applies, header. Every cite was re-read at c634b0ee4. A file that lanes mcreport522, mcrecords502 or mcphone523 change is named by a quoted string, never a line. There is no line cite into task-188's files (maxbld-report-v2-schema.md, report-v2.decl.json, customer-report-compute.logic.test.ts).
5: not applicable, no page-table value key or response key is added or removed: the pictures are injected beside the tree (core.ts PageView "images?: Record<string, ViewImage>", "injected, never in the tree"; PAGE_RESPONSE_KEYS is unchanged), so no response fixture, page golden or landing fill moves.
6: not applicable, no new file falls under the chk3 globs (docs/reports/policy/policy-config.json:3-8). The new modules are in src/lib/supabase and src/lib/report-projection, the rest are tests, and the files touched under src/components/report, mobile/src/components and mobile/src/constants/report* already exist.
7: applies, section 4. Pins found by grep:
   - media-contract.logic.test.ts:131, with its title;
   - the db arm count and arm (g) (task-502 fold; quoted in trap 1);
   - report-image-select: every call goes through the `pick` helper, "const pick = (sets: ImageSet[], facts: Json = FACTS, edges: Json = EDGES)" (task-502 fold). Frame is optional, so the calls are kept;
   - report-page.ui.test.tsx: the test "MF-38 empty state, no signed URL yet: no figure, no caption, no \"Illustration\" chip" is kept green;
   - report-page.logic.test.ts P1: the test 'every brief v4 element id is placed, a frame, or listed owed; nothing else';
   - reportScreens.golden.test.ts: the mapping.mobile.REPORT exact list;
   - the five props goldens, which gain the summary tile;
   - the admin goldens;
   - the src-sql-ledger rows and their catalog check (media_assets lacks role and concept_asset_id in _catalog.json at c634b0ee4);
   - report-record.infra.test.ts:316 and parcel-lookup-gate.infra.test.ts:77, which stay unchanged because the new LotOutcome field is optional.
8: applies, section 3. Where each value comes from, and when it holds one:
   - corner: parcels.is_corner_lot (read-stored.ts PARCEL_SQL, "is_corner_lot");
   - storeys: the stored storeys_fit or storeys_fit_pitched;
   - lot size and frontage: parcels columns;
   - pictures: media_assets main rows. Migration 341 has run on dev (RR-0920 (c)), so rows exist only after the operator's upload;
   - URL lifetime: logic_variables "media_signed_url_ttl_seconds" (scripts/seeds/logic_variables.json, 600 s).
   - These hold values only when a page is served. readOrComputeLot returns NOTHING while MAXBLD_WEB_LIVE is false (report-record.ts:146).
9: applies, sections 2 and 4. Named writers:
   - The admin goldens are rewritten by hand by the lane in C2, the MF-37 form. No capture runs.
   - The five props goldens are rewritten in C4 by the lane's scratch run of reportProps(view), the task-518 form (commit 09eef454e).
   - The witness catalog's media_assets gains role and concept_asset_id by hand, in sorted form, in C2. This is the MF-19 form (commit 9a98e8b26), and the DB job's recapture replaces it later.
10: applies, Description. The Files line is written once, in the Description.
11: applies, section 5. The red evidence and the panel record are each written once, last. The prereg round is claimed once.
12: applies, section 6.
13: applies, section 6. No new placeholder words:
   - The empty state is MF-38's "the ruled empty state (no figure, no caption)" (queue :296).
   - When a picture is drawn, the caption stays caption_default, "Illustrative — not this lot".
   - The empty tile has no words.
   - The VIEW-S tag uses the NO TASK form of task-345.
14: applies, section 7. Every task-502 F10 hand-off (task-502 card §9) is built here or listed in section 7. The card's 2026-12-04 note items are in section 7.

### 0. Rulings and readings
- **RR-0874** (MORNING-DECISIONS.md:4613): "The three images are the main image (generated from the picture tuner - creating now), 3D concepts - which will be professional photos and then the blueprints which may go with some of these 3D concepts. May have more than one blueprint with a #D concept photo or none. Maximum five"
- **RR-0877** (:4619): "Corner lot would come first. … If a corner lot report is selected the main image corner lot main images will be used with th right stories. With the 3D concept - images it would be corner lot, X stories, this size and then styling (here we want to vary - to give the user different options)"
- **RR-0628** (:3218): "the main images should reflect the typ of lot but also the size of the main building for the fitted structure - 2 stories vs 3 stories etc."
- **RR-0915** (:4722): "Option 3 houseplex looks the same as the Houseplex six units - we made them look idfferent in the past and before the setting are used this needs to be corrected. ALos I didnt create animation versions because we dont need these for the report - just phone and desktop."
- **RR-0652 (b)** (:3336): "we also need a place to load these … (these are the concepts and then some of them may have linked blueprints."
- **RR-0658** (:3360): "task-485 is less a priority for 1D".
- **RR-0903** (:4698): "We want test a working report within the next few days?"
- **RR-0477** (:2496): "Keep anything with a database step or its own operator question on its own card."
- **RR-0688 item 3** (:3546): a larger card is fine, but its review range stays inside the default size.
- **RR-0716**: the 200,000 ceiling for one card (Spec 137:209, "ceiling 200000").
- **Spec 137:209**: "a larger piece is its own card … a new card replaces part of a running card or is asked for (RR-0694)". The cut was put to the operator and he ruled it.
- **RR-0920 (d)** (:4751-4754), operator, verbatim: "yes picture card concept carousel and see blueprint can move to a new card - ensure it runs right after and is labeled with the right lane and priority". The new card is task-525: ordinal 1013, LANE-REPORT, priority high, depends on task-485 (orchestrator log on RR-0920 (d), :4757). VIEW-S does not move.
- **RR-0920 (c)** (:4754): "the dev run of the pictures migration (job MF124-341, task-502) has his go-ahead". The run is logged at :4758.

Readings, mine and not rulings:
- **(a) Style.** "Styling" is the variation inside a chosen concept set, not a selector. This is the orchestrator's reading at :4619. RR-0654 item 5 had listed style as a dimension. No style field is stored (task-502 card, Not in scope: "A frame column, a side picture, and a stored style field.").
- **(b) Frame.** Phone and desktop are two framings of one main set, stored as a rule key. No migration is needed, and task-502 left out a frame column (same task-502 line).
- **(c) Load place.** "A place to load them" covers all three kinds (RR-0652 (b), RR-0874).
- **(d) Phone Image.** MF-38's row (MCFRONTEND-QUEUE.md:294) records O-1 b as "single image per option … every target, pdf included, shows the same one image". The operator's own words were "0-1 b". On this basis the card adds `Image` to the closed mobile COMPONENTS table (SurfaceRenderer.tsx:31) and to bindings.json mapping.mobile.REPORT, read as covered by MF-38 O-1 b. No new-kind ruling under Spec 126 §4 item 4 ("a new component kind … is an operator ruling before it is built") is claimed.

Dated notes the orchestrator writes on the board when posting this plan (they are not lane edits):
- On the task-485 card: the title, the Description and acceptance #1 change to the stored dimensions in RR-0877's order plus the role, with style as variation (reading (a)). The gallery and See blueprint have moved to task-525 (RR-0920 (d)).
- In MCFRONTEND-QUEUE.md: the MF-83 line :720, "the gallery in task-485", gets a dated note naming task-525.
- On the task-502 card, the line "Element ids delivered: none on the page. This card supplies data for B4, GAL and BP; task-485 delivers them.": GAL and BP name task-525. This note is written after task-502 folds, because lane mcrecords502 changes that card.

### 1. Findings (board at c634b0ee4, unless marked)
- **The gap rows tagged task-485.** There are 18, all in the report-page.json `owed` list. They are named by brief and section, because lane mcreport522 changes the file:
  - A4, section summary: "Tile pictures: the small picture on each option tile of the summary; no tile picture is stored or served yet (hand-walked against draft v3)";
  - B4, section options, tagged "task-485, task-502";
  - GAL on o1, o2, o3, o4, o5 and o8;
  - BP on o1, o2, o3, o4 and o8;
  - VIEW-S on o1 to o5 ("Side picture: the fixed From the side image per scenario; …").
  - Disposition: A4 and B4 are closed here. GAL and BP are re-tagged task-525. VIEW-S becomes NO TASK, with the wording above.
- **P1.** The `placedIds` helper in report-page.logic.test.ts ("The sorted set of element ids a table places: its parts, its sections, its frames and its owed entries (P1).") needs every brief id placed. So B4 moves into the report-page.json `"frames"` list, beside A0 and B0 ("option frame (component)"). A4 is still placed by the summary section's parts (`"role": "item.label", "brief": "A4"`).
- **The page.**
  - Inside the `data-picture` box, ReportPage draws `{image ? <Picture im={image} fill /> : null}` with the reused Picture (ReportView.tsx:48-54).
  - Nothing sets `images` yet. core.ts says "so pageViewOf sets none yet: the ruled empty state."
  - The box class is `h-60`, 240 px. Draft v3 is 204 px on the phone (pub-v3/B-current.html:87) and 320 px only in its wide layout (:261). The tuner's phone frame is 342:204.
  - The summary case ("MF-83 (FE-41): options at a glance") has no thumbnail. Draft v3 has a 76 px column with tiles 54 px high (B-current.html:281-297).
- **The phone app.**
  - Its picture View (key `${id}-picture`, holding `picture.caption`) has no image (ReportBinding.tsx).
  - COMPONENTS has no Image (SurfaceRenderer.tsx:31).
  - bindings.json mapping.mobile.REPORT has no Image, and reportScreens.golden.test.ts pins that list exactly.
  - The view schema is strict and has no images (lookup types.ts:184-190).
- **The page path.**
  - mobilePageView is called at lookup-flow.ts:162.
  - LotOutcome is defined at report-record.ts:88, and NOTHING is returned at :146.
  - `projectStoredPage` (project.ts) serves the stored record through read-stored.ts (readStoredRecord, readStoredPage) and the compute (src/lib/parcels/report-compute.ts:131).
  - `StoredPage` is declared in read-stored.ts ("export interface StoredPage {"), not in project.ts. The compute returns ComputedLot (report-compute.ts:86).
- **The admin today.**
  - The kinds are at media-contract.json:13-24, contract.ts:15 and types.ts:10.
  - The scenario enum holds two keys (media-contract.json:44-50). Its $comment at :2 says "scenario_key enum = the keys of report-v2-seed/row-presentation", and the pin at :131 says "equals the row-presentation keys, both ways".
  - The duplicate check uses `rule IS NULL` (route.ts:136-141).
  - The INSERT has nine columns (:152-156).
  - Delete removes one row (`[asset_id]/route.ts`:80, :86). After 341, deleting a concept that has blueprints fails with 23503 (task-502 fold).
  - The list does not select role, rule or link (list.ts:79).
  - The witness catalog lists media_assets as alt, asset_id, bytes, created_at, kind, mime, path, position, rule, scenario_key, uploaded_by. It has no role and no concept_asset_id, and task-502 does not change it.
- **Signing today, and the rules for a new signer.**
  - Signing uses the admin session (storage.ts:51-76). The bucket policies are admin-only (migration 300:5-7).
  - Spec 126, MF-37 dated note: "user-facing signing is owed by MF-38 (item 4)".
  - Spec 113:66-69: a secret key must never be read "outside `src/lib/db/`, `src/lib/supabase/` server factory, or `scripts/`".
  - Spec 13 §4a:135 is the same control.
  - admin.ts:7-18 says it is "ONLY for the `.auth.admin.*` Admin API … needs its own justification and review".
- **What arrives with the task-502 fold** (read at dd3178217):
  - In select.ts, "export const selectImage = (sets: ImageSet[], facts: ImageFacts, edges: FrontageEdges, cfg: Json)" always requires frontage edges. No frontage key is seeded.
  - The test's calls all go through `pick`.
  - The db test pins `expect(arms).toBe(7)`, and arm (g) copies the route.ts INSERT.
- **Tuner results** (~/Buildo-scratch/artifacts/picture-tuner/results/):
  - interior 2 and 3 storeys: phone and desktop;
  - interior 4 storeys: phone only;
  - corner 2, 3 and 4 storeys: phone and desktop.
  - downloadPNG is in the tuner's index.html. The published copy has no download buttons (REPORT-10.md:5, :78).
  - Option 3 versus Option 8 is a matter of the tuner engine's geometry (REPORT-3.md, the Mock 10 table).
- **Overlap with other cards.**
  - task-519 to task-522 all list ReportPage.tsx, ReportBinding.tsx, mobile/src/constants/reportPage.ts and report-page.json.
  - task-521 also lists SurfaceRenderer.tsx.
  - task-519, task-520 and task-522 list project.ts. Lane mcreport522 also changes read-stored.ts.
  - task-520 and task-522 list src-sql-ledger.json. Task-523 (RUNNING, lane mcphone523) changes it too, along with the two 127-surface outputs, which task-502 also changes. This card regenerates all three after those folds.
  - task-522 lists mobile/src/lib/schemas.ts.
  - The admin half of this card (part 1) shares only generated outputs with them.

### 2. The place to load (C1 red, C2 green)
- **media-contract.json**
  - `kinds.blueprint` = {requires [concept_asset_id, position], alt_required true}.
  - `roles`:
    - main: requires [scenario_key, position, corner, storeys, frame]; rule_keys [corner, storeys, frame].
    - concept: requires [scenario_key, position, corner, storeys]; rule_keys [corner, storeys, lot_size_band].
    - blueprint: position 1 to 5, the bound of 341's CHECK.
  - request_schema gains role (main | concept), corner, storeys (an integer, at least 1), frame, lot_size_band and concept_asset_id. It stays in the MF-42 subset with additionalProperties false, so a raw `rule` is refused.
  - The scenario_key enum becomes the option scenario keys of report-page.json, o1 to o4: "detached_house/pitched", "detached_house/flat_or_shallow_roof", "detached_houseplex" and "house_with_secondary_suite". Basis: design-for-launch-scope, and the tuner sets cover every option (RR-0898, RR-0915). This moves MF-37's T2 join lock from row-presentation.json to the report-page option keys:
    - the $comment at :2 is reworded to "scenario_key enum = the report-page option keys";
    - the test at :131 is retitled and re-pinned to match.
- **contract.ts and types.ts:** add 'blueprint'. contractFindings joins rule_keys to report-images.json.
- **route.ts:**
  - The server builds the rule in rule_keys order and never takes client JSON for it.
  - role = 'blueprint' exactly when kind = 'blueprint'.
  - The duplicate check becomes `rule IS NOT DISTINCT FROM $3 AND role = $4`.
  - The INSERT names role, rule and concept_asset_id.
  - A trigger refusal returns 409 NOT_A_CONCEPT; a taken place returns 409 POSITION_TAKEN.
  - The audit row carries the new columns.
- **[asset_id]/route.ts:** a concept's blueprints are locked with FOR UPDATE and deleted first, one audit row each, then the concept. Storage objects are removed after commit.
- **list.ts:** reads role, rule, concept_asset_id and the concept's alt. It returns the set as server-formatted words from admin content.
- **Admin surfaces:** the F08 descriptors and content gain the new fields and the confirm sentence. The census data_story entries (admin-new.json:5733, :6123) name the three kinds, and the surface registry and review queue are regenerated.
- **Witness catalog:** "concept_asset_id" and "role" are added by hand to media_assets in docs/reports/witness/_catalog.json, in its sorted form, so the SQL ledger's catalog check passes. This is the MF-19 form (9a98e8b26: "added by hand in the catalog's sorted form so the SQL ledger can pass; the DB job's regeneration replaces it").
- **select.ts and report-images.json** (task-502 fold):
  - `frames` = {ids [phone, desktop], page "phone"};
  - `member_pitched_keys` = ["detached_house/pitched"];
  - selectImage takes an optional `frame` (it drops sets that name another frame; an unknown frame throws);
  - the edges are optional and checked only when a main set names frontage_band.

### 3. The picture read (C3 red, C4 green)
- **src/lib/report-projection/pictures.ts**
  - `pictureFactsOf(lot, rows)` is pure. Per option key it gives {corner, storeys, frontage_m, lot_size_m2}. Storeys is storeys_fit, or storeys_fit_pitched for the member_pitched keys; a value that is not a finite number becomes null.
  - `readOptionPictures(db, facts, signer)`:
    - one SQL: `SELECT asset_id, scenario_key, rule, position, alt, mime FROM media_assets WHERE kind = 'report_image' AND role = 'main' AND scenario_key = ANY($1) ORDER BY scenario_key, position`;
    - the rows are grouped into sets by rule;
    - selectImage runs on frame = frames.page;
    - the chosen pictures are signed in one batch, with the TTL and timeout from readMediaLimits;
    - the result is a Record of ViewImage, carrying the declared field, the label and caption_default.
  - **Failures.** An ImageSelectError on one key is logged with logError, and that option gets no picture. A database or signing error is logged and gives {}. Pictures never fail the page (fe.54).
- **How the facts reach LotOutcome:**
  - project.ts: projectStoredPage also returns `picture_facts` (pictureFactsOf of its lot and rows).
  - read-stored.ts: StoredPage gains an optional `picture_facts`.
  - report-compute.ts: ComputedLot carries it.
  - report-record.ts: readOrComputeLot passes it on, from the stored page or the compute, as an optional field of LotOutcome.
- **lookup-flow.ts:** after mobilePageView, `page.images = await readOptionPictures(...)` when picture_facts is present.
- **lookup types.ts:** ReportPageViewSchema gains an optional strict `images` record.
- **Phone:** SurfaceRenderer COMPONENTS and bindings.json mapping.mobile.REPORT gain `Image` (reading (d)).
- **src/lib/supabase/report-media-signer.ts** (Spec 113:66-69; Spec 13 §4a:135):
  - It is its own narrowly scoped server factory. It reads the existing secret key variable and passes the client to the existing createMediaStorage seam.
  - It exports only `signReportPaths(paths, ttl, timeout)`.
  - It refuses any path outside `report_image/` and `blueprint/`.
  - It never reads a table.
  - admin.ts is not touched.
  - Justification, as admin.ts:17-18 asks: the customer has no admin session, and the bucket stays private with admin-only policies. The alternative, a bucket read policy for signed-in users, is a migration and so its own card (RR-0477).
  - Dated notes, each at most 600 characters, go into Spec 114 §6 and Spec 126 §6.5.

### 4. Tests (red first)
- **C1 (red)**
  - media-contract.logic:
    - the blueprint kind and the roles block;
    - rule_keys ⊆ selector ids ∪ {frame};
    - the frame and band enums are joined to report-images.json;
    - the :131 test is retitled "equals the report-page option keys, both ways" and re-pinned to o1 to o4.
  - admin-media.infra:
    - each role's insert, with the rule built by the server;
    - a main picture without storeys gives 400;
    - a blueprint at place 6 gives 400;
    - a link to a non-concept gives 409;
    - the duplicate check, both ways;
    - a concept delete removes its blueprints first and audits each;
    - the list shows the set in words and the concept link.
  - admin-media.security:
    - 401 and 403 are unchanged;
    - a raw `rule` is refused;
    - a concept_asset_id that is not a uuid gives 400.
  - media-assets.db (on the test stack):
    - arm (g) is re-pinned to the new INSERT column list;
    - a new arm (h) inserts each role through the route;
    - the arms count goes from 7 to 8.
  - report-image-select.logic:
    - the frame filter, both ways;
    - a set with no frame serves both frames;
    - an unknown frame throws;
    - lazy frontage edges.
  - Plants, each red:
    - `AND role` removed from the duplicate check;
    - no blueprint-first delete;
    - a raw rule accepted;
    - frame not filtered.
- **C2 (green):** section 2.
  - The admin goldens are re-pinned by hand.
  - The witness catalog entry is added by hand.
  - `src-sql-ledger.mjs --write` updates the rows for route.ts, the delete route and list.ts.
  - `generate-surface-registry.mjs` rewrites the registry and the review queue.
- **C3 (red)**
  - report-pictures.logic:
    - facts for the flat and the pitched key;
    - a lot whose fitted storeys are 3 never gets the 2-storey picture;
    - a corner lot gets the corner set;
    - phone frame only;
    - no match gives no picture;
    - an error on one key, a database error and a signing error are each isolated;
    - a null URL leaves that option empty;
    - the TTL comes from readMediaLimits;
    - the SQL reads only kind report_image and role main.
  - supabase-report-media-signer.security:
    - an ad_creative path is refused;
    - no `.from(` except `.storage.from(`;
    - the file sits under src/lib/supabase/;
    - it does not import admin.ts or the database client.
  - parcels-lookup-page.logic:
    - images are present when picture_facts is, and absent without it;
    - a stray key inside an image is refused.
  - report-page.ui:
    - the box is h-[204px];
    - the summary tile shows the image, aria-hidden with alt "", or an empty tile;
    - the MF-38 empty-state test stays green.
  - report-page.logic:
    - B4 is in frames;
    - A4 is no longer owed;
    - GAL and BP are tagged task-525;
    - VIEW-S carries the NO TASK text;
    - P1 still holds.
  - mobile reportPage.behaviour:
    - the Image's accessibilityLabel is the alt;
    - no image, no Image;
    - onError removes the Image;
    - the summary tile.
  - mobile reportScreens.golden: the mapping.mobile.REPORT pin gains 'Image'.
  - Plants:
    - storeys ignored;
    - concept rows read as main;
    - an ad_creative path signed.
- **C4 (green):** sections 3 and 6.
  - the report-page.json edits and `report-schema.mjs --write`;
  - bindings.json;
  - the five props goldens, from the scratch run;
  - the Spec notes and `npm run system-map`;
  - the pictures row from `src-sql-ledger.mjs --write`.

### 5. Commits, gates and order
1. C0: prereg-MF-129-1.json and panel MF-129.json, alone with the card. The orchestrator claims ids/MF-129 and writes the queue row (RR-0690 decision 4).
2. C1: the admin and chooser tests, red. Evidence goes to docs/reports/red-evidence/MF-129/.
3. C2: the admin and chooser code, green. End of part 1.
4. C3: the picture and page tests, red.
5. C4: the picture and page code, green. End of part 2. The report-page.json owed edits are in C4:
   - A4 removed;
   - B4 moved to frames;
   - GAL and BP tagged task-525;
   - VIEW-S tagged "NO TASK: side-elevation drawing part kind unruled (task-497 card :62; Spec 126:75)".
6. Then the station, the output review and the close.

Gates and board settings:
- Launch gate: task-502 is folded.
- Migration 341 on dev has run (RR-0920 (c); job MF124-341). It gated his uploads and live serving only.
- Board settings, already made (orchestrator log on RR-0920 (d)): task-485 has ordinal 1012 and dependencies TASK-502, TASK-518 (BUILT), TASK-519, TASK-520, TASK-521, TASK-522 and TASK-188. Task-525 has ordinal 1013, depends on task-485, carries LANE-REPORT and priority high, and runs right after this card (RR-0920 (d)).

After the close (outside the card):
- The operator renders and uploads the phone files for Options 1, 2 and 4: interior and corner, 2 to 4 storeys. The desktop files are optional.
- Option 3's files wait for the RR-0915 correction.

### 6. Layout
- **Report at 375 px**
  - The picture box spans the option frame at 204 px high, with object-cover. The 342 px tuner frame loses about 11 px on each side inside the 319 px box.
  - The heart, title and tag stay where they are.
  - Each summary row gets a 76 px column holding a 76 × 54 tile with 10 px corners, decorative.
  - With no picture, the tile shows the same empty background as the box.
- **Report at tablet (768 px and wider):** the same centred column of at most 430 px (A0). The box stays 204 px with the phone frame, and the summary is unchanged.
- **Phone app:** the same 204 px box from constants, with the Image filling it, and the same summary tile.
- **Admin:** at 375 px the RJSF form stacks and the list scrolls sideways, as today. At tablet and desktop the existing desktop-first layout gains the new columns.

### 7. Not built here
- **Task-525, the gallery card** (RR-0920 (d); it runs right after this card):
  - the carousel, the counter and the dock inset (RR-0632, RR-0633);
  - See blueprint and its page (RR-0621);
  - wiring selectConcepts;
  - the inner "Other roof form" pictures, when their ROOF blocks build.
- **The VIEW-S side drawing.** Its part kind is unruled. NO TASK; it is not on task-525.
- **The desktop layout and drawing the desktop frame.**
- **The RR-0915 correction.** A dependency.
- **The witness catalogue recapture.** RR-0477. The hand catalog entry in C2 is not a recapture.
- **Style as a stored field.**
- **Selectors for irregular, through and lot-shape lots** (dead task-125's text).
- **5b, 6b, r1 to r5, and Options 5 to 8.** No scenario keys.
- **Suite and renovation storeys.**
- **Pictures in the pdf and the admin preview.** No producer yet; the web live route is MF-44's.

### 8. Joins and the RR-0915 correction
- **task-125 (GAP.1, labelled dead): joined.** Its selector half is task-502's work plus the frame here. Its summary photo is A4 here. Its side image is VIEW-S, now NO TASK.
- **task-126 (GAP.2): joined** for the place to upload. Making and uploading the files are the operator's steps after this card.
- **task-289 (GAP.3): independent.** It holds suite drawing data rows only.
- **The RR-0915 correction: a dependency, not this card.**
  - This card never renders a picture, and the page reads no tuner value.
  - The difference between Options 3 and 8 lives in the tuner engine (REPORT-3.md).
  - Only Option 3's upload waits. Option 8 has no key.
- **How the page uses the tuner settings (as data, one step removed).**
  - Each tuner row renders one file.
  - At upload its set becomes the row's rule: interior or Corner (sketch) gives corner false or true; Storeys gives storeys; the frame gives phone or desktop.
  - Its option becomes the scenario key: 1 = detached_house/pitched, 2 = detached_house/flat_or_shallow_roof, 3 = detached_houseplex, 4 = house_with_secondary_suite.
  - No angle, zoom or move value is written into src or into the page table.

Acceptance:
- A main picture is chosen by its role, its option and roof form, then corner lot, then fitted storeys, in its frame (RR-0877, RR-0915); a concept carries corner, storeys and an optional lot-size band; style is variation inside a concept set, not a selector.
- In the admin library a blueprint can be loaded and linked to a concept at place 1 to 5; a sixth place and a link to a non-concept are refused with a message; deleting a concept deletes its blueprints.
- A lot whose fitted storeys are 3 shows only a 3-storey main picture, and with none loaded it shows the empty box, never another storey count; corner lots show corner pictures.
- The phone app and the web page draw the same chosen picture in a 204 px box and in the summary tile; with no picture both draw the MF-38 empty state.
- A picture failure never fails the report: it is logged and the box stays empty.
- Today's uploads still insert and read "main"; the page table, response fixtures and page goldens are otherwise unchanged.
- The gap table shows A4 and B4 closed, GAL and BP on task-525, and VIEW-S as "NO TASK: side-elevation drawing part kind unruled (task-497 card :62; Spec 126:75)".
Questions: none for the operator.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
- Dated note 2026-12-04 (owed from task-132; RR-0694, RR-0793, MORNING-DECISIONS.md:4164-4165; RR-0632 :3234-3235; RR-0633).
- The picture part of the inner "Other roof form" block on Options 3, 4 and 8, drawn in draft v3 at B-current.html:1237, :1298 and :1548.
- It is the other roof form's main picture with its carousel. Per RR-0632 and RR-0633 the inset thumbnail is removed on the compact pictures, and per RR-0632 the Option 3 picture shows no basement.
- The block's size and cost are owed on task-277.

DATED NOTE 2026-12-07 (board record by the orchestrator; plan fold F10 of task-502): the hand-offs task-502 leaves to this card are listed once, in section 9 of PLAN-502-v3 on the task-502 card ('Not built here: task-485 hand-offs'): the admin upload changes (route.ts, list.ts, the F08 descriptors, the admin tests and the census), catching ImageSelectError and drawing the empty state, and reading the role and blueprint rows that migration 341 adds. Blueprint rows are SQL-only until this card builds the place to load them. This card runs after task-502 (RR-0873, RR-0874).

DATED NOTE 2026-12-08 (board record by the orchestrator): PLAN-485-v2 posted. RR-0920 part (d). PLAN-485-v3 posted (v2 with the operator answer folded and task-525 named). So this card keeps the main image (and what PLAN-485-v2 names); the concept carousel, See blueprint and its sheet, and the From-the-side drawing move to a new card that runs directly after this one, in the same lane label and at the same priority. The title, the Description and acceptance #1 of this card are read with that cut (prior text kept). The plan is not reviewed yet: plan-prep review, seats and the grounder are next; the launch gate is task-502 folded.
<!-- SECTION:NOTES:END -->
