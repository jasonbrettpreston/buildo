---
id: TASK-521
title: 'The summary section: the This-lot box and the phone options sheet'
status: BUILT
assignee:
  - '@lane-mcreport521'
created_date: '2026-12-07T17:02:00Z'
updated_date: '2026-12-09T00:54:00Z'
labels:
  - LANE-REPORT
  - McFrontend
  - PLAN-NEEDS-REFRESH
milestone: m-3
dependencies:
  - TASK-518
  - TASK-519
  - TASK-522
references:
  - docs/reports/reviews/task-521/GROUNDER-PLAN.md
  - docs/reports/reviews/task-521/TRIAGE-PLAN.md
  - docs/reports/reviews/task-521/seat-integration-1.md
  - docs/reports/reviews/task-521/seat-reality-check-1.md
  - docs/reports/reviews/task-521/seat-regression-1.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-08/mcreport521/REPORT.md
  - docs/reports/lanes/2026-12-08/mcreport521/GROUNDER.md
  - docs/reports/lanes/2026-12-08/mcreport521/TRIAGE.md
priority: medium
type: build
ordinal: 1011
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Card M (MF-126), the summary-section card. The operator asked for cards cut by section (RR-0864). The orchestrator's reading recorded at RR-0871 puts this box and sheet on this card. task-518 retagged the two gap rows to this card: report-page.json:81 (RR.2, This lot box) and :87 (OS.1, Phone options sheet). These are the only rows tagged task-521; no row tagged task-521 is left without a home. The dead task-75 (right rail and options sheet) is carried only where draft v3 draws it.

type: build

What a person sees:
- Wide web, 1100 px and wider (today only in the admin report preview; the live web report route still refuses every lot until its switch lands, parcel-tool/[parcelId]/page.tsx:17-20):
- the page gets a second column on the right with a sticky box (v3 B-current.html:270-278, :1585-1595);
- the box shows "8 Possibilities" with one row per drawn option (Option N, its name and its Max build line, the same texts as the summary at the top);
- under it, "This lot": Lot size, Frontage × depth and Zone, each lot value part equal to About this lot's value part (the City lot record line stays only in About this lot; a long value wraps under its label in the box), then an "All lot details" link to About this lot.
- The summary at the top stays at every width: v3's cover summary (:1087) is not hidden at 1100.
- Phone app, once a report is drawn:
- the address in the top bar becomes a button (v3 :1079);
- tapping it opens a bottom sheet titled "8 Possibilities" listing the drawn options with a Close button (v3 :2079-2085);
- Close, a swipe down, a tap on the backdrop or the Android Back button closes it.
- While the report is still loading, the address is plain text.
- Layout:
- 375 px phone: the sheet is full width; its list scrolls within 60 % of the screen height (v3 :71); Close and the bar button are 44 px targets; the address stays on one line in the bar.
- Tablet (phone app): the same sheet. Web from 768 to 1099 px: unchanged, one column, no box and no sheet.
- Web at 1100 px and wider: the report column (430 px, as built) plus the 320 px box, 64 px apart (v3 :270 column-gap var(--s8)), the box sticky 24 px from the top.

Scope:
1. Page table (report-page.json), summary section, after the eight option items:
 - list.heading, element RR.2, content summary.possibilities "{count} Possibilities", filled with the same count as the summary heading;
 - lot.heading, content summary.lot_h "This lot", element RR.2;
 - eight lot parts: lot.label F2, F3 and F4 and lot.value F2, F3.1, F3.2, F3.3 and F4, each with the element id of the About this lot part it shows. Each carries from: lot (the id of that section) and ref, the role of that part (row.label or row.value), and no option, field or content, so it is found by the pair (ref, its own element id), which is unique in About this lot, and no value is copied (FE-18);
 - lot.all, content summary.lot_all "All lot details", element RR.2;
 - close, content summary.close "Close", element OS.1.
 - list.heading, lot.heading and lot.all carry RR.2, close carries OS.1, and the eight lot parts carry F2, F3, F3.1, F3.2, F3.3 and F4.
 - The summary vocabulary gains those six roles.
 - The RR.2 and OS.1 owed entries are removed.
2. core.ts: a table part with from is allowed only in a summary section, from names a section of kind lot_facts and ref a role of that kind (else RR-PAGE); it is built as kind ref with ref, no option and no new key, and the resolve loop, before its p.option === undefined copy, fills its text from the one built lot part with that role and element id (none or two: RR-PAGE; a null lot value is that part's own dash). assertPage rule text, replacing 'a ref part is only in a summary section and names its option and role (FE-41)' with 'a ref part is only in a summary section and names its ref; an item. ref names its option; a lot. ref names no option and its text equals the text of the one part of the lot_facts section whose role is its ref and whose element id is its own (FE-41, FE-18)'. The readers (ReportPage.tsx, the ReportBinding.tsx summary case, storyRowsOf) already take item ids only from parts that have an option, so the eight items and the count stay eight and none is edited.
3. The element-id pattern of report-page.schema.json admits the two-letter ids RR.2 and OS.1 by adding [A-Z]{2}[.][0-9]+ after task-522's widening; RR.2 and OS.1 are already in BRIEF_IDS (report-page.logic.test.ts), so no id is added to that list, and RR.1 is not an id of the page table.
4. Web (ReportPage.tsx): the right-hand box at 68.75rem (1100 px) and wider, drawn from the summary parts. One SummaryItem function component in ReportPage.tsx draws an option item for the summary and for the box. About this lot gets the anchor id "lot".
5. Phone:
 - ReportBinding.tsx builds the sheet as a new member options of the object reportProps already returns (reportProps keeps its three parameters and no export is added), from the summary parts; UNSHOWN gains a summary entry for lot.heading, lot.label, lot.value and lot.all with whenPending false; the page tree's summary case marks list.heading and close used (P.mark) while the options tree places them; the golden totality check (T1) runs over the page, sheet, detail and options trees;
 - the bar's address becomes a button (accessibilityHint "Show all options", from v3's own words at :1079);
 - ReportPageHost.tsx holds a flag optionsOpen (set by open_options, cleared by close_options, by Android Back and whenever the view is null); the Options sheet is mounted only while optionsOpen and trees.options exist (the detail-sheet pattern), with enablePanDownToClose (swipe down), the shared backdrop with pressBehavior close (backdrop tap) and onClose close_options; the BackHandler effect joins optionsOpen to its guard and dependency list and closes it first, before the lot-size sheet and the detail; tests find the sheet by testID report-options, never by UNSAFE_getByType(BottomSheet); cases: closed, no listener; open, one listener that closes it and is consumed; with a detail sheet open Back closes only the detail; onClose, a backdrop press and a swipe down each close it (the form of reportPage.behaviour.test.tsx where the swipe or backdrop is the onClose call); a null view clears the flag;
 - SurfaceRenderer.tsx gains the open_options and close_options actions.
