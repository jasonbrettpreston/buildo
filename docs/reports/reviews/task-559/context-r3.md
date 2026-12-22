# Review context for task-559 (no plan id) written 2026-12-22 by backlog-brief.mjs (round 3)

## Task
task-559 McAdopt card: the comparison tool that measures the app's report against the approved phone report mock on its seven switches, with the McAdopt card test (ADOPT.COMPARE; RR-1266, RR-1267, RR-1281)
status: RUNNING · milestone: m-3 · assignee: @lane-mcadoptcompare · labels: LANE-PHONE, McApp, McAdopt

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

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-147-1.json, docs/reports/panels/MF-147.json, docs/specs/02-web-admin/mcadopt-standard.md, docs/specs/03-mobile/98_mobile_testing_protocol.md, mobile/package.json, mobile/package-lock.json, mobile/metro.config.js, mobile/app/(auth)/report-compare.tsx, mobile/src/mocks/web/, scripts/analysis/report-compare.mjs, tests/e2e/report-compare.measure.ts, tests/e2e/report-compare.config.ts, src/tests/surfaces/report-compare.logic.test.ts, src/tests/surfaces/mcadopt-cards.logic.test.ts, src/tests/property/report-compare.property.test.ts, docs/reports/red-evidence/MF-147/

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
PLAN-559-v2 · task-559 · ADOPT.COMPARE (McAdopt card 1) · McFrontend id MF-147 · lane mcadoptcompare · board wf2/board at 66f8fc550. The cites were read at 8642414b3. Only card files changed between 8642414b3 and 66f8fc550 (git diff --name-only shows backlog/ paths only). This is the one fold of v1: every confirmed finding and the standing rulings R1 to R8 of docs/reports/reviews/task-559/GROUNDER-PLAN.md are folded.

Known traps: Spec 137 §7.6 sha256:a3e9643dc17f

