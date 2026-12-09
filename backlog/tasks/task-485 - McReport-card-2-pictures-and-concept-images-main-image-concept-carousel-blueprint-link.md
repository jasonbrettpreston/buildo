---
id: TASK-485
title: >-
  McReport card 2: pictures and concept images (main image, concept carousel,
  blueprint link)
status: LATER
assignee: []
created_date: '2026-12-01T14:40:00Z'
updated_date: '2026-12-09T01:43:00Z'
labels:
  - McFrontend
  - R03
  - LANE-REPORT
  - PLAN-NEEDS-REFRESH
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
  - docs/reports/reviews/task-485/GROUNDER-PLAN.md
  - docs/reports/reviews/task-485/TRIAGE-PLAN.md
  - docs/reports/reviews/task-485/seat-integration-1.md
  - docs/reports/reviews/task-485/seat-reality-check-1.md
  - docs/reports/reviews/task-485/seat-regression-1.md
priority: high
type: build
ordinal: 1014
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
type: build

What a person sees:
- **Admin media library (the place to load them).** The operator loads one of the three kinds of picture (RR-0874):
  - **A main picture.** He chooses the option, corner or interior lot, storeys, and phone or desktop framing. If he names none of these, the picture is the option's scenario default.
  - **A 3D concept.** He chooses the option, corner or interior lot, storeys, and optionally one of the six lot-size bands (IMG-1 b).
  - **A blueprint.** He chooses the concept it belongs to and its place, 1 to 5.
  - The list shows each picture's kind and its set in words, for example "Corner lot · 3 storeys · Phone". It also shows the picture id, so a concept can be found. A blueprint also shows its concept.
  - Deleting a concept deletes its blueprints too, and the confirm step says so.
- **Report** (the phone app; the web report once it goes live with MF-44):
  - Options 1 to 4 each show the main picture made for this lot: corner or interior, and that option's fitted storeys, in the phone framing. Options 3 and 4 get no fitted-storeys picture until task-132 stores their roof pairing (RR-0746 item 2; increment5-fitted-family.logic.test.ts:290); only a scenario default can show there.
  - The summary rows of Options 1 to 4 show the same picture, small, on the left.
  - A set that names storeys is shown only to a lot with those storeys. A scenario default (a main set naming none of corner, storeys, frame) is the fallback when no set matches, as MF-38 ruled on 2026-11-09. With neither loaded the box stays empty, as today (MF-38: "the ruled empty state (no figure, no caption)").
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
   - One batch of signed URLs from a storage-only signer in src/lib/supabase/ (PENDING Q2).
   - The result is injected as PageView.images, outside the tree, and each image carries its expires_at.
4. Drawing, on the web report page and in the phone app: the picture box at the draft v3 phone height of 204 px, and a 76 × 54 thumbnail tile on each summary row of Options 1 to 4. The phone app's Image is expo-image, PENDING Q1.
5. The page table:
   - B4 moves from owed to frames.
   - The A4 owed entry is removed. The phone options sheet rows (the options member built in ReportBinding.tsx) draw the same 76 by 54 tile on Options 1 to 4; rows 5 to 8 draw none. The web side box shares the summary item markup and gets the tile with it.
   - GAL and BP are re-tagged task-525.
   - VIEW-S is re-tagged "NO TASK (side-elevation drawing part kind unruled; task-497 card :62; Spec 126:75)".
   - The gap table is regenerated.

Not in scope:
- **The concept carousel, the 1 / N counter, the inset thumbnail and See blueprint (GAL, BP).** They move to task-525, which runs right after this card (RR-0920 (d), operator, verbatim: "yes picture card concept carousel and see blueprint can move to a new card - ensure it runs right after and is labeled with the right lane and priority"). The concept photos do not exist yet (RR-0874: "professional photos").
- **The From the side drawing (VIEW-S).** Its drawing part kind is unruled (task-497 card :62: "a side elevation drawing (a new part kind, not ruled)"; Spec 126 §4 item 4: "a new library, a new component kind or a new binding outside §11b.5 is an operator ruling before it is built"). It stays owed with NO TASK. It does not move to task-525 (orchestrator log on RR-0920 (d)).
- **The desktop report layout.** The page is one column of at most 430 px (A0 in the report-page.json frames: "page frame: one column, max 430, gutter 16 (component)"). Desktop files can be loaded, and are drawn only when a desktop layout exists.
- **Making the picture files.** The operator renders them from the picture tuner settings and uploads them through the admin library after this card. No commit is involved.
- **The RR-0915 correction (Option 3 must look different from Option 8).** It is a dependency, not this card.
- **The inner "Other roof form" picture.** Those ROOF owed entries belong to task-132 and task-186/187.
- **The witness catalogue recapture.** It is a database step (RR-0477).
- **The customer link lifetime as its own setting.** It is a database step, owed to a database card (RR-0477).
- **Production.**

Dependencies:
- Launch gate: task-502 is folded.
- Migration 341 on dev was the operator's gate for uploads and for live serving, never a gate on the lane. It has run: RR-0920 (c) gave his go-ahead, and he ran job MF124-341 in his own terminal (orchestrator log on RR-0920 (c): c1, c2 and c3 PASS).
- Lane order: after task-522, task-520, task-519 and task-521 fold, after task-188 folds or regenerates the gap table, and after task-502 folds (section 5).
- Task-525 (the gallery card) depends on this card and runs right after it (RR-0920 (d)).

