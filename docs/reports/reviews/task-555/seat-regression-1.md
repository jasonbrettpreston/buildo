Seat: regression
Head: 493ec1d2b817a2b190404620c92f14b22f8d2575
Plan: task-555 at 493ec1d2b817a2b190404620c92f14b22f8d2575

Method. I read the card whole, the pre-ruling pack, the task-138 and task-554 Final Summaries, and the notes added to the six other cards by commit 3fb16d46c. I read the code at the head. The diff from the plan's head 3db4254a8 to 493ec1d2b is eight backlog files only, so every code cite still holds. I ran no suite. I wrote two small scratch files, m.old and m.new, in the session scratchpad to compare a git diff; no repo file was touched.

### regression#1 HIGH: the plan forbids the system map to move, but its own Spec 135 row and Spec 126 notes will move it (and the registered card owed the map)
- The generator takes a spec's file lists from the whole document, not only from Target Files. scripts/generate-system-map.mjs:~58-111 reads the Target Files section. If that gives no impl files it scans the whole spec for backticked `src/(lib|app|components)/...`. If it gives no test files it scans the whole spec for backticked `src/tests/...test.ts`.
- Spec 135's Target Files section lists only the spec itself (docs/specs/02-web-admin/135_mcfrontend_decisions_register.md:106-107). Its system-map row (00_system_map.md:100) therefore lists 61 test files, which equals the 61 unique backticked test refs in the whole spec. Spec 126's row (:97) gets its 33 test files the same way. 126's Target Files names no test, and the row includes `src/tests/parcels-lot-size-route.infra.test.ts`, which comes from the note at 126:915.
- The plan adds a Spec 135 row with "lock src/tests/parcels-house-details-route.infra.test.ts" (section 4). It adds a Spec 135 line-17 note. It adds two Spec 126 dated notes. The new library and route paths will be named in them.
- Precedent: a new register row that names a new lock moved the map in its own commit.
  - fa0de2c81 (task-520 C1) added `src/tests/surfaces/report-bylaw-results-source.logic.test.ts` to row 135.
  - 0c7018f35 added `report-gallery.logic.test.ts`.
  - 99c440350 added `src/lib/report-projection/neighbours.ts` and a test.
  - FE-71 and FE-72 did not move the map because they cite only tests already in the row (`report-page.logic.test.ts`).
- src/tests/system-map.infra.test.ts:28 requires the committed map to be byte-identical to a fresh generation.
- The plan's section 4 says: "Must not move (a move is a STOP with a route ruling...): ... docs/specs/00-architecture/00_system_map.md (no Target Files section is edited)". AC13 says "the system map ... do not move". The map is not on the Files line.
- Result: the wide related run goes red outside the pin table, and the plan's own rule turns that into a STOP.
- Item 5, narrowing: the registered Files line (3db4254a8) named 00_system_map.md. Registered AC11 read "the SQL ledger, the consumer registry, the generated surface registry and the system map are current, and every writer's --check passes". The new AC12 drops the map from "current", and AC13 forbids it to move. Less is owed and the reason given is wrong.
- Fix: put docs/specs/00-architecture/00_system_map.md back on the Files line. Add `npm run system-map` plus its check to the regeneration order, after the Spec 126, 135 and 136 edits. Restore "system map current" in AC12 and remove it from the must-not-move list and AC13.

### regression#2 MED: step 3 of the regeneration order, in write form, rewrites a file that is off the Files line
- scripts/generate-logic-variable-groups.mjs:1441-1475: write mode also refreshes scripts/steps/_schema/programme-items.json. It rewrites the ADMIN-1 evidence text to "<unclassified> of <total seed keys> scripts/seeds/logic_variables.json keys...".
- The file at the head reads "0 of 1097 scripts/seeds/logic_variables.json keys carry admin.hidden === ..." (programme-items.json:1516). The seed holds 1111 keys.
- Plan step 3 runs "node scripts/generate-logic-variable-groups.mjs" in write form. It will change that text to "0 of 1116" (the stale 1097 comes up to date, plus the five new keys). The file is not on the Files line, and it is not in the must-not-move list.
- The --check form does not touch it, so only the write form matters. The pre-commit hook runs --check (.husky/pre-commit-checks.sh:21).
- Fix: either add programme-items.json to the Files line with a line in the plan, or make the builder restore it by git before the commit. State that the groups key list is hand-edited and checked with --check only.

