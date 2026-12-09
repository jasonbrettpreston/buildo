---
id: TASK-532
title: >-
  McApp card: the phone report shell is drawn as the approved mock draws it
  (cover card, top bar, option card frame, tiles, questions, sheets, footer),
  RR-0984
status: BUILT
assignee:
  - '@lane-mcphone532'
created_date: '2026-12-09T01:40:00Z'
updated_date: '2026-12-09T16:10:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McFrontend
milestone: m-3
dependencies: []
references:
  - docs/reports/reviews/task-532/GROUNDER-PLAN.md
  - docs/reports/reviews/task-532/TRIAGE-PLAN.md
  - docs/reports/reviews/task-532/seat-integration-1.md
  - docs/reports/reviews/task-532/seat-reality-check-1.md
  - docs/reports/reviews/task-532/seat-regression-1.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-09/mcphone532/REPORT.md
  - docs/reports/lanes/2026-12-09/mcphone532/GROUNDER.md
  - docs/reports/lanes/2026-12-09/mcphone532/TRIAGE.md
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

Files: backlog/tasks/task-532 - McApp-card-the-phone-report-shell-is-drawn-as-the-approved-mock-draws-it-cover-card-top-bar-option-card-frame-tiles-questions-sheets-footer-RR-0984.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-131-1.json, docs/reports/panels/MF-131.json, docs/reports/red-evidence/MF-131/, .cursor/MCFRONTEND-QUEUE.md, mobile/src/constants/reportPage.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, src/tests/fixtures/report-page/props/, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-131-2.json
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Each in-scope row (bar, cover, glance, option frame and title row, tiles, questions, the sheet backdrop and the See details page, footer links and the order of change, sources and copyright, column gaps) is drawn as B5 draws it at phone width, or is listed in PLAN-532-v3 §H with the rule, ruling or card that keeps it different.
- [x] #2 No dark element: each of the three sheets (detail, lot size, options) draws the report-scrim backdrop, and a planted default backdrop fails a test on each.
- [x] #3 No new component, binding or pattern: SurfaceRenderer.tsx COMPONENTS, ICONS and bindings.json are unchanged.
- [x] #4 The option title row (label, title, heart) sits above the picture. The glance is 3 across on the page and keeps its row form in the options sheet.
- [x] #5 No page-table or web change: report-page.json, report-presentation.json, web_landing.sample.json and src/tests/fixtures/report-page/*.json are byte-identical. Only the props member of the five page props goldens moves, written by the write mode of reportScreens.golden.test.ts; the other eight props goldens are byte-identical.
- [x] #6 The tests were red first, then green; mobile-typecheck and mobile-tests pass.
- [ ] #7 The operator walks the phone report on his device against B5 and accepts it.
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [x] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [x] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [x] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [x] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [x] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [x] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [x] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
PLAN-532-v3.

Planner, read-only, 2026-12-09. Read at board head wf2/board 8292d27de (8292d27def4d312ecaf7495baaff31a2160735b2). No commit since 0606c7505 touches reportPage.ts, ReportBinding.tsx, ReportPageHost.tsx, the two phone tests, the props goldens or report-favourite.logic.test.ts (git log 0606c7505..8292d27de on those paths is empty), so the v2 line cites into them hold at this head. Every cite new in v3 was read at 8292d27de. The grounder's ruling (Sonnet-Rule-P532, GROUNDER-PLAN-r1) read at c1b6c0ff1. Each statement marked [re-read at launch] is measured again on the launch head before C1, together with every line cite into the three phone files. The card's Description carries the one list of changed paths (trap 10); this plan does not repeat it. v3 applies the grounder's folds F1 to F15 and the operator's rulings RR-1009 and RR-1010. RR-1011 is named where the plan touches the picture box.

Which mock governs: B5, B-draft-v4-candidate-5.html (~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/, the newest file there, 8 Dec 20:39), called "B5" below. The card text names draft v3 (B-current.html, RR-0794). RR-0989 "it needs to match the most recent mock" is the operator's word on task-485. B5 governing here is pending the operator (§H open item 7, default yes), and acceptance 7 names B5.

Known traps: Spec 137 §7.6 sha256:dd765dcdab10

