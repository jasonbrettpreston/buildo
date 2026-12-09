---
id: TASK-485
title: >-
  McReport card 2: the main pictures from the picture tuner, drawn as the most
  recent mock draws them, and the place to load all three kinds of picture
status: LATER
assignee: []
created_date: '2026-12-01T14:40:00Z'
updated_date: '2026-12-09T17:05:00Z'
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
6. The page table: the small pictures (A4) and the picture box (B4) are closed, an option number is added to each option, and the page frame's note says the web column widens from 768 px. The concept gallery and See blueprint (GAL, BP) move to task-525. The From the side drawing (VIEW-S) becomes NO TASK.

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
- [ ] #6 The page table changes only as follows: A4 and B4 closed; GAL and BP on task-525; VIEW-S "NO TASK (side-elevation drawing part kind unruled; task-497 card :62; Spec 126:75)"; eight number parts; the A0 frame's why. The response fixtures are byte-identical. The five props goldens change only in the option picture box class (h-[240px] to the 204 px class on every option node, with radius 18 and the stage colour), the removed ground strip, the 72×52 tile on every summary item and sheet row, and the page view member that report-page-capture.ts rewrites for the number parts.
- [ ] #7 A picture failure never fails the report. A file that fails to load is removed (web and phone).
- [ ] #8 Every file comes from the tuner's own still through report-pictures.ts. The manifest carries the tuner page's sha256. Option 3's still differs from Option 8's and holds no rear block.
- [ ] #9 The executable McFront proof canaries a to f pass (mcfront-proof.infra.test.ts; fe.15).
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
PLAN-485-v7.2. Planner, read-only, 2026-12-08.
- Read at board head ec208dbf5 ("docs(137_mcqueue): queue row MF-126 for task-521, written in the BUILT state after the fold").
  - Since v6's head 918929017 these cards have folded: task-502 (migration 341 and the selector), task-523, task-522, task-188, task-519, task-527, task-79, task-521 (dd3ab9100) and task-526 (8dbe2a505).
- Running lanes at this head are task-97 (mcengine97), task-531 (mcphone531) and task-528 (tooling). Their files are cited by quoted string, never by line:
  - task-97: read-stored.ts, project.ts, report-compute.ts, report-v2.decl.json, web_landing.sample.json, src/tests/fixtures/report-page/, src-sql-ledger.json, Spec 114 and the two 127 outputs;
  - task-531: census/contracts.json, the 127 outputs and Spec 117;
  - task-528: Spec 137 and the backlog tools.
- The mock is candidate 5: ~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html, called "B5" below. I read it with REPORT-5.md and REPORT-4.md. The approved report before it is pub-v3 B-current.html ("v3").
- Nothing was run, no database was read and no file was written.
- The Files line is in the Description and is not repeated here (trap 10).
- v7.1 is v7 with the round-1 plan folds restored. Each restored fold keeps its quoted words, re-pointed to this head. The folds that v7 overturns are listed apart, for the plan grounder.
- v7.2 is v7.1 with the changes of the route ruling Sonnet-Rule-PR485 (sections A.1, A.2 and B step 1). They are listed under "v7.1 to v7.2".

### What changed from v6
Dropped:
- The six "Named departures from draft v3" of v6 §6, and ruling (f).
  - RR-0989: "Definetly, drop them from task 485 - it needs to match the most recent mock."
  - F16, F7, F7b and E15 are superseded for these six only. Their text is kept.
- Q1 PENDING, now ruled. RR-0922 (3), "3y": the phone draws pictures with expo-image, added to the closed component list.
- Q2 PENDING, now ruled. RR-0923 (a), "yes": short-lived server-signed links.
- The v6 phone shade View. It went with departure 2.
- The dark box. Picture fill reads bg-report-outer, and that is #ffffff at this head (globals.css:101).
- The dependency on task-520 (RR-0980, "485 first"; see Q-3).
- Today's two scenario keys as picture keys (see Q-1).
- The reading "an uncomputed corner is interior". read-stored PARCEL_SQL now reads "CASE WHEN centreline_dataset_version_when_enriched IS NULL THEN NULL ELSE is_corner_lot END AS is_corner_lot".
- "until task-132 stores their roof pairing". The pairing is stored now (increment5-fitted-family.logic.test.ts:292, MB-117, task-130).

Added:
- The tuner render tool (RR-0985, RR-0979, RR-0963, RR-0953).
- Pictures keyed by option id o1 to o8 (RR-0989 departure 6, RR-0985; see Q-1).
- Storeys taken from the option's From the side storeys line (RR-0632, RR-0981, RR-0982, RR-0986 (2)).
- Phone and desktop frames on the web.
  - The rule: RR-0989, "it needs to match the most recent mock".
  - The mock: B5:714, "svg.model.tu-n{display:none}@media (max-width:767.98px){svg.model.tu-w{display:none}svg.model.tu-n{display:block}}". Each option's picture at B5:1094 holds a wide symbol, #tu2-o1-d, and a narrow symbol, #tu2-o1-p. Their viewBoxes at B5:798 have the 712:320 and 342:204 shapes.
  - RR-0915 (:4722), "just phone and desktop", and RR-0817 (:4309-4311), "yes", give the two report frames.
  - RR-0986 (3) covers phones only.
- The six, drawn as B5 draws them, each with one home (§6).
- The web frame at 768 px and 1100 px.
- Eight option-number parts.
- The content key picture.caption.
- The three-part size and the data table.
- MF-129 renumbered to MF-130 in every id path. MF-129 is task-97's (~/Buildo-scratch/ids/MF-129); queue :5 reads "Next free id: **MF-130**".

Re-pointed:
- Every cite, to ec208dbf5.
- The REPORT pins now hold 'Icon' (bindings.json:83; reportScreens.golden.test.ts:270).
- E-GAP 146 rows (report-schema.logic.test.ts:305).
- TG4 at report-page.logic.test.ts:169 and :172.
- F02 still has 95 fields.
- The handbook runs to fe.67 (136:232). No fe or FE id is taken.

v7 to v7.1:
- The round-1 folds are restored.
- Commits are numbered C1 to C4 again, as in v6.
- Acceptance #6 and #7 swap places.
- Acceptance 9 takes the exact canary wording.
- The A0 frame's why text changes in C4.

