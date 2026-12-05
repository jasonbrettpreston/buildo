integration#1 HIGH | scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json:52 | Landing `illustrative.common` keys for the removed o3 rows are not covered by the plan's fill-removal list, so the landing capture throws.
`"size.row.value#B9.6": "Yes",` and `:53 "size.row.value#B9.8": "Flat",`
- Both keys sit in `common`, not in the o3 own fills. In page order only o3 carries briefs B9.6 (Basement) and B9.8 (Roof). I checked every option's part roles and briefs in report-page.json.
- Plan 2.5 says it removes "the fills size.row.value#B9.9, #B9.10, o3.row.units_flat and those of every removed row". It names o3 and o8 own fills only.
- Once o3 loses those rows, report-page-capture.ts:136 throws "landing sample: illustrative keys name no part: common.size.row.value#B9.6, common.size.row.value#B9.8". Quote: `throw new Error(\`landing sample: illustrative keys name no part: ...`.
- Fix: add "delete common #B9.6 and #B9.8" to 2.5 and the C1b landing step.

integration#2 MED | scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json:46 | The shared `common.unit.sub` fill overrides the new o3 `(incl. basement)` and the new o4 Suite Size `(up to)` unless each option has its own fill.
`"unit.sub": "Av. size per unit (incl. basement)",`
- fillOf (report-page-capture.ts:64-67) tries the own fill first, then `common`, matching by role. Today only o3 and its o8 clone carry unit.sub.
- After the plan, o3 and o8 unit.sub is "(incl. basement)" and o4 gets a new unit.sub "(up to)". With no own fill, all three read "Av. size per unit (incl. basement)" on the landing. For o3 and o8 that repeats the label ("Av. size per unit" above it).
- The plan says o4 "carries its own fill for every o4 part" but does not mention `common.unit.sub`, and says nothing of o3/o8 unit.sub.
- The same shadowing applies to common `unit.unit`, `unit.badge`, `above.row.value#B17`, `#B9.14/15/16`. These do not throw. They print o1's numbers (for example 19.7 ft front) on o3 and o4 instead of the A0175 fitted values (14.3 ft) unless the plan's own fills cover each role. Name the common edit explicitly.

integration#3 HIGH | src/tests/surfaces/report-page.logic.test.ts:603 | Existing tests build the page with `flags: {}` and no hidden option. With three flag-gated o3/o4 titles, the build throws.
`const page = parts(buildPage({ page: 'v21', values: w, hidden: [], not_evaluated: [], flags: {} }, reportCtx));` (same at :635)
- core.ts:477-481 leaves out a part whose `when` flag is not sent true. The o3 and o4 title parts would then not exist.
- The summary builder (core.ts:584-586) pushes "option o3 has no built part title", and core.ts:612 throws ReportRenderError.
- Both existing tests go red. They are not in the plan's re-pin list, which names only :409-412, :549, :707, :712, :775 and :776.
- The same applies to any other hand-built response without the twelve flags. Add both lines to section 4. Consider whether a missing title flag should fail the whole page or fall back to the plain title.

integration#4 HIGH | src/components/report/ReportPageToggles.tsx:96 | A second opener for the same size panel breaks the shared toggle client script, and that file is not on the Files line.
`for (const other of scope.querySelectorAll('button[data-toggle="panel"]')) if (other !== btn) setPanel(root, other as HTMLButtonElement, false);`
- Plan 2.3 draws a unit.button whose See details "opens the size panel". Then two buttons share one `aria-controls`.
- The script closes every other panel button and sets `aria-expanded` per button. The Hide handler (:89-91) looks up only the FIRST opener by `aria-controls`.
- Result: after the unit button opens the panel, Hide closes the size button's state but the unit button stays `aria-expanded="true"`. The next click on the unit button then closes, so the panel needs two clicks.
- src/components/report/ReportPage.tsx:114-128 (Tile) builds the route as `#${s.id}/${pre}`, which gives "#o4/unit" for pre='unit'. That is a dead route; the plan says `#<o>/size`.
- Tile also takes `${pre}.panel.hide` and `${pre}.count`, which do not exist for unit. The plan must add a route/panel parameter to Tile and handle ReportPageToggles.tsx, or give the unit button its own panel-less behaviour. Add ReportPageToggles.tsx to the Files line.
- src/tests/surfaces/report-page.ui.test.tsx:62 destructures `[size, cost] = [...buttons]` in document order. For o4 the unit button is a third button, so that test needs re-reading.