6. Spec 135: a dated note on the FE-41 row (prior text kept) that quotes verbatim both of the operator's rulings, RR-0867 item 3 and RR-0794, and states the departure from D-4 as the lane's reading (plan section 1). Spec 136 is regenerated.
7. Regenerated in the work commit: report-presentation.json, report-v2.decl.json, the schema reference page and sample, the 72 report goldens, the page goldens, the phone page views, the phone slice, and the landing fingerprint.

Not in scope:
- What task-518, task-519, task-520 and task-522 hold. A units switch (card 75).
- Option thumbnails in the box or sheet (A4, task-485).
- The web address bar, top bar and tab bar, and a web options sheet. The report page table has none of these and no gap row (named below).
- Tapping a sheet row to jump to its option (Question 2, ruled: text rows with Close to return).
- The bar chevron if the operator answers no to Question 1 (PENDING; the recommended default is built meanwhile, plan Questions).

Dependencies:
- task-518 folded (the parent); task-519 and task-522 fold before this card.
- Spec 99 sections 6.5 and 8.3 (render gates), carried by that test (reportScreen.gateStability.behaviour.test.tsx).
- After the push. No database data run.

Element ids delivered: RR.2, OS.1.

Files: backlog/tasks/task-521 - The-summary-section-the-This-lot-box-and-the-phone-options-sheet.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-126-1.json, docs/reports/panels/MF-126.json, docs/reports/red-evidence/MF-126/, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-page.schema.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/_schema/bindings.json, scripts/surfaces/report-page-capture.ts, src/lib/surfaces/report/core.ts, src/components/report/ReportPage.tsx, src/components/report/ReportPageToggles.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/constants/reportPage.ts, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.sample.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/reports/generated/rule-lists-by-kind.md, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/report-sheet-a11y.ui.test.tsx, src/tests/surfaces/report-colours.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/report-schema.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, mobile/src/components/surfaces/BuildAnimation.tsx

Rulings (verbatim, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md):
- RR-0864 (:4589): "If we need multipl cards - let's build it by section - summary, lot information, section 1 etc."
- RR-0867 (:4599) item 3: "3. scope - yes". Ruled there: scope = what v3 draws plus later rulings.
- RR-0794 (:4170): "obviously the current one - which we worked on and perfected ... it also has all the fields" (draft v3, pub-v3/B-current.html).
- RR-0871 (:4607): "A lable the lane and priority aw aell as everything else and ensure it runs after the parent task." The summary box and the phone sheet moving to this card is the orchestrator's reading recorded there, not the operator's words.
- RR-0903 (:4698): "We want test a working report within the next few days?" Reading: this card adds nothing to the path to a working report and blocks nothing on it.
- Protected files (Spec 135, the panel, the report goldens): the planner-check grounder ruled the sign-off already given for the three split plans by RR-0866 and RR-0867 item 1 (RR-0664 form, :3398). Dated note of 2026-12-07 on this card.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 In the admin report preview (web target) at 1280 px, a sticky box on the right shows "8 Possibilities" with eight option rows, and "This lot" with Lot size, Frontage × depth and Zone. Each lot value part equals About this lot's value part (the City lot record line stays only in About this lot; a long value wraps under its label in the box), and "All lot details" moves to About this lot. An option that is not evaluated shows Option N, its name and Not yet estimated, with no Max build line, in the box and the sheet, as in the summary. The two captures are recorded.
- [x] #2 Below 1100 px the web page is as before (one column, no box); the summary stays at the top at every width.
- [x] #3 On the phone, with a report drawn, tapping the address in the bar opens "8 Possibilities". The sheet lists the drawn options with the summary's texts; Close, a swipe down, the backdrop or Android Back closes it. On loading screens the address is not a button.
- [x] #4 A hidden option is in neither list nor the count. A lot value with nothing stored shows the dash in the box, as in About this lot.
- [x] #5 The gap table no longer lists "This lot box" or "Phone options sheet": two fewer rows, gaps and rows with a task (re-derived at launch).
- [ ] #6 Canaries a to f pass (fe.15).
- [ ] #7 Every named test went red, then green; the station suite passed; the review ran in at most two parts of about 80,000 characters, or the size ruling is recorded.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [x] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-521-v4 (all cites read at a54c4f006; board head 6a7d848e8 differs only by docs/reports/reviews/task-485/GROUNDER-PLAN.md; folds F1 to F24 of docs/reports/reviews/task-521/GROUNDER-PLAN.md, round 1, folded as the grounder's fold sentences say). Files that the running lanes mcreport522 (task-522) and mcphone523 (task-523) change are cited by content, never by line.
The grounder's objection rulings E1, E2, E4 and E5 (mcreport521/grounder-objections-v3.txt) supersede these clauses of the placed fold text in GROUNDER-PLAN.md: E1 the F7 clause "added to COMPONENTS in SurfaceRenderer.tsx" (regression#5) and the same clause in the F17 files list; E2 the F18 sharing wording; E4 the F9 ordering words "before C1 is closed" (mobile-99-p2#7); E5 the section 6 bar chevron line placed under F13. E8 adds one clause to the F24 Not moved line.
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

