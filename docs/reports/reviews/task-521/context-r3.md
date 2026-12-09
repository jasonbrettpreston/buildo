# Review context for task-521 (no plan id) written 2026-12-09 by backlog-brief.mjs (round 3)

## Task
task-521 The summary section: the This-lot box and the phone options sheet
status: RUNNING · milestone: m-3 · assignee: @lane-mcreport521 · labels: LANE-REPORT, McFrontend, PLAN-NEEDS-REFRESH

## Description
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

## Acceptance criteria
- #1 In the admin report preview (web target) at 1280 px, a sticky box on the right shows "8 Possibilities" with eight option rows, and "This lot" with Lot size, Frontage × depth and Zone. Each lot value part equals About this lot's value part (the City lot record line stays only in About this lot; a long value wraps under its label in the box), and "All lot details" moves to About this lot. An option that is not evaluated shows Option N, its name and Not yet estimated, with no Max build line, in the box and the sheet, as in the summary. The two captures are recorded.
- #2 Below 1100 px the web page is as before (one column, no box); the summary stays at the top at every width.
- #3 On the phone, with a report drawn, tapping the address in the bar opens "8 Possibilities". The sheet lists the drawn options with the summary's texts; Close, a swipe down, the backdrop or Android Back closes it. On loading screens the address is not a button.
- #4 A hidden option is in neither list nor the count. A lot value with nothing stored shows the dash in the box, as in About this lot.
- #5 The gap table no longer lists "This lot box" or "Phone options sheet": two fewer rows, gaps and rows with a task (re-derived at launch).
- #6 Canaries a to f pass (fe.15).
- #7 Every named test went red, then green; the station suite passed; the review ran in at most two parts of about 80,000 characters, or the size ruling is recorded.

## Implementation Plan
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

## Implementation Notes
DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-521-v1 posted. Card F (task-518) measured too big for one card at the planner check (~/Buildo-scratch/lanes-20261207/mcreport518/grounder-planner-check.txt section 2). The operator ruled option A (RR-0871): Sides and the By-laws that apply list are task-520, which runs after its parent task-518; the This-lot box and the phone options sheet are task-521 under his section ruling RR-0864 (the orchestrator's reading, recorded in RR-0871). The grounder ruled the planner's other two questions answered (the protected-file sign-off by RR-0866 and RR-0867 item 1; the counts by draft v3, RR-0794 and RR-0867 item 3) and the retire switch settled by RR-0868 (nothing retired). The three plans were handed back together by the task-518 planner (planner-handback-v2.txt in the same folder). The card title is left as created, so the card file name on the Files line holds. Planning only: launches after task-345 folds (RR-0863), task-518 first.

DATED NOTE 2026-12-07 night (board record by the orchestrator): PLAN-521-v2 posted as the planner handed it back (read at board head 1df4b4432, task-518 folded at 0362782ac), replacing the v1 draft. No plan review has run on this text yet: the plan-prep review, the seats and a separate grounder come next (RR-0359). The planner's two questions (the phone bar chevron, RR-0575 form; whether sheet rows jump to their option) go to the grounder first (RR-0839); the plan builds without either. Launch order: after task-522 and task-519 fold (the plan's section 0).

DATED NOTE 2026-12-07 night (board record by the orchestrator): PLAN-521-v4 posted as the planner handed it back (read at board head a54c4f006), replacing v2. It folds F1 to F24 of the plan grounder's round 1 ruling (docs/reports/reviews/task-521/GROUNDER-PLAN.md, sha256 5bd025d1e0db, 66 confirmed, 37 rejected) and the grounder's rulings E1, E2, E4, E5 and E8 on the planner's objections (RR-0359). One question is pending for the operator (the phone bar down chevron, RR-0575 form); the recommended default is built meanwhile and a no removes it. Dependencies gain task-519 and task-522. A separate fold check of this text comes next, then the plan-prep post and the launch gate. Launch order: after task-522 and task-519 fold (RR-0921).

DATED NOTE 2026-12-07 night (board record by the orchestrator; a correction, prior text kept): the count in the PLAN-521-v4 posting note above is wrong. The plan grounder's round 1 ruling holds 79 confirmed and 24 rejected, not 66 and 37 (the grounder's own count error in its hand-back, corrected by the grounder at its fold check; the placed file was always right). The evidence commit a54c4f006 carries the same wrong count in its message.

2026-12-08 taken on the board at lane launch (lane mcreport521, worktree /Users/brettpreston_macmini/Buildo-wt-mcreport521, branch wf2/mcreport521), RR-0240

