---
id: TASK-559
title: >-
  McAdopt card: the comparison tool that measures the app's report against the
  approved phone report mock on its seven switches, with the McAdopt card test
  (ADOPT.COMPARE; RR-1266, RR-1267, RR-1281)
status: BUILT
assignee:
  - '@lane-mcadoptcompare'
created_date: '2026-12-22T14:58:00Z'
updated_date: '2026-12-22T17:37:00Z'
labels:
  - LANE-PHONE
  - McApp
  - McAdopt
milestone: m-3
dependencies: []
references:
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
  - >-
    compliance:ms-1 backlog/milestones/m-3 -
    increment-1·d-detached-house-+-shared-report-page-.md
  - docs/reports/lanes/2026-12-22/mcadoptcompare/REPORT.md
  - docs/reports/lanes/2026-12-22/mcadoptcompare/GROUNDER.md
  - docs/reports/lanes/2026-12-22/mcadoptcompare/TRIAGE.md
priority: high
type: build
ordinal: 230210
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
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
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 M1: answered by the plan's trap 15 line and a result line for every part of the standard, with A1 read together with this card's own dated note.
- [x] #2 M2: not applicable; this card changes nothing the report draws. It builds the tool and the baseline table that later cards answer M2 with.
- [x] #3 M3: the schema check is run green at the first step and at close; strict RS-13 is not applicable because ADOPT.GEN-1 comes after this card.
- [x] #4 M4: not applicable; the harness route shows no new field and binds nothing new.
- [x] #5 M5: the lines added and removed in the three named source trees are reported, with the harness route as new and the ReportPageHost view prop and the test pages as reused.
- [x] #6 M6: the integration seat and the reality-check seat answers are on record as finding lines, each ruled by the grounder.
- [x] #7 M7: the diff holds evidence tables of keys and measures only; the tool reads the mock from its scratch path by sha and commits no page file, mock-only text or trial data.
- [x] #8 The dated note on A1 quoting RR-1270 item 1 and RR-1238 is the card's first work commit, prior text kept.
- [x] #9 The trial result is recorded; if it fails, the route the grounder ruled is recorded.
- [x] #10 The harness route is dev-only and absent from a production build.
- [x] #11 A baseline table for today's app is committed, one per option.
- [x] #12 The McAdopt card test passes on the board and fails on a planted card that lacks the Standard line, an M id or a forward-name sentence, and on a planted second copy of the standard.
- [x] #13 A prereg file, a panel record and the McFrontend-Task trailer cover the two src/tests/surfaces paths.
- [x] #14 The checklist stages A to F are in the plan (RR-1242).
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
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
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-22 taken on the board at lane launch (lane mcadoptcompare, worktree /Users/brettpreston_macmini/Buildo-wt-mcadoptcompare, branch wf2/mcadoptcompare), RR-0240

2026-12-22 session 1 (lane mcadoptcompare): commit 0 lands prereg-MF-147-1 (round 288) and the panel record docs/reports/panels/MF-147.json, records only, with the launch review context docs/reports/reviews/task-559/context-r3.md, before any frontend path moves; first checks in docs/reports/lanes/2026-12-22/mcadoptcompare/NEXT.md (schema check green, node v24.22.0 against Spec 98 Node 22, mobile/node_modules a link to the board checkout).

2026-12-22 C2 (lane mcadoptcompare): trial PASS (docs/reports/lanes/2026-12-22/mcadoptcompare/TRIAL.md): page_v21 drawn at 390 by 844 through the dev-only route, one fix (react-native-maps web stand-in), 4,990 bytes of the about 21,000 bound; the production export holds no harness input. C1 message scope docs(137_mcqueue): the commit-msg hook refused docs(mcadopt-standard).

2026-12-22 C3 (lane mcadoptcompare): the tool scripts/analysis/report-compare.mjs (switch map, subset, pairwise full set, three-tier pair, judge, drawnSha, tableFor, writeRun, run with injected spawn), its logic test blocks and the property test; red by the refused attempt with the module absent (docs/reports/red-evidence/MF-147/c3-tool-red.txt).

2026-12-22 C4 (lane mcadoptcompare): the McAdopt card test src/tests/surfaces/mcadopt-cards.logic.test.ts, green on the board, red with cardProblems stubbed on the five planted faults (docs/reports/red-evidence/MF-147/c4-cards-red.txt).

2026-12-22 C5 (lane mcadoptcompare): the measure spec tests/e2e/report-compare.measure.ts, its config tests/e2e/report-compare.config.ts (own Metro web server on 8099 with the lane flag; runner output to the system temp folder) and the Spec 98 section 4 note; refusals recorded in docs/reports/red-evidence/MF-147/c5-measure-refusal.txt; a subset trial run (o1, o7; states slow and part; 36 layouts) passed to a scratch folder, not committed.

2026-12-22 C5b (lane mcadoptcompare): the baseline header carries the plan section 8 line records the gap, no pass claim (found when the first baseline run was read; those tables were removed unread into the repo and the run is made again after this commit).

2026-12-22 C5c (lane mcadoptcompare): the table header writes the mock path from ~ (homeRel), so no machine user name enters a table; found on the second baseline run, whose tables were removed uncommitted.

2026-12-22 C6 (lane mcadoptcompare): the baseline tables for today's app, one per option (10 full, 3 stubs), docs/reports/lanes/2026-12-22/mcadoptcompare/compare-oN-baseline-task-559-c7bb8211.json; label grep 0 of 20 outside key values (1 inside the key name BUILD_CARD_PAIRS.Height).

2026-12-22 output review round 1 inputs (lane mcadoptcompare): STATION PASS 52938a889 (12:15:43 to 12:28:05); in-out-single.txt 115,366 bytes over 18 files beside TASK; the one separate reviewer is owed by the orchestrator (backlog-brief.mjs --reviewer --task task-559 --lane mcadoptcompare).

2026-12-22 output review round 1 grounder file (reviewer-559-out) saved as issued through save-report: 10 findings, review#1, review#6 and review#10 CONFIRMED (LOW), 7 REJECTED, 4 dropped, 0 CONFLICT.

2026-12-22 output review round 1 records: TRIAGE.md piles review#1, review#6 and review#10 (all LOW); no fix; outcomes check: checked 3 ids (single form).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Review round 1: 0 fixed, 0 task, 0 ruling, 0 wontfix, 3 pile; grounder docs/reports/lanes/2026-12-22/mcadoptcompare/GROUNDER.md; triage docs/reports/lanes/2026-12-22/mcadoptcompare/TRIAGE.md

M5: mobile/src +23 -0 (mobile/src/mocks/web/react-native-maps.js, new), src/lib 0, src/components 0; the harness route mobile/app/(auth)/report-compare.tsx +37 -0 is new; the ReportPageHost view prop and the test pages are reused unchanged (git diff --numstat 482fe9e6a..HEAD). M6: the integration and reality-check seat answers are on record as finding lines ruled by the grounder in docs/reports/reviews/task-559/GROUNDER-PLAN.md, GROUNDER-PLAN-2.md and GROUNDER-PLAN-3.md (seat reports seat-integration-1.md, seat-reality-check-1.md). Piled LOW: review#1, review#6, review#10.
<!-- SECTION:FINAL_SUMMARY:END -->
