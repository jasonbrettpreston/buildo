Seat: reality-check
Head: 66f8fc550fc8830d9ea966678e7c1ca162303ce0
Plan: task-559 at 66f8fc550fc8830d9ea966678e7c1ca162303ce0 (PLAN-559-v1)

Method. Read the plan in full, read-only, at the board head. I read the test pages under src/tests/fixtures/report-page/props with node (no tests, no Python, no web). I read ReportPageHost.tsx and ReportBinding.tsx, and grepped the v32 mock and its REPORT-v32.md. The card shows no field to a user, so I applied the question to what the harness will meet: test pages, pairing keys, tolerances and the baseline table. The fixtures are one captured parcel with sample values. I did not run a browser.

### reality-check#1 CRITICAL: The harness input cannot draw the states the plan says it pairs (slow, err/off, nf).
- Plan section 5 passes only view and content, with lifecycle fixed at loading; view null is the only other case.
- The state fixtures are not page views. error.mobile.json and miss.mobile.json carry lifecycle error and miss. checking, holding and ready carry screen, checked and elapsed_ms (12000, 23000).
- The host reads these as lifecycle, screen, checked and lineElapsedMs (mobile/src/components/surfaces/ReportPageHost.tsx:137-138, 240-247). They also run an animated Stage, which needs the clock stub the plan calls optional (plan 7c).
Change asked: Widen window.__REPORT_COMPARE__ to carry view, lifecycle, screen, checked, lineElapsedMs and content, and require a frozen clock for checking and holding. Or move slow, err and nf to the not-paired list until they are wired. Only normal and part have a real page today.

### reality-check#2 HIGH: Almost no mock element will pair by key; most pairs fall to text pairing.
- The mock's data-key is the label key of the text helper, written at run time onto the element that shows the text (report-phone-v32.html:9870-9880; REPORT-v32.md:82). data-el is one of 16 standard element names, not a per-element id.
- The app's testIDs sit on containers, buttons and images only: 99 sites in mobile/src/components/surfaces/ReportBinding.tsx (for example :203, :663-677, :736-764, :1082). Leaf Text nodes from picker.text and picker.texts (:126-136) carry no testID.
- The grammars differ: mock label keys against structural ids such as report-o1-size-tile. The plan's option map (3f) maps option ids to section ids only.
- My estimate (judgement): under 10 percent of the 266 keyed elements pair by key, and none at text-leaf level.
Change asked: Rewrite 3f so keyed pairing is not presented as the main route. State the by-key share as a number measured in the trial (6d point 3), per option. Decide how leaves pair: a documented text-and-structure rule, since adding testIDs is a product change out of scope.

### reality-check#3 HIGH: The 319 / 266 / 53 counts are for one default view, and a grep of the file cannot confirm them.
- REPORT-v32.md:168-170 gives 319 elements, 266 keyed, 53 bypasses. The static html holds only 2 literal data-key and 109 data-el occurrences (20 distinct), because the attributes are written at run time.
- Plan 3f and 6d point 3 present 319 as the per-run expectation.
Change asked: Say the count is for the one default view, and that each option and state has its own count, recorded by the run.

### reality-check#4 HIGH: The baseline set is undefined.
- The CLI has --set baseline|subset|full (plan line 198). Sections 3b and 3c define subset and full only. Section 7e gives ten tables with no word on which switch values and states each covers.
Change asked: Define baseline, for example text 100, width 390, height 844, storeys 2, normal state, and state that it is a record and not a pass or fail.

### reality-check#5 HIGH: The first baseline will be mostly failing rows with nothing to act on.
- Cards 2 to 10 are not built, and the plan expects failed pairs (section 8). It asks for no counts by group.
- A 2 px edge tolerance (3d) will fail nearly every pair against a mock the app has not adopted.
Change asked: Have the header and the optional summary carry fail counts by element group (the 16 data-el names), by keyed versus text-paired versus unpaired, and by measure (edge, text width, cut, overlap, hit). State that the baseline records the gap and makes no pass claim.

### reality-check#6 MED: Real-data coverage is narrow, and interior is not a captured state.
- Every report-page props file is the same parcel. In page_v21.mobile.json lot.corner.value is a dash, lot.frontage and lot.depth are dashes, and o1.side.storeys is 2.
- The plan pairs interior as if it were a state, but the page shows unknown. The not-paired list (plan 451-456) correctly names storeys 1 and 3, corner, lane yes, empty and long.
- page_all_null.mobile.json is the nearest page to the mock's empty state, but it is not empty (it keeps 13-part stubs and the lot and footer sections).
Change asked: Add the caveat that interior means the dash default, not a captured interior lot, and name page_all_null as the nearest, not equal, page for empty.

### reality-check#7 MED: The three stubs differ from the schema, and the source page for o1 to o4 is not fixed.
- scripts/surfaces/_schema/report-page.json lists o5 at 22 parts, o6 at 14 and o8 at 22. All three have 13 parts in every test page.
- page_renovation holds o1 to o4 as well as o7 and o9 to o13, so o1 to o4 can come from either page. The plan says page_v21.
Change asked: Note the part-count gap in the stub header line, and say why page_v21 is the source for o1 to o4.

### reality-check#8 MED: The text switch rests on a method the plan itself marks UNVERIFIED.
- Plan 6d point 2: nativewind text is fixed at 14 rem on web, UNVERIFIED. The mock's text key is tsz (settings object in report-phone-v32.html).
- If no method works, text 130, 160 and 200 are recorded imitated, which leaves a quarter of the switch set unmeasured at baseline.
Change asked: Have each table header state which text values were measured and which were imitated.

### reality-check#9 LOW: The head cited in the plan differs from the head this seat read.
- The plan cites 8642414b3 (line 1); this seat read 66f8fc550. Cites I checked match this head: ReportBinding.tsx:203, ReportPageHost.tsx:240-243, mobile/metro.config.js:13-16.
Change asked: Re-cite the head in the next plan version.

### reality-check#10 LOW: The tolerances (4 percent text width, 2 px edges, 48 px hit) have no measured basis yet.
- They are marked proposed in 3d. The mock and the app draw with different font paths.
Change asked: Fix the final figures from the trial's measured values, and record the change as a dated header line.

### reality-check#11 NIT: Clean checks, and one stub note.
- The view member exists in page_v21, page_renovation, page_not_evaluated and page_no_ad, with props keys page, sheet, detail, detailBar, options. The route input from view and content is sound.
- The ten scenario options (o1-o4, o7, o9-o13) and their page_v21 / page_renovation sources match report-page.json.
- The not-paired list names the right gaps for storeys, corner, lane yes, empty and long.
- The mock's switch parameters w, ph, stt, rm and the text key tsz exist in report-phone-v32.html. The storeys, lot and lane parameter names are left to the lane and flagged UNVERIFIED, which is honest.
- Plan 7e: add that o6 is hidden (RR-1270 item 4) so a reader does not look for a missing table.
Change asked: The o6 note above only; nothing else.

UNVERIFIED
The by-key share is my estimate from the testID sites and the mock's key definition, not a measured count.
No browser run of the mock or the app.
The 319 / 266 / 53 counts come from REPORT-v32.md and were not recounted in a live page.
FIELD-TABLE-v32.md was not read.
The report schema generator's outputs beyond report-page.json were not read.
Not checked: the 26 McAdopt cards, the Expo and react-native-web versions, and Metro's __DEV__ replacement in a production bundle.