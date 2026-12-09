---
id: TASK-532
title: >-
  McApp card: the phone report shell is drawn as the approved mock draws it
  (cover card, top bar, option card frame, tiles, questions, sheets, footer),
  RR-0984
status: LATER
assignee: []
created_date: '2026-12-09T01:40:00Z'
updated_date: '2026-12-09T14:12:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McFrontend
milestone: m-3
dependencies: []
priority: high
type: build
ordinal: 206210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Operator, verbatim (RR-0984, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): "If the phone lane needs a card its going to be the phone report shell looks nothing like the mock. That needs to be sorted". RR-0988: "agreed for the new card for the phone lane - add the right lane label and priority".

What it is: the phone report page is redrawn to match the approved report draft v3 at phone width (~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html; RR-0794 the approved version; RR-0533 mock from the approved artifact; RR-0545 Daylight everywhere, a dark element is a gap). The measured gap list is the starting input: ~/Buildo-scratch/lanes-20261209/phone-shell-gap/GAP-LIST.md (read from code and the mock, not from a running app; each row is re-measured by the planner).

In this card (rows of the gap list that no other card covers): the white cover card with the wordmark and house mark at the top of the page; the top bar shape; the option list as the mock draws it; the option card frame (corner radius, padding, title above the picture with the number badge); the tile look (alignment, border, number size, count chip); the questions without inner boxes; the sheet backdrop in the Daylight scrim colour (the report-scrim colour of mobile/tailwind.config.js is defined and unused); See details as the mock's full-height page; the footer links and the order of the legal line; the section gaps.

Not in this card (named so nothing is planned twice): the pictures in the option cards and the thumbnail tile (task-485); the carousel and See blueprint (task-525); roof forms and Options 3 and 4 (task-132); Options 5 to 8 content (task-135, task-138, task-186, task-187); the neighbours strip (task-519); the This lot box and the options sheet (task-521); the lot view drawings where no part kind is ruled.

Constraints: existing components, bindings and patterns only (RR-0978 item 1 closed the phone report host component list, fe.46; a new one needs a named reason and a ruling); the page binds to DB fields through the schema; no made-up content (RR-0964). Shares mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts and the report goldens with task-485, task-132, task-520 and task-525: the planner measures the overlap and names the order or the second-fold merge (Spec 137 section 7.4). Task-485's six named departures from draft v3 on the phone are open with the operator (RR-0988: why dropped, what is lost); the planner lists, per departure, which card draws the mock's form.

Dated note 2026-12-09 (operator, verbatim: "the phone shell doesnt use the same files - can we start that task - basically everything is waiting for the capture job"; RR-0996 (2): "if they dont share files maybe we can run some in other lanes"): this card is re-cut as PLAN-532-v2 (board 0606c7505) to run ahead of task-485 and beside task-97. It changes phone files only. The legal-line order (a page-table change) leaves this card. The number badge and the glance picture tile are drawn by task-485 in this card's title row and glance forms. Until then the option label shows as a small label above the title. Order: task-532 is no longer after task-485; task-485, task-132 and task-520 re-read the shared hand files after this card folds, and the second to fold merges by Spec 137 §7.4.

Files: backlog/tasks/task-532 - McApp-card-the-phone-report-shell-is-drawn-as-the-approved-mock-draws-it-cover-card-top-bar-option-card-frame-tiles-questions-sheets-footer-RR-0984.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-131-1.json, docs/reports/panels/MF-131.json, docs/reports/red-evidence/MF-131/, .cursor/MCFRONTEND-QUEUE.md, mobile/src/constants/reportPage.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, src/tests/fixtures/report-page/props/, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Each in-scope row (bar, cover, glance, option frame and title row, tiles, questions, sheets, footer links and text order, column gaps) is drawn as B5 draws it at phone width, or is listed in PLAN-532-v2 §H with the rule, ruling or card that keeps it different.
- [ ] #2 No dark element: every sheet backdrop is the report-scrim colour, and a planted library default fails a test.
- [ ] #3 No new component, binding or pattern: SurfaceRenderer.tsx COMPONENTS, ICONS and bindings.json are unchanged.
- [ ] #4 The option title row (label, title, heart) sits above the picture. The glance is 3 across on the page and keeps its row form in the options sheet.
- [ ] #5 No page-table or web change: report-page.json, report-presentation.json, web_landing.sample.json and src/tests/fixtures/report-page/*.json are byte-identical. Only the props member of the props goldens moves, written by the reportProps run.
- [ ] #6 The tests were red first, then green; mobile-typecheck and mobile-tests pass.
- [ ] #7 The operator walks the phone report on his device against B5 and accepts it.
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
PLAN-532-v2.