### regression#3 MED: the flip, and the code that raises the seed bound, have no existing card (RR-1018, RR-1221), and the flip rule is incomplete
- Description: "the dev apply of migration 347 and the switch flip (owed rows on existing cards, plan section 9)". Section 9 holds 9.1 to 9.6. None assigns the code change that raises house_details_entry_enabled's seed max from 0, or the flip.
- The notes on task-213 and task-556 say "the card that raises the bound quotes this rule in its plan". No such card exists.
- Rule drift: the task-276 note (3fb16d46c) says "Once real entries exist (after the switch flip) these states can reach a user, so they are settled before the flip". That means o9/o10 with a computed 0 showing 0 sq ft, and the See details sentences for the missing_input and house row reasons. The flip rule in the task-213 and task-556 notes lists only three conditions: the revert, the dev apply and task-556 built. The task-276 condition is missing. task-276 is WAITS, milestone m-13, with dependencies 262, 188, 274 and 272.
- Fix: name an existing card that owns "raise the bound and flip" (RR-1018). Add the task-276 pre-flip condition to the rule in both notes, and to plan 3.9 and the AC15 wording.

### regression#4 MED: task-282 is handed work its card and rule cannot hold
- Note on task-282: "The proof of the whole path ... needs the switch lifted on the test stack and is this card's."
- The seed bound is 0 to 0 and the rule forbids raising it before the revert, the dev apply and task-556. Lifting it on the test stack is a code change to the seed.
- task-282's own text is "evidence files; no repo change beyond the tool in PROOF.TOOL". Its dependencies are TASK-139, 140, 163 and 278. It does not depend on TASK-555, 556 or 213.
- Fix: say in the note how the switch is lifted for the proof without a repo change (a test copy of the seed, as the route tests do), or add the dependencies and the Files line through the card tool.

### regression#5 MED: the task-126 note schedules a dev read that plan section 8 and RR-0709 do not allow the orchestrator to run
- Note on task-126: "the read rides the orchestrator's next DB job with a dev read (the job MF143-347 of task-555 is a candidate)".
- Plan section 8 gives the orchestrator only the test-stack rehearsal. Step 4 says "OPERATOR ONLY: the dev apply". RR-0709, as quoted in the plan, says dev only on the operator's own typed GO. The lane makes no database connection.
- The job MF143-347 is a settings insert. A media-row read on dev is not in its scope.
- Fix: say the dev read needs the operator's typed GO in his terminal, or point it at a different job.

### regression#6 LOW: the task-537 note hands the card a decision its own text has already ruled
- Note: "which version plays for 0.5, 1.5, 2.5, 3.5 and 4 is this card's to decide".
- The card's body, RR-1039, says: "entered storeys 0.5 and 1 pick the 1 storey version; 1.5 and 2 pick 2; 2.5 and 3 pick 3; 4 or more picks 3 for now". Only 3.5 is unruled.
- Fix: say that only 3.5 is open.

### regression#7 MED: the web form on maxbld.ca cannot reach the route, and task-556's Files line cannot hold the fix
- src/lib/auth/host-policy.ts:41-72, MAXBLD_ROUTES, says "Every path served on maxbld.ca. A new MaxBLD page or route adds its row here". It lists only /api/parcels/lookup and /api/parcels/entitlement under "The routes the MaxBLD pages call". On maxbld.ca a path with no row is refused (matchMaxbldRoute, the decision at :107-113).
- /api/parcels/lot-size has no row either, so the sibling form was never reachable from the web host. Nothing proved the pattern.
- The task-556 Files line (backlog task-556, Files:) does not name src/lib/auth/host-policy.ts or its host-table test. The note on task-556 (3.12) gives the contract but not this row.
- The plan's claim that no user reaches the route early holds. A user on another host gets 403 ENTRY_OFF after one settings read. I found no mount, deep link or page that posts to this path. mobile/src has no caller of /api/parcels/lot-size or house-details.
- Fix: add one sentence to the task-556 note that the maxbld.ca web form needs a MAXBLD_ROUTES row and a host-table test row. Ask the orchestrator to put host-policy.ts on task-556's Files line.