Known traps block:
1: not applicable, RR.2 and OS.1 leave the owed list in the one work commit C1, so E-GAP, TG4 and the shadow count are each re-pinned once, in C1 only.
2: applies, the Files line (edited once by fold F17) and C1 Regenerate: each generated output is listed with its generator (seed, report-schema, report-capture, report-page-capture, the props tool, emit-mobile-surfaces, the handbook generator, rule-lists page).
3: applies, C1 and C2: messages name rows in words and use FE ids only for rules the prereg holds; no M-, LC-, R-, INV- or BOOT- token; trailers Task: task-521 and McFrontend-Task: MF-126.
4: applies, files task-522 changes are cited by content only, no line (section 0 and Findings); task-523's files (surface-conformance.logic.test.ts, bindings.json, StaticBinding.tsx, census/web-product.json) are cited by content too; every other cite was read at a54c4f006 and every number is re-derived by grep at launch.
5: applies, C1: no response key is added (parts are content or ref), so response fixtures and landing fills are unchanged; page goldens, phone views and the landing fingerprint are rebuilt by the capture.
6: not applicable, the change adds no file under any chk3 component glob; the box and the sheet are drawn inside the existing renderer, host and toggle files.
7: applies, section 3: every test turned red and every count or exact-list pin is listed by file and test name (by line only in files no running lane changes), and each such file is on the Files line (fold F17 adds report-colours.logic.test.ts and report-sheet-a11y.ui.test.tsx).
8: applies, section 4: the box values are the lot section's parcels parts, read per page build; the phone sheet's open flag is host state, set by the bar tap, cleared by any close and whenever the view is null (fold F6).
9: applies, C1: the phone props member is written by the lane's copy of the props tool (mcreport518/tools/props.ts); the copied props.ts gets REPO set to the mcreport521 worktree before write mode and rewrites only page_all_null, page_no_ad, page_not_evaluated, page_option_hidden and page_v21; every other golden member is written by report-page-capture.ts or report-capture.ts.
10: applies, the Description: the Files line is written once and never repeated in this plan.
11: applies, C0 and C2: the prereg and its round claim are written once in C0; the panel is first written in C1 and finished once, last, in C2.
12: applies, the Description layout lines and section 5: 375 px phone sheet and bar, tablet and web under 1100 unchanged (root class at 375 and 900 px equal to today's, fold F8), the box at 1100 and wider.
13: applies, section 5 and 6: every new word is v3's, with its line (:1079, :1587, :1591, :1593, :2084); 'Show all options' is the plan's capitalisation of v3's (show all options) at :1079; a null lot value shows About this lot's own dash, never a sample.
14: applies, section 6: v1's items and dead task-75's rail and sheet are built here or named in the not-built list with a reason.

0. Order and launch check
- Time: GUESS two lane days. (plan-protocol section 5, item 5)
- Launch after task-519 and task-522 fold. Most cites below are in files they change, so re-derive each by grep at launch:
- report-page.json, core.ts, ReportPage.tsx, ReportBinding.tsx, reportPage.ts, page-text.json;
- report-page.schema.json (task-522 rewrites its brief pattern);
- the report-page logic and ui tests, report-schema.logic, both phone tests, surface-conformance (task-522), report-page-capture.ts (task-519), Spec 135 and Spec 136.
- Not moved by them: ReportPageHost.tsx, SurfaceRenderer.tsx, the phone content file, src/app/api/parcels/lookup/types.ts, draft v3.
- Launch grep: `git grep -n -F -e '"RR.2"' -e '"OS.1"' -e summary.possibilities -e open_options -- scripts src mobile`. Expected: the two owed entries only (the report-page.json owed entries with brief RR.2 "This lot box" and brief OS.1 "Phone options sheet", both task-521) and no part. STOP if task-518 is not folded.
- Running at launch: task-522 (mcreport522) shares report-page.json, report-page.schema.json, report-presentation.json, page-text.json, report-v2.decl.json, core.ts, ReportPage.tsx, ReportBinding.tsx, reportPage.ts, Spec 135, Spec 136, the schema page and sample, the landing sample, both fixture folders and six test files (report-page.logic, report-page.ui, report-schema.logic, surface-conformance, reportPage.behaviour and reportScreens.golden); task-523 (mcphone523) shares surface-conformance.logic.test.ts and scripts/surfaces/_schema/bindings.json; task-520 (not running) shares core.ts, ReportBinding.tsx and the same six test files; task-502 and task-188 are closed and wait to fold and share nothing on the Files line. Fold order: task-522, then task-520 and task-519 in the orchestrator's order, then task-521; the card's dependencies gain TASK-519 and TASK-522.
- The plan is amended now and not re-based after task-522 folds, because every number is re-derived at launch.

1. Rules (quoted; Spec 135 and 136 by row id, because task-522 changes them)
- FE-41 (Spec 135, row FE-41): "every item is a reference ... never a copied value ... It shows at the top on every target; the wide-web rail is NOT in this row." The row's D-4 reads: "summary at the top on every target; the wide-web rail is not in this row."
- The dated note (C1) is a record under the FE-41 row (prior text kept). It quotes verbatim RR-0867 item 3 ("3. scope - yes", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4599, given on the page "Report gaps and the task that owns each", which is generated from the owed list that holds RR.2 This lot box and OS.1 Phone options sheet) and RR-0794 ("obviously the current one - which we worked on and perfected ... it also has all the fields", MORNING-DECISIONS.md:4171).
- It says the rail was left out of the row on 2026-11-14 as recommendation (a) now and (b) later, and that these later rulings put the rail and the phone sheet in scope.
- It states the one departure from D-4 (b), one render of the section: the box draws the same summary parts a second time beside the top summary, as draft v3 does (:1087 keeps the cover summary at 1100), with the lot rows read as refs (no second section, no copied value, FE-18), because a summary moved by CSS carries neither the This lot block nor the 8 Possibilities heading.
- It labels that reading as the lane's, not an operator word.
- The lock stays report-page.logic.test.ts.
- fe.18 (Spec 136, fe.18, the Q-MF3 binding rule): refs only, no new field.
- fe.31 (Spec 136, fe.31): "Every build reuses existing components, bindings and patterns."
- fe.34 (Spec 136, fe.34): one page contract.
- fe.36 (Spec 136, fe.36): "local state is disclosure only; a navigating pressable has a role and a name". The sheet is disclosure; the box links are hash routes.
- fe.45 (Spec 136, fe.45): device state may stay client-side.
- fe.57 (Spec 136, fe.57): 44 px targets.
- fe.61 (Spec 136, fe.61): one class table, the report-* tokens; the box look names bg-report-card, shadow-report-card, border-report-line, text-report-ink, text-report-soft and text-report-muted (src/app/globals.css:92, :94, :95, :96, :110, :125).
- Spec 137:209: about 80,000 characters per review part, two parts at most.

2. Findings (cites read at a54c4f006; files of running lanes by content)
- F1. v3 has no `.glance` element. The rule at B-current.html:299 hides a v2 class; the cover summary (:1087) shows at every width. So v1's "the summary hides at 1100" is wrong, and the built summary stays.
- F2. v3 draws the address bar only below 768 px (:248). The web report has no bar, and its route refuses every lot (src/app/(maxbld)/parcel-tool/[parcelId]/page.tsx:17-20). The OS.1 owed entry in report-page.json reads "the 8 Possibilities sheet with Close on the phone". So the sheet is the phone's.
- F3. summary.heading reads "{count} options" (report-presentation.json, key summary.heading); v3's box and sheet read "8 Possibilities" (:1587, :2082). A new page text is needed with the same count fill (core.ts, the summary resolve loop's `spec.fill === 'count'` branch; fold F18 corrects the v2 cite, whose line was the option lookup `drawn.get(p.option)`).
- F4. Refs can only point at option sections today: core.ts's page-table check refuses a ref part with "a ref part names an option section id" and "ref ... is not a role of the option kind". A lot row is several parts with one role, joined by element id (ReportPage.tsx, the `ofRow` helper matching `brief` or a `brief.` prefix). So a lot ref must match on role and element id together.
- F5. The lookup route checks every page part with a strict schema (src/app/api/parcels/lookup/types.ts:162-176), and the page server code parses through it (src/lib/parcels/report-page.ts:71). Any new key in the built page would break every lookup. So `from` lives in the page table only, and the built part is a plain ref.
- F6. The element-id pattern `^[A-H][0-9]+([.][0-9]+)?$` (report-page.schema.json, the `brief` pattern) refuses RR.2 and OS.1. task-522 widens it for R+15 and B9.14.1 (its card: "the page schema brief pattern widened for R+15 and B9.14.1"). This card adds `[A-Z]{2}[.][0-9]+` after that.
- F7. The landing rebuilds its summary as the heading plus the items (report-page-capture.ts:119, :127, a task-519 file, re-derived at launch), so parts after the items are dropped. C1 says this in the code: the landing draws neither the box nor the sheet, so its view and its three option rows (src/lib/surfaces/maxbld-landing.ts optionsView, :142) are unchanged.
- F8. The phone tests find the Add lot size sheet with `UNSAFE_getByType(BottomSheet)` (reportPage.behaviour.test.tsx, three uses: sheetIndex, the sheet props and the onClose call "a swipe down or a backdrop tap"). A second sheet that is always mounted would break them. So the options sheet follows the detail-sheet pattern (ReportPageHost.tsx:130-143): mounted only while open.
- F9. The phone summary has no jump (ReportBinding.tsx, the summary case comment: "Mobile shows text only: no jump yet (no scroll host)."). The sheet rows follow it (Question 2, ruled).
- F10. The bar title is a Text drawn only with an address (ReportBinding.tsx, backProps: `node('Text', { key: 'title', testID: 'report-title', className: L.barTitle, numberOfLines: 1, role: 'heading' }`). The closed phone icon table has no down chevron (mobile/src/components/surfaces/SurfaceRenderer.tsx:35). Adding one is ruled per icon, in the RR-0575 form (MORNING-DECISIONS.md:2969).
- F11. The box values are the lot section's own texts: F2 lot.size "3,057 sq ft · 284 m²" (both units, rule area_sqft_m2_dot) and lengths by len_ft_m_paren. v3's box (:1592) shows sq ft only and metres only. The ref wins (FE-18; RR-0706 "They all get the same treatment even the About the Lot", quoted in the report-page.json $comment).
- F12. The landing note in StaticBinding.tsx (task-523 file) records that a `min-[1081px]` step was never generated beside `sm:` ("the 1081 step was never generated: two columns at 1440"). So the box breakpoint is written in rem (`min-[68.75rem]:`), the unit of the theme breakpoints. The capture check is in section 5 (fold F9).