Planner, read-only, 2026-12-09. Measured at board head wf2/board 0606c7505 (0606c7505cb80d0e46a21b740a335daebe57df9e). Every line cite below was re-read at that head. The three phone files (reportPage.ts, ReportBinding.tsx, ReportPageHost.tsx) are unchanged since d1aab5e9c, where v1 measured them. Each statement marked [re-read at launch] is re-measured on the launch head before C1, together with every line cite into those three files. The mock is B-draft-v4-candidate-5.html (~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/; RR-0989, RR-0986), called "B5" below. The card's Description carries the one list of changed paths (trap 10); this plan does not repeat it.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

Known traps
1: not applicable, no count pin moves: the 13 committed goldens (mobile/__tests__/reportScreens.golden.test.ts:108) and REPORT_COLOURS toHaveLength(40) (:110) stay, because no golden file and no tailwind colour key is added (H.scrim is a REPORT_HEX twin, not a tailwind key); S-sbind 683 does not count mobile_parcel_detail, which converted-surfaces.json lists under "report", not "converted" (scripts/surfaces/screen-checks.mjs:228); the ReportBinding.tsx bang pin stays 5 (src/tests/non-null-assertion-comment.logic.test.ts:37) because no `!` is added
2: applies, §E "Generated outputs": the phone slice with emit-mobile-surfaces.mjs, and the props member of the props goldens with the scratch reportProps run
3: applies, §E: the commit messages name MF-131 and give the rulings in words; FE ids follow scripts/analysis/mcbylaws/cite-parse.mjs:31
4: applies, header: every cite was re-read at 0606c7505; no path this card changes is in the diff of task-97, task-531, task-534 or task-496; task-97's own list of changed paths covers src/tests/fixtures/report-page/ as a directory, but its staged set changes nothing under props/
5: not applicable, no page-table key is added, removed or moved: scripts/surfaces/_schema/report-page.json is not changed, so no response fixture, page golden or landing-sample fill moves
6: not applicable, the card creates no new source file; its only new files are the prereg, the panel and the red-evidence lines, none under a chk3 component glob
7: applies, §D "Pins": the two phone tests are changed by this card; the root tests that import the phone binding are re-grepped at launch and kept green unchanged
8: applies, §C: each flag's data source and when it holds a value are stated under the row that reads it
9: applies, §E: the props member of the props goldens is written by the scratch reportProps run; report-page-capture.ts carries it over unchanged (report-page-capture.ts:14)
10: applies, the list of changed paths is written once, in the card's Description
11: not applicable, this card writes no loop round or other tool record; C0 writes the prereg and the panel once
12: applies, §F
13: applies, §G
14: applies, §H: task-485's six departures, the RR-0996 item 3 routing, and task-521's Question 1 chevron

