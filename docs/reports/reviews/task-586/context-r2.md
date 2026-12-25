# Review context for task-586 (no plan id) written 2026-12-24 by backlog-brief.mjs (round 2)

## Task
task-586 Side-lane server card: both roof forms of an option sent to the phone, additive and server only (ROOF.FORMS; MF-171; RR-1393, RR-1350; split from the limit work, RR-1394)
status: RUNNING · milestone: m-3 · assignee: @lane-mcroof586 · labels: LANE-RECORDS, McBylaws

## Description
Why: the phone gets one roof form per option, but the stored rows hold both forms on most lots (o3 on 1,700 lots, o4 on 1,899; Seat-Reality-J2 on task-578). So the roof toggle the mock draws cannot go live (RR-1350).

What: one optional page key, roof_forms, keyed by option id, for every shown option with two roof forms.

A member exists only when all three hold:
- the option is in the shown set;
- its headline arm (roofArms fit) is flat or pitched;
- the shown form is stored.

Pitched B, a missing, doubled or unknown headline word, and neither form stored all give no member (fail closed).

Each member holds:
- shown (flat or pitched);
- per form: stored (true when that form's footprint row and its own size row are computed), the option section built for that form with its own title and size, the scene for that form, and its main picture or null.

The shown form always carries the page's own section, scene and picture.

How it is built:
- derived at every read from the stored rows by the projection;
- no new SQL;
- no page-table, presentation, declaration or contract-whitelist change;
- no phone file;
- no catalogue change, so no stored-record stamp moves and no recompute is needed.

The current phone draws exactly what it draws today.

Ruling: RR-1393, operator, verbatim: "maybe just 10K for both and the upper limit - can we combine this will another similar task - like this - let's resolve these with one card or task for the side lane if possible" and "Let's create the task if the grounder agrees." RR-1350 (the roof chips change the picture and the page).

Dated note 2026-12-24 (RR-1394, orchestrator decision under RR-1238 and RR-1292, reversible): SPLIT BEFORE THE PLAN. The planner measured the three-part card at about 420,000 to 460,000 bytes against the 350,000 stop. The planner also found that the limit part regenerates report goldens that task-578 holds. This card keeps Part A. The build size limit, the cost-rate refresh and the recompute are task-587 (MB-124), launched after task-578 folds.

Dated note 2026-12-24 (Plan-Grounder-Q5, docs/reports/reviews/task-586/GROUNDER-PLAN.md, design rulings A1 to L1):
- the member rule is the shown set, so hidden o8 gets no member until it is ready (K1);
- pitched B lots get no member (A1);
- the build, catch and log live in src/lib/parcels/report-page.ts (D1);
- the negative route cases live in src/tests/parcel-routes.security.test.ts.

Not in scope:
- Any phone file. The phone read of roof_forms and the pressable roof chip are an owed row on task-575.
- The page table, presentation, declaration, page text and report goldens (task-578 holds them).
- Hidden o8: its section counts two roof forms, but it has no member while the ready rule hides it.
- Per-form unit area on o3 and the per-form by-law list and values. They need a record-shape change and are named for a later card.
- Concept and side pictures per form. The other form's section omits concepts, side picture, by-law list and values, o3 unit area and the Most space tag.
- The build size limit (task-587).

Size at registration (RR-1238, planner's measure): about 60,000 to 80,000 bytes; stop 120,000. The plan's GUESS is about 91,400. The lane reports measured size after C0, C0b and C1.

Shares no file with task-578 that this card changes. Two generated folders, src/tests/fixtures/report-page/ and src/tests/fixtures/surfaces/report/, are on both Files lines; they are listed here for the plan-readers tool only (RR-1395, confirmed by the plan grounder) and this card changes no byte in them or in web_landing.sample.json.

Operator-only: nothing; the push is his as always. One point for him: on pitched B lots (o3 84, o4 2) the toggle shows nothing new and the phone draws today's picture.

Ids: MF-171 and round-315 (claimed). Queue: the McFrontend queue; the row is written at launch. Scope reports: ~/Buildo-scratch/mcbylaws/roof-q8/SCOPE-GROUNDER-E3.txt; planner ~/Buildo-scratch/mcbylaws/card586/PLANNER-REPORT-1.txt.

Files: src/lib/report-projection/project.ts, src/lib/report-projection/pictures.ts, src/lib/surfaces/report/core.ts, src/lib/parcels/lookup-flow.ts, src/lib/parcels/report-page.ts, src/app/api/parcels/lookup/types.ts, src/tests/report-roof-forms.logic.test.ts, src/tests/parcel-routes.security.test.ts, docs/reports/panels/MF-171.json, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-171-1.json, docs/reports/red-evidence/MF-171/, docs/reports/reviews/task-586/, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/

## Acceptance criteria
- #1 Tests first, proven red then green. In report-roof-forms.logic.test.ts: the member rule on shown options (flat headline, pitched A, tie lots); stored flags (flat only, pitched only, both, neither, flat headline with the flat footprint refused); no member for pitched B, no word, two words, an unknown word, hidden and not-evaluated options; a form's section carries that form's title and size, and the size text equals the page's own text with the headline word flipped; the other form's section omits gallery, side picture, by-law list and values and o3 unit area; the scene and picture use that form's storeys; lot.response is unchanged; a failed second picture call leaves images, concepts and sides as today; a failed member build still serves the page; an unrelated option is untouched. In parcel-routes.security.test.ts: not-entitled, limit-reached and read-error bodies and a held lot carry no roof_forms, and the strict schema refuses a malformed entry. Evidence exception: RF-6 is a GUARD, green on today's tree, proven by the scratch mutation shown red and reverted in docs/reports/red-evidence/MF-171/c0-red.txt.
- #2 Content and schema: The page response carries roof_forms for every shown option with two roof forms whose member rule holds. It is validated by a closed server schema, strict at every level: stored false means section, scene and picture are null; stored true means a section exists. With the key removed, the response is byte-identical to today's. No file this card changes is on task-578's Files line. The 40 report-page goldens, the 32 surface goldens and web_landing.sample.json are byte-identical to the launch head. Proof: report-page-capture.ts --check, report-capture.ts --check and git diff --exit-code on the three paths at C0b, C1 and close. After a rebase, the baseline is the new base commit.
- #3 The owed row on task-575 is confirmed present at close: the phone reads roof_forms; the roof chip is pressable when that form is stored; pressing swaps section, scene and picture; the J1 text of the plan ruling is task-575 AC #31.
- #4 The checklist stages A to F are in the plan (RR-1242). The lane reports measured size after C0, C0b and C1 against the 120,000 stop.

## Implementation Plan
Ticket: task-586, ROOF.FORMS, side-lane server card, MF-171 (McFrontend queue). Head 0bf4da1ea; no cited file changed since 427e36566. Split from the limit work by RR-1394 (MORNING-DECISIONS.md:7569).
Rule: fe.68 (136_mcfrontend_handbook.md:235), an empty or absent list gives no part (FE-41). A value or list the other form does not have sends no part.
Rule: fe.67 (136_mcfrontend_handbook.md:232), an invalid card is dropped whole. An invalid roof_forms entry is dropped whole.
Rule: the plan 1 attributions to fe.41 and fe.69 are withdrawn; the prereg B9 rules are fe.68 and fe.67, read RULED in Spec 135 at C0.
Rule: Spec 126 server-built page view (MF-48 D-4 a). The phone page schema is plain and strips a server-added key (mobile/src/lib/schemas.ts:469-488).
Ruling: RR-1393 "maybe just 10K for both and the upper limit - can we combine this will another similar task - like this - let's resolve these with one card or task for the side lane if possible"
Ruling: RR-1350 "Depending on the option selected the siwpe up page changes as per the mock"
Grounder: Plan-Grounder-Q5, docs/reports/reviews/task-586/GROUNDER-PLAN.md, design rulings A1 to L1, folded once.

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: not applicable, no count moves in more than one commit; C1 changes no catalogue, switchboard, row-count or whitelist pin, and C0b only adds test cases
2: applies, Generators section: no generated output moves. Both capture checks run at C0b, C1 and close, and their output is in the red and green evidence.
3: applies, Commits section: no M-, LC-, R-, INV- or FE token in a message; rules are named in words.
4: applies, every cite was read at 0bf4da1ea. The lane re-reads them at launch, and no running lane changes these six source files.
5: applies, roof_forms is a lookup response key built after mobilePageView, never a page-table key; RF-7 and the capture checks show no fixture or golden moves.
6: not applicable, no new file is created under a chk3 component glob; the only new source-side file is one test under src/tests
7: applies, Readers block: every test that reads a touched file is named one by one in src/tests, folder lines are kept for subfolders, and the C0b wide related run proves each green.
8: applies, Member rule section: stored reads the form's footprint row and its own size row, through project.ts boundFieldOf (:367); it holds a value only for a shown option with computed rows.
9: not applicable, no golden is captured or carried over by this card; the capture scripts run in check mode only and write nothing
10: applies, the Files line is written once, in the card Description, by the plan-prep save.
11: not applicable, no loop round is written: the loop gate reads layer23 paths only, and the prereg commit is the R-LE(a) sole-prereg form
12: not applicable, no UI is drawn; the server adds an optional key the phone strips, and the drawing is owed on task-575
13: applies, other-form omissions use fe.68 (no value sends no part); no new copy is written, and the phone shows the dash there (J1, J3).
14: applies, Scope-Grounder-E3 items and every grounder fold are in this plan or in Not built with an owner.
15: applies, checklist A to F below with result lines. No mock is adopted and no phone file changes, so the mock, seat-question and M1 to M7 items are answered not applicable there.

null: applies, Member rule: a not-shown form that is not stored gets section, scene and picture null (RF-4); a hidden, unshown or fail-closed option gets no member (RF-2, RF-5).
link expired: applies, Design 2: other-form pictures are signed by a second readOptionPictureSet call under its own deadline; a lapsed link is re-signed on the next lookup.
request fails: applies, Design 4: the one report-page.ts function catches everything, logs stage report_roof_forms with option and form, and drops the member; the page still serves (RF-14).
row absent: applies, Member rule: a form whose footprint or size row is not computed is not stored; neither stored, or no rows at all, means no member (RF-2).
user not entitled: applies, the not-entitled 403 comes before the flow (route.ts:135), so there is no build; limit-reached 403 comes after the build (route.ts:132), a cost only with no body. RF-6 asserts neither body carries roof_forms.
Reduce Motion: not applicable, this card draws and animates nothing; the phone toggle drawing is owed on task-575
read error: applies, a stored-read error throws to the route's catch (500) before the member is built (lookup-flow.ts:162); RF-6 asserts no roof_forms in that body.

Database: adds no table, no migration and no SQL; roof_forms is derived at read time from the stored rows the projection already reads

Ids claimed: MF-171
(The ledger owner of round-315 is task-586, claimed for prereg-MF-171-1; A3 below is done.)

Size, labelled GUESS (precedent 1c74c33f9: 13,588 for four source files, 14,369 for the test). Recounted per file:

| File | Bytes |
| --- | --- |
| project.ts | about 17,000 |
| pictures.ts | about 1,500 |
| core.ts | about 4,500 |
| lookup-flow.ts | about 1,500 |
| report-page.ts | about 6,000 |
| types.ts | about 2,000 |
| Source subtotal | about 32,500 |
| report-roof-forms.logic.test.ts | about 40,000 |
| parcel-routes.security.test.ts | about 3,000 |
| prereg | 7,300 |
| panel | 2,600 |
| red evidence | about 6,000 |
| Total | about 91,400 |

Design ruling I1's figure is about 86,700. Both are under the 120,000 stop, so nothing moves to task-575 or task-587. Size is measured after C0b, C1 and close, and the lane reports measured size after C0, C0b and C1.

#### Push review (before the sitting)

Contents:
- C0: prereg-MF-171-1.json alone with the card file, docs/reports/panels/MF-171.json and the docs/reports/reviews/task-586/ context (the 37cacb439 form).
- C0b: src/tests/report-roof-forms.logic.test.ts, src/tests/parcel-routes.security.test.ts and docs/reports/red-evidence/MF-171/ (c0-red.txt with the RF-6 mutation, plus the capture --check outputs).
- C1: the six source files (project.ts, pictures.ts, core.ts, lookup-flow.ts, report-page.ts, types.ts) and the green evidence.

Suite:
- the new logic test, the security test, and the 33 named test readers in src/tests;
- both capture --check runs;
- the pre-push full suite through the real hooks.

Other items:
- Gates: husky pre-commit and pre-push, none bypassed; the McBylaws gate arms H, C, P and Q for the frontend path core.ts.
- Trailers: Task: task-586 and McFrontend-Task: MF-171.
- Ids: MF-171 and round-315.
- The push is the operator's tty step.

#### Member rule (A1, A2, K1, L1)

An option gets a roof_forms member only when it is in the shown set, roofArms[id].fit is flat or pitched, and the shown form is stored. The cases:
- Flat headline, both forms stored: shown flat, both sections built.
- Flat headline, pitched not stored (o3 126, o4 9): shown flat; pitched has stored false with null section, scene and picture.
- Pitched A (o3 328, o4 10): shown pitched, with a built flat section.
- Pitched B (title pitched, fit none): no member.
- No member when the headline fails closed: no word, two words, an unknown word, no pairing key, or the headline row not computed.
- A shown option with neither form stored (o4 7, o3 1) gets no member.
- A flat headline with the flat footprint refused gets no member (fail closed).

Further rules:
- The shown form always carries the page's own section, scene and picture. The not-shown form carries null for all three when it is not stored.
- stored is true when the form's footprint row and the form's own size row (gfa_flat_m2 or gfa_pitched_m2) are computed.
- shown is closed to flat or pitched. There is no title member: title equals fit whenever a member exists.
- stored and shown are derived at every read from the stored rows, so no stamp moves and the key survives a recompute.
- The claims in plan 1 that stored alone decides the member are dropped.
- o8 is outside the member rule while the ready rule hides it. The rule reads the shown set, never an id literal, so o8 gets a member when it is ready, with no edit.

#### Shape (F1)

roof_forms?: { [optionId]: { shown: 'flat' | 'pitched', flat: Form, pitched: Form } }

Form = { stored: boolean, section: PageSection | null, scene: Scene | null, picture: PageImage | null }

It is strict at every level: stored false implies all three null, and stored true implies a section.

#### Red tests (C0b)

The logic file is src/tests/report-roof-forms.logic.test.ts. Its builders are typed by the production types PictureFacts, FormFacts and RoofFormsView, exported from source. There is no untyped literal. factories.ts stays unchanged, because no existing builder breaks on an optional member.

- RF-1: member and shown.
  - Cases: o3 and o4 with a flat headline and both stored give shown flat; pitched A gives shown pitched; tie lots (headline flat, pitched stored, equal size) give shown flat with both sections.
  - Picture case: o3 flat stored at 3 storeys and pitched stored at 4 storeys; the pitched picture is the 4-storey set from the second call, and images, concepts and sides are unchanged.
  - Red: roof_forms and the forms facts do not exist.
- RF-2: stored lots.
  - Cases: flat only; pitched only; both; neither stored (no member); o4 permitted with headline not_buildable (no member); o3 permitted with headline not_evaluated (no member); a flat headline with the flat footprint refused (no member); a flat headline with pitched not stored.
  - Red: no forms.
- RF-3: the other form's section and size.
  - Size: it carries its title flag part and its size text, from gfa_flat_m2 or gfa_pitched_m2 formatted by the size.value binding rule; likewise size.unit, size.m2, size.badge and row.max.
  - RF-3b: each stored form's size text equals the page's own text with the headline word flipped, which states that the other section shows its own candidate size row.
  - Omissions: the other form's section of o3 holds no gal, view.picture or bylaws parts and no unit values, and its by-law count heading is absent.
  - Red: no forms.
- RF-4: a not-shown form that is not stored has section, scene and picture null. A form whose size row is not computed is not stored and sends no size values. Red: no forms.
- RF-5: no member.
  - Cases: pitched B; no word; two words; an unknown word; no pairing key; headline row not computed; a hidden o3 and a not-evaluated o3; o8 while hidden. The hidden set is read from the page table's ready list, never an id literal.
  - Unrelated options keep sections deep-equal to today's.
  - Red: the same test first requires an o3 member on the control lot.
- RF-6: moved to src/tests/parcel-routes.security.test.ts, on its existing lookup harness. It is labelled GUARD.
  - Cases: the not-entitled 403 body, the limit-reached 403 body, the read-error 500 body and a held lot (page null) carry no roof_forms; the strict schema refuses a malformed roof_forms entry.
  - Green first, locked by a scratch mutation (attach roof_forms unconditionally) shown red and reverted in docs/reports/red-evidence/MF-171/c0-red.txt.
- RF-7: additive. A lookup whose facts carry forms gives a page with roof_forms, and with roof_forms deleted the page JSON is byte-identical to the page from the same inputs without forms. Red: the key is absent.
- RF-8: closed validator and strict zod.
  - Refused: an unknown key; shown outside flat and pitched; a non-boolean stored; a bad scene; stored true with a null section; stored false with any non-null section, scene or picture.
  - Red: validRoofForms is not exported, and today's strict page schema refuses the key.
- RF-9: each form's scene uses that arm's storeys (side.storeys or side.storeys_pitched) and the form's roof. The existing facts members are deep-equal to today's. Red: no forms.
- RF-10: no gallery or side part in the other form's section where the shown section has them. Red: no forms.
- RF-11: on a lot whose by-law rows differ by roof form, the other form's section carries no by-law value. Red: no forms.
- RF-12: lot.response deep-equals its snapshot taken before the lookup. Red: no forms path exists to exercise.
- RF-13: the second readOptionPictureSet call fails by throw, select error or deadline; the form pictures are null, and images, concepts and sides equal today's. Red: no second call exists.
- RF-14: the member build throws. The page serves with the member absent, and one warn is logged (stage report_roof_forms, option and form, no parcel field). Red: the function does not exist.

#### Commits

- C0 (records): the prereg, panel, card file and reviews context, alone. This is the R-LE(a) sole-prereg commit.
- C0b (red): the two test files and the red evidence. Measured size is reported.
- C1 (build): the six source files.
  - The C1 evidence opens with a 5 to 10 item PASS/FAIL self-check list from the governing spec section, before the test output:
    1. the key is additive and absent when no member;
    2. the closed schema is strict at every level;
    3. no half page: other build errors still 500;
    4. the flow imports no logger and holds no non-null assertion;
    5. no option literal and no maths in core.ts;
    6. lot.response is not mutated;
    7. the first picture batch is unchanged in size;
    8. the fast read sends no key;
    9. the goldens are byte-identical to the launch head.
  - Trailers: Task: task-586, McFrontend-Task: MF-171.
  - Measured size is reported.
- Close: lane records, output review and fold. Confirm the task-575 owed row (AC #3). The capture checks and git diff --exit-code run again.

#### Design (cites at 0bf4da1ea)

1. src/lib/report-projection/project.ts
   - Extract the catalogue text and number branches (:782-802) into catalogueText(binding, row). The loop calls it with unchanged output.
   - catalogueText receives only a computed row of a shown option and returns undefined for null or empty. The gates (shownPermitted, COMPUTED and the lot-measure skip at :745) stay in the loop or the caller.
   - For each id in ROOF_OPTIONS (:201) where the member rule holds (roofArms at :712-715), build forms { shown, flat, pitched } on PictureFacts. Each FormFacts carries:
     - stored (footprint row via boundFieldOf at :367, and the size row);
     - roof (:208-209);
     - storeys (:911-924);
     - values: the size keys of the section recomputed by catalogueText, each set or deleted explicitly;
     - drop: the section's bylaw_results value keys and, on o3, every value bound to the unit area field, found by field in the page table, never by id;
     - flags: the six roof and title flags, with most_space of that option false in the other form.
   - o4 unit area is per form already, through the flipped flags.
   - The size row of a form is the size.value field of the page section whose scenario names that roof form (o2 gives gfa_flat_m2, o1 gives gfa_pitched_m2).
   - Because A1 excludes pitched B, a shown pitched form is pitched A and its size equals gfa_pitched_m2.
2. src/lib/report-projection/pictures.ts
   - Only the PictureFacts type (:28) gains the optional forms member.
   - No change inside readAndSign, keyOf or sideOf (:285-288, :408).
   - The first readOptionPictureSet call (:392) is unchanged, and the first batch is unchanged in size.
3. src/lib/surfaces/report/core.ts
   - RoofFormView and RoofFormsView types, and roof_forms? on PageView (:434).
   - validRoofForms in the validScene closed() style (:597-606) applies the consistency rules of RF-8 and drops an invalid entry whole.
   - No arithmetic and no new non-null assertion.
4. src/lib/parcels/report-page.ts
   - Add one exported function, roofFormsOf(pageResponse, page, pictureFacts, set, pictureArgs). It never throws.
   - Copy (E1): new objects for values, flags and the concepts, sides and bylaws maps, with that option's concepts, sides and bylaws entries deleted and the drop keys removed. lot.response is never mutated.
   - It runs mobilePageView once per not-shown form that some option has stored, at most 2 builds. The shown form uses the page's own section.
   - Scene: validScenes(sceneFactsOf({[id]: {...facts, storeys, roof}})).
   - Pictures (C1): one second readOptionPictureSet call with facts[option] = the real facts plus that form's roof and storeys, keyed by the real option id, for each option whose other form is stored. It is made after the first resolves and runs under its own deadline; on failure it returns NO_PICTURES, so only the extra pictures are lost. That call also selects concept and side keys it ignores, an accepted cost.
   - A failed copy drops the member for every option it served. Every throw is caught and logged with stage report_roof_forms, option and form, and no parcel field.
   - When validRoofForms returns fewer entries than were built, one warn is logged with stage report_roof_forms_dropped and the option.
   - Knowing departure from never a half page (report-page.ts:8): for this additive key only, a build failure drops the member and logs; every other core failure still reaches the route as a 500.
   - report-page.ts keeps pool as its only db import and keeps the pinned line import { buildPage, pageViewOf } from '@/lib/surfaces/report/core'; (parcels-lookup-page.logic.test.ts:222) unchanged; validScenes and validRoofForms come in on a second import line from core, and pictureLabelOf, readOptionPictureSet, REPORT_SIGNER and sceneFactsOf come in from pictures.ts, with logError and logWarn from the logger.
5. src/lib/parcels/lookup-flow.ts
   - It calls roofFormsOf after the page and scenes (:181-185) and sets page.roof_forms when the result is non-null.
   - It imports the function on a second import line, so the pinned import string stays (parcels-lookup-page.logic.test.ts:219). No logger token and no non-null assertion (consumer-parcel-lookup.infra.test.ts:39-41).
   - The fast read carries no roof_forms (H1), and the function is not called there.
6. src/app/api/parcels/lookup/types.ts
   - roof_forms is added strict and optional next to scenes (:226), with the Form object strict, built from PageSectionSchema (:181), the scene object lifted from :226 into one const, and PageImageSchema (:189).
   - The page-view key roof_forms is unrelated to the page table's section count of the same name. The report-categories planted case stays green and is listed as a reader.
   - The contract field_whitelist is not edited.

Constraints:
- no option literal;
- no new signer importer;
- no new importer of report-page.ts;
- no maths in core.ts;
- no new bang in any of the six files;
- forms absent unless the facts carry it.

#### Cost

Measured with tsx on the v21 mobile golden fixture: buildPage plus pageViewOf takes 2.23 ms. The view is 118,131 bytes, with sections o3 at 17,858 and o4 at 17,450.

At most 2 extra builds per request, about 4.5 ms. The key adds about 71 KB on a 118 KB view (up to 4 sections, with the shown form repeated). That number goes to task-575 for Q-MF5 before the toggle ships (J1). The fast read carries no key, so the first screen pays nothing.

#### Checklist A to F

A. Registration
- A1: GUESS about 91,400 against 120,000; the lane reports measured size after C0, C0b and C1. Result: under the stop.
- A2: plan-readers run on this line at 0bf4da1ea, plus PLAN-READERS-2.txt for the two added files. Result: done.
- A3: MF-171 and round-315 claimed for task-586 in ~/Buildo-scratch/ids. Result: done.
- A4: no operator-only choice; one point for him (pitched B). Result: done.
- A5: §7.6 sha recomputed at 0bf4da1ea. Result: re-print at launch.

B. Plan
- B1: done. The two generated folders are covered by RR-1395 and Design ruling G1 (both capture --check runs and git diff --exit-code on the three paths), not by the tool.
- B2: no generator runs in write mode; the two capture checks run. Result: done.
- B3: plain paths, no new spec path, not the queue file. Result: done.
- B4: the MF-171 prereg, panel and red evidence in C0 and C0b; the id left out of messages. Result: planned.
- B5: size by file above. Result: done.
- B6: no database step. Result: not applicable.
- B7: traps and failure block in the tool's form. Result: done.
- B8: no queue or card file cited as evidence. Result: done.
- B9: the prereg rules are fe.68 and fe.67, read RULED at C0. Result: lane checks.
- B10: no migration. Result: not applicable.

C. Review
- C1 to C6: lens prompt measured, plan-prep dry run, one fold (this one), post re-run after any edit. Result: this fold done; the rest pending.

D. Launch
- D1 to D5: queue row, name scan, launch dry run. Result: pending.

E. Lane
- E1: copy the checklist to NEXT.md; wide related run at the first edit. Result: lane.
- E2: an off-list path or a red listed test goes to a grounder. Result: lane.
- E3 to E6: station, output review, fold, push line. Result: lane.

F. Close
- F1: counts from files; unverified items marked. Mock, seat questions and M1 to M7 are not applicable: no mock is adopted and no phone file changes.

#### Open choices (rule; undo)

1. stored is the footprint row plus the form's own size row (L1). The 0-hole check on the dev run found 0 holes in 1,910 o3 and 1,910 o4 lots (seat-reality-check-1.md:87). Undo: footprint row only.
2. The size row is the size.value field of the section whose scenario names the form (page table data). Undo: name the field in the headline pairing on a later card.
3. Both forms carry a section, the shown one being the page's own (card text). Undo: send the shown section as null by ruling.
4. In the other form's copy, the Most space flag of the option is false (B1). Undo: per-form record-shape card.
5. o8, pasted from project.ts:698: every option not in ready is hidden, after the record's own hidden ids, in table order. Grounder note (K1, ux#1): removing o8 from the shown set (project.ts:706) keeps it out while hidden, and the same data rule adds it when ready; task-575 #29 already reads o8 when ready.
6. The fast read carries no roof_forms (H1; plan 1's choice reversed). Undo: attach on the fast read with null pictures, one condition.

Design ruling undos:
- A1: allow a member on fit none with a title member.
- A2: add title and allow fit none.
- B1: per-form record-shape card, item by item.
- C1: a main-only flag on readOptionPictureSet in a later card.
- D1: return a problem string in LookupFlowResult and log in the route.
- E1: let the throw propagate.
- F1: rename to roof_views in the three cards before the build.
- G1: take the folders off the line and wait for task-578.

#### Not built (owner)

- The phone read of roof_forms and the pressable chip: task-575 (J1 is the owed text, task-575 AC #31, including the declaration update, the whitelist append and the fix-tune pin move).
- The 10,000 square foot limit covering all three size rows, and the footprint question: task-587 (J2).
- The other form's section omits these: concepts, side picture, by-law list and by-law values, o3 unit area and the Most space tag. task-579 AC #25 holds the J3 text. o4 is already per form; only o3 unit area is owed. Keeping the value on tie lots is not built (smallest correct change).
- The footprint line is identical in both forms on all 3,599 o3 and o4 lots, so no test or picture check uses it to show the toggle works; the question goes to task-587 before its recompute.
- Per-form unit area and per-form by-law list: a later record-shape card.

Owed lines are written by the orchestrator: J1 is task-575 AC #31, J2 is task-587 AC #8, J3 is task-579 AC #25. All three are written.

#### Files-line section

RR-1395 verbatim (MORNING-DECISIONS.md:7573):

The plan review tool refuses task-586's plan because two generated golden folders (src/tests/fixtures/report-page/ and src/tests/fixtures/surfaces/report/) are reached from its source files and a not-changed line cannot cover a generated folder (plan-prep dry run 1, ~/Buildo-scratch/mcbylaws/card586/plan-prep-dry-1.txt). A tool refusal is final and its remedy is the Files line. Decided: both folders go on task-586's Files line as "listed for the tool, must not change": the plan requires both capture checks green and git diff --exit-code clean on the two folders and the landing sample at every commit, and a changed byte there stops the lane for a grounder. The folders are also on the running task-578's Files line; since task-586 changes no byte in them the two lanes cannot conflict there. The alternative (wait for task-578 to fold) would idle the side lane. Undo: take the folders off the line and wait for task-578.

Confirmed by Plan-Grounder-Q5 (G1): the goldens cannot move because buildPage, the page table and pageViewOf are not edited.

Tests E3 listed:
- mobile/__tests__/schemas.test.ts and src/tests/report-categories.logic.test.ts read the page schema and stay unchanged.
- customer-report-read, parcels-lookup-page, report-pictures, factories.ts and report-lotset-mirror are named below.

#### Readers block (changed: the 14 Files entries; not changed below)

- scripts/analysis/report-compare.mjs: not changed, it reads the report-page goldens to compare mock and page; their bytes do not change
- scripts/surfaces/house-details-golden-capture.ts: not changed, it captures the house details goldens from its own fixtures and is not rerun
- scripts/surfaces/report-capture.ts: not changed, it writes the surface goldens through buildPage, which this card does not edit; run in check mode only
- scripts/surfaces/report-page-capture.ts: not changed, it rebuilds goldens from hand-authored response fixtures through buildPage; it imports only houseResponseOf from project.ts, which is not edited
- src/app/(maxbld)/parcel-tool/[parcelId]/page.tsx: not changed, the web page renders the page view and never reads the optional roof_forms key
- src/app/admin/placements-preview/page.tsx: not changed, the ad placement preview reads no page key or fact this card adds
- src/app/admin/report-preview/goldens.ts: not changed, it lists golden files by name and no golden name or byte changes
- src/app/admin/report-preview/page.tsx: not changed, the admin preview renders stored pages and ignores the optional forms facts
- src/app/api/parcels/lookup/route.ts: not changed, it calls the flow and the strict schema, whose additions are optional; refusals send no body
- src/components/report/ReportPage.tsx: not changed, the web report draws the sections it draws today and never reads roof_forms
- src/components/report/ReportView.tsx: not changed, it renders page view sections and ignores the new optional key
- src/components/surfaces/web/LandingSampleAnimation.tsx: not changed, it reads the landing sample fill, which this card leaves byte-identical
- src/components/surfaces/web/StaticBinding.tsx: not changed, it binds surface values by key, and no surface key is added or removed
- src/components/surfaces/web/sampleScene.ts: not changed, it reads landing scene facts, and the scene members are unchanged
- src/lib/admin/report-preview-live/stored-page.ts: not changed, it reads readStoredPage and uses the response and the lineage only
- src/lib/parcels/consumer-lookup.ts: not changed, it reads the lookup response types, whose new member is optional
- src/lib/parcels/lot-form.ts: not changed, the lot form read shares the types file but reads no page member this card adds
- src/lib/parcels/report-compute.ts: not changed, it imports report-page.ts for the miss rule and passes picture_facts through as a value
- src/lib/parcels/report-record.ts: not changed, it imports report-page.ts for the stored read and stores RECORD_FIELDS only; no stamp moves
- src/lib/parcels/tracked.ts: not changed, it imports report-page.ts for stored pages; roof_forms is built only in the lookup flow
- src/lib/parcels/what-we-checked.ts: not changed, it reads lot facts and the checked list; no per-form by-law list is built
- src/lib/placements/preview.ts: not changed, the ad slot preview reads no page member or fact this card adds
- src/lib/report-projection/read-stored.ts: not changed, it calls projectStoredPage and returns its picture_facts value unchanged in shape
- src/lib/surfaces/maxbld-landing.ts: not changed, it reads the landing sample, which this card leaves byte-identical
- src/lib/surfaces/report/data.ts: not changed, it assembles reportCtx from the tables; no table and no reportCtx member is added
- scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json: not changed, the capture check shows no byte moves because buildPage output is unchanged
- src/tests/admin-report-preview-live.logic.test.ts: not changed, it asserts the admin preview response, which never carries forms facts
- src/tests/consumer-parcel-lookup-legacy-hide.logic.test.ts: not changed, it asserts withheld legacy columns of the lookup payload, untouched here
- src/tests/consumer-parcel-lookup.infra.test.ts: not changed, must stay green: the flow gets no logger token and no non-null assertion (lines 39 to 41, 89 and 97)
- src/tests/customer-report-compute.logic.test.ts: not changed, its fence lists report-compute imports, and report-compute.ts is not edited
- src/tests/customer-report-read.logic.test.ts: not changed, T6 bad-import list holds no logger and T10 importers of report-page.ts do not grow
- src/tests/factories.ts: not changed, no existing builder breaks on an optional member; the new test types its builders from production types
- src/tests/fix-tune.logic.test.ts: not changed, the whitelist stays at 120 and the query schema regex is far from the page schema edit
- src/tests/format.logic.test.ts: not changed, it pins formatPageRule outputs, which catalogueText calls unchanged
- src/tests/hooks-composition.infra.test.ts: not changed, it names hook steps and a golden folder path; no hook or golden byte changes
- src/tests/non-null-assertion-comment.logic.test.ts: not changed, no new bang enters any of the six source files, so its counts hold
- src/tests/parcel-lookup-gate.infra.test.ts: not changed, it asserts gate outcomes of the lookup route, whose refusals send no body
- src/tests/parcel-lot-form.logic.test.ts: not changed, it asserts the lot form read, which this card does not touch
- src/tests/parcels-lookup-page.logic.test.ts: not changed, the pinned flow import lines (:219, :220) and the pinned core import line of report-page.ts (:222) stay, new imports go on second lines, its FACTS carry no forms, so one call and equal facts hold
- src/tests/parcels-tracked.infra.test.ts: not changed, tracked pages never get roof_forms, which is built only in the lookup flow
- src/tests/placements-preview.logic.test.ts: not changed, the placement preview reads no member this card adds and golden bytes hold
- src/tests/placements-serving-tripwire.logic.test.ts: not changed, core.ts gains no offers read; the planted case stays as written
- src/tests/report-categories.logic.test.ts: not changed, it reads the page table section count of roof_forms, unrelated to the page-view key
- src/tests/report-checked-producer.logic.test.ts: not changed, it asserts the checked lines producer, which this card does not touch
- src/tests/report-compute-phases.logic.test.ts: not changed, it times compute phases; no phase is added in the compute path
- src/tests/report-house-details-flags.logic.test.ts: not changed, it asserts the two house flags, which projectStoredPage still sets unchanged
- src/tests/report-lot-size-rule.logic.test.ts: not changed, it imports mobilePageView and asserts the lot size rule, unchanged here
- src/tests/report-lotset-mirror.logic.test.ts: not changed, it asserts corner, storeys and scene members only, which keep today's values
- src/tests/report-most-space.logic.test.ts: not changed, the page's own Most space flag is untouched; only the other form's copy sets it false
- src/tests/report-page-expiry-floor.logic.test.ts: not changed, it names a golden path for link expiry floors; the golden bytes hold
- src/tests/report-pictures.logic.test.ts: not changed, readAndSign, keyOf and sideOf are untouched, and whole-object asserts cover o1 and o2 only
- src/tests/report-pictures.property.test.ts: not changed, the picture selection properties read the unchanged first call only
- src/tests/report-projection-settings.logic.test.ts: not changed, project.ts keeps the factor key and gains no 10.7639 literal
- src/tests/report-record.infra.test.ts: not changed, the record shape and stamps do not move; forms are never stored
- src/tests/report-record.logic.test.ts: not changed, its mock of report-page.ts spreads the original module, so the new export stays visible
- src/tests/report-roof-pair.logic.test.ts: not changed, it reads roof and storeys members of picture facts, which keep today's values
- src/tests/supabase-report-media-signer.security.test.ts: not changed, the signer is still imported only by pictures.ts, and no bang is added
- src/tests/surfaces/option-literal-scan.logic.test.ts: not changed, no option literal is added; ids come from ROOF_OPTIONS and the page table
- src/tests/surfaces/report-no-maths.logic.test.ts: not changed, validRoofForms uses the closed() style with no arithmetic token
- src/tests/surfaces/: not changed, these surface tests and pins read touched files or the two golden folders and assert nothing this card adds
- src/tests/property/: not changed, these property tests cover formatting and selection paths whose output this card leaves the same
- src/tests/db/: not changed, the two db tests read the lookup and neighbours tables, which this card neither reads nor writes
- src/tests/backlog/: not changed, these tool tests name core.ts or lane paths as strings; the files exist and keep their role
- src/tests/mctest/: not changed, the sweep test names golden paths as strings; the golden bytes do not change
- tests/e2e/: not changed, the two end-to-end specs drive the lookup and assert no member this card adds
- mobile/__tests__/schemas.test.ts: not changed, the phone page schema is plain and strips roof_forms; the phone read is owed on task-575
- mobile/__tests__/: not changed, these phone tests and pins read the report goldens, which stay byte-identical, and no phone file changes
- mobile/__tests__/fixtures/: not changed, the phone fixtures are not regenerated because no phone file or phone input changes
- src/tests/fixtures/: not changed, these fixtures feed responses and surfaces whose build output this card leaves the same

Plan review round 1: 59 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-586/GROUNDER-PLAN.md; triage docs/reports/reviews/task-586/TRIAGE-PLAN.md
plan-compliance-inc-1#1 HIGH folded o8 is outside the me
plan-compliance-inc-1#2 MED folded stored is true when
plan-compliance-inc-1#3 MED folded Shares no file with
plan-compliance-ms-1#1 HIGH folded they are listed here
plan-compliance-plan-protocol#1 HIGH folded for every shown opti
plan-compliance-plan-protocol#2 HIGH folded RR-1395 verbatim (MO
plan-compliance-plan-protocol#3 MED folded the lane reports mea
plan-compliance-plan-protocol#7 MED folded The push is the oper
plan-compliance-surface-136#1 HIGH folded Hidden o8: its secti
plan-compliance-surface-136#2 MED folded git diff --exit-code
plan-error-paths#1 HIGH folded Add one exported fun
plan-error-paths#2 MED folded A failed copy drops
plan-error-paths#3 MED folded The not-shown form c
plan-error-paths#4 MED folded Copy (E1): new objec
plan-error-paths#5 MED folded It is made after the
integration#1 HIGH folded must stay green: the
integration#2 HIGH folded the other form's sec
integration#3 MED folded o3 flat stored at 3
integration#4 MED folded A flat headline with
integration#5 MED folded There is no title me
integration#6 MED folded stored and shown are
reality-check#1 HIGH folded Pitched B (title pit
reality-check#2 MED folded o4 permitted with he
reality-check#3 MED folded o4 is already per fo
reality-check#4 MED folded with that option's c
reality-check#5 MED folded so no test or pictur
regression#1 HIGH folded No member when the h
regression#2 HIGH folded RF-10: no gallery or
regression#3 HIGH folded on a lot whose by-la
regression#4 HIGH folded No change inside rea
regression#5 MED folded The first readOption
regression#6 MED folded RF-12: lot.response
regression#7 MED folded which states that th

## Implementation Notes
2026-12-24 taken on the board at lane launch (lane mcroof586, worktree /Users/brettpreston_macmini/Buildo-wt-mcroof586, branch wf2/mcroof586), RR-0240

## References
- docs/reports/reviews/task-586/GROUNDER-PLAN.md
- docs/reports/reviews/task-586/TRIAGE-PLAN.md
- docs/reports/reviews/task-586/seat-integration-1.md
- docs/reports/reviews/task-586/seat-reality-check-1.md
- docs/reports/reviews/task-586/seat-regression-1.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
- compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
- compliance:ms-1 backlog/milestones/m-3 - increment-1·d-detached-house-+-shared-report-page-.md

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
- docs/reports/reviews/task-586/FINDINGS-PLAN.md
- docs/reports/reviews/task-586/FOLD-CHECK.md
- docs/reports/reviews/task-586/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-586/GROUNDER-PLAN.md
- docs/reports/reviews/task-586/READERS-PLAN.md
- docs/reports/reviews/task-586/TRIAGE-PLAN.md
- docs/reports/reviews/task-586/seat-integration-1.md
- docs/reports/reviews/task-586/seat-reality-check-1.md
- docs/reports/reviews/task-586/seat-regression-1.md

## Dependencies
- (none)
