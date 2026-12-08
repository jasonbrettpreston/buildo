# Seat report: reality-check, round 1, task-485 (PLAN-485-v3, lane mcreport485)

Seat: reality-check. Read-only and print-only. I wrote no file, ran no test, read no database, read no env file and changed no git state.

Read in full:
- the PLAN-485-v3 card
- context-r1.md (read in part)
- the brief from line 98 on
- the cited RR rulings (read only as the plan quotes them, not re-opened one by one)
- pub-v3/B-current.html (not pub/B.html)
- the task-502 branch at bbe714fff: migration 341, select.ts and its tests
- MF124-341/dev/job.log

Board head now: 35429a7c0. The plan was read at c634b0ee4. The diff between the two is 26 files of docs/reports/reviews/* (task-521 review documents), so no cited line moved because of it.

Approved-mock facts used below, from pub-v3/B-current.html:
- .pic: height 204px at line 87, radius 18px, stage gradient background, light theme.
- .illus chip: an overlay at the bottom right, with text "Not from a survey. Illustrative." (:1093) or "Illustrative, not this lot".
- .gth summary tile: 54 px high in a 76 px column, radius 10px, aria-hidden svg (:281-297).
- .jth: 72 x 52 tiles in the sticky side card at 1100 px and wider.
- Wide layout: .pic 320px at 768 px and wider (:261), column max 688.
- No empty state is drawn in the mock.

Facts about what is stored:
- Dev has 0 media_assets rows (job.log "media_assets rows before 0, after 0").
- The upload cap is 2,000,000 bytes (seed max 3,000,000).
- Upload types are png, jpeg and webp.
- The signed-URL TTL is 600 s.

### reality-check#1 HIGH: acceptance #3 and #6 cannot both hold, because a ruleless main row is the default set and is served to every lot with no matching set
- Cite: src/lib/surfaces/report-images/select.ts:83 "const chosen = best ?? (fallback && fallback.images.length ? fallback : null);"
- Reason:
- Acceptance #6 says "today's uploads still insert and read main". Today's insert is ruleless: route.ts:138 "AND rule IS NULL AND position = $2 LIMIT 1" (the duplicate check), and the nine-column INSERT never writes rule.
- A main row with rule NULL is exactly what chooseSet treats as the scenario default. It is returned when no specific set matches, on the board head here and on the task-502 branch (the `key === '[]'` fallback).
- So one legacy-style upload of detached_house/pitched makes every lot, of any storey count and any corner state, draw that picture.
- That contradicts acceptance #3, "with none loaded it shows the empty box, never another storey count".
- The plan's section 2 also requires main to carry corner, storeys and frame. A body with no role would then either get a 400, which breaks #6, or be written ruleless, which breaks #3.
- Dev has 0 rows, so this is invisible now. It appears on the first upload.
- Fix: Add to section 2 and to acceptance #6 the sentence "A main upload with no role is refused with 400 unless it names corner, storeys and frame, a ruleless main row is never written, and readOptionPictures ignores any main row whose rule is NULL, so acceptance #3 holds; 'today's uploads still insert' is reworded to 'today's request shape is still accepted and answered with the missing-field message'."

### reality-check#2 HIGH: the storeys fact for Options 3 and 4 follows the headline roof, but the plan reads only flat storeys_fit for every key except detached_house/pitched
- Cite: src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:290 "Options 3 and 4 show gfa_max_m2, the best of three roofs"
- Reason:
- The plan's section 3 says "Storeys is storeys_fit, or storeys_fit_pitched for the member_pitched keys" with member_pitched_keys = ["detached_house/pitched"].
- Lines 289-293 of that test say the fitted set a card binds "must come from the roof the headline word names". The pairing is stored as data (fitted_family.headline_pairing), "stored when the houseplex pages are built, task-132".
- The mock shows the "Other roof form" block with roof_form_headline (B-current.html:1237) and its own storeys, so a lot's headline roof for Option 3 or 4 can be pitched.
- On the report-page.json at head, the Option 3 section binds storeys_max (about line 2603) and Option 4 binds no storeys field, so the page has never shown a fitted-storeys value for either.
- The same test file lines 351-352 show refused fitted sets, for example A0166 and A0553 as houseplex or secondary suite, where the fitted rows are not_evaluated. On those lots the storeys fact is null.
- Option 1 has the same null case: "fitted_ridge_runs_other_way" (2 of 75 golden cases) leaves the pitched figures not available.
- So storeys for o3 and o4 can name the wrong roof's count, and a null gives the empty box.
- I did not open the stored record for a houseplex or suite lot, so it is UNVERIFIED that storeys_fit sits in the record for those two types.
- Fix: Replace the sentence "Storeys is storeys_fit, or storeys_fit_pitched for the member_pitched keys" with "For o1 storeys is storeys_fit_pitched. For o2 it is storeys_fit. For o3 and o4 it is storeys_fit or storeys_fit_pitched as the stored headline pairing names, and when the pairing or the fitted row is not stored for the lot the fact is null and the box is empty; before C3 the lane reads the stored record of one houseplex lot and one suite lot and names the result in the plan."

### reality-check#3 MED: the 204 px box math is wrong, because the reused Picture reserves a caption row and the mock draws a chip over the picture
- Cite: src/components/report/ReportView.tsx:52 "self-end px-4 py-1 text-xs text-report-soft"
- Reason:
- The plan says the box is 204 px with object-cover and "the 342 px tuner frame loses about 11 px on each side inside the 319 px box". The plan keeps caption_default (trap 13).
- Picture fill (ReportView.tsx:49-52) is a flex column: the img is flex-1 and the figcaption is a separate row of about 24 px (px-4 py-1 text-xs).
- The image area is therefore about 319 x 180, ratio 1.77, not 319 x 204, ratio 1.56. object-cover then crops about 10 px top and bottom, not 11 px left and right.
- The mock draws the caption as an overlay chip on the picture (.illus, absolute, bottom right) and has no caption row.
- The caption wording also differs. The mock chip reads "Not from a survey. Illustrative." (B-current.html, 10 uses). The plan keeps the ruled "Illustrative — not this lot" (queue :296), which is the older operator answer, so the plan should say it departs from draft v3.
- The tuner frame is 342:204 for a 390 px phone (390 - 32 - 16, tuner index.html:1504). The page card pads 12 px (p-3), not the mock's 8 px, so the box is 334 wide at 390 and 319 at 375.
- At the 430 px column the box is about 406 wide and 204 high, so the 342:204 image crops about 19 px top and bottom.
- Fix: Replace the section 6 sentence "The 342 px tuner frame loses about 11 px on each side inside the 319 px box" with "The image area is the 204 px box less the caption row (about 24 px) in the reused Picture, so with object-cover a 342:204 file loses about 10 px top and bottom at 375 px and about 19 px top and bottom at the 430 px column; the caption stays a row under the picture, not the mock's overlay chip, and reads 'Illustrative — not this lot' (queue :296), which departs from draft v3's 'Not from a survey. Illustrative.'; or the box draws the caption as an overlay chip and the plan says so."

### reality-check#4 MED: the phone app has no caption source, so "the caption stays caption_default" holds on the web only
- Cite: src/tests/surfaces/report-page.logic.test.ts:587 "p.role === 'picture.caption' || p.brief === 'B4'"
- Reason:
- That test pins that no option part is role picture.caption or brief B4, and :588 pins that the option kinds hold no picture.caption.
- ReportBinding.tsx:299 draws the phone caption from the page-table part `picture.caption`, which does not exist, so P.text returns nothing. The L.caption chip class (reportPage.ts:126) is therefore never drawn.
- The plan's mobile test list (section 4) names the Image's accessibilityLabel, no image, onError and the tile. It names no caption.
- The web draws im.caption through Picture. The phone would draw a picture with no caption. That is a departure from the web, and from "draw the same chosen picture".
- Moving B4 into frames keeps :587 green, but the phone caption has to come from the view's images, and that is new code the plan does not state.
- Fix: Add to section 3 and to the C3 mobile list "the phone Image draws the image's caption in the L.caption chip from page.images, and a test pins that with no image no caption is drawn", or state that the phone draws no caption and the acceptance #4 wording is changed to match.

### reality-check#5 MED: the mobile view schema strips the new images key, and section 3 does not say the phone schema changes
- Cite: mobile/src/lib/schemas.ts:407 "export const ReportPageViewSchema = z.object({"
- Reason:
- The phone schema is a plain z.object (not strict, lines 400-421) and declares target, layout and sections only.
- Zod removes unknown keys, so a server-sent `images` never reaches ReportBinding unless that schema declares it.
- Section 3 changes only the server-side src/app/api/parcels/lookup/types.ts schema (strict). mobile/src/lib/schemas.ts appears only in the Files line and in the overlap list ("task-522 lists mobile/src/lib/schemas.ts").
- This is not a risk for old app builds: the phone schema is not strict, so a server-added key does not raise a schema error.
- Without the phone-side field, every phone picture is the empty box and no test over a response fixture notices it.
- Fix: Add to section 3 "mobile/src/lib/schemas.ts ReportPageViewSchema gains an optional images record of {field, label, asset_id, alt, caption, src}, plain and not strict, and a mobile test parses a response carrying images and reads it back".

### reality-check#6 MED: acceptance #4 and #2 cannot be seen on a real lot; the live path serves nothing while the web switch is off, and dev has no rows
- Cite: src/lib/parcels/report-record.ts:146 "if (!MAXBLD_WEB_LIVE) return NOTHING;"
- Reason:
- MAXBLD_WEB_LIVE is a constant false (maxbld-web.ts:22), and readOrComputeLot returns NOTHING before any read, so lookup-flow gets page null and never reaches the new `page.images` line.
- Dev has 0 media_assets rows (job.log). Even with the switch on, every lot shows the empty state until the operator uploads.
- Acceptance #4, "the phone app and the web page draw the same chosen picture in a 204 px box and in the summary tile", can therefore go green only on fixtures and tests, never on a served lot.
- The plan's trap 8 says this for facts, but the acceptance lines do not.
- Acceptance #1 and #5 are testable only by fixtures too.
- Fix: Add to acceptance #4 "proved on the report-page and reportPage fixtures with one picture row planted, and on a lookup-flow test with MAXBLD_WEB_LIVE stubbed true; no served lot is expected to show a picture until the switch is on and the operator has uploaded".

### reality-check#7 MED: acceptance #6 ("page table, response fixtures and page goldens otherwise unchanged") conflicts with the plan's own edits
- Cite: src/tests/fixtures/report-page/props/page_v21.mobile.json:3507 "testID": "report-summary-o1" (quote without the key: report-summary-o1 appears on that line)
- Reason:
- Trap 5 says "no response fixture, page golden or landing fill moves". Trap 7 and trap 9 say the five props goldens, including this one, "gain the summary tile" and are rewritten in C4.
- The same acceptance also leaves the page table "otherwise unchanged". C4 removes the A4 owed entry, moves B4 to frames, re-tags GAL and BP and re-words VIEW-S, so the table changes.
- The card cannot be read green and consistent at once.
- The props golden's summary item (3506-3507) has no thumbnail node now. Adding a 76 px column changes the tree of all five.
- Fix: Replace acceptance #6 with "Today's request shape is still accepted; the page table changes only by the A4 removal, the B4 move to frames and the GAL, BP and VIEW-S tags; the five props goldens change only by the summary tile node and the box height; no response fixture changes."

### reality-check#8 MED: the signed URL lasts 600 s but the phone keeps the page for 24 h, and the variable is the admin preview's
- Cite: scripts/seeds/logic_variables.json:10394 "the lifetime of each preview signed URL the admin media list mints"
- Reason:
- The plan reuses media_signed_url_ttl_seconds (default 600 s, bounds 60-3600) through readMediaLimits for the customer picture. Its description names the admin list preview and says it is consumed by contract.ts and list.ts. The plan gives no ruling for a customer lifetime.
- The phone persists ['parcel-lookup', id] to MMKV: persistFilter.ts:29 says a found page "is stored under ['parcel-lookup', id], which is" persisted. mobile/app/_layout.tsx:500 sets maxAge to 24 h. staleTime is 60 s (maxbld_page_lookup_stale_ms, 60000).
- useParcelLookup.ts:122 reads "a cached page shows at once and the refetch behind it is silent". A page cached more than 10 minutes ago therefore shows expired URLs first. Offline or on a slow refetch the picture never loads, and the plan's onError removes it, so the box goes empty.
- A fresh signed URL on every refetch is a different URL, so the native Image cache cannot reuse the earlier file.
- Fix: Add to section 3 "the customer picture lifetime is its own logic_variables key, not the admin preview's, set above the phone's 60 s stale time and shorter than the 24 h persisted page; a cached page past its URL lifetime shows the empty box until the silent refetch lands, and a phone test pins that"; or state that 600 s is accepted for the first test report and the expired-cache case is a known empty box.

### reality-check#9 MED: the admin form cannot "choose" the concept, the option or the set; it is a flat static form
- Cite: scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.descriptor.json:320 "scenario_key uses the text widget"
- Reason:
- The upload form is RJSF generated from media-contract.json's request_schema, which is in the MF-42 subset with "no format, no conditionals" (media-contract.json:2). Its fields are listed at descriptor lines 139-167: kind (select), scenario_key (text), position, alt, file.
- Line 320 says scenario_key is a text widget, because keys with "/" fail the select rule. The operator types detached_house/pitched by hand.
- Role-specific fields therefore all show for every role. The plan's "he chooses the option, corner or interior lot, storeys..." and "he chooses the concept it belongs to" has no dropdown behind it.
- concept_asset_id would be a typed uuid. The plan's own test says a non-uuid gives 400.
- The list does not show asset_id as a column. admin_media.descriptor.json:163 "admin_media.col.scenario_key" sits in a column set of preview, kind, scenario_key, position, alt, mime, bytes, created and delete. The plan adds a set column and a concept link in words but no id, so the operator has nothing to copy.
- Acceptance #2 ("a blueprint can be loaded and linked to a concept") is reachable only if he can find the concept's uuid.
- Fix: Add to section 2 "the list shows each concept's asset_id as a copyable column and the blueprint form names it in its help text; the upload form is one flat form with all fields shown and the server refusing the fields the role does not use with the 400 message naming them; a dependent select for the concept is not built here"; or add the concept chooser as built work with its test.

### reality-check#10 MED: the plan never states the upload limits against the tuner files
- Cite: scripts/seeds/logic_variables.json:10384 "the largest image the admin media library accepts, in bytes of the decoded file"
- Reason:
- The cap is media_upload_max_bytes = 2,000,000 decoded bytes (seed max 3,000,000), 413 FILE_TOO_LARGE above it. The request body is capped near that x 4/3 plus overhead (contract.ts:145-146).
- Accepted types are png, jpeg and webp only (media-contract.json:62, "^data:image/(png|jpeg|webp);").
- The operator renders the files from the picture tuner. The tuner results name phone 342 x 204 and desktop frames and the download is PNG. No file sizes are recorded and I opened none.
- Section 5 says only "the operator renders and uploads the phone files". Desktop corner and 4-storey phone files are the larger ones. A refused 413 would stop the first live test.
- Fix: Add to section 5 "upload files must be PNG, JPEG or WebP and at most 2,000,000 bytes (media_upload_max_bytes, the admin may raise it to at most 3,000,000); the lane records the size of one tuner phone PNG at the 342 x 204 frame, and the operator exports WebP or JPEG if a PNG is over the cap".

### reality-check#11 LOW: a broken or expired image on the web draws the browser's broken-image icon, so "the box stays empty" (acceptance #5) holds only for read and sign failures
- Cite: src/components/report/ReportView.tsx:51 "<img src={im.src} alt={im.alt}"
- Reason:
- The plan makes a read error, a database error and a signing error give no picture, and a null URL leaves the option empty.
- It adds an onError for the phone Image only (section 4).
- The web Picture is a plain img with no handler. A row whose storage object is missing (the delete route removes objects after commit), or a URL that has expired by the time the browser fetches it, draws the broken icon, the alt text and the caption inside the box.
- Acceptance #5 reads "a picture failure never fails the report: it is logged and the box stays empty".
- Fix: Add to acceptance #5 and to the web part of section 4 "a web picture that fails to load is removed by an onError that hides the figure, and a ui test pins that no broken image or caption shows", or reword #5 to "a read or signing failure".

### reality-check#12 LOW: the summary tile and the empty rows are not stated; the page would also compute the option-to-picture join
- Cite: src/components/report/ReportPage.tsx:349 "image={s.scenario !== undefined ? images?.[s.scenario] : undefined}"
- Reason:
- The page takes a picture by the option section's scenario key. The summary items carry only the option id (`p.option`, ReportPage.tsx:322 area), so the summary tile has to find the scenario by looking up the option's section in the client.
- The plan says the summary shows "the same picture" but does not say where that join is made.
- Options 5 to 8 have no scenario key (the report-page.json has four "scenario" entries only), so their summary rows always show the empty tile. The mock draws a picture on every option's row. The plan states "Options 5 to 8 stay as they are", but not that their tile is permanently empty and different from the mock.
- The tile pins a width of 76 px and a height of 54 px in two code paths, and the 204 px box height is a constant in both ReportPage.tsx (h-60, line 211) and reportPage.ts:120 (h-[240px]).
- Fix: Add to section 3 "the server returns images keyed by the option's section id as well as its scenario key, so neither client looks up a scenario; the 204 px box and the 76 x 54 tile are named once in the page table's frames and read by both clients"; and to section 6 "rows for Options 5 to 8 show the empty tile for good; the mock's pictures for them are not drawn".

### reality-check#13 LOW: is_corner_lot is NOT NULL DEFAULT false, so a lot with no centreline data is served the interior picture and the corner-null path never occurs
- Cite: migrations/174_parcels_centreline_columns.sql:18 "ADD COLUMN IF NOT EXISTS is_corner_lot BOOLEAN NOT NULL DEFAULT false"
- Reason:
- The plan's trap 8 and the tests treat corner as a fact that can be unknown, and select.ts never matches a null value.
- Here unknown reads as interior. The comment at the same line says a corner needs "≥2 different streets sharing an intersection node". Through lots, irregular lots and any lot the centreline step missed read as interior.
- The plan lists "Selectors for irregular, through and lot-shape lots" as not built, but does not say the interior picture is what those lots get.
- Fix: Add to section 7 "a lot with is_corner_lot false is served the interior picture whether it is a true interior lot, a through lot, an irregular lot or one the centreline step has not run for; no unknown-corner state exists".

### reality-check#14 MED: departures from the approved mock that the plan does not state
- Cite: src/components/report/ReportPage.tsx:211 "relative h-60 overflow-hidden rounded-[14px] bg-[linear-gradient(0deg"
- Reason: the mock's own markup and numbers against the page and the plan.
- Radius and theme:
  - The mock picture box is radius 18px (16px wide), stage gradient #fbf9f4 to #e6dfd2, on a light card (.pic, B-current.html:87-89).
  - The page box is 240 px high now, radius 14px, on the dark v21 sky and line gradient. The plan changes only the height (to 204).
  - "With no picture the tile shows the same empty background as the box" is therefore the dark gradient, where the mock tile is the light stage gradient.
- Title position:
  - The mock puts the option title under the picture (.opt-b).
  - The page keeps the label and title inside the box over a top scrim (ReportPage.tsx:212-218), and the plan says "the heart, title and tag stay where they are".
  - A two-line 22/28 title plus the 18 px label leaves roughly 100 px of 204 clear for the picture.
- Wide layouts:
  - The mock's wide layout is a 320 px box in a 688 px column (:261) and a sticky side card of 72 x 52 tiles at 1100 px and wider (.jth, B-current.html:294, :1588).
  - The plan keeps one column of 430 px and a 204 px box at every width, and says the desktop layout is out of scope, but does not name the 320 px box or the 72 x 52 tiles.
- Targets:
  - MF-38 O-1 b says every target, pdf included, shows the same image (queue :294). The plan section 7 leaves out the pdf and the admin preview.
- Summary row shape:
  - The mock row is a grid of a 76 px column and the text, min-height 64, padding 8, radius 12 (.gi).
  - The page summary item is a stacked card with radius 12 and padding 16 x 12 (ReportPage.tsx:334 "grid gap-[2px] rounded-xl border border-report-line bg-report-card px-4 py-3").
- Alt text:
  - The mock tile is aria-hidden with no alt, and the plan matches that.
  - The mock main picture is decorative (aria-hidden svg) in a slide labelled "massing model". The plan draws the operator's alt text, with no wording rule beyond "non-blank and concrete", and in the 204 px box with the caption row.
- Fix: Add one section 6 sentence "Departures from draft v3 kept on purpose: the dark v21 box (radius 14, not 18) and its empty background; the title over the picture; no 320 px box and no 72 x 52 side-card tiles; no pdf or admin-preview picture; the summary row stays a stacked card with a 76 px column added; each is listed as owed to the report layout card or ruled, with the named row", and add the matching owed rows or tags to report-page.json, or have the operator accept them in the plan questions.

### reality-check#15 LOW: the plan's file list for the signer allows blueprint/, which this card never signs
- Cite: src/lib/media/list.ts:88 "urls = await storage.signMany(paths, limits.signed_url_ttl_seconds);"
- Reason:
- The admin list already signs paths through the session client (list.ts:88). The plan's new signer "refuses any path outside report_image/ and blueprint/".
- This card signs main rows only, and main rows have kind report_image. Concept rows share the same report_image/ prefix, so the prefix cannot tell main from concept. The security test therefore needs the role check in the SQL, and the plan only pins the SQL text.
- Allowing blueprint/ adds a path nothing here uses, until task-525.
- Fix: Replace "It refuses any path outside report_image/ and blueprint/" with "It refuses any path outside report_image/; task-525 adds blueprint/ when it signs blueprints; the role = 'main' filter is in the SQL, pinned by report-pictures.logic".

## UNVERIFIED
- Whether the stored record holds storeys_fit and storeys_fit_pitched rows for detached_houseplex and house_with_secondary_suite lots (the finding #2 reality depends on it). I read the code and tests that say fitted rows exist and are refused on some lots, not a stored record.
- Real tuner file sizes (finding #10). I did not open any PNG.
- The exact column layout of the admin list in the browser (finding #9). I read the descriptor only.
- That the web report page is not drawn anywhere live today. I found no route that serves the page with images; I did not run the app.
- The phone's native Image cache behaviour by URL (finding #8). That is general React Native behaviour, not read in this repo.
- The tuner phone frame for a 375 px phone. The tuner computes 342 for 390 px only, and the 319 px box at 375 is the plan's figure re-derived from the page's 12 px padding.
- task-502 branch material (select.ts at bbe714fff, migration 341, its tests, the 7-arm pin and arm (g)) was opened and matches the plan's quotes. It is not folded, so I cite the board-head select.ts for the default fallback and name the branch in the reason only.
- I did not re-open the RR rulings in MORNING-DECISIONS.md; I took their text from the plan's quotes.