integration#5 HIGH | mobile/src/components/surfaces/ReportBinding.tsx:127 | A part not marked placed makes the phone binding throw, so unit.button must be marked in every phone state.
`throw new Error(\`ReportBinding: part ${s.id}.${i}.${p.role} of a ${s.kind} section is not placed\`);`
- `done()` throws for any part not placed and not in UNSHOWN. `opener(pre)` (:203-219) is keyed `${pre}.button` with pre limited to size or cost, and it calls `P.mark` on the other label.
- Line 227 `if (P.has('unit.value')) tiles.push(tile(s, P, 'unit', true, []));` is wide, with an empty toggle list. The plan needs a distinct opener for unit.button.
- The opener must call `P.mark('unit.button')` in the closed, panel-open and expanded states. The expanded branch returns early without a button, as `opener` does (:206-207 `if (expanded) { P.mark(...) ... return []; }`).
- Otherwise every o4 phone render throws, and reportScreens.golden.test.ts T1 (:190) fails.
- Also set the tile `wide` argument from unit.button: today `wide` is the literal `true` at :227.
- ReportBinding.tsx is held by task-499 (see #12).

integration#6 MED | scripts/surfaces/_schema/seed-report-v2.mjs:142 | The new set must be declared before the line that uses it.
`const PAYLOAD_ONLY = new Set(['gfa_flat_sqm', ...` is at :142. The catalogue fields are built at :114 `const catalogueFields = ON_ROWS.map(... render: 'rendered' }; });`, which runs at load.
- A `CATALOGUE_PAYLOAD_ONLY` const placed next to PAYLOAD_ONLY at :142 would hit a temporal-dead-zone ReferenceError at :114.
- Declare it above :114. Plan 2.4 says only "a new set CATALOGUE_PAYLOAD_ONLY" and cites :114 and :142 without an order.
- The line is guarded by report-generator-fields.logic.test.ts:203. That test pins `['planned','rendered', ...]` for every field, and the plan re-pins it.

integration#7 MED | src/tests/report-record.logic.test.ts:132 | The RECORD_FIELDS count is order-dependent for task-503.
`expect(RECORD_FIELDS.length).toBe(19);`
- I enumerated the 19 from the bound fields of report-page.json plus `permitted`. storeys_max, units_flat and houseplex_bedrooms are bound by o3 only. gfa_flat_m2 (o2) and gfa_pitched_m2 (o1) stay. So 132's 19 + 7 + 2 - 3 = 25 holds.
- task-503 pins 26 (its T9: "RECORD_FIELDS goes from 19 to 26 and contains the seven ids"). It does not remove storeys_max, units_flat or houseplex_bedrooms.
- If 132 folds first, the seven pitched ids are already bound, and 503's pin 26 is stale. If 503 folds first, 132's 25 holds.
- Both cards edit this line. Record it in 503's fold note (it is 503's pin, not a defect of 132's arithmetic).
- Keep the removal of storeys_max honest: scripts/surfaces/_schema/report-images.json:5 still names `"member": "catalogue:storeys_max"` for a selector. src/lib/surfaces/report-images/select.ts says it is "Not wired yet", so there is no break today. A later picture card must read the fitted storeys, not the record's storeys_max (RR-0652 d).

integration#8 MED | scripts/surfaces/report-checks.mjs:22 | The plan's fingerprint reasoning covers only the page schema, not the 72 report goldens that report-presentation.json and the declaration move.
`const FP_FILES = [ ... report-presentation.json, report-tree.schema.json, report-v2.decl.json ]`
- Plan section 2.2 says report-page.schema.json "is not in FP_FILES, so the 72 report goldens do not move for it". True, but the seed run rewrites report-presentation.json (page-text becomes its `page` block) and report-v2.decl.json (render flag).
- Both are FP_FILES inputs. So the 72 goldens' fingerprints move in C1b and C2 through `npx tsx scripts/surfaces/report-capture.ts`.
- The plan runs that capture at step 4, and the goldens are on the Files line. The sentence should say what actually moves.

integration#9 MED | src/tests/surfaces/report-page.logic.test.ts:129 | The pending-text pin names more than the planned `:128` entry.
`expect([...texts].sort()).toEqual(['Not yet available', 'not yet classified', 'not yet estimated']);` is at :129; the plan cites :128.
- The new "Not yet evaluated" must join this list.
- Renderers key on `kind === 'pending'` only, not on the pending value: ReportPage.tsx:41 `const pending = (p: Part): boolean => p?.kind === 'pending';` and ReportBinding.tsx:67 `p?.kind === 'pending'`. So both renderers need no change for the new kind.
- Remaining places that name the enum: report-page.json:6 (`pending_texts`), report-page.schema.json:43 `"pending": { "enum": ["estimated", "classified", "available"] }`, core.ts:540 and :626. core.ts:626 builds its allowed-text set from `pending_texts` automatically.
- The landing check at web-landing.logic.test.ts:395 requires no pending and no "not yet" text after fills. o3 `bigger.answer` has a fill and o4's does not (see #10).

integration#10 MED | scripts/surfaces/report-page-capture.ts:131 | The landing's no-pending rule requires a fill for every pending part the plan adds.
`const left = ... p.kind === 'pending' || p.text === '—' ... if (left.length) throw new Error(\`landing sample: parts left pending: ...`
- New pending parts: o3 `bigger.how` and `bigger.how.steps` (steps is covered by `common.bigger.how.steps`), `bigger.answer` (evaluated), the Sides rows (covered by common #B9.16), and all o4 pending parts (Sides, bigger.answer, cost panel).
- o4 today is a clone of o1 (`"from": "o1"`). Dropping `from` removes that cover, so about 128 o4 parts need their own fills or a response value.
- `bigger.how` itself has no common fill, and plan 2.5 lists none. Check each: this is the C1b/C2 landing cost.
- The o8 clone (`"from": "o3"`, sample :276) keeps `mustValues` on, so every built o3 value part must get an o8 fill (plan 2.5 says so, row by row).

integration#11 MED | scripts/surfaces/_schema/report-page.json:2 | Plan 2.2's "storeys_max stays only through o3" note and the "1 true per arm" rule meet a case the plan does not address: stored-record age.
- The producer builds flags at read time from StoredRow.flags (project.ts:47), and the record keeps `flags: Array.isArray(r.flags) ? [...r.flags] : []` (report-record.ts:120). So an old stored record carries the headline word.
- RECORD_SHAPE_SHA moves with the new bindings, so old records recompute. That is already in the plan and is fine.
- The gap is the freshness check at project.ts:333, `if (rows.some((r) => r.catalogue_sha !== current.catalogue_sha)) moved.push('catalogue');`. roofFlags reads the CURRENT catalogue pairing but the stored word came from the compute-time catalogue. This is safe only if task-130 folds before GO-2, which the plan states. No change needed beyond the existing STOP.

integration#12 MED | backlog/tasks/task-503 - Option-1-on-the-report-page-bind-the-fitted-house-figures-once-card-B-task-495-lands-and-the-dev-re-run-has-run.md:74 | Fold-order collision with task-503 on the same files and pins; 132 has no dependency on 503.
- The 503 Files line shares with 132: report-page.json, page-text.json, report-presentation.json, report-v2.decl.json, web_landing.sample.json, 126_maxbld_surface_standard.md, report-page.logic.test.ts, report-page.ui.test.tsx, admin-report-preview-live, customer-report-read, report-record tests, and the report-page and report goldens.
- Shared pins both edit: :549 pend count, :707 KEYS, :775 and :776, the digit lock, the RECORD_FIELDS count (#7), the landing `common` fills (#1, #2), and the nbr flag lists.
- 132's own rule "whichever folds second re-runs the four generators" covers the generated files. It does not cover the hand pins, which must be re-pinned by the second folder. The plan's "both arms written" note for :549 and :707 is the right shape, but :775 is not written in both arms.
- Order 132-first: 503's :775 pin `['o1','o2','o3']` "not yet estimated" is stale for o3 (it becomes "Not yet evaluated").
- Order 503-first: 132 re-pins o3 only, as the plan says.

integration#13 LOW | backlog/tasks/task-374 - FIX.FOOTER-Web-report-footer-links-use-the-router-and-meet-the-44-px-target-D7-D8.md:22 | task-374's Files line IS on its card, which answers the plan's UNVERIFIED.
`Files: src/components/report/ReportPage.tsx`
- The card is still status RUNNING, but this tree already has the change: ReportPage.tsx:14 `import Link from 'next/link';` and the footer built through footerNode (:285-314). Its regions (footer, :240-251 on the old head) do not touch the unit tile row at :228.
- The retro note (card:68) adds src/tests/surfaces/site-footer-route.ui.test.tsx, which 132 does not edit.
- 132 does not list task-374 as a dependency though both write ReportPage.tsx. Collision risk is low: different regions. Cite lines in the plan are now verifiable (the unit tile row is at :228).

integration#14 LOW | backlog/tasks/task-485 - McReport-card-2-pictures-and-concept-images-main-image-concept-carousel-blueprint-link.md:1 | task-485 has no Files line, so the collision cannot be checked.
- The card is LATER with deps 125 and 126. The inner "Other roof form" block picture is owed to it by the 132 plan.
- It will probably edit report-page.json and the landing sample. Treat it as a later fold that re-runs the generators; its Files line should name the o3/o4 picture parts.

integration#15 LOW | scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json:152 | Landing o4 changes from a clone of o1 to the built o4 section.
`"from": "o1",` (the o4 entry; o4 carries `"scenario":"secondary_suite"`).
- A clone keeps the scenario string it is given and takes o1's section parts. The built section keeps its own scenario `house_with_secondary_suite/...`. The scenario ad that follows its option card (core.ts scenarioOf) matches by scenario.
- Check that the landing's ad placement for o4 is unchanged. I did not find a test pinning it; web-landing.logic.test.ts:394-403 is the check that must stay green.

integration#16 LOW | src/tests/customer-report-compute.logic.test.ts:203 | Not on the Files line and not named in the plan, but it reads the flags the producer adds.
`expect([computed.flags.nbr_read_o1, computed.flags.nbr_unread_o1]).toEqual([true, false]);`
- It reads only the nbr flags, so it stays green with twelve more flags. Listed as a reader, provably unaffected.
- The static-import allow-list at :261 applies to report-compute.ts only, not project.ts. It stays green.

integration#17 LOW | src/lib/report-projection/project.ts:35 | Importing the by-law catalogue JSON into project.ts is feasible; the bundle cost is small and the mobile app is not involved.
`import seed from '../../../scripts/seeds/logic_variables.json';` (582 KB, already imported by project.ts); catalogue is 122,992 bytes.
- seed-shas.ts:8 (`import catalogue from '../../../scripts/seeds/bylaw/layer3-catalogue.json';`) is the precedent, and root tsconfig has resolveJsonModule true.
- Importers of project.ts: consumer-lookup.ts, what-we-checked.ts, tracked.ts, report-compute.ts, report-record.ts, read-stored.ts, stored-page.ts. All are server modules (api routes and lib). No 'use client' file imports project, seed-shas, tracked, what-we-checked or consumer-lookup (I grepped src for the client-island list).
- mobile/ has no import of report-projection (grepped) and its tsconfig is excluded from the root one. The phone never reads the pairing: it only receives built tree parts.
- consumer-lookup and what-we-checked pull the catalogue into their routes for the first time (through project.ts). Marginal against the logic_variables.json already there.
- src/tests/report-projection-settings.logic.test.ts:26-46 reads project.ts text but only for 10.7639 and the window keys. It stays green unless the new code types those.
- project.ts must not type the by-law headline words: the word is data, as the plan says. The only literal needed is the prefix `headline:` (the engine's flag word, evaluate-l3.mjs:188 area).

integration#18 NIT | scripts/seeds/bylaw/layer3-catalogue.json:228 | The `fitted_family` key exists today as a top-level object, so the pairing key fits beside base, rows, outside, copies, totals, pitched.
- `headline_pairing` is absent today (task-130 lands it). `fitted_family` currently holds `base,rows,outside,copies,totals,pitched`.
- R0 should read the key through the same import path as project.ts. Keep R0 independent of task-130's fixture so it is red at the parent.

READERS OF WHAT THE PLAN MOVES (Files line = on the card's Files line; otherwise "provably unaffected" or an open item)

Moved files:
- report-page.json: readers core.ts, data.ts, project.ts, ReportPage.tsx (comment only), display-rules.ts (comment only), lot-view-rule.ts (reads `drawing.states`, unaffected), tracked.ts (reads o3 unit_count binding, stays: o3.row.units is kept), report-page-capture.ts, and tests report-page.logic, admin-report-preview-live, parcels-tracked.infra, parcel-lot-view, report-favourite, report-footer-date, report-honest-k2/k2b, user-input-provenance, increment5-fitted-family. The first group is on the Files line. The rest are provably unaffected except increment5-fitted-family (held by 508/130, named only for its report-page.json read; see below) and parcels-tracked.infra (reads the o3 unit_count part, which stays; it is a DB-class test, not run).
- report-page.schema.json: readers core.ts, data.ts, report-page-capture.ts (PAGE_FP_FILES), report-favourite test, the binding descriptors and census (text only). On the Files line, or unaffected (no hash of it elsewhere).
- page-text.json: seeds report-presentation.json. Readers seed-report-v2.mjs, admin-report-preview-live, report-honest-k2, report-checked. Files line, except report-checked and report-honest-k2, which are unaffected.
- catalogue-fields.json, seed-report-v2.mjs: readers report-generator-fields, report-generated-only.infra, report-generator-building-type-list, report-generator, mcfront-proof.infra, surface-validate (logic and infra), backlog-fold. On the Files line: seed, fields. The tests are re-pinned (generator-fields) or run only (the rest).
- report-presentation.json: FP_FILES input. Readers: ReportBinding.tsx, emit-mobile-surfaces.mjs (lifecycle texts only), mobile lotForm.ts and three mobile behaviour tests, placements-contract/ad-contract/binding-sources (name only), report-schema.mjs, many surface tests. On the Files line. emit-mobile-surfaces output is unaffected (it copies `states.lifecycle` only).
- report-v2.decl.json: FP_FILES input. Readers report-schema.mjs, report-fields.mjs, project.ts, data.ts, many tests. On the Files line (and the three docs/reference generated copies on the Files line). docs/reference/maxbld-report-v2.sample.json is a generated output of report-schema.mjs but carries no render flag; unaffected. docs/reports/generated/127-surface-registry.md names these files in descriptor text only; UNVERIFIED.
- project.ts and RECORD_FIELDS: readers report-record.ts, read-stored.ts, tracked.ts, consumer-lookup.ts, what-we-checked.ts, report-compute.ts. The count test (report-record.logic) is on the Files line. report-lot-size-rule and report-most-space build one row per RECORD_FIELDS entry with value 100, so they absorb new fields. Provably unaffected: they read generic loops.
- ReportPage.tsx: shared by admin (src/app/admin/report-preview/page.tsx:12), the landing (StaticBinding.tsx:80) and the web page. report-page.ui.test.tsx:108 locks that the source names no target, so the admin and PDF targets share the web tile (answers the plan's UNVERIFIED). Scanned by report-no-maths.logic.test.ts (dir list at :28): the new tile code must carry no number literal or arithmetic. On the Files line, except ReportPageToggles.tsx (#4).
- mobile ReportBinding.tsx: held by task-499 (dependency declared). Tests reportScreens.golden (Files line), reportPage.behaviour and reportScreen.mount.behaviour (read goldens and o1-o3 testIDs, unaffected). mobile/src/constants/reportPage.ts is not needed (the unit tile uses L.pill and L.tile).
- Landing sample: read by report-page-capture.ts, maxbld-landing.ts, web-landing.logic.test.ts, rule-lists.json (goldens exempt list). Files line; see #1, #2, #10, #15.
- Digit lock: admin-report-preview-live.logic.test.ts:217-262 and its closed key list in B2 (c). The new entries join it (on the Files line). Also report-shell-fields.logic.test.ts:80-82 (Files line). Its shell check allows digits for roles label and title only, so the three o3 title keys pass.
- Catalogue import in the page code: the files above (#17).

Other readers not on the Files line and not named in the plan: ReportPageToggles.tsx (#4, needs adding), report-images.json (inert, #7), parcels-tracked.infra.test.ts and tracked.ts (unit_count binding stays, o4 binds units_max not unit_count, so optionUnits stays null for o4 as the test at :632 expects).

Pre-commit generators that the C1b/C2 commits run (.husky/pre-commit:35-44): report-fields --check, report-schema --check, generate-surface-registry --check, rule-lists page --check. rule-lists page reads documents (specs), not report-page.json, so the plan's "C2 also" timing for it is right as long as the Spec 126 note lands in C2 only.

COLLISIONS (either fold order)
- task-508 RUNNING, task-130 LATER, task-499 RUNNING: declared dependencies, so they fold first. The 130 and 508 Files lines both include catalogue-fields.json, report-v2.decl.json, the schema trio, web_landing.sample.json and the goldens; 132 regenerates over them. No collision beyond the planned re-run.
- task-503: see #7 and #12.
- task-374: see #13.
- task-512: Files line is PageTableBinding.tsx, SurfaceRenderer, OpeningBinding, authPage, opening fixtures, brand images, app icons. No overlap with 132.
- task-485: see #14.

UNVERIFIED
- task-485's Files line (none on the card).
- Whether docs/reports/generated/127-surface-registry.md embeds counts or hashes from the report page files (the generator was not run).
- Metro bundling of the mobile app: no import path from mobile/ into project.ts was found, so none is expected.
- Whether parcels-tracked.infra.test.ts (DB-class, not run) builds a record with exactly the old 19 fields.
- The A0175/A0182 suite figures and the dev state of the rows (task-130 fixtures, GO-2).
- Whether the "unwritten" findings loop in admin-report-preview-live (:200-206) counts the new suite and pitched fields for lots whose rows are absent versus not_evaluated; C-4's "every bound key of the shown arm non-null" cannot hold on the in-memory suite rows (not_evaluated, no share cell), so a planted lot is required, as plan R5 assumes.

STATUS: DONE
