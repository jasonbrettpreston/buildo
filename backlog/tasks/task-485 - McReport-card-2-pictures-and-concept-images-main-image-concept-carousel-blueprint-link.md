---
id: TASK-485
title: >-
  McReport card 2: the main pictures from the picture tuner, drawn as the most
  recent mock draws them, and the place to load all three kinds of picture
status: LATER
assignee: []
created_date: '2026-12-01T14:40:00Z'
updated_date: '2026-12-09T03:58:00Z'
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
  - TASK-521
  - TASK-522
  - TASK-188
  - TASK-97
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
    decision:RR-0979 RR-0980 RR-0981 RR-0982 RR-0983 RR-0984 RR-0985 RR-0986
    RR-0988 RR-0989 RR-0922 RR-0923
    ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md
  - >-
    ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html
  - ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/REPORT-5.md
  - ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/REPORT-4.md
priority: high
type: build
ordinal: 1014
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
type: build

This card puts the main pictures on the report page, on the web and in the phone app. Every picture is the picture tuner's own drawing of a row the operator saved, so the pictures look exactly as he tuned them (RR-0985, RR-0979). The page around the pictures is drawn as the most recent approved mock draws it, draft v4 candidate 5 (RR-0989). The card also builds the place in the admin to load all three kinds of picture: main pictures, 3D concepts and blueprints (RR-0874).

What a person sees:
- **Admin media library (the place to load them).** The operator loads one of the three kinds of picture:
  - **A main picture.** He chooses the option (1 to 8), corner or interior lot, storeys, and phone or desktop framing. If he names none of these, the picture is the option's default.
  - **A 3D concept.** He chooses the option, corner or interior lot, storeys, and optionally one of the six lot-size bands.
  - **A blueprint.** He chooses the concept it belongs to and its place, 1 to 5.
  - The list shows each picture's kind and its set in words, for example "Corner lot · 3 storeys · Phone", and the picture id.
  - Deleting a concept deletes its blueprints too, and the confirm step says so.
- **Report** (the phone app; the web report once it goes live):
  - Each option shows the main picture made for this lot: corner or interior, at the number of storeys the option states on the page, in the right framing.
  - The storey count beside the picture and the picture always agree, because both read the same stored value (RR-0632, RR-0986).
  - Today only Options 1 and 2 state a storey count. Options 3 to 8 show their picture once their own cards add the count; no change to this card's code is needed then.
  - The phone app always shows the phone-framed picture. On the web, narrow screens show the phone-framed picture and screens 768 px or wider show the desktop-framed one (RR-0986).
  - If no picture fits a screen width, that box stays empty with no caption, as ruled for MF-38. The other framing is never shown in its place.
  - On the web the picture box, the caption "Not from a survey. Illustrative.", the title row with the option number above the picture, the options at a glance (three columns of small pictures), the small pictures in the wide-screen side box, and small pictures for all eight options are drawn as the mock draws them.
  - In the phone app the picture box, the caption and a small picture on every option in the summary and in the options sheet are drawn as the mock draws them. The phone title row and the phone summary layout are task-532's.
  - Option 3 and Option 8 can never show the same picture.

Scope:
1. The place to load all three kinds of picture: the upload, delete and list changes in the admin, keyed by option 1 to 8, with phone or desktop framing as a choice.
2. The chooser: it picks a picture for the phone framing and for the desktop framing separately.
3. A tool in the repo that makes every picture file with the picture tuner itself. It stops if the tuner changes any saved setting, refuses an Option 3 picture that matches Option 8, and lists each file with the words to load it with. The tuner stays where it is; it is not copied into the repo. The files are loaded through the admin library and are not committed.
4. The customer picture read: one read of the stored pictures, the choice for each option and framing, and short-lived signed links (RR-0923).
5. Drawing the pictures on the web and in the phone app, as listed above. The phone uses the Expo image component (RR-0922).
6. The page table: the small pictures (A4) and the picture box (B4) are closed, and an option number is added to each option. The concept gallery and See blueprint (GAL, BP) move to task-525. The From the side drawing (VIEW-S) becomes NO TASK.

Not in scope:
- **The concept carousel and See blueprint, with their caching and file sizes:** task-525.
- **The From the side drawing (VIEW-S):** NO TASK; its drawing kind is not ruled.
- **The phone title row, cover card, card frame and summary layout:** task-532.
- **The storey count for Options 3 to 8:** task-132 (Options 3 and 4), task-135, task-138, task-186 and task-187.
- **The renovation card pictures (r1 to r5):** task-138.
- **The Other roof form pictures:** task-132, task-186 and task-187.
- **The mock's other wide-screen page rules (cover card, type sizes, tile look):** a web report shell card, if the operator agrees.
- **A pitched roof for Option 3 in the tuner:** not needed for this card and not asked.
- **Pictures in the pdf and the admin preview:** owed on the MF-44 row.
- **The picture link lifetime as its own setting, and the witness recapture:** a database card (RR-0477).
- **Loading the picture files:** the operator does it in the admin library after this card; no commit.
- **The missing interior 4-storey desktop pictures:** added later as data only, with no new card.

Dependencies:
- Launches after task-97 folds, and after task-531 (they share files).
- Goes first on the Report lane (RR-0980).
- task-525 and task-532 run after this card.

Rulings: RR-0874, RR-0877, RR-0628, RR-0632, RR-0915, RR-0920, RR-0922, RR-0923, RR-0924, RR-0979, RR-0980, RR-0981, RR-0982, RR-0983, RR-0984, RR-0985, RR-0986, RR-0988, RR-0989 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md).