Known traps
1: not applicable, no count pin moves: the 13 committed goldens (mobile/__tests__/reportScreens.golden.test.ts:108) and REPORT_COLOURS toHaveLength(40) (:110) stay, because no golden file and no tailwind colour key is added (H.scrim is a REPORT_HEX twin, not a tailwind key); S-sbind 683 does not count mobile_parcel_detail, which converted-surfaces.json lists under "report", not "converted" (scripts/surfaces/screen-checks.mjs:228); the ReportBinding.tsx bang pin stays 5 (src/tests/non-null-assertion-comment.logic.test.ts:37) because no `!` is added
2: applies, §E "Generated outputs": the phone slice with emit-mobile-surfaces.mjs, and the props member of the five page props goldens with the write mode of mobile/__tests__/reportScreens.golden.test.ts
3: applies, §E: the commit messages name MF-131 and give the rulings in words; FE ids follow scripts/analysis/mcbylaws/cite-parse.mjs:31
4: applies, header and §E "Fold order": every cite was re-read at 8292d27de (v2's at 0606c7505, unchanged since); no path this card changes is in any lane's diff (integration seat, at 9186baf30), so RR-1004's same-files condition holds and the card starts; the declared directory src/tests/fixtures/report-page/ on task-97's list of changed paths makes rule R5 hold this card's fold until task-97 leaves the review window, and R5 is re-checked at fold time against every window lane (task-531 and any later one), not task-97 alone
5: not applicable, no page-table key is added, removed or moved: scripts/surfaces/_schema/report-page.json is not changed, so no response fixture, page golden or landing-sample fill moves
6: not applicable, the card creates no new source file; its only new files are the prereg, the panel and the red-evidence lines, none under a chk3 component glob
7: applies, §D "Pins": the two phone tests are changed by this card, including the slice-key pin (behaviour :169) and T-B7 (behaviour :183); the root tests that import or read the phone binding (report-favourite.logic.test.ts :66, :67 and :69 among them) are re-grepped at launch and kept green unchanged
8: applies, §C: each flag's data source and when it holds a value are stated under the row that reads it
9: applies, §E: the props member, which report-page-capture.ts carries over unchanged (report-page-capture.ts:14, :203), is written by the committed, off-by-default write mode of reportScreens.golden.test.ts; report-page-capture.ts is not edited
10: applies, the list of changed paths is written once, in the card's Description
11: not applicable, this card writes no loop round or other tool record; C0 writes the prereg and the panel once
12: applies, §F
13: applies, §G
14: applies, §H: task-485's six departures, the RR-0996 item 3 routing, task-521's Question 1 chevron, and the loading cover moved to its own phone card (RR-1009 item 2, RR-1010)

A. Rule quotes
- RR-1009 (operator, 2026-12-09, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5356-5360), verbatim: "can we get these right". Ruled: both are to be got right: the cover house mark, and the false loading-cover sentence of v2.
- RR-1010 (:5362-5366), verbatim (the words that answer): "yes just like the mocks". Ruled: yes, just like the mocks. The page cover is drawn as B5 draws it. The loading screen is drawn as its own approved mock draws it, on a separate phone card (grounder F4).
- RR-1011 (:5368-5373) item 2, verbatim: "Look at the mock report and try it. It has an arrow to move to the concept images but there is an arrow to move back.  The main image becomes a small box in the top left corner as the user looks at the concept photos." Ruled: the picture box works as the mock does. Not this card's scope (§C Option frame).
- RR-1004 (:5327-5331), verbatim: "the phone shell doesnt use the same files - can we start that task - basically everything is waiting for the capture job". Ruled: task-532 starts now if it does not use the same files as the running work.
- RR-0996 (2) (:5279), verbatim: "All these are important if they dont share files maybe we can run some in other lanes. get started."
- RR-0984 (:5213), verbatim: "the phone report shell looks nothing like the mock. That needs to be sorted".
- RR-0988 (:5233), verbatim: "agreed for the new card for the phone lane - add the right lane label and priority". The card carries both: label LANE-PHONE and priority high.
- RR-0989 (:5238), verbatim: "Definetly, drop them from task 485 - it needs to match the most recent mock."
- RR-0964 (:5086-5090): all report tasks follow the schema and the mock.
- RR-0545 (:2818-2821): Daylight everywhere; a dark element is a gap.
- RR-0978 (1) (:5177-5182): BottomSheetScrollView joins the closed host list.
- RR-0544 (:2808-2818): larger cards.
- RR-0525 (:2717) and RR-0526 (:2721): the Account binding file and its new parts approved, open_page among them (Spec 126 §11b.7 dated note, 126:1058).
- RR-0839 (:4435) and task-521 Question 2, as task-521's card holds it, pasted: "Question 2 is ruled, not asked (RR-0839): the sheet rows are text rows with Close to return, as the phone summary rows are (the summary case comment, no jump yet, no scroll host). Search quoted: MORNING-DECISIONS.md searched for scroll host, jump to and Show in the list finds no ruling". The comment is at ReportBinding.tsx:418: "Mobile shows text only: no jump yet (no scroll host)."
- fe.46 (Spec 136 :169): "a new library, a new component kind or a new binding outside §11b.5 is an operator ruling before it is built".
- fe.41 (Spec 136 :154): "It shows at the top on every target". This keeps the glance heading.
- fe.63 (Spec 136 :220): the heart is at the "top right of the option card and not on its picture".
- Spec 126 §11b.3 row read for the phone report page (126:977): mobile_parcel_detail, REPORT, "mobile: a REPORT binding onto mobile library primitives", MF-44, MF-48. §11b.7 (126:1056-1058) read: the dated note carrying RR-0525 and RR-0526 for the Account binding. This card amends neither.

Superseded wording: the card Description's phrase "title above the picture with the number badge" is superseded by RR-1004's reading (the card's dated note 2026-12-09). The badge is task-485's (§H, pending open item 3).

Principles served: P6 "same everywhere" (FE-07) and the Daylight landing law.

Why this card runs now. No path this card changes is in any running lane's diff (integration seat at 9186baf30):
- task-97: staged; nothing under props/ and no phone file.
- task-531: grounded; its tracked-lots paths do not overlap.
- task-534 and task-496: backlog and review notes only.
- task-525: no list of changed paths yet (its card says its planner writes it). The overlap is none today and is read again at its plan.

The page-table move of the legal line was the only overlap in PLAN-532-v1, and it has left this card (§H).

B. No new component, binding or pattern
Everything is drawn with existing pieces:
- Parts of the REPORT table (mobile/src/components/surfaces/SurfaceRenderer.tsx:31; mapping.mobile.REPORT in bindings.json): View, Text, Button, Icon, SafeAreaView, Svg and SvgXml.
- Icons ChevronLeft and ChevronDown (:36).
- Actions back, close_detail, close_options, and open_page (:58, :164-167). open_page is the closed action approved for the Account binding (RR-0525, RR-0526) and used by mobile/app/(app)/parcel-tool/account.tsx:53. It is reused unchanged with its closed page list (help, terms, privacy), pending the operator (§H open item 8, default yes), because the approval was named for the account screen. The host gains it by adding 'open_page' to the Pick on its actions type (ReportPageHost.tsx:85). SurfaceRenderer.tsx is unchanged.
- The two-tone wordmark through the existing accentTail data prop (:202-207; task-512).
- The house mark is one more host read of the derived ref kind, which bindings.json ref_kinds declares and the host already feeds (address, checked, story; ReportPageHost.tsx:108). No new binding kind.
- numberOfLines, an existing prop (ReportBinding.tsx:261 and :696; non_display_keys).
- Existing colour keys in mobile/tailwind.config.js: report-wordmark, report-amber-soft, report-amber-ink, report-scrim ('#1d1b1847', :47), report-soft, report-muted, report-outer, report-tile, report-card, report-line and report-button-border. The existing shadow keys are report-card and report-small.
- Existing @gorhom props: snapPoints, handleComponent, and the backdrop's style and opacity. Also BottomSheetScrollView, already on this host's closed list (RR-0978) and already used for the options sheet.
- The 3-across glance uses the flex-wrap percentage pattern of BUILD_STAGE_LAYOUT.cells (mobile/src/constants/reportPage.ts:288-289).

A ref in any non-action prop is resolved by SurfaceRenderer.tsx:240, so `xml: {derived: 'mark'}` reaches SvgXml as a string. Derived is a declared ref kind, so the golden's T3 rule accepts it.

bindings.json, SurfaceRenderer.tsx, the page table and every web file are unchanged. If the lane finds it needs a new piece, it stops and asks.

C. The rows, as B5 draws them at phone width
Cites into the build files are at 8292d27de [re-read at launch].

Bar (B5:56-61, :1080; reportPage.ts:52-59; ReportBinding.tsx:695-715, backProps)
- bar: min-h-[56px], with a border-b border-report-line hairline and shadow-report-small; padding pl-[4px] pr-[16px].
- Back becomes a 44 px round Button (min-h-[44px] min-w-[44px] rounded-full) holding Icon ChevronLeft at size 22, and no word. Its accessibilityLabel is {content: 'back.text'}, an existing key. B5 and the approved loading mock (RR-0491) both draw an icon-only chevron. The miss screen keeps its worded Back to search.
- barTitle is text-[16px] leading-[24px] font-semibold text-report-ink.
- REPORT_BAR_CHEVRON becomes size 16 in the soft colour (REPORT_HEX.soft), as B5:1080 draws it. It belongs to task-521's pending Question 1, so C1 does not pin its size, and a no on Question 1 removes the constant.
- Track this lot stays in the bar (RR-0535).
- The bar is drawn by the host's top node on every screen (ReportPageHost.tsx:110), so its look changes on the loading, checked, miss, error and wall screens. That look is the one their own approved mock draws (RR-0491 mock .top: 56 px, hairline, shadow, 44 px round chevron, no word). The title is 16/24 semibold here against 14.5/700 there, listed in §H. No props golden holds the bar, so exactly five props members move: page_v21, page_all_null, page_no_ad, page_not_evaluated and page_option_hidden (.mobile.json); checking, ready, holding, error_lines, miss_lines, loading, error and miss stay byte-identical, and a git diff --stat on props/ proves it.
- Flag: the options button is drawn only when trees.options exists and an address exists (backProps builds it only when a title exists, ReportBinding.tsx:697). trees.options holds a value when the summary holds list.heading (ReportBinding.tsx:490; task-521).

Cover (B5:350, :366-383, :653-654, :694-696, :1088; ReportBinding.tsx:411-416, :566; ReportPageHost.tsx:132)
- reportProps wraps the title, address and summary sections in one View, testID report-cover, at the head of report-column: rounded-[24px] bg-report-card px-[14px] pt-[24px] pb-[16px] gap-[8px] shadow-report-card.
- The cover is, top to bottom:
  - The wordmark Text on its own: {content: 'build.wordmark'} ("MaxBLD", mobile_parcel_detail.content.json:23) with accentTail text-report-wordmark, at text-[24px] leading-[28px] font-bold. B5 draws 800; T4 allows 700 only, listed in §H.
  - The title row, flex-row items-start with gap-[10px]. First comes the house mark: a View h-[54px] w-[54px] mt-[8px] with aria-hidden, holding SvgXml xml {derived: 'mark'} at width and height 100% (the BuildAnimation.tsx:195 pattern). The size is B5's: 34 + .705 em at a 28 px title = 53.7 px; gap .36 em; top offset 34/2 - .33 em = about 8 px. Then the title, flex-1, so it wraps beside the mark: 28 px bold tracking-tight, with ™ as a nested Text holding {content: 'build.tm'} (:22). [re-read at launch] which line height B5 resolves: :350 says 1.08 and :653 sets --lh 34. The leading stays 34 unless the launch re-read shows 30.
  - The address: text-[17px] leading-[24px] font-medium text-report-muted, and the -mt-[16px] goes.
  - Then the glance.
- The host adds derived.mark = markXmlOf() (mobile/src/lib/buildFrame.ts:189) to the page tree's data at ReportPageHost.tsx:132 (today `{ ...NO_DATA, page: view }`). Derived is a declared ref kind the host already feeds.
- There is no no-mark fallback. The mark is the operator's ruling; if T3 or the device refuses, the lane stops and asks.
- The mark drawing is the one the loading cover also uses (buildFrame.ts:189). The loading screen's own cover (BuildAnimation.tsx:195, reportPage.ts:283-286 at 18 px mark, 16 px title, 13 px wordmark) is a separate drawing built from Mock 10 (RR-0757) and is not touched here (§H).

Glance (B5:371-383; ReportBinding.tsx:417-436, :476-483)
- summaryItems gains a form argument ('page' | 'sheet'). Both callers (:428 and :499) pass the form. Its docblock at ReportBinding.tsx:477 changes in the same commit from "ONE item form" to "one set of parts, two class sets" (fe.31; task-521).
- The page form is 3 across: the wrap is flex-row flex-wrap justify-between gap-y-[12px], and each item is w-[31.5%] with gap-[2px], no border and no fill. Each item, top to bottom:
  - item.label at 13/16 semibold text-report-amber-ink;
  - item.title at 12/16 semibold ink, numberOfLines 2 with min-h-[32px] (B5:380), so the values line up; 12.5 px fails T4's integer rule (golden :88-95);
  - item.max at 13/17 text-report-soft on its own line;
  - item.value and item.unit in one bold 14/18 ink block on their own page-form classes (B5:382). The summarySize wrapper is restructured for the page form only; the sheet form keeps today's wrapper.
- There is no picture tile; task-485 adds it (§H).
- The sheet form keeps today's row classes, which are the sheet form.
- The heading stays (fe.41).
- Items do not jump to their option (task-521 Question 2, pasted in §A).

Option frame and title row (B5:86, :94-98, :499-500, :1090-1111; reportPage.ts:122-138; ReportBinding.tsx:276-284, :378-397)
- option: rounded-[24px] bg-report-outer p-[8px] shadow-report-card, with no border.
- The title row comes first, above the picture: flex-row items-start gap-[12px] px-[12px] pt-[12px] pb-[16px]. It holds:
  - a View flex-1, with the label part ("Option 1") at the existing optionLabel tokens and the title part under it at text-[22px] leading-[28px] font-bold text-report-ink tracking-tight, role header;
  - then the heart Button at the right of the row (fe.63; it is no longer a row of its own).
- Heart null means no heart node and no spacer. The unloaded line stays on the first option frame only and sits under the title row. The alert line (heart failed) keeps role alert, sits under the row and does not wrap the title. The testIDs report-id-heart, report-id-heart-failed and report-id-heart-unloaded are unchanged. The heart onPress expression `onPress: heart.busy ? null : { action: 'heart', option: id }` is kept character for character, and favourite_scenario_key stays absent (report-favourite.logic.test.ts:67, :69).
- The label stays visible until task-485's number badge replaces it (§H, open item 1, default yes).
- pictureHead and heartRow go. The picture box keeps its tag and caption and is otherwise unchanged (picture, ground, tag and caption classes untouched). RR-1011 item 2 (the picture box works as the mock: an arrow to the concept images and an arrow back; the main image as a small box top left) is not this card's scope. It is the picture work of task-485 and task-525.
- The body padding is pt-[24px] px-[12px] pb-[12px]. specLabel is 12/16 semibold uppercase tracking-[0.06em] text-report-soft, mt-[8px] mb-[24px].
- Flag: the heart state comes from the host's useHeart. It holds a value for a saved lot only (fe.63); with none, no heart node is drawn, as today. An unsaved lot whose tracked list failed to load still shows the unloaded note on the first option only (useTrackedLots.ts:167).

Tiles (B5:101-118, :411, :460-462; reportPage.ts:139-152; ReportBinding.tsx:161-174) [re-read at launch: task-132's unit opener, if task-132 has folded]
- tiles: flex-row gap-[8px].
- tile: flex-1 items-start gap-[8px] rounded-[16px] bg-report-tile pt-[24px] pr-[12px] pb-[12px] pl-[16px], with no border and no text-center. Dropping the border is B5's drawing (B5:101-118); the badge stays across the tile edge.
- tileLabel is 14/20 semibold, left aligned. tileSub is 13/18 text-report-soft.
- tileValue is text-[30px] leading-[36px] font-bold. tileUnitWord is 14/20 semibold text-report-muted.
- badge: absolute -top-[12px] left-[12px], 13/18 semibold text-report-muted, on bg-report-card with a border-report-button-border ring.
- pill: rounded-[12px] (not full), text 14/20, shadow-report-small.
- count: bg-report-amber-soft text-report-amber-ink, 13/20 bold (B5:460-461), h-[20px] min-w-[20px] px-[6px].
- tileWide is a row (flex-row justify-between items-baseline): label on the left, value on the right, mt-[24px].

Questions (B5:152-168, :700; reportPage.ts:172-178)
- vars: mt-[32px] pt-[32px] border-t border-report-line gap-[12px].
- qa: no border, fill or padding.
- A new key qaNext (border-t border-report-line pt-[24px] mt-[16px]) is used on each question after the first.
- qaQ is 18/24 semibold ink. qaAnswer is 17/28 normal ink.
- The How? pill is unchanged.

Sheets (B5:418-436, :1810-1835, :2089-2095; the scrim only from B5:224-229; ReportPageHost.tsx:99-110, :137-181)
- The three sheets share one backdrop callback (ReportPageHost.tsx:107). It gets style={{ backgroundColor: H.scrim }} and opacity={1}. H.scrim '#1d1b1847' is a new REPORT_HEX entry, the hand twin of the report-scrim tailwind key (the existing pattern for style props that cannot take a class). This removes the library's black 50% veil, the only dark element on the page (RR-0545).
- The backdrop colour is the only change to the options sheet and the Add lot size sheet; their frame, handle, title and form are not drawn here (task-521 owns the options sheet; the lot-size form is MF-19). The options sheet list keeps today's row classes, which are the sheet form.
- The See details and How? sheet keeps index 0, enablePanDownToClose, onClose close_detail, the backdrop and the Android Back order (host :99-:104) unchanged. It becomes full height (snapPoints ['100%'], handleComponent null, paper background H.inner as today). So it still closes by swipe, backdrop press, Android Back and the bar's back Button.
- The bar (SafeAreaView, 44 px round ChevronLeft Button close_detail with label detail.back, the option title part at 13/18 semibold text-report-soft, the panel heading part at 17/22 bold) is a separate tree reportProps returns as detailBar. The host draws it above the body and outside the scroll (B5 .ds-bar is fixed).
- The body tree sits in BottomSheetScrollView, which RR-0978 already put on this host's closed list, so a long panel or How? body scrolls (B5 .ds-body scrolls). No new ruling. Body padding pt-[24px] px-[16px] pb-[32px].
- Flag: details_view comes from layout.details_view (report-layout.json sets sheet on the mobile row; the field is optional in PageView, ReportBinding.tsx:40). Absent or inline keeps the in-place panels and mounts no detail sheet and no bar.
- The picker shows a part twice (ReportBinding.tsx:84, "A part may be shown twice"), so the title part appears in the bar. A red test keeps this true.

Footer (B5:216-219, :1598-1604; reportPage.ts:221-222; ReportBinding.tsx:462-468)
- footer: border-t border-report-button-border pt-[24px] gap-[8px]. footerText is 13/18 text-report-soft.
- A links row comes first: flex-row flex-wrap gap-x-[24px], with three Buttons, each min-h-[44px] and transparent:
  - onPress {action: 'open_page', page: 'terms'}, then 'privacy', then 'help';
  - words {content: 'footer.terms'}, {content: 'footer.privacy'}, {content: 'footer.help'} at 13/18 font-normal text-report-muted (B5:216, :219 give the links no type override).
- The host adds open_page to its actions (the Pick at ReportPageHost.tsx:85 gains 'open_page') and maps it to openMaxbldPage (mobile/src/lib/maxbldHelp.ts:40), as the account screen does. openMaxbldPage catches and logs a failed open.
- The text order becomes change, then sources (the date), then copyright. The footer order is three parts picked by role in ReportBinding.tsx:464-466, a binding member, so report-page.json stays byte-identical.
- The legal line keeps its place in the page table (§H).

Column (B5:74-75; reportPage.ts:46)
- column: mx-auto w-full max-w-[430px] gap-[32px] px-[16px] pt-[24px] pb-[48px].

D. Tests first, then code
The layers: reportScreens.golden.test.ts asserts classes on the props trees, which is the 375 px equivalent at this layer (a pixel-width render is not possible here; the device look covers 360 and 375). reportPage.behaviour.test.tsx renders the host and is the phone suite's component layer (the mandated layer for component rendering and interactions).

C1 red: written before any code, in the two phone tests only, one test per row of §C.
- In mobile/__tests__/reportScreens.golden.test.ts:
  - Cover: report-cover is the column's first child with its classes. The wordmark ref carries accentTail and sits on its own line above the title row. The mark node is inside the title row, before the title, at 54 px (h-[54px] w-[54px]), aria-hidden, with an SvgXml child whose xml is {derived: 'mark'}. ™ is a nested Text. The address has its classes.
  - Glance: the page form is three items per row at w-[31.5%]; the title has numberOfLines 2 and min-h-[32px]; value and unit sit in one block below the max. The options sheet tree keeps today's row classes.
  - Bar: min-h-[56px]; the back Button has an Icon child and no Text child, and carries the back.text label. The chevron size is not pinned.
  - Option: the first child of every option is the title row; it holds the label, the title (role header) and the heart, in that order, before the picture node; no pictureHead node exists. With heart null the row has no heart node and no spacer.
  - The tile, badge, pill and count classes; vars, qa and qaNext.
  - Footer: three open_page Buttons in the order terms, privacy, help, then change, sources, copyright. The sources part still reads the FE-64 date part (role sources) and is not pending.
  - The detailBar tree: back Button close_detail with label detail.back, then the title part, then the panel heading part. The both() helper (golden :46) adds detailBar so T1 totality and T4 cover it.
  - The column classes.
- In mobile/__tests__/reportPage.behaviour.test.tsx (with a jest mock of the @/lib/maxbldHelp module, as accountPage.behaviour.test.tsx:33 does):
  - The test mounts the detail, lot-size and options sheets and asserts that each sheet's backdropComponent renders style backgroundColor '#1d1b1847' and opacity 1. One plant (a default backdrop) per mounted sheet fails.
  - The detail sheet has snapPoints ['100%'] and the back bar outside the scroll part. Pressing the bar's back calls close_detail. Android Back closes the detail. The body is inside the scroll part. A view without layout.details_view mounts no detail sheet and no bar.
  - The title part appears in the detail bar and in the option (the picker shows a part twice).
  - Pressing each footer link calls openMaxbldPage with its page.
  - The heart tests at :312-325 and the unloaded line at :329-334 still pass with the heart in the title row [re-read at launch].
- Plants, each of which must make a test fail: a default black backdrop on each sheet, a bordered tile, the label drawn inside the picture, a footer link without min-h-[44px], the mark after the title, and the detail bar inside the scroll.
- T1 to T5 stay as they are. T1 goes green only with the new props goldens.

Red evidence. The phone tests sit outside the root related run. They are made red with the phone test runner from mobile/ before any code, and the failing lines go to docs/reports/red-evidence/MF-131/c1-phone-red.txt. No root test is re-pinned, so there is no src red file.

Pins to re-grep at launch [re-read at launch]:
- The golden count and colour pins (:108, :110) and T4 (:88-95).
- The slice-key pin at behaviour :169: SCREEN_CONTENT_KEYS at ReportBinding.tsx:768 gains footer.terms, footer.privacy, footer.help and detail.back in the same commit.
- T-B7 at behaviour :183 changes to read the accessibilityLabel of report-back (back.text, "Back") and keeps the press, onBack and onRetry counts.
- The heart testIDs (behaviour :312-325, :329-334).
- reportProps' signature, pinned by src/tests/surfaces/report-favourite.logic.test.ts:66 and kept unchanged; the heart onPress expression at :67 kept character for character; favourite_scenario_key absent at :69.
- The bang pin of 5 (non-null-assertion-comment.logic.test.ts:37).
- src/tests/surfaces/report-mobile.logic.test.ts:38: the capture's props files must equal the committed ones byte for byte.
- The root importers of the phone binding, which must stay green: report-failure.logic.test.ts, nav-by-route.logic.test.ts, surface-conformance.logic.test.ts and report-colours.logic.test.ts. If any goes red, the lane stops and asks; the card does not change them.

C2 green: the code and the generated outputs, committed through the real hooks. C2 ends with a PASS or FAIL self-check list (Engineering Standards, Pre-Review Self-Checklist):
1. Five props goldens moved, eight byte-identical (git diff --stat on props/).
2. bindings.json, SurfaceRenderer.tsx and report-page.json unchanged.
3. Each sheet's backdrop is the scrim; each of the four detail closing ways works.
4. The mark is 54 px, left of the title, the title wrapping beside it.
5. No root test re-pinned; report-favourite.logic.test.ts green unchanged.
6. mobile-typecheck and mobile-tests green; no `!` added.

E. Commits, gates and generated outputs
- C0: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-131-1.json and docs/reports/panels/MF-131.json, committed alone with the card. MF-131 is claimed in ~/Buildo-scratch/ids by mkdir before the plan review. The ledger holds MF-130 as the highest id. The queue's "Next free id" line reads MF-130, which is stale. PLAN-277 also named MF-131 and takes MF-132.
- C1: red (§D).
- C2: green. mobile-typecheck and mobile-tests are run by hand (.husky/pre-push-checks.sh:12-13) before the push station. The hand gate runs with coverage off (pre-push-checks.sh:13, --coverage=false), and no coverage threshold is claimed.
- Generated outputs, each with its generator:
  - `node scripts/surfaces/emit-mobile-surfaces.mjs --write`, then `--check`: mobile/src/generated/surfaces/mobile_parcel_detail.json, carrying the four new content keys.
  - The props member of the five page_*.mobile.json goldens, written by the golden test's write mode. reportScreens.golden.test.ts gains a committed, off-by-default write mode. When REPORT_PROPS_WRITE=1 is set, at module load and before the goldens constant is built, it reads each of the five page goldens (PAGE_STATES), replaces only its props member with reportProps(view) (member order kept: harness, spec, surface, state, target, response_fixture, view, props), and writes JSON.stringify(golden, null, 2) plus a newline, the form report-page-capture.ts:203 writes and the root byte compare expects. No other member or file is touched, and nothing is written when the variable is unset. No new file, no tool outside the repo, and report-page-capture.ts (on task-97's list of changed paths) is not edited. Exact command, from mobile/: `REPORT_PROPS_WRITE=1 npx jest __tests__/reportScreens.golden.test.ts --ci`, then the same command without the variable. Then git diff --stat on props/ shows five files only, and the root byte compare (report-mobile.logic.test.ts:38) and T1 are green.
- `npx tsx scripts/surfaces/report-page-capture.ts --check` must pass with no page golden and no landing sample moving. The props view members do not change, because the page table does not change.
- Not run, and not moved: seed-report-v2.mjs, report-presentation.json, web_landing.sample.json, the page goldens src/tests/fixtures/report-page/*.json, and the 127 registry. The registry's generator reads the census and schema.ts, not content files (scripts/violations/generate-surface-registry.mjs header). Its `--check` is run once at C2 [re-read at launch].
- mobile/tailwind.config.js is not changed: the stale comment at mobile/tailwind.config.js:47 (it says rgba(0,0,0,.6) while the value is alpha .28) is left unchanged and noted here, because the file is not on this card's list of changed paths.
- Commit messages: "Task: task-532" and McFrontend-Task MF-131. No M-n, LC-n, R-XX, INV-n or BOOT-1 token. Rulings are named in words.
- Fold order:
  - Rule R5 (scripts/analysis/backlog-fold.mjs:95, :455-462, :502): this card's diff touches props/, inside the report family. No path this card changes is in any lane's diff, so RR-1004's same-files condition holds and the card starts. The declared directory src/tests/fixtures/report-page/ on task-97's list of changed paths makes R5 hold this card's fold until task-97 leaves the review window, and task-97 does not fold while this card is in it. R5 is re-checked at fold time against every window lane (task-531 and any later one), not task-97 alone.
  - Rule R9 sees no conflict with task-97 or task-531.
  - If task-485, task-132, task-520 or task-525 folds first, the second to fold merges by hand by Spec 137 §7.4. task-525 has no list of changed paths today; its overlap is re-read at its plan. R9 refuses a props golden whose props member both sides changed (backlog-fold.mjs REBUILT_MEMBERS), so the merge rewrites that member with the golden test's write mode.
- Review size: about 90,000 to 120,000 characters of code and tests. The props goldens are about 2.5 MB (page_v21.mobile.json holds 733 className lines), so their diff is large [re-read at launch]. They are proved by T1 and their writer. If the code part goes over the 120,000 bound, the review runs in parts (RR-0968 form).
- Time: GUESS, one lane day for C0 to C2 and one review round; no measured source.

F. Layout
- 375 px:
  - The column is 343 wide and the cover's inner width about 315.
  - The cover title wraps beside the 54 px mark in about 251 px.
  - The glance is 3 across at about 99 px per item. Titles take at most 2 lines over a reserved 32 px; values stay on one line.
  - Option titles wrap beside the 44 px heart.
  - Tiles share the row by flex-1, and a long tile value wraps under its label.
  - The footer links wrap to two lines if needed (flex-wrap gap-x-[24px]).
- Tablet (the phone app on iPad): the existing max-w-[430px] column is centred, so the page lays out as on the phone (the existing column, reportPage.ts:46). B5's 768 px and 1100 px rules do not apply to the phone app.
- Needs a device look, at 360 and 375 px:
  - shadow softness on the cover and option cards;
  - the full-height detail sheet under the safe area, its bar fixed and its body scrolling;
  - tile heights lining up without subgrid, and tile legibility (report-tile without a border) on the white frame;
  - the house mark at 54 px and the title wrapping beside it;
  - the glance titles at 360 px (B5's three-line rule is not built, §H);
  - the loading Stage under the 56 px bar.

G. Placeholder and new words
- No no-value copy changes. Summary.not_evaluated stays "Not yet estimated" (page text, MF-83 sign-off). B5 and the tracked list (RR-0542) read "Not yet evaluated"; that is listed in §H. The pending style stays REPORT_PENDING (reportPage.ts:11).
- New content keys in scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, each taken from B5 and an existing surface, and added to SCREEN_CONTENT_KEYS (ReportBinding.tsx:768) in the same commit:
  - footer.terms "Terms of Service", footer.privacy "Privacy Policy" and footer.help "Help & Support" (B5:1599; scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_account.content.json:18-20);
  - detail.back "Back to the report" (B5:1811).

H. Not built here, with the reason
Moved out by RR-1004 (phone files only):
- The legal-line order (legal before About this lot). It is a page-table change that would move the page goldens and landing sample task-97 is changing. Its keeper is pending the operator (open item 2); the default is a new small page-table card after task-97 folds, not task-132 (task-132 is roof forms).
- The number badge, with "Option N" spoken but not shown (B5 .onum, .vh). It needs task-485's number parts. task-485 draws the badge in this card's title row, pending open item 3, and the label becomes the badge's spoken label.
- The glance picture tile: task-485, placed in this card's page form (full width, 56 px, above) and sheet form (72×52, left).
- The loading cover and its hand-over to the page cover: not this card (RR-1004 phone files only; BuildAnimation.tsx and buildFrame.ts are not on this card's list of changed paths, and this card does not change the BUILD_STAGE_LAYOUT cover keys, reportPage.ts:282-287). A separate phone card, created before the 532 operator walk, carries RR-1010 (yes, just like the mocks). It starts with a picture comparison and no code.
- The picture box's carousel behaviour (RR-1011 item 2): task-485 and task-525, not this card.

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
- The glance title's three-line rule at a narrow container (B5:381) is not built: React Native has no container query, and a width hook is a new pattern (fe.46). Device look at 360 px.
- Track this lot stays in the bar (RR-0535).
- The heart sits in the title row, not on the picture (fe.63, RR-0652).
- Glance items do not jump to their option. No jump is the built state (ReportBinding.tsx:418, no scroll host; task-521 Question 2, RR-0839, pasted in §A). B5 draws links.
- The bar does not name the option being read (it needs scroll tracking, a new pattern with no ruling).
- The word Back is dropped from the bar: B5 and the approved loading mock draw an icon-only chevron, and the spoken label back.text stays.
- The bar title on the loading and lifecycle screens is 16/24 semibold (B5), not the loading mock's 14.5/700.
- "Not yet estimated" stays (MF-83), against B5 and RR-0542 "Not yet evaluated". The fix is a later page-table change (open item 10); AC 5 and RR-1004 bar a page-table change here.
- The options sheet scrim is the report-scrim key (.28), not .32.
- The bar chevron stays while task-521's Question 1 is pending (reportPage.ts:39-41).
- The footer's repeat of B5's legal sentence (open item 5) and "Report" in the title in amber (open item 6): each needs a page-table change, which AC 5 and RR-1004 bar here.
- The stale tailwind comment (tailwind.config.js:47) is left unchanged (§E).
- The lot-size box (GAP-LIST 7.1): not named in the card's closed row list; the card the operator names, pending item 4.
- The About this lot box (GAP-LIST 7.4): not named in the card's closed row list; the card the operator names, pending item 4.
- The Add lot size sheet frame (GAP-LIST 8.3): not named in the card's closed row list; the card the operator names, pending item 4.
- The lot-size box, the About this lot box and the Add lot size sheet frame are not in the card's closed in-scope list and are not built here (default no, pending the operator, item 4). If he says yes, his words are pasted into the card and the rows are added by a card edit before launch. The ad box is not a gap-list row and stays. The card's "This lot box" (task-521) is B5's 1100 px side card (B5:76), not these boxes.

Other cards:
- The carousel and the picture box behaviour: task-525 (and task-485).
- The roof forms: task-132.
- Options 5 to 8 content: task-135, task-138, task-186 and task-187.
- The neighbours strip: task-519.
- The This lot box and the options sheet's frame, handle and title: task-521.
- The lot-size sheet's form (MF-19) and the error screen (frame 9 is DATED): not here.
- The loading cover: the separate phone card above (owed).
- RR-0996 item 3 and RR-0997 (3), the cost badge, the cost per sq ft row and the confidence row: the standard cost card (task-277 as widened by RR-1000 (3)), not this card.

Open with the operator. Each item is built on the grounder's recommended default, marked as the default until he answers:
1. The option label stays visible as a small label above the title until task-485's badge arrives. Default (until the operator answers): yes. A no removes the label above the title until the badge arrives.
2. Who carries the legal-line order (a page-table change that moves task-97's files). Default (until the operator answers): a new small page-table card after task-97 folds, not task-132. This card does not depend on the answer.
3. task-485 depends on task-532 and draws the badge. Default (until the operator answers): yes. A no removes the §H hand-over of the badge to task-485.
4. The lot-size box, the About this lot box and the Add lot size sheet frame: build them in this card? Default (until the operator answers): no, a later phone card; they are class-only but outside the card's closed list and his keep-it-simple word.
5. The footer repeats B5's legal sentence. Default (until the operator answers): no (it needs a page-table change).
6. "Report" in the title in amber. Default (until the operator answers): no (it needs a page-table split or a new brand rule).
7. B5 (candidate 5) is the mock this card is walked against, not draft v3. Default (until the operator answers): yes (RR-0989, newest file).
8. Reuse the existing open_page action (approved for the Account screen) for the three report footer links. Default (until the operator answers): yes.
9. The loading cover (RR-1009 item 2, RR-1010): a separate phone card, not task-532. Default (until the operator answers): yes. 9b. The props goldens are written by the in-repo write mode, not a named scratch script. Default (until the operator answers): the in-repo write mode; if he prefers a scratch script, its path and exact command go in the card and he accepts it as a side place.
10. The empty-size word: the report says "Not yet estimated" while B5 and the tracked list say "Not yet evaluated". Default (until the operator answers): change the report word in a later page-table card.

I. Acceptance
1. Every in-scope row is drawn as B5 draws it at phone width, or is listed in §H with the rule, ruling or card that keeps it different. The in-scope rows are: bar, cover, glance, option frame and title row, tiles, questions, the sheet backdrop and the See details page, footer links and the order of change, sources and copyright, and column gaps.
2. No dark element on the phone report: each of the three sheets (detail, lot size, options) draws the report-scrim backdrop, and a planted default backdrop fails a test on each.
3. No new component, binding or pattern: SurfaceRenderer.tsx COMPONENTS, ICONS and bindings.json are unchanged.
4. The option title row (label, title, heart) sits above the picture. The glance is 3 across on the page and keeps its row form in the options sheet.
5. No page-table or web change: report-page.json, report-presentation.json, web_landing.sample.json and src/tests/fixtures/report-page/*.json are byte-identical. Only the props member of the five page props goldens moves, written by the write mode of reportScreens.golden.test.ts; the other eight props goldens are byte-identical.
6. The tests were red first, then green; mobile-typecheck and mobile-tests pass.
7. The operator walks the phone report on his device against B5 and accepts it.

J. Queue id needs
- MF-131: one prereg and one panel. It is claimed by mkdir in ~/Buildo-scratch/ids before the plan review.
- The queue row is written by the orchestrator on the board at launch (RR-0690 decision 4).
- No FE id; no FE rule is added.
- No round id until the review.
- Order: launch after this plan's review round and its grounder (the launch gate, scripts/analysis/backlog-lane.mjs:88-95). Fold when no window lane holds it under rule R5 (task-97 today). After this card folds, task-485, task-132, task-520 and task-525 re-read ReportBinding.tsx, reportPage.ts, ReportPageHost.tsx and the props goldens. The second to fold merges by Spec 137 §7.4.
- The separate loading-cover phone card is created before the 532 operator walk (§H).

Plan review round 1: 70 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-532/GROUNDER-PLAN.md; triage docs/reports/reviews/task-532/TRIAGE-PLAN.md
plan-compliance-inc-1#3 HIGH folded The backdrop colour
plan-compliance-inc-1#7 MED folded are not in the card'
plan-compliance-mobile-90#1 HIGH folded The options sheet li
plan-compliance-mobile-98#2 HIGH folded task-521 owns the op
plan-compliance-mobile-99-p1#1 MED folded The ad box is not a
plan-compliance-mobile-99-p2#1 MED folded The lot-size box (GA
plan-compliance-mobile-99-p2#5 MED folded open_page is the clo
plan-compliance-mobile-99-p2#6 MED folded Its keeper is pendin
plan-compliance-ms-1#1 MED folded No path this card ch
plan-compliance-ms-1#2 MED folded Default (until the o
plan-compliance-plan-protocol#1 HIGH folded The Add lot size she
plan-compliance-plan-protocol#4 MED folded No props golden hold
plan-compliance-surface-136#2 MED folded The About this lot b
plan-ux#3 MED folded footer links and the
plan-ux#5 MED folded The host draws it ab
integration#1 MED folded reportScreens.golden
integration#2 MED folded SCREEN_CONTENT_KEYS
integration#3 MED folded checking, ready, hol
reality-check#1 HIGH folded The size is B5's: 34
reality-check#2 MED folded to the page tree's d
reality-check#3 MED folded numberOfLines 2 with
reality-check#4 MED folded at 13/18 font-normal
regression#1 MED folded T-B7 at behaviour :1
regression#2 MED folded So it still closes b
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-08 (orchestrator; RR-0989, operator, verbatim: "Definetly, drop them from task 485 - it needs to match the most recent mock."; ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): task-485 drops its six named departures from draft v3; the planner of this card and the task-485 plan refresh agree, per departure, which card draws the mock's form (title above the picture and the summary layout are expected here; the picture box, caption and tiles on task-485), so nothing is planned twice and nothing is left out. The most recent mock is candidate 5 of lane report-draft-v4-c3 (~/Buildo-scratch/lanes-20261208/report-draft-v4-c3/B-draft-v4-candidate-5.html).

Dated note 2026-12-08 (orchestrator; RR-0989, operator, verbatim: "Definetly, drop them from task 485 - it needs to match the most recent mock."; PLAN-485-v7 section 6): each of the six mock items has one home. This card draws the phone title row above the picture with the number badge, and the phone summary layout (cover card and options at a glance). Task-485 draws the picture box, the caption and the small pictures on the phone, and all six on the web. This card runs after task-485 and is planned on its folded files (ReportBinding.tsx, reportPage.ts and the report goldens), so no item is planned twice.

Dated note 2026-12-09 (board record by the orchestrator): PLAN-532-v2 placed as the planner handed it back (read at board head 0606c7505; saved at ~/Buildo-scratch/lanes-20261209/plan532/PLAN-532-v2.txt, hand-back PLAN-532-v2-handback.txt), under RR-1004 (operator, verbatim: "the phone shell doesnt use the same files - can we start that task - basically everything is waiting for the capture job"). The Description note, the list of changed paths and acceptance criteria 1 to 7 are the planner's texts, placed through the card tool. The dependency on task-485 is removed: this card goes first; task-485, task-132 and task-520 re-read the shared hand files after it folds. Queue id MF-131 claimed in ~/Buildo-scratch/ids/MF-131 (PLAN-277 takes the next id). The plan is built on the defaults of its section H open list; those items are with the operator.

Dated note 2026-12-09 (board record by the orchestrator): PLAN-532-v3 and the amended acceptance criteria 1, 2 and 5 placed as the planner handed them back (read at board head 8292d27de; saved at ~/Buildo-scratch/lanes-20261209/plan532/PLAN-532-v3.txt, hand-back PLAN-532-v3-handback.txt). They fold F1 to F15 of plan review round 1 as ruled by the separate grounder Sonnet-Rule-P532 (~/Buildo-scratch/lanes-20261209/plan532/GROUNDER-PLAN-r1.txt), and carry RR-1009 (operator, verbatim: "can we get these right") and RR-1010 (operator, verbatim: "yes just like the mocks"): the cover house mark as the mock draws it; the loading cover is a separate phone card, not this one. The Description and the list of changed paths are unchanged. The plan's section H open items run on the grounder's recommended defaults until the operator answers.

2026-12-09 taken on the board at lane launch (lane mcphone532, worktree /Users/brettpreston_macmini/Buildo-wt-mcphone532, branch wf2/mcphone532), RR-0240

2026-12-09 lane mcphone532 commit 0: prereg-MF-131-1.json (round 266, claimed in ~/Buildo-scratch/ids/round-266 by mkdir; CoA totals copied by script from prereg-MF-126-1.json, round 264, the newest prereg on this tip) and docs/reports/panels/MF-131.json, committed alone with the card before any frontend path moves; the launch context file docs/reports/reviews/task-532/context-r2.md is committed with it.

2026-12-09 lane mcphone532 C1 red: the two phone tests (reportScreens.golden: column, cover, glance, bar, option title row, tiles, questions, footer, detail bar, the planted cases; reportPage.behaviour: the three sheet scrims with a planted default backdrop, the full-height detail page with its bar outside the scroll, the footer links, the cover mark, T-B7 reading the back label) written before any code and run on the HEAD code: 16 failed, 84 passed (docs/reports/red-evidence/MF-131/c1-phone-red.txt). The golden test gains the off-by-default REPORT_PROPS_WRITE write mode (plan section E). Deviation recorded: src/tests/surfaces/report-colours.logic.test.ts pins shadow-report-card in reportPage.ts to two uses (the option card and the lot-size box only, operator fix 5), so the cover is drawn without the card shadow (the white card, radius 24, its padding and gap as B5); B5 draws the cover with --sh-2; question for the operator, the root test is not changed.

2026-12-09 lane mcphone532 C2 green: the code and the generated outputs. Self-check (Engineering Standards, Pre-Review Self-Checklist): 1 PASS five props goldens moved (page_all_null, page_no_ad, page_not_evaluated, page_option_hidden, page_v21; only the props member, checked member by member against HEAD), the other eight byte-identical; 2 PASS bindings.json, SurfaceRenderer.tsx, report-page.json, report-presentation.json and tailwind.config.js unchanged; 3 PASS each sheet backdrop is H.scrim at opacity 1 (behaviour test), the detail closes by its bar Back, onClose (swipe, backdrop) and Android Back; 4 PASS the 54 px mark before the title in the title row (flex-1 title wraps beside it); 5 PASS no root test re-pinned, report-favourite pins kept (the reportProps signature line and the heart onPress expression unchanged); 6 PASS mobile-typecheck and mobile-tests (84 suites, 1474 tests) green, no non-null assertion added (8 before, 8 after). report-page-capture --check, emit-mobile-surfaces --check and the 127 registry --check pass. Deviations: (a) the cover has no card shadow (report-colours.logic pins the card shadow to the option card and the lot-size box, operator fix 5; question for the operator); (b) a third phone test, mobile/__tests__/reportScreen.mount.behaviour.test.tsx T-B2, read the visible word Back; it now reads the spoken label, and the path is added to the Files line through the CLI (the task-523 commit 0 precedent); (c) tiles keep flex-wrap so the wide unit tile takes its own row; (d) the C1 cover test looked the aria-hidden mark up without includeHiddenElements and is corrected in C2.

Dated note 2026-12-09 (lane mcphone532; RR-1017, operator, verbatim: "yes.", ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5401; route ruling ~/Buildo-scratch/lanes-20261209/mcphone532/route-p532-fe46.txt): the first C2 attempt was refused by the commit gate (FAIL:C:not-ruled:FE-46: the FE-46 row of Spec 135 is OWED, not RULED; cite-arms.mjs:161). Commit 0b lands prereg-MF-131-2.json (round 268, claimed in ~/Buildo-scratch/ids/round-268; round 267 is held by lane mcreport535), prereg 1 with FE-46 removed, alone with the card; prereg-MF-131-1.json is not edited. FE-31 (RULED) keeps the reuse rule. Its path and mobile/__tests__/reportScreen.mount.behaviour.test.tsx (T-B2 read the visible word Back, gone with the ruled icon-only Back) are added to the Files line through the CLI.

Dated note 2026-12-09 (lane mcphone532; route ruling ~/Buildo-scratch/lanes-20261209/mcphone532/route-p532-fe46.txt, section 4; for PLAN-532-v3 section H, kept different, appended, no sentence replaced): (1) The cover card is drawn without the card shadow: src/tests/surfaces/report-colours.logic.test.ts:87 and :100 pin shadow-report-card in reportPage.ts to two uses, the option card and the lot-size box (operator fix 5); the root test is not changed. Question for the operator's walk: 'B5 draws a soft shadow on the cover card; your earlier rule limits it to the option cards and the lot-size box; add the cover? (recommended yes, a later one-line pin change)'. (2) mobile/__tests__/reportScreen.mount.behaviour.test.tsx T-B2 read the visible word Back, gone with the ruled icon-only Back; it now reads the spoken label; the path was added to the Files line through the CLI in commit 0b 5098d8863 (UNVERIFIED whether the close gate reads the Files line against the plan hash). (3) The tiles keep flex-wrap so the wide unit tile takes its own full row, as B5:103 (.key.wide grid-column 1 / -1) draws it; device look owed. (4) The C1 cover behaviour test is corrected in C2 for a query bug (the aria-hidden mark needs includeHiddenElements), no assertion weakened; it was red at C1 because the old code draws no cover (docs/reports/red-evidence/MF-131/c1-phone-red.txt dated note).

2026-12-09 station (lane mcphone532): STATION PASS on the work commit a6b720194 (run a6b720194-20261209-104709; every step rc=0, mobile-typecheck, mobile-tests and the suite included, so the root tests that read the phone files ran); the pass file is copied into the lane folder as STATION.pass.

2026-12-09 output review round 1 inputs (lane mcphone532): after STATION PASS on a6b720194, the whole-range diff (check-lane-close.mjs --review-diff task-532: 104,660 characters, 12 paths) went through lens-input in two parts (in-out-code-review-p1.txt, in-out-code-review-p2.txt); the code-review lens ran once per part with --context docs/reports/reviews/task-532/context-r3.md and the five sections. 5 findings (MED 2, LOW 3) in FINDINGS.md, none triaged or folded. Task stays RUNNING: grounder owed. Card homes (RR-1018, route ruling ~/Buildo-scratch/lanes-20261209/mcphone532/route-p532-homes.txt, recorded in the lane REPORT.md): the later items of section H now have homes on existing cards (task-132 page-table items, task-525 the three box frames and the cover shadow question, task-510 the loading cover).

2026-12-09 output review round 1, correction (lane mcphone532): the first run of part 2 ended with no VERDICT line and the commit was refused by check-lane-close ('out-code-review-p2.txt: no VERDICT line (a failed run is not a lens output)'); part 2 was run again with the same command and the tool's output replaced. The counts are now 7 findings (MED 3, LOW 4), superseding the '5 findings (MED 2, LOW 3)' of the note above.

2026-12-09 dated note (lane mcphone532, the close): the separate grounder Sonnet-Rule-O532 ruled output review round 1 at 9e15bff78: 7 ids, 3 CONFIRMED (3 LOW), 4 REJECTED, 0 CONFLICT; GROUNDER.md placed unedited by the save tool (edc9dcb73). Outcomes in TRIAGE.md: 3 LOW pile; check-lane-close.mjs --outcomes: checked 3 ids, exit 0. The four lane deviations (the cover without the card shadow; the third phone test on the Files line; the tiles keep flex-wrap; the C1 cover test query fix) are ALLOWED (route-p532-fe46.txt). One review round; no round 2 (no MED stands, no code or test change after round 1). STATION PASS on a6b720194, after which only records changed. Acceptance 1 to 6 ticked; 7 (the operator walk against B5) stays open. The cover-shadow question is the operator's, asked at his walk; its home is task-525 (RR-1018, route-p532-homes.txt), as are the three box frames; the page-table items are on task-132 and the loading cover on task-510. Definition of Done 6 is the orchestrator's queue row on the board; 9 and 10 open. Not folded: the fold waits for task-97 to leave the review window (rule R5).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Landed on wf2/mcphone532: 5f4935974 commit 0, prereg-MF-131-1 (round 266) and the MF-131 panel with the card; 77ad4de34 C1 red (the two phone tests on the HEAD code: 16 failed, 84 passed; docs/reports/red-evidence/MF-131/c1-phone-red.txt); 5098d8863 commit 0b, prereg-MF-131-2 (round 268) without FE-46 (OWED row; RR-1017); a6b720194 C2 green: the phone report shell as B5 draws it (cover card with the wordmark, the 54 px house mark beside the title and the glance three across; the 56 px bar with the icon-only Back; the option title row above the picture with the heart; tiles, questions, footer links then change, sources, copyright; the report-scrim backdrop on the three sheets; See details as a full-height page with its own bar), the five page props goldens' props member, the phone slice with four content keys; mobile-typecheck and mobile-tests (84 suites, 1474 tests) green; 4ca7fbdd1 STATION.pass (STATION PASS a6b720194); 9e15bff78 output review round 1 (code-review lens, two parts, 7 findings); edc9dcb73 grounder file and TRIAGE.md.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 3 pile; grounder docs/reports/lanes/2026-12-09/mcphone532/GROUNDER.md; triage docs/reports/lanes/2026-12-09/mcphone532/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