3. Commits, tests (red first) and pins
- C0, records only: prereg-MF-126-1.json alone with this card file.
- Claims the round and the id at launch; rules FE-18, FE-31, FE-34, FE-36, FE-41 (all RULED).
- C1, the work commit. Red first: the tests below plus this card file are staged alone and refused by the pre-commit related run. Red evidence: docs/reports/red-evidence/MF-126/summary-box-red.txt.
- The phone tests are outside the web pre-commit related run, so the lane runs them red by hand before the C1 code, with the tests staged alone: from the mobile folder, npx jest __tests__/reportPage.behaviour.test.tsx --ci and npx jest __tests__/reportScreens.golden.test.ts --ci; the failing output of both is saved in docs/reports/red-evidence/MF-126/summary-box-red.txt beside the web red; their green is the same two commands after C1, then the station. Only a phone file the lane cannot run red gets a dated deviation note on the card that quotes task-518's note deviation 4, the task-503 form, in full.
- Web red and green, per file: npm test -- src/tests/surfaces/report-page.logic.test.ts, then the same with src/tests/surfaces/report-page.ui.test.tsx, src/tests/report-schema.logic.test.ts and src/tests/surfaces/surface-conformance.logic.test.ts; the pre-commit related run refuses the red commit.
- Tests written first:
- report-page.logic.test.ts:
  - the box parts are refs to the lot's built F2, F3, F3.1-F3.3 and F4 parts, with equal text;
  - "8 Possibilities", and "7 Possibilities" with o2 hidden;
  - a lot with no stored lot size, frontage, depth or zone builds the dash for each box lot part, equal to About this lot's part;
  - RED plants, each refused with RR-PAGE: a lot ref whose text differs, a lot ref naming an element id the lot section lacks, a from outside the summary, a from that is not the lot_facts section, a lot. ref that carries an option, and an item. ref with no option (kept);
  - the widened pattern: RR.2 and OS.1 pass; RR, R.2 and RRR.2 fail;
  - no row reads task-521 (the twin of the existing "no waiting part or owed entry of the page table reads task-518" case).
- report-page.ui.test.tsx:
  - the box (data-rail, no data-section) shows the heading, eight links #o1 to #o8 and the three lot rows whose value parts equal About this lot's;
  - the box's eight rows have the same text and href as the summary's eight items, row by row;
  - All lot details points at #lot, which is the lot_facts section;
  - the class strings carry `hidden` and the `min-[68.75rem]:` forms;
  - the root class string at 375 px and at 900 px equals today's (fold F8, section 5);
  - every box link is min-h-11;
  - a summary with no list.heading draws no box;
  - the box shows that dash and no sample value;
  - 375 px: the box is not drawn there and the column is unchanged.
- report-sheet-a11y.ui.test.tsx: one case, the box links are inert while the Add lot size sheet is open (fold F10, section 5).
- surface-conformance.logic.test.ts, "MF-48 RED (in memory): the host list admits only its listed packages, and only for the listed host": the expected RED list under the changed gorhom import gains a BottomSheetScrollView line (`COMPONENTS.BottomSheetScrollView is not an imported library part`; objection ruling E1).
- reportPage.behaviour.test.tsx:
  - the bar address is a button only on a drawn page; the press opens the sheet (testID report-options) with eight rows whose texts equal the summary's;
  - the host cases of fold F6 (Description scope 5): closed, no listener; open, one listener that closes it and is consumed; with a detail sheet open Back closes only the detail; onClose, a backdrop press and a swipe down each close it; a null view clears the flag; the sheet is found by testID report-options, never by UNSAFE_getByType(BottomSheet);
  - a 375 px case in the reportChecked.behaviour.test.tsx:77 form, asserting the title Text still has numberOfLines 1; the empty-summary case asserts no Button (fold F5, section 5);
  - the Close pressable carries the cancel class with min-h-[44px] and the bar button carries min-h-[44px]; the box links keep min-h-11 in the ui test (fe.57, Spec 90 section 9);
  - the action-table case ("each REPORT action calls its callback with exactly its arguments") gains the two actions.
- reportScreens.golden.test.ts:
  - the both() helper includes the options tree (the golden totality check T1 runs over the page, sheet, detail and options trees);
  - backProps(true, null, true) passes the layout and text checks beside the existing back+title and track cases;
  - the lot.* roles are listed as not drawn.