v7.1 to v7.2:
- Eight sentences now carry their triage quote exactly: mobile-98#6, security#2, integration#5, integration#6, integration#10, reality-check#8, regression#5 and inc-1#5.
- One sentence states the shared lookup by option id (§3).
- The desktop-frame cite is corrected (Added; §0).
- Questions Q-1, Q-2 and Q-3 are added.
- Backticks are removed from the TG4 and TAG_RE sentences.

### Known traps
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

1: applies, §5. Count pins that two commits move get both re-pins.
   - The src-sql-ledger rows move in C2 (route.ts, the delete route, list.ts) and in C4 (pictures.ts).
   - The system map moves in C2 (rule.ts) and in C4.
   Pins that move once:
   - The media-assets db arm count `afterAll(() => { expect(arms).toBe(7); });` goes to 8 in C2.
   - media-contract.logic :126 and :127 (C1 red, C2 green).
   - C3: report-page.logic TG4 (the PINNED by-section map at :169 and the owed total of 63 at :172) moves once, and the options entry leaves the map.
   - report-schema.logic E-GAP: the count sentence and the row count, re-pinned once from the regenerated table (C4).
   - surface-conformance :900 and reportScreens.golden :270 each gain 'Image' once, in C3, with a dated comment citing RR-0922 (3). bindings.json follows in C4.
   - The F02 count 95 goes to 102 in C4.
   Every value is re-read by grep at launch.
2: applies, §5 "Generated outputs". Every generated output is listed with its generator, and none is merged by hand.
3: applies, §5. Commit messages name MF-130 and name the rulings in words. No M-n, LC-n, R-XX, INV-n or BOOT-1 token is used. FE ids follow the pattern at cite-parse.mjs:31.
4: applies, header. Every cite was re-read at ec208dbf5. The running lanes' files are cited by string and re-grepped at launch after task-97 folds.
5: applies, §3 and §5. No value key and no response key is added.
   - The images are injected beside the tree (core.ts:417-419). PAGE_RESPONSE_KEYS at :428 is unchanged.
   - The eight number parts are content parts with no key.
   - So the response fixtures stay byte-identical.
   - buildPage places the new parts, so each page golden's rendered_tree and fingerprint moves, and so does the landing-sample tree. report-page-capture.ts rewrites them.
   - The five props goldens are render output and change only as acceptance #6 says.
6: not applicable, the new files (src/lib/media/rule.ts, src/lib/report-projection/pictures.ts, src/lib/supabase/report-media-signer.ts, scripts/surfaces/report-pictures.ts and their tests) sit under no chk3 component glob (docs/reports/policy/policy-config.json:3-8).
7: applies, §4 "Pins".
8: applies, §3 "Where each value comes from".
9: applies, §5. Each golden has a named writer.
   - The props member is rewritten in C4 by the lane's scratch run of reportProps(view): the task-518 form (commit 09eef454e), rerun on the folded base.
   - The page views are written by report-page-capture.ts.
   - The admin goldens are written by hand (the MF-37 form).
   - The witness catalog is written by hand (the MF-19 form, 9a98e8b26).
   - census/contracts.json is mirrored by hand.
10: applies, Description. The Files line is written once, there.
11: applies, §5. The red evidence files and the panel record are each written once, last. The pre-registration round is claimed once.
12: applies, §6 (375 px, 768 px tablet, 1100 px, phone).
13: applies, §6 "Words".
14: applies, §7, and see the superseded list. Every task-502 hand-off and every F1 to F20 and E1 to E20 item is either built or listed.

### 0. Rulings and readings
Each ruling is quoted verbatim from ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md.
- RR-0979 (:5185): "task 485 ensure we are using the new main images ...".
- RR-0980 (:5191): "485 first". It was asked as task-132 against task-485 (:5190).
- RR-0981 (:5196): "That's not correct - needs to be corrected -". The reading at :5198 is that the built selector, keyed on the fitted storeys, is as ruled.
- RR-0982 (:5202): "We should use either 2 or 3 stories ... the main images match the best fit for sure".
- RR-0983 (:5208): "... you were also going to update the building in option3 - it matched the sixplex which is erroneous".
- RR-0924 (:4797): "the trick is removing the cetner vertical lines in option three".
- RR-0985 (:5219): "Mock change looks good accepted add - ensure this model is used for all the tuner card setting saved for the main images in the report".
- RR-0986 (:5225): "1 3 stories 2, needs to match 3. yes". Item (3), "phones show his phone-frame picture", covers phones only.
- RR-0915 (:4722): "... ALos I didnt create animation versions because we dont need these for the report - just phone and desktop."
- RR-0817 (:4309-4311): "yes", to "add those one or two shapes to the tuner as Report (phone) and Report (desktop)".
- RR-0984 (:5214) and RR-0988 (:5235): task-532 is the phone shell card.
- RR-0989 (:5240): "Definetly, drop them from task 485 - it needs to match the most recent mock."
- The web desktop frame from 768 px rests on RR-0989 and B5:714, :1094 and :798 (see Added), with RR-0915 and RR-0817.
- RR-0628 (:3218) and RR-0632 (:3235): "just state the total nbr of stories and it should match the main image".
- RR-0922 (3) (:4784-4785) and RR-0923 (a) (:4790-4791).
- RR-0874, RR-0877, RR-0652 (b), RR-0920 (c) and (d), RR-0477, RR-0716, RR-0544 and RR-0968: as quoted in v7.
- fe.05 (136:46), fe.46 (136:169), fe.61 (136:214), fe.63 (136:220) and fe.41 (136:154): as in v7.
- Spec 126 §4 item 4 makes a new component kind an operator ruling before it is built. Image has that ruling (RR-0922 (3)), and no other kind is added.
- MF-38's row (MCFRONTEND-QUEUE.md:294) records O-1 b: "every target, pdf included, shows the same one image". It rules one image on every target, not a phone component kind. The phone kind is ruled separately by RR-0922 (3).

Plan grounder rulings (GROUNDER-PLAN.md):
- (a) The scenario default picture is kept. select.ts falls back step by step to the default (select.ts:102), per the operator's 2026-11-09 "targeted scenario images".
- (b) and (e) are ruled yes (RR-0923 (a), RR-0922 (3)).
- (c) E1: link lifetime, as below.
- (d) is reworded in §3.
- (f) and (g) are superseded for the six by RR-0989. The web failure removal (F7b, E15) stays (fe.54).
- (h), (i) and (j) are kept.

Readings (mine, not rulings): (a) to (e) as in v7.
- (d) "This model" means the tuner's own still for every saved row.
- (e) The storeys that choose a picture are the storeys the option states.

