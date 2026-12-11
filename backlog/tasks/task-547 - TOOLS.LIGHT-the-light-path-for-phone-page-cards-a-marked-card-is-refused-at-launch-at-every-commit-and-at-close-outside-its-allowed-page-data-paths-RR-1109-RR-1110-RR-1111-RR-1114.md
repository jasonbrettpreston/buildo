---
id: TASK-547
title: >-
  TOOLS.LIGHT - the light path for phone and web page cards, the report
  included: look, wording and animation values only, refused outside exact
  allowed paths (RR-1109 to RR-1119)
status: LATER
assignee: []
created_date: '2026-12-11T20:00:00Z'
updated_date: '2026-12-11T20:41:00Z'
labels:
  - LANE-RECORDS
milestone: m-3
dependencies:
  - TASK-541
  - TASK-540
priority: high
type: build
project: McIncrement
ordinal: 218210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title (the drafter's): TOOLS.LIGHT - the light path for phone and web page cards, the report included: look, wording and animation values only; refused at launch, every commit and close outside exact allowed paths; schema and engine stay off it (RR-1109 to RR-1119)

What it brings (stated plainly)
- This card adds refusals. It saves no time until the trial's evidence allows a review to be dropped. Time saved is NOT MEASURED.
- Light means look and wording only: class and style values, sizes, spacing, named animation values and rows, and the wording of existing texts. Moving, adding or removing a part, a section or a heading changes the page table, which is schema. The page table is full path (RR-1115).
- Few past cards would have qualified. No recent report card was light-eligible whole. By the report grounder's fold-merge counts, table-only lines were 0.3% to 1% of authored lines on five recent report cards, 18% on task-532 and 0% on task-535. Of the 28 points in his phone report mock review, about 10 are light whole, 3 are half light, 13 are schema or new code and 4 cannot be told without the built page.
- Task-545 fits only in part. Its animation group moves a bubble and adds loading-only keys, which is page and component code and is full path. Only its value items can ride this path.
- Past animation work: of 10 commits touching the animation files, 7 touched buildFrame.ts or buildScene.ts and only 1 was light-shaped. Tasks 492, 499 and 510 each name buildFrame.ts or buildScene.ts plus core.ts, bindings.json or a route page, so none would have been light whole. How many of the 10 fit the classes below is NOT MEASURED.
- What it does give: a refusal that runs where today only card text and reviewers stand between a page card and a migration, an API route or a hidden "Not yet evaluated". The refusals do not prove a page is right. His eye and the reviewer still do that. Nothing here catches wrong words, wrong positions against the mock or wrong rulings.
- Hole not closed here: an unmarked card can still name migrations/ or src/app/api on its own Files line (check-task-files.mjs:69-71).

Type: build. Task number, lane label, project and milestone come from the orchestrator (RR-1091: "Both tooling cards should have TASK numbers and lane lables."). Order: task-546, task-540, task-541 land first (RR-1085, RR-1111; RR-1112 omits 541), then this card, then the second card (small component edit, RR-1117), then task-542.

Where drawing-code edits go: edits to the existing animation's drawing code (mobile/src/lib/buildScene.ts, mobile/src/lib/buildFrame.ts and src/components/surfaces/web/sampleScene.ts) are in the lighter paths (RR-1119) and ride the second card's animation clause, not this card (the grounder's ruling 12f).

Rulings, verbatim, with ids
- RR-1109, operator: "We also should include smae changes to tests etc as per this morning to this path as well."
- RR-1109 Context, operator, earlier the same afternoon (typos kept): "What is you dont follow the schema rules? what if you change the dtabase somehow etc.  look at teh high and critical errors on the reviews of the page work? How do we kow the components beneath it are correct. We do want it code free as much as possible and adhere to the McDonadl's Aright V4 etc.  can this be worked into the plan. Another tooling page potentially - PATH LIGHT PHONE AND WEB."
- RR-1110, operator: "this path should also include changes to animations and generating the picture tuner images"
- RR-1111, operator: "we shouldn't run this card yet. We should wait for the Light path for the tooling for phone. Let's just focus on the tooling card. This shuld be the third tooling card."
- RR-1112, operator: "546,540, Light path and then 542". RR-1085 puts task-541 after 540 and before 542; RR-1112 does not name 541. That is the orchestrator's reading.
- RR-1114, operator: "1/ yes 2. yes 3. yes 4. yes 5. yes 5. yes.  it still needs to adhere to the standards for a schema page and the surfaces etc. let's do it". The questions, in the orchestrator's words: 1 build it now as the third tooling card; 2 a light card may change style, layout and named animation values inside an existing component, those only; 3 the first trial is phone only (content and constants), web later; 4 his look on the phone is optional, recorded when he gives it; 5 the morning's test changes are the items already on tooling cards 1, 2 and 3, reused not rebuilt; 6 "McDonald's Airtight V4" means the page standard in Specs 126, 128, 135 and 136. The repo has no "Airtight V4"; Airtight V3 is at 124_step_standard_policy.md:282.
- RR-1115, operator: "Yes the schema needs to full path - but changes to the repor tin the phone or the web - should be able to take that light path correct". Ruled: a schema change stays on the full path; changes to the report on the phone or the web that are not schema changes should be able to take the light path.
- RR-1116, operator: "LEt's ground this as 2 tasks Light and middle path for phone and web and includes the report, animation, loading - other small pages". Ruled: grounded as two tasks, each for phone and web, each including the report, the animation, the loading screen and the other small pages. RR-1115 and RR-1116 are later and wider than RR-1114 answer 3, so phone and web both run from the first marked card.
- RR-1117, operator: "small components - I just want to ensure that animation changes, re-drawing main images or side images are in the light path - correct?" Ruled: the second task is the small component edit rule, in place of the middle path. He wants animation changes and re-drawing the main images and the side images to be in the light path.
- RR-1118, operator: "The middle path or the light path adding a scene to an animation for the loadin adding a zoom or a rotation etc this should be a light or middle path but adding a new animation would be the full path." Ruled: adding a scene to an existing animation for the loading screen, or adding a zoom or a rotation and the like, is light or middle path work. Adding a new animation is full path.
- RR-1119, operator: "The thing abut the drawing code is we can see if it errors because we run it right away.. it should be included". Ruled: changes to the animation's drawing code are included in the lighter paths, because an error shows at once when it is run. The orchestrator's Reading is that this is met by the second card's animation clause; whether he means the light card itself is not settled by his words.
- RR-0477, operator: "Keep anything with a database step or its own operator question on its own card."
- RR-0690, operator: "5. yes" on a sizing rule whose text included "no database step in a page card". RR-0690 decision 9, "9. yes": phone tests at commit are "its own card".
- RR-0359 (the 2026-11-21 entry), operator: "That's ridiculous to fold before the grounder review - the focus is on getting it right".
- RR-1056, operator: "we are not chaning how the code runs to pass this test."
- RR-1083, operator: "If we can go 30% faster and sacrifice 5% of output quality (maybe by ehancing testing for FRont-end) that is worth it". No card carries the front-end tests that would offset the loss (RR-1085 Reading).
- Rules: Spec 126:74 "Screens are declared as data and drawn by the shared bindings; no page code." Spec 126:75 "Existing components only." Spec 128:56 and fe.45: animation is one of the five client-side things. fe.18 (every value binds to a closed source). fe.61 (one class table, Daylight). Spec 137 7.1: "A review range stays within about 80,000 characters of diff per part, two parts at most".

THE RULE OF THIS CARD, from RR-1114: a light card still adheres to the standards for a schema page and the surfaces
Each check applies to a light card unchanged. This card edits none and switches none off.
- Surface validator arms: scripts/surfaces/surface-validate.mjs:38-43 (S-gen, S-golden, S-parity, binding, closed-status) and :72 (SV-DESC, SV-SCREEN, SV-SBIND, SV-PAGE). The arms are defined at scripts/surfaces/screen-checks.mjs:514. They run through tests at the station and pre-push, not at the commit.
- Golden props carry no raw string or number: propsProblems, screen-checks.mjs:358. The static page table check SV-PAGE: screen-checks.mjs:409-514.
- generate-surface-registry --check: .husky/pre-commit-checks.sh:31. report-schema.mjs --check: :35 (gates RS-0 to RS-9 and RS-11; there is no RS-12, proof-slices.json:12). rule-lists.mjs page --check: :37.
- The page contract throw: assertPage (src/lib/surfaces/report/core.ts:950) and buildPage (core.ts:631). The 36 report page goldens are rebuilt by scripts/surfaces/report-page-capture.ts (--check exits 1 if any golden would change).
- The report locks: report-honest.logic.test.ts, report-no-maths.logic.test.ts, report-golden-parity.logic.test.ts (FE-07 parity), new-row-zero-code.golden.test.ts, report-colours.logic.test.ts, and the hand-built element pin REPORT_RENDERER_PIN (src/tests/surfaces/surface-conformance.logic.test.ts:42; it counts C-2b and C-8 findings per web file, so a class change could move a count; if it does, the card falls back; NOT VERIFIED).
- The McBylaws gate, gate.mjs --staged (.husky/pre-commit-checks.sh:12). For a McFrontend path it demands a McFrontend-Task trailer, a prereg-MF file (cite-arms.mjs:83, used :154), a panel record whose plan and output are real text (panel.mjs:30) and the queue read (gate.mjs:583). Light cards that edit scripts/surfaces/** or src/components/report/** are gated (mcbylaws/protected-paths.json:20-31). The tooling files of this card (scripts/analysis, scripts/hooks, src/tests/backlog) are outside that list.
- Light adds refusals on top of these. It removes none.

ITEMS (tests first, red then green; sizes are guesses of characters of diff)

A. The marker, the qualifier, the launch refusal (about 15,000)
- Marker: a line "Path: light" in the Description. The Plan hash covers title and body (check-lane-close.mjs:769-773), so it is bound until launch.
- One exported function lightQualify in scripts/analysis/rule-lists.mjs. Data in scripts/analysis/rule-lists.json key light_path {allow, deny, tables, records_exempt, sec_exceptions, honest_keys}.
- backlog-lane.mjs calls it after codeTypeError (:70-71), so the dry run refuses too. plan-prep review (rule-lists.mjs:749) calls the same function.
- Every Files entry must be an exact file path. A directory or glob is refused.
- ALLOW, exact paths. The planner confirms each exists.
  - Phone small-page words: the F01 content files mobile_parcel_search, mobile_parcel_opening, mobile_parcel_account, mobile_parcel_wall, mobile_parcel_semi_question and mobile_parcel_disambiguation_map (scripts/surfaces/parcel_product/F01/surfaces/<name>.content.json); the F02 content files mobile_parcel_detail, report_lot_size_entry and report_lot_size_entry_area; the F17 content file mobile_tracked_lots.
  - Web small-page words: the F06 content files web_account, web_account_delete, web_checkout_cancel, web_checkout_success, web_help, web_landing, web_maxbld_error and web_plans (scripts/surfaces/parcel_product/F06/surfaces/<name>.content.json). web_terms and web_privacy are NOT allowed (legal agreement text). web_landing.sample.json, .scenarios.json and .cost-sources.json are out (numbers). The checkout files need a named SEC_WORDS exception, words only.
  - Report words, both platforms: scripts/surfaces/_schema/report-v2-seed/page-text.json, key texts.*, existing keys, string values only. Generated, only when their generators pass --check: scripts/surfaces/_schema/report-presentation.json (key page only), docs/reference/maxbld-report-v2-schema.md, maxbld-report-v2.schema.json, maxbld-report-v2.types.ts, maxbld-report-v2.sample.json, and the 36 goldens src/tests/fixtures/report-page/<state>.<target>.json.
  - Named class and layout tables, values only: mobile/src/constants/reportPage.ts (REPORT_PAGE_LAYOUT, BUILD_STAGE_LAYOUT, REPORT_HEX, REPORT_PENDING, REPORT_HEART); mobile/src/constants/parcelSearch.ts (TRACKED_LOTS_LAYOUT, PARCEL_SEARCH_LAYOUT); mobile/src/constants/lotMap.ts (LOT_MAP_LAYOUT); src/components/surfaces/web/StaticBinding.tsx (WEB_STATIC_LAYOUT, :134); src/components/surfaces/web/SearchBinding.tsx (WEB_SEARCH_LAYOUT, :78). The animation tables are in item I.
  - Phone components, item C positions only: mobile/src/components/surfaces/ReportBinding.tsx, ReportPageHost.tsx, BuildAnimation.tsx, AccountBinding.tsx, TrackedBinding.tsx, OpeningBinding.tsx, SearchBinding.tsx, LotMapBinding.tsx, SemiQuestionBinding.tsx, WallBinding.tsx, PageTableBinding.tsx.
  - Web components, item C positions only: src/components/report/ReportPage.tsx, ReportView.tsx, ReportPageToggles.tsx (className values and the top-level class-string consts PENDING, LABEL_PILL, LABEL_KEY, STAGE, GAL_*, BOX_IMG, CAPTION_CHIP, TILE_IMG, RAIL_H), and src/components/surfaces/web/LandingSampleAnimation.tsx (className and style values only).
  - Named fixtures and goldens, never assertion code (except item I's pair-checked pin tests): src/tests/fixtures/report-page/props/*.mobile.json (item W3), mobile/__tests__/fixtures/surfaces/*.goldens.json, mobile/__tests__/fixtures/*.situations.json, src/tests/fixtures/surfaces/mobile_*/*.mobile.json, src/tests/fixtures/surfaces/web_*/*.web.json, and the generated slices mobile/src/generated/surfaces/mobile_*.json only when emit-mobile-surfaces.mjs --check passes at the close.
  - Records exempt: the prereg-MF file, docs/reports/panels/MF-n.json, docs/reports/red-evidence/MF-n/, .cursor/MCFRONTEND-QUEUE.md, the task file, docs/reports/lanes and docs/reports/reviews.
- DENY, wins over allow:
  - migrations/**, supabase/**, src/app/api/**, src/lib/**, scripts/lib/**, scripts/steps/**, scripts/seeds/**, scripts/analysis/**, scripts/hooks/**, .husky/**, mcbylaws/**, package files, src/middleware.ts, docs/specs/**, any contracts/ folder, every descriptor.
  - footer.legal in every content file, and the legal and terms text of web_terms and web_privacy.
  - All of scripts/surfaces/_schema/ except the two carve-outs named above (page-text.json; report-presentation.json key page only, generated). This edits the earlier "any file under _schema" deny into a carve-out.
  - Never light: report-page.json, report-layout.json, report-page.schema.json, static-page.json, static-page.schema.json, bindings.json, binding-sources.json, every *-contract.json, media-contract.json.
  - Never light: report-side-labels.json. Its test pins 60 rows, 57/1/2 marks and the two source shas (report-pictures.logic.test.ts:514-530), and the server reads it (src/lib/report-projection/pictures.ts). A re-drawn side picture with moved labels changes it, so that card is full path.
  - Never light: report-images.json (the selectors) and src/lib/parcels/report-page.ts (the picture read).
  - src/app/globals.css, mobile/tailwind.config.js, mobile/src/constants/tokens.ts, shelf.ts, contracts.ts, authPage.ts. src/tests/surfaces/** (lock tests and REPORT_RENDERER_PIN), mobile/__tests__/** assertion code except item I's pair-checked pin tests. src/app/(maxbld)/** (mount code). The sign-in and reset pages.
  - Constants tables REPORT_CARD, REPORT_GLANCE and REPORT_DETAIL (they cut or change what shows).
  - Protected honest-state keys of the page words (item W1).
  - Engine files buildFrame.ts, buildScene.ts and sampleScene.ts (item I; they ride the second card's animation clause).
- SEC_WORDS (rule-lists.mjs:277) is a non-exported const. It is exported, with lensSet's filter (not docs/, not TEST_ROOT). A match is refused except a named exception in light_path.sec_exceptions (the checkout words files only).
- Mock line "Mock: <path under ~/Buildo-scratch> sha256:<12> Approved: RR-NNNN": checked for existence, sha and the id form through an injected reader. Approval is recorded, not verified (rule-lists.mjs:120, :737).

B. The commit-time refusal (about 7,000)
- check-task-files.mjs reads the marker and the lists from the HEAD copy, not the index. It fails closed when the launch cannot be found. It refuses any marker removal.
- Every staged path must pass allow and deny whatever the Files line says. The hook returns 0 on merge commits (:44-45); merges are left to item D.
- The commit-time cost of launchCommitOf (check-lane-close.mjs:172) is NOT VERIFIED. The plan measures it against the cap task-546 re-pins.
- Tests: red = a staged migrations/ file on a marked card whose Files line names it; red = a commit that deletes the marker; red = a commit that edits the deny list.

C. The position-based diff check, phone and web (about 20,000)
- Rule (RR-1114 question 2): style, layout and named animation values inside an existing component, those only.
- Allowed positions only: a JSX className or style attribute value; a value in a named table of a named file; a value in an allowed JSON file.
- Refused: a changed literal in an import specifier, call argument, comparison, element key or expect(...); any new JSX element, import, hook call, prop, function or key; a hiding class (item W2); a function or import added to a constants file.
- In a className template or conditional, only the static text parts may change; any ${...} expression, ternary condition or call is code and goes red.
- Web report files (the grounder's K4): src/components/report/ReportPage.tsx, ReportView.tsx and ReportPageToggles.tsx may change only className values and the named top-level class consts. No element, attribute, condition or text may change, and the pin test file is unchanged. ReportPage.tsx carries 194 className attributes. The web report uses Tailwind, not Mantine props. Class templates at ReportPage.tsx:31, :138, :297, :316 and :417 carry conditions.
- Tests change only through the named fixtures and goldens, except item I's pair-checked pin tests.
- Tests: planted defects (FE-15 form): a route string, import path, threshold, timer and expect literal each go red; a class change is green; a class template whose condition changes goes red.

D. The close re-check (about 15,000)
- Checks the lane's own commits (not reachable from the board) and the combined diff of any merge, not merge-base to HEAD (coverageOf diffs L..HEAD, check-lane-close.mjs:183-187). The lane's own board merge (:1137) must not be refused.
- Reads light_path from the range-base table, never the lane's copy. The judge pins only exempt, base_ref, finished_statuses and protected_paths (~:1144); light_path joins that pinned set. The marker is read from baseTask (:1101).
- Refuses a failing path, a mode 120000 or any mode change, any non-text file (a .png is not covered by C), a content diff that adds a digit or currency sign outside a {value} slot unless the card names it (fe.05, fe.18), and a generated file whose generator --check fails: seed-report-v2.mjs --check, report-schema.mjs --check, emit-mobile-surfaces.mjs --check and report-page-capture.ts --check.
- The close needs a passing station suite on the last work commit. If the close cannot run tsx tools, generated-file trust rests on that station suite (report-page.logic.test.ts:383-388 checks the capture equals the committed goldens).
- Adds scripts/hooks/check-task-files.mjs, scripts/analysis/light-diff.mjs and scripts/analysis/backlog-lane.mjs to protected_paths in rule-lists.json.
- Tests: red = a range adding src/lib/x.ts; red = an evil merge; red = the lane editing light_path in its own commit; green = a lane that merged the board.

W1. The words rule (the grounder's K1; about 6,000, in light-diff.mjs)
- Applies to page-text.json and to every allowed content.json. Parse before and after.
- Same key set. Only string values change. A new key is never light; it is not on this card. Each key's placeholders ({count}, {label}, {i}, {n}, {dwelling_units}, {approved}) are unchanged. No digit and no currency sign added unless the card names it (21 page texts hold digits today; "(2-4 Units)" needs a named exception). A hedge word present before (estimat, evaluat, not yet, at least, available, classified) must remain, and so must the words Not legal advice and estimate in any footer.legal key.
- Protected honest-state keys are untouched: tile.cost.sub "(estimate)", pending.*, summary.not_evaluated, bylaw.value.not_evaluated, legal.*, sponsored*, panel.note.front_estimated, nbr.answer.some "At least".

W2. The style-class rule (K2; about 4,000)
- Added class tokens may not include: hidden, invisible, collapse, sr-only, opacity-0, opacity-[0, line-clamp, truncate, text-transparent, h-0, w-0, size-0, max-h-0, scale-0, h-[0, w-[0, text-[0, leading-[0, or an offset beyond -100px. This is a floor. The reviewer reads every added class against the mock.
- A colour class must be an existing report-* key (report-colours.logic.test.ts backs the values). A touch target keeps exactly one min-h-[44px].

W3. The stripped-golden rule (K3; about 3,000)
- The phone props goldens before and after, with className, size, color and fill removed, are equal, except that a text leaf may differ only where its content key is in the card's words diff (W1). A changed numberOfLines prop is not stripped and goes red (reportScreens.golden.test.ts, REPORT_PROPS_WRITE :31).
- There is no web twin: no web HTML golden exists for the report. The pin and item C stand in for it.
- Planted case: a text change with no words diff goes red.

I. Animation class (the grounder's 12a to 12g; depends on task-540 item A)
- 12a. A light animation card may change values in the named tables of buildAnimation.ts (BUILD_TIMING, BUILD_PIECE_MOTION, BUILD_ROLLER, BUILD_STOPS, BUILD_THETA_CITY, BUILD_THUMB_ANGLES, BUILD_CAMERA, BUILD_STAGE, BUILD_MATERIALS) and className and style values in BuildAnimation.tsx and LandingSampleAnimation.tsx. It may add, remove or change a row in BUILD_SEQUENCES[n].pieces or .out, BUILD_NEIGHBOURS or BUILD_TREES.
- 12b. Named exception to "no new key": an array element of those named row lists, or an out entry whose key is the id of a piece of the previous row. Each new row has exactly the existing row shape and the closed motion keys drop, slide, grow, from, d, u, lift, into. No new key in any table object (BUILD_TIMING and the others) and no new table.
- 12c. Pair-checked re-pin, so the existing pin tests can follow a value edit. In the named pin tests (buildScene.logic.test.ts, buildFrame.logic.test.ts, buildAnimation.behaviour.test.tsx, build-animation-content.logic.test.ts, buildFrame.property.test.ts) a literal may change only where its old and new values are exactly an (old, new) pair of a value changed at the same path in the data diff. Any other changed line is red. The frozen tests BA2, BA2b, BA16 to BA22, F16 and F29 may not change at all. The machine takes the token-level data diff (old, new) and the token-level test diff; the second must be a subset of the first. Residual: a pin weakened inside a pair passes; the reviewer reads the test diff.
- 12d. A new test block for a new or changed piece row is allowed: a pure addition of whole it( ) blocks, each with at least one expect, naming the new row id, no .skip, .todo or .only, and no removed or changed line inside an existing block.
- 12e. A change that moves a pinned mark (the list end 35,000 and 35,300, the fold, the ready mark) is refused unless the card names it, and the cover-equality tests still pass unchanged.
- 12f. Refused on this card: engine files (buildFrame.ts, buildScene.ts, sampleScene.ts), a new BUILD_TIMING key, a new motion kind, a ninth option (BA2 and BA20 pin the report's eight options). A ninth option is full path. Drawing-code edits go to the second card's animation clause (RR-1119).
- 12g. Web: TIMING values in sampleScene.ts (:61) are light only if the card names the tests that pin them (web-landing.ui.test.tsx and report-no-maths.logic.test.ts are known; others NOT VERIFIED). If the size measures over two parts, drop this web TIMING clause first.
- Proof: the five animation test files and the property test, and task-540's pin run. Motion quality is the reviewer's and, optionally, his look (Spec 08 11.5-FE).
- task-540's REVIEW_FORM does not exist on the board yet; what cites it cannot be checked against code.

S. Spec text (about 8,000; built last)
- Spec 137 section 7.8 "The light path" (the marker, the lists, the classes, the trial, the fall-back), one pointer in each of 7.1, 7.2 and 7.4; one dated note in Spec 08 section 7. Whether a Spec-diff N-A line is owed is NOT VERIFIED.
- RR-1110 asks for generating picture tuner images. This card builds nothing for it. Open with the operator, recommended reading: a main or side picture re-draw is a records-only card. The tuner set changes in his page, report-pictures.ts writes the stills outside the repo, and he loads them in the admin library (task-544, a database step, RR-0477). The repo diff is empty, so no light refusal applies. report-pictures.ts has no --verify option today (header :13-17); this card does not build one.

NOT ON THIS CARD
- Moving, adding, removing or reordering a part, a section or a heading: the page table is schema, full path (RR-1115).
- A new field, part kind, role, binding, source, contract, API, database or sign-in; any descriptor; report-page.json, static-page.json, report-layout.json, report-side-labels.json, report-images.json, report-presentation.json outside key page, globals.css and tailwind tokens.
- A new page text key. A hiding class, a changed numberOfLines, REPORT_CARD.descLines, REPORT_GLANCE.titleLines, REPORT_DETAIL.snap.
- Engine and drawing code (buildFrame.ts, buildScene.ts, sampleScene.ts), a new motion kind, a new BUILD_TIMING key: the second card's animation clause. A new animation (a new component, route, mount or story of its own): full path (RR-1118).
- Removing an element from a component: the second card's remove clause.
- A picture re-draw that moves side labels or changes how a picture is read: full path.
- The earlier removed items: the light plan form, record drafts, commit-time surface and phone tests (RR-0690 decision 9: own card; task-546 holds the cap), the chk3 glob widening and the FE-46 library lock, the picture-run verify.
- Sign-in and payments logic, the database and anything with a database step (RR-0477), spec or FE row edits, changing product code so a test passes (RR-1056), the lane tools, the tuner page, the picture load (task-544).
- The front-end tests RR-1083 hopes will offset the quality loss.

Dependencies
- task-546, task-540 (REVIEW_FORM, pin run), task-541 land first (RR-1085, RR-1111; RR-1112 omits 541). Spec 137 7.4 forbids changing tools a running lane uses.
- The small component edit card (the second card) reuses this card's marker, lists, close re-check and AST parser.
- task-542 runs after the second card and must obey item B's deny list when it joins mechanical files.
- This card builds none of tasks 540, 541 or 542 again.

Trial and fall-back
- Both phone and web run from the first marked card (RR-1115, RR-1116). Every marked card gets the background lens review until three qualifying cards have each had it. There is no clock. A confirmed HIGH or CRITICAL miss pauses the path until he rules. The single reviewer's and grounder's rulings still come before the fold (RR-0359). A background finding counts as a miss only when a separate grounder confirms it.
- His look on the built page is optional, recorded when he gives it (RR-1114 answer 4). Phone and web are one class but each style fix is made twice; parity of looks is the eye's.
- Fall-back: a refusal halts the lane; the remainder becomes a new full-path card. No tool is built.

Size
- About 125,000 characters of diff, a guess, not measured: the earlier 105,000 plus about 20,000 for item I (pair check about 8,000, row shape check about 5,000, tests about 7,000).
- That is two review parts at most (Spec 137 7.1, about 80,000 each). It still fits one card. If measured over two parts, drop the web TIMING clause (12g) first.
- If a cut is needed it goes after D: part one A, B, C and D (the refusals); part two W1, W2, W3, I and S. I do not decide.
- NOT VERIFIED: whether a TypeScript parser is available to the close for the AST and token-level checks; whether the close can run tsx tools; the commit-time cost of launchCommitOf; whether rule-lists-table.logic.test.ts pins a key count that light_path changes; that every pin test needing a pair check lives in the five files named in 12c (only buildScene.logic.test.ts was grepped in detail); whether adding a piece row leaves a hidden count pin; which web tests pin sampleScene.ts TIMING; the lane guard.

Files: scripts/analysis/rule-lists.mjs, scripts/analysis/rule-lists.json, scripts/analysis/backlog-lane.mjs, scripts/hooks/check-task-files.mjs, scripts/hooks/check-lane-close.mjs, scripts/analysis/light-diff.mjs, docs/reports/generated/rule-lists-by-kind.md, docs/specs/00-architecture/137_mcqueue.md, docs/specs/00-architecture/08_agents.md, src/tests/backlog/rule-lists.logic.test.ts, src/tests/backlog/rule-lists-table.logic.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, src/tests/backlog/check-task-files.logic.test.ts, src/tests/backlog/check-lane-close.logic.test.ts, src/tests/backlog/light-diff.logic.test.ts

Text: drafter Sonnet-Drafter-Lightpath (read-only), after the rulings of grounder Sonnet-Grounder-Light-Middle (three hand-backs) and, before them, Sonnet-Grounder-Lightpath and Sonnet-Grounder-Light-Report; files in ~/Buildo-scratch/lanes-20261211/lightpath/ (DRAFT-FINAL-LIGHT-SMALL-handback.txt, GROUNDER-LIGHT-MIDDLE-handback.txt, GROUNDER-LIGHT-SMALL-handback-2.txt and -3.txt). Its text, not a ruling. The plan is made and reviewed before any lane.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 (A) A card with "Path: light" whose Files line names a denied entry, a directory entry, a glob entry or a SEC_WORDS entry (migrations/, src/app/api/, report-page.json, static-page.json, report-layout.json, report-side-labels.json, report-images.json, src/app/globals.css, src/lib/, a descriptor, contracts.ts, a lock test, authPage.ts, web_terms, web_privacy, sign-in pages, an engine file) is refused by backlog-lane.mjs, dry run included, before any write, naming the entry and the rule. A card with only allowed exact paths passes. Fixtures are the Files lines of task-532 (passes) and of 510, 525, 492 and 545 (each refused). Proven red then green.
- [ ] #2 (A) plan-prep review refuses the same card with the same message from the same function. SEC_WORDS is exported with lensSet's filter. The two words files (page-text.json, report-presentation.json key page) are carved out of the _schema deny and nothing else under scripts/surfaces/_schema/ is.
- [ ] #3 (A) The Mock line is checked for existence, sha match and an RR-NNNN id through an injected reader. The tests make no read outside the repo.
- [ ] #4 (B) A staged denied path on a marked card is refused by check-task-files.mjs even when the Files line names it. A commit that removes the marker or edits the deny list is refused, because the marker and lists are read from the HEAD copy. It fails closed when the launch cannot be found. A card without the marker behaves as today. The measured commit time is in the plan.
- [ ] #5 (C) The check accepts a className or style value change and a value change in a named table or allowed JSON file. It refuses a changed literal in an import specifier, call argument, comparison, element key or expect(...), a new element, import, hook, prop, function or key, and a function or import added to a constants file. Proven by planted defects (FE-15 form).
- [ ] #6 (C) On src/components/report/ReportPage.tsx, ReportView.tsx and ReportPageToggles.tsx a changed class string or named class const passes; an added or removed element, a changed text, attribute or condition, a changed pin test file, and any ${...} expression, ternary condition or call inside a className template go red (a planted case each).
- [ ] #7 (D) The close of a marked card checks the lane's own commits and the combined diff of any merge. It refuses a failing path, a mode 120000 or mode change, a non-text file, an added digit or currency sign outside a value slot unless named, and a generated file whose generator --check fails. A lane that merged the board closes. light_path is read from the range-base table and is in the pinned set. A non-marked card closes as today. The close needs a passing station suite on the last work commit.
- [ ] #8 (D) check-task-files.mjs, light-diff.mjs and backlog-lane.mjs are in protected_paths in rule-lists.json. The test pins this.
- [ ] #9 (W1) A words change to an existing key passes. A new key, a deleted key, a lost placeholder, an added digit or currency sign, a lost hedge word, a lost Not legal advice or estimate in a footer.legal key, and a change to a protected honest-state key each go red (planted case each).
- [ ] #10 (W2) A class change passes. Each token of the W2 list (including collapse, w-0, size-0, scale-0, h-[0, w-[0, text-[0, leading-[0, opacity-[0 and an offset beyond -100px), a colour class that is not an existing report-* key and a removed min-h-[44px] each go red.
- [ ] #11 (W3) The phone props goldens stripped of className, size, color and fill equal the HEAD copy, except a text leaf whose content key is in the words diff. A text change with no words diff goes red. A changed numberOfLines prop goes red.
- [ ] #12 (I) A value change in a named animation table passes. A new row in BUILD_SEQUENCES[n].pieces or .out of the existing row shape passes; a new key in any table object, a new table, a new motion kind and a ninth option go red.
- [ ] #13 (I) In the five named pin tests a literal may change only as an (old, new) pair of a value changed at the same path in the data diff; any other changed line goes red; the frozen tests BA2, BA2b, BA16 to BA22, F16 and F29 may not change at all. A new it( ) block for a new piece row passes only as a pure addition with at least one expect, naming the row id, with no .skip, .todo or .only and no changed line in an existing block.
- [ ] #14 (I) A change that moves a pinned mark (list end 35,000 and 35,300, fold, ready) is refused unless the card names it. An edit to buildFrame.ts, buildScene.ts or sampleScene.ts is refused on a light card.
- [ ] #15 A card whose Files names report-page.json, static-page.json, report-layout.json, report-side-labels.json, report-images.json, a non-page key of report-presentation.json, globals.css or src/lib is refused at launch and at commit (planted case each).
- [ ] #16 Every check under "The rule of this card" (the validator arms, the registry, report-schema gates RS-0 to RS-9 and RS-11, the page contract throw, the goldens' generators, the report locks, the McBylaws McFrontend gate with prereg and panel) runs on a light card unchanged. A test shows a light card commit without a prereg or panel record is still refused by the gate. No text claims RS-12.
- [ ] #17 (S) The light path rules appear once, in Spec 137 section 7.8, with one pointer in each of 7.1, 7.2 and 7.4. A text search finds one copy. The text states that an unmarked card can still name migrations/ or src/app/api on its own Files line.
- [ ] #18 Nothing of tasks 540, 541 or 542 is built again, and nothing is added that this card does not name (the DoD form of task-538).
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