A. Rule quotes
- RR-1004 (operator, 2026-12-09, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5327-5329), verbatim: "the phone shell doesnt use the same files - can we start that task - basically everything is waiting for the capture job". Ruled: task-532 starts now if it does not use the same files as the running work.
- RR-0996 (2) (:5279), verbatim: "All these are important if they dont share files maybe we can run some in other lanes. get started."
- RR-0984 (:5213), verbatim: "the phone report shell looks nothing like the mock. That needs to be sorted".
- RR-0988 (:5233), verbatim: "agreed for the new card for the phone lane - add the right lane label and priority".
- RR-0989 (:5238), verbatim: "Definetly, drop them from task 485 - it needs to match the most recent mock."
- RR-0964 (:5086-5090): all report tasks follow the schema and the mock.
- RR-0545 (:2818-2821): Daylight everywhere; a dark element is a gap.
- RR-0978 (1) (:5177-5182): BottomSheetScrollView joins the closed host list.
- RR-0544 (:2808-2818): larger cards.
- fe.46 (Spec 136 :169): "a new library, a new component kind or a new binding outside §11b.5 is an operator ruling before it is built".
- fe.41 (Spec 136 :154): "It shows at the top on every target". This keeps the glance heading.
- fe.63 (Spec 136 :220): the heart is at the "top right of the option card and not on its picture".

Principles served: P6 "same everywhere" (FE-07) and the Daylight landing law.

Why this card runs now. Every path this card changes is outside the running lanes' diffs:
- task-97: staged, uncommitted.
- task-531: grounded.
- task-534 and task-496: building.

The page-table move of the legal line was the only overlap in PLAN-532-v1, and it leaves this card (§H).

B. No new component, binding or pattern
Everything is drawn with existing pieces:
- Parts of the REPORT table (mobile/src/components/surfaces/SurfaceRenderer.tsx:31; mapping.mobile.REPORT in bindings.json): View, Text, Button, Icon, SafeAreaView, Svg and SvgXml.
- Icons ChevronLeft and ChevronDown (:36).
- Actions back, open_page (:58, :164-167; already used by mobile/app/(app)/parcel-tool/account.tsx:53), close_detail and close_options.
- The two-tone wordmark through the existing accentTail data prop (:202-207; task-512).
- Existing colour keys in mobile/tailwind.config.js: report-wordmark, report-amber-soft, report-amber-ink, report-scrim ('#1d1b1847', :47), report-soft, report-outer, report-tile, report-card, report-line and report-button-border. The existing shadow keys are report-card and report-small.
- Existing @gorhom props: snapPoints, backgroundStyle, handleIndicatorStyle, handleComponent, and the backdrop's style and opacity.
- The 3-across glance uses the flex-wrap percentage pattern of BUILD_STAGE_LAYOUT.cells (mobile/src/constants/reportPage.ts:288-289).

A ref in any non-action prop is resolved by SurfaceRenderer.tsx:240, so `xml: {derived: 'mark'}` reaches SvgXml as a string. Derived is a declared ref kind, so the golden's T3 rule accepts it.

bindings.json, SurfaceRenderer.tsx, the page table and every web file are unchanged. If the lane finds it needs a new piece, it stops and asks.

C. The rows, as B5 draws them at phone width
Cites into the build files are at 0606c7505 [re-read at launch].

Bar (B5:56-61, :1080; reportPage.ts:52-59; ReportBinding.tsx:695-715, backProps)
- bar: min-h-[56px], with a border-b border-report-line hairline and shadow-report-small; top padding pl-[4px] pr-[16px].
- Back becomes a 44 px round Button (min-h-[44px] min-w-[44px] rounded-full) holding Icon ChevronLeft at size 22, and no word. Its accessibilityLabel is {content: 'back.text'}, an existing key.
- barTitle is text-[16px] leading-[24px] font-semibold text-report-ink.
- REPORT_BAR_CHEVRON becomes size 16 in the soft colour (REPORT_HEX.soft).
- Track this lot stays in the bar (RR-0535).
- The loading and lifecycle screens share the bar, so their props goldens move.
- Flag: the options button is drawn only when trees.options exists. That holds a value when the summary holds list.heading (task-521).

