## Seat: integration, task-480 plan round 2 (RR-0570 readers of what the plan moves)

Basis: the tree as on disk in /Users/brettpreston_macmini/Buildo-wt-board. I read the card's PLAN-v2, the web half and the round 2 folds. I also read the Files line and r1 seat-integration-1. I ran no tests or generators. Nothing was written. Round 1's #1 to #7 are not repeated, except where card 9 moved a line.

### Findings

integration#1 HIGH | src/tests/surfaces/surface-validate.logic.test.ts:106 `S-sbind ok (26 surfaces, 669 strings) · S-page ok (4 of 4 screens)` | This exact toBe on the whole-gate stdout is off the Files line. The plan's key changes make the string count move per commit:
- Commit 2 deletes select.none, select.go and select.label from the semi content (669 to 666).
- Commit 6 adds search.recent.title (667), commit 6a adds nav.account (668), and commit 7 adds miss.note (669).
- The end state equals today's 669. Each commit still reds this pin and the twin at src/tests/surfaces/surface-conformance.logic.test.ts:282 `S-sbind ok (26 surfaces, 669 strings)`, which is on the line.
- The plan names the CON:282 re-measure only for commits 6 and 6a. It never names commit 2 (-3) or commit 7 (+1), and it never names surface-validate.logic.test.ts.
Fix: add src/tests/surfaces/surface-validate.logic.test.ts to the Files line. Name both pins as re-measured in commits 2, 6, 6a and 7. The goldens count (148) and the screens count (4 of 4) do not move.

integration#2 HIGH | docs/reports/generated/127-surface-review-queue.md:263 `A search box where someone types a Toronto street address and gets back the lot.` | This file is not on the Files line and is not named anywhere in the plan. scripts/violations/generate-surface-registry.mjs writes it together with 127-surface-registry.md. It embeds each descriptor's purpose prose (card S-002 at :263, card S-082 binding_web_search at :4825). generated-docs.mjs:55 gates it with has_check true. src/tests/surface-registry.infra.test.ts:114 and :278 run the generator with --check.
- The plan edits both search descriptors' prose and their census copies. The plan also edits the semi and detail descriptors, so the descriptor-derived text of S-002, S-082 and the semi and detail surfaces moves in commits 2, 4, 5, 6 and 7.
- The registry is not conditional. 127-surface-registry.md:772 carries `**What it is.** A search box where someone types a Toronto street address` and a line-count field. The plan lists the registry only under "add only if --check moves". It does move.
Fix: put 127-surface-review-queue.md and 127-surface-registry.md on the Files line as required, regenerated in each commit that edits a descriptor or the census.

integration#3 MED | src/tests/surfaces/surface-conformance.logic.test.ts:647 `expect(Object.keys(SHARED_REPORT_RENDERERS)).toEqual(['STATIC']);` | The plan adds a `SEARCH` key to that table at CON:578 for the Icon exception. That reds this exact-key pin in the same file, which is on the line. The plan names :578 and :282 but not :647.
Fix: name CON:647 as edited in commit 6, to ['STATIC', 'SEARCH'] or an equivalent.

integration#4 MED | src/tests/surfaces/search-parity.golden.test.ts:122 `back.props.children[0].children.splice(2, 0, { component: 'Text', props: { key: 'legal'` | The RED plants index the web tree by position. :122 uses children[0] as the column. :134 `bad.props.children[0].children[1].children[1].children` and :146 `bad.props.children[0].children[1].children.push(` also do. Commit 6a makes the bar the first child, so children[0] becomes the bar. These plants then hit the wrong node, or throw, and stop proving what they claim. The file is on the line. The plan says PAR gets "a third named difference" and "one RED case" but not the index retarget.
Fix: name PAR:122, :134 and :146 as retargeted in 6a. Find the column by testID instead of position.

integration#5 MED | mobile/__tests__/reportScreens.golden.test.ts:117 `for (const n of LIFE_STATES) expect(lifecycleProps(n as LifecycleState)).toStrictEqual(goldens[n]!.props);` | lifecycleProps builds loading, error and miss from the shared classes L.lifecycle, L.lifecycleText, L.retry and L.retryText (mobile/src/constants/reportPage.ts:34-38). Item 12 redraws miss: heading 700 20/26, Back to search 48 px with radius 14. backToSearchButton (ReportBinding.tsx:~395) reuses L.retry, which Try again also uses. The goldens src/tests/fixtures/report-page/props/loading.mobile.json and error.mobile.json are lifecycle goldens built the same way. Neither is on the Files line, though miss and miss_lines are. If the lane edits a shared class, those two goldens and error_lines go stale and T1 reds.
Fix: either say the miss uses new miss-only class keys and the shared four stay byte-identical, or add loading.mobile.json and error.mobile.json to the Files line.