Files: backlog/tasks/task-485 - McReport-card-2-pictures-and-concept-images-main-image-concept-carousel-blueprint-link.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-130-1.json, docs/reports/panels/MF-130.json, docs/reports/red-evidence/MF-130/, scripts/surfaces/_schema/media-contract.json, src/lib/media/contract.ts, src/lib/media/list.ts, src/lib/media/rule.ts, src/app/api/admin/media/types.ts, src/app/api/admin/media/route.ts, src/app/api/admin/media/[asset_id]/route.ts, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_upload.descriptor.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_list.descriptor.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_delete.descriptor.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.descriptor.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media.descriptor.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media.content.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_delete.descriptor.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_delete.content.json, scripts/surfaces/_schema/census/admin-new.json, scripts/surfaces/_schema/census/contracts.json, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/reports/witness/_catalog.json, src/tests/fixtures/surfaces/admin_media_upload/, src/tests/fixtures/surfaces/admin_media/, src/tests/fixtures/surfaces/admin_media_delete/, src/tests/media-contract.logic.test.ts, src/tests/admin-media.infra.test.ts, src/tests/admin-media.security.test.ts, src/tests/db/media-assets.db.test.ts, scripts/surfaces/_schema/report-images.json, src/lib/surfaces/report-images/select.ts, src/tests/surfaces/report-image-select.logic.test.ts, scripts/steps/_schema/src-sql-ledger.json, src/lib/report-projection/pictures.ts, src/lib/report-projection/project.ts, src/lib/report-projection/read-stored.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/report-record.ts, src/lib/parcels/lookup-flow.ts, src/lib/supabase/report-media-signer.ts, src/lib/surfaces/report/core.ts, src/app/api/parcels/lookup/types.ts, scripts/surfaces/parcel_product/F02/contracts/contract_parcels_lookup.descriptor.json, src/tests/consumer-parcel-lookup.infra.test.ts, mobile/src/lib/schemas.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/constants/reportPage.ts, scripts/surfaces/_schema/bindings.json, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/00-architecture/114_rls_policy_catalog.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/00-architecture/00_system_map.md, src/tests/report-pictures.logic.test.ts, src/tests/supabase-report-media-signer.security.test.ts, src/tests/parcels-lookup-page.logic.test.ts, src/tests/fixtures/report-page/, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/surfaceRenderer.smoke.test.tsx, src/tests/surfaces/surface-conformance.logic.test.ts, src/components/report/ReportPage.tsx, src/components/report/ReportView.tsx, src/components/report/ReportPageToggles.tsx, src/app/globals.css, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/reference/maxbld-report-v2-schema.md, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/report-schema.logic.test.ts, scripts/surfaces/report-pictures.ts, src/tests/surfaces/report-pictures-render.logic.test.ts
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A main picture is chosen by role and option, then corner lot, then storeys, in its frame (RR-0877, RR-0915, RR-0986 (3)). A concept carries corner, storeys and an optional lot-size band; style is not a selector.
- [ ] #2 The blueprint load, refusals and cascade delete work as in v6.
- [ ] #3 The storeys that choose a picture are the storeys the option states (its From the side line's field). A lot stating 3 never gets a set naming 2. An option stating none gets only a set naming none. The default is the fallback (MF-38). With neither, the box is empty. An unknown corner matches no corner set.
- [ ] #4 The phone app always shows the phone frame. The web shows the phone frame below 768 px and the desktop frame from 768 px. A width with no file for its frame shows the MF-38 empty state, never the other frame's picture.
- [ ] #5 The web and the phone draw the six as §6 assigns them, proven on fixtures with one row planted and on a lookup-flow test with MAXBLD_WEB_LIVE stubbed true. No served lot shows a picture until the switch is on and the operator has uploaded.
- [ ] #6 A picture failure never fails the report. A file that fails to load is removed (web and phone).
- [ ] #7 The page table changes only as follows: A4 and B4 closed, GAL and BP on task-525, VIEW-S "NO TASK (side-elevation drawing part kind unruled; task-497 card :62; Spec 126:75)", eight number parts. The response fixtures are byte-identical.
- [ ] #8 Every file comes from the tuner's own still through report-pictures.ts. The manifest carries the tuner page's sha256. Option 3's still differs from Option 8's and holds no rear block.
- [ ] #9 The McFront proof canaries a to f pass (fe.15).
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
PLAN-485-v7. Planner, read-only, 2026-12-08.
- Read at board head ec208dbf5 ("docs(137_mcqueue): queue row MF-126 for task-521, written in the BUILT state after the fold"). Since v6's head 918929017 these folded: task-502 (migration 341 and the selector), task-523, task-522, task-188, task-519 (the neighbours' project strip), task-527 (tooling), task-79, task-521 (dd3ab9100, the This-lot box and the phone options sheet) and task-526 (8dbe2a505, cost wording).
- Running lanes at this head: task-97 (mcengine97), task-531 (mcphone531) and task-528 (tooling). Their files are cited by quoted string, never by line:
  - task-97: read-stored.ts, project.ts, report-compute.ts, report-v2.decl.json, web_landing.sample.json, src/tests/fixtures/report-page/, src-sql-ledger.json, Spec 114 and the two 127 outputs;
  - task-531: census/contracts.json, the two 127 outputs and Spec 117;
  - task-528: Spec 137 and the backlog tools.
- Nothing was run, no database was read and no file was written. The mock is candidate 5 (~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html, "B5" below), read with REPORT-5.md and REPORT-4.md. The approved draft before it is pub-v3 B-current.html ("v3").
- The Files line is in the Description and is not repeated here (trap 10).

### What changed from v6
Dropped:
- The six "Named departures from draft v3" of v6 §6 and ruling (f): RR-0989, "Definetly, drop them from task 485 - it needs to match the most recent mock." F16, F7, F7b and E15 are superseded for these six only; their text is kept.
- Q1 PENDING. RR-0922 (3): "3y". The phone draws pictures with expo-image, added to the closed component list.
- Q2 PENDING. RR-0923 (a): "yes". Signed-in customers get short-lived server-signed links.
- The v6 phone shade View. It was part of departure 2 (title over the picture).
- The "dark v21 box". The Picture fill class reads bg-report-outer, which is #ffffff at this head (globals.css:101), so the dark box is already gone.
- The dependency on task-520 and "C1 starts after 522, 520, 519, 521": RR-0980, "485 first". Task-520 plans against this card's fold.
- "Today's two scenario keys stay valid" (v6 §2, F11): the picture key becomes the option id (§2).
- The reading "is_corner_lot false or uncomputed is served the interior picture; no unknown-corner state exists". read-stored.ts PARCEL_SQL now reads "CASE WHEN centreline_dataset_version_when_enriched IS NULL THEN NULL ELSE is_corner_lot END AS is_corner_lot", so the corner value can be unknown.
- "Options 3 and 4 get no fitted-storeys picture until task-132 stores their roof pairing". The pairing is stored now (increment5-fitted-family.logic.test.ts:292, dated note MB-117, task-130). What still keeps Options 3 to 8 without a storey count is that their pages state none (§3).

Added:
- The tuner render tool (RR-0985, RR-0979, RR-0963, RR-0953; §2a).
- Pictures keyed by option id o1 to o8, so Options 5 to 8 can carry a picture and a tile (RR-0989: departure 6; RR-0985).
- The storeys used to choose a picture come from the option's "From the side" storeys line (RR-0632, RR-0981, RR-0982, RR-0986 (2)).
- Two frames per option on the web: phone below 768 px, desktop from 768 px (RR-0986 (3); B5:714).
- The six drawn as B5 draws them, each with one home (§6).
- The web page frame widens at 768 px and 1100 px as B5 draws it. This was v6 departure 4, "one 430 px column, no 320 px box".
- An option number badge: eight content parts.
- The caption key picture.caption, "Not from a survey. Illustrative." (B5 :1094 markup, class illus; RR-0989).
- Three-part size (§5). The data table (§3a). Option 3 against Option 8 (§8).
- MF-129 is renumbered MF-130 in every id-carrying path. MF-129 belongs to task-97 (~/Buildo-scratch/ids/MF-129); queue :5 reads "Next free id: **MF-130**".