Files: backlog/tasks/task-485 - McReport-card-2-pictures-and-concept-images-main-image-concept-carousel-blueprint-link.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-129-1.json, docs/reports/panels/MF-129.json, docs/reports/red-evidence/MF-129/, scripts/surfaces/_schema/media-contract.json, src/lib/media/contract.ts, src/lib/media/list.ts, src/lib/media/rule.ts, src/lib/supabase/report-media-signer.ts, src/app/api/admin/media/types.ts, src/app/api/admin/media/route.ts, src/app/api/admin/media/[asset_id]/route.ts, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_upload.descriptor.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_list.descriptor.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_delete.descriptor.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.descriptor.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media.descriptor.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media.content.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_delete.descriptor.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_delete.content.json, scripts/surfaces/_schema/census/admin-new.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/reports/witness/_catalog.json, src/tests/fixtures/surfaces/admin_media_upload/, src/tests/fixtures/surfaces/admin_media/, src/tests/fixtures/surfaces/admin_media_delete/, src/tests/media-contract.logic.test.ts, src/tests/admin-media.infra.test.ts, src/tests/admin-media.security.test.ts, src/tests/db/media-assets.db.test.ts, src/tests/consumer-parcel-lookup.infra.test.ts, scripts/surfaces/_schema/report-images.json, src/lib/surfaces/report-images/select.ts, src/tests/surfaces/report-image-select.logic.test.ts, src/lib/report-projection/pictures.ts, src/lib/report-projection/project.ts, src/lib/report-projection/read-stored.ts, src/lib/surfaces/report/core.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/report-record.ts, src/lib/parcels/lookup-flow.ts, src/app/api/parcels/lookup/types.ts, src/components/report/ReportPage.tsx, src/components/report/ReportView.tsx, src/components/report/ReportPageToggles.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/constants/reportPage.ts, mobile/src/lib/schemas.ts, scripts/surfaces/_schema/bindings.json, scripts/surfaces/_schema/report-page.json, docs/reference/maxbld-report-v2-schema.md, scripts/steps/_schema/src-sql-ledger.json, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/00-architecture/114_rls_policy_catalog.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/00-architecture/00_system_map.md, src/tests/fixtures/report-page/props/page_all_null.mobile.json, src/tests/fixtures/report-page/props/page_no_ad.mobile.json, src/tests/fixtures/report-page/props/page_not_evaluated.mobile.json, src/tests/fixtures/report-page/props/page_option_hidden.mobile.json, src/tests/fixtures/report-page/props/page_v21.mobile.json, src/tests/report-pictures.logic.test.ts, src/tests/supabase-report-media-signer.security.test.ts, src/tests/parcels-lookup-page.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/surface-conformance.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/surfaceRenderer.smoke.test.tsx
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A main picture is chosen by its role, its option and roof form, then corner lot, then fitted storeys, in its frame (RR-0877, RR-0915); a concept carries corner, storeys and an optional lot-size band; style is variation inside a concept set, not a selector.
- [ ] #2 In the admin library a blueprint can be loaded and linked to a concept at place 1 to 5; a sixth place and a link to a non-concept are refused with a message; deleting a concept deletes its blueprints.
- [ ] #3 A set that names storeys is shown only to a lot with those storeys: a lot whose fitted storeys are 3 never gets a set naming 2. A scenario default (a main set naming none of corner, storeys, frame) is the fallback when no set matches, as MF-38 ruled on 2026-11-09. With neither loaded the box stays empty. Corner lots show corner pictures.
- [ ] #4 The phone app and the web page draw the same chosen picture in a 204 px box and in the summary tile of Options 1 to 4; with no picture both draw the MF-38 empty state. Proved on the report-page and reportPage fixtures with one picture row planted, and on a lookup-flow test with MAXBLD_WEB_LIVE stubbed true, with and without picture_facts. No served lot shows a picture until the switch is on and the operator has uploaded.
- [ ] #5 A picture failure never fails the report: a choose, read or sign failure is logged and the box stays empty, and a file that fails to load is removed (F7, F7b).
- [ ] #6 Today's request shape (a report_image post naming none of role, corner, storeys, frame) still inserts and reads as role main. The page table changes only by closing A4 and B4 and re-tagging GAL, BP and VIEW-S. The response fixtures and the page response goldens are byte-identical. The five props goldens change only in the option picture box class (h-[240px] to the 204 px class on every option node) and the summary tile of Options 1 to 4.
- [ ] #7 The gap table shows A4 and B4 closed, GAL and BP on task-525, and VIEW-S as "NO TASK (side-elevation drawing part kind unruled; task-497 card :62; Spec 126:75)".
- [ ] #8 The executable McFront proof canaries a to f pass (mcfront-proof.infra.test.ts; fe.15).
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
PLAN-485-v6. Planner, read-only, 2026-12-07.
- Read at board head 918929017 ("docs(137_mcqueue): board edits 2026-12-07 22:15"). It differs from 6a7d848e8 by the task-521 card and review documents only.
- Task-502 strings were read at bbe714fff, its closed head, not yet folded (it differs from dd3178217 by the task-502 card and REPORT.md only). This fold read board head 4e8323a54, which differs from c634b0ee4 by cards and review documents only. Re-read at launch.
- v4 re-read every cite it kept or added at 6a7d848e8. Since c634b0ee4, the board had changed only the task-485 and task-525 cards and review documents under docs/reports/reviews/.
- The plan grounder's ruling (docs/reports/reviews/task-485/GROUNDER-PLAN.md) holds 98 confirmed, 1 conflict and 22 rejected. v4 folded its F1 to F20 and the conflict's ruling (a). v5 applied its objection rulings E1 to E16. v6 applies E17 to E20.
- Superseded fold text (the grounder's SUPERSEDES list; the placed file is not edited):
  - F10: the own-setting clause and the "description updated" clause are replaced by E1 and E3. The expires_at, empty-box, silent-refetch and Spec 99 note clauses stand.
  - F13: the Files addition scripts/seeds/logic_variables.json is dropped (E2). ReportPageToggles.tsx is added (E15).
  - F9: the null-fact sentence is replaced by E5, and the deadline value by E4.
  - F4: the clause "If the sheet does not share the markup, A4 stays owed" is replaced by E8.
  - F7b: the leaf's home is set by E15.
  - F7: one test is added (E11).
  - E17 to E20 supersede no sentence of the placed fold text. E17 corrects a cite in the E5 ruling. E18 to E20 add to F13 and F10.
- Running lanes and the cards planned ahead: mcreport522 (task-522), mcphone523 (task-523), task-188 (RUNNING), and the planned task-521, task-519 and task-520. Task-502 is closed and not folded. A file any of them changes is cited by a quoted string, never by a line. The only exceptions are the board-head select test lines the grounder named (E9). Those files are:
  - report-page.json, ReportPage.tsx, ReportBinding.tsx, mobile/src/constants/reportPage.ts, SurfaceRenderer.tsx, core.ts, project.ts, read-stored.ts, mobile/src/lib/schemas.ts, report-schema.mjs, maxbld-report-v2-schema.md, src-sql-ledger.json, the report-page fixtures and the props goldens;
  - report-page.logic.test.ts, report-page.ui.test.tsx, report-schema.logic.test.ts, surface-conformance.logic.test.ts, reportScreens.golden.test.ts, reportPage.behaviour.test.tsx;
  - bindings.json, census/contracts.json, mobile/tailwind.config.js and the two 127-surface outputs (task-523);
  - Spec 126 and Spec 136;
  - from task-502: select.ts, report-images.json, report-image-select.logic.test.ts, media-assets.db.test.ts, scripts/seeds/logic_variables.json and its generated outputs, and migration 341.
- Nothing was run and no database was read.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

### Known traps
1: applies, C1 and C3. Each count pin moves exactly once:
   - C1: the media-assets db arm count `afterAll(() => { expect(arms).toBe(` (task-502 fold) goes up by one for arm (h), from the value read at launch. In the same commit, arm "(g) the upload route's INSERT column list" is re-pinned to the new column list.
   - C1: media-contract.logic `expect(Object.keys(props(CONTRACT.request_schema)).sort()).toEqual(` and `expect(CONTRACT.request_schema.required).toEqual(` move to the final property set, and the scenario-key test is retitled.
   - C3: report-page.logic TG4 (`const PINNED = {` and the owed total `expect((table().owed as Json[]).length).toBe(`) moves once, and the options key leaves the map.
   - C3: surface-conformance `.toEqual(['Svg', 'SvgPolygon', 'SvgLine', 'SvgXml'])` and reportScreens.golden `expect(bindings.mapping.mobile.REPORT).toEqual([` each gain 'Image' (pending Q1). bindings.json follows in C4.
   - C4: report-schema.logic E-GAP (the "gaps, … with a task, … NO TASK" sentence and `expect(rows).toHaveLength(`) moves once, from the regenerated table.
   - No count is written into this plan, apart from the field_whitelist count 101 the grounder fixed (E14). Each count is read by grep at the launch head (section 5).
2: applies, sections 2, 3 and 5. Generated outputs and their generators, each regenerated in the last commit of its part and never merged by hand:
   - docs/reference/maxbld-report-v2-schema.md: `node scripts/analysis/report-schema.mjs --write` (holds the gap table; report-page.json is the only input this card changes).
   - docs/specs/00-architecture/00_system_map.md: `npm run system-map`.
   - scripts/steps/_schema/src-sql-ledger.json: `node scripts/analysis/src-sql-ledger.mjs --write`.
   - docs/reports/generated/127-surface-registry.md and 127-surface-review-queue.md: `node scripts/violations/generate-surface-registry.mjs`, which writes both. The census data_story text is rendered in the registry, for example "It reads media_assets through the admin list contract".
   - Hand-kept: the census files (admin-new.json, and contracts.json mirrored byte for byte from the F08 and F02 contract descriptors), the admin goldens, the props goldens (scratch run, trap 9) and the witness catalog entry (trap 9).
3: applies, section 5. Commit messages name the queue row MF-129 and the rulings in words. No M-n, LC-n, R-XX, INV-n or BOOT-1 token appears.
4: applies, header. Every cite was re-read at the head stated. A file that the running lanes, the planned cards ahead (task-521, task-519, task-520), task-188 or the unfolded task-502 change is cited by a quoted string, except the lines the grounder named. Every pin is re-grepped at launch (section 5).
5: not applicable, no page-table value key or response key is added or removed. The pictures are injected beside the tree (core.ts PageView "images?: Record<string, ViewImage>", "injected, never in the tree"; PAGE_RESPONSE_KEYS is unchanged), so no response fixture, page response golden or landing fill moves. The five props goldens are render output and change only as acceptance #6 says.
6: not applicable, no new file falls under the chk3 globs (docs/reports/policy/policy-config.json:3-8). The new modules are src/lib/media/rule.ts, src/lib/supabase/report-media-signer.ts and src/lib/report-projection/pictures.ts, plus tests. expo-image's Image enters COMPONENTS inside the existing SurfaceRenderer.tsx. The files touched under src/components/report, mobile/src/components and mobile/src/constants/report* already exist.
7: applies, sections 4 and 5. Pins found by grep. Each moves once and is read at the launch head after tasks 522, 520, 519, 521, 188 and 502 fold:
   - media-contract.logic.test.ts:126 and :127: to the final property set (C1).
   - media-contract.logic.test.ts:131 "scenario_key enum equals the row-presentation keys, both ways": retitled "equals the report-page option keys, both ways" and re-pinned (C1).
   - media-contract.logic.test.ts:143: today's shape, which stays valid (C1).
   - admin-media.infra.test.ts:202, :211 and :239: today's shape stays valid (C1).
   - The db arm count and arm (g) (task-502 fold; trap 1).
   - report-image-select.logic: every call goes through `pick` ("const pick = (sets: ImageSet[], facts: Json = FACTS, edges: Json = EDGES)", task-502 fold). Frame is optional, so the calls are kept. The two edges assertions `{ narrow_max: 15, wide_min: 9 }), 'edges'` and `{ narrow_max: '9', wide_min: 15 }), 'edges'` are re-pointed at a set that names frontage_band (F6).
   - report-page.logic TG4: the `const PINNED = {` by-section map and the owed total (C3).
   - report-page.logic, the MF-38 B4 test (`x.brief === 'B4'`, `'B4 owed'`): rewritten in C3 to read B4 from frames. The frames entry's why keeps MF-44, MF-22 and caption_default.
   - report-page.logic P1: 'every brief v4 element id is placed, a frame, or listed owed; nothing else' stays green.
   - report-schema.logic E-GAP: the count sentence and the row count, re-pinned once from the regenerated table (C4).
   - surface-conformance.logic C-8m (`B.mapping.mobile.REPORT as string[]`): gains 'Image' once in C3, with a dated comment (pending Q1). In the same file, a new expo-image importer test in the SvgXml form (E11).
   - mobile/__tests__/surfaceRenderer.smoke.test.tsx: a new case renders an Image node through COMPONENTS (the task-492 SR1 form) (C3).
   - reportScreens.golden `expect(bindings.mapping.mobile.REPORT).toEqual([`: gains 'Image' once in C3.
   - report-page.ui.test.tsx: "MF-38 empty state, no signed URL yet: no figure, no caption, no \"Illustration\" chip" stays green. Its IMAGE fixture stays valid as it is, because expires_at is optional.
   - The props goldens, which change in the box class and the summary tile.
   - The admin goldens.
   - The src-sql-ledger rows and their catalog check (media_assets lacks role and concept_asset_id in _catalog.json at the head).
   - consumer-parcel-lookup.infra.test.ts:153, the field_whitelist parity: the "pick-by-name of 95 field(s)" text becomes 101, in the F02 descriptor and its census twin.
   - Unchanged, because the new LotOutcome field is optional: report-record.infra.test.ts and parcel-lookup-gate.infra.test.ts.
   - Kept green with no edit: render-smoke.logic, contract-binding.logic, binding-standard.logic, admin-media.golden, report-image-select.regression and report-image-lot-band.property. Also the ViewImage users that build images without expires_at: StaticBinding.tsx (landing), web-landing.ui.test.tsx, report-view.ui.test.tsx and the MF-38 admin-preview card.
8: applies, section 3. Where each value comes from, and when it holds one:
   - corner: parcels.is_corner_lot (read-stored.ts PARCEL_SQL, "is_corner_lot"; NOT NULL DEFAULT false, migrations/174_parcels_centreline_columns.sql:18).
   - storeys: o1 is storeys_fit_pitched and o2 is storeys_fit. Options 3 and 4 get no fitted-storeys picture until task-132 stores their roof pairing (RR-0746 item 2; increment5-fitted-family.logic.test.ts:290); only a scenario default can show there.
   - lot size and frontage: parcels columns.
   - pictures: media_assets main rows. Migration 341 has run on dev (RR-0920 (c)), so rows exist only after the operator's upload.
   - URL lifetime: the customer link lifetime is the existing admin setting media_signed_url_ttl_seconds (read through readMediaLimits, bounds 60 to 3600, default 600 s). Its own setting is owed to a database card; the orchestrator records that line.
   - storage timeout: media_storage_timeout_ms through readMediaLimits.
   - expires_at: set only by the picture read in pictures.ts.
   - These hold values only when a page is served. readOrComputeLot returns NOTHING while MAXBLD_WEB_LIVE is false (report-record.ts:146; maxbld-web.ts:22).
9: applies, sections 2 and 4. Named writers:
   - The admin goldens are rewritten by hand by the lane in C2, the MF-37 form. No capture runs.
   - The props goldens are rewritten in C4 by the lane's scratch run of reportProps(view), the task-518 form (commit 09eef454e), rerun on the folded base.
   - The witness catalog's media_assets gains role and concept_asset_id by hand, in sorted form, in C2. This is the MF-19 form (commit 9a98e8b26); the DB job's recapture replaces it later.
   - census/contracts.json is mirrored by hand from each F08 and F02 contract descriptor edit, in the same commit, rebased on the task-523 fold.
10: applies, Description. The Files line is written once, in the Description.
11: applies, section 5. The red evidence and the panel record are each written once, last. The prereg round is claimed once.
12: applies, section 6.
13: applies, sections 2 and 6. Words and where they come from:
   - The empty state is MF-38's "the ruled empty state (no figure, no caption)" (queue :296).
   - When a picture is drawn, the caption stays caption_default, "Illustrative — not this lot" (queue :296).
   - The empty tile has no words.
   - The VIEW-S tag uses the "NO TASK (reason)" form that TAG_RE allows (F1).
   - The refusal sentences, the delete confirm sentence and the frame help are the F12 wording.
14: applies, section 7. Every task-502 F10 hand-off (task-502 card §9) is built here or listed in section 7. The card's 2026-12-04 note items are in section 7. The plan grounder's F1 to F20 are folded and E1 to E20 applied.

### 0. Rulings and readings
- **RR-0874** (MORNING-DECISIONS.md:4613): "The three images are the main image (generated from the picture tuner - creating now), 3D concepts - which will be professional photos and then the blueprints which may go with some of these 3D concepts. May have more than one blueprint with a #D concept photo or none. Maximum five"
- **RR-0877** (:4619): "Corner lot would come first. … If a corner lot report is selected the main image corner lot main images will be used with th right stories. With the 3D concept - images it would be corner lot, X stories, this size and then styling (here we want to vary - to give the user different options)"
- **RR-0628** (:3218): "the main images should reflect the typ of lot but also the size of the main building for the fitted structure - 2 stories vs 3 stories etc."
- **RR-0915** (:4722): "Option 3 houseplex looks the same as the Houseplex six units - we made them look idfferent in the past and before the setting are used this needs to be corrected. ALos I didnt create animation versions because we dont need these for the report - just phone and desktop."
- **RR-0652 (b)** (:3336): "we also need a place to load these … (these are the concepts and then some of them may have linked blueprints."
- **RR-0658** (:3360): "task-485 is less a priority for 1D".
- **RR-0903** (:4698): "We want test a working report within the next few days?"
- **RR-0477** (:2498, the ruled line): "anything with a database step or its own operator question stays on its own card."
- **RR-0688 item 3** (:3546-3549): a larger card is fine, but its review range stays inside the default size.
- **RR-0716**: the 200,000 ceiling for one card (Spec 137:209, "ceiling 200000").
- **Spec 137:209**: "a larger piece is its own card … a new card replaces part of a running card or is asked for (RR-0694)". The cut was put to the operator and he ruled it.
- **RR-0920 (d)** (:4752-4754), operator, verbatim: "yes picture card concept carousel and see blueprint can move to a new card - ensure it runs right after and is labeled with the right lane and priority". The new card is task-525: LANE-REPORT, priority high, depends on task-485 (orchestrator log on RR-0920 (d), :4757). VIEW-S does not move.
- **RR-0920 (c)** (:4754): "the dev run of the pictures migration (job MF124-341, task-502) has his go-ahead". The run is logged at :4759.
- **Plan grounder rulings** (docs/reports/reviews/task-485/GROUNDER-PLAN.md, hand-back rulings (a) to (j), objection rulings E1 to E20):
  - (a) The scenario default picture is kept. The select.ts header reads "operator 2026-11-09 'targeted scenario images'", with step-wise fallback to the scenario default (task-502 fold). Acceptance #3 is reworded (F6). Only a post naming none of corner, storeys, frame writes a ruleless main row (F5).
  - (b) Customer signing is PENDING Q2 (Spec 114: "is a ruling owed by MF-38 (batch item 4)", 114_rls_policy_catalog.md:385).
  - (c) The customer link lifetime is the existing admin setting media_signed_url_ttl_seconds (read through readMediaLimits, bounds 60 to 3600, default 600 s). Its own setting is owed to a database card; the orchestrator records that line. expires_at stays (F10, E1).
  - (d) Options 3 and 4 get no fitted-storeys picture until task-132 stores their roof pairing (RR-0746 item 2; increment5-fitted-family.logic.test.ts:290); only a scenario default can show there (F9, E7).
  - (e) Image in the closed phone table is PENDING Q1.
  - (f) and (g) The departures from draft v3, the phone shade and the web error state are ruled (F16, F7, F7b, E15).
  - (h) The admin form is one flat MF-42 form (F12), with the limits of F20.
  - (i) The tag form is "NO TASK (reason)" (F1).
  - (j) The landing order is section 5 (F15).

Readings, mine and not rulings:
- **(a) Style.** "Styling" is the variation inside a chosen concept set, not a selector. This is the orchestrator's reading at :4619. RR-0654 item 5 had listed style as a dimension. No style field is stored (task-502 card, Not in scope: "A frame column, a side picture, and a stored style field.").
- **(b) Frame.** Phone and desktop are two framings of one main set, stored as a rule key. No migration is needed, and task-502 left out a frame column (same task-502 line).
- **(c) Load place.** "A place to load them" covers all three kinds (RR-0652 (b), RR-0874).
- **(d) Phone Image. PENDING Q1.** MF-38's row (MCFRONTEND-QUEUE.md:294) records O-1 b, "every target, pdf included, shows the same one image" (operator words "0-1 b"). It rules one image on every target, not a phone component kind. Spec 126 §4 item 4 makes a new component kind an operator ruling before it is built. The phone Image, its COMPONENTS entry and its bindings.json entry are built as the recommended default, pending Q1. A no removes the phone Image, its binding, its pins and its tests, and the phone box stays empty. The web is unaffected.

Dated notes the orchestrator writes on the board when posting this plan (they are not lane edits):
- On the task-485 card: the Description and acceptance #1 change to the stored dimensions in RR-0877's order plus the role, with style as variation (reading (a)). The gallery and See blueprint have moved to task-525 (RR-0920 (d)). The card's Acceptance Criteria list is replaced by the Acceptance list below, #1 to #8.
- In MCFRONTEND-QUEUE.md: the MF-83 line :720, "the gallery in task-485", gets a dated note naming task-525. The MF-44 row gets a line saying that pictures in the pdf and the admin preview are owed (F16).
- On the task-502 card, the line "Element ids delivered: none on the page. This card supplies data for B4, GAL and BP; task-485 delivers them.": GAL and BP name task-525. This note is written after task-502 folds.
- On a database card: a line owed for the customer link lifetime as its own logic_variables setting (E1; RR-0477; Spec 137:209).

### 1. Findings (board at 918929017, unless marked)
- **The gap rows tagged task-485.** There are 18, all in the report-page.json `owed` list. They are named by brief and section, because running lanes change the file:
  - A4, section summary: "Tile pictures: the small picture on each option tile of the summary; no tile picture is stored or served yet (hand-walked against draft v3)";
  - B4, section options, tagged "task-485, task-502";
  - GAL on o1, o2, o3, o4, o5 and o8;
  - BP on o1, o2, o3, o4 and o8;
  - VIEW-S on o1 to o5 ("Side picture: the fixed From the side image per scenario; …").
  - Disposition: A4 and B4 are closed here. GAL and BP are re-tagged task-525. VIEW-S becomes NO TASK, with the wording above.
- **The tag form.** report-schema.mjs and report-page.logic.test.ts both test tags with `const TAG_RE = /^(task-\d+(, task-\d+)*|NO TASK)( \(.+\))?$/;`. gapTable throws "a malformed task" on any other tag. So NO TASK can be followed only by a parenthesised reason (F1).
- **P1.** The `placedIds` helper in report-page.logic.test.ts ("The sorted set of element ids a table places: its parts, its sections, its frames and its owed entries (P1).") needs every brief id placed. So B4 moves into the report-page.json `"frames"` list, beside A0 and B0 ("option frame (component)"). A4 is still placed by the summary section's parts (`"role": "item.label", "brief": "A4"`).
- **The page.**
  - Inside the `data-picture` box, ReportPage draws `{image ? <Picture im={image} fill /> : null}` with the reused Picture (ReportView.tsx:48-54). Over the picture lies the shade `bg-[linear-gradient(0deg,transparent_50%,var(--color-report-shade)_100%)]`.
  - The option is drawn with `image={s.scenario !== undefined ? images?.[s.scenario] : undefined}`. A summary item carries only the option id (`const ids = [...new Set(s.parts.flatMap((p) => (p.option ? [p.option] : [])))];`).
  - Nothing sets `images` yet. core.ts says "so pageViewOf sets none yet: the ruled empty state."
  - The box class is `h-60`, 240 px, and the phone constant is "picture: 'relative h-[240px] overflow-hidden rounded-[14px] bg-report-sky'". Draft v3 is 204 px on the phone (pub-v3/B-current.html:87) and 320 px only in its wide layout (:261). The tuner's phone frame is 342:204.
  - The reused Picture reserves a caption row under the image (ReportView.tsx:52, "self-end px-4 py-1 text-xs text-report-soft").
  - ReportView.tsx:43-44 says the Picture is the same on every target, "pdf included: no script island in a print row". The only client module in src/components/report is ReportPageToggles.tsx.
  - The summary case ("MF-83 (FE-41): options at a glance") has no thumbnail. Draft v3 has a 76 px column with tiles 54 px high (B-current.html:281-297).
  - Task-521 leaves option thumbnails in its box and sheet to this card ("Option thumbnails in the box or sheet (A4, task-485).", task-521 card).
- **The phone app.**
  - Its picture View (key `${id}-picture`) has no image. It holds `P.text('picture.caption', …)`, but no page part carries picture.caption, so no caption is drawn today (ReportBinding.tsx).
  - COMPONENTS has no Image ("export const COMPONENTS = { SafeAreaView, ScrollView, …, SvgXml };" in SurfaceRenderer.tsx).
  - expo-image is installed (mobile/package.json:37), and Spec 90 requires it ("You MUST use `expo-image`", 90_mobile_engineering_protocol.md:106).
  - bindings.json mapping.mobile.REPORT has no Image, and two tests pin that list exactly (trap 7).
  - The report-shade colour exists ("'report-shade': '#ffffffb8'", mobile/tailwind.config.js).
  - The phone view schema is a plain `export const ReportPageViewSchema = z.object({` (mobile/src/lib/schemas.ts), which strips an unknown images key.
  - The page is kept 24 h (mobile/app/_layout.tsx:500, maxAge). A cached page shows at once, with a silent refetch (useParcelLookup.ts:122). The stale time is 60 s (lookup_stale_ms 60000).
- **The page path.**
  - mobilePageView is called at lookup-flow.ts:162.
  - LotOutcome is defined at report-record.ts:88, and NOTHING is returned at :146.
  - `projectStoredPage` (project.ts) serves the stored record through read-stored.ts (readStoredRecord, readStoredPage) and the compute (src/lib/parcels/report-compute.ts:131).
  - `StoredPage` is declared in read-stored.ts ("export interface StoredPage {"), not in project.ts. The compute returns ComputedLot (report-compute.ts:86).
  - The server lookup schema is strict (lookup types.ts:184-190).
  - The lookup response is a pick-by-name of the names in the F02 descriptor's inputs.field_whitelist. Its census twin says "The response is an explicit pick-by-name of 95 field(s)" (census/contracts.json), and consumer-parcel-lookup.infra.test.ts:153 checks that count against the list.
  - The picture read runs before the meter (lookup route.ts:132, openReport).
- **The admin today.**
  - The kinds are at media-contract.json:13-24, contract.ts:15 and types.ts:10.
  - The scenario enum holds two keys, detached_house/flat_or_shallow_roof and detached_house/pitched (media-contract.json:44-50). Its $comment at :2 ties the enum to row-presentation, and the test at media-contract.logic.test.ts:131 says "equals the row-presentation keys, both ways".
  - The duplicate check uses `rule IS NULL` (route.ts:136-141).
  - The INSERT has nine columns (:156).
  - Refusals are err() sentences, for example "That position is already taken for this scenario" (route.ts:141, :195).
  - Delete removes one row (`[asset_id]/route.ts`:80, :86) and logs a failed removal at stage media_delete_remove (:127). After 341, deleting a concept that has blueprints fails with 23503 (task-502 fold). One object_removed flag answers (types.ts:46).
  - The list does not select role, rule or link (list.ts:79).
  - The delete confirm shows only the row alt today (MediaPageClient.tsx:43).
  - The witness catalog lists media_assets as alt, asset_id, bytes, created_at, kind, mime, path, position, rule, scenario_key, uploaded_by. It has no role and no concept_asset_id, and task-502 does not change it.
  - The media limits are read by readMediaLimits, which fails closed on a missing row (contract.ts, LIMIT_KEYS). The upload cap is media_upload_max_bytes: 2,000,000 bytes, at most 3,000,000 (migration 301).
- **Signing today, and the rules for a new signer.**
  - Signing uses the admin session (storage.ts:51-76; signMany at :67 maps a failed path to null). The bucket policies are admin-only (migration 300:5-7).
  - Spec 126, MF-37 dated note: "user-facing signing is owed by MF-38 (item 4)". Spec 114:385 says the same.
  - Spec 113:66-69: a secret key must never be read "outside `src/lib/db/`, `src/lib/supabase/` server factory, or `scripts/`".
  - Spec 13 §4a:135 is the same control.
  - admin.ts:7-18 says it is "ONLY for the `.auth.admin.*` Admin API … needs its own justification and review". admin.ts:31 reads the project URL with a non-null assertion, which is pinned once (non-null-assertion-comment.logic.test.ts:89).
- **What arrives with the task-502 fold** (read at bbe714fff):
  - In select.ts, "export const selectImage = (sets: ImageSet[], facts: ImageFacts, edges: FrontageEdges, cfg: Json)" always requires frontage edges. No frontage key is seeded.
  - select.ts keeps the scenario default as a fallback ("if (key === '[]') fallback = s;"). It throws on a rule key that is not a selector ("if (!order.includes(k)) throw") and on two identical rules in one call ("two sets with identical rules").
  - report-images.json declares bands.lot_size ids "under_1000", "1000_2000", "2000_3000", "3000_4000", "4000_5000", "5000_plus" (IMG-1 b).
  - Migration 341 makes role NOT NULL DEFAULT 'main' and adds the unique index media_assets_blueprint_order on (concept_asset_id, position).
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
  - task-521 also lists SurfaceRenderer.tsx and ReportPageHost.tsx.
  - task-519, task-520 and task-522 list project.ts and read-stored.ts.
  - core.ts is also changed by task-519 (PAGE_RESPONSE_KEYS gains projects; its Files line), task-520, task-521 and task-522. This card changes only the ViewImage interface (one optional field) and the images comment, after those cards fold (the landing order of section 5: C1 starts after tasks 522, 520, 519, 521 and 188 and task-502 are folded). The lane re-reads core.ts at the launch head.
  - task-520 and task-522 list src-sql-ledger.json, and task-520 lists report-schema.mjs.
  - task-520, task-521 and task-522 list surface-conformance.logic.test.ts. All four list report-schema.logic.test.ts.
  - task-522 lists mobile/src/lib/schemas.ts.
  - Task-523 (RUNNING, lane mcphone523) changes bindings.json, census/contracts.json, mobile/tailwind.config.js and the two 127-surface outputs, which task-502 also changes. This card regenerates or rebases them after those folds.
  - The admin half of this card (part 1) shares only generated outputs and census/contracts.json with them.

### 2. The place to load (C1 red, C2 green)
- **media-contract.json**
  - `kinds.blueprint` = {requires [concept_asset_id, position], alt_required true}.
  - `roles`:
    - main: requires [scenario_key, position]; with a set named, also [corner, storeys, frame]; rule_keys [corner, storeys, frame].
    - concept: requires [scenario_key, position, corner, storeys]; rule_keys [corner, storeys, lot_size_band].
    - blueprint: position 1 to 5, the bound of 341's CHECK.
  - request_schema gains role (main | concept), corner, storeys (an integer, at least 1), frame, lot_size_band and concept_asset_id. It stays in the MF-42 subset with additionalProperties false, so a raw `rule` is refused.
  - The alt request property gets a pattern that refuses { and }.
  - **Today's shape stays valid (F5).** A report_image post naming none of role, corner, storeys, frame inserts as role main with rule NULL (the scenario default). Role defaults to main; migration 341 makes role NOT NULL DEFAULT main, so earlier rows read main. A post naming any of corner, storeys or frame must name all of that role's rule keys, else 400 with a message naming the missing ones. contract.ts enforces this per-role completeness (superRefine).
  - **The scenario enum (F11).** The enum widens to the four report-page option keys, o1 to o4: "detached_house/pitched", "detached_house/flat_or_shallow_roof", "detached_houseplex" and "house_with_secondary_suite". Both of today's keys, detached_house/pitched and detached_house/flat_or_shallow_roof, stay valid. The basis is design-for-launch-scope plus the tuner sets (v1 grounder Q3 ii). This moves MF-37's T2 join lock from row-presentation.json to the report-page option keys:
    - the $comment at :2 is reworded to "scenario_key enum = the report-page option keys";
    - the test at :131 is retitled "equals the report-page option keys, both ways" and re-pinned to match.
  - The six lot-size band ids are the ones in task-502's report-images.json (bands.lot_size, IMG-1 b): under_1000, 1000_2000, 2000_3000, 3000_4000, 4000_5000 and 5000_plus. They stand for under 1000, 1000-2000, 2000-3000, 3000-4000, 4000-5000 and 5000+ sq ft.
- **contract.ts and types.ts:** add 'blueprint'. contractFindings joins rule_keys to report-images.json.
- **src/lib/media/rule.ts (new):** a pure buildRule that builds the rule in rule_keys order from the request fields. It never takes client JSON for the rule.
- **route.ts:**
  - The route calls buildRule and keeps its inline SQL.
  - role = 'blueprint' exactly when kind = 'blueprint'.
  - The duplicate precheck runs only for report_image. It becomes `rule IS NOT DISTINCT FROM $3 AND role = $4`. Blueprints rely on migration 341's (concept_asset_id, position) unique index, whose 23505 maps to POSITION_TAKEN.
  - The INSERT names role, rule and concept_asset_id.
  - The refusal sentences are err() messages:
    - NOT_A_CONCEPT (409): "That picture is not a 3D concept, so a blueprint cannot be linked to it";
    - a blueprint's POSITION_TAKEN (409): "That place is already taken for this concept";
    - place 6 (400): "Place must be 1 to 5".
  - The audit row carries the new columns.
- **[asset_id]/route.ts:** a concept's blueprints are locked with FOR UPDATE and deleted first, with one media_delete audit row per blueprint. Then the concept is deleted. Storage objects are removed after commit. object_removed is false if any removal fails, and each failure is logged at stage media_delete_remove.
- **list.ts:** reads role, rule, concept_asset_id and the concept's alt. It returns the set as server-formatted words from admin content, and asset_id as a column.
- **Admin surfaces:**
  - The upload form stays one flat RJSF form from the request schema. All fields show. The server refuses the fields a role does not use, and the 400 message names them. The concept id is a typed uuid with its help text. No dependent select is built.
  - The frame help says desktop files are stored and are drawn only when a desktop layout exists.
  - admin_media_delete.content.json holds the confirm sentence in words: "This deletes the concept and its linked blueprints. It cannot be undone."
  - The F08 descriptors and content gain the new fields.
  - Each F08 contract descriptor edit is mirrored byte for byte in census/contracts.json in the same commit, rebased on the task-523 fold.
  - The census data_story entries (admin-new.json:5733, :6123) name the three kinds. The surface registry and review queue are regenerated.
- **Witness catalog:** "concept_asset_id" and "role" are added by hand to media_assets in docs/reports/witness/_catalog.json, in its sorted form, so the SQL ledger's catalog check passes. This is the MF-19 form (9a98e8b26: "added by hand in the catalog's sorted form so the SQL ledger can pass; the DB job's regeneration replaces it").
- **select.ts and report-images.json** (task-502 fold):
  - `frames` = {ids [phone, desktop], page "phone"};
  - `member_pitched_keys` = ["detached_house/pitched"];
  - selectImage takes an optional `frame`. It first drops main sets that name another frame, then removes frame from the remaining rules, before the role, selector, identical-rule and duplicate-position checks. A frame outside report-images.json frames.ids throws;
  - the edges are optional and checked only when a main set names frontage_band.

### 3. The picture read (C3 red, C4 green)
- **src/lib/report-projection/pictures.ts**
  - `pictureFactsOf(lot, rows)` is pure. Per option key it gives {corner, storeys, frontage_m, lot_size_m2}:
    - o1 storeys is storeys_fit_pitched, and o2 is storeys_fit.
    - o3 and o4 storeys are null until task-132 stores fitted_family.headline_pairing. Options 3 and 4 get no fitted-storeys picture until task-132 stores their roof pairing (RR-0746 item 2; increment5-fitted-family.logic.test.ts:290); only a scenario default can show there. Uploads are still accepted.
    - pictures.ts makes a non-finite fact null and passes null through. select.ts already accepts a null storeys or frontage: its throws "frontage_m: ... is not a finite number or null" and "storeys: ... is not a finite number or null" fire only for a non-null non-finite value. It matches a named key only on a non-null equal value (select.ts, in chooseSet, the match test: Object.keys(rule).every((k) => value[k] !== null && value[k] === rule[k]) (a null fact never matches a set that names it; the branch adds value[k] !== undefined), and the fallback: best ?? (fallback && fallback.images.length ? fallback : null)). So a null fact matches no set that names it, and only a scenario default can serve that lot. Frontage matters only when a set names frontage_band.
  - Corner is parcels.is_corner_lot. A lot with is_corner_lot false (a true interior, a through, an irregular or an uncomputed lot) is served the interior picture. No unknown-corner state exists.
  - `readOptionPictures(db, facts, signer)`:
    - one SQL: `SELECT asset_id, scenario_key, rule, position, alt, mime FROM media_assets WHERE kind = 'report_image' AND role = 'main' AND scenario_key = ANY($1) ORDER BY scenario_key, position`. It uses the partial index media_assets_report_order.
    - The rows are grouped by scenario_key, then by rule.
    - selectImage runs on frame = frames.page.
    - The chosen pictures are signed in one batch, with signed_url_ttl_seconds and storage_timeout_ms from readMediaLimits.
    - The whole read (query, choose and sign) runs under one deadline: media_storage_timeout_ms (default 15,000 ms, bound 60,000). On expiry the result is no images, logged. A lot the meter then refuses (lookup route.ts:132, after the read) may wait up to that long (accepted).
    - The result is a Record of ViewImage, carrying the declared field, the label and caption_default. ViewImage gains one optional field, expires_at (a string timestamp the server sets in pictures.ts). It is optional, so the other users of ViewImage keep working with no edit: StaticBinding.tsx (landing), web-landing.ui.test.tsx, report-view.ui.test.tsx and the MF-38 admin-preview card all build images without it. An image with no expires_at never expires. Only the picture read sets it.
  - **The customer link lifetime (E1).** The customer link lifetime is the existing admin setting media_signed_url_ttl_seconds (read through readMediaLimits, bounds 60 to 3600, default 600 s). Its own setting is owed to a database card; the orchestrator records that line. The description in the seed is left unchanged. The shared use is recorded in the dated Spec 126 note.
  - **What a person sees meanwhile.** Pictures show when the operator has uploaded and the live switch is on. A page held open more than about 10 minutes draws the empty box for that option until the silent refetch re-signs it on the phone, or until the page is reloaded on the web. Before any upload, or while MAXBLD_WEB_LIVE is false (src/lib/parcels/report-record.ts:146), nothing shows.
  - **Failures.** An ImageSelectError on one key is logged with logError, and that option gets no picture. A database, signing or deadline error is logged and gives {}. Logs carry stage, counts and asset ids only, never a URL. Pictures never fail the page (fe.54).
- **How the facts reach LotOutcome:**
  - project.ts: projectStoredPage also returns `picture_facts` (pictureFactsOf of its lot and rows).
  - read-stored.ts: StoredPage gains an optional `picture_facts`.
  - report-compute.ts: ComputedLot carries it.
  - report-record.ts: readOrComputeLot passes it on, from the stored page or the compute, as an optional field of LotOutcome.
- **lookup-flow.ts:** after mobilePageView, `page.images = await readOptionPictures(...)` when picture_facts is present.
- **The response shape.**
  - core.ts: the ViewImage interface gains the optional expires_at, and the images comment is updated (nothing else in core.ts changes).
  - lookup types.ts: ReportPageViewSchema gains an optional strict `images` record (src, alt, caption, expires_at).
  - The phone mobile/src/lib/schemas.ts ReportPageViewSchema gains an optional images record, plain, not strict.
  - images and its member names (images, asset_id, alt, caption, src and expires_at; field and label are present) are added to inputs.field_whitelist in the F02 lookup descriptor and its census twin. 95 becomes 101 in the F02 descriptor, its census twin and consumer-parcel-lookup.infra.test.ts.
- **Expiry.**
  - Each image the picture read returns carries expires_at.
  - Both clients compare the current time with expires_at and draw the empty box for an expired image. The silent refetch re-signs.
  - The arithmetic that sets expires_at stays in src/lib/report-projection/pictures.ts, because report-no-maths scans src/lib/surfaces/report-images and src/components/report.
  - A dated Spec 99 note names images[].src as a short-lived link to an illustration, with its expires_at and the rule that an expired image is not drawn (Spec 99:97).
- **The web (F7b).** In the Picture fill case, a failed load removes the figure and its caption. This is done by a small exported client leaf, PictureImg, in ReportPageToggles.tsx, used by Picture only in the fill case (the report page). The preview card and the print row keep the plain img with no script (ReportView.tsx:44). PictureImg is added to that module's exports in bindings.json. If the lane finds the exports list pinned in a way that blocks this, acceptance #5 reads "a choose, read or sign failure", and a failed browser load is not caught on the web.
- **The summary tile (F4).**
  - The tile is drawn only on summary rows whose option section carries a scenario key (Options 1 to 4). Rows for Options 5 to 8 are unchanged, as the card says, and draw no tile.
  - The tile is 76 by 54 with 10 px corners, named once as a constant per client.
  - Both renderers find the picture by the same lookup: the option id, then that option's section, its scenario, then images[scenario]. With no picture, the tile shows the box's empty background. No tree part and no server double keying is added.
  - The tile sits in the summary item markup. Task-521 shares that markup with its 1100 px side box, and its card names option thumbnails there as A4, task-485. So C3 and C4 read task-521's folded markup and draw the tile there too. The phone options sheet rows (the options member built in ReportBinding.tsx) draw the same 76 by 54 tile on Options 1 to 4; rows 5 to 8 draw none. The web side box shares the summary item markup and gets the tile with it.
- **Phone (PENDING Q1).**
  - SurfaceRenderer COMPONENTS and bindings.json mapping.mobile.REPORT gain `Image`. It is expo-image's Image (already in mobile/package.json; Spec 90 section 12), imported into the existing COMPONENTS table. No mobile module imports Image from react-native.
  - The phone draws the image's caption (caption_default) in the existing L.caption chip, from page.images. With no image, no caption is drawn.
  - The phone box gets a shade View with the existing report-shade colour, from the top down, between the Image and the label, title and tag, as the web box does.
  - onError removes the Image.
  - A dated Spec 126 note records the answer to Q1.
  - Pending Q1: a no removes the phone Image, its COMPONENTS and bindings.json entries, its pins and its tests, and the phone box stays empty. The web is unaffected.
- **src/lib/supabase/report-media-signer.ts (PENDING Q2)** (Spec 113:66-69; Spec 13 §4a:135):
  - It is its own narrowly scoped server factory. It reads the existing secret key variable and passes the client to the existing createMediaStorage seam.
  - It exports only `signReportPaths(paths, ttl, timeout)`.
  - It accepts only the exact path shape report_image/<uuid>.png, .jpg or .webp that pathFor writes. A path of another shape is skipped and logged by stage and count, and the rest are signed. blueprint/ is task-525's. The role = main restriction is in the SQL alone.
  - It reads the project URL without a non-null assertion and fails closed when it is unset. No entry is added to the non-null-assertion pin.
  - It never reads a table.
  - Only src/lib/report-projection/pictures.ts (and the lookup route chain) imports it. The secret key is never read in a NEXT_PUBLIC variable. No server-only package is added.
  - admin.ts is not touched.
  - Justification, as admin.ts:17-18 asks: the customer has no admin session, and the bucket stays private with admin-only policies. The alternative, a bucket read policy for signed-in users, is a migration and so its own card (RR-0477).
  - Dated notes, each at most 600 characters, go into Spec 114 §6 and Spec 126 §6.5.
  - Pending Q2: a no means readOptionPictures returns nothing for customers, and the signer file is not built.

### 4. Tests (red first)
- **C1 (red)**
  - media-contract.logic:
    - the blueprint kind and the roles block;
    - rule_keys ⊆ selector ids ∪ {frame};
    - the frame and band enums are joined to report-images.json;
    - the :131 test is retitled "equals the report-page option keys, both ways" and re-pinned to o1 to o4;
    - :126 and :127 move to the final property set;
    - :143 today's shape still parses;
    - a partial set is refused by the per-role completeness check;
    - an alt with { or } is refused.
  - admin-media.infra:
    - a today-shaped post inserts and reads main;
    - a role-less post inserts as main with rule NULL;
    - an upload with each existing key (detached_house/pitched, detached_house/flat_or_shallow_roof) still inserts and reads main;
    - a partial-set post gives 400 with a message naming the missing keys;
    - each role's insert, with the rule built by buildRule;
    - a main picture naming a set without storeys gives 400;
    - a blueprint at place 6 gives 400 "Place must be 1 to 5";
    - a link to a non-concept gives 409 NOT_A_CONCEPT with its sentence;
    - a taken blueprint place gives 409 POSITION_TAKEN "That place is already taken for this concept";
    - the duplicate check, both ways;
    - a concept delete removes its blueprints first, writes one audit row per blueprint, and reports object_removed false if any removal fails;
    - a forced non-23xxx INSERT failure and a forced cascade-delete failure, each giving 500 with a human message and no raw err.message;
    - the list shows the set in words, asset_id and the concept link;
    - :202, :211 and :239 keep today's shape valid.
  - admin-media.security:
    - 401 and 403 are unchanged;
    - a raw `rule` is refused;
    - a concept_asset_id that is not a uuid gives 400.
  - media-assets.db (on the test stack):
    - arm (g) is re-pinned to the new INSERT column list;
    - a new arm (h) inserts each role through the route, and a role-less post;
    - the arms count goes up by one (trap 1).
  - report-image-select.logic:
    - the frame filter, both ways;
    - a set with no frame serves both frames;
    - frame is removed from the remaining rules before the checks;
    - an unknown frame throws;
    - lazy frontage edges; the two edges assertions are re-pointed at a set that names frontage_band.
  - Plants, each red:
    - `AND role` removed from the duplicate check;
    - no blueprint-first delete;
    - a raw rule accepted;
    - frame not filtered.
- **C2 (green):** section 2.
  - The admin goldens are re-pinned by hand.
  - The witness catalog entry is added by hand.
  - census/contracts.json mirrors the F08 contract descriptors.
  - `src-sql-ledger.mjs --write` updates the rows for route.ts, the delete route and list.ts.
  - `generate-surface-registry.mjs` rewrites the registry and the review queue.
- **C3 (red)**
  - report-pictures.logic:
    - facts for o1 (storeys_fit_pitched) and o2 (storeys_fit). Options 3 and 4 get no fitted-storeys picture; only a scenario default can show there;
    - a non-finite fact becomes null and is passed through. A null fact matches no set that names it, and only a scenario default serves that lot;
    - a set naming 2 storeys is never served to a 3-storey lot;
    - a default is served when no set matches;
    - a corner lot gets the corner set, and an is_corner_lot false lot the interior set;
    - two options sharing one rule are each served (grouped by scenario_key, then rule);
    - phone frame only;
    - no match and no default gives no picture;
    - an error on one key, a database error, a signing error and the deadline are each isolated and logged;
    - logs carry no URL;
    - a null URL leaves that option empty;
    - the lifetime is signed_url_ttl_seconds from readMediaLimits, and expires_at follows it;
    - the SQL reads only kind report_image and role main.
  - supabase-report-media-signer.security:
    - only the exact report_image/<uuid>.png, .jpg or .webp shape is signed. An ad_creative or blueprint/ path is skipped and logged, and the rest are signed;
    - no `.from(` except `.storage.from(`;
    - the file sits under src/lib/supabase/;
    - it does not import admin.ts or the database client;
    - only pictures.ts (and the lookup route chain) imports it;
    - no NEXT_PUBLIC read of the secret key;
    - no non-null assertion.
  - parcels-lookup-page.logic:
    - with MAXBLD_WEB_LIVE stubbed true, images are present when picture_facts is, and absent without it;
    - a stray key inside an image is refused.
  - report-page.ui:
    - the box is h-[204px];
    - the 204 px picture carries the contract alt;
    - the summary tile of Options 1 to 4 shows the image, aria-hidden with alt "", or an empty tile; Options 5 to 8 draw no tile;
    - a 375 px case for the 204 px box and the 76 by 54 tile;
    - an image whose expires_at is in the past draws the empty box on web;
    - the error event removes the figure and its caption (PictureImg, F7b);
    - the MF-38 empty-state test stays green, and the IMAGE fixture stays valid as it is.
  - report-page.logic:
    - B4 is in frames, and the MF-38 B4 test reads it there;
    - A4 is no longer owed;
    - GAL and BP are tagged task-525;
    - VIEW-S carries "NO TASK (side-elevation drawing part kind unruled; task-497 card :62; Spec 126:75)";
    - the committed table passes TG1 and report-schema.mjs with this tag, and a planted tag in the "NO TASK: ..." form stays refused;
    - TG4 is re-pinned once;
    - P1 still holds.
  - mobile reportPage.behaviour:
    - the Image's accessibilityLabel is the alt;
    - the caption chip shows caption_default with an image, and with no image there is no caption;
    - the shade View lies between the Image and the label, title and tag;
    - no image, no Image;
    - an image whose expires_at is in the past draws the empty box on the phone;
    - onError removes the Image;
    - the summary tile on Options 1 to 4 only;
    - a sheet row for Options 1 to 4 carries the tile, and rows 5 to 8 do not;
    - the phone ReportPageViewSchema keeps images (parse test).
  - mobile surfaceRenderer.smoke: an Image node renders through COMPONENTS, and no mobile module imports Image from react-native.
  - surface-conformance.logic: every file under mobile/src and mobile/app that imports expo-image, sorted, equals ['mobile/src/components/surfaces/SurfaceRenderer.tsx'] (the SvgXml form).
  - mobile reportScreens.golden and surface-conformance.logic C-8m: the REPORT pins gain 'Image'.
  - Plants:
    - storeys ignored;
    - concept rows read as main;
    - an ad_creative path signed;
    - an expired image drawn.
- **C4 (green):** sections 3 and 6.
  - the report-page.json edits and `report-schema.mjs --write`, then the report-schema.logic E-GAP re-pin;
  - core.ts: ViewImage gains the optional expires_at;
  - bindings.json (Image on mapping.mobile.REPORT; PictureImg among the ReportPageToggles.tsx exports);
  - the props goldens, from the scratch run (files the run leaves unmoved are dropped from the Files line through the board). The scratch run covers the sheet if it appears there. C4 verifies src/tests/fixtures/report-page/*.json (non-props) byte-identical;
  - the F02 descriptor and its census twin (95 becomes 101);
  - the Spec 99, 114 and 126 notes and `npm run system-map`;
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
   - VIEW-S tagged "NO TASK (side-elevation drawing part kind unruled; task-497 card :62; Spec 126:75)".
6. Then the station, the output review and the close.

Landing order (F15):
- C1 starts only after tasks 522, 520, 519, 521 and 188 and task-502 are folded.
- Before C1 the lane re-greps every pin in trap 7 and re-reads core.ts.
- The 127 outputs, src-sql-ledger.json and maxbld-report-v2-schema.md are regenerated in the last commit of each part, never merged by hand.
- census/contracts.json is rebased on the task-523 fold.
- The props goldens are rerun on the folded base.

Gates:
- C1 to C4 also run mobile-typecheck and mobile-tests (.husky/pre-push-checks.sh:12-13). No phone build is claimed.
- C2 and C4 run the related-tests step (Spec 00_engineering_standards 10.2) for select.ts, contract.ts, project.ts and read-stored.ts.
- Launch gate: task-502 is folded.
- Migration 341 on dev has run (RR-0920 (c); job MF124-341). It gated his uploads and live serving only.

Board settings, already made: task-485 has ordinal 1014 and dependencies TASK-502, TASK-518 (BUILT), TASK-519, TASK-520, TASK-521, TASK-522 and TASK-188. Task-525 has ordinal 1015, depends on task-485, carries LANE-REPORT and priority high, and runs right after this card (RR-0920 (d)).

After the close (outside the card):
- The operator renders and uploads the phone files for Options 1, 2 and 4: interior and corner, 2 to 4 storeys. The desktop files are optional.
- Option 3's files wait for the RR-0915 correction.
- Upload files must be PNG, JPEG or WebP and at most 2,000,000 bytes (media_upload_max_bytes; the admin may raise it to 3,000,000). The operator exports WebP or JPEG if a tuner PNG is over the cap.
- After his first upload, the orchestrator looks at one real main row on the phone and in the summary tile.
- The orchestrator records a line on a database card: the customer link lifetime as its own logic_variables setting (E1; RR-0477).

### 6. Layout
- **Report at 375 px**
  - The picture box spans the option frame at 204 px high, with object-cover. The image area is the 204 px box less the reused Picture's caption row (about 24 px). With object-cover a 342:204 file loses about 10 px top and bottom at 375 px, and about 19 px top and bottom at the 430 px column. The caption stays a row with the ruled wording.
  - The heart, title and tag stay where they are.
  - Each summary row of Options 1 to 4 gets a 76 px column holding a 76 × 54 tile with 10 px corners, decorative. Rows 5 to 8 are unchanged.
  - With no picture, the tile shows the same empty background as the box.
- **Report at tablet (768 px and wider):** the same centred column of at most 430 px (A0). The box stays 204 px with the phone frame, and the summary is unchanged apart from the tile.
- **Phone app:** the same 204 px box from constants, with the Image filling it, the top shade and the caption chip, and the same summary tile (pending Q1).
- **Admin:** at 375 px the RJSF form stacks and the list scrolls sideways, as today. At tablet and desktop the existing desktop-first layout gains the new columns, asset_id included.
- **Named departures from draft v3** (each an existing page choice or card text; ruling (f)):
  - the dark v21 box with radius 14, not the mock's 18 (queue :296);
  - label and title over the picture with the top shade;
  - the caption stays a row under the picture in report-soft, worded "Illustrative — not this lot" (queue :296), not the mock's overlay chip "Not from a survey. Illustrative.";
  - one 430 px column, no 320 px box (the 72 by 52 side-box tiles arrive with task-521's shared item markup, F4);
  - the summary row stays a stacked card with a 76 px tile column added on Options 1 to 4;
  - Options 5 to 8 draw no tile (no scenario key).

### 7. Not built here
- **Task-525, the gallery card** (RR-0920 (d); it runs right after this card):
  - the carousel, the counter and the dock inset (RR-0632, RR-0633);
  - See blueprint and its page (RR-0621), and signing blueprint/ paths;
  - wiring selectConcepts.
- **The inner "Other roof form" pictures.** Their ROOF entries stay with task-132 and task-186, task-187.
- **The VIEW-S side drawing.** Its part kind is unruled. NO TASK; it is not on task-525.
- **The desktop layout and drawing the desktop frame.**
- **The RR-0915 correction.** A dependency.
- **The witness catalogue recapture.** RR-0477. The hand catalog entry in C2 is not a recapture.
- **Style as a stored field.**
- **Selectors for irregular, through and lot-shape lots** (dead task-125's text). Such lots are served the interior picture (section 3).
- **5b, 6b, r1 to r5, and Options 5 to 8.** No scenario keys.
- **Fitted-storeys pictures for Options 3 and 4.** Options 3 and 4 get no fitted-storeys picture until task-132 stores their roof pairing (RR-0746 item 2; increment5-fitted-family.logic.test.ts:290); only a scenario default can show there.
- **Suite and renovation storeys.**
- **Pictures in the pdf and the admin preview.** They are owed. O-1 b ("0-1 b") says every target, but no producer exists (MAXBLD_WEB_LIVE is false). The orchestrator records it as a line on the MF-44 row.
- **A dependent select or new widget in the admin form.** It would be a new binding needing a ruling (ruling (h)).
- **The customer link lifetime as its own setting.** It is owed to a database card (RR-0477); the orchestrator records that line (E1).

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
1. A main picture is chosen by its role, its option and roof form, then corner lot, then fitted storeys, in its frame (RR-0877, RR-0915); a concept carries corner, storeys and an optional lot-size band; style is variation inside a concept set, not a selector.
2. In the admin library a blueprint can be loaded and linked to a concept at place 1 to 5; a sixth place and a link to a non-concept are refused with a message; deleting a concept deletes its blueprints.
3. A set that names storeys is shown only to a lot with those storeys: a lot whose fitted storeys are 3 never gets a set naming 2. A scenario default (a main set naming none of corner, storeys, frame) is the fallback when no set matches, as MF-38 ruled on 2026-11-09. With neither loaded the box stays empty. Corner lots show corner pictures.
4. The phone app and the web page draw the same chosen picture in a 204 px box and in the summary tile of Options 1 to 4; with no picture both draw the MF-38 empty state. Proved on the report-page and reportPage fixtures with one picture row planted, and on a lookup-flow test with MAXBLD_WEB_LIVE stubbed true, with and without picture_facts. No served lot shows a picture until the switch is on and the operator has uploaded.
5. A picture failure never fails the report: a choose, read or sign failure is logged and the box stays empty, and a file that fails to load is removed (F7, F7b).
6. Today's request shape (a report_image post naming none of role, corner, storeys, frame) still inserts and reads as role main. The page table changes only by closing A4 and B4 and re-tagging GAL, BP and VIEW-S. The response fixtures and the page response goldens are byte-identical. The five props goldens change only in the option picture box class (h-[240px] to the 204 px class on every option node) and the summary tile of Options 1 to 4.
7. The gap table shows A4 and B4 closed, GAL and BP on task-525, and VIEW-S as "NO TASK (side-elevation drawing part kind unruled; task-497 card :62; Spec 126:75)".
8. The executable McFront proof canaries a to f pass (mcfront-proof.infra.test.ts; fe.15).
Questions: Q1 (PENDING; recommended yes; built meanwhile: the Image component, its COMPONENTS and bindings.json entries and its tests; a no: the phone Image and its pins drop and the phone box stays empty, the web still draws): "May the phone app draw the report pictures with the Expo image component (expo-image, already installed), added to the phone's closed component list the way SvgXml was added for the loading animation?" Q2 (PENDING; recommended yes; built meanwhile: the signer as in F8; a no: nothing is read or signed for customers and every picture box stays empty, until a bucket read policy exists on its own migration card (RR-0477)): "Spec 114 leaves it to you whether signed-in customers may be shown the report's main pictures through short-lived links that one narrow server-side key client signs for the private picture folder only; is that allowed?"

Plan review round 1: 99 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-485/GROUNDER-PLAN.md; triage docs/reports/reviews/task-485/TRIAGE-PLAN.md
plan-compliance-inc-1#1 HIGH folded The five props golde
plan-compliance-inc-1#2 HIGH folded Both renderers find
plan-compliance-inc-1#3 HIGH folded A post naming any of
plan-compliance-mobile-90#1 HIGH folded The five props golde
plan-compliance-mobile-90#2 HIGH folded It rules one image o
plan-compliance-mobile-90#3 MED folded It is expo-image's I
plan-compliance-mobile-90#4 MED folded Role defaults to mai
plan-compliance-mobile-98#1 HIGH folded The phone app's Imag
plan-compliance-mobile-98#2 HIGH folded a role-less post ins
plan-compliance-mobile-98#3 MED folded C1 to C4 also run mo
plan-compliance-mobile-98#5 MED folded the task-518 form (c
plan-compliance-mobile-99-p1#1 HIGH folded Pending Q1: a no rem
plan-compliance-mobile-99-p1#2 MED folded A dated Spec 99 note
plan-compliance-mobile-99-p1#3 MED folded rewritten in C4 by t
plan-compliance-mobile-99-p2#1 HIGH folded (d) Phone Image. PEN
plan-compliance-mobile-99-p2#3 MED folded No served lot shows
plan-compliance-ms-1#1 HIGH folded The phone Image, its
plan-compliance-ms-1#3 HIGH folded so no response fixtu
plan-compliance-plan-protocol#2 HIGH folded Spec 126 §4 item 4 m
plan-compliance-plan-protocol#4 MED folded Their ROOF entries s
plan-compliance-plan-protocol#5 MED folded The page table chang
plan-compliance-step-132#1 HIGH folded A no removes the pho
plan-compliance-step-132#2 MED folded Their ROOF entries s
plan-compliance-surface-136#1 HIGH folded (e) Image in the clo
plan-compliance-surface-136#3 HIGH folded a main picture namin
plan-engineering-eng-all#1 MED folded a pure buildRule tha
plan-engineering-eng-all#2 MED folded a forced non-23xxx I
plan-error-paths#2 MED folded The rows are grouped
plan-error-paths#4 MED folded The whole read (quer
plan-error-paths#8 MED folded Both clients compare
plan-ux#1 HIGH folded The tile is drawn on
plan-ux#2 MED folded The refusal sentence
plan-ux#3 MED folded This deletes the con
plan-ux#4 MED folded draws the empty box
integration#1 HIGH folded So NO TASK can be fo
integration#2 HIGH folded C3: report-page.logi
integration#3 MED folded rewritten in C3 to r
integration#4 HIGH folded report-schema.logic
integration#5 HIGH folded In the same file, a
integration#6 MED folded media-contract.logic
integration#7 HIGH folded Each F08 contract de
integration#8 HIGH folded 95 becomes 101 in th
integration#9 MED folded C1 starts only after
reality-check#1 HIGH folded (a) The scenario def
reality-check#2 HIGH folded o1 storeys is storey
reality-check#3 MED folded The image area is th
reality-check#4 MED folded The phone draws the
reality-check#5 MED folded The phone mobile/src
reality-check#6 MED folded Before any upload, o
reality-check#7 MED folded The response fixture
reality-check#8 MED folded The customer link li
reality-check#9 MED folded The upload form stay
reality-check#14 MED folded each an existing pag
regression#1 HIGH folded report-schema.mjs an
regression#2 HIGH folded a partial set is ref
regression#3 HIGH folded It first drops main
regression#4 MED folded mobile surfaceRender
regression#5 MED folded The frames entry's w
regression#6 MED folded The phone box gets a
regression#7 MED folded (b) Customer signing
regression#8 MED folded A lot the meter then
regression#9 MED folded PictureImg is added
regression#10 MED folded a default is served
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
- Dated note 2026-12-04 (owed from task-132; RR-0694, RR-0793, MORNING-DECISIONS.md:4164-4165; RR-0632 :3234-3235; RR-0633).
- The picture part of the inner "Other roof form" block on Options 3, 4 and 8, drawn in draft v3 at B-current.html:1237, :1298 and :1548.
- It is the other roof form's main picture with its carousel. Per RR-0632 and RR-0633 the inset thumbnail is removed on the compact pictures, and per RR-0632 the Option 3 picture shows no basement.
- The block's size and cost are owed on task-277.

DATED NOTE 2026-12-07 (board record by the orchestrator; plan fold F10 of task-502): the hand-offs task-502 leaves to this card are listed once, in section 9 of PLAN-502-v3 on the task-502 card ('Not built here: task-485 hand-offs'): the admin upload changes (route.ts, list.ts, the F08 descriptors, the admin tests and the census), catching ImageSelectError and drawing the empty state, and reading the role and blueprint rows that migration 341 adds. Blueprint rows are SQL-only until this card builds the place to load them. This card runs after task-502 (RR-0873, RR-0874).

DATED NOTE 2026-12-08 (board record by the orchestrator): PLAN-485-v2 posted. RR-0920 part (d). PLAN-485-v3 posted (v2 with the operator answer folded and task-525 named). So this card keeps the main image (and what PLAN-485-v2 names); the concept carousel, See blueprint and its sheet, and the From-the-side drawing move to a new card that runs directly after this one, in the same lane label and at the same priority. The title, the Description and acceptance #1 of this card are read with that cut (prior text kept). The plan is not reviewed yet: plan-prep review, seats and the grounder are next; the launch gate is task-502 folded.

DATED NOTE 2026-12-08 night (board record by the orchestrator): PLAN-485-v6 posted as the planner handed it back (read at board head 918929017; task-502 at bbe714fff), replacing v3. It folds F1 to F20 of the plan grounder's round 1 ruling (docs/reports/reviews/task-485/GROUNDER-PLAN.md, sha256 3b7e9a8d819a: 98 confirmed, 1 conflict, 22 rejected) and the grounder's rulings E1 to E20 on the planner's objections (RR-0359). Two questions are pending for the operator (Q1 the Expo image component in the phone's closed component list; Q2 short-lived signed picture links for signed-in customers, Spec 114); the recommended defaults are built meanwhile and a no removes them. The Acceptance Criteria list is replaced by the plan's list. Owed to a database card (grounder E1, RR-0477): the customer picture link lifetime as its own setting. A separate fold check of this text comes next, then the plan-prep post and the launch gate. Launch order: after tasks 502, 188, 522, 520, 519 and 521 fold.

Dated note 2026-12-08 (orchestrator; RR-0979, operator, verbatim: "task 485 ensure we are using the new main images. Also update the mock report with the new mainimage settings as well that we used the picture tuner for"; RR-0963, operator, verbatim: "the main images were the ones I submitted - please ensure these are used"; RR-0874; RR-0953; ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): this card uses the new main images, drawn at the main image settings the operator made with the picture tuner (saved results: ~/Buildo-scratch/artifacts/picture-tuner/results/). The plan refresh checks every main image against those saved results, row by row, and against the mock report candidate that carries them (lane report-draft-v4-c3, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/). No plan is called ready without that check.

Dated note 2026-12-08 (orchestrator; plan grounder Sonnet-Rule-PG97 F10; ids/README.md, the first mkdir claim holds; task-531 PLAN-531-v3 fold F8): MF-129 is claimed for task-97 (~/Buildo-scratch/ids/MF-129). This card is renumbered to MF-130 at its plan refresh: its Files line (prereg-MF-130-1.json, panels/MF-130.json, red-evidence/MF-130/) and its plan. It shares read-stored.ts, report-compute.ts, project.ts, src-sql-ledger.json, Spec 114, the schema md and the report-page fixtures with task-97 (lane mcengine97, running), and scripts/surfaces/_schema/census/contracts.json plus the two generated registry files with task-531 (lane mcphone531, running): it launches after their folds or re-reads every shared cite. The lane that folds second merges the board head, resolves hand files by hand in a merge commit, runs generate-surface-registry.mjs --emit-descriptors, then the plain run, then --check (Spec 137 7.4).

Dated note 2026-12-08 (orchestrator; RR-0985, operator, verbatim: "Mock change looks good accepted add - ensure this model is used for all the tuner card setting saved for the main images in the report"; RR-0982: "the main images match the best fit for sure"; RR-0979; ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): the accepted model for every main image of the report is the mock of lane report-draft-v4-c3 (candidates 4a and 4b, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/, REPORT-4.md): each main image, the eight options and the Option 7 renovation cards, is the picture tuner's own render of the operator's saved row for the set that fits the lot (lot kind, fitted storeys, frame), at the saved angle, zoom, move, storeys and neighbours, not a picture drawn by other code. The plan refresh applies this to every saved set under ~/Buildo-scratch/artifacts/picture-tuner/results/ (interior and corner; 2, 3 and 4 storeys; options and renovations; desktop and phone frames) and lists, set by set, which saved rows exist and which are missing. Known missing: the interior 4-storey desktop set for Options 1 to 8 (the operator re-pastes it, RR-0983). Open with the operator from the mock, to be read from the rulings file before the plan is called ready: the storey wording beside each picture (RR-0632), the phone-frame picture on phones, and Option 3 against Option 8.

Dated note 2026-12-08 (orchestrator; RR-0989, operator, verbatim: "Definetly, drop them from task 485 - it needs to match the most recent mock."; RR-0984; RR-0985; RR-0986; ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): the six "Named departures from draft v3" of plan section 6 and ruling (f) are dropped: this card matches the most recent mock. The most recent mock is candidate 5 of lane report-draft-v4-c3 (~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html, REPORT-5.md): 3-storey sample, the picture tuner's own renders, the phone-frame picture on phones and the desktop-frame picture on wide screens, storey wording that matches the picture. The plan refresh redraws each of the six as the mock draws it (the picture box and its corner radius, no dark box; the title above the picture; the caption as the mock's chip and wording; the side box and its tiles; the summary layout; tiles on Options 5 to 8 where the mock shows them) and names, for each, whether it is built here or on task-532 (the phone report shell), so each has one home. The earlier rulings that kept them (F16, F7, F7b, E15) are superseded by RR-0989 for these six; their text is kept.
<!-- SECTION:NOTES:END -->