integration#6 MED | src/tests/surfaces/report-colours.logic.test.ts:97-107 `expect(m.split('shadow-report-card').length - 1).toBe(2);` | The test is off the line and it reads mobile/src/constants/reportPage.ts as text. It pins shadow-report-card at exactly 2 uses and bans `text-report-page`. It requires `border-report-field` and `bg-report-amber-soft`. Item 12's 56 px tile and ghost Back to search edit reportPage.ts. The plan says the tile is `report-card` with no shadow, which is safe. A tile shadow or a text-report-page class would red this test.
Fix: add one plan line saying reportPage.ts adds no shadow-report-card and no text-report-page.

integration#7 MED | src/tests/surfaces/report-no-maths.logic.test.ts:15-16 (the scan of every module in bindings.json `modules`) | This FE-05 lock is off the line. It scans the web SearchBinding, StaticBinding and every phone binding the plan edits. The phone ones are SearchBinding, SemiQuestionBinding, PageTableBinding, ReportBinding and ReportPageHost. The scan bans any numeric literal except 0 and 1 and bans arithmetic. The plan adds many sizes: 20, 18 and 26 px icons, a 260 px cap, 44, 48 and 120 px. The lock stays green only if every number lives in the constants files or in a class string.
Fix: add a line saying the sizes go in PS, reportPage.ts and layout tables, and that the Svg glyph numbers use string props as the tick does (ReportBinding.tsx:~407, strings like '24').

integration#8 LOW | src/tests/surfaces/site-footer.logic.test.ts:82 `const column = (web.children[0] as Json);` | Off the line. The test asserts that search.legal is "never in the column". Commit 6a makes children[0] the bar, so the check passes vacuously and silently stops guarding the column.
Fix: add the file to the line and find the column by testID. Alternatively state that the weakening is accepted.

integration#9 LOW | src/tests/surfaces/static-page.logic.test.ts:87 `['an action outside the closed list', (t) => { t.screens.mobile_parcel_semi_question.sections[7].action = 'delete_all'; }],` | Card 9 moved the plan's line cites. The plan's commit 2 cites :72-75, and the planted case is now at :87. The T3 equality is at :166, not :153-154. Commit 5's text still says :153-154, while fold 7 says :166. The file is on the line. This is only a stale cite, and the retarget to sections[6] still holds.

integration#10 LOW | Q3 option A says "the eight F06 web descriptors". It is nine. scripts/surfaces/parcel_product/F06/surfaces/web_account_delete.descriptor.json:153 now carries the same legal-line sentence from card 9. The nine are web_account, web_account_delete, web_checkout_cancel, web_checkout_success, web_help, web_maxbld_error, web_plans, web_privacy and web_terms. The census copies in census/web-product.json number 9 matches. Under A nothing is edited, so nothing breaks. Under B the list grows by one.

integration#11 LOW | src/tests/surfaces/nav-by-route.logic.test.ts:45-50 (DIRS) | This lock scans src/components/surfaces and mobile/src/components/surfaces, plus mobile/app/(app)/parcel-tool and the other phone and web dirs. Its allow-list holds no entry for any file the plan edits. A new Pressable that calls router.* with no accessibilityRole, a new web Button with a navigating onClick and no href, or a new state setter in an onPress is an unexplained finding. The semi tap (item 9) and the Account link are the risk. The file is off the line and needs no edit if the new code is clean.