### 1. Findings (board at ec208dbf5)
Gap rows:
- The gap rows tagged task-485 are the same 18 as before, and owed totals 63.
- A0 reads "page frame: one column, max 430, gutter 16 (component)" (report-page.json:66-67).
- report-schema.mjs and report-page.logic.test.ts both test tags with one regular expression, TAG_RE (report-schema.mjs:537; report-page.logic.test.ts:109). It accepts a task list or NO TASK, optionally followed by one bracketed reason. gapTable throws "a malformed task" on any other tag (report-schema.mjs:573). So NO TASK can be followed only by a parenthesised reason (F1).

Web page:
- The picture box, ReportPage.tsx:282-292: `h-60`, rounded-[14px], line and sky gradient, a shade, the label, title and tag over it.
- Image lookup: `images?.[s.scenario]` (:470).
- SummaryItem is a bordered card (:360-371), in the summary nav (:458-468) and in the task-521 Rail (:379-412).
- Root: 430 px with the 1100 px grid (:583-586).
- Picture is at ReportView.tsx:48-54, with the comment "pdf included: no script island in a print row" (:44).
- ReportPageToggles.tsx is the only client module (:81).

Phone:
- The picture View, ReportBinding.tsx:381-389: ground strip, pictureHead, tag, picture.caption.
- The summary is at :417-434. summaryItems (:478-483) is shared with optionsBody (:488-500).
- UNSHOWN is at :68. reportProps is at :553, called at ReportPageHost.tsx:109.
- reportPage.ts:108-137: picture 'relative h-[240px] overflow-hidden rounded-[14px] bg-report-sky'. Caption is already an absolute chip.
- COMPONENTS (SurfaceRenderer.tsx:31) has no Image. expo-image is installed (mobile/package.json:37) and required (Spec 90 §12, 90_mobile_engineering_protocol.md:106).

Selector:
- select.ts:115 requires the edges (:120).
- The match rule is at :99 and the fallback at :102.
- report-images.json:2 names the fitted storeys, with `member_pitched`.
- The test calls everything through `pick` (:25); the edges asserts are at :142-143.

Migration 341 and the media contract:
- 341 adds role, concept_asset_id, media_assets_blueprint_order and media_assets_report_order (scenario_key, rule, role, position). It seeds no media row.
- The scenario enum is at media-contract.json:44-50 and its $comment at :2. The pins are media-contract.logic.test.ts:126, :127 and :131.

Lookup:
- 95 whitelisted names; the census twin reads "pick-by-name of 95 field(s)" (read by string). Parity is checked at consumer-parcel-lookup.infra.test.ts:153.
- The server schema is strict (lookup types.ts:184). The phone schema is a plain z.object (schemas.ts:407), which strips an unknown key.
- The picture read runs before the meter (lookup route.ts:132, openReport).

Storeys parts and scenario keys:
- Only `o1.side.storeys` (report-page.json:1131-1133, storeys_fit_pitched) and `o2.side.storeys` (:1934-1936, storeys_fit) exist.
- o3.row.storeys binds storeys_max (:2828).
- Only o1 to o4 carry a scenario key (report-page.json:976, :1779, :2528, :3059). o5 (:3192), o6 (:3283), o7 (:3365) and o8 (:3456) carry none.

Content:
- page-text.json is the input of seed-report-v2.mjs (outputs at :608-610 and :735).
- "lotview.caption" reads "Not from a survey. Illustrative." (page-text.json:156).
- caption_default reads "Illustrative — not this lot" (report-presentation.json:479).

Tokens:
- report-stage, report-soft, report-amber-ink and report-amber-soft exist (globals.css:110-123).
- The B5 gradient stops are not tokens.

Tuner:
- index.html is 151,049 bytes, built by build3.mjs.
- SETS (:1530); openSet (:1591); downloadPNG (:1887); HAS_REAR (:1290); Daylight tokens (:9-11).
- The mock lane's tuner-render-set.mjs stops on any changed value. Its PNGs are 47 to 111 KB.
- Precedent for a render script in the repo: scripts/surfaces/brand-images.ts (task-512, RR-0785 item 4), with src/tests/surfaces/brand-images.logic.test.ts.

What task-521 built of the six (dd3ab9100):
- the 1100 px side box, with bordered rows and no tiles;
- the phone options sheet, with text rows only.
It built no picture box, caption, title row, glance or tile.

### 2. The place to load (C1 red, C2 green)
Picture key (see Q-1):
- The picture key is the option id. The scenario_key enum becomes the report-page option section ids, o1 to o8, with the join lock both ways.
- The comment at :2 is reworded. The test at :131 is retitled "scenario_key enum equals the report-page option ids, both ways".
- Precedent: the heart stores the option id (ReportPage.tsx:26, :30).
- Concepts use the same keys.

media-contract.json:
- `kinds.blueprint` = {requires [concept_asset_id, position], alt_required true}.
- roles:
  - main: rule_keys [corner, storeys, frame];
  - concept: rule_keys [corner, storeys, lot_size_band];
  - blueprint: position 1 to 5.
- request_schema gains role, corner, storeys, frame, lot_size_band and concept_asset_id. It stays in the MF-42 subset with additionalProperties false, so a raw rule is refused.
- The alt request property gets a pattern that refuses { and }.
- The six lot-size band ids are the ones in task-502's report-images.json (bands.lot_size, IMG-1 b): under_1000, 1000_2000, 2000_3000, 3000_4000, 4000_5000 and 5000_plus.

Role and request shape:
- Role defaults to main; migration 341 makes role NOT NULL DEFAULT main, so earlier rows read main.
- A report_image post naming none of role, corner, storeys or frame is the scenario default: a role-less post inserts as main with rule NULL. Today's fields (kind, scenario_key, position, alt, file) stay the shape. Only scenario_key's values become option ids.
- A post naming any of corner, storeys or frame must name all of that role's rule keys; otherwise it gets 400 with a message naming the missing ones. contract.ts enforces this per-role completeness (superRefine). So a main picture naming a set without storeys gives 400.

contract.ts, types.ts and rule.ts:
- contract.ts and types.ts add 'blueprint'.
- contractFindings joins rule_keys to report-images.json.
- src/lib/media/rule.ts (new) holds a pure buildRule that builds the rule in rule_keys order from the request fields. It never takes client JSON for the rule.

