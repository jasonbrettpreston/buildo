---
id: TASK-269
title: >-
  LS.4 MF-51 v1 tracked lots: list, API, track toggle, latest nearby approval
  (no...
status: WAITS
assignee:
  - '@lane'
created_date: '2026-11-19T04:57:00Z'
updated_date: '2026-11-28T13:30:00Z'
due_date: '2026-11-26'
labels:
  - 1-2
  - plan:LS.4
  - evidence:planned
  - comp:PAN
  - comp:FIVE
  - comp:SC
  - comp:STAT
  - comp:BLD
  - comp:HS
  - comp:BYL
  - comp:STO
  - McApp
milestone: m-2
dependencies:
  - TASK-258
  - TASK-265
  - TASK-140
references:
  - docs/reports/plan-import/raw/2026-11-19/sequence.json#1-2/LS.4
  - .cursor/MCFRONTEND-QUEUE.md#L372 sha256=7a473dfb4a19
  - >-
    ~/Buildo-scratch/lanes-20261117/gap-register/REGISTER.md#L34
    sha256=2b6b9215306a
  - >-
    ~/Buildo-scratch/lanes-20261117/inc-plan/1-2/BUILD-PASS.md#L1
    sha256=f820d870862f
documentation:
  - backlog/docs/increments/doc-3 - Increment-1-2-requirements.md
priority: low
type: build
project: McIncrement
ordinal: 3004
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Full title: LS.4 MF-51 v1 tracked lots: list, API, track toggle, latest nearby approval (no alerts); plus the rebind of the tracked-lots contract to the Layer 3 headline (gap T01), which waits MB-38 and the ST-6 classification + ; the two Tracked Lots values are stored when the lot is tracked (ST.P1, trigger 2); the list route and TrackedLotRow bind the record, replacing the legacy columns at TrackedLotRow.tsx:8 (MF-51 plan.v2 line 58 superseded); a stale row shows "updating" (ST.P3), never a legacy column

snapshot: docs/reports/plan-import/raw/2026-11-19/ (sequence.json sha256 12b1774a3bf4)
Estimate: GUESS 2 days

Plan text at the snapshot: WAITS (queue)
landingPush: launch (see PUSHES.md)
slicePart: launch: tracked lots
planNote: storage-policy: title + ; the two Tracked Lots values are stored when the lot is tracked (ST.P1, trigger 2); the list route and TrackedLotRow bind the record, replacing the legacy columns at TrackedLotRow.tsx:8 (MF-51 plan.v2 line 58 superseded); a stale row shows "updating" (ST.P3), never a legacy column (Tracked Lots has no screen (REPORT.md table 1 C5))
planNote: storage-policy: dependsOn L.5,ST.P1,ST.P3 (needs the producer and the updating state; no migration of its own (the record table comes with L.5b, shipped at push 12))
who (plan text): lane
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Pre-register the expected moves, committed alone — "Pre-register the task's `rules[]` and expected moves" (.cursor/MCBYLAWS-QUEUE.md:109)
- [ ] #2 Failing tests are written into the plan and reviewed at plan altitude — "are written INTO the plan and reviewed at PLAN altitude" (docs/specs/00-architecture/08_agents.md:465)
- [ ] #3 `write_scope` declared in the brief — "The brief file opens with a front-matter block" (docs/specs/00-architecture/08_agents.md:144)
- [ ] #4 PLAN panel run with the lens set, never one generic pass — "NEVER run one generic pass" (docs/specs/00-architecture/08_agents.md:334)
- [ ] #5 Fold validated by a grounder that re-executes every claim — "one grounder re-executes every claim in the fold" (docs/specs/00-architecture/08_agents.md:458)
- [ ] #6 Built red first, then green, on the tip — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #7 OUTPUT panel record committed with the work — "is committed with the work (R-KM)." (.cursor/MCBYLAWS-QUEUE.md:116)
- [ ] #8 McFrontend build only: queue row first — "No McFrontend work starts without its row in" (docs/specs/02-web-admin/126_maxbld_surface_standard.md:72)
<!-- AC:END -->

## Definition of Done
<!-- DOD:BEGIN -->
- [ ] #1 The rule the task rests on is quoted with file:line in the task, or the task is a card for the missing rule — "Quote the rule first" (.cursor/MCBYLAWS-QUEUE.md:107)
- [ ] #2 The tests were written first and proven red, then green — "Every lock is proven in BOTH directions" (docs/specs/00-architecture/08_agents.md:462)
- [ ] #3 The work is committed through the real hooks, none bypassed — "Red tests first, then the code, through the real hooks." (docs/specs/00-architecture/08_agents.md:490)
- [ ] #4 The named test is green before the task is called done — "Never declare a task done until" (CLAUDE.md:32)
- [ ] #5 Any operator ruling the task needed is recorded verbatim as a dated note or a decision-log row — "A ruling enters a row as a verbatim dated note." (docs/specs/00-architecture/137_mcqueue.md:109)
- [ ] #6 The task file and its queue row are updated in the same commit as the work — "The status line changes in the same commit as the work." (docs/specs/00-architecture/137_mcqueue.md:84)
- [ ] #7 DONE carries its evidence (commit sha, test, hook result) — "The work landed and the evidence exists" (docs/specs/00-architecture/137_mcqueue.md:63)
- [ ] #8 Nothing was added that the card or ruling did not name — "no change adds a tool, field or rule its card or ruling did not name" (docs/specs/01-pipeline/124a_step_standard_policy_appendix.md:988)
- [ ] #9 The principles the task serves are named — "Each task names the ones it serves." (.cursor/MCBYLAWS-QUEUE.md:104)
- [ ] #10 The close-out reply ends with one STATUS line and at most one question — "Every reply ends with one line" (docs/specs/00-architecture/08_agents.md:505)
<!-- DOD:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Planner: Cairn-Plan-269
Plan id: PLAN-269-v5 (replaces v4; folds RR-0535 to RR-0539. v5 changes wording only: Q-A and Q-B are ruled by RR-0539, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2780-2782, operator verbatim "Recommendations accepted."; the fold was made by the orchestrator on 2026-11-28 as a mechanical step, five lines, nothing else changed)
Card: task-269, McApp card 3, "saving a lot" (queue row MF-51)
Read at: /Users/brettpreston_macmini/Buildo-wt-mcapp271, branch wf2/mcapp271, head 0184bc9dd; board /Users/brettpreston_macmini/Buildo-wt-board
Governing design: "MaxBLD Small Pages" v8 Daylight, frame 14 Tracked Lots (tracked-lots.html, read whole)

### 1. Rules quoted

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

### 2. Facts found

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

### 3. Frame 14, every element and state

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

### 4. The change, in build order

Commit 0, alone and before step 1: the pre-registration (scripts/analysis/bylaw-validation/coa-expected/prereg-MF-51-1.json: the task's rules[] and expected moves, MCBYLAWS-QUEUE.md:109 and :232; the expected moves are the lists in sections 4 and 5). Then T1 to T3 are written and shown red before D1 and S1 (08_agents.md:528). The OUTPUT panel record docs/reports/panels/MF-51.json is committed with the work (MCBYLAWS-QUEUE.md:116). Step 1, before anything else but commit 0: the measurement (section 7). The builder reports the times to the orchestrator and waits for the word to go on before starting the phone work.

C0. Own table `user_tracked_lots` (ruled, RR-0535).

D. Database job
- D1. `migrations/335_user_tracked_lots.sql`: user_id (FK auth.users, cascade), parcel_id (FK parcels(parcel_id), cascade), created_at, `jurisdiction text NOT NULL DEFAULT 'Toronto, ON'`, `favourite_scenario_key text NULL`, primary key (user_id, parcel_id), index (user_id, created_at DESC). RLS on with no policy: Class B under Spec 114 section 2 (a table is Class A only if it is one of the named tables on its closed list; everything else is Class B by default; the precedent is parcel_user_inputs, migration 305, Spec 114 dated note 2026-11-11), so the server reads and writes through the owner connection scoped by user_id and a client role reads nothing; supabase/tests/rls_class_b.test.sql gets the table's no-policy lines as parcel_user_inputs has. The file carries an UP block and a comment-only DOWN block (scripts/validate-migration.js:11-16, as migration 305).
- D2. Rehearsal on the test stack (JOB_TARGET=teststack, never an edited copy of the job), then the real hooks on the captures: node scripts/analysis/step-validate.mjs --staged and node scripts/analysis/mcbylaws/gate.mjs --ci --base <origin tip>; the rehearsal gate refuses the dev target unless REHEARSAL.pass names the job's BLOCKS.sha256 digest with hooks rc=0 (08_agents.md:533). The operator's typed GO is asked only after both pass. Before the first commit the builder claims migration 335 (mkdir ~/Buildo-scratch/ids/mig-335 with an owner file) and the next free prereg round (round 207 is the highest on 2026-11-28), and the orchestrator runs node ~/Buildo-scratch/ids/check.mjs <worktree> before every push (08_agents.md:534). Then npm run db:generate against the test stack (DATABASE_URL set to it in the shell, never printed): drizzle-kit introspect rewrites the five files under src/lib/db/generated, and it also writes in the drift of migrations 305 (parcel_user_inputs), 325 (lot_view_settings) and media_assets, which the diff will show and the commit message names.

S. Server
- S1. `src/lib/parcels/tracked.ts`: list, add, remove. Per lot the list returns `parcelId`, `address`, `optionName`, `maxBuild`, `maxCoaBuild`, `nearbyCoa { status, address, date }`, all server display strings, plus `count` and `jurisdiction`.
  - The row's option: among the report's options that are shown and have a size, the one with the largest size; a tie goes to the earlier option in report order. `optionName` is that option's title exactly as the report shows it. `maxBuild` is its size through `area_sqft_m2_dot`.
  - Source (Q3 A): the report's stored read first; on a miss the one-lot compute. The compute is refactored to expose its projected result once (`report-compute.ts`, `report-page.ts`); no formula is copied.
  - Bounds: at most three lots worked on at once; the compute's config and lookup tables are read once per list load, not per lot; each lot has a time limit and the whole list has a time budget. A lot that runs out returns `optionName` and `maxBuild` null for this load (the row shows the dash) and the list still answers. The limit values are fixed after the measurement; they are code constants, not new settings.
  - `maxCoaBuild` is null today. No legacy parcels column is selected. The list never calls the meter: openReport stays imported by the lookup route alone (parcel-tool-meter test :215). It shows a size only where the report would show it without refusing it: for a parcel_tool caller, only for a lot already counted in the caller's current report window, read by a new exported read-only function beside readParcelToolUsage in src/lib/entitlements/index.ts (one query on usage_events over the same window as usageFor; RR-0278, RR-0331, Spec 126 section 11b.7); every other lot reads null, the dash, so tracking a lot by id with POST reveals no size, and after the window rolls over a tracked lot reads the dash until its report is opened and counted again. The lead_gen_transitional arm is unmetered, as the lookup route has it. T2 adds an at-limit user, a lot counted in an earlier window, and an uncounted lot tracked by POST, each with null size.
  - MF-55 later: when `favourite_scenario_key` is set, the row's option is the favourite and a flag tells the phone to use "Your favourite:". Not built here.
- S2. `src/app/api/parcels/tracked/route.ts` GET, POST, DELETE in the lot-size route pattern (lot-size/route.ts): the session first (getCurrentUserContext with needsTrade false: 401), then parcelToolAccess on GET, POST and DELETE alike (403 before any parcel work; a cancelled_pending_deletion account and a no-plan account both get 403, Spec 96 section 10), then the rate limit in its own bucket parcels-tracked:{uid} with the limit read from the existing setting entitlement_per_min and never the parcels-entitlement:{uid} bucket, then the work. POST and DELETE never touch the report meter. The body is the route envelope {data, error, meta} with count and jurisdiction inside data; each handler sits in one try-catch that answers 500 without the raw error text (logError) and logs one logInfo with uid, duration_ms and the verb. POST takes the parcel id only: jurisdiction takes its column default and no scenario key is read from a request body; the id is parsed by the strict body parser and bound as a query parameter. POST twice is one row; DELETE absent is 200.
- S3. Three contract descriptors, with one closed-set source per returned field (fe.18: catalogue, content, user_input, ad_slot, external_embed; the nearby fields bind coa_applications, the size fields bind the stored record). S4. Sweep job descriptor and Spec 115 name the table. The latest nearby approval (the old plan, ~/Buildo-scratch/mcfrontend/MF-51/plan.md section 4, which stays ruled: D-2 a, D-3 a, D-4 a): the same neighbourhood_id as the tracked lot (coa_applications.neighbourhood_id = parcels.neighbourhood_id, the rule of fetchCoaProjects in src/lib/admin/parcel-lookup.ts); approved means normalizeCoaDecision(decision) is in NORMALIZED_APPROVED_DECISIONS or NORMALIZED_FINAL_AND_BINDING_DECISIONS (src/lib/classification/lifecycle-phase.ts), passed as an array parameter, with decision_date IS NOT NULL and decision_date <= CURRENT_DATE; the newest by decision_date DESC, application_number DESC, one lateral join with LIMIT 1 per lot. Three states: found (address and date; a null address reads Address not published), none (the lot has a neighbourhood and no approval matches), and not_evaluated (Not checked for this lot) when parcels.neighbourhood_id is null, which is 148 of 496,536 lots on the test database. On that database every neighbourhood has an approval and no approved row has a null address, so None on record and Address not published are test fixtures; T2's four nearby cases are these three states plus the null address.

M. Phone
- M1. `useTrackedLots.ts` becomes real: key `['parcel-tracked']`, strict schema, add and remove mutations that refetch on success. The key gets a row in Spec 99 section 4 B1 in the same commit; it is not in the persistFilter list, so it persists like ['parcel-lookup'] and state 9 can draw the last list, and the cache is cleared at sign-out (authStore.ts:105), so no user id goes in the key. A POST or DELETE that answers 200 is the success signal: the row is added or removed in the cache at once and the notice shows; a refetch that fails afterwards is the list's own error state 8, never the RR-0536 write sentence. The page states come from data presence and the query's settled status, never isFetching (Spec 99 section 6.5, dated note 2026-11-24).
- M2. New `mobile/src/components/surfaces/TrackedBinding.tsx` (approved, RR-0535): the page tree for states 1, 3, 4, 5, 6, 7, 8, 9 from existing parts; words from the generated slice. The tree is hand-built in the binding, as the report binding builds its own: no screens row in static-page.json and no change to static-page.schema.json (its icon enum holds 3 values and its action enum 8, so a row could not carry ChevronRight, Trash2 or the four actions); the new action data key parcelId is listed in non_display_keys of bindings.json, which is in the Files line.
- M2b. "View report", branded (RR-0538). Form A of Q-B, ruled A (RR-0539 :2780-2782): at the foot of each row, the report mark at 24 px (the 24–47 px glyph, drawn as a rounded white View with the hairline and four SvgPolygon shapes, colours unchanged), 8 px gap, then "View report" in the row's ink at 14 px, weight 600, then the row's chevron. The whole row stays one button. A screen reader reads the address as a heading, then the lines, then "View report"; the mark is hidden from it, as the lockup's own markup hides it. Hidden in Manage mode.
- M3. `SurfaceRenderer.tsx`: icons ChevronRight, Trash2; optional actions `toggle_manage`, `remove_lot(parcelId)`, `dismiss_notice`, `save_lot` (approved).
- M4. `tracked.tsx` becomes a thin host. `TrackedLotRow.tsx` and `TrackedLotsHeader.tsx` are deleted; the undo helpers go.
- M5. Surface files. Content: the mock's 24 strings as written, plus "1 tracked lot", "We couldn't remove {address}. Try again." (RR-0536), "View report" (RR-0538), and "Largest option: {v}" (Q-A, RR-0539). Descriptor un-parked; generated slice; props goldens per state.
- M6. The report (RR-0535 Q2 A): one button in the top bar once the page is drawn. "Track this lot" saves; then it reads "Tracked" and does nothing. A failed save shows "We couldn't track this lot. Try again." (RR-0536). These three strings go in the report's content file. The report reads the list query ['parcel-tracked'], so a lot already tracked opens reading Tracked; the button stays Track this lot and enabled until the POST answers 200, and a failed save leaves it enabled with the RR-0536 sentence; a 200 refreshes ['parcel-tracked'] so the list shows the lot at once. The button is a change to the shared back tree (backProps in ReportBinding.tsx, drawn by ReportPageHost.tsx), both in the Files line.
- M7. Pins, generated reports, spec notes (114, 115, 126 A5, 136 fe.38 dated note for this list (it states that the row shows both units together as the mock draws them, fe.44's toggle applying to the report), 97, 99 (a section 4 B1 row for ['parcel-tracked'] and no section 3 row, as no parcel-lookup field has one), 100, 117: one dated note recording the row use of the mark and the §6.3 green).

Estimate: six build sessions. Measurement and database job; server and tests; list states 1, 3, 6 to 9 with the option line and the branded label; manage, removed and the report button; goldens, pins and generated files; review fixes.

### 5. Tests first (what is red today and why)

- T1 `src/tests/db/user-tracked-lots.db.test.ts`: table, keys, cascades, no policy and no client grant (Class B, with the table's lines in rls_class_b.test.sql), own rows only through the server, rows gone after the sweep. Red: no table.
- T2 `src/tests/parcels-tracked.infra.test.ts`. Red: no route.
  - Verbs: GET, POST, DELETE; POST twice one row; DELETE absent 200; newest first.
  - Largest pick: a lot whose three options have sizes returns the largest one's size and that option's report title as `optionName`; a tie returns the earlier option (on the test database o1 equals o2 on 1,903 of 1,910 lots with a stored size and the houseplex is strictly largest on 1,907, so both paths get a case); there is no list-only size bound, the list shows what the report shows, with the report's own lot-size window (LOT_SIZE_PLAUSIBLE_M2 in project.ts); a hidden or not-evaluated option is never picked even if larger.
  - Source: a lot with stored rows equals the stored value; a lot without equals what the lookup route's page shows for it.
  - Empty: a gated lot, a producer miss, the switch off, and a lot past its time limit each return `optionName` null and `maxBuild` null, and the list still answers 200 with the other lots intact.
  - `maxCoaBuild` null in every case. No legacy value leaks. Four nearby cases; date "14 Oct 2026". The meter is never called. Config and lookup tables are read once for a five-lot list.
- T3 `src/tests/parcel-routes.security.test.ts`: 401, 403, another user's lot, 400, 429, database failure (500 with no raw error text in the body); GET, POST and DELETE each answer 403 for a no-plan account and for a cancelled_pending_deletion account, with no row read or written; two POSTs and two DELETEs leave the entitlement counter and usage_events unchanged. Red: no route.
- `customer-report-compute.logic.test.ts`, `customer-report-read.logic.test.ts`: the refactor leaves the lookup page unchanged.
- T5 `mobile/__tests__/trackedScreens.golden.test.ts`: one props golden per state. The lots golden shows, per row and in order: address, "Max build <size>", "Max CoA build —", "Largest option: <name>", the nearby line, the mark and "View report". The edge-rows golden shows a row with "Max build —" and no option line. The manage golden shows no "View report" and no chevron. Strings equal the content file. Red: no binding.
- T6 `mobile/__tests__/trackedPage.behaviour.test.tsx`: the row is one button and opens the report; its spoken text ends with "View report" and the mark is not announced; Manage hides "View report" and shows Remove; Remove calls DELETE and shows the notice; a failed remove keeps the row and shows the RR-0536 sentence; Dismiss; count "1 tracked lot" for one; focus order; empty-state button; for each of the states 1 to 9 the rendered output is identical with isFetching true and false (Spec 99 section 8.3); the row press is router.push to the report route (fe.36); Manage, Done, Dismiss and Remove are at least 44 px high or carry hitSlop, checked at 375 px (Standards 1.1). Red: stub page.
- T7 `mobile/__tests__/useTrackedLots.test.ts`: strict schema, `optionName` and `maxBuild` both null or both strings. Red: fixture hook.
- T8 report tests: button on a drawn page only; saves once; reads "Tracked" and is disabled; after a failed save it stays Track this lot and enabled, with the RR-0536 sentence; a lot already tracked opens reading Tracked; a 200 refreshes the list query. Red: no button.
- T9 `trackedLotRowLegacyHide.behaviour.test.tsx` rewritten: a row with a size shows "Max build 2,670 sq ft · 248 m²" and "Largest option: <name>"; a row with null shows "Max build —" and no option line; "Max CoA build —" always; never 0, never a bare number; no row text contains "Your favourite" in this card. The EI-D1 lock stays (fe.38): a payload still carrying the two legacy keys (maxBuildGfaSqm 4123, maxCoaBuildGfaSqm 6317) is refused by the strict hook schema, and no text matching 4,123 or 6,317 renders. Red: the rewritten file renders the TrackedBinding page, which does not exist yet.
- Pins that move: surface-conformance (:248, :270, :404), nav-tab-switch :35, rule-lists-table :76, non-null-assertion-comment :44, report-fields :76-77, parcel-tool-meter :236, scenarios.json :358 and :502, surfaceRenderer.smoke, src-sql-ledger.

### 6. Security and failure paths

- Every read and write is scoped to the signed-in user on the server; RLS on with no policy (Class B) is the second lock: a client role reads nothing. Unknown lot is 404. Rate limit on all three verbs.
- The size read goes through the report's own gate; the list can never show a number the report would not.
- One slow or failing lot costs only that row its number for this load.
- Load fails: state 8. Offline: state 9. Remove or save fails: the RR-0536 sentences.
- Account delete removes the rows at the sweep.

### 7. Q3: the facts that decide A or C, and the measurement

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

### 8. Operator steps and phone walk

Operator: typed GO for migration 335. Q-A and Q-B are answered (RR-0539).
Phone walk, first in the committed state (the switch off, so every row reads the dash) and then with the phone-test switch on: (1) open a report, tap Track this lot, it reads "Tracked"; (2) Tracked Lots shows the lot with the largest option's size, its name, "Max CoA build —", the nearby line, and the mark with "View report"; (3) tap the row, the report opens; (4) Manage, Remove, "Removed <address>", lower count, Dismiss; (5) remove the last lot, see the illustration; (6) airplane mode; (7) VoiceOver reads the address as a heading, "View report", and "Remove <address>".

### 9. Not built here and where it goes

- The heart and "Your favourite": MF-55, next increment (RR-0537). The column and the line's place ship now.
- The CoA size: L.5 (task-258) and the engine field.
- The stored record, its write when a lot is tracked (ST.P1, trigger 2), its refresh and the updating state (ST.P3, the existing loading lifecycle, FE-28): tasks 265 and 140, both LATER. RR-0538 (MORNING-DECISIONS.md:2775-2777) put B, pull in the card that saves report results, and answered A or C, not B; RR-0500 (:2603) built this card now. So the card's dependsOn L.5, ST.P1 and ST.P3 (tasks 258, 265, 140) are not waited for, they stay on the card, and the dash row is their open slot. This card stores no size and draws no updating state. The CoA size (RR-0537) has no source today (report-page.json holds coa_status and coa_gfa_sqm as pending), so its slot ships and L.5 fills it. The rebind of the tracked-lots contract to the Layer 3 headline (gap T01) waits MB-38 and the ST-6 classification (task-258). The Tracked Lots count on the Delete page is not built: the approved Delete page reads This deletes your profile and Tracked Lots with no count (task-271, RR-0525), and removal is the cascade at the sweep (T1).
- New mark and alerts: MF-59 / task-270. Web page: McWeb.

### 10. Risks

- List speed under A, bounded as in section 7.
- In committed code the live switch is off, so every row reads "Max build —" with no option line until the switch is on, as the report shows no page.
- "Max CoA build —" on every row until the engine has the value; RR-0537 names this as the missing piece.
- The largest option can change when by-law data changes, so a row's option name can change between visits until a favourite pins it.
- The brand README says the name is always used in full; form A shows the mark with "View report" and not the name (Q-B, ruled A, RR-0539).
- Small shape differences in the illustration.

Files: scripts/analysis/bylaw-validation/coa-expected/prereg-MF-51-1.json, docs/reports/panels/MF-51.json, migrations/335_user_tracked_lots.sql, src/app/api/parcels/tracked/route.ts, src/app/api/parcels/tracked/types.ts, src/lib/parcels/tracked.ts, src/lib/parcels/report-compute.ts, src/lib/parcels/report-page.ts, src/lib/report-projection/project.ts, src/lib/db/generated/schema.ts, src/lib/db/generated/relations.ts, src/lib/db/generated/0000_living_the_initiative.sql, src/lib/db/generated/meta/0000_snapshot.json, src/lib/db/generated/meta/_journal.json, supabase/tests/rls_class_b.test.sql, scripts/steps/_schema/src-sql-ledger.json, src/lib/entitlements/index.ts, src/tests/parcels-tracked.infra.test.ts, src/tests/parcel-routes.security.test.ts, src/tests/db/user-tracked-lots.db.test.ts, src/tests/customer-report-compute.logic.test.ts, src/tests/customer-report-read.logic.test.ts, src/tests/src-sql-ledger.logic.test.ts, src/tests/parcel-tool-meter.logic.test.ts, src/tests/backlog/rule-lists-table.logic.test.ts, src/tests/report-fields.infra.test.ts, src/tests/non-null-assertion-comment.logic.test.ts, src/tests/surfaces/nav-tab-switch.logic.test.ts, src/tests/surfaces/surface-validate.logic.test.ts, src/tests/surfaces/surface-conformance.logic.test.ts, src/tests/surfaces/contract-binding.logic.test.ts, src/tests/surfaces/admin-media.golden.test.ts, src/tests/surfaces/surface-goldens.ts, src/tests/surfaces/scope-fence.logic.test.ts, src/tests/fixtures/surfaces/mobile_tracked_lots/, src/tests/fixtures/report-page/props/, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_add.descriptor.json, scripts/surfaces/parcel_product/F17/contracts/contract_parcels_tracked_remove.descriptor.json, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.descriptor.json, scripts/surfaces/parcel_product/F17/surfaces/mobile_tracked_lots.content.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.descriptor.json, scripts/surfaces/parcel_product/F02/surfaces/mobile_parcel_detail.content.json, scripts/surfaces/estate_other/F93/jobs/job_offboarding_sweep_30day.descriptor.json, scripts/surfaces/platform_shared/F14/surfaces/binding_mobile_list.descriptor.json, scripts/surfaces/platform_shared/F14/surfaces/binding_mobile_report.descriptor.json, scripts/surfaces/_schema/census/contracts.json, scripts/surfaces/_schema/census/mobile-product.json, scripts/surfaces/_schema/census/jobs.json, scripts/surfaces/_schema/converted-surfaces.json, scripts/surfaces/_schema/bindings.json, scripts/surfaces/_schema/auth-class-parity-exceptions.json, scripts/surfaces/_schema/report-fields.decl.json, scripts/analysis/report-fields.mjs, scripts/surfaces/tracked-golden-capture.ts, docs/reference/maxbld-report-field-inventory.json, docs/reference/maxbld-report-field-inventory.md, mobile/app/(app)/parcel-tool/tracked.tsx, mobile/app/(app)/parcel-tool/[parcelId].tsx, mobile/src/components/surfaces/TrackedBinding.tsx, mobile/src/components/surfaces/SurfaceRenderer.tsx, mobile/src/components/surfaces/ReportBinding.tsx, mobile/src/components/surfaces/ReportPageHost.tsx, mobile/src/components/parcel/TrackedLotRow.tsx, mobile/src/components/parcel/TrackedLotsHeader.tsx, mobile/src/hooks/useTrackedLots.ts, mobile/src/lib/trackedLots.ts, mobile/src/constants/parcelSearch.ts, mobile/src/constants/reportPage.ts, mobile/tailwind.config.js, mobile/src/generated/surfaces/mobile_tracked_lots.json, mobile/src/generated/surfaces/mobile_parcel_detail.json, mobile/__tests__/trackedLots.test.ts, mobile/__tests__/trackedLotRowLegacyHide.behaviour.test.tsx, mobile/__tests__/trackedScreens.golden.test.ts, mobile/__tests__/trackedPage.behaviour.test.tsx, mobile/__tests__/useTrackedLots.test.ts, mobile/__tests__/fixtures/tracked.situations.json, mobile/__tests__/fixtures/surfaces/mobile_tracked_lots.goldens.json, mobile/__tests__/surfaceRenderer.smoke.test.tsx, mobile/__tests__/reportPage.behaviour.test.tsx, mobile/__tests__/reportChecked.behaviour.test.tsx, mobile/__tests__/reportScreen.mount.behaviour.test.tsx, mobile/__tests__/reportScreens.golden.test.ts, mobile/__tests__/lotMapScreens.golden.test.ts, docs/reports/generated/127-surface-registry.md, docs/reports/generated/127-surface-review-queue.md, docs/reports/generated/rule-lists-by-kind.md, docs/reports/policy/policy-ledger.json, docs/specs/00-architecture/114_rls_policy_catalog.md, docs/specs/00-architecture/115_scheduling.md, docs/specs/00-architecture/117_maxbld_brand.md, docs/specs/02-web-admin/126_maxbld_surface_standard.md, docs/specs/02-web-admin/136_mcfrontend_handbook.md, docs/specs/03-mobile/97_mobile_settings_notifications_offboarding.md, docs/specs/03-mobile/99_mobile_state_architecture.md, docs/specs/03-mobile/100_mobile_parcel_cost_tool.md, .cursor/MCFRONTEND-QUEUE.md, tests/e2e/scenarios.json

Conditions. The line is the same as v3: the branded label adds no file. The mark is drawn inside TrackedBinding.tsx from existing parts, its three non-token shades go in mobile/src/constants/parcelSearch.ts, and the new strings go in the two content files already listed. There is no asset file and no second new component. `project.ts` is touched only if the largest pick needs a small export; `tailwind.config.js` only if a colour needs a token. If Q3 goes to C, the five files named in section 7 are not touched. The only new file under mobile/src/components/** is TrackedBinding.tsx, approved by RR-0535.

Resolver at 0184bc9dd (`--type build --letter 1-2`): step-132, eng-all, surface-136, agents-s5-1to3, agents-s7-s11, mobile-90, mobile-98, mobile-99, plan-protocol, inc-1-2, ms-1-2. Unmatched: none.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-11-25 (RR-0497, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2588, operator: 'Saving the lot is the same functionality (Mcapp)'; RR-0498 :2593 'Obviously, users will need to save lots'): saving a lot or report is this card. Open with the operator: whether saved lots can use the existing parcel_user_inputs table (his question, RR-0499 :2598) and whether it builds now or waits for the launch-gate storage.

2026-11-25 (RR-0500, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2603, operator '2. build now'): saving a lot builds now with McApp, not at the launch gate.

2026-11-25 (RR-0501, ~/Buildo-scratch/queues-20261113/MORNING-DECISIONS.md:2608): McApp card 3 of 4 (saving a lot); own card because it has a database step (RR-0477).

2026-11-26 (task-271, McApp card 2; RR-0523 item 4, MORNING-DECISIONS.md:2710): the Delete account page of the phone app posts POST /api/user-profile/delete (the existing 30-day delete) and removes no saved lots, because Tracked Lots do not exist until this card. Tracked Lots count and removal on delete: task-269 (plan section 9 of task-271).

Dated note 2026-11-28 (M-246, prior text kept; RR-0542 · task-269 · Backlog; operator, verbatim: "1. Use the detached2 a yes 2b yes 1 approved")

Dated note 2026-11-28 (M-246, prior text kept; RR-0543 · task-269 · Backlog; operator, verbatim: "Why wouldnt we go with C.  Isn't that the plan?")
<!-- SECTION:NOTES:END -->
