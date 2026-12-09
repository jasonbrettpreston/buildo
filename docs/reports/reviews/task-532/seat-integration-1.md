# Seat report: integration, round 1, task-532 PLAN-532-v2

Seat: Sonnet-Seat-INT532. Read at board head 9186baf30 (9186baf30f7a34a43941be52ba65c8e34d26d074, wf2/board). Read-only throughout. Lane state read with `git diff --cached` and `git diff` against the board head: mcengine97 (144 staged, nothing unstaged, 4 committed), mcphone531 (56 committed), mcrecords534 (29 committed, all backlog or review notes), mcdb496 (2 committed).

### integration#1 HIGH: scripts/surfaces/report-page-capture.ts:203 "response_fixture: response, view, props: old(name).props ?? null" The plan says the props member is written by "the scratch reportProps run" (§E and trap 9). No committed script writes the props member. The only writer, captureMobileViews (:203, :207, :213), copies the old props through, and a repo-wide grep finds no other writer. The byte compare at src/tests/surfaces/report-mobile.logic.test.ts:38 needs the exact member order and JSON.stringify(...,null,2)+newline form, so a hand-run scratch script is easy to get wrong. report-page-capture.ts --check stays green whatever props holds, because it carries the old props over. Only T1 in mobile jest (reportScreens.golden.test.ts:116) proves props, and the root suite never sees a stale props member. Smallest fix: name the scratch script path and its exact command in §E. It should call captureMobileViews and replace only the props member. Add a step that runs `git diff --stat` on props/ and shows the 8 lifecycle and loading files unchanged. Or commit the writer under scripts/surfaces/ and add it to the Files line.

### integration#2 MED: mobile/__tests__/reportPage.behaviour.test.tsx:169 "expect(Object.keys(REPORT_SLICE.content).sort()).toEqual([...LIFECYCLE_CONTENT_KEYS, ...SCREEN_CONTENT_KEYS].sort());" This is an exact pin of the generated slice keys. The plan adds four content keys (footer.terms, footer.privacy, footer.help, detail.back) to mobile_parcel_detail.content.json and regenerates the slice. The pin then goes red unless SCREEN_CONTENT_KEYS (ReportBinding.tsx:768) gains the same four keys. The plan lists neither the pin nor that edit in "Pins to re-grep". Both files are already on the Files line. Fix: state the SCREEN_CONTENT_KEYS edit in §G or §D and add :169 to the pins list. The orphan check does not apply, because mobile_parcel_detail is on the "report" list (scripts/surfaces/_schema/converted-surfaces.json:22) and SV-SBIND judges only converted surfaces (screen-checks.mjs:228).

### integration#3 MED: mobile/src/components/surfaces/ReportBinding.tsx:704 "node('View', { key: 'report-bar', className: L.bar }, [" §C says "The loading and lifecycle screens share the bar, so their props goldens move", and §E says to regenerate props for "each loading and lifecycle state whose tree holds the bar". This is false. The bar exists only inside backProps (ReportBinding.tsx:703-706). The host renders it as a separate tree (ReportPageHost.tsx:110 `const top = <Renderer tree={backProps(...`). None of the 13 props goldens holds L.bar, L.top or L.back (grep gives 0 hits on all 13). Only the five page_*.mobile.json files carry the column class `max-w-[430px]` and the rest of the page tree. The 8 lifecycle and loading goldens (checking, ready, holding, error_lines, miss_lines, loading, error, miss) should stay byte-identical. Fix: say the props member of exactly five files moves, and add "the other eight are byte-identical" to acceptance #5 as a check.

### integration#4 LOW: src/tests/surfaces/report-favourite.logic.test.ts:67 "expect(src).toMatch(/onPress: heart\.busy \? null : \{ action: 'heart', option: id \}/);" The plan pins only the reportProps signature (:66). This root test also reads ReportBinding.tsx as text and requires the heart onPress expression verbatim. The plan moves the heart into the title row, so the code is rewritten. Line :69 also forbids the text favourite_scenario_key. Fix: add :67 and :69 to "Pins to re-grep" and say the onPress expression is kept character for character.