- Pins found by grep, re-pinned in C1 with a dated comment giving the prior value:
- TG4 (report-page.logic.test.ts, "TG4 task-345: the ... owed entries by section", PINNED): baseline is task-522's end state plus whatever task-519 and task-520 add, re-derived by grep at launch; C1 moves it by two fewer entries, both from summary.
- E-GAP (report-schema.logic.test.ts, the "Report gaps by section" count line and row count): baseline is task-522's end state plus whatever task-519 and task-520 add, re-derived by grep at launch; C1 moves rows, gaps and rows with a task by two fewer each; NO TASK, retirements and not-a-gap unchanged.
- The web text-totality test (report-page.ui.test.tsx, "sections render in the page-table order, and every part text is on the page") skips role close (the phone's sheet), with a dated comment.
- The REPORT_RENDERER_PIN entry for ReportPage.tsx (surface-conformance.logic.test.ts): baseline is task-522's end state plus whatever task-519 and task-520 add, re-derived by grep at launch; it is re-measured, with a dated comment (the file's own rule: "a re-measure a plan names ... may raise a pin when the card itself adds hand-built elements").
- surface-conformance.logic.test.ts, the same MF-48 host RED test: the count of "is not an imported library part" lines goes from 5 to 6 (the `.length).toBe(5)` line), with a dated comment naming BottomSheetScrollView (objection ruling E1).
- src/tests/surfaces/report-colours.logic.test.ts: the count of shadow-report-card in the web file goes from 2 to 3 (:92) with a dated comment naming the box; the phone twin stays 2 (:98).
- The phone slice keys (reportPage.behaviour.test.tsx, the REPORT_SLICE case) follow SCREEN_CONTENT_KEYS, which gains options.hint.
- Kept green, unchanged:
- report-page.ui.test.tsx section-order case (the box carries no data-section);
- report-page.ui.test.tsx "MF-83 (FE-41) the summary on the page" (summary links and "8 options");
- web-landing.logic.test.ts:385-393 (the landing summary is unchanged);
- parcels-lookup-page.logic.test.ts (no new key in the built page);
- canaries a to f (mcfront-proof.infra.test.ts);
- mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx (its served-page state renders with isFetching true and false and must match; the bar button reads the page view the route already holds, never isFetching);
- mobile/__tests__/reportScreen.mount.behaviour.test.tsx, run and unchanged (its report-title queries stay on the Text);
- src/tests/non-null-assertion-comment.logic.test.ts (new code in ReportBinding.tsx, ReportPage.tsx and core.ts adds no non-null assertion without its comment; pins 5, 4 and 1);
- src/tests/surfaces/nav-by-route.logic.test.ts (open_options and close_options are disclosure actions, not in NAV_ACTIONS; the box links are href hash links);
- src/tests/surfaces/report-favourite.logic.test.ts (reportProps keeps its three parameters; the new actions are cases beside case heart);
- mobile/__tests__/reportChecked.behaviour.test.tsx (storyRowsOf returns 8 rows over a view that holds the lot parts);
- src/tests/surfaces/report-shell-fields.logic.test.ts (a lot ref has a ref binding and passes unchanged);
- Not moved: S-sbind 674 (sbindArm reads only the converted list; mobile_parcel_detail is in the report list, so the keys added to its content file are not counted), S-screen 148, MOBILE_HOSTS imports; the two quotes of C-2b 105 and C-8 213 in census/web-product.json and binding_web_report.descriptor.json are already stale and are left alone.
- C1 code, as section 1 of the Scope.
- Regenerate in C1, each with --check afterwards:
- node scripts/surfaces/_schema/seed-report-v2.mjs (presentation and declaration);
- node scripts/analysis/report-schema.mjs --write;
- npx tsx scripts/surfaces/report-capture.ts (the 72 goldens' fingerprint);
- npx tsx scripts/surfaces/report-page-capture.ts (page goldens, phone views, landing);
- the props tool (the phone props member, writing the new options member; REPO set as trap 9 says);
- node scripts/surfaces/emit-mobile-surfaces.mjs --write;
- node scripts/surfaces/generate-surface-handbook.mjs --write;
- node scripts/analysis/rule-lists.mjs page --check (--write only if the part count moves);
- node scripts/violations/generate-surface-registry.mjs --check and node scripts/analysis/report-fields.mjs --check, expected clean; the other generators' --check runs are proved by the related run and the station;
- npm run system-map is checked current: no file is added. If any of these moves outside the Files line, add the path by dated note (task-500 form).
- C1 records: Spec 135 FE-41 dated note (section 1); MF-126 panel first written; one dated note in the report-page.json and page-text.json comments.
- C2, records: before the station run, a 5 to 10 item self-skeptical PASS/FAIL checklist from Spec 135 FE-41 and the card's acceptance list, output before the tests run (Standards section 11); the two admin report preview captures (fold F9) and the 375 px sheet scroll check (fold F7), both in section 5; station pass, review round, panel finished, close.

4. Data sources: none new. Lot size, Frontage × depth and Zone are refs to the lot section's parts. Those bind the parcels columns lot_size_sqm, frontage_m, depth_m and zoning_zn_string (the declared field zone_label, report-v2.decl.json, source parcels:zoning_zn_string). They are read in the page producer's one parcels statement on each page build; a null shows the dash. The sheet's open flag is screen state in ReportPageHost: it starts closed on every visit (the host's own rule, ReportPageHost.tsx header; not a Spec 99 sentence) and is never persisted.

