---
id: TASK-485
title: >-
  McReport card 2: the main pictures from the picture tuner, drawn as the most
  recent mock draws them, and the place to load all three kinds of picture
status: BUILT
assignee:
  - '@lane-mcreport485'
created_date: '2026-12-01T14:40:00Z'
updated_date: '2026-12-11T01:26:00Z'
labels:
  - McFrontend
  - R03
  - LANE-REPORT
milestone: m-3
dependencies:
  - TASK-502
references:
  - >-
    decision:RR-0646 RR-0652 RR-0653 RR-0654 RR-0655 RR-0656 RR-0657
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
  - docs/reports/reviews/task-485/GROUNDER-PLAN.md
  - docs/reports/reviews/task-485/TRIAGE-PLAN.md
  - docs/reports/reviews/task-485/seat-integration-1.md
  - docs/reports/reviews/task-485/seat-reality-check-1.md
  - docs/reports/reviews/task-485/seat-regression-1.md
  - >-
    ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html
  - ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/REPORT-5.md
  - ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/REPORT-4.md
  - >-
    decision:RR-0979 RR-0980 RR-0981 RR-0982 RR-0983 RR-0984 RR-0985 RR-0986
    RR-0988 RR-0989 RR-0922 RR-0923 RR-1044 RR-1045 RR-1047 RR-1048 RR-1049
    RR-1065 RR-1066 RR-1067 RR-1069 RR-1070 RR-1071
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
  - docs/reports/reviews/task-485/seat-integration-2.md
  - docs/reports/reviews/task-485/seat-reality-check-2.md
  - docs/reports/reviews/task-485/seat-regression-2.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:step-132 docs/specs/01-pipeline/132_step_standard_handbook.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-10/mcreport485/REPORT.md
  - docs/reports/lanes/2026-12-10/mcreport485/TRIAGE.md
  - docs/reports/lanes/2026-12-10/mcreport485/GROUNDER.md
priority: high
type: build
ordinal: 1014
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
type: build

This card puts the main pictures on the report page, on the web and in the phone app. Every picture is the picture tuner's own drawing of a row the operator saved, so the pictures look exactly as he tuned them (RR-0985, RR-0979). The page around the pictures is drawn as the most recent approved mock draws it, draft v4 candidate 5 (RR-0989; RR-1070: the approved report mock for every card). The card also builds the place in the admin to load all three kinds of picture: main pictures, 3D concepts and blueprints (RR-0874).

What a person sees:
- **Admin media library (the place to load them).** The operator loads one of the three kinds of picture:
  - **A main picture.** He chooses its picture place: the option (1 to 8), with its house type and roof form where the option has more than one (RR-0991). Then he chooses corner or interior lot, storeys, and phone or desktop framing. If he names none of these, the picture is the place's default.
  - **A 3D concept.** He chooses the picture place, corner or interior lot, storeys, and optionally one of the six lot-size bands.
  - **A blueprint.** He chooses the concept it belongs to and its place, 1 to 5.
  - The list shows each picture's place, its kind (Main picture, 3D concept or Blueprint) and its set in words, for example "Corner lot · 3 storeys · Phone", and the picture id.
  - Deleting a concept deletes its blueprints too, and the confirm step says so.
- **Report** (the phone app; the web report once it goes live):
  - Each option shows the main picture made for this lot: corner or interior, at the storeys of that option's best-fit max build, which is the storey count the option states on the page, in the right framing (RR-1044, RR-1045).
  - The storey count beside the picture and the picture agree from 2 to 4 storeys, because both read the same stored value (RR-0632, RR-0986). For a best fit of 1 storey, or 5 or more, the page states its own count and shows the nearest set's picture; the operator accepts that mismatch (RR-1071 item 1).
  - Today only Options 1 and 2 state a best-fit storey count. Option 3's size sheet states the by-law maximum, and its picture follows the best fit instead (RR-1069). Options 3 to 8 show their picture once their own cards add the count; no change to this card's code is needed then.
  - On Options 3, 4 and 8 both roof forms can be loaded. The main box shows the form that leads on the lot, once that word is bound (RR-0994, RR-0995).
  - The phone app always shows the phone-framed picture. On the web, narrow screens show the phone-framed picture and screens 768 px or wider show the desktop-framed one (RR-0986).
  - If no picture fits a screen width, that box stays empty with no caption, as ruled for MF-38. The other framing is never shown in its place.
  - On the web the picture box, the caption "Not from a survey. Illustrative.", the title row with the option number above the picture, the options at a glance (three columns of small pictures), the small pictures in the wide-screen side box, and small pictures for all eight options are drawn as the mock draws them.
  - In the phone app the picture box, the caption, the option number badge in the title row, and a small picture on every option in the summary and in the options sheet are drawn as the mock draws them. task-532 built the phone title row and the two summary forms; this card fills them (RR-1004, RR-1018).
  - Option 3 and Option 8 can never show the same picture.

Scope:
1. The place to load all three kinds of picture: the upload, delete and list changes in the admin, keyed by picture place (option, house type and roof form; RR-0991), with phone or desktop framing as a choice.
2. The chooser: it picks a picture for the phone framing and for the desktop framing separately.
3. A tool in the repo that makes every picture file with the picture tuner itself. It stops if the tuner changes any saved setting, refuses an Option 3 picture that matches Option 8, and lists each file with the words to load it with. The tuner stays where it is; it is not copied into the repo. The files are loaded through the admin library and are not committed.
4. The customer picture read: one read of the stored pictures, the choice for each option and framing, and short-lived signed links (RR-0923).
5. Drawing the pictures on the web and in the phone app, as listed above. The phone uses the Expo image component (RR-0922).
6. The page table: the small pictures (A4) and the picture box (B4) are closed, an option number is added to each option, and the page frame's note says the web column widens from 768 px. GAL, BP and VIEW-S already carry their tags (task-535); this card does not change them.

Not in scope:
- **The concept carousel and See blueprint, with their caching and file sizes:** task-525.
- **The From the side pictures and drawing (VIEW-S):** NO TASK on the page table; the 60 saved side pictures go to task-525 (RR-1018).
- **The phone title row, cover card, card frame and summary layout:** task-532 (built).
- **The storey count for Options 3 to 8:** task-132 (Options 3 and 4), task-135, task-138 and task-186.
- **The renovation card pictures (r1 to r5):** task-138 draws them; this card stores them.
- **The Other roof form blocks:** task-132 and task-186 draw them; this card stores both roof forms.
- **The mock's other wide-screen page rules (cover card, type sizes, tile look):** task-525 (RR-1018).
- **The other roof-form pictures of Options 3, 4 and 8:** the operator supplies them (RR-1001 item 7); loading them is data only.
- **Pictures in the pdf and the admin preview:** owed on the MF-44 row.
- **The picture link lifetime as its own setting, and the witness recapture:** a database card (RR-0477).
- **Loading the picture files:** the operator does it in the admin library after this card; no commit.
- **Loading the interior 4-storey desktop pictures:** supplied on 2026-12-09 (RR-1045); loading them is data only, with no new card.

Dependencies:
- Done:
  - task-502, task-518, task-519, task-521, task-522 and task-188 are folded (BUILT).
  - task-532 is folded (BUILT, 605683177). It drew the phone title row and glance forms this card fills.
  - task-535 and task-536 are folded.
  - task-97 is folded (c1a279537) and task-531 is folded (78a29bc63).
  - task-510 is folded (27736e4e5) and task-191 is folded (d95d21e46). They shared report-page.json, report-page.logic.test.ts, report-v2.decl.json, web_landing.sample.json, src/tests/fixtures/report-page/, maxbld-report-v2-schema.md, ReportBinding.tsx, ReportPageHost.tsx and reportPage.ts with this card; its cites were re-read after both folds (764634666).
- Order:
  - task-132 may go first (RR-0992); this card re-reads its files at launch.
  - task-520 runs after this card (RR-0990 reading), and task-525 runs behind task-520 (RR-1066).
  - task-126 (the batch import) runs after this card, because it reads this card's closed lists; no import file is on this Files line.
  - This card runs with the other image cards before the next push (RR-1066; RR-1033 named this card the last before the push of 2026-12-10, which has happened).

Rulings: RR-0874, RR-0877, RR-0628, RR-0632, RR-0915, RR-0920, RR-0922, RR-0923, RR-0924, RR-0979, RR-0980, RR-0981, RR-0982, RR-0983, RR-0984, RR-0985, RR-0986, RR-0988, RR-0989, RR-0990, RR-0991, RR-0992, RR-0994, RR-0995, RR-1001, RR-1004, RR-1005, RR-1011, RR-1012, RR-1013, RR-1018, RR-1033, RR-1044, RR-1045, RR-1047, RR-1048, RR-1049, RR-1065, RR-1066, RR-1067, RR-1069, RR-1070, RR-1071 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md).

Files: backlog/tasks/task-485 - McReport-card-2-pictures-and-concept-images-main-image-concept-carousel-blueprint-link.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-130-1.json, docs/reports/panels/MF-130.json, docs/reports/red-evidence/MF-130/, scripts/surfaces/_schema/media-contract.json, src/lib/media/contract.ts, src/lib/media/list.ts, src/lib/media/rule.ts, src/app/api/admin/media/types.ts, src/app/api/admin/media/route.ts, src/app/api/admin/media/[asset_id]/route.ts, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_upload.descriptor.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_list.descriptor.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_delete.descriptor.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.descriptor.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media.descriptor.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media.content.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_delete.descriptor.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_delete.content.json, scripts/surfaces/_schema/census/admin-new.json, scripts/surfaces/_schema/census/contracts.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/reports/witness/_catalog.json, src/tests/fixtures/surfaces/admin_media_upload/, src/tests/fixtures/surfaces/admin_media/, src/tests/fixtures/surfaces/admin_media_delete/, src/tests/media-contract.logic.test.ts, src/tests/admin-media.infra.test.ts, src/tests/admin-media.security.test.ts, src/tests/db/media-assets.db.test.ts, scripts/surfaces/_schema/report-images.json, src/lib/surfaces/report-images/select.ts, src/tests/surfaces/report-image-select.logic.test.ts, scripts/steps/_schema/src-sql-ledger.json, src/lib/report-projection/pictures.ts, src/lib/report-projection/project.ts, src/lib/report-projection/read-stored.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/report-record.ts, src/lib/parcels/lookup-flow.ts, src/lib/supabase/report-media-signer.ts, src/lib/surfaces/report/core.ts, src/app/api/parcels/lookup/types.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, src/tests/consumer-parcel-lookup.infra.test.ts, mobile/src/lib/schemas.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/constants/reportPage.ts, scripts/surfaces/_schema/bindings.json, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/00-architecture/114_rls_policy_catalog.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/00-architecture/00_system_map.md, src/tests/report-pictures.logic.test.ts, src/tests/supabase-report-media-signer.security.test.ts, src/tests/parcels-lookup-page.logic.test.ts, src/tests/fixtures/report-page/, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/surfaceRenderer.smoke.test.tsx, src/tests/surfaces/surface-conformance.logic.test.ts, src/components/report/ReportPage.tsx, src/components/report/ReportView.tsx, src/components/report/ReportPageToggles.tsx, src/app/globals.css, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/reference/maxbld-report-v2-schema.md, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/report-schema.logic.test.ts, scripts/surfaces/report-pictures.ts, src/tests/surfaces/report-pictures-render.logic.test.ts, src/tests/migration-341-media-assets-picture-role.infra.test.ts, src/tests/fix-tune.logic.test.ts, src/tests/surfaces/report-colours.logic.test.ts, mobile/tailwind.config.js, src/tests/report-pictures.property.test.ts, mobile/src/hooks/useParcelLookup.ts, mobile/__tests__/useParcelLookup.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/fixtures/surfaces/report/, mobile/src/components/surfaces/BuildAnimation.tsx, src/lib/surfaces/web/theme.generated.json, src/tests/admin-report-preview-live.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 A main picture is chosen by role, option and house type (roof form, suite storeys or renovation scenario), then corner lot, then storeys, in its frame (RR-0877, RR-0915, RR-0991, RR-0994, RR-0995, RR-0986 (3)). A concept carries corner, storeys and an optional lot-size band; style is not a selector.
- [ ] #2 The blueprint load, refusals and cascade delete work as in v6.
- [x] #3 The storeys that choose a picture are the storeys of the option's best-fit max build, which the option states (its From the side line's field; RR-1044, RR-1045, RR-0632): a lot stating 3 never gets a set naming 2; a best fit below the lowest declared set takes the lowest, and one above the highest takes the highest (today 1 takes 2, and 5 or more takes 4; RR-1047 item 2, RR-1071 item 1); a declared count with no loaded row gets the default or the empty box; an option stating none gets only a set naming none; the default is the fallback (MF-38); with neither, the box is empty; an unknown corner matches no corner set.
- [ ] #4 The phone app always shows the phone frame. The web shows the phone frame below 768 px and the desktop frame from 768 px. A width with no file for its frame shows the MF-38 empty state, never the other frame's picture.
- [ ] #5 The web and the phone draw the six as §6 assigns them, proven on fixtures with one row planted and on a lookup-flow test with MAXBLD_WEB_LIVE stubbed true. No served lot shows a picture until the switch is on and the operator has uploaded.
- [ ] #6 The page table changes only as follows: A4 and B4 closed; eight number parts; the A0 frame's why. The response fixtures and the page response goldens are byte-identical in their response members. The five props goldens change only in the option picture box class (h-[240px] to the 204 px class on every option node, with radius 18 and the stage colour), the removed ground strip, the badge in every option title row (RR-1018 item 3), the 56 px tile on every glance item (the card's RR-1017 note; BUILD_STAGE_LAYOUT.cellThumb) and the 72×52 tile on every sheet row (RR-0989), and the page view member that report-page-capture.ts rewrites for the number parts (RR-0989).
- [ ] #7 A picture failure never fails the report. A file that fails to load is removed (web and phone).
- [ ] #8 Every saved report-frame row (1 to 8, 5b, 6b, r1 to r5; corner and interior; phone and desktop) comes from the tuner's own still through report-pictures.ts and is stored under its own picture key. The manifest carries the tuner page's sha256. Option 3's still differs from Option 8's and holds no rear block.
- [x] #9 The executable McFront proof canaries a to d pass in mcfront-proof.infra.test.ts (FE-15), run at C4; e and f stay with their owners FE-25 and FE-26.
- [x] #10 The admin library offers each picture place from the closed list, in words, and lists each picture's place, kind and set in words, sorted by option, then house type, then form (RR-0991).
- [ ] #11 On Options 3, 4 and 8 both roof forms can be loaded, and the main box reads the form that leads on the lot (roof_form_headline). While that word is not bound, the box shows the MF-38 empty state (RR-0994 (1), RR-0995).
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-485-v8. Planner, read-only, 2026-12-09.
- Placement re-read at board head 764634666 (2026-12-10): task-97 (c1a279537), task-531 (78a29bc63), task-510 (27736e4e5) and task-191 (d95d21e46) have folded; task-187 is DROPPED (63c5f29cf). Every file:line cite below was re-read there; the ones that moved are re-pointed.
- The mock is candidate 5, ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html ("B5"). No newer report mock exists (find, 2026-12-09). It is the approved report mock, replacing draft v3 for every card (RR-1070).
- Nothing was run, no database was read and no file was written. The Files line is in the Description and is not repeated here (trap 10).
- The read history of v6 to v8 (heads ec208dbf5, 605683177, 44665d038) is in this card's git history and is not repeated here.

