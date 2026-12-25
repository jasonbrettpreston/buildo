---
id: TASK-586
title: >-
  Side-lane server card: both roof forms of an option sent to the phone,
  additive and server only (ROOF.FORMS; MF-171; RR-1393, RR-1350; split from the
  limit work, RR-1394)
status: BUILT
assignee:
  - '@lane-mcroof586'
created_date: '2026-12-24T19:16:00Z'
updated_date: '2026-12-24T21:26:00Z'
labels:
  - LANE-RECORDS
  - McBylaws
milestone: m-3
dependencies: []
references:
  - docs/reports/reviews/task-586/GROUNDER-PLAN.md
  - docs/reports/reviews/task-586/TRIAGE-PLAN.md
  - docs/reports/reviews/task-586/seat-integration-1.md
  - docs/reports/reviews/task-586/seat-reality-check-1.md
  - docs/reports/reviews/task-586/seat-regression-1.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-24/mcroof586/REPORT.md
  - docs/reports/lanes/2026-12-24/mcroof586/GROUNDER.md
  - docs/reports/lanes/2026-12-24/mcroof586/TRIAGE.md
priority: high
type: build
ordinal: 257210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Tests first, proven red then green. In report-roof-forms.logic.test.ts: the member rule on shown options (flat headline, pitched A, tie lots); stored flags (flat only, pitched only, both, neither, flat headline with the flat footprint refused); no member for pitched B, no word, two words, an unknown word, hidden and not-evaluated options; a form's section carries that form's title and size, and the size text equals the page's own text with the headline word flipped; the other form's section omits gallery, side picture, by-law list and values and o3 unit area; the scene and picture use that form's storeys; lot.response is unchanged; a failed second picture call leaves images, concepts and sides as today; a failed member build still serves the page; an unrelated option is untouched. In parcel-routes.security.test.ts: not-entitled, limit-reached and read-error bodies and a held lot carry no roof_forms, and the strict schema refuses a malformed entry. Evidence exception: RF-6 is a GUARD, green on today's tree, proven by the scratch mutation shown red and reverted in docs/reports/red-evidence/MF-171/c0-red.txt.
- [x] #2 Content and schema: The page response carries roof_forms for every shown option with two roof forms whose member rule holds. It is validated by a closed server schema, strict at every level: stored false means section, scene and picture are null; stored true means a section exists. With the key removed, the response is byte-identical to today's. No file this card changes is on task-578's Files line. The 40 report-page goldens, the 32 surface goldens and web_landing.sample.json are byte-identical to the launch head. Proof: report-page-capture.ts --check, report-capture.ts --check and git diff --exit-code on the three paths at C0b, C1 and close. After a rebase, the baseline is the new base commit.
- [x] #3 The owed row on task-575 is confirmed present at close: the phone reads roof_forms; the roof chip is pressable when that form is stored; pressing swaps section, scene and picture; the J1 text of the plan ruling is task-575 AC #31.
- [x] #4 The checklist stages A to F are in the plan (RR-1242). The lane reports measured size after C0, C0b and C1 against the 120,000 stop.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [x] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [x] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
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

### Push review (before the sitting)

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

### Member rule (A1, A2, K1, L1)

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

### Shape (F1)

roof_forms?: { [optionId]: { shown: 'flat' | 'pitched', flat: Form, pitched: Form } }

Form = { stored: boolean, section: PageSection | null, scene: Scene | null, picture: PageImage | null }

It is strict at every level: stored false implies all three null, and stored true implies a section.

### Red tests (C0b)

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

### Commits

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

### Design (cites at 0bf4da1ea)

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

### Cost

Measured with tsx on the v21 mobile golden fixture: buildPage plus pageViewOf takes 2.23 ms. The view is 118,131 bytes, with sections o3 at 17,858 and o4 at 17,450.

At most 2 extra builds per request, about 4.5 ms. The key adds about 71 KB on a 118 KB view (up to 4 sections, with the shown form repeated). That number goes to task-575 for Q-MF5 before the toggle ships (J1). The fast read carries no key, so the first screen pays nothing.

### Checklist A to F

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

### Open choices (rule; undo)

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

### Not built (owner)

