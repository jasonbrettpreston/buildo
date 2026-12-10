---
id: TASK-525
title: >-
  McReport gallery card: the concept carousel and See blueprint on the report
  page (split from task-485)
status: LATER
assignee: []
created_date: '2026-12-08T02:13:00Z'
updated_date: '2026-12-10T19:11:00Z'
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

Opened on the operator ruling RR-0920 part (d) of 2026-12-08 (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md), verbatim: "yes picture card concept carousel and see blueprint can move to a new card - ensure it runs right after and is labeled with the right lane and priority". Split from task-485 (a new card replaces part of a card, RR-0694; larger cards, RR-0544).

Order, lane and priority: this card runs directly after task-485 (ordinal 1013 after 1012; it depends on task-485). Lane label LANE-REPORT; planned lane name mcreport-gallery (the launch names it with the card number). Priority high, the same as task-485.

What it brings, as PLAN-485-v2 section 7 lists it (not yet planned here):
- the concept carousel on each option, with the 1 / N counter and the dock inset thumbnail (RR-0632, RR-0633);
- See blueprint and its page (RR-0621);
- the wiring of selectConcepts to the stored picture rows task-502 and task-485 deliver;
- the inner "Other roof form" pictures, when their ROOF blocks build.
Report elements GAL and BP are tagged to this card. The concept photos do not exist yet (RR-0874: "professional photos"), so the card is built against the stored rows and shows what is loaded.

Not here: the VIEW-S side drawing (NO TASK: its part kind is unruled; task-497 card and Spec 126). Daylight only.

No Files line yet: the planner writes it with the plan (Spec 137 section 7.1).
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The concept carousel, counter and inset draw on every option that has concept pictures stored, on web and phone
- [ ] #2 See blueprint opens the stored blueprint for the option, and is left off where none is stored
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