2026-12-08 commit 0 (lane mcreport521): prereg-MF-126-1.json, round 264 (claimed in ~/Buildo-scratch/ids/round-264 by the lane by mkdir), committed alone with this card before any frontend path moves; its CoA totals are copied by script from prereg-MF-122-1.json (round 263, the newest prereg on this tip). No register row is taken (the next free id is unchanged). Launch head 430df22e1 (task-518, task-519 and task-522 folded; the launch grep finds only the two owed entries, report-page.json brief RR.2 and brief OS.1): the plan cites are launch-time pointers and are re-read at this head before use.

2026-12-08 dated note (deviation 5, the task-503 form, extended; lane mcreport521 reading for the phone half; the web half ruled by RR-0975; prior text kept): the plan's section 3 red steps could not be taken. The lane wrote the C1 code and the 8 test files together before taking red evidence, then (1) the web red step (HEAD copies of the 129 non-test files, tests alone staged, refused commit) and (2) the phone red run (npx jest from mobile/) were each denied by the permission classifier (reasons: Destructive or Unwanted Actions; Undermining Oversight). Neither was retried or reached another way (Spec 137 7.3). A tests-only commit now would run green, because the pre-commit related run reads the working tree that holds the code, so it would prove nothing; none was made. So red is BY READING, not run: docs/reports/red-evidence/MF-126/summary-box-red.txt names, per new or changed test, the assertion and the HEAD line it fails against (git show c177536af:<path>): 29 entries red by reading, and 3 plant tests also red at HEAD; the tests' own in-memory RED plants (the lot ref plants refused with RR-PAGE; the MF-48 host RED test) are listed apart. Five changed or new test cases would PASS against the HEAD code and are named there as not red: the kept item. ref plant (its prefix is the prior rule text), the close skip in the web text-totality test, the no-list.heading root case, the golden back+options case, and the both() options member. Phone files follow the task-503 correction note and task-518 deviation 4 (red by reading, green at the station). Web files: operator, verbatim, RR-0975 (2026-12-08, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5160), asked "task-521: web tests recorded as failing by reading, not by running? The grounder recommends yes (Sonnet-Route-R521).", answered "1 y 2y": web tests red by reading plus their in-memory RED plants, green at the pre-commit related run and the station, the record saying plainly they were not run red. Item 2 of the same answer: the output review runs in three parts, once, for this card only. Green: the pre-commit related run of the C1 commit for web, and the station run for web and phone. Also recorded: (6) the chevron Icon in the phone top bar is built by RR-0922 item 2 (operator, verbatim "2y"; ruled: the phone icon table gains the down chevron, task-521 Question 1, which is answered yes); Icon is added to mapping.mobile.REPORT (scripts/surfaces/_schema/bindings.json) and the REPORT mapping pin in mobile/__tests__/reportScreens.golden.test.ts gains Icon, a departure from the plan's words "mapping.mobile.REPORT are not touched, so the REPORT pin in reportScreens.golden.test.ts stays" (route grounder Sonnet-Route-R521 section 6). (7) Two plan sentences differ from the code as found: siblingsOf in ReportPageToggles.tsx took the dialog's direct siblings only, so it now walks every level up to the data-report-page root (the box is inert under the Add lot size sheet); BottomSheet takes no testID, so report-options is on the sheet body's 60 % cap View and the tests walk up from it to the sheet. (8) The two C1 captures are of the admin preview's page rendered offline (the preview needs an admin sign-in): pageViewOf over the web page golden, ReportPage to HTML, the CSS compiled by Tailwind 4.2.4 from globals.css, headless Chromium at 1099 and 1280 px; all 14 min-[68.75rem]: classes are generated; they land in docs/reports/red-evidence/MF-126/ in C2.

2026-12-08 deviation (lane mcreport521, C1; lane reading, the pre-commit related run found it; plan line 284 'REPORT pin stays' departed from, prior text kept): RR-0922 (2) gave the phone icon table the down chevron, and the bar tree's Icon node needs Icon in mapping.mobile.REPORT (bindings.json). C-8m (surface-conformance.logic.test.ts:848) requires every REPORT module's COMPONENTS keys to equal that list, and BuildAnimation.tsx (bindings.json:28, archetype REPORT) holds its own table, so mobile/src/components/surfaces/BuildAnimation.tsx is added to the Files line (by the backlog CLI; precedent task-451 note, task-130 note 2026-12-06) and Icon is added to its table, unused by the stage, as ScrollView, Button, Input, SafeAreaView, Svg, SvgPolygon and SvgLine already are. Also re-pinned with dated comments: mobile/__tests__/reportScreens.golden.test.ts:267 (REPORT list gains Icon) and the 'back+options' expectation becomes [].

