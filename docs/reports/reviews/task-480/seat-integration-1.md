# Seat: integration: task-480 plan (PLAN-v2)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.

Basis: Head read was cd4a41c5e9aa28ce339aa1951a22a95f33630baa on wf2/board. HEAD moved to 8810c0f86 during the review. That commit changes only the task-480 card text (3 lines), so no code line I cite moved. The working tree also has an uncommitted edit to the task-480 file and an untracked docs/reports/reviews/task-480/, which I read as the caller's. I read the whole task-480 card, RR-0575, RR-0576 and RR-0577, the 481 and 479 PLAN-v1 files, and `git diff wf2/board...wf2/mcweb474` (tip f7d26ddc9). I checked about 40 file:line premises with git grep, sed and read-only node one-liners. I ran no tests and no generators. One slip: I wrote a scratch list to `$TMPDIR/480files.txt` (/var/folders/8l/mcyqkj6d1pd5nm0bry4bql100000gn/T/480files.txt) and cannot delete it under the read-only rule, so please remove it.

## Checked and clean
- The refusal is at src/app/api/parcels/lookup/types.ts:57-58, `if (v.fast !== undefined && (!v.parcelId || v.semi !== undefined))`. The test to flip is src/tests/parcel-lookup-gate.infra.test.ts:610-611. lookup-flow.ts:130, :134 and :142 already handle fast with semi=answered, as the plan says: `held` is false when semi is answered, the compute is skipped, and fast lines are read when page is null.
- route.ts:125-131 gives not_produced for page null and counted for a stored page, as stated.
- Callers of the lookup contract: only mobile/src/hooks/useParcelLookup.ts:44-48 sends fast or semi. No web code sends either, and src/tests/fix-tune.logic.test.ts:85 only checks the whitelist. The only tests pinning the refusal are the gate test and useParcelLookup.test.ts:111-119 and :232, both on the Files line.
- Item 9, 10, 11 and 14 premises: SEMI:63-83 and :91-93 (latch, tap only selects); the schema bar `"const": "back"` at static-page.schema.json:768-778; screen-checks.mjs:426-450; lotForm.ts:26, :29-31 and :39; PSM:378-387, :393 and :413; UPL:159, :177-178 and :158; authStore.ts:125; recentSearchesStore.ts:58; lotMap.ts:61; the PTB bar type at PageTableBinding.tsx:19; HOST:78; RB:383-391, :438-448 and :256-257; reportPage.ts:54 and :60; SP semi sections 0 to 7.
- The red-first test lines hold: reportChecked.behaviour:121 and :187, useParcelLookup.test:232, parcelScreens.golden:194 and :272, parcelSearchMatch.test:467, parcelSearchScreen.behaviour:94, reportScreen.mount:227, lotForm.test:49, semi-question-design:85-88 and page-arm:45, :48 and :52.
- PTB is shared by Account, Opening, Wall and Semi bindings. The schema change is an addition. storeReset.coverage.test.ts:117 is a floor of 6, so a new store will not trip it. The `web_account` web slice and the wall are untouched by the plan.
- The surface-conformance TYPED-limit check runs on parcelSearch.ts, SearchBinding.tsx and recentSearchesStore.ts, so the new classes must not type a limit.
- Ids: ~/Buildo-scratch/ids/MF-102 exists, and the queue says "Next free id: **MF-102**".
- Commit order: the server change is first, and the phone depends on it. I found no commit that is red for a reason the plan does not name, apart from the findings below.

## Findings

### integration#1 HIGH: Deleting the Continue row breaks a static-page test the plan does not name for commit 2.
Evidence: src/tests/surfaces/static-page.logic.test.ts:75 `['an action outside the closed list', (t) => { t.screens.mobile_parcel_semi_question.sections[7].action = 'delete_all'; }],`. Section 7 is the `continue` button (the sections are 0 bar, 1 status, 2-4 notices, 5 text, 6 choices, 7 button; line 72 comment). The plan names this file only for :153-154 and says the T9 checks need no edit.
Why it matters: after commit 2 the section does not exist and the table is red with a TypeError. The commit 2 red-first list omits this file.
Minimum fix: Add static-page.logic.test.ts:72-75 to commit 2, retargeting the planted case to a section that survives.

