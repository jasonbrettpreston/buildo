---
id: TASK-521
title: 'The summary section: the This-lot box and the phone options sheet'
status: LATER
assignee: []
created_date: '2026-12-07T17:02:00Z'
updated_date: '2026-12-07T23:38:00Z'
labels:
  - LANE-REPORT
  - McFrontend
milestone: m-3
dependencies:
  - TASK-518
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
  - under it, "This lot": Lot size, Frontage × depth and Zone, each exactly the text About this lot shows, then an "All lot details" link to About this lot.
  - The summary at the top stays at every width: v3's cover summary (:1087) is not hidden at 1100.
- Phone app, once a report is drawn:
  - the address in the top bar becomes a button (v3 :1079);
  - tapping it opens a bottom sheet titled "8 Possibilities" listing the drawn options with a Close button (v3 :2079-2085);
  - Close, a swipe down, a tap on the backdrop or the Android Back button closes it.
  - While the report is still loading, the address is plain text.
- Layout:
  - 375 px phone: the sheet is full width; its list scrolls within 60 % of the screen height (v3 :71); Close and the bar button are 44 px targets; the address stays on one line in the bar.
  - Tablet (phone app): the same sheet. Web from 768 to 1099 px: unchanged, one column, no box and no sheet.
  - Web at 1100 px and wider: the report column (430 px, as built) plus the 320 px box, 32 px apart, the box sticky 24 px from the top.

Scope:
1. Page table (report-page.json), summary section, after the eight option items:
   - list.heading, content summary.possibilities "{count} Possibilities", filled with the same count as the summary heading;
   - lot.heading, content summary.lot_h "This lot", element RR.2;
   - lot.label and lot.value parts that point at About this lot's built parts F2, F3, F3.1, F3.2, F3.3 and F4. Each carries `from: "lot"` and is matched by role and element id, so no value is copied (FE-18);
   - lot.all, content summary.lot_all "All lot details", element RR.2;
   - close, content summary.close "Close", element OS.1.
   - The summary vocabulary gains those six roles.
   - The RR.2 and OS.1 owed entries are removed.
2. core.ts builds a `from` part from the lot section's built part with the same role and element id. In the built page it is an ordinary ref part (no new key). The page check (assertPage) requires its text to equal that lot part's text.
3. The element-id pattern of report-page.schema.json admits two-letter ids (RR.2, OS.1), added after task-522's widening.
4. Web (ReportPage.tsx): the right-hand box at 68.75rem (1100 px) and wider, drawn from the summary parts. The summary's option-item markup is shared by the summary and the box. About this lot gets the anchor id "lot".
5. Phone:
   - ReportBinding.tsx builds the sheet from the summary parts; the four lot.* roles are listed as not drawn on the phone;
   - the bar's address becomes a button (accessibilityHint "Show all options", from v3's own words at :1079);
   - ReportPageHost.tsx holds the sheet's open state, using the existing bottom-sheet pattern;
   - SurfaceRenderer.tsx gains the open_options and close_options actions.
6. Spec 135: a dated note on the FE-41 row (prior text kept), giving the operator's words RR-0867 item 3 and RR-0794. Spec 136 is regenerated.
7. Regenerated in the work commit: report-presentation.json, report-v2.decl.json, the schema reference page and sample, the 72 report goldens, the page goldens, the phone page views, the phone slice, and the landing fingerprint.

Not in scope:
- What task-518, task-519, task-520 and task-522 hold. A units switch (card 75).
- Option thumbnails in the box or sheet (A4, task-485).
- The web address bar, top bar and tab bar, and a web options sheet. The report page table has none of these and no gap row (named below).
- Tapping a sheet row to jump to its option (Question 2).
- The bar chevron (Question 1).

Dependencies:
- task-518 folded (the parent); task-519 and task-522 fold before this card.
- After the push. No database data run.

Element ids delivered: RR.2, OS.1.