2026-12-08 station and captures (lane mcreport521): C1 0155135a5 landed through the real hooks (pre-commit related run 67 files passed, 4 skipped; GATE OK; POLICY CHECKS OK). STATION PASS 0155135a5 (run 0155135a5-20261208-184707; mobile-typecheck, mobile-tests and the suite rc=0): the phone tests are green at the station. The pass file is copied into the lane folder as STATION.pass. The two C1 captures (1099 px and 1280 px, and 1280 px scrolled) and CAPTURES.txt are filed in the lane folder docs/reports/lanes/2026-12-08/mcreport521/, not in docs/reports/red-evidence/MF-126/ as the plan's C2 says: a covered path changed after the station sha would void STATION.pass (check-lane-close.mjs stationProblem), so they go where only records live (deviation, lane reading).

## References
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
- RR-0359 Nothing is folded before the grounder has ruled — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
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
- RR-0664 footer date source row approved and local probes go — "why is this protected? What are you talking about. approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3400)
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
- RR-0794 the approved report design is draft v3 — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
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
- RR-0359 Nothing is folded before the grounder has ruled (names RR-0359) — "That's ridiculous to fold before the grounder review - the focus is on getting it right" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:1687)
- RR-0664 footer date source row approved and local probes go (names RR-0664) — "why is this protected? What are you talking about. approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:3400)
- RR-0794 the approved report design is draft v3 (names RR-0794) — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)

## Prior reviews and lane reports
### task-521 (this task)
- docs/reports/reviews/task-521/FINDINGS-PLAN.md
- docs/reports/reviews/task-521/FOLD-CHECK.md
- docs/reports/reviews/task-521/GROUNDER-PLAN.md
- docs/reports/reviews/task-521/TRIAGE-PLAN.md
- docs/reports/reviews/task-521/seat-integration-1.md
- docs/reports/reviews/task-521/seat-reality-check-1.md
- docs/reports/reviews/task-521/seat-regression-1.md
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-521)
### task-518 (dependency)
- docs/reports/reviews/task-518/FINDINGS-PLAN.md
- docs/reports/reviews/task-518/FOLD-CHECK.md
- docs/reports/reviews/task-518/GROUNDER-PLAN.md
- docs/reports/reviews/task-518/TRIAGE-PLAN.md
- docs/reports/reviews/task-518/seat-integration-1.md
- docs/reports/reviews/task-518/seat-reality-check-1.md
- docs/reports/reviews/task-518/seat-regression-1.md
- docs/reports/lanes/2026-12-07/mcengine188/REPORT.md (lane report naming task-518)
- docs/reports/lanes/2026-12-07/mcrecords502/REPORT.md (lane report naming task-518)
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-518)
- docs/reports/lanes/2026-12-07/mcreport522/REPORT.md (lane report naming task-518)
- docs/reports/lanes/2026-12-08/mcphone523/REPORT.md (lane report naming task-518)
### task-519 (dependency)
- docs/reports/reviews/task-519/FINDINGS-PLAN.md
- docs/reports/reviews/task-519/FOLD-CHECK.md
- docs/reports/reviews/task-519/GROUNDER-PLAN.md
- docs/reports/reviews/task-519/TRIAGE-PLAN.md
- docs/reports/reviews/task-519/seat-integration-1.md
- docs/reports/reviews/task-519/seat-reality-check-1.md
- docs/reports/reviews/task-519/seat-regression-1.md
- docs/reports/lanes/2026-12-08/mcrecords79/REPORT.md (lane report naming task-519)
- docs/reports/lanes/2026-12-08/mcreport519/REPORT.md (lane report naming task-519)
### task-522 (dependency)
- docs/reports/reviews/task-522/FINDINGS-PLAN.md
- docs/reports/reviews/task-522/FOLD-CHECK.md
- docs/reports/reviews/task-522/GROUNDER-PLAN.md
- docs/reports/reviews/task-522/TRIAGE-PLAN.md
- docs/reports/reviews/task-522/seat-integration-1.md
- docs/reports/reviews/task-522/seat-reality-check-1.md
- docs/reports/reviews/task-522/seat-regression-1.md
- docs/reports/lanes/2026-12-07/mcreport518/REPORT.md (lane report naming task-522)
- docs/reports/lanes/2026-12-07/mcreport522/REPORT.md (lane report naming task-522)