0. HEAD, PATH, IDS, MOCK
- Board head 66f8fc550. Type build, milestone m-3, labels LANE-PHONE, McApp, McAdopt. This is the full plan stage, not light: scripts/analysis/** and tests/** are not on light.allow (rule-lists.json:266-271).
- Ids:
- MF-147, and round-288 as the prereg round, are held in the ledger (A3).
- No FE id and no migration.
- The approved phone report mock is v32, accepted by RR-1286.
- Path: ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v32.html
- sha256: c7bb82118f733c422bef7a1921844aa7f0c7780427289090407175c07d8b51b2 (re-hashed at v1: matches).
- The tool takes --mock and --sha, and tables are regenerated, never edited.
- Ruled in advance (grounder; agents-s7-s11#3, ms-1#3): C6 may run on an accepted v33 only if NEXT.md first holds a dated line naming its path and sha256. Each table header's mockSha is then the v33 sha, so the pin and the header agree.
- The orchestrator writes the queue row before the fold check (D1).

1. RULES QUOTED (each under its ## RR-NNNN ( heading in ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md, copied with rule-lists.mjs quote)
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
How these are read:
- RR-1270's "1-4 yes" answers the orchestrator's list A. Its item 1 is quoted from the section's heading line, which the quote tool includes (rule-lists.mjs:140-146).
- RR-1281's reading puts the card test on card 1 as an acceptance test, not a tool card.
- RR-1292 lets open choices go by grounded recommendation.
- The two dev dependencies, react-dom and react-native-web, are ruled by the plan grounder under RR-1292 (surface-136#2). The undo is a revert of the C2 install.

2. THE FILES LINE (written once, in the Description, by the card tool)
Each entry matches a row of scripts/analysis/rule-lists.json:
- prereg-MF-147-1.json and panels/MF-147.json: panel-records (:210). The lane-tools not-list excludes prereg-MF-** (:172).
- mcadopt-standard.md: specs-docs (:240) and specs-web-admin (:252).
- Spec 98: specs-docs (:240) and specs-mobile (:246).
- mobile/package.json, metro.config.js, the route and mobile/src/mocks/web/: mobile (:160).
- mobile/package-lock.json: exempt (:264).
- report-compare.mjs: lane-tools (:172).
- The two tests/e2e files: tests (:258).
- The two src/tests/surfaces files: surfaces (:154, the frontend list at protected-paths.json:23) and tests (:258).
- src/tests/property/report-compare.property.test.ts: tests (:258, glob src/tests/**). It sits in the existing folder beside house-details.property.test.ts. It is not a frontend path.
- docs/reports/red-evidence/MF-147/: loop-and-red-evidence-records (:222). It is not exempt, so it is counted.
Not on the line:
- the root e2e config and the root package.json, which are not changed;
- every card file;
- the lane folder docs/reports/lanes/<launch date>/mcadoptcompare/, which holds the tables, TRIAL.md and NEXT.md. check-task-files always allows it, and it is exempt (:264).
The folder entries follow the task-556 form.

3. WHAT THE COMPARISON IS (RR-1266; RR-1267 item 1)
3a. The seven switches.
The values:
1. Text: 100, 130, 160, 200.
2. Storeys: 1, 2, 3.
3. Lot: interior, corner.
4. Lane: no, yes.
5. Width: 390, 360.
6. Height, by the mock's ph letters: s = 844 (780 at width 360), t = 740, m = 667. l = 932, which forces width 430. So 430 by 932 is one setting named large; it is not a width value.
7. State, each paired from the mock's state code:
 - normal (stt 0): the drawn page;
 - slow: checking or holding;
 - err and off: two separate values, both drawn from the app's error state;
 - nf: miss;
 - part: the not-evaluated page;
 - empty: no neighbours, no ad, no pictures;
 - long: a long address and large figures;
 - rm: reduced motion.
The drivers (R1, read in report-phone-v32.html). The file holds two pages. The host page reads w and ph (:3174). hOf gives the height and wOf the width (:3177). The host builds an iframe of wOf by hOf, whose src is the page plus the report key and every switch that differs from its default (:3210-3215). The report page reads st, lot and lane (:6116), tsz (:6135, by pick; tsx at :6147 is a test key) and stt (:6177). rm=1 and the browser's reduced-motion setting also set reduced motion (:6174). The settings panel (near :6453, units key :6200) drives none of the seven switches.
| switch | driver | values (default first) |
|---|---|---|
| text | query tsz | 100, 130, 160, 200 |
| storeys | query st | 2, 1, 3 |
| lot | query lot | i (interior), c (corner) |
| lane | query lane | 0 (no), 1 (yes) |
| state | query stt; rm also by the emulated media setting | 0, slow, off, err, part, nf, empty, long, rm |
| width | browser viewport width | 390, 360 |
| height | browser viewport height, from ph | s, t, m, l (l sets 430 by 932) |
How the tool loads it:
- It loads the report page directly, as the report key plus the non-default switches, at a viewport of wOf by hOf. No iframe is measured.
- If the lane finds at C5 that the direct load differs from the host frame, it falls back to the host URL with w and ph, and records which route it used in the header.
- The switch map is data in the tool: name, allowed values, default, driver. A value not in the map is refused (error-paths#6).
- At C5 the run records one observed effect per switch.
3b. Subset, per card: text 100 and 130; widths 390 and 360, each at height s, plus height m; storeys 2; interior; no lane; normal plus the card's own states.
3c. Full set, at acceptance: every pair of switch values meets at least once, about 40 to 60 layouts per option. It is generated by a pairwise cover.
3d. Tolerances, proposed; the trial fixes the final figures, and any change is a dated header line:
- edges within 2 px;
- text run widths within 4%;
- zero cut text (a cut counts above 1.5 px);
- zero overlap;
- hit areas at least 48 px.
3e. Measures, the method only, written fresh:
- CUT: text past a clipping ancestor that is not a scroller, or text cut by an ellipsis or a clamp.
- OVERLAP: two visible controls overlapping, neither inside the other.
- HIT: four-way tap reach from the centre (elementFromPoint).
- The box edges of each paired element.
3f. Pairing (R4; reality-check#2, #3). This card adds no testIDs, because it changes nothing the report draws.
- The tool holds an element map as data: mock data-el name and option, mapped to an app testID that exists today. These are at section and role level, about 99 testID sites in ReportBinding.tsx, for example :203.
- Pairing runs in three tiers, and each header counts all three:
1. by the map;
2. by text inside a paired container: in memory only, one to one, and duplicate or ambiguous text stays unpaired with a reason;
3. unpaired.
- Keyed pairing is not assumed to be primary. The by-key share is measured per option in the trial (6d point 3).
- The 319 elements, 266 keyed and 53 bypassed (REPORT-v32 section F) are counts for the mock's default view only. Each option and state records its own counts.
- Tables store the app testID, never mock text.
3g. Output: one table per option per switch set (section 8).
3h. What the comparison cannot prove, so it stays for the device look: the real font scale (react-native-web fixes it at 1), lineHeight on iOS and Android, swipe, grabber and sheet physics, the native map, frame time, safe areas, photo load time, and haptics.

4. THE STANDARD NOTE (C1, the first work commit; AC #8; RR-0839)
- One new line directly after mcadopt-standard.md:33 (A1). Lines 1-33 do not move, and no test or script reads this file by line.
- No backtick and no src/ or scripts/ path, so the system map row does not move.
- The exact text:
Dated note 2026-12-22 (M-246, prior text kept; MF-147 · McFrontend queue · lane mcadoptcompare, task-559; RR-0839, an operator ruling governs over drifted spec text; RR-1270 item 1, operator, verbatim: "1-4 yes", answering the orchestrator's list A, whose item 1 reads, verbatim: "1 card size up to about 350,000 for about 9 new cards rather than 250,000 for 13"; RR-1238, operator, verbatim: "seperating a card after the plan - which meanss the plan we need to be redone on the card again for the portion makes no sense"): McAdopt cards are sized at registration by the adoption plan's method (expected 1.3 R + D + G + F, high 1.67 R + D + G + F, the stop the high figure rounded up), with a stop of at most about 350,000 bytes of review diff, and reviews of that size are divided into parts; the build figure of about 150,000 bytes above is prior text, kept, and is read with this note. The plan-length bound of about 70,000 characters is raised by the grounded route (--max-chars N with --ruling, Spec 137 section 7.1), not asked.
- If task-562 has already folded its own note on this file, the lane re-reads the file, places this note after A1 and any A1 note already there, and records the line it used.

5. THE HARNESS ROUTE (C2; AC #10)
- Path: mobile/app/(auth)/report-compare.tsx, one file, with no parcel-tool segment.
- Why the auth group:
- with no user, AuthGate waits inside the auth group (decideAuthGateRoute.ts:74-95);
- the app group is gated (mobile/app/(app)/_layout.tsx:303), and appShell.test.ts:29-31 and :56-59 force a redirect for every file directly under it;
- parcel-tool files must stay under the app group (parcel-tool-fence.infra.test.ts:19-20).
- The measure seeds no session (regression#8). A signed-in user cannot reach the route, because AuthGate navigates away (decideAuthGateRoute.ts:89).
- Guard (R6; regression#2):
- The route body and the host require sit only inside a positive if (__DEV__) block, with <Redirect href="/(auth)/sign-in" /> on the else path.
- This is the form of mobile/app/_layout.tsx:186-191 and flight-board.tsx:119-125, where Hermes and Metro constant-fold the guard.
- The route stays a redirect stub in the route table (R7 reading).
- Input (R3; mobile-90#1, reality-check#1, integration#6):
- The route reads one object from globalThis, never window or document (Spec 90 section 5, :58-61). It is declared with declare global var __REPORT_COMPARE__.
- The object carries the test page's fields under the host's own prop names: view, lifecycle, screen, checked, lineElapsedMs (taken from elapsed_ms), address, plus content and textScale. The props pages hold these fields: for example checking.mobile.json has screen, elapsed_ms and checked, and error.mobile.json has lifecycle.
- Callbacks are no-ops. When a page holds no lifecycle, the lifecycle is loading, as in reportPage.behaviour.test.tsx:52.
- content is mobile_parcel_detail.content.json (reportPage.behaviour.test.tsx:47).
- The shape passes through, so a later card adds its page and props with no route edit. If a later card must edit the route, it names the file on its own Files line.
- The route calls no hooks. The spec sets the object before load with page.addInitScript.
- With no object, the host draws its existing view-null loading state, and the measure refuses with the named message "no fixture was set" after checking the report-page testID (ux#1). No UI text is added.
- The harness never does any of these:
- navigate or write to a location (nav-by-route walks the auth group, :46-50);
- use a store hook (routerHygiene);
- import @rn-primitives or vendor/rnr, or use a non-literal specifier (C-2, :158-185);
- import Image from react-native (surfaceRenderer.smoke.test.tsx:214-217).
- The route block of report-compare.logic.test.ts reads the file as text with comments stripped and asserts five things. Each is red on a planted file:
1. The host require and every use of the globalThis object sit only inside the if (__DEV__) block, and the else path returns the Redirect.
2. There is no top-level import or require of ReportPageHost or of src/tests/fixtures.
3. There is no Image import from react-native.
4. There is no navigation call, and no window. or document. token.
5. No hook is called.
- Production export (R7):
- C2 runs one production web export with the lane flag on: in mobile/, REPORT_COMPARE_WEB=1 npx expo export --platform web --output-dir <lane scratch folder outside the repo>. The flags are read from the Expo help at C2.
- TRIAL.md records that the bundle holds no __REPORT_COMPARE__. That name is used only inside the dead branch, so the branch and its host require are gone.
- If the export cannot run, the line is UNVERIFIED, and a dated owed line goes in section 16.
- Layout (trap 12): no product UI changes.

6. THE TRIAL (C2, first after the note; AC #9)
6a. First checks, each recorded in NEXT.md:
1. The browser. Core 1.59.1 wants chromium revision 1217, and ~/Library/Caches/ms-playwright holds chromium_headless_shell-1217. The installed core's types include page.clock (types.d.ts:5265). The first trial step is one headless launch through the root runner. If it fails, a grounder rules (E2).
2. mobile/node_modules. If it is a link, the lane removes its own link only (never the target) and installs into its own real folder, so the board checkout's packages are never rewritten. It records which case it met.
3. node --version, against Spec 98's Node 22 (98:128). Also recorded in TRIAL.md.
4. node scripts/analysis/report-schema.mjs --check is green (M3).
5. The wide related run (E1), with the commands of section 10.
6b. Packages (B2, the one generator).
- In mobile/: npm install --legacy-peer-deps --save-dev --save-exact react-dom@19.3.0 react-native-web@0.21.4
- Then set the react-native-web spec to ~0.21.4 if npm wrote it otherwise, and run npm install --legacy-peer-deps again.
- End state in devDependencies (:70): react-dom 19.3.0 and react-native-web ~0.21.4. These are the Expo table's values (bundledNativeModules.json :104 and :106). expoSdkPins.test.ts:53-70 then passes, and react-test-renderer (:79) still equals react (:52).
- git status --porcelain may show only mobile/package.json and mobile/package-lock.json.
- A tracked off-list path is restored with git checkout -- <path>.
- An untracked off-list path is named in NEXT.md and removed by its own path, never by a broad clean (error-paths#7).
- NEXT.md records the lockfile's changed-line count, and that npm ci --legacy-peer-deps (the CI form, mobile-ci.yml:29) completes (regression#6).
6c. Stand-ins (R6; regression#1, #3, #4; mobile-99-p2#2).
- In metro.config.js the web branch is assigned after withNativeWind (:7).
- It wraps finalConfig.resolver.resolveRequest. Every request that is not a stand-in falls through to the function it wrapped, or to context.resolveRequest only if none existed.
- It acts only when platform is web AND process.env.REPORT_COMPARE_WEB is 1. The measure config's webServer and the C2 export set that flag. So a production web bundle resolves the real posthog and storage packages, keeping the Spec 99 section 7.6 events (99:652), and native builds are unchanged.
- It returns a sourceFile path built with path.resolve, with no require.
- The reanimated redirect (:13-16) stays. TRIAL.md records which reanimated resolution happens on web (regression#5).
- Stand-ins are .js files in mobile/src/mocks/web/, like reanimated-shim.js. They use literal specifiers only, and carry no Image, console or store hooks.
- Planned:
- react-native-maps: an empty box at the map's declared size;
- @gorhom/bottom-sheet: the content at the declared snap point, absolutely positioned, with its backdrop;
- posthog-react-native: a class whose capture, identify and reset do nothing;
- async-storage: an in-memory getItem, setItem and removeItem.
posthog and async-storage are the two root-layout packages with no .web files.
- The root-layout providers (_layout.tsx:493-535):
- ErrorBoundary, GestureHandlerRootView and StatusBar;
- PersistQueryClientProvider with mmkv (mmkvPersister.ts:8);
- SupabaseAuthListener (supabase.ts:4-6), and the authStore with mmkv and Sentry (authStore.ts:5, :7);
- EmailConfirmLinkCatcher, AuthGate and NotificationHandlers (expo-notifications);
- module-level Sentry.init (:54-58) and the notification handler (:60-75);
- analytics, which uses posthog (analytics.ts:14).
All of these except posthog and async-storage ship web code. The gesture handler ships a web build.
6d. What the trial proves:
1. <ReportPageHost> with page_v21 draws at 390 by 844: the report-page testID is present, a report-o1-* element has a non-zero box, and no page error is logged.
2. Imitated 130% text.
 - The lane checks how nativewind sizes text on web. The phone fixes inlineRem at 14 (accountScreens.golden.test.ts:132-133).
 - It picks a method that scales text and leaves spacing alone, proven on one padding box at 100 and 130.
 - It records the o1 height ratio at 130 over 100 in the app and in the mock.
 - If no method matches, the text switch is recorded as "imitated, device check owed". That is recorded, not a stop.
3. Pair count (integration#5).
 - The first browser step counts data-key, data-opt and data-el on the loaded mock page and records the counts in TRIAL.md before any map is built.
 - Then, per option, it records the share paired by map, by text and unpaired.
6e. The bound (scope ruling point 5, raised by the plan grounder, mobile-98#2): at most four distinct fixes (react-native-maps, bottom-sheet, posthog, async-storage), and the trial commit's review diff at most about 21,000 bytes. That diff is the harness, metro, the stand-ins and package.json; the lockfile is exempt. The bytes are measured with git diff -U3 <launch commit> -- <those paths> | wc -c. A fifth fix stops the lane under 6g. The undo is a dated grounder line.
6f. TRIAL.md holds:
- the mock path and sha, and the package versions;
- each stand-in with its error;
- the fix count and bytes;
- the three results with numbers;
- the text method;
- the browser, Metro and Node versions;
- the reanimated resolution;
- the export result (section 5);
- the resolver order and fall-through.
No mock screenshot is committed.
6g. The stop:
- If point 1 is not met within the bound, the lane stops at that step. It commits only TRIAL.md and NEXT.md, restores the tree, and a grounder rules the simulator route (E2). The lane never decides the route.
- RS-15 and every M2 line then read "the comparison by the route COMPARE settled". If neither route works, the card asks the operator (A4).
- Points 2 and 3 are recorded and do not stop the lane.

7. THE TOOL (C3), THE MEASURE SPEC AND ITS CONFIG (C5)
7a. scripts/analysis/report-compare.mjs, written fresh. No scratch file is copied.
Pure exports, tested with no browser:
- sha256(bytes) and the mismatch refusal;
- the switch map, subset(states) and fullSet() (the pairwise cover);
- pair(mockEls, appEls, elementMap), the three tiers of 3f;
- judge(pair, tol);
- drawnSha(pageTableText, shaExcludes);
- tableFor(option, set, results, header);
- writeRun(dir, tables), which builds every table in memory and writes them in one pass, only after every option has finished. It never overwrites. One run takes one suffix for all its tables: -r2, then -r3 (trap 11).
CLI: node scripts/analysis/report-compare.mjs run --mock <path> --sha <sha256> --out <dir> --set baseline|subset|full [--states a,b] [--options o1,...] [--card task-N]
- Before anything is launched it checks the sha and refuses an unreadable mock or test page, and empty, unknown or duplicate --states or --options values (error-paths#4).
- On a refusal it returns at once with process.exitCode set. Spawning is an injected callback, so a test proves that nothing was spawned and nothing was written (error-paths#2).
- It then runs the e2e runner with --config tests/e2e/report-compare.config.ts, passing REPORT_COMPARE_* environment values.
- After the run, and before writing, it re-hashes the mock and the test pages and refuses on any change. The header's mockSha is the post-run hash (error-paths#1).
- The script lint rules apply (eslint.config.mjs:92-125): exitCode, no new Date(), no parseInt. startedAt comes from Date.now().
7b. The table header (R2; integration#2, #3, #7, #8, #13):
- mockPath and mockSha;
- drawnSha: the sha256 of report-page.json parsed and re-serialised with JSON.stringify, without the top-level keys named in shaExcludes;
- shaExcludes, default [ready, accepted, standard]. None of the three exists today, so drawnSha covers the whole content. When task-560 adds them, the evidence stays current across an accepted-list edit;
- card, set, route (browser or simulator), startedAt, tool version and tolerances;
- the element map version and the switch route (direct or host frame);
- counts: paired by tier, failed and unpaired with reasons;
- ruled: a list of key, ruling id and tolerance, empty at baseline. open = failed minus ruled, and the verdict line reads green when open is 0;
- the text values measured and the text values imitated (reality-check#8);
- not-paired lines: "not paired: no app test page" (storeys 1 or 3, corner, lane yes, long) and "not paired: harness drew nothing".
Caveats (reality-check#6): interior means the mock's default lot, not a captured lot. page_all_null is the nearest page to empty, not an equal one.
Rows hold the element key or data-el, the app testID and the numbers.
7c. tests/e2e/report-compare.measure.ts, on the root runner's playwri...-test import:
- Each layout loads the mock as in 3a and the harness at the same viewport, with reduced motion emulated for rm.
- For checking and holding, the spec freezes the clock with the runner's built-in page clock.
- It measures in the page context and returns keys and numbers only.
- A state is claimed only if the harness draws it non-empty. Otherwise its header line is "not paired: harness drew nothing".
7d. tests/e2e/report-compare.config.ts:
- testDir tests/e2e, testMatch report-compare.measure.ts, workers 1.
- Its own webServer runs the mobile web script (mobile/package.json scripts.web, expo start --web) as npx expo start --web --port 8099 from mobile/, with env REPORT_COMPARE_WEB=1. Further flags are read from the Expo help at C5 and written into this file and NEXT.md.
- The root testMatch *.spec.ts does not match the file, so neither the root run nor the nightly picks it up.
- This is a lane or local step only.
7e. Options (from the page table):
- 13 option sections are declared. Ten carry a scenario: o1 to o4, o7 and o9 to o13. o5, o6 and o8 carry none.
- page_v21 is the source for o1 to o4, because it is the page the trial draws (reality-check#7). page_renovation is the source for o7 and o9 to o13.

8. EVIDENCE (C6; AC #11, M7)
- Folder: docs/reports/lanes/<launch date>/mcadoptcompare/, which is exempt. It is not loop-records: loop-oracle.mjs:45-53 and :130-141 would refuse the range, and that folder is protected (protected-paths.json:66).
- Baseline (R5; reality-check#4, #5): text 100, width 390, height s (844), storeys 2, interior, no lane, state normal, one layout per option.
- It is a record, not a pass or a fail.
- Each header carries failed counts by the 16 data-el groups, by tier and by measure (edge, text width, cut, overlap, hit), and the line: records the gap, no pass claim.
- 13 files, one per option:
- ten full tables;
- three header-only stubs, holding keys and a reason only: o5 and o8 (stub, no scenario; part-count gap 22 against 13 in the test pages), and o6 (gap 14 against 13; hidden by RR-1270 item 4).
- File name: compare-OPTION-SET-CARD-MOCK8.json, for example compare-o1-baseline-task-559-c7bb8211.json, plus the run's -rN suffix. MOCK8 is the first 8 hex of the mock sha.
- An optional counted summary of at most about 20,000 bytes may go in the same folder.
- Keys and numbers only. Before the commit, the lane takes 20 label strings from the live mock in memory and greps the folder for them. Zero hits are required.
- Failed pairs are expected and are not fixed here (M2 not applicable).

9. THE McADOPT CARD TEST (C4; AC #12)
src/tests/surfaces/mcadopt-cards.logic.test.ts.
- It reads cards at test time with fs, from backlog/tasks/*.md, backlog/archive/tasks/*.md (the archive form at check-lane-close.mjs:177) and backlog/completed/*.md if that folder exists. A finished card stays in backlog/tasks.
- A card is McAdopt when its labels list holds exactly McAdopt. There are 26 today: task-559 to 569, and task-126, 134, 135, 277 to 284, 537, 543, 544 and 557. All 26 pass today.
- Assertions, the only text pinned:
1. The Description holds the line Standard: docs/specs/02-web-admin/mcadopt-standard.md alone on a line (trailing space ignored).
2. The Acceptance Criteria hold, for each of M1 to M7, a line "- [ ] #n M<k>:" or "- [x] #n M<k>:".
3. The forward-name stems, matched with whitespace squashed:
   - task-559: "This card is ADOPT.COMPARE", "the card the McAdopt standard calls card 1", "The approved phone report mock is the mock page named by path and sha256", "The whole McAdopt plan is every backlog card labelled McAdopt".
   - task-560: "This card is ADOPT.GEN-1", "RS-13: report-schema", "accepted is the list in scripts/surfaces/_schema/report-page", "switch-on card is one of task-278 to task-284", "o6 is the laneway suite option section", "RS-15: report-schema".
   - task-561: "The signed field table is the latest mock field table", "RS-14: report-schema".
4. Each of task-559 to 569 is found and is labelled McAdopt.
5. One copy: the standard file exists, and no other .md under docs/ outside docs/reports/ holds "## 2. Rules that bind a builder" or "> **Role: standard.** The one copy of the block".
- Status, plan text, AC answers, sizes and Files lines are not pinned.
- Removing or renumbering a McAdopt card edits the test's list in a dated line (integration#10).
- cardProblems(root) runs on the repo (expecting []) and on a planted board. The board is made with mkdtempSync under os.tmpdir and removed in a finally block (error-paths#8). It holds five faults, each giving its named line:
1. no Standard line;
2. the Standard line not alone;
3. no M4;
4. task-559 without its stem;
5. a second copy at docs/specs/03-mobile/copy.md.

10. TESTS FIRST AND COMMANDS (agents-s7-s11#5)
- A red src test is refused by the pre-commit related run. So red is proven by a saved run, and the test lands with its code (the task-556 form, 4564c111d).
- Every new file gets a SPEC LINK header with its section (eng-all#5). The tool tests build pairs and boxes through two typed builder functions in the test file; no factories entry is needed (eng-all#4).
- Route guard (C2): the route block. It is red before the file exists, and on the planted file. Evidence: docs/reports/red-evidence/MF-147/c2-route-guard-red.txt.
- Tool (C3): report-compare.logic.test.ts covers:
- the sha refusal and the post-run re-hash refusal;
- the switch map refusing an unknown value;
- argument refusals with nothing spawned and nothing written;
- pair tiers, with ambiguous text left unpaired;
- judge at 2 and 2.5 px, 4% and 4.5%, cut at 1.5 px, overlap, hit at 47.5 and 48;
- drawnSha unchanged by an excluded-key edit and changed by any other edit;
- writeRun writing one suffix per run and never overwriting;
- no planted mock text in any table.
The property file (eng-all#1, fast-check, root package.json:149) checks two things: a judge that passes at a narrower tolerance never fails at a wider one, and the cover meets every value pair. Both are red while the module is missing. Evidence: c3-tool-red.txt.
- Card test (C4): red with a cardProblems that returns [], so all five planted cases fail. Evidence: c4-cards-red.txt.
- Measure refusal (C5): a wrong --sha, a missing mock and an unknown --states value each refuse with nothing spawned. Evidence: c5-measure-refusal.txt.
- Commands:
- Phone: npm --prefix mobile run test:ci -- --coverage=false <files> (the pre-push form, .husky/pre-push-checks.sh:13), and npm --prefix mobile run typecheck.
- Root: the repo's unit runner in run mode on the named files (CLAUDE.md, Run specific tests), and npm run typecheck.
- Measure: node scripts/analysis/report-compare.mjs run --mock ~/Buildo-scratch/mcfrontend/small-pages-v9/report-phone-v32.html --sha c7bb82118f733c422bef7a1921844aa7f0c7780427289090407175c07d8b51b2 --out docs/reports/lanes/<launch date>/mcadoptcompare --set baseline --card task-559
- Red evidence is 15,000 to 40,000 bytes, counted in the size.

11. COMMITS, ORDER, TRAILERS
- No message carries an M-n, LC-n, R-XX, INV-n, BOOT-1, FE-n or RS-n token (cite-parse.mjs:11, :31).
- Each commit runs the hook's related unit run and typecheck. The push and its tty step are the operator's (plan-protocol#2).
- A refused hook means stop and report; never bypass.
C0 (records only; precedent 8402d8adf):
- Contents: prereg-MF-147-1.json (round 288), panels/MF-147.json (plan ruled, output owed), and the card note.
- Message: "docs(137_mcqueue): task-559 commit 0, prereg-MF-147-1 (round 288) alone with the card file and the panel record".
- Trailers:
- Operator-Ruling: RR-1266, RR-1267, RR-1281, each with its date, the log path and the verbatim words;
- Spec-diff: prereg, panel record and card file only;
- Task: task-559;
- McFrontend-Task: MF-147;
- Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>.
- Why first: cite-arms reads the newest prereg in the PARENT tree of any commit touching src/tests/surfaces/** (:7-11), and panel.mjs reads the record in the commit's own tree (:11-13).
- The prereg file:
- coa-round-prereg-v1, round 288, task MF-147;
- rules [FE-05, FE-15, FE-34, FE-36, FE-54];
- rulings RR-1266, RR-1267, RR-1281, RR-1238, RR-1270, RR-1292, each with its verbatim words;
- expected_tests C2 to C5;
- expected_repin [] and expected_moves [];
- totals copied by a node one-liner from prereg-MF-146-1.json (round 287).
C1 (the note):
- Message: "docs(mcadopt-standard): task-559 C1, the dated note on the size check A1: McAdopt cards sized at registration with a stop of about 350,000 bytes, and the plan-length bound raised by the grounded route".
- Trailers: Operator-Ruling RR-1270, RR-1238, RR-0839; Spec-diff; Task; Co-Authored-By.
C2 (the trial; committed only if point 1 is met within the bound):
- Contents: mobile/package.json, the lockfile, metro.config.js, mobile/src/mocks/web/*, the route, the route block of report-compare.logic.test.ts, c2 evidence, TRIAL.md.
- Trailers: Task; McFrontend-Task: MF-147; Operator-Ruling RR-1266, RR-1267, RR-1292; Co-Authored-By.
C3: the tool, the logic test's tool blocks, the property test and c3 evidence. Trailers: Task; McFrontend-Task; Co-Authored-By.
C4: the card test and c4 evidence. Trailers: Task; McFrontend-Task; Operator-Ruling RR-1281; Co-Authored-By.
C5: the measure spec, its config, the Spec 98 note and c5 evidence. Trailers: Task; Spec-diff; Co-Authored-By.
C6: the 13 baseline files and the optional summary. Trailers: Task; Co-Authored-By.
Then the station, the output review, close and fold by the tools (E3 to E5).

12. SPEC 98 NOTE, GENERATORS, CLOSE RUN
12a. Placement: after 98:111, before "## 5." (:113), with a blank line on each side. It is never above :79, which four phone tests cite. hooks-composition reads section 5 only (:628-629). There are no backticks.
The exact text:
> Dated note 2026-12-22 (M-246, prior text kept; MF-147 · McFrontend queue · lane mcadoptcompare, task-559; RR-1266, operator, verbatim: "The mock itself is great because it has all the key tests and things we need"; RR-1267, operator, verbatim: "1. yes"): the second validation route is a browser measurement, not a snapshot. A dev-only route, mobile/app/(auth)/report-compare.tsx, draws the report host from a captured test page in a browser through react-native-web, with web-only stand-ins in mobile/metro.config.js that act only under a lane flag, so native and production builds are unchanged; the comparison tool scripts/analysis/report-compare.mjs, run with its own e2e config tests/e2e/report-compare.config.ts, measures it against the approved phone report mock on the seven switches and writes evidence tables of keys and measures only, never a mock page, text or snapshot. The route body runs only when __DEV__ is true and otherwise redirects. This is a measurement route only and does not rule the Expo web build as a product target (Spec 90 section 2 stays unruled). The measurement is a lane or local step, not a CI step. What a browser cannot show (the real font scale, sheet physics, the native map, safe areas, haptics) stays with the device look. The snapshot rule above is unchanged.
12b. Generators: npm in mobile/ only. The map does not move (generate-system-map.mjs:75-102 reads backticked paths only).
12c. Run green at the first edit and at close:
- Phone: expoSdkPins, appShell, routerHygiene, spec99.mandates, storeReset.coverage, surfaceRenderer.smoke, reportPage.behaviour, accountScreens.golden, nitroJsiHook, appIcon.
- Root: surface-conformance, nav-by-route, parcel-tool-fence, hooks-composition, system-map, spec-split, backlog-lane, rule-lists-table, customer-report-read, admin-report-preview-live, web-subscribe, and the three new tests.
- Then both typechecks. The root tsc includes tests/e2e through tsconfig.json line 26 (include) and line 27 (exclude), and must pass with the runner import (regression#7).
- At close, these write nothing: report-schema.mjs --check (M3), rule-lists.mjs page --check, spec-split-check.mjs --check, and node mobile/scripts/check-spec99-matrix.mjs (mobile-99-p2#4).

13. SIZE BY GROUP (B5; no split, RR-1238). PART 1 is a GUESS at registration (RR-1238). PART 2 is MEASURED from git precedents (A1-SIZE.txt). The fold additions are the grounder's estimates (R8).
| group | expected | high |
|---|---|---|
| a source: tool, spec and config, harness, metro and stand-ins, package.json | 42,300 | 61,000 |
| b tests | 19,000 | 29,000 |
| c spec notes | 5,000 | 8,000 |
| d prereg and panel | 8,100 | 8,100 |
| e red evidence | 15,000 | 40,000 |
| f fold additions: R1 1,500/2,500; R2 3,000/4,500; R3 2,000/3,500; R4 3,500/5,500; R5 1,500/2,500; R6 2,000/3,500; R7 600/1,200; property test 2,500/4,500; error paths 1,500/2,500; notes and headers 800/1,200 | 18,900 | 31,400 |
| Total | about 109,000 | about 177,000 |
- Stop: 185,000, which leaves about 8,000 of margin.
- Not counted: the lockfile, the lane folder, and this card's own file (check-lane-close.mjs:177, :190).
- Near the stop, E2 rules. There is no split.

14. READERS (B1; A2-READERS.txt and READERS-PLAN.md reconciled)
Changed: the Files line paths.

mobile/__tests__/expoSdkPins.test.ts: not changed, pinProblems at :53-70 passes with react-dom exactly 19.3.0 and react-native-web ~0.21.4 from the Expo table
mobile/__tests__/nitroJsiHook.test.ts: not changed, it pins the nitro-modules spec at :27-39, which the two dev dependencies leave untouched
mobile/__tests__/appIcon.test.ts: not changed, it pins expo-splash-screen and expo-system-ui at :62-69, and neither entry moves
src/tests/hooks-composition.infra.test.ts: not changed, :624-631 pin the mobile scripts and Spec 98 section 5, and :715 feeds a fixture path to pinTestsFor; no script moves and the note is in section 4
src/tests/backlog/rule-lists-table.logic.test.ts: not changed, it pins the exempt list and the npm ci proof at :148-152 and :211-218; the exempt list is not edited
mobile/scripts/safe-start.mjs: not changed, it only checks that mobile/package.json exists at :52-55, which stays true
.github/workflows/mobile-ci.yml: not changed, its npm ci --legacy-peer-deps steps read the lockfile regenerated with the same flag
src/tests/web-library-css.logic.test.ts: not changed, it reads the root package.json only at :118-122, which this card does not edit
docs/specs/03-mobile/90_mobile_engineering_protocol.md: not changed, package prose at :43 and :106; the Spec 98 note says the web build stays unruled as a product target
docs/specs/03-mobile/93_mobile_auth.md: not changed, line 442 is package prose with no list the dev dependencies must join
docs/specs/02-web-admin/126_maxbld_surface_standard.md: not changed, lines 43 and 286 are package prose; the mock rule at item 8 is applied, not edited
docs/reports/generated/127-surface-registry.md: not changed, a generated registry naming a phone package in prose at 2980; its generator reads no devDependency
mobile/__tests__/accountScreens.golden.test.ts: not changed, lines 132-133 comment on inlineRem 14; the web branch adds no nativewind option
mobile/app.json: not changed, web.bundler is already metro at :34-35, so the web build needs no app config edit
.claude/review-templates/packs/mobile-core.md: not changed, a stale snapshot of Specs 90 and 98 that no test or generator reads
src/tests/backlog/backlog-lane.logic.test.ts: not changed, line 721 expects the mobile-98 list path, and the Spec 98 path does not move
scripts/analysis/rule-lists.json: not changed, line 53 attaches Spec 98 whole; no row or exempt entry moves and every Files path matches a row
mobile/__tests__/reportPage.behaviour.test.tsx: not changed, line 3 cites 98:79 and the note goes after 111; its test pages are reused read-only
mobile/__tests__/parcelSearchScreen.behaviour.test.tsx: not changed, line 3 cites 98:79 in a comment, and the note lands after line 111
mobile/__tests__/surfaceRenderer.smoke.test.tsx: not changed, line 2 cites 98:79; the Image walk at :214-217 reads tsx and ts only, and no new file imports Image
mobile/__tests__/lotMapPage.behaviour.test.tsx: not changed, line 2 cites 98:79 in a comment, and the note lands after line 111
mobile/__tests__/signIn.behaviour.test.tsx: not changed, line 1 is a SPEC LINK comment, and the sign-in route is not edited
mobile/__tests__/buildAnimation.behaviour.test.tsx: not changed, line 1 is a SPEC LINK comment; it mounts the host at :37 with its own props
docs/specs/00-architecture/00_system_map.md: not changed, rows 113 and 129 come from title, status and backticked paths, and no note adds a backticked path
scripts/generate-system-map.mjs: not changed, it scans only backticked src and scripts paths at :75-102, and the notes have none
src/tests/system-map.infra.test.ts: not changed, its drift lock at :21-30 stays green because the map does not move
docs/specs/00-architecture/137_mcqueue.md: not changed, trap 15 at line 241 names the standard path, which does not move
docs/reports/panels/MF-146.json: not changed, task-558's closed panel record names the standard path in its item text
backlog/tasks/: not changed, no work commit writes a card file; the McAdopt cards are read at test time by the card test; only the card tool writes this card's own notes, which the close check leaves out
mobile/app/_layout.tsx: not changed, its providers at :493-535 load on web, and stand-ins resolve only on web under the lane flag
mobile/app/(auth)/_layout.tsx: not changed, it is a bare Stack with no screen list, so the new route joins the group with no layout edit
mobile/src/lib/auth/decideAuthGateRoute.ts: not changed, with no user it waits inside the auth group at :74-95; a signed-in user is navigated away at :89
mobile/app/(app)/_layout.tsx: not changed, the harness sits in the auth group, outside the gate at :303
mobile/app/(app)/flight-board.tsx: not changed, its positive if (__DEV__) at :119-125 is the guard form the harness copies, read only
mobile/__tests__/appShell.test.ts: not changed, it walks files directly under the app group at :29-31 and :56-59 only
mobile/__tests__/routerHygiene.lint.test.ts: not changed, it walks mobile/app at :27-38 and bans whole-store reads, which the harness does not use
mobile/__tests__/spec99.mandates.lint.test.ts: not changed, it reads fixed files for __DEV__ (:106) and sign-in at :454; the harness breaks no mandate
mobile/__tests__/storeReset.coverage.test.ts: not changed, it walks stores at :43-75, and the card adds no store
mobile/__tests__/phoneGate.coverage.test.ts: not changed, it reads the fixed sign-in and sign-up files at :23-24, not edited here
mobile/__tests__/accountDeletion.coverage.test.ts: not changed, it reads fixed route files at :20, none edited or added
mobile/__tests__/daylightApp.test.ts: not changed, it reads fixed auth files at :93-113, so the harness file is not read
src/tests/customer-report-read.logic.test.ts: not changed, its walk of mobile/app and mobile/src at :767-770 looks for report-page imports, which no new file has
src/tests/admin-report-preview-live.logic.test.ts: not changed, its walk at :811-813 looks for producer imports, which the route and stand-ins do not make
src/tests/surfaces/web-subscribe.logic.test.ts: not changed, its walk of mobile/app and mobile/src at :304-306 looks for subscribe paths, which no new file holds
src/tests/surfaces/failure-state-declared.logic.test.ts: not changed, the route is dev-only and declares no surface; its visible failure is the measure's named refusal
src/tests/surfaces/nav-by-route.logic.test.ts: not changed, it walks the auth group at :46-50; the harness has no navigating handler
src/tests/surfaces/surface-conformance.logic.test.ts: not changed, C-2 at :158-185 passes with literal specifiers and no require in the web branch; MOBILE_HOSTS at :874 holds
src/tests/surfaces/parcel-tool-fence.infra.test.ts: not changed, the harness path has no parcel-tool segment (:19-20, :63)
mobile/src/components/surfaces/ReportPageHost.tsx: not changed, its props at :137-138 are passed through by the harness inside the dev branch
mobile/src/components/surfaces/ReportBinding.tsx: not changed, its testIDs such as :203 are the app side of the element map, read only
mobile/src/lib/schemas.ts: not changed, ReportPageViewSchema at :448 already parses the test pages the harness receives
mobile/src/components/surfaces/SurfaceRenderer.tsx: not changed, its maps import at :20 resolves to the web stand-in only under the lane flag
mobile/src/components/surfaces/BuildAnimation.tsx: not changed, svg and expo-image ship web builds, so the trial loads it unchanged
mobile/app/(app)/parcel-tool/[parcelId].tsx: not changed, it stays the only production mount of the host at :24 and :80
src/tests/fixtures/surfaces/: not changed, these goldens are listed as readers only because the exempt-list test (src/tests/backlog/rule-lists-table.logic.test.ts :265 and :566) names them beside the phone lockfile; no generator runs on this card and none is rewritten
src/tests/fixtures/report-page/: not changed, the page fixtures are listed for the same exempt-list test and are only read from disk by the measure spec; none is written or added
mobile/__tests__/fixtures/: not changed, the phone goldens and situation files are listed for the same exempt-list test beside the phone lockfile; the picture emitter does not run on this card
mobile/__mocks__/react-native-maps.js: not changed, the jest map stays; the metro web stand-in is a separate file in mobile/src/mocks/web
mobile/src/mocks/reanimated-shim.js: not changed, the redirect at metro.config.js:13-16 is kept and the web branch falls through around it
mobile/__tests__/reportScreen.mount.behaviour.test.tsx: not changed, it mounts the parcelId route at :51, and that route is not edited
mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx: not changed, it mounts the parcelId route at :32, and neither route nor gate is edited
mobile/__tests__/reportChecked.behaviour.test.tsx: not changed, it mounts the parcelId route at :47 for the checked screen, not edited here
mobile/__tests__/semiQuestionPage.behaviour.test.tsx: not changed, it stubs ReportPageHost at :49-56 for a route this card does not edit
mobile/__tests__/reportScreens.golden.test.ts: not changed, it compares binding output with goldens at :17 and :210; nothing moves
mobile/__tests__/lotMapScreens.golden.test.ts: not changed, it pins the report route path at :168-176, which does not move
mobile/__tests__/parcelCostFormat.test.ts: not changed, line 82 is a comment, and no formatter it tests is touched
src/tests/surfaces/report-page.logic.test.ts: not changed, it maps goldens at :2370 and reads backlog/tasks at :167-169 for its own tag only
src/tests/surfaces/report-gallery.logic.test.ts: not changed, it reads ReportPageHost.tsx text at :173, and the host is not edited
src/tests/surfaces/report-failure.logic.test.ts: not changed, it imports reportScreenState at :26-29, which this card does not edit
src/tests/surfaces/report-favourite.logic.test.ts: not changed, it reads the parcelId route at :90, which this card does not edit
src/tests/surfaces/contract-binding.logic.test.ts: not changed, it parses the register and report-schema at :17-27; no row or schema moves
src/tests/maxbld-web-pages.logic.test.ts: not changed, it reads web pages and the phone report route, none edited or added to
src/tests/search-routing.logic.test.ts: not changed, it reads the parcelId route at :72, which stays as it is
src/tests/report-fields.infra.test.ts: not changed, it checks report fields at :73 against the generator; no field moves
src/tests/non-null-assertion-comment.logic.test.ts: not changed, its fixed file list at :34 is untouched, and new files use no non-null assertion
playwright.config.ts: not changed, its testMatch *.spec.ts at :17-18 does not match report-compare.measure.ts, so the root run never starts the measure
package.json: not changed, mctest:web at :55 runs the root config only, and the root react-dom at :120 belongs to the web app
scripts/mctest/nightly.mjs: not changed, line 59 runs the root e2e config, whose testMatch excludes the measure file
tsconfig.json: not changed, line 26 includes tests/e2e/*.ts and line 27 excludes scripts and mobile; allowJs at :5 lets the spec import the tool
knip.json: not changed, line 10 lists src/tests only, so the e2e files and the tool need no entry
eslint.config.mjs: not changed, the scripts block at :92-125 applies to the tool, which uses exitCode and no new Date or parseInt
src/tests/mctest/catalogue.infra.test.ts: not changed, it checks that catalogue runners exist; no row is added for the lane-only measure
scripts/mctest/lib.cjs: not changed, the catalogue reader at :30 and :96-99 is loaded by the root config only
tests/e2e/scenarios.json: not changed, no test requires a scenario row per spec, and the measure is not a McTest scenario
.husky/pre-push-checks.sh: not changed, lines 12-13 run the phone typecheck and tests with coverage off; no e2e step is added
.husky/pre-commit-checks.sh: not changed, it runs the related unit run and the system-map test at :40; the new tests join by import
docs/specs/02-web-admin/34_web_admin_testing_protocol.md: not changed, lines 57-97 describe the root e2e harness, which is not moved
scripts/analysis/mcbylaws/cite-arms.mjs: not changed, it reads the newest prereg-MF-147-k.json in the parent tree (:7-11), committed at C0
scripts/analysis/mcbylaws/panel.mjs: not changed, it reads panels/MF-147.json in the commit's own tree (:11-13, :22), committed at C0
scripts/analysis/mcbylaws/cite-parse.mjs: not changed, statusOf at :77-89 reads the five prereg rules RULED at this head
scripts/analysis/mcbylaws/hold.mjs: not changed, the hold arm at :34 judges protected paths; the panel record is written once at C0
mcbylaws/protected-paths.json: not changed, its frontend list at :20-31 holds src/tests/surfaces, so the two tests carry prereg and trailer
scripts/analysis/backlog-lane.mjs: not changed, line 141 collects the lane's McFrontend-Task id; MF-147 is the one id
scripts/analysis/backlog-fold.mjs: not changed, it collects one McFrontend-Task id at :208-212 and leaves docs/reports/lanes out at :195
scripts/analysis/mcbylaws-loop/loop-oracle.mjs: not changed, it classes loop-records as generated at :45-53, so no evidence goes there
scripts/analysis/mcbylaws-loop/loop-record.mjs: not changed, RECORD_RE at :10 matches loop-records round files only
scripts/analysis/mcbylaws-loop/loop-gate-run.mjs: not changed, its walk at :575-592 never sees the lane folder where the tables go
scripts/analysis/mcbylaws-loop/loop-gate-context.mjs: not changed, listRecords at :783 reads loop-records only, and nothing is written there
src/tests/spec-notes-1b.logic.test.ts: not changed, it checks notes in Specs 100, 126 and 135 only, and neither edited spec is among them
src/tests/handbook-rule-map.logic.test.ts: not changed, it works on handbooks and banners; the standard's banner at line 5 is not touched
src/tests/surfaces/handbook-rule-map.logic.test.ts: not changed, it maps handbook rules and banners; neither the banner nor Spec 136 moves

15. SEATS (standard section 3, pasted unchanged)
Integration. You are given the full mock (path and sha256), its signed field table, the whole McAdopt plan with every later card, and this card. Answer as finding lines. Backward: which existing files and tests read what this card moves, adds or deletes, and is each on the Files line or named not changed with a reason? Forward: do this card's parts fit the finished report as the mock and the later cards draw it, so that no later card must rework them? Name any part shaped only for this card.
Reality check. Your instruments are the report schema generator (scripts/analysis/report-schema.mjs and its outputs, the page table and its declaration) and real stored data, read only; not the parcel audit scripts. Answer as finding lines. First: for every mock field this card shows, is there a schema field, and does real stored data fill it for every option, lot type and state? Where it does not, what does the page show, and does it match the mock's state? If the card shows no field, say so. Second: do the values look plausible on screen?
- The regression seat is also required, because the Files line names tracked paths (check-lane-close.mjs:991). It is on record: docs/reports/reviews/task-559/seat-regression-1.md (agents-s7-s11#1).
- Inputs:
- the mock path and sha in section 0;
- the 26 McAdopt cards;
- the signed field table does not exist yet (task-561 makes it), so the seat gets ~/Buildo-scratch/lanes-20261221/mock-phone-report-v32/FIELD-TABLE-v32.md, marked unsigned.
- This card shows no field.

16. LEFT TO LATER CARDS
- task-560 (RS-15) defines:
- which header field RS-15 compares (the drawnSha form is fixed here);
- which file it picks. The assumption here is that the accepted entry or the standard block names the path per option, with startedAt breaking ties;
- the meaning of green.
This card names no evidence folder or link. Tables are regenerated, so a changed field is a re-run. task-560 may move the element map into the standard block.
- Each later card's M2 runs node scripts/analysis/report-compare.mjs run --set subset --states <its states> --options <its options> --card <its id> with its pinned mock, and commits the tables in its own lane folder.
- Each later card that draws a standard element adds its testID and its element-map row, and names both files on its Files line (R4; integration#11).
- Frame sizing is assumed to live in the host. If task-565's plan says otherwise, it names the route file (integration#12).
- The full set runs at acceptance on the switch-on cards.
- Owed test pages, for the first card whose subset reaches them: long; storeys 1 and 3; corner; lane yes. The empty state uses the nearest page, page_all_null.
- The operator's phone look covers 3h, and text 130 if it is marked "device check owed".
- Removal of the route name from the production table, if the operator asks for it. If the export at C2 cannot run, its owed line goes here, dated.

17. M1 TO M7
- M1: met by the trap 15 line and sections 3 to 19, which apply the standard whole: section 1 (sections 0 and 8), section 2 (sections 3, 18 and 13), section 3 (section 15), section 4 (section 19) and section 5 (this section). A1 is read with section 4's note.
- M2: not applicable. Nothing the report draws changes. This card builds the tool and the baseline.
- M3: report-schema.mjs --check is green at 6a and at close. RS-13 strict is not applicable, because ADOPT.GEN-1 comes after this card.
- M4: not applicable. No field is shown or bound.
- M5: the close record reports lines added and removed in mobile/src (the stand-ins), src/lib (none) and src/components (none).
- New: the route, the tool, the spec and config, three tests.
- Reused: the host props, the test pages, the content file.
- Deleted: none.
- M6: the integration, reality-check and regression answers are on record as finding lines, ruled in GROUNDER-PLAN.md.
- M7: tables hold keys and measures only, and the stubs hold keys and reasons. The mock is read by sha. No mock page, text, screenshot or trial data is committed (section 8 grep).

18. NOT BUILT
- Any change to what the report draws.
- RS-15 and the element set (task-560), and the engine (task-562).
- A tooling card (RR-1281).
- An edit to the root e2e config, the exempt list, .husky, .github, scripts/hooks or check-lane-close (scope ruling point 6).
- The test pages owed in section 16, and any testID.
- A copy of any mock or scratch file.
- Carried (trap 14): the task-558 plan's card-1 reading and the forward-name item are built in section 9.

19. CHECKLIST A TO F (RR-1242). A1 to A5 hold their pre-plan results. The other rows are filled when the step runs, in NEXT.md (E1) and the close record, never in the plan after review. F1 checks that no row is blank.
| item | met by | Result |
|---|---|---|
| A1 size, file by file | section 13 | PART 1 (GUESS, registration): expected 153,000, stop 185,000 (R 84k, D 0, G 0, F 44k); commit 21d7ff731; RR-1238, RR-1270 item 1. PART 2 (MEASURED, A1-SIZE.txt): source 42,300/61,000; tests 19,000/29,000; notes 5,000/8,000; prereg and panel 8,100; card growth struck (isOwnTaskFile); red evidence 15,000-40,000; expected about 90,000, high about 146,000, UNDER THE STOP; tables and lockfile exempt |
| A2 files and readers first | section 14 | DONE 2026-12-22: A2-READERS.txt (7 sections, path:line); all answered in section 14 |
| A3 ids | section 0 | DONE 2026-12-22: MF-147 and round-288 held; no queue row uses MF-147 at bddcb8257 beyond the next-free line; no migration; FE ids none |
| A4 choices settled | sections 5-8 (bound raised to four by the plan grounder, 6e) | DONE 2026-12-22: a scope grounder ruled 9 points (A4-SCOPE-RULING.txt), none the operator's; evidence in the lane folder, one dev-only file under the sign-in group, .measure.ts, the tool fresh reading the mock by path and sha, two dev packages at Expo versions, not infra, notes moving no cited line, switches as rev 7 section 3, trial bound three fixes and about 21,000 bytes |
| A5 7.6 texts | section 4 | DONE 2026-12-22: engaged one way; the standard file is edited, not 7.6; task-562 also notes it, so whichever folds second re-reads it |
| B1 readers traced | section 14 | |
| B2 generators | 6b, 12b | |
| B3 Files line | section 2 | |
| B4 id row with test | not applicable, no row | not applicable |
| B5 size | section 13 | |
| B6 database | not applicable | not applicable |
| B7 traps, failure paths | the tail | |
| B8 no queue or card-file cite | whole plan | |
| B9 prereg ids RULED | section 20 | FE-05 135:27, FE-15 :37, FE-34 :56, FE-36 :58, FE-54 :76, RULED with no OWED marker at 8642414b3 |
| B10 migration | not applicable | not applicable |
| C1 to C6 | orchestrator and planner (C3 section 15) | |
| D1 queue row MF-147; D2 card notes; D3 fold check, plan fold file, save, plan-prep commit; D4 name scan; D5 launch | orchestrator | |
| E1 NEXT.md, first checks, wide run | lane, 6a | |
| E2 off-list, size or trial stop to a grounder | lane, 6g, 13 | |
| E3 station before output review; reviewer file first | lane | |
| E4 reviewer brief, Fixed lines from git, FIX-CHECK.md for any fix after the reviewed commit | orchestrator | |
| E5 close (STATION.pass, FIX-CHECK.md, TRIAGE.md outcome line for every confirmed id), fold, queue row BUILT, station, push check, push line | orchestrator | |
| E6 no board write until he pushes | orchestrator | |
| F1 counts, result lines, unverified marked | section 22 | |

20. PREREG RULE IDS (B9; docs/specs/02-web-admin/135_mcfrontend_decisions_register.md)
- FE-05 (:27), RULED 2026-11-09: single source. The tool derives no shown value.
- FE-15 (:37), RULED 2026-11-09: proof canaries. Every test is red on a planted defect.
- FE-34 (:56), RULED 2026-11-11: the page tree's one contract. The harness passes pages that contract parses.
- FE-36 (:58), RULED 2026-11-11: navigation is a route. The harness has no navigating control.
- FE-54 (:76), RULED 2026-11-23: a visible state for every failure. These are the named refusals and the host's existing state.
- Each cell begins RULED with no "OWED:" or "OWED ->" (cite-parse.mjs:77-89).
- Named in words only, because their rows are OWED: the rule that scratch mocks are design inputs only; the rule that locks are proven red; the accessibility category rule.

21. FAILURE PATHS, DATABASE, IDS
Failure-path block:
null: applies, section 5: with no globalThis input object the host draws its existing view-null state and the measure refuses with the named no-fixture message; a null mock read refuses (7a).
link expired: not applicable, the tool reads a local file by path and sha, and the harness loads no signed link and no cached link that could lapse later.
request fails: applies, sections 7a and 7d: if the Metro web server does not start the e2e run fails with the webServer error, the tool exits non-zero and writeRun writes nothing.
row absent: applies, sections 3f and 7b: an element with no pair is an unpaired row with its tier reason, and a layout the app cannot draw is a not-paired header line.
user not entitled: not applicable, the route body is dev-only and a production bundle redirects to sign-in; no entitlement or account path is touched.
Reduce Motion: applies, section 3a: the rm layouts emulate the reduced-motion media setting, which the mock also reads at :6174, and the state switch value rm is set too.
read error: applies, sections 7a and 10: an unreadable mock or test page, a sha mismatch or a post-run hash change refuses with nothing written, proven by c5-measure-refusal.txt.

Database: adds no table, the card adds a dev-only route, a local measuring tool, tests and two spec notes; nothing reads or writes the database

Ids claimed: MF-147

Known traps block:
1: not applicable, no count pin is moved by any commit of this card; the new tests pin their own planted cases only, and no existing pin counts files here.
2: applies, sections 6b and 12b. The lockfile is regenerated by npm in mobile and is on the Files line; the map does not move; an off-list write is restored or removed by its own path and named.
3: applies, section 11. Messages name rows in words with no M-n, LC-n, R-XX, INV-n, BOOT-1, FE-n or RS-n token.
4: applies, heading and section 22. Cites read at 8642414b3; only card files changed to 66f8fc550; section 4 re-reads the standard if task-562 folds first.
5: not applicable, no page-table key is added or removed; the tool reads the page table only to compute drawnSha.
6: not applicable, no new file is under a chk3 component glob; the stand-ins sit in mobile/src/mocks/web and the route in mobile/app.
7: applies, sections 12c and 14. Every test reading a changed path was found by grep or the reader tool and is named not changed, with its reason.
8: applies, sections 5, 6c and 7: __DEV__ is fixed by Metro at bundle time; the lane flag is set by the measure webServer; the globalThis object is set by the spec before load; switches are set per load.
9: not applicable, no golden is captured or carried over; the tables are written by writeRun in one pass and the test pages are read only.
10: applies, section 2. The Files line is written once, in the Description, by the card tool.
11: applies, sections 7a and 8. Tables are written once, last, in one pass; a run takes one suffix for all its tables.
12: not applicable, no product UI changes; the dev-only harness draws the existing host at the switch widths 390, 360 and 430 only.
13: not applicable, the harness adds no copy; with no input it shows the host's existing state, and the named refusal is the tool's console text, not UI.
14: applies, section 18. The task-558 carried items are built in section 9.
15: applies, section 17 M1 and sections 3 to 19: the mock as the standard, the seats with instruments (section 15), checklist A to F (section 19), M1 to M7.

22. WHAT I COULD NOT VERIFY
- The web load of the root providers (posthog and async-storage have no .web files). This is the trial.
- How nativewind sizes text on web (trial point 2).
- A browser launch (headless shell 1217 present, core 1.59.1). page.clock exists in the core's types, but its use on these pages is not run.
- Whether the direct report load equals the host frame (3a fallback), and the Expo CLI and export flags (read at C2 and C5).
- That the production export drops the body (checked at C2, section 5).
- Whether npm writes ~0.21.4 directly, and whether the lane links mobile/node_modules (both handled).
- Reader census: the orchestrator ran plan-readers on the Files line (READERS-PLAN.md). Section 14 covers its list, including the five lines integration#9 asked for.

Plan review round 1: 82 folded, 0 task, 0 ruling, 0 wontfix, 0 pile; grounder docs/reports/reviews/task-559/GROUNDER-PLAN.md; triage docs/reports/reviews/task-559/TRIAGE-PLAN.md
plan-compliance-agents-s5-1to3#1 HIGH folded C2 runs one producti
plan-compliance-agents-s5-1to3#2 MED folded three header-only st
plan-compliance-agents-s7-s11#1 HIGH folded The regression seat
plan-compliance-agents-s7-s11#2 HIGH folded TRIAL.md records tha
plan-compliance-agents-s7-s11#3 MED folded Ruled in advance (gr
plan-compliance-agents-s7-s11#4 MED folded 13 files, one per op
plan-compliance-agents-s7-s11#5 MED folded Phone: npm --prefix
plan-compliance-inc-1#1 HIGH folded The route stays a re
plan-compliance-inc-1#2 HIGH folded 13 option sections a
plan-compliance-inc-1#3 MED folded Section 14 covers it
plan-compliance-mobile-90#1 HIGH folded The route reads one
plan-compliance-mobile-90#2 HIGH folded Removal of the route
plan-compliance-mobile-90#3 MED folded compare-o1-baseline-
plan-compliance-mobile-90#5 MED folded This is a measuremen
plan-compliance-mobile-98#1 HIGH folded The route body and t
plan-compliance-mobile-98#2 MED folded at most four distinc
plan-compliance-mobile-99-p1#1 HIGH folded This is the form of
plan-compliance-mobile-99-p1#3 MED folded records the gap, no
plan-compliance-mobile-99-p2#1 HIGH folded Hermes and Metro con
plan-compliance-mobile-99-p2#2 HIGH folded It acts only when pl
plan-compliance-mobile-99-p2#3 MED folded o5 and o8 (stub, no
plan-compliance-ms-1#1 HIGH folded If the export cannot
plan-compliance-ms-1#2 HIGH folded M7: tables hold keys
plan-compliance-ms-1#3 MED folded Each table header's
plan-compliance-plan-protocol#1 HIGH folded That name is used on
plan-compliance-plan-protocol#2 MED folded Each commit runs the
plan-compliance-surface-136#1 HIGH folded The flags are read f
plan-compliance-surface-136#2 MED folded The two dev dependen
plan-engineering-eng-all#1 MED folded The property file (e
plan-error-paths#1 MED folded After the run, and b
plan-error-paths#2 MED folded On a refusal it retu
plan-error-paths#3 MED folded writeRun(dir, tables
plan-error-paths#4 MED folded Before anything is l
plan-error-paths#5 MED folded by text inside a pai
plan-error-paths#6 MED folded The switch map is da
plan-error-paths#7 MED folded An untracked off-lis
integration#1 HIGH folded The drivers (R1, rea
integration#2 HIGH folded drawnSha: the sha256
integration#3 HIGH folded ruled: a list of key
integration#4 HIGH folded The tool holds an el
integration#5 MED folded The first browser st
integration#6 MED folded The object carries t
integration#7 MED folded File name: compare-O
integration#8 MED folded This card names no e
reality-check#1 CRITICAL folded For checking and hol
reality-check#2 HIGH folded Keyed pairing is not
reality-check#3 HIGH folded are counts for the m
reality-check#4 HIGH folded Baseline (R5; realit
reality-check#5 HIGH folded Each header carries
reality-check#6 MED folded Caveats (reality-che
reality-check#7 MED folded page_v21 is the sour
reality-check#8 MED folded the text values meas
regression#1 MED folded It wraps finalConfig
regression#2 MED folded The host require and
regression#3 MED folded It returns a sourceF
regression#4 MED folded Stand-ins are .js fi

## Implementation Notes
2026-12-22 taken on the board at lane launch (lane mcadoptcompare, worktree /Users/brettpreston_macmini/Buildo-wt-mcadoptcompare, branch wf2/mcadoptcompare), RR-0240

## References
- docs/reports/reviews/task-559/GROUNDER-PLAN.md
- docs/reports/reviews/task-559/TRIAGE-PLAN.md
- docs/reports/reviews/task-559/seat-integration-1.md
- docs/reports/reviews/task-559/seat-reality-check-1.md
- docs/reports/reviews/task-559/seat-regression-1.md
- compliance:eng-all docs/specs/00_engineering_standards.md
- compliance:surface-136 docs/specs/02-web-admin/136_mcfrontend_handbook.md
- compliance:mobile-90 docs/specs/03-mobile/90_mobile_engineering_protocol.md
- compliance:mobile-98 docs/specs/03-mobile/98_mobile_testing_protocol.md
- compliance:mobile-99 docs/specs/03-mobile/99_mobile_state_architecture.md
- compliance:agents-s5-1to3 docs/specs/00-architecture/08_agents.md
- compliance:agents-s7-s11 docs/specs/00-architecture/08_agents.md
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
- (none)

## Prior reviews and lane reports
### task-559 (this task)
- docs/reports/reviews/task-559/FINDINGS-PLAN.md
- docs/reports/reviews/task-559/FOLD-CHECK-2.md
- docs/reports/reviews/task-559/FOLD-CHECK.md
- docs/reports/reviews/task-559/GROUNDER-PLAN-2.md
- docs/reports/reviews/task-559/GROUNDER-PLAN-3.md
- docs/reports/reviews/task-559/GROUNDER-PLAN.md
- docs/reports/reviews/task-559/READERS-PLAN.md
- docs/reports/reviews/task-559/TRIAGE-PLAN.md
- docs/reports/reviews/task-559/seat-integration-1.md
- docs/reports/reviews/task-559/seat-reality-check-1.md
- docs/reports/reviews/task-559/seat-regression-1.md

## Dependencies
- (none)