### integration#2 HIGH: The twelve search `.web.json` goldens carry the content and descriptor fingerprint, and the plan puts them OFF the Files line.
Evidence: src/tests/fixtures/surfaces/mobile_parcel_search/empty.web.json:274 `"scripts/surfaces/parcel_product/F01/surfaces/mobile_parcel_search.content.json": "3893aa2731eac197",` (matches the current file hash). scripts/surfaces/screen-checks.mjs:295 `doc.fingerprint.files[p] !== sha16(abs))) out.push(`SV-SCREEN ${id}/${f}: fingerprint stale` checks every target's golden. The previous search content change, b3791a88c, rewrote all twelve `.web.json` files. The plan's section 4 says "Web goldens: OFF" and lists only `.mobile.json`.
Why it matters: commits 4, 5 and 6 edit the content and descriptor, so SV-SCREEN goes red on the web goldens. search-golden-capture.ts writes `target: 'mobile'` only, so I could not find what rewrites the web ones.
Minimum fix: Put the twelve `.web.json` files on the Files line and name their writer, or state that no writer exists.

### integration#3 MED: src/tests/search-routing.logic.test.ts pins the exact `semiQuestionRoute` call that items 10 and 11 change, and it is not on the Files line.
Evidence: src/tests/search-routing.logic.test.ts:150 `expect(mount).toContain('useSettledRedirect(ask && parcelId ? semiQuestionRoute(parcelId) : null, isFetching)');`. The plan changes semiQuestionRoute to carry `addr` and changes [parcelId].tsx for the remembered answer.
Why it matters: this is a root (server-side suite) test that reads a phone source file by text, so it goes red in commit 3 or 4.
Minimum fix: Add it to the Files line and to the red list for the first of those commits.

### integration#4 MED: Eight web descriptors and the census copies state the equality that Q3 option A retires, and none is on the Files line.
Evidence: scripts/surfaces/parcel_product/F06/surfaces/web_account.descriptor.json:209 `the legal line equals the search page's search.legal; pinned by src/tests/surfaces/static-page.logic.test.ts.` The same text is in web_checkout_cancel, web_checkout_success, web_help, web_maxbld_error, web_plans, web_privacy and web_terms, and census/web-product.json repeats it at :5798, :6034, :6262, :6490, :6777, :7127, :7400 and :7702.
Why it matters: once the :154 equality is gone this prose is false. Editing the descriptors changes their fingerprints, so every web golden for those pages goes stale too.
Minimum fix: Add the eight descriptors, the census lines and their golden refresh to the Files line, or choose Q3 B.

### integration#5 MED: Items 12 and 13 have no generator for the report props goldens, which the plan treats as a refresh.
Evidence: scripts/surfaces/report-page-capture.ts:101 `props: old(name).props ?? null }` (and :105, :111) carries the `props` member over unchanged. The plan lists six props goldens (checking, holding, ready, error_lines, miss, miss_lines). Spec 126 11b.2 says these are regenerated, never hand-edited.
Why it matters: the six goldens must be hand-edited or a new writer added, and the plan states neither.
Minimum fix: State how the `props` member is produced, since task-481 plans to edit the same four goldens.

### integration#6 MED: Item 11 puts `addr` only on the search-list lot routes, not on the other routes that open a lot.
Evidence: mobile/src/lib/parcelSearchMatch.ts:414 `route: ran && !isFetching ? parcelSearchRoute(outcome, ...` (the Enter redirect), mobile/src/lib/lotMap.ts:109 `navigate = outcome === 'unique' && data.match ? parcelSearchRoute('unique', ...` and :127. The plan edits only PSM:378-387. parcelSearchRoute wraps parcelSearchCore, which the plan leaves untouched.
Why it matters: a lot opened by Enter or from the map page would not show the typed or tapped address in the bar title. If `parcelSearchRoute` itself changed instead, lotMapPage.behaviour.test.tsx:152 and :184 (literal route strings) would go red, and neither file is on the Files line.
Minimum fix: Say which routes carry `addr` and add the lotMap files and tests that follow.