Files: backlog/tasks/task-521 - The-summary-section-the-This-lot-box-and-the-phone-options-sheet.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-126-1.json, docs/reports/panels/MF-126.json, docs/reports/red-evidence/MF-126/, docs/specs/02-web-admin/135_mcfrontend_decisions_register.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, scripts/surfaces/_schema/surface-rule-map.json, scripts/surfaces/_schema/report-page.json, scripts/surfaces/_schema/report-page.schema.json, scripts/surfaces/_schema/report-v2-seed/page-text.json, scripts/surfaces/_schema/report-presentation.json, scripts/surfaces/_schema/report-v2.decl.json, scripts/surfaces/report-page-capture.ts, src/lib/surfaces/report/core.ts, src/components/report/ReportPage.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/constants/reportPage.ts, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, docs/reference/maxbld-report-v2-schema.md, docs/reference/maxbld-report-v2.sample.json, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/reports/generated/rule-lists-by-kind.md, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-page.ui.test.tsx, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/report-schema.logic.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, mobile/__tests__/fixtures/surfaces/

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
- [ ] #1 In the admin report preview (web target) at 1280 px, a sticky box on the right shows "8 Possibilities" with eight option rows, and "This lot" with Lot size, Frontage × depth and Zone. Each lot text equals About this lot's, and "All lot details" moves to About this lot.
- [ ] #2 Below 1100 px the web page is as before (one column, no box); the summary stays at the top at every width.
- [ ] #3 On the phone, with a report drawn, tapping the address in the bar opens "8 Possibilities". The sheet lists the drawn options with the summary's texts; Close, a swipe down, the backdrop or Android Back closes it. On loading screens the address is not a button.
- [ ] #4 A hidden option is in neither list nor the count. A lot value with nothing stored shows the dash in the box, as in About this lot.
- [ ] #5 The gap table no longer lists "This lot box" or "Phone options sheet": two fewer rows, gaps and rows with a task (re-derived at launch).
- [ ] #6 Canaries a to f pass (fe.15).
- [ ] #7 Every named test went red, then green; the station suite passed; the review ran in at most two parts of about 80,000 characters, or the size ruling is recorded.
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
PLAN-521-v2 (all cites read at 1df4b4432, task-518 folded).
Known traps: Spec 137 §7.6 sha256:dd765dcdab10

Known traps block:
1: not applicable, RR.2 and OS.1 leave the owed list in the one work commit C1, so E-GAP and TG4 are each re-pinned once, there only.
2: applies, the Files line and C1 Regenerate: each generated output is listed with its generator (seed, report-schema, report-capture, report-page-capture, the props tool, emit-mobile-surfaces, the handbook generator, rule-lists page).
3: applies, C1 and C2: messages name rows in words and use FE ids only for rules the prereg holds; no M-, LC-, R-, INV- or BOOT- token; trailers Task: task-521 and McFrontend-Task: MF-126.
4: applies, section 0 and Findings: every cite read at 1df4b4432; files of running lanes 188 and 502 are named, never line-cited; cites tasks 519 and 522 move are listed and re-derived by grep at launch.
5: applies, C1: no response key is added (parts are content or ref), so response fixtures and landing fills are unchanged; page goldens, phone views and the landing fingerprint are rebuilt by the capture.
6: not applicable, the change adds no file under any chk3 component glob; the box and the sheet are drawn inside the existing renderer and host files.
7: applies, section 3: every test turned red and every count or exact-list pin is listed with file:line, and each such file is on the Files line.
8: applies, section 4: the box values are the lot section's parcels parts, read per page build; the phone sheet's open flag is host state, set by the bar tap, cleared by any close.
9: applies, C1: the phone props member is written by the lane's copy of the props tool (mcreport518/tools/props.ts); every other golden member is written by report-page-capture.ts or report-capture.ts.
10: applies, the Description: the Files line is written once and never repeated in this plan.
11: applies, C0 and C2: the prereg and its round claim are written once in C0; the panel is first written in C1 and finished once, last, in C2.
12: applies, the Description layout lines and section 5: 375 px phone sheet and bar, tablet and web under 1100 unchanged, the box at 1100 and wider.
13: applies, section 5: every new word is v3's, with its line (:1079, :1587, :1591, :1593, :2084); a null lot value shows About this lot's own dash, never a sample.
14: applies, section 6: v1's items and dead task-75's rail and sheet are built here or named in the not-built list with a reason.