Cover (B5:366-383, :634/:694, :653-654, :695-696, :1088; ReportBinding.tsx:411-416, :566)
- reportProps wraps the title, address and summary sections in one View, testID report-cover, at the head of report-column: rounded-[24px] bg-report-card px-[14px] pt-[24px] pb-[16px] gap-[8px] shadow-report-card.
- First comes a head row (flex-row items-center gap-[8px]) holding:
  - the wordmark, a Text holding {content: 'build.wordmark'} ("MaxBLD", mobile_parcel_detail.content.json:23) with accentTail text-report-wordmark, at text-[24px] leading-[28px] font-bold;
  - the house mark, SvgXml 36×36, xml {derived: 'mark'}.
- The host puts data.derived.mark = markXmlOf() (mobile/src/lib/buildFrame.ts:189). It is a constant, always present, and is the mark the loading cover draws, so the loading screen now ends on the same cover the page opens with.
- The title stays 28/34 bold tracking-tight, with ™ as a nested Text holding {content: 'build.tm'} (:22).
- The address becomes text-[17px] leading-[24px] font-medium text-report-muted, and the -mt-[16px] goes.
- Fallback if T3 or the device refuses the derived xml: the cover ships without the mark, and the mark is listed in §H.

Glance (B5:371-383; ReportBinding.tsx:417-436, :478-483)
- summaryItems gains a form argument ('page' | 'sheet'). It stays one item form with two class sets (fe.31; task-521's "ONE item form", ReportBinding.tsx:476-477).
- The page form is 3 across: the wrap is flex-row flex-wrap justify-between gap-y-[12px], and each item is w-[31.5%] with gap-[2px], no border and no fill. Each item, top to bottom:
  - item.label at 13/16 semibold text-report-amber-ink;
  - item.title at 12/16 semibold ink, numberOfLines 2 (a new REPORT_CARD-style prop; 12.5 px fails T4's integer rule, golden :88-95);
  - item.max at 13/17 text-report-soft on its own line;
  - item.value and item.unit at 14/18 bold ink.
- There is no picture tile; task-485 adds it (§H).
- The sheet form is the B5 .jlist row (B5:294-297): today's row content, with classes only.
- The heading stays (fe.41).
- Items do not jump to their option (task-521 Question 2, ruled no jump).

Option frame and title row (B5:86, :94-98, :499-500, :1090-1111; reportPage.ts:122-138; ReportBinding.tsx:378-397)
- option: rounded-[24px] bg-report-outer p-[8px] shadow-report-card, with no border.
- The title row comes first, above the picture: flex-row items-start gap-[12px] px-[12px] pt-[12px] pb-[16px]. It holds:
  - a View flex-1, with the label part ("Option 1") at the existing optionLabel tokens and the title part under it at text-[22px] leading-[28px] font-bold text-report-ink tracking-tight, role header;
  - then the heart Button at the right of the row (fe.63; it is no longer a row of its own).
- The label stays visible until task-485's number badge replaces it (§H, open item 1, default yes).
- The heart-failed and heart-unloaded lines stay, under the row.
- pictureHead and heartRow go. The picture box keeps its tag and caption and is otherwise unchanged (picture, ground, tag and caption classes untouched; task-485 redraws it).
- The body padding is pt-[24px] px-[12px] pb-[12px]. specLabel is 12/16 semibold uppercase tracking-[0.06em] text-report-soft, mt-[8px] mb-[24px].
- Flag: the heart state comes from the host's useHeart. It holds a value for a saved lot only (fe.63); with none, no heart node is drawn, as today.

Tiles (B5:101-118, :411, :460-462; reportPage.ts:139-152; ReportBinding.tsx:161-174) [re-read at launch: task-132's unit opener, if task-132 has folded]
- tiles: flex-row gap-[8px].
- tile: flex-1 items-start gap-[8px] rounded-[16px] bg-report-tile pt-[24px] pr-[12px] pb-[12px] pl-[16px], with no border and no text-center.
- tileLabel is 14/20 semibold, left aligned. tileSub is 13/18 text-report-soft.
- tileValue is text-[30px] leading-[36px] font-bold. tileUnitWord is 14/20 semibold text-report-muted.
- badge: absolute -top-[12px] left-[12px], 13/18 semibold text-report-muted, on bg-report-card with a border-report-button-border ring.
- pill: rounded-[12px] (not full), text 14/20, shadow-report-small.
- count: bg-report-amber-soft text-report-amber-ink, 12/20 bold, h-[20px] min-w-[20px] px-[6px].
- tileWide is a row (flex-row justify-between items-baseline): label on the left, value on the right, mt-[24px].

Questions (B5:152-168, :700; reportPage.ts:172-178)
- vars: mt-[32px] pt-[32px] border-t border-report-line gap-[12px].
- qa: no border, fill or padding.
- A new key qaNext (border-t border-report-line pt-[24px] mt-[16px]) is used on each question after the first.
- qaQ is 18/24 semibold ink. qaAnswer is 17/28 normal ink.
- The How? pill is unchanged.

Sheets (B5:224-229, :418-436, :1810-1835, :2089-2095; ReportPageHost.tsx:107, :137-181)
- The backdrop gets style={{ backgroundColor: H.scrim }} and opacity={1}. H.scrim '#1d1b1847' is a new REPORT_HEX entry, the twin of report-scrim. This removes the library's black 50% veil, the only dark element on the page (RR-0545).
- The options sheet and the Add lot size sheet get backgroundStyle white (H.card) with a top radius of 24, and a 40×4 handle in H.buttonBorder.
- The options sheet title is 20/26 bold, and its list uses the glance sheet form.
- The See details and How? sheet becomes a full-height page:
  - snapPoints ['100%'], handleComponent null, background H.inner (the paper);
  - the binding puts a bar tree in front of the detail: SafeAreaView, then a 44 px round ChevronLeft Button (close_detail, accessibilityLabel {content: 'detail.back'}), then the option title part at 12/16 semibold text-report-soft, then the panel heading part at 17/22 bold;
  - the body padding is pt-[24px] px-[16px] pb-[32px].
- Flag: details_view 'sheet' comes from the server's layout row (view.layout.details). It holds a value on every page view.
- [re-read at launch] Check that the picker accepts the title part a second time in the detail bar. If it does not, the bar shows the panel heading only, and that is listed in §H.

Footer (B5:216-219, :1598-1604; reportPage.ts:221-222; ReportBinding.tsx:462-468)
- footer: border-t border-report-button-border pt-[24px] gap-[8px]. footerText is 13/18 text-report-soft.
- A links row comes first: flex-row flex-wrap gap-x-[24px], with three Buttons, each min-h-[44px] and transparent:
  - onPress {action: 'open_page', page: 'terms'}, then 'privacy', then 'help';
  - words {content: 'footer.terms'}, {content: 'footer.privacy'}, {content: 'footer.help'} at 14/20 semibold ink.
- The host adds open_page to its actions and maps it to openMaxbldPage (mobile/src/lib/maxbldHelp.ts:40), as the account screen does.
- The text order becomes change, then sources (the date), then copyright.
- The legal line keeps its place in the page table (§H).

Column (B5:74-75; reportPage.ts:46)
- column: mx-auto w-full max-w-[430px] gap-[32px] px-[16px] pt-[24px] pb-[48px].

D. Tests first, then code
C1 red: written before any code, in the two phone tests only, one test per row of §C.
- In mobile/__tests__/reportScreens.golden.test.ts:
  - Cover: report-cover is the column's first child with its classes; the wordmark ref carries accentTail; the SvgXml mark node has xml {derived: 'mark'}; ™ is a nested Text; the address classes.
  - Glance: the page form is three items per row at w-[31.5%], and the title has numberOfLines 2; the options sheet tree keeps the row form.
  - Bar: min-h-[56px]; the back Button has an Icon child and no Text child, and carries the back.text label.
  - Option: the first child of every option is the title row; it holds the label, the title (role header) and the heart, in that order, before the picture node; no pictureHead node exists.
  - The tile, badge, pill and count classes; vars, qa and qaNext.
  - Footer: three open_page Buttons in the order terms, privacy, help, then change, sources, copyright.
  - The column classes.
- In mobile/__tests__/reportPage.behaviour.test.tsx:
  - The host backdrop has style backgroundColor '#1d1b1847' and opacity 1.
  - The detail sheet has snapPoints ['100%'] and the back bar; pressing it calls close_detail.
  - Pressing each footer link calls openMaxbldPage with its page.
  - The heart tests at :312-325 still pass with the heart in the title row [re-read at launch].
- Plants, each of which must make a test fail: a default black backdrop, a bordered tile, the label drawn inside the picture, and a footer link without min-h-[44px].
- T1 to T5 stay as they are. T1 goes green only with the new props goldens.

Red evidence. The phone tests sit outside the root related run. They are made red with the phone test runner from mobile/ before any code, and the failing lines go to docs/reports/red-evidence/MF-131/c1-phone-red.txt. No root test is re-pinned, so there is no src red file.

Pins to re-grep at launch [re-read at launch]:
- The golden count and colour pins (:108, :110) and T4 (:88-95).
- The heart testIDs (behaviour :312-325).
- reportProps' signature, pinned by src/tests/surfaces/report-favourite.logic.test.ts:66 and kept unchanged.
- The bang pin of 5 (non-null-assertion-comment.logic.test.ts:37).
- src/tests/surfaces/report-mobile.logic.test.ts:38: the capture's props files must equal the committed ones byte for byte.
- The root importers of the phone binding, which must stay green: report-failure.logic.test.ts, nav-by-route.logic.test.ts and surface-conformance.logic.test.ts. If any goes red, the lane stops and asks; the card does not change them.

C2 green: the code and the generated outputs, committed through the real hooks.

E. Commits, gates and generated outputs
- C0: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-131-1.json and docs/reports/panels/MF-131.json, committed alone with the card. MF-131 is claimed in ~/Buildo-scratch/ids by mkdir before the plan review. The ledger holds MF-130 as the highest id. The queue's "Next free id" line reads MF-130, which is stale. PLAN-277 also named MF-131 and takes MF-132.
- C1: red (§D).
- C2: green. mobile-typecheck and mobile-tests are run by hand (.husky/pre-push-checks.sh:12-13) before the push station.
- Generated outputs, each with its generator:
  - `node scripts/surfaces/emit-mobile-surfaces.mjs --write`, then `--check`: mobile/src/generated/surfaces/mobile_parcel_detail.json, carrying the four new content keys.
  - The scratch reportProps run (as on task-132 integration#4 and task-485): the props member of src/tests/fixtures/report-page/props/ for the five page states, and for each loading and lifecycle state whose tree holds the bar.
- `npx tsx scripts/surfaces/report-page-capture.ts --check` must pass with no page golden and no landing sample moving. The props view members do not change, because the page table does not change.
- Not run, and not moved: seed-report-v2.mjs, report-presentation.json, web_landing.sample.json, the page goldens src/tests/fixtures/report-page/*.json, and the 127 registry. The registry's generator reads the census and schema.ts, not content files (scripts/violations/generate-surface-registry.mjs header). Its `--check` is run once at C2 [re-read at launch].
- Commit messages: "Task: task-532" and McFrontend-Task MF-131. No M-n, LC-n, R-XX, INV-n or BOOT-1 token. Rulings are named in words.
- Fold order:
  - Rule R5 (scripts/analysis/backlog-fold.mjs:95, :455-462, :502): this card's diff touches props/, inside the report family, and task-97's list of changed paths covers src/tests/fixtures/report-page/. So this card does not fold while task-97 is in output review or grounded, and task-97 does not fold while this card is.
  - Rule R9 sees no conflict with task-97 or task-531.
  - If task-485, task-132 or task-520 folds first, the second to fold merges by hand by Spec 137 §7.4. R9 refuses a props golden whose props member both sides changed (backlog-fold.mjs REBUILT_MEMBERS), so the merge rewrites that member with the reportProps run.
- Review size: about 90,000 to 120,000 characters of code and tests. The props goldens are about 2.5 MB (page_v21.mobile.json holds 733 className lines), so their diff is large [re-read at launch]. They are proved by T1 and their writer. If the code part goes over the 120,000 bound, the review runs in parts (RR-0968 form).

F. Layout
- 375 px:
  - The column is 343 wide and the cover's inner width about 315.
  - The glance is 3 across at about 99 px per item. Titles wrap to at most 2 lines; values stay on one line.
  - Option titles wrap beside the 44 px heart.
  - Tiles share the row by flex-1, and a long tile value wraps under its label.
  - The footer links wrap to two lines if needed (flex-wrap gap-x-[24px]).
- Tablet (the phone app on iPad): the existing max-w-[430px] column is centred, so the page lays out as on the phone. The phone app always shows the phone frame (PLAN-485 acceptance 4). B5's 768 px and 1100 px rules do not apply to the phone app.
- Needs a device look:
  - shadow softness on the cover and option cards;
  - the full-height detail sheet under the safe area;
  - tile heights lining up without subgrid;
  - the house mark at 36 px.

G. Placeholder and new words
- No no-value copy changes. Summary.not_evaluated stays "Not yet estimated" (page text, MF-83 sign-off; B5 reads "Not yet evaluated", which is listed in §H). The pending style stays REPORT_PENDING (reportPage.ts:11).
- New content keys in scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, each taken from B5 and an existing surface:
  - footer.terms "Terms of Service", footer.privacy "Privacy Policy" and footer.help "Help & Support" (B5:1599; mobile_parcel_account.content.json:18-20);
  - detail.back "Back to the report" (B5:1811).

H. Not built here, with the reason
Moved out by RR-1004 (phone files only):
- The legal-line order (legal before About this lot). It is a page-table change that would move the page goldens and landing sample task-97 is changing. It goes to task-132 if the operator agrees (open item 2), otherwise to a later card.
- The number badge, with "Option N" spoken but not shown (B5 .onum, .vh). It needs task-485's number parts. task-485 draws the badge in this card's title row, and the label becomes the badge's spoken label.
- The glance picture tile: task-485, placed in this card's page form (full width, 56 px, above) and sheet form (72×52, left).

Task-485's six departures (RR-0989), and which card draws each one on the phone:
1. Picture box: task-485.
2. Title above the picture: this card (the badge is task-485's).
3. Caption: task-485.
4. Side box: no card on the phone; B5 hides it below 1100 px (B5:76).
5. Summary layout: this card (the tile is task-485's).
6. Tiles on Options 5 to 8: task-485.

Kept different, each with the rule that keeps it:
- The heading stays (fe.41).
- The wordmark weight is 700, not 800 (T4).
- The glance title is 12 px, not 12.5 (T4).
- Track this lot stays in the bar (RR-0535).
- The heart sits in the title row, not on the picture (fe.63, RR-0652).
- Glance items do not jump to their option (task-521 Question 2).
- The bar does not name the option being read (it needs scroll tracking, a new pattern with no ruling).
- "Not yet estimated" stays (MF-83).
- The options sheet scrim is the report-scrim key (.28), not .32.
- The bar chevron stays while task-521's Question 1 is pending (reportPage.ts:39-41).
- The cover mark is left out only if the derived xml is refused (§C).

Other cards:
- The carousel: task-525.
- The roof forms: task-132.
- Options 5 to 8 content: task-135, task-138, task-186 and task-187.
- The neighbours strip: task-519.
- The This lot box: task-521.
- The lot-size sheet's form (MF-19) and the error screen (frame 9 is DATED): not here.
- RR-0996 item 3 and RR-0997 (3), the cost badge, the cost per sq ft row and the confidence row: the standard cost card (task-277 as widened by RR-1000 (3)), not this card.

Open with the operator. The plan is built on these defaults unless he says otherwise:
1. The option label stays visible as a small label above the title until task-485's badge arrives. Default yes.
2. task-132 carries the legal-line order. Recommended yes; this card does not depend on the answer.
3. task-485 depends on task-532 and draws the badge. Recommended yes; this card does not depend on the answer.
4. The lot-size box, ad box and About this lot box take B5's frame here: radius 24, padding and shadow, as class changes in reportPage.ts only. Default yes.
5. The footer repeats B5's legal sentence. Default no: it would need a page-table change, and the sentence is already shown once above.
6. "Report" in the title in amber. Default no: it would need a page-table split or a new brand rule.

I. Acceptance
1. Every in-scope row is drawn as B5 draws it at phone width, or is listed in §H with the rule, ruling or card that keeps it different. The in-scope rows are: bar, cover, glance, option frame and title row, tiles, questions, sheets, footer links and text order, column gaps, and the open item 4 boxes on the default.
2. No dark element on the phone report: every sheet backdrop is the report-scrim colour, and a planted library default fails a test.
3. No new component, binding or pattern: SurfaceRenderer.tsx COMPONENTS, ICONS and bindings.json are unchanged.
4. The option title row (label, title, heart) sits above the picture. The glance is 3 across on the page and keeps its row form in the options sheet.
5. No page-table or web change: report-page.json, report-presentation.json, web_landing.sample.json and src/tests/fixtures/report-page/*.json are byte-identical. Only the props member of the props goldens moves, written by the reportProps run.
6. The tests were red first, then green; mobile-typecheck and mobile-tests pass.
7. The operator walks the phone report on his device against B5 and accepts it.

J. Queue id needs
- MF-131: one prereg and one panel. It is claimed by mkdir in ~/Buildo-scratch/ids before the plan review.
- The queue row is written by the orchestrator on the board at launch (RR-0690 decision 4).
- No FE id; no FE rule is added.
- No round id until the review.
- Order: launch after this plan's review round and its grounder (the launch gate, scripts/analysis/backlog-lane.mjs:88-95). Fold when task-97 is not in its review-to-close window (rule R5). task-485, task-132 and task-520 re-read ReportBinding.tsx, reportPage.ts, ReportPageHost.tsx and the props goldens after this card folds. The second to fold merges by Spec 137 §7.4.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-08 (orchestrator; RR-0989, operator, verbatim: "Definetly, drop them from task 485 - it needs to match the most recent mock."; ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): task-485 drops its six named departures from draft v3; the planner of this card and the task-485 plan refresh agree, per departure, which card draws the mock's form (title above the picture and the summary layout are expected here; the picture box, caption and tiles on task-485), so nothing is planned twice and nothing is left out. The most recent mock is candidate 5 of lane report-draft-v4-c3 (~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html).

Dated note 2026-12-08 (orchestrator; RR-0989, operator, verbatim: "Definetly, drop them from task 485 - it needs to match the most recent mock."; PLAN-485-v7 section 6): each of the six mock items has one home. This card draws the phone title row above the picture with the number badge, and the phone summary layout (cover card and options at a glance). Task-485 draws the picture box, the caption and the small pictures on the phone, and all six on the web. This card runs after task-485 and is planned on its folded files (ReportBinding.tsx, reportPage.ts and the report goldens), so no item is planned twice.

Dated note 2026-12-09 (board record by the orchestrator): PLAN-532-v2 placed as the planner handed it back (read at board head 0606c7505; saved at ~/Buildo-scratch/lanes-20261209/plan532/PLAN-532-v2.txt, hand-back PLAN-532-v2-handback.txt), under RR-1004 (operator, verbatim: "the phone shell doesnt use the same files - can we start that task - basically everything is waiting for the capture job"). The Description note, the list of changed paths and acceptance criteria 1 to 7 are the planner's texts, placed through the card tool. The dependency on task-485 is removed: this card goes first; task-485, task-132 and task-520 re-read the shared hand files after it folds. Queue id MF-131 claimed in ~/Buildo-scratch/ids/MF-131 (PLAN-277 takes the next id). The plan is built on the defaults of its section H open list; those items are with the operator.
<!-- SECTION:NOTES:END -->
