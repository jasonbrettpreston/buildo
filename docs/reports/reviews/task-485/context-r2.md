# Review context for task-485 (no plan id) written 2026-12-08 by backlog-brief.mjs (round 2)

## Task
task-485 McReport card 2: pictures and concept images (main image, concept carousel, blueprint link)
status: LATER · milestone: m-3 · assignee: none · labels: McFrontend, R03, LANE-REPORT

## Description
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

## Acceptance criteria
- #1 A main picture is chosen by its role, its option and roof form, then corner lot, then fitted storeys, in its frame (RR-0877, RR-0915); a concept carries corner, storeys and an optional lot-size band; style is variation inside a concept set, not a selector.
- #2 In the admin library a blueprint can be loaded and linked to a concept at place 1 to 5; a sixth place and a link to a non-concept are refused with a message; deleting a concept deletes its blueprints.
- #3 A lot whose fitted storeys are 3 shows only a 3-storey main picture, and with none loaded it shows the empty box, never another storey count; corner lots show corner pictures.
- #4 The phone app and the web page draw the same chosen picture in a 204 px box and in the summary tile; with no picture both draw the MF-38 empty state.
- #5 A picture failure never fails the report: it is logged and the box stays empty.
- #6 Today's uploads still insert and read "main"; the page table, response fixtures and page goldens are otherwise unchanged.
- #7 The gap table shows A4 and B4 closed, GAL and BP on task-525, and VIEW-S as "NO TASK: side-elevation drawing part kind unruled (task-497 card :62; Spec 126:75)".

## Implementation Plan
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

#### Known traps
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

#### 0. Rulings and readings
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

#### 1. Findings (board at c634b0ee4, unless marked)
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

#### 2. The place to load (C1 red, C2 green)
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

#### 3. The picture read (C3 red, C4 green)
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

#### 4. Tests (red first)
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

#### 5. Commits, gates and order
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

#### 6. Layout
- **Report at 375 px**
  - The picture box spans the option frame at 204 px high, with object-cover. The 342 px tuner frame loses about 11 px on each side inside the 319 px box.
  - The heart, title and tag stay where they are.
  - Each summary row gets a 76 px column holding a 76 × 54 tile with 10 px corners, decorative.
  - With no picture, the tile shows the same empty background as the box.
- **Report at tablet (768 px and wider):** the same centred column of at most 430 px (A0). The box stays 204 px with the phone frame, and the summary is unchanged.
- **Phone app:** the same 204 px box from constants, with the Image filling it, and the same summary tile.
- **Admin:** at 375 px the RJSF form stacks and the list scrolls sideways, as today. At tablet and desktop the existing desktop-first layout gains the new columns.

#### 7. Not built here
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

#### 8. Joins and the RR-0915 correction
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

## Implementation Notes
- Dated note 2026-12-04 (owed from task-132; RR-0694, RR-0793, MORNING-DECISIONS.md:4164-4165; RR-0632 :3234-3235; RR-0633).
- The picture part of the inner "Other roof form" block on Options 3, 4 and 8, drawn in draft v3 at B-current.html:1237, :1298 and :1548.
- It is the other roof form's main picture with its carousel. Per RR-0632 and RR-0633 the inset thumbnail is removed on the compact pictures, and per RR-0632 the Option 3 picture shows no basement.
- The block's size and cost are owed on task-277.

DATED NOTE 2026-12-07 (board record by the orchestrator; plan fold F10 of task-502): the hand-offs task-502 leaves to this card are listed once, in section 9 of PLAN-502-v3 on the task-502 card ('Not built here: task-485 hand-offs'): the admin upload changes (route.ts, list.ts, the F08 descriptors, the admin tests and the census), catching ImageSelectError and drawing the empty state, and reading the role and blueprint rows that migration 341 adds. Blueprint rows are SQL-only until this card builds the place to load them. This card runs after task-502 (RR-0873, RR-0874).

DATED NOTE 2026-12-08 (board record by the orchestrator): PLAN-485-v2 posted. RR-0920 part (d). PLAN-485-v3 posted (v2 with the operator answer folded and task-525 named). So this card keeps the main image (and what PLAN-485-v2 names); the concept carousel, See blueprint and its sheet, and the From-the-side drawing move to a new card that runs directly after this one, in the same lane label and at the same priority. The title, the Description and acceptance #1 of this card are read with that cut (prior text kept). The plan is not reviewed yet: plan-prep review, seats and the grounder are next; the launch gate is task-502 folded.

## References
- decision:RR-0646 RR-0652 RR-0653 RR-0654 RR-0655 RR-0656 RR-0657 ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md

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