0. Order and launch check
- Launch after task-519 and task-522 fold. Most cites below are in files they change, so re-derive each by grep at launch:
  - report-page.json, core.ts, ReportPage.tsx, ReportBinding.tsx, reportPage.ts, page-text.json;
  - report-page.schema.json (task-522 rewrites :27);
  - the report-page logic and ui tests, report-schema.logic, both phone tests, surface-conformance (task-522), report-page-capture.ts (task-519), Spec 135 and Spec 136.
  - Not moved by them: ReportPageHost.tsx, SurfaceRenderer.tsx, the phone content file, lookup/types.ts, draft v3.
- Launch grep: `git grep -n -F -e '"RR.2"' -e '"OS.1"' -e summary.possibilities -e open_options -- scripts src mobile`. Expected: the two owed entries only (report-page.json:81, :87 at this head) and no part. STOP if task-518 is not folded.
- Running lanes: task-188 (mcengine188) changes seed-report-v2.mjs, report-v2.decl.json, the schema reference page, the landing sample and the fixture folders; task-502 (mcrecords502) changes Spec 126 and rule-lists-by-kind.md.
  - This plan cites none of those with a line. It edits none of them by hand except the generator outputs it regenerates, and it does not touch Spec 126.
  - Whichever lands second re-runs the generators at merge.

1. Rules (quoted with file:line)
- FE-41 (Spec 135:63): "every item is a reference ... never a copied value ... It shows at the top on every target; the wide-web rail is NOT in this row." The dated note (C1) adds the rail and the phone sheet under RR-0867 item 3. The lock stays report-page.logic.test.ts.
- fe.18 (Spec 136:85), binding rule: refs only, no new field.
- fe.31 (Spec 136:124): "Every build reuses existing components, bindings and patterns."
- fe.34 (Spec 136:133): one page contract.
- fe.36 (Spec 136:139): "local state is disclosure only; a navigating pressable has a role and a name". The sheet is disclosure; the box links are hash routes.
- fe.45 (Spec 136:166): device state may stay client-side.
- fe.57 (Spec 136:202): 44 px targets.
- Spec 137:209: about 80,000 characters per review part, two parts at most.

