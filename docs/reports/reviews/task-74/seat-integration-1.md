# Seat: integration: task-74 plan (PLAN-74-v1)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.

Read-only. I read the plan whole and the three cards' Files lines. I did not read context-r1.md in full. I ran no tests and no capture or generator tools. I checked 20 path:line citations; 18 hold, and the two misses are NIT#1 and the P:75 pointer already marked STALE in the plan.

### integration#1 HIGH: The proof file and the red evidence sit outside the Files line, so the commit will be refused
Evidence: the plan's step 1 names `docs/reports/red-evidence/task-74/restamp-fingerprint-only.txt` and step 2 keeps the L4 "planted `<=`" run "as red evidence". `scripts/hooks/check-task-files.mjs:70` allows only `isTask(f) || f.startsWith(\`docs/reports/reviews/${id}/\`) || f.startsWith('docs/reports/lanes/')`. `docs/reports/red-evidence/task-74/` does not exist, and no plan path starts with `docs/reports/red-evidence/`.
Why it matters: the 105-golden restamp is meant to be proved by that file. The hook refuses a commit that carries it, so the proof cannot land.
Smallest plan change: add `docs/reports/red-evidence/task-74/` to the Files line (44 paths), or move the proof under `docs/reports/reviews/task-74/`.

### integration#2 MED: "No number is sent" holds for the page response only
Evidence: `src/lib/parcels/consumer-lookup.ts:37` has `'lot_size_sqm', 'lot_size_sqft',` in `CONSUMER_HEADLINE_COLS`. The withheld list (:50-) does not contain them, so :108-112 still sends the raw value in the lookup `parcel.areas`. `src/app/api/parcels/lookup/types.ts:92` has `areas: AreaHeadlinesSchema`. `report-v2.decl.json:64` declares `parcel.areas.lot_size_sqm`.
Why it matters: an API reader still receives 22,820 m2 for a lot the page calls not evaluated. I found no UI consumer of `areas.`, but the plan's "no number … on every customer read" is wider than what it builds.
Smallest plan change: add one sentence to section 8 or section 10. Say the legacy `parcel.areas.lot_size_*` stays out of scope (or name it as a question), and add `consumer-lookup.ts` to the OFF-by-scope list.

### integration#3 MED: The plan's open item on metering has an answer in the code, and the plan's stated reason is wrong
Evidence: `src/app/api/parcels/lookup/route.ts:125` has `!hasEvaluatedOption(body.parcel)) meter = 'not_evaluated'`. `consumer-lookup.ts:66-70` reads only the legacy `costMenu` totals. `src/tests/parcels-lookup-page.logic.test.ts:176` says "the meter still keys on the legacy payload … a served page is NOT what counts".
Why it matters: the projection result (including the new reason) does not reach the meter. UNVERIFIED item 5 says "true today for not_in_engine_population". It is true because of the withheld legacy menu, not because of the projection. When MB-44 or MB-94 flips that pin, out-of-window lots become countable unless the meter reads the shown options.
Smallest plan change: replace UNVERIFIED item 5 with this finding. Add `route.ts` and `parcels-lookup-page.logic.test.ts` to the OFF list as readers that stay unedited.