5. Layout
- Web root: `data-report-page` stays the outer grid. The sections sit in an inner column; the box is an `<aside data-rail aria-labelledby>` drawn `hidden` and, from `min-[68.75rem]:`, `grid sticky top-6 self-start max-h-[calc(100vh-48px)] overflow-auto`.
- Only when the summary holds a list.heading part, the root class gains min-[68.75rem]:max-w-[814px] min-[68.75rem]:grid-cols-[minmax(0,430px)_320px] min-[68.75rem]:gap-x-16 (every added utility carries the prefix; 814 = 430 + 64 + 320). A view without list.heading, such as the landing sample, keeps mx-auto grid max-w-[430px] gap-6 at every width. Tests: the root class string at 375 px and at 900 px equals today's, and the landing sample mounted keeps today's root class string (web-landing.ui.test.tsx slices at that element).
- The 1100 px step is written min-[68.75rem]: (v3 :270 and the card pin 1100; Standards 1.1 names only sm, md and lg, and lg is 1024), a dated exception recorded on the card. The repo has one recorded case of an arbitrary min step that was not generated (StaticBinding.tsx note, in px). So the lane takes two captures of the admin report preview on the C1 work tree before C1 is committed, at 1099 px (one column, no box) and at 1280 px (the box beside the column); C2 commits them in docs/reports/red-evidence/MF-126/. If the 1280 px capture shows no box, the lane stops and changes the classes to the form the repo does generate (max-[1099px]:hidden on the box) in C1, before C1 is committed.
- The Add lot size sheet keeps its containment: siblingsOf in ReportPageToggles.tsx (:24) returns, at each level from the dialog up to the data-report-page root, every element that is not the dialog or its ancestor, so the box is inert while the sheet is open and restored on close. report-sheet-a11y.ui.test.tsx gains one case that the box links are inert while the sheet is open; both files go on the Files line.
- Box look (v3 :271-277):
- card, rounded 24, padding 24 (p-6; v3 :272 var(--s5)), the card shadow (shadow-report-card, v3 --sh-2);
- headings 12/16 semibold uppercase in text-report-soft; rows 14/20 with row labels in text-report-muted and values in text-report-ink; link 44 px, 600 14/20;
- the list and This lot are 24 px apart, with a border-t border-report-line rule above This lot (v3 :274);
- All lot details ends with v3's chevron (:1594), an inline aria-hidden svg drawn as the heart is (ReportPage.tsx). Nothing else is added.
- The look names the report tokens: bg-report-card, shadow-report-card, border-report-line, text-report-ink, text-report-soft for the 12/16 uppercase headings and text-report-muted for row labels (fe.61).
- Phone sheet: the host's BottomSheet with the existing backdrop and colours. The body uses the sheet class (reportPage.ts, `sheet`) and the title class (`sheetTitle`).
- The host wraps the options sheet body in a BottomSheetScrollView, imported from @gorhom/bottom-sheet in ReportPageHost.tsx and added to that file's own COMPONENTS table and to mapping.mobile.REPORT_HOST in scripts/surfaces/_schema/bindings.json; the SurfaceRenderer.tsx COMPONENTS table and mapping.mobile.SEARCH and REPORT are not touched, so the REPORT pin in reportScreens.golden.test.ts stays. It is capped with the class max-h-[60vh] (v3 :71) and holds the rendered options tree, which has no ScrollView of its own; Close scrolls with the rows, a named departure from v3 :2084 where Close sits below the list.
- C2 records a check at 375 px, on the simulator or a device, that a long list scrolls and that a swipe down on it still closes the sheet. If NativeWind does not resolve vh, the cap is the host's window height times 0.6 as a style (layout only, no report value).
- Rows use the summary classes (reportPage.ts, the summary item classes). Close uses the existing cancel class (`cancel`, which carries min-h-[44px]).
- The new bar Button (testID report-options-open, accessibilityHint Show all options, flex-1 min-h-[44px]) holds the existing Text node unchanged (testID report-title, numberOfLines 1, role heading, className barTitle).
- backProps draws the Button only for a drawn page whose summary holds a list.heading part and whose address is not empty.
- With no address, or with no summary (core.ts leaves it out when no option is drawn), the bar is today's plain bar and the sheet is not built.
- reportScreen.mount.behaviour.test.tsx is run and unchanged (its report-title queries stay on the Text).
- The 375 px case asserts the title Text still has numberOfLines 1, and the empty-summary case asserts no Button.

6. Not built (each named; no gap row is dropped)
- v3 web shell (address bar below 768 :1079, top bar from 768 :250, tab bar), the web options sheet route #options (:2131-2137), the 688 px and 736 px web columns, and the bar's "Option N of 8" while scrolling (:2125-2129). No gap row and not in the page table: gaps with no home, named for the board. The web route is not live.
- The built summary heading "8 options": v3's cover draws no heading. No gap row; named.
- Box and sheet thumbnails: A4, task-485.
- Units switch: card 75.
- Bar chevron: not built only if the operator answers no to Question 1 (the recommended default, built meanwhile, is in Questions).
- Jump on sheet rows: not built, ruled (Question 2).
- With no drawn option the summary, and with it the box, is left out (core.ts: "no drawn option, no summary (never an empty "0 options" box)"). About this lot still shows.
- Departures from draft v3, each named:
- The box rows are the summary's own item card (bordered, 12 px option label, 16/22 title; fe.31, one markup for both draws), not v3's .jlist.th row (borderless, 52 px, amber option line, thumbnail column, which waits for A4, task-485).
- The phone sheet keeps the host's sheet colour and 20 px radius and has no 480 px cap. Its title is the existing 18/24 (v3 20/26), and Close is the existing 15/20 dim cancel (v3 16/24 t2) (fe.31, one host sheet pattern).
- Standards 10.2: the scripts/ files edited are the report surface single-source declaration and its generated outputs, not how data enters the database; no migration and no pipeline script is touched.
- Question 2 is ruled, not asked (RR-0839): the sheet rows are text rows with Close to return, as the phone summary rows are (the summary case comment, no jump yet, no scroll host). Search quoted: MORNING-DECISIONS.md searched for scroll host, jump to and Show in the list finds no ruling; the MF-83 plan leaves the Show in the list scroll as a follow-up.
- From v1:
- "the summary hides at 1100" is dropped (F1);
- "below 1100 on the web the sheet opens" is dropped (F2);
- "heading reuses summary.heading" is replaced (F3);
- seed-report-v2.mjs leaves the Files line (it is run, not edited).

Acceptance:
1. In the admin report preview (web target) at 1280 px, a sticky box on the right shows "8 Possibilities" with eight option rows, and "This lot" with Lot size, Frontage × depth and Zone. Each lot value part equals About this lot's value part (the City lot record line stays only in About this lot; a long value wraps under its label in the box), and "All lot details" moves to About this lot. An option that is not evaluated shows Option N, its name and Not yet estimated, with no Max build line, in the box and the sheet, as in the summary. The two captures are recorded.
2. Below 1100 px the web page is as before (one column, no box); the summary stays at the top at every width.
3. On the phone, with a report drawn, tapping the address in the bar opens "8 Possibilities". The sheet lists the drawn options with the summary's texts; Close, a swipe down, the backdrop or Android Back closes it. On loading screens the address is not a button.
4. A hidden option is in neither list nor the count. A lot value with nothing stored shows the dash in the box, as in About this lot.
5. The gap table no longer lists "This lot box" or "Phone options sheet": two fewer rows, gaps and rows with a task (re-derived at launch).
6. Canaries a to f pass (fe.15).
7. Every named test went red, then green; the station suite passed; the review ran in at most two parts of about 80,000 characters, or the size ruling is recorded.
Questions: 1. Phone bar chevron: may the closed phone icon table gain one icon, the down chevron v3 draws beside the address (:1079)? This is the form in which the clock icon was approved (RR-0575). Recommended: yes. PENDING the operator's answer to Question 1: until then C1 builds the recommended default, a ChevronDown beside the address (an additive entry in the ICONS line of SurfaceRenderer.tsx, drawn as the Icon node the heart uses, aria-hidden); a no removes that entry and that node and leaves the bar button with the address and the spoken hint only.