2. Findings (file:line at 1df4b4432)
- F1. v3 has no `.glance` element. The rule at B-current.html:299 hides a v2 class; the cover summary (:1087) shows at every width. So v1's "the summary hides at 1100" is wrong, and the built summary stays.
- F2. v3 draws the address bar only below 768 px (:248). The web report has no bar, and its route refuses every lot (parcel-tool/[parcelId]/page.tsx:17-20). The gap row OS.1 reads "on the phone" (report-page.json:90). So the sheet is the phone's.
- F3. summary.heading reads "{count} options" (report-presentation.json:378); v3's box and sheet read "8 Possibilities" (:1587, :2082). A new page text is needed with the same count fill (core.ts:575).
- F4. Refs can only point at option sections today (core.ts:517-521). A lot row is several parts with one role, joined by element id (ReportPage.tsx:45). So a lot ref must match on role and element id together.
- F5. The lookup route checks every page part with a strict schema (lookup/types.ts:162-176) and the page server code parses through it (src/lib/parcels/report-page.ts:71). Any new key in the built page would break every lookup. Hence `from` lives in the page table only, and the built part is a plain ref.
- F6. The element-id pattern `^[A-H][0-9]+([.][0-9]+)?$` (report-page.schema.json:27) refuses RR.2 and OS.1. task-522 widens it for R+15 and B9.14.1 (its card :227); this card adds `[A-Z]{2}[.][0-9]+` after that.
- F7. The landing rebuilds its summary as the heading plus the items (report-page-capture.ts:119, :127), so parts after the items are dropped. C1 states this in the code: the landing draws neither the box nor the sheet, so its view and its three option rows (maxbld-landing.ts optionsView) are unchanged.
- F8. The phone tests find the Add lot size sheet with `UNSAFE_getByType(BottomSheet)` (reportPage.behaviour.test.tsx:51, :122, :132). A second sheet that is always mounted would break them. So the options sheet follows the detail-sheet pattern (ReportPageHost.tsx:130-142): mounted only while open.
- F9. The phone summary has no jump ("no jump yet (no scroll host)", ReportBinding.tsx:329). The sheet rows follow it (Question 2).
- F10. The bar title is a Text drawn only with an address (ReportBinding.tsx:580). The closed phone icon table has no down chevron (SurfaceRenderer.tsx:35; adding one is ruled per icon, RR-0575 form, MORNING-DECISIONS.md:2969).
- F11. The box values are the lot section's own texts: F2 lot.size "3,057 sq ft · 284 m²" (both units, rule area_sqft_m2_dot) and lengths by len_ft_m_paren. v3's box (:1592) shows sq ft only and metres only. The ref wins (FE-18; RR-0706 "They all get the same treatment even the About the Lot", quoted in report-page.json:2).
- F12. The landing note at StaticBinding.tsx:291 records that a `min-[1081px]` step was never generated beside `sm:`. So the box breakpoint is written in rem (`min-[68.75rem]:`), the unit of the theme breakpoints.

3. Commits, tests (red first) and pins
- C0, records only: prereg-MF-126-1.json alone with this card file.
  - Claims the round and the id at launch; rules FE-18, FE-31, FE-34, FE-36, FE-41 (all RULED).
- C1, the work commit. Red first: the tests below plus this card file are staged alone and refused by the pre-commit related run. Red evidence: docs/reports/red-evidence/MF-126/summary-box-red.txt.
  - The phone tests are outside the web related run. Their red is by reading, recorded in the same file; their green is at the station (task-518 deviation 4 form).
- Tests written first:
  - report-page.logic.test.ts:
    - the box parts are refs to the lot's built F2, F3, F3.1-F3.3 and F4 parts, with equal text;
    - "8 Possibilities", and "7 Possibilities" with o2 hidden;
    - RED plants: a `from` naming a section that is not lot_facts; `from` outside the summary; an element id the lot section lacks; assertPage given a lot ref whose text differs (a copied value), each refused with RR-PAGE;
    - the widened pattern: RR.2 and OS.1 pass; RR, R.2 and RRR.2 fail;
    - no row reads task-521 (the :206-208 twin).
  - report-page.ui.test.tsx:
    - the box (data-rail, no data-section) shows the heading, eight links #o1 to #o8 and the three lot rows whose texts equal About this lot's;
    - All lot details points at #lot, which is the lot_facts section;
    - the class strings carry `hidden` and the `min-[68.75rem]:` forms;
    - every box link is min-h-11;
    - a summary with no list.heading draws no box;
    - 375 px: the box is not drawn there and the column is unchanged.
  - reportPage.behaviour.test.tsx:
    - the bar address is a button only on a drawn page; the press opens the sheet (testID report-options) with eight rows whose texts equal the summary's;
    - Close, the sheet's onClose and Android Back each close it;
    - a 375 px case in the reportChecked.behaviour.test.tsx:77 form;
    - the action table (:190-198) gains the two actions.
  - reportScreens.golden.test.ts:
    - both() (:46) includes the options tree;
    - backProps(true, null, true) passes the layout and text checks (:268-271);
    - the lot.* roles are listed as not drawn.
