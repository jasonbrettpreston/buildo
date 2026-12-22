Seat: integration
Head: 66f8fc550fc8830d9ea966678e7c1ca162303ce0
Plan: task-559 at 66f8fc550fc8830d9ea966678e7c1ca162303ce0 (PLAN-559-v1)

Method. Read the plan, the scope ruling, the card Files line, the plan-readers output and task-560 to task-569 at the board head. The plan cites 8642414b3, and git diff --stat 8642414b3..66f8fc550 shows only the task-559 card file changed. I grepped the v32 mock by pattern only and did not re-hash it. I read the app renderer and binding code (ReportBinding.tsx, ReportPageHost.tsx, PageTableBinding.tsx), the sign-in group files, decideAuthGateRoute.ts and the tests that walk mobile/app and mobile/src. FIELD-TABLE-v32.md is the latest mock field table and is NOT signed by the operator; I treated it as unsigned and relied on nothing in it. Everything was read only, nothing run.

### integration#1 HIGH: The plan says the mock switches are read from query parameters (tsz for text, ph for height), but the v32 mock does not match, so the switch table in section 3a has no proven mock driver.
- report-phone-v32.html:3174 reads only w (360, 768, else 390) and ph (the letters t, l, m, else s).
- report-phone-v32.html:6174-6175 reads stt only for the value rm.
- The query keys read in the whole file are at, chip, cshape, details, lt, nokey, nopc, ph, ra, rm, skip, sku, stt, units, w. There is no tsz, and no storeys, lot or lane key.
- Text size looks driven by the settings panel (id set, :6453) or the --ts property. 430 is not a w value, and the heights in 3a are numbers where the mock takes letters.
- Plan section 7c states tsz as read in v32.
Change asked: Before the plan passes, read the mock's switch code and write the real driver per switch (query, click or stored setting). Drop the claim that tsz was read, and map width 430 and the heights to values the mock accepts.

### integration#2 HIGH: The whole-file page-table sha in the table header cannot work with task-560 RS-15, because accepting an option changes the sha.
- Plan section 7b defines the sha as sha256 of the whole scripts/surfaces/_schema/report-page.json.
- task-560:30 says RS-15 refuses evidence older than the page-table sha. It also says a switch-on card (task-278 to 284) adds its option to accepted, a list in the same report-page.json, in the same change as its evidence.
- That edit changes the whole-file sha, so the evidence is stale the moment the option is accepted. GEN-1's own ready, accepted and standard blocks change it too.
Change asked: Define the header sha over the drawn part only (sections and scenarios, excluding ready, accepted and standard), or state in section 16 which sha RS-15 compares, and record the chosen rule in the header.

### integration#3 HIGH: The table has no way to carry a ruled pair, so RS-15's not-green refusal would block every later card that rules a pair.
- task-564:59, task-565:57 and task-566:58 say each failed pair is fixed or ruled.
- Plan section 7b lists only counts of paired, failed and unpaired.
Change asked: Add a ruled-pairs field (key, ruling id, tolerance) and a verdict line to the header. State in section 16 that green means failed minus ruled equals zero.

### integration#4 HIGH: Pairing depends on work later cards do, because the app testIDs are section and role level and the plan defines no element-level map.
- The app side has about 99 testID sites in ReportBinding.tsx, for example :203 (report-id-pre-tile) and the report-id-gal-* family at :503-522. ReportPageHost.tsx carries report-page, report-host and report-options.
- The mock side keys are field and text keys such as v32.build and v30.count (REPORT-v32.md:82).
- Plan 3f defines only a map from mock option ids to app section ids.
- These elements have no testID today: ad positions 2 to 4 (task-566), the concepts window and name bubble (task-567, which also deletes the gallery testIDs), the Build chip and heart (task-568), and the loader (task-564).
Change asked: Add an element map table (mock key to app role suffix) to the tool data and the header. In section 16, require each later card to add the testID for each standard element it draws and to name that file in its Files line. Or move the map into task-560's standard block.

### integration#5 MED: The mock's data-key, data-opt and data-el attributes are not confirmed on the loaded page.
- A static grep of report-phone-v32.html finds data-el only as 20 distinct field-note codes (F5, F6, F7 and so on, around :2834-2869), no literal data-opt value, and data-key twice.
- The 319 elements, 266 keyed and 53 bypasses figure comes from REPORT-v32.md:168 (section F), not from a load.
Change asked: Make the first trial step a live load that counts the three attributes, and record the count in TRIAL.md before the pairing design is fixed.

### integration#6 MED: The harness input is only view and content, so most mock states and later cards' props cannot be drawn.
- Plan section 5 sets window.__REPORT_COMPARE__ = {view, content} with the lifecycle fixed at loading.
- The shipped route passes about twenty props to the host (mobile/app/(app)/parcel-tool/[parcelId].tsx:80 onward: wall, checked, story, heart, track, address, house submit).
- src/tests/fixtures/report-page/props/error.mobile.json carries lifecycle and props (keys harness, spec, surface, state, target, lifecycle, props), so fixtures for slow, err, nf and part exist and are ignored.
- The loader (task-564) and the heart (task-568) need those props.
Change asked: Let the harness take the fixture's lifecycle and props whole, not only .view.

### integration#7 MED: Table naming is shaped for this card only.
- Plan 8 and 7a name tables compare-option-baseline.json with a -r2, -r3 writeOnce suffix. There is no set, card or date in the name.
- Later subset tables in other lane folders give RS-15 no rule for picking the newest.
Change asked: Put option, set (baseline, subset, full), card id and the mock sha prefix in the file name. Say in section 16 how RS-15 picks the file.

