# Review context for task-532 (no plan id) written 2026-12-09 by backlog-brief.mjs (round 3)

## Task
task-532 McApp card: the phone report shell is drawn as the approved mock draws it (cover card, top bar, option card frame, tiles, questions, sheets, footer), RR-0984
status: RUNNING · milestone: m-3 · assignee: @lane-mcphone532 · labels: LANE-PHONE, McApp, McFrontend

## Description
Operator, verbatim (RR-0984, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md): "If the phone lane needs a card its going to be the phone report shell looks nothing like the mock. That needs to be sorted". RR-0988: "agreed for the new card for the phone lane - add the right lane label and priority".

What it is: the phone report page is redrawn to match the approved report draft v3 at phone width (~/Buildo-scratch/mcfrontend/report-themes/pub-v3/B-current.html; RR-0794 the approved version; RR-0533 mock from the approved artifact; RR-0545 Daylight everywhere, a dark element is a gap). The measured gap list is the starting input: ~/Buildo-scratch/lanes-20261209/phone-shell-gap/GAP-LIST.md (read from code and the mock, not from a running app; each row is re-measured by the planner).

In this card (rows of the gap list that no other card covers): the white cover card with the wordmark and house mark at the top of the page; the top bar shape; the option list as the mock draws it; the option card frame (corner radius, padding, title above the picture with the number badge); the tile look (alignment, border, number size, count chip); the questions without inner boxes; the sheet backdrop in the Daylight scrim colour (the report-scrim colour of mobile/tailwind.config.js is defined and unused); See details as the mock's full-height page; the footer links and the order of the legal line; the section gaps.

Not in this card (named so nothing is planned twice): the pictures in the option cards and the thumbnail tile (task-485); the carousel and See blueprint (task-525); roof forms and Options 3 and 4 (task-132); Options 5 to 8 content (task-135, task-138, task-186, task-187); the neighbours strip (task-519); the This lot box and the options sheet (task-521); the lot view drawings where no part kind is ruled.

Constraints: existing components, bindings and patterns only (RR-0978 item 1 closed the phone report host component list, fe.46; a new one needs a named reason and a ruling); the page binds to DB fields through the schema; no made-up content (RR-0964). Shares mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/constants/reportPage.ts and the report goldens with task-485, task-132, task-520 and task-525: the planner measures the overlap and names the order or the second-fold merge (Spec 137 section 7.4). Task-485's six named departures from draft v3 on the phone are open with the operator (RR-0988: why dropped, what is lost); the planner lists, per departure, which card draws the mock's form.

Dated note 2026-12-09 (operator, verbatim: "the phone shell doesnt use the same files - can we start that task - basically everything is waiting for the capture job"; RR-0996 (2): "if they dont share files maybe we can run some in other lanes"): this card is re-cut as PLAN-532-v2 (board 0606c7505) to run ahead of task-485 and beside task-97. It changes phone files only. The legal-line order (a page-table change) leaves this card. The number badge and the glance picture tile are drawn by task-485 in this card's title row and glance forms. Until then the option label shows as a small label above the title. Order: task-532 is no longer after task-485; task-485, task-132 and task-520 re-read the shared hand files after this card folds, and the second to fold merges by Spec 137 §7.4.

Files: backlog/tasks/task-532 - McApp-card-the-phone-report-shell-is-drawn-as-the-approved-mock-draws-it-cover-card-top-bar-option-card-frame-tiles-questions-sheets-footer-RR-0984.md, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-131-1.json, docs/reports/panels/MF-131.json, docs/reports/red-evidence/MF-131/, .cursor/MCFRONTEND-QUEUE.md, mobile/src/constants/reportPage.ts, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, src/tests/fixtures/report-page/props/, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, scripts/analysis/bylaw-validation/coa-expected/prereg-MF-131-2.json

## Acceptance criteria
- #1 Each in-scope row (bar, cover, glance, option frame and title row, tiles, questions, the sheet backdrop and the See details page, footer links and the order of change, sources and copyright, column gaps) is drawn as B5 draws it at phone width, or is listed in PLAN-532-v3 §H with the rule, ruling or card that keeps it different.
- #2 No dark element: each of the three sheets (detail, lot size, options) draws the report-scrim backdrop, and a planted default backdrop fails a test on each.
- #3 No new component, binding or pattern: SurfaceRenderer.tsx COMPONENTS, ICONS and bindings.json are unchanged.
- #4 The option title row (label, title, heart) sits above the picture. The glance is 3 across on the page and keeps its row form in the options sheet.
- #5 No page-table or web change: report-page.json, report-presentation.json, web_landing.sample.json and src/tests/fixtures/report-page/*.json are byte-identical. Only the props member of the five page props goldens moves, written by the write mode of reportScreens.golden.test.ts; the other eight props goldens are byte-identical.
- #6 The tests were red first, then green; mobile-typecheck and mobile-tests pass.
- #7 The operator walks the phone report on his device against B5 and accepts it.