## Dependencies
- task-518 Finish the built report sections: the no-task gaps of the summary, lot information and Options 1 and 2 (Neighbourhood, the This-lot box, Sides, the by-law list and the rest) · status: BUILT
  final summary: Landed on wf2/mcreport518: ea68ef270 commit 0 (prereg-MF-121-1, round 255); 5453c403b C1a (the neighbourhoods binding source, FE-66, policy-ledger row, panel MF-121, PARCEL_SQL subselect, producer branch) and 58eec764d its follow-up (consumer registry, Target Files of Specs 57, 65, 67, 78); 09eef454e C1b (F16 bound, F2.1 City lot record, G4 phone footer, 22 tags retagged to task-520, task-521, task-522); 8b742cf53 and c48c12d3e test-only fixes from station runs 1 and 2; 892942eae output review round 1 records (code-review lens, three parts, 14 findings); 406d9ac1e the test-only round 1 fix (three test files); 05683bda4 STATION.pass of 406d9ac1e, GROUNDER.md and TRIAGE.md. Every commit through the real hooks (GATE OK, POLICY CHECKS OK). Red then green: docs/reports/red-evidence/MF-121/neighbourhood-source-lock-red.txt and lot-footer-red.txt, green in the landed commits; the phone behaviour block red by reading, green at the station. Station PASS on 406d9ac1e (suite 0 failed; mcfront-proof.infra.test.ts 17 tests passed); only records changed after it. Gap table 168 rows: 139 gaps, 90 with a task, 49 NO TASK, 6 retirements, 23 not a gap (docs/reference/maxbld-report-v2-schema.md). Grounder Sonnet-Rule-O518 (separate): 10 CONFIRMED (all LOW or NIT), 4 REJECTED, the four deviations accepted; outcomes check: 10 ids. Review round 2 skipped: test-only fix with a later station pass. The three-part round stands by RR-0916 (this card only). DoD 1 plan section 1; 2 and 3 the red files and hook tails; 4 station PASS; 5 dated rulings in the notes; 7 these shas; 9 the plan Principles line. OPEN: acceptance 1 on the live lot A0175 (no DB in this lane; dev read left to the orchestrator); DoD 6 (the MF-121 queue row) left to the orchestrator on the board.

Review round 1: 9 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/lanes/2026-12-07/mcreport518/GROUNDER.md; triage docs/reports/lanes/2026-12-07/mcreport518/TRIAGE.md
- task-519 The neighbours' project strip on the report page: Most recent, Swipe and the project cards (Options 1 to 4) · status: BUILT
  final summary: Review round 1: 4 fixed, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261208/mcreport519/GROUNDER-r1.md (round 1 as issued by Sonnet-Rule-OG519 at b201f3491, sha256 7af06f3c1073, never placed in the lane folder); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261208/mcreport519/TRIAGE-r1.md (fix 6e5b792d8, STATION PASS on fa852b89a)

task-519 (MF-122): commits 36847260e (commit 0), 658785c6a (the work: server, table, texts, contract, register row FE-67, renderers, capture, landing, goldens, McTest row), 23042f5ab, d0107b84f and 634abee9f (station fixes), e455fc411 (McTest owner MF-122), b201f3491 (review round 1 records), 6e5b792d8 (round 1 fix), fa852b89a (board merge; STATION PASS ~/Buildo-scratch/push-station/pass/fa852b89afd0954b0c6c70902a1d677a124192b6.pass, the last work run), 493fcb3e5 (round 1 line), c6abfd1f3 (review round 2 records), 058788d4d (round 2 grounder and triage). Hooks green on every work commit. Size: the one ruling RR-0947, five parts, nothing exempt.

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 6 pile; grounder docs/reports/lanes/2026-12-08/mcreport519/GROUNDER.md; triage docs/reports/lanes/2026-12-08/mcreport519/TRIAGE.md
- task-522 The Options 1 and 2 size sheet: lot rows, version line, notes and counts · status: BUILT
  final summary: task-522 (MF-127): commits 5da6ba92c (commit 0), 0777bcdd2 (C1, review part 1: the lot rows, Buildable width, Front yard (estimated), the version line, the cost tile sub), 3284f5054 and 571a7a02f (C1 fixes), 53d655023 (C2, review part 2: the notes and counts), 6b179a7ab and 6dcafb137 (C2 fixes), 4b3ac82aa (review round 1 records), a853619e5 (round 1 fix; station pass, the last work commit), 86b33a5b0 (round 1 line), 4a4b0e45f (review round 2 records), e8ecb05f3 (round 2 grounder and triage). Round 1 in two parts under RR-0920 (b), round 2 in three parts under RR-0922 item 1, for this card only. Round 2: 9 CONFIRMED (LOW or NIT, piled), 6 REJECTED; no fix after round 2. Acceptance 9 and 10 left open (reasons in the notes). BUILT; not folded.

Review round 1: 4 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder /Users/brettpreston_macmini/Buildo-scratch/lanes-20261207/mcreport522/GROUNDER-r1.md (round 1 as issued by Sonnet-Rule-O522 at 4b3ac82aa, sha256 dd0c9951590e, never placed in the lane folder); triage /Users/brettpreston_macmini/Buildo-scratch/lanes-20261207/mcreport522/TRIAGE-r1.md (fix a853619e5, STATION PASS)

Review round 2: 0 fixed, 0 task, 0 ruling, 0 wontfix, 9 pile; grounder docs/reports/lanes/2026-12-07/mcreport522/GROUNDER.md; triage docs/reports/lanes/2026-12-07/mcreport522/TRIAGE.md