Plan review round 1: 79 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-521/GROUNDER-PLAN.md; triage docs/reports/reviews/task-521/TRIAGE-PLAN.md
plan-compliance-inc-1#2 HIGH folded so the lane runs the
plan-compliance-mobile-98#1 HIGH folded the failing output o
plan-compliance-mobile-99-p1#1 HIGH folded Only a phone file th
plan-compliance-mobile-99-p2#1 HIGH folded npx jest __tests__/r
plan-compliance-ms-1#2 HIGH folded npx jest __tests__/r
plan-compliance-ms-1#3 MED folded min-[68.75rem]:max-w
plan-compliance-plan-protocol#1 HIGH folded Web red and green, p
plan-compliance-plan-protocol#5 MED folded the same with src/te
plan-compliance-surface-136#1 MED folded It labels that readi
plan-compliance-surface-136#3 MED folded from the mobile fold
plan-engineering-eng-all#2 HIGH folded their green is the s
plan-ux#1 MED folded until then C1 builds
integration#1 HIGH folded already take item id
integration#2 HIGH folded the count of shadow-
integration#3 MED folded a lot ref has a ref
integration#4 MED folded A view without list.
integration#5 MED folded task-523 (mcphone523
integration#6 MED folded the Files line (edit
integration#7 MED folded baseline is task-522
integration#8 MED folded Files that the runni
reality-check#1 HIGH folded which is unique in A
reality-check#2 HIGH folded the resolve loop, be
reality-check#3 MED folded the landing sample m
reality-check#4 MED folded (the declared field
reality-check#5 MED folded padding 24 (p-6; v3
reality-check#6 MED folded Its title is the exi
reality-check#7 MED folded UNSHOWN gains a summ
regression#1 HIGH folded assertPage rule text
regression#2 MED folded siblingsOf in Report
regression#3 MED folded It states the one de
regression#4 MED folded the lane takes two c
regression#5 MED folded The host wraps the o
regression#6 MED folded (testID report-optio
regression#7 MED folded open, one listener t
regression#8 MED folded the page tree's summ
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-521-v1 posted. Card F (task-518) measured too big for one card at the planner check (~/Buildo-scratch/lanes-20261207/mcreport518/grounder-planner-check.txt section 2). The operator ruled option A (RR-0871): Sides and the By-laws that apply list are task-520, which runs after its parent task-518; the This-lot box and the phone options sheet are task-521 under his section ruling RR-0864 (the orchestrator's reading, recorded in RR-0871). The grounder ruled the planner's other two questions answered (the protected-file sign-off by RR-0866 and RR-0867 item 1; the counts by draft v3, RR-0794 and RR-0867 item 3) and the retire switch settled by RR-0868 (nothing retired). The three plans were handed back together by the task-518 planner (planner-handback-v2.txt in the same folder). The card title is left as created, so the card file name on the Files line holds. Planning only: launches after task-345 folds (RR-0863), task-518 first.

DATED NOTE 2026-12-07 night (board record by the orchestrator): PLAN-521-v2 posted as the planner handed it back (read at board head 1df4b4432, task-518 folded at 0362782ac), replacing the v1 draft. No plan review has run on this text yet: the plan-prep review, the seats and a separate grounder come next (RR-0359). The planner's two questions (the phone bar chevron, RR-0575 form; whether sheet rows jump to their option) go to the grounder first (RR-0839); the plan builds without either. Launch order: after task-522 and task-519 fold (the plan's section 0).

DATED NOTE 2026-12-07 night (board record by the orchestrator): PLAN-521-v4 posted as the planner handed it back (read at board head a54c4f006), replacing v2. It folds F1 to F24 of the plan grounder's round 1 ruling (docs/reports/reviews/task-521/GROUNDER-PLAN.md, sha256 5bd025d1e0db, 66 confirmed, 37 rejected) and the grounder's rulings E1, E2, E4, E5 and E8 on the planner's objections (RR-0359). One question is pending for the operator (the phone bar down chevron, RR-0575 form); the recommended default is built meanwhile and a no removes it. Dependencies gain task-519 and task-522. A separate fold check of this text comes next, then the plan-prep post and the launch gate. Launch order: after task-522 and task-519 fold (RR-0921).

DATED NOTE 2026-12-07 night (board record by the orchestrator; a correction, prior text kept): the count in the PLAN-521-v4 posting note above is wrong. The plan grounder's round 1 ruling holds 79 confirmed and 24 rejected, not 66 and 37 (the grounder's own count error in its hand-back, corrected by the grounder at its fold check; the placed file was always right). The evidence commit a54c4f006 carries the same wrong count in its message.

2026-12-08 taken on the board at lane launch (lane mcreport521, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport521, branch wf2/mcreport521), RR-0240

2026-12-08 commit 0 (lane mcreport521): prereg-MF-126-1.json, round 264 (claimed in ~/Buildo-scratch/ids/round-264 by the lane by mkdir), committed alone with this card before any frontend path moves; its CoA totals are copied by script from prereg-MF-122-1.json (round 263, the newest prereg on this tip). No register row is taken (the next free id is unchanged). Launch head 430df22e1 (task-518, task-519 and task-522 folded; the launch grep finds only the two owed entries, report-page.json brief RR.2 and brief OS.1): the plan cites are launch-time pointers and are re-read at this head before use.

2026-12-08 dated note (deviation 5, the task-503 form, extended; lane mcreport521 reading for the phone half; the web half ruled by RR-0975; prior text kept): the plan's section 3 red steps could not be taken. The lane wrote the C1 code and the 8 test files together before taking red evidence, then (1) the web red step (HEAD copies of the 129 non-test files, tests alone staged, refused commit) and (2) the phone red run (npx jest from mobile/) were each denied by the permission classifier (reasons: Destructive or Unwanted Actions; Undermining Oversight). Neither was retried or reached another way (Spec 137 7.3). A tests-only commit now would run green, because the pre-commit related run reads the working tree that holds the code, so it would prove nothing; none was made. So red is BY READING, not run: docs/reports/red-evidence/MF-126/summary-box-red.txt names, per new or changed test, the assertion and the HEAD line it fails against (git show c177536af:<path>): 29 entries red by reading, and 3 plant tests also red at HEAD; the tests' own in-memory RED plants (the lot ref plants refused with RR-PAGE; the MF-48 host RED test) are listed apart. Five changed or new test cases would PASS against the HEAD code and are named there as not red: the kept item. ref plant (its prefix is the prior rule text), the close skip in the web text-totality test, the no-list.heading root case, the golden back+options case, and the both() options member. Phone files follow the task-503 correction note and task-518 deviation 4 (red by reading, green at the station). Web files: operator, verbatim, RR-0975 (2026-12-08, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5160), asked "task-521: web tests recorded as failing by reading, not by running? The grounder recommends yes (Sonnet-Route-R521).", answered "1 y 2y": web tests red by reading plus their in-memory RED plants, green at the pre-commit related run and the station, the record saying plainly they were not run red. Item 2 of the same answer: the output review runs in three parts, once, for this card only. Green: the pre-commit related run of the C1 commit for web, and the station run for web and phone. Also recorded: (6) the chevron Icon in the phone top bar is built by RR-0922 item 2 (operator, verbatim "2y"; ruled: the phone icon table gains the down chevron, task-521 Question 1, which is answered yes); Icon is added to mapping.mobile.REPORT (scripts/surfaces/_schema/bindings.json) and the REPORT mapping pin in mobile/__tests__/reportScreens.golden.test.ts gains Icon, a departure from the plan's words "mapping.mobile.REPORT are not touched, so the REPORT pin in reportScreens.golden.test.ts stays" (route grounder Sonnet-Route-R521 section 6). (7) Two plan sentences differ from the code as found: siblingsOf in ReportPageToggles.tsx took the dialog's direct siblings only, so it now walks every level up to the data-report-page root (the box is inert under the Add lot size sheet); BottomSheet takes no testID, so report-options is on the sheet body's 60 % cap View and the tests walk up from it to the sheet. (8) The two C1 captures are of the admin preview's page rendered offline (the preview needs an admin sign-in): pageViewOf over the web page golden, ReportPage to HTML, the CSS compiled by Tailwind 4.2.4 from globals.css, headless Chromium at 1099 and 1280 px; all 14 min-[68.75rem]: classes are generated; they land in docs/reports/red-evidence/MF-126/ in C2.