route.ts:
- It calls buildRule and keeps its inline SQL.
- role = 'blueprint' exactly when kind = 'blueprint'.
- The duplicate check is `rule IS NOT DISTINCT FROM $3 AND role = $4`, for report_image only. Blueprints rely on 341's unique index, whose 23505 maps to POSITION_TAKEN.
- The INSERT names role, rule and concept_asset_id.
- The refusal sentences are err() messages:
  - NOT_A_CONCEPT (409): "That picture is not a 3D concept, so a blueprint cannot be linked to it";
  - a blueprint's POSITION_TAKEN (409): "That place is already taken for this concept";
  - place 6 (400): "Place must be 1 to 5".
- The audit row gains the new columns.

[asset_id]/route.ts:
- A concept's blueprints are locked FOR UPDATE and deleted first, with one media_delete audit row each.
- Storage objects are removed after commit. object_removed is false if any removal fails, and each failure is logged at stage media_delete_remove.

list.ts:
- It reads role, rule, concept_asset_id and the concept's alt.
- It shows the set in words from admin content, and asset_id.

Admin surfaces:
- The upload form stays one flat RJSF form from the request schema. The server refuses unused fields by name, and the concept id is a typed uuid.
- The frame help reads: "Desktop files are drawn on screens 768 px wide and wider."
- admin_media_delete.content.json holds the confirm sentence: "This deletes the concept and its linked blueprints. It cannot be undone."
- The F08 descriptors and contents gain the new fields.
- Each F08 contract descriptor edit is mirrored byte for byte in census/contracts.json in the same commit, rebased on the task-523 fold. It is re-read after the task-531 fold.
- The admin-new.json data_story names the three kinds. The 127 outputs are regenerated.

Witness catalog:
- media_assets gains "concept_asset_id" and "role" by hand, in sorted form (the MF-19 form).

select.ts and report-images.json:
- `frames` = {ids [phone, desktop]}.
- selectImage takes an optional frame. It first drops main sets that name another frame, then removes frame from the remaining rules before the role, selector, identical-rule and duplicate-position checks.
- An unknown frame throws. A set naming no frame serves every frame.
- The edges are read only when a main set names frontage_band (F6).

### 2a. The render model (RR-0985): the tuner's own still, made by one repo tool
Where the model lives:
- It stays in the tuner page, the operator's artifact (RR-0784). The repo neither copies nor ports it.

How it reaches the repo: one tool, scripts/surfaces/report-pictures.ts (tsx), in the brand-images.ts form. It is tested by src/tests/surfaces/report-pictures-render.logic.test.ts and goes through the real hooks and the suite.
- Run it as: `node_modules/.bin/tsx scripts/surfaces/report-pictures.ts --tuner <tuner page> --set <saved set file> --out <dir>`.
- parseSet reads every saved-file form:
  - separators: tab, " | " and four spaces;
  - frame cells: "report phone 342:204", "Report (phone)", "report desktop 712:320", "Report (desktop)" and "Report (desktop";
  - lot cells: "interior", "Interior" and "Corner (sketch)";
  - the set header line.