### regression#8 LOW: the library copies formatDateDmy, but the repo already replaced it for the phone's date style, and the plan's analogy cites the other function
- Plan 3.6: "entered_at_display by formatDateDmy ... as src/lib/parcels/tracked.ts:43 imports its neighbour". tracked.ts:43 imports formatDateDmyFixed, not formatDateDmy.
- src/lib/parcels/lot-size-entry.ts:~113-125 holds both. formatDateDmy uses Intl en-GB, which prints "Sept". src/tests/parcel-reset-label.logic.test.ts:78 pins '10 Sept 2026'. formatDateDmyFixed (task-351, SRCH.A6) was written so the date prints "9 Dec 2026" in the mock's style, and "Sep" in September. The report footer and the reset label use the Fixed form.
- The new response and its 409 view would show "10 Sept 2026" while the rest of the report shows "Sep". T19 tests only the Toronto day.
- Importing the sibling library also runs its load-time guards: the LOT_SIZE_SETTING_KEYS versus contract check, and boundsOf on seven lot-size keys. A change to the lot-size contract now breaks this route's load.
- Fix: choose the formatter on purpose. Name the mock's date style in the plan and pin it in T19. Import only the formatter.

### regression#9 LOW: plan 3.2 (strict parse) and 3.3 (mock sentences) contradict each other, and the task-556 note promises the 3.3 answers
- 3.2: all four keys required, additionalProperties false, "one strict parse" built by zod from the contract (the sibling does the same, types.ts z.fromJSONSchema). A missing basement or a string footprint fails the schema first and answers badRequestZod 400.
- 3.3 and T7/T9: a missing or non-number footprint is 400 FOOTPRINT_NOT_ALLOWED with the mock sentence, and a missing basement is 400 BASEMENT_REQUIRED "Choose the basement." The note on task-556 hands those codes to the page.
- The sibling has no such field-level codes before its parse, so there is no precedent to copy.
- Fix: say in 3.2 that the strict parse accepts a missing or wrongly typed footprint, storeys and basement so the field checks can answer. Or change the note and the tests to the zod 400. Pin the chosen answer in T7 and T9.

### regression#10 LOW: the note on task-213 models the revert on a lot-wide UPDATE, but the table will also hold the Semi keys, and a partial revert would block re-entry for good
- The note says the model is the lot-size revert, "one UPDATE to reverted of the active rows" (the lot-size one is by entry id, lot-size-entry.ts:340). The 2026-12-09 note on the same card says the Semi keys (lot_form_user_override, ex_wall_distance_m) arrive "by its own migration", in this table.
- A revert that flips every active row of a lot would also revert Semi answers. It must be scoped to the three house keys, or to the keys that were entered together.
- Plan 3.4 says a partial stored set answers 409 "the route never overwrites". If a revert flips only some of the three rows, the lot can never be re-entered.
- The note says "limited to five lots a user a day". The bucket counts every valid-shaped request before the transaction, including 404 and 409 refusals. The limit is a setting between 1 and 100. Five is only the seed default.
- Fix: add to the note that the revert is key-scoped and reverts all three house rows together. Say "the default is five attempts a day".

### regression#11 LOW: no plausibility check against the lot, and a stored entry can make a lot's compute fail closed
- The sibling refuses a lot size far from the City record (D-3, the City ratio, with the seed max pinned at 10 so the sq ft typed as m2 slip stays refused: fbe6df73f, test at parcels-lot-size-route.infra.test.ts:495). The plan's route reads the lot only for its id (3.4) and checks the footprint against two fixed bounds.
- report-compute.ts:144-150: with owner_input set, the one-lot compute throws on any nonzero census count.
- Until the revert exists, a wrong entry for a lot stays. This is only reachable after the flip. It supports the flip rule, but the plan does not name this mechanism.
- Fix: one sentence in 3.9 shared data. Optionally add a footprint-against-lot check, or record that it is not built.

### regression#12 NIT: the sibling's per-refusal log outcome map is not carried
- The sibling route has OUTCOME (route.ts:39-40), added for the output fold CR-2. Plan 3.1 names "outcome" in the log line and T21 pins the whitelist, but no step says each refusal code gets its own outcome.
- Fix: add it to 3.1.

