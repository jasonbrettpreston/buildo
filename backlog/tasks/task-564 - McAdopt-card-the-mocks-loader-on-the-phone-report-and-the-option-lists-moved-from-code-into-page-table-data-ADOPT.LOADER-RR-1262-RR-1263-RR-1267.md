---
id: TASK-564
title: >-
  McAdopt card: the option lists moved from code into page-table data and the
  three category chips drawn from the server counts (ADOPT.LOADER part 1;
  RR-1262, RR-1263, RR-1267, RR-1330)
status: BUILT
assignee:
  - '@lane-mcchips564'
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-23T09:33:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies:
  - TASK-563
  - TASK-561
  - TASK-557
references:
  - docs/reports/reviews/task-564/seat-integration-1.md
  - docs/reports/reviews/task-564/seat-reality-check-1.md
  - docs/reports/reviews/task-564/seat-regression-1.md
  - docs/reports/reviews/task-564/GROUNDER-PLAN.md
  - docs/reports/reviews/task-564/TRIAGE-PLAN.md
  - docs/reports/reviews/task-564/FOLD-CHECK.md
  - docs/reports/reviews/task-564/GROUNDER-PLAN-2.md
  - compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
  - compliance:eng-all docs/specs/00_engineering_standards.md
  - compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
  - compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
  - compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
  - compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
  - compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
  - compliance:plan-protocol docs/specs/00-architecture/plan-protocol.md
  - compliance:inc-1 backlog/docs/increments/doc-4 - Increment-1-requirements.md
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-23/mcchips564/REPORT.md
  - docs/reports/lanes/2026-12-23/mcchips564/GROUNDER.md
  - docs/reports/lanes/2026-12-23/mcchips564/TRIAGE.md
priority: high
type: build
ordinal: 235210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: McAdopt card: the option lists moved from code into page-table data and the three category chips drawn from the server counts (ADOPT.LOADER part 1; RR-1262, RR-1263, RR-1267, RR-1330)

This card is ADOPT.LOADER part 1, card 6 of the McAdopt cards. The loader draw was split to ADOPT.LOADER-2 at registration (RR-1238; Scope-Grounder-N8, 2026-12-22, ~/Buildo-scratch/lanes-20261222/card564/A4-SCOPE-RULING.txt).

What it builds:
1. The option lists move into data. STORY_OPTION_KEYS and STORY_OPTION_IDS at mobile/src/components/surfaces/ReportBinding.tsx:1169 and :1172 become a `loader` list of eight rows in scripts/surfaces/_schema/report-page.json, emitted into the report slice by scripts/surfaces/emit-mobile-surfaces.mjs and read by storyWordsOf and storyRowsOf.
2. The three category chips (New Build, Renovate Existing, Rental Build) are drawn as their own tree from the server's `counts` (task-557): the word, the order and the lock only, no number; a zero chip is dimmed and disabled; a press selects the category. The response fixtures for the entered and v21 states gain `counts`.
3. The six VIEW-S owed entries tagged task-126 in report-page.json and their pins are closed.
4. scripts/analysis/proof-slices.json:14, which reads blockedBy task-317, is repointed to task-267 in its own code commit.

Not on this card: the loader's drawing, Skip, the closing with its three numbers and the Locked and Unlocked marks, and item 3 of task-545 (the new card ADOPT.LOADER-2, RR-1238); the renovation loader (task-537); the report frame and the back button (task-565); the option component, each roof form as its own card and the lot_size and lot_details rows (task-566); the engine (task-563).

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock, pinned by sha at this card's plan.

Size: expected about 140,000 bytes of review diff, stop-and-report 185,000, stop 215,000, at registration after the split (RR-1238; Scope-Grounder-N8, 2026-12-22). The registered 269,000 and 325,000 are prior text, kept.

Order and dependencies: It depends on task-563, task-561 and task-557 and is planned after task-126 folds. ADOPT.LOADER-2 waits on this card; ADOPT.SHELL (task-565) waits on ADOPT.LOADER-2. Cards 6 to 10 share ReportBinding.tsx and ReportPageHost.tsx, so they run one after another, and each is planned only after the one before it folds.

Ids claimed in the ledger: MF-152, round-293. FE ids are claimed at plan time. No migration.

Named readers: the many tests that read mobile/src/components/surfaces/ReportBinding.tsx and mobile/src/components/surfaces/ReportPageHost.tsx; every reader of STORY_OPTION_KEYS and STORY_OPTION_IDS; scripts/analysis/proof-slices.json and its readers. The reader list comes first, at A2, re-run on the folded head; the ruled draft Files line and the importers to name one by one are in section D of the scope ruling.

Known failure points: the plan goes stale after the previous fold, so every cite is re-read on the folded tree (trap 4). The first step runs node scripts/analysis/report-schema.mjs --check green. report-page.json line 2 (21,905 bytes) and line 635 are never edited. No FE id is claimed unless the planner finds one is needed (Spec 135 line 17 counts twice if rewritten). Generated files (the slice, the reference md, the goldens) are regenerated by their writers, never hand-edited. Shared failure points: readers in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295); a generated-output folder is cleared only by being on the Files line; triage quotes hold no asterisk, backtick or double quote; posting the plan review moves the plan hash, so the grounder re-issues after the post; a path under src/tests/surfaces needs a prereg file, a panel record and the McFrontend-Task trailer; the output review is one separate reviewer.

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).

Dated note 2026-12-22 (RR-1238; RR-1330): prior title, kept: "McAdopt card: the mock's loader on the phone report, and the option lists moved from code into page-table data (ADOPT.LOADER; RR-1262, RR-1263, RR-1267)". Prior items 1 and 4 of What it builds (the loader of the approved mock on the phone report; item 3 of task-545) moved to ADOPT.LOADER-2.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-152-1.json, docs/reports/panels/MF-152.json, docs/reports/red-evidence/MF-152/, scripts/surfaces/_schema/report-page.json, scripts/surfaces/emit-mobile-surfaces.mjs, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, scripts/analysis/proof-slices.json, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/constants/reportPage.ts, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/buildAnimation.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, src/tests/surfaces/report-page.logic.test.ts, src/tests/surfaces/report-gallery.logic.test.ts, src/tests/surfaces/option-literal-scan.logic.test.ts, src/tests/surfaces/build-animation-content.logic.test.ts, src/tests/report-schema.logic.test.ts, src/tests/parcels-lookup-page.logic.test.ts, src/tests/proof-slice.logic.test.ts, src/tests/fixtures/report-page/, src/tests/fixtures/surfaces/report/, scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json, docs/reference/maxbld-report-v2-schema.md
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard.
- [x] #2 M2: not applicable: the compare maps no chips group (report-compare.mjs:97) and accepted is empty.
- [x] #3 M3: met when the schema check is green at the first step and at close; RS-13 strict is vacuous while accepted is empty.
- [x] #4 M4: every field the chips and the slots show traces to the signed field table or a page-text key; the option lists are data, not literals in code.
- [x] #5 M5: lines added and removed in the three named source trees are reported, with the two option lists named as deleted from code and the existing components named as reused.
- [x] #6 M6: both seat answers are recorded as finding lines and ruled by the grounder.
- [x] #7 M7: the chips and the slot reads are built with existing components (Renderer, select_chip, the chip classes, Icon Lock); no mock page file, mock-only text or trial data is in the diff.
- [x] #8 STORY_OPTION_KEYS and STORY_OPTION_IDS are gone from ReportBinding.tsx and the lists are read from page-table data.
- [x] #9 proof-slices.json:14 is repointed in its own code commit.
- [ ] #10 Moved 2026-12-22 to ADOPT.LOADER-2 (RR-1238): item 3 of task-545; not met by this card.
- [x] #11 The checklist stages A to F are in the plan (RR-1242).
- [x] #12 The six VIEW-S owed entries tagged task-126 are removed and TG3's PINNED_OWNERS, TG4's count, the report-gallery owed pins and the gap pin are re-pinned with prior-pin comments.
- [x] #13 The chips draw word and lock from counts only; a zero chip is dimmed and disabled; a locked chip is pressable; with no counts no chip row is drawn; no chip tree is mounted while the loading branch shows.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
# PLAN-564-v2: the option lists as page-table data, and the three category chips drawn from the server counts (ADOPT.LOADER part 1)

## 0. Basis

- Card: task-564 (MF-152, round-293). Board head: 195f4d28c (wf2/board). Code is unchanged since 90e2a41a5: git diff --stat 90e2a41a5 195f4d28c outside docs/reports and the card is empty. Every cite this fold touches was re-read at 195f4d28c.
- task-557 (fold 1272877f2) and task-126 (fold c182d0a1c) are folded.
- Scope ruling: Scope-Grounder-N8, ~/Buildo-scratch/lanes-20261222/card564/A4-SCOPE-RULING.txt. It binds except where section 14 names a correction.
- Plan review: Plan-Grounder-K6, docs/reports/reviews/task-564/GROUNDER-PLAN.md (41 CONFIRMED, 23 REJECTED). Design rulings D1 to D7, ~/Buildo-scratch/lanes-20261222/card564/DESIGN-RULINGS.txt. The orchestrator accepted all of them, and each one is reversible.
- Standard: docs/specs/02-web-admin/mcadopt-standard.md, applied whole (trap 15).
- Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html, sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076.
- Field table: ~/Buildo-scratch/lanes-20261222/mock-phone-report-v34/FIELD-TABLE-v34.md.
- The chip words are page-text keys (report.new_build, report.renovate_existing, report.rental_build). The server sends them in counts[].word.
- Domain: Admin (mobile/) plus Backend for the scripts/surfaces data and generator edits. Precedent: task-557 and task-561 edited the same schema and generator files.
- Execution provider: claude, because the lane runs npx tsx, jest and git, which the engine bash_allow list does not cover (Spec 08:373).

Ruling quotes, copied with rule-lists.mjs quote:

Ruling: RR-1329 "re-use existing components"
Ruling: RR-1254 "6 with a lock like the mock"
Ruling: RR-1326 "it should read what the lot can deliver"
Ruling: RR-1327 "1 yes 2 yes 3 yes"
Ruling: RR-1238 "seperating a card"
Ruling: RR-1242 "are A thru F in the plan"
Ruling: RR-1330 "can you also run 564"

Mock quotes, copied with rule-lists.mjs quote:

Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "' + CATS[c].chip + '</button>'; }"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "var CAT_ORDER = ['nb', 'ren', 'rent'];"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ".v4-chip { flex:none; height:44px;"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ".v11-chips.ctr { display:block; overflow-x:auto;"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html ".v4-chip.soon { color:var(--t3); background:transparent; border-style:dashed; cursor:default }"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "chips.querySelectorAll('.v4-chip[data-cat]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.cat === cat); });"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "function chipOpen(cat) { if (cat === 'nb') return 'option-1';"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "LK_ICON + L('build.close.locked') + '</em></li>'; }"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "rail.classList.add('v13-hide'); chips.classList.add('v13-hide');"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "if (how === 'instant' || REDUCE || Math.abs(target - now) < 1)"
Mock: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html "In the app the server sends the option list."