- rowToUpload:
  - maps tuner rows 1 to 8 to o1 to o8, and names the skipped rows 5b, 6b and r1 to r5;
  - sets the rule as {corner, storeys = the set's storeys, frame};
  - builds the alt as the row's Name cell, then " · ", then the set name.
- main:
  - opens the tuner and calls openSet;
  - passes the values through the tuner's cleanOpt and stops if any angle, zoom, move, storeys or neighbours value changes;
  - writes the tuner's own stillFile, rasterised by the declared Chromium at twice the frame size, as PNG;
  - writes manifest.json, with each file's upload fields and sha256 plus the sha256 of the tuner page and of the set file.
- Option 3 check (RR-0924, RR-0983): the tool stops if the Option 3 still equals the Option 8 still of the same set and frame, or if it holds a rear block (HAS_REAR[3] pieces b1 and b2).
- The tool writes nothing to the repo, the database or storage.

Loading the files:
- The operator loads them in the admin library (§2).
- Upload files must be PNG, JPEG or WebP and at most 2,000,000 bytes (media_upload_max_bytes; the admin may raise it to 3,000,000). The tool's PNGs are about 50 to 110 KB.

Rules kept:
- No side copy of the tuner.
- Daylight: the tuner's tokens.
- fe.05: the geometry runs offline in the tuner, and the page only shows and compares.

Reused:
- the 341 rows;
- select.ts;
- report-images.json;
- the page table;
- Picture (web);
- expo-image's Image (phone, RR-0922 (3));
- createMediaStorage and signMany (storage.ts:50, :63);
- readMediaLimits (contract.ts:181);
- SummaryItem, with a layout variant.
No other new component.

### 3. The picture read (C3 red, C4 green)
src/lib/report-projection/pictures.ts (new):
- pictureFactsOf(lot, rows, table) is pure. For each option section it gives:
  - corner = parcels.is_corner_lot as read, or null;
  - storeys = the raw value of the field named by that option's `<option>.side.storeys` part, or null when the option has none;
  - frontage_m and lot_size_m2.
- Today o1 storeys is storeys_fit_pitched, and o2 is storeys_fit. o3 to o8 are null until a card adds their line (task-132, task-135, task-138, task-186, task-187).
- A non-finite value becomes null. A null fact matches no set that names it (select.ts:99), so only a set that does not name that key can serve it.
- readOptionPictures(db, facts, signer):
  - runs one SQL over kind report_image, role main and scenario_key = ANY(the option ids), ordered by scenario_key and position. It uses media_assets_report_order.
  - The rows are grouped by scenario_key, then by rule. The scenario_key column holds the option id.
  - selectImage runs for frame phone and for frame desktop.
  - It signs in one batch, with the TTL and timeout read through readMediaLimits.
  - The whole read (query, choose and sign) runs under one deadline: media_storage_timeout_ms (default 15,000 ms, bound 60,000). On expiry it returns no images and logs.
  - A lot the meter then refuses (lookup route.ts:132, after the read) may wait up to that long (accepted).
- The result is `images: Record<option id, ViewImage>`. ViewImage gains two optional fields:
  - expires_at;
  - desktop: {asset_id, alt, src, expires_at}.
  The caption is the content text picture.caption.
- Failures:
  - an ImageSelectError on one option is logged, and that option is empty;
  - a database, signing or deadline error is logged and gives {}.
  - Logs carry stage, counts and asset ids only, never a URL. Pictures never fail the page (fe.54).

Where each value comes from (trap 8):
- corner: read-stored PARCEL_SQL, null until the centreline enrichment;
- storeys: the stored record rows or the compute;
- pictures: media_assets main rows.
- Lifetime. The customer link lifetime is the existing admin setting media_signed_url_ttl_seconds (read through readMediaLimits, bounds 60 to 3600, default 600 s). Its own setting is owed to a database card (E1).
- Before any upload, or while MAXBLD_WEB_LIVE is false (src/lib/parcels/report-record.ts:146), nothing shows.

What a person sees meanwhile:
- A page held open for more than about 10 minutes draws the empty box for that option until the silent refetch re-signs it on the phone, or until the page is reloaded on the web.

Facts path:
- project.ts projectStoredPage returns picture_facts.
- read-stored StoredPage gains it, optional.
- ComputedLot carries it.
- LotOutcome (report-record.ts:88) gains it, optional.
- lookup-flow.ts sets `page.images = await readOptionPictures(...)` after mobilePageView (:162).

Response:
- core.ts:33: ViewImage gains the two optional fields. The images comment (:417-418) says the key is the option id.
- Both renderers find the picture by the same lookup, by option id. The web page and the phone binding each read the images record at the option section's id. Neither renderer keys a picture by scenario, and no tree part or second key is added.
- lookup types.ts:184: an optional strict images record.
- The phone mobile/src/lib/schemas.ts ReportPageViewSchema gains an optional images record, plain, not strict.
- The F02 field_whitelist and its census twin gain images, asset_id, alt, caption, src, expires_at and desktop. 95 becomes 102, and consumer-parcel-lookup.infra.test.ts:153 follows.

Signer: src/lib/supabase/report-media-signer.ts (RR-0923 (a); Spec 113:66-69):
- It exports only signReportPaths.
- It accepts only the exact path shape report_image/<uuid>.png, .jpg or .webp that pathFor writes. pathFor is at contract.ts:122.
- A path of another shape is skipped and logged by stage and count, and the rest are signed.
- blueprint/ is task-525's. The role = main restriction is in the SQL alone.
- It reads the project URL without a non-null assertion and fails closed when it is unset. No entry is added to the non-null-assertion pin.
- It reads no table, does not touch admin.ts and has no NEXT_PUBLIC secret.
- Only src/lib/report-projection/pictures.ts (and the lookup route chain) imports it.
- Dated notes of at most 600 characters each go into Spec 114 §6 and Spec 126 §6.5.

Expiry:
- Both clients compare the current time with expires_at and draw the empty box for an expired image.
  - The web compares in ReportPage.
  - The phone compares in ReportPageHost.tsx (:109), before reportProps, so the binding stays pure.
- A dated Spec 99 note names images[].src as a short-lived link to an illustration, with its expires_at, and says an expired image is not drawn (Spec 99:97).

Web failure:
- In the Picture fill case, a failed load removes the figure and its caption.
- A small client leaf, PictureImg, in ReportPageToggles.tsx does this on the report page only. The preview card and the print row keep the plain img (ReportView.tsx:44).
- PictureImg is added to that module's exports in bindings.json.

Phone drawing:
- It is expo-image's Image (already in mobile/package.json; Spec 90 section 12), imported into COMPONENTS and added to mapping.mobile.REPORT. No mobile module imports Image from react-native.
- The picture View loses its ground strip. It becomes 204 px high, radius 18 and bg-report-stage, with the Image inset (6/4/18 px, contain).
- The caption is the existing L.caption chip, filled from images[o].caption only when an image is shown.
- onError removes the Image.
- A 72×52 tile with radius 10 is the left column of every summary item and every sheet row, on all eight options. With no picture, the tile shows the box's empty background.
- The number part is UNSHOWN on the phone until task-532 draws it.

### 3a. The data
- Stored picture rows: none in the repo (341 seeds only the five edges). On dev: none known (UNVERIFIED; question D).
- Saved tuner rows:

| Set | Report phone | Report desktop | Renovations |
|---|---|---|---|
| set1 interior 2 | rows 1-8, 5b, 6b | rows 1-8, 5b, 6b | desktop; phone in three files (REPORT-4 Q4 open) |
| set2 interior 3 | rows 1-8, 5b, 6b | rows 1-8, 5b, 6b | desktop and phone |
| set3 interior 4 | rows 1-8, 5b, 6b | **MISSING** (RR-0983) | desktop and phone |
| set4 to set6, corner 2, 3, 4 | rows 1-8, 5b, 6b | rows 1-8, 5b, 6b | **none** |

- Gaps:
  - the interior 4-storey desktop rows for o1 to o8;
  - corner renovations and the set1 renovation phone file (task-138's);
  - rows 5b, 6b and r1 to r5 (no page place);
  - the corner files' header "Not saved yet" (UNVERIFIED).
- What shows now: 22 files serve at launch. They are o1 and o2 × interior and corner × 2, 3 and 4 storeys × both frames, less the missing interior-4 desktop files.
- A missing row, under the existing rule (select.ts:102; MF-38 "the ruled empty state (no figure, no caption)", ReportPage.tsx:282-283), draws the empty box at that width, never the other frame.
- The re-paste: the orchestrator saves the set3 desktop file and runs the tool, and the operator loads the files. This is data only: no commit and no new card.
- After the close. After his first upload, the orchestrator looks at one real main row on the phone and in the summary tile.

### 4. Tests (red first)
C1, red step (§5):
- media-contract.logic:
  - the blueprint kind and the roles;
  - rule_keys ⊆ selector ids ∪ {frame};
  - frames and bands joined;
  - :131 retitled and re-pinned to o1 to o8;
  - media-contract.logic.test.ts:126 and :127: to the final property set (C1).
  - a partial set is refused by the per-role completeness check;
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
  - a forced non-23xxx INSERT failure and a forced cascade-delete failure, each giving 500 with a human message and no raw err.message;
  - the list shows words, asset_id and the link;
  - :202, :211 and :239 re-pinned to option ids.
- admin-media.security:
  - 401 and 403 unchanged;
  - a raw rule refused;
  - a non-uuid concept id gives 400.
- media-assets.db (test stack):
  - arm (g) re-pinned to the new INSERT;
  - a new arm (h);
  - the arm count goes from 7 to 8.
- report-image-select.logic:
  - the frame filter both ways;
  - a set naming no frame serves both;
  - frame is stripped before the checks;
  - an unknown frame throws;
  - lazy edges, with :142-143 re-pointed.
- Plants:
  - `AND role` removed;
  - no blueprint-first delete;
  - a raw rule accepted;
  - frame not filtered.

C3, red step:
- report-pictures.logic:
  - o1 storeys is storeys_fit_pitched, and o2 is storeys_fit; null for o3 to o8;
  - a set naming 2 is never served to a lot stating 3;
  - a default is served when no set matches;
  - corner true, false and null;
  - phone and desktop are chosen separately, and a missing desktop stays empty;
  - o3 never receives an o8 row;
  - the rows of two options sharing one rule are each served;
  - each failure is isolated and logged, with no URL in the logs;
  - the TTL and expires_at;
  - the SQL reads only report_image and main.
- supabase-report-media-signer.security:
  - the path shape;
  - no `.from(` except `.storage.from(`;
  - under src/lib/supabase/;
  - no admin.ts or database import;
  - only pictures.ts imports it;
  - no NEXT_PUBLIC secret;
  - no non-null assertion.
- parcels-lookup-page.logic (MAXBLD_WEB_LIVE stubbed true):
  - images and desktop present with picture_facts, absent without;
  - a stray key refused.
- report-page.ui:
  - below 768 px: h-[204px], radius 18, the stage, the inset img;
  - from min-[48rem]: 320 px, radius 16, the desktop source;
  - no desktop file: the figure is hidden from min-[48rem]:;
  - the 204 px picture carries the contract alt;
  - the caption chip "Not from a survey. Illustrative." only with an image;
  - the title row above the box, with the heart at its right (fe.63);
  - the 3-column glance with a tile for every drawn option;
  - the Rail rows with 72×52 tiles;
  - a 375 px case for the 204 px box and the 56 px glance tile;
  - the root at 768 px and 1100 px;
  - expired draws the empty box;
  - the error event removes the figure (PictureImg);
  - the MF-38 empty-state test (:250) stays green;
  - :572, :619 and :636 re-pinned.
- report-page.logic:
  - B4 is in frames, and the MF-38 B4 test is rewritten in C3 to read B4 from frames. The frames entry's why keeps MF-44, MF-22 and caption_default. It says the page caption is picture.caption in place of caption_default (RR-0989).
  - A4 is closed.
  - GAL and BP are tagged task-525.
  - VIEW-S reads "NO TASK (side-elevation drawing part kind unruled; task-497 card :62; Spec 126:75)".
  - A planted tag in the "NO TASK: ..." form stays refused.
  - There are eight number parts.
  - TG4 is re-pinned.
  - P1 holds.
- report-pictures-render.logic:
  - parseSet on each file form;
  - the row mapping;
  - the rule and alt words;
  - the stops;
  - the Option 3 check;
  - no browser import at module load.
- Phone (outside the related run):
  - reportPage.behaviour:
    - the Image accessibilityLabel is the alt;
    - the caption appears only with an image;
    - no ground strip;
    - box 204, radius 18;
    - onError removes the Image;
    - the host drops an expired image;
    - a tile on every item and sheet row;
    - the phone schema keeps images;
    - number is unshown.
  - mobile surfaceRenderer.smoke: an Image node renders through COMPONENTS, and no mobile module imports Image from react-native.
  - reportScreens.golden :270 gains 'Image'.
- surface-conformance:
  - :900 gains 'Image'.
  - In the same file, a new expo-image importer test in the SvgXml form (E11). It checks that the importers are exactly SurfaceRenderer.tsx.
- Plants:
  - storeys ignored;
  - desktop served for phone;
  - an ad_creative path signed;
  - an expired image drawn;
  - Option 3 equal to Option 8 accepted;
  - the caption drawn with no image.

Pins (trap 7), each moved once:
- media-contract :126, :127, :131;
- admin-media.infra :202, :211, :239;
- the db arm count;
- select :142-143;
- F02 95, census twin, consumer-parcel-lookup :153;
- reportScreens :270 and conformance :900;
- TG4 :169 and :172;
- E-GAP :305 and its sentence;
- report-page.ui :572, :619 and :636;
- The props goldens, which change in the box class and the summary tile. They also lose the ground strip and gain the page view member for the number parts (Acceptance 6).
- the admin goldens;
- the src-sql-ledger rows and their catalog check;
- report-record.infra and parcel-lookup-gate.infra stay unchanged (the new field is optional).

Kept green with no edit: render-smoke.logic, contract-binding.logic, binding-standard.logic, admin-media.golden, report-image-select.regression, report-image-lot-band.property, StaticBinding.tsx, web-landing.ui, report-view.ui, the admin-preview card, and web-daylight.logic (the new tokens resolve).

### 5. Commits, gates, order, generated outputs, size
Commit 0:
- C0: prereg-MF-130-1.json and panels/MF-130.json, committed alone with the card.
- The orchestrator claims ~/Buildo-scratch/ids/MF-130 and the next round id (round-266, UNVERIFIED at launch) by mkdir.
- rules[] holds FE-18, FE-31, FE-34, FE-41, FE-46 and FE-54. The totals are copied by script from the newest prereg.

Red and green:
- C1 (red step): the C1 tests are staged alone. The pre-commit related run refuses the commit. The failing lines go to docs/reports/red-evidence/MF-130/c1-red.txt. Nothing lands.
  - media-assets.db is made red by a test:db run on the test stack.
- C2 (green): the C1 tests plus §2 code and its generated outputs, through the real hooks.
- C3 (red step): the C3 web tests are staged alone and refused, and the failing lines go to c3-red.txt.
  - The phone tests are outside the related run. They are made red by a phone-runner run from mobile/ before the code (c3-phone-red.txt), or by Q-B if that run is refused.
- C4 (green): §2a, §3 and §6 code, the page table and the generated outputs.

Gates:
- C1 to C4 also run mobile-typecheck and mobile-tests (.husky/pre-push-checks.sh:12-13). The lane runs both by hand at each step, because the pre-commit hook runs neither. No phone build is claimed.
- C2 and C4 run the related-tests step (Spec 00_engineering_standards 10.2) for select.ts, contract.ts, project.ts and read-stored.ts, plus core.ts and pictures.ts.
- Then the station, the output review and the close.

Generated outputs:
- C2:
  - node scripts/analysis/src-sql-ledger.mjs --write;
  - node scripts/violations/generate-surface-registry.mjs --emit-descriptors, then the plain run, then --check;
  - npm run system-map;
  - by hand: census, admin goldens, witness catalog.
- C4:
  - node scripts/surfaces/_schema/seed-report-v2.mjs --write (report-presentation.json and report-v2.decl.json; the other two outputs only if they move);
  - node scripts/analysis/report-schema.mjs --write;
  - npx tsx scripts/surfaces/report-page-capture.ts, then --check (the page goldens, the landing-sample tree and the mobile page views);
  - the props member, by the scratch reportProps run;
  - src-sql-ledger.mjs --write;
  - npm run system-map;
  - the F02 descriptor and census twin, by hand.

Landing order (see Q-3):
- after task-97 folds, and after task-531.
- The lane re-greps every pin at launch.
- The second folder resolves hand files in a merge commit (Spec 137 §7.4).

Size (RR-0968):
- Part 1 (C2), admin and chooser: about 73,000 characters.
- Part 2 (C4, server, signer, phone and notes): about 84,000.
- Part 3 (C4, web, page table and tool): about 70,000.
- The total is about 225,000, with each part under the 120,000 lens bound, so Q-A applies.

### 6. Layout, the six, each with one home
| # | Departure dropped (RR-0989) | Web | Phone |
|---|---|---|---|
| 1 | Picture box and radius, no dark box | here: 204, radius 18, stage gradient (new globals.css tokens); from 768 px 320, radius 16; insets 6/4/18 and 12/16/24 (B5:87-91, :261) | here: 204, radius 18, report-stage |
| 2 | Title above the picture | here: number badge 28 px (amber-soft, amber-ink) and title (B5:95-96, :262); the label is visually hidden; the heart sits at the right of the row (fe.63) | task-532 |
| 3 | Caption chip and wording | here: "Not from a survey. Illustrative.", 13/18, report-soft, bottom right (B5:93, :460) | here: L.caption |
| 4 | Side box and its tiles | here: Rail rows with a 72×52 tile, radius 10 (B5:294-295); root max 688 from 768 px; 1100 grid minmax(0,1fr) 320, max 1120, gap 64 (B5:255, :271); A0's why updated | none on the phone |
| 5 | Summary layout | here: 3-column glance, tile above, 56 px (104 from 768 px) (B5:371-387); heading kept (fe.41) | task-532; this card adds the tile to the shared item |
| 6 | Tiles on Options 5 to 8 | here | here |

Layouts:
- 375 px: one column, box 204, glance 3 columns, no Rail.
- 768 px: column up to 688, box 320 with the desktop frame (B5:714, :1094), tiles 104.
- 1100 px: Rail with desktop tiles.
- Phone: the phone frame only.
- Admin: at 375 px the form stacks and the list scrolls sideways. At tablet and desktop the list gains the new columns.

Words:
- The empty state is MF-38's "the ruled empty state (no figure, no caption)" (queue :296).
- The caption is B5's "Not from a survey. Illustrative.", from page-text key picture.caption.
- The empty tile has no words.
- The VIEW-S tag is in TAG_RE form.

Files shared with task-532:
- Each card writes its own parts of ReportBinding.tsx, reportPage.ts and the goldens.
- task-532 depends on task-485 and is planned on its fold.

### 7. Not built here
Other cards:
- task-525: the concepts, See blueprint, selectConcepts, the cache key and right-sized files (RR-0923 (b)).
- VIEW-S: NO TASK; its part kind is unruled, and it does not move to task-525.
- The inner "Other roof form" pictures. Those ROOF owed entries belong to task-132 and task-186/187. Their ROOF entries stay with task-132 and task-186, task-187.
- task-138: the renovation card pictures and its open questions.
- task-532: the phone title row, cover, frame and glance.
- Q-C: B5's other web rules at 768 px and 1100 px.
- Not needed, not asked: the pitched lid for Option 3.

Owed elsewhere:
- Pictures in the pdf and the admin preview are owed. O-1 b ("0-1 b") says every target, but no producer exists (MAXBLD_WEB_LIVE is false). The orchestrator records it as a line on the MF-44 row.
- The link lifetime as its own setting, and the witness recapture: RR-0477.

Not built:
- style as a stored field;
- a dependent select in the admin form (ruling (h));
- bulk loading;
- suite and renovation storeys.

### 8. Joins and Option 3 against Option 8
- task-125 is joined: its selector half is task-502's work plus the frame here. task-126 is joined. task-289 is independent.
- Option 3 against Option 8:
  - o3 is served only from rows keyed o3. A test proves o3 never receives an o8 row.
  - The tool refuses equal stills, or an Option 3 still with a rear block (RR-0924, RR-0983).
  - The shared footprint, height and lid are a tuner matter (REPORT-4 :59-63) and are not asked.

Acceptance:
1. A main picture is chosen by role and option, then corner lot, then storeys, in its frame (RR-0877, RR-0915, RR-0986 (3)). A concept carries corner, storeys and an optional lot-size band; style is not a selector.
2. The blueprint load, refusals and cascade delete work as in v6.
3. The storeys that choose a picture are the storeys the option states (its From the side line's field).
   - A lot stating 3 never gets a set naming 2.
   - An option stating none gets only a set naming none.
   - The default is the fallback (MF-38); with neither, the box is empty.
   - An unknown corner matches no corner set.
4. The phone app always shows the phone frame. The web shows the phone frame below 768 px and the desktop frame from 768 px. A width with no file for its frame shows the MF-38 empty state, never the other frame's picture.
5. The web and the phone draw the six as §6 assigns them, proven on fixtures with one row planted and on a lookup-flow test with MAXBLD_WEB_LIVE stubbed true. No served lot shows a picture until the switch is on and the operator has uploaded.
6. The page table changes only as follows:
   - A4 and B4 closed;
   - GAL and BP on task-525;
   - VIEW-S "NO TASK (side-elevation drawing part kind unruled; task-497 card :62; Spec 126:75)";
   - eight number parts;
   - the A0 frame's why.
   The response fixtures are byte-identical. The five props goldens change only in the option picture box class (h-[240px] to the 204 px class on every option node, with radius 18 and the stage colour), the removed ground strip, the 72×52 tile on every summary item and sheet row, and the page view member that report-page-capture.ts rewrites for the number parts.
7. A picture failure never fails the report. A file that fails to load is removed (web and phone).
8. Every file comes from the tuner's own still through report-pictures.ts. The manifest carries the tuner page's sha256. Option 3's still differs from Option 8's and holds no rear block.
9. The executable McFront proof canaries a to f pass (mcfront-proof.infra.test.ts; fe.15).

Questions:
- Q-1 (open). Grounder's wording: "A report picture is saved under the option (Option 1 to Option 8) instead of the house-type name (detached_house/pitched and so on). That is how Options 5 to 8 get small pictures like the mock. Any picture uploaded under the old names would have to be uploaded again. Yes or no?"
  - Built meanwhile: option-id keys (§2 Picture key, §3).
  - Earlier rulings say nothing about the stored key:
    - RR-0877 (:4619): "For both the main images and concept photos - in that case between size and corner lot. Corner lot would come first. ... Every permutation 0 just as with the main images with have an option. ... If a corner lot report is selected the main image corner lot main images will be used with th right stories."
    - RR-0915 (:4722): "... we dont need these for the report - just phone and desktop."
  - What a no changes, and whether it can be built:
    - A no that keeps scenario keys for every option cannot be built under RR-0989 and RR-0985. o5 to o8 carry no scenario key (report-page.json :3192, :3283, :3365, :3456; the only keys are at :976, :1779, :2528, :3059). B5 draws a tile on all eight options: the cover glance at B5:1088 holds eight tiles, and the side box (B5:1589) and the options sheet (B5:2093) hold eight each.
    - The only buildable no is a mixed key. o1 to o4 keep their page scenario keys: detached_house/pitched, detached_house/flat_or_shallow_roof, detached_houseplex and house_with_secondary_suite. o5 to o8 use the option id. The two old keys then stay valid for uploads.
    - That changes §2 Picture key (the enum becomes those four keys plus o5 to o8, and the :131 test title follows), §3 (the read maps each option section to its key) and §4 C1 (:202, :211 and :239 keep the old keys).
    - No Files path and no acceptance line changes.
- Q-2 (carried, not open). Grounder's wording: "On a tablet or desktop, 768 px wide and over, the web report shows the desktop version of each picture, as the mock does. Phones always show the phone version. Yes or no?"
  - My check: RR-0989's verbatim "it needs to match the most recent mock" carries it. B5:714 switches to the wide picture at 768 px, and B5:1094 and :798 show that the wide picture is the 712:320 desktop frame. RR-0915 and RR-0817 give the two frames. RR-0986 (3) covers phones only.
  - If asked anyway:
    - Built meanwhile: the desktop frame (§3, §6 row 1).
    - A no changes §3: one selectImage per option, frame phone only; ViewImage has no desktop field; 95 becomes 101. It also changes §6 row 1 (the 320 px box holds the phone picture), Acceptance 4, the desktop lines of report-page.ui, report-pictures.logic and parcels-lookup-page.logic, and the admin frame help. No Files path changes.
    - A no can be built, but it departs from B5:714, which hides the phone picture from 768 px.
- Q-3 (open). Grounder's wording: "Task-520 (Sides and By-laws list) waits for task-485 to finish, not the other way round. Yes or no?"
  - Built meanwhile: task-485 lands after task-97 and task-531, and task-520 is planned on its fold (§5 Landing order).
  - RR-0980's verbatim "485 first" answered task-132 against task-485 (:5190), not task-520.
  - A no changes §5 Landing order (it gains "after task-520 folds"), the header's running-lane list (task-520's files are cited by string while it runs) and the card's dependency on TASK-520 (kept). No Files path and no acceptance line changes.
  - A no can be built.
- Q-A: "May task-485's output review run in three parts of about 225,000 characters in all, nothing exempt, no part over the bound?" Recommended yes (RR-0968). The orchestrator may decide this under RR-0968, as it did for task-531.
- Q-B: "If the phone red run is refused again, may task-485's phone tests be recorded red by reading plus in-memory plants (the RR-0975 form)?" Recommended yes.
- Q-C: "Open a web report-shell card (LANE-REPORT) for B5's other 768 px and 1100 px rules, the web twin of task-532?" Recommended yes.
- D (a fact to collect): "Have you uploaded any picture in the dev media library?"

UNVERIFIED:
- a transparent background for the stills;
- whether the corner rows are final;
- that dev has no picture rows;
- which of the other two seed outputs move;
- round-266;
- the size figures;
- the renamed card file's slug.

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

DATED NOTE 2026-12-08 night (board record by the orchestrator): PLAN-485-v7.2 placed as the planner handed it back (saved at ~/Buildo-scratch/lanes-20261209/plan485/PLAN-485-v7.2.txt), replacing v7. The review tool refused a new round on v7 because round 1's folded findings were no longer in the plan (08_agents.md:346; rule-lists.mjs:831). v7.2 carries 72 of the 99 round 1 folds word for word; 27 are superseded and listed with their reasons (SUPERSEDED-485.txt beside the plan). A plan route grounder (Sonnet-Rule-PR485; route-pr485.txt.last beside the plan, sha256 c995295f5f70f6078762da0d2df608c3d1d2a54d3a298536d5c5da01c9611d4f) ruled how round 1 closes: each superseded HIGH or MED by an operator ruling or a re-quote of the same fold judged by a separate grounder, each LOW by a reason; a planner's own design choice closes none. Decision records 366 to 368 written for RR-0922, RR-0923, RR-0989. Two points wait for the operator (the plan's Q-1, the stored picture key; Q-3, task-520 after task-485), so round 1's outcomes are not re-issued yet and no new round is started. The acceptance criteria and Scope item 6 are the planner's v7.1 texts. The round 1 block below the plan is the tool's own, unchanged.

Dated note 2026-12-09 (orchestrator; RR-1017, operator, verbatim: "yes they shouldbe the same", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5401; RR-1018 :5409; PLAN-510-v2):
- task-510 draws the loading screen's last frame with the page cover's own keys, by reference in mobile/src/constants/reportPage.ts. It adds BUILD_STAGE_LAYOUT.cellThumb, `h-[56px] w-full overflow-hidden rounded-[10px] bg-report-sky`, the 56 px glance picture as Small Pages v8 draws it (what-we-checked-demo.html:95).
- When this card adds the glance picture tile to the page (task-532 plan section H), it uses the same class, and preferably the same key. That way the page cover and the loading cover stay the same.
- If task-510 folds first, this card re-reads reportPage.ts and ReportBinding.tsx after that fold. The second to fold merges by Spec 137 section 7.4.
<!-- SECTION:NOTES:END -->