2026-12-08 deviation (lane mcreport521, C1; lane reading, the pre-commit related run found it; plan line 284 'REPORT pin stays' departed from, prior text kept): RR-0922 (2) gave the phone icon table the down chevron, and the bar tree's Icon node needs Icon in mapping.mobile.REPORT (bindings.json). C-8m (surface-conformance.logic.test.ts:848) requires every REPORT module's COMPONENTS keys to equal that list, and BuildAnimation.tsx (bindings.json:28, archetype REPORT) holds its own table, so mobile/src/components/surfaces/BuildAnimation.tsx is added to the Files line (by the backlog CLI; precedent task-451 note, task-130 note 2026-12-06) and Icon is added to its table, unused by the stage, as ScrollView, Button, Input, SafeAreaView, Svg, SvgPolygon and SvgLine already are. Also re-pinned with dated comments: mobile/__tests__/reportScreens.golden.test.ts:267 (REPORT list gains Icon) and the 'back+options' expectation becomes [].

2026-12-08 station and captures (lane mcreport521): C1 0155135a5 landed through the real hooks (pre-commit related run 67 files passed, 4 skipped; GATE OK; POLICY CHECKS OK). STATION PASS 0155135a5 (run 0155135a5-20261208-184707; mobile-typecheck, mobile-tests and the suite rc=0): the phone tests are green at the station. The pass file is copied into the lane folder as STATION.pass. The two C1 captures (1099 px and 1280 px, and 1280 px scrolled) and CAPTURES.txt are filed in the lane folder docs/reports/lanes/2026-12-08/mcreport521/, not in docs/reports/red-evidence/MF-126/ as the plan's C2 says: a covered path changed after the station sha would void STATION.pass (check-lane-close.mjs stationProblem), so they go where only records live (deviation, lane reading).

2026-12-08 output review round 1 inputs (lane mcreport521; RR-0975 item 2, operator, verbatim "1 y 2y": the output review in three parts, once, this card only, no part over the bound): after STATION PASS on the work commit 0155135a5, the whole-range diff (check-lane-close.mjs --review-diff task-521: 192,508 characters) was cut by lens-input at file boundaries into three chunks under the default bound (inputs 90,931, 91,188 and 13,387 characters); the code-review lens ran once per part with docs/reports/reviews/task-521/context-r3.md and the five sections. 14 findings (MED 3, LOW 7, NIT 4) in FINDINGS.md, none triaged or folded: the separate grounder rules first (RR-0359).

2026-12-08 dated correction (prior text kept; output grounder Sonnet-Rule-O521, round 1, section B): the deviation 5 note above and the red record docs/reports/red-evidence/MF-126/summary-box-red.txt say 29 entries are red by reading and 5 cases pass at HEAD. Corrected: 28 entries are red by reading, not 29, and 6 cases pass at HEAD, not 5: entry 32 (mobile/__tests__/reportScreens.golden.test.ts, every page state builds an options tree whose refs resolve) passes at c177536af, because there options is undefined, so r.options === null is false as the case expects, and refs over undefined returns no ref, so the loop is empty; it moves to the passes-at-HEAD list. The REPORT_RENDERER_PIN assertion (surface-conformance.logic.test.ts, C-2b 103 -> 112 and C-8 214 -> 234) is also red by reading and has no entry. The red record itself is not edited (a covered path changed after the station commit would void STATION.pass). Round 1 close notes: review size bound = 120,000 default; three parts by RR-0975 item 2.

2026-12-08 dated note (prior text kept; operator, verbatim, RR-0978, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5177, asked "task-521: may the existing library scroll part (BottomSheetScrollView) be added to the phone report's allowed-parts list? Yes closes the card as built; no removes it and reopens the review (fe.46)", answered "placed. 1 yes"): BottomSheetScrollView, a part of the bottom-sheet library the phone report already uses, joins the phone report host's closed component list (bindings.json mapping.mobile.REPORT_HOST and the ReportPageHost.tsx table, as built in 0155135a5); no code changes, so STATION PASS 0155135a5 stands. Close (lane mcreport521): Definition of Done 2 is left open (red is by reading, not run, by RR-0975 and deviation 5); acceptance 6 is left open (canaries e and f are db canaries, not run in a lane; a to d ran green in the station suite); acceptance 7 is left open on its words 'went red' (by reading; green at the related run and the station; the review ran in three parts by RR-0975 item 2). DoD 6 (the MF-126 queue status line) is the orchestrator's on the board.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
task-521 (MF-126): commits c177536af (commit 0, prereg-MF-126-1 round 264), 0155135a5 (the work: page table, core lot refs, schema pattern, web box, phone options sheet, Spec 135 FE-41 note, generators; pre-commit related run 67 files passed; GATE OK; POLICY CHECKS OK), 858b900b1 (STATION.pass of 0155135a5: ~/Buildo-scratch/push-station/pass/0155135a5e97c51d72cfd89d94f29cdf1036ba2a.pass, mobile-tests and the suite green; captures), e3c703837 (review round 1 records, three parts by RR-0975 item 2, bound 120,000 default), 88c4a059a (round 1 grounder Sonnet-Rule-O521 and TRIAGE.md). Red by reading, not run (RR-0975; docs/reports/red-evidence/MF-126/summary-box-red.txt with the card correction). Rulings RR-0922 item 2 (chevron), RR-0975, RR-0978 (BottomSheetScrollView on the host list). Not folded.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 7 pile; grounder docs/reports/lanes/2026-12-08/mcreport521/GROUNDER.md; triage docs/reports/lanes/2026-12-08/mcreport521/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
