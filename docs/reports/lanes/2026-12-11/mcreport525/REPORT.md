# REPORT mcreport525 (task-525, MF-135): the concept gallery, See blueprint, the frames and shadows, and the From the side pictures with their labels

STATUS: BUILT (not DONE). One output review round; the three CONFIRMED findings fixed were test-file-only (52e2a6e6a), STATION.pass on that commit, so no round 2 (task-470 form); nine LOW and NIT piled.

## What landed (wf2/mcreport525)
- 734141ffc C0: prereg-MF-135-1.json and the panel record MF-135. 236a8d66b card note: commit messages name no register id.
- 0c7018f35 C2: the concept and blueprint read and signing beside the main pictures (pictures.ts, report-media-signer.ts, lookup-flow.ts), the concepts response key, the gallery and See blueprint table parts, page texts and flags, register row (lock src/tests/surfaces/report-gallery.logic.test.ts), whitelist 102 to 104. 8d4752fc9 station fix: the blueprint limit is data (report-images.json max_blueprints).
- 7982d6869 C4 web; 374ffb51e C4 phone: the gallery (1 / N counter, Previous and Next, See concepts, the inset that returns to the main picture) and the blueprint sheet (the See details sheet with its own address). 2790c1761 station fix. af48c0236 the C4 ruling (Back words on the blueprint sheet of every option, the See chips' chevron, three sheet gaps). 26e0d5cad station fix.
- 05c9ddf14, 7313711e0, 6ae9bf0a4 C5 parts 1 to 3: candidate 5's shadows, the phone frames (lot-size box, About this lot, Add lot size sheet), the 768 px tile look, column gap and title tracking, the web cover card and the title clamp, and the landing's reveal rule for the cover.
- 0a89ba5ef C7 pictures (side keys, the side picture chosen at the nearest storeys set, its place on the web and phone report; whitelist 104 to 105); 87ba5056d station fix. 96476e9fc C7 labels (Storeys, Height, Main wall height at the operator's saved places; whitelist 105 to 115); 0dc56e41c station fix.
- 31cadcab0 review round 1 records (eleven parts at the 140,000 bound: orchestrator decision 2026-12-11 06:05, RR-0710); 3d91db7fb part 4 re-run on its unchanged input (the grounder prompt tool's named remedy).
- 990ac5b6d round 1 grounder file GROUNDER.md (Sonnet-Out-G525) and TRIAGE.md; 52e2a6e6a the round 1 test-only fixes (out-code-review-p10#5, p11#1, p11#4); b2218e637 STATION.pass of 52e2a6e6a and the three outcome lines; GROUNDER-2.md (the grounder's re-issued p10#5 and p11#1 lines at HEAD, the save tool's named successor).
- STATION PASS 0dc56e41c and 52e2a6e6a (~/Buildo-scratch/push-station/pass/).

## Review round 1
- 61 findings by lens grade (HIGH 2, MED 16, LOW 34, NIT 9); grounder Sonnet-Out-G525: 12 CONFIRMED (11 LOW, 1 NIT), 49 REJECTED (both HIGH among them; out-code-review-p4#1 confirmed only as LOW), 0 CONFLICT.
- Outcomes: 3 fixed (52e2a6e6a, test files only), 9 pile with the grounder's reasons; no MED or above.
- Part 4's first answer carried the model's working drafts (strict 7 against loose 15 finding lines); re-run once on the unchanged input; the first answer is kept in the lane scratch folder.
- The save tool refused the grounder's first text for two repeated quotes (out-code-review-p7#4, p8#5); the grounder re-issued its own two lines.

## Departures and their rulings (each ruled by a separate grounder before it was built; texts in the lane folder)
1. FE-45 and FE-69 left out of the prereg rules[]; no FE id in any commit message: GROUNDER-DEPARTURES-C0-handback.txt (ruling 1), card note 236a8d66b.
2. Plan 7 (15): the gallery state goes in PAGE_STATES only (four page goldens), the page-state count pinned: GROUNDER-STATE-715-handback.txt (ruling A).
3. The page id pattern refused GAL, GAL.n and bare BP: one narrow branch in report-page.schema.json (task-521 form), schema file added to the Files line: GROUNDER-SCHEMA-handback.txt; orchestrator decision 2026-12-11 01:25.
4. Blueprint limit as data, not a number in core.ts (station fix 8d4752fc9): GROUNDER-C2-handback.txt ruling 1.
5. First slide text "{i} of {n}: massing model" where the plan quoted "1 of {n}" (the fe.05 digit audit): GROUNDER-C2-handback.txt ruling 2 (no word differs on the page).
6. See blueprint as its own content-bound table part bp.buttons (P1 keeps BP placed): GROUNDER-C2-handback.txt ruling 3.
7. An expired concept drops the option's whole concepts entry (no client flag exists): GROUNDER-C2 (for later steps item 1), ruled compliant in GROUNDER-C4-handback.txt ruling 3 (c).
8. The phone page_gallery props golden through MOBILE_PAGE_STATES; report-mobile.logic left green: GROUNDER-FILES-PROPS-handback.txt; GROUNDER-C4 ruling 3 (d).
9. The C4 ruling: bp.back (btn.hide_details) on o1 to o4 and o8; the phone clears the blueprint state when every blueprint of the open concept failed; web figure caption hidden from screen readers (no double alt); See blueprint only where the sheet exists (inline layout rows show none); the chevron after See concepts and See blueprint: GROUNDER-C4-handback.txt rulings 1 to 5.
10. Gallery control shadows taken off in the C4 station fix and built in C5 with the colour-count re-pin: GROUNDER-C4-handback.txt ruling 4.
11. The six C5 held items (24 px not 20; column gap 48 not 40; the web cover card; tiles left-aligned from 768 px; the phone sheet radius and shadow; the title size and tracking as the mock renders): GROUNDER-C5-handback.txt.
12. The cover card and the landing's reveal state: one added rule in landing-sample.css: GROUNDER-COVER-handback.txt; decision 03:55.
13. The side parts keep the id VIEW-S (one more narrow pattern branch); the labels need a form the drawing part cannot carry (drawing-proof-note.md): GROUNDER-C7-handback.txt (ruling A), GROUNDER-C7-followup-handback.txt (RR-1081 covers it).
14. The label inputs (Storeys reads "3 storeys" as the mock; Height and Main wall height use existing words; o2 wall off by the operator's saved rows; o3 to o5 show nothing at close): GROUNDER-LABELS-handback.txt; orchestrator log 04:10.
15. The admin upload help and its two snapshot folders: GROUNDER-ADMIN-handback.txt; decision 04:50.
16. The phone labels placed by a style prop (option (a); no new component kind): GROUNDER-PHONELABEL-handback.txt.
17. customer-report-read.logic.test.ts gains the six label values; the labels carried by existing value and content parts, no new label part kind: GROUNDER-LABELCOMMIT-handback.txt; decision 05:30.

## Files-line widenings (each added by the lane through the card tool, with a dated note, in the same commit as the change)
- scripts/surfaces/_schema/report-page.schema.json: decision 2026-12-11 01:25 (GROUNDER-SCHEMA).
- src/components/surfaces/web/landing-sample.css: decision 2026-12-11 03:55 (GROUNDER-COVER); commit 6ae9bf0a4.
- scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json and the two admin snapshot folders (upload and delete): decision 2026-12-11 04:50 (GROUNDER-ADMIN); commit 0a89ba5ef.
- src/tests/customer-report-read.logic.test.ts: decision 2026-12-11 05:30 (GROUNDER-LABELCOMMIT); commit 96476e9fc.
(All four in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, lines 5844, 5854, 5860, 5863.)

## Lane readings (stated, not rulings)
- The gallery words are the plan's quoted candidate 5 lines, not re-read from the mock (card note, session 5).
- Side keys carry view "side" and side_row, never tuner_row (keeps report-pictures.ts rowToUpload and its test whole).
- Admin words of a side key: the main key's words + " · " + the existing text lotview.side.label (no new word).
- The label row mark keeps the tuner's three words (placed, start, estimated): 60 rows = 57 placed + 1 start (side 5b garden suite) + 2 estimated; the plan's "58 placed" counts the start row as placed.
- The labels travel as existing value and content parts (two per label); their places travel in the sides map, so no part carries a place leaf. Each phone label is one screen-reader stop (number then word, the mock's order).
- page_gallery props golden is the lane's reading of plan 7 (9) and (11); props goldens did not gain slide:{} (REPORT_UI_CLOSED is not in a props tree); select_slide carries blueprint: true for See blueprint; picture_failed gains the slide and the blueprint asset id.
- Plan-decided, reported (GROUNDER-C4 ruling 5): arrows jump, not glide; the inset returns with a fade, not a fly-in; at touch widths the caption and See blueprint sit together bottom-left, as the mock. The lenient phone schema shifts the slide numbers when a middle concept is dropped.

## What the operator will see
- On Options 1 to 4 and 8 (o5 without See blueprint): See concepts behind the main picture, a gallery of the lot's concept photos with a 1 / N counter, Previous and Next, a small inset of the main picture at the top left that returns to it, and See blueprint on a concept that has blueprints, opening the See details sheet (430 px) with that concept's blueprints in order and Back words.
- Candidate 5's shadows, the phone frames, the 768 px and 1100 px rules, the web cover card around the heading.
- On the landing page with no animation (no script, reduced motion) the sample's heading sits in the same white cover card as the report.
- The admin upload help lists the eight side places, each as the main place's words + " · From the side".
- On Options 1 and 2 a From the side picture with its labels once the side picture files are loaded; Option 2 shows Storeys and Height only (Main wall height off on flat-roof sides by his own saved rows).

## Not built in this card
- The real side picture files (the operator exports and loads them); the WebP conversion of the existing concept and blueprint photos (owed by the orchestrator); the batch import (task-126).
- Options 3, 4 and 5 side pictures and labels: no value is bound and no side picture can be chosen until task-132 (roof form, o3, o4) and task-135 (suite figures, o5) land; the owed entries carry those owners (acceptance 9 stated against this).
- Phone-width web differences from the mock (column gap, title letter-spacing, tile padding, tiles centred below 768 px: default (b) pending the operator's (a)/(b) question of 03:25); the cover's wordmark, mark and TM and the address colour; the phone sheet's colour; the option body inset (would change gaps below 768 px).
- Pictures in the pdf and the admin preview; See blueprint on o5; the inner Other roof form galleries (task-132); Options 6 and 7.

## NOT VERIFIED (the card closes BUILT, not DONE)
- A real phone: gallery swipe, the inset, the blueprint sheet, the device copy of each picture by asset id, the side labels' places.
- A real browser: the widths 375, 768 and 1100 px of the cover and the title clamp, the gallery keys and focus, the 430 px sheet.
- Real side pictures: none exist yet.
- Real stored values: concepts and blueprints signed from stored rows on a stack; the fitted label values on a real lot.
- The phone reds were proven by jest from mobile/ in the lane, not by the pre-commit related run.

## The card at the close
- Acceptance ticked: 3 (failure paths: parcels-lookup-page, report-gallery, report-page.ui and the phone behaviour cases), 4 (one batch, the blueprint path shape, the web live switch off: parcels-lookup-page.logic.test.ts:313), 6 (page texts, the FE-05 scan green at the station), 7 (no task-525 tag value in report-page.json; report-schema --check in the station).
- Acceptance open: 1, 2 and 8 (a real browser at 375, 768 and 1100 px and a real phone; class strings and jsdom only); 5 (the device copy on a real phone; the cache key and policy are proven in the phone test only); 9 (no real side pictures; Options 3 to 5 show none until task-132 and task-135; the label rows count 57 placed, 1 start and 2 estimated against the card's 58 and 2); 10 (the phone reds were run with jest from mobile/ in the lane, not proven by the pre-commit related run, as on task-520).
- Done ticked: 1, 3, 4, 5, 6, 8, 10. Done open: 2 (the phone red, as acceptance 10), 7 (BUILT, not DONE), 9 (the card does not name the principles it serves).