What the mock draws for the chips (read at :6454-6456, :6495 and :6861-6874):
- Three chips in CAT_ORDER: nb, ren, rent. Each is a button holding the word only (CATS[c].chip). No number is drawn on a chip.
- The mock chip draws no lock either. Its lock mark (LK_ICON, Locked) is in the closing row (:8390-8393), which belongs to task-572.
- One chip is always pressed: the category of the option shown (aria-pressed).
- In the default mode the row is a centred loop of three copies with a slide to centre. Under REDUCE the slide is instant.
- A press opens the category's first option (chipOpen).
- The chips are hidden while a loader plays (v13-hide).
- The mock has no zero chip. Its nearest dimmed look is the .soon chip (:934).

Rules the work rests on. Each reads RULED by scripts/analysis/mcbylaws/cite-parse.mjs isRuled over Spec 135 at this head, and each goes into prereg rules[]:
- FE-02: generated, not hand-written (the slice).
- FE-05: single source, no maths in the UI.
- FE-15: every lock goes red on a planted defect.
- FE-18: every shown field binds to the table.
- FE-31: the host list and descriptor content.
- FE-74: the house details lock.
- FE-75: the three category chips' data, with the lock.

Two rows read OWED and are named in words only, not in rules[]:
- FE-45: device state, which here is the chip selection.
- FE-48: no mock page text in the repo.

Database: adds no table, the card moves page-table data, one generated slice and phone drawing code; nothing is stored, no migration and no dev database write.

Ids claimed: MF-152

## 1. What the code does today (cites re-read at 195f4d28c)

- Option lists in code: ReportBinding.tsx:1169 STORY_OPTION_KEYS and :1172 STORY_OPTION_IDS.
- Their readers in the binding: STORY_CONTENT_KEYS :1178-1182, storyWordsOf :1187-1198 and storyRowsOf :1205-1214. SCREEN_CONTENT_KEYS (:1233) spreads STORY_CONTENT_KEYS. Host readers are at ReportPageHost.tsx:180-181.
- The binding already imports the generated slice (ReportBinding.tsx:33; REPORT_SLICE at :36).
- emit-mobile-surfaces.mjs:120-128 writes the report slice as { surface, config: {}, content } only.
- Server counts:
  - counts.ts categoryCounts builds them, and lockedOf is at :33-34.
  - memberCounts (:8-11, :40) makes a vacant lot read Renovate 0, locked.
  - core.ts:476-480 validCounts closes the value; lookup-flow.ts:189-190 copies counts onto the page view.
- Phone counts:
  - schemas.ts:449-455 is lenient: one bad item drops the whole value. :477 is counts on ReportPageViewSchema.
  - The PageView type in ReportBinding.tsx has no counts member, and nothing on the phone draws counts.
- Table:
  - categories :721-735 (ren carries unlock_flag house_details_entered) and accepted :720 (empty).
  - The six VIEW-S owed entries tagged task-126 are at :314-349 (o7, o9, o10, o11, o12, o13). There are 38 owed entries.
- Existing parts the chips reuse:
  - the By-laws chip row, bylawList at ReportBinding.tsx:371-407;
  - the classes L.strip, chipRow, chip, chipOn, chipText, chipTextOn and chipCount at reportPage.ts:282-290;
  - select_chip (SurfaceRenderer.tsx:79-80, :205) and REPORT_UI.selectChip (ReportPageHost.tsx:60-65, wired at :189);
  - the disabled Button form of trackButton (ReportBinding.tsx:1131-1137);
  - the accessibilityHint content-ref form of backProps (:1145);
  - the Icon node form at ReportBinding.tsx:441 (icon, size BACK.size, color, aria-hidden);
  - Icon Lock, in the closed ICONS table (SurfaceRenderer.tsx:42) and drawn by the notice at SearchBinding.tsx:163.
- REPORT_UI.closeDetail (ReportPageHost.tsx:71) clears every chip.
- Host mount order: top at :239; the loading branch returns at :240-259, before any page tree; the page Renderer is at :266.
- PINNED_OWNERS at report-page.logic.test.ts:233, the TG3 describe at :235 (its first test at :238, the twin at :251). TG4: PINNED :358 and the twin :373.
- T6 at :2193, with viewProblems at :2183-2192, requires the six VIEW-S entries tagged task-126 (:2189).
- TG3 is red at head: task-126 folded BUILT and the six entries still carry its tag. The board station on 90e2a41a5 failed on exactly these five TG3 tests.
- proof-slices.json:14 load-failure-page reads blockedBy task-317, and task-317 is DROPPED. task-267 is BUILT and landed the failure page with src/tests/surfaces/report-failure.logic.test.ts.
- MODEL_ROWS (mobile/src/lib/buildScene.ts:979) is BUILD_SEQUENCES.length: the existing house plus the eight options.

## 2. The change, file by file (each drawn part names what it reuses; RR-1329)

### 2.1 scripts/surfaces/_schema/report-page.json
- (C1) Delete the six VIEW-S owed entries at :314-349. The owed list goes from 38 to 32.
  - The key gap is closed. task-126 landed six renovation side keys at report-images.json:340-399, each pick fixed. pictures.ts:97-100 keyIn returns the fixed key, so sideKeyOf (:116-117) is non-null for all six.
  - No open card makes or loads those six pictures (D2). task-544 owns making and loading the six only through the dated note the orchestrator writes on it (decision RR-1336), which also adds them to its phone walk.
  - Meanwhile the page shows the From the side label, the picture part is hidden by its side flag (side_oN), and the Back figures stay pending under task-276.
  - Undo: retag the six entries to task-544. That needs a TG3 re-pin, and TG4 stays at 38.
- (C2) Add a top-level loader list of eight rows {key, option} after categories (after :735, before sections), in this order:

| key | option |
|---|---|
| detached_pitched | o1 |
| detached_flat | o2 |
| houseplex_4 | o3 |
| secondary_suite | o4 |
| garden_suite | o5 |
| laneway_suite | o6 |
| renovation | o7 |
| houseplex_6 | o8 |

- Line 2 (21,905 bytes) and line 635 are never edited.
- Reused: the categories list pattern (task-557).
- The core reads neither owed nor loader (grep of core.ts and data.ts), so no built tree moves; only fingerprints move.

### 2.2 scripts/surfaces/emit-mobile-surfaces.mjs (C2)
- The report branch (:120-128) reads report-page.json once and adds loader: page.loader to the slice, so input_sha covers it.
- It throws a named error if loader is not a list.
- The CLI, the check mode and the other outputs are unchanged. Reused: the PAGE.TABLE member pattern (:109-110).

### 2.3 mobile/src/generated/surfaces/mobile_parcel_detail.json (C2, C4)
- Written only by node scripts/surfaces/emit-mobile-surfaces.mjs --write. It gains loader in C2 and house.form_h in C4.

### 2.4 mobile/src/components/surfaces/ReportBinding.tsx

C2:
- Delete STORY_OPTION_KEYS (:1169), STORY_OPTION_IDS (:1172) and their comment lines (:1170-1171).
- Add const LOADER = slice.loader, typed { key: string; option: string }[], with a named throw at load when it is absent.
- STORY_CONTENT_KEYS and storyWordsOf map the LOADER keys; storyRowsOf maps the LOADER options.
- No literal option id is left. No non-null assertion is added (the count stays 5, non-null-assertion-comment.logic.test.ts:37). No number other than 0 or 1, and no arithmetic (FE-05).

C4, types and entry point:
- PageView gains counts?: PageCount[], with PageCount = { category, word, count, locked }, mirroring schemas.ts:449.
- export const CATEGORY_CHIP = 'report', the select_chip option key of the category row (not an option id).
- export function chipSelected(counts, ui): string | null. It is the only place the pressed chip is decided (D1):
  - ui.chip.report counts only when that category's chip exists with count above 0;
  - otherwise it returns the first chip in the server order with count above 0, so one chip is always pressed; at first view that is New Build, matching Option 1 shown (mock syncChips, chipOpen);
  - it uses comparisons only (FE-05) and returns null only when every count is 0.
- export function categoryChipsProps(view, ui): PropsNode | null returns null when view.counts is undefined or empty.

C4, the row:
- A horizontal ScrollView (testID report-cats, L.strip), copied from bylawList :402-404.
- Inside it a View row (L.catRow) with one Button per count item, in the server's order.

C4, each Button:
- testID report-cat-<category>;
- a Text child {derived: counts.<i>.word}, with no number;
- accessibilityRole button and accessibilityState { selected, disabled: zero };
- disabled: zero;
- onPress null when zero, else { action: select_chip, option: CATEGORY_CHIP, category }.

C4, the zero and lock rules:
- zero is count === 0 whatever the lock (D3, zero wins over locked, replacing the scope ruling C.2 sentence). The dimmed chip takes L.catChipOff and L.catTextOff and has no hint and no icon.
- The dimmed zero chip is reachable for a vacant lot and for any all-hidden category. counts.ts is not changed (RR-1327 item 2 keeps the data as it is; RR-1326 reads what the lot can deliver).
- When locked and not zero, a locked chip with count above 0 draws Icon Lock beside the word:
  - node Icon { key report-cat-<category>-lock, icon Lock, size BACK.size, color the chip text colour constant, aria-hidden true }, the ReportBinding.tsx:441 Icon form;
  - plus accessibilityHint { content: house.form_h }.
- The lock icon is keyed only on counts[i].locked with count above 0; no other input draws it.
- The hint house.form_h stays for screen readers; the icon is the sighted mark.
- A sighted user sees the lock mark on Renovate Existing whenever it reads locked with options.
- selected is chipSelected(view.counts, ui) === category.
- SCREEN_CONTENT_KEYS (:1233) gains house.form_h.

C4, the press and the counts value:
- The pressed look is the only effect of a press until task-565. It is a selection, not an opening: no scroll and no option opens.
- A missing counts and a malformed counts draw the same no-row state. schemas.ts:451-455 drops a bad value whole. This is a known gap against the mock, which draws chips from page text in every state. It closes when the server always sends counts.

C4, reused: bylawList's chip row, the trackButton disabled form, the backProps hint form, the :441 Icon form with the ICONS Lock, the derived-ref resolution already used for house.storeys.<i>.label, and Renderer. There are no new component files.

### 2.5 mobile/src/components/surfaces/ReportPageHost.tsx (C4)
- In the view branch only (after :262), compute cats = categoryChipsProps(shown, ui). Draw it between top (:265) and the page Renderer (:266) as a third Renderer, A4 C.6 form: cats ? Renderer tree cats with content, data { contract: {}, derived: { counts: shown.counts } } and actions : null.
- The loading branch (:240-259) returns before this, so no chip tree is mounted while it shows.
- REPORT_UI.closeDetail (:71) is NOT edited (D1). Closing See details clears chip, and chipSelected then falls back to the default chip.
- REPORT_UI.selectChip is unchanged: the press stores ui.chip.report through it.
- COMPONENTS is unchanged, so the MOBILE_HOSTS pin (surface-conformance.logic.test.ts:875) holds.