### integration#5 LOW: mobile/src/components/surfaces/ReportPageHost.tsx:85 "const actions: ReportActions & Pick<SurfaceActions, 'submit' | 'save_lot' | 'heart'> = {" §B says open_page is already declared (SurfaceRenderer.tsx:58, :164-167), which is true for SurfaceActions. ReportActions (SurfaceRenderer.tsx:70-82) has no open_page, and the host's object is typed with this Pick. Adding open_page to the host's actions fails mobile-typecheck unless 'open_page' joins the Pick, which is an edit inside the host file already on the Files line. SurfaceRenderer.tsx stays unchanged. The behaviour test also needs a jest mock for @/lib/maxbldHelp, because it imports expo-web-browser. Fix: add the Pick edit and the mock to §C Footer and §D.

### integration#6 LOW: scripts/analysis/backlog-fold.mjs:95 "export const inWindow = (l) => l.stage === 'output review' || l.stage === 'grounded';" §E and trap 4 name only task-97 as the window lane for R5. windowRefusal runs against every window lane. task-531 is grounded now and is in the window. A diff touching props/ pulls the whole report family into the set P (:455-462). I checked task-531's Files line against that set, and none of its paths is covered, so there is no hit today. The same goes for the generated set, mobile_parcel_detail.json and the content file. Fix: say R5 is re-checked against every lane in the window at fold time (531 and any later one), not task-97 alone.

### Summary of what checks out
- **Path-by-path claim:** the claim "no path this card changes is in the diff of task-97, task-531, task-534 or task-496" is true at this read.
  - task-97: nothing staged, unstaged or committed matches any Files path.
    - It stages src/tests/fixtures/report-page/*.json at the top level, web_landing.sample.json, report-v2.decl.json, the 127 registry and src/tests/fixtures/surfaces/report/.
    - The only change in v21.mobile.json is the report-v2.decl.json fingerprint.
    - Nothing under props/.
  - task-531: touches mobile_tracked_lots content, slice and goldens, census/mobile-product.json, the field inventory and the 127 registry. None of those is a path this card changes.
  - task-534 and task-496: backlog and review notes only.
- **Fold rules:**
  - R5: with props/ touched, the report family joins P, and task-97's directory entry covers it. True.
  - R9 and REBUILT_MEMBERS (backlog-fold.mjs:551): the props member is authored, so both-side changes refuse. True.
  - The launch gate is only the plan gate (backlog-lane.mjs:88-95).
- **Content keys:** adding the four keys moves no generator.
  - The field-inventory generator (scripts/analysis/report-fields.mjs) and the 127 registry generator (scripts/violations/generate-surface-registry.mjs) read no content file.
  - emit-mobile-surfaces.mjs rewrites only the mobile_parcel_detail slice and does not copy goldens for report surfaces. The census holds no content keys.
  - build-animation-content.logic.test.ts compares key subsets only.
  - static-page T3 checks the web static content only.
  - The new texts equal the existing account and search texts.
- **Importers of the three phone files:** every one is either unaffected or on the Files line.
  - Root: report-failure, nav-by-route, surface-conformance, report-colours, report-mobile, report-favourite, non-null-assertion-comment.
  - Mobile: BuildAnimation and SearchBinding (REPORT_HEX only), useTrackedLots (type HeartState only), the [parcelId] screen, the reportChecked test, and the semiQuestionPage test (which mocks the host).
- **Count pins:** the 13 goldens (reportScreens.golden.test.ts:108), REPORT_COLOURS length 40 (:110) and the bang pin of 5 (non-null-assertion-comment.logic.test.ts:37) hold.
- **REPORT_HEX and the new tokens:**
  - No test pins REPORT_HEX keys or their count.
  - The report-colours regexes read only amber, inner and buttonBorder from reportPage.ts, so a new scrim entry is safe.
  - numberOfLines is already in bindings non_display_keys, and descLines already exists.
  - xml {derived: 'mark'} is a ref, so it passes SV-SBIND.
  - The golden tests resolve only part refs on page trees, so the empty derived in ctxOf is fine.
- **open_page:** SurfaceRenderer already declares and guards it, and it is already used on the account screen. bindings.json needs no change, because it has no action list. No closed-action test names the report host; the surface-conformance host test pins library imports only.
- **Props goldens and the capture check:** report-page-capture.ts --check stays green when only props moves, because it copies the old props. task-97's fold leaves props/ alone, since only its view and fingerprint members are rebuilt.