## Implementation Plan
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

## Implementation Notes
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

## References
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
- RR-0491 loading screen endings mock approved, loading line centred — "Teh mock looks great! 1 Change (1) Still building - Loading the report shuld be centered horizontally as opposed to left justified. Approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2563)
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
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved — "3 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2718)
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved — "approved McaPP card 2 The approval sentence for the Account binding file (McApp card 2)" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2722)
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open — "Q0 A Q1 A Q2 A Q3 why wouldn't the numbers exist the animation is 40 seconds" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2761)
- RR-0536 Card 3: the three added sentences approved
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\"
- RR-0541 McWeb card 7: existing Stripe prices; Daylight; page after purchase A; new parts approved
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands — "1. Use the detached2 a yes 2b yes 1 approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2796)
- RR-0543 Tracked Lots list source C (stored result only); task-265 planned now
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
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
- RR-0794 the approved report design is draft v3 — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0166 Answer ONE-12
- RR-0799 the report value ladder
- RR-0803 task-132 size
- RR-0741 ridge the other way
- RR-0656 costs read Not yet available
- RR-0804 roof pairing table stored now on task-130
- RR-0805 one bounded push of d3ca67d6c approved; the small test fix goes by the small-fix card path, not an orchestrator commit
- RR-0922 the phone draws report pictures with expo-image, added to the closed component list (task-485 Q1); task-522 round 2 in three parts; the down chevron icon
- RR-0923 signed-in customers are shown the report's main pictures through short-lived server-signed links (task-485 Q2); delivery to be best in class
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock — "Worktrees removed.  Definetly, drop them from task 485 - it needs to match the most recent mock." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5240)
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
- RR-0491 loading screen endings mock approved, loading line centred (names RR-0491) — "Teh mock looks great! 1 Change (1) Still building - Loading the report shuld be centered horizontally as opposed to left justified. Approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2563)
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved (names RR-0525) — "3 yes" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2718)
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved (names RR-0526) — "approved McaPP card 2 The approval sentence for the Account binding file (McApp card 2)" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2722)
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected (names RR-0533) — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open (names RR-0535) — "Q0 A Q1 A Q2 A Q3 why wouldn't the numbers exist the animation is 40 seconds" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2761)
- RR-0542 Tracked Lots: empty size slot Not yet evaluated; Address not published; option names approved; largest option stands (names RR-0542) — "1. Use the detached2 a yes 2b yes 1 approved" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2796)
- RR-0544 answers on card 7, card 4, card 8, store on first open; larger cards (names RR-0544) — "1a 2 a - sotre on first open - just ensure this hasnt bee n built already Card 4 1a 2 yes 3 a Card 8 1A 2. a 3.b we also creating larger cards/tasks. This works better with out process so keep that in mind. 4a what are the major tasks remaining in McApp and McWeb? Let's me see the line-up per lane and the dependencies" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2809)
- RR-0545 the landing page is the MaxBLD Lot Intelligence artifact in Daylight (names RR-0545) — "Regarding the McWeb line-up ensure that we are using the MaxBLD Lot Intelligence aritfact in teh Daylight mode - this is the key approved landing page" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2819)
- RR-0794 the approved report design is draft v3 (names RR-0794) — "obviously the current one" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:4171)
- RR-0989 the six named departures are dropped from task-485; the card matches the most recent mock (names task-532, RR-0989) — "Worktrees removed.  Definetly, drop them from task 485 - it needs to match the most recent mock." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:5240)

## Prior reviews and lane reports
### task-532 (this task)
- docs/reports/reviews/task-532/FINDINGS-PLAN.md
- docs/reports/reviews/task-532/FOLD-CHECK.md
- docs/reports/reviews/task-532/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-532/GROUNDER-PLAN.md
- docs/reports/reviews/task-532/TRIAGE-PLAN.md
- docs/reports/reviews/task-532/seat-integration-1.md
- docs/reports/reviews/task-532/seat-reality-check-1.md
- docs/reports/reviews/task-532/seat-regression-1.md

## Dependencies
- (none)