### integration#4 MED: A restamp rebuilds the trees, so "fingerprint only" must be proved by byte diff, not by the tool's own output
Evidence: `scripts/surfaces/report-capture.ts:30` rewrites `rendered_tree: buildTree(g.response_fixture, reportCtx)` as well as the fingerprint. `report-page-capture.ts` does the same with `buildPage`, and it also rewrites `props/*.mobile.json` and the landing sample. The fingerprint is `sha16` of whole-file bytes of 5 files (7 for page goldens): `report-checks.mjs:22-28,35`.
Why it matters: a real tree change would be hidden by the restamp. The task-411 precedent proves "other changes: 0" by comparing every byte except the `fingerprint` object against the base. The plan says only that the proof file "must read other changes: 0". The sample's base must be card 9's folded tip, not the old one.
Smallest plan change: state that method in step 1. Run `--check` before and after, diff against the post-474 tip, and cover `props/` (480's folder) and the sample.

### integration#5 LOW: `seed-report-v2.mjs --write` writes four files, and the plan expects one to move
Evidence: `seed-report-v2.mjs:21` says "regenerate the four files". The write loop is at :690-694. The `status_text` line at :600 is generator source, not part of the `inputs_sha256_16` list (:540). `report-v2.decl.json` should therefore not move, which matches the plan.
Why it matters: if the catalogue-fields or rulings files have drifted, `--write` rewrites them. They would be off the Files line, and `report-v2.decl.json` is a fingerprint input.
Smallest plan change: run `seed-report-v2.mjs --check` on the tip before editing, and say that in step 1.

### integration#6 LOW: The ordering note omits that 474 changes the capture tool the plan runs
Evidence: 474's branch diff against wf2/board shows `scripts/surfaces/report-page-capture.ts` changed (+27, adds `illustrative` to `captureLandingSample`), plus `mobile/__tests__/reportScreens.golden.test.ts` and `web_landing.sample.json` (112 lines). Both capture files are on 474's Files line.
Why it matters: the plan's "land after 474 folds" is correct and necessary. A restamp run before the fold would stamp the sample with the old tool and conflict on the sample. The plan gives only the sample as the reason.
Smallest plan change: name `report-page-capture.ts` as the reason for the order.

### integration#7 NIT: Two pointers are off
Evidence: SITTING.md option (a) is at line 42, not 41 (`grep -n` gives `42:- (a) Outside the bounds the customer page…`). `project.ts:75` is just `}`. The plan marks the P:75 pointer STALE but does not give the line 42 correction.
Smallest plan change: cite SITTING.md:42.

## Verified claims
- **Counts:** 105 goldens is right: 72 + 32 + 1.
  - 72 is 18 states x 4 targets in `src/tests/fixtures/surfaces/report/`, excluding `states.json`.
  - 32 is the top-level files in `src/tests/fixtures/report-page/` (33 entries minus `props/`), and they match the 32 named on the Files line.
  - 1 is the sample (`report-presentation.json` hash at `web_landing.sample.json:1996`).
  - The plan's Files line has 43 paths.
- **Fingerprint inputs:** the 5 files in `FP_FILES`, plus `report-page.json` and `report-page.schema.json` for page goldens (`report-page-capture.ts:24`).
- **`props/` goldens:** `props/*.mobile.json` carry no fingerprint (0 matches), so they do not need a fingerprint change. The capture tool still rewrites them.
- **Mobile:** nothing moves. `emit-mobile-surfaces.mjs:123` reads only `states.lifecycle` from `report-presentation.json`, and no mobile generated slice or mobile golden copy names `report-presentation`. `status_text` is read only at `src/lib/surfaces/report/core.ts:69`.
- **web_landing goldens:** the web_landing goldens in `src/tests/fixtures/surfaces/web_landing/` carry no report-presentation fingerprint. Only the sample moves.
- **Overlap:** I computed prefix overlap of the 43 paths against each card's Files line.
  - task-479 shares only `.cursor/MCFRONTEND-QUEUE.md`.
  - task-480 shares only that file. Its `props/` entries are outside the plan.
  - task-474 shares the queue, Spec 126, `src/tests/fixtures/surfaces/report/` (through its `src/tests/fixtures/surfaces/` entry) and the sample.
  - All three match the plan's statement.
- **Spec 126 hunks:** 474 adds 8 lines to Spec 126, the plan adds one note near :809-811, and I did not diff the positions.
- **Tracked Lots:** `src/lib/parcels/tracked.ts:117` skips options whose `shown_as` is not `shown`. The new rule therefore blanks the size on those rows with no code change.
- **Closed list:** no schema or test closes the reason list. `report-tree.schema.json:133` uses the open pattern `not_evaluated:.+`. The only pin is `engine-inputs-bind.logic.test.ts:36-38`, which is the pattern L8 copies.
- **Digit scan:** the digit scan (B2) reads only the `page` block, so a `status_text` sentence is not scanned and L1 is the only no-digit guard.
- **Records:** records store engine rows, not responses (`report-record.ts:85-130`), so applying the rule at read time is sound and no stored record goes stale.

## File list (RR-0570)

| path | what it reads or pins | on the Files line |
|---|---|---|
| src/lib/report-projection/project.ts | the projection: option loop :242-251, lineage flag :304, `LOT_SIZE_PLAUSIBLE_M2` :89 | yes |
| src/lib/report-projection/read-stored.ts | calls `projectStoredPage` (:150 admin, :172 customer record) | no (reader, unchanged) |
| src/lib/parcels/report-compute.ts | on-demand compute, `projectStoredPage` :109 | no (reader) |
| src/lib/parcels/report-record.ts | record write from engine rows; `RECORD_SHAPE_SHA` unchanged | no |
| src/lib/parcels/report-page.ts | builds the page view the phone and web receive | no (reader) |
| src/lib/parcels/tracked.ts | reads `lineage.options[].shown_as` (:117) | no (reader; moves by behaviour) |
| src/lib/admin/report-preview-live/stored-page.ts, src/app/admin/report-preview/page.tsx and goldens.ts | admin lineage; imports the web goldens | no (readers) |
| src/lib/surfaces/report/core.ts and data.ts | `status_text` lookup :69; `not_evaluated` handling :562 | no (reader) |
| src/lib/parcels/consumer-lookup.ts | search-card window :228; legacy `areas.lot_size_sqm` still sent (integration#2) | no (see #2) |
| src/app/api/parcels/lookup/route.ts | meter keyed on the legacy payload :125 (integration#3) | no |
| src/lib/parcels/what-we-checked.ts | loading-screen "Lot:" line; out of scope (Q3) | no (scoped out) |
| scripts/surfaces/_schema/seed-report-v2.mjs | generator; `status_text` :588-601, write loop :690 | yes |
| scripts/surfaces/_schema/report-presentation.json | generated registry; `status_text` :16-28; fingerprint input of the 105 goldens | yes |
| scripts/surfaces/_schema/report-v2.decl.json, report-tree.schema.json, ad-contract.json, binding-sources.json | other fingerprint inputs; none expected to move | no |
| scripts/surfaces/_schema/report-page.json and report-page.schema.json | `lot.size` :1813 and `sheet.record` :1947 (fields not sent); page fingerprint inputs | no (unchanged) |
| scripts/surfaces/report-capture.ts, report-page-capture.ts, report-checks.mjs | restamp tools; `FP_FILES` | no (run only; 474 edits report-page-capture.ts) |
| src/tests/fixtures/surfaces/report/ (72 goldens) | fingerprint only | yes |
| src/tests/fixtures/report-page/ top level (32 goldens) | fingerprint only | yes, all 32 named |
| src/tests/fixtures/report-page/props/*.mobile.json | rewritten by the capture tool; no fingerprint, no change expected | no (480 owns the folder) |
| scripts/surfaces/parcel_product/F06/surfaces/web_landing.sample.json | fingerprint line only; 474 also edits it | yes |
| src/tests/surfaces/report-golden-parity.logic.test.ts | fingerprint freshness :77-83 | no (must stay green) |
| src/tests/admin-report-preview-live.logic.test.ts | :382-399, :461-464, lot-size checks :318 and :336 | no (stay green) |
| src/tests/surfaces/engine-inputs-bind.logic.test.ts | reason sentence pin :36-38 | no (stay green) |
| src/tests/report-projection-settings.logic.test.ts, consumer-parcel-lookup.infra.test.ts, control-panel.logic.test.ts | window pins | no (stay green) |
| src/tests/customer-report-read, customer-report-compute, report-record, parcels-tracked.infra tests | projection callers with lots of 395.6 and 400 m2 (inside the window); none uses an out-of-window lot | no (stay green) |
| src/tests/parcels-lookup-page.logic.test.ts | meter pin :176 | no |
| mobile/ reportPage, reportScreen.mount and reportChecked tests, ReportBinding.tsx, lotForm.ts | read `report-presentation.json` lifecycle and page text only | no (unchanged) |
| mobile/src/generated/surfaces/* and mobile/__tests__/fixtures/surfaces/* | do not embed `status_text` | no (unchanged) |
| docs/reference/maxbld-report-v2-schema.md | generated by `report-schema.mjs` | no (see UNVERIFIED) |
| docs/specs/02-web-admin/126_maxbld_surface_standard.md | 11a.3 note | yes |
| scripts/seeds/logic_variables.json and docs/reference/logic-variables-registry.md | seed descriptions (Q4) | no (scoped out) |
| docs/reports/red-evidence/task-74/ | proof file and L4 evidence | NO (integration#1) |

## UNVERIFIED
- The golden-25 lot range of 156.63 to 947.38 m2 (I did not read the golden-25 lot data).
- Whether `report-schema.mjs --check` stays clean after the registry edit. Task-411 also regenerated `docs/reference/maxbld-report-v2-schema.md`, and its line 216 mentions `status_text`.
- Whether editing Spec 126 leaves `docs/reports/generated/127-surface-registry.md` stale. 474's diff regenerates it and `rule-lists-by-kind.md`, but its other changes could explain that. `rule-lists-by-kind.md` has no `126_maxbld` entry, so it should not go stale from this edit.
- How the web or phone renderer treats a missing `lot.size` or `sheet.record` (L3 and L7 would settle it).
- Whether `seed-report-v2.mjs --write` is clean today (see integration#5).
- Whether task-480's later `props/` edits conflict with a restamp that rewrites them.
- 1,923 versus 1,926 lots over the upper bound. No database was read.