Re-pointed:
- Every cite, to ec208dbf5.
- The REPORT pins now hold 'Icon' (bindings.json:83; reportScreens.golden.test.ts:270; task-521).
- The task-521 rail and options sheet (ReportPage.tsx:373-412; ReportBinding.tsx:485-500).
- The E-GAP pin is 146 rows (report-schema.logic.test.ts:305). TG4 PINNED is at report-page.logic.test.ts:169 and the owed count of 63 at :172.
- The F02 field_whitelist is still 95.
- The handbook numbering runs to fe.67 (136_mcfrontend_handbook.md:232, written twice). No fe or FE id is taken.

### Known traps
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

1: applies, §5. Count pins that two commits move, each re-pinned in both:
   - the src-sql-ledger rows: C1 for the admin routes and list.ts, C2 for pictures.ts;
   - the system map: C2 and C3;
   - the five props goldens: C2 for the phone box, tile and caption, then C3 for the page views after the number parts.
   Pins moved by one commit only:
   - the media-assets db arm count `afterAll(() => { expect(arms).toBe(7); });` (C1, to 8);
   - media-contract.logic :126 and :127 (C1);
   - TG4 PINNED and owed 63 (C3);
   - E-GAP 146 and its sentence (C3);
   - the F02 count 95 (C2, to 102);
   - the two REPORT pins (C2).
   Every value is re-read by grep at launch.
2: applies, §5 "Generated outputs". Each generated output is listed with its generator, in run order, and is never merged by hand.
3: applies, §5. Commit messages name MF-130 and the rulings in words. No M-n, LC-n, R-XX, INV-n or BOOT-1 token appears. FE ids follow cite-parse.mjs:31.
4: applies, header. Every cite was re-read at ec208dbf5. Files the running lanes task-97, task-531 and task-528 change are cited by quoted string, and the lane re-greps them at launch after task-97 folds.
5: applies, §3 and §5. No value key and no response key is added:
   - the images are injected beside the tree (core.ts:417-419; PAGE_RESPONSE_KEYS at :428 is unchanged);
   - the eight number parts are content parts with no key.
   So the response fixtures stay byte-identical. buildPage places the new parts, so every page golden's rendered_tree and fingerprint moves, and so does the landing-sample tree. Both are rewritten by scripts/surfaces/report-page-capture.ts.
6: not applicable, the new files (src/lib/media/rule.ts, src/lib/report-projection/pictures.ts, src/lib/supabase/report-media-signer.ts, scripts/surfaces/report-pictures.ts and their tests) sit under no chk3 component glob (docs/reports/policy/policy-config.json:3-8).
7: applies, §4 "Pins". Every pin found by grep is on the Files line or re-pinned once.
8: applies, §3 "Where each value comes from".
9: applies, §5. Named writers:
   - the props member of the props goldens: the lane's scratch run of reportProps (the task-518 form, 09eef454e);
   - the page views: report-page-capture.ts;
   - the admin goldens: by hand (the MF-37 form);
   - the witness catalog: by hand (the MF-19 form, 9a98e8b26);
   - census/contracts.json: mirrored by hand.
10: applies, Description. The Files line is written once, there.
11: applies, §5. The red evidence files and the panel record are each written once, last. The pre-registration round is claimed once.
12: applies, §6 (375 px, 768 px tablet, 1100 px wide, phone).
13: applies, §6 "Words":
   - the empty state is MF-38's "the ruled empty state (no figure, no caption)" (MCFRONTEND-QUEUE.md:296);
   - the caption is B5's "Not from a survey. Illustrative." (RR-0989);
   - the empty tile has no words;
   - VIEW-S uses the "NO TASK (reason)" form of TAG_RE (report-schema.mjs:537).
14: applies, §7. Each task-502 hand-off and each of the grounder's F1 to F20 and E1 to E20 is built, superseded (with the ruling named) or listed in §7.

### 0. Rulings and readings
Each ruling is quoted verbatim from ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md.
- RR-0979 (:5185): "task 485 ensure we are using the new main images. Also update the mock report with the new mainimage settings as well that we used the picture tuner for".
- RR-0980 (:5191): "485 first".
- RR-0981 (:5196): "That's not correct - needs to be corrected -". The orchestrator's reading at :5198: "the built selector keyed on the fitted storeys ... is as ruled".
- RR-0982 (:5202): "We should use either 2 or 3 stories - these are the most common ... yes. the main images match the best fit for sure".
- RR-0983 (:5208): "I can re-paste tomorrow if we dont have a full set - you were also going to update the building in option3 - it matched the sixplex which is erroneous".
- RR-0924 (:4797): "the trick is removing the cetner vertical lines in option three". Done in the tuner: "one block per floor; Option 8 unchanged".
- RR-0985 (:5219): "Mock change looks good accepted add - ensure this model is used for all the tuner card setting saved for the main images in the report".
- RR-0986 (:5225): "1 3 stories 2, needs to match 3. yes". Ruled: the sample is 3 storeys; the storey wording matches the picture; phones show the phone-frame picture.
- RR-0984 (:5214) and RR-0988 (:5235): the phone shell is its own card, task-532 (LANE-PHONE).
- RR-0989 (:5240): "Definetly, drop them from task 485 - it needs to match the most recent mock."
- RR-0628 (:3218): "the main images should reflect the typ of lot but also the size of the main building for the fitted structure".
- RR-0632 (:3235): "just state the total nbr of stories and it should match the main image".
- RR-0922 (3) (:4784-4785): expo-image, "3y".
- RR-0923 (a) (:4790-4791): server-signed links, "yes". Its items 1 and 2 belong to task-525 (grounder Sonnet-Rule-P485, :4794).
- RR-0874, RR-0877, RR-0915, RR-0652 (b), RR-0920 (c) and (d), RR-0477 and RR-0716: as in v6 (lines :4613, :4619, :4722, :3336, :4751-4754, :2498 and Spec 137 §7.1 "ceiling 200000").
- RR-0544 (:2808): "we also creating larger cards/tasks".
- RR-0968 (:5115): "expanding the size first and then expand to another card".
- fe.05 (136:46): "no maths in the UI". The page only compares values; the geometry runs inside the tuner, offline. The pictures are illustrative and say so in their caption.
- fe.46 (136:169): a new component kind needs a ruling. Image has one (RR-0922 (3)); no other kind is added.
- fe.61 (136:214): Daylight.
- fe.63 (136:220): the heart sits "top right of the option card and not on its picture". B5 draws it on the picture (B5:687). This is not one of the six, so the rule stands (§6).
- fe.41 (136:154): the summary heading stays. B5 draws none; that is not one of the six.
- Plan grounder rulings kept (GROUNDER-PLAN.md): (a) the scenario default, (c) the link lifetime (E1), (h) the flat admin form, (i) the tag form, (j) the landing order.
  - (b) and (e) were pending; they are now ruled yes (RR-0923 (a), RR-0922 (3)).
  - (d) is reworded (§3).
  - (f) and (g) are superseded for the six (RR-0989). The web failure removal (F7b, E15) stays (fe.54).

