# Seat: integration: task-269 plan (PLAN-269-v5)
Saved by: the orchestrator, from the seat's hand-back message, verbatim. The seat ran as a read-only agent and wrote no file in the repo; no word of the findings below is the orchestrator's.


Basis: Board head 22856feed (wf2/board). I read the plan and its Files line from `backlog task view task-269 --plain`. I also read the migrations folder, `scripts/validate-migration.js`, the `~/Buildo-scratch/ids` ledger, Spec 114, `supabase/tests/rls_class_*.test.sql`, and `tool-gate.ts`, `report-page.ts`, `report-compute.ts`, `project.ts`, `read-stored.ts`. I also read `SurfaceRenderer.tsx`, `ReportPageHost.tsx`, `ReportBinding.tsx`, `ParcelShelf.tsx`, `emit-mobile-surfaces.mjs`, `converted-surfaces.json`, `static-page(.schema).json`, `bindings.json` and the pinned tests the plan names. I read `maxbld-web.ts` through the worktree file, not `git show`. The only difference is the local phone-test line (`MAXBLD_WEB_LIVE` true instead of false), which I did not use. I ran `files-line-check.mjs`, `rule-lists.mjs resolve` and read-only psql on the test stack. I did not run tests, generators, migrations or any timing. I skimmed FINDINGS-PLAN.md, and the ids-ledger finding (plan-compliance #3) is already there, so I add only fresh evidence.

## Checked and clean
- `node ~/Buildo-scratch/panel-tools/files-line-check.mjs task-269` reports 93 entries and `RESULT: no stop`. Every new path is marked "new (not on disk yet)".
- `rule-lists.mjs resolve` refuses when run bare, because it wants `--files`. With the Files line passed (`resolve --files "<line>" --type build --letter 1-2`) it returns exactly the plan's 11 lists, with `unmatched: []`.
- Migration 335 is the next free number. `ls migrations` ends at 334, the test DB `schema_migrations` tops out at 334, and no sibling worktree has a 335 or 336 file.
- `parcels(parcel_id)` is `UNIQUE` (`parcels_parcel_id_key`) and is `character varying`. The FK target the plan names exists.
- The helpers exist with the signatures the plan assumes:
  - `tool-gate.ts:11` `parcelToolAccess(db, ctx)`.
  - `report-page.ts:40` `pageForVerdict`, `:56` `readCustomerPageResponse`.
  - `report-compute.ts:74` `computeCustomerPageResponse`, which re-reads config and the two lookup tables on every call (`:84-91`).
  - `read-stored.ts:60` `readStoredPage`.
  - `project.ts:193` `projectStoredPage`, `:133` `pageOptions`.
  - `format.ts:14` `PAGE_RULES` includes `area_sqft_m2_dot`.
- The shelf already has the Tracked Lots tab (`ParcelShelf.tsx:30`, `tracked: Bookmark`). `parcel-tool/tracked.tsx` exists and `contract_parcels_tracked.descriptor.json` exists. `mobile_tracked_lots` is in `parked` (`converted-surfaces.json`), so un-parking it is real.
- `entitlement_per_min` is read by `readSearchSettings` (`entitlement/route.ts:52`). It is not used by `lot-size/route.ts`, which uses `user_lot_size_entries_per_day`. Reusing `entitlement_per_min` is therefore a choice, not "the lot-size pattern".
- The plan's pins exist at the cited lines, and the Files line covers each:
  - `surface-conformance` :248, :270 and :404 (`converted 20 / parked 8`, `20 surfaces, 118 goldens, 479 strings`, `[17,8,30]`).
  - `nav-tab-switch` :35, `rule-lists-table` :76 (`EXPECTED_UNROUTED`), `non-null-assertion-comment` :44, `report-fields` :76-77, `parcel-tool-meter` :236.
- The sweep needs no code. Rows go through the FK cascade from `auth.users`, as `parcel_user_inputs` does in `job_offboarding_sweep_30day.descriptor.json:134-143`.

## in#1 HIGH: Regenerating the schema touches 4 files the Files line omits, and pulls in unrelated drift
`npm run db:generate` is `drizzle-kit introspect` (`package.json:18`). It writes to `src/lib/db/generated/`, which tracks five files: `schema.ts`, `relations.ts`, `0000_living_the_initiative.sql`, `meta/0000_snapshot.json` and `meta/_journal.json`. The Files line lists only `schema.ts`. `schema.ts` is also stale. `git grep` finds 0 matches for `parcel_user_inputs` (migration 305), `lot_view_settings` (325) and `media_assets`, and the last regeneration was 2026-11-11 (2ce28d6d0). A regeneration after 335 will add those three tables' drift to the diff. The drizzle config defaults to `localhost:5432/buildo`, so the test stack on port 55322 needs `DATABASE_URL` set (I did not open any env file).
Smallest change: add `src/lib/db/generated/relations.ts`, `0000_living_the_initiative.sql` and `meta/` to Files. Say that regeneration also brings in the 305/325/329 drift. Say which `DATABASE_URL` the D2 rehearsal uses.

## in#2 HIGH: The RLS wording conflicts with Spec 114 and its pgTAP suites, which are not in Files
The plan says "RLS on; select own rows only". Under Spec 114 §2 (`114:52-56`), Class A is a closed list of 12 named tables and everything else is Class B: RLS on, zero policies. `supabase/tests/rls_class_b.test.sql` carries a "no policy" guard. Migration 303 added `usage_events` to Class A by a dated Spec 114 note, plus edits to `rls_class_a.test.sql` (plan 77) and `src/tests/migration-303-parcel-tool.infra.test.ts`. The plan has an M7 note for 114, but `supabase/tests/rls_class_a.test.sql` and `rls_class_b.test.sql` are not in Files. T1 names no pgTAP.
Smallest change: either ship Class B with no policy (`parcel_user_inputs` precedent, `114:65`, since the server reads through the owner connection anyway), or rule it Class A. If Class A, add the `114` dated note and `rls_class_a.test.sql` to Files and to T1.

## in#3 HIGH: Step 1's measurement is not runnable as written, and the pick needs numbers the producers drop
- The plan names no command. The switch is a source constant (`maxbld-web.ts:19`, false at HEAD; it is true only in this checkout's phone-test edit). "Switch on" therefore means editing committed code.
- The compute path is called as a function (`report-compute.ts:74`) and dynamic-imports `scripts/lib/compute/*.js` from TS under the `@/` alias. There is no CLI entry and no `tsx` script.
- Of 496,536 parcels, only 1,921 have stored rows (`parcel_maxbld_scenarios`), so no-stored-row lots are plentiful. That part of the plan holds.
- Both producers return only `pageForVerdict(...)`, which is `PageResponse.values: Record<string,string>`, already formatted ("2,670 sq ft · 248 m²", `project.ts:70,193`). "Largest option" needs numerics, so the plan's "expose the projected result once" must also expose the numeric rows or lineage. It is not just a rename. The plan allows `project.ts` only "if a small export" is needed, and this is more than that.
Smallest change: name the harness (a read-only script path in Files, or the vitest-free route call) and how the switch is flipped for it. State that the refactor returns `{response, lineage, rows}`.

## in#4 MED: The route gate is missing from S2 and section 6
`lookup` and `lot-size` call `parcelToolAccess` and answer 403 before any parcel DB work (`tool-gate.ts:5-7`). S2 lists only the rate limit, and section 6 says "scoped to signed-in user". T3 expects a 403 with no stated cause. Without the gate, a no-plan session reads the report-gated sizes.
Smallest change: add to S2 "session, then `parcelToolAccess`, then rate limit, as `lot-size/route.ts`". Decide whether `needsTrade:false` applies (`entitlement/route.ts:42` uses it).

## in#5 MED: The prereg and migration ids are unclaimed, and the prereg round is unnamed
`~/Buildo-scratch/ids` has no `mig-335` (the folder ends at `mig-334`). It has no `MF-51` folder, which is expected for an existing row. Its rounds run `round-163..207` plus `round-loop1-73..85`. The plan names `prereg-MF-51-1.json` but no round number. `ids/check.mjs` fails on both an unclaimed `mig-335` and an unclaimed round. The ledger also holds a stale `mig-332` claim (lane NOW-B) with no file on disk, so 335 is safe but a gap exists.
Smallest change: add "claim `mig-335` and round 208 in `~/Buildo-scratch/ids` before the first commit" to D1 or step 1.

## in#6 MED: The closed lists and static-page schema are not in Files
`SurfaceRenderer.tsx:31` `ICONS` has no ChevronRight or Trash2, and `action()` (`:120-156`) is a closed switch with a `never` default. The plan's M3 covers both. But the page-table path (`static-page.json` `screens.<id>`, copied into the slice at `emit-mobile-surfaces.mjs:110`, the Account/wall/semi precedent) uses `static-page.schema.json` enums for icon (`:524`, 3 values) and action (`:535`, 8 values). The Files line has neither `static-page.json` nor `static-page.schema.json`. The plan says TrackedBinding builds the tree itself, so the slice `page` is optional (`screens[id] === undefined` is allowed). If rows are used, both files are needed. The plan does not say which route it takes.
Smallest change: state "hand-built tree, no `screens` row", or add both files. Also the new action data keys (`parcelId` on `remove_lot`) need `non_display_keys` in `bindings.json`, which is already listed.

## in#7 LOW: Nearby CoA has no named source
`neighbourhood_id` exists on `coa_applications` and `parcels`. The only existing query is admin-side (`src/lib/admin/parcel-lookup.ts:574`, `fetchCoaProjects`). The plan names no customer helper. The "approved" decision values and the address-publishing rule are not defined, and T2's "four nearby cases" need them.
Smallest change: name the statement in `tracked.ts` and the `decision` values that count as approved.

## in#8 LOW: The Track button's home is the back tree
The report top bar is `backProps(Boolean(address))` (`ReportBinding.tsx:454`), rendered at `ReportPageHost.tsx:71`. `ReportActions` and `REPORT_UI_CLOSED` live in the same file, so the button is a change to a shared closed list. This is covered by Files (ReportBinding, ReportPageHost, `[parcelId].tsx`), but M6 does not say so.

## Not verified
- Whether the four statements per lot or the compute time hold: I measured nothing.
- Whether `drizzle-kit introspect` runs against the test stack.
- The pgTAP run, and the contents of the generated 127 registry after a regeneration.
- Whether any test other than the ones listed counts `ICONS`, converted or parked.

STATUS: ready