- The phone read of roof_forms and the pressable chip: task-575 (J1 is the owed text, task-575 AC #31, including the declaration update, the whitelist append and the fix-tune pin move).
- The 10,000 square foot limit covering all three size rows, and the footprint question: task-587 (J2).
- The other form's section omits these: concepts, side picture, by-law list and by-law values, o3 unit area and the Most space tag. task-579 AC #25 holds the J3 text. o4 is already per form; only o3 unit area is owed. Keeping the value on tie lots is not built (smallest correct change).
- The footprint line is identical in both forms on all 3,599 o3 and o4 lots, so no test or picture check uses it to show the toggle works; the question goes to task-587 before its recompute.
- Per-form unit area and per-form by-law list: a later record-shape card.

Owed lines are written by the orchestrator: J1 is task-575 AC #31, J2 is task-587 AC #8, J3 is task-579 AC #25. All three are written.

### Files-line section

RR-1395 verbatim (MORNING-DECISIONS.md:7573):

The plan review tool refuses task-586's plan because two generated golden folders (src/tests/fixtures/report-page/ and src/tests/fixtures/surfaces/report/) are reached from its source files and a not-changed line cannot cover a generated folder (plan-prep dry run 1, ~/Buildo-scratch/mcbylaws/card586/plan-prep-dry-1.txt). A tool refusal is final and its remedy is the Files line. Decided: both folders go on task-586's Files line as "listed for the tool, must not change": the plan requires both capture checks green and git diff --exit-code clean on the two folders and the landing sample at every commit, and a changed byte there stops the lane for a grounder. The folders are also on the running task-578's Files line; since task-586 changes no byte in them the two lanes cannot conflict there. The alternative (wait for task-578 to fold) would idle the side lane. Undo: take the folders off the line and wait for task-578.

Confirmed by Plan-Grounder-Q5 (G1): the goldens cannot move because buildPage, the page table and pageViewOf are not edited.

Tests E3 listed:
- mobile/__tests__/schemas.test.ts and src/tests/report-categories.logic.test.ts read the page schema and stay unchanged.
- customer-report-read, parcels-lookup-page, report-pictures, factories.ts and report-lotset-mirror are named below.

### Readers block (changed: the 14 Files entries; not changed below)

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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-24 taken on the board at lane launch (lane mcroof586, worktree /Users/brettpreston_macmini/Buildo-wt-mcroof586, branch wf2/mcroof586), RR-0240

2026-12-24 C0 (lane mcroof586): the prereg for round 315 (rules: the two RULED register rows for a dropped-whole entry and an empty list giving no part, each read RULED at parent 33b039f63 by cite-parse isRuled), the panel record and the launch review context context-r2.md, committed alone with this card (the 37cacb439 form). CoA totals copied by script from the round 313 prereg (the newest round on this tip). Launch head 33b039f63.

2026-12-24 C0b (lane mcroof586): red proven by a refused commit attempt with only the two test files and this card staged (source at the C0 tree); the RF-6 GUARD is green there and is locked by a scratch mutation (roof_forms attached to every lookup body in the envelope) shown red and reverted. Deviation from the plan's C0b contents, ruled by Commit-Form-Grounder-586 (RULING A; the pre-commit related run refuses a staged red test, standing rule 18): the landed C0b holds only docs/reports/red-evidence/MF-171/ and this card; the two test files land in C1 with the six source files.

2026-12-24 C1 (lane mcroof586): the six source files and the two test files, green through the pre-commit related run; evidence docs/reports/red-evidence/MF-171/c1-green.txt (the nine-item self-check, both golden capture checks current, git diff --exit-code clean against the launch head 33b039f63). Choices within the plan, recorded: the other form recomputes every value of the section bound to its size field (this includes the Option 4 Suite Size badge, which reads the headline size row's confidence; with no confidence word it sends none); the picture read arguments come from the flow (one const for both calls), so report-page.ts imports readOptionPictureSet and sceneFactsOf from pictures.ts and logWarn from the logger (no signer or label import there); every caught failure is one warn (RF-14 asks one warn), so logError is not imported. The golden tools count 56 page goldens and 72 surface goldens today (AC #2 names 40 and 32); all are byte-identical.

2026-12-24 RR-1398 (operator ruling, MORNING-DECISIONS.md RR-1398). Asked: "Do you want the flat roof figures shown on those 86 lots?" Operator, verbatim: "yes". Ruled: on a pitched B lot (title pitched, fit none; o3 84 lots, o4 2 lots) the roof_forms member is sent with the flat form's own section, scene and picture; the pitched form's detailed figures stay Not yet available (RR-0741 stands). This reverses Design rulings A1 and A2 of the plan ruling for pitched B only; no word, two words, an unknown word, no pairing key, the headline row not computed, or neither form stored still give no member.
2026-12-24 Shape of RR-1398, ruled by a separate grounder (Pitched-B-Shape-Grounder, read-only, sonnet; lane record GROUNDER-RR1398.md): the entry gains one closed member title (flat or pitched, the roof word the page draws, the pressed chip) and shown widens to flat, pitched or none (none = pitched B). Member rule: in the shown set, and either fit flat or pitched with that form stored (title equals shown), or fit none with title pitched and the flat form stored; on fit none the pitched form is forced not stored, so it is the all-null stored false entry (F1 unchanged: stored false means section, scene and picture null). The validator and the strict schema share one rule: shown none needs title pitched, flat stored and pitched not stored; else shown equals title and that form is stored. The flat section on pitched B carries gfa_flat_m2 (smaller than the headline), Most space false and the B1 omissions unchanged. Plan lines replaced (prior text kept above): Design ruling A1 "pitched B (title pitched, fit none) gives no member" and A2 "shown is closed to flat or pitched; no title member". AC #1's no-member list no longer names pitched B (dated here; the AC text is the card's, left as written, read with this note). RF-3b holds for flat and pitched A only; pitched B gets its own size case. The phone side is task-575 #32 (owed, not this card's to edit).

2026-12-24 C1b (lane mcroof586): RR-1398 built in project.ts, report-page.ts, core.ts, types.ts and pictures.ts (comment), with the test cases red in b3c2a0796; evidence docs/reports/red-evidence/MF-171/c1b-green.txt (goldens byte-identical to the launch head). One addition the grounder named beyond the minimum: the strict schema now checks the shown-stored rule (superRefine), so it agrees with the closed validator.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
BUILT (lane mcroof586, 2026-12-24). Commits: C0 1dcba0a10 (prereg round 315, panel, review context); C0b 3e1aab628 (red evidence: the refused attempt, the RF-6 guard green and its scratch mutation red then reverted; ruling A of Commit-Form-Grounder-586); C1 3525b51d5 (six source files and the two test files; hook tail 68 files, 2,428 tests); RR-1398 red b3c2a0796 and C1b fa43d1912 (the pitched B member: title member, shown none, one condition; hook tail 68 files, 2,431 tests); review inputs 1d4f4c535; grounder file 5e70eabd2. Measured review-diff size: 7,318 after C0, 13,092 after C0b, 88,846 after C1, 101,005 after C1b (stop 120,000). Station PASS 3525b51d5 and PASS fa43d1912. Goldens: both capture checks current (56 page goldens and the landing sample; 72 surface goldens, 0 stale) and git diff --exit-code against the launch head exit 0 at C0b, C1, C1b and close (goldens-close.txt); AC #2's counts 40 and 32 are older counts. AC #1 is read with RR-1398: pitched B now gets a member (flat form only); every other no-member case stands. AC #3: task-575 AC #31 is present on this tree; the RR-1398 phone line (task-575 #32) is on the board, newer than this lane's tree, and still names shown where the pressed chip is now title (Pitched-B-Shape-Grounder; the orchestrator's card). Output review, single form, Output-Reviewer-586-R1: 3 LOW confirmed (review#1 pile, review#2 and review#3 wontfix), 2 dropped; --outcomes checked 3 ids. Nothing seen on a device (server only); no database run on this card. Principles served: data-driven and fail closed (the member rule reads stored rows and the shown set, never an id), no-value-sends-no-part (fe.68), closed schemas (fe.67).

Review round 1: 0 fixed, 0 task, 0 ruling, 2 wontfix, 1 pile; grounder docs/reports/lanes/2026-12-24/mcroof586/GROUNDER.md; triage docs/reports/lanes/2026-12-24/mcroof586/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