Readings (mine, not rulings):
- (a) Style is variation inside a concept set, as in v6.
- (b) Frame is a rule key, as in v6.
- (c) The place to load covers the three kinds, as in v6.
- (d) RR-0985's "this model" is the picture tuner's own still, made by its own code, for every saved row. The page never draws geometry. It shows the file the tool made from the tuner.
- (e) The storey count that chooses a picture is the count the page states. For o1 that is storeys_fit_pitched ("Storeys (fitted, pitched, with the floor above the main walls)", report-v2.decl.json, read by string); for o2, storeys_fit. A tuner set counts the floors under the roof (REPORT-4.md:9), and RR-0981 rules set N for a total of N.

### 1. Findings (board at ec208dbf5)
- **Gap rows tagged task-485:** 18, unchanged. The section and brief of each:
  - A4, summary;
  - B4, options ("task-485, task-502");
  - GAL on o1-o5 and o8;
  - BP on o1-o4 and o8;
  - VIEW-S on o1-o5.
  The owed total is 63 (report-page.logic.test.ts:172). The frames are A0 "page frame: one column, max 430, gutter 16 (component)" (report-page.json:66-67) and B0.
- **Tag form:** TAG_RE is in report-schema.mjs:537 and report-page.logic.test.ts:109. The NO TASK reason must be in brackets (F1).
- **The web page:**
  - The picture box is at ReportPage.tsx:282-292: `h-60`, rounded-[14px], a line-and-sky gradient, the shade div, and the label, title and tag laid over it.
  - The option image is looked up as `images?.[s.scenario]` (:470).
  - SummaryItem is a bordered card (:360-371), drawn in the stacked summary nav (:458-468) and in task-521's Rail (:379-412).
  - The root is 430 px wide with the 1100 px grid `min-[68.75rem]:grid-cols-[minmax(0,430px)_320px]` (:583-586).
  - Picture is at ReportView.tsx:48-54 (class bg-report-outer, "pdf included: no script island in a print row" at :44).
  - ReportPageToggles.tsx is the only client module (its export is at :81).
- **The phone app:**
  - The picture View is at ReportBinding.tsx:381-389 (ground strip, pictureHead overlay, tag, picture.caption).
  - The summary is at :417-434; summaryItems (:478-483) is shared with optionsBody, the task-521 sheet (:488-500).
  - UNSHOWN is at :68.
  - reportProps is at :553, called by ReportPageHost.tsx:109.
  - The constants are at reportPage.ts:108-137: picture 'relative h-[240px] overflow-hidden rounded-[14px] bg-report-sky'; caption is an absolute chip already, bottom right.
  - COMPONENTS (SurfaceRenderer.tsx:31) has no Image. expo-image is installed (mobile/package.json:37) and required (90_mobile_engineering_protocol.md:106).
- **Selector (task-502, folded):**
  - select.ts:115 `selectImage(sets, facts, edges, cfg)` requires the frontage edges (:120).
  - The match is at :99: `value[k] !== null && value[k] !== undefined && value[k] === rule[k]`. The fallback is at :102: `best ?? (fallback && fallback.images.length ? fallback : null)`.
  - report-images.json:2 says the storeys member is the fitted storeys (RR-0628), with `member_pitched` for pitched. It has no frames member.
  - The test file calls everything through `pick` (:25). The edges asserts are at :142-143.
- **Migration 341:** it adds role and concept_asset_id, the blueprint index and media_assets_report_order (scenario_key, rule, role, position). It seeds five logic_variables edges and no media row (341 header and its INSERT).
- **Media contract:** the scenario enum holds two keys (media-contract.json:44-50). Its $comment ties the enum to row-presentation (:2). The pins are media-contract.logic.test.ts:126, :127 and :131.
- **Lookup:** the response is a pick-by-name of 95 fields, field and label included. The census twin is "pick-by-name of 95 field(s)" (census/contracts.json, read by string). The parity check is consumer-parcel-lookup.infra.test.ts:153. The server view schema is strict (lookup types.ts:184). The phone schema is a plain object (mobile/src/lib/schemas.ts:407).
- **Storeys parts:** only `o1.side.storeys` (report-page.json:1131-1133, field storeys_fit_pitched) and `o2.side.storeys` (:1934-1936, storeys_fit) exist. o3.row.storeys binds storeys_max, the by-law limit (:2828).
- **Content:** page-text.json is the authored input of seed-report-v2.mjs. It writes report-presentation.json, report-v2.decl.json, report-v2.rulings.json and catalogue-fields.json (seed-report-v2.mjs:608-610 and :735). "lotview.caption" already reads "Not from a survey. Illustrative." (page-text.json:156). caption_default is "Illustrative — not this lot" (report-presentation.json:479; MF-38 queue :296).
- **Tokens:** report-stage, report-soft, report-amber-ink and report-amber-soft exist (globals.css:110-123). B5's stage gradient stops #fbf9f4, #f2ede4 and #e6dfd2 and its tile stops #f7f4ee and #ece5d9 are not tokens.
- **Tuner:**
  - ~/Buildo-scratch/artifacts/picture-tuner/index.html (151,049 bytes) is built by build3.mjs from tuner3.template.html, engine-glue3.js and the Mock 10 V7 engine.
  - Its additions are marked "TUNER ADDITION" (corner sketch).
  - SETS are interior-2, -3, -4 and corner-2, -3, -4 (:1530).
  - Its functions are openSet (:1591), cleanOpt, stillSVG, stillFile and downloadPNG (:1887). HAS_REAR covers Options 3 and 8 (:1290). Its tokens are Daylight (:9-11).
  - The mock lane's tools/tuner-render-set.mjs renders sets 1 and 2, interior only. It stops if the tuner changes angle, zoom, move, storeys or neighbours. The PNGs it made are 47 to 111 KB.
  - The repo already rasterises a drawing with its declared Chromium: scripts/surfaces/brand-images.ts (task-512, RR-0785 item 4), which loads playwright with a computed specifier (:12-16). It is tested by src/tests/surfaces/brand-images.logic.test.ts.
- **What task-521 built of the six (dd3ab9100):**
  - the 1100 px side box (Rail) with bordered SummaryItem rows and no tiles (task-521 card :299, :305, "waits for A4, task-485");
  - the phone options sheet with text rows (optionsBody).
  It built no picture box, caption, title row, glance layout or tile.

### 2. The place to load (part 1: C1)
This is v6 §2 with one change: the key.
- **Picture key = option id.** The scenario_key enum becomes the report-page option section ids o1 to o8. The join lock moves to report-page.json option sections both ways. The $comment at :2 is reworded and the test at :131 is retitled "scenario_key enum equals the report-page option ids, both ways".
  - Precedent: the favourite heart stores the option id (ReportPage.tsx:26, :30, `value={on ? '' : s.id}`; MF-51 favourite_scenario_key).
  - Concepts use the same keys (task-525 reads them).
