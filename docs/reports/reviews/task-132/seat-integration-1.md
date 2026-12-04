Integration seat findings for PLAN-132-v1 (task-132, plan review round 1). Read-only. Nothing was run or written. Cites are at the worktree head (wf2/board). Anything I did not read in the file is marked UNVERIFIED.

integration#1 HIGH — scripts/surfaces/_schema/report-v2-seed/row-presentation.json (whole file) and src/tests/surfaces/ad-targeting-keys.logic.test.ts:48 "scenario_fields keys differ from row-presentation.json scenario keys" — The plan adds two new list keys to row-presentation.json (§2.3). That test locks the keys of row-presentation.json equal, in both directions, to the keys of `scenario_fields` in scripts/surfaces/_schema/ad-contract.json (:5, today two keys, both detached_house/*).
 - The test also stays red for the existing report-honest and report-checks locks on the same keys (report-checks.mjs:102-104).
 - Neither ad-contract.json nor ad-targeting-keys.logic.test.ts is on the Files line.
 - ad-contract.json is one of the five fingerprinted files (report-checks.mjs:22-28, FP_FILES). Editing it moves every golden fingerprint, and it breaks the plan's "touches none of the four fingerprinted files / no capture" claim. It would also need new ad_scenario_* decl fields; report-page.json "owed" D2 says ad_scenario_detached_houseplex "is not declared".
 - report-generator-building-type-list.logic.test.ts:227 L5 and the committed lists show houseplex ships with no list today.
 - Needed: the plan must either (a) add the houseplex and suite scenario keys to ad-contract.json and its decl ad fields, and put both files plus the test on the Files line (with the fingerprint and capture consequence), or (b) drop the two row-presentation lists and say why. The card Scope item 3 names the lists, so (b) needs an operator or orchestrator ruling.

integration#2 HIGH — scripts/surfaces/_schema/seed-report-v2.mjs:74 "const inScenario = (r, scenario) => (r.design_option ? scenariosOf(r).includes(scenario) : ..." — The plan's `"house_with_secondary_suite": [suite_interior_sqm]` (§2.3) uses the bare type key.
 - A row with a design_option belongs only to its own `type/option` scenario.
 - Task-130's card (:191) gives suite_interior_sqm design_option flat_or_shallow_roof and suite_interior_pitched_sqm pitched.
 - So under the bare key the generator gives GEN-LIST-NO-ROW (:103).
 - The key must be "house_with_secondary_suite/flat_or_shallow_roof" with suite_interior_sqm, plus a "/pitched" key with suite_interior_pitched_sqm if listed.
 - That makes finding 1 worse (more keys), and the plan's "the pitched copy is detail" contradicts a one-list design.
 - The houseplex rows (unit_count, houseplex_bedrooms, unit_area_m2, basement_livable_m2, basement_units) have no design_option (layer3-catalogue.json:277-284), so the bare "detached_houseplex" key is valid. The generator test building-type-list:134-140 confirms the key is accepted.
 - Task-130's rows are not folded yet, so the suite design_option is taken from the card, not from the file (UNVERIFIED in the repo).

integration#3 HIGH — scripts/surfaces/report-page-capture.ts:40 and :148 "response_fixture: g.response_fixture" — The capture writers carry each golden's `response_fixture` over unchanged (file header :5 "The fixtures are never changed").
 - Plan §6 steps 4 and 5 ("regenerate the goldens") therefore cannot add the new o3 and o4 values or the six roof flags to the 32 page goldens (8 states × 4 targets) or the 5 props files.
 - The 37 files are hand-carried inputs. report-page.logic.test.ts:712-714 reads `response_fixture.values` from each of the 37 files.
 - With no roof flag sent, buildPage drops all three arms (core.ts:468, 506-511 fail closed). R4 would be red, and applyIllustrative throws on the unfilled o3 parts.
 - The landing sample has its own `response_fixture` with a `flags` block (web_landing.sample.json:361), also hand-carried.
 - Needed: name the step that edits `response_fixture.values` and `.flags` in those files (36 page goldens and props, plus the landing fixture), and state the pitched flag for v21 so the landing arm reads pitched. Say who writes it, since the 508 and 130 folds hold the same files.

