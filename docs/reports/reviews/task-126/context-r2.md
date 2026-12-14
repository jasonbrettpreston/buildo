# Review context for task-126 (GAP.2) written 2026-12-11 by backlog-brief.mjs (round 2)

## Task
task-126 GAP.2 Pictures in: the phone shows a stored report's pictures on the first open, a batch import loads a folder of named picture files, the From the side pictures come out of the tuner, an upload outside the storey sets is refused
status: LATER · milestone: m-3 · assignee: @operator · labels: 1, plan:GAP.2, evidence:planned, unverified, LANE-REPORT

## Description
Widened 2026-12-11 (RR-1088, RR-1091, operator, verbatim: "start the fix widened TASK 126"); the earlier text is kept at the foot.

Why: On the operator's phone, the first open of a lot with a stored report shows no pictures. The fast read skips pictures (src/lib/parcels/lookup-flow.ts:160-184; test src/tests/parcels-lookup-page.logic.test.ts:249 pins the skip). The app stores a fast page as final and never sends the full read (mobile/src/hooks/useParcelLookup.ts:155-170, :190-195). The REPLAY-485 review rated it HIGH (S/process-review-20261211/REPLAY-485-handback.txt finding 1) and the grounder confirmed it (S/lanes-20261211/GROUNDER-FASTREAD-handback.txt). Separately, no pictures have been uploaded since 7 December (RR-1081 item 3, MD:5800), and the concept photos, blueprints and side pictures exist only as files.

What the operator sees: for Options 1 and 2 on his phone, the main picture, the 3D concepts in the carousel with See blueprint, and the From the side picture under his saved labels. He sees them on the first open of a lot with a stored report.