Goal, in the operator's words. "task 485 ensure we are using the new main images" (RR-0979). Every main picture is the picture tuner's own render of a row he saved (RR-0985). The page around the pictures "needs to match the most recent mock" (RR-0989). There is one place in the admin to load "the main image ..., 3D concepts ... and then the blueprints" (RR-0874). A main picture is filed by "option and house type (roof type)" (RR-0991).

### What changed from v6
The change lists of v6 to v7.3 and of v7.3 to v8 are in this card's git history (a1fd39cfc and earlier). Every change they list is in the text below.

### Known traps
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

The hash was re-computed at 44665d038 by the rule of rule-lists.mjs:73-86 (14 traps); it has not moved.

1: applies, §5. Count pins that two commits move get both re-pins.
   - The src-sql-ledger rows move in C2 (route.ts, the delete route, list.ts) and in C4 (pictures.ts).
   - The system map moves in C2 (rule.ts) and C4.
   - Pins that move once:
     - the media-assets db arm count afterAll(() => { expect(arms).toBe(7); }); (:68) goes to 8 in C2;
     - media-contract.logic :126 and :127 (C1 red, C2 green);
     - C3: report-page.logic TG4 (the PINNED by-section map at :279 and the owed total of 63 at :282) moves once, and the summary and options entries leave the map;
     - TG3 PINNED_OWNERS (:197, title :202) loses task-485 once, in C3;
     - report-schema.logic E-GAP: the count sentence and the row count, re-pinned once from the regenerated table (C4).
     - surface-conformance :900 and reportScreens.golden :282 each gain 'Image' once, in C3, with a dated comment citing RR-0922 (3); bindings.json follows in C4;
     - the F02 count 95 goes to 102 in C4.
   - Every value is re-read by grep at launch.
2: applies, §5 "Generated outputs". Every generated output is listed with its generator, and none is merged by hand.
3: applies, §5. Commit messages name MF-130 and name the rulings in words. No M-n, LC-n, R-XX, INV-n or BOOT-1 token. FE ids follow the pattern at cite-parse.mjs:31.
4: applies, header. Every cite was re-read at 764634666. task-366 (RUNNING) changes 137_mcqueue.md, 08_agents.md, rule-lists.mjs and rule-lists.json, which this plan cites, so after a task-366 fold the lane re-computes the traps hash and re-reads those cites before launch. task-538 changes .husky/pre-commit and the hooks composition that the staged-alone red steps use.
5: applies, §3 and §5. No value key and no response key is added.
   - The images are injected beside the tree (core.ts:417-419); PAGE_RESPONSE_KEYS at :428 is unchanged.
   - The eight number parts are content parts with no key, so the response fixtures stay byte-identical.
   - buildPage places the new parts, so each page golden's rendered_tree and fingerprint moves, and so does the landing-sample tree. report-page-capture.ts rewrites them.
   - The five props goldens are render output and change only as acceptance #6 says.
6: not applicable, the new files (src/lib/media/rule.ts, src/lib/report-projection/pictures.ts, src/lib/supabase/report-media-signer.ts, scripts/surfaces/report-pictures.ts and their tests) sit under no chk3 component glob (docs/reports/policy/policy-config.json:3-8).
7: applies, §4 "Pins", including the round 2 pins: the migration-341 test, fix-tune, report-colours, MOBILE_PARTS, REPORT_RENDERER_PIN and the MF-38 caption test (report-page.ui :257-272).
8: applies, §3 "Where each value comes from".
9: applies, §5. Each golden has a named writer.
   - The props member is rewritten in C4 by the lane's scratch run of reportProps(view): the task-518 form (commit 09eef454e), rerun on the folded base. The task-532 lane's REPORT_PROPS_WRITE golden write mode (task-532 card :445) is that writer at this head.
   - The page views are written by report-page-capture.ts.
   - The admin goldens are written by hand (the MF-37 form).
   - The witness catalog is written by hand (MF-19 form, 9a98e8b26).
   - census/contracts.json is mirrored by hand.
10: applies, Description. The Files line is written once, there.
11: applies, §5. The red evidence files and the panel record are each written once, last. The pre-registration round is claimed once.
12: applies, §6 (375 px, 768 px tablet, 1100 px, phone).
13: applies, §6 "Words".
14: applies, §7. Every task-502 hand-off, every F1 to F20 and E1 to E20 item, and every task-532 §H item naming task-485 is either built or listed.

### 0. Rulings and readings
Verbatim from ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:
- RR-0979 (:5185): "task 485 ensure we are using the new main images ...".
- RR-0980 (:5191): "485 first". It was asked as task-132 against task-485 (:5190).
- RR-0981 (:5196): "That's not correct - needs to be corrected -". The reading at :5198 is that the built selector, keyed on the fitted storeys, is as ruled.
- RR-0982 (:5202): "We should use either 2 or 3 stories ... the main images match the best fit for sure". Its 2-or-3-storey part is withdrawn by RR-1044; "the main images match the best fit" stands.
- RR-1044 (:5567): "That ruling was wrong - we use the set the max build for each options demands - ie the max stories.  Sorry for the confusion". Ruled (paraphrase), :5568: each option's picture comes from the set its max build demands, the max storeys for that option.
- RR-1045 (:5573): "Confirm now we have the full set.  And the rules for usage for both Main image and Side view - dictacted by the best fit max- build". Ruled (paraphrase), :5574: the interior 4-storey desktop set is supplied and stored as pasted; the usage rule for the main image and the side view is dictated by the best-fit max build.
- RR-1047 (:5586): "... 1. For option 7 it is blurred out because we dont know the stories - we need to wait for the user input. We could have a default 2 stories here. 2. Yes nearest set 3. the most recent 4. what is the issue here". Ruled (paraphrase), :5587: (1) Option 7's storeys are not known until the user input; a 2-storey default is his proposal, for task-138's plan; (2) a best fit of 1 storey, or of 5 or more, takes the nearest set; (3) the most recent r1-r5 set is current; (4) he asks what the side-view issue is (task-525).
- RR-1048 (:5592): "When the Option 7 user inputs are calculated we need also to select the main image and side images for the main option 7 and the others and draw the top views during the animation". Not built here: task-138, task-525 and task-537 carry the parts (their notes, 2026-12-09).
- RR-1049 (:5598): "yes best fitted maximum". Ruled (paraphrase), :5599: "best fit max-build" means the fitted building's storeys (the count the report states), not the by-law maximum. The fields storeys_fit and storeys_fit_pitched (and addon_storeys_fit for a suite type's house) are the planner's wording under PR485D, not the ruling.
- RR-1065 (:5694): "... One note ensure that TASK 485 has the ability to read the nomenclature for the saved 3D concepts to use the right ones. They are currently held in the MaxBLD_3DConcepts folder. However, this will one day be in the cloud and the images will be stored in the cheapest location and may just have a reference.  Ensure it is built for both.  Each Image is currenly 4.1MB". Ruled (paraphrase), :5695: the saved 3D concept pictures are read by their file-name nomenclature so the right ones are used; they are held today in the MaxBLD_3DConcepts folder; one day they will be in the cloud, stored in the cheapest location, and the system may hold only a reference; it is built for both. Each image is 4.1 MB today.
- RR-1066 (:5700): "We should run all the image tasks 485/525 and 502 (is still valid) together - ensure the cards are updated and add 525 to behind 520 - these four cards and then the push.  Why do we need a photo uploader? Phot storage - yes but not phot uploader unless this allows us to batch photos to the cloud." Ruled (paraphrase), :5701: the image tasks 485, 525 and 502 run together; task-525 goes behind task-520; photo storage yes; a photo uploader only if it batches photos to the cloud.
- RR-1067 (:5706): "yes,yes,yes". It answers items 1 to 3 of the list asked at :5705: "1. Build the batch import, to load a whole folder of named pictures in one run? ... 2. Add the option number to the concept file names? ... 3. Export copies under 3 MB to load now, and settle served sizes on task-525? ...". Ruled (paraphrase), :5707: (1) the batch import is built (one run loads a whole folder of named pictures); (2) the option number is added to the concept file names; (3) copies under 3 MB are exported to load now, and the served sizes are settled on task-525. Item 4 of that list (a store that holds only a reference) is not answered.
- RR-1069 (:5718): "the picture alwasy follows the best fit.  A best fit of zero is not possible." Ruled (paraphrase), :5719: the picture always follows the best fit; a best fit of zero is not possible.
- RR-1070 (:5724): "1 yes - only teh most recent approved. ..." Ruled (paraphrase), :5725: candidate 5 of 2026-12-08 is the approved report mock, replacing draft v3 for every card.
- RR-1071 (:5730): "1 yes 2 no". Ruled (paraphrase), :5731: (1) for a best fit of 1 storey, or 5 or more, the page states its own count and shows the nearest set's picture, and the mismatch is acceptable; (2) a picture record need not hold only a reference to an outside location now; files stay in the store.
- RR-0983 (:5208): "... you were also going to update the building in option3 - it matched the sixplex which is erroneous".
- RR-0924 (:4797): "the trick is removing the cetner vertical lines in option three".
- RR-0985 (:5219): "Mock change looks good accepted add - ensure this model is used for all the tuner card setting saved for the main images in the report".
- RR-0986 (:5225): "1 3 stories 2, needs to match 3. yes". Item (3), "phones show his phone-frame picture", covers phones only.
- RR-0915 (:4722): "... ALos I didnt create animation versions because we dont need these for the report - just phone and desktop."
- RR-0817 (:4309-4311): "yes", to "add those one or two shapes to the tuner as Report (phone) and Report (desktop)".
- RR-0989 (:5240): "Definetly, drop them from task 485 - it needs to match the most recent mock."
- RR-0990 (:5247): "start 2. task 523 yes - I dont understand the picture questions ...". Reading at :5249: task-520 waits for task-485.
- RR-0991 (:5253): "we need the option and house type (roof type) in some options ... the renovation picutes as well and the corner lot images for the main image vs interior lot." Ruled at :5254.
- RR-0992 (:5259): "1 yes". task-132 may go first.
- RR-0994 (:5269): "1. If you look at the report - we use both options for most 2. its just option7 - yes".
- RR-0995 (:5275): "sorry both roof types are used in most options - review the mock report". The reading at :5277 is B5:1091, :1162, :1238-1247, :1263, :1299-1308, :1549-1558.
- RR-1001 item 7 (:5311): "7 yes". He supplies the other roof-form pictures, the concept photos and the blueprints.
- RR-1004 (:5329), "the phone shell doesnt use the same files - can we start that task". Reading :5331: the badge and glance tile leave task-532 for this card.
- RR-1005 (:5335): From the side stays a saved image.
- RR-1006 and RR-1007 (:5340, :5346): the standard is recorded. Done by task-536 in Spec 135 FE-42, 2026-12-09 note.
- RR-1011 item 2 (:5370) and RR-1012 item 2 (:5377): the carousel uses an existing component; it belongs to task-525. RR-1012 item 1: "1. yes - in the future". The frontage band stays in the chooser.
- RR-1013 (:5383): "The labels only go onthe side view - obviously". No labels on main pictures.
- RR-1018 (:5411): "yes to all" to task-532 §H items 1 to 8 and 10, including item 3, "task-485 depends on task-532 and draws the badge" (task-532 card :377). Items "not in this card" go to existing cards.
- RR-0628 (:3218): "the main images should reflect the typ of lot but also the size of the main building for the fitted structure".
- RR-0632 (:3235): "just state the total nbr of stories and it should match the main image".
- RR-0922 (3) (:4784-4785): expo-image, "3y".
- RR-0923 (a) (:4790-4791): server-signed links, "yes". Its items 1 and 2 belong to task-525 (grounder Sonnet-Rule-P485, :4794).
- RR-0874 (MORNING-DECISIONS.md:4613): "The three images are the main image (generated from the picture tuner - creating now), 3D concepts - which will be professional photos and then the blueprints which may go with some of these 3D concepts. May have more than one blueprint with a #D concept photo or none. Maximum five"
- RR-0877 (:4619): "Corner lot would come first. … If a corner lot report is selected the main image corner lot main images will be used with th right stories. With the 3D concept - images it would be corner lot, X stories, this size and then styling (here we want to vary - to give the user different options)"
- RR-0652 (b) (:3336): "we also need a place to load these … (these are the concepts and then some of them may have linked blueprints."
- RR-0477 (:2498, the ruled line): "anything with a database step or its own operator question stays on its own card."
- RR-0716: the 200,000 ceiling of the review size bound (Spec 137:209, "ceiling 200000"). The card's diff size is the once-per-card decision of RR-0968, at about 80,000 characters per part (Spec 137:209).
- RR-0920 (d) (:4752-4754), operator, verbatim: "yes picture card concept carousel and see blueprint can move to a new card - ensure it runs right after and is labeled with the right lane and priority". The new card is task-525: LANE-REPORT, priority high, depends on task-485 (orchestrator log on RR-0920 (d), :4757).
- RR-0920 (c) (:4754): "the dev run of the pictures migration (job MF124-341, task-502) has his go-ahead". The run is logged at :4759.
- RR-0544 (:2808): "we also creating larger cards/tasks".
- RR-0968 (:5115): "expanding the size first and then expand to another card".
- Handbook rules, all RULED at 136: fe.05 (:46), fe.18, fe.31, fe.34, fe.41 (:154), fe.42, fe.54 (:193), fe.61 (:214), fe.63 (:220). fe.46 (:169) is OWED and is cited as text only, never in rules[].
- The pictures standard. Spec 135 FE-42, 2026-12-09 note (row :64), items (1), (4) and (5), is the standard this card builds. This card names its locks:
  - src/tests/report-pictures.logic.test.ts (choice and read);
  - src/tests/media-contract.logic.test.ts (the key list);
  - src/tests/surfaces/report-pictures-render.logic.test.ts (tuner origin).

  The Spec 126 §6.5 dated note names them.