integration#4 HIGH — src/tests/fixtures/report-page/props/page_v21.mobile.json (and the other 4 page_* props) and mobile/__tests__/reportScreens.golden.test.ts:115 "expect(reportProps(viewOf(n))).toStrictEqual(g.props)" — The `props` member of the page_* props goldens is the mobile binding's output. The capture "carries it over unchanged" (report-page-capture.ts:55-56 comment; :155 `old(name).props`). No script writes it.
 - o3 and o4 parts change, so T1 goes red.
 - The directory is on the Files line, but the test file belongs to task-499 and is not on 132's line.
 - The plan's UNVERIFIED line ("whether the mobile report goldens move") has an answer: yes. The plan needs the props writer step (or an explicit hand regeneration) and `mobile/__tests__/reportScreens.golden.test.ts` on the Files line. `npm --prefix mobile run test:ci` is named only after C2; run it after C1b as well.

integration#5 HIGH — mobile/__tests__/reportScreens.golden.test.ts:328 "['o1-cost-panel', 'o1-size-panel', 'o2-cost-panel', 'o2-size-panel', 'o3-cost-panel', 'o3-size-panel']" — o4 is built on the o2 frame with a See details sheet and cost panel, so o4-cost-panel and o4-size-panel join this pin.
 - It is red after C2, and the file is not on the Files line (task-499 holds it).
 - Re-pin it, and add the file to the Files line by dated note.

integration#6 HIGH — src/tests/surfaces/report-generator-fields.logic.test.ts:203 "toEqual(['planned', 'rendered', `scenarios.cards[].${f.name}`, ..." — This test runs the real seed in a sandbox over the committed layer3-catalogue.json (:21, ON_IDS = every catalogue row) and requires `render === 'rendered'` for every catalogue field.
 - The plan's CATALOGUE_PAYLOAD_ONLY set for units_flat, units_pitched_a and units_pitched_b (§2.3) turns it red.
 - The test is not on the Files line.
 - Needed: add it to the Files line and relax the pin to "rendered except the CATALOGUE_PAYLOAD_ONLY ids", with a planted case in both directions.