What:
1. The phone fix. Option A of the grounder: the phone still sends the full read after the fast read when the fast page carries no pictures. In useParcelChecking, do not treat a picture-less fast page as final. Either skip the setQueryData write at :164 or make fastDone true at :194 once the fast read settles. A failing test goes first. Today's state: no test combines a stored fast page with pictures showing (grounder section 3). Tests to read and re-pin (the planner reads them; NOT VERIFIED beyond a grep): mobile/__tests__/useParcelLookup.test.ts (:133-146, :257-260, comment :298), reportScreen.mount, reportScreen.gateStability and reportChecked behaviour tests, reportPage.behaviour. The animation must not change. RR-0485 item 5 (MD:2532): "Always - except for a tracked/stored lot or one that has previously been opened". task-267 line 193 names the arms. The fast read still goes first and the lines still play (running/linesDone, useParcelLookup.ts:216-219). The server skip stays (RR-0485 reading, task-267 :153-154). Planner question: does the page data swapping when the full read lands matter to the screen?
2. The batch import. An admin-run tool, not a page (this card's note of 2026-12-10; RR-1066/1067). It reads a folder and writes one media_assets row plus one stored object per file. What a stored picture needs: table media_assets (migrations/300_media_assets_surface_media.sql, role and concept link in migrations/341_media_assets_picture_role_blueprint.sql:26-47), private bucket surface-media (media-contract.json:3-7 of the bucket block), path {kind}/{asset_id}.{ext} (png, jpg, webp), kinds report_image and blueprint, roles main (rule keys corner, storeys, frame) and concept (corner, storeys, optional lot_size_band) (media-contract.json:35-49). A blueprint needs concept_asset_id and position 1 to 5 (route.ts:149-156). Writing: INSERT, audit row, storage.upload in one transaction (route.ts:178-205). Duplicate key (scenario_key, rule, role, position) refused for report images (route.ts:158-163). File-name forms that already exist: concept names per the card note of 2026-12-10 (concept__o1__detached_house-pitched__interior__3storey__1000_2000__p3-traditional.jpeg); main pictures read scripts/surfaces/report-pictures.ts manifest.json (written at :271-272; Upload type :34, role main only, fields scenario_key, corner, storeys, frame, alt). NO file-name form or manifest exists for blueprints or side pictures: planner question, do not invent. Validation: the import must reuse the route's own validator (contract request schema, route.ts:136), data-URL decode (:140-146), size check (:147) and buildRule (:152, src/lib/media/rule.ts). Whether those are importable out of route.ts is NOT VERIFIED. The route needs an admin session (route.ts:110) and a session storage (:166), so a script cannot call it without a session: planner question (how the tool gets storage access). Size: seed media_upload_max_bytes default 2,000,000, max 3,000,000 (scripts/seeds/logic_variables.json:10379-10384). The limit is a database setting read by the route (route.ts:119). Files of 2.0 to 3.0 MB need that value raised, which is a settings database step (the form of task-539), not part of this code card. Otherwise the operator exports under 2,000,000 bytes. A dry run prints what it would load and refuses a bad name, an option, house type, form, storeys or band outside report-images.json, and an oversize file, before any write.
3. The side pictures. They are stored as role main, kind report_image, scenario_key = the main key plus /side (e.g. o1/detached_house/pitched/side), with corner, storeys, frame. The eight side keys are already in the contract enum (media-contract.json scenario_key list, last eight) and in report-images.json picture_keys with view side (side_row 1 to 5, 5b). task-525 reads them through sideKeyOf and the storeys selector (src/lib/report-projection/pictures.ts:82-85, clampStoreys :36-43). No migration or contract change is needed to store one (role check migration 341 :26-27 allows main). What exists in the tuner (S/artifacts/picture-tuner): folders results (27 files, main sets, text), saved (5 files, all label places text, none image or position values), check (243 files). No side PNG or SVG file was found there. The tuner page draws and can download a side still: sideStill (MaxBLD-Picture-Tuner.html:2178), stillFile with a side branch at 1600 px (:1946-1950), SIDE_FRAME 400x206 (:2003). Its saved side rows live in the page's own state (side.rows, :2170-2175); where that state is kept on disk is NOT VERIFIED. scripts/surfaces/report-pictures.ts covers main only: its header (:6-18) and Upload type (role main) and no side code. Missing: (a) a way to render each side row to a file with the tool, (b) a manifest row with the /side key, (c) the saved side values as a file. Planner choice: extend report-pictures.ts to side rows (RR-0924 "same artifact") or have the operator download from the tuner by hand.
4. The storey check on upload. Contract accepts storeys 1 to 9 (media-contract.json:112-116); selection uses 2, 3, 4 (report-images.json:70-74) and clamps the lot (pictures.ts:36-43). An upload outside the sets is stored and never shown (REPLAY-485 finding 3). The upload refuses (planner chooses refuse or warn; the operator said "refuses or warns") a main, side or concept set whose storeys is not in storey_sets, in the route and in the import. Today's contract and rule checks do not test it (REPLAY-485 finding 3).

Ruling:
- RR-1067 (MD:5704), asked: "1. Build the batch import, to load a whole folder of named pictures in one run? ... 2. Add the option number to the concept file names? ... 3. Export copies under 3 MB to load now, and settle served sizes on task-525? ... 4. The reference only storage ...". Operator, verbatim: "yes,yes,yes". Item 4 not ruled; no reference column is built.
- RR-1066 (MD:5698): "Phot storage - yes but not phot uploader unless this allows us to batch photos to the cloud." (as quoted in this card's note; I did not re-read the RR-1066 body).
- RR-1065 (MD:5692), verbatim in part: "ensure that TASK 485 has the ability to read the nomenclature for the saved 3D concepts ... Each Image is currenly 4.1MB".
- RR-1088 (MD, 2026-12-11), verbatim: "1 - google drive you access them yesterday 2. yes made - the tuner laready created them - use the same artifact for this."
- RR-1091, verbatim: "start the fix widened TASK 126".
- RR-1086 (phone fix as a card): "the phone picture fix (found on task-485) ... go together on one card" (ruled summary, not his words).
- RR-1081 item 4 (MD:5800): "re-save the four interior-lot tuner sets"; not answered. RR-1044 (MD:5565) names the missing set (interior lot, 4 storeys, desktop, Options 1 to 8); RR-1045 (MD:5571) says he supplied it ("Here is the new 4 stories set for desktop -", file results/set3-interior-4storey-report-desktop-20261209.txt). So only the four re-saves of RR-1081 remain open; I did not verify which four.
- RR-0709 (MD:3654): "1 yes 2 yes" (test-stack rehearsals may run; dev only on his own typed GO). RR-0477 (MD:2495): "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card."
- RR-1043 (MD:5559): "Just updated some from the side view for 3 stories - flat roofs" (the label places).

Order: (1) failing phone test, then the fix. (2) storey check with its tests. (3) import dry run, then its tests. (4) side rendering (or hand download). (5) test stack load, then the operator's typed GO for dev. Task-485 is BUILT (dependency met). Option 1 and 2 pictures are the proof target.

Database: the import writes media_assets rows and storage objects. Test stack first (RR-0709), dev only on his typed GO in his terminal. Under RR-0477 the dev load is a database step and belongs on its own card: say so and let the planner decide how to split (the task-539 form). Raising media_upload_max_bytes is a seed plus migration step, also its own card. New migration for items 1 to 4: no (side keys already in media-contract.json enum; role main allowed by migration 341:26-27; the storey check is code).

Not in scope: roof binding for Options 3, 4, 8 (task-132, task-186); suite options (task-135); the walk findings of 2026-12-11 (formatting; separate cards after mock approval); a reference-only store (RR-1067 item 4); server-side resizing; converting concept photos to WebP (task-525 note).

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-136-1.json, docs/reports/panels/MF-136.json, docs/reports/red-evidence/MF-136/, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, mobile/src/hooks/useParcelLookup.ts, mobile/__tests__/useParcelLookup.test.ts, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportPage.behaviour.test.tsx, scripts/surfaces/_schema/media-contract.json, scripts/surfaces/parcel_admin/F08/surfaces/admin_media_upload.content.json, src/tests/fixtures/surfaces/admin_media_upload/, src/tests/fixtures/surfaces/admin_media_delete/, src/tests/media-contract.logic.test.ts, src/tests/admin-media.infra.test.ts, src/lib/media/write.ts, src/app/api/admin/media/route.ts, src/tests/migration-341-media-assets-picture-role.infra.test.ts, scripts/steps/_schema/src-sql-ledger.json, scripts/surfaces/parcel_admin/F08/contracts/contract_admin_media_upload.descriptor.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/media-import.ts, src/tests/surfaces/media-import.logic.test.ts, scripts/surfaces/report-pictures.ts, src/tests/surfaces/report-pictures-render.logic.test.ts

WHAT THE OPERATOR MUST PROVIDE (the drafter's text):
- Concept photos and blueprints from Google Drive (MaxBLD_3DConcepts), each exported under the limit (2,000,000 bytes today; up to 3,000,000 only after the setting is raised). RR-1067 says under 3 MB. Concept names in the form of the card note (with option number); blueprint name form to be ruled.
- The four interior-lot sets re-saved in the tuner (RR-1081 item 4, which of the four is NOT VERIFIED).
- Side pictures: the tuner's saved side rows, if the planner chooses the tool route; or the downloaded files by hand.
- His typed GO for the dev load.

Open questions for the planner and what the drafter did not verify (Sonnet-Draft-126, a read-only drafter; its text, not a ruling):
NOT VERIFIED: the content of reportPage.behaviour and the three report-screen behaviour tests; invalidateQueries outside useParcelLookup.ts; the device picture cache (task-525); the RR-1066 body; that route.ts helpers can be imported by a script; where the tuner keeps saved side values; which four sets RR-1081 item 4 means; the exact request-size limit (maxRequestBytes).
Planner questions: blueprint and side file-name forms; refuse or warn on storeys; how the tool gets storage access (the route needs an admin session); whether the 2 to 3 MB files wait for a settings card; whether the dev load is its own card (RR-0477 says yes); side rendering by tool or by hand.
Size: items 1 to 4 likely about 40,000 to 70,000 characters of hand-written diff (import tool and tests largest; phone fix and storey check small); borderline against the 80,000 bound (spec 137:208 section 7.1). If it runs over, I would split off the side rendering (item 3), not the phone fix. I did not measure. One card is drafted.

Earlier text of this card (kept):
Full title: GAP.2 Produce and upload the report image files in phases: first the standard main image and the side image per scenario (houseplex shows its units, suite house shows the suite in a second colour); then the 3 concept photos per scenario once the lot-size rule is ruled; uploaded through the admin media library (MF-37)

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: UNMEASURED

Plan text at the snapshot: READY after the dated note lifting R-IMG1..3 (operator 'yes' 2026-11-18); concept photos: 3 per scenario per lot-size band small / medium / large, with lot shape
landingPush: none (admin uploads, no commit)
slicePart: (3) page section and binding (the files)
planNote: gaps-r1: status READY after the dated note lifting R-IMG1..3 (operator 'yes' 2026-11-18); concept photos: 3 per scenario per lot-size band small / medium / large, with lot shape (Q-GAP-0 yes, Q-GAP-3 small/medium/large)
who (plan text): operator (lifts the image hold) + image production; upload via MF-37
element ids delivered: PIC, GAL, VIEW-S

## Acceptance criteria
- #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
- #9 A test written first, proven red then green: with the fast read returning a stored page with no images, the report read is sent and useReportScreen().data.page.images is filled.
- #10 The check lines and loading animation behave as before: the fast read is still first, and a cached or seeded lot still skips it (RR-0485 item 5; existing tests unchanged and green).
- #11 The server skip of pictures on the fast read is unchanged (src/tests/parcels-lookup-page.logic.test.ts:249 still passes).
- #12 The import has a dry-run mode that prints each file with the row it would write and loads nothing.
- #13 The import refuses, by file name and before any write: a name that does not parse, a key or band outside report-images.json, storeys outside 2, 3, 4, a file over media_upload_max_bytes, a duplicate place.
- #14 For the same file, the import's row (kind, role, scenario_key, rule, position, concept link, alt, mime, bytes) equals what POST /api/admin/media would write; one test proves it by calling the shared validator and buildRule.
- #15 An upload of storeys outside 2, 3, 4 is refused (or warned, as the planner rules) in the route and the import; a test for 1, 5 and 9.
- #16 Side picture files can be produced from the tuner as role main with the /side key, or the card states the by-hand route; the manifest names the key.
- #17 The import loads on the test stack first; the dev load runs only on the operator's typed GO.
- #18 Own open item, not closable by tests: the operator opens Options 1 and 2 on his phone for a lot with a stored report and sees the main picture, the concept carousel with See blueprint, and the From the side picture with his labels.

## Implementation Plan
PLAN-126-v2 (v1 with the three Known traps lines 5, 6 and 10 replaced by the planner; nothing else changed). Planner Opus-Plan-126, read-only, 2026-12-11. Every cite was read at board head 9a806961b447cbc3c93cb48872d741080d97931c. The picture tuner was read at ~/Buildo-scratch/artifacts/picture-tuner/MaxBLD-Picture-Tuner.html (2,346 lines). Nothing was run, no database was read and no file was written.
Known traps: Spec 137 §7.6 sha256:dd765dcdab10
Domain: Cross-Domain. The work covers the phone hook (mobile/), an admin API route and src/lib (Admin), and scripts/ (Backend/Pipeline, tools only, not a pipeline step).
The Files line is in the Description. This plan refers to it and does not repeat it (trap 10).

0. Order and launch gate
- task-485 is BUILT and folded (373e22aa7). task-525 is folded (3decb663a), including its side keys (media-contract.json :99-106) and its sides read (pictures.ts :204-233).
- No RUNNING lane's Files line may share a path with this card (Spec 137:218). This is checked at launch, not here (NOT VERIFIED: the tooling card 1 lane's Files line).
- Ids are claimed at launch with mkdir ~/Buildo-scratch/ids/<id> and an owner file: MF (GUESS MF-136) and the next prereg round. No FE row is added (section 3).
- Launch step L1: re-read every line cite of this plan at the launch head (trap 4).

1. The phone fix (item 1)

What happens today:
- useParcelChecking writes a fast page under the report key: useParcelLookup.ts:164 `if (r.page) queryClient.setQueryData(['parcel-lookup', parcelId], r);`.
- The report read stays gated because fastDone is false when the fast read returns a page: :194 `const fastDone = !sendFast || checking.isError || (checking.data !== undefined && !checking.data.page);`.
- The fast page carries no images, concepts or sides (lookup-flow.ts:173-184).
- The semi page has the same defect. storeAnsweredLookup :298 writes its fast answered page under the report key fresh. The report screen then has cachedPage or seeded set, so sendFast is false (:192) and fastDone is true, but the data is fresh within lookup_stale_ms (60 s), so enabling the query fetches nothing.

The change (three code lines and two comments, useParcelLookup.ts only):
(a) :164 becomes `if (r.page) queryClient.setQueryData(['parcel-lookup', parcelId], r, { updatedAt: 0 });`. The fast page is shown, but it is stored as already stale.
(b) :298 gets the same `{ updatedAt: 0 }` on the report-entry write. The checking-entry write at :297 is unchanged.
(c) :194 becomes `const fastDone = !sendFast || checking.isError || checking.data !== undefined;`. The report read is ungated once the fast read settles, page or not.
(d) The comments at :153-154 ("so no report read is sent for it") and :172-176 change to say the report read always follows the fast read and brings the pictures. The prior text is kept in the comment.

Why this is enough (TanStack Query 5.99, mobile/package.json:27):
- When the gate opens on an entry whose dataUpdatedAt is 0, the entry is stale, so the observer fetches once. This is the same path as the existing "a cached page shows at once and the refetch behind it is silent" (:122).
- No new query key, effect, invalidateQueries call or store is added (Spec 99 §7.2 does not fire).

What stays the same (RR-0485 item 5, task-267):
- The fast read still goes first. The lines still play only when the fast read returns a checked view.
- A fresh cached page (a lot opened earlier whose full read landed) still sends nothing: cachedPage :188 is true and the data is fresh. C12 "stored" stays green, as do the "previously opened" and "tracked/stored lot" arms.
- running, linesDone, storyLatchOf and storyDoneOf are not edited.
- With a fast page, checked is null, so linesDone and storyDone are true and running is false (:216-219). The page draws at once, exactly as today. The tick interval does not start and the give-up cannot fire, because it needs running (:227).
- The server skip stays: lookup-flow.ts:165 and :173, and src/tests/parcels-lookup-page.logic.test.ts:249-255 is untouched.
- Meter: the second read of a lot the fast read already counted is `already_counted`. The meter is one row per new lot per billing month (lookup route.ts:13-24), so nothing is charged twice.
- Rate: a stored lot now uses two parcels-lookup bucket slots, the same as every computed lot (fast read plus report read) uses today. No setting moves.

What the user sees while the second read is in flight:
- The page draws at once with no lines, as today. Each option's picture box is the ruled MF-38 empty box (ReportBinding.tsx:596).
- When the full read lands (one stored read plus one sign batch under the picture deadline):
  - The main picture fills the fixed 204 px box (reportPage.ts:191). Nothing moves.
  - The concept chip, arrows and counter appear as absolute overlays inside the same box (reportPage.ts:197-204). Nothing moves.
  - The From the side box is inserted in the option body (ReportBinding.tsx:257-262; sideBox `w-full aspect-[400/206]`, reportPage.ts:159). It is about 175 px tall at 375 px. Content below it moves down. Content already on screen above it does not move. This is a layout jump, accepted as the minimum (decision D1).
- There is no flicker: the view object is replaced, not nulled (reportScreenState returns the page first, ReportBinding.tsx:1094-1100). ReportPageHost keeps its ui state (an open panel, the slide) because it is useState keyed to nothing (ReportPageHost.tsx:127-137).
- No animation is added. The images carry no transition prop (ReportBinding.tsx:413-416, :432-433), so Reduce Motion changes nothing.
- If the second read fails, it retries silently (shouldRetryParcelLookup, LOOKUP_RETRY_MAX). TanStack keeps the fast page. reportScreenState draws the page before the error branch (:1098 before :1101), so the page stays, without pictures, in the MF-38 empty boxes. That is fe.54's visible state, the same as today's "offline: an error with a cached page still shows the page" (reportScreen.mount :110).
- Edge, accepted: if the full read answers with page null (a lot held, or the web live switch turned off between the two reads), the screen shows "No report for this lot yet". This is the same as any refetch today.
- Persisted cache: ['parcel-lookup'] persists (persistFilter.ts:30 keeps parcel-checking only out). A fast page persisted with dataUpdatedAt 0 is refetched on the next open, which is an improvement.

Tests that pin today's behaviour, by grep:
- reportChecked C1 :133 (comment "once the fast read settles with no page"; unchanged and green).
- C12 "stored" :368-378 (a fresh full page seeded directly gives no read; unchanged and green: the lock that a fresh full page sends nothing).
- useParcelLookup.test.ts storeAnsweredLookup :300-338 (data equality only; green).
- mount :278 M2 and gateStability (mock the hook; green).
- parcels-lookup-page.logic :249 (server skip; green).
No existing test asserts "a fast page sends no report read". The grounder's section 3 is confirmed by this grep.

2. The storey check on upload (item 4)

Decision: refuse, by declaring it in the one contract.
- media-contract.json:112-116 `"storeys": {"type": "integer", "minimum": 1, "maximum": 9}` becomes `{"type": "integer", "enum": [2, 3, 4]}`. The $comment gains a dated note: task-126, REPLAY-485 finding 3, storey_sets.
- The route validator is built from this schema (contract.ts:99-100), so the route refuses with 400 through badRequestZod (route.ts:136-137) before any read or write. The import refuses through the same validator (section 3).
- The admin form validates against the same schema (FormBinding.tsx ERROR_KEYS :33-36). A wrong value shows the existing content line admin_media_upload.errors.enum "Choose one of the listed values." (content :16; source: the existing content file, MF-37).
- The help line admin_media_upload.help.storeys :35 becomes "The storeys of the house the picture shows: 2, 3 or 4." Source: report-images.json storey_sets :70-74 (RR-1044, RR-1045: the sets are the max-build storeys 2, 3, 4). Trap 13.
- With maximum gone, no request field uses `maximum`. If the admin form lock requires the content error keys to equal the keywords used (keywordsOf, FormBinding.tsx:41-46), the lane removes admin_media_upload.errors.maximum (content :44). This is found by the lane's first run of the admin golden test and recorded. census/admin-new.json does not hold that key (grep), so it does not move.
- Main, side and concept sets all carry storeys under this one field, so all three are covered. Blueprints and ads cannot carry storeys (roleIssues, contract.ts:83-86).
- Rows already stored outside the sets: none expected (RR-1081 item 3: no upload since 7 December). The orchestrator runs a read-only count on the test stack (section 8, O1). A non-zero count is told to the operator; no row is changed by this card.
- The widget stays a NumberInput: the descriptor names widget number and FormBinding takes the widget from the descriptor. The admin page's layout does not change.

3. The batch import (item 2)

Shape: scripts/surfaces/media-import.ts, run by tsx. It is an admin tool, not a page (RR-1066, RR-1067 item 1). Pure functions are exported for the test. main runs only when executed (the report-pictures.ts :280 form).

Inputs:
- --dir <folder outside the repo> holding concept and blueprint files.
- Optional repeated --manifest <dir>: an output folder of report-pictures.ts (manifest.json plus PNGs), for main and side pictures.
- --dry-run is the default. --write needs a database and storage (section 8).

Concept name: concept__o<n>__<house_type>[-<form>]__<corner|interior>__<N>storey__<band>__p<position>-<style>.<jpeg|jpg|png|webp>
- This is the card note of 2026-12-10 form, with png and webp added (RR-1080 item 1: the export is WebP).
- The key is the picture_keys entry with no view whose option, house_type and form (null when there is no hyphen) equal the name's.
- band must be one of report-images.json bands.lot_size.ids. storeys must be one of storey_sets.
- The body is {kind: 'report_image', role: 'concept', scenario_key, corner, storeys, lot_size_band, position, alt, file}.
- alt = `<key words> · <admin_words set.corner.*> · <N> <set.storeys> · <set.band.*> · <style>`. Style goes into the alt words, never into a selector (RR-0877).

Blueprint name (proposed minimum, decision D3): blueprint__<the concept file's name without its "concept__" prefix and extension>__b<place 1-5>.<ext>
- Example: blueprint__o1__detached_house-pitched__interior__3storey__1000_2000__p3-traditional__b1.webp.
- It links to the concept with that stem in the same run. A blueprint whose concept is not in the run is refused.
- The body is {kind: 'blueprint', concept_asset_id: <that concept's new asset id>, position: <place>, alt: `<concept alt> · <admin_words role.blueprint> <place>`, file}.

Main and side rows:
- Each manifest files[] entry gives upload {kind, role main, scenario_key, corner, storeys, frame, alt}.
- The import adds position 1. One picture per set (O-1 b; selectImage takes the lowest position, select.ts:155-157).
- The file's sha256 must equal the manifest's, else the row is refused.

Every file, before any write and in both modes:
- The bytes are read and made into `data:<mime>;base64,` with the mime from the extension.
- The body goes through requestValidator (contract.ts:99), then decodeDataUrl (:140), which checks the strict decode and the magic bytes.
- The size is compared with max_bytes: in --write mode from readMediaLimits on the target database (:218); in a dry run from the seed default 2,000,000 (logic_variables.json:10379), and the dry run prints which source it used.
- roleOf and buildRule (rule.ts:9, :16) and pathFor (contract.ts:159) are used as-is.

Refused by name before any write (AC #13):
- a name that does not parse;
- an option, house type, form, band or storeys outside report-images.json;
- a mime or extension outside ext_by_mime;
- a file over the limit;
- two files for the same place in the run;
- a blueprint place outside 1 to 5, or one with no concept in the run.

In --write mode a read pass then runs the route's two pre-checks for every row (the duplicate place, and the concept check for blueprints) before the first write. Any taken place refuses the whole run.

Files of 2,000,000 to 3,000,000 bytes are refused with the limit printed. Raising media_upload_max_bytes up to its seed max 3,000,000 is a settings card in the task-539 form (seed plus migration, test stack, then the operator's typed GO). It is registered only if the operator asks for files over 2,000,000. RR-1080 item 1's WebP at about 2000 px is expected to be well under the limit.

Dry run output: one line per file with the row it would write (kind, role, scenario_key, rule, position, the concept link, alt, mime, bytes), then the refusals. It writes nothing anywhere (AC #12).

How it writes (one writer, fe.55):
- The INSERT, audit and upload transaction with its compensation (route.ts:176-251) and the two pre-check queries (:155-166) move into src/lib/media/write.ts:
  - checkPlace(db, row) returns ok, POSITION_TAKEN, NOT_A_CONCEPT or a place error.
  - storeMediaAsset({ db transaction runner, storage, adminUid, row, reason }) returns ok with { assetId, path } or a typed failure (position_taken, not_a_concept, commit_failed, storage_session, storage_upload_failed, internal). It keeps the logError stages and messages exactly.
- route.ts keeps auth, the 411 and 413 checks, parsing, telemetry, breadcrumbs and every response code and message. It calls these two functions in the same order.
- Why the move is needed: a Next route file may export only its handlers, and a second copy of the INSERT would be a second writer of media_assets.
- The route's behaviour is pinned unchanged by admin-media.infra.test.ts :132-478 and admin-media.security.test.ts, both green with no edit except the new cases of section 6.
- The ledger moves (src-sql-ledger.mjs --write, then --check). The import adds no SQL of its own.

Storage and session in --write mode:
- The import signs in as an admin user through the Supabase client and passes that client to createMediaStorage (storage.ts:50), so the three surface_media_*_admin storage policies stay the gate. No service key is used, as storage.ts:4-5 requires.
- uploaded_by and the audit admin_uid are that user's id. The audit reason is 'admin media batch import'.
- Connection values come from the process environment the orchestrator's wrapper (dbjobs/_common/tsenv.zsh) or the operator's terminal provides. The tool prints no value.

Order of writes: main and side rows, then concepts, then blueprints. Each file is its own transaction, as in the route. The first failure stops the run. The record lists every file written with its asset id and every file not written, so a re-run takes only the rest (the pre-pass refuses a taken place).

Lane, orchestrator, operator:
- The lane builds and tests the import with no database (fakes for db, storage and transaction).
- The orchestrator runs the dry run, the read-only checks (O1 to O3) and the test-stack write after the fold (RR-0709).
- The dev load is its own database card (RR-0477): "Pictures in: dev load of the batch import (rehearsed on the test stack first; dev on the operator's typed GO)", depending on task-126. It is registered by the orchestrator, not planned here.

4. The side pictures out of the tuner (item 3; RR-1088 "use the same artifact for this")

How a main still is made today:
- report-pictures.ts opens the tuner page in Chromium (:236-240).
- It loads the saved set through the tuner's own cleanOpt and openSet and takes stillFile(idOf(id)).text (:243-252).
- It checks that cleanOpt changed nothing (:254-255) and rasterises at PIXELS (:205, :258-267).
- It writes the PNGs and manifest.json outside the repo (:269-272).

What the tuner has for sides:
- SIDE_ROWS, one per option, building, roof form and storeys (tuner :2024-2026).
- side.rows[key] holds zoom, dx, dy, an optional variant and optional labels.
- These are stored in the browser only, localStorage key 'maxbld-picture-tuner-side-v1' (:2002, :2162-2168).
- sideClean (:2157) is the clean check. sideStill and stillFile have a side branch at 1600 × 824 (SIDE_FRAME 400:206; :1946-1947, :2003, :2178).
- "Copy results (text)" (:205, :1925) appends a "== From the side: side pictures ==" block with one line per saved side row (sideLine :2327-2328: id, name, building, roof form, storeys text, zoom, move across, move up/down, frame, saved), then the label places (:2329-2334).
- The files in saved/ hold only the label-places block (checked: from-the-side-label-places-2-3-4-storeys-20261209-update1.txt starts at "== From the side: label places =="). The zoom and move values are therefore not on disk. The operator must export them once (section 12 of this hand-back).

The change to report-pictures.ts: a new mode `--side <side results file>` beside the existing `--set`; main mode is unchanged.
- Pure parseSideResults(text) reads the side pictures block lines.
- Pure sideRowToUploads(row, keys, words) maps a line to the picture_keys entry with view side and side_row equal to the row id (report-images.json :258-342). Where a side row has two keys (side 3, side 4), it chooses by the roof text ("pitched…" to pitched, "flat" to flat_or_shallow_roof).
  - Rows with no side key (6, 6b, 7, 8, r1 to r5, and suite-building rows) are listed as "no picture place, not made". They do not stop the run.
  - An unknown roof text, or storeys outside storey_sets, stops the run.
- Each made still gives four uploads: corner true and false × frame phone and desktop. All are role main with scenario_key '<key>' (already '/side'), storeys = the row's storeys, and alt = `<key words> · <set words>`.
  - The selector needs corner, storeys and frame named together (contract.ts:91-94, select.ts:120-150), and the tuner says a side picture is the same for both lots and has one box (tuner :2297 note; SIDE_FRAME).
  - The four entries name one PNG file, in the existing file-name form plus __side (rowToUpload :190 form).
- In the page, through its own code: for each row it finds the SIDE_ROWS entry by id, building house, storeys and roofText, then sets side.rows[key] = sideClean(key, values) and stops if sideClean changed a value (the cleanOpt check, the diffPaths form). It sets state.pic = 'side' and state.sideSel = key and takes stillFile().text.
- The still is rasterised at the tuner's own side size of 1600 × 824 (stillFile :1947). The still carries no labels: the report draws them (RR-1013; sideDraw :2110-2114 draws only the building and the ground).
- The manifest gains `side: { path, sha256 }` beside `set`.

5. Data sources and when they hold a value (trap 8)
- media_assets rows of report pictures: written by the admin route or this import (after a load). None of roles main/side, concept or blueprint has been loaded since 7 December (RR-1081 item 3).
- Corner fact: parcels.is_corner_lot as read (pictures.ts:61-62). A null fact matches no corner set, so only a default (rule NULL) set can show (select.ts chooseSet :86-90). The import loads no default set. If the proof lots' fact is null, Option 1 and 2 pictures do not show even after the load (O3, operator question Q1).
- Storeys fact: the stored record's <o>.side.storeys, clamped to 2 to 4 (pictures.ts:36-43, :65).
- Limit: logic_variables media_upload_max_bytes, read at each run of --write (readMediaLimits). The dry run uses the seed default and says so.
- Side zoom and move: only in the operator's browser storage, until he exports them (section 12).
- The phone cache entry ['parcel-lookup', id]: written by the fast read (stale, after the change) and by the report read (fresh).

6. Tests, written first (each file by its own runner: the web test runner for src/tests, the phone runner from mobile/ for mobile/__tests__)

(P1) mobile/__tests__/reportChecked.behaviour.test.tsx, new C14 "a stored page from the fast read: the page at once, one report read, the pictures arrive". All of P1 to P7 are red on today's code at the calls and image assertions.
- Setup: fast = answer({page: VIEW}) (page_v21.mobile.json view, no images); report = after(300, answer({page: {...VIEW, images: {o1: IMG}}})). IMG is {asset_id, alt, caption, src, expires_at: '2099-01-01T00:00:00.000Z'} (the far-future form of RR-1087).
- After mount and tick(0): report-page is present; the checks label is absent; report-o1-image is absent; report-o1-picture (the empty box) is present.
- After tick(500): calls equal {fast: 1, report: 1}; report-o1-image is present.
- At every tick report-page is present: no loading or lifecycle screen between.
- Today's red: calls {fast: 1, report: 0}, and no image.
(P2) C14b, the second read fails (ApiError 500 on each try): the page stays, no error text (LIFE.error absent), the empty box is present, calls.report ≥ 1.
(P3) C14c, Reduce Motion on (isReduceMotionEnabled true): the same reads, the page at once, no story stage, no announcement.
(P4) C14d, the hook alone: renderHook(useReportScreen('PIN-777')) under the same harness. Once settled, result.current.data.page.images.o1 is defined (AC #9).
(P5) C15, the semi arm: storeAnsweredLookup(client, 'PIN-777', answer({page: VIEW, lotForm: UNSURE}).data, 'yes'), then mount with semi=answered. The page shows at once with no lines. The lookup urls equal ['/api/parcels/lookup?parcelId=PIN-777&semi=answered']. The image appears.
(P6) C16, reopened after the full read landed (unmount, remount within 60 s): calls.report stays 1 and no lines. This lock passes on both old and new code, so it is recorded as one that must survive the fix, never as red.
(P7) mobile/__tests__/useParcelLookup.test.ts, in the storeAnsweredLookup describe: with a page, the report entry's dataUpdatedAt is 0 and its data is the answer; the checking entry is unchanged.
(P8) mobile/__tests__/reportPage.behaviour.test.tsx, new case "a view gaining its pictures keeps the page state":
- Render the host with VIEW, open o1's size panel (toggle_panel), then re-render with {...VIEW, images: {o1: IMG}}.
- The panel is still open; report-o1-picture keeps class L.picture; report-o1-image appears.
- Passes on both old and new code (a lock that must survive the fix).
(S1) src/tests/media-contract.logic.test.ts:
- The storeys enum equals report-images.json storey_sets, both ways (the :166 form).
- Plant: a storey_sets with 5 added fails the join.
- requestValidator refuses storeys 1, 5 and 9 for role main and role concept, and accepts 2, 3 and 4.
- Red today: the schema has minimum and maximum.
(S2) src/tests/admin-media.infra.test.ts, a new case: POST a main set with storeys 5 gives 400 with no INSERT, no audit, no upload and no telemetry. Red today: it inserts.
(S3) src/tests/surfaces/admin-media.golden.test.ts, unchanged, stays at 93. It is red on the stale goldens after the contract change and green after the writer runs (C4).
(I1) src/tests/surfaces/media-import.logic.test.ts (new). All cases are red on stubs that keep the exports and throw 'not built':
- The concept name parses to the body above. Refused, each naming the file: a bad shape; o9; an unknown house type or form; band 9000_plus; 1storey, 5storey and 9storey; .gif.
- The blueprint name links to the concept stem in the run. Refused: b6, and a blueprint with no concept.
- Manifest: a row with a sha256 mismatch is refused; position 1 is added; a side manifest's four rows per still are accepted.
- Within-run duplicate place refused. A file of limit+1 bytes refused; exactly the limit accepted.
- The dry run lists rows and calls no db, storage or transaction fake.
- AC #14: for one file, the row the import passes to storeMediaAsset equals the INSERT values POST writes for the same body. Both are built by write.ts; the test calls POST with the infra mocks and the import with fakes, and compares the INSERT params arrays.
- --write: any taken place in the pre-pass refuses the run with zero writes. A blueprint gets the asset id of the concept written earlier in the run. A storage failure on the second file stops the run with the first kept and the record listing both.
(I2) src/tests/migration-341-media-assets-picture-role.infra.test.ts :17. ROUTE is re-pointed to src/lib/media/write.ts (the INSERT column list at :93). It is red when the INSERT leaves route.ts and green after the re-point, in the same commit.
(R1) src/tests/surfaces/report-pictures-render.logic.test.ts, new cases, red on stubs:
- parseSideResults reads the sideLine form.
- Side 1 at 2 storeys gives four uploads o1/detached_house/pitched/side (corner true and false × phone and desktop, storeys 2) with one file name.
- Side 3 with roof flat gives o3/detached_houseplex/flat_or_shallow_roof/side.
- Side 7 and r1 are listed as not made.
- A roof "gable" stops the run; storeys 5 stops the run.
- Every existing main-mode case stays green unchanged.

Guards kept green, not on the Files line:
- mobile: reportScreen.mount, reportScreen.gateStability, surfaceRenderer.smoke, reportScreens.golden, offline.test.ts :306;
- web: parcels-lookup-page.logic :249, admin-media.security, report-pictures.logic, customer-report-read.logic, surface-validate.logic.
Any of these found red at launch by grep joins the Files line (trap 7).

7. Commits (each stages only what it names, plus the card where the hook asks for it)
- C0: the prereg, the panel record and a card dated note quoting RR-1086, RR-1088 and RR-1091 verbatim. Committed alone.
- C1 red: P1 to P7 and their stub-free red. The phone runs from mobile/; the evidence file is c1-phone-red.txt.
- C2 green:
  - useParcelLookup.ts (a) to (d).
  - P8.
  - The Spec 99 dated note on row :243: "the fast read's page is stored stale, so the report read follows and brings the pictures". Prior text kept.
- C3 red: S1 and S2 (evidence c3-red.txt, the task-485 departures-3 stub method: stage only the tests, check git diff --cached --stat, refusal at an assertion).
- C4 green:
  - media-contract.json storeys enum and $comment note.
  - The content help line (and errors.maximum if the lock demands it).
  - The 10 admin goldens re-made by buildGoldens through the lane tool, checked by admin-media.golden.
- C5 red: I1 and I2 on stubs with real exports (c5-red.txt).
- C6 green:
  - write.ts; route.ts calls it.
  - media-import.ts.
  - src-sql-ledger --write, then --check.
  - The contract descriptor :59 and census/contracts.json (the same sentence: written by this library's routes and the batch import, through src/lib/media/write.ts).
  - The Spec 126 §6.5 dated note.
- C7 red: R1 (c7-red.txt).
- C8 green: the report-pictures.ts side mode.
- C9: records, station, close.
Re-pins: nothing is moved by two commits. The admin goldens and the content file move in C4 only; the ledger and the migration-341 pin in C6 only (trap 1).
Messages name MF-<n> and the rulings in words; no M-n, LC-n, R-XX, INV-n or BOOT-1 token (trap 3).

8. Steps outside the lane (the orchestrator; no lane touches a database)
- O1, read-only on the test stack: a count of media_assets rows with kind report_image whose rule storeys is outside 2 to 4. Expected 0. Not 0 goes to the operator; no change.
- O2, read-only on the test stack: whether the Storage schema exists (to_regclass('storage.objects')). If it is absent, the test-stack --write cannot store objects. The rehearsal of the dev-load card then needs a stack with Storage; this is told to the operator, nothing is worked around.
- O3, read-only: parcels.is_corner_lot for the two proof lots the operator walks (AC #18). If null, Q1.
- O4: the dry run on the operator's folder and manifests, then the test-stack --write (RR-0709). Its record goes to the lane folder of the dev-load card.
- O5: the side render run, node_modules/.bin/tsx scripts/surfaces/report-pictures.ts --tuner <tuner page> --side <his export> --out <scratch folder>, once he has exported (section 12 of this hand-back).
- O6: register the dev-load card (RR-0477). Register the settings card only if he asks for files over 2,000,000.

9. Size, GUESS per item (a notice)
| Item | Characters (GUESS) |
|---|---|
| Phone fix and its tests (C1-C2) | 12,000-18,000 |
| Storey check (C3-C4), 10 goldens included | 10,000-16,000 |
| Import, write.ts move, ledger, descriptor (C5-C6) | 60,000-85,000 |
| Side mode (C7-C8) | 20,000-30,000 |
| Records (C0, C9) | 10,000-15,000 |
| Total | 112,000-164,000 |
Two review parts at about 80,000 (Spec 137 §7.1; RR-0968). Stop rule: if the measured range after C6 plus the side guess passes 160,000, the lane stops before C7. C7 and C8 move to a new card (the side rendering split first). Otherwise the bound is raised per RR-0968 by the orchestrator.

10. Known traps
1: applies, section 7: no count or golden is moved by two commits. The admin goldens and the content file move in C4 only; the ledger and the migration-341 pin in C6 only. Each re-pin is named in its commit.
2: applies, the Files line and section 7: the 10 admin goldens (buildGoldens, lane tool) and src-sql-ledger.json (src-sql-ledger.mjs --write, then --check) are on the line with their writers. census/contracts.json is by hand.
3: applies, section 7: messages name MF-<n> by its pattern and every ruling in words.
4: applies, header and section 0: every cite read at 9a806961b. L1 re-reads at launch. No cite is in a file a running lane changes (NOT VERIFIED for tooling card 1, checked at launch).
5: not applicable, no page-table key is added or removed. The report response keys images, concepts and sides already exist from task-485 and task-525, and no report response fixture, page golden or landing-sample fill moves.
6: not applicable, no new file is added under a chk3 component glob (docs/reports/policy/policy-config.json chk3_component_globs: src/components/report, src/components/search, mobile/src/components, mobile/src/constants/report*). src/lib/media/write.ts sits under src/lib/media and the tool under scripts/surfaces.
7: applies, sections 1 and 6: tests turned red are grepped and listed (migration-341 :93 reads the route's INSERT; admin-media.golden; media-contract join). The guards are named. Anything found red at launch joins the line.
8: applies, section 5: each source and when it holds a value (rows after a load, the corner fact null until enrichment, the limit read per run, the side values only in the browser until exported).
9: applies, the Files line and section 6: the admin goldens are carried over by buildGoldens (named writer). The test IMG objects are written by the lane by hand.
10: applies, the Description: the Files list is written once there, and this plan only refers to it.
11: applies, sections 3 and 7: the import's load record is written once, last, per run; a second run writes the next numbered record. The red evidence and grounder files are written once; a second takes the next number.
12: applies, section 1: the phone at 375 px (the side box about 175 px tall, inserted below the main picture; main and concept overlays inside the fixed 204 px box) and on a tablet (the same single column at its width; no breakpoint in the phone report). The admin form at 375 px and tablet: no layout change, the storeys field stays a NumberInput.
13: applies, section 2: the refusal copy is the existing content key errors.enum, and the help line names 2, 3 or 4 from storey_sets (RR-1044, RR-1045). The MF-38 empty box is the no-picture state (task-485).
14: applies, section 11: task-485 and task-525 hand-offs (the batch import RR-1067 items 1 and 2; side pictures from the tuner RR-1088; the WebP conversion RR-1080 item 1, owed by the orchestrator; a reference-only store RR-1067 item 4) are built here or listed as not built.

11. Not built here
- The dev load (its own database card, RR-0477) and any raise of media_upload_max_bytes (a settings card, only on his ask).
- A default (rule NULL) set or any change to how a null corner fact is read (Q1).
- The conversion of existing photos to WebP (RR-1080 item 1, owed by the orchestrator; the import accepts WebP).
- A reference-only store (RR-1067 item 4, not ruled).
- Server-side resizing.
- Roof binding for Options 3, 4 and 8 (task-132, task-186) and suite options (task-135): their side keys stay unselected.
- The 2026-12-11 walk findings (RR-1090).
- A reserved height for the side box before the full read lands (D1).
- Side pictures for rows with no side key (6, 6b, 7, 8, r1 to r5).
- Band-less (default) concept names.

12. UNVERIFIED (also in hand-back section 7)

13. Stop rules
- The fixed size bound of section 9.
- The phone red does not fail at the designed assertion: stop.
- z.fromJSONSchema or the admin form does not accept an integer enum: stop and hand back. The fallback is a refusal in roleIssues, with the generic upload toast as the visible state, as a departure.
- Moving the route's SQL changes any response or log stage in admin-media.infra: stop.
- The tuner's sideClean changes a saved side value: the tool stops; this is not overridden.
- A path off the Files line is needed: stop and hand back (RR-0570 form).

Compliance, surface-136 (Spec 136 §2, every line):
- fe.01: Phase 1 and Phase 2 are open; in scope.
- fe.02: the storey rule is declared in the contract JSON, not coded.
- fe.03: locks are proven both ways (section 6).
- fe.04: no payload key is added; one extra stored read per stored-lot open (stated).
- fe.05: no maths on the client; the phone change is a cache flag.
- fe.06: the MF-38 honest empty state is kept.
- fe.07: the web is untouched; the phone gets the same server page.
- fe.08 to fe.10: no register row; contract and specs by dated note.
- fe.11: the admin converts on touch; no admin surface is added.
- fe.12: not touched.
- fe.13: surface-validate stays green.
- fe.14: reuses the existing machinery.
- fe.15: the canaries are unchanged.
- fe.16 to fe.17: not touched.
- fe.18: the help text binds content.
- fe.19 to fe.23: not touched.
- fe.24: no renderer change.
- fe.25: golden lots unchanged.
- fe.26: no admin error count change.
- fe.27: not touched.
- fe.28: not touched.
- fe.29: report-tree unchanged.
- fe.30: catalogue unchanged.
- fe.31: the admin goldens are re-made by their builder; every string comes from content.
- fe.32: the contract binding is unchanged.
- fe.33: the render smoke is unchanged.
- fe.34: report-page contract unchanged.
- fe.35: What we checked unchanged.
- fe.36: no navigation change.
- fe.37: not static.
- fe.38 to fe.39: not touched.
- fe.40: McTest: the test stack runs before dev (O4).
- fe.41: absent pictures leave their parts out, as built.
- fe.42 to fe.43: unchanged.
- fe.44: storeys is a count; no units.
- fe.45: the client stays glass; the cache staleness is device state.
- fe.46: no new library or component.
- fe.47: the limit is read from logic_variables; no typed number in src.
- fe.48: the tuner is opened, never copied into the repo.
- fe.49: scope fence kept.
- fe.50 to fe.52: not touched.
- fe.53: Spec 126 §11b.3 rows for the report and the admin media pages are read at launch (L1).
- fe.54: a failed second read keeps the page with empty boxes; an upload refusal shows errors.enum.
- fe.55: one writer for both callers (write.ts).
- fe.56: locks proven red.
- fe.57: no new target and no motion.
- fe.58: no RSC on mobile.
- fe.59 to fe.62: static pages, not touched.
- fe.63: heart unchanged.
- fe.64 to fe.68: not touched.
- fe.69: the concepts key is unchanged; the import fills its rows.

Compliance, step-132:
- core.1 to core.18, the archetype rows (ingestor, link, matcher, enricher, materializer, backfill, assert, recorder, effector, runner) and section 6 rows: not applicable. Both tools are admin-run tools outside the manifest and the chains, not steps. They have no descriptor, emits or chain.
- Where a rule speaks to tools:
  - core.8 (externalized numbers): the limit is from logic_variables; the 1600 × 824 size is the tuner's own (animation and frame geometry, as PIXELS :205).
  - core.9 (pure compute): parse and map functions are pure and tested.
  - The dry-run honesty of core.18: the dry run writes nothing, proven in I1.

Compliance, mobile-99:
- §4 B1: keys unchanged; dated note on the parcel-checking row.
- §6.5: signals stay stable (timestamps and settled answers; isFetching not read by the gate).
- §7.2: no invalidateQueries added.

Compliance, mobile-90:
- §13 Zod boundary unchanged.
- §14 silent refetch is the mechanism used.

Compliance, mobile-98: behaviour tests under a real QueryClient with only the network mocked (the reportChecked harness).

Compliance, eng-all:
- §2 and §6: the route's try-catch and logError are unchanged and moved whole. The import reports failures with their stage and exits non-zero, in the report-pictures.ts form.
- §4: the admin session gate is kept for storage. No service key. No value is printed.
- §5: unhappy paths are tested (section 6).
- §8: route exports only its handlers.
- §11 checklist: Database impact NO migration; writes only via the tool on its own card.

inc-1, ms-1, plan-protocol: the operator scenario (AC #18) stays an open item. Done is "the scenario works for the customer" (plan-protocol §1). The estimate is a GUESS, labelled.

## Implementation Notes
Dated note 2026-12-10 (orchestrator; RR-1066, operator, verbatim: "Phot storage - yes but not phot uploader unless this allows us to batch photos to the cloud.", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5700; RR-1067, operator, verbatim: "yes,yes,yes", :5706, to items 1 to 3 asked at :5705; RR-1065 :5694; RR-0544; RR-1018; PLAN-485-v11 sections 2 and 7): this card builds the batch import (RR-1067 item 1): one run loads a whole folder of named pictures into the picture store. It is an admin-run tool, not a page. It reads a local folder of files. For a concept photo it parses the name concept__o<option number>__<house type>-<form>__<corner|interior>__<N>storey__<lot-size band id>__p<position>-<style>.jpeg (.jpg also; the option part per RR-1067 item 2), for example concept__o1__detached_house-pitched__interior__3storey__1000_2000__p3-traditional.jpeg. For a main picture it reads the manifest.json that task-485's tool writes. Each file becomes one media_assets row through the same contract task-485 builds (role, picture key option / house type / form, rule corner, storeys, lot_size_band, position; style into the alt words, not a selector, RR-0877), and its bytes go into the store through the existing MediaStorage seam (storage.ts:50). It refuses, by name and before any write:
- a name that does not parse;
- an option, house type, form, storeys count or lot-size band not in the closed lists of report-images.json;
- a file over the upload limit.
A dry run lists what it would load. It loads the under-3 MB copies the operator exports (RR-1067 item 3); a copy above 2,000,000 bytes needs media_upload_max_bytes set to its bound, 3,000,000. Files named before the option part was added are renamed before loading. The store stays as it is (files copied in): whether a row holds only a reference to an outside location is not ruled (RR-1067 item 4 unanswered), so no reference column is built here.
The card for the batch import is the task-485 planner's placement (hand-back of 2026-12-10, ~/Buildo-scratch/lanes-20261209/plan485/PASS3-485-v11-handback.txt); the task-485 plan grounder confirms it.

Dated note 2026-12-10 (orchestrator; task-485 plan grounder, round 2, integration#7 and fold check point e; RR-1067 item 1): this card runs after task-485, because the batch import reads task-485 closed lists and its manifest; TASK-485 added to the dependencies, priority set high, label LANE-REPORT in place of dead. The card needs a Files line and a reviewed plan before any lane. Whether the TASK-125 dependency stays is not decided.

Dated note 2026-12-11 (orchestrator): the dependency on task-125 is removed; task-125 is DROPPED under RR-1088 (its work was done by task-502 and task-485). This card depends on task-485 only (BUILT). RR-1088, operator, verbatim: "1 - google drive you access them yesterday 2. yes made - the tuner laready created them - use the same artifact for this.": the concept pictures are on Google Drive; the side pictures are made by the picture tuner, the same artifact as the main pictures.

Dated note 2026-12-11 (orchestrator; RR-1088, RR-1091): the card is widened on the operator's word ("start the fix widened TASK 126") to hold the phone first-open picture fix, the batch import, the From the side pictures out of the tuner, and the storey check on upload; the Description is rewritten from the read-only drafter Sonnet-Draft-126's text (~/Buildo-scratch/lanes-20261211/cards/DRAFT-126-handback.txt), the earlier text kept at its foot; ten acceptance items are added after the eight it had. The plan is reviewed before any lane.

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#1/GAP.2
- ~/Buildo-scratch/mcfrontend/phase1/open-questions.md#L1150 sha256=932a3124c51d
- ~/Buildo-scratch/lanes-20261117/inc-plan/gaps/MBQ.md#L89 sha256=231be0ea41ef

## Documents
- backlog/docs/increments/doc-4 - Increment-1-requirements.md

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
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot — "We should not send a report without pricing - the report needs to be complete." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2533)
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
- RR-0794 the approved report design is draft v3
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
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

### backlog/docs/increments/doc-4 - Increment-1-requirements.md lines 1-113 of 121 (cut at 12 KB)
~~~
---
id: doc-4
title: Increment 1 requirements
type: specification
created_date: '2026-11-19T04:56:00Z'
updated_date: '2026-11-19T04:56:00Z'
---
# Increment 1 requirements

Source: elements-by-inc.json, built.json (as of origin 154e7b13f), matrix-verified.json, current.json of the snapshot docs/reports/plan-import/raw/2026-11-19.

## Built state
The report page parts are built once and shared by every scenario: the REPORT core, the web v21 page (ReportPage, Daylight keys), the mobile binding and host, the summary, the See-details sheets, the lot-view drawing component, the picture and image selection, the ad slot, What we checked, Add lot size, the admin preview and the Daylight tokens. The two detached cards o1 and o2 bind the size, storeys, footprint and homes fields; every cost, CoA, neighbour, setback, coverage, FSI, height and wall-height part renders ruled pending text because no field is declared or served. The customer producer returns null for every lot until MB-44, so everything renders on goldens and the admin preview only. Not built: the gallery, the side view, summary photos, the units switch, the heart, share, the extra lot rows.
counts: {"BUILT":29,"BUILT-NO-DATA":38,"NOT BUILT":11}

- F-REPORT-CORE REPORT core: buildTree/assertTree/viewOf, buildPage/assertPage/pageViewOf, declaration and layout table: ON ORIGIN (origin/wf1/mb-rulings)
- F-REPORT-WEB ReportPage (web v21 report page, Daylight keys) + ReportPageToggles client island: ON ORIGIN (origin/wf1/mb-rulings)
- F-REPORT-MOBILE Mobile REPORT binding + host: reportProps, ReportPageHost (bottom sheet), lot route mount: ON ORIGIN (origin/wf1/mb-rulings); the customer producer answers null for every lot (miss text) until MB-44
- F-REPORT-TREE ReportView (admin and pdf tree renderer: field list, Picture figure, ad Slot, What we checked): ON ORIGIN (origin/wf1/mb-rulings)
- F-SUMMARY Options-at-a-glance summary (FE-41): heading + one linked item per option (label, title, Max build, value, unit): ON ORIGIN (origin/wf1/mb-rulings)
- F-LOTVIEW Lot view panel "From above" (drawing part, server-built 0..1000 frame) + eligibility rule + one-lot reader: PARTLY: drawing component, rule and reader are ON ORIGIN; the reader is not wired into any response and the table parcel_lot_view is the pipeline task MB-109 (absent)
- F-DETAILS-SHEET See details as a sheet with its own address (FE-43): Detail dialog, PanelLink, Back; layout key details_view: ON ORIGIN (origin/wf1/mb-rulings)
- F-IMAGES Report image selection and the option picture (one image per option; no gallery): PARTLY: selection logic and figure are ON ORIGIN; "Not wired yet" (the server read of media sets is deferred, default images only); no image asset is drawn
- F-ADSLOT Ad slot (R-17 disclosure, R-34 outside the card): root slots[], ad section, per-scenario slot key: PARTLY: slot and flat-roof section built; no live offers served; no houseplex slot
- F-CHECKED What we checked (loading state): checked tree, paced lines, Skip, ready line: PARTLY: web and admin renderer built; the mobile binding maps lifecycle loading to its approved text only (no checked lines in ReportBinding)
- F-LOTSIZE Add lot size: box C1, after-entry line C2, sheet H0 (width + depth, ft/m), POST /api/parcels/lot-size, FORM descriptors: ON ORIGIN, entry switch OFF (queue Status BUILT: the 324 DB job and the push are the next steps)
- F-PREVIEW Admin report preview (/admin/report-preview) + internal preview producer (stored rows -> v21 page payload): ON ORIGIN (origin/wf1/mb-rulings) (admin only)
- F-DAYLIGHT Daylight B tokens: named report-* keys on web (globals.css) and mobile (tailwind.config.js) + contrast test: ON ORIGIN (origin/wf1/mb-rulings)
- F-LOOKUP Lookup route page hand-off: /api/parcels/lookup returns parcel payload + `page` view + meter; web report route: PARTLY: route, whitelist and meter ON ORIGIN; page = null for every customer lot; web report route answers not found while MAXBLD_WEB_LIVE is false

## Scenario
Detached house (Option 1 pitched roof, Option 2 flat roof)

## Elements
| id | element | where | status | deliverers | built |
|---|---|---|---|---|---|
| SUM | Summary item at the top, one per option: smaller photo + option name + Max build estimate | main | NOT-BUILT | MF-83 GAP.1 | BUILT-NO-DATA |
| PIC | Main picture (fixed image chosen by scenario and lot type) | main | NOT-BUILT (GAP.2 READY) | MF-38 GAP.1 GAP.2 | BUILT-NO-DATA |
| GAL | Concept photo gallery behind the main picture | main | NOT-BUILT (GAP.2 READY) | MF-83 MF-38 GAP.1 GAP.2 | NOT BUILT |
| VIEW-A | From above (drawn from the real lot) | main | NOT-BUILT, STORED-NOT-SERVED, CONTENT-STATIC | L.12 MB-109 X:MB109-rehearse MB-88 MF-83 | BUILT-NO-DATA |
| VIEW-S | From the side (fixed image per scenario, labels from data) | main | NOT-BUILT (GAP.2 READY) | MB-88 MF-83 GAP.1 GAP.2 | NOT BUILT |
| B0 | Option card frame (one per visible option, fixed order) | main | text |  | BUILT |
| B1 | Option label on the picture | main | NOT-BUILT | GAP.4 | BUILT-NO-DATA |
| B2 | Option title on the picture | main | NOT-BOUND | MB-94 GAP.4 | BUILT-NO-DATA |
| B3 | "Most space" tag (every option; a tie goes to the lowest option number) | main | NOT-BUILT | 1.3 GAP.11 | BUILT-NO-DATA |
| B4 | Picture and its caption | main | not traced | MF-38 GAP.1 | BUILT-NO-DATA |
| B5 | BY-LAW SPECIFICATIONS label | main | text |  | BUILT |
| B6 | Max build size tile | main | STORED-NOT-SERVED, NOT-BUILT | 1.3 MB-44 MB-38 L.5b GAP.4 | BUILT |
| B7 | Cost to build tile | main | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 MB-38 | BUILT-NO-DATA |
| B9 | Max build size details panel (opens from B6 "See details") | details | NOT-BUILT, STORED-NOT-SERVED, NOT-BOUND | 1.3 MB-44 6c.8a GAP.4 | BUILT |
| B9.1 | Max build size | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B9.2 | Storeys | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B9.3 | Height | details | NOT-BOUND | 1.3 MB-44 | BUILT-NO-DATA |
| B9.11 | Footprint (detached) | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B9.12 | Lot coverage (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.13 | Floor space index (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.14 | Front setback (detached) | details | NOT-BOUND | 1.3 MB-44 | BUILT-NO-DATA |
| B9.15 | Rear setback (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.16 | Side setbacks (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.17 | Building depth (detached) | details | NOT-BOUND | 1.3 MB-44 | BUILT-NO-DATA |
| B9.18 | Main wall height (detached) | details | NOT-BOUND | 1.3 MB-44 MB-88 | BUILT-NO-DATA |
| B9.19 | Homes (detached) | details | STORED-NOT-SERVED | 1.3 MB-44 | BUILT |
| B10 | Cost to build details panel (opens from B7 "See details") | details | NOT-BUILT | 1.3 MB-44 MB-86 GAP.4 | BUILT-NO-DATA |
| B10.1 | Cost to build | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.2 | Cost per sq ft | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.3 | Area priced | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.4 | Area based on | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.5 | Confidence | details | NOT-BUILT | 1.3 MB-44 MB-86 MB-94 | BUILT-NO-DATA |
| B10.6 | Not included | details | text |  | BUILT-NO-DATA |
| B11 | BY-LAW VARIANCES label | main | text |  | BUILT |
| B12 | "Can you build bigger?" question | main | NOT-BUILT | 1.3 MB-44 MB-38 CO.S123 CO.2 CO.3 CO.6 MB-94 | BUILT-NO-DATA |
| B13 | How? panel | details | text |  | BUILT-NO-DATA |
| B14 | "Did the neighbours build bigger?" question | main | NOT-BUILT | 1.3 7.2a MF-71 GAP.7 | BUILT-NO-DATA |
| B15 | MOST RECENT row and the project mini cards | main | NOT-BOUND | 1.3 GAP.7 | BUILT-NO-DATA |
| B16 | Option 2 neighbours pointer | main | text |  | BUILT-NO-DATA |
| R+18 | From above fallback line when the lot cannot be drawn (irregular shape, unclear edges, setbacks not evaluated) | main | ruled after the brief | MF-83 | BUILT |
| A0 | Page frame (page, every scenario) | main | text |  | BUILT |
| A1 | Page title (page, every scenario) | main | text |  | BUILT |
| A2 | Address (page, every scenario) | main | NOT-BOUND | 1.3 | BUILT-NO-DATA |
| C1 | Lot-size box (after the first visible option) (page, every scenario) | main | not traced | MF-19 | BUILT |
| C2 | After-entry line (replaces C1 once a lot size is entered) (page, every scenario) | main | USER-INPUT | 6c.7 6c.6 | BUILT |
| D1 | Ad after the flat-roof card (page, every scenario) | main | not traced | MF-61 MF-20 | BUILT-NO-DATA |
| D2 | Ad after the houseplex card (page, every scenario) | main | not traced | MF-61 | NOT BUILT |
| E1 | Coming soon (page, every scenario) | main | text |  | BUILT-NO-DATA |
| F1 | About this lot (heading) (page, every scenario) | main | text |  | BUILT |
| F2 | Lot size (page, every scenario) | main | AVAILABLE | 1.3 1.1 | BUILT |
| F3 | Frontage × depth (page, every scenario) | main | NOT-BOUND | GAP.5 | BUILT-NO-DATA |
| F4 | Zone (page, every scenario) | main | NOT-BOUND | GAP.5 | BUILT-NO-DATA |
| F5 | Heritage (page, every scenario) | main | STORED-NOT-SERVED | GAP.5 | BUILT |
| F6 | Ravine protection area (page, every scenario) | main | STORED-NOT-SERVED | GAP.5 | BUILT |
| F7 | Corner lot (page, every scenario) | main | STORED-NOT-SERVED | GAP.5 | BUILT |
| F8 | Backs onto a laneway (page, every scenario) | main | NOT-BOUND | GAP.5 | BUILT-NO-DATA |
| G1 | Not-legal-advice line (page, every scenario) | main | text |  | BUILT |
| G2 | Footer: sources and data date (page, every scenario) | main | NOT-BUILT | GAP.4 | BUILT-NO-DATA |
| G3 | Footer: by-laws change line (page, every scenario) | main | text |  | BUILT |
| G4 | Footer: copyright (page, every scenario) | main | text |  | BUILT-NO-DATA |
| H0 | Add lot size sheet (page, every scenario) | main | AVAILABLE, NOT-BUILT | 1.3 6c.7 6c.6 1.1 | BUILT |
| R+3 | Units switch (sq ft / m2 and ft / m), default imperial (page, every scenario) | main | ruled after the brief | MF-83 | NOT BUILT |
| R+4 | See details opens as its own sheet with its own address; Back closes (page, every scenario) | details | ruled after the brief | MF-83 | BUILT |
| R+5 | Processing screen before the report (thinking page) (page, every scenario) | main | ruled after the brief | MF-62 1.3 | BUILT |
| R+6 | Page states: loading, error, not found, rate limited, miss (page, every scenario) | main | ruled after the brief | MF-12 MF-14 MF-74 | BUILT |
| R+7 | Status word for a number with no row: "Not yet evaluated" (page, every scenario) | main | ruled after the brief | CO.3 | BUILT |
| R+8 | Lot rows under About this lot: through lot, irregular, sixplex area, holding zone, exception, zoning ambiguous (page, every scenario) | main | ruled after the brief | GAP.5 | NOT BUILT |
| R+9 | Lot rows: abuts a major street; neighbourhood details (page, every scenario) | main | ruled after the brief | GAP.5 | NOT BUILT |
| R+11 | Heart on the option picture (favourite option) (page, every scenario) | main | ruled after the brief | MF-55 LS.4 | NOT BUILT |
| R+12 | Share link button (page, every scenario) | main | ruled after the brief | MF-56 | NOT BUILT |
| R+13 | FSI cap line in See details (options with headline below the by-law shape) (page, every scenario) | details | ruled after the brief | MB-88 MF-83 | NOT BUILT |
| R+14 | See details opens with the settings note (page, every scenario) | details | ruled after the brief | MF-85 | BUILT |
| R+15 | Heritage, ravine, corner and confidence parts and the not-evaluated reason in See details (page, every scenario) | details | ruled after the brief | MF-85 | BUILT |
| R+16 | Gallery model slide carries no dimension labels (page, every scenario) | main | ruled after the brief |  | NOT BUILT |
| R+17 | App chrome: bottom tab bar (Lookup, Tracked Lots, Account) and Save / Track this lot (page, every scenario) | main | ruled after the brief | LS.3 LS.4 MF-49 | BUILT-NO-DATA |
| B9.20 | Storeys below the main walls | details | NOT-BUILT | 1.3 MB-44 |  |
| B9.21 | Buildable width | details | NOT-BUILT | 1.3 MB-44 |  |
~~~
(read the rest at backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- RR-0477 phone test now; batching rule adopted (names RR-0477) — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot (names RR-0485) — "We should not send a report without pricing - the report needs to be complete." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2533)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)

## Prior reviews and lane reports
### task-126 (this task)
- docs/reports/lanes/2026-12-11/mcreport525/REPORT.md (lane report naming task-126)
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

## Dependencies
- task-485 McReport card 2: the main pictures from the picture tuner, drawn as the most recent mock draws them, and the place to load all three kinds of picture · status: BUILT
  final summary: task-485 (McReport card 2, MF-130), lane mcreport485. C0 a92783f26 (prereg-MF-130-1, round 272, and the MF-130 panel record). C2 165754ba6, 81c1b848f, e3aadd231, 29b5ba5cb: the place to load main pictures, 3D concepts and blueprints, keyed by picture place, with the frame filter. C4: f7d97c348 the customer picture read, its signer and the lookup wiring; 2e0dc9798 and 0d2eb3b4a the phone pictures with the Expo image component, the number badge and the tiles; 9654d94ba departure ruling 6; 8d51dcfc6 departure rulings 1 and 2; 0794f0c91 and 2bb73e205 the web drawing as candidate 5 draws it; 72a826a28 the page table and the three spec notes; 2ba265a60 the render tool scripts/surfaces/report-pictures.ts. 2993d6f86 the live-database picture store evidence. Round 1 fix 574db3e8f (out-code-review-p5#1); STATION PASS on 574db3e8f, the last work commit (STATION.pass). Status BUILT: AC 1, 3, 9 and 10 are met; AC 2, 4, 5, 6, 7, 8 and 11 stay open (the session 9 note names each reason). NOT VERIFIED: the storage bucket check (media-assets.db arm d) and the signer against real Storage; expo-image on a device; the web drawing and the landing sample in a real browser; the four interior option sets of 2026-12-06, which the tool cannot render until the operator re-saves them.

Review round 1: 1 fixed, 0 task, 0 ruling, 0 wontfix, 25 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261210/mcreport485/GROUNDER-round1-as-committed-574db3e8f.md (round 1 as ruled, Sonnet-Out-G485, outputs at f95381ba5, fix 574db3e8f); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261210/mcreport485/TRIAGE-round1-as-committed-574db3e8f.md

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 25 pile; grounder docs/reports/lanes/2026-12-10/mcreport485/GROUNDER.md; triage docs/reports/lanes/2026-12-10/mcreport485/TRIAGE.md