- media-contract.json:
  - kinds.blueprint is {requires [concept_asset_id, position], alt_required true};
  - roles: main {rule_keys [corner, storeys, frame]}, concept {rule_keys [corner, storeys, lot_size_band]}, blueprint (position 1 to 5);
  - request_schema gains role, corner, storeys, frame, lot_size_band and concept_asset_id. It stays in the MF-42 subset with additionalProperties false, so a raw rule is refused;
  - the alt pattern refuses `{` and `}`.
  - A report_image post naming none of role, corner, storeys or frame inserts role main with rule NULL (the scenario default, F5). A post naming any of them must name all of that role's rule keys; otherwise 400 names the missing ones (contract.ts superRefine).
- contract.ts and types.ts add 'blueprint'. contractFindings joins rule_keys to report-images.json.
- src/lib/media/rule.ts (new): a pure buildRule.
- route.ts:
  - buildRule;
  - role = 'blueprint' exactly when kind = 'blueprint';
  - the duplicate check `rule IS NOT DISTINCT FROM $3 AND role = $4`, report_image only;
  - the INSERT names role, rule and concept_asset_id;
  - the err() sentences of F12: "That picture is not a 3D concept, so a blueprint cannot be linked to it", "That place is already taken for this concept" and "Place must be 1 to 5";
  - the audit row gains the new columns.
- [asset_id]/route.ts: a concept's blueprints are locked FOR UPDATE and deleted first, with one audit row each. Storage objects are removed after commit. object_removed is false on any failure, logged at stage media_delete_remove.
- list.ts reads role, rule, concept_asset_id and the concept's alt. The set is shown in words from admin content, plus asset_id.
- Admin surfaces:
  - one flat RJSF form (ruling (h));
  - the frame help: "desktop files are drawn from 768 px wide";
  - the delete confirm in admin_media_delete.content.json: "This deletes the concept and its linked blueprints. It cannot be undone.";
  - the F08 descriptors and contents;
  - census/contracts.json mirrored by hand;
  - the admin-new.json data_story names the three kinds;
  - the 127 outputs regenerated.
- The witness catalog's media_assets gains "concept_asset_id" and "role" by hand, in sorted form (the MF-19 form).
- select.ts and report-images.json:
  - `frames` = {ids [phone, desktop]};
  - selectImage takes an optional frame. It drops main sets that name another frame, then strips frame from the rules before the checks. An unknown frame throws. A set that names no frame serves every frame;
  - the edges are read only when a main set names frontage_band (F6).
  - The $comment gains the frames sentence and "the storeys fact is the option's stated storeys (§3)".