- The order of FE-42 (6)(a), as built: the picture key (option / house type / form) chooses the rows. Inside them select.ts orders corner > storeys > frontage band (select.ts:11-12, :89-96). Frame is a filter (§2). RR-0877 "Corner lot would come first" and RR-1012 item 1 keep this. No new order is added.
- Spec 126 §4 item 4: a new component kind needs an operator ruling. Image has one (RR-0922 (3)). PictureImg is not a new kind: it is an img in the existing client module, for the failure state (fe.54; grounder E15).
- MF-38's row (MCFRONTEND-QUEUE.md:294) records O-1 b: "every target, pdf included, shows the same one image". It rules one image on every target, not a phone component kind. The phone kind is ruled separately by RR-0922 (3).
- Plan grounder rulings (GROUNDER-PLAN.md): (a) the scenario default picture is kept (select.ts:102); (b) and (e) ruled yes; (c) E1, link lifetime, as below; (d) reworded in §3; (f) and (g) superseded for the six by RR-0989, but the web failure removal (F7b, E15) stays; (h), (i) and (j) kept.
- Readings (mine, not rulings): (d) "this model" means the tuner's own still for every saved row; (e) the storeys that choose a picture are the storeys the option states, which RR-1044 and RR-1045 now tie to the option's best-fit max build (the fitted building's storeys, RR-1049), and RR-0632 asks to match the stated total.

### 1. Findings (board at 605683177, re-read at 44665d038)
Gap rows:
- Two rows name task-485: B4, section options (report-page.json:76), and A4, section summary (:88). owed totals 63.
- GAL and BP read task-525 (:94, :136, :178). VIEW-S reads "NO TASK (owed: From the side is a saved image on every option, RR-1005; no views card yet)" (:106, :148 …).
- A0 reads "page frame: one column, max 430, gutter 16 (component)" (:66-67).
- TAG_RE (report-page.logic.test.ts:111; report-schema.mjs:537) accepts a task list or NO TASK, optionally followed by one bracketed reason. So NO TASK can be followed only by a parenthesised reason (F1).

Web page:
- The picture box: ReportPage.tsx:284-292 (h-60, rounded-[14px], line/sky gradient, shade, label, title and tag over it).
- The image lookup: images?.[s.scenario] (:470).
- SummaryItem: :360-371. Rail: :373-412. Root: 430 px with the 1100 px grid (:579-586).
- Picture: ReportView.tsx:48-54, comment :44. ReportPageToggles.tsx is the only client module.

Phone (after task-532):
- Title row: label part, title, heart; the label is visible until the badge (ReportBinding.tsx:398-406).
- Picture View: :408-411 (ground strip, tag, picture.caption).
- Glance: page form :479. summaryItems(form) :539. Sheet :564. UNSHOWN :75. reportProps :618.
- reportPage.ts:
  - picture 'relative h-[240px] overflow-hidden rounded-[14px] bg-report-sky' (:164);
  - ground (:165); caption chip (:169);
  - glance keys (:136-144).
- COMPONENTS (SurfaceRenderer.tsx:31) has no Image. expo-image is installed (mobile/package.json:37).

Selector:
- select.ts:115 requires the edges (:120).
- The match rule is at :99 and the fallback at :102.
- report-images.json:2 names the fitted storeys, with member_pitched.
- The test calls everything through pick (:25); the edges asserts are at :142-143.

Migration 341 and the media contract:
- 341 adds role, concept_asset_id, media_assets_blueprint_order and media_assets_report_order (scenario_key, rule, role, position). It seeds no media row.
- The scenario enum is at media-contract.json:44-50 and its $comment at :2. The pins are media-contract.logic.test.ts:126, :127 and :131.

Lookup:
- 95 whitelisted names; the census twin reads "pick-by-name of 95 field(s)" (read by string). Parity is checked at consumer-parcel-lookup.infra.test.ts:153.
- The server schema is strict (lookup types.ts:184). The phone schema is a plain z.object (schemas.ts:407), which strips an unknown key.
- The picture read runs before the meter (lookup route.ts:132, openReport).

Storeys parts and scenario keys:
- Only o1.side.storeys (report-page.json:1133, storeys_fit_pitched) and o2.side.storeys (:1936, storeys_fit) exist.
- Only o1 to o4 carry a scenario key (:976, :1779, :2528, :3059). o5 (:3192), o6 (:3283), o7 (:3365) and o8 (:3456) carry none.

House types and roof forms:
- The house-type ids exist in scripts/seeds/bylaw/building-types.json: detached_house (:5), detached_houseplex (:6), house_with_secondary_suite (:7), detached_house_garden_suite (:8), renovation_addition (:12), renovation_expand (:27), renovation_interior (:42), renovation_basement_finish (:72) and renovation_basement_underpinned (:87). There is no laneway id; Option 6 is held (RR-0060, MB-107).
- The roof words exist in today's two keys: pitched and flat_or_shallow_roof (media-contract.json:47-48; report-page.json:976, :1779).
- The option ids are the report-page section ids o1 to o8 (report-page.json:975, :1778, :2527, :3058, :3192, :3283, :3365, :3456).
- media_assets.scenario_key is free text with no database check (migrations/300_media_assets_surface_media.sql:27). Its allowed values live only in the contract list (media-contract.json:44-50). So the new key needs no migration.
- More than one picture per option:
  - o3 and o4 have two roof forms (owed ROOF, report-page.json:238 and :310, task-132), and so does o8 (:436, NO TASK naming task-186; task-187 is DROPPED);
  - o5 and o6 have the suite at 2 or 1 storeys (rows 5 and 5b, 6 and 6b; RR-0808);
  - o7 has its main picture plus five scenarios (owed REN :382 and RIMG :394, task-138).
- The tuner draws:
  - o1 roofP (index.html:1297);
  - o2 roofF2 (:1298);
  - o3 roofF with b1, b2 (:1299);
  - o4 roofP (:1300);
  - o8 roofF with b1 to b3 (:1304).
- roof_form_headline: maxbld-main-building.js:185, stored on the gfa_max_m2 row (evaluate-l3.mjs:188), read by task-132 (o3, o4) and task-186 (o8; task-187 is DROPPED, 63c5f29cf).

Content: lotview.caption "Not from a survey. Illustrative." (page-text.json:156). caption_default "Illustrative — not this lot" (report-presentation.json:479). The test at report-page.logic.test.ts:706 forbids a picture.caption page part, so the caption is a page text, not a part.

Tokens: report-stage #efe9df, report-amber-ink and report-amber-soft (globals.css:121-123); report-outer #ffffff (:101). B5's gradient stops are not tokens.

Tuner:
- index.html is 208,957 bytes, sha256 106eeb8a… (REPORT-17 :13). Round 17 (RR-1029) changed the From the side view only.
- STOREY_SETS :1296-1305, HAS_REAR :1308, frames :1577-1578, SETS :1592, cleanOpt :1610, RESTORED_SETS :1635 (used only when the browser holds nothing), openSet :1663, stillFile :1956, downloadPNG :1971.
- Main view: unchanged by round 16 (REPORT-16 §3) and by round 17 (REPORT-17 :8, :60-61: 808 cases, 0 differ). It differs from round 14 in 264 cases after the round-13 restore (REPORT-15 §5).
- The render-script precedent is scripts/surfaces/brand-images.ts with its test.

### 2. The place to load (C1 red, C2 green)
Picture key (RR-0991, RR-0994, RR-0995):
- A picture's stored key, scenario_key, is option id / house type / form.
- The keys come from one closed list in report-images.json, new member picture_keys. Each entry holds: the key, its option, its house type, its form, how that option picks its main key and from which fact, the card that draws it, and the admin words.
- The list (spellings marked proposed are mine; see Questions):
  - o1/detached_house/pitched (row 1) and o2/detached_house/flat_or_shallow_roof (row 2): their options' main keys.
  - o3/detached_houseplex/pitched and o3/detached_houseplex/flat_or_shallow_roof; the same for o4/house_with_secondary_suite/… and o8/detached_houseplex/…:
    - both forms are loadable (RR-0994 (1), RR-0995);
    - rows 3, 4 and 8 go under the roof the tuner draws;
    - the main box reads the form that leads on the lot (roof_form_headline);
    - the Other roof form block (task-132; task-186) reads the other key.
  - o5/detached_house_garden_suite/suite_2 and …/suite_1 (forms proposed): rows 5 and 5b.
  - o6/detached_house_laneway_suite/suite_2 and …/suite_1 (house type and forms proposed): rows 6 and 6b.
  - o7/renovation_addition/back (form proposed): row 7, the main picture and the Back scenario (RR-0994 (2)).
  - o7/renovation_addition/back_and_up (r5), o7/renovation_expand (r4), o7/renovation_interior (r3), o7/renovation_basement_underpinned (r2) and o7/renovation_basement_finish (r1). task-138 draws these.
- The option id leads every key because Options 3 and 8 share detached_houseplex (§8).
- The media-contract enum joins this list both ways. The comment at :2 is reworded. The test at :131 is retitled "scenario_key enum equals the picture keys of report-images.json, both ways" and stops reading row-presentation.json (:32).
- Concepts use the same keys (RR-0652 (b); FE-42 note (4)). task-525's dated note (card :68, "reads concepts by option id") must be re-pointed by the orchestrator to this key.

media-contract.json:
- kinds.blueprint = {requires [concept_asset_id, position], alt_required true}.
- roles:
  - main: rule_keys [corner, storeys, frame];
  - concept: rule_keys [corner, storeys, lot_size_band]; the band is optional: it is outside the all-or-none set, and the rule holds no band key when it is absent;
  - concept_asset_id is refused unless kind is blueprint;
  - blueprint: position 1 to 5.
- request_schema gains role, corner, storeys, frame, lot_size_band and concept_asset_id. It stays in the MF-42 subset with additionalProperties false, so a raw rule is refused.
- The alt property gets a pattern that refuses { and }.
- The six lot-size bands: under_1000, 1000_2000, 2000_3000, 3000_4000, 4000_5000 and 5000_plus. The ids and their admin words are in square feet; the edges are stored in m² (migration 341).
- Concept names (RR-1065, RR-1067 item 2; planner wording, pass 2): a saved concept file is named concept__o<option number>__<house type>-<form>__<corner|interior>__<N>storey__<lot-size band id>__p<position>-<style>.jpeg (.jpg also), for example concept__o1__detached_house-pitched__interior__3storey__1000_2000__p3-traditional.jpeg. Its parts are the fields this card stores for a concept: the picture key (option, house type and form), corner, storeys and lot_size_band (report-images.json concept_selectors) and the position. Style is not a selector (RR-0877); it may go into the alt words. The option part names the key's option, so Options 3 and 8, which share detached_houseplex, stay apart. Files named before the option part was added are renamed before loading. A key with no form word (o7/renovation_expand and the like) takes the form token none, and a concept with no band takes the band token any. This card stores and reads these fields; turning file names into them when loading a whole folder is the batch import (RR-1066, RR-1067 item 1), built on task-126 (§7).
- No frontage_band upload field now: RR-1012 item 1, "in the future". The selector keeps it.

Role and request shape:
- Role defaults to main. A role-less post inserts as main with rule NULL.
- A post naming any of corner, storeys or frame must name all of that role's rule keys, or it gets 400 naming the missing ones (superRefine in contract.ts). So a main picture naming a set without storeys gives 400. A concept's lot_size_band is outside that set, so a band-less concept is accepted.

contract.ts, types.ts and rule.ts:
- contract.ts and types.ts add 'blueprint'.
- contractFindings joins rule_keys to report-images.json.
- src/lib/media/rule.ts (new) holds a pure buildRule that builds the rule in rule_keys order. It never takes client JSON for the rule.

route.ts:
- It calls buildRule and keeps its inline SQL.
- role = 'blueprint' exactly when kind = 'blueprint'.
- The duplicate check is rule IS NOT DISTINCT FROM $3 AND role = $4, for report_image only. Blueprints rely on 341's unique index, whose 23505 maps to POSITION_TAKEN.
- The INSERT names role, rule and concept_asset_id.
- The refusal sentences are err() messages:
  - NOT_A_CONCEPT (409): "That picture is not a 3D concept, so a blueprint cannot be linked to it";
  - a blueprint's POSITION_TAKEN (409): "That place is already taken for this concept";
  - place 6 (400): "Place must be 1 to 5".
- The audit row gains the new columns.
- verifyAdminAuth(request) stays the first statement in both admin handlers, and each audit row commits in the mutation's own transaction; admin-media.infra pins both.
- A post with rule fields on ad_creative or blueprint, or a scenario_key on a blueprint, gets 400 naming the field; a 23514 from the migration 341 checks maps to the not-a-concept 409 sentence.

[asset_id]/route.ts:
- A concept's blueprints are locked FOR UPDATE and deleted first, with one media_delete audit row each.
- Storage objects are removed after commit. object_removed is false if any removal fails, and each failure is logged at stage media_delete_remove.

list.ts:
- It reads role, rule, concept_asset_id and the concept's alt.
- It shows the place in words (the admin words of the closed list), the kind in words (Main picture, 3D concept or Blueprint, from role) and the set in words from admin content, and asset_id. A rule-less row shows the set words Default. An unknown key shows as its raw text and never throws.
- Sort: picture-list order (option, then house type, then form; RR-0991), then corner, storeys and frame. The order is in the SQL ORDER BY, before the LIMIT. media_list_page_max is set in the admin settings to the loaded count (bound 1000), and the partial meta and its message stay.

Admin surfaces:
- The upload form stays one flat RJSF form from the request schema. The server refuses unused fields by name, and the concept id is a typed uuid.
- First field: "Picture place", the enum, in words (proposed form "Option 3 · Houseplex · Flat roof").
- The frame help reads: "Desktop files are drawn on screens 768 px wide and wider."
- admin_media_delete.content.json holds the confirm sentence: "This deletes the concept and its linked blueprints. It cannot be undone."
- The confirm sentence is chosen by kind: that one for a concept, and "This deletes this picture. It cannot be undone." for a main picture or a blueprint.
- The F08 descriptors and contents gain the new fields.
- Each F08 contract descriptor edit is mirrored byte for byte in census/contracts.json in the same commit, rebased on the task-523 fold. It is re-read after the task-531 fold.
- The admin-new.json data_story names the three kinds. The 127 outputs are regenerated.

Witness catalog: media_assets gains "concept_asset_id" and "role" by hand, in sorted form.

select.ts and report-images.json:
- frames = {ids [phone, desktop]}.
- selectImage takes an optional frame. It first drops main sets that name another frame, then removes frame from the remaining rules before the role, selector, identical-rule and duplicate-position checks.
- An unknown frame throws. A set naming no frame serves every frame.
- The edges are read only when a main set names frontage_band (F6).

### 2a. The render model (RR-0985): the tuner's own still, made by one repo tool
Where the model lives: it stays in the tuner page, the operator's artifact (RR-0784). The repo neither copies nor ports it.

How it reaches the repo: one tool, scripts/surfaces/report-pictures.ts (tsx), in the brand-images.ts form. It is tested by src/tests/surfaces/report-pictures-render.logic.test.ts. Run: node_modules/.bin/tsx scripts/surfaces/report-pictures.ts --tuner <tuner page> --set <saved set file> --out <dir>.
- parseSet reads every saved-file form:
  - separators: tab, " | " and four spaces;
  - frame cells: "report phone 342:204", "Report (phone)", "report desktop 712:320", "Report (desktop)" and "Report (desktop";
  - lot cells: "interior", "Interior" and "Corner (sketch)";
  - the set header line, including "Not saved yet".
- rowToUpload:
  - maps every row of every report-frame set (1 to 8, 5b, 6b, r1 to r5; corner and interior) to its key, skipping none;
  - reads the roof of rows 1 to 4 and 8 from the roof piece STOREY_SETS names (index.html:1296-1305; roofP is pitched, roofF and roofF2 are flat_or_shallow_roof);
  - refuses mock-stage and animation-stage rows (RR-0915);
  - rule {corner, storeys = the set's storeys, frame};
  - alt = Name cell + " · " + set name.
- main:
  - opens the tuner and calls openSet (index.html:1663);
  - passes the values through cleanOpt (:1610) and stops on any difference between the parsed row and the whole cleanOpt result, rear and variant included;
  - writes the tuner's own stillFile (:1956), rasterised by the declared Chromium at twice the frame size, as PNG;
  - writes manifest.json with each file's upload fields and sha256, plus the sha256 of the tuner page and of the set file.
  - The tool never relies on RESTORED_SETS (:1635): it loads the set file into a fresh page.
- Option 3 check (RR-0924, RR-0983): the tool stops if the Option 3 still equals the Option 8 still of the same set and frame, or if it holds a rear block (HAS_REAR[3] pieces b1 and b2, index.html:1308).
- No labels on main pictures (RR-1013).
- The tool writes nothing to the repo, the database or storage.

Loading: the operator loads the files in the admin library. Files must be PNG, JPEG or WebP, at most 2,000,000 bytes (media_upload_max_bytes; the admin may raise it to 3,000,000). The tool's PNGs are about 50 to 110 KB. A concept photo of 4.1 MB (RR-1065) is over both and over the bucket's own 3,000,000-byte limit (migration 300:64), so copies of at most 3,000,000 bytes are exported and loaded now (RR-1067 item 3). A copy above 2,000,000 bytes loads only after media_upload_max_bytes is set to its bound, 3,000,000, in the admin settings; no limit is changed here. The served sizes are settled on task-525 (RR-1067 item 3, RR-0923 (b)).

Rules kept: no side copy of the tuner; Daylight (the tuner's tokens); fe.05 (the geometry runs offline in the tuner, and the page only shows and compares).

Reused: the 341 rows, select.ts, report-images.json, the page table, Picture (web), expo-image's Image (phone, RR-0922 (3)), createMediaStorage and signMany (storage.ts:50, :63), readMediaLimits (contract.ts:181), SummaryItem with a layout variant, and task-532's title row and two glance forms. No other new component.

### 3. The picture read (C3 red, C4 green)
src/lib/report-projection/pictures.ts (new):
- pictureFactsOf(lot, rows, table) is pure. For each option section it gives:
  - corner = parcels.is_corner_lot as read, or null;
  - storeys = the raw value of the field named by that option's <option>.side.storeys part, or null. It uses the page's own gates and lookup: the option is shown and the row's status is computed, through the same rowOf (project.ts:454, :537). The best-fit fields are storeys_fit (flat form), storeys_fit_pitched (pitched form) and addon_storeys_fit (the house of a garden-suite type). A customer lookup reads them from parcel_report_records.fields (RECORD_SQL, read-stored.ts:83), which holds only fields the page table binds, so a fact field is bound by a page part (this moves RECORD_SHAPE_SHA);
  - frontage_m and lot_size_m2;
  - roof (o3, o4 and o8 only) = the stored headline roof word, null until task-132 and task-186 bind it.
- Today o1 storeys is storeys_fit_pitched, and o2 is storeys_fit. These are the fields of o1.side.storeys and o2.side.storeys in report-page.json. o3 to o8 are null until their cards add the line. For o3 and o4 the side line is added by task-132, which names its own field (storeys_fit and storeys_fit_pitched are the best-fit rows that list those types). The Option 3 picture follows the best-fit field task-132 binds, not the size sheet's storeys_max row (RR-1069).
- A non-finite or non-whole value becomes null, as the page's int rule prints nothing for it (format.ts:59). A null fact matches no set that names it (select.ts:99). A best fit of zero is not possible (RR-1069).
- Nearest set (RR-1047 item 2; planner wording under PR485C, ruled under PR485D): before selectImage, readOptionPictures compares a storeys fact with the lowest and the highest of the key's declared storey sets (a closed list in report-images.json, member storey_sets, today 2, 3 and 4). A fact below the lowest is replaced by the lowest declared count, and a fact above the highest by the highest. A declared count with no loaded row draws the default or the empty box. It uses comparisons only. With today's sets (2, 3 and 4 storeys), a best fit of 1 storey takes the 2-storey set and 5 or more takes the 4-storey set. A fact from the lowest to the highest, both included, is unchanged and must match exactly, so 2, 3 and 4 match only their own set. A null stays null, and an option stating none still gets only a set naming none. The page's stated storey count is not changed, and the operator accepts the mismatch (RR-1071 item 1).
- readOptionPictures(db, facts, signer):
  - runs one SQL over kind report_image, role main and scenario_key = ANY(the main keys the options name), ordered by scenario_key and position, using media_assets_report_order;
  - groups rows by scenario_key, then rule;
  - each option reads its main key:
    - o1 and o2: their fixed keys;
    - o3, o4 and o8: house type plus roof fact; with a null roof, no key is read and the box is empty;
    - o5 and o6: suite storeys (task-135; Option 6 held). The suite's own count is addon_storeys and the house's best-fit count is addon_storeys_fit (building-types.json main_storeys_fit_with_suite); task-135 names the field its side line binds (planner wording under PR485C). addon_storeys_fit is refused on 25 of 66 golden cases, so a null is common there and gives the empty box;
    - o7: o7/renovation_addition/back, shown once o7 states storeys (task-138). Option 7's storeys come from the user input (RR-1047 item 1); which field and any default are for task-138's plan (task-138 note, 2026-12-09).
  - If task-132 has folded before launch (RR-0992), the lane reads the roof word through task-132's reader for o3 and o4.
  - selectImage runs for frame phone and for frame desktop.
  - It signs in one batch, with the TTL and timeout read through readMediaLimits.
  - The whole read (query, choose and sign) runs under one deadline: media_storage_timeout_ms (default 15,000 ms, bound 60,000). On expiry it returns no images and logs.
  - A lot the meter then refuses may wait up to that long (accepted).
- The result is images: Record<option id, ViewImage>. ViewImage gains two optional fields:
  - expires_at;
  - desktop: {asset_id, alt, src, expires_at}.
- The caption is the content text picture.caption.
- Failures:
  - an ImageSelectError on one option is logged, and that option is empty;
  - a database, signing or deadline error is logged and gives {};
  - Every new catch (route.ts, [asset_id]/route.ts, pictures.ts, the signer) calls logError(tag, err, context).
  - Logs carry stage, counts and asset ids only, never a URL. Pictures never fail the page (fe.54).

Where each value comes from (trap 8):
- corner: read-stored PARCEL_SQL, null until the centreline enrichment;
- storeys: the stored record rows or the compute;
- roof: the headline word, once bound;
- pictures: media_assets main rows.
- Lifetime: media_signed_url_ttl_seconds (60 to 3600, default 600 s). Its own setting is owed to a database card (E1, RR-0477).
- Before any upload, or while MAXBLD_WEB_LIVE is false (src/lib/parcels/report-record.ts:146), nothing shows.

What a person sees meanwhile: a page held open for more than about 10 minutes draws the empty box for that option until the silent refetch re-signs it on the phone, or until the page is reloaded on the web.

Facts path:
- project.ts projectStoredPage returns picture_facts.
- read-stored StoredPage gains it, optional. ComputedLot carries it.
- LotOutcome (report-record.ts:88) gains it, optional.
- lookup-flow.ts sets page.images = await readOptionPictures(...) after mobilePageView (:162). The read runs only when a page exists, and the fast read (fast=1, lookup-flow.ts:155) skips it.

Response:
- core.ts:33: ViewImage gains the two optional fields. pictures.ts fills field with the option id, label with the option label words and caption with picture.caption. The comment at :417-418 says the key is the option id.
- Both renderers find the picture by the same lookup, by option id. The server resolves each option to its main picture key before it signs.
- Lookup types.ts:184: an optional strict images record.
- schemas.ts ReportPageViewSchema (:407): an optional plain images record. Each images entry parses leniently: a bad entry is dropped and the lookup is kept.
- The F02 field_whitelist and its census twin gain images, asset_id, alt, caption, src, expires_at and desktop. 95 becomes 102, and consumer-parcel-lookup.infra.test.ts:153 follows. The seven names are appended at the end; fix-tune.logic :81 (95 to 102) and :84 (the last three names) are re-pinned in C4.

Signer: src/lib/supabase/report-media-signer.ts (RR-0923 (a); Spec 113:66-69):
- It exports only signReportPaths.
- It accepts only the exact path shape report_image/<uuid>.png, .jpg or .webp that pathFor writes. The shape is the one at contract.ts:122. Any other path is skipped and logged by stage and count; the rest are signed.
- It reads the project URL without a non-null assertion and fails closed when it is unset.
- It reads no table, does not touch admin.ts and has no NEXT_PUBLIC secret.
- Only pictures.ts imports it.
- Store (RR-1065; planner wording, pass 2): a row holds its store key in media_assets.path (migration 300:23; today report_image/<uuid>.<ext> in the private bucket surface-media). Uploads and removals go through the MediaStorage seam (storage.ts:50), and the customer links through this signer. A later cloud store, or a store that holds only a reference, replaces the seam and the signer, not the rows or the chooser. Rows hold a store key behind the MediaStorage seam; a row need not hold only a reference to an outside location now, and files stay in the store (RR-1071 item 2).
- Dated notes of at most 600 characters go into Spec 114 §6 and Spec 126 §6.5. The 126 note also names this card's FE-42 locks (§0).

Expiry:
- Both clients compare the current time with expires_at and draw the empty box for an expired image. The web compares in ReportPage. The phone compares in the route hook useReportScreen (mobile/src/hooks/useParcelLookup.ts), which already holds the clock; the host gets the page without expired images and holds no clock.
- A phone clock that runs fast by more than a link's remaining life shows the empty box until the next refetch; this skew is accepted.
- A dated Spec 99 note names images[].src as a short-lived link to an illustration, with its expires_at (Spec 99:97). It names the allowance that covers the client expiry compare (the offline cache, whose links outlive their lifetime), and says the links persist in the lookup cache (parcel-lookup is not in NOT_PERSISTED, persistFilter.ts:30) and expire within media_signed_url_ttl_seconds.

Web failure:
- In the Picture fill case, a failed load removes the figure and its caption.
- A small client leaf, PictureImg, in ReportPageToggles.tsx does this on the report page only. The preview card and the print row keep the plain img (ReportView.tsx:44).
- PictureImg is added to that module's exports in bindings.json.
- Every web picture node on the report page (the main box, the glance tiles and the Rail tiles) renders through PictureImg, so a failed tile is removed too.

Phone drawing:
- expo-image's Image joins COMPONENTS and mapping.mobile.REPORT. No mobile module imports Image from react-native.
- The picture View loses its ground strip. It becomes 204 px, radius 18, bg-report-stage, with the Image inset 6/4/18 (contain).
- The caption is the existing L.caption chip, filled from images[o].caption only when an image is shown.
- onError removes the Image and its caption chip.
- The tag chip keeps its place and classes on both renderers (reportPage.ts:168, ReportPage.tsx:291); B5's top-left tag is not among the six and is not built here.
- Glance page form (task-532's): a full-width tile 56 px high, radius 10, above the label (B5:375). It uses the class of BUILD_STAGE_LAYOUT.cellThumb (reportPage.ts:356, task-510), as the card's RR-1017 note asks (planner wording, pass 2). cellThumb is reused by reference and not changed; the page tile's empty colour is its own key in REPORT_PAGE_LAYOUT.
- Sheet form: a 72×52 tile, radius 10, at the left (B5:294-295).
- Both forms carry a tile on all eight options. With no picture, the tile shows the box's empty background.
- Number badge: in task-532's title row, before the title, a View 28×28 rounded-full bg-report-amber-soft holding the number part's Text at 14/18 bold text-report-amber-ink (B5:96). The label part becomes the badge's accessibilityLabel ("Option N", spoken, not shown; B5 .vh :42). This retires the visible label task-532 kept until the badge (task-532 card :201).

### 3a. The data

| Set | Report phone | Report desktop | Renovations r1-r5 |
|---|---|---|---|
| set1 interior 2 | rows 1-8, 5b, 6b | rows 1-8, 5b, 6b | desktop; phone = the -final file |
| set2 interior 3 | rows 1-8, 5b, 6b | rows 1-8, 5b, 6b | desktop and phone |
| set3 interior 4 | rows 1-8, 5b, 6b | rows 1-8, 5b, 6b (set3-interior-4storey-report-desktop-20261209-decoded.txt, derived from the stored paste set3-interior-4storey-report-desktop-20261209.txt, sha256 0a940cb9..., RR-1045; the file also carries r1-r5) | phone: 2026-12-07 file; desktop: r1-r5 from the 2026-12-09 file, the most recent (RR-1047 item 3) |
| set4 to set6, corner 2, 3, 4 | rows 1-8, 5b, 6b, r1-r5 | rows 1-8, 5b, 6b, r1-r5 | in the same files |

- Loadable now: 180 files, each under its own key (170 before, plus the 10 option rows of the interior 4-storey desktop set).
- The interior 4-storey desktop r1-r5 rows come from the 2026-12-09 file, the most recent (RR-1047 item 3). The older set3-interior-4storey-renovations-report-desktop-20261207.txt holds the same five keys. It is kept as the earlier version and is never passed to the tool, which renders only the set file it is given (--set). If its files were loaded anyway, the existing duplicate check would refuse them (planner wording under PR485C).
- What shows once the switch is on and he uploads: 24 files (o1 and o2 × interior and corner × 2, 3 and 4 storeys × both frames). Everything else is stored and not drawn.
- Copies of the concept photos are at most 3,000,000 bytes each (decimal), the bucket limit.
- Keys with no saved row:
  - the other roof form of o3, o4 and o8 (he supplies them, RR-1001 item 7). The tuner draws o3 flat, o4 pitched and o8 flat (index.html:1299, :1300, :1304), so the missing forms are o3 pitched, o4 flat and o8 pitched. The flat-or-pitched form names his question text gives (RR-1001 :5310) do not match the tuner for Option 3 (UNVERIFIED which one he means).
  - None left for the interior 4-storey desktop set (RR-1045).
- A missing row draws the empty box at that width, never the other frame (select.ts:102; MF-38 "the ruled empty state (no figure, no caption)").
- The re-paste is data only: no commit, no new card. After his first upload, the orchestrator looks at one real main row on the phone and in the glance tile.
- The 60 side pictures: not this card (VIEW-S is NO TASK; §7). Nothing here waits for them.

### 4. Tests (red first)
C1, red step:
- media-contract.logic:
  - the blueprint kind and roles;
  - rule_keys ⊆ selector ids ∪ {frame};
  - frames and bands joined;
  - :131 retitled and re-pinned to the picture keys of report-images.json;
  - the picture list joins both ways (each option a report-page option id; each house type a building-types.json id, except the one named entry o6/detached_house_laneway_suite (RR-0060, MB-107; owner task-135), which the test pins so only that key passes and which goes when task-135 adds the id; each form a listed word);
  - a band-less concept parses;
  - media-contract.logic.test.ts:126 and :127: to the final property set (C1). Today's values: properties ['alt','file','kind','position','scenario_key'], required ['kind','alt','file'];
  - a partial set is refused;
  - an alt with braces is refused;
  - a post naming none of role, corner, storeys or frame parses.
- admin-media.infra:
  - a today-shaped post inserts and reads main;
  - a role-less post inserts as main with rule NULL;
  - each role inserts with buildRule's rule;
  - a partial set gives 400 naming the missing keys;
  - a main picture naming a set without storeys gives 400;
  - place 6 gives 400 "Place must be 1 to 5";
  - NOT_A_CONCEPT gives 409 with its sentence;
  - a taken blueprint place gives 409 POSITION_TAKEN "That place is already taken for this concept";
  - the duplicate check both ways;
  - a concept delete removes its blueprints first, with one audit row each, and object_removed false on a failed removal;
  - a forced non-23xxx INSERT failure and a forced cascade-delete failure each give 500 with a human message and no raw err.message;
  - the list shows place, kind and set words, asset_id and the link, sorted by the picture-list order;
  - a concept with corner and storeys and no band inserts with a rule holding no band key;
  - verifyAdminAuth is the first statement of both handlers, and each audit row commits with its mutation;
  - rule fields on ad_creative or blueprint, or a scenario_key on a blueprint, give 400 naming the field;
  - SCENARIO at :75 ('detached_house/pitched'), used at :202, :211 and :239, re-pinned to 'o1/detached_house/pitched'.
- admin-media.security: 401 and 403 unchanged; a raw rule refused; a non-uuid concept id gives 400.
- media-assets.db (test stack): arm (g) re-pinned to the new INSERT; a new arm (h); the count at :68 goes from 7 to 8.
- report-image-select.logic: the frame filter both ways; a set naming no frame serves both; frame stripped before the checks; an unknown frame throws; lazy edges, with :140-143 re-pointed.
- Plants: AND role removed; no blueprint-first delete; a raw rule accepted; frame not filtered.

C3, red step:
- report-pictures.logic:
  - o1 storeys is storeys_fit_pitched, and o2 is storeys_fit; null for o3 to o8;
  - a 4-storey interior lot gets the desktop picture of the 4-storey set;
  - a set naming 2 is never served to a lot stating 3;
  - nearest set: a lot whose best fit is 1 storey gets the 2-storey set, 5 or more gets the 4-storey set, and 2, 3 and 4 match exactly;
  - a default is served when no set matches;
  - a key holding only a 2-storey row: a lot stating 3 gets the default or the empty box, never the 2-storey row;
  - a key with no loaded set: the default or the empty box, no throw;
  - a row not computed, or an option not shown, gives no storeys fact;
  - a non-whole storeys value gives null;
  - corner true, false and null;
  - phone and desktop are chosen separately, and a missing desktop stays empty;
  - o3 never receives an o8 row;
  - o3, o4 and o8 read house type plus the roof fact; a null roof reads no key; pitched reads only the pitched key;
  - the rows of two options sharing one rule are each served;
  - each failure is isolated and logged, with no URL;
  - the TTL and expires_at;
  - the SQL reads only report_image and main.
- supabase-report-media-signer.security: the path shape; no .from( except .storage.from(; under src/lib/supabase/; no admin.ts or database import; only pictures.ts imports it; no NEXT_PUBLIC secret; no non-null assertion; a non-main row is never offered to the signer.
- parcels-lookup-page.logic (MAXBLD_WEB_LIVE stubbed true): images and desktop present with picture_facts, absent without; a stray key refused; the fast read and a lookup with no page read no pictures; one bad images entry is dropped and the report is still drawn.
- report-page.ui:
  - below 768 px: h-[204px], radius 18, the stage, the inset img;
  - from md: (768 px): 320 px, radius 16, the desktop source; no desktop file hides the figure there;
  - the contract alt;
  - the caption chip "Not from a survey. Illustrative." only with an image;
  - the title row above the box: 28 px badge, visually hidden label, heart at its right (fe.63);
  - the 3-column glance with a 56 px tile (104 from 768 px) on every option; an option with no picture gets an empty tile with no caption;
  - Rail rows with 72×52 tiles;
  - a 375 px case;
  - the root at 768 and 1100 px;
  - expired draws empty;
  - the error event removes the figure;
  - a failed glance or Rail tile is removed;
  - the caption chip meets 4.5:1 against each stage stop, web and phone;
  - the MF-38 empty-state test (:250) stays green;
  - TODAY_ROOT at :572, and :619 and :636, re-pinned.
- report-page.logic:
  - B4 is in frames, and the MF-38 B4 test (:706-711) is rewritten in C3 to read B4 from frames. The frames entry's why keeps MF-44, MF-22 and caption_default. It says the page caption is picture.caption (RR-0989);
  - A4 closed;
  - eight number parts;
  - C3: report-page.logic TG4 (:278-282): 63 → 61, PINNED loses summary: 1 and options: 1;
  - TG3 PINNED_OWNERS (:197) loses 'task-485' (9 → 8), title :202 "pinned 8";
  - TG3b (:235-258) holds unchanged at 24 and 12;
  - P1 holds;
  - a planted "NO TASK: ..." tag stays refused.
- report-schema.logic E-GAP: the count sentence (:306, today "118 gaps, 94 with a task, 24 NO TASK, 12 task-132 retirements and 16 not a gap, over 146 rows.") and :308 (146), re-pinned once in C4 from the regenerated table. The expected value is 116 / 92 / 24 / 12 / 16 over 144 rows (UNVERIFIED until regenerated).
- report-pictures.property (new, fast-check): the clamp keeps a fact inside the declared bounds and leaves an in-range fact unchanged; buildRule keeps rule_keys order.
- report-pictures-render.logic: parseSet on each file form; every report-frame row to one key; the roof follows the drawn piece; mock-stage and animation rows refused; rule and alt words; the stops; the Option 3 check; no browser import at module load.
- Phone (outside the related run; the task-532 lane ran its phone red with the phone runner, red evidence c1-phone-red.txt):
  - reportPage.behaviour: the Image accessibilityLabel is the alt; caption only with an image; no ground strip; box 204, radius 18; onError removes the Image; the route hook drops an expired image (useParcelLookup.test.ts); the caption goes with a failed Image; a tile on every glance item (56 px) and sheet row (72×52); the phone schema keeps images; the badge with its spoken label.
  - mobile surfaceRenderer.smoke: an Image node renders through COMPONENTS, and no mobile module imports Image from react-native.
  - reportScreens.golden :282 gains 'Image'.
- surface-conformance: :900 gains 'Image'. MOBILE_PARTS (:813) gains a dated expo-image entry citing RR-0922 (3), red first in C3. In the same file, a new expo-image importer test in the SvgXml form (E11). It checks that the importers are exactly SurfaceRenderer.tsx.
- Plants: storeys ignored; desktop served for phone; an ad_creative path signed; an expired image drawn; Option 3 equal to Option 8 accepted; the caption drawn with no image; a null roof serving a form; the nearest-set step removed (a 5-storey lot then gets the default).

Pins (trap 7), each moved once:
- media-contract :126, :127, :131;
- admin-media.infra :75 (:202, :211, :239);
- db :68;
- select :140-143;
- F02 95, census twin, consumer-parcel-lookup :153;
- reportScreens :282 and conformance :900;
- TG3 :197/:202, TG4 :278-282, E-GAP :304-308;
- report-page.ui :572, :619, :636;
- the MF-38 B4 test :706;
- migration-341-media-assets-picture-role.infra :93 and :94 (the INSERT column list; C1 red, C2 green);
- fix-tune.logic :81 and :84;
- report-colours.logic :42 and :46 (MAP and the phone twin gain the three stops; C3 red, C4 green);
- MOBILE_PARTS (surface-conformance :813);
- REPORT_RENDERER_PIN (surface-conformance :42-66), re-measured per file with a dated comment;
- the MF-38 caption test (report-page.ui :257-272), re-pointed in C3 to the option-id key and picture.caption. caption_default stays for the preview card and the print row (ReportView.tsx), and core.ts's scenario-keyed image items become option-keyed;
- The props goldens, which change in the box class and the summary tile. Today five move: page_v21, page_all_null, page_no_ad, page_not_evaluated, page_option_hidden (.mobile.json; task-532 card :447);
- the admin goldens; the src-sql-ledger rows.
- report-record.infra and parcel-lookup-gate.infra stay unchanged.

Kept green with no edit: render-smoke.logic, contract-binding.logic, binding-standard.logic, admin-media.golden, report-image-select.regression, report-image-lot-band.property, web-landing.ui, report-view.ui, report-favourite.logic (:67, :69), reportScreen.mount.behaviour, web-daylight.logic, report-no-maths.logic (PictureImg and the expiry checks hold no number) and report-mobile.logic (read after the C4 props rewrite).

### 5. Commits, gates, order, generated outputs, size
- C0: prereg-MF-130-1.json and panels/MF-130.json, committed alone with the card.
  - The round is the next free id after round-268, claimed by mkdir at launch (UNVERIFIED which).
  - rules[] holds FE-15, FE-18, FE-31, FE-34, FE-41, FE-42, FE-54, FE-61 and FE-63, all RULED. FE-46 is not named: it is OWED, and task-532 commit 0 was refused for it (route-p532-fe46.txt).
  - The totals are copied by script from the newest prereg.
- C1 (red): the C1 tests are staged alone. The pre-commit related run refuses the commit. The failing lines go to docs/reports/red-evidence/MF-130/c1-red.txt; nothing lands. media-assets.db is made red by test:db on the test stack.
- C2 (green): the C1 tests plus §2 code and its generated outputs, through the real hooks.
- C3 (red): the C3 web tests are staged alone and refused (c3-red.txt). The phone tests are made red by the phone runner from mobile/ before the code (c3-phone-red.txt).
- C4 (green): §2a, §3 and §6 code, the page table and the generated outputs.
- Gates:
  - C1 to C4 also run mobile-typecheck and mobile-tests (.husky/pre-push-checks.sh:12-13) by hand; no phone build is claimed.
  - C2 and C4 run the related-tests step for select.ts, contract.ts, project.ts, read-stored.ts, core.ts and pictures.ts.
  - C4 runs src/tests/surfaces/mcfront-proof.infra.test.ts and records canaries a to d from it; e and f stay with their owners FE-25 and FE-26, as the file lists (OWNED_ELSEWHERE, :27).
  - Before each green step (C2, C4) the lane writes a 5 to 10 item self-skeptical checklist in its report (00_engineering_standards.md:288).
  - Then the station, the output review and the close.
- Generated outputs:
  - C2:
    - node scripts/analysis/src-sql-ledger.mjs --write;
    - node scripts/violations/generate-surface-registry.mjs --emit-descriptors, then the plain run, then --check;
    - npm run system-map;
    - by hand: census, admin goldens, witness catalog.
  - C4:
    - node scripts/surfaces/_schema/seed-report-v2.mjs --write;
    - node scripts/analysis/report-schema.mjs --write;
    - npx tsx scripts/surfaces/report-page-capture.ts, then --check (it runs before the props writer, because report-mobile.logic reads the props goldens byte for byte);
    - the props member by the scratch reportProps run (the REPORT_PROPS_WRITE mode);
    - src-sql-ledger.mjs --write; npm run system-map;
    - the F02 descriptor and census twin by hand.
- What the fold must re-run (Spec 137 §7.4; backlog-fold.mjs does this): generate-surface-registry, the rule-lists page, the system map, seed-report-v2, report-schema, report-capture and report-page-capture, each with --check, plus the station run it prints.
- Landing order:
  - task-97, task-531, task-510 and task-191 have folded (c1a279537, 78a29bc63, 27736e4e5, d95d21e46);
  - if task-132 folds first (RR-0992), the lane re-reads every file task-132 changed that this plan cites, and its roof-word reader;
  - the lane re-greps every pin at launch;
  - after a task-366 fold, the lane re-computes the §7.6 hash and re-reads the 137_mcqueue.md, 08_agents.md and rule-lists cites;
  - at launch the lane counts media rows still under an old key, read only;
  - the second folder resolves hand files in a merge commit (Spec 137 §7.4).
- Size (RR-0968):
  - Part 1 (C2, admin and chooser): about 75,000 characters.
  - Part 2 (C4: server, signer, phone, notes): about 88,000.
  - Part 3 (C4: web, page table, tool): about 70,000.
  - Total about 233,000. Each part is under the 120,000 lens bound. The size decision is the orchestrator's under RR-0968, once per card. These figures are a GUESS from the v8 file-by-file estimate, about 3 lane sessions (GUESS).

### 6. Layout: the six, each with one home

| # | Item (RR-0989) | Web | Phone |
|---|---|---|---|
| 1 | Picture box, radius, no dark box | Here: 204, radius 18, stage gradient (three new report-* tokens for B5:88's stops #fbf9f4, #f2ede4 and #e6dfd2, in globals.css, in MAP of report-colours.logic and in mobile/tailwind.config.js); from 768 px 320, radius 16; insets 6/4/18 and 12/16/24 (B5:87-91, :261) | Here: 204, radius 18, bg-report-stage |
| 2 | Title above the picture | Here: badge 28 px (amber-soft, amber-ink), title, label visually hidden, heart at the right (B5:95-96, :262; fe.63) | task-532 row (built); badge here |
| 3 | Caption chip and wording | Here: "Not from a survey. Illustrative.", 13/18 report-soft, bottom right (B5:93) | Here: L.caption |
| 4 | Side box and its tiles | Here: Rail rows with 72×52 tile, radius 10 (B5:294-295); root max 688 from 768 px; 1100 grid minmax(0,1fr) 320, max 1120, gap 64 (B5:255, :271); A0's why updated | None on the phone |
| 5 | Summary layout | Here: 3-column glance, 56 px tile above (104 from 768 px) (B5:371-387); heading kept (fe.41) | task-532 forms (built); tiles here (56 px page form, 72×52 sheet form) |
| 6 | Tiles on Options 5 to 8 | Here | Here |

Layouts:
- 375 px: one column, box 204, glance 3 columns, no Rail.
- 768 px: column up to 688, box 320 with the desktop frame (B5:714, :1094), tiles 104.
- 1100 px: Rail with 72×52 tiles.
- The 768 px rules use the md: prefix; the 1100 px rules keep min-[68.75rem], as ReportPage.tsx does.
- Phone: phone frame only.
- Admin: at 375 px the form stacks and the list scrolls sideways; at tablet and desktop the list gains the new columns.

Words:
- The empty state is MF-38's "the ruled empty state (no figure, no caption)".
- The caption is B5's "Not from a survey. Illustrative.", page-text key picture.caption.
- The badge words are the eight number parts' page texts "1" to "8"; the spoken label is the existing label part.
- The empty tile has no words.
- A load error and an expired link show the same declared empty state.

Files shared with task-532: task-532 has folded. This card edits its title row, glance forms and picture keys in ReportBinding.tsx and reportPage.ts on top of it, and re-writes the five props members.

### 7. Not built here
- task-525: the concepts carousel as B5 draws it, with an existing component (RR-1011 item 2, RR-1012 item 2); See blueprint; selectConcepts; the cache key and right-sized files (RR-0923 (b)); the three box frames and the cover-shadow question (task-532 REPORT.md :21).
- VIEW-S, From the side (RR-1005; FE-42 note (3)): NO TASK as task-535 tagged it (report-page.json:106). The 60 tuner side rows and their label places (RR-1012, RR-1013, RR-1015, RR-1029) are not loaded or drawn here. They go to task-525 by dated note (RR-1018).
- The inner "Other roof form" blocks: their ROOF owed entries stay with task-132 (o3, o4); the o8 row reads NO TASK and names the engine card task-186 (task-187 is DROPPED). This card stores both roof keys.
- task-138: binding Option 7's storeys and choosing the main pictures of Option 7 and r1-r5 once the Option 7 user inputs are calculated, and drawing the renovation pictures stored here under o7 keys (RR-1047 item 1, RR-1048 (a)). task-525: their side pictures. task-537: the top views drawn during the renovation animation (RR-1048; RR-1018). The notes of 2026-12-09 on those cards carry the parts.
- task-132: the page-table items task-532 handed it (task-532 REPORT.md :20).
- B5's other wide-screen web rules (cover card, type sizes, tile look): task-525, by dated note (RR-1018).
- Owed elsewhere:
  - Pictures in the pdf and the admin preview (the MF-44 row line; O-1 b; no producer while MAXBLD_WEB_LIVE is false).
  - The link lifetime setting and the witness recapture (RR-0477).
- Not built: style as a stored field; a dependent admin select (ruling (h)); bulk loading; suite and renovation storeys; frontage-band uploads (RR-1012 item 1, "in the future"); labels on main pictures (RR-1013); the batch import that turns saved concept file names into rows (RR-1065, RR-1066, RR-1067 item 1; task-126); a store that holds only a reference (RR-1071 item 2: not now; RR-0923 (c) "waits for the cloud move").

### 8. Joins, and Option 3 against Option 8
- task-125 is joined: its selector half is task-502's work plus the frame here. task-126 is joined. task-289 is independent.
- o3 is served only from keys starting o3/; a test proves o3 never receives an o8 row.
- The tool refuses equal stills, or an Option 3 still with a rear block (RR-0924, RR-0983).
- The tuner's o3 still lists b1 and b2 (index.html:1299). Read at index.html:1331-1346 (sha256 106eeb8a): the tuner's Option 3 still always drops b1 and b2, so the Option 3 check passes on every o3 row.

### Acceptance
The card's Acceptance Criteria list is replaced by this list at lock.
1. A main picture is chosen by role, option and house type (roof form, suite storeys or renovation scenario), then corner lot, then storeys, in its frame (RR-0877, RR-0915, RR-0991, RR-0994, RR-0995, RR-0986 (3)). A concept carries corner, storeys and an optional lot-size band; style is not a selector.
2. The blueprint load, refusals and cascade delete work as in v6.
3. The storeys that choose a picture are the storeys of the option's best-fit max build, which the option states (its From the side line's field; RR-1044, RR-1045, RR-0632):
   - a lot stating 3 never gets a set naming 2;
   - a best fit below the lowest declared set takes the lowest, and one above the highest takes the highest (today 1 takes 2, and 5 or more takes 4; RR-1047 item 2, RR-1071 item 1); a declared count with no loaded row gets the default or the empty box;
   - an option stating none gets only a set naming none;
   - the default is the fallback (MF-38); with neither, the box is empty;
   - an unknown corner matches no corner set.
4. The phone app always shows the phone frame. The web shows the phone frame below 768 px and the desktop frame from 768 px. A width with no file for its frame shows the MF-38 empty state, never the other frame's picture.
5. The web and the phone draw the six as §6 assigns them, proven on fixtures with one row planted and on a lookup-flow test with MAXBLD_WEB_LIVE stubbed true. No served lot shows a picture until the switch is on and the operator has uploaded.
6. The page table changes only as follows:
   - A4 and B4 closed;
   - eight number parts;
   - the A0 frame's why.

   The response fixtures and the page response goldens are byte-identical in their response members. The five props goldens change only in the option picture box class (h-[240px] to the 204 px class on every option node, with radius 18 and the stage colour), the removed ground strip, the badge in every option title row (RR-1018 item 3), the 56 px tile on every glance item (the card's RR-1017 note; BUILD_STAGE_LAYOUT.cellThumb) and the 72×52 tile on every sheet row (RR-0989), and the page view member that report-page-capture.ts rewrites for the number parts (RR-0989).
7. A picture failure never fails the report. A file that fails to load is removed (web and phone).
8. Every saved report-frame row (1 to 8, 5b, 6b, r1 to r5; corner and interior; phone and desktop) comes from the tuner's own still through report-pictures.ts and is stored under its own picture key. The manifest carries the tuner page's sha256. Option 3's still differs from Option 8's and holds no rear block.
9. The executable McFront proof canaries a to d pass in mcfront-proof.infra.test.ts (FE-15), run at C4; e and f stay with their owners FE-25 and FE-26.
10. The admin library offers each picture place from the closed list, in words, and lists each picture's place, kind and set in words, sorted by option, then house type, then form (RR-0991).
11. On Options 3, 4 and 8 both roof forms can be loaded, and the main box reads the form that leads on the lot (roof_form_headline). While that word is not bound, the box shows the MF-38 empty state (RR-0994 (1), RR-0995).

### Questions
- Q-1, Q-a, Q-b, Q-2, Q-3, Q-A and Q-B are answered: RR-0991; RR-1001 item 7; RR-0994 (2); RR-0989 with B5:714, :1094, :798; the reading of RR-0990 (:5249); RR-0968; the task-532 lane's phone red run.
- Q-C and the side views: the five open items of the v8 hand-back are answered by rule (grounder Sonnet-Rule-P485Q): the side pictures and B5's other wide-screen web rules go to task-525 by dated note (RR-1018); the key spellings are an orchestrator decision under Spec 126:78; no split card (RR-0544, RR-1018, RR-0968); which Option 3 roof form he still owes is data only.
- Q-F: answered by RR-1047 item 3, "the most recent": the 2026-12-09 interior 4-storey desktop r1-r5 rows are used; the 2026-12-07 file is kept as the earlier version.
- Nearest set and half storeys: a non-whole fact is made null, as the page prints nothing for it, so it gets only a set naming none; a best fit of zero is not possible (RR-1069); Option 7's count is for task-138's plan.
- Q-I is answered by RR-1071 item 1: the page states its own best-fit count and shows the nearest set's picture, and the mismatch is acceptable.
- RR-1065 (concepts): the option in the file name, the export under 3 MB and the batch import are answered by RR-1067 items 1 to 3. RR-1067 item 4 is answered by RR-1071 item 2: files stay in the store.
- RR-1066: the batch import is built (RR-1067 item 1), on task-126 (the plan grounder confirms the card).

### UNVERIFIED
- a transparent background for the stills;
- whether the corner rows are final ("Not saved yet" header);
- whether dev has picture rows;
- which seed outputs move;
- the round id;
- the size figures;
- the E-GAP numbers before regeneration;
- which o3 roof form he still owes.

Superseded plan review round 1: 63 folded, 0 task, 14 ruling, 22 wontfix, 0 pile; grounder docs/reports/reviews/task-485/GROUNDER-PLAN.md; triage docs/reports/reviews/task-485/TRIAGE-PLAN.md
Superseded round 1 plan-compliance-inc-1#1 HIGH folded The five props golde
Superseded round 1 plan-compliance-inc-1#2 HIGH folded Both renderers find
Superseded round 1 plan-compliance-inc-1#3 HIGH folded A post naming any of
Superseded round 1 plan-compliance-mobile-90#1 HIGH folded The five props golde
Superseded round 1 plan-compliance-mobile-90#2 HIGH ruling RR-0922
Superseded round 1 plan-compliance-mobile-90#3 MED folded expo-image's Image j
Superseded round 1 plan-compliance-mobile-90#4 MED folded Role defaults to mai
Superseded round 1 plan-compliance-mobile-98#1 HIGH ruling RR-0922
Superseded round 1 plan-compliance-mobile-98#2 HIGH folded a role-less post ins
Superseded round 1 plan-compliance-mobile-98#3 MED folded C1 to C4 also run mo
Superseded round 1 plan-compliance-mobile-98#5 MED folded the task-518 form (c
Superseded round 1 plan-compliance-mobile-99-p1#1 HIGH ruling RR-0922
Superseded round 1 plan-compliance-mobile-99-p1#2 MED folded A dated Spec 99 note
Superseded round 1 plan-compliance-mobile-99-p1#3 MED folded rewritten in C4 by t
Superseded round 1 plan-compliance-mobile-99-p2#1 HIGH ruling RR-0922
Superseded round 1 plan-compliance-mobile-99-p2#3 MED folded No served lot shows
Superseded round 1 plan-compliance-ms-1#1 HIGH ruling RR-0922
Superseded round 1 plan-compliance-ms-1#3 HIGH folded The response fixture
Superseded round 1 plan-compliance-plan-protocol#2 HIGH ruling RR-0922
Superseded round 1 plan-compliance-plan-protocol#4 MED folded their ROOF owed entr
Superseded round 1 plan-compliance-plan-protocol#5 MED folded The response fixture
Superseded round 1 plan-compliance-step-132#1 HIGH ruling RR-0922
Superseded round 1 plan-compliance-step-132#2 MED folded their ROOF owed entr
Superseded round 1 plan-compliance-surface-136#1 HIGH ruling RR-0922
Superseded round 1 plan-compliance-surface-136#3 HIGH folded a main picture namin
Superseded round 1 plan-engineering-eng-all#1 MED folded a pure buildRule tha
Superseded round 1 plan-engineering-eng-all#2 MED folded a forced non-23xxx I
Superseded round 1 plan-error-paths#2 MED folded groups rows by scena
Superseded round 1 plan-error-paths#4 MED folded The whole read (quer
Superseded round 1 plan-error-paths#8 MED folded Both clients compare
Superseded round 1 plan-ux#1 HIGH ruling RR-0989
Superseded round 1 plan-ux#2 MED folded The refusal sentence
Superseded round 1 plan-ux#3 MED folded This deletes the con
Superseded round 1 plan-ux#4 MED folded draws the empty box
Superseded round 1 integration#1 HIGH folded So NO TASK can be fo
Superseded round 1 integration#2 HIGH folded C3: report-page.logi
Superseded round 1 integration#3 MED folded rewritten in C3 to r
Superseded round 1 integration#4 HIGH folded report-schema.logic
Superseded round 1 integration#5 HIGH folded In the same file, a
Superseded round 1 integration#6 MED folded media-contract.logic
Superseded round 1 integration#7 HIGH folded Each F08 contract de
Superseded round 1 integration#8 HIGH folded 95 becomes 102, and
Superseded round 1 integration#9 MED folded the lane re-greps ev
Superseded round 1 reality-check#1 HIGH folded (a) the scenario def
Superseded round 1 reality-check#2 HIGH folded o1 storeys is storey
Superseded round 1 reality-check#3 MED ruling RR-0989
Superseded round 1 reality-check#4 MED ruling RR-0989
Superseded round 1 reality-check#5 MED folded schemas.ts ReportPag
Superseded round 1 reality-check#6 MED folded Before any upload, o
Superseded round 1 reality-check#7 MED folded The response fixture
Superseded round 1 reality-check#8 MED folded Its own setting is o
Superseded round 1 reality-check#9 MED folded The upload form stay
Superseded round 1 reality-check#14 MED ruling RR-0989
Superseded round 1 regression#1 HIGH folded accepts a task list
Superseded round 1 regression#2 HIGH folded a today-shaped post
Superseded round 1 regression#3 HIGH folded It first drops main
Superseded round 1 regression#4 MED folded mobile surfaceRender
Superseded round 1 regression#5 MED folded The frames entry's w
Superseded round 1 regression#6 MED ruling RR-0989
Superseded round 1 regression#7 MED ruling RR-0923
Superseded round 1 regression#8 MED folded A lot the meter then
Superseded round 1 regression#9 MED folded PictureImg is added
Superseded round 1 regression#10 MED folded a default is served

Plan review round 1: 76 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-485/GROUNDER-PLAN.md; triage docs/reports/reviews/task-485/TRIAGE-PLAN.md
plan-compliance-inc-1#1 HIGH folded Q-I is answered by R
plan-compliance-inc-1#2 HIGH folded C4 runs src/tests/su
plan-compliance-inc-1#5 HIGH folded in MAP of report-col
plan-compliance-inc-1#6 HIGH folded the kind in words (M
plan-compliance-mobile-90#1 HIGH folded Q-I is answered by R
plan-compliance-mobile-99-p1#1 HIGH folded the highest of the k
plan-compliance-mobile-99-p1#2 HIGH folded Q-I is answered by R
plan-compliance-mobile-99-p1#3 MED folded It names the allowan
plan-compliance-mobile-99-p1#6 MED folded the badge in every o
plan-compliance-mobile-99-p2#2 HIGH folded Q-I is answered by R
plan-compliance-mobile-99-p2#4 HIGH folded C4 runs src/tests/su
plan-compliance-mobile-99-p2#6 MED folded the badge in every o
plan-compliance-ms-1#1 HIGH folded Q-I is answered by R
plan-compliance-ms-1#2 MED folded files stay in the st
plan-compliance-plan-protocol#1 MED folded the badge in every o
plan-compliance-plan-protocol#3 HIGH folded a band-less concept
plan-compliance-plan-protocol#4 HIGH folded C4 runs src/tests/su
plan-compliance-step-132#1 HIGH folded a band-less concept
plan-compliance-step-132#2 HIGH folded Q-I is answered by R
plan-compliance-step-132#4 HIGH folded the kind in words (M
plan-compliance-step-132#5 HIGH folded C4 runs src/tests/su
plan-compliance-step-132#6 MED folded stops on any differe
plan-compliance-surface-136#3 HIGH folded Q-I is answered by R
plan-compliance-surface-136#5 MED folded the badge in every o
plan-engineering-eng-all#1 MED folded verifyAdminAuth(requ
plan-engineering-eng-all#3 MED folded calls logError(tag,
plan-error-paths#2 HIGH folded renders through Pict
plan-ux#2 HIGH folded the kind in words (M
plan-ux#3 HIGH folded onError removes the
plan-ux#4 HIGH folded The confirm sentence
plan-ux#5 MED folded A rule-less row show
plan-ux#6 HIGH folded renders through Pict
plan-ux#8 MED folded an option with no pi
integration#1 HIGH folded migration-341-media-
integration#2 HIGH folded The seven names are
integration#3 HIGH folded in MAP of report-col
integration#4 HIGH folded MOBILE_PARTS (:813)
integration#5 MED folded report-no-maths.logi
integration#6 MED folded after a task-366 fol
integration#7 MED folded task-126 (the batch
regression#2 HIGH folded the fast read (fast=
regression#3 MED folded Each images entry pa
regression#4 MED folded The phone compares i
regression#5 MED folded cellThumb is reused
regression#6 MED folded The tag chip keeps i
regression#7 MED folded the MF-38 caption te
regression#9 MED folded REPORT_RENDERER_PIN
regression#10 MED folded The order is in the
regression#11 MED folded a 23514 from the mig
reality-check#1 HIGH folded the option is shown
reality-check#2 MED folded A non-finite or non-
reality-check#3 MED folded The Option 3 picture
reality-check#4 MED folded A customer lookup re
reality-check#5 MED folded addon_storeys_fit is
reality-check#6 MED folded takes the form token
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

DATED NOTE 2026-12-08 night (board record by the orchestrator): PLAN-485-v7 posted as the planner handed it back (read at board head ec208dbf5; saved at ~/Buildo-scratch/lanes-20261209/plan485/PLAN-485-v7.txt), replacing v6 whole: the board moved under v6 (folds of tasks 502, 523, 522, 188, 519, 527, 79, 521, 526) and the operator ruled RR-0979 to RR-0989. The title, Description, acceptance criteria 1 to 9 and the Files line are the planner's texts, placed through the card tool; the first Files path is the card file's real name after the title change. The queue id is MF-130 (MF-129 is task-97's; claimed in ~/Buildo-scratch/ids/MF-130). Dependencies: task-520 removed (RR-0980, operator, verbatim: "485 first"), task-97 added (shared files; this card launches after task-97 folds). The label PLAN-NEEDS-REFRESH stays until the plan review of v7 is ruled. The plan's questions Q-B, Q-C and fact D go to the operator; Q-A (review size) is the orchestrator's under RR-0968.

DATED NOTE 2026-12-08 night (board record by the orchestrator): PLAN-485-v7.2 placed as the planner handed it back (saved at ~/Buildo-scratch/lanes-20261209/plan485/PLAN-485-v7.2.txt), replacing v7. The review tool refused a new round on v7 because round 1's folded findings were no longer in the plan (08_agents.md:346; rule-lists.mjs:831). v7.2 carries 72 of the 99 round 1 folds word for word; 27 are superseded and listed with their reasons (SUPERSEDED-485.txt beside the plan). A plan route grounder (Sonnet-Rule-PR485; route-pr485.txt.last beside the plan, sha256 c995295f5f70f6078762da0d2df608c3d1d2a54d3a298536d5c5da01c9611d4f) ruled how round 1 closes: each superseded HIGH or MED by an operator ruling or a re-quote of the same fold judged by a separate grounder, each LOW by a reason; a planner's own design choice closes none. Decision records 366 to 368 written for RR-0922, RR-0923, RR-0989. Two points wait for the operator (the plan's Q-1, the stored picture key; Q-3, task-520 after task-485), so round 1's outcomes are not re-issued yet and no new round is started. The acceptance criteria and Scope item 6 are the planner's v7.1 texts. The round 1 block below the plan is the tool's own, unchanged.

Dated note 2026-12-09 (orchestrator; RR-1017, operator, verbatim: "yes they shouldbe the same", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5401; RR-1018 :5409; PLAN-510-v2):
- task-510 draws the loading screen's last frame with the page cover's own keys, by reference in mobile/src/constants/reportPage.ts. It adds BUILD_STAGE_LAYOUT.cellThumb, `h-[56px] w-full overflow-hidden rounded-[10px] bg-report-sky`, the 56 px glance picture as Small Pages v8 draws it (what-we-checked-demo.html:95).
- When this card adds the glance picture tile to the page (task-532 plan section H), it uses the same class, and preferably the same key. That way the page cover and the loading cover stay the same.
- If task-510 folds first, this card re-reads reportPage.ts and ReportBinding.tsx after that fold. The second to fold merges by Spec 137 section 7.4.

2026-12-10 taken on the board at lane launch (lane mcreport485, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport485, branch wf2/mcreport485), RR-0240

2026-12-10 lane mcreport485, records commit (C0, MF-130): prereg-MF-130-1.json (round 272, claimed in ~/Buildo-scratch/ids/round-272 at launch) and docs/reports/panels/MF-130.json, CoA totals copied by script from prereg-MB-121-1.json (round 271, the newest prereg on this tip). rules[] FE-15, FE-18, FE-31, FE-34, FE-41, FE-42, FE-54, FE-61, FE-63, all RULED; FE-46 not named (OWED). Launch reads: task-132 is RUNNING, not folded, so o3 and o4 read no roof word here; the count of media rows under an old key needs a database read, which this lane does not make (owed to the orchestrator, read only).

2026-12-10 lane mcreport485, C1 red: the C1 tests (media-contract.logic, admin-media.infra, admin-media.security, report-image-select.logic, migration-341-media-assets-picture-role.infra, db/media-assets.db) staged alone with this file; the pre-commit related run refuses them (docs/reports/red-evidence/MF-130/c1-red.txt). media-assets.db runs only on the test stack (owed to the orchestrator; this lane makes no database call).

2026-12-10 lane mcreport485, C2 green: the picture place list (report-images.json picture_keys, frames, storey_sets), the blueprint kind and roles in media-contract.json, buildRule (src/lib/media/rule.ts), the upload, delete and list changes, the frame filter and lazy edges in select.ts, the F08 census, descriptors, contents and admin goldens, the src-sql ledger, the witness catalog, the 127 outputs. Gap: the confirm form's help cannot vary by row within the Files line (FormBinding has no per-row help and MediaPageClient.tsx is not on the line), so the sentence by kind is shown in each list row (When deleted); the confirm form keeps its general sentence.

2026-12-10 lane mcreport485, C2 fix after STATION FAIL on 165754ba6 (5 tests: SV-SBIND orphan content keys, SV-DESC option values must be [a-z0-9_]+, render-smoke expects kind as the first field, and the McFront proof control and surface-validate that read the same arms): the server display words move from the admin content files to report-images.json admin_words; the picture place field stays a text field (a select cannot carry the oN/house/form values), kind stays first; the list shows each place in words.

2026-12-10 lane mcreport485, C2 fix 2 after STATION FAIL on 81c1b848f (3 tests): the list's Kind column shows the kind of picture (role_display under admin_media.col.kind, render-smoke reads col.kind); surface-conformance's string pin 683 -> 710. BLOCKED for the station: src/tests/surfaces/surface-validate.logic.test.ts:112 pins 'S-sbind ok (26 surfaces, 683 strings)' and is not on the Files line (check-task-files refuses it); the card's Files line needs that path, or the station stays red on this one pin.

2026-12-10 lane mcreport485 session 2, Files line: src/tests/surfaces/surface-validate.logic.test.ts is added to the single Files line (nothing else in the body changes), by the orchestrator decision of 2026-12-10 (MORNING-DECISIONS.md, 'Orchestrator decision 2026-12-10 (not a ruling): task-485 Files line, one more count pin'; not a ruling). The hook refused the re-pin with: 'check-task-files: src/tests/surfaces/surface-validate.logic.test.ts is outside the Files: line of task-485 (Files: ...). Declare it on the task or move it to its own task.' (scripts/hooks/check-task-files.mjs:72). Its S-sbind pin moves 683 -> 710 strings, the count surface-conformance.logic.test.ts:307 already holds since e3aadd231.

2026-12-10 lane mcreport485 session 2: STATION PASS on 29b5ba5cb (the surface-validate re-pin). C3 part A red: report-pictures.logic, report-pictures.property, supabase-report-media-signer.security and the picture block of parcels-lookup-page.logic, staged alone with this file; the related run refuses the commit (evidence docs/reports/red-evidence/MF-130/c3a-red.txt, landed with the green).

2026-12-10 lane mcreport485 session 2, C4 part A green: src/lib/report-projection/pictures.ts (picture facts, nearest set, picture place, one read, phone and desktop separately, one signing batch, one deadline, logged failures), src/lib/supabase/report-media-signer.ts (server-signed report_image links only, RR-0923 (a)); project.ts returns picture_facts beside the response; read-stored, report-compute and report-record carry it; lookup-flow injects page.images by option id (not on the fast read); core.ts ViewImage + expires_at and desktop; the lookup's strict images record; F02 field_whitelist 95 -> 102 and its census twin; fix-tune pins; page text picture.caption and the regenerated presentation; src-sql ledger. Differs from the plan: an option gets an images entry only when its phone-framed picture is chosen and signed; a desktop-only option shows no picture at 768 px and wider (ViewImage's phone fields are required).

2026-12-10 lane mcreport485 session 2, C4 part A correction before the commit: the caption the pictures carry is the existing page text lotview.caption ('Not from a survey. Illustrative.', the words B5:93 draws), not a new picture.caption key: the new key moves the report content sha and with it 72 report-capture goldens under src/tests/fixtures/surfaces/report/, which are off the Files line. Listed for the grounder as a difference from the plan.

2026-12-10 lane mcreport485 session 3, Files line: src/tests/fixtures/surfaces/report/ (the 72 report-capture goldens) is added to the single Files line (nothing else in the body changes), by the orchestrator decision of 2026-12-10 (MORNING-DECISIONS.md, 'Orchestrator decision 2026-12-10 (not a ruling): task-485 Files line, the report capture goldens'; not a ruling). The folder was off the line by the hook's own parser (filesEntries, scripts/analysis/rule-lists.mjs:261, 88 entries); the hook's refusal form for it is: 'check-task-files: src/tests/fixtures/surfaces/report/<file> is outside the Files: line of task-485 (Files: ...). Declare it on the task or move it to its own task.' (scripts/hooks/check-task-files.mjs:72). The goldens are re-stamped only by their tool (report-capture.ts --write, then --check), in the commit that moves the page texts.

2026-12-10 lane mcreport485 session 3, Files line: mobile/src/components/surfaces/BuildAnimation.tsx is added to the single Files line (nothing else in the body changes), by the orchestrator decision of 2026-12-10 (MORNING-DECISIONS.md, 'task-485 Files line, BuildAnimation.tsx'; basis RR-0570; not a ruling), after grounder Sonnet-Depart-G485's ruling: the stage's own COMPONENTS table (BuildAnimation.tsx:42) must equal mapping.mobile.REPORT (surface-conformance C-8m), so when Image joins that list for the option pictures (RR-0922 (3)) the stage's table lists Image too (listed, not drawn).

2026-12-10 lane mcreport485 session 3, C3 part A red redone (departure ruling 8, grounder Sonnet-Depart-G485, its stub method accepted with conditions): the four test files run by the related run against signature-only stubs of pictures.ts and report-media-signer.ts (never staged; real files copied back and byte-checked equal to HEAD): 24 assertion failures over three files; parcels-lookup-page.logic stays green on the stubs and is recorded as a survive-the-fix lock. The session 2 typecheck-only refusal is superseded and invalid (docs/reports/red-evidence/MF-130/c3a-red.txt).

2026-12-10 lane mcreport485 session 3, C4 phone part green: expo-image's Image joins the REPORT list (bindings.json, the renderer's COMPONENTS with cssInterop, the stage's table, listed only); the option picture box 204 / radius 18 / stage, the contained Image spoken by its alt, the caption chip only with a picture (a derived ref to the server's words), no ground strip; a failed load drops that option's picture (picture_failed, host state); the 28 px number badge when a number part exists (the label part its spoken name); a 56 px tile (BUILD_STAGE_LAYOUT.cellThumb) on every glance item and a 72 x 52 tile on every options sheet row; the phone schema's lenient images record; the route hook drops an expired picture (dropExpiredImages). The five props goldens rewritten by the REPORT_PROPS_WRITE mode. Red: docs/reports/red-evidence/MF-130/c3-phone-red.txt.

2026-12-10 lane mcreport485 session 3: STATION FAIL on 2e0dc9798 (2 tests: fix-tune.logic D15 and search-reports-left.logic A.6 (e) read the entitlement contract's call-site cite useParcelLookup.ts:354, which the expiry wiring moved to :357). Fix: the wiring is one expression in the return (liveDataOf, defined at the end of the file), so useParcelEntitlement stays at :354 and no descriptor cite moves.

2026-12-10 lane mcreport485 session 4, departure ruling 6 (desktop-only) red: report-pictures.logic and parcels-lookup-page.logic gain the desktop-only cases (an entry with the desktop member and no phone fields; the strict schema accepts it and refuses an entry with neither frame); staged alone against the HEAD code and refused by the related run (docs/reports/red-evidence/MF-130/c4-r6-red.txt).

2026-12-10 lane mcreport485 session 4, departure ruling 6 green (server half): ViewImage's phone fields optional (core.ts); readAndSign keeps each frame on its own, so a desktop-only option is an entry with the desktop member alone and an option is left out only when neither frame is signed (pictures.ts); the strict lookup schema takes the phone fields all three or none, with at least one frame (lookup types.ts). The phone schema drops a desktop-only entry (survive-the-fix lock in reportPage.behaviour). The web half (desktop from 768 px, nothing below) lands with the web drawing.

2026-12-10 lane mcreport485 session 4, departure rulings 1 and 2 red: media-contract.logic gains the picture place help built from picture_keys (every key with its words, list order, with a plant) and the delete confirm wording for both kinds; staged alone against the HEAD content and refused by the related run (docs/reports/red-evidence/MF-130/c4-r12-red.txt).

2026-12-10 lane mcreport485 session 4, departure rulings 1 and 2 green: the picture place help lists all 18 picture place keys with their words, written from picture_keys (admin_media_upload.content.json); the delete confirm help reads 'This deletes the picture and its file. Deleting a concept also deletes its linked blueprints. It cannot be undone.' (admin_media_delete.content.json). The by-kind 'When deleted' list column stays. The admin goldens hold content keys, so none moves.

2026-12-10 lane mcreport485 session 4, web drawing red (plan section 6; departure ruling 6 web half): report-page.ui gains the six on the web (box 204/r18 on the stage stops, 320/r16 from 768 px, the phone frame below 768 px and the desktop frame from 768 px with a desktop-only and a phone-only case and a plant, the caption chip, expiry, a failed load, the title row with the 28 px badge, the 3-column glance with 56/104 px tiles, the 72 x 52 box tiles, the 375 px case), the MF-38 figure test re-pointed to the option-id key, the root pins (688 px from 768 px; 1120 px with a minmax(0,1fr) column from 1100 px); report-colours gains the three stage stops; staged alone against the HEAD code and refused by the related run (docs/reports/red-evidence/MF-130/c4-web-red.txt).

2026-12-10 lane mcreport485 session 4, web drawing green (plan section 6; departure ruling 6 web half): ReportPage draws the title row above the picture (28 px badge from a number part, label visually hidden, heart at the right), the B5 picture box (204/r18 on the stage gradient, 320/r16 from 768 px) with the phone-framed picture below 768 px and the desktop-framed one from 768 px (a desktop-only option shows nothing below 768 px), the caption chip bottom right, the expiry compare, a 3-column glance with 56/104 px tiles and 72 x 52 box tiles; the root widens to 688 px from 768 px and 1120 px (minmax(0,1fr) beside 320 px) from 1100 px; images keyed by option id. ReportPageToggles gains PictureImg (a failed load removes the figure and caption); ReportView's Picture loses its fill form. The three stage stops are new tokens in a :root block of globals.css (outside @theme, so the generated Mantine theme, off the Files line, does not move) with phone twins. REPORT_RENDERER_PIN re-measured. The admin goldens' content fingerprints, missed in the rulings 1-2 commit, are rewritten here.

2026-12-10 lane mcreport485 session 4, Files line: src/lib/surfaces/web/theme.generated.json is added to the single Files line (nothing else in the body changes), by the orchestrator decision of 2026-12-10 (MORNING-DECISIONS.md, 'Orchestrator decision 2026-12-10 (not a ruling): task-485 Files line, theme.generated.json'; basis RR-0570 and RR-0566; not a ruling), after the grounder's CHANGE on the three stage tokens (mcreport485-GROUNDER-DEPARTURES-4.txt). The check text that put it off the line: 'GEN-STALE src/lib/surfaces/web/theme.generated.json' (node scripts/surfaces/emit-web-theme.mjs --check, surface-conformance C-11). The three --color-report-stage-hi, -mid and -lo lines move from the :root block into @theme beside --color-report-stage; emit-web-theme.mjs --write moved only the input_sha line; --check prints theme ok. STATION FAIL on 0794f0c91 (mobile-tests: reportScreens.golden REPORT_COLOURS length 40, now 43 with the three phone twins) fixed in the same commit.

2026-12-10 lane mcreport485 session 4, Files line: src/tests/admin-report-preview-live.logic.test.ts is added to the single Files line (nothing else in the body changes), by the orchestrator decision of 2026-12-10 (MORNING-DECISIONS.md, 'task-485 Files line, admin-report-preview-live.logic.test.ts'; basis RR-0570; not a ruling), after the grounder's ACCEPT with conditions a to d (mcreport485-GROUNDER-DEPARTURES-5.txt). The check it answers: the fe.05 digits lock (DIGIT_TEXTS) fails closed on the eight badge number texts, in its own form 'unexplained: option.o1.number (1 digit run)'. Its list gains eight entries of kind position in the page-table commit; still no exception.

2026-12-10 lane mcreport485 session 4, page table red (departure ruling 5): report-page.logic (TG3 owners 9 -> 8 without task-485, TG4 63 -> 61, the MF-38 B4 test reads B4 from frames and names picture.caption, A4 a built frame and A0's 768 px words, eight number parts after the labels), report-page.ui (the caption from the page text picture.caption; the no-number case strips the parts), admin-report-preview-live (eight position entries, the key list, one planted removal) staged alone against the HEAD tables and refused by the related run (docs/reports/red-evidence/MF-130/c4-pt-red.txt). The phone badge test strips the number parts first (green before and after: a survive-the-fix lock).

2026-12-10 lane mcreport485 session 4, page table green (departure ruling 5) and the spec notes (ruling 4): the one page-text edit (picture.caption, option.o1.number .. o8.number); report-page.json (number parts, A4 and B4 frames, A0's why); the caption from picture.caption (lookup-flow.ts); the fe.05 digits lock lists the eight badge numbers as kind position; generated outputs rewritten by their tools (seed-report-v2, report-schema E-GAP 116/92/24/12/16 over 144, report-page-capture, report-capture, the props goldens); phone part indices and the task-532 title-row test re-pinned. Dated notes of at most 600 characters in Spec 126 section 6.5 (names the FE-42 locks), Spec 114 section 6 and Spec 99 (the query-key table). Red: docs/reports/red-evidence/MF-130/c4-pt-red.txt. Canaries a to d: mcfront-proof.infra.test.ts passed in the station run on 2bb73e205 (17 tests).

2026-12-10 lane mcreport485 session 5, render tool red (plan section 2a): src/tests/surfaces/report-pictures-render.logic.test.ts (parseSet on the pipe, tab and four-space forms and every frame, lot and header cell; every report-frame row 1 to 8, 5b, 6b, r1 to r5 to one picture key; the roof from the drawn piece with a planted roofP; mock-stage and animation rows refused; the rule, alt and admin words; the cleanOpt difference stop, the lot stop, the read stops and --out outside the repo; the Option 3 check with two plants; no browser import at module load), staged alone against signature-only stubs of scripts/surfaces/report-pictures.ts (departure ruling 8 conditions; mcreport485-GROUNDER-DEPARTURES-3).

2026-12-10 lane mcreport485 session 5, render tool green (plan section 2a): scripts/surfaces/report-pictures.ts (tsx, the brand-images.ts form): pure parseSet, drawnRoofs and gutVariants (read from the tuner page's own STOREY_SETS and RN_GUT text), rowToUpload, diffPaths and option3Problems; main opens the tuner page in the declared Chromium, loads the set's values through the tuner's own cleanOpt and openSet, stops on any difference, rasterises the tuner's own stillFile at twice the frame (684x408, 1424x640) and writes only the PNGs and manifest.json (tuner and set sha256, each file's upload fields, sha256 and admin words) outside the repo. Red docs/reports/red-evidence/MF-130/c4-render-red.txt (stub method, 26 failed). Run by the lane on every saved set file in the tuner's results folder (tuner sha256 106eeb8a): every report-frame set made its files except the four interior 2- and 3-storey option sets of 2026-12-06, which stop on row 7 (its storeys cell names one count; the tuner's cleanOpt adds the addition storeys), and the double-encoded 4-storey desktop file (its -decoded copy runs); the stage and animation sets are refused.

2026-12-10 live-database evidence (lane mcreport485, session 6): the operator ran the picture store test line in his own terminal on the lane tip 2ba265a60 (RR-1081 item 1, 19:10:31 to 19:11:25). The lines that carry the evidence are committed in docs/reports/red-evidence/MF-130/db-run-media-assets.txt, which names the full output (2015 lines, kept in the lane folder, not committed) and its sha256. Ruled by grounder Sonnet-Depart-G485 (an orchestrator-launched ruling, not operator words): src/tests/db/media-assets.db.test.ts ran 8 tests and passed (line 1487); the command ran the whole live-database set on a fresh local container; NOT VERIFIED: the container had no Storage tables, so arm (d)'s surface-media bucket check returned early and the picture link signer against real storage is not proved (a recorded gap, not a gate); the 8 failures in 5 other files are outside this card and on task-303's dated note of 2026-12-09 (RR-1020). RR-1081 item 3: no pictures were uploaded in the admin picture library since 7 December, so the old-key count of 0 rows of 2026-12-07 stands.

2026-12-10 output review round 1 (lane mcreport485, session 6), after STATION PASS on 2993d6f86 (~/Buildo-scratch/push-station/pass/2993d6f8606fbf6d98e2d4a7205208a7a56d92ab.pass): context docs/reports/reviews/task-485/context-r6.md by backlog-brief.mjs; the whole-range diff by check-lane-close.mjs --review-diff task-485 (90 files, 562,823 characters, nothing exempt) cut by lens-input at file boundaries into nine parts at the default bound (the orchestrator's logged size decision, MORNING-DECISIONS.md, task-485 output review size: whole range, bound not raised); the code-review lens ran once per part with the five sections. 46 findings (HIGH 2, MED 16, LOW 25, NIT 3) listed in docs/reports/lanes/2026-12-10/mcreport485/FINDINGS.md; none triaged or folded: grounder owed (RR-0359).

Session 7 (2026-12-10): output review round 1 ruled by grounder Sonnet-Out-G485 (46 findings: 26 CONFIRMED, 20 REJECTED). The one MED, out-code-review-p5#1 (the landing sample's cloned Options 4 to 8 carried their source option's number part), is fixed by a number fill per cloned option in the sample's illustrative input, as label and title are filled; red then green in src/tests/surfaces/report-page.logic.test.ts. The 25 LOW and NIT ids are piled in the lane TRIAGE.md. Round 2 of the output review follows the station run.

Session 7: STATION PASS on 574db3e8f, the round 1 fix commit (all stages and the suite rc=0); its pass file is in the lane folder as STATION.pass. Output review round 2 of the whole range follows.

Session 7: output review round 2 on the whole range after STATION PASS on 574db3e8f (context-r7.md, nine parts, the code-review lens once per part): 36 findings listed (MED 8, LOW 21, NIT 7, no HIGH or CRITICAL); part 9's output labels its five items by severity word instead of BUG or DEFER, so the findings tool lists none for it (reported to the orchestrator, the output not edited). Grounder owed.

Session 7 correction: part 3's first round 2 run ended with no VERDICT line (the commit gate refused it as a failed run) and was run once more; the round 2 totals are 39 findings (MED 8, LOW 23, NIT 8).

Session 8: the grounder prompt tool refused round 2 as committed (out-code-review-p4.txt: finding lines altered or unparsable, strict 5 against loose 6); by its named remedy, the code-review lens was re-run once each on the unchanged committed inputs of part 4 and part 9 (part 9's first output labelled its five items by severity word, so none was listed). Round 2 now lists 45 findings (MED 10, LOW 26, NIT 9; no HIGH or CRITICAL); the grounder prompt tool returns rc 0. Grounder owed.

2026-12-10 lane mcreport485 session 9, acceptance evidence at the close (boxes ticked only where met; no code or test change after the last review round):
- AC#1 ticked: the chooser by role, option, house type and form, then corner, storeys and frame, and the concept's corner, storeys and optional band: report-image-select.logic, media-contract.logic and admin-media.infra (each rule built by buildRule, never client JSON); red docs/reports/red-evidence/MF-130/c1-red.txt, green 165754ba6 (fixes 81c1b848f, e3aadd231), the phone and desktop frames chosen separately in f7d97c348.
- AC#3 ticked: the best-fit storeys, the nearest set (1 takes 2, 5 or more takes 4), a stated none takes only a set naming none, the default fallback, the empty box with neither, an unknown corner: report-pictures.logic and report-pictures.property; red c3a-red.txt (stub method, departure ruling 8), green f7d97c348. The empty box is proven as no picture in the view; its drawing is the existing MF-38 state.
- AC#9 ticked: mcfront-proof.infra.test.ts canaries a to d passed in the station run on 2bb73e205 (17 tests); e and f stay with FE-25 and FE-26.
- AC#10 ticked: the picture place help lists all 18 places in words from picture_keys (departure ruling 1, a text field with that help; red c4-r12-red.txt, green 8d51dcfc6); the list in words, sorted by the picture place list before the LIMIT (admin-media.infra, task-485 GET block).
- AC#2 open: the route half (admin-media.infra on fakes) and the database half (media-assets.db arms f and h on the live local run, db-run-media-assets.txt) pass, but the bucket half is NOT VERIFIED (arm d returned early with no Storage tables; the load and cascade delete never ran against real Storage).
- AC#4 open: the phone frame on a device (expo-image) and the web frame by width (768 px) in a real browser are NOT VERIFIED; jsdom classes and the phone test renderer only.
- AC#5 open: no lookup-flow test with MAXBLD_WEB_LIVE stubbed true was built (parcels-lookup-page.logic pins the wiring without the switch); the web drawing in a real browser and expo-image on a device are NOT VERIFIED.
- AC#6 open: the page table changes are as listed (red c4-pt-red.txt, green 72a826a28), but the phone props goldens also moved every o1 part index by 1 (lane departure 28), a change the list does not name, so "only" is not proven.
- AC#7 open: the server half holds (a picture failure is logged and never fails the read, report-pictures.logic); the removal of a file that fails to load is proven only by fired error events in jsdom and the phone test renderer, NOT VERIFIED in a browser or on a device.
- AC#8 open: the tool made the files of 16 report-frame sets, but the four interior 2- and 3-storey option sets of 2026-12-06 stop (row 7, saved before Option 7 had a house control) until the operator re-saves them; storing every row is the operator's loading after the card; the PNGs were looked at for one file only.
- AC#11 open: both roof forms can be loaded and a null roof reads no key (report-pictures.logic), so the box is empty while the word is not bound; the read of roof_form_headline is staged (pictureFactsOf writes roof null, round 2 grounder p7#4), so the bound half is not built here.
- DoD#1, #2, #3, #4, #5, #8 and #10 ticked: the rulings quoted with file:line in plan section 0; every test red first (the nine red files in docs/reports/red-evidence/MF-130/) then green through the real hooks, none bypassed; STATION PASS on the last work commit 574db3e8f (STATION.pass); rulings verbatim in section 0 and decision records 366 to 368; every departure ruled by grounder Sonnet-Depart-G485 or added by a logged orchestrator decision (Files line). DoD#6 ticked as task-97 ticked it (f5af9f59b): the task file is in every work commit (check-backlog-task.mjs); the queue row MF-130 is the orchestrator's after the fold. DoD#7 open (BUILT, not DONE); DoD#9 open (the card names no principle).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-485 (McReport card 2, MF-130), lane mcreport485. C0 a92783f26 (prereg-MF-130-1, round 272, and the MF-130 panel record). C2 165754ba6, 81c1b848f, e3aadd231, 29b5ba5cb: the place to load main pictures, 3D concepts and blueprints, keyed by picture place, with the frame filter. C4: f7d97c348 the customer picture read, its signer and the lookup wiring; 2e0dc9798 and 0d2eb3b4a the phone pictures with the Expo image component, the number badge and the tiles; 9654d94ba departure ruling 6; 8d51dcfc6 departure rulings 1 and 2; 0794f0c91 and 2bb73e205 the web drawing as candidate 5 draws it; 72a826a28 the page table and the three spec notes; 2ba265a60 the render tool scripts/surfaces/report-pictures.ts. 2993d6f86 the live-database picture store evidence. Round 1 fix 574db3e8f (out-code-review-p5#1); STATION PASS on 574db3e8f, the last work commit (STATION.pass). Status BUILT: AC 1, 3, 9 and 10 are met; AC 2, 4, 5, 6, 7, 8 and 11 stay open (the session 9 note names each reason). NOT VERIFIED: the storage bucket check (media-assets.db arm d) and the signer against real Storage; expo-image on a device; the web drawing and the landing sample in a real browser; the four interior option sets of 2026-12-06, which the tool cannot render until the operator re-saves them.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 25 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261210/mcreport485/GROUNDER-round1-as-committed-574db3e8f.md (round 1 as ruled, Sonnet-Out-G485, outputs at f95381ba5, fix 574db3e8f); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261210/mcreport485/TRIAGE-round1-as-committed-574db3e8f.md

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 25 pile; grounder docs/reports/lanes/2026-12-10/mcreport485/GROUNDER.md; triage docs/reports/lanes/2026-12-10/mcreport485/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
