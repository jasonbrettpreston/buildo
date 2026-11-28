# Review context for task-269 (LS.4) written 2026-11-28 by backlog-brief.mjs (round 1)

## Task
task-269 LS.4 MF-51 v1 tracked lots: list, API, track toggle, latest nearby approval (no...
status: WAITS · milestone: m-2 · assignee: @lane · labels: 1-2, plan:LS.4, evidence:planned, comp:PAN, comp:FIVE, comp:SC, comp:STAT, comp:BLD, comp:HS, comp:BYL, comp:STO, McApp

## Description
Full title: LS.4 MF-51 v1 tracked lots: list, API, track toggle, latest nearby approval (no alerts); plus the rebind of the tracked-lots contract to the Layer 3 headline (gap T01), which waits MB-38 and the ST-6 classification + ; the two Tracked Lots values are stored when the lot is tracked (ST.P1, trigger 2); the list route and TrackedLotRow bind the record, replacing the legacy columns at TrackedLotRow.tsx:8 (MF-51 plan.v2 line 58 superseded); a stale row shows "updating" (ST.P3), never a legacy column

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 2 days

Plan text at the snapshot: WAITS (queue)
landingPush: launch (see PUSHES.md)
slicePart: launch: tracked lots
planNote: storage-policy: title + ; the two Tracked Lots values are stored when the lot is tracked (ST.P1, trigger 2); the list route and TrackedLotRow bind the record, replacing the legacy columns at TrackedLotRow.tsx:8 (MF-51 plan.v2 line 58 superseded); a stale row shows "updating" (ST.P3), never a legacy column (Tracked Lots has no screen (REPORT.md table 1 C5))
planNote: storage-policy: dependsOn L.5,ST.P1,ST.P3 (needs the producer and the updating state; no migration of its own (the record table comes with L.5b, shipped at push 12))
who (plan text): lane

## Acceptance criteria
- #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)

## Implementation Plan
Planner: Cairn-Plan-269
Plan id: PLAN-269-v5 (replaces v4; folds RR-0535 to RR-0539. v5 changes wording only: Q-A and Q-B are ruled by RR-0539, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2780-2782, operator verbatim "Recommendations accepted."; the fold was made by the orchestrator on 2026-11-28 as a mechanical step, five lines, nothing else changed)
Card: task-269, McApp card 3, "saving a lot" (queue row MF-51)
Read at: /Users/brettpreston_macmini/Buildo-wt-mcapp271, branch wf2/mcapp271, head 0184bc9dd; board /Users/brettpreston_macmini/Buildo-wt-board
Governing design: "MaxBLD Small Pages" v8 Daylight, frame 14 Tracked Lots (tracked-lots.html, read whole)

#### 1. Rules quoted

Operator (`~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md`):
- RR-0538 (:2775): "1 A, 2, your reco eith A or C 3. Yes view report - but brand it!" Read as: before a favourite exists the row shows the largest option's number, labelled with that option's name; the number's source is A or C at the orchestrator's recommendation; each row carries a "View report" label with the report's branding.
- RR-0537 (:2770): "For me - we list the favorite - but the issue with the page is its not clear these are the reports. We list the favorite when it arrives as a function in the report (heart it) - this should be a function of the report - add to the next incrment - display it here. The only missing piece in the tracked lots - we have the last project which is good - but we are missing the summary number for the favorite scenario of how much COA is up for that build."
- RR-0536 (:2766): "Q4 approved." The three sentences stand as written: "We couldn't remove <address>. Try again." / "We couldn't track this lot. Try again." / "1 tracked lot".
- RR-0535 (:2761): "Q0 A Q1 A Q2 A ..." Own table; the new file, two icons and four actions approved; the report button reads "Tracked" and tapping does nothing.
- RR-0534 (:2756): "on the landing page we have a different icon that is better - let's use this icon". The orchestrator checked it is the same drawing as the `bpr-mark`.
- RR-0533 (:2751-2753): "What happened to the old arifact with the saved lots - this new version is missing most of the key items".
- RR-0497 "Saving the lot is the same functionality (Mcapp)"; RR-0500 "2. build now."; RR-0501 "four mega tasks for McApp".
- Standing: "design for launch scope ...; the approved mock governs; build with existing components; nothing faked."

Mock and its rulings (`~/Buildo-scratch/mcfrontend/small-pages-v8/DECISIONS.md`): :59 operator "2 y"; :63 item 9, favourite: "yes, a read-only line; MF-55 adds it to the GET with its write path. Drawn on row 1 as "Your favourite: <option title>""; :64 New mark is MF-59; :65 one green #1a7340; :75 B3; :83 B11 labels kept; A13; A27; A35. Mock note (tracked-lots.html:464): "The row is a link to the report; remove = DELETE at once, no undo (D-9 a)". Mock state 3 note: "null size → em dash, never 0."

Brand (`~/Buildo-scratch/mcfrontend/brand/README.md`, "Final as of 2026-11-11 (the operator chose option C)"; copied into tracked-lots.html:12-37 as "brand lockup (R-D1)"):
- "Always use the full name "The Building Possibilities Report". Do not shorten it, stack it, or set it in other weights."
- Form 2, top bar: "the 32 glyph shown at 28 px, plus the full name at 14.5 px on one line."
- Form 3, inline: "name only, **no mark**. Use it in running text ... It inherits the surrounding size; weight 600." Minimum 14 px.
- Mark: "16 px minimum, and use the file made for that size range"; `house-mark-32.svg` is for "24 to 47 px". "Clear space around the mark tile: at least 25 % of the tile width". "Do not recolour the mark". ""Report" amber text #9a4a07".

Old plan, stays ruled (`~/Buildo-scratch/mcfrontend/MF-51/`): D-1 a, D-2 a, D-9 a; D-3, D-4, D-5, D-10 a, D-12, D-13, D-14, D-15; D-A a (Spec 126:1134); panel-v2 icons, ScrollView, no cap.

Specs: Spec 126:1061; Spec 136 fe.38 (:145), which names only legacy parcels columns; the MF-51 note of 2026-11-20 (.cursor/MCFRONTEND-QUEUE.md:393); McStorage doc-16:100 "the list route and row bind the stored record"; parcel-lookup.ts:196 (no new setting without a ruling).

#### 2. Facts found

- No `user_tracked_lots` table and no `/api/parcels/tracked` route. Next migration id 335.
- The phone page is a hand-built stub; the surface is parked.
- The report's per-option size is worked out today. The phone report calls `GET /api/parcels/lookup` (useParcelLookup.ts:49), which asks the stored read (lookup-flow.ts:123) and on a miss the one-lot compute (:127). Nothing is stored when a report opens (report-compute.ts:9).
- The report has three options (report-page.json): o1 detached house pitched roof ← `gfa_pitched_m2`, o2 flat roof ← `gfa_flat_m2`, o3 houseplex ← `gfa_max_m2`. Each has a title the report shows.
- The CoA size has no source: the report's "Can you build bigger?" answer is pending, "coa_status / coa_gfa_sqm: no report field declared".
- The formatter has the mock's form: `area_sqft_m2_dot` → "2,670 sq ft · 248 m²" (format.ts:44-45).
- Both producers answer nothing while the live switch is off (report-page.ts:57, report-compute.ts:75); committed value is off.
- Timing on record (doc-16:101): "Reads: SQL median 154 ms, cold max 467 ms (MEASURED)"; one-lot compute "T = 10.9 s" or "T = 0.24 s", load "UNMEASURED". lookup-flow.ts:120: "the compute can take many seconds".
- The stored read is four statements per lot (read-stored.ts:60-73). The compute re-reads its config and two lookup tables on every call (report-compute.ts:84-91).
- The record writer (task-265) is LATER at the launch gate.
- The phone draws the report mark nowhere today and has no string "The Building Possibilities Report". Spec 117 has no lockup section; the lockup rules live in the brand README.
- The 24–47 px mark is a white rounded tile with a hairline, an amber lot diamond and a gable house: one rounded View and four straight-edged shapes. The renderer's existing View and SvgPolygon draw it. Every colour except the two amber lot shades and the house shade has a phone token.

#### 3. Frame 14, every element and state

| # | Element (mock state) | Disposition | What the phone shows |
|---|---|---|---|
| 1 | Top bar title "Tracked Lots" | As mocked | Heading role |
| 2 | "Manage" in the top bar | As mocked | Shown when the list has rows |
| 3 | Count line | As mocked | "3 tracked lots · Toronto, ON"; "1 tracked lot" for one (RR-0536) |
| 4 | Row links to the report, chevron | As mocked, plus "View report" (RR-0538) | See section 4, M2b |
| 5 | Address, bold, heading role | As mocked | |
| 6 | "Max build 2,670 sq ft · 248 m²" | As mocked where the report has a number (RR-0538 "1 A") | The size of the row's option. Until a favourite exists, the row's option is the largest shown option of that lot's report. Once the heart exists (MF-55, next increment; RR-0537), it is the favourite. No shown size: "Max build —" |
| 7 | "Max CoA build 3,122 sq ft · 290 m²" | Honest state: mock state 3, em dash | The CoA size for the same option as row 6 (RR-0537 "the summary number for the favorite scenario"). Today "Max CoA build —" on every row: the report has no CoA size. Source when it arrives: the report's "Can you build bigger?" field for that option (L.5, task-258) |
| 8 | "Your favourite: Detached House (Pitched Roof)" | Split: the line's place is built now; the favourite itself is MF-55 (DECISIONS item 9; RR-0537) | Until a favourite exists the same line names the option the numbers belong to: "Largest option: Detached House (Flat Roof)" (Q-A, ruled as proposed, RR-0539 :2780-2782). With a favourite: "Your favourite: <name>", as mocked. No shown size: the line is absent |
| 9 | "Latest nearby CoA approval" + green pill | As mocked | RR-0537: "we have the last project which is good" |
| 10 | "None on record" | As mocked | |
| 11 | "Address not published · 2 Sep 2026" | As mocked | |
| 12 | "Not checked for this lot" | As mocked | |
| 13 | "New" pill (state 2) | MF-59 (item 10; task-270) | Not drawn |
| 14 | Manage mode: "Done"; rows not links; "Remove" | As mocked | "View report" and the chevron are hidden in Manage, since rows do not open there |
| 15 | "Removed <address>" + "Dismiss" | As mocked | Remove fails: "We couldn't remove <address>. Try again." (RR-0536) |
| 16–19 | Empty: place line, illustration, words, "Search an address" | As mocked | Illustration with existing parts; corner rounding and round shrubs differ slightly |
| 20 | Loading rows | As mocked | |
| 21 | Error + "Try again" | As mocked | |
| 22 | Offline line | As mocked | |
| 23 | Tab bar | As mocked | Built by card 2 |
| 24 | Focus order | As mocked | |
| 25 | State 10, web | McWeb (W7) | |
| 26 | Dashed underlines, design note | Mock annotation | |

Row line order follows the mock: address; Max build; Max CoA build; the option line; nearby approval; then "View report".

#### 4. The change, in build order

Step 1, before anything else: the measurement (section 7). The builder reports the times to the orchestrator and waits for the word to go on before starting the phone work.

C0. Own table `user_tracked_lots` (ruled, RR-0535).

D. Database job
- D1. `migrations/335_user_tracked_lots.sql`: user_id (FK auth.users, cascade), parcel_id (FK parcels(parcel_id), cascade), created_at, `jurisdiction text NOT NULL DEFAULT 'Toronto, ON'`, `favourite_scenario_key text NULL`, primary key (user_id, parcel_id), index (user_id, created_at DESC). RLS on; select own rows only.
- D2. Rehearsal on the test stack, the operator's typed GO, `npm run db:generate`.

S. Server
- S1. `src/lib/parcels/tracked.ts`: list, add, remove. Per lot the list returns `parcelId`, `address`, `optionName`, `maxBuild`, `maxCoaBuild`, `nearbyCoa { status, address, date }`, all server display strings, plus `count` and `jurisdiction`.
  - The row's option: among the report's options that are shown and have a size, the one with the largest size; a tie goes to the earlier option in report order. `optionName` is that option's title exactly as the report shows it. `maxBuild` is its size through `area_sqft_m2_dot`.
  - Source (Q3 A): the report's stored read first; on a miss the one-lot compute. The compute is refactored to expose its projected result once (`report-compute.ts`, `report-page.ts`); no formula is copied.
  - Bounds: at most three lots worked on at once; the compute's config and lookup tables are read once per list load, not per lot; each lot has a time limit and the whole list has a time budget. A lot that runs out returns `optionName` and `maxBuild` null for this load (the row shows the dash) and the list still answers. The limit values are fixed after the measurement; they are code constants, not new settings.
  - `maxCoaBuild` is null today. No legacy parcels column is selected. The list never calls the meter.
  - MF-55 later: when `favourite_scenario_key` is set, the row's option is the favourite and a flag tells the phone to use "Your favourite:". Not built here.
- S2. `src/app/api/parcels/tracked/route.ts` GET, POST, DELETE in the lot-size route pattern; rate limit reusing `entitlement_per_min`. POST twice is one row; DELETE absent is 200.
- S3. Three contract descriptors. S4. Sweep job descriptor and Spec 115 name the table.

M. Phone
- M1. `useTrackedLots.ts` becomes real: key `['parcel-tracked']`, strict schema, add and remove mutations that refetch.
- M2. New `mobile/src/components/surfaces/TrackedBinding.tsx` (approved, RR-0535): the page tree for states 1, 3, 4, 5, 6, 7, 8, 9 from existing parts; words from the generated slice.
- M2b. "View report", branded (RR-0538). Form A of Q-B, ruled A (RR-0539 :2780-2782): at the foot of each row, the report mark at 24 px (the 24–47 px glyph, drawn as a rounded white View with the hairline and four SvgPolygon shapes, colours unchanged), 8 px gap, then "View report" in the row's ink at 14 px, weight 600, then the row's chevron. The whole row stays one button. A screen reader reads the address as a heading, then the lines, then "View report"; the mark is hidden from it, as the lockup's own markup hides it. Hidden in Manage mode.
- M3. `SurfaceRenderer.tsx`: icons ChevronRight, Trash2; optional actions `toggle_manage`, `remove_lot(parcelId)`, `dismiss_notice`, `save_lot` (approved).
- M4. `tracked.tsx` becomes a thin host. `TrackedLotRow.tsx` and `TrackedLotsHeader.tsx` are deleted; the undo helpers go.
- M5. Surface files. Content: the mock's 24 strings as written, plus "1 tracked lot", "We couldn't remove {address}. Try again." (RR-0536), "View report" (RR-0538), and "Largest option: {v}" (Q-A, RR-0539). Descriptor un-parked; generated slice; props goldens per state.
- M6. The report (RR-0535 Q2 A): one button in the top bar once the page is drawn. "Track this lot" saves; then it reads "Tracked" and does nothing. A failed save shows "We couldn't track this lot. Try again." (RR-0536). These three strings go in the report's content file.
- M7. Pins, generated reports, spec notes (114, 115, 126 A5, 136 fe.38 dated note for this list, 97, 99, 100, 117: one dated note recording the row use of the mark and the §6.3 green).

Estimate: six build sessions. Measurement and database job; server and tests; list states 1, 3, 6 to 9 with the option line and the branded label; manage, removed and the report button; goldens, pins and generated files; review fixes.

#### 5. Tests first (what is red today and why)

- T1 `src/tests/db/user-tracked-lots.db.test.ts`: table, keys, cascades, own rows only, no client write, rows gone after the sweep. Red: no table.
- T2 `src/tests/parcels-tracked.infra.test.ts`. Red: no route.
  - Verbs: GET, POST, DELETE; POST twice one row; DELETE absent 200; newest first.
  - Largest pick: a lot whose three options have sizes returns the largest one's size and that option's report title as `optionName`; a tie returns the earlier option; a hidden or not-evaluated option is never picked even if larger.
  - Source: a lot with stored rows equals the stored value; a lot without equals what the lookup route's page shows for it.
  - Empty: a gated lot, a producer miss, the switch off, and a lot past its time limit each return `optionName` null and `maxBuild` null, and the list still answers 200 with the other lots intact.
  - `maxCoaBuild` null in every case. No legacy value leaks. Four nearby cases; date "14 Oct 2026". The meter is never called. Config and lookup tables are read once for a five-lot list.
- T3 `src/tests/parcel-routes.security.test.ts`: 401, 403, another user's lot, 400, 429, database failure. Red: no route.
- `customer-report-compute.logic.test.ts`, `customer-report-read.logic.test.ts`: the refactor leaves the lookup page unchanged.
- T5 `mobile/__tests__/trackedScreens.golden.test.ts`: one props golden per state. The lots golden shows, per row and in order: address, "Max build <size>", "Max CoA build —", "Largest option: <name>", the nearby line, the mark and "View report". The edge-rows golden shows a row with "Max build —" and no option line. The manage golden shows no "View report" and no chevron. Strings equal the content file. Red: no binding.
- T6 `mobile/__tests__/trackedPage.behaviour.test.tsx`: the row is one button and opens the report; its spoken text ends with "View report" and the mark is not announced; Manage hides "View report" and shows Remove; Remove calls DELETE and shows the notice; a failed remove keeps the row and shows the RR-0536 sentence; Dismiss; count "1 tracked lot" for one; focus order; empty-state button. Red: stub page.
- T7 `mobile/__tests__/useTrackedLots.test.ts`: strict schema, `optionName` and `maxBuild` both null or both strings. Red: fixture hook.
- T8 report tests: button on a drawn page only; saves once; reads "Tracked" and is disabled; failed save shows the RR-0536 sentence. Red: no button.
- T9 `trackedLotRowLegacyHide.behaviour.test.tsx` rewritten: a row with a size shows "Max build 2,670 sq ft · 248 m²" and "Largest option: <name>"; a row with null shows "Max build —" and no option line; "Max CoA build —" always; never 0, never a bare number; no row text contains "Your favourite" in this card.
- Pins that move: surface-conformance (:248, :270, :404), nav-tab-switch :35, rule-lists-table :76, non-null-assertion-comment :44, report-fields :76-77, parcel-tool-meter :236, scenarios.json :358 and :502, surfaceRenderer.smoke, src-sql-ledger.

#### 6. Security and failure paths

- Every read and write is scoped to the signed-in user on the server; RLS select-own is the second lock. Unknown lot is 404. Rate limit on all three verbs.
- The size read goes through the report's own gate; the list can never show a number the report would not.
- One slow or failing lot costs only that row its number for this load.
- Load fails: state 8. Offline: state 9. Remove or save fails: the RR-0536 sentences.
- Account delete removes the rows at the sweep.

#### 7. Q3: the facts that decide A or C, and the measurement

Cost of one list load under A (arithmetic from the figures in section 2, three lots at a time; none measured for this route):

| Saved lots | All stored-read hits (154 ms median each) | All compute misses at 0.24 s each | All compute misses at 10.9 s each |
|---|---|---|---|
| 1 | about 0.15 s | about 0.4 s | about 11 s |
| 5 | about 0.3 s | about 0.8 s | about 22 s |
| 20 | about 1.1 s | about 2.7 s | about 76 s, cut off by the list budget |

- Today almost every saved lot is a miss, because opening a report stores nothing. So the compute time is the whole question.
- Bounded: yes in the list code. The server stops waiting for a lot at its limit and returns the dash for it. Whether the database statement behind it can also be cancelled was not verified; if not, a timed-out lot still finishes its query in the background, which is why only three run at once.
- Thrown away when task-265 lands: nothing. The list asks the stored read first, so once records are written the same code gets fast hits. The compute fallback stays valid, since the policy says a missing record is worked out again. Only the time-limit constants may be retuned.

Recommendation: A, with this as build step 1. On the test stack with the switch on, the builder times the one-lot compute on at least ten lots with no stored rows, and a full list load for 1, 5 and 20 such lots. The times go to the orchestrator before the phone work starts.
Stop condition: if the median one-lot compute is over 2 s, or the 5-lot list is over 3 s, the builder stops and the orchestrator chooses between A with a tighter limit (more dashes) and C.

Switching to C is cheap. C removes from the change: `src/lib/parcels/report-compute.ts`, `src/lib/parcels/report-page.ts`, `src/lib/report-projection/project.ts`, `src/tests/customer-report-compute.logic.test.ts`, `src/tests/customer-report-read.logic.test.ts`, and the largest-pick, source and time-limit cases of T2. The server then sends `optionName` and `maxBuild` null; the phone work, goldens and strings do not change, because the dash row is already a built state.

#### 8. Operator steps and phone walk

Operator: typed GO for migration 335. Q-A and Q-B are answered (RR-0539).
Phone walk (phone-test switch on): (1) open a report, tap Track this lot, it reads "Tracked"; (2) Tracked Lots shows the lot with the largest option's size, its name, "Max CoA build —", the nearby line, and the mark with "View report"; (3) tap the row, the report opens; (4) Manage, Remove, "Removed <address>", lower count, Dismiss; (5) remove the last lot, see the illustration; (6) airplane mode; (7) VoiceOver reads the address as a heading, "View report", and "Remove <address>".

#### 9. Not built here and where it goes

- The heart and "Your favourite": MF-55, next increment (RR-0537). The column and the line's place ship now.
- The CoA size: L.5 (task-258) and the engine field.
- The stored record and its refresh: tasks 265 and 140.
- New mark and alerts: MF-59 / task-270. Web page: McWeb.

#### 10. Risks

- List speed under A, bounded as in section 7.
- In committed code the live switch is off, so every row reads "Max build —" with no option line until the switch is on, as the report shows no page.
- "Max CoA build —" on every row until the engine has the value; RR-0537 names this as the missing piece.
- The largest option can change when by-law data changes, so a row's option name can change between visits until a favourite pins it.
- The brand README says the name is always used in full; form A shows the mark with "View report" and not the name (Q-B, ruled A, RR-0539).
- Small shape differences in the illustration.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-51-1.json, docs/reports/panels/MF-51.json, migrations/335_user_tracked_lots.sql, src/app/api/parcels/tracked/route.ts, src/app/api/parcels/tracked/types.ts, src/lib/parcels/tracked.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/report-page.ts, src/lib/report-projection/project.ts, src/lib/db/generated/schema.ts, scripts/steps/_schema/src-sql-ledger.json, src/tests/parcels-tracked.infra.test.ts, src/tests/parcel-routes.security.test.ts, src/tests/db/user-tracked-lots.db.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/src-sql-ledger.logic.test.ts, src/tests/parcel-tool-meter.logic.test.ts, src/tests/backlog/rule-lists-table.logic.test.ts, src/tests/report-fields.infra.test.ts, src/tests/non-null-assertion-comment.logic.test.ts, src/tests/surfaces/nav-tab-switch.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/contract-binding.logic.test.ts, src/tests/surfaces/admin-media.golden.test.ts, src/tests/surfaces/surface-goldens.ts, src/tests/surfaces/scope-fence.logic.test.ts, src/tests/fixtures/surfaces/mobile_tracked_lots/, src/tests/fixtures/report-page/props/, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_add.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_remove.descriptor.json, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.descriptor.json, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, scripts/surfaces/estate_other/F93/jobs/job_offboarding_sweep_30day.descriptor.json, scripts/surfaces/platform_shared/F14/surfaces/binding_mobile_list.descriptor.json, scripts/surfaces/platform_shared/F14/surfaces/binding_mobile_report.descriptor.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/_schema/census/jobs.json, scripts/surfaces/_schema/converted-surfaces.json, scripts/surfaces/_schema/bindings.json, scripts/surfaces/_schema/auth-class-parity-exceptions.json, scripts/surfaces/_schema/report-fields.decl.json, scripts/analysis/report-fields.mjs, scripts/surfaces/tracked-golden-capture.ts, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, mobile/app/(app)/parcel-tool/tracked.tsx, mobile/app/(app)/parcel-tool/[parcelId].tsx, mobile/src/components/surfaces/TrackedBinding.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/parcel/TrackedLotRow.tsx, mobile/src/components/parcel/TrackedLotsHeader.tsx, mobile/src/hooks/useTrackedLots.ts, mobile/src/lib/trackedLots.ts, mobile/src/constants/parcelSearch.ts, mobile/src/constants/reportPage.ts, mobile/tailwind.config.js, mobile/src/generated/surfaces/mobile_tracked_lots.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, mobile/__tests__/trackedLots.test.ts, mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx, mobile/__tests__/trackedScreens.golden.test.ts, mobile/__tests__/trackedPage.behaviour.test.tsx, mobile/__tests__/useTrackedLots.test.ts, mobile/__tests__/fixtures/tracked.situations.json, mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json, mobile/__tests__/surfaceRenderer.smoke.test.tsx, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/lotMapScreens.golden.test.ts, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/reports/generated/rule-lists-by-kind.md, docs/reports/policy/policy-ledger.json, docs/specs/00-architecture/114_rls_policy_catalog.md, docs/specs/00-architecture/115_scheduling.md, docs/specs/00-architecture/117_maxbld_brand.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/03-mobile/97_mobile_settings_notifications_offboarding.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, .cursor/MCFRONTEND-QUEUE.md, tests/e2e/scenarios.json

Conditions. The line is the same as v3: the branded label adds no file. The mark is drawn inside TrackedBinding.tsx from existing parts, its three non-token shades go in mobile/src/constants/parcelSearch.ts, and the new strings go in the two content files already listed. There is no asset file and no second new component. `project.ts` is touched only if the largest pick needs a small export; `tailwind.config.js` only if a colour needs a token. If Q3 goes to C, the five files named in section 7 are not touched. The only new file under mobile/src/components/** is TrackedBinding.tsx, approved by RR-0535.

Resolver at 0184bc9dd (`--type build --letter 1-2`): step-132, eng-all, surface-136, agents-s5-1to3, agents-s7-s11, mobile-90, mobile-98, mobile-99, plan-protocol, inc-1-2, ms-1-2. Unmatched: none.

## Implementation Notes
2026-11-25 (RR-0497, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2588, operator: 'Saving the lot is the same functionality (Mcapp)'; RR-0498 :2593 'Obviously, users will need to save lots'): saving a lot or report is this card. Open with the operator: whether saved lots can use the existing parcel_user_inputs table (his question, RR-0499 :2598) and whether it builds now or waits for the launch-gate storage.

2026-11-25 (RR-0500, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2603, operator '2. build now'): saving a lot builds now with McApp, not at the launch gate.

2026-11-25 (RR-0501, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608): McApp card 3 of 4 (saving a lot); own card because it has a database step (RR-0477).

2026-11-26 (task-271, McApp card 2; RR-0523 item 4, MORNING-DECISIONS.md:2710): the Delete account page of the phone app posts POST /api/user-profile/delete (the existing 30-day delete) and removes no saved lots, because Tracked Lots do not exist until this card. Tracked Lots count and removal on delete: task-269 (plan section 9 of task-271).

## References
- docs/reports/plan-import/raw/2026-11-19/sequence.json#1-2/LS.4
- .cursor/MCFRONTEND-QUEUE.md#L372 sha256=7a473dfb4a19
- ~/Buildo-scratch/lanes-20261117/gap-register/REGISTER.md#L34 sha256=2b6b9215306a
- ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/BUILD-PASS.md#L1 sha256=f820d870862f

## Documents
- backlog/docs/increments/doc-3 - Increment-1-2-requirements.md

## Decisions in force (titles; the ones this task names carry the operator's words)
- RR-0005 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0087 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0315 Plan: go on sections A and B; tasks added to Increment 1B
- RR-0316 Plan: close check folded as built
- RR-0317 Plan: review enforcement only
- RR-0318 Plan: section E accepted
- RR-0319 C2 failed compute: error screen with Try again, not counted
- RR-0320 C3 legal line at the bottom of the phone search page
- RR-0321 D13 semi page buttons 48 px is the operator ruling
- RR-0322 C5 engine numbers to every paying user at once
- RR-0323 D1 freshness compare left until stored records exist
- RR-0324 Semi page cache write accepted as built
- RR-0088 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0325 Phone keeps its 3 retries (reading)
- RR-0326 Web search legal line at the bottom (reading)
- RR-0327 Page structure to table-driven pages: the five items go ahead
- RR-0328 The app is not in use, in development
- RR-0329 Task 370 dropped from Increment 1B (reading of the answer)
- RR-0330 Six-row table as put, including task-348 answered (reading)
- RR-0331 Report meter stays in the lookup route
- RR-0332 A McFix task may file under the McFrontend row that built what it fixes
- RR-0333 A task is not complete until it works
- RR-0334 Five reviewer-input items agreed, existing mechanisms first
- RR-0092 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0335 Rule 3 two-commit close for lane build and fix tasks
- RR-0336 Items 0 to 8 approved for task-399 and task-375
- RR-0337 Two binding checks added to the existing tasks, full panel on them
- RR-0338 Low-priority findings go to a review pile; Reality-Check and Integration on the additions
- RR-0339 Hardening rounds are warranted and bounded
- RR-0340 Four uncovered parts of the six steps go into the plans, with a second pass
- RR-0341 Loading screen gives up after 60 seconds
- RR-0342 Regression and Reality-Check seats in the lane protocol, by their written triggers
- RR-0343 Compliance documents on a task are labelled as compliance
- RR-0344 Reviews re-run; BUILT needs an output review; seats on plans
- RR-0099 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0345 Pre-launch steps by hand for task-375 then scripted
- RR-0346 The lane fixes and closes a grounder verifies the orchestrator routes
- RR-0347 Reality-Check runs when it cannot be told that no figure changes
- RR-0348 The tool-having seats run on the plan only
- RR-0349 Starting shape compliance on plan and output
- RR-0350 Build authorized tonight open questions grounded and taken as approved
- RR-0351 The cross-read adversary pass is not needed
- RR-0352 Design gaps 1 and 2 resolved now, the plan reviewed first
- RR-0353 The 29 scorecards are resolved the right way
- RR-0354 The spec wording on the cross-read adversary is changed
- RR-0136 Operator: start Increment 1·A
- RR-0355 Scorecard plan agreed, push as soon as possible, gaps in parallel
- RR-0356 A plan for the output review of the built tasks, with a grounded recommendation
- RR-0357 GO for the scorecards, given in the chat before the rehearsal
- RR-0358 The scorecard rehearsal is waived if it gives no benefit
- RR-0359 Nothing is folded before the grounder has ruled
- RR-0360 CLAUDE.md loses the cross check; the wording 'stays available on request' is approved
- RR-0361 Built tasks: ground the old findings and include them in a new pass; plan not approved
- RR-0362 GO on the queue row for migration 334 so the push can be retried
- RR-0363 The protocol shape: rules for the reviewer; plan review, grounding, fold, build, output review, grounding, fold; no review of paperwork
- RR-0364 Medium and low findings recorded not fixed; paperwork tasks get a grounder check, no review
- RR-0137 Operator: completeness, holistic and per-increment optimisation
- RR-0365 Cut the task-423 plan to the five adjustments; panel review, ground, present with tasks ready
- RR-0366 The tasks of the task-423 plan are pre-approved; output reviews limited to something reasonable
- RR-0367 Paperwork yes; plan findings ruled once yes; fix-only re-review held; important medium findings are fixed
- RR-0368 Go on step 1 of the rules sections: the check plus Spec 137, Spec 08 and the engineering standards
- RR-0369 Output round 1 fixes mediums with highs and criticals; round 2 is highs and criticals only
- RR-0370 Task-419 closing round approved on condition; station option C plus the one line; spec rules sections as later board tasks
- RR-0371 Round caps: two rounds on the plan, then to the operator; three rounds on the output
- RR-0372 Task-423 fix round; per-document form stays the default; joining decided by a three-run measure in task-427
- RR-0373 RR-0372 is withdrawn: the operator did not approve it
- RR-0374 Task-423 fix round approved (step 1); rules sections approved when they arrive (step 2)
- RR-0139 Operator: push 6, re-sort, answer page
- RR-0375 Task-423 closes if it is verified
- RR-0376 Step 2 re-scoped: Spec 137 and Spec 08 left as they are; engineering standards rule list and handbook; a look at what front-end tasks attach beside Spec 136
- RR-0377 RR-0376 is planning only: nothing starts on the step 2 re-scope
- RR-0378 Review-inputs plan approved and running: handbook plus relevant engineering sections; fresh context; rules-checked line; tasks 427 and 425 removed
- RR-0379 Step 1 runs in parallel; handbook rules are added over time
- RR-0380 Plan 431 questions: surface specs dropped once the handbook holds the critical items; engineering sent by parts now; sections 8, 10, 12 to both sides; by-law tasks gain no engineering rules
- RR-0381 Task-433: the lane reviews with a copy of the launch-commit compliance template (grounded fix approved)
- RR-0382 Engineering standards get a dated note: UI library lines superseded by Spec 126 for the front end
- RR-0383 Plan 431 question 3: tasks that edit the surface specs keep those specs attached
- RR-0384 Task-430 scope approved: stop the handbook clipping, lines reflect their dated notes, add the 13 lines (item 9 a pointer)
- RR-0140 Operator: faster pushes and GOs asked
- RR-0385 McFix Final plan: Opus plans and builds, engineering seat, two rounds, validation without the operator, unbuilt gates withdrawn, tests are the focus
- RR-0386 Task-367: gates parked, handbook tests start fresh; landing gates A and B is a later decision with its own card
- RR-0387 McFixReborn: each built task gets its own output review and confirmed findings are fixed by ordinary fix tasks; no new infrastructure; old findings dropped
- RR-0388 McFixReborn waits until the new tests are in place
- RR-0389 The model conflict is resolved by updating the key specs and docs themselves
- RR-0390 task-430 output review size: option A, one larger review message, tried once
- RR-0391 a card to widen the security lens; McFixReborn next once these close
- RR-0392 one push for all four; no other infrastructure beyond this
- RR-0393 McFixReborn next, continued after tasks 424 and 386
- RR-0394 security lens option A: API routes and library code
- RR-0141 Operator: Q-LT-1
- RR-0395 one small task adds the missing handbook lines before task-439 lands
- RR-0396 the handbook task adds the R-22 line only; no seam sentence on fe.49
- RR-0397 chain more pushes together: fewer, larger pushes
- RR-0398 the one-list task writes one Files entry with a star (option A)
- RR-0399 rule fe.36 is marked partly in the rule look
- RR-0400 R-22 only was not a limit; what is best governs
- RR-0401 investigate the typed 10 percent circulation text on the houseplex option
- RR-0402 circulation text: option A, drop the percent; card opened
- RR-0403 circulation text fix merged into task-442; no separate process for task-447
- RR-0404 planner redirect approved: task-447 planner returns a section for task-442
- RR-0143 Operator answer IMG-1: six lot-size bands
- RR-0405 houseplex size basis wording: the basement, not shared stairs and halls
- RR-0406 McFixReborn label on the tasks that process covers
- RR-0407 next push as soon as possible; does not wait for task-442
- RR-0408 McFixReborn in merged groups by shared files; map validated before anything proceeds
- RR-0409 McFixReborn map: the three hand-written schema files are reviewed; a plan is needed for the oversized files
- RR-0410 McFixReborn map: the script with no rule-list row is not reviewed
- RR-0411 McFixReborn label stays on task 349; merged groups move forward
- RR-0412 task 386 merged into McFixReborn; tasks 442 and 367 run once the push lands
- RR-0413 task-367: the three handbook rows flip to RULED with their tests; the operator confirms the three rows
- RR-0414 task 442 re-makes only its three changed lists; five McFixReborn map decisions
- RR-0012 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0144 Operator answer PRG-1: purge rule
- RR-0415 McFixReborn group reviews outside a lane: liked, to be grounded; tasks 442 and 367 to be running
- RR-0416 Operator pre-approves removing lane work folders to free disk space
- RR-0417 FE-51 tab switch may read RULED with its two named owned exceptions
- RR-0418 Rule lists per task are cut down by turning lists off in the table
- RR-0419 The rule-list table edit is approved as one task
- RR-0421 Rule-list decisions 1 to 4: all four recommendations approved
- RR-0420 Review-cost problems join the rule-list plan: plan, ground, then recommend
- RR-0422 Review-cost task: Minimum package, decision 1 stays at a
- RR-0423 Review-cost task: two small fixes added, plan approved, move forward
- RR-0424 Task 448 also corrects the close check's refusal-message sentence
- RR-0145 Operator answer TRK-1: tracked lots refresh
- RR-0425 Push order: 442 and 367 first, task 448 later
- RR-0426 Task 448: stale launch-script comment fixed; by-law pre-registrations unchanged
- RR-0427 DONE record moves for the pushed tasks, as one batch
- RR-0428 The seven pushed tasks stay BUILT; no review for the DONE word
- RR-0429 Dated notes are kept short
- RR-0430 The six unlabelled running tasks join McFixReborn
- RR-0431 McFixReborn: each set of files reviewed once, output only
- RR-0432 McFixReborn: fold the six first; progress in the orchestrator's table
- RR-0433 The six fold as they are; the group review is their one output review
- RR-0434 McFixReborn proceeds as per the status table
- RR-0146 Operator answer PG-1: pushes and GOs
- RR-0435 The orchestrator may do the merge edits and the test fix for the six
- RR-0436 Option 1 confirmed for the remaining folds
- RR-0437 Task 388 left out of the folds; nine paperwork notes approved
- RR-0438 Task 349 D3: the public web report page is wired at launch
- RR-0439 McFixReborn review calls: 120,000 characters; each list reads only its own files
- RR-0440 plan to drop the planning and process lists from reviews
- RR-0441 McFixReborn reading seats: reality check and integration run, code review dropped
- RR-0442 the search opens a lot on an exact match
- RR-0443 report limit: top-up or higher-subscription screen; questions grounded before they reach the operator; partial address = pick from close addresses
- RR-0444 fold the McFixReborn findings
- RR-0147 Operator answer NAME-1
- RR-0445 limit and reactivate screens: mobile first, also on the web, follow the earlier process
- RR-0446 several-lots map stays as built; no-plan page joins the limit-screen task
- RR-0447 clean the board (label dead), review all tasks, then add the search-fix tasks
- RR-0448 the search-fix cards are created as 8 merged tasks
- RR-0450 queue rules and orchestrator note off for code reviews; step handbook for compute only; three questions replace the five principles
- RR-0452 tooling plan approved; the three questions are not added
- RR-0453 Real addresses stay in the task 449 test rows
- RR-0454 No switch on exact match; task 14 after launch; limit and no-plan screens wait for the buying work
- RR-0455 Task 452: web waits for switch-on; card split; spring is one card in Increment 1·C
- RR-0456 Semi question page gets a time limit; a zero-second rate limit retries once
- RR-0149 Increment 1·A tooling location
- RR-0457 Output review shape agreed: code review, mechanical checks, one validating grounder; plan to follow
- RR-0458 Output review shape applies to all cards; plan shown against the agreed actions as one small task
- RR-0459 Smaller output review: no error-paths review at output; task created with label ProcessImprovement
- RR-0460 Phone tests local first; inline report it link accepted; proof for new phone tests
- RR-0461 Card 461 clean seat report: run a fresh integration seat
- RR-0462 Phone checks quick plan approved; a dead card carries only the label dead
- RR-0463 Task 458 haptic feedback moves to Increment 1C
- RR-0464 Task 460: no separate security review at output; the validating grounder reads the sensitive files
- RR-0465 task 455 (a confidence word per reading) moves to Increment 1·D beside task 76
- RR-0466 task 452 limit screen keeps the notice box, first line emphasised, new wording
- RR-0150 Infra freeze named list
- RR-0467 task 452 line three is wording A; station runs on the fix commit before the review
- RR-0468 task 452 failed-read notice on the limit screen: Something went wrong on our side. Please try again.
- RR-0469 task 452 the limit screen's own code file WallBinding.tsx is confirmed
- RR-0471 iPhone run: free Apple account, phone may reach the Mac on the home Wi-Fi, GO for a read-only test database check
- RR-0472 GO: bring the local test database up to the current migrations
- RR-0473 Yes: install CocoaPods and copy the Google settings file, local only
- RR-0474 External drive left alone; tasks 463, 456 and 454 worked overnight
- RR-0475 answers to the six morning questions
- RR-0476 phone test next; two process questions asked
- RR-0477 phone test now; batching rule adopted — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
- RR-0152 Increment 1·A re-use and drops
- RR-0478 sign-up allow-list entry confirmed (task-456)
- RR-0479 brief lines and the batching line, without the lane process
- RR-0480 phone test: onboarding flag for one test user on the local test database
- RR-0481 phone test: report switch on locally, onboarding flag for the at-limit test user
- RR-0482 phone walk findings: sort, rule, batch into larger cards; fold 454 and seed the test stack
- RR-0483 search box the Google way, Enter wired, a card for the report counter
- RR-0484 dev GO for the six task-454 settings rows
- RR-0485 phone walk rulings: semi inside the search card, range check 1.C, no onboarding question, no report without pricing, loading animation always, Enter opens the lot
- RR-0486 McFixV2: phone walk fixes go into five existing cards, relabelled; go given
- RR-0487 task-465 search box mock approved
- RR-0154 Work pulling
- RR-0488 dead label only for absorbed cards; pushed cards move on to done; phone walk a standing proof step; search proof split
- RR-0489 search proof reduced to four steps: phone walk, one database read, pointer to passing tests, known gaps list
- RR-0490 load failure: keep the built sentence; animation finishes before a failure shows; no-report screen with the address; give-up time pending a mock
- RR-0491 loading screen endings mock approved, loading line centred
- RR-0492 loading: a failure shows right away; lines stay on the ending screens for now; changes RR-0490 3 b
- RR-0493 loading: 60 seconds is the failure limit; the label Checks for this lot is shown; no-report shows at once (as read)
- RR-0494 loading: a lot with no report shows the no-report screen at once
- RR-0495 search box: the type-more prompt line is dropped; a too-short entry on Enter shows No lot found
- RR-0496 app first: the app tasks grouped as McApp (incl. saving a lot or report); McWeb pages; McLive and McNightlyTests proposed for later
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete — "We will not move the database to the cloud until the increments are complete." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2588)
- RR-0156 Push 6 literal test
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database — "Obviously, users will need to save lots 3. y 4. yes later 5. y" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593)
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes — "unlcear why we would convert it - maybe a stale task. 10. upgrade" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2598)
- RR-0500 saving a lot builds now with McApp — "2. build now. Let's see the plan for 1C now" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2603)
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment — "So we have four mega tasks for McApp - that looks good and three for McWeb." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608)
- RR-0502 review skip list: add the generated phone picture copies (card 465 blocker)
- RR-0503 card 313 front door: no-plan user reaches search and sees the notice (1 A); start-up screen differences accepted (3 A)
- RR-0504 stay with A: the MaxBLD app stays inside the one project
- RR-0505 card 313: a deleted account reaches search with the no-plan notice until card 2 (A)
- RR-0506 McApp: the phone icon logo joins card 313; card 469 order: build, station, review, grounder, fold, close
- RR-0507 the phone icon is the approved House Mark with the MaxBLD brand name added at the top
- RR-0157 Push 6 R-MD
- RR-0508 phone icon: MaxBLD inside the square just above the house; BLD in the agreed colour
- RR-0509 phone icon: the mark alone, no name inside (replaces RR-0507 and RR-0508)
- RR-0510 card 313 title is stale; retitled to match RR-0499
- RR-0511 Review process trimmed: plan folds critical and high only; round 2 narrowed; generic plan review off; security on security items
- RR-0512 Fable is added as the planner; Opus stays the writer
- RR-0513 Review-trim plan approved, with suggestions A, B and C added
- RR-0514 Review-trim card 470: piece 2 deferred to task-414; mediums still fixed in the plan; contact files not personal data
- RR-0515 Start Increment 1C (McApp card 1) while the second phone walk findings are sorted
- RR-0516 Walk changes: no Continue on the semi question, no-report screen centred without checks, outside-Toronto message on Enter and when the city is typed
- RR-0517 Mock v2: search page, suggestions and no-report accepted; loading keeps the approved animation, the wheel of checks and the late button
- RR-0014 McSTORAGE-RULINGS.md:5
- RR-0159 Push 6 recapture; 1·A panel scope
- RR-0518 Loading animation stops on the cover with the live button, builds all options as a fixed set, button timing kept
- RR-0519 Loading animation: counter never lands on a made-up number, real sizes on the cover; one animation for every lot
- RR-0520 McApp card 1: the start-up page and the front-door gate approved as new components
- RR-0521 The three sign-in navigation fixes move from McApp card 1 to McApp card 2
- RR-0522 Lane guard accepts Fable for the planner
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked — "for q2 it belongs at the front door - why make them search first" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2710)
- RR-0524 McApp card 2: sign-in boxes on the sign-in page itself, no Back step
- RR-0525 McApp card 2: four new button actions, the Account binding and the Delete account page approved
- RR-0526 Docs-only fixes keep round 2; McApp card 2 Account binding file approved
- RR-0527 Semi lots get their own loading animation; interior renovation zooms inside by a cut-away
- RR-0161 Work pulling
- RR-0528 Walk fixes split in two cards: search-page fixes, loading-animation work
- RR-0529 McWeb checkout card: text boxes on the existing settings card, map saved automatically, manual drill closes it, retitle
- RR-0530 File-list check: do it without its own process, or inside a bigger task
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout
- RR-0532 Walk-fix cards: W1 A, W2 A, W4 B, W5 A, W6 B, W8 A, W9 yes; W3 the animation wheel with real numbers or none; W7 to be shown
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon — "the covr the animation ends on is not the report we agreed on - this is very ugly" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2756)
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open — "Q0 A Q1 A Q2 A Q3 why wouldn't the numbers exist the animation is 40 seconds" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2761)
- RR-0536 Card 3: the three added sentences approved — "Q4 approved. Is the artifact with frame 14 for the tracked lots up to date on the other frames?" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2766)
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted — "We list the favorite when it arrives as a function in the report (heart it) - this should be a function of the report - add to the next incrment - display it here." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2770)
- RR-0162 Answer ONE-1
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded — "1 A, 2, your reco eith A or C 3. Yes view report - but brand" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2775)
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\" — "Recommendations accepted." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2780)
- RR-0163 Answer ONE-2
- RR-0164 Answer ONE-4
- RR-0165 Answer ONE-5
- RR-0166 Answer ONE-12
- RR-0167 Answer ONE-13
- RR-0168 Answer ONE-21
- RR-0169 Answer ONE-22
- RR-0028 open-questions.md:1088
- RR-0170 Answer ONE-35
- RR-0172 Search lot map street name
- RR-0174 Loading screen
- RR-0176 Loading screen
- RR-0178 MB-44 W timing
- RR-0179 Load-failure page
- RR-0180 Web recent-search chips
- RR-0182 Search identification and semi wiring
- RR-0184 Semi question page design
- RR-0186 Inc6 protection window
- RR-0044 2026-11-18 · Operator direction: page-level lot information in increme
- RR-0188 Push 6 recapture
- RR-0190 Enforcement
- RR-0192 Operator oversight scope
- RR-0193 McRecommendations
- RR-0195 Push CHK.5/CHK.3
- RR-0196 Push CHK.5/CHK.3
- RR-0198 Push 6 recapture
- RR-0200 Recommendation tracking tools
- RR-0202 Backlog working board
- RR-0203 Backlog working board
- RR-0060 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0205 Backlog home of the plan
- RR-0207 Backlog: use all features, bring content and process over, ensure use
- RR-0208 Gates: assess necessity; Backlog to make the process followed and reviews validated
- RR-0210 McLane is the lane policy name
- RR-0212 Backlog plan v8 scope: loader + three gates
- RR-0214 1·A not replaced; relevancy pass after the move
- RR-0215 Images round 4 directions
- RR-0217 Concept gallery scope
- RR-0219 Backlog plan v8 approved
- 2026-11-18 re-use ruling: drop INFRA.2 guard.mjs and CHK.4 (operator words)
- RR-0080 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- Q-H2 drop the J5 storeys backfill chain (7.7-7.9, 7.23)
- RR-0232 Open decisions: grounding and verified recommendation
- RR-0233 Operator expertise scope
- RR-0235 McLane brief: full context from milestone, reviews and decisions
- RR-0242 One-command lane launch
- RR-0248 Increment 1·A parallel lanes
- RR-0264 Semi page placeholder in 1·B
- RR-0270 Web search footer: once, approved
- RR-0273 Shared footer component
- RR-0271 LOAD.1 drives the report now, ST.P1 split
- RR-0081 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0277 Search fuzzy matching reuses the permit address spec
- RR-0278 Report meter counts on report production only
- RR-0281 No clear-search button (A.11 not required)
- RR-0282 Daylight restyle token substitutions stay as built
- RR-0284 Lot map: two data reads allowed (C.5 footprint, C.7 card line)
- RR-0299 SRCH.C12 support address is a placeholder until launch
- RR-0300 1·B blockers as OPERATOR tasks
- RR-0298 Status changes only by the launch script
- RR-0301 task-341 approved: run tasks 121, 122, 123 now, then LOAD.1, LOAD.2, LOAD.4
- RR-0302 Loose ends task per milestone
- RR-0086 2026-11-15 morning: INC5 recapture commit 068a51af0, not push-ready
- RR-0303 design-elements file: produce now if not a big job
- RR-0306 task-342 answered: the proof tool does not wait for the design-fit check
- RR-0307 task-340 answered: A.6 is built now from the existing entitlement read, compliant and researched first
- RR-0308 Semi question mock approved (task-319)
- RR-0309 Regenerated semi mock approved (task-319 stage 2)
- RR-0310 A.6 reset date served as a Toronto-time label (task-320)
- RR-0311 A.6 zero reports left still shows the line (task-352 question 1)
- RR-0312 No plan: an error page with a way to sign up (task-352 question 2)
- RR-0313 Search box says Enter a Toronto address (task-352 question 3)
- RR-0314 Outside-Toronto notice stays

## Milestone
m-2 Increment 1·C Launch-shared parts [1-2]

### Description

Launch-shared (1-2): report page, search, public route parts

### Problems
- Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:159) "Customer report returns nothing (page:null until MB-44)"
- All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:166) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Search defects (E/W wrong lot, units, ranges): search page, not a scenario (~/Buildo-scratch/plan-gen/out/finalplan.json:173) "Search defects (E/W wrong lot, units, ranges): search page, not a scenario"

### Project objectives
- Objective: finish a completed project, a database that works and is ready (operator 2026-11-17) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "our objective is to finish a completed project ie a database that works and is ready"
- The database exists to service the designed report, details and search page (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "the database is created to service the existing report and details as clairfied in the McFrontend. This includes the search page"
- A task that serves neither a designed element nor a supporting function is most likely not relevant (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:635) "If the ultimate numbers are not servicing this... or a supporting function the task most likely is not relevant or feeds old code"
- Five principles, keep it simple, no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3) "standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep"
- One plan only (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:652) "we need one plan - we can only execute one plan"

### Increment objectives
- Launch-shared work (search fixes, billing, account, tracked lots, landing, lawyer check, McTest harness) has its own home (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:37) "LAUNCH-SHARED home: work that serves the finished product but no single scenario"
- What the customer sees: the report page parts every scenario shares (~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json:3579) "Report page parts shared by every scenario (header, lot facts, lot-size box, ads, footer)"
- The launch list is MCFRONTEND-QUEUE.md line 498 (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:37) "McFrontend launch list MCFRONTEND-QUEUE.md:498"
- Tracked lots (MF-51) and alert delivery (MF-59) are on the launch list (origin:.cursor/MCFRONTEND-QUEUE.md:498) "MF-51 and MF-59 live"

### Deliverable
- Done means the scenario works for a customer on a real lot on the real page (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "An increment is done only when, on a real lot on the real page"
- The nine parts: engine rows, storage as ruled, page section and binding, display text, public route, cost line, CoA per option, search hand-off, measured check (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:11) "(1) engine rows right (answer key); (2) stored as ruled"
- Measured population: the designed element is populated, counted on the admin/tester page (~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md:44) "P12 Measured population"
- Measurable check: LS.9: McTest lot sweep: L3a (fields the screen shows) now, L3b (stored headline value or closed not_evalua (~/Buildo-scratch/plan-gen/out/finalplan.json:104) "McTest lot sweep: L3a (fields the screen shows) now, L3b (stored headline value or closed not_evalua"
- Measurable check: LS.12: Web live switch: flip MAXBLD_WEB_LIVE and the W4 live lookup together at launch, after MB-44 (gap S1 (~/Buildo-scratch/plan-gen/out/finalplan.json:144) "Web live switch: flip MAXBLD_WEB_LIVE and the W4 live lookup together at launch, after MB-44 (gap S1"
- Problem closed at the end of this group: Customer report returns nothing (page:null until MB-44) (~/Buildo-scratch/plan-gen/out/finalplan.json:159) "Customer report returns nothing (page:null until MB-44)"
- Problem closed at the end of this group: All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design (~/Buildo-scratch/plan-gen/out/finalplan.json:166) "All-lot headline fill not built (MB-38); the 1,921 lots are the test cohort by design"
- Problem closed at the end of this group: Search defects (E/W wrong lot, units, ranges): search page, not a scenario (~/Buildo-scratch/plan-gen/out/finalplan.json:173) "Search defects (E/W wrong lot, units, ranges): search page, not a scenario"

### Specs
- Spec 08 agents (11.8 McIncrement recipe, 11.9 ticket header): origin:docs/specs/00-architecture/08_agents.md (process every increment follows)
- Spec 137 McQueue (status line, rules 1-12): origin:docs/specs/00-architecture/137_mcqueue.md (where each task lives and how its status is kept)
- Spec 122 pipeline step optimization: origin:docs/specs/01-pipeline/122_pipeline_step_optimization.md (step standard (Airtight V3))
- Spec 124 step standard policy and 124a appendix (Airtight V3 register rows): origin:docs/specs/01-pipeline/124_step_standard_policy.md (register rules every step change meets)
- Spec 132 step standard handbook: origin:docs/specs/01-pipeline/132_step_standard_handbook.md (the Airtight V3 handbook)
- Spec 133 by-law handbook: origin:docs/specs/01-pipeline/133_bylaw_handbook.md (by-law step rules)
- PROTOCOL.md research and build protocol: ~/Buildo-scratch/panel-tools/PROTOCOL.md (lenses 1-9, design fit, operating rules)
- PLAN-PROTOCOL.md scenario slices (done-definition, the 9 parts): ~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md (what done means for an increment)
- McSTORAGE-RULINGS.md (ST-1..ST-8): ~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md (storage rulings)
- SCENARIO-SLICES.md (section 0a re-cut, 0c checklist): ~/Buildo-scratch/lanes-20261117/replan/SCENARIO-SLICES.md (the nine slice parts per scenario)
- MORNING-DECISIONS.md: ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md (operator rulings, newest at the bottom)
- ONE-SITTING.md (open questions, numbered): ~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md (every open ruling)
- Spec 126 MaxBLD surface standard: origin:docs/specs/02-web-admin/126_maxbld_surface_standard.md (report bindings and display text rules)
- Spec 135 McFrontend decisions register: origin:docs/specs/02-web-admin/135_mcfrontend_decisions_register.md (FE rules for report elements)
- Spec 136 McFrontend handbook: origin:docs/specs/02-web-admin/136_mcfrontend_handbook.md (front-end handbook)
- MCFRONTEND-QUEUE.md (launch list at line 498): origin:.cursor/MCFRONTEND-QUEUE.md (front-end rows and launch list)
- McFrontend phase1 open-questions.md (report rulings): ~/Buildo-scratch/mcfrontend/phase1/open-questions.md (dated report rulings)
- REPORT-LAYOUT-BRIEF-v4.md (superseded where CHANGES.md differs): ~/Buildo-scratch/mcfrontend/fields/REPORT-LAYOUT-BRIEF-v4.md (B-sections per element)
- MF-83 plan (Daylight colour ruling D-1): ~/Buildo-scratch/mcfrontend/MF-83/plan.md (colour entry and condition at line 219)
- req-rulings/CHANGES.md (report element rulings after the brief): ~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md (later rulings win over the brief)
- elements-by-inc.json (per-scenario report element list): ~/Buildo-scratch/lanes-20261117/req-elements/elements-by-inc.json (what the customer must see)
- LOT-VIEWS-RULE.md: ~/Buildo-scratch/mcfrontend/report-themes/LOT-VIEWS-RULE.md (lot view drawing rule)
- Report Theme B · Daylight model (latest drawn mock; local report-themes/pub/B.html): https://claude.ai/artifact/LRAd9sbNHxyoDWhBcyZpyJ (latest drawn report; the current report = this mock + later rulings, base confirmed by the operator 2026-11-18)
- Daylight B Report Colours: https://claude.ai/artifact/N91HBpVkcX24DRcCMNVX4p (report colour keys)
- Fixed Image Candidates: https://claude.ai/artifact/RyQ7nMKmMXtdkzerixu8gQ (fixed option pictures)
- inc-plan/1-2 (review, sitting, push contents): ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/SITTING.md (the increment plan reviewed under the protocol)
- gap-register REGISTER.md and SITTING.md: ~/Buildo-scratch/lanes-20261117/gap-register/SITTING.md (gap questions Q1-Q12)
- SEARCH-AVAILABILITY.md (search design availability): ~/Buildo-scratch/lanes-20261117/avail-search/SEARCH-AVAILABILITY.md (search surfaces and what they need)
- Spec 89 parcel cost model tool (search): origin:docs/specs/02-web-admin/89_parcel_cost_model_tool.md (search parser rules)
- Spec 100 mobile parcel cost tool: origin:docs/specs/03-mobile/100_mobile_parcel_cost_tool.md (mobile payload tiers)

### Rulings
- Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- Launch means users on the live customer report, not tester preview (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:568) "LAUNCH = users on the live report"
- McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- Colour ruling D-1 (2026-11-14): the built report must look like the Daylight B mock; this is a colour ruling, not a whole-layout approval (~/Buildo-scratch/mcfrontend/MF-83/plan.md:219) "the built report must look like the Daylight B mock"
- Earlier approval: dark mock v21 (2026-11-10); superseded for colour, summary, gallery, lot views and See details sheets by the later theme and rulings (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:866) "2026-11-10 mock v21: APPROVED (operator, verbatim)"
- Theme ruled: Daylight B (light) with the summary at the top (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model (with the options-at-a-glance summary)"
- Report base confirmed by the operator: the published Report Theme B · Daylight model + the later rulings (CHANGES.md); identity of the published page vs pub/B.html being checked (REPORT-DELTA) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:665) "I have the artifact Report Theme b - Daylight  model"
- Page-level rulings after the brief (theme, brand, summary, units switch, one lot-size box, one disclaimer) are in CHANGES.md (~/Buildo-scratch/lanes-20261117/req-rulings/CHANGES.md:1) "Report element rulings after the layout brief"
- Theme: Daylight B (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1094) "RULING: report theme = B Daylight model"
- Status word for a number with no stored row: Not yet estimated (amends the earlier label) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:592) "amend M-367 label to"
- One short disclaimer everywhere (~/Buildo-scratch/mcfrontend/phase1/open-questions.md:1073) "2 one disclaimer everywhere: yes"
- Open question 34 (ONE-SITTING.md): Storage D1 and D2 with gap Q12: name the wait a user may have on See details and after typing the house in (only (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:64) "Storage D1 and D2 with gap Q12: name the wait a user may have on See details and after typing the house in (only"
- Open question 35 (ONE-SITTING.md): Gap Q2 (LS.11): W5 (choose your parcel) on the web: (b) defer until the web has a map ruling and keep the web live switc (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:65) "Gap Q2 (LS.11): W5 (choose your parcel) on the web: (b) defer until the web has a map ruling and keep the web live switc"
- Open question 5 (ONE-SITTING.md): MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:15) "MB-44 order and the three dated notes W needs (RESOLVE R10, R11, R12), plus wiring What-we-checked into the route (gap Q"

### Register rulings of this group (operator words)
- RR-0012 2026-11-15: Increment order is 7 semi, 8 sixplex, 9 merged measure, 10 McProof (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:342) "7 is semit detached 8 is sixplex and 9 merger and 10 is McProof"
- RR-0014 undated: McStorage ST-1..ST-8 approved as ruled (headline record per lot and option; detail on demand) (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:5) "ST- all y"
- RR-0137 2026-11-18: For increments 1b-10: all tasks present to fulfil each increment's objectives and deliverables (rulings most relevant, McStorage policy, compliance, project objectives; ensure relevancy); tasks optimised holistically, then within each increment, updated in the plan (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:729) "ensure all tasks are present to fufill the increments objectives and deliverables"
- RR-0144 2026-11-18: Stored lot records are purged after 90 days unopened (operator answer PRG-1 a); tracked lots are never purged while tracked (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "PRG-1 a (purge after 90 days unopened)"
- RR-0145 2026-11-18: Tracked lots are refreshed in the background when the stamp moves (operator answer TRK-1 a) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "TRK-1 a (background refresh of tracked lots when the stamp moves)"
- RR-0154 2026-11-18: When a task completes the next ready task starts at once; a task blocked on an operator question goes to the answer page and work moves to the next unblocked task; nothing waits idle. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:754) "it should pull the next task as something completes or move to the next task if a question remains"
- RR-0170 2026-11-18: W5 (choose your parcel) on the web: deferred; the web live switch stays off (ONE-35 b) (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:738) "ONE-35 b"
- RR-0174 2026-11-18: Loading screen: the animation always runs its full set length (report_check_min_ms = 35,000 ms, default and maximum); the button to open the report shows when the lot's numbers are ready, at any time after the animation completes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:779) "the animation still needs to be complete.. the button shows when its ready - anytime after the animation completes"
- RR-0176 2026-11-18: Loading screen: the animation keeps its own length (23 s today, may change later) and always runs to completion; the button to open the report shows only when the report AND See details are loaded, however long that takes (no 35 s cap); the 35,000 ms setting change (LOAD.3) is not needed now. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:785) "yes that is correct"
- RR-0180 2026-11-18: Web recent-search chips (E.6) stay deferred. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:789) "3. This can stay defferred for now"
- RR-0190 2026-11-18: Lane launches need an authorized plan for any repo worktree they write; every register row is marked operator words or orchestrator reading and only operator words feed reviews as rulings; orchestrator replies that recommend or name a ruling must cite file:line, an RR id or UNVERIFIED (enforced by hooks). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:813) "close the gap.  fix teh register"
- RR-0192 2026-11-18: Questions come to the operator only on database structure, the frontend, the user experience and storage; everything else is decided under the six-criteria rule, reviewed and logged as a McRecommendation card for audit. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:819) "I dont provide oversight on questions beyond the databse strcuture, the frontend the user experience and storage"
- RR-0193 2026-11-18: McRecommendations: every recommendation is a card in the repo decision log with customer / UX / space / DB-logic framing, options, rulings (operator words only), sources, research kept separate from the recommendation status (judgment only, reviewed, proven), five principles, what it serves, computed confidence and outcome. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:817) "the recommendation should be framed with an explanation that speaks to what I know"
- RR-0202 2026-11-18: The increment plan moves into the repo queue rows (Spec 137); the Backlog board generated from them is the working board, showing per task its increment, decisions and research (review/run) IDs. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:837) "I need to be able to see the board and the categories and the decisions and the research ids for each"
- RR-0203 2026-11-18: The move of the increment plan into the repo queues is done by a committed generator with --check, from a committed raw snapshot; nothing hand-copied. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:839) "use a generator"
- RR-0205 2026-11-18: The increment plan lives in Backlog.md in the repo (milestones = increments, assignees = lanes, priority/ordinal, dependencies, decision and research refs per task); the operator organises on the board; queue rows stay and are linked by id; loaded once by an import script. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:843) "yes of course"
- RR-0207 2026-11-19: Backlog: every feature is used; each increment's objectives, rulings, citations and storage objectives move over; the existing process (handbooks, Spec 08) is carried over; process documents are updated; the move is structured so the system is actually used. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:847) "Make sure opus actually uses the system"
- RR-0208 2026-11-19: The board data exists in the artifact and the procedures in Spec 08; the failure is scratch work, made-up responses and wrong reviewer context; hence the gates and full Backlog use. Each new gate is assessed as necessary or not, with how to do it right. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:848) "determine if the new gates etc are necessary and how to do this right"
- RR-0210 2026-11-19: The lane policy is named McLane in the Spec 08 and Spec 137 dated notes of the Backlog-home plan; McDecision is not adopted. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:852) "Let's stick with McLane for a name."
- RR-0212 2026-11-19: The Backlog-home plan is the loader plus the three enforcement pieces, with Backlog's own browser as the board; the v7 board job, mirror synchroniser, import verifier and structural gate are dropped (simple, no scope creep). (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:867) "we needd the loader and the three gates"
- RR-0215 2026-11-19: Images round 4: sets A and D only; every option and the corner/through lot variants; basement seen through the land; one rotation, one plane thickness, one palette across sets and options. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:857) "Set A and Set D were the best overall"
- RR-0217 2026-11-19: Concept photo gallery: three concept photos per scenario, each a different idea; options 1 and 2 add the 1,500 / 3,000 / 5,000 sq ft sizes. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:861) "we need three each"
- RR-0219 2026-11-19: Backlog-home plan v8 is authorized (PLAN LOCKED): loader + three gates + Backlog's browser; D1-D5, D7-D10 as recommended; every relevant spec note lands; every imported task carries all available information; the 1·A tasks are updated or removed against the plan through the panel. (~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:871) "approved. ensure that all the relevant specs are updated and all the increment tasks with all the new information that can be given to the tasks"

### Compliance codes in use
- PAN: Panel lenses on every plan item: compliance, grounding, reality, options, regression, integration, surrounding work, then final check (~/Buildo-scratch/panel-tools/PROTOCOL.md:9)
- FIVE: Five principles: standardization, observability, scalability, accuracy, understandability; keep it simple; no scope creep (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:3)
- SC: Simplicity guard: a task is added only if it fills one of the nine slice parts or one supporting function, with a source (~/Buildo-scratch/panel-tools/PLAN-PROTOCOL.md:25)
- STAT: One status line per row, replaced in the same commit as the work (Spec 137 rules 1 and 3) (origin:docs/specs/00-architecture/137_mcqueue.md:45)
- BLD: Build on the tip: red tests first, then code, through the real hooks (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- HS: Hooks plus the full suite on the current origin tip before anything is called ready (MCINC-4) (origin:docs/specs/00-architecture/08_agents.md:490)
- BYL: McBylaws process: by-law step conversion; queue row first; no code names a zone, scenario or regulation id (M-61) (origin:.cursor/MCBYLAWS-QUEUE.md:100)
- STO: McStorage rulings ST-1..ST-8: headline record per (parcel, option); detail on demand; long form for bounded cohorts only (~/Buildo-scratch/mcbylaws/McSTORAGE-RULINGS.md:130)
- DN: A ruling enters its row as a verbatim dated note, prior text kept (M-246; Spec 137 rule 10) (origin:docs/specs/00-architecture/137_mcqueue.md:109)
- REN: Relay check: a claim that nothing covers it is checked by a grep of the full record and the search is quoted (~/Buildo-scratch/panel-tools/PROTOCOL.md:48)
- RH: Rehearse every DB job on the local test stack, with the real hooks, before the go (MCINC-7; Spec 137 rule 9) (origin:docs/specs/00-architecture/08_agents.md:495)
- GO: Operator-typed GO on dev, one DB job at a time (~/Buildo-scratch/lanes-20261117/inc-plan/integrate/ONE-SITTING.md:84)
- ID: Claim every MF, FE, MB, migration, prereg round, D and M number in the ID ledger before use (MCINC-8) (origin:docs/specs/00-architecture/08_agents.md:496)
- AV3: McDonald's Airtight V3: the step standard (Spec 122/124/132 path); no exception paths; calcs as data, switches, tests first (origin:docs/specs/01-pipeline/124_step_standard_policy.md:250)
- FIT: Design-fit gate: every stored or built value maps to a designed McFrontend element or a named supporting function; every designed number bound, served, populated (~/Buildo-scratch/panel-tools/PROTOCOL.md:25)

### Documents
- Requirements: backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
- McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-3 - Increment-1-2-requirements.md#L20) and docs/reports/plan-import/raw/2026-11-19/elements-by-inc.json#1-2
- McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group 1-2; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key 1-2: none in the snapshot (2026-11-19)

## Document sections
Cap: 120 KB in total, 12 KB per block (document blocks below; an omitted block costs its notice against the total); a block that would pass the total is listed as omitted. Sections named in a link (#L<n>-<m> or a section title) are read; with none named, the first 12 KB.

### backlog/docs/increments/doc-3 - Increment-1-2-requirements.md lines 1-25 of 25
~~~
---
id: doc-3
title: Increment 1-2 requirements
type: specification
created_date: '2026-11-19T04:56:00Z'
updated_date: '2026-11-19T04:56:00Z'
---
# Increment 1-2 requirements

Source: elements-by-inc.json, built.json (as of origin 154e7b13f), matrix-verified.json, current.json of the snapshot docs/reports/plan-import/raw/2026-11-19.

## Built state
No report elements of its own. Built or ready in this group: MF-47 checkout, MF-87, MF-52, MF-59 and similar launch rows are listed under McFrontend ready.
counts: {"BUILT":0,"BUILT-NO-DATA":0,"NOT BUILT":0}


## Scenario
Launch-shared: no report elements of its own (the page parts are listed under increment 1; search under S)

## Elements
| id | element | where | status | deliverers | built |
|---|---|---|---|---|---|

## Scenarios (matrix-verified.json)
- Detached house (pitched roof o1, flat roof o2): cards o1 o2; rows per category 0_lot=55 1_maxbuild=44 2_cost=50 3_images_side_above=29 4_coa_project=36 5_facts_header_image=25 6_details=127 7_search=38 suite_extra=0
~~~
(read the rest at backlog/docs/increments/doc-3 - Increment-1-2-requirements.md)

### Requirements: backlog/docs/increments/doc-3 - Increment-1-2-requirements.md (not readable: ENOENT; read it at Requirements: backlog/docs/increments/doc-3 - Increment-1-2-requirements.md)

### McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-3 - Increment-1-2-requirements.md (not readable: ENOENT; read it at McFrontend elements: the Elements section of that doc (backlog/docs/increments/doc-3 - Increment-1-2-requirements.md)

### McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group 1-2; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key 1-2: none in the snapshot (2026-11-19) (not readable: ENOENT; read it at McStorage policy for this increment: none in the snapshot (2026-11-19): doc-16 section 5 has no row for group 1-2; docs/reports/plan-import/raw/2026-11-19/storage-by-group.json has no key 1-2: none in the snapshot (2026-11-19))

## Decisions naming this task
- RR-0477 phone test now; batching rule adopted (names RR-0477) — "batch items that touch the same files or the same kind of file and need no database step. Keep anything with a database step or its own operator question on its own card." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2496)
- RR-0497 loading plan: 1 A, 2 A, 3 A; saving a lot is McApp; no cloud database move until the increments are complete (names RR-0497) — "We will not move the database to the cloud until the increments are complete." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2588)
- RR-0498 McApp and McWeb: Account first version yes; nightly tests later; card for plans, success and cancel pages; 8 db test failures onto the loose-ends card; paid test user to its limit on the test database (names RR-0498) — "Obviously, users will need to save lots 3. y 4. yes later 5. y" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2593)
- RR-0499 the MaxBLD app lives inside the one project (A); search page not converted to table rows; Expo upgrade yes (names RR-0499) — "unlcear why we would convert it - maybe a stale task. 10. upgrade" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2598)
- RR-0500 saving a lot builds now with McApp (names task-269, RR-0500) — "2. build now. Let's see the plan for 1C now" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2603)
- RR-0501 Increment 1-C plan approved: McApp four cards first, then McWeb three with wiring; polish and later items to the last increment (names RR-0501) — "So we have four mega tasks for McApp - that looks good and three for McWeb." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608)
- RR-0523 McApp card 2: no-plan page at the front door; delete by a second screen; no plan name; Q1 and Q3 to be mocked (names RR-0523) — "for q2 it belongs at the front door - why make them search first" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2710)
- RR-0531 Start card 3 plan and walk-fix drafts; card 7 waits for checkout (names task-269) — "reco accepted" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2743)
- RR-0533 Card 3: the earlier Tracked Lots mock is the design; the cut-down sketch is rejected (names RR-0533) — "this new version is missing most of the key items" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2752)
- RR-0534 W7 A; the animation's end cover is the approved report's own top with the landing-page icon (names RR-0534) — "the covr the animation ends on is not the report we agreed on - this is very ugly" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2756)
- RR-0535 Card 3: own table; new parts approved; report button reads Tracked; Q3 Q4 open (names RR-0535) — "Q0 A Q1 A Q2 A Q3 why wouldn't the numbers exist the animation is 40 seconds" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2761)
- RR-0536 Card 3: the three added sentences approved (names RR-0536) — "Q4 approved. Is the artifact with frame 14 for the tracked lots up to date on the other frames?" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2766)
- RR-0537 Tracked Lots row shows the favourite; heart is a report function next increment; CoA number for the favourite wanted (names RR-0537) — "We list the favorite when it arrives as a function in the report (heart it) - this should be a function of the report - add to the next incrment - display it here." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2770)
- RR-0538 Tracked Lots: largest option until a favourite; the number source left to the orchestrator's recommendation (A or C); \"View report\", branded (names RR-0538) — "1 A, 2, your reco eith A or C 3. Yes view report - but brand" (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2775)
- RR-0539 Recommendations accepted: fix card for the three history-read tests; \"Largest option: …\"; icon beside \"View report\" (names RR-0539) — "Recommendations accepted." (/Users/brettpreston_macmini/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2780)

## Prior reviews and lane reports
### task-269 (this task)
- docs/reports/lanes/2026-11-26/BL-MCAPP271/REPORT.md (lane report naming task-269)
### task-258 (dependency)
- (none)
### task-265 (dependency)
- docs/reports/lanes/2026-11-19/BL-PROOF/REPORT.md (lane report naming task-265)
- docs/reports/lanes/2026-11-19/BL-R10/REPORT.md (lane report naming task-265)
- docs/reports/lanes/2026-11-19/BL-R11/REPORT.md (lane report naming task-265)
- docs/reports/lanes/2026-11-19/BL-R12/REPORT.md (lane report naming task-265)
- docs/reports/lanes/2026-11-20/BL-STN1/REPORT.md (lane report naming task-265)
- docs/reports/lanes/2026-11-20/BL-VERIFYC/REPORT.md (lane report naming task-265)
### task-140 (dependency)
- (none)

## Dependencies
- task-258 L.5 MB-38 headline list: decided at MB-38 and re-measured under ST-3; the MB-38 card... · status: WAITS
  final summary: (none yet)
- task-265 ST.P1 Store-on-first-open producer (the MB-38 record writer): for one lot, run the... · status: LATER
  final summary: (none yet)
- task-140 ST.P3 Updating state: the existing lifecycle loading (Spec 135 FE-28; not a new state,... · status: LATER
  final summary: (none yet)