### integration#7 MED: The plan names no order against four open pieces of work that edit the same files.
Evidence: `git diff wf2/board...wf2/mcweb474` changes static-page.json (+700), static-page.schema.json, census/mobile-product.json, 117_maxbld_brand.md, the queue file, mobile/__tests__/reportScreens.golden.test.ts (colour count 35 to 40), and static-page.logic.test.ts, whose hunk `@@ -157,7 +159,9 @@ T3 one footer, one legal line` adds a `copyright` footer row beside the :154 equality that the plan retires. Plan 479 (PLAN-v1.md:100) says "The two cards must not run side by side; the second rebases on the first", and it edits PageTableBinding, parcelSearch.ts, lotMap.ts, static-page.json and the schema, and rewrites T3. Plan 481 (Files line) edits ReportBinding, ReportPageHost, reportPage.ts, useParcelLookup.ts, [parcelId].tsx, route.ts, lookup-flow.ts, the gate test, the detail content, and the same four props goldens, and assumes 480 lands first.
Why it matters: the task-480 plan has no sequencing line for any of them.
Minimum fix: Add an ordering line to the plan: 474 first, 480, then 481, with 479 after 480.

## The file list (RR-0570)
Format: reader | what it reads | on Files line | expected to change.
- static-page.logic.test.ts :72-75 (sections[7]) | the Continue row | yes (line given only as :153-154) | yes, see #1
- static-page.logic.test.ts :154 | footer.legal against search.legal | yes | yes
- Twelve `src/tests/fixtures/surfaces/mobile_parcel_search/*.web.json` goldens | the content and descriptor fingerprint | NO | yes, see #2
- src/tests/search-routing.logic.test.ts:150 | the `semiQuestionRoute` call text in [parcelId].tsx | NO | yes, see #3
- Eight F06 web descriptors and census/web-product.json | the "equals search.legal" prose | NO | yes if Q3 is A, see #4
- mobile/__tests__/lotMapPage.behaviour.test.tsx:152 and :184 | literal lot routes from `parcelSearchRoute` | NO | only if `parcelSearchRoute` changes, see #6
- src/tests/surfaces/report-mobile.logic.test.ts | the props goldens and the detail content (resolves the new `miss.note`) | NO | no, must stay green
- mobile/__tests__/reportPage.behaviour.test.tsx:163 | `Object.keys(REPORT_SLICE.content)` against `SCREEN_CONTENT_KEYS` | NO | no, if `SCREEN_CONTENT_KEYS` gains `miss.note` in ReportBinding
- mobile/__tests__/reportScreen.gateStability.behaviour.test.tsx | the miss screen | NO | no
- mobile/__tests__/daylightSearchPages.golden.test.ts:46-56 | the legacy-hex regex over the layout tables and every render tree | NO | no, the plan says unedited
- mobile/__tests__/lotMapScreens.golden.test.ts:139 and :245 | `select.none` and `select.label` in the map slice | NO | no
- mobile/__tests__/appShell.test.ts | the semi-question route | NO | no
- src/tests/surfaces/surface-conformance.logic.test.ts | the semi descriptor and the typed-limit check | NO | no
- mobile/__tests__/surfaceRenderer.smoke.test.tsx:116 | a suggestion-row push route | yes (for Clock) | maybe
- Search `search.legal`, `search.outside_toronto`, `search.input.placeholder` readers | fixtures and tests | the readers the plan lists (parcelScreens.golden, static-page, content, generated, descriptor, census, spec 100) are on the line; the review-template packs and the three MF-58 and MF-62 prereg files are not, and are history text | no
- semi-question-design.logic.test.ts | :85-88 and the top-bar case | yes | yes
- parcelSearch.situations.json | route strings | yes | yes
- mobile/__tests__/storeReset.coverage.test.ts | store enumeration | yes | no, a floor of 6

UNVERIFIED: no test or generator was run. I did not find which script writes the search `.web.json` goldens. I did not confirm that the 481 and 479 plans' file lists are final. I did not check whether a new answers store needs a registered cap under Spec 128 Rule 3 (plan item 10 states no cap, and scripts/seeds/logic_variables.json is not on the Files line). Whether the new class strings pass the legacy-hex regex in daylightSearchPages.golden.test.ts depends on the final wording. The textual merge with wf2/mcweb474 was not attempted: static-page.json hunks there end near old line 3054, close to the semi bar at :3068.