### 2.6 mobile/src/constants/reportPage.ts (C4)
New class strings in REPORT_PAGE_LAYOUT beside the By-laws chip keys (:283-290). They are entries in the existing table, not a component:
- catRow: min-w-full flex-row items-center justify-center gap-[8px] px-[16px] py-[8px]. Three chips centre when they fit and scroll from the left when they do not. The loop and slide stay with task-565.
- catChip: min-h-[44px] flex-row items-center justify-center gap-[6px] rounded-full border border-report-tile-border bg-report-card px-[18px]. Icon Lock sits beside the word inside catChip, the flex-row and gap of the existing chip class (:286).
- catText: 15px/20px semibold text-report-ink. catTextOn: the same size, text-report-card.
- catChipOff: the catChip shape with border-dashed and bg-transparent (the mock's .soon look). catTextOff: the same size, text-report-soft.
- Selected reuses L.chipOn. Sizes follow the mock .v4-chip (height 44, padding 0 18px, 600 15px/20px).
- No shadow-report-card (count pin 7, report-colours.logic.test.ts:116), no text-report-page and no new colour key.

### 2.7 scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json (C4)
- Add house.form_h: Add house details to unlock. It is copied from page text (page-text.json:288; report-presentation.json:634) and pinned equal (T12).

### 2.8 Response fixtures (C3)
- src/tests/fixtures/report-page/v21.{mobile,web,admin,pdf}.json and entered.{...}.json each gain counts in response_fixture, typed from the server's own categoryCounts: [{nb, New Build, 4, false}, {ren, Renovate Existing, 6, true}, {rent, Rental Build, 2, false}]. These values were computed with npx tsx over counts.ts.
- The renovation fixture gets no counts. It sets no house_details_entered flag, so categoryCounts would read Ren 6 locked over a page that already shows the six renovation cards. The real server sets the flag when those options show, so a test on it would pin a state the server cannot produce.
- The unlocked, zero, vacant, missing and bad cases are inline test views, not fixtures. The unlocked view pins ren 5 with o7 hidden.
- Then run the capture. The golden move set below is expected, not measured:
  - the 8 fingerprints' response_fixture sha;
  - the 7 props page goldens whose response comes from v21 (page_all_null, page_gallery, page_house_details_open, page_no_ad, page_not_evaluated, page_option_hidden, page_v21), which gain counts in response_fixture only. Their view (pageViewOf) and props do not move.
- It is proved by report-page-capture.ts --check exit 0 and by the per-commit changed-line check (section 8, D6).

### 2.9 src/tests/parcels-lookup-page.logic.test.ts (C3)
- :127, :203, :246 and :249 expect page toEqual GOLDEN.view. lookup-flow.ts:190 now copies the fixture's counts onto the page, so they are re-pinned to { ...GOLDEN.view, counts: GOLDEN.response_fixture.counts }, with a dated prior-pin comment.

### 2.10 scripts/analysis/proof-slices.json (C5, its own code commit)
- load-failure-page becomes a suite row naming src/tests/surfaces/report-failure.logic.test.ts (D4):
  - the form is { id: load-failure-page, proof: <same text>, suite: { suite_files: [src/tests/surfaces/report-failure.logic.test.ts] } };
  - the precedent is the suite-on-tip row (:11);
  - proof-slice.mjs suiteRow (:94-111) reads the station pass file, and proof-slice.logic.test.ts:57-60 checks the path exists.
- A dated comment in T22 gives the prior pointer, task-317 (DROPPED).
- Undo: repoint to task-267 and make T22 say so openly.

### 2.11 Not changed (each with its reason; full reader lines in section 9)
- BuildAnimation.tsx, buildFrame.ts, buildScene.ts and buildAnimation.ts: the loader draw is task-572. T1 only reads MODEL_ROWS.
- report-mock-manifest.json and its test, counted at 195f4d28c: 266 rows owned by task-566, 25 by task-567, none by task-564. Both manifest paths are not owed (grounder ruling on ms-1 finding 2). The RS-14 check runs at the first step and at close.
- Spec 135, Spec 136 and surface-rule-map.json: no FE id is claimed and no register row is added.
- SurfaceRenderer.tsx: Icon Lock is already in ICONS (:42), so it is not edited.
- 00_system_map.md: no new spec path and no new test file.
- 127-surface-registry.md: no new component file and no census row.
- src/tests/fixtures/surfaces/report/: expected NOT to move. Its fingerprint files (report-checks.mjs:22-28) exclude report-page.json and the content file. It is on the Files line only because a generated-output folder is cleared only that way. report-capture.ts --check must exit 0 at each commit.

### 2.12 Layout (trap 12)
- 375 px: one sideways-scrolling row. The chips are about 111, 166 and 126 px plus the lock (about 20 px) and gaps, so Rental Build is partly off the right edge until the user scrolls. min-w-full keeps it left-anchored when it overflows. The row height is 44 plus 16 px padding.
- Tablet 768: the three chips fit and centre (catRow justify-center), as the mock's ctr row does.
- 200% text: the chips grow and the row scrolls; cut text is accepted (standard rule 2).
- Whether min-w-full centres inside the horizontal ScrollView on a device is checked on the operator's phone walk.

## 3. Known traps

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f
1: applies, section 7: TG3 (6 to 5 owners), TG4 (38 to 32), T6 VIEW-S arm, the E-GAP sentence and the row count (213 to 207) move in C1 only; the page goldens move in C1, C2 and C3 and each commit regenerates them
2: applies, section 8: the schema md, the page goldens and props, the landing sample and the slice are on the Files line, each with its writer, its --check and the changed-line check
3: applies, section 6: commit messages name rows in words (the single-source rule, the chip data row); no FE, M-n, R-XX or BOOT token outside the prereg rules
4: applies, sections 1 and 14: every cite this fold touches was re-read at 195f4d28c; TG3 cites corrected to :233 and :235; drift from the ruling is listed
5: applies, section 2.8: the new key is a table list, not a response key; the response key counts reaches 8 page goldens, 7 props goldens and the parcels-lookup-page pin; the landing sample moves by fingerprint only
6: not applicable, this card adds no new file under any chk3 component glob; every edit is to an existing file
7: applies, section 7 and section 9: grep found the TG3 twin (:251), the TG4 twin (:373), the T6 pin (:2189, :2193), the gallery plant (report-gallery.logic.test.ts:212), the E-GAP pins and the parcels-lookup-page view pins; all are on the Files line and re-pinned
8: applies, section 2.4: the chip row reads view.counts from the report read's page (lookup-flow.ts:190); it holds a value only once a page is drawn, and the loading branch never reads it
9: applies, section 8: the props member carries over unchanged and is asserted by reportScreens.golden.test.ts (writer REPORT_PROPS_WRITE=1, not run since reportProps is unchanged)
10: applies, the Files line is written once in the Description; this plan refers to it and never repeats it
11: applies, section 12: the station record, the fix check and the review records are each written once, last; a re-issue takes the next number
12: applies, section 2.12: 375 px and tablet layout stated, with the centring class
13: applies, section 2.4 and T16: with no counts no chip row is drawn (AC 13; FE-05: the word exists only in counts); the hint text is the page text house.form_h
14: applies, section 13: the loader items task-557 and task-126 carried (the closing numbers, the VIEW-S closure, the six side pictures) are built here or named with an owner
15: applies, sections 0, 10 and 11: the mock is the standard (section 14 names where the card overrides it), both seat questions are asked as written, checklist A to F has result lines, M1 to M7 are answered

## 4. Failure paths

null: applies, T16: counts absent (an older server; schemas.ts:452-455 reads undefined) or an empty list draws no chip row; a null view takes the loading branch, where no chip tree mounts (T18)
link expired: not applicable, the chips carry no signed link or picture; the word comes from counts and the hint from screen content, so no expiry or cached link can apply
request fails: applies, T18: a failed or given-up report read keeps view null; the host returns the loading or error branch (ReportPageHost.tsx:240-259) before the chip mount, so no chip row is drawn
row absent: applies, T12 and T15: with no stored row the server still sends counts (projectStoredPage always sends them); a vacant lot reads Renovate 0 locked and draws the dimmed disabled zero chip with no hint and no icon (T15)
user not entitled: not applicable, a refused lookup draws the wall tree inside the loading branch (ReportPageHost.tsx:253-254) before any page exists, so no chip row exists to gate
Reduce Motion: applies, T19: the row adds no motion; a press changes the selected look at once in both settings, as the mock's REDUCE path settles the row instantly (quoted above)
read error: applies, T16 and T20: a counts value that fails the lenient parse is dropped whole (schemas.ts:451-455) and draws the same no-row state as a missing one; a slice without loader rows throws a named error at load (T1)

## 5. Numbered tests (R = red before the code, G = green after; each lock has its planted change)

Tests assert Button props and order (word, order, accessibilityState selected and disabled, the zero look, the hint, the icon), read from categoryChipsProps. They do not assert the report-cats ScrollView, its place in the host tree, or class strings other than min-h-[44px] and the report colours. So task-565 changes only the source of chipSelected and deletes no test.

| T | File and name | Asserts | Red/green | Planted change that turns it red |
|---|---|---|---|---|
| T1 | build-animation-content.logic.test.ts BC10 the page table loader rows | The loader keys equal BUILD_OPTION_KEYS in order. The options equal the prior id list typed in the test (o1 to o8), and each is an option section. The slice loader deep-equals the table's. The loader length equals MODEL_ROWS less the existing house (buildScene.ts:979). | R at the C1 tree (no loader key); G at C2 | A clone with rows 3 and 4 swapped fails; emit without loader fails the slice equality; a ninth row fails the MODEL_ROWS pin |
| T2 | reportPage.behaviour STORY_CONTENT_KEYS survive the move | STORY_CONTENT_KEYS equals the prior list built from literal arrays copied from ReportBinding.tsx:1169-1181, and holds 57 keys (9 texts, 1 a11y, 4 words, 7 checks, 16 option, 20 list) | Survive pin, run on the unedited tree before the first C2 edit and kept as c2-survive-green.txt; G after | isolateModules plus doMock of the slice with two loader rows swapped |
| T3 | reportPage.behaviour existing :211 slice pin, re-read | The slice content keys equal LIFECYCLE plus SCREEN_CONTENT_KEYS, now with house.form_h | R at C4 when the content gains the key first; G after | Dropping house.form_h from the content file |
| T4 | reportChecked.behaviour W4c storyRowsOf survives the move | storyRowsOf(VIEW) equals the rows read by the literal ids o1 to o8 in the test; W4 and W4b unchanged | Survive: run with T2 on the unedited tree (same evidence file); G after | A slice with o7 and o8 swapped |
| T5 | option-literal-scan.logic.test.ts BASELINE | The ReportBinding.tsx entry is removed; the GREEN case holds | R over the C1 tree; G at C2 | Re-adding the id list |
| T6 | report-page.logic.test.ts TG3, five tests | PINNED_OWNERS (:233) ['task-135','task-262','task-276','task-277','task-288'], title pinned 5; the :251 twin points at task-288 | R at head (the five board-station reds on 90e2a41a5 are the red evidence); G at C1 | Tagging one owed entry task-126 (BUILT) turns test 1 red |
| T6b | report-page.logic.test.ts T6 viewProblems (:2183-2201) | The VIEW-S arm expects no VIEW-S entry on the six sections; the B17 arm, the task-554 arm and both planted cases stay | R before C1 is impossible (green at head), so the red is the planted run: one VIEW-S entry re-added on o9 fails by name; G at C1 | Re-adding one VIEW-S entry |
| T7 | report-page.logic TG4 | 32 entries; PINNED o7 2, o9 2, o10 2, o11 1, o12 1, o13 1; the it-title reads 32; the :373 twin moves to o11 B17 | R before C1 (38); G at C1 | The existing pop and push plants |
| T8 | report-gallery.logic.test.ts sideProblems (:193-213) | The VIEW-S owed list is []; plant c becomes a VIEW-S owed entry added on o12 fails; the dated comment reads: prior pin RENO tagged task-126; decision RR-1336 (the task-544 note owns the six side pictures) | R before C1; G at C1 | Adding one VIEW-S owed entry |
| T9 | report-schema.logic.test.ts E-GAP :339, :342, :343 | Re-pinned from the regenerated md (expected 158 gaps, 136 with a task, 22 NO TASK, 0 retirements, 49 not a gap, over 207 rows; the lane copies the regenerated sentence) | R before C1 (213); G at C1 | The existing slice(1) twin |
| T10 | report-page.logic task-564 page goldens carry the server counts | Exactly the 8 v21 and entered goldens carry counts, each equal to categoryCounts over its response_fixture and the table; the renovation golden carries none | R at the C2 tree; G at C3 | Changing ren 6 to 5 in memory |
| T11 | parcels-lookup-page.logic.test.ts :127, :203, :246, :249 | page equals { ...GOLDEN.view, counts }; page.counts deep-equals the fixture counts | R at the C3 fixture edit without the re-pin; G with it | Dropping counts from lookup-flow's copy |
| T12 | reportPage.behaviour chips from server counts 4, 6 locked, 2 | Three Buttons in order nb, ren, rent with the server words; no 4, 6 or 2 in the row; ren has the hint and the Lock icon; nb and rent have neither; all enabled; content house.form_h equals pageText house.form_h. The selection half (nb pressed at first view) is interim. | R (no chip tree); G at C4 | Rendering counts[i].count in the Text |
| T13 | reportPage.behaviour a zero chip is dimmed and disabled | rent {0, unlocked}: disabled, accessibilityState disabled, catChipOff, onPress null; ui unchanged | R; G at C4 | Removing disabled: zero |
| T14 | reportPage.behaviour a locked chip is pressable, draws the lock and selects | ren {6, locked}: enabled, the hint present, one Icon child with icon Lock and aria-hidden. A press stores ren and ren reads selected (the selection half is interim). Unlocked view: ren {5, unlocked} with o7 hidden has no icon and no hint. | R; G at C4 | Deleting the Icon node, or treating locked as zero |
| T15 | reportPage.behaviour a vacant lot reads Renovate 0, locked: zero wins over locked | ren {0, locked}: disabled, catChipOff, no hint and no icon; the default pressed chip skips it | R; G at C4 | Restoring the !locked term in the zero test |
| T16 | reportPage.behaviour no counts, no chip row | No counts gives no report-cats, and nor do counts [] or a parsed response with one bad item | R; G at C4 | Drawing page-text words when counts is absent |
| T17 | reportPage.behaviour interim: the press selects only | chipSelected rules: no ui.chip.report gives the first chip with count above 0; a stored zero or absent category falls back to that default; all-zero gives null. REPORT_UI.selectChip(u, report, ren).chip.report is ren. A press opens no sheet and no scroll. | R; G at C4 | chipSelected returning the stored category without the count check |
| T18 | buildAnimation.behaviour no chip tree while the loading branch shows (durable; task-565 inherits it) | view null with story.page carrying counts (checking, ready, holding, error) gives no report-cats; with view given it is present | R (second half); G at C4 | Moving the chip Renderer above the early return |
| T19 | reportPage.behaviour Reduce Motion: the row has no motion | With reduce motion on and off the component set is within {ScrollView, View, Button, Text, Icon}; a press re-renders the selected look at once | R; G at C4 | Adding an Animated node |
| T20 | reportScreens.golden.test.ts every state draws the chips without a throw | For each of the 8 page props views with counts absent, sample, zero, vacant and unlocked: no throw; every derived ref resolves; every Icon name is in ICONS; the T4 layout rules hold (keyed children, min-h-[44px] on Buttons, report colours); no literal display text | R (no function); G at C4 | A chip Text with a literal string |
| T21 | emit and slice | node scripts/surfaces/emit-mobile-surfaces.mjs (check mode) prints surfaces ok; T1 covers the slice equality | G at C2 and C4 | Hand-editing the slice gives GEN-HAND-EDIT |
| T22 | proof-slice.logic.test.ts load-failure-page is a suite row | byId(load-failure-page).suite.suite_files equals [src/tests/surfaces/report-failure.logic.test.ts] and the row has no notbuilt; dated comment: prior pointer task-317 (DROPPED) | R (notbuilt task-317); G at C5 | Restoring the notbuilt row |

All other tests are unchanged and must stay green: W4 and W4b, BC1-BC9, the reportScreens T1-T5 page goldens, report-mobile.logic :44 and :58, and RS-16.

## 6. Commits (tests first; red evidence in docs/reports/red-evidence/MF-152/; each code commit carries Task: task-564 and McFrontend-Task: MF-152)

| C | Paths | Tests | Size est. | Running total (stop-and-report 185,000 / stop 215,000) |
|---|---|---|---|---|
| C0 records | prereg-MF-152-1.json, docs/reports/panels/MF-152.json, the review context record | none | 6,000 | 6,000 |
| C1 VIEW-S closure (first code commit; the tree starts red on the five TG3 tests) | report-page.json (six entries out), report-page.logic.test.ts (TG3, TG4, T6), report-gallery.logic.test.ts, report-schema.logic.test.ts, maxbld-report-v2-schema.md, report-page fixtures (fingerprints), web_landing.sample.json, red evidence c1 | T6, T6b, T7-T9 | 25,500 | 31,500 |
| C2 option lists to data | report-page.json (loader), emit-mobile-surfaces.mjs, slice, ReportBinding.tsx, option-literal-scan, build-animation-content, reportPage.behaviour (T2), reportChecked.behaviour (T4), goldens (fingerprints), red evidence c2 with c2-survive-green.txt | T1, T2, T4, T5, T21 | 20,000 | 51,500 |
| C3 counts on the fixtures | 8 page goldens, 7 props page goldens, report-page.logic (T10), parcels-lookup-page.logic (T11), red evidence c3 | T10, T11 | 14,500 | 66,000 |
| C4 the chips | ReportBinding.tsx, ReportPageHost.tsx, reportPage.ts, content.json, slice, reportPage.behaviour, buildAnimation.behaviour, reportScreens.golden, red evidence c4 | T3, T12-T20 | 41,800 | 107,800 |
| C5 proof-slices suite row (own code commit) | proof-slices.json, proof-slice.logic.test.ts, red evidence c5 | T22 | 3,300 | 111,100 |
| M2 run (records) | the compare output in the lane folder | M2 | 0 in the review diff | 111,100 |
| Fix reserve (one fix commit plus a signed fix check) | as the review finds | as needed | 15,000 | 126,100 |

Size by the ruling's method:
- The inputs: R (code) about 20,200 (the lock node, chipSelected and catRow add about 1,200), D (tests at 1.4) about 40,500 (T6b, the icon and default rules), G about 17,000 (the changed-line evidence), F 44,000.
- Expected = 1.3R + D + G + F, about 128,000, against the card's 140,000.
- High = 1.67R + 1.3D + G + F plus the 15,000 fix reserve, about 163,000.
- Both are under stop-and-report 185,000 and stop 215,000.
- The lane re-measures with git diff --numstat after each commit and records the running total in NEXT.md.

C0 prereg:
- rules [FE-02, FE-05, FE-15, FE-18, FE-31, FE-74, FE-75], each re-read RULED by cite-parse.mjs isRuled at the C0 parent. FE-45 and FE-48 read OWED and are named in words.
- CoA totals are copied by script from the newest prereg on the tip, not typed.
- expected_tests lists T1-T22 and T6b. expected_repin lists TG3, TG4, T6, gallery, E-GAP, parcels-lookup-page and the option-literal baseline.
- C0 lands on the board alone before any frontend path moves.

## 7. Re-pins (each with a dated prior-pin comment)
- report-page.logic.test.ts:233 PINNED_OWNERS, prior [..., task-126, ...]; the :238 title pinned 6 becomes pinned 5; the :251 twin task-126 becomes task-288.
- T6 at report-page.logic.test.ts:2193: the VIEW-S arm expects an empty list. The :2189 term becomes of(VIEW-S).length === 0 ? [] : [...]. The prior pin goes in a dated comment above :2178. The title drops the six VIEW-S entries clause and reads: T6: no owed entry tagged task-554; the six B17 entries tagged task-288; no VIEW-S entry on the six (task-564 C1); the view parts placed; planted: .... The B17 and task-554 arms and both planted cases stay.
- TG4 :358-361: 38 becomes 32 and the it-title reads 32. The :341 describe title becomes 32 after task-564 C1. The :373 twin moves to o11 B17.
- report-gallery.logic.test.ts:189-203 (comment, :200 owed term, test title) and the :212 plant.
- report-schema.logic.test.ts:339, :342 and :343.
- parcels-lookup-page.logic.test.ts:127, :203, :246 and :249.
- The option-literal-scan BASELINE loses the ReportBinding.tsx entry.
- No test count is moved by two commits except the page goldens, which are generated (trap 1).

## 8. Generated files (writer, check, commit)

| Output | Writer | Check | Commits |
|---|---|---|---|
| docs/reference/maxbld-report-v2-schema.md | node scripts/analysis/report-schema.mjs --write | node scripts/analysis/report-schema.mjs --check | C1 (gap table); C2 check only |
| src/tests/fixtures/report-page/ (40 page goldens, 16 props) and web_landing.sample.json | npx tsx scripts/surfaces/report-page-capture.ts | npx tsx scripts/surfaces/report-page-capture.ts --check | C1, C2, C3 |
| props member | REPORT_PROPS_WRITE=1 (mobile golden test) | reportScreens.golden T1 | not run: reportProps unchanged |
| mobile/src/generated/surfaces/mobile_parcel_detail.json | node scripts/surfaces/emit-mobile-surfaces.mjs --write | node scripts/surfaces/emit-mobile-surfaces.mjs | C2, C4 |
| src/tests/fixtures/surfaces/report/ | npx tsx scripts/surfaces/report-capture.ts | --check, expected exit 0 (no move) | every commit |
| docs/specs/00-architecture/00_system_map.md | npm run system-map | git diff shows nothing; restore and name it if it does | close |
| Spec 136 and surface-rule-map.json | node scripts/surfaces/generate-surface-handbook.mjs --write | --check, expected exit 0 | close |
| docs/reports/generated/127-surface-registry.md | node scripts/violations/generate-surface-registry.mjs | --check, expected exit 0 | close |
| scripts/surfaces/_schema/report-mock-manifest.json | hand data, RS-14 | report-schema.mjs --check RS-14 PASS | not moved |

Order of generator runs in a commit: edit the table or fixtures, then report-schema --write, then report-page-capture, then emit --write, then each --check. An off-list write is restored and named (B2).

Changed-line check (D6), after each generator run in C1, C2 and C3: git diff -U0 over src/tests/fixtures/report-page/, the landing sample and the slice.
- C1 and C2: every changed line is a fingerprint line, or (C2) the added loader rows in the slice.
- C3: only the counts block and fingerprint lines.
- C4: the slice gains house.form_h only.
- Any other changed line is restored and named. The output is saved as cN-changed-lines.txt in the red evidence.

M2 instrument (a named step, after C5 and BEFORE the station and the review inputs):
- Read tests/e2e/report-compare.config.ts (webServer npx expo start --web --port 8099 --localhost, cwd ../../mobile, REPORT_COMPARE_WEB=1), the task-563 lane note (docs/reports/lanes/2026-12-22/mcadoptmotion/REPORT.md:59, :70) and the task-126 log (docs/reports/lanes/2026-12-23/mcreport126/compare-run.log, Welcome to Expo).
- Lane re-point step: link mobile/node_modules read-only to a lane tree that has react-native-web, such as ~/Buildo-wt-mcchips557 or ~/Buildo-wt-mcreport126.
  - At run time, check that react-native-web and the report-compare route resolve from it.
  - Record the old link target first, and restore it after the run.
- Command: node scripts/analysis/report-compare.mjs run --mock ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v34.html --sha 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076 --out docs/reports/lanes/<date>/mcchips564/compare --set subset --options o1,o3,o7 --card task-564
- One attempt with a 15-minute limit, logged to compare-run.log beside it.
- The harness view is a props golden view (pageViewOf, no counts; report-compare.measure.ts:37-38), so the chips are never drawn there. The run only proves that the page-table move left the drawn report unchanged. accepted is empty, so RS-15 stays PASS.
- NOT RUN TO A RESULT is recorded only after the re-point attempt, with its cause, never as green.

## 9. Readers (A2 re-run on the folded head; plan-readers.mjs; Files-line paths and paths under its folders are left out)
mobile/app/(app)/parcel-tool/[parcelId].tsx: not changed, it imports REPORT_SLICE and reportScreenState and passes the parsed page as view; neither export changes and counts already ride the parsed view (schemas.ts:477)
mobile/app/(auth)/report-compare.tsx: not changed, the dev harness mounts ReportPageHost with a props golden view (pageViewOf output, no counts), so it draws no chip row and needs no edit
mobile/src/components/surfaces/BuildAnimation.tsx: not changed, it imports BUILD_STAGE_LAYOUT and REPORT_GLANCE only; this card adds new keys to REPORT_PAGE_LAYOUT and edits no existing key
mobile/src/components/surfaces/SearchBinding.tsx: not changed, it imports REPORT_HEX only (SearchBinding.tsx:26), which this card does not touch; its notice Lock line (:163) is the pattern the chip lock copies
mobile/src/hooks/useTrackedLots.ts: not changed, it imports the HeartState type only (useTrackedLots.ts:39), which this card does not touch
scripts/analysis/proof-slice.mjs: not changed, it reads each row by kind; the row turns from notbuilt to suite, a kind its suiteRow already reads (proof-slice.mjs:94-111)
scripts/analysis/report-compare.mjs: not changed, it reads report-page.json as text for the drawn sha only; the sha moves, its code and element map do not
scripts/analysis/report-schema.mjs: not changed, it is run with --write to regenerate the gap table; its gap reader takes the owed list as it stands and reads no loader key
scripts/surfaces/house-details-golden-capture.ts: not changed, it imports houseSectionProps and HOUSE_STATES; the page tree they cut from is unchanged, so its goldens stay byte-equal
scripts/surfaces/report-page-capture.ts: not changed, it is the writer run for the page goldens and the landing sample; response_fixture is authored input it copies, no code edit is needed
src/app/admin/report-preview/goldens.ts: not changed, it imports the v21 page goldens and the tree goldens as data; a counts key inside response_fixture changes no member it reads
src/lib/parcels/lot-view-rule.ts: not changed, it reads drawing.states and drawing.classes of the page table only (lot-view-rule.ts:42-43), which this card does not edit
src/lib/placements/preview.ts: not changed, it imports the ad_slot_present and not_permitted tree goldens, which do not move (report-capture.ts fingerprints exclude report-page.json)
src/lib/report-projection/project.ts: not changed, it reads flags and sections of the page table (project.ts:191, :334, :344); the new loader list and the six removed owed entries are neither
src/lib/surfaces/maxbld-landing.ts: not changed, it imports the landing sample tree; only the sample fingerprint member moves, which the landing never reads
src/lib/surfaces/report/data.ts: not changed, it hands the whole page table to the core as context; core.ts reads neither owed nor a loader key, so the built trees do not move
mobile/__tests__/schemas.test.ts: not changed, it parses page views and requires reportProps; the parse already carries counts (task-557) and reportProps is not edited
mobile/__tests__/semiQuestionPage.behaviour.test.tsx: not changed, it replaces ReportPageHost with a jest mock, so the host chip row never renders in it
src/tests/parcels-tracked.infra.test.ts: not changed, it reads the ready list of the page table, which this card does not edit (ready stays at report-page.json:708)
src/tests/property/report-counts.property.test.ts: not changed, it reads categories and option sections of the page table, which this card does not edit
src/tests/report-categories.logic.test.ts: not changed, it reads categories, roof_forms and sections of the page table and the server counts; none of these is edited here
src/tests/surfaces/report-compare.logic.test.ts: not changed, it checks the harness route text and the compare pure parts; neither the route nor the tool changes
src/tests/surfaces/report-failure.logic.test.ts: not changed, it mocks reportPage.ts and the slice with the real files and pins the failure screens; C5 names it as the suite file of one proof row, a path read and never an edit
src/tests/surfaces/surface-conformance.logic.test.ts: not changed, it checks the host COMPONENTS list (:875), the search slice (:1311) and that every emit output exists (:1323); the chips reuse SurfaceRenderer and add no output
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx: not changed, it mounts the screen with the page_v21 props view, which carries no counts, so no chip row is drawn
mobile/__tests__/reportScreen.mount.behaviour.test.tsx: not changed, it mounts the screen with the page_v21 props view, which carries no counts, so no chip row is drawn
mobile/__tests__/useParcelLookup.test.ts: not changed, it reads the page_v21 props view as hook data; the hook is not edited and the view member does not move
src/tests/admin-report-preview-live.logic.test.ts: not changed, it reads the field and key bindings of the page sections (:48), which this card does not edit
src/tests/customer-report-read.logic.test.ts: not changed, it reads the o7 reason_text part (:925) and the flags list (:1002) of the page table, neither edited here
src/tests/fix-tune.logic.test.ts: not changed, it greps the PAGE_SETTINGS map of emit-mobile-surfaces.mjs (:48), which the loader member leaves as it is
src/tests/hooks-composition.infra.test.ts: not changed, it pins which pin test a golden path maps to (:715); no pin row or hook moves in this card
src/tests/mctest/sweep.logic.test.ts: not changed, it names the page_v21 props golden as a sweep input path; the file stays a valid props golden
src/tests/media-contract.logic.test.ts: not changed, it reads the option sections of the page table (:37) against the picture contract; no section is edited
src/tests/non-null-assertion-comment.logic.test.ts: not changed, it pins five non-null assertions in ReportBinding.tsx (:37); this card adds none and removes none
src/tests/parcel-cost-scenario.logic.test.ts: not changed, it reads the flags of the page table (:405) for the estimate flags; the flags list is not edited
src/tests/parcel-lot-view.logic.test.ts: not changed, it reads drawing.states and drawing.classes of the page table (:27), which are not edited
src/tests/placements-preview.logic.test.ts: not changed, it compares keys of the ad_slot_present tree golden (:55), which does not move
src/tests/report-mock-manifest.logic.test.ts: not changed, it reads the sections of the page table against the manifest; no section, part or manifest row moves
src/tests/report-page-expiry-floor.logic.test.ts: not changed, it is the pin test of the page golden folder (pin-tests.mjs:63) and checks signed link expiry in the goldens, which the counts key does not touch
src/tests/report-roof-pair.logic.test.ts: not changed, it reads the roof pair parts of the option sections (:28), which are not edited
src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts: not changed, it reads the option sections of the page table (:24) for the fitted family; none is edited
src/tests/surfaces/contract-binding.logic.test.ts: not changed, it is a pin test of the surface descriptors (pin-tests.mjs:53); no descriptor or contract moves
src/tests/surfaces/mcfront-proof.infra.test.ts: not changed, it lists the schema md and the mobile binding folders as proof inputs (:52, :57); the no-maths rule holds as the chip code has no arithmetic
src/tests/surfaces/nav-by-route.logic.test.ts: not changed, it greps ReportBinding.tsx for the select_slide action (:541), which stays
src/tests/surfaces/render-smoke.logic.test.ts: not changed, it is a pin test of the web renderer (pin-tests.mjs:58); no web component moves
src/tests/surfaces/report-colours.logic.test.ts: not changed, it greps reportPage.ts for the hex twins and the shadow count 7; the new chip classes use no shadow-report-card and no new colour
src/tests/surfaces/report-favourite.logic.test.ts: not changed, it checks no user key in the page table and reads the heart texts of the content file; the loader rows and house.form_h are not user keys
src/tests/surfaces/report-footer-date.logic.test.ts: not changed, it reads the footer section of the page table (:75), which is not edited
src/tests/surfaces/report-honest-k2.logic.test.ts: not changed, it reads the parts of the page sections for honest wording; no part is edited
src/tests/surfaces/report-honest-k2b.logic.test.ts: not changed, it reads the parts of the page sections for honest wording; no part is edited
src/tests/surfaces/report-mobile.logic.test.ts: not changed, it checks each props golden view equals pageViewOf of its response and the two v21 responses are equal; both stay true with counts in both
src/tests/surfaces/report-neighbourhood-source.logic.test.ts: not changed, it reads the lot and option parts of the page table (:53, :119), which are not edited
src/tests/surfaces/report-page.ui.test.tsx: not changed, it reads the heart texts of the content file (:295, :1254) and the v21 web response; the added house.form_h and counts keys change neither read
src/tests/surfaces/report-projects-part.logic.test.ts: not changed, it clones the v21 web response and edits projects (:27); the extra counts key is copied through and buildPage accepts it
src/tests/surfaces/report-shell-fields.logic.test.ts: not changed, it reads the v21 web response for shell fields (:68); the counts key is not a shell field
src/tests/surfaces/surface-goldens.ts: not changed, it maps report_house_details_entry to its golden test (:57); that mapping and those goldens do not move
src/tests/surfaces/surface-validate.infra.test.ts: not changed, it runs the generators in a temp copy (:26); emit-mobile-surfaces.mjs keeps its CLI and outputs
src/tests/surfaces/surface-validate.logic.test.ts: not changed, it names emit-mobile-surfaces.mjs as the slice generator (:26); its name and check mode stay
src/tests/surfaces/user-input-provenance.logic.test.ts: not changed, it reads the lot_size_entered section of the page table (:107), which is not edited
src/tests/surfaces/web-landing.logic.test.ts: not changed, it checks the sample texts, address and categories (:139, :453, :699); only the sample fingerprint moves
tests/e2e/report-compare.measure.ts: not changed, it builds the harness content from the content file (:32) and views from props goldens; an added content key is harmless to it
src/tests/backlog/: not changed, these tooling tests hold the paths only as sample text in made-up Files lines and tool inputs, never reading the files contents
mobile/__tests__/fixtures/: not changed, other surfaces situations and golden copies, read by tests that also read a Files path; emit copies them from goldens that do not move
src/tests/fixtures/surfaces/: not changed, goldens of other surfaces (the report folder under it is on the Files line); no writer of theirs reads a path this card changes
src/tests/fixtures/layer3/: not changed, the golden-25 by-law fixtures read by a test that also reads the page table; no by-law value or stored row moves in this card
src/tests/fixtures/cost/: not changed, the golden-25 cost fixtures read by a test that also reads the page table; no cost value moves in this card

The loader files read nothing this card changes. BuildAnimation.tsx is named above. buildFrame.ts, buildScene.ts and buildAnimation.ts are not in the list; T1 imports MODEL_ROWS from buildScene.ts as a read.

## 10. Checklist A to F (RR-1242)
- A1 Size at registration: result: re-sized by the ruling's method at about 128,000 expected and 163,000 high, against 140,000, 185,000 and 215,000 (section 6).
- A2 Readers first: result: re-run on the v2 reader block on the final line: 150 targets, 66 named lines, 0 unexplained (section 9).
- A3 Ids: result: MF-152 and round-293 claimed in the ledger. No FE id and no migration.
- A4 Choices settled: result: A4 C.1-C.9 ruled. D1 to D6 and the lock ruling are folded, and section 14 names each departure.
- A5 Spec 137 7.6 texts: result: the sha line a3e9643dc17f matches the printed brief.
- B1 Not-changed readers traced by reading: result: each named line cites the line it reads; folder lines only where one reason holds.
- B2 Generators: result: section 8 order, flags and the changed-line check.
- B3 Files line: result: plain paths, generated outputs included, unchanged from v1. No system map and no queue file.
- B4 Id row, test and red evidence in one commit: result: no register row; each code commit carries its red evidence.
- B5 Size by group: result: section 6, with no split.
- B6 Database steps: result: none (Database line).
- B7 Traps and failure block: result: sections 3 and 4.
- B8 No cite of the queue file or a card file with a line: result: none.
- B9 Prereg rules RULED: result: seven RULED; FE-45 and FE-48 OWED, named in words.
- B10 Migration refresh: result: not applicable, no migration.
- C1 Lens prompt measured: result: the plan text is under 100,000 bytes; the lane measures the real prompt before the first run.
- C2 plan-readers then the dry run: result: plan-readers run; the dry run is the orchestrator's step.
- C3 Seats asked as in standard section 3: result: done at plan review (integration, reality-check, regression).
- C4 The grounder rules every finding: result: done, Plan-Grounder-K6, 64 ids.
- C5 One planner fold: result: this v2 is the one fold.
- C6 A plan edit wipes the review block: result: noted for the orchestrator.
- D1 to D5: result: the orchestrator's launch steps, unchanged.
- E1 NEXT.md checklist: result: section 12, step 1.
- E2 Off-list or over the stop: result: a grounder rules; the lane goes on.
- E3 Station before the output review: result: section 12, step 7.
- E4 Reviewer brief: result: section 12, step 9.
- E5 Close: result: section 12, step 11.
- E6 No board write after the push line: result: section 12, step 12.
- F1 Counts from the file: result: every count came from a file read or a command run; unverified items are in section 15.

## 11. M1 to M7
- M1: met by trap 15 and sections 0, 10 and 14.
- M2: not applicable as the card states. The compare maps no chips group (report-compare.mjs:97), its harness view carries no counts (measure.ts:37-38), and accepted is empty. The subset run is still made after the lane re-point step (section 8).
- M3: report-schema.mjs --check is green at the first step and at close. RS-13 strict is vacuous while accepted is empty. RS-14 and RS-16 PASS.
- M4: the chip word is counts[].word (a page-text key the server fills); the hint is the page text house.form_h; the lock is counts[].locked; the slots are table rows. No literal text or number.
- M5: the lane reports git diff --numstat over mobile/src, src/lib and src/components.
  - Deleted: STORY_OPTION_KEYS and STORY_OPTION_IDS.
  - Reused: Renderer, the bylawList chip row, select_chip and REPORT_UI.selectChip, the trackButton disabled form, the backProps hint form and the chip classes. Icon Lock is the existing component (RR-1329); nothing is built from scratch for the lock.
  - src/lib and src/components are unchanged.
- M6: both seat answers are recorded as finding lines and ruled by the grounder. Recorded difference: the chip draws the word and Icon Lock where the mock's chip (catChip :6454) draws the word only, because AC 7, AC 13 and FE-75 bind the lock to the chip.
- M7: no mock page file, mock label or sample value in the diff. The chip words come from the server; house.form_h is the app's own page text.

## 12. The lane's process (in order; nothing is discovered late)
1. ai-env-check. Read the card and this plan. Copy checklist A to F into NEXT.md (E1).
2. First step: node scripts/analysis/report-schema.mjs --check green, with RS-14 PASS (M3). Record that the tree starts red on the five TG3 tests. Run a wide related test pass at the first edit.
3. C0 is committed alone (records only). It lands on the board by a board merge before the lane cuts any code commit.
4. C1 to C5 in order. For each:
   - write the test and run it red at the parent;
   - save the red output in docs/reports/red-evidence/MF-152/cN-*.txt;
   - write the code, run the generators and the --checks, then the changed-line check (section 8);
   - run green and commit with the McFrontend-Task trailer;
   - re-measure size.
   Before the first C2 edit, T2 and T4 run on the unedited tree and their green output is kept as c2-survive-green.txt.
5. C1 goes first because the board station and push are red until it lands.
6. After C5: the M2 run with the lane re-point step (section 8), recorded in the lane folder.
7. Before the station, the lane writes a self-skeptical PASS or FAIL list of 5 to 10 items against the diff in NEXT.md (Std §288). Then the station on the lane head writes STATION.pass BEFORE any review input is made.
8. Review inputs (context file, reviewer brief with the close rules in full) are made after the station. From then on, no commit under a covered path except the one fix commit.
9. Output review by one separate reviewer, whose file is committed before any fix. Evidence for a review fix goes in the fix commit, followed by a signed fix check (FIX-CHECK.md) and a station re-run. A re-issued record takes the next number.
10. Card notes, if owed, go before the fold check, never after.
11. Close:
    - the lane writes the per-list compliance outputs;
    - a GROUNDER.md is written by a Grounder other than the Lane;
    - the grounder owed hold is honoured (Spec 08:229);
    - the task stays RUNNING until check-lane-close passes;
    - then the fold dry run, the fold by the tool, the queue row BUILT, the station on the board, the push check and the push line.
12. After the push line, no board write until the operator has pushed.

## 13. Not built here, and who owns it
- The numbers and the lock mark in the closing row, and the main closing: task-572 (ADOPT.LOADER-2).
- The renovation closing: task-537.
- The task-565 hand-over:
  - A press opening the category's first option (chipOpen), the pressed chip following the shown option (syncChips), and the centred three-copy loop with its slide all belong to task-565.
  - Interim here: ui.chip.report, T17 and the selection halves of T12, T14 and T15 are interim. So are the row container and its mount, a sideways ScrollView as a third Renderer.
  - Kept by 565: durable: the Button props, the counts reading, the zero look, the hint and the icon. task-565 inherits the not-in-loading-branch rule (T18).
  - The orchestrator writes the hand-over on task-565 (D1 note text).
- The compare does not see the chips: M2 does not cover the chip row. The harness view carries no counts and the compare maps no chips group. The task-565 note names counts for the harness input and a chips group in the compare map as that card's first step; one line on task-572 says the same for the closing numbers (D5). No chips golden is added here.
- The six renovation From the side pictures (o7, o9 to o13): made and loaded by task-544 under the dated note the orchestrator writes on it (decision RR-1336). Until then the picture part stays hidden by its side flag.
- The loader length: task-568 or task-572 re-pins the loader length (T1, MODEL_ROWS) when o9 to o13 gain models.
- The task-563 timing re-pin is owned by task-572. The scope ruling reads HOLD_MS as already equal to the mock hold (buildFrame.ts:54 marks); only the closing timings are missing.
- Each roof form as its own card: task-566.
- FE-45 (device state) stays OWED: no owner card is changed here.

Operator-only items (each with a reversible default):
- The phone walk of the chips at 375 px and on a tablet: words, order, the dimmed zero, the lock icon, the locked hint read by VoiceOver and TalkBack, the default pressed chip, press selection, and the centring. Owner: the operator at close.
- Installing react-native-web in the board tree stays an optional operator ask. The lane re-point step comes first (section 8).

## 14. Corrections to the card and the ruling at this head
1. The lock, ruled:
   - Item 1 is a ruled reversal of v1. v1 dropped the lock on the mock alone; v2 draws Icon Lock on a locked chip with count above 0 and keeps the hint.
   - The card text on the lock is not re-worded; AC 7 and AC 13 are met as written.
   - Basis of the reversal: FE-75 (Spec 135:97) lands the lock with the chip data; scope ruling C.2 names the SearchBinding.tsx:163 pattern; Description item 2 says the word, the order and the lock.
   - The difference from the mock chip is recorded in M6.
   - Undo of the lock: delete the one Icon node and flip T14.
2. Ruling A.4 says entered (unlocked). At this head entered is the lot-size-entered state with no house_details_entered flag, so v21, entered and renovation all read nb 4, ren 6 locked, rent 2. The unlocked, zero and vacant cases are inline views.
3. Ruling D's Files line missed two readers that go red: report-schema.logic.test.ts:339, :342, :343 and parcels-lookup-page.logic.test.ts:127, :203, :246, :249. Both are added.
4. TG3 is red at head, because task-126 folded BUILT. VIEW-S goes into C1. The ruling cited :312-345; the entries are at :314-349. The TG3 pin is at :233 and the describe at :235 (v1 said :240).
5. Line drift from the ruling: STORY_CONTENT_KEYS :1178, storyWordsOf :1187, storyRowsOf :1205. The :1233 line is rewritten, so it counts twice.
6. VIEW-S truth: the keys exist (report-images.json:340-399), so the entries are deleted, not retagged. v1 said task-544 already carries the side pictures; that was wrong. task-544 covers Options 1 and 2 only, and owns the six only through the dated note (D2).
7. M2: the card says not applicable; the run is still made as a named step, after the lane re-point step.
8. The pressed chip (D1): the mock always presses the shown option's category. Until task-565, chipSelected keeps one chip pressed by the stored category or the first chip with count above 0. closeDetail is unchanged, so closing See details returns the pressed chip to the default. Undo: a separate ReportUi member, or none selected until a press.
9. The mock chip size (44 high, padding 18, 600 15px/20px) differs from the existing chip classes (reportPage.ts:286-289). The plan adds class strings at the mock sizes in the same table and reuses chipOn, a partial reuse.
10. The vacant lot (D3): this replaces the scope ruling C.2 sentence A vacant lot reads 0 and locked: the lock wins. Undo: restore the !locked term.
11. The mock draws the chips from page texts in every state. AC 13 and FE-05 draw them only from counts, so an older server with no counts shows no chip row (a known gap).
12. Ruling E counted a chips props golden (16,000). None is added (D5), because the compare has no chips group, so a golden would buy nothing measurable. Undo: a props state written by report-page-capture.ts, about 16,000 bytes plus the capture on the Files line.
13. AC 9 (D4): repoint-only is replaced by a suite row, because task-267 landed the page. The orchestrator writes the dated card note. Undo: repoint to task-267.

## 15. Unverified
- The E-GAP figures 158, 136 and 207 are derived. The lane copies the regenerated sentence.
- The 57-key count and the golden move set are stated from reading, not run. T2 and the changed-line check prove them.
- The chip widths at 375 px are estimates. On-device centring under min-w-full is not checked.
- Whether react-native-web resolves from the named sibling worktrees at the lane's run time.
- No test was run and nothing was rendered.

Plan review round 1: 41 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-564/GROUNDER-PLAN.md; triage docs/reports/reviews/task-564/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 MED folded the task stays RUNNI
plan-compliance-agents-s5-1to3#2 MED folded a locked chip with c
plan-compliance-agents-s7-s11#1 HIGH folded Item 1 is a ruled re
plan-compliance-agents-s7-s11#2 MED folded reportPage.behaviour
plan-compliance-inc-1#1 HIGH folded The lock icon is key
plan-compliance-mobile-90#1 HIGH folded The card text on the
plan-compliance-mobile-98#1 HIGH folded The hint house.form_
plan-compliance-mobile-99#1 HIGH folded Basis of the reversa
plan-compliance-ms-1#1 HIGH folded Icon Lock is the exi
plan-compliance-plan-protocol#1 HIGH folded Icon Lock sits besid
plan-compliance-plan-protocol#3 HIGH folded zero is count === 0
plan-compliance-surface-136#1 HIGH folded Undo of the lock: de
plan-ux#1 MED folded The pressed look is
plan-ux#2 MED folded so one chip is alway
plan-ux#3 MED folded A sighted user sees
integration#1 HIGH folded T6 at report-page.lo
integration#2 MED folded Interim here: ui.chi
integration#3 MED folded durable: the Button
integration#4 MED folded M2 does not cover th
reality-check#1 MED folded The dimmed zero chip
reality-check#2 MED folded It is a selection, n
reality-check#3 MED folded task-544 owns making
regression#1 MED folded load-failure-page be
regression#2 MED folded prior pin RENO tagge
regression#3 MED folded Changed-line check (
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Dated note 2026-12-22 (plan grounder of task-560, MF-148): From task-560: the option-literal scan baseline is a sorted literal list per file inside src/tests/surfaces/option-literal-scan.logic.test.ts; this card edits that list as it moves the option lists to data.

Dated note 2026-12-22 (from the scope grounder for task-563): ADOPT.ENGINE-2 keeps the old loader's hold (HOLD_MS 1020), list end 35,000 ms and STORY_MS 39,790 as buildFrame.ts inputs over the engine's marks (STORY_MS 38,770); this card adopts the mock loader's timings and re-pins them.

Dated note 2026-12-22 (owed by the task-561 plan review, Plan-Grounder-V8 ruling Part 3, docs/reports/reviews/task-561/GROUNDER-PLAN.md): From task-561: report-mock-manifest.json (scripts/surfaces/_schema) holds legacy rows, which are page keys and fields of the 12 standard elements that the signed table does not show for that element, each naming an owner in task-564 to task-568 and a kind (content, field or position). RS-14 refuses growth (legacy_max, pinned shrink-only in src/tests/report-mock-manifest.logic.test.ts) and refuses a legacy row that no page part binds. When this card moves a binding to a table key it deletes or re-keys its legacy row and re-pins with a prior-pin comment. The lot_size and lot_details legacy rows are owned by task-566, not this card. Its Files line gains scripts/surfaces/_schema/report-mock-manifest.json, src/tests/report-mock-manifest.logic.test.ts and docs/reference/maxbld-report-v2-schema.md, and the McFrontend-Task trailer applies. The bindings outside the 12 elements (sections address, summary, title page, lot_size_entered, house_details, legal, footer and sheet; the builder prints the count, the plan read 73 parts) are not under RS-14 and are owed here, the shell ones to task-565. The signed table prints only the first six keys of each list and fields for three elements, so most legacy field rows stay legacy until he signs a re-printed table with every key and field; then one builder commit re-pins and shrinks them.

Dated note 2026-12-22 (from task-563, folded at 912f1bfa0; lane report docs/reports/lanes/2026-12-22/mcadoptmotion/REPORT.md; evidence docs/reports/red-evidence/MF-151): the phone loader now runs loaderEngine in mobile/src/lib/buildScene.ts through mobile/src/lib/buildFrame.ts (marks, sceneAt, titleAt, the screen-width pass, the shadow defs); the old engine exports are deleted. This card draws the mock loader on that engine and adds no second timing table. The phone dependency folder the lanes link to lacks the web renderer the comparison needs; a lane runs the comparison through a folder that has it.

Dated note 2026-12-22 (the task-557 planner fold PLAN-557-v2, on the plan grounder Plan-Grounder-T4's rulings under RR-1292 and RR-1311, reversible; RR-1312, operator, verbatim: 1. count roof forms; RR-1326, operator, verbatim: it should read what the lot can deliver).

task-557 delivers the chip data and draws nothing.
- In report-page.json each option section carries a `category` (nb, ren or rent) and a `roof_forms` count (2 on o3, o4 and o8; 1 elsewhere) beside `scenario`.
- The page table has a top-level `categories` list in the order nb, ren, rent. Each entry names its chip-word page-text key (report.new_build, report.renovate_existing, report.rental_build), and the ren entry names its unlock flag house_details_entered.
- The page response gains one closed key `counts`: an array of {category, word, count, locked} in that order. It is copied onto the lookup page view as `counts` and read plain and lenient on the phone. One bad item drops the whole value.

How a count is made:
- Each count is the sum of roof forms over the category's ready option sections that are not hidden.
- A locked category on a lot not known to be vacant counts its ready sections even when they are hidden (RR-1254).
- A lot with empty_lot stored reads Renovate 0, locked. This is the grounder default under RR-1326, pending the operator.
- A not-evaluated card counts (F3 default, pending the operator).
- Today it reads 4 / 6 / 2; with every option ready, 6 / 6 / 4, as the mock does.

The figures are forms, not cards. Both roof types can be built (RR-1326), so a shown o3 or o4 counts 2 while the page draws one titled card.
- On the 1,921 cohort lots, nb reads 4 against 3 cards and rent reads 2 against 1 card. The not-evaluated cards (o3 on 13 lots, o4 on 14) and the plain-title cards (o3 on 85, o4 on 8) each count 2 with no named form. These are the reality seat's own SELECTs, UNVERIFIED.
- Rent reads 0 on 7 lots whose houseplex the engine hides. This card decides whether a zero chip is drawn or dimmed.
- Whether each roof form is drawn as its own card, as in the mock, is this card's and task-566's call.

What this card owns:
- It draws the chips and the count and lock words from `counts`, and adds no category, count or chip word of its own.
- It owns the response fixtures gaining `counts`. task-557 leaves them without it, and buildPage accepts the absence.

The gap for the option lists: the phone view carries category only on built sections, o5, o6 and o8 are absent from it, and roof_forms is not on the tree. When this card moves STORY_OPTION_KEYS and STORY_OPTION_IDS out of code, read the eight slots through an emitted slice of the table (emit-mobile-surfaces.mjs), not through a second list in code. task-557 does not decide this.

Update 2026-12-22 (RR-1327, operator, verbatim: 1 yes 2 yes 3 yes): the two items this note calls pending are ruled. A not yet evaluated card counts on its chip; a lot marked vacant reads Renovate 0, locked.

Dated note 2026-12-22 (Scope-Grounder-K3 for task-126; corrected by the task-126 planner, PLAN-126-v3): task-126 changes mobile/src/hooks/useParcelLookup.ts at lines 164, 194 and 298 (the fast page is stored stale and the report read always follows), with comment changes at 153-154, in the useReportScreen header and in the storeAnsweredLookup header, and adds tests in mobile/__tests__/reportChecked.behaviour.test.tsx, reportPage.behaviour.test.tsx and useParcelLookup.test.ts. task-126 folds before this card is planned or launched. The planner re-reads those lines and those tests on the folded tree (trap 4) and does not move them. Added: task-126 adds the six renovation From the side keys (o7/renovation_addition/back/side, o7/renovation_addition/back_and_up/side, o7/renovation_expand/side, o7/renovation_interior/side, o7/renovation_basement_underpinned/side, o7/renovation_basement_finish/side), but the six VIEW-S owed entries tagged task-126 in scripts/surfaces/_schema/report-page.json (about :317-341, "draws nothing until task-126 adds the key") sit on task-557's path, so task-126 cannot close them. This card closes them once 557 and 126 have folded: it removes or re-words the six entries, re-pins TG4's owed count (38) in src/tests/surfaces/report-page.logic.test.ts, the owed VIEW-S pins in src/tests/surfaces/report-gallery.logic.test.ts:182-206 and the report-schema gap pin (re-generated with report-schema.mjs --write), and only then may task-126 move from WAITS to BUILT without turning TG3 (report-page.logic.test.ts:233-262) red.

Dated note 2026-12-23 (Plan-Grounder-K6 plan review of task-564, the orchestrator's design rulings D1 to D6 and the lock ruling, RR-1018 and RR-1292, each reversible). Acceptance 9 now reads as follows: proof-slices.json load-failure-page becomes a suite row naming src/tests/surfaces/report-failure.logic.test.ts, in its own code commit, because task-267 landed the failure page; this replaces the repoint to task-267, and the undo is to repoint to task-267. The lock is drawn on the chip: a locked chip with count above 0 shows the existing Icon Lock beside the word and keeps the spoken hint house.form_h, while the mock's chip shows the word only and its lock mark sits in the closing row of task-572; the plan records this difference as an M6 line, and the undo is to delete the one Icon node. The chip press is an interim selection until task-565: one function, chipSelected, presses the stored category when its chip has a count above 0 and otherwise the first chip in server order with a count above 0, so one chip is always pressed; closing See details returns it to that default, and closeDetail is not edited. A press is a selection, not an opening. Zero wins over locked: a chip with a count of 0 is dimmed and disabled with no hint and no lock icon, so a vacant lot reads a dimmed Renovate Existing chip; this replaces the scope ruling sentence that said the lock wins on a vacant lot, and the undo is to restore the lock-wins term. M2 does not cover the chip row, because the compare harness view carries no counts and the compare maps no chips group; the task-565 note names that as its first step, and no chips golden is added here.

2026-12-23 taken on the board at lane launch (lane mcchips564, worktree /Users/brettpreston_macmini/Buildo-wt-mcchips564, branch wf2/mcchips564), RR-0240

2026-12-23 commit 0 (lane mcchips564): prereg-MF-152-1.json (round 293; totals copied by script from prereg-MF-158-2.json, round 301, the newest prereg on this tip; rules FE-02, FE-05, FE-15, FE-18, FE-31, FE-74, FE-75 each read RULED by cite-parse isRuled at the parent ca17d434c, B9 result; FE-45 and FE-48 read OWED and are named in words), docs/reports/panels/MF-152.json and the launch review context context-r3.md. The mock report-phone-v34.html (sha256 156fcf3517666d6508df220551318c90dbbc7712daa0a19fbe8effa6f875d076) and the signed field table FIELD-TABLE-v34.md (sha256 cf2a3c8cb1c3e196459d708123e68cd9451aadb5c3f514acd7925394d9befe3f) were re-hashed at this commit and match the plan. First step: report-schema.mjs --check current, RS-14 PASS, RS-15 PASS (M3); the tree starts red on the five TG3 tests (task-126 folded BUILT), the expected red-before of C1.

2026-12-23 C1 (lane mcchips564): the six VIEW-S owed entries tagged task-126 are deleted from report-page.json (owed 38 -> 32); TG3 (pinned 5), TG4 (32), T6 with T6b, the gallery sideProblems and E-GAP (158 gaps, 136 with a task, 22 NO TASK, 49 not a gap, over 207 rows, copied from the regenerated schema page) re-pinned with dated prior-pin comments. Red: docs/reports/red-evidence/MF-152/c1-red.txt (9 failed); generators and changed-line check: c1-generators.txt, c1-changed-lines.txt (fingerprint lines only).

2026-12-23 C2 (lane mcchips564): the option lists are page-table data: report-page.json gains the loader list of eight rows {key, option} after categories; emit-mobile-surfaces.mjs carries it into the report slice (named throw when absent); ReportBinding.tsx loses the two literal arrays and reads the loader rows in STORY_CONTENT_KEYS, storyWordsOf and storyRowsOf (named throw when absent). T1 BC10, T5 baseline, T2 and T4 survive pins. Evidence: c2-red.txt, c2-survive-green.txt, c2-generators.txt, c2-changed-lines.txt, c2-mobile.txt.

2026-12-23 C3 (lane mcchips564): the 8 v21 and entered response fixtures gain counts (nb 4, ren 6 locked, rent 2, computed by categoryCounts); the capture moved the 8 page goldens and the 7 props page goldens built from v21 (counts block and fingerprint only). T10 pins the 8 against categoryCounts; parcels-lookup-page re-pins five route cases to the golden view plus counts and serves the fixture without counts in the counts-absent case (departure: the plan named four lines; the no-concepts case at :312 and the T33 counts-absent case at :356 also read the fixture and are re-pinned the same way); T11 added. Evidence: c3-red.txt, c3-generators.txt, c3-changed-lines.txt, c3-mobile.txt.

2026-12-23 C4 (lane mcchips564): the three category chips: categoryChipsProps and chipSelected in ReportBinding.tsx (counts on PageView, CATEGORY_CHIP, house.form_h in SCREEN_CONTENT_KEYS), the third Renderer in the host's view branch only, six chip class strings in REPORT_PAGE_LAYOUT, house.form_h in the content file and the slice. T3, T12-T20. Departures: the lock Icon colour follows the chip text (ink, white on the pressed chip) so the mark stays visible when pressed; T20 reads the text rule with the press data removed (category is action data not in bindings.json non_display_keys, which is off the Files line). Also from C3: the T31 closed-counts test in report-page.logic was re-pinned to the fixture with counts deleted. Evidence: c4-red.txt, c4-generators.txt, c4-changed-lines.txt, c4-mobile.txt.

2026-12-23 C5 (lane mcchips564): proof-slices.json load-failure-page becomes a suite row naming src/tests/surfaces/report-failure.logic.test.ts (D4, RR-1336; prior pointer notbuilt task-317, DROPPED), in its own code commit; T22 in proof-slice.logic. Evidence: c5-red.txt; c4-green.txt.

2026-12-23 STATION PASS 7cbfee73b; M2 compare at 26093eb75 ran (o1 open 209, o3 open 203, o7 open 186; none ruled; the chips are not in the drawn compare pages); review inputs: in-out-single.txt (151044 bytes, 47 files), TASK, REPORT.md (seven differences from the plan) in docs/reports/lanes/2026-12-23/mcchips564/; waiting for the output review.

2026-12-23 output review (Output-Grounder-V3, reviewed 344125012): 1 finding, review#1 CONFIRMED LOW (emit-mobile-surfaces.mjs:130, the emit step checks only that loader is a list), 4 dropped after verifying; departures 2, 4 and 5 judged and accepted; GROUNDER.md saved by save-report (dry run first), byte-identical.

2026-12-23 output review round 1 records: review#1 LOW piled (TRIAGE.md, one pile line; the orchestrator records it on task-572, the next card that edits the loader rows and the emit step). No code change, so no fix commit, no second station run and no fix check. check-lane-close.mjs --outcomes: checked 1 ids (single form), exit 0.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Built (lane mcchips564, MF-152, ADOPT.LOADER part 1): the story's option lists (STORY_OPTION_KEYS, STORY_OPTION_IDS) deleted from ReportBinding.tsx and read from the page table's loader rows, emitted into the phone slice; the six VIEW-S owed entries tagged task-126 removed with their pins; the server's chip counts on the eight response fixtures; the three category chips drawn from the server counts (word and lock only, a zero chip dimmed and disabled, a locked chip pressable with the Lock icon and the house.form_h hint, no row without counts, no chip tree while the loading branch shows; the press selects only, the opening is task-565); the proof slice's load-failure row repointed to the landed failure-page test in its own code commit (decision RR-1336 D4).

M5: mobile/src/components/surfaces/ReportBinding.tsx +61 -12 (the two option lists deleted; categoryChipsProps and chipSelected reuse node, the Button/Text/Icon kinds, select_chip and chipOn); mobile/src/components/surfaces/ReportPageHost.tsx +5 -1 (a third Renderer); mobile/src/constants/reportPage.ts +9 -0 (six chip classes in the existing table); mobile/src/generated/surfaces/mobile_parcel_detail.json +37 -2 (generated); src/lib 0; src/components 0 (git diff --numstat ca17d434c 26093eb75 -- mobile/src src/lib src/components).
M3 (#3): report-schema.mjs --check current at the first step and at close (RS-13 WARN 12, RS-14 PASS, RS-15 PASS; docs/reports/red-evidence/MF-152/close-generators.txt).
M2: the comparison ran to a result on the second attempt with a private temp folder (the first served the Expo starter page from the shared Metro cache; docs/reports/lanes/2026-12-23/mcchips564/M2.md): o1 open 209, o3 open 203, o7 open 186, none ruled, no green claimed; the chips were not measured (the drawn props pages carry no counts), owner task-565.
Size: in-out-single.txt 151,044 bytes over 47 files against the 185,000 report line, nothing cut.
Not met at the close: #10 (moved to ADOPT.LOADER-2, RR-1238). Not proven: the chip row on a device and at 375 px (the three chips may be wider than the screen, so the third is reached by scroll, as plan 2.6 states); counts on a real lot; both for the operator's walk, task-544.
Departures (the reviewer judged and accepted 2, 4 and 5): (1) parcels-lookup-page needed two re-pins the plan did not list (no-concepts, counts-absent) plus T11; (2) T31 in report-page.logic pinned counts absent, a reader the plan missed, re-pinned to the fixture with counts deleted (c3-refused-t31.txt); (3) T6b is a planted assertion inside the test; (4) the lock icon colour follows the chip text (ink, white when pressed); (5) T20 reads the text rule with onPress removed (category is action data, bindings.json off the Files line); (6) each commit's green hook tail is committed with the following commit; (7) M2 needed a second attempt with a fresh Metro cache.
Decisions: RR-1336 (the plan decisions D1 to D6, D4 the proof-slice row).
Validation (the reviewer's, GROUNDER.md "## Validation"):
- plan: read the card, plan v2 sections 0 to 2.7, and in-out-single.txt lines 1 to 1878 whole.
- findings: scripts/surfaces/emit-mobile-surfaces.mjs:130, mobile/src/components/surfaces/ReportBinding.tsx:1179, build-animation-content.logic.test.ts diff lines 1624 to 1660.
- descriptors: none (no descriptor file in the diff; the generated slice read at diff lines 1143 to 1202).
- milestone: the card Milestone m-3 line; acceptance lines 1 to 13 checked against the diff.
- exploit: none found; the planted cases T1, T2, T4, T6b, TG3 twin, gallery plant c, T10, T20, T22 read for ability to fail.
- red-green: docs/reports/red-evidence/MF-152/c1-red.txt, c2-red.txt, c2-survive-green.txt, c3-red.txt, c3-refused-t31.txt, c4-red.txt, c5-red.txt.

Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 1 pile; grounder docs/reports/lanes/2026-12-23/mcchips564/GROUNDER.md; triage docs/reports/lanes/2026-12-23/mcchips564/TRIAGE.md
<!-- SECTION:FINAL_SUMMARY:END -->
