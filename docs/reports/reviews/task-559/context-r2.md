# Review context for task-559 (no plan id) written 2026-12-22 by backlog-brief.mjs (round 2)

## Task
task-559 McAdopt card: the comparison tool that measures the app's report against the approved phone report mock on its seven switches, with the McAdopt card test (ADOPT.COMPARE; RR-1266, RR-1267, RR-1281)
status: LATER · milestone: m-3 · assignee: none · labels: LANE-PHONE, McApp, McAdopt

## Description
Full title: McAdopt card: the comparison tool that measures the app's report against the approved phone report mock on its seven switches, with the McAdopt card test (ADOPT.COMPARE; RR-1266, RR-1267, RR-1281)

This card is ADOPT.COMPARE, the card the McAdopt standard calls card 1. The approved phone report mock is the mock page named by path and sha256 in the latest mock lane report and accepted by his latest review ruling; each card pins it by sha at its plan. The whole McAdopt plan is every backlog card labelled McAdopt; no scratch file is the plan. A switch subset is the set of the seven switches the comparison tool measures for an option, with the switch values a card's change reaches. A card's switch subset's evidence is the evidence table this card's tool writes for that subset, one table per option.

What it builds:
1. First work commit, a correction this card owes (RR-0839: an operator ruling governs over drifted spec text). One dated note on A1 of the standard (docs/specs/02-web-admin/mcadopt-standard.md:33), prior text kept. The note quotes RR-1270 item 1 and RR-1238 verbatim. It says that McAdopt cards are sized at registration by the adoption plan's method, with a stop of at most about 350,000 bytes, and that reviews of that size are divided into parts. It says that the plan-length bound is raised by the grounded route (--max-chars N with --ruling, Spec 137 section 7.1), not asked. Until it lands, the size line of each McAdopt card rests on RR-1270 item 1 and RR-1238.
2. The trial, first: can the app's report be drawn in a browser from a test page. Its result is recorded.
3. A dev-only harness route in mobile/app, named at plan. It reuses the view prop of ReportPageHost and the existing test pages.
4. scripts/analysis/report-compare.mjs, tests/e2e/report-compare.measure.ts and its own config tests/e2e/report-compare.config.ts. Together they draw the app's report and measure it against the mock on the seven switches. Elements are paired by the mock's data-key, data-opt and data-el attributes: 319 elements, 266 keyed, 53 bypasses, 0 boxes moved. The output is an evidence table per option.
5. A baseline table for today's app.
6. The McAdopt card test, src/tests/surfaces/mcadopt-cards.logic.test.ts. Every backlog card labelled McAdopt has the Standard line alone on a line, carries M1 to M7, and holds its forward-name sentences. The standard file exists at one path with no second copy (RR-1281). src/tests/surfaces/report-compare.logic.test.ts tests the tool.
7. Files changed: mobile/package.json (react-native-web and react-dom as dev dependencies; mobile/package-lock.json is exempt, scripts/analysis/rule-lists.json:264), mobile/metro.config.js, and a dated note in section 4 of docs/specs/03-mobile/98_mobile_testing_protocol.md.
Evidence goes under the lane's own report folder docs/reports/lanes/<date>/mcadoptcompare/, which is exempt (rule-lists.json:264). Each evidence table is written once, last.

If the trial fails: the lane stops at that step. A grounder rules the simulator route (E2). RS-15 and every M2 line then read the comparison by the route this card settled. If neither route works, this card asks the operator (A4).

Not on this card: any change to what the report draws; the standard element set and RS-15 (ADOPT.GEN-1, task-560); the engine (ADOPT.ENGINE-1, task-562); a tooling card, which RR-1281 left unmade. No mock page file is copied.

Standard: docs/specs/02-web-admin/mcadopt-standard.md

Design source: the approved phone report mock, pinned by path and sha256 at this card's plan.

Size: expected about 153,000 bytes of review diff, stop 185,000. R 84k, D 0, G 0, F 44k (expected = 1.3 R + D + G + F; high = 1.67 R + D + G + F, rounded up for the stop). Sized at registration, RR-1238; RR-1270 item 1.

Order and dependencies: card zero (task-558) is built and folded, so this card lists no dependency. It can run beside ADOPT.ENGINE-1 (task-562) and ADOPT.STORED (task-569). ADOPT.ENGINE-1 also adds a dated note to the standard file, so whichever of the two folds second re-reads that file at its plan. ADOPT.GEN-1 (task-560) waits on this card's evidence format.

Ids claimed in the ledger: MF-147, round-288. FE ids are claimed at plan time. No migration.

Known failure points: the renderer may not draw the maps or the bottom sheet. The 53 bypassed elements need pairing by text. Two new files sit under src/tests/surfaces/, so the card needs a prereg file, a panel record and the McFrontend-Task trailer (the task-558 lesson, 069872285). Settled at plan: the test pages are real PageViews; the card test and the tool are not infra under the freeze (scope grounder, 2026-12-22). Shared failure points: readers are written in the plan-readers form, one path per line with a reason of 30 or more characters (scripts/analysis/plan-readers.mjs:286-295). Triage quotes hold no asterisk, backtick or double quote (scripts/hooks/check-lane-close.mjs:85). Posting the plan review moves the plan hash, so the grounder re-issues after the post. The output review is one separate reviewer (check-lane-close.mjs:581-583).

The plan carries the pre-plan checklist stages A to F in its own text (RR-1242).

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-147-1.json, docs/reports/panels/MF-147.json, docs/specs/02-web-admin/mcadopt-standard.md, docs/specs/03-mobile/98_mobile_testing_protocol.md, mobile/package.json, mobile/package-lock.json, mobile/metro.config.js, mobile/app/(auth)/report-compare.tsx, mobile/src/mocks/web/, scripts/analysis/report-compare.mjs, tests/e2e/report-compare.measure.ts, tests/e2e/report-compare.config.ts, src/tests/surfaces/report-compare.logic.test.ts, src/tests/surfaces/mcadopt-cards.logic.test.ts, docs/reports/red-evidence/MF-147/

## Acceptance criteria
- #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard, with A1 read together with this card's own dated note.
- #2 M2: not applicable; this card changes nothing the report draws. It builds the tool and the baseline table that later cards answer M2 with.
- #3 M3: the schema check is run green at the first step and at close; strict RS-13 is not applicable because ADOPT.GEN-1 comes after this card.
- #4 M4: not applicable; the harness route shows no new field and binds nothing new.
- #5 M5: the lines added and removed in the three named source trees are reported, with the harness route as new and the ReportPageHost view prop and the test pages as reused.
- #6 M6: the integration seat and the reality-check seat answers are on record as finding lines, each ruled by the grounder.
- #7 M7: the diff holds evidence tables of keys and measures only; the tool reads the mock from its scratch path by sha and commits no page file, mock-only text or trial data.
- #8 The dated note on A1 quoting RR-1270 item 1 and RR-1238 is the card's first work commit, prior text kept.
- #9 The trial result is recorded; if it fails, the route the grounder ruled is recorded.
- #10 The harness route is dev-only and absent from a production build.
- #11 A baseline table for today's app is committed, one per option.
- #12 The McAdopt card test passes on the board and fails on a planted card that lacks the Standard line, an M id or a forward-name sentence, and on a planted second copy of the standard.
- #13 A prereg file, a panel record and the McFrontend-Task trailer cover the two src/tests/surfaces paths.
- #14 The checklist stages A to F are in the plan (RR-1242).

## Implementation Plan
PLAN-559-v1 · task-559 · ADOPT.COMPARE (McAdopt card 1) · McFrontend id MF-147 · lane mcadoptcompare · board wf2/board at 8642414b3 (every cite below was re-read at this head; the only changes since the A2 head bddcb8257 are card files)

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f