### 2a. The render model (RR-0985): the tuner's own still, one repo tool
- **Where the model lives:** the tuner page, the operator's artifact (RR-0784: "Not part of the card"). The repo neither copies nor ports it; a port would be a second model, which RR-0985 forbids.
- **How it reaches the repo:** one tool, scripts/surfaces/report-pictures.ts (tsx). It follows the brand-images.ts form: pure builders plus a main that loads playwright by computed specifier. It is tested by src/tests/surfaces/report-pictures-render.logic.test.ts, sits under the surfaces rule list and goes through the real hooks.
  - Run: `node_modules/.bin/tsx scripts/surfaces/report-pictures.ts --tuner <tuner page> --set <saved set file> --out <dir>`.
  - Pure parts:
    - parseSet reads the saved file forms of the results folder: tab, " | " and four-space columns; frame cells "report phone 342:204", "Report (phone)", "report desktop 712:320", "Report (desktop)" and "Report (desktop"; lot cells "interior", "Interior" and "Corner (sketch)"; set headers "Interior lot · N storeys" and "Corner lot · N storeys".
    - rowToUpload maps tuner row 1-8 to o1-o8. Rows 5b, 6b and r1-r5 have no page place; they are skipped and named. The rule is {corner, storeys = the set's storeys, frame}. The alt is the row's Name cell plus " · " plus the set name, the operator's own words.
  - The main part opens the tuner page, calls openSet(set key), takes the row values through the tuner's own cleanOpt, and stops if any angle, zoom, move, storeys or neighbours value changes (the tuner-render-set.mjs checks). It writes the tuner's own stillFile for that frame, rasterised by the declared Chromium at 2× the frame (684×408 or 1424×640), PNG, with transparent background where the still allows it (UNVERIFIED).
  - It writes manifest.json with each file's upload fields and sha256, the tuner page's sha256 and the set file's sha256.
  - Option 3 check (RR-0924, RR-0983): for each set and frame it stops when the Option 3 still equals the Option 8 still, or when the tuner's Option 3 still holds a rear block (HAS_REAR[3] pieces b1 and b2).
  - It never writes to the repo, the database or storage.
- **Upload:** the operator loads the files in the admin library (§2), RR-0652 (b), "a place to load them". The rendered files are data and are not committed.
- **Rules kept:**
  - tools in the repo, no side copy (the tuner is read where it lives; nothing is copied);
  - Daylight (the tuner's tokens, index.html:9-11; fe.61 governs page classes);
  - fe.05 (geometry runs in the tuner offline; the page only shows files and compares).
- **Reused, nothing new except Image (ruled):**
  - the media_assets rows of migration 341 (role main, rule);
  - select.ts;
  - report-images.json;
  - the page table (option ids and side.storeys parts);
  - ReportView's Picture (web);
  - expo-image Image (phone, RR-0922 (3));
  - createMediaStorage and signMany (storage.ts:50, :63);
  - readMediaLimits (contract.ts:181);
  - SummaryItem (task-521, one markup, gaining a layout variant).
  A new component would need a named reason and a ruling; none is added.

### 3. The picture read (part 2: C2)
- **src/lib/report-projection/pictures.ts (new):**
  - pictureFactsOf(lot, rows, table) is pure. For each option section it gives:
    - corner = parcels.is_corner_lot as read (null when the centreline version is null);
    - storeys = the raw value of the field named by that option's `<option>.side.storeys` part, or null when the option has no such part;
    - frontage_m and lot_size_m2.
  - Today o1 has storeys_fit_pitched, o2 has storeys_fit, and o3 to o8 have null. When a later card adds an option's side.storeys part (task-132 for o3 and o4; task-135, task-138, task-186 and task-187), its picture follows with no change here.
  - A non-finite value becomes null.
  - readOptionPictures(db, facts, signer):
    - one SQL: `SELECT asset_id, scenario_key, rule, position, alt, mime FROM media_assets WHERE kind = 'report_image' AND role = 'main' AND scenario_key = ANY($1) ORDER BY scenario_key, position`;
    - rows grouped by option, then rule;
    - selectImage twice per option (frame phone, frame desktop);
    - one signed batch with the TTL and timeout from readMediaLimits;
    - one deadline, media_storage_timeout_ms. On expiry: no images, logged.
  - Result: `images: Record<option id, ViewImage>`. ViewImage gains two optional fields:
    - expires_at, set only here;
    - desktop: {asset_id, alt, src, expires_at} when a desktop file was chosen.
    The caption is the content text picture.caption.
  - Failures:
    - an ImageSelectError on one option is logged and leaves that option empty;
    - a database, signing or deadline error is logged and gives {};
    - logs carry stage, counts and asset ids, never a URL (fe.54).
- **Where each value comes from (trap 8):**
  - corner: parcels.is_corner_lot through read-stored PARCEL_SQL (null until the centreline enrichment ran);
  - storeys: the stored record rows or the compute;
  - pictures: media_assets rows. There are none until the operator uploads.
  - TTL: media_signed_url_ttl_seconds (60 to 3,600; default 600 s; E1).
  - Every value is read only while a page is served, and readOrComputeLot returns NOTHING while MAXBLD_WEB_LIVE is false (report-record.ts:146).
- **Facts path:**
  - project.ts projectStoredPage also returns picture_facts;
  - read-stored.ts StoredPage gains an optional picture_facts;
  - report-compute.ts ComputedLot carries it;
  - report-record.ts LotOutcome (:88) gains it, optional;
  - lookup-flow.ts sets `page.images = await readOptionPictures(...)` after mobilePageView (:162) when picture_facts is present.
- **Response:**
  - core.ts:33: ViewImage gains the two optional fields, and the images comment (:417-418) says the key is the option id;
  - lookup types.ts:184: an optional strict images record;
  - mobile/src/lib/schemas.ts:407: an optional plain images record;
  - the F02 field_whitelist and its census twin gain images, asset_id, alt, caption, src, expires_at and desktop (95 becomes 102; consumer-parcel-lookup.infra.test.ts:153).
- **Signer:** src/lib/supabase/report-media-signer.ts, ruled yes (RR-0923 (a)), as in v6:
  - it exports only signReportPaths;
  - it accepts only the path shape report_image/<uuid>.png, .jpg or .webp;
  - it reads no table and does not touch admin.ts;
  - it reads no secret through a NEXT_PUBLIC variable and uses no non-null assertion;
  - its only importer is pictures.ts.
  - Dated notes go into Spec 114 §6 and Spec 126 §6.5, at most 600 characters each.
- **Expiry:**
  - web: ReportPage compares the time with expires_at and draws the empty state when the link has expired;
  - phone: ReportPageHost.tsx (:109) drops expired images before reportProps, so the binding stays pure and the goldens stay fixed. The silent refetch re-signs.
  - A dated Spec 99 note names images[].src as short-lived (Spec 99:97).
- **Phone drawing (this card):**
  - Image joins COMPONENTS and bindings.json mapping.mobile.REPORT (RR-0922 (3)).
  - The picture View loses the ground strip. It becomes 204 px high, radius 18 and bg-report-stage, with the Image inset as B5 draws it (6/4/18 px, contentFit contain).
  - The caption chip is the existing L.caption, filled from images[o].caption only when an image is shown.
  - onError removes the Image.
  - A 72×52 tile with radius 10 sits as the left column of every summary item and options-sheet row, on all eight options, with the Image or the stage colour.
  - The number part is UNSHOWN on the phone until task-532 draws the title row.

### 3a. The data
- **Stored picture rows:** none in the repo. Migration 341 seeds only the five lot-size edges. On dev: none known (UNVERIFIED, no database read; question D).
- **Saved tuner rows** (~/Buildo-scratch/artifacts/picture-tuner/results/):

| Set | Report phone | Report desktop | Renovations (r1-r5) |
|---|---|---|---|
| set1 interior 2 | rows 1-8, 5b, 6b (20261206) | rows 1-8, 5b, 6b (20261206) | desktop; phone in three files (-final, -repost, plain; REPORT-4 Q4 open) |
| set2 interior 3 | rows 1-8, 5b, 6b | rows 1-8, 5b, 6b | desktop and phone |
| set3 interior 4 | rows 1-8, 5b, 6b (20261207) | **MISSING** (RR-0983) | desktop and phone |
| set4 to set6 corner 2, 3, 4 | rows 1-8, 5b, 6b | rows 1-8, 5b, 6b | **none** |

- **Gaps:**
  - interior 4-storey desktop, o1 to o8;
  - corner renovations (task-138's; no page place);
  - the set1 renovations phone file choice (task-138's);
  - rows 5b, 6b and r1-r5 have no page place in this card;
  - the corner files' header reads "Not saved yet" (UNVERIFIED whether those rows are final).
- **What shows now:** only o1 and o2 state storeys, so 22 files serve at launch: o1 and o2 × interior and corner × 2, 3 and 4 storeys × phone and desktop, less interior-4 desktop for o1 and o2. All other rows render and may be loaded now as data. They show when their option states storeys.
- **A missing row**, under the existing rule (select.ts:102; MF-38 "the ruled empty state (no figure, no caption)", ReportPage.tsx:282-283), draws the empty box at that width, with no caption, on:
  - a lot whose storeys has no set (for example 1 or 5);
  - an unknown corner;
  - an option that states no storeys;
  - the missing interior-4 desktop file at 768 px and wider.
  The other frame is never used in its place. The phone app is unaffected by a missing desktop file.
- **The re-paste, with no new card:** the orchestrator saves the pasted set3 desktop file in the results folder and runs the tool on it, and the operator loads the files in the library. Data only: no commit.

### 4. Tests (red first)
**C1:**
- media-contract.logic:
  - the blueprint kind and the roles;
  - rule_keys ⊆ selector ids ∪ {frame};
  - frames and bands joined to report-images.json;
  - :131 retitled and re-pinned to o1-o8 both ways;
  - :126 and :127 moved to the final property set;
  - a partial set refused;
  - an alt with braces refused;
  - a post naming none of role, corner, storeys or frame parses.
- admin-media.infra:
  - a role-less post inserts main with rule NULL;
  - each role inserts with buildRule's rule;
  - a partial set gives 400 naming the missing keys;
  - place 6 gives 400;
  - NOT_A_CONCEPT gives 409;
  - a taken blueprint place gives 409;
  - the duplicate check, both ways;
  - concept delete: blueprints first, audit per blueprint, object_removed false on a failed removal;
  - forced failures give 500 with a human message;
  - the list shows words, asset_id and the link;
  - :202, :211 and :239 re-pinned to option ids.
- admin-media.security:
  - 401 and 403 unchanged;
  - a raw rule refused;
  - a non-uuid concept id gives 400.
- media-assets.db (test stack):
  - arm (g) re-pinned to the new INSERT;
  - a new arm (h);
  - arms 7 becomes 8.
- report-image-select.logic:
  - the frame filter, both ways;
  - a frame-less set serves both frames;
  - frame stripped before the checks;
  - an unknown frame throws;
  - lazy edges, with :142-143 re-pointed at a frontage_band set.
- Plants: `AND role` removed; no blueprint-first delete; a raw rule accepted; frame not filtered.

**C2:**
- report-pictures.logic:
  - storeys is the field of `<o>.side.storeys`: o1 storeys_fit_pitched, o2 storeys_fit, null for o3-o8;
  - a set naming 2 is never served to a lot stating 3;
  - a null fact matches only a set that does not name that key;
  - corner true, false and null;
  - phone and desktop are chosen separately, and a missing desktop leaves desktop empty while phone is shown;
  - o3 never receives an o8 row;
  - the default is served when nothing matches;
  - each failure is isolated and logged, with no URL in the logs;
  - TTL and expires_at;
  - the SQL reads only report_image and main.
- supabase-report-media-signer.security: the v6 list.
- parcels-lookup-page.logic: with MAXBLD_WEB_LIVE stubbed true, images and desktop are present with picture_facts and absent without; a stray key is refused.
- consumer-parcel-lookup.infra: 102.
- Phone, outside the pre-commit related run:
  - reportPage.behaviour:
    - the Image accessibilityLabel is the alt;
    - the caption only with an image;
    - no ground strip;
    - box 204 and radius 18;
    - onError removes the Image;
    - the host drops an expired image;
    - a tile on every summary item and sheet row, empty without a picture;
    - the phone schema keeps images;
    - number is unshown.
  - surfaceRenderer.smoke: an Image node renders through COMPONENTS.
  - reportScreens.golden:270 gains 'Image'.
- surface-conformance:
  - :900 gains 'Image';
  - the files importing expo-image are exactly SurfaceRenderer.tsx.
- Plants: storeys ignored; desktop served for phone; an ad_creative path signed; an expired image drawn.

**C3:**
- report-page.ui:
  - below 768 px: box h-[204px], radius 18, the stage, the img inset; from min-[48rem]: 320 px, radius 16 and the desktop source;
  - with no desktop file, min-[48rem]: hides the figure;
  - the caption chip "Not from a survey. Illustrative." bottom right, only with an image;
  - the title row (badge and title) above the box, with the heart at its right, not on the picture (fe.63);
  - the summary as a 3-column glance, a tile on every drawn option;
  - the Rail rows with 72×52 tiles;
  - the root at 768 and 1100 px as §6;
  - expired gives the empty box;
  - the error event removes the figure (PictureImg);
  - the MF-38 empty-state test (:250) stays green;
  - :572 TODAY_ROOT, :619 and :636 re-pinned.
- report-page.logic:
  - B4 in frames;
  - A4 closed;
  - GAL and BP tagged task-525;
  - VIEW-S "NO TASK (side-elevation drawing part kind unruled; task-497 card :62; Spec 126:75)";
  - eight number parts;
  - TG4 :169 and :172 re-pinned;
  - P1 holds.
- report-schema.logic E-GAP: :305 and the sentence at :290-293, from the regenerated table.
- report-pictures-render.logic:
  - parseSet on fixture rows of each file form;
  - the row-to-upload mapping (rows 1-8 to o1-o8, 5b, 6b and r1-r5 skipped);
  - the rule and alt words;
  - the stop conditions;
  - the Option 3 check;
  - the tool imports no browser at module load.
- Plants: Option 3 equal to Option 8 passes; desktop drawn below 768 px; the caption drawn with no image.

**Pins (trap 7):** media-contract :126, :127, :131; admin-media.infra :202, :211, :239; the db arm count; select :142-143; F02 95 at consumer-parcel-lookup :153 and the census twin; the REPORT pins at reportScreens :270 and conformance :900; TG4 :169 and :172; E-GAP :305; report-page.ui :572, :619 and :636.
Kept green with no edit: StaticBinding.tsx, web-landing.ui, report-view.ui, the admin-preview card (expires_at and desktop are optional), web-daylight.logic (the new tokens resolve), render-smoke, contract-binding and binding-standard.

### 5. Commits, gates, order, generated outputs, size
**Commits:**
- **C0:** prereg-MF-130-1.json and panels/MF-130.json, alone with the card. The orchestrator claims ~/Buildo-scratch/ids/MF-130 and the next round id (round-266 is the next free at this head, UNVERIFIED at launch) by mkdir. rules[] holds FE-18, FE-31, FE-34, FE-41, FE-46 and FE-54. The totals are copied by script from the newest prereg.
- **C1, C2 and C3:** before each, the tests are staged alone and committed. The pre-commit related run refuses them, and the failing lines go to docs/reports/red-evidence/MF-130/cN-red.txt (failing lines only, the task-531 option A form). Then the tests and code are committed together through the real hooks.
  - The db test is made red by a test:db run on the test stack.
  - The phone tests (reportPage.behaviour, reportScreens.golden, surfaceRenderer.smoke) are outside the related run. They are made red by a phone runner run from mobile/ before the code, saved to c2-phone-red.txt. If that run is refused, Q-B applies.
- C1 to C3 run mobile-typecheck and mobile-tests (.husky/pre-push-checks.sh). Then the station, the output review and the close.

**Generated outputs, in order:**
- C1:
  - node scripts/analysis/src-sql-ledger.mjs --write;
  - node scripts/violations/generate-surface-registry.mjs --emit-descriptors, then the plain run, then --check (the 127 registry and review queue);
  - by hand: census, admin goldens, witness catalog.
- C2:
  - src-sql-ledger.mjs --write;
  - the props member of the props goldens (scratch reportProps run);
  - npm run system-map.
- C3:
  - node scripts/surfaces/_schema/seed-report-v2.mjs --write (report-presentation.json, report-v2.decl.json; the other two outputs only if moved);
  - node scripts/analysis/report-schema.mjs --write (docs/reference/maxbld-report-v2-schema.md);
  - npx tsx scripts/surfaces/report-page-capture.ts (page goldens, landing-sample tree, mobile page views), then its --check;
  - the props member rerun;
  - npm run system-map.

**Landing order:**
- after task-97 folds (shared read-stored.ts, project.ts, report-compute.ts, decl, fixtures, landing sample, ledger, Spec 114);
- after task-531 (census/contracts.json, the 127 outputs).
- The lane re-greps every pin and re-reads core.ts at launch.
- The second folder resolves hand files in a merge commit (Spec 137 §7.4).

**Size (RR-0968, size first):**
- Part 1 (C1), admin and chooser: about 73,000 characters.
- Part 2 (C2), read, signer, phone and notes: about 84,000.
- Part 3 (C3), web drawing, page table, tool and tests: about 70,000.
- About 225,000 in total, nothing exempt beyond the table's exempt list (goldens and 127 outputs). Each part is under the 120,000 lens bound but over the two-part 160,000, so Q-A applies.

### 6. Layout, the six, each with one home
| # | Departure dropped (RR-0989) | Web | Phone |
|---|---|---|---|
| 1 | Picture box and radius, no dark box | here: 204 px, radius 18, stage gradient (three new globals.css tokens); from 768 px 320 px, radius 16; insets 6/4/18 and 12/16/24 (B5:87-91, :261) | here: 204, radius 18, report-stage solid (no gradient component, fe.46) |
| 2 | Title above the picture | here: number badge 28 px (amber-soft, amber-ink) and title 22/28, 26/32 from 768 px (B5:95-96, :262); label kept visually hidden; heart at the right of the row (fe.63) | task-532 (its scope: "title above the picture with the number badge") |
| 3 | Caption chip and wording | here: "Not from a survey. Illustrative.", 13/18, report-soft, bottom right (B5:93, :460) | here: L.caption chip |
| 4 | Side box and its tiles | here: Rail rows as B5's thumbnail rows, 72×52 tile with radius 10 (B5:294-295); page root max 688 from 768 px; 1100 grid minmax(0,1fr) 320, max 1120, gap 64 (B5:255, :271) | no side box on the phone |
| 5 | Summary layout | here: 3-column glance, tile above the text, 56 px (104 from 768 px), Option N amber, two-line name, Max build (B5:371-387); heading kept (fe.41) | task-532 (cover card and glance, its rows 2.1 and 2.5); this card adds the tile to the shared item |
| 6 | Tiles on Options 5 to 8 | here: every drawn option, glance and Rail | here: every summary item and sheet row |

- **375 px:** one column; box 204; glance 3 columns; no Rail.
- **768 px tablet:** column up to 688; box 320 with the desktop frame; glance tiles 104.
- **1100 px:** Rail beside, with desktop-frame tiles.
- **Phone:** phone frame only.
- **Admin:** as v6.
- **Files:** each card writes its own parts of ReportBinding.tsx, reportPage.ts and the goldens, never the same parts. The overlap is ordered: task-532 depends on task-485 and is planned on its fold. No item is planned by both cards.
- **Words:** see trap 13.

### 7. Not built here
- **task-525:** concepts, See blueprint, selectConcepts, the stable cache key and right-sized files (RR-0923 (b)).
- **NO TASK:** VIEW-S.
- **task-132, task-186, task-187:** the ROOF pictures.
- **task-138:** the renovation card pictures r1-r5, and its open questions (REPORT-5 Option 7; REPORT-4 Q4).
- **No place on the page:** rows 5b and 6b.
- **The cards that bind storeys:** an option's side.storeys part (task-132, task-135, task-138, task-186, task-187).
- **Other cards:** the phone title row, cover, frame and glance (task-532); B5's other 768 px and 1100 px rules: type sizes, card padding, the cover with its wordmark (Q-C).
- **Not in the plan:** the pitched lid for Option 3 (REPORT-4 Q3). It is not needed and not asked.
- **Database or setting cards:** pictures in the pdf and the admin preview (the MF-44 line); the link lifetime as its own setting (E1, RR-0477); the witness recapture (RR-0477).
- **Not planned at all:** style as a stored field; bulk loading of files.

### 8. Joins and Option 3 against Option 8
- task-125, task-126 and task-289: as v6.
- Option 3 against Option 8:
  - the page serves o3 only from rows keyed o3 (one SQL, grouped by option);
  - a test proves o3 never receives an o8 row;
  - the tool refuses equal stills, or an Option 3 still with a rear block (RR-0924, RR-0983).
  - Same footprint, height and lid remain (REPORT-4 :59-63). That is a tuner matter and is not asked.

Acceptance:
1. A main picture is chosen by role and option, then corner lot, then storeys, in its frame (RR-0877, RR-0915, RR-0986 (3)). A concept carries corner, storeys and an optional lot-size band; style is not a selector.
2. The blueprint load, refusals and cascade delete work as in v6.
3. The storeys that choose a picture are the storeys the option states (its From the side line's field). A lot stating 3 never gets a set naming 2. An option stating none gets only a set naming none. The default is the fallback (MF-38). With neither, the box is empty. An unknown corner matches no corner set.
4. The phone app always shows the phone frame. The web shows the phone frame below 768 px and the desktop frame from 768 px. A width with no file for its frame shows the MF-38 empty state, never the other frame's picture.
5. The web and the phone draw the six as §6 assigns them, proven on fixtures with one row planted and on a lookup-flow test with MAXBLD_WEB_LIVE stubbed true. No served lot shows a picture until the switch is on and the operator has uploaded.
6. A picture failure never fails the report. A file that fails to load is removed (web and phone).
7. The page table changes only as follows: A4 and B4 closed, GAL and BP on task-525, VIEW-S "NO TASK (side-elevation drawing part kind unruled; task-497 card :62; Spec 126:75)", eight number parts. The response fixtures are byte-identical.
8. Every file comes from the tuner's own still through report-pictures.ts. The manifest carries the tuner page's sha256. Option 3's still differs from Option 8's and holds no rear block.
9. The McFront proof canaries a to f pass (fe.15).

Questions:
- Q-A (size): "May task-485's output review run in three parts of about 225,000 characters in all, nothing exempt, no part over the bound?" Recommended yes (RR-0968). The orchestrator may decide it under RR-0968, as for task-531.
- Q-B: "If the phone red run is refused again, may task-485's phone tests be recorded red by reading plus in-memory plants (the task-521 RR-0975 form)?" Recommended yes.
- Q-C: "Open a web report-shell card (LANE-REPORT) for B5's other 768 and 1100 px rules (cover card, type sizes, tile look, summary heading), the web twin of task-532?" Recommended yes.
- D (fact, not a ruling): "Have you uploaded any picture in the dev media library?" If yes, those rows keep their old keys, are not shown, and are re-loaded after the close.

UNVERIFIED:
- that the tuner still can render with a transparent background;
- that the corner "Not saved yet" rows are final;
- that no dev picture rows exist;
- the seed outputs other than report-presentation.json and report-v2.decl.json;
- round-266 still free at launch;
- the size figures (estimated, not measured);
- the slug of the renamed card file.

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

DATED NOTE 2026-12-08 night (board record by the orchestrator): PLAN-485-v7 posted as the planner handed it back (read at board head ec208dbf5; saved at ~/Buildo-scratch/lanes-20261209/plan485/PLAN-485-v7.txt), replacing v6 whole: the board moved under v6 (folds of tasks 502, 523, 522, 188, 519, 527, 79, 521, 526) and the operator ruled RR-0979 to RR-0989. The title, Description, acceptance criteria 1 to 9 and the Files line are the planner's texts, placed through the card tool; the first Files path is the card file's real name after the title change. The queue id is MF-130 (MF-129 is task-97's; claimed in ~/Buildo-scratch/ids/MF-130). Dependencies: task-520 removed (RR-0980, operator, verbatim: "485 first"), task-97 added (shared files; this card launches after task-97 folds). The label PLAN-NEEDS-REFRESH stays until the plan review of v7 is ruled. The plan's questions Q-B, Q-C and fact D go to the operator; Q-A (review size) is the orchestrator's under RR-0968.
<!-- SECTION:NOTES:END -->