integration#7 HIGH — src/tests/report-record.logic.test.ts:132 "expect(RECORD_FIELDS.length).toBe(19)" and the plan's "net +2 on the folded base (19, or 26 after task-503)" — At head no page part binds any `_pitched` field. I checked with a node read of report-page.json, where the only match is gfa_pitched_m2.
 - o3 and o4 now bind seven pitched fitted fields: storeys_fit_pitched, wall_storeys_fit_pitched, height_fit_pitched_m, footprint_fit_pitched_m2, depth_fit_pitched_m, rear_yard_fit_pitched_m and main_wall_height_fit_pitched_m.
 - Plus basement_livable_m2, basement_units, suite_interior_sqm and suite_interior_pitched_sqm, minus units_flat and storeys_max.
 - That is 19 + 7 + 4 − 2 = 28 if this card folds first, not 21. If task-503 folds first it is 26 + 4 − 2 = 28, assuming 503 binds the same seven pitched fields (UNVERIFIED: I did not read 503's plan for the field list).
 - Pin 28 on both arms. Also add the seven pitched fields to the `for (const f of [...])` toContain list at :134.

integration#8 MED — src/lib/report-projection/project.ts:283-285 "RECORD_FIELDS ... RECORD_SHAPE_SHA = canonicalSha({ types: RECORD_TYPES, fields: RECORD_FIELDS })" — The plan §2.1 says RECORD_SHAPE_SHA moves because of the new flags. It does not: the hash is over types and bound field ids only.
 - The SHA moves because of the new bindings in finding 7. The flags do not enter it.
 - Rewrite §2.1 and R2 accordingly. A card that changed only flags would not recompute stored records, but the roof flags are read at read time from stored flags, so nothing is lost.

integration#9 MED — src/tests/steps/compute_maxbld_scenarios/increment5-fitted-family.logic.test.ts:292-294 "'headline:gfa_pitched_b_m2': 'refuse'" — The task-495 R5 test already holds the pairing as constants: flat→flat, pitched_a→pitched, pitched_b→refuse (fitted_ridge_runs_other_way, RR-0741 a). RR-0746 says it is "stored later, when the houseplex pages are built, task-132".
 - The plan §2.1 maps pitched_b to roof_pitched. The pitched fitted rows are then not_evaluated, so the page shows the dash on those lots. R5_REFUSED lists A0166 and A0553 for both types.
 - That is defensible, but it is a different outcome from "refuse" and from roof_unknown ("Not yet available").
 - Decide it in the plan, and make R1 import or cross-assert against the ROOF_PAIRING constants so the two tables cannot drift. The test file is held by task-508 (on its Files line), so do not edit it. Read the constants only.

integration#10 MED — scripts/surfaces/_schema/report-page.json:1952 "unit.badge" (o3's badge binds unit_area_m2) and plan §2.2 "unit.badge = confidence" — The plan does not say which field the Suite Size badge binds.
 - If it binds suite_interior_sqm alone, a pitched-headline lot shows the flat row's confidence, or none.
 - Bind it to gfa_max_m2 as size.badge does, or give it the same three-part `when` pairing with distinct keys.
 - Also note that the tile roles themselves are fine (see Checked and fine).

integration#11 MED — src/tests/admin-report-preview-live.logic.test.ts:195-205 and the plan §4 "(d) :200-205 o3Pairs re-pinned" — The `unwritten()` loop flags any bound catalogue field with no stored row for the type. With both arms bound (flat and pitched) plus the suite rows, the golden in-memory rows lack the pitched and suite cells.
 - The plan covers the suite case ("proven on the planted fixture") but not the pitched arm on lots whose golden rows are flat-only. Spell out which golden lots are used for each arm.
 - The B2 digit scan at :255 is `toBeGreaterThanOrEqual(90)`, so the three new page keys do not break it.

integration#12 MED — mobile/__tests__/reportScreens.golden.test.ts:207, report-honest-k2.logic.test.ts:34 and report-honest-k2b.logic.test.ts:85, :102 (o1, o2, o3 only) — I checked these and they pass unchanged with o4 added, but only because they use arrayContaining or fixed o1..o3 lists.
 - The k2 loop (:35-38) requires every option that holds a size.panel part to carry size.panel.why bound to content panel.settings_note. The o4 frame must copy that part exactly. Add this to the plan's R-list as a green-stays check.

integration#13 LOW — scripts/analysis/rule-lists.mjs:1124-1130 and docs/reports/generated/rule-lists-by-kind.md — `page --check` regenerates from the specs (part counts). The plan edits Spec 126 and runs only `--check` after C2, with no `--write`. The generated file is on task-499's Files line but not 132's. If Spec 126's part count moves, the pre-commit step fails. Add a `--write` step and the file to the Files line, or state that it is expected byte-equal.

integration#14 LOW — plan §8 size table — o2 has 102 parts and o4 has 16, so the o4 base is +86, not "+114". The extra parts come from the roof triples, which the table does not itemise. Not a blocker, but recompute before the size ruling.

integration#15 NIT — plan §2.4 "o4 changes from 'from':'o1' to its own fills" — Verified: web_landing.sample.json:152 has o4 "from":"o1", and :276 has o8 "from":"o3". report-page-capture.ts:92 and :77 throw on a cloned value left unfilled, so the o8 clone needs fills for every new o3 key. web-landing.logic.test.ts:394-405 requires no pending, "not yet" or dash anywhere in the sample. Make the plan say the o4 own fills must cover every o4 part.

integration#16 NIT — scripts/surfaces/_schema/report-page.json $comment (long note, task-491) says "storeys_max stays only through o3". Once o3 moves to the storeys pair this prose is stale. Append a dated note in the same style, and update the comment at admin-report-preview-live.logic.test.ts:195 (already in the plan).

**File list (readers of what the plan moves)**

Page table, flags and producer:
- scripts/surfaces/_schema/report-page.json (o3 and o4, flags :9-33, owed) — on the Files line.
- scripts/surfaces/_schema/report-page.schema.json — a fingerprint input (report-page-capture.ts:26); "x" comment only, no flag list. Not on the Files line, and it needs no edit.
- src/lib/report-projection/project.ts (RECORD_SHAPE_SHA :285, flags :426-431) — on the line.
- src/lib/report-projection/read-stored.ts (flags :169; read-only reader) — not on the line, no edit.
- src/lib/parcels/report-record.ts (imports RECORD_SHAPE_SHA, :28, :131) — not on the line, no edit; stored flags pass through :120.
- src/lib/parcels/report-compute.ts, tracked.ts (reads ids and unit_count only), lot-size-entry.ts (lotSizePageFlags), what-we-checked.ts, consumer-lookup.ts, src/lib/admin/report-preview-live/stored-page.ts — readers of project.ts. They are not on the line and need no edit. UNVERIFIED line by line, but none binds o3 or o4 keys.
- src/lib/surfaces/report/core.ts (the `when` logic :468-511) and data.ts — readers, no edit.

Tests that read project.ts or the page table:
- src/tests/surfaces/report-page.logic.test.ts, report-page.ui.test.tsx — on the line.
- src/tests/admin-report-preview-live.logic.test.ts, customer-report-read.logic.test.ts, report-record.logic.test.ts — on the line.
- src/tests/report-roof-pair.logic.test.ts — new, on the line.
- src/tests/surfaces/web-landing.logic.test.ts — on the line.
- src/tests/report-most-space.logic.test.ts, report-lot-size-rule.logic.test.ts, report-projection-settings.logic.test.ts, customer-report-compute.logic.test.ts, report-record.infra.test.ts, parcels-tracked.infra.test.ts (reads section ids only :502), parcel-lot-view.logic.test.ts, the property tests (report-most-space, sqft-rounding, length, neighbours), coa-neighbours.db.test.ts, report-neighbours-source.logic.test.ts, engine-inputs-bind.logic.test.ts, report-honest-k2/k2b, report-footer-date, report-shell-fields, report-mobile, report-favourite, user-input-provenance, site-footer tests — match by grep. Not on the line. Expected green, except the pins in findings 7 and 11. UNVERIFIED that each is untouched beyond what I read (k2, k2b, shell-fields, mobile-hidden list checked).

Generator inputs and generated files:
- report-v2-seed/page-text.json, row-presentation.json, row-labels.json, catalogue-fields.json; seed-report-v2.mjs; report-presentation.json; report-v2.decl.json — all on the line.
- docs/reference/maxbld-report-v2-schema.md, .schema.json, .types.ts; maxbld-report-field-inventory.md, .json — on the line.
- scripts/surfaces/_schema/ad-contract.json — NOT on the line; must be re-pinned if finding 1 option (a) is taken (it is a fingerprint file).
- src/tests/surfaces/ad-targeting-keys.logic.test.ts:48 — NOT on the line; red (finding 1).
- src/tests/surfaces/report-generator-fields.logic.test.ts:203 — NOT on the line; red (finding 6).
- src/tests/surfaces/report-generator-building-type-list.logic.test.ts (L2 and L5 houseplex-list tests) — NOT on the line; check that adding houseplex lists does not break L5 ("houseplex scenarios ship with empty headline lists"; it uses its own sandbox lists, so likely green).
- src/tests/report-schema.logic.test.ts, report-fields.infra.test.ts, surfaces/report-generated-only.infra.test.ts, mcfront-proof.infra.test.ts, report-golden-parity, parity.golden.test.ts, report-generator.logic.test.ts, report-honest.logic.test.ts — readers of the decl or lists; not on the line; expected green (UNVERIFIED).
- The pre-commit generator hooks (.husky/pre-commit:35-44) are report-fields.mjs --check, report-schema.mjs --check and rule-lists.mjs page --check. The plan names the first two; the third is in finding 13. seed-report-v2.mjs --check, report-capture.ts and report-page-capture.ts are NOT in pre-commit (grep of .husky and package.json found no match); they run through tests. That is why the response_fixture edits in finding 3 will not be caught by a hook, only by tests.

Goldens and landing:
- src/tests/fixtures/report-page/ (32 page goldens + 13 props files) — directory on the line. response_fixture and props are hand-carried (findings 3, 4).
- src/tests/fixtures/surfaces/report/ (72 report goldens; decl and presentation fingerprints) — on the line.
- scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json (o3 fills :336-347 incl. o3.row.units_flat :347; o4 from o1 :152; o8 from o3 :276; response_fixture flags :361) — on the line.
- src/app/admin/report-preview/goldens.ts — imports v21 and report goldens; no edit; fine.
- mobile/__tests__/reportScreens.golden.test.ts (:115 T1, :328 panel list) — NOT on the line; red (findings 4, 5).
- mobile/__tests__/reportPage.behaviour.test.tsx, reportScreen.mount.behaviour.test.tsx, reportChecked.behaviour.test.tsx (o1..o3 testIDs, hearts), useParcelLookup.test.ts — not on the line; green by grep (they name o3 and o4 only for hearts and ids).
- mobile/src/generated/surfaces/mobile_parcel_detail.json and mobile_tracked_lots goldens — read only `states.lifecycle` of report-presentation.json (emit-mobile-surfaces.mjs:120-126). New `page` keys do not move them; task-503's mobile moves are for its own renamed content, not this card.
- Mobile goldens under mobile/__tests__/fixtures/surfaces/ carry no report data (seven non-report surfaces).

Rows and flags:
- units_flat / units_pitched_a / units_pitched_b readers: report-page.json:2129 (o3.row.units_flat bound; the units_pitched row is a pending part), the landing sample :347, catalogue-fields.json:487-510, the decl, the 72 report goldens, layer3-catalogue.json (task-508 holds), and the step tests (task-508 holds the Files). Page-side re-pin: report-page.logic.test.ts P1, report-record.logic.test.ts, report-generator-fields.logic.test.ts:203 (finding 6).
- storeys_max readers on the page side: o3 only (report-page.json o3.row.storeys), report-record.logic.test.ts:134, admin-report-preview-live.logic.test.ts:195 (comment), customer-report-read.logic.test.ts (plan names it). The other grep hits for storeys_max are step and catalogue tests and the logic-variable groups, which are unrelated to the page.

**Collisions with the other cards' Files lines**
- task-508 holds the decl, catalogue-fields, schema trio, the inventory pair, the landing sample, every report and page golden, and Specs 78 and 133. All are on 132's line; the fold order makes this sequential. Fine.
- task-130 holds row-labels.json, catalogue-fields.json, the decl, schema trio, inventory pair, landing sample and goldens, and declares suite_interior_sqm. Sequential. Plan and card agree. Fine.
- task-503 holds report-page.json, page-text.json, report-presentation.json, the decl, the landing sample, the four logic/ui tests, the Spec 126 note, the goldens, and its own mobile and tracked files. Both cards edit the same strings in the report-page.logic.test.ts pins (:549 pend count, :707 KEYS, report-record 19→26). The plan handles this by "re-pin from the folded value". Add the pend and KEYS arms to the both-values rule in trap 1 (it names RECORD_FIELDS, pend, KEYS and pv).
- task-499 holds ReportBinding.tsx, reportPage.ts, reportScreens.golden.test.ts, reportScreen.mount, reportChecked and useParcelLookup tests, Specs 126/135/136, and rule-lists-by-kind.md. The plan rightly keeps renderer files out. The unlisted conflicts are findings 4, 5 and 13: it holds reportScreens.golden.test.ts and rule-lists-by-kind.md, and 132 needs edits to both after 499 folds.

**Checked and fine**
- The unit.* roles can carry the Suite Size tile with no renderer change. The option vocabulary has unit.badge, unit.label, unit.sub, unit.value, unit.unit and unit.m2 (node read of report-page.json kinds.option). ReportPage.tsx:228 draws a wide Tile when unit.value exists. ReportBinding.tsx:227 does the same (`tile(..., 'unit', true, [])`). Picker `one()` takes the first shown part, so a single `when`-selected value works. An absent unit.unit or unit.m2 draws nothing. A pending part on unit.value is drawn like size.value.
- `when` works as the plan assumes (core.ts:468-511). A part with `when` shows only if the flag is sent true; a flag not in `flags` is an error (:479); a hidden part's key is still declared (:468 comment). Pending parts take no key. Three alternate value parts under one label are therefore allowed, with distinct keys for the flat and pitched fields. The server must always send exactly one of the three, as the plan says (R4).
- The nbr_read/nbr_unread precedent (o2 parts at report-page.json, three `when` parts) is the same pattern. project.ts:426-431 is where the flags join; lotSizePageFlags is a separate producer and does not collide.
- The headline word is on the stored gfa_max_m2 flags. evaluate-l3.mjs:188 appends `headline:<winner.label>` to the winner's flags; a separate mark `headline_lower_bound:<label>` exists (:180, :163), so the plan's "two words" case needs `startsWith('headline:')` and not a loose match. gfa_max_m2 has the increment_2 best_of revision (catalogue :238; switchboard :75 state on). read-stored.ts:169 and :62 (ROWS_SQL selects flags) and report-record.ts:120 carry flags through the record; increment5-fitted-family.logic.test.ts:306 reads the word the same way. UNVERIFIED: that the compute step persists `flags` for the winner into parcel_maxbld_scenarios (the test at :306 reads the in-memory result, and increment2-revisions.logic.test.ts:145 reads head(off).flags; the DB write path was not read).
- RECORD_TYPES already include detached_houseplex and house_with_secondary_suite (report-record.logic.test.ts:125), so the new bindings need no new type.
- o3 face today: unit.* tile already exists (report-page.json :1952 onward) and B9.4 unit_count stays; tracked.ts reads only unit_count and option ids.
- The Files line carries the generators' inputs and outputs for the seed family, the page table, the four tests and the landing. The seed's `GEN-LIST-NO-ROW` and `GEN-ROW-NO-LABEL` behave as the plan states. The houseplex rows have no labels in row-labels.json today (no matches for unit_count, houseplex_bedrooms, basement_units, basement_livable_m2, unit_area_m2), so the plan's label adds are real.
- The seed's hard-coded `render: 'rendered'` (seed-report-v2.mjs:114) and the proposal-only PAYLOAD_ONLY set (:142) match the plan's description. The decl schema accepts payload_only (report-v2.decl.schema.json:353).
- Fingerprint claim for page-text.json, row-presentation.json and report-page.json is right: FP_FILES holds ad-contract, binding-sources, report-presentation, report-tree.schema and the decl. The 72 report goldens still move through report-presentation.json and the decl.
- MF-119 is the next free id (.cursor/MCFRONTEND-QUEUE.md:5).

STATUS: DONE
