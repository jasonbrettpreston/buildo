# Review context for task-586 (no plan id) written 2026-12-24 by backlog-brief.mjs (round 1)

## Task
task-586 Side-lane server card: both roof forms of an option sent to the phone, additive and server only (ROOF.FORMS; MF-171; RR-1393, RR-1350; split from the limit work, RR-1394)
status: LATER · milestone: m-3 · assignee: none · labels: LANE-RECORDS, McBylaws

## Description
Why: the phone is sent one roof form per option although the stored rows hold both forms on most lots (o3 on 1,700 lots, o4 on 1,899, Seat-Reality-J2 on task-578), so the roof toggle the mock draws cannot go live (RR-1350).

What: one optional page key roof_forms by option id, for every option whose page-table section has two roof forms; per form: stored (true when that form's fitted rows are computed), the option section built for that form with its own title and size, the scene for that form, and its main picture or null; and which form is shown. Derived from the stored rows by the projection; no new SQL; no page-table, presentation, declaration or contract-whitelist change; no phone file; no catalogue change, so no stored-record stamp moves and no recompute is needed. The current phone draws exactly what it draws today.

Ruling: RR-1393, operator, verbatim: "maybe just 10K for both and the upper limit - can we combine this will another similar task - like this - let's resolve these with one card or task for the side lane if possible" and "Let's create the task if the grounder agrees." RR-1350 (the roof chips change the picture and the page).

Dated note 2026-12-24 (RR-1394, orchestrator decision under RR-1238 and RR-1292, reversible): SPLIT BEFORE THE PLAN. The planner measured the three-part card at about 420,000 to 460,000 bytes against the 350,000 stop and found the limit part regenerates report goldens that task-578 holds. This card keeps Part A. The build size limit, the cost-rate refresh and the recompute are task-587 (MB-124), launched after task-578 folds.

Not in scope: any phone file (the phone read of roof_forms and the pressable roof chip are an owed row on task-575); the page table, presentation, declaration, page text and report goldens (task-578 holds them); per-form unit area and per-form by-law list (need a record-shape change; named for a later card); concept and side pictures per form; the build size limit (task-587).

Size at registration (RR-1238, planner's measure): about 60,000 to 80,000 bytes; stop 120,000. The lane reports size at each commit.

Shares no file with task-578 (planner and Scope-Grounder-E3; the plan repeats the check with plan-readers, generated files included).

Operator-only: nothing; the push is his as always.

Ids: MF-171 and round-315 (claimed). Queue: the McFrontend queue; the row is written at launch. Scope reports: ~/Buildo-scratch/mcbylaws/roof-q8/SCOPE-GROUNDER-E3.txt; planner ~/Buildo-scratch/mcbylaws/card586/PLANNER-REPORT-1.txt.

Files: src/lib/report-projection/project.ts, src/lib/report-projection/pictures.ts, src/lib/surfaces/report/core.ts, src/lib/parcels/lookup-flow.ts, src/app/api/parcels/lookup/types.ts, src/tests/report-roof-forms.logic.test.ts, docs/reports/panels/MF-171.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-171-1.json, docs/reports/red-evidence/MF-171/, docs/reports/reviews/task-586/, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/

## Acceptance criteria
- #1 Tests first, proven red then green: report-roof-forms (two forms per roof option; stored flags; a form's section carries that form's title and size; flat-stored, pitched-stored, both and none lots; an unrelated option untouched; not-entitled and read-error responses carry no key).
- #2 The page response carries roof_forms for every option with two roof forms, validated by a closed server schema; with the key removed the response is byte-identical to today's; no file on task-578's Files line is changed, generated files included; the 40 report-page goldens and 32 surface goldens do not move.
- #3 The owed row on task-575 (the phone reads roof_forms; the roof chip is pressable when that form is stored; pressing swaps section, scene and picture) is confirmed present at close.
- #4 The checklist stages A to F are in the plan (RR-1242); the lane reports size at each commit against the stop.

## Implementation Plan
Ticket: task-586, ROOF.FORMS, side-lane server card, MF-171 (McFrontend queue). Head 427e36566. Split from the limit work by RR-1394 (MORNING-DECISIONS.md:7569).

Rule:
- Spec 126 maxbld surface standard: the server page view is additive.
- fe.41: no value sends no part.
- fe.69: scene facts are checked and dropped whole (core.ts:597-606).
- The phone page schema is plain, so a server-added key is stripped (mobile/src/lib/schemas.ts:469-488). The current phone draws exactly what it draws today, with no phone file changed.

Ruling: RR-1393 "maybe just 10K for both and the upper limit - can we combine this will another similar task - like this - let's resolve these with one card or task for the side lane if possible"
Ruling: RR-1350 "Depending on the option selected the siwpe up page changes as per the mock"
(Copy both with node scripts/analysis/rule-lists.mjs quote. RR-1393 is at MORNING-DECISIONS.md:7565 and RR-1350 at :7351.)

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
(Recomputed at 427e36566 with knownTraps(); 15 items, 7 cases.)
1: not applicable, no count moves in more than one commit; C1 changes no catalogue, switchboard, row-count or whitelist pin, and C0 only adds a new test file
2: applies, Generators section: no generated output moves. The capture checks (report-page-capture.ts --check, report-capture.ts --check) are run at C0 and C1 to prove it, and their result is in the red evidence.
3: applies, Commits section: no M-, LC-, R-, INV- or FE token in a message; rules are named in words.
4: applies, every cite here was read at 427e36566. The lane re-reads them at launch; no running lane changes these five files (task-578's line holds none of them).
5: applies, roof_forms is a lookup response key attached in lookup-flow after mobilePageView, never a page-table key. Fixtures, page goldens and the landing fill do not move (RF-7 and the capture checks).
6: not applicable, no new file is created under a chk3 component glob; the only new source-side file is one test under src/tests
7: applies, Readers block: every test that reads a touched file was listed by plan-readers. The design constraints (Design section, item 6) keep each green, and the wide related run at C0 proves it. Any red one goes to a grounder before C1.
8: applies, Design section: stored reads the stored row of the form's footprint part (project.ts boundFieldOf, :367). It holds a value only when the option is shown and that row is computed.
9: not applicable, no golden is captured or carried over by this card; the capture scripts are run in check mode only and write nothing
10: applies, the Files line is written once, in the card Description, by the plan-prep save.
11: not applicable, no loop round is written: the loop gate reads layer23 paths only and the prereg commit is the R-LE(a) sole-prereg form
12: not applicable, no UI is drawn: the server only adds an optional key the phone strips, and the drawing is owed on task-575
13: not applicable, no new no-value or placeholder copy: a form that is not stored sends null members and the page text is unchanged
14: applies, Scope-Grounder-E3 items are in this plan or in Not built (per-form unit area, per-form by-law list, concept and side pictures per form, the phone read).
15: applies, checklist A to F below with result lines. No mock is adopted and no phone file changes, so the mock, seat-question and M1 to M7 items are answered not applicable there.

null: applies, Design 2: a form that is not stored gets section, scene and picture null (RF-4); a hidden or unshown option gets no member (RF-5).
link expired: applies, Design 3: a per-form picture is signed in the same read, sign batch and deadline as images (pictures.ts:392); a lapsed cached link is re-signed on the next lookup, as images are today.
request fails: applies, Design 4: if a per-form page build throws, the error is logged with logError and that option's member is dropped whole; a failed picture read gives picture null; the page still serves.
row absent: applies, Design 2: no stored footprint row for a form means stored false (RF-2); no rows at all means the option is not shown and gets no member (RF-5).
user not entitled: applies, the route refuses with 403 and no payload before any body is sent (route.ts:135); RF-6 asserts the body has no roof_forms.
Reduce Motion: not applicable, this card draws and animates nothing; the phone's toggle drawing is owed on task-575
read error: applies, a stored-read error throws to the route's catch (500) before the attach point (lookup-flow.ts:162); RF-6 asserts no roof_forms in that body.

Database: adds no table, no migration and no SQL; roof_forms is derived at read time from the stored rows the projection already reads

Ids claimed: MF-171
(The ledger owner is task-586 ROOF.FORMS. round-315 is still to be claimed for the prereg; see the Files line section.)

Size (review diff bytes, estimated from the counts precedent 1c74c33f9, which measured 13,588 for four source files and 14,369 for its test):
- project.ts about 14,000; pictures.ts about 5,000; core.ts about 4,000; lookup-flow.ts about 4,000; types.ts about 1,500.
- report-roof-forms.logic.test.ts about 30,000.
- prereg about 7,300 (prereg-MF-161-1 is 7,314) and panel about 2,600 (MF-161 is 2,582).
- Red evidence about 5,000. Reviews are size-exempt.
- Total about 73,000 against the 120,000 stop. The lane reports measured size after C0 and after C1.

#### Red tests (C0; src/tests/report-roof-forms.logic.test.ts)

Inputs are built with the row builders of report-roof-pair.logic.test.ts (permitted, headline, A0175_PITCHED). The lookup is driven with the mocks of parcels-lookup-page.logic.test.ts. The route is driven in the parcel-routes.security.test.ts form.

- **RF-1:** o3 and o4 each get roof_forms with flat and pitched, and shown equal to roofArmOf's fit for that option (project.ts:220-233, :712-715). The other form's picture comes from the same single read: one select, one sign call. Red: roof_forms and the facts forms member do not exist.
- **RF-2:** stored is true exactly when the row bound by <o>.row.footprint (flat) or <o>.row.footprint_pitched (pitched) is computed. Four lots: flat only, pitched only, both, none. Red: no forms.
- **RF-3:** each stored form's section carries that form's title part (title_flat or title_pitched) and its size text. The size comes from gfa_flat_m2 or gfa_pitched_m2, formatted by the same binding rule as <o>.size.value (area_sqft), and likewise for size.unit, size.m2, size.badge and row.max. Red: no forms.
- **RF-4:** a form that is not stored has section, scene and picture null. Red: no forms.
- **RF-5:** o1, o2, o5 to o7 and o9 to o13 get no member, and neither does o8. o8 has roof_forms 2 in the page table (report-page.json section o8) but no scenario, no roof_flat_o8 flag and is not ready, so it is hidden (project.ts:701-709). Their sections are deep-equal to today's. Red: the same test first requires the o3 member to be present.
- **RF-6:** the not-entitled 403 body, the read-error 500 body and a held lot (page null, lookup-flow.ts:158) carry no roof_forms. This is a guard and is green on today's tree. Its lock is proven the other way in the red evidence: a scratch edit attaches roof_forms unconditionally, RF-6 turns red, and the edit is reverted.
- **RF-7:** additive. A lookup whose facts carry forms gives a page with roof_forms. With roof_forms deleted, its JSON is byte-identical to the page from the same inputs without the forms member. Red: roof_forms is absent.
  - The 40 report-page goldens can be read by the test without changing them. They are plain JSON read with fs.readFileSync, holding response_fixture, rendered_tree and fingerprint, and are written only when report-page-capture.ts runs. But they hold synthetic responses, not stored rows, and roof_forms never enters a response, so they cannot show the additive property.
  - AC #2 is therefore proven by RF-7 plus both capture --check runs and git diff --exit-code on src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/ and web_landing.sample.json at C0 and C1.
- **RF-8:** validRoofForms (core.ts) drops an entry with an unknown key, a shown outside {flat, pitched, none}, a non-boolean stored or a bad scene. The strict zod in types.ts accepts a valid roof_forms and refuses an extra key inside it. Red: validRoofForms is not exported, and today's strict page schema refuses the roof_forms key.
- **RF-9:** each form's scene uses that arm's storeys: the <o>.side.storeys field for flat and <o>.side.storeys_pitched for pitched, as storeysOfArm does (project.ts:919-924). The scene's roof is the form's roof (project.ts:208-209). The existing facts members (corner, lane, entered, storeys, frontage_m, lot_size_m2, roof) are deep-equal to today's. Red: no forms.

#### Commits

- C0 (records): prereg-MF-171-1.json alone with the card file, docs/reports/panels/MF-171.json and docs/reports/reviews/task-586/ context (the 37cacb439 form). This is the R-LE(a) sole-prereg commit.
- C0b: the red test and red evidence (docs/reports/red-evidence/MF-171/c0-red.txt, the capture --check outputs, the RF-6 mutation proof).
- C1 (build): the five source files, then green evidence. Message trailers: Task: task-586 and McFrontend-Task: MF-171.
- Close: lane records, output review, fold. At close, confirm that task-575's owed row (AC #3) is present; if it is missing, write it through the backlog CLI with AC #3's text.

#### Design (cites at 427e36566)

1. **src/lib/report-projection/project.ts**
   - Extract the catalogue text and number branches of the binding loop (:782-802) into one pure helper, catalogueText(binding, row). The loop calls it; its output is unchanged, guarded by the existing read tests.
   - In projectStoredPage (:654), for each id in ROOF_OPTIONS (:201) that is in shownPermitted (:668), where the page section has roof_forms 2, build forms as follows.
   - shown is roofArms[id].fit (:712-715).
   - Per form (flat, pitched), each form produces:
     - stored: true when the row of boundFieldOf(id, 'row.footprint') or boundFieldOf(id, 'row.footprint_pitched') (:367) is computed. This follows the boundFieldOf precedent at :688 and :833.
     - roof: FLAT_ROOF_FORM or PITCHED_ROOF_FORM (:208-209).
     - storeys: storeysOf of the arm's side.storeys key (:911-916).
     - values: every binding of section id whose field equals sizeFieldOf(id) (:362), recomputed by catalogueText with the form's size row. That row is the size.value field of the page section whose scenario names that roof form: o2's flat_or_shallow_roof gives gfa_flat_m2, o1's pitched gives gfa_pitched_m2. These rows are stored for every record type (report-record.ts:102-103 keeps RECORD_FIELDS for each RECORD_TYPE).
     - flags: the six roof_ and title_ flags of id with only that form's pair true (the roofFlags form, :238-247).
     - A form that is not stored has empty values and flags and null storeys.
   - Ids come only from ROOF_OPTIONS and the page table, never written as o3 or o4 (option-literal-scan.logic.test.ts:57 baseline).
   - The forms member is attached to picture_facts (:928) only for those options. The response is untouched.
   - Size is consistent: footprint_fit_pitched_m2 refuses unless gfa_pitched_m2 equals pitched A (catalogue footprint_fit_pitched_m2 formula), so a stored pitched form's size matches its fitted rows.
2. **src/lib/report-projection/pictures.ts**
   - PictureFacts (:28) gains an optional forms member: { shown, flat, pitched } of FormFacts { stored, roof, storeys, values, flags }.
   - readOptionPictureSet (:392) adds, for each option with forms, the main key mainKeyOf(option, {...facts, roof: form.roof}) of each stored form that is not shown. It goes into the same select, sign batch and deadline.
   - It returns an optional forms map of option to form to ViewImage only when one exists, so NO_PICTURES and every existing whole-object assert keep their shape.
   - The signer is still imported only here (supabase-report-media-signer.security.test.ts:36).
3. **src/lib/surfaces/report/core.ts**
   - Types RoofFormView { stored, section: PageSection | null, scene: SceneView | null, picture: ViewImage | null } and RoofFormsView { shown, flat, pitched }.
   - PageView (:434) gains roof_forms?.
   - validRoofForms in the validScenes form (:602-606): closed keys; shown in the closed set; stored boolean; section null or a closed section object; scene validScene or null; picture closed ViewImage leaves or null. An invalid entry is dropped whole; none left is null.
   - No arithmetic (report-no-maths.logic.test.ts) and no new non-null assertion (non-null-assertion-comment.logic.test.ts:93 pins core.ts at 1).
4. **src/lib/parcels/lookup-flow.ts**
   - After the page and scenes (:181-185), when page and pictureFacts exist, for each form that some option has stored and not shown, build one request-scoped copy of the page response. The copy merges every option's values and flags for that form and carries the same concepts and sides as :181. Run mobilePageView(copy) once and take those options' sections.
   - The shown form's section is the page's own section, so it is not rebuilt.
   - The scene is validScenes(sceneFactsOf({[id]: {...facts, storeys, roof}})) (pictures.ts:142). The picture is set.forms, or set.images for the shown form, or null.
   - The result goes through validRoofForms and is set as page.roof_forms when non-null.
   - A throw in a copy build is caught: logError('[lookup-flow]', err, { parcel }) and the option's member is dropped.
   - The fast read sends roof_forms with null pictures (the scenes precedent at :182).
   - pictureFacts is passed to readOptionPictureSet unchanged, so parcels-lookup-page.logic.test.ts:248-249 (one call, facts equal) stays green.
5. **src/app/api/parcels/lookup/types.ts**
   - Next to scenes (:226), add roof_forms: z.record(z.string(), z.object({ shown: z.enum([...]), flat: Form, pitched: Form }).strict()).optional().
   - Form is z.object({ stored: z.boolean(), section: PageSectionSchema.nullable() (:181), scene: the scene object (lifted from :226 into one const, same text), picture: PageImageSchema.nullable() (:189) }).strict().
   - The contract field_whitelist is not edited. It is not a superset rule: counts and house are absent from it today, and fix-tune.logic.test.ts:86-90 stays at 120.
6. **Constraints that keep listed readers unchanged:**
   - no option literal;
   - no new signer importer;
   - no new importer of read-stored (customer-report-read.logic.test.ts:807);
   - no maths in core.ts;
   - forms is optional and absent unless the facts carry it;
   - every existing return shape is unchanged when it is absent.

#### Cost of the per-form build

Measured read-only with tsx on the v21 mobile golden fixture: buildPage plus pageViewOf takes 2.23 ms. The view is 118,131 bytes, with sections o3 at 17,858 bytes and o4 at 17,450.

There is no simpler derivation inside buildPage:
- The response values already hold both arms' part values, since the loop at :793-802 reads every computed binding of a shown option whatever the arm.
- But the rendered section drops parts whose when flag is false, and the phone draws from rendered sections and cannot rebuild them.

The cheapest correct form:
- One extra build per form that is not shown, serving both roof options at once, so at most 2 builds (about 4.5 ms per request), not 4.
- The shown form reuses the page's section.

Payload, sending a section for both forms as the card says: up to 4 × about 18 KB, about 71 KB on a 118 KB view, before compression.

#### Checklist A to F (mcadopt-standard §4)

A. Registration
- A1: about 73,000 against the stop of 120,000. Result: under the stop.
- A2: plan-readers run on this line at 427e36566: 23 importers, 58 tests, 312 goldens, 13 pins and 3 generated outputs unexplained before the block below. Result: done.
- A3: MF-171 read free and owned by task-586. Result: done; round-315 is still to be claimed.
- A4: no operator-only choice; the open choices below are settled by rule. Result: done.
- A5: §7.6 sha recomputed at 427e36566. Result: re-print at launch.

B. Plan
- B1: each reader traced (block below). Result: done, except the two generated folders the tool cannot take; see the Files line section.
- B2: no generator is run in write mode; the two capture checks are run. Result: done.
- B3: plain paths; no generated output; no new spec path; not the queue file. Result: done.
- B4: the MF-171 prereg, panel and red evidence in C0; the id left out of messages. Result: planned.
- B5: size by file above. Result: done.
- B6: no database step. Result: not applicable, no migration.
- B7: traps and failure block in the tool's form. Result: done.
- B8: no queue or card file cited as evidence. Result: done.
- B9: the prereg rules are fe.41 and fe.69, read RULED in Spec 135 at the launch head. Result: lane checks at C0.
- B10: no migration, so no step-report refresh. Result: not applicable.

C. Review
- C1 to C6: lens prompt measured; plan-readers done here; plan-prep dry run; integration seat asked for every reader below; one fold; post re-run after any edit. Result: pending.

D. Launch
- D1 to D5: McFrontend queue row before the re-issue; name scan; launch dry run. Result: pending.

E. Lane
- E1: copy the checklist to NEXT.md; wide related run at the first edit. Result: lane.
- E2: an off-list path or a red listed test goes to a grounder. Result: lane.
- E3 to E6: station, output review, fold, push line. Result: lane.

F. Close
- F1: counts from files; unverified items marked. Mock, seat questions and M1 to M7: not applicable, because no mock is adopted and no phone file changes.

#### Open choices (rule; undo)

1. stored reads the form's footprint row.
   - Rule: the boundFieldOf precedent (project.ts:688, :833) and the card's "that form's fitted rows".
   - Undo: require every row under the form's flag.
2. The form's size row is the size.value field of the page section whose scenario names that roof form.
   - Rule: page table data, no literal.
   - Undo: name the field in the headline pairing on a later card.
3. Both forms carry a section, the shown one as the page's own section.
   - Rule: the card's text, "per form ... the option section built for that form".
   - Undo: send the shown form's section as null by ruling.
4. most_space stays on the shown form.
   - Rule: the card asks only for a per-form section and size.
   - Undo: per-form most space on a later card.
5. o8 gets no member. Rule: fe.41 and the ready rule (project.ts:701-709).
6. The fast read sends roof_forms with null pictures. Rule: the scenes precedent (lookup-flow.ts:182-185).

#### Not built (owner)

- The phone read of roof_forms and the pressable roof chip: task-575.
- The build size limit, cost refresh and recompute: task-587.
- Per-form unit area and per-form by-law list: a later card (they need a record-shape change).
- Concept and side pictures per form: a later card.

#### Listed for the tool, must not change (RR-1395)

The Files line holds src/tests/fixtures/report-page/ and src/tests/fixtures/surfaces/report/ only because the readers check takes a generated folder nowhere else. This card changes no byte in either folder or in web_landing.sample.json. At C0b, C1 and close the lane runs both capture checks (report-page-capture.ts --check, report-capture.ts --check) and git diff --exit-code on the three paths against the launch head, and pastes the result in the red evidence. A changed byte there stops the lane and goes to a grounder; it is never committed. The folders are also on task-578, which does change them; this card leaves them alone, so the two lanes do not meet there.

#### Readers block (not changed)

- scripts/surfaces/report-capture.ts: not changed, it writes the surface goldens from buildPage, whose output this card leaves the same; run in check mode only
- scripts/surfaces/report-page-capture.ts: not changed, it writes the page goldens and landing fill from projectStoredPage responses, which do not change; run in check mode only
- src/app/(maxbld)/parcel-tool/[parcelId]/page.tsx: not changed, the web page renders the page view and never reads the optional roof_forms key
- src/app/admin/placements-preview/page.tsx: not changed, the ad placement preview reads no page key or fact this card adds
- src/app/admin/report-preview/page.tsx: not changed, the admin preview renders stored pages and ignores the optional forms facts
- src/app/api/parcels/lookup/route.ts: not changed, it calls the flow and the strict schema; both additions are optional, and refusals send no body
- src/components/report/ReportPage.tsx: not changed, the web report draws the sections it draws today and never reads roof_forms
- src/components/report/ReportView.tsx: not changed, it renders page view sections and ignores the new optional key
- src/components/surfaces/web/LandingSampleAnimation.tsx: not changed, it reads the landing sample fill, which this card does not regenerate
- src/components/surfaces/web/sampleScene.ts: not changed, it reads landing scene facts, and the scene members are unchanged
- src/components/surfaces/web/StaticBinding.tsx: not changed, it binds surface values by key and no surface key is added or removed
- src/lib/admin/report-preview-live/stored-page.ts: not changed, it uses projectStoredPage's response, which is unchanged; the forms facts sit beside it
- src/lib/parcels/consumer-lookup.ts: not changed, it reads the lookup response types, whose new member is optional
- src/lib/parcels/lot-form.ts: not changed, the lot form read shares the types file but reads no page member this card adds
- src/lib/parcels/report-compute.ts: not changed, it passes picture_facts through as a value, so the optional forms member rides with no edit
- src/lib/parcels/report-page.ts: not changed, mobilePageView is called as today; the extra calls are made by the flow and it is not edited
- src/lib/parcels/report-record.ts: not changed, it stores RECORD_FIELDS only; picture facts and roof_forms are never stored and no stamp moves
- src/lib/parcels/tracked.ts: not changed, tracked lots read stored pages and pictures; forms are ignored outside the lookup flow
- src/lib/parcels/what-we-checked.ts: not changed, it reads lot facts and the checked list; no per-form by-law list is built
- src/lib/placements/preview.ts: not changed, the ad slot preview reads no page member or fact this card adds
- src/lib/report-projection/read-stored.ts: not changed, it calls projectStoredPage and returns its picture_facts value unchanged in shape
- src/lib/surfaces/maxbld-landing.ts: not changed, it reads the landing sample, which this card does not regenerate or edit
- src/lib/surfaces/report/data.ts: not changed, it assembles reportCtx from the tables; no table and no new member of reportCtx is added
- scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json: not changed, the capture check shows no byte moves because the page build output is unchanged
- src/tests/: not changed, these tests and pins read a touched file but assert no member this card adds; the additions are optional and absent unless forms facts exist
- tests/e2e/: not changed, the two end-to-end specs drive the lookup and assert no member this card adds
- src/tests/fixtures/: not changed, these fixtures feed responses and surfaces whose build output this card leaves the same
- scripts/analysis/report-compare.mjs: not changed, it reads the page golden folder for its comparison lots, and this card changes no file in that folder
- scripts/surfaces/house-details-golden-capture.ts: not changed, it writes the house details goldens beside the page goldens and is not run by this card
- src/app/admin/report-preview/goldens.ts: not changed, it lists the page golden files by name and this card adds, removes or renames none
- mobile/__tests__/: not changed, the phone tests and pins read the page golden files, which this card leaves byte for byte the same (both capture checks green)

**Tests E3 listed:**
- src/tests/customer-report-read.logic.test.ts: unchanged. It asserts single members (:983) and an importer list (:807) that this card does not grow.
- src/tests/parcels-lookup-page.logic.test.ts: unchanged. Its FACTS fixture has no forms, so there is no roof_forms key and the call-count asserts (:248-249) hold.
- report-pictures.logic.test.ts and report-pictures.property.test.ts: unchanged. Existing facts and set shapes keep their members, and forms is absent from returns unless present in the input.
- src/tests/factories.ts: unchanged. A new optional member breaks no builder.
- src/tests/report-lotset-mirror.logic.test.ts: unchanged. It asserts corner, storeys and scenes members only (:43, :50).

All five are covered by the src/tests/ folder line and proven by the wide related run at C0.

## Implementation Notes
(none)

## References
- (none)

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
- RR-0477 phone test now; batching rule adopted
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
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock
- RR-1096 Migration 342: the measured rolled-back write is enough for the storage-sizing line
- RR-0167 Answer ONE-13
- RR-1135 task-550 lands as built; acceptance item 3 (the bottom checklist fully visible) closes as not met; a fit card follows if the phone look shows it still cut off
- RR-1340 the pitched-roof peak where the by-law limits overall height but not wall height is the overall height limit less any dropped storey, reading b
- RR-1377 MB-54, MB-55 and MB-56 are dropped; one records card trues up stale queue rows; increments 7 and 8 run after the adoption cards; the stage after McAdopt is labelled McAdopt-SwitchOn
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

### Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-4 - Increment-1-requirements.md)

### McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md (not readable: ENOENT; read it at McStorage policy for this increment: backlog/docs/doc-16 - McStorage-policy-v2.md)

## Decisions naming this task
- (none)

## Prior reviews and lane reports
### task-586 (this task)
- docs/reports/reviews/task-586/READERS-PLAN.md

## Dependencies
- (none)