### integration#8 MED: Plan section 16 leaves RS-15 a path argument, but report-schema.mjs --check runs from hooks and CI with no argument, and nothing committed links an accepted option to its table.
- Plan section 16 says RS-15 reads a committed table by a path given as an argument and creates no fixed folder.
Change asked: Have the accepted entry (task-560) or the standard block name the evidence path per option, and say so in section 16 so task-560 needs no fixed folder or exempt-list edit.

### integration#9 LOW: Backward readers are missing from plan section 14. All stay green by file name.
- src/tests/customer-report-read.logic.test.ts:767-770, src/tests/admin-report-preview-live.logic.test.ts:811-813 and src/tests/surfaces/web-subscribe.logic.test.ts:304-306 walk mobile/app and mobile/src, so they read the new route and the stand-ins. The new files match none of their patterns.
- plan-readers lists src/tests/hooks-composition.infra.test.ts:715 as a reader of mobile/package.json. Section 14 names only :624-631.
- mobile/app/(auth)/_layout.tsx is a bare Stack and is read when the route is added.
Change asked: Add a not-changed line with its reason for each.

### integration#10 LOW: The McAdopt card test pins task-559 to task-569 by number and pins stems in the 560 and 561 Descriptions (plan section 9, assertions 3 and 4).
- A cancelled, merged or renumbered card turns it red with no stated way out. Archiving does not, because the archive folder is read.
Change asked: State in the plan that removing a McAdopt card edits the test's list in a dated line, or drive the id list from the labelled set plus a short named table.

### integration#11 LOW: The option and element maps must be rebuilt whenever ReportBinding.tsx changes shape, and tasks 564 to 568 all edit ReportBinding.tsx or the host.
- The map lives in scripts/analysis/report-compare.mjs, which is on only this card's Files line (card line 57).
Change asked: Say in section 16 that each later card may edit the map data and must name the file in its own Files line.

### integration#12 LOW: The harness mounts ReportPageHost alone, so frame sizing placed in the route wrapper would be missed.
- task-565:28-36 adds reportSizing.ts and removes the 430 column at mobile/src/constants/reportPage.ts:66. Whether the sizing is applied in the host or in the route is not stated.
Change asked: Record the rule that frame sizing lives in the host, or add a route-level wrapper to the harness.

### integration#13 NIT: The plan does not say which header field records the route used.
- Plan 6g says RS-15 and every M2 line then read the comparison by the route COMPARE settled.
Change asked: In section 16, name the header field that records the route (browser or simulator).

### integration#14 NIT: Clean checks.
- The head moved only by the card file (8642414b3 to 66f8fc550). The standard line 33 is A1, and Spec 98 :111 is the last bullet with :113 as section 5.
- Files line coverage: mobile/package.json, mobile/package-lock.json, mobile/metro.config.js, mobile/app/(auth)/report-compare.tsx, mobile/src/mocks/web/, Spec 98, the standard, the two tests/e2e files and the two src/tests/surfaces tests are all on the card Files line (card line 57). Existing tests/e2e files (api-journeys, crawler, lot-sweep, mctest.ts, scenarios.json) and the src/tests/surfaces readers are named not changed with reasons in section 14.
- plan-readers --task task-559: the ten new paths report absent. The readers it lists (nitroJsiHook.test.ts:39, backlog-lane.logic.test.ts:721, rule-lists-table.logic.test.ts:152, 158, 165, 213, hooks-composition.infra.test.ts:624, 625, 628, and the 267 golden and fixture lines through the lockfile) are covered in section 14, apart from integration#9.
- Route group: decideAuthGateRoute.ts:74-95 returns wait for a signed-out user inside (auth), as the plan says. task-565's description (:28-36) does not touch (auth), AuthGate or sign-in, so the harness route survives the SHELL card (only integration#12 is open).
- The McAdopt card test keeps passing as later cards are planned, closed and archived. It reads backlog/tasks, backlog/archive/tasks and backlog/completed, accepts checked or unchecked AC lines, and pins no status, plan text or Files line. It fails only on removal or renumbering (integration#10).
- The testID report-page exists in the host, so trial point 1 is usable. React-native-web writes testID as data-testid, so an app side attribute exists today at section and role level.
- Package versions: mobile/node_modules/expo/bundledNativeModules.json:104 and :106 give react-dom 19.3.0 and react-native-web ~0.21.4. mobile/package.json:52 and :79 hold react and react-test-renderer at 19.3.0.
- Later plan text named tests/e2e/report-compare.spec.ts and this plan uses .measure.ts. No card from task-560 to task-569 cites the spec name, so nothing needs rework.
- react-native-mmkv, @gorhom/bottom-sheet and react-native-safe-area-context ship .web files; react-native-maps has no web build in lib. The plan's stand-in list is not contradicted.
Change asked: none.

UNVERIFIED
The mock sha was not re-hashed by me.
The 319, 266 and 53 counts are unconfirmed on a loaded page.
How the mock drives text size, storeys, corner and lane is not read.
Whether data-opt and data-el are on the loaded DOM is not shown.
That react-native-web writes every testID as data-testid in this app version was taken from knowledge, not run.
Whether jest-expo is unaffected by adding react-native-web is not checked.
Whether typedRoutes (mobile/app.json:74) regenerates a tracked file when the route is added is not checked.
Whether the harness body is dropped in a production bundle is not checked.
FIELD-TABLE-v32.md is not signed by the operator and was not used as a source.