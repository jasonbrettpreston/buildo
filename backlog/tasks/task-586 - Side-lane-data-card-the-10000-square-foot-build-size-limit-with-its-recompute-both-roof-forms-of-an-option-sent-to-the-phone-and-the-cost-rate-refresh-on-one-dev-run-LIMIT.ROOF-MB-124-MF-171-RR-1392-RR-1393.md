---
id: TASK-586
title: >-
  Side-lane server card: both roof forms of an option sent to the phone,
  additive and server only (ROOF.FORMS; MF-171; RR-1393, RR-1350; split from the
  limit work, RR-1394)
status: LATER
assignee: []
created_date: '2026-12-24T19:16:00Z'
updated_date: '2026-12-24T19:55:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
milestone: m-3
dependencies: []
priority: high
type: build
ordinal: 257210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Tests first, proven red then green: report-roof-forms (two forms per roof option; stored flags; a form's section carries that form's title and size; flat-stored, pitched-stored, both and none lots; an unrelated option untouched; not-entitled and read-error responses carry no key).
- [ ] #2 The page response carries roof_forms for every option with two roof forms, validated by a closed server schema; with the key removed the response is byte-identical to today's; no file on task-578's Files line is changed, generated files included; the 40 report-page goldens and 32 surface goldens do not move.
- [ ] #3 The owed row on task-575 (the phone reads roof_forms; the roof chip is pressable when that form is stored; pressing swaps section, scene and picture) is confirmed present at close.
- [ ] #4 The checklist stages A to F are in the plan (RR-1242); the lane reports size at each commit against the stop.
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

### Red tests (C0; src/tests/report-roof-forms.logic.test.ts)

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

### Commits

- C0 (records): prereg-MF-171-1.json alone with the card file, docs/reports/panels/MF-171.json and docs/reports/reviews/task-586/ context (the 37cacb439 form). This is the R-LE(a) sole-prereg commit.
- C0b: the red test and red evidence (docs/reports/red-evidence/MF-171/c0-red.txt, the capture --check outputs, the RF-6 mutation proof).
- C1 (build): the five source files, then green evidence. Message trailers: Task: task-586 and McFrontend-Task: MF-171.
- Close: lane records, output review, fold. At close, confirm that task-575's owed row (AC #3) is present; if it is missing, write it through the backlog CLI with AC #3's text.

### Design (cites at 427e36566)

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

### Cost of the per-form build

Measured read-only with tsx on the v21 mobile golden fixture: buildPage plus pageViewOf takes 2.23 ms. The view is 118,131 bytes, with sections o3 at 17,858 bytes and o4 at 17,450.

There is no simpler derivation inside buildPage:
- The response values already hold both arms' part values, since the loop at :793-802 reads every computed binding of a shown option whatever the arm.
- But the rendered section drops parts whose when flag is false, and the phone draws from rendered sections and cannot rebuild them.

The cheapest correct form:
- One extra build per form that is not shown, serving both roof options at once, so at most 2 builds (about 4.5 ms per request), not 4.
- The shown form reuses the page's section.

Payload, sending a section for both forms as the card says: up to 4 × about 18 KB, about 71 KB on a 118 KB view, before compression.

### Checklist A to F (mcadopt-standard §4)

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

### Open choices (rule; undo)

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

### Not built (owner)

- The phone read of roof_forms and the pressable roof chip: task-575.
- The build size limit, cost refresh and recompute: task-587.
- Per-form unit area and per-form by-law list: a later card (they need a record-shape change).
- Concept and side pictures per form: a later card.

### Listed for the tool, must not change (RR-1395)

The Files line holds src/tests/fixtures/report-page/ and src/tests/fixtures/surfaces/report/ only because the readers check takes a generated folder nowhere else. This card changes no byte in either folder or in web_landing.sample.json. At C0b, C1 and close the lane runs both capture checks (report-page-capture.ts --check, report-capture.ts --check) and git diff --exit-code on the three paths against the launch head, and pastes the result in the red evidence. A changed byte there stops the lane and goes to a grounder; it is never committed. The folders are also on task-578, which does change them; this card leaves them alone, so the two lanes do not meet there.

### Readers block (not changed)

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
<!-- SECTION:PLAN:END -->