0. HEAD, PATH, IDS, MOCK
- Board head 8642414b3. Type build, milestone m-3, labels LANE-PHONE, McApp, McAdopt. Full plan stage, not light (scripts/analysis/** and tests/** are not on light.allow, rule-lists.json:266-271).
- Ids: MF-147 and round-288 are held for this card in the ledger (checklist A3). round-288 is the prereg round. FE id: none (no register row is added). Migration: none.
- The approved phone report mock at this plan: v32, accepted by RR-1286 ("Settings Accepted"), path /Users/brettpreston_macmini/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v32.html, sha256 c7bb82118f733c422bef7a1921844aa7f0c7780427289090407175c07d8b51b2 (re-hashed at this plan: matches). A v33 is being built. The tool takes --mock and --sha, so a newer accepted mock is measured by re-running the baseline. Tables are regenerated, never edited. This plan pins v32. If v33 is accepted before C6 runs, the lane runs C6 on v33 with its path and sha, and records that in a dated line in NEXT.md. No plan edit is needed, because the tool takes the mock as an argument.
- The orchestrator writes the queue row before the fold check (D1). This plan cites the queue for nothing.

1. RULES QUOTED (each under its ## RR-NNNN ( heading in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md; copy with rule-lists.mjs quote)
Ruling: RR-1266 "The mock itself is great because it has all the key tests and things we need - text size, storeys, lot, lane, phone width and phone height as well as sstate. These are the key items that we can validate against"
Ruling: RR-1267 "1. yes 2. yes 3. yes 4. yes"
Ruling: RR-1281 "1 and 2 yes but i'm not sure about an entire tooling card and whether this would be worth it"
Ruling: RR-1270 "1-4 yes"
Ruling: RR-1270 "1 card size up to about 350,000 for about 9 new cards rather than 250,000 for 13"
Ruling: RR-1238 "seperating a card after the plan - which meanss the plan we need to be redone on the card again for the portion makes no sense"
Ruling: RR-1242 "are A thru F in the plan - if not - you will forget or move forward to quickly - needs to actually happen"
Ruling: RR-1263 "The mock should be the standard and should eliminate most questions"
Ruling: RR-1276 "I agree with this no matter what the outcome of the review of similar cards - there is much less mabiguity to review"
Ruling: RR-1286 "Settings Accepted"
Ruling: RR-1292 "move forward on a grounded recommendation - that we can reverse later if I disagree"
Ruling: RR-0839 "a question shouldnt be asked and ruled if the protocol already covers it"
- How these rulings are read:
- RR-1270's "1-4 yes" answers the orchestrator's list A. The second RR-1270 quote is item 1 of that list, quoted from the heading line of its section (the quote tool includes the heading line, rule-lists.mjs:140-146).
- RR-1281's reading (the orchestrator's) puts the card test on the first adoption card as an acceptance test, not as a tool card.
- RR-1292 lets open choices go by grounded recommendation. The scope grounder (A4) found no choice that is the operator's.

2. THE FILES LINE (written once, in the Description, by the card tool; this plan refers to it and does not repeat it)
Each entry is checked against a row of scripts/analysis/rule-lists.json at this head:
- prereg-MF-147-1.json and docs/reports/panels/MF-147.json: row panel-records (:210). The lane-tools row's not list excludes prereg-MF-** (:172).
- mcadopt-standard.md: rows specs-docs (:240) and specs-web-admin (:252).
- 98_mobile_testing_protocol.md: rows specs-docs (:240) and specs-mobile (:246).
- mobile/package.json, mobile/metro.config.js, mobile/app/(auth)/report-compare.tsx and the folder mobile/src/mocks/web/: row mobile (:160, glob mobile/**).
- mobile/package-lock.json: matches no row and is on the exempt list (:264).
- scripts/analysis/report-compare.mjs: row lane-tools (:172).
- tests/e2e/report-compare.measure.ts and tests/e2e/report-compare.config.ts: row tests (:258, glob tests/**).
- src/tests/surfaces/report-compare.logic.test.ts and src/tests/surfaces/mcadopt-cards.logic.test.ts: row surfaces (:154, through mcbylaws/protected-paths.json frontend, src/tests/surfaces/** at :23) and row tests (:258).
- docs/reports/red-evidence/MF-147/: row loop-and-red-evidence-records (:222). It is not exempt, so it is counted in the size.
- Not on the line:
- the root e2e config and the root package.json, which are not changed;
- the queue file and every card file;
- the lane folder docs/reports/lanes/<launch date>/mcadoptcompare/, which holds the evidence tables, TRIAL.md and NEXT.md. check-task-files always allows it, and it is exempt (:264).
- Folder entries follow the task-556 Files line form (docs/reports/red-evidence/MF-144/).
- The stand-in folder is one entry, so that a stand-in the trial needs within its bound (section 6) is never an off-list write.

3. WHAT THE COMPARISON IS (stated in full; RR-1266, RR-1267 item 1)
3a. The seven switches and their values:
1. Text: 100, 130, 160, 200.
2. Storeys: 1, 2, 3.
3. Lot: interior, corner.
4. Lane: yes, no.
5. Width: 390, 360.
6. Height: 844 (780 at width 360), 740, 667, and large (430 x 932).
7. State, each paired from the mock's own state code:
 - normal: the drawn page;
 - slow: checking or holding;
 - err and off: error;
 - nf: miss;
 - part: the not-evaluated page;
 - empty: a page with no neighbours, no ad and no pictures;
 - long: a long-address, large-figure page;
 - rm: the browser's reduced-motion setting.
3b. Switch subset, one per card: text 100 and 130; widths 390 and 360, each at its standard height, plus height 667; storeys 2; interior; no lane; normal plus the card's own states.
3c. Full set, the acceptance run: every pair of switch values meets at least once, about 40 to 60 layouts per option, like the mock's own matrix. The tool generates it by a pairwise cover and tests the cover property.
3d. Tolerances. These are proposed; the trial fixes the final figures, and any change is a dated line in the table header:
- each paired element's edges within 2 px;
- text run widths within 4% (the two renderers' fonts differ);
- zero cut text (a cut counts above 1.5 px);
- zero overlap of controls;
- every hit area at least 48 px.
3e. Measures, the method only, written fresh:
- CUT: text whose box reaches past a clipping ancestor that is not a scroller, or text cut by an ellipsis or a line clamp.
- OVERLAP: two visible controls whose boxes overlap, neither inside the other.
- HIT: from each control's centre, how far a tap still reaches it in four directions (elementFromPoint).
- Box edges of each paired element.
3f. Pairing key:
- Mock side: the mock's data-key, data-opt and data-el attributes on the loaded page. At v32 that is 319 elements, 266 keyed and 53 bypasses, with 0 boxes moved (REPORT-v32 section F).
- App side: the testID that react-native-web writes as data-testid, in the form report-<section>-<role...> (for example ReportBinding.tsx:203, `report-${s.id}-${pre}-tile`).
- The map from mock option ids to app section ids is a data table in the tool. The lane builds it from the live data-opt values at the first measure run and records it in each table header.
- The 53 bypasses are paired by text in memory at run time. The table stores the app-side testID, never the mock text.
3g. Output: one evidence table per option per switch set, written once, last (section 8).
3h. What it cannot prove, which stays for the device and the operator's phone look:
- the real font scale (react-native-web fixes it at 1);
- whether lineHeight scales on iOS and Android;
- swipe and grabber feel, and bottom-sheet physics;
- the native map;
- frame time;
- safe areas;
- photo load time;
- haptics.

4. THE STANDARD NOTE (C1, the first work commit; card AC #8; RR-0839)
- Placement: one new line directly after mcadopt-standard.md:33 (A1). Lines 1-33 do not move. No test, script or hook outside the backlog cards reads this file by line (A2-READERS section 2).
- The exact text, with no backtick and no src/ or scripts/ path, so the system map row does not move (generate-system-map.mjs scans only backticked paths):
Dated note 2026-12-22 (M-246, prior text kept; MF-147 · McFrontend queue · lane mcadoptcompare, task-559; RR-0839, an operator ruling governs over drifted spec text; RR-1270 item 1, operator, verbatim: "1-4 yes", answering the orchestrator's list A, whose item 1 reads, verbatim: "1 card size up to about 350,000 for about 9 new cards rather than 250,000 for 13"; RR-1238, operator, verbatim: "seperating a card after the plan - which meanss the plan we need to be redone on the card again for the portion makes no sense"): McAdopt cards are sized at registration by the adoption plan's method (expected 1.3 R + D + G + F, high 1.67 R + D + G + F, the stop the high figure rounded up), with a stop of at most about 350,000 bytes of review diff, and reviews of that size are divided into parts; the build figure of about 150,000 bytes above is prior text, kept, and is read with this note. The plan-length bound of about 70,000 characters is raised by the grounded route (--max-chars N with --ruling, Spec 137 section 7.1), not asked.
- Before writing it, the lane greps the line after :33. If task-562 (which also notes this file) has already folded, the lane re-reads the file and places this note directly after A1 and any A1 note already there, and records the line it used.

5. THE HARNESS ROUTE (C2; card AC #10; scope ruling point 2)
- Path: mobile/app/(auth)/report-compare.tsx. It is one file, with no segment named parcel-tool.
- Why (auth):
- With no user, AuthGate returns wait only inside (auth) (decideAuthGateRoute.ts:74-95).
- (app) is gated twice (mobile/app/(app)/_layout.tsx:303), and appShell.test.ts:29-31 and :56-59 force every file directly under (app) to redirect.
- Files named parcel-tool must stay under (app) (parcel-tool-fence.infra.test.ts:19-20).
- Guard: the default export's first statement is `if (!__DEV__) return <Redirect href="/(auth)/sign-in" />;`. Metro replaces __DEV__ with false in a production bundle, so the body is dead code there. The route name stays in the route table and only redirects. The precedents are the runtime guards at mobile/app/_layout.tsx:191 and mobile/app/(app)/flight-board.tsx:124.
- Body, reached only after the guard:
- a literal-specifier require('@/components/surfaces/ReportPageHost') inside the dev branch, with the eslint-disable comment the route tests use;
- no top-level import of the host or of any fixture.
- Input: the spec sets window.__REPORT_COMPARE__ = { view, content } before load (page.addInitScript).
- view is the .view member of a test page from src/tests/fixtures/report-page/props/*.mobile.json. The test pages are real PageViews: reportPage.behaviour.test.tsx:531 and :569 parse view('page_v21') with ReportPageViewSchema.
- content is scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, the source reportPage.behaviour.test.tsx:47 reads.
- The route renders <ReportPageHost view={view} lifecycle="loading" content={content} onRetry={noop} onBack={noop} />, the form of reportPage.behaviour.test.tsx:52.
- With no window.__REPORT_COMPARE__ it renders the host with view null, which draws the host's existing loading state (ReportPageHost.tsx:240-243). No new text is added.
- The text scale comes from a query parameter read with useLocalSearchParams.
- The harness does none of these:
- a navigation call, a router push, or a location write (nav-by-route walks mobile/app/(auth), nav-by-route.logic.test.ts:46-50);
- a store hook or useEffect pattern (routerHygiene.lint.test.ts);
- an @rn-primitives or vendor/rnr import, or a non-literal specifier (surface-conformance C-2, :158-185);
- an import of Image from react-native (surfaceRenderer.smoke.test.tsx:214-217 walks mobile/src and mobile/app for it).
window.__REPORT_COMPARE__ is declared in the file with declare global, so the phone typecheck passes.
- Proof of absence from production: report-compare.logic.test.ts reads the route as text with comments stripped (the spec99.mandates.lint.test.ts form) and asserts four things:
1. the guard is the default export's first statement;
2. there is no top-level import or require of ReportPageHost or of src/tests/fixtures;
3. no Image import from react-native;
4. no navigation call.
Each is red on a planted file. A real production export is not run (UNVERIFIED that the bundle drops the body; the ruling rests on Metro's __DEV__ replacement).
- Layout (trap 12): no product UI changes. The route is dev-only and draws the existing host at the widths the switches set (390, 360, 430).

6. THE TRIAL (C2, the first work commit after the standard note; card AC #9)
6a. The lane's first checks, before any code. Each result is recorded in NEXT.md:
1. The e2e runner's browsers. Read at this plan: the root runner core is 1.59.1, its chromium revision is 1217 (node_modules/playwright-core/browsers.json), and ~/Library/Caches/ms-playwright holds chromium_headless_shell-1217. They are therefore probably installed, but that is UNVERIFIED until a launch. The lane's first trial step launches the headless browser once through the root runner. If the launch fails, the lane records it, and a grounder rules whether installing the browser is in scope (E2).
2. mobile/node_modules:
 - Spec 137 section 7.1 says the launch links node_modules from the board checkout. In this board worktree mobile/node_modules is a real folder.
 - If the lane's mobile/node_modules is a link, the lane removes its own link only (never the target) and runs the install in a real mobile/node_modules of its own. That way the board checkout's packages are never rewritten.
 - It records which case it met.
3. node scripts/analysis/report-schema.mjs --check is green (M3, first step).
4. The wide related run (E1): the phone tests and the root tests named in section 12, on the head, all green before the first edit.
6b. Packages (B2, the one generator):
- In mobile/ run: npm install --legacy-peer-deps --save-dev --save-exact react-dom@19.3.0 react-native-web@0.21.4
- Then set the react-native-web spec to ~0.21.4 if npm wrote it otherwise, and run npm install --legacy-peer-deps once more to sync the lockfile.
- End state in mobile/package.json devDependencies (the block opens at :70): "react-dom": "19.3.0" and "react-native-web": "~0.21.4". These are the Expo SDK table's versions (expo/bundledNativeModules.json :104 and :106). expoSdkPins.test.ts:53-70 then passes, and react-test-renderer (:79) still equals react (:52).
- `git status --porcelain` may then show only mobile/package.json and mobile/package-lock.json as changed. Any other changed path is restored (git checkout -- <path>) and named in NEXT.md (B2).
- The flag --legacy-peer-deps matches the CI install (.github/workflows/mobile-ci.yml, npm ci --legacy-peer-deps).
6c. Stand-ins:
- They live in mobile/metro.config.js as a resolver.resolveRequest that acts only when platform === "web". Native builds resolve exactly as today.
- The existing reanimated redirect (metro.config.js:13-16) is left as is.
- The stand-in files go in mobile/src/mocks/web/. They have no Image import and no vendor/rnr import, and use literal specifiers only.
- Planned, card-named:
- react-native-maps: draws an empty box of the map's declared size.
- @gorhom/bottom-sheet: renders its content at the sheet's declared snap point, absolutely positioned, with its backdrop, so the panel-state pairs do not fail for the wrong reason.
- Read now, not planned: the gesture handler ships a web build (42 .web files under mobile/node_modules/react-native-gesture-handler). The root layout (mobile/app/_layout.tsx:493-535) wraps every route in these providers:
- ErrorBoundary;
- GestureHandlerRootView (:10);
- StatusBar;
- PersistQueryClientProvider with mmkvPersister, which uses react-native-mmkv (mmkvPersister.ts:8);
- SupabaseAuthListener, which uses AsyncStorage and supabase-js (supabase.ts:4-6), and the authStore, which uses mmkv (authStore.ts:5) and Sentry (authStore.ts:7);
- EmailConfirmLinkCatcher (Linking);
- AuthGate;
- NotificationHandlers, which use expo-notifications (:13, pushTokens.ts:7);
- module-level Sentry.init (:54-58) and Notifications.setNotificationHandler (:60-75);
- analytics, which uses posthog-react-native (analytics.ts:14).
Each of these ships web code except posthog-react-native and the async-storage package, which have no .web files (read with find at this plan). Their web load is UNVERIFIED, and the trial finds it. Each stand-in the trial needs is a no-op of that package's named exports used in the app: for posthog, a class whose capture, identify and reset do nothing; for async-storage, an in-memory getItem, setItem and removeItem.
6d. What the trial proves, and how. These are the three points of the comparison's definition:
1. <ReportPageHost view={page_v21}> draws in a browser at 390 x 844 from the harness. The proof: data-testid report-page is present, at least one report-o1-* element has a non-zero box, and no page error is logged.
2. Imitated 130% text. This is first a method question.
 - The lane checks how nativewind's classes size text on web. On the phone they are fixed at inlineRem 14 (accountScreens.golden.test.ts:132-133); UNVERIFIED on web.
 - The lane picks a method that scales text and leaves spacing alone, and proves it by measuring one padding box at 100 and 130.
 - It records, for the o1 section, the height ratio at 130 over 100 in the app and in the mock.
 - If no method reproduces the mock's change, the text switch is recorded "imitated, device check owed" for the operator's phone look (scope ruling point 9). That is a recorded result, not a stop.
3. The pair count. The lane counts the mock's elements (expected 319, 266 keyed, 53 bypassed at v32) and how many pair to an app element, by section.
6e. The bound, the scope grounder's own figure (A4-SCOPE-RULING point 5): at most three distinct stand-in or polyfill fixes, and the trial commit's review diff (harness, metro.config.js, stand-ins, package.json; the lockfile is exempt) at most about 21,000 bytes.
- The two card-named stand-ins count as two of the three.
- The lane measures the bytes with git diff -U3 <launch commit> -- <those paths> | wc -c.
6f. What the lane records in TRIAL.md, in the lane folder:
- the mock path and sha;
- the installed versions of the two packages;
- each stand-in, with the error that called for it;
- the fix count and the diff bytes against the bound;
- the three results, with numbers;
- the text method chosen;
- the browser and Metro versions.
No screenshot of the mock is committed. App screenshots stay in scratch.
6g. The stop:
- If point 1 is not met within the bound, the lane stops at that step. It commits only the lane records (TRIAL.md, NEXT.md), restores the tree, and a grounder rules the simulator route (E2). The lane never decides the route.
- RS-15 and every M2 line then read "the comparison by the route COMPARE settled". If neither route works, this card asks the operator (A4).
- Points 2 and 3 are recorded, and they do not stop the lane.
- Lifting the bound is the ruling's own undo, a dated line by a grounder. It is not the lane's choice.

7. THE TOOL (C3), THE MEASURE SPEC AND ITS CONFIG (C5)
7a. scripts/analysis/report-compare.mjs, written fresh. No scratch file is copied (not check-resp22.mjs, browser.mjs or vclock.mjs).
- Pure exports, tested with no browser:
- sha256 of the mock bytes, and refusal on mismatch with the pinned sha;
- subset(states) and fullSet(), the pairwise cover over section 3a;
- pair(mockEls, appEls, optionMap), giving pairs, unpaired and text-paired, where text is used in memory only;
- judge(pair, tol), for edges, text width, cut, overlap and hit;
- tableFor(option, set, results, header);
- writeOnce(dir, name, table), which never overwrites; a second write in the same folder takes the next round suffix, -r2 then -r3 (trap 11).
- CLI: node scripts/analysis/report-compare.mjs run --mock <path> --sha <sha256> --out <dir> --set baseline|subset|full [--states a,b] [--options o1,...].
- It checks the sha first and refuses with a non-zero exit code on mismatch, on an unreadable mock, or on an unreadable test page.
- It then runs the e2e runner with --config tests/e2e/report-compare.config.ts, passing the arguments as REPORT_COMPARE_* environment values.
- The lint rules for scripts/**/*.mjs (eslint.config.mjs:92-125) apply: process.exitCode rather than process.exit(), no new Date(), no parseInt. The header date comes from the run's start time, read with Date.now().
7b. The table header holds:
- the mock path and sha256;
- the page-table sha (sha256 of scripts/surfaces/_schema/report-page.json at run time);
- the option, its test page and the switch set;
- the tool version;
- the tolerances;
- the option map;
- the counts: paired, failed, and unpaired with the reason.
Rows hold the mock element key or the data-el id, the app testID, and the numbers. A layout the app cannot draw today is a header line "not paired: no app test page", for example storeys 1 or 3, corner, lane yes, empty or long.
7c. tests/e2e/report-compare.measure.ts, through the root runner's playwri...-test import (no new package):
- For each layout, it loads the mock by file:// with the mock's own switch query parameters. Read in v32: tsz for text, w for width, ph for phone height, stt for state, rm for reduced motion. The storeys, lot and lane parameter names are read by the lane from the mock's settings code at C5 and recorded in the tool's switch map (UNVERIFIED here).
- It loads the harness at the same viewport with reduced motion emulated for rm, measures both pages in the page context, and returns keys and numbers only.
- If the mock needs a clock, a small clock stub is written fresh in the spec.
7d. tests/e2e/report-compare.config.ts:
- testDir "tests/e2e", testMatch "report-compare.measure.ts", workers 1.
- Its own webServer starts Metro web from mobile/ on its own port, for example npx expo start --web --port 8099. The exact flags are UNVERIFIED; the lane reads the Expo CLI help at C5 and records them.
- The root config's testMatch "*.spec.ts" (root config :17-18) does not match .measure.ts. Neither the root run (package.json:55) nor the nightly (scripts/mctest/nightly.mjs:59) picks it up.
- The measure runs as a lane or local step only. It is not in CI or the nightly. Nothing CI runs needs the mock.
7e. Options in the baseline (read from the page table at this head):
- report-page.json sections declare 13 option sections: o1, o2, o3, o4, o5, o6, o7, o9, o10, o11, o12, o13 and o8.
- Ten carry a scenario: o1, o2, o3, o4, and o7, o9, o10, o11, o12, o13.
- o5, o6 and o8 carry none: they are stubs of 13 parts each in the test pages.
- page_v21 holds o1 to o6 and o8. page_renovation adds o7, o9 to o13.
- The baseline is one table per scenario option: ten tables. o1 to o4 come from page_v21; o7 and o9 to o13 come from page_renovation.
- The three stubs get one header line, "stub, no scenario, not compared": o6 stays hidden (RR-1270 item 4), and later cards delete or replace the stubs.

8. EVIDENCE (C6; card AC #11, M7)
- Folder: docs/reports/lanes/<launch date>/mcadoptcompare/, exempt and free in the review diff. It is not the loop-records folder: the loop gate classes every docs/reports/loop-records/** path as generated (loop-oracle.mjs:45-53, :97-103) and refuses a range without a round record (:130-141), and that folder is protected (protected-paths.json:66).
- Files: compare-<option>-baseline.json, one per option. Each is written once, last, at the end of the measure run by writeOnce. A later write in this lane takes the next suffix.
- An optional counted summary of at most about 20,000 bytes may go in the same folder: counts, failed pairs and the sha256 of each full table.
- Keys and numbers only. No mock label, sample value, text or page file is committed. The 53 text-paired bypasses store the app testID only.
- The baseline is expected to hold failed pairs, because today's app is not the mock. They are recorded, not fixed here. This card changes nothing the report draws (M2 not applicable).
- Before committing, a grep on the committed tables for any text run of the mock's: the lane takes 20 label strings from the live mock page in memory and greps the output folder for them. Zero hits are required.

9. THE McADOPT CARD TEST (C4; card AC #12; RR-1281 reading)
src/tests/surfaces/mcadopt-cards.logic.test.ts, with a SPEC LINK header to docs/specs/02-web-admin/mcadopt-standard.md (the Standard line form and section 5).
- How it reads cards: at test time, with fs, from backlog/tasks/*.md and backlog/archive/tasks/*.md (the archive form is check-lane-close.mjs:177, backlog/(archive/)?tasks; the folder exists and is empty today), plus backlog/completed/*.md if that folder exists. A finished card stays in backlog/tasks with its status (task-19 is "completed" and still there).
- A card is McAdopt when its front-matter labels list holds exactly McAdopt. At this head there are 26 such cards: the 11 adoption cards task-559 to task-569, and task-126, 134, 135, 277 to 284, 537, 543, 544 and 557. All 26 pass every assertion below today (read at this plan).
- Assertions, the only text pinned:
1. The Description section (between the SECTION:DESCRIPTION markers) holds a line exactly "Standard: docs/specs/02-web-admin/mcadopt-standard.md", trailing space ignored, alone on its line.
2. The Acceptance Criteria section holds, for each of M1 to M7, a line matching "- [ ] #n M<k>:" or "- [x] #n M<k>:". Checked or not checked both pass, so a DONE card passes. The answer text is not pinned.
3. The forward-name sentences: each defining card's Description holds its stem, matched with whitespace squashed:
   - task-559: "This card is ADOPT.COMPARE", "the card the McAdopt standard calls card 1", "The approved phone report mock is the mock page named by path and sha256", "The whole McAdopt plan is every backlog card labelled McAdopt".
   - task-560: "This card is ADOPT.GEN-1", "RS-13: report-schema", "accepted is the list in scripts/surfaces/_schema/report-page", "switch-on card is one of task-278 to task-284", "o6 is the laneway suite option section", "RS-15: report-schema".
   - task-561: "The signed field table is the latest mock field table", "RS-14: report-schema".
   Each stem was found in its card at this head.
4. The label: each of task-559 to task-569 is found and is labelled McAdopt, so the test cannot pass empty.
5. One copy: docs/specs/02-web-admin/mcadopt-standard.md exists. No other .md file under docs/ outside docs/reports/ holds the line "## 2. Rules that bind a builder" or the banner start "> **Role: standard.** The one copy of the block". Records in docs/reports and the cards in backlog quote it legitimately; these are the exclusions the task-558 plan named for card 1.
- What it does not pin: card status, plan text, AC answers, the size line, or any card's Files line. So later plans and folds do not turn it red.
- The checker is cardProblems(root), defined in the test file. The test runs it on the real repo (expecting []) and on a planted board built in a temporary folder (os.tmpdir) holding:
- a McAdopt card without the Standard line;
- one with the line not alone ("See Standard: docs/...");
- one lacking M4;
- a task-559 lacking the ADOPT.COMPARE stem;
- a second copy of the standard at docs/specs/03-mobile/copy.md.
Each planted fault must give its named problem line.

10. TESTS FIRST
Each behaviour has a test, red before its change. A src test that is red is refused by the pre-commit related run, so red is proven by a saved run, and the test lands with its code in one commit. This is the task-556 C1 form (4564c111d: "proven red by the refused attempt saved in c1-red.txt").
- Harness guard (C2):
- Test: the route block of report-compare.logic.test.ts.
- Red: run before the route file exists ("ENOENT" or "guard not first"), and on the planted file.
- Evidence: docs/reports/red-evidence/MF-147/c2-route-guard-red.txt.
- Tool logic (C3):
- Test: report-compare.logic.test.ts, the tool blocks: sha refusal, pair, judge at 2 px and 2.5 px, 4% and 4.5%, cut 1.5 px, overlap, hit 47.5 and 48, the pairwise cover property and its count of 60 or fewer per option, writeOnce refusing to overwrite and taking -r2, and the table holding no planted mock text.
- Red: run before report-compare.mjs exists (module not found), then each planted twin.
- Evidence: c3-tool-red.txt.
- Card test (C4):
- Test: mcadopt-cards.logic.test.ts.
- Red: the test with a cardProblems that returns [], so all six planted cases fail and the real-board case passes.
- Evidence: c4-cards-red.txt.
- Measure refusal (C5):
- Proof: the run with a wrong --sha exits non-zero with the mismatch message, and the run with no mock file refuses.
- Evidence: c5-measure-refusal.txt. This is the browser step's proof; no browser test runs in CI.
- Green: each named test file run with the repo's unit runner (npx, the runner's name, run mode) after its code. The phone tests run with npm --prefix mobile test.
- Red-evidence total is planned at 15,000 to 40,000 bytes (task-556 measured 39,115). It is counted in size (section 13).

11. COMMITS, ORDER AND TRAILERS
Every message avoids M-n, LC-n, R-XX, INV-n, BOOT-1, FE-n and RS-n tokens (cite-parse.mjs:11, :31) and names rows in words. A refused hook means stop and report; never bypass.
- C0, records only:
- Contents: prereg-MF-147-1.json (round 288), docs/reports/panels/MF-147.json (plan ruled, output owed), and the card's session note by the backlog CLI.
- Message: "docs(137_mcqueue): task-559 commit 0, prereg-MF-147-1 (round 288) alone with the card file and the panel record".
- Trailers: Operator-Ruling: RR-1266, RR-1267, RR-1281 (each with date, log path and verbatim words as in section 1); Spec-diff: prereg, panel record and card file only, no spec rule text moves; Task: task-559; McFrontend-Task: MF-147; Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>.
- Precedent: 8402d8adf. It goes first because cite-arms reads the newest prereg-MF-147-k.json in the PARENT tree of every commit touching src/tests/surfaces/** (cite-arms.mjs:7-11), and panel.mjs reads the record in the commit's own tree (panel.mjs:11-13).
- The prereg file:
  - schema coa-round-prereg-v1, round 288, task MF-147;
  - rules [FE-05, FE-15, FE-34, FE-36, FE-54];
  - rulings RR-1266, RR-1267, RR-1281, RR-1238, RR-1270, each with its verbatim words;
  - plan_ref to this plan;
  - expected_tests C2 to C5 as in section 10;
  - expected_repin [];
  - expected_moves [];
  - every CoA total and batch key copied by a node one-liner from prereg-MF-146-1.json (round 287, the newest prereg on this tip), not typed.
- C1, the standard note (section 4).
- Message: "docs(mcadopt-standard): task-559 C1, the dated note on the size check A1: McAdopt cards sized at registration with a stop of about 350,000 bytes, and the plan-length bound raised by the grounded route".
- Trailers: Operator-Ruling: RR-1270 ("1-4 yes"), RR-1238, RR-0839; Spec-diff: one dated note on the standard's size check, prior text kept; Task: task-559; Co-Authored-By.
- C2, the trial (section 6). It is committed only if the trial's point 1 is met within the bound.
- Contents: mobile/package.json, mobile/package-lock.json, mobile/metro.config.js, mobile/src/mocks/web/*, mobile/app/(auth)/report-compare.tsx, report-compare.logic.test.ts (the route block only), c2-route-guard-red.txt, and TRIAL.md.
- Trailers: Task: task-559; McFrontend-Task: MF-147; Operator-Ruling: RR-1266, RR-1267; Co-Authored-By.
- C3, the tool: scripts/analysis/report-compare.mjs, report-compare.logic.test.ts (tool blocks added), c3-tool-red.txt. Trailers: Task; McFrontend-Task: MF-147; Co-Authored-By.
- C4, the card test: mcadopt-cards.logic.test.ts and c4-cards-red.txt. Trailers: Task; McFrontend-Task: MF-147; Operator-Ruling: RR-1281; Co-Authored-By.
- C5, the measure harness: tests/e2e/report-compare.measure.ts, tests/e2e/report-compare.config.ts, the Spec 98 note (section 12a) and c5-measure-refusal.txt. Trailers: Task; Spec-diff: one dated note in Spec 98 section 4; Co-Authored-By.
- C6, the measure run and the evidence: the ten baseline tables and the optional summary, in the lane folder. Trailers: Task; Co-Authored-By.
- Then: the station, the output review, close and fold by the tools (E3 to E5).

12. NOTES IN SPEC 98 AND GENERATORS (B2)
12a. The Spec 98 note goes at the end of section 4: after 98_mobile_testing_protocol.md:111, the last bullet of the Parcel Cost Tool block, and before "## 5. Continuous Integration (CI)" (:113), with one blank line on each side.
- It is never above :79. Four phone tests cite 98:79 in comments (reportPage.behaviour.test.tsx:3, parcelSearchScreen.behaviour.test.tsx:3, surfaceRenderer.smoke.test.tsx:2, lotMapPage.behaviour.test.tsx:2).
- hooks-composition.infra.test.ts:628-629 reads section 5 only.
- The note has no backticks, so the system map row (00_system_map.md:129) does not move.
- The exact text:
> Dated note 2026-12-22 (M-246, prior text kept; MF-147 · McFrontend queue · lane mcadoptcompare, task-559; RR-1266, operator, verbatim: "The mock itself is great because it has all the key tests and things we need"; RR-1267, operator, verbatim: "1. yes"): the second validation route is a browser measurement, not a snapshot. A dev-only route, mobile/app/(auth)/report-compare.tsx, draws the report host from a captured test page in a browser through react-native-web, with web-only stand-ins in mobile/metro.config.js so native builds are unchanged; the comparison tool scripts/analysis/report-compare.mjs, run with its own e2e config tests/e2e/report-compare.config.ts, measures it against the approved phone report mock on the seven switches and writes evidence tables of keys and measures only, never a mock page, text or snapshot. The route returns a redirect when __DEV__ is false. The measurement is a lane or local step, not a CI step. What a browser cannot show (the real font scale, sheet physics, the native map, safe areas, haptics) stays with the device look. The snapshot rule above is unchanged.
12b. Generators:
- The only generator is npm in mobile/ (section 6b).
- The system map does not move: neither note holds a backticked src/ or scripts/ path (generate-system-map.mjs:75-102 matches backticked paths only).
- No other generated output moves: no page-table key, no golden, no handbook.
- Checks that write nothing, run at close: report-schema.mjs --check (M3), rule-lists.mjs page --check, spec-split-check.mjs --check.
12c. Tests run green at the first edit (E1) and again at close:
- Phone: expoSdkPins.test.ts, appShell.test.ts, routerHygiene.lint.test.ts, spec99.mandates.lint.test.ts, surfaceRenderer.smoke.test.tsx, reportPage.behaviour.test.tsx, accountScreens.golden.test.ts, nitroJsiHook.test.ts, appIcon.test.ts.
- Root: surface-conformance.logic.test.ts, nav-by-route.logic.test.ts, parcel-tool-fence.infra.test.ts, hooks-composition.infra.test.ts, system-map.infra.test.ts, spec-split.infra.test.ts, src/tests/backlog/backlog-lane.logic.test.ts, src/tests/backlog/rule-lists-table.logic.test.ts, the two new tests.
- Then the phone typecheck (npm --prefix mobile run typecheck) and the root typecheck. The root tsc includes tests/e2e/*.ts (tsconfig.json:26-27).

13. SIZE BY GROUP (B5; A1 corrected figures; no split, RR-1238)
| group | expected | high |
|---|---|---|
| a source: tool 18,000/25,000; spec and config 11,500/15,000; harness 4,000/7,000; metro and stand-ins 8,000/13,000; package.json 800/1,000 | 42,300 | 61,000 |
| b tests: card test 8,000/12,000; tool test 11,000/16,000; re-pins 0/1,000 | 19,000 | 29,000 |
| c spec notes (standard, Spec 98) | 5,000 | 8,000 |
| d prereg and panel record | 8,100 | 8,100 |
| e red evidence | 15,000 | 40,000 |
| Total | about 90,000 | about 146,000 |
- Registered: expected 153,000, stop 185,000 (RR-1238; RR-1270 item 1). High is 39,000 under the stop.
- Not counted:
- mobile/package-lock.json (exempt);
- the lane folder with its tables (exempt);
- this card's own file, which the close check leaves out (check-lane-close.mjs:177 isOwnTaskFile, :190).
- Past the stop: a grounder rules (E2). There is no split.

14. READERS (B1; A2-READERS.txt reconciled, every reader traced by reading at 8642414b3)
On the Files line, changed: mobile/package.json, mobile/package-lock.json, mobile/metro.config.js, docs/specs/03-mobile/98_mobile_testing_protocol.md, docs/specs/02-web-admin/mcadopt-standard.md and the new paths.

mobile/__tests__/expoSdkPins.test.ts: not changed, pinProblems at :53-70 passes with react-dom exactly 19.3.0 and react-native-web ~0.21.4, the Expo table values at bundledNativeModules.json :104 and :106
mobile/__tests__/nitroJsiHook.test.ts: not changed, it pins the react-native-nitro-modules spec at :27-39, which the two added dev dependencies leave untouched
mobile/__tests__/appIcon.test.ts: not changed, it pins expo-splash-screen and expo-system-ui in package.json and the lockfile at :62-69, and neither entry moves
src/tests/hooks-composition.infra.test.ts: not changed, it pins the mobile scripts block and Spec 98 section 5 at :624-631; no script is added and the new note sits in section 4
src/tests/backlog/rule-lists-table.logic.test.ts: not changed, it pins the exempt list count and the mobile npm ci proof at :148-152 and :211-218; the exempt list is not edited
mobile/scripts/safe-start.mjs: not changed, it only checks that mobile/package.json exists at :52-55, which stays true after the dev dependencies are added
.github/workflows/mobile-ci.yml: not changed, its npm ci --legacy-peer-deps steps read the regenerated lockfile, which the same flag produced, so the install stays consistent
src/tests/web-library-css.logic.test.ts: not changed, it reads the root package.json only at :118-122, and the root package.json is not edited by this card
docs/specs/03-mobile/90_mobile_engineering_protocol.md: not changed, it names packages in prose at :43, :106 and suggests metro exclusions at :110; Expo Web is a described target at :15
docs/specs/03-mobile/93_mobile_auth.md: not changed, line 442 is prose about the phone auth packages and holds no list the two dev dependencies must join
docs/specs/02-web-admin/126_maxbld_surface_standard.md: not changed, lines 43 and 286 are prose naming phone packages; the mock rule at item 8 is applied, not edited
docs/reports/generated/127-surface-registry.md: not changed, a generated registry whose line 2980 names a phone package in prose; its generator reads no devDependency
mobile/__tests__/accountScreens.golden.test.ts: not changed, lines 132-133 are a comment that nativewind inlineRem is 14 because metro passes none; the web resolver adds no nativewind option
mobile/app.json: not changed, web.bundler is already metro at :34-35, so the web build the trial uses needs no app config edit
.claude/review-templates/packs/mobile-core.md: not changed, a stale snapshot of Spec 90 and Spec 98 (lines 2, 108, 123) that no test or generator reads
src/tests/backlog/backlog-lane.logic.test.ts: not changed, line 721 expects the brief to name the mobile-98 list path, and the Spec 98 path does not move
scripts/analysis/rule-lists.json: not changed, line 53 attaches Spec 98 whole as a list and no row or exempt entry moves; every Files path matches a row as section 2 shows
mobile/__tests__/reportPage.behaviour.test.tsx: not changed, line 3 cites 98:79 and the note goes after line 111; it mounts the host with test pages the route reuses read-only
mobile/__tests__/parcelSearchScreen.behaviour.test.tsx: not changed, line 3 cites 98:79 in a comment, and the new note is placed after line 111 so line 79 does not move
mobile/__tests__/surfaceRenderer.smoke.test.tsx: not changed, line 2 cites 98:79 and the Image walk at :214-217 passes because no new tsx file imports Image from react-native
mobile/__tests__/lotMapPage.behaviour.test.tsx: not changed, line 2 cites 98:79 in a comment, and the new note is placed after line 111 so line 79 does not move
mobile/__tests__/signIn.behaviour.test.tsx: not changed, line 1 is a SPEC LINK comment to Spec 98, and the sign-in route in the same group is not edited
mobile/__tests__/buildAnimation.behaviour.test.tsx: not changed, line 1 is a SPEC LINK comment to Spec 98; it mounts the host at :37 with its own props
docs/specs/00-architecture/00_system_map.md: not changed, rows 113 and 129 come from title, status and backticked paths, and neither note adds a backticked src or scripts path
scripts/generate-system-map.mjs: not changed, it scans only backticked src and scripts paths at :75-102, and both notes are written without backticks
src/tests/system-map.infra.test.ts: not changed, its drift lock at :21-30 stays green because the generated map does not move with plain-text notes
docs/specs/00-architecture/137_mcqueue.md: not changed, trap 15 at line 241 names the standard path, which does not move; the note adds one line after A1 only
docs/reports/panels/MF-146.json: not changed, task-558's closed panel record names the standard path in its item text at :3, :15 and :26
backlog/tasks/: not changed, no work commit writes a card file; the McAdopt cards are read at test time by the card test; only the card tool writes this card's own notes, which the close check leaves out
mobile/app/_layout.tsx: not changed, its providers at :493-535 are what the trial loads on the web; any stand-in is resolved by metro on the web platform only
mobile/src/lib/auth/decideAuthGateRoute.ts: not changed, with no user it returns wait inside the auth group at :74-95, which keeps the signed-out harness on its page
mobile/app/(app)/_layout.tsx: not changed, the harness sits in the auth group, outside the gate mounted at :303 and outside its reanimated import at :26
mobile/app/(app)/flight-board.tsx: not changed, its __DEV__ guard at :124 is the precedent the harness guard follows, read only
mobile/__tests__/appShell.test.ts: not changed, it walks files directly under the app group only at :29-31 and :56-59; the harness is in the auth group
mobile/__tests__/routerHygiene.lint.test.ts: not changed, it walks all of mobile/app at :27-38 and :179-184 and bans whole-store reads, which the harness does not use
mobile/__tests__/spec99.mandates.lint.test.ts: not changed, it reads fixed files for __DEV__ guards (:106) and sign-in at :454; the walk helper at :52-70 finds no mandate the harness breaks
mobile/__tests__/storeReset.coverage.test.ts: not changed, it walks stores at :43-75, and the harness and stand-ins add no store
mobile/__tests__/phoneGate.coverage.test.ts: not changed, it reads the fixed sign-in and sign-up files at :23-24, which this card does not edit
mobile/__tests__/accountDeletion.coverage.test.ts: not changed, it reads fixed route files at :20, and none of them is edited or added by this card
mobile/__tests__/daylightApp.test.ts: not changed, it reads the fixed auth files at :93-113, not every file in the group, so the harness file is not read
src/tests/surfaces/nav-by-route.logic.test.ts: not changed, it walks the auth group (:46-50); the harness has no navigating handler and reads no location for a write
src/tests/surfaces/surface-conformance.logic.test.ts: not changed, C-2 at :158-185 passes with literal specifiers and no library import; MOBILE_HOSTS at :874 holds because the host is not edited
src/tests/surfaces/parcel-tool-fence.infra.test.ts: not changed, files named parcel-tool must stay under the app group (:19-20, :63), and the harness path has no such segment
mobile/src/components/surfaces/ReportPageHost.tsx: not changed, its view prop at :137-138 is reused by the harness, required inside the dev branch only
mobile/src/components/surfaces/ReportBinding.tsx: not changed, its testIDs such as report-section-tile at :203 are the app side of the pairing key, read only
mobile/src/lib/schemas.ts: not changed, ReportPageViewSchema at :448 already parses the test pages the harness receives, so no schema is added
mobile/src/components/surfaces/SurfaceRenderer.tsx: not changed, its maps import at :20 is resolved to the web stand-in on the web platform only
mobile/src/components/surfaces/BuildAnimation.tsx: not changed, it imports svg and expo-image, which ship web builds, so the trial loads it unchanged
mobile/app/(app)/parcel-tool/[parcelId].tsx: not changed, it stays the only production mount of the host (:24, :80); the harness is a second, dev-only mount
src/tests/fixtures/surfaces/: not changed, these goldens are listed as readers only because the exempt-list test (src/tests/backlog/rule-lists-table.logic.test.ts :265 and :566) names them beside the phone lockfile; no generator runs on this card and none is rewritten
src/tests/fixtures/report-page/: not changed, the page fixtures are listed for the same exempt-list test and are only read from disk by the measure spec; none is written or added
mobile/__tests__/fixtures/: not changed, the phone goldens and situation files are listed for the same exempt-list test beside the phone lockfile; the picture emitter does not run on this card
mobile/__mocks__/react-native-maps.js: not changed, the jest map of the maps package stays as is; the metro web stand-in is a separate file in mobile/src/mocks/web
mobile/src/mocks/reanimated-shim.js: not changed, the existing extraNodeModules redirect at metro.config.js:13-16 is kept and the web resolver does not touch it
mobile/__tests__/reportScreen.mount.behaviour.test.tsx: not changed, it mounts the parcelId route with mocks at :51, and that route is not edited
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx: not changed, it mounts the parcelId route at :32, and neither the route nor its gate is edited
mobile/__tests__/reportChecked.behaviour.test.tsx: not changed, it mounts the parcelId route at :47 for the checked screen, which this card leaves alone
mobile/__tests__/semiQuestionPage.behaviour.test.tsx: not changed, it stubs ReportPageHost at :49-56 for the semi-question route, which is not edited
mobile/__tests__/reportScreens.golden.test.ts: not changed, it compares the binding output with goldens at :17 and :210, and no binding or golden moves
mobile/__tests__/lotMapScreens.golden.test.ts: not changed, it pins the report route path at :168-176, which stays mobile/app/(app)/parcel-tool/[parcelId].tsx
mobile/__tests__/parcelCostFormat.test.ts: not changed, line 82 is a comment that names the report, and no formatter it tests is touched
src/tests/surfaces/report-page.logic.test.ts: not changed, it maps goldens at :2370 and reads backlog/tasks at :167-169 for its own tag; no golden or tag moves
src/tests/surfaces/report-gallery.logic.test.ts: not changed, it reads ReportPageHost.tsx text at :173, and the host file is not edited
src/tests/surfaces/report-failure.logic.test.ts: not changed, it imports reportScreenState from the binding at :26-29, which this card does not edit
src/tests/surfaces/report-favourite.logic.test.ts: not changed, it reads the parcelId route at :90, which this card does not edit
src/tests/surfaces/contract-binding.logic.test.ts: not changed, it parses the register and imports report-schema at :17-27; no register row or schema moves
src/tests/maxbld-web-pages.logic.test.ts: not changed, it reads the web pages and the phone report route, none of which this card edits or adds to
src/tests/search-routing.logic.test.ts: not changed, it reads the parcelId route at :72, which stays as it is
src/tests/report-fields.infra.test.ts: not changed, it checks report fields at :73 against the generator, and no field or generator moves
src/tests/non-null-assertion-comment.logic.test.ts: not changed, its file list at :34 names fixed files, and the new files use no non-null assertion
playwright.config.ts: not changed, its testMatch *.spec.ts at :17-18 does not match report-compare.measure.ts, so the root run never starts the measure or its Metro server
package.json: not changed, mctest:web at :55 runs the root config only, and the root react-dom at :120 belongs to the web app, not to mobile
scripts/mctest/nightly.mjs: not changed, line 59 runs the root e2e config, whose testMatch excludes the measure file, so the nightly is unaffected
tsconfig.json: not changed, it includes tests/e2e/*.ts at :26-27 with allowJs at :5, so the spec and config type-check and may import the .mjs tool
knip.json: not changed, line 10 lists src/tests only, so the e2e files and the tool are outside its entry scan and need no entry
eslint.config.mjs: not changed, the scripts block at :92-125 applies to the tool, which uses exitCode and no new Date or parseInt to pass it
src/tests/mctest/catalogue.infra.test.ts: not changed, it checks that each active catalogue row's runner file exists; no row is added for the lane-only measure
scripts/mctest/lib.cjs: not changed, the catalogue reader at :30 and :96-99 is used by the root config only; the measure config does not load it
tests/e2e/scenarios.json: not changed, no test requires every spec in tests/e2e to have a scenario row, and the measure is not a McTest scenario
.husky/pre-push-checks.sh: not changed, lines 12-13 run the phone typecheck and phone tests, which cover the harness; no e2e step is added
.husky/pre-commit-checks.sh: not changed, it runs the related unit run and the system-map test at :40; the two new tests join the related run by import
docs/specs/02-web-admin/34_web_admin_testing_protocol.md: not changed, lines 57-97 describe the root e2e harness, which this card neither moves nor replaces
scripts/analysis/mcbylaws/cite-arms.mjs: not changed, it reads the newest prereg-MF-147-k.json in the parent tree (:7-11), which C0 commits before any surface test path
scripts/analysis/mcbylaws/panel.mjs: not changed, it reads docs/reports/panels/MF-147.json in the commit's own tree (:11-13, :22), committed at C0
scripts/analysis/mcbylaws/cite-parse.mjs: not changed, statusOf at :77-89 reads FE-05, FE-15, FE-34, FE-36 and FE-54 RULED at this head, the prereg rules
scripts/analysis/mcbylaws/hold.mjs: not changed, the hold arm at :34 judges protected paths; the panel record path it names is written once at C0
mcbylaws/protected-paths.json: not changed, its frontend list at :20-31 holds src/tests/surfaces, which makes the two tests surface paths with prereg and trailer
scripts/analysis/backlog-lane.mjs: not changed, line 141 collects the McFrontend-Task id of the lane; MF-147 is the one id
scripts/analysis/backlog-fold.mjs: not changed, it collects one McFrontend-Task id per lane at :208-212 and leaves docs/reports/lanes out of the after set at :195
scripts/analysis/mcbylaws-loop/loop-oracle.mjs: not changed, it classes docs/reports/loop-records as generated at :45-53, so no evidence goes there
scripts/analysis/mcbylaws-loop/loop-record.mjs: not changed, RECORD_RE at :10 matches only loop-records round files; the evidence lives in the lane folder
scripts/analysis/mcbylaws-loop/loop-gate-run.mjs: not changed, its walk of loop-records at :575-592 never sees the lane folder where the tables are written
scripts/analysis/mcbylaws-loop/loop-gate-context.mjs: not changed, listRecords at :783 reads loop-records only, and nothing is written there
src/tests/spec-notes-1b.logic.test.ts: not changed, it checks dated notes in Specs 100, 126 and 135 only, and neither edited spec is among them
src/tests/handbook-rule-map.logic.test.ts: not changed, it works on handbooks and role banners; the standard's banner at line 5 is not touched by the note
src/tests/surfaces/handbook-rule-map.logic.test.ts: not changed, it maps handbook rules and banners; neither the standard's banner nor Spec 136 moves

15. SEAT QUESTIONS (standard section 3, pasted unchanged)
Integration. You are given the full mock (path and sha256), its signed field table, the whole McAdopt plan with every later card, and this card. Answer as finding lines. Backward: which existing files and tests read what this card moves, adds or deletes, and is each on the Files line or named not changed with a reason? Forward: do this card's parts fit the finished report as the mock and the later cards draw it, so that no later card must rework them? Name any part shaped only for this card.
Reality check. Your instruments are the report schema generator (scripts/analysis/report-schema.mjs and its outputs, the page table and its declaration) and real stored data, read only; not the parcel audit scripts. Answer as finding lines. First: for every mock field this card shows, is there a schema field, and does real stored data fill it for every option, lot type and state? Where it does not, what does the page show, and does it match the mock's state? If the card shows no field, say so. Second: do the values look plausible on screen?
- Inputs for this card:
- the mock path and sha256 in section 0;
- the whole McAdopt plan, which is the 26 cards labelled McAdopt;
- the signed field table, which does not exist yet: task-561 makes it. The seat gets the latest mock field table, /Users/brettpreston_macmini/Buildo-scratch/lanes-20261221/mock-phone-report-v32/FIELD-TABLE-v32.md, marked unsigned.
- This card shows no field.

16. WHAT THIS CARD LEAVES TO LATER CARDS (exact)
- task-560 (ADOPT.GEN-1): gate RS-15 reads a committed evidence table by a path given to the gate as an argument, and checks its header (page-table sha, mock sha, tolerances). No fixed folder is created here. If GEN-1 wants one fixed folder, that route is an exempt-list change on its own card.
- Each later card's M2: it runs node scripts/analysis/report-compare.mjs run --set subset --states <its states> --options <its options> with the mock pinned at its plan, and commits the tables in its own lane folder.
- The full set (section 3c) runs at acceptance on the switch-on cards.
- Owed test pages, named for the first card whose subset reaches them:
- empty and long: rev 7 places new pages in the exempt report-page props path; the page set is pinned by the capture tool;
- storeys 1 and 3, corner and lane yes: no app test page today.
Until then, the table header reads "not paired: no app test page".
- The operator's phone look for the real font scale and the device-only list (3h). Text 130 is marked "device check owed" if the trial records it so.
- A production export check of the harness, and removal of the route name from the production route table, if the operator wants it.

17. M1 TO M7 FOR THIS CARD
- M1: met by the trap 15 line and by sections 3 to 19, which apply the standard whole: section 1, the mock as the standard (section 0 pins it; section 8 keeps it out of the diff); section 2, rules 1, 4 and 11 (sections 3, 18, 13); section 3, the seat questions (section 15); section 4, the checklist (section 19); section 5, M1 to M7 (this section). A1 is read with the note of section 4.
- M2: not applicable. This card changes nothing the report draws. It builds the tool and the baseline tables that later cards answer M2 with.
- M3: report-schema.mjs --check runs green at the first step (6a) and at close. Strict RS-13 is not applicable, because ADOPT.GEN-1 lands after this card.
- M4: not applicable. The harness shows no new field and binds nothing. It draws the existing host from captured test pages.
- M5: the close record reports lines added and removed in mobile/src (the new stand-ins in mobile/src/mocks/web), src/lib (none) and src/components (none). New: the harness route, the tool, the spec and config, the two tests. Reused: ReportPageHost's view prop, the captured test pages and the content file. Deleted: none. Rev 7 section 4 records that the hand-written match and responsive tests planned for seven cards are never written.
- M6: the integration and reality-check seat answers are on record as finding lines, each ruled by the grounder (C3, C4).
- M7: the diff holds evidence tables of keys and measures only. The tool reads the mock from its scratch path by sha. No page file, mock-only text, mock screenshot or trial data is committed (section 8, including the zero-hit grep).

18. NOT BUILT
- Any change to what the report draws.
- The standard element set and RS-15 (task-560); the engine (task-562); a tooling card (RR-1281 left it unmade).
- A root e2e config edit or an exempt-list edit; the freeze condition of the scope ruling point 6 is kept, so nothing in .husky, .github, scripts/hooks, rule-lists.json, check-lane-close or the root e2e config changes.
- The new test pages (section 16).
- A copy of any mock or scratch file.
- Carried items (trap 14): task-558 plan section 15 asked that card 1's test read M1 to M7 and the Standard line alone, with the one-copy scan excluding records and cards. That is built in section 9. The task-558 output-review item that forward names are defined at registration is checked by assertion 3 of section 9.

19. CHECKLIST A TO F (mcadopt-standard.md section 4; RR-1242)
A1 to A5 carry the pre-plan results. Every other row is filled when its step runs, in NEXT.md ticks (E1) and the close record, never in this plan after review (C6). F1 checks at close that no row is blank.
| item | met by | Result |
|---|---|---|
| A1 size at registration, file by file | section 13 | PART 1: sized at registration before any plan, expected 153,000, stop 185,000 (R 84k, D 0, G 0, F 44k); commit 21d7ff731; RR-1238, RR-1270 item 1. PART 2: file by file from git precedents (A1-SIZE.txt): source 42,300 expected / 61,000 high; tests 19,000 / 29,000; spec notes 5,000 / 8,000; prereg and panel 8,100; the card file's own growth struck (the close check leaves it out, isOwnTaskFile); red evidence 15,000 to 40,000; expected about 90,000, high about 146,000, UNDER THE STOP; evidence tables and the mobile lockfile exempt |
| A2 files and readers first | section 14 | DONE 2026-12-22: A2-READERS.txt (7 sections, path:line); expoSdkPins pins, appShell, routerHygiene, nav-by-route, surface-conformance, the root e2e testMatch, system map and the Spec 98:79 cites, all answered in section 14 |
| A3 ids claimed and free | section 0 | DONE 2026-12-22: MF-147 and round-288 held for this card in the ledger; no queue row uses MF-147 at board head bddcb8257 beyond the next-free line; no migration; FE ids none |
| A4 operator choices settled | sections 5 to 8, NOTES | DONE 2026-12-22: a separate scope grounder ruled 9 points (A4-SCOPE-RULING.txt), no choice truly the operator's; evidence in the lane folder, harness one dev-only file under the sign-in group, browser test named .measure.ts, tool written fresh reading the mock by path and sha, two dev packages at the Expo versions, not infra under the freeze, notes that move no cited line, switches as rev 7 section 3, trial bound three fixes and about 21,000 bytes |
| A5 7.6 texts outside a plan window | section 4 | DONE 2026-12-22: engaged one way; this card edits the standard file, not Spec 137 section 7.6; no trap text changes or waits; task-562 also notes the standard, so whichever folds second re-reads it at plan |
| B1 not-changed readers traced | section 14 | |
| B2 generators | sections 6b, 12b | |
| B3 Files line | section 2 | |
| B4 id row, test, red evidence in one commit | not applicable, no register or id row is added | not applicable |
| B5 size by group and stop | section 13 | |
| B6 database steps | not applicable, section 21 | not applicable |
| B7 traps and failure paths | the tail | |
| B8 no queue or card-file cite | whole plan | |
| B9 prereg ids RULED | section 20 | FE-05 135:27, FE-15 :37, FE-34 :56, FE-36 :58, FE-54 :76, each read RULED with no OWED marker at 8642414b3 |
| B10 migration step reports | not applicable, no migration | not applicable |
| C1 lens prompt measured, bound set once | orchestrator | |
| C2 plan-readers, then the dry run | orchestrator | |
| C3 seats as asked | section 15 | |
| C4 grounder rules every finding | orchestrator | |
| C5 one fold, length stated | planner | |
| C6 post step re-run after any edit | orchestrator | |
| D1 queue row MF-147 before final re-issue | orchestrator | |
| D2 card notes before fold check (the corrections in the orchestrator notes) | orchestrator | |
| D3 fold check, save, plan-prep commit | orchestrator | |
| D4 name scan of the brief | orchestrator | |
| D5 launch dry run, launch, one Agent call | orchestrator | |
| E1 checklist in NEXT.md; first checks and wide run | lane, section 6a | |
| E2 off-list write, size or trial stop to a grounder | lane, sections 6g, 13 | |
| E3 station before output review; reviewer file first | lane | |
| E4 reviewer brief and Fixed lines from git | orchestrator | |
| E5 close, fold, queue row BUILT, station, push check, push line | orchestrator | |
| E6 no board write until he pushes | orchestrator | |
| F1 counts from files; result lines; unverified marked | whole plan, section 22 | |

20. PREREG RULE IDS AND THEIR STATUS (B9; docs/specs/02-web-admin/135_mcfrontend_decisions_register.md at 8642414b3)
- FE-05 (:27): "RULED 2026-11-09, lock landed 710c67940 (MF-16)". This is the single source rule: the tool measures and derives no shown value.
- FE-15 (:37): "RULED 2026-11-09, lock landed c44d5219c (MF-23)". This is the proof canary rule: each test is red on a planted defect.
- FE-34 (:56): "RULED 2026-11-11, lock landed def519325 (MF-57 ...)". This is the page tree's one contract: the harness feeds test pages that contract parses.
- FE-36 (:58): "RULED 2026-11-11, lock landed (MF-75)". Navigation is a route: the harness has no navigating control.
- FE-54 (:76): "RULED 2026-11-23 (RR-0413), lock lands with the MF-98 work commit". A visible state for every failure: the tool's refusals and the host's existing null-view state.
- Each status cell begins RULED and holds no "OWED:" or "OWED ->", so statusOf reads RULED (cite-parse.mjs:77-89).
- Named in words only, because their rows are OWED:
- the rule that scratch mocks are design inputs only, never copied (its row's lock is owed);
- the rule that locks are proven red;
- the accessibility category rule.

21. FAILURE PATHS, DATABASE, IDS
Failure-path block:
null: applies, section 5: with no window value set the harness renders the host with view null, which draws its existing loading state; the tool refuses a null mock read (section 7a).
link expired: not applicable, the tool reads a local file by path and sha, and the harness loads no signed link and no cached link that could lapse later.
request fails: applies, sections 7a and 7d: if the Metro web server does not start, the e2e run fails with the webServer error and the tool exits non-zero; no table is written.
row absent: applies, section 7b: a mock element with no app pair is written as an unpaired row with its reason, and a layout with no app test page is a not-paired header line.
user not entitled: not applicable, the harness is dev-only and a production bundle redirects to sign-in; no entitlement or account path is touched.
Reduce Motion: applies, section 3a state rm: the measure emulates the reduced-motion media setting for the rm layouts; the mock reads the same setting.
read error: applies, sections 7a and 10: an unreadable mock, a sha mismatch or an unreadable test page refuses with a non-zero exit, proven by c5-measure-refusal.txt.

Database: adds no table, the card adds a dev-only route, a local measuring tool, tests and two spec notes; nothing reads or writes the database

Ids claimed: MF-147

Known traps block:
1: not applicable, no count pin is moved by any commit of this card; the two new tests pin their own planted cases only, and no existing pin counts files in these folders.
2: applies, sections 6b and 12b. The lockfile is regenerated by npm in mobile and is on the Files line; the system map does not move; an off-list write is restored and named.
3: applies, section 11. Messages name rows in words and carry no M-n, LC-n, R-XX, INV-n, BOOT-1, FE-n or RS-n token.
4: applies, heading and section 22. Every cite was re-read at 8642414b3. task-562 also notes the standard file, and section 4 re-reads it if 562 folds first.
5: not applicable, no page-table key is added or removed; the harness reads captured test pages and the page table only for its sha.
6: not applicable, no new file is under a chk3 component glob; the stand-ins sit in mobile/src/mocks/web and the route in mobile/app.
7: applies, sections 12c and 14. Every test reading a changed path was found by grep and is named not changed, with the reason it stays green.
8: applies, sections 5 and 7: __DEV__ is fixed by Metro at bundle time; window.__REPORT_COMPARE__ is set by the spec before load; the switches are read from query parameters at load.
9: not applicable, no golden is captured or carried over; the evidence tables are written by the tool in one run and the test pages are read only.
10: applies, section 2. The Files line is written once, in the Description, by the card tool.
11: applies, section 8. Each evidence table is written once, last, by writeOnce; a second write in the lane takes the next suffix.
12: not applicable, no product UI changes; the dev-only harness draws the existing host at the switch widths 390, 360 and 430 only.
13: not applicable, the harness adds no copy; with no view it shows the host's existing loading state, and no placeholder text is written.
14: applies, section 18. The task-558 carried items (the card test's reading and the forward-name check) are built in section 9.
15: applies, section 17 M1 and sections 3 to 19: the mock as the standard, both seat questions with instruments (section 15), checklist A to F with result lines (section 19), M1 to M7 answered.

22. WHAT I COULD NOT VERIFY
- Whether the root layout's providers load under react-native-web. posthog-react-native and the async-storage package ship no .web files. This is the trial.
- Whether nativewind sizes text in rem on web, and so which text-scale method works (trial point 2).
- That the browsers launch: chromium_headless_shell-1217 is present for core 1.59.1, but no launch was run.
- The Expo CLI flags for the web server, and the mock's storeys, lot and lane query parameter names (read by the lane at C5).
- The mock's option ids in data-opt and their map to app sections (built by the lane from the live page).
- That a production bundle drops the harness body (rests on Metro's __DEV__ replacement).
- Whether npm writes ~0.21.4 directly (section 6b corrects by hand, then re-syncs).
- Whether the lane worktree links mobile/node_modules (6a item 2 handles both cases).
- plan-readers output: not run, because the card has no Files line yet. The reader section reconciles A2-READERS.txt by reading.

## Implementation Notes
(none)

## References
- (none)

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
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows — "yes to both A. Status flip." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2108)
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
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows (names RR-0413) — "yes to both A. Status flip." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2108)

## Prior reviews and lane reports
### task-559 (this task)
- docs/reports/reviews/task-559/READERS-PLAN.md

## Dependencies
- (none)