### Checked and fine
- **Old strings, phone.** mobile/__tests__/parcelScreens.golden.test.ts:262, :268, :272 and :293 (all on the line, named). mobile/src/generated/surfaces/mobile_parcel_search.json:63, :64 and :67 (on the line).
- **Old strings, web.** static-page.logic.test.ts:40 and :166, and the one search read in the surface tests, site-footer.ui.test.tsx:53 and search-web-binding.ui.test.tsx:72, :199-200. They read keys live, so they follow the change.
- **Other copies of the long line.** web-landing.logic.test.ts:59 and web-landing.ui.test.tsx:36 pin the long line for footer.legal, not search.legal. The fixtures under src/tests/fixtures/report-page/**, report-presentation.json:337, page-text.json:58 and the nine web content files carry the report legal.line or footer.legal. All unaffected under Q3 A.
- **"Enter a Toronto address".** src/tests/surfaces/web-landing.ui.test.tsx:384 and web_landing.content.json:22 hold the landing step 1 title, which is its own key and unchanged. src/tests/surfaces/parcel-legacy-oracle.logic.test.ts:27 is history text in INTENTIONALLY_CHANGED, and its content-form check reads whatever the key says.
- **History text, off the line, no test reads it.** docs/specs/03-mobile/100_mobile_parcel_cost_tool.md:165-171 (on the line anyway). Spec 126:877 and docs/specs/02-web-admin/89_parcel_cost_model_tool.md hold history prose. The review-template packs .claude/review-templates/packs/mobile-100-p2.md:68 and fe-126-p7.md:45 are hand copies. No script or test references them.
- **Maestro.** Only the onboarding flows use "Continue". No flow names a search, semi or report screen.
- **Icon list readers, web.**
  - Importers are StaticBinding.tsx:82 and web-landing.ui.test.tsx:29 and :258. The :258 test matches only the error prefix, so a new closed-list name is safe.
  - Descriptor and census text: binding_web_static.descriptor.json:30 and census/web-product.json:5224 (owned component). A search binding importing staticIcons.tsx does not change either file.
  - Spec text: Spec 135 FE-62 and Spec 136 fe.62 (written only if the headline changes).
  - The scripts under scripts/surfaces and src/lib/surfaces hold no Icon-name check.
- **Icon list readers, phone.** ICONS at SurfaceRenderer.tsx:31 is read by semi-question-design.logic.test.ts:118, which uses a presence regexp, so Clock is safe, and by surfaceRenderer.smoke.test.tsx (on the line). static-page.schema.json `icon` (ChevronLeft, AlertTriangle, Info) is the page-table list. Clock is drawn by the binding, not from a table row.
- **Web class and colour locks.**
  - web-daylight.logic.test.ts FE-61 (1), (2) and (4): every report-* token the plan names exists in globals.css, including soft, muted, field, amber-ink, card and shadow-report-card.
  - The dark-class regexps match nothing new.
  - The web uses no dark: twin, so the phone-only rule does not apply.
- **WEB_STATIC_LAYOUT readers.** StaticBinding.tsx:134 exports it, and site-footer.logic.test.ts T4 reads its footer key. A WSB import of it moves nothing in those tests. barNode is private and its classes bar, barInner, navLinks, wordmark and navLink are all present.
- **Other web search readers.** site-footer.ui.test.tsx (one `<footer>`), site-footer-route.ui.test.tsx:53, search-reports-left.logic.test.ts (order via indexOf only), search-web-binding.ui.test.tsx (a), (a2) and (b), and admin-media.golden.test.ts T7 (93). The bar is a `header` element, so the one-footer counts hold.
- **Phone readers.** daylightSearchPages.golden.test.ts (the hex regexp bans only `[#...]` classes, and the plan uses tokens). wallScreens.golden.test.ts:146 reads search.entitlement only. parcelSearchMatch.test.ts reads only the config. recentSearchesStore.test.ts reads only the config.
- **The key-use test.** parcelScreens.golden.test.ts:118-122 expects exactly the web-only keys. nav.account makes it five, as the plan says. search.recent.title is used by the static and suggest goldens that carry recents.
- **Theme emitter.** emit-mobile-theme.mjs and mobile-theme.json read tailwind.config.js, not a parcelSearch.ts member. No hex in PS moves the theme.
- **Handbook generation.** surface-rule-map.json lists only ids, so a FE-62 note does not move it. 136 moves only if the ruling headline text changes.
- **Content-key pins that stay.**
  - mobile_parcel_semi_question content `continue_wait_ms` stays, so the CON:1219 bounds pin holds.
  - Other readers of select.none, select.go and select.label are all on the line (pageTable.logic, semiQuestionScreens.golden, page-arm:52, static-page.json).
  - lotMapScreens.golden.test.ts reads the map's own keys.
- **Host table.** /account exists in host-policy.ts:62. The / wordmark link is the public landing.

### Could not verify
- No test or generator was run. Whether commit 2 really moves the count by -3 depends on the lane deleting the three keys and adding no new semi key. The +1s in commits 6, 6a and 7 are the plan's own.
- I did not run generate-surface-registry.mjs, so I did not confirm which exact lines of 127-surface-registry.md move. The line-count field and the prose carry the old text, so I believe it moves.
- I did not confirm that SV-SBIND never reads an Icon node's `name` in a search golden. A grep of scripts/surfaces found no icon check.
- I did not confirm whether a lock forbids WSB importing StaticBinding's WEB_STATIC_LAYOUT. I found none in the surface-conformance C-2 and C-8 text I read. The bindings.json promoted_entries ownership of components was not read.
- I did not read whether lifecycleProps's L.lifecycle and L.retry will be edited, so #5 is conditional on the lane's choice.
- The census copies of the web descriptors' prose (web-product.json) were not diffed against each descriptor.