- Pins found by grep, re-pinned in C1 with a dated comment giving the prior value:
  - TG4 report-page.logic.test.ts:158-162: 74 entries, summary 3 at this head; becomes −2 entries, summary 1, re-derived at launch.
  - E-GAP report-schema.logic.test.ts:273-278: 168 rows, 139 gaps, 90 with a task at this head; becomes −2 each; NO TASK, retirements and not-a-gap unchanged.
  - The web text-totality test report-page.ui.test.tsx:41-46 skips role close (the phone's sheet), with a dated comment.
  - The REPORT_RENDERER_PIN entry for ReportPage.tsx (surface-conformance.logic.test.ts:52; C-2b 97 and C-8 187 at this head) is re-measured, with a dated comment (the :40-41 rule).
  - The phone slice keys (reportPage.behaviour.test.tsx:168) follow SCREEN_CONTENT_KEYS, which gains options.hint.
- Kept green, unchanged:
  - report-page.ui.test.tsx:36-39 (section order; the box carries no data-section);
  - :208-219 (summary links and "8 options");
  - web-landing.logic.test.ts:385-393 (the landing summary is unchanged);
  - parcels-lookup-page.logic.test.ts (no new key in the built page);
  - canaries a to f (mcfront-proof.infra.test.ts).
- C1 code, as section 1 of the Scope.
- Regenerate in C1, each with --check afterwards:
  - node scripts/surfaces/_schema/seed-report-v2.mjs (presentation and declaration);
  - node scripts/analysis/report-schema.mjs --write;
  - npx tsx scripts/surfaces/report-capture.ts (the 72 goldens' fingerprint);
  - npx tsx scripts/surfaces/report-page-capture.ts (page goldens, phone views, landing);
  - the props tool (the phone props member, writing the new options member);
  - node scripts/surfaces/emit-mobile-surfaces.mjs --write;
  - node scripts/surfaces/generate-surface-handbook.mjs --write;
  - node scripts/analysis/rule-lists.mjs page --check (--write only if the part count moves);
  - npm run system-map is checked current: no file is added. If any of these moves outside the Files line, add the path by dated note (task-500 form).
- C1 records: Spec 135 FE-41 dated note; MF-126 panel first written; one dated note in the report-page.json and page-text.json comments.
- C2, records: station pass, review round, panel finished, close.

4. Data sources: none new. Lot size, Frontage × depth and Zone are refs to the lot section's parts. Those bind the parcels columns lot_size_sqm, frontage_m, depth_m and zone_label (the gap row's zoning_zn_string is not what F4 binds). They are read in the page producer's one parcels statement on each page build; a null shows the dash. The sheet's open flag is screen state in ReportPageHost: it starts closed on every visit (Spec 99) and is never persisted.

5. Layout
- Web root: `data-report-page` stays the outer grid. The sections sit in an inner column; the box is an `<aside data-rail aria-labelledby>` drawn `hidden` and, from `min-[68.75rem]:`, `grid sticky top-6 self-start max-h-[calc(100vh-48px)] overflow-auto`. The root gains `min-[68.75rem]:grid-cols-[minmax(0,430px)_320px] gap-x-8 max-w-[782px]`.
- Box look (v3 :271-277): card, rounded 24, padding 20, the card shadow; headings 12/16 semibold uppercase in the soft text colour; rows 14/20; link 44 px, 600 14/20.
- Phone sheet: the host's BottomSheet with the existing backdrop and colours. The body uses the sheet class (reportPage.ts:193) and the title class (:194). The list is a ScrollView with a new class `max-h-[60vh]`; rows use the summary classes (:97-104); Close uses the existing cancel class (:210). The bar button is flex-1 min-h-[44px] around the existing barTitle text (:52).

6. Not built (each named; no gap row is dropped)
- v3 web shell (address bar below 768 :1079, top bar from 768 :250, tab bar), the web options sheet route #options (:2131-2137), the 688 px and 736 px web columns, and the bar's "Option N of 8" while scrolling (:2125-2129). No gap row and not in the page table: gaps with no home, named for the board. The web route is not live.
- The built summary heading "8 options": v3's cover draws no heading. No gap row; named.
- Box and sheet thumbnails: A4, task-485.
- Units switch: card 75.
- Bar chevron: Question 1.
- Jump on sheet rows: Question 2.
- With no drawn option the summary, and with it the box, is left out (the existing rule at core.ts:588). About this lot still shows.
- From v1:
  - "the summary hides at 1100" is dropped (F1);
  - "below 1100 on the web the sheet opens" is dropped (F2);
  - "heading reuses summary.heading" is replaced (F3);
  - seed-report-v2.mjs leaves the Files line (it is run, not edited, and task-188 changes it).

Acceptance:
1. In the admin report preview (web target) at 1280 px, a sticky box on the right shows "8 Possibilities" with eight option rows, and "This lot" with Lot size, Frontage × depth and Zone. Each lot text equals About this lot's, and "All lot details" moves to About this lot.
2. Below 1100 px the web page is as before (one column, no box); the summary stays at the top at every width.
3. On the phone, with a report drawn, tapping the address in the bar opens "8 Possibilities". The sheet lists the drawn options with the summary's texts; Close, a swipe down, the backdrop or Android Back closes it. On loading screens the address is not a button.
4. A hidden option is in neither list nor the count. A lot value with nothing stored shows the dash in the box, as in About this lot.
5. The gap table no longer lists "This lot box" or "Phone options sheet": two fewer rows, gaps and rows with a task (re-derived at launch).
6. Canaries a to f pass (fe.15).
7. Every named test went red, then green; the station suite passed; the review ran in at most two parts of about 80,000 characters, or the size ruling is recorded.

Questions:
1. Phone bar chevron: may the closed phone icon table gain one icon, the down chevron v3 draws beside the address (:1079)? This is the form in which the clock icon was approved (RR-0575). Recommended: yes. If no, the bar shows the address with the spoken hint only.
2. Sheet rows: the phone summary rows do not jump to their option today (no scroll host). Should the sheet rows match that for now (text rows, Close to return), with tapping to jump left to a later card for both lists? Recommended: yes.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
DATED NOTE 2026-12-07 (board record by the orchestrator): PLAN-521-v1 posted. Card F (task-518) measured too big for one card at the planner check (~/Buildo-scratch/lanes-20261207/mcreport518/grounder-planner-check.txt section 2). The operator ruled option A (RR-0871): Sides and the By-laws that apply list are task-520, which runs after its parent task-518; the This-lot box and the phone options sheet are task-521 under his section ruling RR-0864 (the orchestrator's reading, recorded in RR-0871). The grounder ruled the planner's other two questions answered (the protected-file sign-off by RR-0866 and RR-0867 item 1; the counts by draft v3, RR-0794 and RR-0867 item 3) and the retire switch settled by RR-0868 (nothing retired). The three plans were handed back together by the task-518 planner (planner-handback-v2.txt in the same folder). The card title is left as created, so the card file name on the Files line holds. Planning only: launches after task-345 folds (RR-0863), task-518 first.

DATED NOTE 2026-12-07 night (board record by the orchestrator): PLAN-521-v2 posted as the planner handed it back (read at board head 1df4b4432, task-518 folded at 0362782ac), replacing the v1 draft. No plan review has run on this text yet: the plan-prep review, the seats and a separate grounder come next (RR-0359). The planner's two questions (the phone bar chevron, RR-0575 form; whether sheet rows jump to their option) go to the grounder first (RR-0839); the plan builds without either. Launch order: after task-522 and task-519 fold (the plan's section 0).
<!-- SECTION:NOTES:END -->