## Items I checked and found correct (no finding)
- Lot-size route behaviour. The plan edits no shared helper: not error-mapping, envelope, rate-limit, tool-gate, report-record, geometry or lot-size-entry. The bucket parcels-house-details:{uid} is separate.
- Lot-size tests. The only edit near them is the append to the ROUTES table in parcel-routes.security.test.ts (118-128) with the TRACKED slice(3, 7). Row 2 is used by index at :164 and stays. The seed Proxy (:48-51) and the db() branches (:76-110) are as the plan reads them.
- The no-session, ?uid and cases at :140-158 will run on the new row, so the transaction mock must answer 200. The plan covers this.
- Guards kept from the sibling:
  - Order and comment: route.ts:7-17.
  - The unentitled-before-body rule.
  - The sanitised 500 through internalError.
  - The no-meter rule: parcel-tool-meter T13 lists only the lookup route.
  - The route types never import the seed library (OUTPUT fold S-3).
  - ensureLotRecord after the commit, never on a refusal.
  - Log hygiene F7.
  - The 23505 branch. The plan adds the stored entry to its 409.
- The shared gate: parcelToolAccess (tool-gate.ts) holds the status set. G6 gains a line.
- The MaxBLD Report group (generate-logic-variable-groups.mjs:1299-1316) ends with report_image_lot_size_edge5_m2. No test pins its order, length or last key. The tests that name the group (306, 312, 338, 341, report-neighbours, report-checked-producer) read named keys or "group equals".
- Seed order: the control-panel tests (:877-888, :955) compare sets. logic-var-admin-declarations uses Object.keys(SEED)[0] only. The registry line "Generated from 1111 seed vars" becomes 1116 as the plan says.
- Stored report: settingsShaOf (settings-sha.ts) hashes catalogue settings only. seed-shas.ts hashes the catalogue and switchboard. RECORD_SHAPE_SHA comes from project.ts. Five new logic_variables rows move none of them. With the switch off nothing is recomputed, because the route returns before ensureLotRecord.
- parcel_owner_inputs readers: ownerInputOf (read-stored.ts:201-235) already allows the five keys. RECORD_INPUT_SQL reads every active row of the lot as one map. A new row changes what a reader sees only for a lot that has an entry.
- The Semi path of task-213 does not exist yet. 342 says its keys come with their own migration and key map.
- Engine reader: renovation.js:16-20, 27-35, 43 and 130-138 match plan 3.11.
- Pins at the head: priors at surface-conformance :311, :344 and :597; surface-validate :114-116; admin-media.golden :43; converted-surfaces expected_count 40 at :5; EXPECTED_LOGIC_VAR_KEYS at control-panel :72. The new totals are consistent: 93+6=99, 148+6=154, 715+19=734, 182+2=184.
- Sibling content has 19 keys, so 19 here is consistent.
- Consumer registry: lot-size-entry.ts has parcels-only src_sql rows (5191-5215). parcel_owner_inputs is on the uncatalogued list (src-sql-ledger test :383). "Exactly two new rows" is plausible.
- The census next refs C-075 and S-103 hold (highest S-102 and C-074).
- Switch rule: no mount, deep link, mobile call or page posts to /api/parcels/house-details. The only direct path is a hand-made POST, which answers 403 ENTRY_OFF. The seed bound 0 to 0 is compiled code, so a row value of 1 still reads off.
- Item 5 otherwise: AC1-AC8, AC9/AC10 (dev apply on his GO), AC11 (184) and AC12 (no page file) of the registered card are kept or tightened. "before close" became "before launch", which is stricter. The other Files-line drops (binding-sources, auth-class-parity-exceptions, src/lib/surfaces/generated, parcels-entitlement, src-sql-ledger, error-class-409, user-input-provenance tests) each have a stated reason. src/lib/surfaces/generated holds only the schema types, so no move is expected.

## Unverified
- I did not open GlobalConfigCard.tsx or the control-panel GET/PUT. I did not check what the admin card shows for the four new keys between deploy and the operator's dev apply of 347, when the seed and groups list them but the table has no row.
- I did not run the generators. Their effect is read from the code. The consumer registry's "exactly two new rows" is a prediction.
- I did not check whether the mobile emitter filters web-only surfaces. I read only its PAGE_SETTINGS and manifest read.
- I did not check the mock lines v27 :6141, :6708, :6726 and :3021. The pre-ruling says it re-read them.
- I did not verify that the Spec 135 row and the Spec 126 notes will name the new files in backticks. regression#1 rests on the generator rule and the 520/525/500 precedents.
- The operator items left owed by task-554's Final Summary (rows of o10 to o13, the look item) are on the task-554 card and its notes. I did not check whether they are on a board card the flip depends on.