## Prior reviews and lane reports
### task-485 (this task)
- (none)
### task-502 (dependency)
- docs/reports/reviews/task-502/FINDINGS-PLAN.md
- docs/reports/reviews/task-502/FOLD-CHECK.md
- docs/reports/reviews/task-502/GROUNDER-PLAN.md
- docs/reports/reviews/task-502/TRIAGE-PLAN.md
- docs/reports/reviews/task-502/seat-integration-1.md
- docs/reports/reviews/task-502/seat-reality-check-1.md
- docs/reports/reviews/task-502/seat-regression-1.md
### task-518 (dependency)
- docs/reports/reviews/task-518/FINDINGS-PLAN.md
- docs/reports/reviews/task-518/FOLD-CHECK.md
- docs/reports/reviews/task-518/GROUNDER-PLAN.md
- docs/reports/reviews/task-518/TRIAGE-PLAN.md
- docs/reports/reviews/task-518/seat-integration-1.md
- docs/reports/reviews/task-518/seat-reality-check-1.md
- docs/reports/reviews/task-518/seat-regression-1.md
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-518)
### task-519 (dependency)
- docs/reports/reviews/task-519/FINDINGS-PLAN.md
- docs/reports/reviews/task-519/FOLD-CHECK.md
- docs/reports/reviews/task-519/GROUNDER-PLAN.md
- docs/reports/reviews/task-519/TRIAGE-PLAN.md
- docs/reports/reviews/task-519/seat-integration-1.md
- docs/reports/reviews/task-519/seat-reality-check-1.md
- docs/reports/reviews/task-519/seat-regression-1.md
### task-520 (dependency)
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-520)
### task-521 (dependency)
- docs/reports/reviews/task-521/FINDINGS-PLAN.md
- docs/reports/reviews/task-521/seat-reality-check-1.md
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-521)
### task-522 (dependency)
- docs/reports/reviews/task-522/FINDINGS-PLAN.md
- docs/reports/reviews/task-522/FOLD-CHECK.md
- docs/reports/reviews/task-522/GROUNDER-PLAN.md
- docs/reports/reviews/task-522/TRIAGE-PLAN.md
- docs/reports/reviews/task-522/seat-integration-1.md
- docs/reports/reviews/task-522/seat-reality-check-1.md
- docs/reports/reviews/task-522/seat-regression-1.md
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-522)
### task-188 (dependency)
- docs/reports/reviews/task-188/FINDINGS-PLAN.md
- docs/reports/reviews/task-188/FOLD-CHECK.md
- docs/reports/reviews/task-188/GROUNDER-PLAN.md
- docs/reports/reviews/task-188/TRIAGE-PLAN.md
- docs/reports/reviews/task-188/seat-integration-1.md
- docs/reports/reviews/task-188/seat-reality-check-1.md
- docs/reports/reviews/task-188/seat-regression-1.md
- docs/reports/lanes/2026-11-19/BL-R7b/REPORT.md (lane report naming task-188)

## Dependencies
- task-502 Pictures migration and selector (split from task-485): the stored picture rows the report page reads · status: RUNNING
  final summary: (none yet)
- task-518 Finish the built report sections: the no-task gaps of the summary, lot information and Options 1 and 2 (Neighbourhood, the This-lot box, Sides, the by-law list and the rest) · status: BUILT
  final summary: Landed on wf2/mcreport518: ea68ef270 commit 0 (prereg-MF-121-1, round 255); 5453c403b C1a (the neighbourhoods binding source, FE-66, policy-ledger row, panel MF-121, PARCEL_SQL subselect, producer branch) and 58eec764d its follow-up (consumer registry, Target Files of Specs 57, 65, 67, 78); 09eef454e C1b (F16 bound, F2.1 City lot record, G4 phone footer, 22 tags retagged to task-520, task-521, task-522); 8b742cf53 and c48c12d3e test-only fixes from station runs 1 and 2; 892942eae output review round 1 records (code-review lens, three parts, 14 findings); 406d9ac1e the test-only round 1 fix (three test files); 05683bda4 STATION.pass of 406d9ac1e, GROUNDER.md and TRIAGE.md. Every commit through the real hooks (GATE OK, POLICY CHECKS OK). Red then green: docs/reports/red-evidence/MF-121/neighbourhood-source-lock-red.txt and lot-footer-red.txt, green in the landed commits; the phone behaviour block red by reading, green at the station. Station PASS on 406d9ac1e (suite 0 failed; mcfront-proof.infra.test.ts 17 tests passed); only records changed after it. Gap table 168 rows: 139 gaps, 90 with a task, 49 NO TASK, 6 retirements, 23 not a gap (docs/reference/maxbld-report-v2-schema.md). Grounder Sonnet-Rule-O518 (separate): 10 CONFIRMED (all LOW or NIT), 4 REJECTED, the four deviations accepted; outcomes check: 10 ids. Review round 2 skipped: test-only fix with a later station pass. The three-part round stands by RR-0916 (this card only). DoD 1 plan section 1; 2 and 3 the red files and hook tails; 4 station PASS; 5 dated rulings in the notes; 7 these shas; 9 the plan Principles line. OPEN: acceptance 1 on the live lot A0175 (no DB in this lane; dev read left to the orchestrator); DoD 6 (the MF-121 queue row) left to the orchestrator on the board.

Review round 1: 9 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/lanes/2026-12-07/mcreport518/GROUNDER.md; triage docs/reports/lanes/2026-12-07/mcreport518/TRIAGE.md
- task-519 The neighbours' project strip on the report page: Most recent, Swipe and the project cards (Options 1 to 4) · status: LATER
  final summary: (none yet)
- task-520 Sides and the By-laws that apply list in the size sheet (Options 1 to 4) · status: LATER
  final summary: (none yet)
- task-521 The summary section: the This-lot box and the phone options sheet · status: LATER
  final summary: (none yet)
- task-522 The Options 1 and 2 size sheet: lot rows, version line, notes and counts · status: RUNNING
  final summary: (none yet)
- task-188 CO.2 CoA mechanism, built once: Layer 3 catalogue rows for the five fields (coa_form,... · status: RUNNING
  final summary: (none yet)
